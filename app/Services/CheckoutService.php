<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CheckoutService
{
    public function __construct(protected CartService $cart) {}

    /**
     * Create an order in one database transaction:
     * - lock all ordered products in a deterministic order,
     * - recompute prices, weight, shipping, and total from the tenant catalog,
     * - decrement stock with a conditional update so it never becomes negative.
     *
     * @param  array{buyer_name: string, buyer_phone: string, buyer_address: string, payment_method: string, notes?: string|null}  $data
     * @param  array<int, int>  $cart
     *
     * @throws ValidationException
     */
    public function placeOrder(Store $store, array $data, array $cart): Order
    {
        if ($cart === []) {
            throw ValidationException::withMessages([
                'cart' => 'Keranjang masih kosong. Tambahkan produk terlebih dahulu.',
            ]);
        }

        $paymentMethod = $data['payment_method'];

        if (! in_array($paymentMethod, [Order::PAYMENT_MANUAL_TRANSFER, Order::PAYMENT_GATEWAY], true)) {
            throw ValidationException::withMessages([
                'payment_method' => 'Metode pembayaran tidak valid.',
            ]);
        }

        if ($paymentMethod === Order::PAYMENT_GATEWAY && blank($store->payment_gateway_url)) {
            throw ValidationException::withMessages([
                'payment_method' => 'Payment link belum diaktifkan oleh toko ini.',
            ]);
        }

        $orderedIds = array_map('intval', array_keys($cart));
        sort($orderedIds);

        return DB::transaction(function () use ($store, $data, $cart, $paymentMethod, $orderedIds): Order {
            $products = Product::query()
                ->whereIn('id', $orderedIds)
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $items = [];
            $subtotal = 0;
            $weightGrams = 0;

            foreach ($cart as $productId => $quantity) {
                $id = (int) $productId;
                $amount = (int) $quantity;

                if ($amount < 1 || $amount > CartService::MAX_QUANTITY_PER_ITEM) {
                    throw ValidationException::withMessages([
                        'cart' => 'Jumlah produk di keranjang tidak valid.',
                    ]);
                }

                $product = $products->get($id);

                if (! $product instanceof Product || ! $product->is_active) {
                    throw ValidationException::withMessages([
                        'cart' => 'Ada produk di keranjang yang sudah tidak dijual. Hapus dari keranjang lalu coba lagi.',
                    ]);
                }

                if ($product->stock < $amount) {
                    throw ValidationException::withMessages([
                        'cart' => 'Stok '.$product->name.' tidak cukup. Tersisa '.$product->stock.'.',
                    ]);
                }

                $lineTotal = $product->price * $amount;
                $lineWeight = max(1, $product->weight_grams) * $amount;

                $items[] = [
                    'product' => $product,
                    'quantity' => $amount,
                    'line_total' => $lineTotal,
                    'weight_grams' => $lineWeight,
                ];

                $subtotal += $lineTotal;
                $weightGrams += $lineWeight;
            }

            $shippingCost = $this->cart->shippingCost($store, $weightGrams);
            $total = $subtotal + $shippingCost;

            $order = Order::create([
                'code' => $this->generateCode(),
                'buyer_name' => $data['buyer_name'],
                'buyer_phone' => $data['buyer_phone'],
                'buyer_address' => $data['buyer_address'],
                'notes' => isset($data['notes']) && $data['notes'] !== '' ? $data['notes'] : null,
                'shipping_method' => ($store->shipping_mode ?? 'flat') === 'per_kg' ? 'per_kg' : 'flat',
                'shipping_cost' => $shippingCost,
                'subtotal' => $subtotal,
                'total' => $total,
                'payment_method' => $paymentMethod,
                'status' => Order::STATUS_NEW,
            ]);

            foreach ($items as $item) {
                /** @var Product $product */
                $product = $item['product'];
                $quantity = $item['quantity'];

                $affected = Product::query()
                    ->whereKey($product->id)
                    ->where('stock', '>=', $quantity)
                    ->decrement('stock', $quantity);

                if ($affected !== 1) {
                    throw ValidationException::withMessages([
                        'cart' => 'Stok '.$product->name.' tidak cukup. Silakan perbarui keranjang.',
                    ]);
                }

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_price' => $product->price,
                    'quantity' => $quantity,
                    'weight_grams' => $item['weight_grams'],
                    'line_total' => $item['line_total'],
                ]);
            }

            return $order;
        });
    }

    protected function generateCode(): string
    {
        do {
            $code = 'ORD-'.strtoupper(Str::random(8));
        } while (Order::query()->where('code', $code)->exists());

        return $code;
    }
}
