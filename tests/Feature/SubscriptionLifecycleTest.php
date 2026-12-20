<?php

use App\Mail\SubscriptionReminderMail;
use App\Mail\SubscriptionSuspended;
use App\Models\Product;
use App\Models\Store;
use App\Models\SubscriptionReminder;
use App\Models\User;
use App\Services\StoreProvisioner;
use App\Services\SubscriptionLifecycleService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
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

function lifecycleProvisionedStore(array $attributes = []): Store
{
    $store = Store::factory()->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

test('scheduler sends H-2 and H-1 reminders once per billing period', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 08:00:00'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create([
        'subscription_status' => Store::SUBSCRIPTION_TRIAL,
        'trial_ends_at' => now()->addHours(47),
    ]);

    $this->artisan('billing:process')->assertSuccessful();

    Mail::assertSentTimes(SubscriptionReminderMail::class, 1);
    Mail::assertSent(SubscriptionReminderMail::class, function (SubscriptionReminderMail $mail) use ($owner): bool {
        return $mail->hasTo($owner->email)
            && $mail->deadlineLabel === '2 hari'
            && $mail->isTrial === true;
    });
    expect(SubscriptionReminder::query()
        ->where('store_id', $store->id)
        ->where('type', SubscriptionReminder::TYPE_H2)
        ->count())->toBe(1);

    $this->artisan('billing:process')->assertSuccessful();
    Mail::assertSentTimes(SubscriptionReminderMail::class, 1);

    Carbon::setTestNow($store->fresh()->trial_ends_at->copy()->subHours(23));

    $this->artisan('billing:process')->assertSuccessful();

    Mail::assertSentTimes(SubscriptionReminderMail::class, 2);
    Mail::assertSent(SubscriptionReminderMail::class, function (SubscriptionReminderMail $mail): bool {
        return $mail->deadlineLabel === '1 hari';
    });
    expect(SubscriptionReminder::query()
        ->where('store_id', $store->id)
        ->where('type', SubscriptionReminder::TYPE_H1)
        ->count())->toBe(1);

    $this->artisan('billing:process')->assertSuccessful();
    Mail::assertSentTimes(SubscriptionReminderMail::class, 2);
});

test('active subscriptions also receive renewal reminders before their deadline', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 08:00:00'));
    Mail::fake();

    $owner = User::factory()->create();
    Store::factory()->for($owner)->create([
        'subscription_status' => Store::SUBSCRIPTION_ACTIVE,
        'subscription_ends_at' => now()->addHours(30),
    ]);

    app(SubscriptionLifecycleService::class)->processDue();

    Mail::assertSentTimes(SubscriptionReminderMail::class, 1);
    Mail::assertSent(SubscriptionReminderMail::class, function (SubscriptionReminderMail $mail): bool {
        return $mail->deadlineLabel === '2 hari'
            && $mail->isTrial === false;
    });
});

test('expired trial moves to grace keeping storefront and data accessible', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 08:00:00'));
    Mail::fake();

    $trialEnd = now()->subHour()->startOfSecond();
    $store = lifecycleProvisionedStore([
        'subscription_status' => Store::SUBSCRIPTION_TRIAL,
        'trial_ends_at' => $trialEnd,
    ]);
    app(StoreProvisioner::class)->withTenant($store, function (): void {
        Product::create(['name' => 'Kopi', 'price' => 10000, 'stock' => 2, 'is_active' => true]);
    });

    app(SubscriptionLifecycleService::class)->processDue();

    $store->refresh();
    expect($store->subscription_status)->toBe(Store::SUBSCRIPTION_GRACE)
        ->and($store->grace_ends_at?->equalTo($trialEnd->copy()->addDays(3)))->toBeTrue();

    $this->get('http://'.$store->domain)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/show')
            ->has('products.data', 1)
        );

    Mail::assertNotSent(SubscriptionSuspended::class);
});

test('overdue active store enters grace and is suspended after grace expires while retaining data', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 08:00:00'));
    Mail::fake();

    $owner = User::factory()->create();
    $endsAt = now()->subHour()->startOfSecond();
    $store = lifecycleProvisionedStore([
        'user_id' => $owner->id,
        'subscription_status' => Store::SUBSCRIPTION_ACTIVE,
        'subscription_ends_at' => $endsAt,
    ]);
    $product = app(StoreProvisioner::class)->withTenant($store, fn (): Product => Product::create([
        'name' => 'Teh',
        'price' => 8000,
        'stock' => 4,
        'is_active' => true,
    ]));

    $lifecycle = app(SubscriptionLifecycleService::class);
    $lifecycle->processDue();

    $store->refresh();
    $graceEnd = $endsAt->copy()->addDays(3);
    expect($store->subscription_status)->toBe(Store::SUBSCRIPTION_GRACE)
        ->and($store->grace_ends_at?->equalTo($graceEnd))->toBeTrue();

    $this->get('http://'.$store->domain.'/'.$product->slug)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('storefront/product'));

    Carbon::setTestNow($graceEnd->copy()->addMinute());
    $lifecycle->processDue();

    $store->refresh();
    expect($store->subscription_status)->toBe(Store::SUBSCRIPTION_SUSPENDED)
        ->and($store->is_active)->toBeTrue()
        ->and(Store::query()->find($store->id))->not->toBeNull();

    Mail::assertSentTimes(SubscriptionSuspended::class, 1);
    Mail::assertSent(SubscriptionSuspended::class, fn (SubscriptionSuspended $mail): bool => $mail->hasTo($owner->email));

    app(StoreProvisioner::class)->withTenant($store, function () use ($product): void {
        expect(Product::query()->whereKey($product->id)->where('name', 'Teh')->exists())->toBeTrue();
    });

    $this->get('http://'.$store->domain)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/suspended')
            ->where('store.name', $store->name)
            ->missing('products')
        );

    $this->get('http://'.$store->domain.'/media/products/00000000-0000-0000-0000-000000000000.jpg')
        ->assertNotFound();

    $this->withSession(['_tenant_id' => $store->tenant_id])
        ->post('http://'.$store->domain.'/keranjang/'.$product->slug, ['quantity' => 1])
        ->assertNotFound();

    // A later scheduler run does not resend the suspension email.
    Carbon::setTestNow($graceEnd->copy()->addHour());
    $lifecycle->processDue();
    Mail::assertSentTimes(SubscriptionSuspended::class, 1);
});

test('manually inactive store returns 404 even when subscription is suspended', function () {
    $store = lifecycleProvisionedStore([
        'is_active' => false,
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
    ]);

    $this->get('http://'.$store->domain)->assertNotFound();
});
