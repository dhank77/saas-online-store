<?php

namespace App\Http\Controllers;

use App\Http\Requests\CheckoutRequest;
use App\Services\CartService;
use App\Services\CheckoutService;
use App\Services\OrderNotificationService;
use App\Support\PhoneNumber;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends TenantController
{
    public function __construct(
        protected CartService $cart,
        protected CheckoutService $checkout,
        protected OrderNotificationService $notifier,
    ) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active, 404);

        $summary = $this->cart->summary($store);

        if ($summary['items'] === []) {
            return redirect()->route('storefront.cart.index')
                ->with('success', 'Keranjang masih kosong. Tambahkan produk terlebih dahulu.');
        }

        $items = array_map(fn (array $item): array => [
            ...$this->presentProduct($item['product']),
            'quantity' => $item['quantity'],
            'line_total' => $item['line_total'],
            'in_stock' => $item['in_stock'],
        ], $summary['items']);

        return Inertia::render('storefront/checkout', [
            'store' => $this->presentStore($store),
            'items' => $items,
            'subtotal' => $summary['subtotal'],
            'weight_grams' => $summary['weight_grams'],
            'shipping_cost' => $summary['shipping_cost'],
            'shipping_mode' => ($store->shipping_mode ?? 'flat') === 'per_kg' ? 'per_kg' : 'flat',
            'total' => $summary['total'],
            'has_issues' => $summary['has_issues'],
            'cartCount' => $this->cart->count(),
            'payment' => [
                'manual_transfer' => true,
                'gateway_enabled' => filled($store->payment_gateway_url),
                'gateway_url' => $store->payment_gateway_url,
                'bank_name' => $store->bank_name,
                'bank_account_number' => $store->bank_account_number,
                'bank_account_name' => $store->bank_account_name,
                'payment_instructions' => $store->payment_instructions,
            ],
        ]);
    }

    public function store(CheckoutRequest $request): RedirectResponse
    {
        $store = $this->ensureActiveStore();

        $validated = $request->validated();

        // Drop any stale cart entries (deleted or deactivated products)
        // before placing the order from server-side catalog data.
        $this->cart->summary($store);

        $order = $this->checkout->placeOrder($store, [
            'buyer_name' => trim((string) $validated['buyer_name']),
            'buyer_phone' => PhoneNumber::normalize((string) $validated['buyer_phone']),
            'buyer_address' => trim((string) $validated['buyer_address']),
            'payment_method' => (string) $validated['payment_method'],
            'notes' => isset($validated['notes']) ? trim((string) $validated['notes']) : null,
        ], $this->cart->raw());

        $this->cart->clear();

        $request->session()->put('tracked_orders.'.$order->code, $order->buyer_phone);

        $this->notifier->notifyOwner($store, $order);

        return redirect()->route('storefront.track.show', ['order' => $order->code])
            ->with('success', 'Pesanan berhasil dibuat. Kode order: '.$order->code);
    }
}
