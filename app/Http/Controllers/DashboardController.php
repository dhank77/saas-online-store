<?php

namespace App\Http\Controllers;

use App\Models\Store;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $stores = $request->user()->stores()
            ->withCount(['products', 'categories', 'products as active_products_count' => fn ($query) => $query->active()])
            ->latest()
            ->get()
            ->map(fn (Store $store): array => [
                'id' => $store->id,
                'name' => $store->name,
                'slug' => $store->slug,
                'description' => $store->description,
                'is_active' => $store->is_active,
                'products_count' => $store->products_count,
                'active_products_count' => $store->active_products_count,
                'categories_count' => $store->categories_count,
                'storefront_url' => route('storefront.show', $store),
            ]);

        return Inertia::render('dashboard', [
            'stores' => $stores,
        ]);
    }
}
