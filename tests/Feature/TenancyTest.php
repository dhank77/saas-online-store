<?php

use App\Models\Store;
use App\Models\Tenant;
use App\Services\StoreProvisioner;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

afterEach(function () {
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

test('tenancy is configured with the app tenant model and one central domain', function () {
    expect(config('tenancy.models.tenant'))->toBe(Tenant::class)
        ->and(config('tenancy.identification.central_domains'))->toHaveCount(1)
        ->and(config('tenancy.identification.central_domains')[0])->toBe('saas-toko-online.test');
});

test('provisioned store subdomain identifies the tenant and serves the storefront', function () {
    $store = Store::factory()->create(['slug' => 'tenantku']);
    app(StoreProvisioner::class)->provision($store);

    $this->get('http://tenantku.saas-toko-online.test/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/show')
            ->where('store.slug', 'tenantku')
        );
});

test('unknown tenant subdomain returns 404', function () {
    $this->get('http://tidakada.saas-toko-online.test/')
        ->assertNotFound();
});

test('central domain still serves the central home page', function () {
    $this->get('http://saas-toko-online.test/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('welcome'));
});
