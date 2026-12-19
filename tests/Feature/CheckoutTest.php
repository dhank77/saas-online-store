<?php

use App\Mail\NewOrderPlaced;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Mail\Events\MessageSending;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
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

function checkoutStore(User $owner, array $attributes = []): Store
{
    $store = Store::factory()->for($owner)->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

function checkoutTenant(Store $store, Closure $callback): mixed
{
    return app(StoreProvisioner::class)->withTenant($store, $callback);
}

function tenantSession(Store $store, array $data = []): array
{
    return ['_tenant_id' => $store->tenant_id, ...$data];
}

test('guest can add, update, and remove cart items and totals are recomputed server-side', function () {
    $store = checkoutStore(User::factory()->create(), [
        'shipping_mode' => 'flat',
        'shipping_flat_cost' => 15000,
    ]);
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi Susu',
        'price' => 10000,
        'stock' => 5,
        'weight_grams' => 1200,
        'is_active' => true,
    ]));
    $base = 'http://'.$store->domain;

    $this->withSession(tenantSession($store))
        ->post($base.'/keranjang/'.$product->slug, ['quantity' => 2])
        ->assertRedirect()
        ->assertSessionHasNoErrors()
        ->assertSessionHas('cart', [$product->id => 2]);

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 2]]))
        ->get($base.'/keranjang')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/cart')
            ->where('subtotal', 20000)
            ->where('shipping_cost', 15000)
            ->where('total', 35000)
            ->where('cartCount', 2)
            ->where('items.0.quantity', 2)
            ->where('items.0.line_total', 20000)
        );

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 2]]))
        ->patch($base.'/keranjang/'.$product->slug, ['quantity' => 3])
        ->assertRedirect()
        ->assertSessionHas('cart', [$product->id => 3]);

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 3]]))
        ->delete($base.'/keranjang/'.$product->slug)
        ->assertRedirect()
        ->assertSessionHas('cart', []);
});

test('cart rejects quantities above stock and drops products that are no longer sold', function () {
    $store = checkoutStore(User::factory()->create());
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Teh Manis',
        'price' => 5000,
        'stock' => 2,
        'is_active' => true,
    ]));
    $base = 'http://'.$store->domain;

    $this->withSession(tenantSession($store))
        ->post($base.'/keranjang/'.$product->slug, ['quantity' => 3])
        ->assertSessionHasErrors('quantity');

    checkoutTenant($store, fn () => $product->update(['is_active' => false]));

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->get($base.'/keranjang')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/cart')
            ->where('items', [])
            ->where('cartCount', 0)
        )
        ->assertSessionHas('cart', []);
});

test('shopper session scoped to another tenant is rejected', function () {
    $store = checkoutStore(User::factory()->create());

    $this->withSession(['_tenant_id' => 'another-tenant-id'])
        ->get('http://'.$store->domain.'/')
        ->assertForbidden();
});

test('guest checkout creates order once, decrements stock once, sends owner notification, and tracks the order', function () {
    $owner = User::factory()->create(['email' => 'owner@example.com']);
    $store = checkoutStore($owner, [
        'shipping_mode' => 'flat',
        'shipping_flat_cost' => 10000,
        'bank_name' => 'BCA',
        'bank_account_number' => '1234567890',
        'bank_account_name' => 'Pemilik Toko',
    ]);
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi Susu',
        'price' => 25000,
        'stock' => 5,
        'weight_grams' => 1000,
        'is_active' => true,
    ]));

    Mail::fake();

    $response = $this->withSession(tenantSession($store, ['cart' => [$product->id => 2]]))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => 'Budi Santoso',
            'buyer_phone' => '0812-3456-7890',
            'buyer_address' => 'Jl. Merdeka No. 1',
            'notes' => 'Pagar hijau',
            'payment_method' => 'manual_transfer',
            // Client-supplied totals must be ignored.
            'subtotal' => 1,
            'shipping_cost' => 0,
            'total' => 1,
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    $order = checkoutTenant($store, fn () => Order::with('items')->firstOrFail());

    expect($response->headers->get('Location'))->toContain('/lacak/'.$order->code)
        ->and($order->buyer_name)->toBe('Budi Santoso')
        ->and($order->buyer_phone)->toBe('081234567890')
        ->and($order->payment_method)->toBe('manual_transfer')
        ->and($order->status)->toBe('new')
        ->and($order->subtotal)->toBe(50000)
        ->and($order->shipping_cost)->toBe(10000)
        ->and($order->total)->toBe(60000)
        ->and($order->items)->toHaveCount(1)
        ->and($order->items->first()->quantity)->toBe(2)
        ->and($order->items->first()->product_name)->toBe('Kopi Susu')
        ->and($order->items->first()->line_total)->toBe(50000);

    expect(checkoutTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(3);

    $response->assertSessionMissing('cart')
        ->assertSessionHas('tracked_orders.'.$order->code, '081234567890');

    Mail::assertSent(NewOrderPlaced::class, function (NewOrderPlaced $mail) use ($owner, $order): bool {
        return $mail->hasTo($owner->email)
            && $mail->orderCode === $order->code
            && $mail->buyerName === 'Budi Santoso'
            && $mail->total === 60000
            && $mail->items[0]['name'] === 'Kopi Susu';
    });

    // Submitting checkout again with the same (now cleared) session cannot
    // create a duplicate order or decrement stock twice.
    $this->withSession(tenantSession($store))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => 'Budi Santoso',
            'buyer_phone' => '081234567890',
            'buyer_address' => 'Jl. Merdeka No. 1',
            'payment_method' => 'manual_transfer',
        ])
        ->assertRedirect()
        ->assertSessionHasErrors('cart');

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(1)
        ->and(checkoutTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(3);
});

test('per-kg shipping rounds total weight up to the next kilogram', function () {
    $store = checkoutStore(User::factory()->create(), [
        'shipping_mode' => 'per_kg',
        'shipping_per_kg_cost' => 20000,
    ]);
    [$first, $second] = checkoutTenant($store, fn () => [
        Product::create(['name' => 'Kopi', 'price' => 10000, 'stock' => 10, 'weight_grams' => 600, 'is_active' => true]),
        Product::create(['name' => 'Teh', 'price' => 10000, 'stock' => 10, 'weight_grams' => 500, 'is_active' => true]),
    ]);

    // 600g * 2 + 500g * 1 = 1700g => 2kg => Rp 40.000.
    $this->withSession(tenantSession($store, ['cart' => [$first->id => 2, $second->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => 'Siti',
            'buyer_phone' => '081234567890',
            'buyer_address' => 'Jl. Sudirman',
            'payment_method' => 'manual_transfer',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    $order = checkoutTenant($store, fn () => Order::firstOrFail());

    expect($order->shipping_method)->toBe('per_kg')
        ->and($order->subtotal)->toBe(30000)
        ->and($order->shipping_cost)->toBe(40000)
        ->and($order->total)->toBe(70000);
});

test('checkout rolls back entirely when stock is insufficient and never goes negative', function () {
    $store = checkoutStore(User::factory()->create());
    [$first, $second] = checkoutTenant($store, fn () => [
        Product::create(['name' => 'Kopi', 'price' => 10000, 'stock' => 5, 'is_active' => true]),
        Product::create(['name' => 'Teh', 'price' => 5000, 'stock' => 1, 'is_active' => true]),
    ]);

    $this->withSession(tenantSession($store, ['cart' => [$first->id => 2, $second->id => 2]]))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => 'Siti',
            'buyer_phone' => '081234567890',
            'buyer_address' => 'Jl. Sudirman',
            'payment_method' => 'manual_transfer',
        ])
        ->assertSessionHasErrors('cart');

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(0)
        ->and(checkoutTenant($store, fn () => Product::findOrFail($first->id)->stock))->toBe(5)
        ->and(checkoutTenant($store, fn () => Product::findOrFail($second->id)->stock))->toBe(1);
});

test('payment gateway option is rejected when disabled and accepted when a payment link is configured', function () {
    $store = checkoutStore(User::factory()->create());
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi',
        'price' => 10000,
        'stock' => 3,
        'is_active' => true,
    ]));
    $payload = [
        'buyer_name' => 'Siti',
        'buyer_phone' => '081234567890',
        'buyer_address' => 'Jl. Sudirman',
        'payment_method' => 'payment_gateway',
    ];

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', $payload)
        ->assertSessionHasErrors('payment_method');

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(0);

    Store::withoutEvents(fn () => $store->update(['payment_gateway_url' => 'https://pay.example.com/toko']));

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', $payload)
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    expect(checkoutTenant($store, fn () => Order::firstOrFail()->payment_method))->toBe('payment_gateway')
        ->and(checkoutTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(2);
});

test('checkout validates buyer data and phone format', function () {
    $store = checkoutStore(User::factory()->create());
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi',
        'price' => 10000,
        'stock' => 3,
        'is_active' => true,
    ]));

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => '',
            'buyer_phone' => 'abc',
            'buyer_address' => '',
            'payment_method' => 'tunai',
        ])
        ->assertSessionHasErrors(['buyer_name', 'buyer_phone', 'buyer_address', 'payment_method']);
});

test('checkout verifies recaptcha with the checkout action when configured', function () {
    config([
        'services.recaptcha.secret_key' => 'test-secret',
        'services.recaptcha.site_key' => 'test-site',
        'services.recaptcha.min_score' => 0.5,
    ]);

    $store = checkoutStore(User::factory()->create());
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi',
        'price' => 10000,
        'stock' => 3,
        'is_active' => true,
    ]));
    $payload = [
        'buyer_name' => 'Siti',
        'buyer_phone' => '081234567890',
        'buyer_address' => 'Jl. Sudirman',
        'payment_method' => 'manual_transfer',
    ];

    Http::fake([
        'www.google.com/recaptcha/api/siteverify*' => Http::sequence()
            ->push(['success' => true, 'score' => 0.9, 'action' => 'login'], 200)
            ->push(['success' => true, 'score' => 0.9, 'action' => 'checkout'], 200),
    ]);

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', [...$payload, 'recaptcha_token' => 'wrong-action-token'])
        ->assertSessionHasErrors('recaptcha_token');

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(0);

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', [...$payload, 'recaptcha_token' => 'valid-token'])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(1);
});

test('new order notification failure is logged but does not cancel checkout', function () {
    $owner = User::factory()->create();
    $store = checkoutStore($owner);
    $product = checkoutTenant($store, fn () => Product::create([
        'name' => 'Kopi',
        'price' => 10000,
        'stock' => 3,
        'is_active' => true,
    ]));

    Log::spy();
    Event::listen(MessageSending::class, function (): void {
        throw new RuntimeException('SMTP down');
    });

    $this->withSession(tenantSession($store, ['cart' => [$product->id => 1]]))
        ->post('http://'.$store->domain.'/checkout', [
            'buyer_name' => 'Siti',
            'buyer_phone' => '081234567890',
            'buyer_address' => 'Jl. Sudirman',
            'payment_method' => 'manual_transfer',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    expect(checkoutTenant($store, fn () => Order::count()))->toBe(1)
        ->and(checkoutTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(2);

    Log::shouldHaveReceived('warning')
        ->withArgs(fn (string $message): bool => str_contains($message, 'Failed to send new order notification email.'))
        ->once();
});

test('owner can save shipping, bank, gateway, and whatsapp settings and checkout reflects them', function () {
    $owner = User::factory()->create();
    $store = checkoutStore($owner);

    $this->actingAs($owner)
        ->patch(route('stores.update', $store), [
            'name' => $store->name,
            'slug' => $store->slug,
            'description' => 'Toko kelontong',
            'phone' => '08123456789',
            'address' => 'Jl. Merdeka',
            'shipping_mode' => 'per_kg',
            'shipping_flat_cost' => 5000,
            'shipping_per_kg_cost' => 12000,
            'bank_name' => 'BCA',
            'bank_account_number' => '1234567890',
            'bank_account_name' => 'PT Toko',
            'payment_instructions' => 'Transfer lalu unggah bukti.',
            'payment_gateway_url' => 'https://pay.example.com/toko',
            'whatsapp_template' => 'Halo {nama}, pesanan {kode} total {total}.',
            'is_active' => '1',
        ])
        ->assertRedirect(route('stores.show', $store))
        ->assertSessionHasNoErrors();

    $fresh = $store->fresh();
    expect($fresh->shipping_mode)->toBe('per_kg')
        ->and($fresh->shipping_flat_cost)->toBe(5000)
        ->and($fresh->shipping_per_kg_cost)->toBe(12000)
        ->and($fresh->bank_name)->toBe('BCA')
        ->and($fresh->bank_account_number)->toBe('1234567890')
        ->and($fresh->payment_instructions)->toBe('Transfer lalu unggah bukti.')
        ->and($fresh->payment_gateway_url)->toBe('https://pay.example.com/toko')
        ->and($fresh->whatsapp_template)->toBe('Halo {nama}, pesanan {kode} total {total}.');

    $product = checkoutTenant($fresh, fn () => Product::create([
        'name' => 'Kopi',
        'price' => 10000,
        'stock' => 3,
        'is_active' => true,
    ]));

    $this->withSession(tenantSession($fresh, ['cart' => [$product->id => 1]]))
        ->get('http://'.$fresh->domain.'/checkout')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/checkout')
            ->where('shipping_mode', 'per_kg')
            ->where('payment.gateway_enabled', true)
            ->where('payment.bank_name', 'BCA')
            ->where('payment.bank_account_number', '1234567890')
            ->where('payment.payment_instructions', 'Transfer lalu unggah bukti.')
        );
});

test('store settings reject invalid shipping, bank, gateway url, and template values', function () {
    $owner = User::factory()->create();
    $store = checkoutStore($owner);

    $this->actingAs($owner)
        ->patch(route('stores.update', $store), [
            'name' => $store->name,
            'slug' => $store->slug,
            'shipping_mode' => 'kilogram',
            'shipping_flat_cost' => -1,
            'shipping_per_kg_cost' => -100,
            'payment_gateway_url' => 'javascript:alert(1)',
            'whatsapp_template' => str_repeat('a', 1001),
            'is_active' => '1',
        ])
        ->assertSessionHasErrors([
            'shipping_mode',
            'shipping_flat_cost',
            'shipping_per_kg_cost',
            'payment_gateway_url',
            'whatsapp_template',
        ]);
});
