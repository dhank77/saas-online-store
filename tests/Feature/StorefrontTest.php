<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use Inertia\Testing\AssertableInertia as Assert;

test('guest can view active storefront with only active products', function () {
    $store = Store::factory()->create(['is_active' => true]);
    Product::factory()->for($store)->create(['name' => 'Kopi', 'is_active' => true]);
    Product::factory()->for($store)->create(['name' => 'Teh Rahasia', 'is_active' => false]);

    $this->get(route('storefront.show', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/show')
            ->where('store.slug', $store->slug)
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Kopi')
        );
});

test('inactive store returns 404 on storefront', function () {
    $store = Store::factory()->inactive()->create();

    $this->get(route('storefront.show', $store))->assertNotFound();
});

test('guest can view active product detail page', function () {
    $store = Store::factory()->create();
    $product = Product::factory()->for($store)->create(['is_active' => true]);

    $this->get(route('storefront.product', [$store, $product]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/product')
            ->where('product.slug', $product->slug)
        );
});

test('inactive product detail returns 404', function () {
    $store = Store::factory()->create();
    $product = Product::factory()->for($store)->inactive()->create();

    $this->get(route('storefront.product', [$store, $product]))->assertNotFound();
});

test('product from another store is not reachable through this storefront', function () {
    $storeA = Store::factory()->create();
    $storeB = Store::factory()->create();
    $productB = Product::factory()->for($storeB)->create();

    $this->get(route('storefront.product', [$storeA, $productB]))->assertNotFound();
});

test('storefront can be searched and filtered by category', function () {
    $store = Store::factory()->create();
    $minuman = Category::factory()->for($store)->create(['name' => 'Minuman']);
    $makanan = Category::factory()->for($store)->create(['name' => 'Makanan']);

    Product::factory()->for($store)->create(['name' => 'Kopi Susu', 'category_id' => $minuman->id]);
    Product::factory()->for($store)->create(['name' => 'Kopi Bubuk', 'category_id' => $makanan->id]);
    Product::factory()->for($store)->create(['name' => 'Teh Manis', 'category_id' => $minuman->id]);

    $this->get(route('storefront.show', [$store, 'search' => 'kopi']))
        ->assertInertia(fn (Assert $page) => $page->has('products.data', 2));

    $this->get(route('storefront.show', [$store, 'category' => $minuman->slug]))
        ->assertInertia(fn (Assert $page) => $page->has('products.data', 2));
});
