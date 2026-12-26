<?php

use App\Actions\Fortify\CreateNewUser;
use App\Exceptions\CpanelApiException;
use App\Models\Store;
use App\Models\Tenant;
use App\Models\User;
use App\Services\CpanelService;
use App\Services\StoreProvisioner;
use App\Tenancy\DatabaseManagers\CpanelMySQLDatabaseManager;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Process;
use Illuminate\Validation\ValidationException;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
        'services.cpanel' => [
            'enabled' => true,
            'host' => 'cpanel.tokosaas.id',
            'port' => 2083,
            'username' => 'cpuser',
            'api_token' => 'SUPERSECRETTOKEN123',
            'verify_ssl' => false,
            'timeout' => 15,
            'db_user' => 'cpuser_app',
            'db_prefix' => null,
            'manage_subdomains' => true,
            'root_domain' => 'saas-toko-online.test',
            'subdomain_docroot' => '/home/cpuser/public_html',
        ],
    ]);
});

test('registering a new user with a store automatically creates the subdomain in cpanel', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/addsubdomain*' => Http::response([
            'status' => 1,
            'errors' => null,
            'data' => 1,
        ]),
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/delsubdomain*' => Http::response([
            'status' => 1,
            'errors' => null,
            'data' => 1,
        ]),
    ]);

    $action = app(CreateNewUser::class);
    $user = $action->create([
        'name' => 'Pemilik Baru',
        'email' => 'pemilik@example.com',
        'password' => 'PasswordKuat123!',
        'password_confirmation' => 'PasswordKuat123!',
        'store_name' => 'Toko Cpanel',
        'store_slug' => 'toko-cpanel',
    ]);

    $store = $user->stores()->first();
    expect($store)->not->toBeNull()
        ->and($store->isProvisioned())->toBeTrue();

    Http::assertSent(function (Request $request): bool {
        return str_starts_with($request->url(), 'https://cpanel.tokosaas.id:2083/execute/SubDomain/addsubdomain')
            && $request->hasHeader('Authorization', 'cpanel cpuser:SUPERSECRETTOKEN123')
            && ($request['domain'] ?? null) === 'toko-cpanel'
            && ($request['rootdomain'] ?? null) === 'saas-toko-online.test'
            && ($request['dir'] ?? null) === 'public_html';
    });

    app(StoreProvisioner::class)->deprovision($store);

    Http::assertSent(function (Request $request): bool {
        return str_starts_with($request->url(), 'https://cpanel.tokosaas.id:2083/execute/SubDomain/delsubdomain')
            && ($request['domain'] ?? null) === 'toko-cpanel.saas-toko-online.test';
    });
});

test('failed cpanel subdomain creation rolls back user store and tenant cleanly during registration', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/addsubdomain*' => Http::response([
            'status' => 0,
            'errors' => ['The subdomain already exists in Apache configuration.'],
        ]),
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/delsubdomain*' => Http::response([
            'status' => 0,
            'errors' => ['The domain does not exist.'],
        ]),
    ]);

    $action = app(CreateNewUser::class);

    expect(fn () => $action->create([
        'name' => 'Gagal Daftar',
        'email' => 'gagal@example.com',
        'password' => 'PasswordKuat123!',
        'password_confirmation' => 'PasswordKuat123!',
        'store_name' => 'Toko Gagal',
        'store_slug' => 'toko-gagal',
    ]))->toThrow(ValidationException::class);

    expect(User::where('email', 'gagal@example.com')->exists())->toBeFalse()
        ->and(Store::where('slug', 'toko-gagal')->exists())->toBeFalse()
        ->and(Tenant::count())->toBe(0)
        ->and(DB::table('domains')->where('domain', 'toko-gagal.saas-toko-online.test')->exists())->toBeFalse();
});

test('cpanel mysql database manager creates database grants privileges and deletes database via uapi', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/Mysql/list_databases*' => Http::response([
            'status' => 1,
            'data' => [
                ['database' => 'cpuser_central'],
            ],
        ]),
        'https://cpanel.tokosaas.id:2083/execute/Mysql/create_database*' => Http::response([
            'status' => 1,
            'data' => 1,
        ]),
        'https://cpanel.tokosaas.id:2083/execute/Mysql/set_privileges_on_database*' => Http::response([
            'status' => 1,
            'data' => 1,
        ]),
        'https://cpanel.tokosaas.id:2083/execute/Mysql/delete_database*' => Http::response([
            'status' => 1,
            'data' => 1,
        ]),
    ]);

    $cpanel = app(CpanelService::class);
    $dbName = $cpanel->formatTenantDatabaseName('550e8400-e29b-41d4-a716-446655440000');

    expect($dbName)->toBe('cpuser_t_550e8400e29b41d4a716446655440000')
        ->and(strlen($dbName))->toBeLessThanOrEqual(64)
        ->and($dbName)->not->toContain('-');

    $tenant = new Tenant(['id' => '550e8400-e29b-41d4-a716-446655440000']);
    $tenant->setInternal('db_name', $dbName);

    $manager = app(CpanelMySQLDatabaseManager::class);

    expect($manager->databaseExists($dbName))->toBeFalse()
        ->and($manager->databaseExists('cpuser_central'))->toBeTrue()
        ->and($manager->createDatabase($tenant))->toBeTrue()
        ->and($manager->deleteDatabase($tenant))->toBeTrue();

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/Mysql/create_database')
        && ($r['name'] ?? null) === $dbName);

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/Mysql/set_privileges_on_database')
        && ($r['user'] ?? null) === 'cpuser_app'
        && ($r['database'] ?? null) === $dbName
        && ($r['privileges'] ?? null) === 'ALL PRIVILEGES');

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/Mysql/delete_database')
        && ($r['name'] ?? null) === $dbName);
});

test('cpanel database creation rolls back created database if privilege grant fails', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/Mysql/create_database*' => Http::response([
            'status' => 1,
        ]),
        'https://cpanel.tokosaas.id:2083/execute/Mysql/set_privileges_on_database*' => Http::response([
            'status' => 0,
            'errors' => ['The MySQL user cpuser_app does not exist.'],
        ]),
        'https://cpanel.tokosaas.id:2083/execute/Mysql/delete_database*' => Http::response([
            'status' => 1,
        ]),
    ]);

    $cpanel = app(CpanelService::class);

    expect(fn () => $cpanel->createDatabase('cpuser_t_abc123456789'))
        ->toThrow(CpanelApiException::class, 'cpuser_app does not exist');

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/Mysql/delete_database')
        && ($r['name'] ?? null) === 'cpuser_t_abc123456789');
});

test('cpanel service derives 8-char truncated prefix from central database name and protects central db from deletion', function () {
    config([
        'services.cpanel.username' => 'hamdaniilham',
        'services.cpanel.db_prefix' => null,
        'tenancy.database.central_connection' => 'mysql',
        'database.connections.mysql.database' => 'hamdanii_central',
    ]);

    $cpanel = app(CpanelService::class);

    expect($cpanel->databasePrefix())->toBe('hamdanii_t_');

    expect(fn () => $cpanel->deleteDatabase('hamdanii_central'))
        ->toThrow(CpanelApiException::class, 'Menolak menghapus database central');
});

test('external custom domains are skipped by cpanel subdomain uapi while platform subdomains are provisioned and pruned', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/addsubdomain*' => Http::response(['status' => 1]),
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/delsubdomain*' => Http::response(['status' => 1]),
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), [
        'name' => 'Toko Custom',
        'slug' => 'awal-slug',
        'custom_domain' => 'belanja.brandku.id',
        'is_active' => true,
    ]);

    $store = Store::firstOrFail();

    // Platform fallback subdomain is created in cPanel, custom domain is NOT sent to SubDomain::addsubdomain
    Http::assertSentCount(1);
    Http::assertSent(fn (Request $r): bool => ($r['domain'] ?? null) === 'awal-slug');

    // Backdate the initial subdomain > 30 days and change to a new subdomain
    DB::table('domains')
        ->where('domain', 'awal-slug.saas-toko-online.test')
        ->update(['created_at' => now()->subDays(31)]);

    app(StoreProvisioner::class)->changeDomain($store, 'baru-slug');

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/SubDomain/addsubdomain')
        && ($r['domain'] ?? null) === 'baru-slug');

    Http::assertSent(fn (Request $r): bool => str_starts_with($r->url(), 'https://cpanel.tokosaas.id:2083/execute/SubDomain/delsubdomain')
        && ($r['domain'] ?? null) === 'awal-slug.saas-toko-online.test');

    app(StoreProvisioner::class)->deprovision($store);
    $store->delete();
});

test('diagnostic command verifies uapi connection', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/Mysql/list_databases*' => Http::response([
            'status' => 1,
            'data' => [['database' => 'cpuser_central']],
        ]),
        'https://cpanel.tokosaas.id:2083/execute/SubDomain/listsubdomains*' => Http::response([
            'status' => 1,
            'data' => [['domain' => 'demo.saas-toko-online.test']],
        ]),
    ]);

    $this->artisan('tenancy:cpanel-check')
        ->expectsOutputToContain('Koneksi cPanel UAPI berhasil diverifikasi.')
        ->assertSuccessful();
});

test('cpanel api exceptions never leak the api token', function () {
    Http::fake([
        'https://cpanel.tokosaas.id:2083/execute/*' => Http::response('Unauthorized', 401),
    ]);

    try {
        app(CpanelService::class)->checkConnection();
        $this->fail('Expected CpanelApiException was not thrown.');
    } catch (CpanelApiException $e) {
        expect($e->getMessage())->not->toContain('SUPERSECRETTOKEN123');
    }
});

test('cpanel service supports local cli uapi binary without hitting port 2083', function () {
    config([
        'services.cpanel.driver' => 'cli',
        'services.cpanel.uapi_binary' => '/usr/bin/uapi',
        'services.cpanel.api_token' => '',
    ]);

    Process::fake([
        '*' => Process::result(output: json_encode([
            'apiversion' => 3,
            'module' => 'Mysql',
            'func' => 'create_database',
            'result' => [
                'status' => 1,
                'errors' => null,
                'data' => 1,
            ],
        ], JSON_THROW_ON_ERROR)),
    ]);

    $cpanel = app(CpanelService::class);
    $cpanel->createDatabase('cpuser_t_1234567890abcdef');

    expect($cpanel->activeTransport())->toBe('cli (/usr/bin/uapi)');

    Process::assertRan(fn ($process): bool => is_array($process->command)
        && in_array('/usr/bin/uapi', $process->command, true)
        && in_array('--output=json', $process->command, true)
        && in_array('set_privileges_on_database', $process->command, true)
        && in_array('privileges=ALL PRIVILEGES', $process->command, true));
});

test('cpanel service falls back from firewalled 127.0.0.1:2083 to cpanel.domain port 443 proxy automatically', function () {
    config([
        'services.cpanel.driver' => 'http',
        'services.cpanel.host' => '127.0.0.1',
        'services.cpanel.port' => 2083,
        'services.cpanel.root_domain' => 'tokosaas.id',
    ]);

    Http::fake([
        'https://127.0.0.1:2083/*' => fn () => throw new ConnectionException('cURL error 7: Failed to connect to 127.0.0.1 port 2083: Connection refused'),
        'https://cpanel.tokosaas.id/execute/Mysql/list_databases*' => Http::response([
            'status' => 1,
            'data' => [['database' => 'cpuser_central']],
        ]),
    ]);

    $cpanel = app(CpanelService::class);

    expect($cpanel->databaseExists('cpuser_central'))->toBeTrue()
        ->and($cpanel->activeTransport())->toBe('http (https://cpanel.tokosaas.id)');
});

test('cpanel service accepts full browser url in CPANEL_HOST and blocks cpanel service subdomain slugs', function () {
    config([
        'services.cpanel.host' => 'https://srv42.hostingprovider.co.id:2083/cpsess123456/frontend/jupiter/index.html',
        'services.cpanel.port' => 2083,
    ]);

    Http::fake([
        'https://srv42.hostingprovider.co.id:2083/execute/Mysql/list_databases*' => Http::response([
            'status' => 1,
            'data' => [],
        ]),
    ]);

    $cpanel = app(CpanelService::class);

    expect($cpanel->databaseExists('cpuser_t_none'))->toBeFalse()
        ->and(StoreProvisioner::isReservedSlug('cpanel'))->toBeTrue()
        ->and(StoreProvisioner::isReservedSlug('whm'))->toBeTrue()
        ->and(StoreProvisioner::isReservedSlug('webmail'))->toBeTrue();
});

test('cpanel service auto-appends public when subdomain docroot points to laravel project root instead of public folder', function () {
    $projectDirName = basename(base_path());
    $parentUsername = basename(dirname(base_path()));

    if (preg_match('/^[a-zA-Z0-9_]+$/', $parentUsername) !== 1) {
        $this->markTestSkipped('Parent directory name is not a valid cPanel username format.');
    }

    config([
        'services.cpanel.username' => $parentUsername,
        'services.cpanel.subdomain_docroot' => $projectDirName,
    ]);

    $cpanel = app(CpanelService::class);

    expect($cpanel->resolveSubdomainDocroot())->toEndWith($projectDirName.'/public');
});
