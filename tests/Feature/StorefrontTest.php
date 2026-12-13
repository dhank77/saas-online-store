<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Services\StoreProvisioner;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

function provisionedStore(array $attributes = []): Store
{
    $store = Store::factory()->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

afterEach(function () {
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

test('guest can view active tenant storefront with only active products', function () {
    $store = provisionedStore();
    app(StoreProvisioner::class)->withTenant($store, function () {
        Product::create(['name' => 'Kopi', 'price' => 1000, 'stock' => 3, 'is_active' => true]);
        Product::create(['name' => 'Teh Rahasia', 'price' => 1000, 'stock' => 3, 'is_active' => false]);
    });

    $this->get('http://'.$store->domain)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/show')
            ->where('store.slug', $store->slug)
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Kopi')
        );
});

test('inactive store returns 404 on its subdomain', function () {
    $store = provisionedStore(['is_active' => false]);

    $this->get('http://'.$store->domain)->assertNotFound();
});

test('guest can view active product detail page on the tenant subdomain', function () {
    $store = provisionedStore();
    $product = app(StoreProvisioner::class)->withTenant($store, fn () => Product::create(['name' => 'Kopi', 'price' => 1000, 'stock' => 1, 'is_active' => true]));

    $this->get('http://'.$store->domain.'/'.$product->slug)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/product')
            ->where('product.slug', $product->slug)
        );
});

test('inactive product detail returns 404', function () {
    $store = provisionedStore();
    $product = app(StoreProvisioner::class)->withTenant($store, fn () => Product::create(['name' => 'Rahasia', 'price' => 1, 'stock' => 1, 'is_active' => false]));

    $this->get('http://'.$store->domain.'/'.$product->slug)->assertNotFound();
});

test('product from another tenant is not reachable through this subdomain', function () {
    $storeA = provisionedStore();
    $storeB = provisionedStore();
    $productA = app(StoreProvisioner::class)->withTenant($storeA, fn () => Product::create(['name' => 'Milik A', 'price' => 1, 'stock' => 1]));

    $this->get('http://'.$storeB->domain.'/'.$productA->slug)->assertNotFound();
});

test('old subdomain redirects for 30 days then expires', function () {
    $store = provisionedStore(['slug' => 'toko-lama']);

    // Simulate a subdomain change: old domain row kept, store slug updated.
    $store->update(['slug' => 'toko-baru']);
    app(StoreProvisioner::class)->changeDomain($store->fresh(), 'toko-baru');

    $this->get('http://toko-lama.saas-toko-online.test/')
        ->assertRedirect('https://toko-baru.saas-toko-online.test/');

    // Age the old domain row beyond the 30-day redirect window.
    StoreProvisioner::endTenancyIfInitialized();
    DB::table('domains')
        ->where('domain', 'like', 'toko-lama.%')
        ->update(['created_at' => now()->subDays(31)]);

    $this->get('http://toko-lama.saas-toko-online.test/')
        ->assertNotFound();

    $this->get('http://toko-baru.saas-toko-online.test/')
        ->assertOk();
});

test('tenant storefront can be searched and filtered by category', function () {
    $store = provisionedStore();

    app(StoreProvisioner::class)->withTenant($store, function () {
        $minuman = Category::create(['name' => 'Minuman']);
        $makanan = Category::create(['name' => 'Makanan']);

        Product::create(['name' => 'Kopi Susu', 'category_id' => $minuman->id, 'price' => 1, 'stock' => 1]);
        Product::create(['name' => 'Kopi Bubuk', 'category_id' => $makanan->id, 'price' => 1, 'stock' => 1]);
        Product::create(['name' => 'Teh Manis', 'category_id' => $minuman->id, 'price' => 1, 'stock' => 1]);
    });

    $this->get('http://'.$store->domain.'/?search=kopi')
        ->assertInertia(fn (Assert $page) => $page->has('products.data', 2));

    $this->get('http://'.$store->domain.'/?category=minuman')
        ->assertInertia(fn (Assert $page) => $page->has('products.data', 2));
});
