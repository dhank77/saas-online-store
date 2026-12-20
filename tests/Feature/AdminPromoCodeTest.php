<?php

use App\Models\AdminAuditLog;
use App\Models\PromoCode;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
        'services.ipaymu.va' => '1234567890',
        'services.ipaymu.api_key' => 'secret-api-key',
        'services.ipaymu.sandbox' => true,
    ]);
    Http::fake([
        'https://sandbox.ipaymu.com/api/v2/payment' => Http::response([
            'Status' => 200,
            'Message' => 'success',
            'Data' => [
                'SessionID' => 'session-promo',
                'Url' => 'https://sandbox.ipaymu.com/payment/session-promo',
            ],
        ]),
    ]);
});

afterEach(function () {
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

test('admin can create a promo code and it is normalized and audited', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post(route('admin.promos.store'), [
            'code' => ' hemat50 ',
            'description' => 'Promo akhir tahun',
            'discount_type' => PromoCode::TYPE_PERCENTAGE,
            'discount_value' => 50,
            'max_redemptions' => 10,
        ])
        ->assertRedirect();

    $promo = PromoCode::query()->firstOrFail();

    expect($promo->code)->toBe('HEMAT50')
        ->and($promo->discount_value)->toBe(50)
        ->and($promo->max_redemptions)->toBe(10)
        ->and($promo->is_active)->toBeTrue();

    $log = AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_PROMO_CREATED)->firstOrFail();

    expect($log->actor_id)->toBe($admin->id)
        ->and($log->metadata['code'])->toBe('HEMAT50');
});

test('promo creation validates uniqueness, percentage cap, and expiry date', function () {
    $admin = User::factory()->admin()->create();
    PromoCode::factory()->create(['code' => 'ADA']);

    $this->actingAs($admin)
        ->post(route('admin.promos.store'), [
            'code' => 'ada',
            'discount_type' => PromoCode::TYPE_PERCENTAGE,
            'discount_value' => 10,
        ])
        ->assertSessionHasErrors('code');

    $this->actingAs($admin)
        ->post(route('admin.promos.store'), [
            'code' => 'TOOMUCH',
            'discount_type' => PromoCode::TYPE_PERCENTAGE,
            'discount_value' => 101,
        ])
        ->assertSessionHasErrors('discount_value');

    $this->actingAs($admin)
        ->post(route('admin.promos.store'), [
            'code' => 'EXPIRED',
            'discount_type' => PromoCode::TYPE_FIXED,
            'discount_value' => 5000,
            'starts_at' => '2026-12-20 10:00:00',
            'expires_at' => '2026-12-19 10:00:00',
        ])
        ->assertSessionHasErrors('expires_at');

    expect(PromoCode::query()->count())->toBe(1);
});

test('regular users cannot manage promo codes', function () {
    $user = User::factory()->create();
    $promo = PromoCode::factory()->create();

    $this->actingAs($user)->get(route('admin.promos.index'))->assertForbidden();
    $this->actingAs($user)->post(route('admin.promos.store'), [
        'code' => 'HACK',
        'discount_type' => PromoCode::TYPE_FIXED,
        'discount_value' => 1000,
    ])->assertForbidden();
    $this->actingAs($user)
        ->withSession(['auth.password_confirmed_at' => time()])
        ->patch(route('admin.promos.toggle', $promo))
        ->assertForbidden();
    $this->actingAs($user)
        ->withSession(['auth.password_confirmed_at' => time()])
        ->delete(route('admin.promos.destroy', $promo))
        ->assertForbidden();
});

test('admin can toggle and delete promo codes with password confirmation', function () {
    $admin = User::factory()->admin()->create();
    $promo = PromoCode::factory()->create(['code' => 'TOGGLE', 'is_active' => true]);

    $this->actingAs($admin)
        ->patch(route('admin.promos.toggle', $promo))
        ->assertRedirect(route('password.confirm'));

    expect($promo->fresh()->is_active)->toBeTrue();

    $this->actingAs($admin)
        ->withSession(['auth.password_confirmed_at' => time()])
        ->patch(route('admin.promos.toggle', $promo))
        ->assertRedirect();

    expect($promo->fresh()->is_active)->toBeFalse()
        ->and(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_PROMO_TOGGLED)->count())->toBe(1);

    $this->flushSession();

    $this->actingAs($admin)
        ->delete(route('admin.promos.destroy', $promo))
        ->assertRedirect(route('password.confirm'));

    expect(PromoCode::query()->whereKey($promo->id)->exists())->toBeTrue();

    $this->actingAs($admin)
        ->withSession(['auth.password_confirmed_at' => time()])
        ->delete(route('admin.promos.destroy', $promo))
        ->assertRedirect();

    expect(PromoCode::query()->whereKey($promo->id)->exists())->toBeFalse()
        ->and(AdminAuditLog::query()->where('action', AdminAuditLog::ACTION_PROMO_DELETED)->count())->toBe(1);
});

test('admin promo index lists promo codes', function () {
    $admin = User::factory()->admin()->create();
    PromoCode::factory()->create(['code' => 'DISPLAY']);

    $this->actingAs($admin)
        ->get(route('admin.promos.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/promos/index')
            ->has('promoCodes.data', 1)
            ->where('promoCodes.data.0.code', 'DISPLAY')
            ->has('discountTypes')
        );
});

test('checkout applies a percentage promo discount to the pending payment', function () {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    $promo = PromoCode::factory()->create([
        'code' => 'HEMAT50',
        'discount_type' => PromoCode::TYPE_PERCENTAGE,
        'discount_value' => 50,
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'hemat50'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    $payment = SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail();

    expect($payment->promo_code_id)->toBe($promo->id)
        ->and($payment->discount_amount)->toBe(9950)
        ->and($payment->amount)->toBe(9950)
        ->and($payment->status)->toBe(SubscriptionPayment::STATUS_PENDING);

    Http::assertSent(function (ClientRequest $request): bool {
        $body = (array) json_decode($request->body(), true);

        return ($body['price'][0] ?? null) === '9950'
            && array_sum(array_map('intval', $body['price'] ?? [])) === 9950;
    });
});

test('checkout applies a fixed promo discount and clamps to leave a positive amount', function () {
    config(['billing.price' => 19900]);
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    PromoCode::factory()->create([
        'code' => 'POTONG5K',
        'discount_type' => PromoCode::TYPE_FIXED,
        'discount_value' => 5000,
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'POTONG5K'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    $payment = SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail();

    expect($payment->discount_amount)->toBe(5000)
        ->and($payment->amount)->toBe(14900);
});

test('a promo quota counts pending checkouts and rejects a second one', function () {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    PromoCode::factory()->create([
        'code' => 'SATUKALI',
        'discount_type' => PromoCode::TYPE_FIXED,
        'discount_value' => 5000,
        'max_redemptions' => 1,
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'SATUKALI'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'SATUKALI'])
        ->assertSessionHasErrors(['promo_code' => 'Kuota kode promo sudah habis.']);

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->count())->toBe(1);
});

test('an abandoned pending promo checkout older than the gateway expiry does not hold the quota', function () {
    config(['billing.payment_expiry_hours' => 24]);

    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    PromoCode::factory()->create([
        'code' => 'BASI',
        'discount_type' => PromoCode::TYPE_FIXED,
        'discount_value' => 5000,
        'max_redemptions' => 1,
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'BASI'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    SubscriptionPayment::query()->firstOrFail()
        ->forceFill(['created_at' => now()->subHours(25)])
        ->save();

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'BASI'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->count())->toBe(2);
});

test('checkout rejects invalid, inactive, expired, exhausted, or full-price promo codes', function (array $attributes, string $code, string $message) {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();

    PromoCode::factory()->create(['code' => $code, ...$attributes]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => $code])
        ->assertSessionHasErrors(['promo_code' => $message]);

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->exists())->toBeFalse();
})->with([
    'inactive' => [['is_active' => false], 'NONAKTIF', 'Kode promo sedang tidak aktif.'],
    'not started' => [['starts_at' => now()->addDay()], 'NANTI', 'Kode promo belum berlaku.'],
    'expired' => [['expires_at' => now()->subMinute()], 'LEWAT', 'Kode promo sudah kedaluwarsa.'],
    'exhausted' => [['max_redemptions' => 1, 'redeemed_count' => 1], 'HABIS', 'Kuota kode promo sudah habis.'],
    '100 percent' => [['discount_type' => PromoCode::TYPE_PERCENTAGE, 'discount_value' => 100], 'GRATIS', 'Kode promo tidak dapat menutup seluruh harga langganan.'],
]);

test('checkout rejects an unknown promo code', function () {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'TIDAKADA'])
        ->assertSessionHasErrors(['promo_code' => 'Kode promo tidak ditemukan.']);

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->exists())->toBeFalse();
});

test('paid callback activates the subscription and increments promo redemption exactly once', function () {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create();
    $promo = PromoCode::factory()->create([
        'code' => 'SEKALI',
        'discount_type' => PromoCode::TYPE_FIXED,
        'discount_value' => 5000,
        'max_redemptions' => 5,
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store), ['promo_code' => 'SEKALI'])
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-promo');

    $payment = SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail();

    $payload = [
        'buyer_email' => $owner->email,
        'buyer_name' => $owner->name,
        'buyer_phone' => '081234567890',
        'created_at' => '2026-12-20 10:00:00',
        'expired_at' => '2026-12-21 10:00:00',
        'fee' => '1500',
        'paid_at' => '2026-12-20 10:10:52',
        'reference_id' => $payment->reference,
        'sid' => 'session-promo',
        'status' => 'berhasil',
        'status_code' => 1,
        'status_desc' => 'Success',
        'channel' => 'bca',
        'paid_off' => 14900,
        'product' => 'Langganan Tokosaas Standar (1 bulan)',
        'quantity' => '1',
        'merchant' => '1234567890',
        'merchant_name' => 'Tokosaas',
        'system_notes' => 'Payment completed',
        'trscode' => 'TRXPROMO1',
        'trx_id' => 98765432,
        'unique_code' => '0',
        'via' => 'va',
        'payment_no' => '',
        'va' => '1234567890',
        'url' => 'https://saas-toko-online.test/ipaymu/callback',
        'additional_info' => [],
        'transaction_status_code' => 1,
        'settlement_status' => 'settle',
        'settlement_date' => 'null',
        'expired_time' => '3600',
        'expired_unix' => '1762842000',
        'is_escrow' => false,
        'is_refund' => '0',
        'is_sandbox' => 'true',
        'total' => '14900',
        'amount' => '14900',
        'sub_total' => '14900',
        'referenceId' => $payment->reference,
    ];

    ksort($payload, SORT_STRING);
    $signature = hash_hmac('sha256', (string) json_encode($payload), '1234567890');

    $response = $this->call(
        'POST',
        route('ipaymu.callback'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_SIGNATURE' => $signature,
        ],
        (string) json_encode($payload),
    );

    $response->assertOk();

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PAID)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE)
        ->and($promo->fresh()->redeemed_count)->toBe(1);

    $this->call(
        'POST',
        route('ipaymu.callback'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_SIGNATURE' => $signature,
        ],
        (string) json_encode($payload),
    )->assertOk();

    expect($promo->fresh()->redeemed_count)->toBe(1);
});
