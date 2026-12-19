<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Tenant storefront: tenancy is initialized by domain (InitializeTenancyByDomain),
 * so all catalog queries run against this tenant's database.
 */
class StorefrontController extends TenantController
{
    public function __construct(protected CartService $cart) {}

    public function show(Request $request): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active, 404);

        $products = Product::query()
            ->active()
            ->with('category')
            ->when($request->string('search')->isNotEmpty(), fn ($query) => $query->where('name', 'like', '%'.$request->string('search').'%'))
            ->when($request->string('category')->isNotEmpty(), fn ($query) => $query->whereHas('category', fn ($q) => $q->where('slug', $request->string('category'))))
            ->latest()
            ->paginate(12)
            ->withQueryString()
            ->through(fn (Product $product): array => $this->presentProduct($product));

        return Inertia::render('storefront/show', [
            'store' => $this->presentStore($store),
            'products' => $products,
            'categories' => Category::withCount('products')->orderBy('name')->get(),
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
            ],
            'cartCount' => $this->cart->count(),
        ]);
    }

    public function product(Request $request, Product $product): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active && $product->is_active, 404);

        $product->load('category');

        return Inertia::render('storefront/product', [
            'store' => $this->presentStore($store),
            'product' => $this->presentProduct($product),
            'cartCount' => $this->cart->count(),
        ]);
    }
}
