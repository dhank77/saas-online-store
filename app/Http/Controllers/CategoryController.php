<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveCategoryRequest;
use App\Models\Category;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Store $store): Response
    {
        $this->authorizeStore($store);

        $categories = $store->categories()
            ->withCount('products')
            ->latest()
            ->get();

        return Inertia::render('categories/index', [
            'store' => $store,
            'categories' => $categories,
        ]);
    }

    public function create(Store $store): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('categories/create', ['store' => $store]);
    }

    public function store(SaveCategoryRequest $request, Store $store): RedirectResponse
    {
        $store->categories()->create($request->validated());

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil dibuat.');
    }

    public function edit(Store $store, Category $category): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('categories/edit', [
            'store' => $store,
            'category' => $category,
        ]);
    }

    public function update(SaveCategoryRequest $request, Store $store, Category $category): RedirectResponse
    {
        $category->update($request->validated());

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil diperbarui.');
    }

    public function destroy(Store $store, Category $category): RedirectResponse
    {
        $this->authorizeStore($store);

        $category->delete();

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil dihapus. Produk di dalamnya tidak ikut terhapus.');
    }

    protected function authorizeStore(Store $store): void
    {
        abort_unless(request()->user()?->can('update', $store), 403);
    }
}
