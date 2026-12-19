<?php

namespace App\Http\Controllers;

use App\Exceptions\InvalidProductImageException;
use App\Http\Requests\SaveProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Services\ProductImageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Runs inside the tenant database context initialized by
 * InitializeTenancyFromStore middleware on these routes.
 */
class ProductController extends Controller
{
    public function __construct(protected ProductImageService $images) {}

    public function index(Request $request, Store $store): Response
    {
        $this->authorizeStore($store);

        $products = Product::query()
            ->with('category')
            ->when($request->string('search')->isNotEmpty(), fn ($query) => $query->where('name', 'like', '%'.$request->string('search').'%'))
            ->latest()
            ->paginate(12)
            ->withQueryString()
            ->through(fn (Product $product): array => $this->present($store, $product));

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
        $validated = $request->validated();
        unset($validated['image']);
        $validated['weight_grams'] ??= 1000;

        $imagePath = $this->storeUploadedImage($request);

        try {
            Product::create([
                ...$validated,
                'image_path' => $imagePath,
                'is_active' => $request->boolean('is_active', true),
            ]);
        } catch (\Throwable $e) {
            $this->images->delete($imagePath);
            throw $e;
        }

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    public function edit(Store $store, string $product): Response
    {
        $this->authorizeStore($store);

        $product = $this->resolveProduct($product);
        $product->loadMissing('category');

        return Inertia::render('products/edit', [
            'store' => $store,
            'product' => $this->present($store, $product),
            'categories' => Category::orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function update(SaveProductRequest $request, Store $store, string $product): RedirectResponse
    {
        $product = $this->resolveProduct($product);
        $validated = $request->validated();
        unset($validated['image']);

        $oldPath = $product->image_path;
        $newPath = $this->storeUploadedImage($request, $oldPath);

        try {
            $product->update([
                ...$validated,
                'image_path' => $newPath ?? $oldPath,
                'is_active' => $request->boolean('is_active'),
            ]);
        } catch (\Throwable $e) {
            $this->images->delete($newPath);
            throw $e;
        }

        if ($newPath !== null) {
            $this->images->delete($oldPath);
        }

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil diperbarui.');
    }

    public function destroy(Store $store, string $product): RedirectResponse
    {
        $this->authorizeStore($store);

        $product = $this->resolveProduct($product);
        $imagePath = $product->image_path;

        $product->delete();
        $this->images->delete($imagePath);

        return redirect()->route('products.index', $store)
            ->with('success', 'Produk berhasil dihapus.');
    }

    protected function storeUploadedImage(Request $request, ?string $replacingPath = null): ?string
    {
        $file = $request->file('image');

        if (! $file instanceof UploadedFile) {
            return null;
        }

        try {
            return $this->images->store($file, $replacingPath);
        } catch (InvalidProductImageException $e) {
            throw ValidationException::withMessages(['image' => $e->getMessage()]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    protected function present(Store $store, Product $product): array
    {
        return [
            'id' => $product->id,
            'category_id' => $product->category_id,
            'category' => $product->category,
            'name' => $product->name,
            'slug' => $product->slug,
            'description' => $product->description,
            'price' => $product->price,
            'stock' => $product->stock,
            'weight_grams' => $product->weight_grams,
            'image_url' => $product->image_path !== null
                ? route('products.media', ['store' => $store, 'filename' => basename($product->image_path)])
                : null,
            'is_active' => $product->is_active,
        ];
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
