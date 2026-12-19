<?php

namespace App\Http\Controllers;

use App\Http\Requests\AdjustProductStockRequest;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Runs inside the tenant database context initialized by
 * InitializeTenancyFromStore middleware on these routes.
 */
class ProductStockController extends Controller
{
    public function update(AdjustProductStockRequest $request, Store $store, string $product): RedirectResponse
    {
        abort_unless($store->isProvisioned(), 404);

        $product = Product::where('slug', $product)->firstOrFail();

        $quantity = (int) $request->validated('quantity');
        $delta = $request->validated('direction') === 'in' ? $quantity : -$quantity;

        $newStock = DB::transaction(function () use ($product, $delta): int {
            $locked = Product::query()->whereKey($product->id)->lockForUpdate()->firstOrFail();

            $newStock = $locked->stock + $delta;

            if ($newStock < 0) {
                throw ValidationException::withMessages([
                    'quantity' => 'Stok tidak cukup. Stok saat ini: '.$locked->stock.'.',
                ]);
            }

            $locked->stock = $newStock;
            $locked->save();

            return $newStock;
        });

        return back()->with('success', 'Stok diperbarui menjadi '.$newStock.'.');
    }
}
