<?php

use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Fortify\Features;

beforeEach(function () {
    $this->skipUnlessFortifyHas(Features::registration());

    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

test('registration screen can be rendered', function () {
    $response = $this->get(route('register'));

    $response->assertOk();
});

test('registration screen preloads claimed store name and slug from query string', function () {
    $response = $this->get(route('register', [
        'store_name' => 'Dapur Kue Sari',
        'store_slug' => 'dapur-kue-sari',
    ]));

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('auth/register')
            ->where('claimedStoreName', 'Dapur Kue Sari')
            ->where('claimedStoreSlug', 'dapur-kue-sari')
        );
});

test('new users can register', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('dashboard', absolute: false));
    expect(Store::count())->toBe(0);
});

test('new users registering with a claimed subdomain automatically provision their store', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Sari Pemilik',
        'email' => 'sari@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'store_name' => 'Dapur Kue Sari',
        'store_slug' => 'dapur-kue-sari',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('dashboard', absolute: false));

    $user = User::where('email', 'sari@example.com')->firstOrFail();
    $store = $user->stores()->first();

    try {
        expect($store)->not->toBeNull()
            ->and($store->name)->toBe('Dapur Kue Sari')
            ->and($store->slug)->toBe('dapur-kue-sari')
            ->and($store->is_active)->toBeTrue()
            ->and($store->subscription_status)->toBe('trial')
            ->and($store->trial_ends_at)->not->toBeNull()
            ->and($store->tenant_id)->not->toBeNull();

        $domain = DB::table('domains')->where('tenant_id', $store->tenant_id)->first();
        expect($domain?->domain)->toBe('dapur-kue-sari.saas-toko-online.test');
    } finally {
        $store?->delete();
    }
});

test('registration rejects reserved claimed subdomains without creating a user', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Admin Wannabe',
        'email' => 'admin-wannabe@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'store_name' => 'Admin Store',
        'store_slug' => 'admin',
    ]);

    $response->assertSessionHasErrors('store_slug');
    $this->assertGuest();
    expect(User::where('email', 'admin-wannabe@example.com')->exists())->toBeFalse()
        ->and(Store::count())->toBe(0);
});

test('registration rejects already taken claimed subdomains without creating a user', function () {
    $owner = User::factory()->create();
    $existing = Store::factory()->for($owner)->create(['slug' => 'kopi-senja']);

    try {
        $response = $this->post(route('register.store'), [
            'name' => 'Budi',
            'email' => 'budi@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'store_name' => 'Kopi Senja Baru',
            'store_slug' => 'kopi-senja',
        ]);

        $response->assertSessionHasErrors('store_slug');
        $this->assertGuest();
        expect(User::where('email', 'budi@example.com')->exists())->toBeFalse();
    } finally {
        $existing->delete();
    }
});

test('registration rejects invalid claimed subdomain formats', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Invalid User',
        'email' => 'invalid@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'store_name' => 'Toko Tidak Valid',
        'store_slug' => 'Toko Berkah!',
    ]);

    $response->assertSessionHasErrors('store_slug');
    $this->assertGuest();
    expect(User::where('email', 'invalid@example.com')->exists())->toBeFalse();
});
