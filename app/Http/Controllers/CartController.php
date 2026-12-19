<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Store;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends TenantController
{
    public function __construct(protected CartService $cart) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active, 404);

        $summary = $this->cart->summary($store);

        $items = array_map(fn (array $item): array => [
            ...$this->presentProduct($item['product']),
            'quantity' => $item['quantity'],
            'line_total' => $item['line_total'],
            'in_stock' => $item['in_stock'],
        ], $summary['items']);

        return Inertia::render('storefront/cart', [
            'store' => $this->presentStore($store),
            'items' => $items,
            'subtotal' => $summary['subtotal'],
            'weight_grams' => $summary['weight_grams'],
            'shipping_cost' => $summary['shipping_cost'],
            'shipping_mode' => ($store->shipping_mode ?? 'flat') === 'per_kg' ? 'per_kg' : 'flat',
            'total' => $summary['total'],
            'has_issues' => $summary['has_issues'],
            'cartCount' => $this->cart->count(),
        ]);
    }

    public function store(Request $request, string $product): RedirectResponse
    {
        $store = $this->ensureActiveStore();
        $productModel = $this->findActiveProduct($product);

        $validated = $request->validate([
            'quantity' => ['sometimes', 'integer', 'min:1', 'max:'.CartService::MAX_QUANTITY_PER_ITEM],
        ]);

        $this->cart->add($productModel, (int) ($validated['quantity'] ?? 1));

        return back()->with('success', 'Produk ditambahkan ke keranjang.');
    }

    public function update(Request $request, string $product): RedirectResponse
    {
        $this->ensureActiveStore();
        $productModel = $this->findActiveProduct($product);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:'.CartService::MAX_QUANTITY_PER_ITEM],
        ]);

        $this->cart->update($productModel, (int) $validated['quantity']);

        return back()->with('success', 'Jumlah produk diperbarui.');
    }

    public function destroy(string $product): RedirectResponse
    {
        $this->ensureActiveStore();
        $productModel = $this->findActiveProduct($product);

        $this->cart->remove($productModel);

        return back()->with('success', 'Produk dihapus dari keranjang.');
    }

    protected function findActiveProduct(string $slug): Product
    {
        /** @var Store $store */
        $store = $this->ensureActiveStore();

        return Product::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();
    }
}
