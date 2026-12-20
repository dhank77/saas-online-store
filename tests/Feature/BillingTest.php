<?php

use App\Mail\SubscriptionInvoicePaid;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use App\Services\StoreProvisioner;
use App\Services\SubscriptionService;
use Illuminate\Http\Client\Request as ClientRequest;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
        'services.ipaymu.va' => '1234567890',
        'services.ipaymu.api_key' => 'secret-api-key',
        'services.ipaymu.sandbox' => true,
        'services.ipaymu.callback_url' => null,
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
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function billingNormalizedPayload(string $reference, array $overrides = []): array
{
    return array_merge([
        'buyer_email' => 'customer@example.com',
        'buyer_name' => 'Budi',
        'buyer_phone' => '081234567890',
        'created_at' => '2026-12-20 10:00:00',
        'expired_at' => '2026-12-21 10:00:00',
        'fee' => '1500',
        'paid_at' => '2026-12-20 10:10:52',
        'reference_id' => $reference,
        'sid' => 'SESSION789',
        'status' => 'berhasil',
        'status_code' => 1,
        'status_desc' => 'Success',
        'channel' => 'bca',
        'paid_off' => 18400,
        'product' => 'Langganan Tokosaas Standar (1 bulan)',
        'quantity' => '1',
        'merchant' => '1234567890',
        'merchant_name' => 'Tokosaas',
        'system_notes' => 'Payment completed',
        'trscode' => 'TRX789012',
        'trx_id' => 12345678,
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
        'total' => '19900',
        'amount' => '19900',
        'sub_total' => '19900',
        'referenceId' => $reference,
    ], $overrides);
}

/**
 * @param  array<string, mixed>  $payload
 */
function billingSignPayload(array $payload): string
{
    unset($payload['signature']);

    if (! array_key_exists('additional_info', $payload)) {
        $payload['additional_info'] = [];
    }

    ksort($payload, SORT_STRING);

    return hash_hmac('sha256', (string) json_encode($payload), '1234567890');
}

/**
 * @param  array<string, mixed>  $normalized
 * @return array<string, string>
 */
function billingFormFields(array $normalized): array
{
    $fields = [];

    foreach ($normalized as $key => $value) {
        if ($key === 'is_escrow') {
            $fields[$key] = $value ? '1' : '0';
        } elseif (is_bool($value)) {
            $fields[$key] = $value ? 'true' : 'false';
        } elseif (is_array($value)) {
            $fields[$key] = (string) json_encode($value);
        } elseif ($value === null) {
            $fields[$key] = 'null';
        } else {
            $fields[$key] = (string) $value;
        }
    }

    return $fields;
}

/**
 * @param  array<string, mixed>  $payload
 */
function billingPostForm($test, array $payload, ?string $signature = null): TestResponse
{
    return $test->call(
        'POST',
        route('ipaymu.callback'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/x-www-form-urlencoded',
            'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_SIGNATURE' => $signature ?? billingSignPayload($payload),
        ],
        http_build_query(billingFormFields($payload)),
    );
}

/**
 * @param  array<string, mixed>  $payload
 */
function billingPostJson($test, array $payload, ?string $signature = null): TestResponse
{
    return $test->call(
        'POST',
        route('ipaymu.callback'),
        [],
        [],
        [],
        [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_SIGNATURE' => $signature ?? billingSignPayload($payload),
        ],
        (string) json_encode($payload),
    );
}

function billingStore(User $owner, array $attributes = []): Store
{
    return Store::factory()->for($owner)->create($attributes)->fresh();
}

function billingPayment(Store $store, string $session = 'SESSION789'): SubscriptionPayment
{
    $service = app(SubscriptionService::class);
    $payment = $service->createPendingPayment($store);
    $service->attachGatewaySession($payment, $session);

    return $payment->fresh();
}

test('pricing page is public and shows the standard plan', function () {
    $this->get(route('pricing'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('pricing/index')
            ->where('plan.price', 19900)
            ->where('plan.trial_days', 7)
            ->where('plan.grace_days', 3)
            ->where('hasStore', false)
        );

    $owner = User::factory()->create();
    billingStore($owner);

    $this->actingAs($owner)
        ->get(route('pricing'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('hasStore', true));
});

test('guests are redirected to login from billing pages', function () {
    $store = billingStore(User::factory()->create());

    $this->get(route('billing.show', $store))->assertRedirect(route('login'));
    $this->get(route('billing.payments', $store))->assertRedirect(route('login'));
    $this->post(route('billing.pay', $store))->assertRedirect(route('login'));
});

test('store owners can view billing and payment history while other users are forbidden', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    $this->actingAs($owner)
        ->get(route('billing.show', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('billing/show')
            ->where('store.slug', $store->slug)
            ->where('billing.price', 19900)
            ->where('gatewayReady', true)
            ->where('subscription.status', 'trial')
            ->has('payments', 1)
            ->where('payments.0.reference', $payment->reference)
        );

    $this->actingAs($owner)
        ->get(route('billing.payments', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('billing/payments')
            ->where('payments.total', 1)
            ->where('payments.data.0.reference', $payment->reference)
        );

    $this->actingAs($other)->get(route('billing.show', $store))->assertForbidden();
    $this->actingAs($other)->get(route('billing.payments', $store))->assertForbidden();
    $this->actingAs($other)->post(route('billing.pay', $store))->assertForbidden();
});

test('starting a payment redirects to the signed iPaymu checkout session', function () {
    $owner = User::factory()->create();
    $store = billingStore($owner);

    Http::fake([
        'https://sandbox.ipaymu.com/api/v2/payment' => Http::response([
            'Status' => 200,
            'Message' => 'success',
            'Data' => [
                'SessionID' => 'session-abc',
                'Url' => 'https://sandbox.ipaymu.com/payment/session-abc',
            ],
        ]),
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store))
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-abc');

    $payment = SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail();

    expect($payment->status)->toBe(SubscriptionPayment::STATUS_PENDING)
        ->and($payment->amount)->toBe(19900)
        ->and($payment->provider)->toBe('ipaymu')
        ->and($payment->provider_session_id)->toBe('session-abc')
        ->and($payment->reference)->toStartWith('INV-');

    Http::assertSent(function (ClientRequest $request) use ($payment, $store, $owner): bool {
        $body = json_decode($request->body(), true);
        $apiKey = 'secret-api-key';
        $va = '1234567890';
        $expectedSignature = hash_hmac(
            'sha256',
            'POST:'.$va.':'.hash('sha256', $request->body()).':'.$apiKey,
            $apiKey,
        );

        return $request->url() === 'https://sandbox.ipaymu.com/api/v2/payment'
            && $request->method() === 'POST'
            && ! str_contains($request->body(), '\\/')
            && ($request->header('va')[0] ?? null) === $va
            && ($request->header('signature')[0] ?? null) === $expectedSignature
            && preg_match('/^\d{14}$/', $request->header('timestamp')[0] ?? '') === 1
            && is_array($body)
            && $body['price'] === ['19900']
            && $body['product'] === [(string) config('billing.product_name')]
            && $body['qty'] === ['1']
            && $body['referenceId'] === $payment->reference
            && $body['notifyUrl'] === route('ipaymu.callback')
            && $body['returnUrl'] === route('billing.return', ['store' => $store, 'payment' => $payment])
            && $body['cancelUrl'] === route('billing.cancel', ['store' => $store, 'payment' => $payment])
            && $body['buyerEmail'] === $owner->email;
    });

    expect($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);
});

test('starting a payment uses the configured iPaymu callback url when set', function () {
    config(['services.ipaymu.callback_url' => 'https://tunnel.example.com/ipaymu/callback']);

    $owner = User::factory()->create();
    $store = billingStore($owner);

    Http::fake([
        'https://sandbox.ipaymu.com/api/v2/payment' => Http::response([
            'Status' => 200,
            'Message' => 'success',
            'Data' => [
                'SessionID' => 'session-tunnel',
                'Url' => 'https://sandbox.ipaymu.com/payment/session-tunnel',
            ],
        ]),
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store))
        ->assertRedirect('https://sandbox.ipaymu.com/payment/session-tunnel');

    Http::assertSent(function (ClientRequest $request): bool {
        $body = json_decode($request->body(), true);

        return is_array($body)
            && $body['notifyUrl'] === 'https://tunnel.example.com/ipaymu/callback';
    });
});

test('billing pay reports an error and marks the payment failed when the gateway fails', function () {
    $owner = User::factory()->create();
    $store = billingStore($owner);

    Http::fake([
        'https://sandbox.ipaymu.com/api/v2/payment' => Http::response(['Status' => 500], 500),
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store))
        ->assertRedirect(route('billing.show', $store))
        ->assertSessionHas('error');

    $payment = SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail();
    expect($payment->status)->toBe(SubscriptionPayment::STATUS_FAILED)
        ->and($payment->provider_session_id)->toBeNull()
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);
});

test('billing pay rejects an untrusted checkout url from the gateway', function () {
    $owner = User::factory()->create();
    $store = billingStore($owner);

    Http::fake([
        'https://sandbox.ipaymu.com/api/v2/payment' => Http::response([
            'Status' => 200,
            'Data' => [
                'SessionID' => 'session-abc',
                'Url' => 'https://evil.example/payment/session-abc',
            ],
        ]),
    ]);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store))
        ->assertRedirect(route('billing.show', $store))
        ->assertSessionHas('error');

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->firstOrFail()->status)
        ->toBe(SubscriptionPayment::STATUS_FAILED);
});

test('billing pay reports an error when gateway credentials are not configured', function () {
    config(['services.ipaymu.va' => '', 'services.ipaymu.api_key' => '']);
    $owner = User::factory()->create();
    $store = billingStore($owner);

    $this->actingAs($owner)
        ->post(route('billing.pay', $store))
        ->assertRedirect(route('billing.show', $store))
        ->assertSessionHas('error');

    expect(SubscriptionPayment::query()->where('store_id', $store->id)->exists())->toBeFalse();
});

test('browser return and cancel pages never activate a subscription', function () {
    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    $this->actingAs($owner)
        ->get(route('billing.return', ['store' => $store, 'payment' => $payment]))
        ->assertRedirect(route('billing.show', $store))
        ->assertSessionHas('success');

    $this->actingAs($owner)
        ->get(route('billing.cancel', ['store' => $store, 'payment' => $payment]))
        ->assertRedirect(route('billing.show', $store));

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PENDING)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL)
        ->and($store->fresh()->subscription_ends_at)->toBeNull();
});

test('owner can open a paid invoice but unpaid and other owners cannot', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    $this->actingAs($owner)
        ->get(route('billing.invoice', ['store' => $store, 'payment' => $payment]))
        ->assertNotFound();

    $payment->update([
        'status' => SubscriptionPayment::STATUS_PAID,
        'provider_trx_id' => '12345678',
        'payment_channel' => 'bca',
        'payment_method' => 'va',
        'paid_at' => now(),
        'period_start' => now(),
        'period_end' => now()->addMonthNoOverflow(),
    ]);

    $this->actingAs($other)
        ->get(route('billing.invoice', ['store' => $store, 'payment' => $payment]))
        ->assertForbidden();

    $this->actingAs($owner)
        ->get(route('billing.invoice', ['store' => $store, 'payment' => $payment]))
        ->assertOk()
        ->assertSee($payment->reference)
        ->assertSee('LUNAS');
});

test('a signed form-urlencoded paid callback activates a trial store and sends the invoice email', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = billingStore($owner, [
        'subscription_status' => Store::SUBSCRIPTION_TRIAL,
        'trial_ends_at' => now()->addDays(7),
        'subscription_ends_at' => null,
    ]);
    $payment = billingPayment($store);
    $payload = billingNormalizedPayload($payment->reference);

    billingPostForm($this, $payload)
        ->assertOk()
        ->assertJson(['status' => 'success']);

    $payment->refresh();
    $store->refresh();

    expect($payment->status)->toBe(SubscriptionPayment::STATUS_PAID)
        ->and($payment->provider_trx_id)->toBe('12345678')
        ->and($payment->payment_channel)->toBe('bca')
        ->and($payment->payment_method)->toBe('va')
        ->and($payment->period_start?->equalTo(now()))->toBeTrue()
        ->and($payment->period_end?->equalTo(now()->addMonthNoOverflow()))->toBeTrue()
        ->and($payment->paid_at?->equalTo(Carbon::parse('2026-12-20 10:10:52', 'Asia/Jakarta')->utc()))->toBeTrue()
        ->and($store->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE)
        ->and($store->subscription_ends_at?->equalTo($payment->period_end))->toBeTrue()
        ->and($store->grace_ends_at)->toBeNull();

    Mail::assertSent(SubscriptionInvoicePaid::class, function (SubscriptionInvoicePaid $mail) use ($owner, $payment): bool {
        return $mail->hasTo($owner->email)
            && $mail->invoiceNumber === $payment->reference
            && $mail->amount === 19900;
    });
});

test('a signed JSON paid callback activates the store', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    $payload = billingNormalizedPayload($payment->reference);
    $payload['trx_id'] = '12345678';
    $payload['status_code'] = '1';
    $payload['transaction_status_code'] = '1';
    $payload['paid_off'] = '18400';
    $payload['is_escrow'] = '0';
    $payload['additional_info'] = [];

    billingPostJson($this, $payload)
        ->assertOk()
        ->assertJson(['status' => 'success']);

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PAID)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE);
});

test('a paid callback extends an active subscription from its existing end date', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $currentEnd = now()->addDays(10)->startOfSecond();
    $store = billingStore($owner, [
        'subscription_status' => Store::SUBSCRIPTION_ACTIVE,
        'subscription_ends_at' => $currentEnd,
    ]);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference))->assertOk();

    $payment->refresh();
    $store->refresh();

    expect($payment->period_start?->equalTo($currentEnd))->toBeTrue()
        ->and($payment->period_end?->equalTo($currentEnd->copy()->addMonthNoOverflow()))->toBeTrue()
        ->and($store->subscription_ends_at?->equalTo($payment->period_end))->toBeTrue()
        ->and($store->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE);
});

test('a paid callback reactivates a suspended store and clears grace', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = billingStore($owner, [
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
        'subscription_ends_at' => now()->subDays(10),
        'grace_ends_at' => now()->subDays(7),
    ]);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference))->assertOk();

    $store->refresh();

    expect($store->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE)
        ->and($store->grace_ends_at)->toBeNull()
        ->and($store->subscription_ends_at?->equalTo(now()->addMonthNoOverflow()))->toBeTrue();
});

test('a paid callback keeps a manually suspended store suspended but credits the paid period', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $remaining = now()->addDays(5)->startOfSecond();
    $store = billingStore($owner, [
        'subscription_status' => Store::SUBSCRIPTION_SUSPENDED,
        'suspended_manually_at' => now(),
        'subscription_ends_at' => $remaining,
    ]);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference))->assertOk();

    $payment->refresh();
    $store->refresh();

    expect($store->subscription_status)->toBe(Store::SUBSCRIPTION_SUSPENDED)
        ->and($store->suspended_manually_at)->not->toBeNull()
        ->and($payment->period_start?->equalTo($remaining))->toBeTrue()
        ->and($store->subscription_ends_at?->equalTo($payment->period_end))->toBeTrue();
});

test('invalid or missing callback signatures are rejected and never change state', function () {
    Mail::fake();
    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);
    $payload = billingNormalizedPayload($payment->reference);

    billingPostForm($this, $payload, 'deadbeef')->assertStatus(401);
    billingPostJson($this, $payload, '')->assertStatus(401);

    $this->call('POST', route('ipaymu.callback'), [], [], [], [
        'CONTENT_TYPE' => 'application/x-www-form-urlencoded',
        'HTTP_ACCEPT' => 'application/json',
    ], http_build_query(billingFormFields($payload)))->assertStatus(401);

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PENDING)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);

    Mail::assertNothingSent();
});

test('malformed callback bodies are rejected with 400', function () {
    $this->call('POST', route('ipaymu.callback'), [], [], [], [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_ACCEPT' => 'application/json',
        'HTTP_X_SIGNATURE' => 'deadbeef',
    ], '{not-json')->assertStatus(400);

    $this->call('POST', route('ipaymu.callback'), [], [], [], [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_ACCEPT' => 'application/json',
        'HTTP_X_SIGNATURE' => 'deadbeef',
    ], '[]')->assertStatus(400);
});

test('signed callbacks with mismatched amount merchant session or reference are rejected', function () {
    Mail::fake();
    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference, ['amount' => '1000', 'total' => '1000', 'sub_total' => '1000']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload($payment->reference, ['amount' => '19000', 'total' => '19000', 'sub_total' => '19900']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload($payment->reference, ['amount' => '20259', 'total' => '19900', 'sub_total' => '19900']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload($payment->reference, ['merchant' => '9999999999']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload($payment->reference, ['sid' => 'OTHER-SESSION']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload($payment->reference, ['referenceId' => 'INV-OTHER']))
        ->assertStatus(422);
    billingPostForm($this, billingNormalizedPayload('INV-UNKNOWN'))
        ->assertStatus(404);

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PENDING)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);

    Mail::assertNothingSent();
});

test('signed paid callback succeeds when gateway adds channel fee to total and amount while sub_total matches', function () {
    Mail::fake();
    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference, [
        'sub_total' => '19900',
        'amount' => '20259',
        'total' => '20259',
        'fee' => '459',
        'paid_off' => 19800,
        'transaction_status_code' => 7,
        'settlement_status' => 'settled',
        'via' => 'qris',
        'channel' => 'qris',
    ]))->assertOk();

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PAID)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_ACTIVE);
});

test('replayed paid callbacks are idempotent and do not double-extend or email twice', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);
    $payload = billingNormalizedPayload($payment->reference);

    billingPostForm($this, $payload)->assertOk();

    $firstEnd = $store->fresh()->subscription_ends_at;
    $firstPaidAt = $payment->fresh()->paid_at;

    billingPostForm($this, $payload)->assertOk();

    expect($store->fresh()->subscription_ends_at?->equalTo($firstEnd))->toBeTrue()
        ->and($payment->fresh()->paid_at?->equalTo($firstPaidAt))->toBeTrue();

    Mail::assertSentTimes(SubscriptionInvoicePaid::class, 1);
});

test('a duplicate gateway trx id cannot activate a second payment', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-20 05:00:00', 'UTC'));
    Mail::fake();

    $owner = User::factory()->create();
    $store = billingStore($owner);
    $first = billingPayment($store, 'SESSION-ONE');
    $second = billingPayment($store, 'SESSION-TWO');

    billingPostForm($this, billingNormalizedPayload($first->reference, ['sid' => 'SESSION-ONE']))->assertOk();
    $endsAt = $store->fresh()->subscription_ends_at;

    billingPostForm($this, billingNormalizedPayload($second->reference, ['sid' => 'SESSION-TWO']))->assertStatus(422);

    expect($second->fresh()->status)->toBe(SubscriptionPayment::STATUS_PENDING)
        ->and($store->fresh()->subscription_ends_at?->equalTo($endsAt))->toBeTrue();

    Mail::assertSentTimes(SubscriptionInvoicePaid::class, 1);
});

test('pending expired and refund callbacks update only the payment ledger', function () {
    Mail::fake();
    $owner = User::factory()->create();
    $store = billingStore($owner);
    $payment = billingPayment($store);

    billingPostForm($this, billingNormalizedPayload($payment->reference, [
        'status' => 'pending',
        'status_code' => 0,
        'transaction_status_code' => 0,
    ]))->assertOk();

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_PENDING);

    billingPostForm($this, billingNormalizedPayload($payment->reference, [
        'status' => 'expired',
        'status_code' => -2,
        'transaction_status_code' => 0,
    ]))->assertOk();

    expect($payment->fresh()->status)->toBe(SubscriptionPayment::STATUS_EXPIRED)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);

    $refunded = billingPayment($store, 'SESSION-REFUND');
    billingPostForm($this, billingNormalizedPayload($refunded->reference, [
        'sid' => 'SESSION-REFUND',
        'trx_id' => 77777777,
        'is_refund' => '1',
    ]))->assertOk();

    expect($refunded->fresh()->status)->toBe(SubscriptionPayment::STATUS_FAILED)
        ->and($store->fresh()->subscription_status)->toBe(Store::SUBSCRIPTION_TRIAL);

    Mail::assertNothingSent();
});

test('central callback route is not reachable on tenant subdomains', function () {
    $owner = User::factory()->create();
    $store = Store::factory()->for($owner)->create(['slug' => 'callback-guard']);
    app(StoreProvisioner::class)->provision($store);
    $store->refresh();

    $this->post('http://'.$store->domain.'/ipaymu/callback', [
        'reference_id' => 'anything',
    ])->assertNotFound();
});
