<?php

use App\Models\Store;
use App\Models\Tenant;
use App\Models\User;
use App\Services\CustomDomainService;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

test('guests are redirected to login when accessing stores', function () {
    $this->get(route('stores.index'))->assertRedirect(route('login'));
});

test('user can create a store with a custom subdomain and a tenant database is provisioned', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('stores.store'), [
        'name' => 'Toko Berkah Jaya',
        'slug' => 'berkah-jaya',
        'description' => 'Toko kelontong',
        'is_active' => true,
    ]);

    $store = Store::first();
    $response->assertRedirect(route('stores.show', $store));

    expect($store->user_id)->toBe($user->id)
        ->and($store->slug)->toBe('berkah-jaya')
        ->and($store->tenant_id)->not->toBeNull()
        ->and($store->subscription_status)->toBe('trial')
        ->and($store->trial_ends_at)->not->toBeNull();

    $domain = DB::table('domains')->where('tenant_id', $store->tenant_id)->first();
    expect($domain?->domain)->toBe('berkah-jaya.saas-toko-online.test');

    $store->delete();
});

test('slug falls back to a slug generated from the store name', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), ['name' => 'Toko Otomatis']);

    $store = Store::first();
    expect($store->slug)->toBe('toko-otomatis')
        ->and($store->tenant_id)->not->toBeNull();

    $store->delete();
});

test('reserved subdomain labels are rejected', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('stores.store'), ['name' => 'Admin Shop', 'slug' => 'admin'])
        ->assertSessionHasErrors('slug');

    expect(Store::count())->toBe(0);
});

test('invalid subdomain formats are rejected', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('stores.store'), ['name' => 'X', 'slug' => 'Toko Berkah!'])
        ->assertSessionHasErrors('slug');
});

test('duplicate subdomain is rejected by validation', function () {
    $user = User::factory()->create();
    $existing = Store::factory()->for($user)->create(['slug' => 'sudah-ada']);

    try {
        $this->actingAs($user)
            ->post(route('stores.store'), ['name' => 'Baru', 'slug' => 'sudah-ada'])
            ->assertSessionHasErrors('slug');
    } finally {
        $existing->delete();
    }
});

test('user can update own store name without changing the subdomain', function () {
    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create(['name' => 'Nama Lama', 'slug' => 'nama-lama']);

    $this->actingAs($user)
        ->put(route('stores.update', $store), ['name' => 'Nama Baru', 'is_active' => false])
        ->assertRedirect(route('stores.show', $store->fresh()));

    expect($store->fresh()->name)->toBe('Nama Baru')
        ->and($store->fresh()->slug)->toBe('nama-lama')
        ->and($store->fresh()->is_active)->toBeFalse();
});

test('changing the subdomain adds the new domain to the tenant', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), ['name' => 'Pindah Toko', 'slug' => 'pindah-lama']);
    $store = Store::first();

    try {
        $this->actingAs($user)
            ->put(route('stores.update', $store), ['name' => 'Pindah Toko', 'slug' => 'pindah-baru', 'is_active' => true]);

        $domains = DB::table('domains')
            ->where('tenant_id', $store->fresh()->tenant_id)
            ->pluck('domain');

        expect($store->fresh()->slug)->toBe('pindah-baru')
            ->and($domains)->toContain('pindah-lama.saas-toko-online.test')
            ->and($domains)->toContain('pindah-baru.saas-toko-online.test');
    } finally {
        $store->delete();
    }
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

test('deleting a store also deletes its tenant and database', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), ['name' => 'Hapus Aku', 'slug' => 'hapus-aku']);
    $store = Store::first();
    $tenantId = $store->tenant_id;

    $this->actingAs($user)->delete(route('stores.destroy', $store))
        ->assertRedirect(route('dashboard'));

    expect(Store::find($store->id))->toBeNull()
        ->and(Tenant::find($tenantId))->toBeNull();
});

test('paket standar allows only one store per account', function () {
    $user = User::factory()->create();
    $first = Store::factory()->for($user)->create();

    try {
        $this->actingAs($user)
            ->post(route('stores.store'), ['name' => 'Toko Kedua', 'slug' => 'toko-kedua'])
            ->assertSessionHasErrors('name');

        expect($user->stores()->count())->toBe(1);
    } finally {
        $first->delete();
    }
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

test('user can create a store with a custom domain', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), [
        'name' => 'Toko Custom',
        'slug' => 'toko-custom',
        'custom_domain' => 'toko.kedai.jabardigital.id',
        'is_active' => true,
    ]);

    $store = Store::first();

    expect($store->custom_domain)->toBe('toko.kedai.jabardigital.id')
        ->and($store->domain)->toBe('toko.kedai.jabardigital.id');

    $domains = DB::table('domains')
        ->where('tenant_id', $store->tenant_id)
        ->pluck('domain');

    expect($domains)->toContain('toko.kedai.jabardigital.id')
        ->and($domains)->toContain('toko-custom.saas-toko-online.test');

    $store->delete();
});

test('updating a store to set a custom domain creates the domain row', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('stores.store'), ['name' => 'Pindah Custom', 'slug' => 'pindah-custom']);
    $store = Store::first();

    try {
        $this->actingAs($user)
            ->put(route('stores.update', $store), [
                'name' => 'Pindah Custom',
                'slug' => 'pindah-custom',
                'custom_domain' => 'toko.kedai.jabardigital.id',
                'is_active' => true,
            ]);

        $store = $store->fresh();

        expect($store->custom_domain)->toBe('toko.kedai.jabardigital.id')
            ->and($store->domain)->toBe('toko.kedai.jabardigital.id');

        $domains = DB::table('domains')
            ->where('tenant_id', $store->tenant_id)
            ->pluck('domain');

        expect($domains)->toContain('toko.kedai.jabardigital.id')
            ->and($domains)->toContain('pindah-custom.saas-toko-online.test');
    } finally {
        $store->delete();
    }
});

test('duplicate custom domain is rejected', function () {
    $user1 = User::factory()->create();
    $user2 = User::factory()->create();

    $this->actingAs($user1)->post(route('stores.store'), [
        'name' => 'A',
        'slug' => 'a-slug',
        'custom_domain' => 'taken.id',
    ]);

    $this->actingAs($user2)
        ->post(route('stores.store'), [
            'name' => 'B',
            'slug' => 'b-slug',
            'custom_domain' => 'taken.id',
        ])
        ->assertSessionHasErrors('custom_domain');

    expect(Store::count())->toBe(1);
});

test('invalid custom domain format is rejected', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('stores.store'), [
            'name' => 'X',
            'slug' => 'x-slug',
            'custom_domain' => 'bukan-domain',
        ])
        ->assertSessionHasErrors('custom_domain');

    expect(Store::count())->toBe(0);
});

test('custom domain input strips accidental http scheme and rejects central domain', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('stores.store'), [
            'name' => 'Central Hijack',
            'slug' => 'central-hijack',
            'custom_domain' => 'saas-toko-online.test',
        ])
        ->assertSessionHasErrors('custom_domain');

    $this->actingAs($user)
        ->post(route('stores.store'), [
            'name' => 'Normalized Custom',
            'slug' => 'normalized-custom',
            'custom_domain' => 'https://Belanja.BrandKu.id/katalog',
            'is_active' => true,
        ])
        ->assertRedirect();

    $store = Store::firstOrFail();
    expect($store->custom_domain)->toBe('belanja.brandku.id');

    $store->delete();
});

test('store pages share domainSetup configuration for custom domain DNS instructions', function () {
    config([
        'services.custom_domain.cname_target' => 'cname.tokosaas.id',
        'services.custom_domain.server_ip' => '203.0.113.45',
    ]);

    $user = User::factory()->create();
    $store = Store::factory()->for($user)->create([
        'slug' => 'toko-instruksi',
        'custom_domain' => 'belanja.tokoku.id',
    ]);

    $this->actingAs($user)
        ->get(route('stores.edit', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('stores/edit')
            ->where('domainSetup.cname_target', 'cname.tokosaas.id')
            ->where('domainSetup.server_ip', '203.0.113.45')
        );
});

test('owner can verify custom domain DNS status and non-owners are forbidden', function () {
    config([
        'services.custom_domain.cname_target' => 'tokosaas.id',
        'services.custom_domain.server_ip' => '203.0.113.88',
    ]);

    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = Store::factory()->for($owner)->create([
        'slug' => 'toko-dns',
        'custom_domain' => 'toko.brandku.id',
    ]);

    $service = app(CustomDomainService::class);
    $this->app->instance(CustomDomainService::class, $service);

    // 1. Pending (no DNS records yet)
    $service->resolveUsing(fn (): array => []);

    $this->actingAs($owner)
        ->getJson(route('stores.domain-check', $store))
        ->assertOk()
        ->assertJson([
            'domain' => 'toko.brandku.id',
            'verified' => false,
            'status' => 'pending',
        ]);

    // 2. Verified via CNAME
    $service->resolveUsing(fn (string $host, int $type): array => $host === 'toko.brandku.id' && $type === DNS_CNAME
        ? [['target' => 'tokosaas.id.']]
        : []);

    $this->actingAs($owner)
        ->getJson(route('stores.domain-check', $store))
        ->assertOk()
        ->assertJson([
            'domain' => 'toko.brandku.id',
            'verified' => true,
            'status' => 'verified',
            'detected_cname' => ['tokosaas.id'],
        ]);

    // 3. Misconfigured (points elsewhere)
    $service->resolveUsing(fn (string $host, int $type): array => $host === 'toko.brandku.id' && $type === DNS_A
        ? [['ip' => '198.51.100.99']]
        : []);

    $this->actingAs($owner)
        ->getJson(route('stores.domain-check', $store))
        ->assertOk()
        ->assertJson([
            'domain' => 'toko.brandku.id',
            'verified' => false,
            'status' => 'misconfigured',
            'detected_ips' => ['198.51.100.99'],
        ]);

    // 4. Other users cannot check someone else's store
    $this->actingAs($other)
        ->getJson(route('stores.domain-check', $store))
        ->assertForbidden();
});
