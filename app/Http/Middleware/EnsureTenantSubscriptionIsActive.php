<?php

namespace App\Http\Middleware;

use App\Models\Store;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

/**
 * Blocks storefront routes (including cart, checkout, tracking and product
 * media) while the store's subscription is suspended. Manual is_active=false
 * stores are still handled as 404 by the controllers.
 */
class EnsureTenantSubscriptionIsActive
{
    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $storeId = tenant()->getAttribute('store_id') ?? tenant('data.store_id');

        abort_unless($storeId !== null, 404);

        $centralConnection = config('tenancy.database.central_connection');
        $store = Store::on($centralConnection)->find((int) $storeId);

        abort_if($store === null, 404);

        abort_unless($store->is_active, 404);

        if ($store->subscription_status !== Store::SUBSCRIPTION_SUSPENDED) {
            return $next($request);
        }

        if ($request->routeIs('storefront.media') || ! $request->isMethod('GET')) {
            abort(404);
        }

        return Inertia::render('storefront/suspended', [
            'store' => [
                'name' => $store->name,
                'domain' => $store->domain,
            ],
            'pricingUrl' => route('pricing'),
            'loginUrl' => route('login'),
        ])->toResponse($request);
    }
}
