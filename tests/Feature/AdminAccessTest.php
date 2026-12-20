<?php

use App\Models\AdminAuditLog;
use App\Models\PromoCode;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\Tenant;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

afterEach(function () {
    Carbon::setTestNow();
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

/**
 * @return array<string, string>
 */
function adminConfirmedSession(): array
{
    return ['auth.password_confirmed_at' => time()];
}

test('guests are redirected to login from admin pages', function () {
    $this->get(route('admin.dashboard'))->assertRedirect(route('login'));
    $this->get(route('admin.tenants.index'))->assertRedirect(route('login'));
    $this->get(route('admin.operations.index'))->assertRedirect(route('login'));
});

test('regular users and unverified admins cannot access the admin panel', function () {
    $user = User::factory()->create();
    $unverifiedAdmin = User::factory()->admin()->unverified()->create();

    $this->actingAs($user)->get(route('admin.dashboard'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.tenants.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.promos.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.audit.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.operations.index'))->assertForbidden();

    $this->actingAs($unverifiedAdmin)
        ->get(route('admin.dashboard'))
        ->assertRedirect(route('verification.notice'));
});

test('admin dashboard shows growth metrics and recent activity', function () {
    $admin = User::factory()->admin()->create();
    $owner = User::factory()->create();

    $active = Store::factory()->for($owner)->create([
        'subscription_status' => Store::SUBSCRIPTION_ACTIVE,
        'subscription_ends_at' => now()->addDays(20),
    ]);
    Store::factory()->for($owner)->create(['subscription_status' => Store::SUBSCRIPTION_TRIAL]);
    Store::factory()->for($owner)->create(['subscription_status' => Store::SUBSCRIPTION_SUSPENDED]);

    SubscriptionPayment::query()->create([
        'store_id' => $active->id,
        'provider' => 'ipaymu',
        'reference' => 'INV-ADMIN-1',
        'status' => SubscriptionPayment::STATUS_PAID,
        'amount' => 19900,
        'discount_amount' => 0,
        'paid_at' => now(),
    ]);

    PromoCode::factory()->create(['is_active' => true]);

    AdminAuditLog::query()->create([
        'actor_id' => $admin->id,
        'actor_email' => $admin->email,
        'store_id' => $active->id,
        'action' => AdminAuditLog::ACTION_TENANT_SUSPENDED,
        'description' => 'Tenant disuspend',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dashboard')
            ->where('metrics.tenants_total', 3)
            ->where('metrics.active_count', 1)
            ->where('metrics.trial_count', 1)
            ->where('metrics.suspended_count', 1)
            ->where('metrics.revenue_this_month', 19900)
            ->where('metrics.paid_transactions_this_month', 1)
            ->where('metrics.active_promo_codes', 1)
            ->has('recentTenants', 3)
            ->has('recentAuditLogs', 1)
        );
});

test('admin can list and filter tenants and view tenant detail', function () {
    $admin = User::factory()->admin()->create();
    $owner = User::factory()->create(['email' => 'pemilik@example.com', 'name' => 'Pemilik Toko']);
    $store = Store::factory()->for($owner)->create([
        'name' => 'Toko Kopi Nusantara',
        'slug' => 'kopi-nusantara',
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
    ]);
    Store::factory()->create(['name' => 'Toko Lain', 'slug' => 'toko-lain']);

    $this->actingAs($admin)
        ->get(route('admin.tenants.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/tenants/index')
            ->has('tenants.data', 2)
        );

    $this->actingAs($admin)
        ->get(route('admin.tenants.index', ['status' => 'suspended', 'search' => 'pemilik@example.com']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/tenants/index')
            ->has('tenants.data', 1)
            ->where('tenants.data.0.slug', 'kopi-nusantara')
            ->where('tenants.data.0.owner.email', 'pemilik@example.com')
        );

    SubscriptionPayment::query()->create([
        'store_id' => $store->id,
        'provider' => 'ipaymu',
        'reference' => 'INV-DETAIL-1',
        'status' => SubscriptionPayment::STATUS_PAID,
        'amount' => 15000,
        'discount_amount' => 4900,
        'paid_at' => now(),
    ]);

    $this->actingAs($admin)
        ->get(route('admin.tenants.show', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/tenants/show')
            ->where('tenant.slug', 'kopi-nusantara')
            ->where('tenant.subscription_status', 'suspended')
            ->has('payments', 1)
            ->where('payments.0.discount_amount', 4900)
        );
});

test('suspending a tenant requires password confirmation and writes an audit log', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create(['subscription_status' => Store::SUBSCRIPTION_ACTIVE]);

    $this->actingAs($admin)
        ->post(route('admin.tenants.suspend', $store), ['reason' => 'Pelanggaran aturan'])
        ->assertRedirect(route('password.confirm'));

    expect($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE);

    $this->actingAs($admin)
        ->withSession(adminConfirmedSession())
        ->post(route('admin.tenants.suspend', $store), ['reason' => 'Pelanggaran aturan'])
        ->assertRedirect();

    expect($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_SUSPENDED)
        ->and($store->fresh()->suspended_manually_at)->not->toBeNull();

    $log = AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_TENANT_SUSPENDED)->firstOrFail();

    expect($log->actor_id)->toBe($admin->id)
        ->and($log->actor_email)->toBe($admin->email)
        ->and($log->store_id)->toBe($store->id)
        ->and($log->metadata['reason'])->toBe('Pelanggaran aturan')
        ->and($log->metadata['previous_status'])->toBe(Store::SUBSCRIPTION_ACTIVE);
});

test('suspend validates the reason and requires an admin', function () {
    $admin = User::factory()->admin()->create();
    $user = User::factory()->create();
    $store = Store::factory()->create(['subscription_status' => Store::SUBSCRIPTION_ACTIVE]);

    $this->actingAs($admin)
        ->withSession(adminConfirmedSession())
        ->post(route('admin.tenants.suspend', $store), ['reason' => ''])
        ->assertSessionHasErrors('reason');

    $this->actingAs($user)
        ->withSession(adminConfirmedSession())
        ->post(route('admin.tenants.suspend', $store), ['reason' => 'Pelanggaran aturan'])
        ->assertForbidden();

    expect($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE);
});

test('admin can reactivate a suspended tenant with active time remaining', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create([
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
        'subscription_ends_at' => now()->addDays(10),
        'suspended_manually_at' => now(),
    ]);

    $this->actingAs($admin)
        ->post(route('admin.tenants.reactivate', $store), ['note' => 'Sengketa selesai'])
        ->assertRedirect();

    $fresh = $store->fresh();

    expect($fresh->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE)
        ->and($fresh->grace_ends_at)->toBeNull()
        ->and($fresh->suspended_manually_at)->toBeNull()
        ->and(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_TENANT_REACTIVATED)->count())->toBe(1);
});

test('reactivate rejects a tenant whose subscription already ended', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create([
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
        'trial_ends_at' => now()->subDay(),
        'subscription_ends_at' => now()->subDay(),
    ]);

    $this->actingAs($admin)
        ->post(route('admin.tenants.reactivate', $store), [])
        ->assertSessionHasErrors('subscription');

    expect($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_SUSPENDED);
});

test('admin can manually extend a tenant subscription', function () {
    Carbon::setTestNow('2026-12-20 10:00:00');
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create([
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
        'subscription_ends_at' => null,
        'suspended_manually_at' => now(),
    ]);

    $this->actingAs($admin)
        ->post(route('admin.tenants.extend', $store), ['days' => 30, 'note' => 'Kompensasi gangguan'])
        ->assertRedirect();

    $fresh = $store->fresh();

    expect($fresh->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE)
        ->and($fresh->subscription_ends_at?->toDateTimeString())->toBe('2027-01-19 10:00:00')
        ->and($fresh->grace_ends_at)->toBeNull()
        ->and($fresh->suspended_manually_at)->toBeNull();

    $log = AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_TENANT_EXTENDED)->firstOrFail();

    expect($log->metadata['days'])->toBe(30)
        ->and($log->metadata['note'])->toBe('Kompensasi gangguan');
});

test('extend validates days range', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create();

    $this->actingAs($admin)
        ->post(route('admin.tenants.extend', $store), ['days' => 0])
        ->assertSessionHasErrors('days');

    $this->actingAs($admin)
        ->post(route('admin.tenants.extend', $store), ['days' => 366])
        ->assertSessionHasErrors('days');
});

test('deleting a tenant requires password confirmation and matching slug confirmation', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create(['name' => 'Toko Hapus', 'slug' => 'toko-hapus']);
    app(StoreProvisioner::class)->provision($store);
    $store->refresh();

    expect($store->tenant_id)->not->toBeNull();

    $this->actingAs($admin)
        ->delete(route('admin.tenants.destroy', $store), ['confirmation' => 'toko-hapus'])
        ->assertRedirect(route('password.confirm'));

    expect(Store::query()->whereKey($store->id)->exists())->toBeTrue();

    $this->actingAs($admin)
        ->withSession(adminConfirmedSession())
        ->delete(route('admin.tenants.destroy', $store), ['confirmation' => 'salah'])
        ->assertSessionHasErrors('confirmation');

    expect(Store::query()->whereKey($store->id)->exists())->toBeTrue();

    $tenantId = $store->tenant_id;

    $this->actingAs($admin)
        ->withSession(adminConfirmedSession())
        ->delete(route('admin.tenants.destroy', $store), ['confirmation' => 'toko-hapus'])
        ->assertRedirect(route('admin.tenants.index'));

    expect(Store::query()->whereKey($store->id)->exists())->toBeFalse()
        ->and(Tenant::query()->find($tenantId))->toBeNull();

    $log = AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_TENANT_DELETED)->firstOrFail();

    expect($log->store_id)->toBeNull()
        ->and($log->metadata['store_slug'])->toBe('toko-hapus')
        ->and($log->metadata['tenant_id'])->toBe($tenantId);
});

test('admin can filter the audit log page', function () {
    $admin = User::factory()->admin()->create();
    $store = Store::factory()->create();

    AdminAuditLog::query()->create([
        'actor_id' => $admin->id,
        'actor_email' => $admin->email,
        'store_id' => $store->id,
        'action' => AdminAuditLog::ACTION_TENANT_SUSPENDED,
        'description' => 'Tenant disuspend manual',
    ]);
    AdminAuditLog::query()->create([
        'actor_id' => $admin->id,
        'actor_email' => $admin->email,
        'action' => AdminAuditLog::ACTION_PROMO_CREATED,
        'description' => 'Promo dibuat',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.audit.index', ['action' => AdminAuditLog::ACTION_TENANT_SUSPENDED]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/audit/index')
            ->has('logs.data', 1)
            ->where('logs.data.0.action', AdminAuditLog::ACTION_TENANT_SUSPENDED)
            ->has('actions', 2)
        );
});

test('admin promote command grants and revokes the admin role', function () {
    $user = User::factory()->create(['email' => 'calon-admin@example.com']);

    $this->artisan('admin:promote', ['email' => 'calon-admin@example.com'])
        ->assertSuccessful();

    expect($user->fresh()->role)->toBe(User::ROLE_ADMIN)
        ->and($user->fresh()->isAdmin())->toBeTrue();

    $this->artisan('admin:promote', ['email' => 'calon-admin@example.com', '--demote' => true])
        ->assertSuccessful();

    expect($user->fresh()->role)->toBe(User::ROLE_USER)
        ->and($user->fresh()->isAdmin())->toBeFalse();

    $this->artisan('admin:promote', ['email' => 'tidak-ada@example.com'])
        ->assertFailed();
});
