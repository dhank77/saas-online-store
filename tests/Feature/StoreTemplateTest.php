<?php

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

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

test('owner can view the store template selection page with all available templates', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)
        ->get(route('stores.template.edit', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('stores/template')
            ->where('store.slug', $store->slug)
            ->where('store.template', Store::TEMPLATE_DEFAULT)
            ->has('templates', 3)
            ->where('templates.0.key', Store::TEMPLATE_DEFAULT)
            ->where('templates.1.key', Store::TEMPLATE_SEPATU)
            ->where('templates.2.key', Store::TEMPLATE_MIZANSTORE)
        );
});

test('owner can update the store landing page template', function (string $template) {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)
        ->patch(route('stores.template.update', $store), ['template' => $template])
        ->assertRedirect(route('stores.template.edit', $store))
        ->assertSessionHas('success');

    expect($store->fresh()->template)->toBe($template);
})->with([
    'sepatu' => [Store::TEMPLATE_SEPATU],
    'mizanstore' => [Store::TEMPLATE_MIZANSTORE],
    'default' => [Store::TEMPLATE_DEFAULT],
]);

test('updating store template rejects unknown template keys', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create();

    $this->actingAs($user)
        ->patch(route('stores.template.update', $store), ['template' => 'non-existent-template'])
        ->assertSessionHasErrors('template');

    expect($store->fresh()->template)->toBe(Store::TEMPLATE_DEFAULT);
});

test('non-owner cannot view or update another users store template', function () {
    $owner = User::factory()->create();
    $otherUser = User::factory()->create();
    $store = Store::factory()->for($owner)->create();

    $this->actingAs($otherUser)
        ->get(route('stores.template.edit', $store))
        ->assertForbidden();

    $this->actingAs($otherUser)
        ->patch(route('stores.template.update', $store), ['template' => Store::TEMPLATE_SEPATU])
        ->assertForbidden();

    expect($store->fresh()->template)->toBe(Store::TEMPLATE_DEFAULT);
});

test('guest cannot access store template routes', function () {
    $store = Store::factory()->create();

    $this->get(route('stores.template.edit', $store))
        ->assertRedirect(route('login'));

    $this->patch(route('stores.template.update', $store), ['template' => Store::TEMPLATE_SEPATU])
        ->assertRedirect(route('login'));
});

test('public storefront receives the stores selected template', function () {
    $store = Store::factory()->create(['template' => Store::TEMPLATE_MIZANSTORE]);
    app(StoreProvisioner::class)->provision($store);
    $store = $store->fresh();

    $this->get('http://'.$store->domain)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/show')
            ->where('store.slug', $store->slug)
            ->where('store.template', Store::TEMPLATE_MIZANSTORE)
        );
});
