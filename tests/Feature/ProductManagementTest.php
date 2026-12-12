<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;

test('owner can create category and product in own store', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)
        ->post(route('categories.store', $store), ['name' => 'Minuman'])
        ->assertRedirect(route('categories.index', $store));

    $category = Category::first();
    expect($category->slug)->toBe('minuman');

    $this->actingAs($user)
        ->post(route('products.store', $store), [
            'name' => 'Kopi Susu',
            'category_id' => $category->id,
            'price' => 25000,
            'stock' => 10,
            'is_active' => true,
        ])
        ->assertRedirect(route('products.index', $store));

    $product = Product::first();
    expect($product->store_id)->toBe($store->id)
        ->and($product->category_id)->toBe($category->id)
        ->and($product->slug)->toBe('kopi-susu')
        ->and($product->price)->toBe(25000);
});

test('non owner cannot manage categories or products of another store', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    $category = Category::factory()->for($store)->create();
    $product = Product::factory()->for($store)->create();

    $this->actingAs($other)->get(route('products.index', $store))->assertForbidden();
    $this->actingAs($other)->get(route('categories.index', $store))->assertForbidden();

    $this->actingAs($other)
        ->post(route('products.store', $store), ['name' => 'X', 'price' => 1, 'stock' => 1])
        ->assertForbidden();

    $this->actingAs($other)
        ->put(route('products.update', [$store, $product]), ['name' => 'X', 'price' => 1, 'stock' => 1])
        ->assertForbidden();

    $this->actingAs($other)->delete(route('products.destroy', [$store, $product]))->assertForbidden();
    $this->actingAs($other)->delete(route('categories.destroy', [$store, $category]))->assertForbidden();

    expect($product->fresh())->not->toBeNull();
});

test('product cannot reference a category from another store', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();
    $otherStore = Store::factory()->for($user)->create();
    $foreignCategory = Category::factory()->for($otherStore)->create();

    $this->actingAs($user)
        ->post(route('products.store', $store), [
            'name' => 'Produk',
            'category_id' => $foreignCategory->id,
            'price' => 1000,
            'stock' => 1,
        ])
        ->assertSessionHasErrors('category_id');
});

test('owner can update and delete product', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();
    $product = Product::factory()->for($store)->create(['name' => 'Lama']);

    $this->actingAs($user)
        ->put(route('products.update', [$store, $product]), [
            'name' => 'Baru',
            'price' => 99000,
            'stock' => 3,
            'is_active' => false,
            'category_id' => null,
        ])
        ->assertRedirect(route('products.index', $store));

    expect($product->fresh()->name)->toBe('Baru')
        ->and($product->fresh()->slug)->toBe('baru')
        ->and($product->fresh()->is_active)->toBeFalse();

    $this->actingAs($user)
        ->delete(route('products.destroy', [$store, $product->fresh()]))
        ->assertRedirect(route('products.index', $store));

    expect(Product::find($product->id))->toBeNull();
});

test('product slugs are unique per store but may repeat across stores', function () {
    $user = User::factory()->create();
    $storeA = Store::factory()->for($user)->create();
    $storeB = Store::factory()->for($user)->create();

    Product::factory()->for($storeA)->create(['name' => 'Kopi', 'slug' => 'kopi']);
    $second = Product::factory()->for($storeA)->create(['name' => 'Kopi', 'slug' => 'kopi']);
    $otherStore = Product::factory()->for($storeB)->create(['name' => 'Kopi', 'slug' => 'kopi']);

    expect($second->slug)->toBe('kopi-2')
        ->and($otherStore->slug)->toBe('kopi');
});

test('product creation validates price and stock are non negative integers', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)
        ->post(route('products.store', $store), ['name' => 'X', 'price' => -5, 'stock' => -1])
        ->assertSessionHasErrors(['price', 'stock']);
});

test('nested binding prevents managing a product through the wrong store', function () {
    $user = User::factory()->create();
    $storeA = Store::factory()->for($user)->create();
    $storeB = Store::factory()->for($user)->create();
    $product = Product::factory()->for($storeA)->create();

    $this->actingAs($user)
        ->get(route('products.edit', [$storeB, $product]))
        ->assertNotFound();
});
