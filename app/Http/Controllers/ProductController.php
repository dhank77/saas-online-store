<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveProductRequest;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request, Store $store): Response
    {
        $this->authorizeStore($store);

        $products = $store->products()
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
            'categories' => $store->categories()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function store(SaveProductRequest $request, Store $store): RedirectResponse
    {
        $store->products()->create([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    public function edit(Store $store, Product $product): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('products/edit', [
            'store' => $store,
            'product' => $product,
            'categories' => $store->categories()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function update(SaveProductRequest $request, Store $store, Product $product): RedirectResponse
    {
        $product->update([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil diperbarui.');
    }

    public function destroy(Store $store, Product $product): RedirectResponse
    {
        $this->authorizeStore($store);

        $product->delete();

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil dihapus.');
    }

    protected function authorizeStore(Store $store): void
    {
        abort_unless(request()->user()?->can('update', $store), 403);
    }
}
