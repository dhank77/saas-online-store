<?php

namespace App\Http\Middleware;

use App\Models\Store;
use App\Services\StoreProvisioner;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Initializes tenancy from the central {store} route parameter so dashboard
 * actions for a shop run against that shop's tenant database.
 * Only apply to routes that already authorize the store owner.
 */
class InitializeTenancyFromStore
{
    protected ?string $initializedTenantId = null;

    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Route binding may have already substituted the Store model
        // (SubstituteBindings runs earlier), so accept both forms.
        $param = $request->route('store');
        $store = $param instanceof Store
            ? $param
            : (is_string($param) ? Store::query()->where('slug', $param)->first() : null);

        if ($store?->isProvisioned()) {
            tenancy()->initialize($store->tenant);
            $this->initializedTenantId = $store->tenant_id;
        }

        return $next($request);
    }

    public function terminate(Request $request, Response $response): void
    {
        if ($this->initializedTenantId !== null && tenancy()->initialized) {
            tenancy()->end();
        }

        $this->initializedTenantId = null;

        StoreProvisioner::endTenancyIfInitialized();
    }
}
