<?php

use App\Models\Store;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when accessing stores', function () {
    $this->get(route('stores.index'))->assertRedirect(route('login'));
});

test('user can create a store and slug is generated from the name', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('stores.store'), [
        'name' => 'Toko Berkah Jaya',
        'description' => 'Toko kelontong',
        'is_active' => true,
    ]);

    $store = Store::first();
    $response->assertRedirect(route('stores.show', $store));
    expect($store->user_id)->toBe($user->id)
        ->and($store->slug)->toBe('toko-berkah-jaya')
        ->and($store->is_active)->toBeTrue();
});

test('duplicate store names get a unique slug', function () {
    $user = User::factory()->create();
    Store::factory()->for($user)->create(['name' => 'Toko Sama', 'slug' => 'toko-sama']);

    $this->actingAs($user)->post(route('stores.store'), ['name' => 'Toko Sama']);

    expect(Store::where('slug', 'toko-sama-2')->exists())->toBeTrue();
});

test('user can update own store and slug follows the new name', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create(['name' => 'Nama Lama']);

    $this->actingAs($user)
        ->put(route('stores.update', $store), ['name' => 'Nama Baru', 'is_active' => false])
        ->assertRedirect(route('stores.show', $store->fresh()));

    expect($store->fresh()->name)->toBe('Nama Baru')
        ->and($store->fresh()->slug)->toBe('nama-baru')
        ->and($store->fresh()->is_active)->toBeFalse();
});

test('user cannot view update or delete another users store', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = Store::factory()->for($owner)->create();

    $this->actingAs($other)->get(route('stores.show', $store))->assertForbidden();
    $this->actingAs($other)->get(route('stores.edit', $store))->assertForbidden();
    $this->actingAs($other)->put(route('stores.update', $store), ['name' => 'Dibajak'])->assertForbidden();
    $this->actingAs($other)->delete(route('stores.destroy', $store))->assertForbidden();

    expect($store->fresh())->not->toBeNull()
        ->and($store->fresh()->name)->not->toBe('Dibajak');
});

test('user can delete own store', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)->delete(route('stores.destroy', $store))
        ->assertRedirect(route('dashboard'));

    expect(Store::find($store->id))->toBeNull();
});

test('store creation validates required name', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('stores.store'), ['name' => ''])
        ->assertSessionHasErrors('name');
});

test('dashboard only lists the authenticated users stores', function () {
    $user = User::factory()->create();
    Store::factory()->for($user)->count(2)->create();
    Store::factory()->count(3)->create();

    $this->actingAs($user)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('stores', 2)
        );
});

test('store index only lists own stores', function () {
    $user = User::factory()->create();
    Store::factory()->for($user)->create(['name' => 'Milikku']);
    Store::factory()->create(['name' => 'Milik Orang']);

    $this->actingAs($user)->get(route('stores.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('stores/index')
            ->has('stores', 1)
            ->where('stores.0.name', 'Milikku')
        );
});
