<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Services\StoreProvisioner;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(protected StoreProvisioner $provisioner) {}

    public function __invoke(Request $request): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $stores = $request->user()->stores()
            ->latest()
            ->get()
            ->map(function (Store $store): array {
                $counts = $this->provisioner->withTenant($store, fn (): array => [
                    'products_count' => Product::count(),
                    'active_products_count' => Product::active()->count(),
                    'categories_count' => Category::count(),
                    'orders_count' => Order::count(),
                    'new_orders_count' => Order::where('status', Order::STATUS_NEW)->count(),
                ]) ?? [
                    'products_count' => 0,
                    'active_products_count' => 0,
                    'categories_count' => 0,
                    'orders_count' => 0,
                    'new_orders_count' => 0,
                ];

                return [
                    'id' => $store->id,
                    'name' => $store->name,
                    'slug' => $store->slug,
                    'domain' => $store->domain,
                    'description' => $store->description,
                    'is_active' => $store->is_active,
                    'subscription_status' => $store->subscription_status,
                    'subscription_status_label' => $store->subscriptionStatusLabel(),
                    'trial_ends_at' => $store->trial_ends_at,
                    'subscription_ends_at' => $store->subscription_ends_at,
                    'grace_ends_at' => $store->grace_ends_at,
                    ...$counts,
                    'storefront_url' => 'https://'.$store->domain,
                    'billing_url' => route('billing.show', ['store' => $store]),
                ];
            });

        return Inertia::render('dashboard', [
            'stores' => $stores,
            'centralDomain' => StoreProvisioner::centralDomain(),
        ]);
    }
}
