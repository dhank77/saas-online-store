<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * Shared helpers for public tenant routes identified by subdomain.
 */
abstract class TenantController extends Controller
{
    protected function currentStore(): Store
    {
        $storeId = tenant()->getAttribute('store_id') ?? tenant('data.store_id');

        abort_unless($storeId !== null, 404);

        $centralConnection = config('tenancy.database.central_connection');

        return Store::on($centralConnection)->whereKey((int) $storeId)->firstOrFail();
    }

    protected function ensureActiveStore(): Store
    {
        $store = $this->currentStore();

        abort_unless($store->is_active, 404);

        return $store;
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

    /**
     * Public store payload: only fields meant for shoppers, never owner or
     * subscription data from the central record.
     *
     * @return array<string, mixed>
     */
    protected function presentStore(Store $store): array
    {
        return [
            'id' => $store->id,
            'name' => $store->name,
            'slug' => $store->slug,
            'domain' => $store->domain,
            'description' => $store->description,
            'phone' => $store->phone,
            'address' => $store->address,
            'is_active' => $store->is_active,
            'template' => in_array($store->template, Store::TEMPLATE_KEYS, true)
                ? $store->template
                : Store::TEMPLATE_DEFAULT,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentProduct(Product $product): array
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
                ? route('storefront.media', ['filename' => basename($product->image_path)], absolute: false)
                : null,
            'is_active' => $product->is_active,
        ];
    }
}
