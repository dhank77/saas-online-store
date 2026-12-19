<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Store;
use App\Services\ProductImageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ProductMediaController extends Controller
{
    public function __construct(protected ProductImageService $images) {}

    /**
     * Owner-only image serving for the central dashboard (works for inactive
     * products too, so the owner can still manage them).
     */
    public function manage(Store $store, string $filename): BinaryFileResponse
    {
        abort_unless($store->isProvisioned(), 404);
        Gate::authorize('update', $store);

        return $this->serve($filename, immutable: false);
    }

    /**
     * Public storefront image serving. Runs inside the tenant context, so the
     * file is resolved from THIS tenant's storage root only.
     */
    public function storefront(Request $request, string $filename): BinaryFileResponse|RedirectResponse
    {
        $store = $this->currentStore();

        abort_unless($store->is_active, 404);

        if (! $this->images->isValidFilename($filename)) {
            abort(404);
        }

        $isActiveProductImage = Product::query()
            ->where('image_path', 'products/'.$filename)
            ->where('is_active', true)
            ->exists();

        abort_unless($isActiveProductImage, 404);

        if ($request->getHost() !== $store->domain) {
            $domain = tenant()->domains()->where('domain', $request->getHost())->first();

            abort_if($domain === null || $domain->created_at === null || $domain->created_at->lt(now()->subDays(30)), 404);

            return redirect()->to('https://'.$store->domain.'/media/products/'.$filename);
        }

        return $this->serve($filename, immutable: true);
    }

    protected function serve(string $filename, bool $immutable): BinaryFileResponse
    {
        $path = $this->images->absolutePath($filename);

        abort_if($path === null, 404);

        return response()->file($path, [
            'Content-Type' => 'image/jpeg',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => $immutable
                ? 'public, max-age=31536000, immutable'
                : 'private, max-age=3600',
        ]);
    }

    protected function currentStore(): Store
    {
        $storeId = tenant()->getAttribute('store_id') ?? tenant('data.store_id');

        abort_unless($storeId !== null, 404);

        $centralConnection = config('tenancy.database.central_connection');

        return Store::on($centralConnection)->whereKey((int) $storeId)->firstOrFail();
    }
}
