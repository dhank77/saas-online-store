<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Tenant storefront: tenancy is initialized by domain (InitializeTenancyByDomain),
 * so all catalog queries run against this tenant's database.
 */
class StorefrontController extends Controller
{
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
            ->through(fn (Product $product): array => $this->present($product));

        return Inertia::render('storefront/show', [
            'store' => $store,
            'products' => $products,
            'categories' => Category::withCount('products')->orderBy('name')->get(),
            'filters' => [
                'search' => $request->string('search')->toString(),
                'category' => $request->string('category')->toString(),
            ],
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
            'store' => $store,
            'product' => $this->present($product),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    protected function present(Product $product): array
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
            'image_url' => $product->image_path !== null
                ? route('storefront.media', ['filename' => basename($product->image_path)], absolute: false)
                : null,
            'is_active' => $product->is_active,
        ];
    }

    protected function currentStore(): Store
    {
        $storeId = tenant()->getAttribute('store_id') ?? tenant('data.store_id');

        abort_unless($storeId !== null, 404);

        $centralConnection = config('tenancy.database.central_connection');

        return Store::on($centralConnection)->whereKey((int) $storeId)->firstOrFail();
    }

    protected function redirectOldDomain(Request $request, Store $store): ?RedirectResponse
    {
        if ($request->getHost() !== $store->domain) {
            // Old subdomains redirect for 30 days after the domain row was
            // created (i.e. after the shop moved), then they expire.
            $domain = tenant()->domains()->where('domain', $request->getHost())->first();

            abort_if($domain === null || $domain->created_at === null || $domain->created_at->lt(now()->subDays(30)), 404);

            return redirect()->to(
                'https://'.$store->domain.$request->getRequestUri()
            );
        }

        return null;
    }
}
