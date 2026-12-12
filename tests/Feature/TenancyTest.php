<?php

use App\Models\Tenant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;

function insertTenantRow(string $domain): string
{
    $tenantId = (string) Str::uuid();

    DB::table('tenants')->insert([
        'id' => $tenantId,
        'data' => json_encode([]),
        'created_at' => now(),
        'updated_at' => now(),
    ]);
    DB::table('domains')->insert([
        'domain' => $domain,
        'tenant_id' => $tenantId,
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    return $tenantId;
}

beforeEach(function () {
    // Identification/routing only: skip DB/cache/filesystem bootstrappers in tests.
    // Real tenant database creation + migration is covered by the dev-environment
    // verification (MariaDB) — creating file databases inside the in-memory
    // sqlite test transaction is not supported by RefreshDatabase.
    config(['tenancy.bootstrappers' => []]);
});

test('tenancy is configured with the app tenant model and one central domain', function () {
    expect(config('tenancy.models.tenant'))->toBe(Tenant::class)
        ->and(config('tenancy.identification.central_domains'))->toHaveCount(1)
        ->and(config('tenancy.identification.central_domains')[0])->toBe('saas-toko-online.test');
});

test('tenant domain identifies the tenant and serves the tenant route', function () {
    $tenantId = insertTenantRow('tenant1.saas-toko-online.test');

    $this->get('http://tenant1.saas-toko-online.test/')
        ->assertOk()
        ->assertSee($tenantId)
        ->assertDontSee('tenant'.$tenantId);
});

test('unknown tenant domain returns 404', function () {
    $this->get('http://unknown.saas-toko-online.test/')
        ->assertNotFound();
});

test('central domain still serves the central home page', function () {
    insertTenantRow('tenant1.saas-toko-online.test');

    $this->get('http://saas-toko-online.test/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('welcome'));
});
