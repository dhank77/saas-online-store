<?php

use App\Models\AdminAuditLog;
use App\Models\BackupRun;
use App\Models\ErrorEvent;
use App\Models\Store;
use App\Models\Tenant;
use App\Models\User;
use App\Services\BackupRestoreService;
use App\Services\BackupService;
use App\Services\StoreProvisioner;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use ZipArchive;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);

    $this->backupRoot = sys_get_temp_dir().DIRECTORY_SEPARATOR.'tokosaas-test-backups-'.uniqid();
    File::makeDirectory($this->backupRoot, 0755, true);

    config([
        'backup.disk' => 'backups',
        'backup.retention_days' => 14,
        'backup.include_tenant_files' => true,
    ]);
    config(['filesystems.disks.backups.root' => $this->backupRoot]);
    Storage::forgetDisk('backups');
});

afterEach(function () {
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }

    Storage::forgetDisk('backups');

    if (is_dir($this->backupRoot)) {
        File::deleteDirectory($this->backupRoot);
    }
});

function backupProvisionedStore(string $slug = 'toko-backup'): Store
{
    $store = Store::factory()->create(['slug' => $slug]);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

test('backup run archives central database, tenant database, and tenant files with a manifest', function () {
    $store = backupProvisionedStore();
    $tenantKey = (string) $store->tenant_id;
    $tenantStorage = storage_path(config('tenancy.filesystem.suffix_base', 'tenant').$tenantKey);
    File::ensureDirectoryExists($tenantStorage.DIRECTORY_SEPARATOR.'products');
    file_put_contents($tenantStorage.DIRECTORY_SEPARATOR.'products'.DIRECTORY_SEPARATOR.'foto.txt', 'isi-foto-produk');

    $run = app(BackupService::class)->run();

    expect($run->status)->toBe(BackupRun::STATUS_COMPLETED)
        ->and($run->tenant_count)->toBe(1)
        ->and($run->size_bytes)->toBeGreaterThan(0)
        ->and(Storage::disk('backups')->exists($run->filename))->toBeTrue();

    $archivePath = Storage::disk('backups')->path($run->filename);
    $zip = new ZipArchive;
    expect($zip->open($archivePath))->toBeTrue();

    expect($zip->locateName('manifest.json'))->not->toBeFalse()
        ->and($zip->locateName('central/database.sql'))->not->toBeFalse()
        ->and($zip->locateName('tenants/'.$tenantKey.'/database.sql'))->not->toBeFalse()
        ->and($zip->locateName('tenants/'.$tenantKey.'/files/products/foto.txt'))->not->toBeFalse();

    $manifest = json_decode((string) $zip->getFromName('manifest.json'), true);

    expect($manifest['version'])->toBe(1)
        ->and($manifest['central']['driver'])->toBe('sqlite')
        ->and($manifest['central']['tables']['stores'])->toBeGreaterThanOrEqual(1)
        ->and($manifest['tenants'])->toHaveCount(1)
        ->and($manifest['tenants'][0]['tenant_id'])->toBe($tenantKey)
        ->and($manifest['tenants'][0]['files']['count'])->toBe(1)
        ->and($manifest['tenants'][0]['database']['tables'])->not->toBeEmpty();

    $zip->close();
});

test('backup:run command creates a backup and prunes old backups and records', function () {
    $service = app(BackupService::class);

    $oldFile = 'tokosaas-backup-20200101-000000-lamaaa.zip';
    Storage::disk('backups')->put($oldFile, 'old-backup');
    $oldPath = Storage::disk('backups')->path($oldFile);
    touch($oldPath, now()->subDays(30)->timestamp);

    $oldRun = BackupRun::factory()->create([
        'filename' => $oldFile,
        'created_at' => now()->subDays(30),
    ]);
    $oldRun->timestamps = false;
    $oldRun->forceFill(['created_at' => now()->subDays(30)])->save();

    $this->artisan('backup:run')->assertSuccessful();

    expect(BackupRun::query()->completed()->count())->toBe(1)
        ->and(Storage::disk('backups')->exists($oldFile))->toBeFalse()
        ->and(BackupRun::query()->whereKey($oldRun->id)->exists())->toBeFalse()
        ->and(Storage::disk('backups')->files())->toHaveCount(1);

    $run = BackupRun::query()->completed()->latest('id')->firstOrFail();

    expect($run->filename)->toStartWith('tokosaas-backup-');
});

test('restore test drills a backup into isolated test points without touching live data', function () {
    $store = backupProvisionedStore();
    $run = app(BackupService::class)->run();

    $liveStoreCount = Store::query()->count();
    $liveTenantCount = Tenant::query()->count();

    $result = app(BackupRestoreService::class)->testRestore($run);

    expect($result['passed'])->toBeTrue()
        ->and($result['message'])->toContain('Restore test lulus');

    $fresh = $run->fresh();

    expect($fresh->restore_test_result)->toBe(BackupRun::RESTORE_PASSED)
        ->and($fresh->restore_tested_at)->not->toBeNull()
        ->and($fresh->restore_test_message)->toContain('1 database tenant')
        ->and(Store::query()->count())->toBe($liveStoreCount)
        ->and(Tenant::query()->count())->toBe($liveTenantCount);
});

test('restore test fails for a missing or tampered archive', function () {
    $missing = BackupRun::factory()->create(['filename' => 'tokosaas-backup-missing.zip']);
    $result = app(BackupRestoreService::class)->testRestore($missing);

    expect($result['passed'])->toBeFalse()
        ->and($missing->fresh()->restore_test_result)->toBe(BackupRun::RESTORE_FAILED);

    $zipPath = $this->backupRoot.DIRECTORY_SEPARATOR.'tokosaas-backup-traversal.zip';
    $zip = new ZipArchive;
    $zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE);
    $zip->addFromString('../evil.sql', 'DROP DATABASE;');
    $zip->addFromString('manifest.json', json_encode([
        'version' => 1,
        'central' => ['driver' => 'sqlite', 'file' => 'central/database.sql', 'tables' => []],
        'tenants' => [],
    ]));
    $zip->close();

    $traversal = BackupRun::factory()->create(['filename' => 'tokosaas-backup-traversal.zip']);
    $result = app(BackupRestoreService::class)->testRestore($traversal);

    expect($result['passed'])->toBeFalse()
        ->and($result['message'])->toContain('tidak aman');
});

test('restore-test command tests the latest backup and audits the result', function () {
    $run = app(BackupService::class)->run();

    $this->artisan('backup:restore-test', ['--latest' => true])->assertSuccessful();

    expect($run->fresh()->restore_test_result)->toBe(BackupRun::RESTORE_PASSED)
        ->and(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_BACKUP_RESTORE_TESTED)->count())->toBe(1);
});

test('admin operations page shows backups and monitoring, and runs manual actions', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->get(route('admin.operations.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/operations/index')
            ->where('monitoring.health_url', url('/up'))
            ->has('backups.data', 0)
            ->has('recentErrors', 0)
        );

    $this->actingAs($admin)
        ->post(route('admin.operations.backup'))
        ->assertRedirect()
        ->assertSessionHas('success');

    $run = BackupRun::query()->completed()->firstOrFail();

    expect(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_BACKUP_CREATED)->count())->toBe(1);

    $this->actingAs($admin)
        ->post(route('admin.operations.restore-test', $run))
        ->assertRedirect()
        ->assertSessionHas('success');

    expect($run->fresh()->restore_test_result)->toBe(BackupRun::RESTORE_PASSED)
        ->and(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_BACKUP_RESTORE_TESTED)->count())->toBe(1);

    ErrorEvent::query()->create([
        'level' => 'error',
        'message' => 'Contoh error',
        'occurred_at' => now(),
    ]);

    config(['monitoring.spike_threshold' => 5, 'monitoring.alert_email' => 'ops@example.com']);
    Mail::fake();

    $this->actingAs($admin)
        ->post(route('admin.operations.monitor-check'))
        ->assertRedirect()
        ->assertSessionHas('success');

    Mail::assertNothingSent();
});

test('admin operations endpoints require admin role', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('admin.operations.index'))->assertForbidden();
    $this->actingAs($user)->post(route('admin.operations.backup'))->assertForbidden();
    $this->actingAs($user)->post(route('admin.operations.monitor-check'))->assertForbidden();
});
