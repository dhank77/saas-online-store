<?php

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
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

function managedStore(User $owner, array $attributes = []): Store
{
    $store = Store::factory()->for($owner)->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

function managedTenant(Store $store, Closure $callback): mixed
{
    return app(StoreProvisioner::class)->withTenant($store, $callback);
}

test('owner can list, filter, and inspect orders in their store', function () {
    $owner = User::factory()->create();
    $store = managedStore($owner);

    [$newOrder, $completedOrder] = managedTenant($store, function (): array {
        $product = Product::create(['name' => 'Kopi', 'price' => 10000, 'stock' => 5]);

        $newOrder = Order::factory()->create([
            'code' => 'ORD-AAAA1111',
            'buyer_name' => 'Ani',
            'buyer_phone' => '081234567890',
            'subtotal' => 20000,
            'total' => 30000,
            'shipping_cost' => 10000,
            'status' => Order::STATUS_NEW,
        ]);
        OrderItem::factory()->create([
            'order_id' => $newOrder->id,
            'product_id' => $product->id,
            'product_name' => 'Kopi',
            'product_price' => 10000,
            'quantity' => 2,
            'line_total' => 20000,
        ]);

        Order::factory()->create([
            'code' => 'ORD-BBBB2222',
            'buyer_name' => 'Budi',
            'status' => Order::STATUS_COMPLETED,
        ]);

        return [$newOrder, Order::where('code', 'ORD-BBBB2222')->firstOrFail()];
    });

    $this->actingAs($owner)
        ->get(route('orders.index', $store))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('orders/index')
            ->where('orders.total', 2)
            ->has('statusOptions', 5)
            ->where('orders.data.0.code', $completedOrder->code)
            ->where('orders.data.1.code', $newOrder->code)
        );

    $this->actingAs($owner)
        ->get(route('orders.index', [$store, 'status' => Order::STATUS_NEW]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('orders.total', 1)
            ->where('orders.data.0.code', $newOrder->code)
            ->where('filters.status', Order::STATUS_NEW)
        );

    $this->actingAs($owner)
        ->get(route('orders.index', [$store, 'search' => 'Ani']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('orders.total', 1)
            ->where('orders.data.0.code', $newOrder->code)
        );

    $this->actingAs($owner)
        ->get(route('orders.show', [$store, $newOrder->code]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('orders/show')
            ->where('order.code', $newOrder->code)
            ->where('order.buyer_name', 'Ani')
            ->where('order.subtotal', 20000)
            ->where('order.shipping_cost', 10000)
            ->where('order.total', 30000)
            ->has('order.items', 1)
            ->where('order.items.0.product_name', 'Kopi')
            ->where('nextStatuses.0.value', Order::STATUS_PROCESSING)
            ->where('nextStatuses.1.value', Order::STATUS_CANCELLED)
            ->where('order.whatsapp_url', fn (string $url) => str_starts_with($url, 'https://wa.me/6281234567890?text='))
            ->where('order.whatsapp_message', fn (string $message) => str_contains($message, $newOrder->code))
        );
});

test('order panel is restricted to the authenticated store owner', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $store = managedStore($owner);
    $order = managedTenant($store, fn () => Order::factory()->create(['code' => 'ORD-OWNER123']));

    $this->get(route('orders.index', $store))->assertRedirect(route('login'));

    $this->actingAs($other)->get(route('orders.index', $store))->assertForbidden();
    $this->actingAs($other)->get(route('orders.show', [$store, $order->code]))->assertForbidden();
    $this->actingAs($other)
        ->patch(route('orders.status', [$store, $order->code]), ['status' => Order::STATUS_PROCESSING])
        ->assertForbidden();
    $this->actingAs($other)
        ->get(route('orders.proof', [$store, $order->code]))
        ->assertForbidden();

    expect(managedTenant($store, fn () => Order::findOrFail($order->id)->status))->toBe(Order::STATUS_NEW);
});

test('orders are isolated per tenant database', function () {
    $owner = User::factory()->create();
    $storeA = managedStore($owner, ['slug' => 'toko-pesanan-a']);
    $storeB = managedStore($owner, ['slug' => 'toko-pesanan-b']);
    $order = managedTenant($storeA, fn () => Order::factory()->create(['code' => 'ORD-TENANTA1']));

    managedTenant($storeB, fn () => Order::count());

    $this->actingAs($owner)
        ->get(route('orders.show', ['store' => $storeA, 'order' => $order->code]))
        ->assertOk();

    $this->actingAs($owner)
        ->get(route('orders.show', ['store' => $storeB, 'order' => $order->code]))
        ->assertNotFound();

    $this->actingAs($owner)
        ->patch(route('orders.status', ['store' => $storeB, 'order' => $order->code]), [
            'status' => Order::STATUS_PROCESSING,
        ])
        ->assertNotFound();

    expect(managedTenant($storeA, fn () => Order::findOrFail($order->id)->status))->toBe(Order::STATUS_NEW);
});

test('owner can progress order status through allowed transitions only and cancel restores stock once', function () {
    $owner = User::factory()->create();
    $store = managedStore($owner);
    $product = managedTenant($store, fn () => Product::create(['name' => 'Kopi', 'price' => 10000, 'stock' => 7]));
    $order = managedTenant($store, function () use ($product): Order {
        $order = Order::factory()->create(['code' => 'ORD-FLOW1234', 'status' => Order::STATUS_NEW]);
        OrderItem::factory()->create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => 'Kopi',
            'product_price' => 10000,
            'quantity' => 3,
            'line_total' => 30000,
        ]);

        return $order;
    });

    $statusUrl = route('orders.status', [$store, $order->code]);

    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_NEW])
        ->assertSessionHasErrors('status');
    $this->actingAs($owner)->patch($statusUrl, ['status' => 'unknown'])
        ->assertSessionHasErrors('status');
    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_COMPLETED])
        ->assertSessionHasErrors('status');

    expect(managedTenant($store, fn () => Order::findOrFail($order->id)->status))->toBe(Order::STATUS_NEW);

    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_PROCESSING])
        ->assertRedirect()
        ->assertSessionHasNoErrors();
    expect(managedTenant($store, fn () => Order::findOrFail($order->id)->status))->toBe(Order::STATUS_PROCESSING);

    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_SHIPPED])
        ->assertSessionHasNoErrors();
    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_COMPLETED])
        ->assertSessionHasNoErrors();

    $this->actingAs($owner)->patch($statusUrl, ['status' => Order::STATUS_CANCELLED])
        ->assertSessionHasErrors('status');

    expect(managedTenant($store, fn () => Order::findOrFail($order->id)->status))->toBe(Order::STATUS_COMPLETED)
        ->and(managedTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(7);

    $cancellable = managedTenant($store, function () use ($product): Order {
        $order = Order::factory()->create(['code' => 'ORD-CANCEL12', 'status' => Order::STATUS_NEW]);
        OrderItem::factory()->create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => 'Kopi',
            'product_price' => 10000,
            'quantity' => 3,
            'line_total' => 30000,
        ]);

        return $order;
    });

    $cancelUrl = route('orders.status', [$store, $cancellable->code]);

    $this->actingAs($owner)->patch($cancelUrl, ['status' => Order::STATUS_CANCELLED])
        ->assertSessionHasNoErrors();

    expect(managedTenant($store, fn () => Order::findOrFail($cancellable->id)->status))->toBe(Order::STATUS_CANCELLED)
        ->and(managedTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(10);

    // Repeating cancel on a final order must not restore stock a second time.
    $this->actingAs($owner)->patch($cancelUrl, ['status' => Order::STATUS_CANCELLED])
        ->assertSessionHasErrors('status');

    expect(managedTenant($store, fn () => Product::findOrFail($product->id)->stock))->toBe(10);
});
