<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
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
});

function createShopFor(User $user, string $slug): Store
{
    StoreProvisioner::endTenancyIfInitialized();

    test()->actingAs($user)->post(route('stores.store'), [
        'name' => 'Toko '.$slug,
        'slug' => $slug,
    ]);

    return Store::where('slug', $slug)->firstOrFail();
}

/**
 * Provision a second shop directly (bypassing the 1-store-per-account HTTP
 * limit) for isolation tests that need two tenants.
 */
function provisionShopFor(User $user, string $slug): Store
{
    StoreProvisioner::endTenancyIfInitialized();

    $store = Store::factory()->for($user)->create([
        'name' => 'Toko '.$slug,
        'slug' => $slug,
    ]);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

function withinTenant(Store $store, callable $callback): mixed
{
    return app(StoreProvisioner::class)->withTenant($store, $callback);
}

test('owner can create category and product in own tenant database', function () {
    $user = User::factory()->create();
    $store = createShopFor($user, 'toko-produk-1');

    try {
        test()->actingAs($user)
            ->post(route('categories.store', $store), ['name' => 'Minuman'])
            ->assertRedirect(route('categories.index', $store));

        $categoryId = withinTenant($store, fn () => Category::first()->id);
        expect(withinTenant($store, fn () => Category::first()->slug))->toBe('minuman');

        test()->actingAs($user)
            ->post(route('products.store', $store), [
                'name' => 'Kopi Susu',
                'category_id' => $categoryId,
                'price' => 25000,
                'stock' => 10,
                'is_active' => true,
            ])
            ->assertRedirect(route('products.index', $store));

        $product = withinTenant($store, fn () => Product::first());
        expect($product->category_id)->toBe($categoryId)
            ->and($product->slug)->toBe('kopi-susu')
            ->and($product->price)->toBe(25000);
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $store));
    }
});

test('non owner cannot manage categories or products of another store', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = createShopFor($owner, 'toko-produk-2');

    try {
        withinTenant($store, function () {
            Category::create(['name' => 'Minuman']);
            Product::create(['name' => 'Kopi', 'price' => 1000, 'stock' => 1]);
        });
        $product = withinTenant($store, fn () => Product::first());
        $category = withinTenant($store, fn () => Category::first());

        test()->actingAs($other)->get(route('products.index', $store))->assertForbidden();
        test()->actingAs($other)->get(route('categories.index', $store))->assertForbidden();

        test()->actingAs($other)
            ->post(route('products.store', $store), ['name' => 'X', 'price' => 1, 'stock' => 1])
            ->assertForbidden();

        test()->actingAs($other)
            ->put(route('products.update', [$store, $product]), ['name' => 'X', 'price' => 1, 'stock' => 1])
            ->assertForbidden();

        test()->actingAs($other)->delete(route('products.destroy', [$store, $product]))->assertForbidden();
        test()->actingAs($other)->delete(route('categories.destroy', [$store, $category]))->assertForbidden();

        expect(withinTenant($store, fn () => Product::count()))->toBe(1);
    } finally {
        test()->actingAs($owner)->delete(route('stores.destroy', $store));
    }
});

test('product cannot reference a category from another tenant', function () {
    $user = User::factory()->create();
    $storeA = createShopFor($user, 'toko-produk-3a');
    $storeB = provisionShopFor($user, 'toko-produk-3b');

    try {
        $foreignCategoryId = withinTenant($storeB, fn () => Category::create(['name' => 'Asing'])->id);

        test()->actingAs($user)
            ->post(route('products.store', $storeA), [
                'name' => 'Produk',
                'category_id' => $foreignCategoryId,
                'price' => 1000,
                'stock' => 1,
            ])
            ->assertSessionHasErrors('category_id');
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $storeA));
        test()->actingAs($user)->delete(route('stores.destroy', $storeB));
    }
});

test('owner can update and delete product', function () {
    $user = User::factory()->create();
    $store = createShopFor($user, 'toko-produk-4');
    $product = withinTenant($store, fn () => Product::create(['name' => 'Lama', 'price' => 5000, 'stock' => 9]));

    try {
        test()->actingAs($user)
            ->put(route('products.update', [$store, $product]), [
                'name' => 'Baru',
                'price' => 99000,
                'stock' => 3,
                'is_active' => false,
                'category_id' => null,
            ])
            ->assertRedirect(route('products.index', $store));

        $updated = withinTenant($store, fn () => Product::first());
        expect($updated->name)->toBe('Baru')
            ->and($updated->slug)->toBe('baru')
            ->and($updated->is_active)->toBeFalse();

        test()->actingAs($user)
            ->delete(route('products.destroy', [$store, $updated]))
            ->assertRedirect(route('products.index', $store));

        expect(withinTenant($store, fn () => Product::count()))->toBe(0);
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $store));
    }
});

test('product slugs can repeat across tenants but are unique within a tenant', function () {
    $user = User::factory()->create();
    $storeA = createShopFor($user, 'toko-produk-5a');
    $storeB = provisionShopFor($user, 'toko-produk-5b');

    try {
        withinTenant($storeA, function () {
            Product::create(['name' => 'Kopi', 'price' => 1, 'stock' => 1]);
            Product::create(['name' => 'Kopi', 'price' => 1, 'stock' => 1]);
        });
        withinTenant($storeB, function () {
            Product::create(['name' => 'Kopi', 'price' => 1, 'stock' => 1]);
        });

        expect(withinTenant($storeA, fn () => Product::orderBy('id')->pluck('slug')->all()))
            ->toBe(['kopi', 'kopi-2'])
            ->and(withinTenant($storeB, fn () => Product::first()->slug))->toBe('kopi');
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $storeA));
        test()->actingAs($user)->delete(route('stores.destroy', $storeB));
    }
});

test('product creation validates price and stock are non negative integers', function () {
    $user = User::factory()->create();
    $store = createShopFor($user, 'toko-produk-6');

    try {
        test()->actingAs($user)
            ->post(route('products.store', $store), ['name' => 'X', 'price' => -5, 'stock' => -1])
            ->assertSessionHasErrors(['price', 'stock']);
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $store));
    }
});

test('owner can adjust stock in and out but stock never goes negative', function () {
    $user = User::factory()->create();
    $other = User::factory()->create();
    $store = createShopFor($user, 'toko-produk-8');
    $product = withinTenant($store, fn () => Product::create(['name' => 'Kopi', 'price' => 5000, 'stock' => 5]));

    try {
        test()->actingAs($user)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'in', 'quantity' => 4])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        expect(withinTenant($store, fn () => Product::firstOrFail()->stock))->toBe(9);

        test()->actingAs($user)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'out', 'quantity' => 3])
            ->assertSessionHasNoErrors();

        expect(withinTenant($store, fn () => Product::firstOrFail()->stock))->toBe(6);

        test()->actingAs($user)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'out', 'quantity' => 99])
            ->assertSessionHasErrors('quantity');

        test()->actingAs($user)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'sideways', 'quantity' => 1])
            ->assertSessionHasErrors('direction');

        test()->actingAs($user)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'in', 'quantity' => 0])
            ->assertSessionHasErrors('quantity');

        expect(withinTenant($store, fn () => Product::firstOrFail()->stock))->toBe(6);

        test()->actingAs($other)
            ->post(route('products.stock', [$store, $product]), ['direction' => 'in', 'quantity' => 1])
            ->assertForbidden();

        expect(withinTenant($store, fn () => Product::firstOrFail()->stock))->toBe(6);
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $store));
    }
});

test('product listing paginates at twelve per page for dashboard and storefront', function () {
    $user = User::factory()->create();
    $store = createShopFor($user, 'toko-produk-9');

    try {
        withinTenant($store, function () {
            foreach (range(1, 14) as $i) {
                Product::create(['name' => 'Produk '.$i, 'price' => 1000, 'stock' => 1]);
            }
        });

        test()->actingAs($user)
            ->get(route('products.index', $store))
            ->assertInertia(fn (Assert $page) => $page
                ->component('products/index')
                ->has('products.data', 12)
                ->where('products.total', 14)
            );

        test()->get('http://'.$store->domain.'/')
            ->assertInertia(fn (Assert $page) => $page
                ->has('products.data', 12)
                ->where('products.total', 14)
            );

        test()->get('http://'.$store->domain.'/?page=2')
            ->assertInertia(fn (Assert $page) => $page
                ->has('products.data', 2)
            );
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $store));
    }
});

test('product from another tenant is not reachable through this stores dashboard', function () {
    $user = User::factory()->create();
    $storeA = createShopFor($user, 'toko-produk-7a');
    $storeB = provisionShopFor($user, 'toko-produk-7b');
    $productA = withinTenant($storeA, fn () => Product::create(['name' => 'Milik A', 'price' => 1, 'stock' => 1]));

    try {
        test()->actingAs($user)
            ->get(route('products.edit', [$storeB, $productA]))
            ->assertNotFound();
    } finally {
        test()->actingAs($user)->delete(route('stores.destroy', $storeA));
        test()->actingAs($user)->delete(route('stores.destroy', $storeB));
    }
});
