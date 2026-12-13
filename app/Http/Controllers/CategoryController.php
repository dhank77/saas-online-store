<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveCategoryRequest;
use App\Models\Category;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Runs inside the tenant database context initialized by
 * InitializeTenancyFromStore middleware on these routes.
 */
class CategoryController extends Controller
{
    public function index(Store $store): Response
    {
        $this->authorizeStore($store);

        $categories = Category::withCount('products')->latest()->get();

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
        Category::create($request->validated());

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil dibuat.');
    }

    public function edit(Store $store, string $category): Response
    {
        $this->authorizeStore($store);

        return Inertia::render('categories/edit', [
            'store' => $store,
            'category' => $this->resolveCategory($category),
        ]);
    }

    public function update(SaveCategoryRequest $request, Store $store, string $category): RedirectResponse
    {
        $this->resolveCategory($category)->update($request->validated());

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil diperbarui.');
    }

    public function destroy(Store $store, string $category): RedirectResponse
    {
        $this->authorizeStore($store);

        $this->resolveCategory($category)->delete();

        return redirect()->route('categories.index', $store)
            ->with('success', 'Kategori berhasil dihapus. Produk di dalamnya tidak ikut terhapus.');
    }

    protected function resolveCategory(string $slug): Category
    {
        return Category::where('slug', $slug)->firstOrFail();
    }

    protected function authorizeStore(Store $store): void
    {
        abort_unless($store->isProvisioned(), 404);
        abort_unless(request()->user()?->can('update', $store), 403);
    }
}
