<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Store;
use Illuminate\Session\Store as SessionStore;
use Illuminate\Validation\ValidationException;

class CartService
{
    public const SESSION_KEY = 'cart';

    public const MAX_QUANTITY_PER_ITEM = 99;

    public function __construct(protected SessionStore $session) {}

    /**
     * @return array<int, int> product_id => quantity
     */
    public function raw(): array
    {
        $raw = $this->session->get(self::SESSION_KEY, []);

        if (! is_array($raw)) {
            return [];
        }

        $cart = [];

        foreach ($raw as $productId => $quantity) {
            if (! is_numeric($productId) || ! is_numeric($quantity)) {
                continue;
            }

            $id = (int) $productId;
            $amount = (int) $quantity;

            if ($id > 0 && $amount > 0 && $amount <= self::MAX_QUANTITY_PER_ITEM) {
                $cart[$id] = $amount;
            }
        }

        return $cart;
    }

    public function count(): int
    {
        return (int) array_sum($this->raw());
    }

    public function add(Product $product, int $quantity): int
    {
        $cart = $this->raw();
        $newQuantity = ($cart[$product->id] ?? 0) + $quantity;

        $this->assertValidQuantity($product, $newQuantity);

        $cart[$product->id] = $newQuantity;
        $this->put($cart);

        return $newQuantity;
    }

    public function update(Product $product, int $quantity): int
    {
        $this->assertValidQuantity($product, $quantity);

        $cart = $this->raw();
        $cart[$product->id] = $quantity;
        $this->put($cart);

        return $quantity;
    }

    public function remove(Product $product): void
    {
        $cart = $this->raw();
        unset($cart[$product->id]);
        $this->put($cart);
    }

    public function clear(): void
    {
        $this->session->forget(self::SESSION_KEY);
    }

    /**
     * Build the server-side cart summary from the tenant catalog. Prices,
     * line totals, weight, and shipping are always recomputed from database
     * records, never trusted from the client or session.
     *
     * @return array{
     *     items: list<array{product: Product, quantity: int, line_total: int, in_stock: bool}>,
     *     subtotal: int,
     *     weight_grams: int,
     *     shipping_cost: int,
     *     total: int,
     *     has_issues: bool
     * }
     */
    public function summary(Store $store): array
    {
        $cart = $this->raw();
        $items = [];
        $availableCart = [];

        if ($cart !== []) {
            $products = Product::query()
                ->whereIn('id', array_keys($cart))
                ->where('is_active', true)
                ->orderBy('id')
                ->get()
                ->keyBy('id');

            foreach ($cart as $productId => $quantity) {
                $product = $products->get($productId);

                if (! $product instanceof Product) {
                    continue;
                }

                $availableCart[$productId] = $quantity;

                $items[] = [
                    'product' => $product,
                    'quantity' => $quantity,
                    'line_total' => $product->price * $quantity,
                    'in_stock' => $product->stock >= $quantity,
                ];
            }

            if ($availableCart !== $cart) {
                $this->put($availableCart);
            }
        }

        $subtotal = 0;
        $weightGrams = 0;
        $hasIssues = false;

        foreach ($items as $item) {
            $subtotal += $item['line_total'];
            $weightGrams += max(1, $item['product']->weight_grams) * $item['quantity'];
            $hasIssues = $hasIssues || ! $item['in_stock'];
        }

        $shippingCost = $this->shippingCost($store, $weightGrams);

        return [
            'items' => $items,
            'subtotal' => $subtotal,
            'weight_grams' => $weightGrams,
            'shipping_cost' => $shippingCost,
            'total' => $subtotal + $shippingCost,
            'has_issues' => $hasIssues,
        ];
    }

    public function shippingCost(Store $store, int $weightGrams): int
    {
        if ($weightGrams <= 0) {
            return 0;
        }

        if (($store->shipping_mode ?? 'flat') === 'per_kg') {
            $kilograms = intdiv($weightGrams + 999, 1000);

            return $kilograms * $store->shipping_per_kg_cost;
        }

        return $store->shipping_flat_cost;
    }

    /**
     * @param  array<int, int>  $cart
     */
    protected function put(array $cart): void
    {
        $this->session->put(self::SESSION_KEY, $cart);
    }

    /**
     * @throws ValidationException
     */
    protected function assertValidQuantity(Product $product, int $quantity): void
    {
        if ($quantity < 1 || $quantity > self::MAX_QUANTITY_PER_ITEM) {
            throw ValidationException::withMessages([
                'quantity' => 'Jumlah produk harus antara 1 dan '.self::MAX_QUANTITY_PER_ITEM.'.',
            ]);
        }

        if ($quantity > $product->stock) {
            throw ValidationException::withMessages([
                'quantity' => 'Stok '.$product->name.' tidak cukup. Tersisa '.$product->stock.'.',
            ]);
        }
    }
}
