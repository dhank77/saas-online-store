<?php

use App\Exceptions\InvalidPaymentProofException;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Store;
use App\Models\User;
use App\Services\PaymentProofService;
use App\Services\StoreProvisioner;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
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

function trackingStore(User $owner, array $attributes = []): Store
{
    $store = Store::factory()->for($owner)->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

function trackingTenant(Store $store, Closure $callback): mixed
{
    return app(StoreProvisioner::class)->withTenant($store, $callback);
}

function trackingSession(Store $store, array $data = []): array
{
    return ['_tenant_id' => $store->tenant_id, ...$data];
}

test('buyer can look up and view their order using order code and phone number', function () {
    $store = trackingStore(User::factory()->create(), [
        'bank_name' => 'BCA',
        'bank_account_number' => '1234567890',
        'bank_account_name' => 'Pemilik Toko',
        'payment_instructions' => 'Transfer sesuai total.',
    ]);
    $order = trackingTenant($store, function (): Order {
        $order = Order::factory()->create([
            'code' => 'ORD-TRACK123',
            'buyer_name' => 'Ani',
            'buyer_phone' => '081234567890',
            'subtotal' => 20000,
            'shipping_cost' => 5000,
            'total' => 25000,
            'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        ]);
        OrderItem::factory()->create([
            'order_id' => $order->id,
            'product_name' => 'Kopi',
            'product_price' => 10000,
            'quantity' => 2,
            'line_total' => 20000,
        ]);

        return $order;
    });

    $base = 'http://'.$store->domain;

    $this->withSession(trackingSession($store))
        ->post($base.'/lacak', [
            'code' => strtolower($order->code),
            'phone' => '62812-3456-7890',
        ])
        ->assertRedirectContains('/lacak/'.$order->code)
        ->assertSessionHas('tracked_orders.'.$order->code, '081234567890');

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->get($base.'/lacak/'.$order->code)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/track-show')
            ->where('order.code', $order->code)
            ->where('order.buyer_name', 'Ani')
            ->where('order.total', 25000)
            ->where('order.can_upload_proof', true)
            ->has('order.items', 1)
            ->where('payment.bank_name', 'BCA')
            ->where('payment.bank_account_number', '1234567890')
        );

    $this->flushSession();

    $this->withSession(trackingSession($store))
        ->get($base.'/lacak/'.$order->code)
        ->assertRedirectContains('/lacak');

    $this->withSession(trackingSession($store))
        ->post($base.'/lacak', [
            'code' => $order->code,
            'phone' => '089999999999',
        ])
        ->assertSessionHasErrors(['code' => 'Kode order atau nomor HP tidak cocok.']);

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->get($base.'/lacak/ORD-TIDAKADA')
        ->assertNotFound();
});

test('order tracking is isolated across tenants', function () {
    $owner = User::factory()->create();
    $storeA = trackingStore($owner, ['slug' => 'toko-lacak-a']);
    $storeB = trackingStore($owner, ['slug' => 'toko-lacak-b']);
    $order = trackingTenant($storeA, fn () => Order::factory()->create([
        'code' => 'ORD-ISOLASI1',
        'buyer_phone' => '081234567890',
    ]));

    $this->withSession(trackingSession($storeB))
        ->post('http://'.$storeB->domain.'/lacak', [
            'code' => $order->code,
            'phone' => '081234567890',
        ])
        ->assertSessionHasErrors('code');

    $this->withSession(trackingSession($storeB, ['tracked_orders.'.$order->code => '081234567890']))
        ->get('http://'.$storeB->domain.'/lacak/'.$order->code)
        ->assertNotFound();
});

test('tracked buyer can upload and replace a transfer proof stored privately as re-encoded jpeg', function () {
    $store = trackingStore(User::factory()->create());
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-BUKTI123',
        'buyer_phone' => '081234567890',
        'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        'status' => Order::STATUS_NEW,
    ]));
    $url = 'http://'.$store->domain.'/lacak/'.$order->code.'/bukti';

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti.png', 2000, 1500)])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $firstPath = trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path);

    expect($firstPath)->toMatch(PaymentProofService::PATH_PATTERN);

    trackingTenant($store, function () use ($firstPath): void {
        $disk = Storage::disk('local');
        expect($disk->exists($firstPath))->toBeTrue();

        $info = getimagesize($disk->path($firstPath));
        expect($info)->not->toBeFalse()
            ->and($info[0])->toBe(1600)
            ->and($info[1])->toBe(1200)
            ->and($info[2])->toBe(IMAGETYPE_JPEG);
    });

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti-baru.jpg', 300, 300)])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $secondPath = trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path);

    expect($secondPath)->toMatch(PaymentProofService::PATH_PATTERN)
        ->and($secondPath)->not->toBe($firstPath);

    trackingTenant($store, function () use ($firstPath, $secondPath): void {
        $disk = Storage::disk('local');
        expect($disk->exists($firstPath))->toBeFalse()
            ->and($disk->exists($secondPath))->toBeTrue();
    });
});

test('proof upload requires tracking session, matching phone, manual transfer, and open status', function () {
    $store = trackingStore(User::factory()->create());
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-UPLOAD99',
        'buyer_phone' => '081234567890',
        'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        'status' => Order::STATUS_NEW,
    ]));
    $url = 'http://'.$store->domain.'/lacak/'.$order->code.'/bukti';

    $this->withSession(trackingSession($store))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti.jpg', 100, 100)])
        ->assertNotFound();

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '089999999999']))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti.jpg', 100, 100)])
        ->assertNotFound();

    expect(trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path))->toBeNull();

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post($url, ['proof' => UploadedFile::fake()->create('bukti.pdf', 100, 'application/pdf')])
        ->assertSessionHasErrors('proof');

    trackingTenant($store, fn () => $order->update(['status' => Order::STATUS_COMPLETED]));

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti.jpg', 100, 100)])
        ->assertSessionHasErrors('proof');

    trackingTenant($store, fn () => $order->update(['status' => Order::STATUS_NEW, 'payment_method' => Order::PAYMENT_GATEWAY]));

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post($url, ['proof' => UploadedFile::fake()->image('bukti.jpg', 100, 100)])
        ->assertSessionHasErrors('proof');

    expect(trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path))->toBeNull();
});

test('proof upload rejects images whose pixel dimensions exceed the source limit', function () {
    $store = trackingStore(User::factory()->create());
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-DIMENSI1',
        'buyer_phone' => '081234567890',
        'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        'status' => Order::STATUS_NEW,
    ]));

    $file = UploadedFile::fake()->image('bukti.png', 8, 8);
    $bytes = (string) file_get_contents($file->getPathname());
    $tampered = substr_replace($bytes, pack('N', 5000).pack('N', 5000), 16, 8);
    file_put_contents($file->getPathname(), $tampered);

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post('http://'.$store->domain.'/lacak/'.$order->code.'/bukti', ['proof' => $file])
        ->assertSessionHasErrors(['proof' => 'Dimensi gambar bukti transfer maksimal 4096x4096 piksel.']);

    trackingTenant($store, function () use ($tampered): void {
        expect(Storage::disk('local')->files('payment-proofs'))->toBe([]);

        $tempPath = tempnam(sys_get_temp_dir(), 'proof');
        file_put_contents($tempPath, $tampered);
        $upload = new UploadedFile($tempPath, 'bomb.png', 'image/png', null, true);

        try {
            expect(fn () => app(PaymentProofService::class)->store($upload))
                ->toThrow(InvalidPaymentProofException::class);
        } finally {
            @unlink($tempPath);
        }
    });

    expect(trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path))->toBeNull();
});

test('proof upload enforces the per-tenant storage quota before writing', function () {
    $store = trackingStore(User::factory()->create());
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-QUOTA123',
        'buyer_phone' => '081234567890',
        'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        'status' => Order::STATUS_NEW,
    ]));

    config(['orders.proof_storage_quota_bytes' => 100]);

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post('http://'.$store->domain.'/lacak/'.$order->code.'/bukti', [
            'proof' => UploadedFile::fake()->image('bukti.jpg', 400, 400),
        ])
        ->assertSessionHasErrors('proof');

    trackingTenant($store, function (): void {
        $disk = Storage::disk('local');
        expect($disk->files('payment-proofs'))->toBe([]);
    });

    expect(trackingTenant($store, fn () => Order::findOrFail($order->id)->payment_proof_path))->toBeNull();
});

test('proof files are served only to the tracked buyer or the store owner with safe headers', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = trackingStore($owner);
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-PRIVATE1',
        'buyer_phone' => '081234567890',
        'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
        'status' => Order::STATUS_NEW,
    ]));

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->post('http://'.$store->domain.'/lacak/'.$order->code.'/bukti', [
            'proof' => UploadedFile::fake()->image('bukti.jpg', 200, 200),
        ])
        ->assertSessionHasNoErrors();

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '081234567890']))
        ->get('http://'.$store->domain.'/lacak/'.$order->code.'/bukti')
        ->assertOk()
        ->assertHeader('Content-Type', 'image/jpeg')
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('Cache-Control', 'no-store, private');

    $this->flushSession();

    $this->withSession(trackingSession($store))
        ->get('http://'.$store->domain.'/lacak/'.$order->code.'/bukti')
        ->assertNotFound();

    $this->withSession(trackingSession($store, ['tracked_orders.'.$order->code => '089999999999']))
        ->get('http://'.$store->domain.'/lacak/'.$order->code.'/bukti')
        ->assertNotFound();

    $this->get(route('orders.proof', [$store, $order->code]))
        ->assertRedirect(route('login'));

    $this->actingAs($other)
        ->get(route('orders.proof', [$store, $order->code]))
        ->assertForbidden();

    $this->actingAs($owner)
        ->get(route('orders.proof', [$store, $order->code]))
        ->assertOk()
        ->assertHeader('Content-Type', 'image/jpeg')
        ->assertHeader('X-Content-Type-Options', 'nosniff');
});

test('tracking and checkout endpoints are throttled', function (string $path, array $payload, int $limit) {
    $store = trackingStore(User::factory()->create());
    $url = 'http://'.$store->domain.$path;

    for ($i = 0; $i < $limit; $i++) {
        $response = $this->withSession(trackingSession($store))->post($url, $payload);
        expect($response->status())->not->toBe(429);
    }

    $this->withSession(trackingSession($store))
        ->post($url, $payload)
        ->assertStatus(429);
})->with([
    'tracking lookup' => ['/lacak', ['code' => 'ORD-X', 'phone' => '081234567890'], 10],
    'checkout' => ['/checkout', [
        'buyer_name' => 'Ani',
        'buyer_phone' => '081234567890',
        'buyer_address' => 'Jl. Merdeka',
        'payment_method' => 'manual_transfer',
    ], 20],
]);

test('owner order detail renders configured whatsapp template tokens', function () {
    $owner = User::factory()->create();
    $store = trackingStore($owner, [
        'name' => 'Toko Maju',
        'whatsapp_template' => 'Halo {nama}, pesanan {kode} di {toko} total {total} status {status}.',
    ]);
    $order = trackingTenant($store, fn () => Order::factory()->create([
        'code' => 'ORD-TEMPLATE',
        'buyer_name' => 'Ani',
        'buyer_phone' => '081234567890',
        'total' => 45000,
        'status' => Order::STATUS_NEW,
    ]));

    $this->actingAs($owner)
        ->get(route('orders.show', [$store, $order->code]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('order.whatsapp_message', 'Halo Ani, pesanan ORD-TEMPLATE di Toko Maju total Rp 45.000 status Baru.')
            ->where('order.whatsapp_url', fn (string $url) => str_starts_with($url, 'https://wa.me/6281234567890?text='))
        );
});
