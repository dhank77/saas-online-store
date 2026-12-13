<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Runs inside the tenant database context initialized by
 * InitializeTenancyFromStore middleware on these routes.
 */
class ProductController extends Controller
{
    public function index(Request $request, Store $store): Response
    {
        $this->authorizeStore($store);

        $products = Product::query()
            ->with('category')
            ->when($request->string('search')->isNotEmpty(), fn ($query) => $query->where('name', 'like', '%'.$request->string('search').'%'))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('products/index', [
            'store' => $store,
            'products' => $products,
            'filters' => ['search' => $request->string('search')->toString()],
        ]);
    }

    public function create(Store $store): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('products/create', [
            'store' => $store,
            'categories' => Category::orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function store(SaveProductRequest $request, Store $store): RedirectResponse
    {
        Product::create([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    public function edit(Store $store, string $product): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('products/edit', [
            'store' => $store,
            'product' => $this->resolveProduct($product),
            'categories' => Category::orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function update(SaveProductRequest $request, Store $store, string $product): RedirectResponse
    {
        $this->resolveProduct($product)->update([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil diperbarui.');
    }

    public function destroy(Store $store, string $product): RedirectResponse
    {
        $this->authorizeStore($store);

        $this->resolveProduct($product)->delete();

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil dihapus.');
    }

    protected function resolveProduct(string $slug): Product
    {
        return Product::where('slug', $slug)->firstOrFail();
    }

    protected function authorizeStore(Store $store): void
    {
        abort_unless($store->isProvisioned(), 404);
        abort_unless(request()->user()?->can('update', $store), 403);
    }
}
