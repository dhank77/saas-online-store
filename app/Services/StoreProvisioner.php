<?php

namespace App\Services;

use App\Models\Store;
use App\Models\Tenant;
use Closure;
use Illuminate\Support\Facades\File;

class StoreProvisioner
{
    /**
     * Subdomain labels that may never be assigned to a shop.
     *
     * @var array<int, string>
     */
    public const RESERVED_SLUGS = [
        'www', 'api', 'mail', 'admin', 'dashboard', 'login', 'register',
        'billing', 'support', 'help', 'blog', 'app', 'static', 'cdn',
        'ftp', 'ns1', 'ns2', 'toko', 'store', 'checkout', 'payment',
        'verifikasi', 'verify', 'auth', 'account', 'settings', 'tenant',
        'central', 'root', 'test', 'demo', 'localhost', 'cpanel', 'whm',
        'webmail', 'webdisk', 'cpcalendars', 'cpcontacts', 'autodiscover',
        'autoconfig',
    ];

    public static function isReservedSlug(string $slug): bool
    {
        return in_array(strtolower($slug), self::RESERVED_SLUGS, true);
    }

    public static function centralDomain(): string
    {
        return (string) (config('tenancy.identification.central_domains')[0] ?? 'localhost');
    }

    /**
     * Create the tenant (database + migrations) and domain for a store.
     * Idempotent: a provisioned store returns its existing tenant.
     */
    public function provision(Store $store): Tenant
    {
        if ($store->isProvisioned()) {
            return $store->tenant;
        }

        $tenant = new Tenant;

        try {
            $tenant->save();

            // VirtualColumn: extra attributes are persisted into the tenant's
            // JSON `data` column. Setting them as virtual attributes works;
            // passing a 'data' array at create time does not survive encoding.
            $tenant->setAttribute('store_id', $store->id);
            $tenant->save();

            $tenant->createDomain($store->domain);

            // Keep the subdomain domain row around (redirect window) even
            // when a custom domain is set.
            $slugDomain = $store->slug.'.'.self::centralDomain();
            if (! $tenant->domains()->where('domain', $slugDomain)->exists()) {
                $tenant->createDomain($slugDomain);
            }
        } catch (\Throwable $e) {
            if ($tenant->exists) {
                try {
                    $tenant->delete();
                } catch (\Throwable $cleanupException) {
                    report($cleanupException);
                }

                $this->deleteTenantStorage($tenant);
            }

            throw $e;
        }

        $store->update(['tenant_id' => $tenant->id]);

        return $tenant;
    }

    public function deprovision(Store $store): void
    {
        $tenant = $store->tenant;

        if ($tenant === null) {
            return;
        }

        $tenant->delete();
        $this->deleteTenantStorage($tenant);
    }

    /**
     * Remove the tenant's storage directory (product photos, etc.) together
     * with the tenant database so no orphaned uploads remain on disk.
     */
    protected function deleteTenantStorage(Tenant $tenant): void
    {
        $key = (string) $tenant->getTenantKey();

        if (preg_match('/^[A-Za-z0-9-]+$/', $key) !== 1) {
            return;
        }

        $directory = storage_path(config('tenancy.filesystem.suffix_base', 'tenant').$key);

        if (is_dir($directory)) {
            File::deleteDirectory($directory);
        }
    }

    /**
     * Point a new subdomain at the store's tenant. The old domain row is kept
     * so the tenant storefront can redirect it to the current domain.
     */
    public function changeDomain(Store $store, string $newSlug): void
    {
        $tenant = $store->tenant;

        if ($tenant === null) {
            return;
        }

        $newDomain = $newSlug.'.'.self::centralDomain();

        if (! $tenant->domains()->where('domain', $newDomain)->exists()) {
            $tenant->createDomain($newDomain);
        }

        $this->pruneStaleDomains($tenant, $newDomain);
    }

    /**
     * Set a store's active domain (custom domain or subdomain-derived)
     * on its tenant, keeping the other domain row for the 30-day
     * redirect window.
     */
    public function setDomain(Store $store, string $domain): void
    {
        $tenant = $store->tenant;

        if ($tenant === null) {
            return;
        }

        if (! $tenant->domains()->where('domain', $domain)->exists()) {
            $tenant->createDomain($domain);
        }

        // Keep the subdomain domain row around (redirect window) even
        // when a custom domain is set.
        $slugDomain = $store->slug.'.'.self::centralDomain();
        if (! $tenant->domains()->where('domain', $slugDomain)->exists()) {
            $tenant->createDomain($slugDomain);
        }

        $this->pruneStaleDomains($tenant, $domain);
    }

    /**
     * Enforce the 30-day redirect window: drop stale non-current domains.
     */
    protected function pruneStaleDomains(Tenant $tenant, string $currentDomain): void
    {
        $tenant->domains()
            ->where('domain', '!=', $currentDomain)
            ->where('created_at', '<', now()->subDays(30))
            ->get()
            ->each
            ->delete();
    }

    /**
     * Run a callback inside the store's tenant database context.
     * Ends tenancy afterwards unless the caller already was in that tenant.
     *
     * @template T
     *
     * @param  Closure(): T  $callback
     * @return T|null
     */
    public function withTenant(Store $store, Closure $callback): mixed
    {
        if (! $store->isProvisioned()) {
            return null;
        }

        $alreadyInitialized = tenancy()->initialized
            && tenancy()->tenant?->getTenantKey() === $store->tenant_id;

        if (! $alreadyInitialized) {
            tenancy()->initialize($store->tenant);
        }

        try {
            return $callback();
        } finally {
            if (! $alreadyInitialized) {
                tenancy()->end();
            }
        }
    }

    /**
     * End any leaked tenant context (defensive, for central entry points).
     */
    public static function endTenancyIfInitialized(): void
    {
        if (tenancy()->initialized) {
            tenancy()->end();
        }
    }
}
