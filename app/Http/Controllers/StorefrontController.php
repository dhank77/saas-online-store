<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function show(Request $request, Store $store): Response
    {
        abort_unless($store->is_active, 404);

        $products = $store->products()
            ->active()
            ->with('category')
            ->when($request->string('search')->isNotEmpty(), fn ($query) => $query->where('name', 'like', '%'.$request->string('search').'%'))
            ->when($request->string('category')->isNotEmpty(), fn ($query) => $query->whereHas('category', fn ($q) => $q->where('slug', $request->string('category'))))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('storefront/show', [
            'store' => $store,
            'products' => $products,
            'categories' => $store->categories()->withCount('products')->orderBy('name')->get(),
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
            ],
        ]);
    }

    public function product(Store $store, Product $product): Response
    {
        abort_unless($store->is_active && $product->is_active, 404);

        $product->load('category');

        return Inertia::render('storefront/product', [
            'store' => $store,
            'product' => $product,
        ]);
    }
}
