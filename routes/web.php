<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GoogleAuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\OrderProofController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProductMediaController;
use App\Http\Controllers\ProductStockController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\SubdomainAvailabilityController;
use App\Http\Middleware\InitializeTenancyFromStore;
use App\Services\StoreProvisioner;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Central routes
|--------------------------------------------------------------------------
|
| Central routes are bound to the central domain(s) so that tenant routes
| (routes/tenant.php) can safely reuse the same paths on tenant domains.
| Keep exactly one central domain (config/tenancy.php) so route names stay
| unique.
|
*/

foreach (config('tenancy.identification.central_domains') as $domain) {
    Route::domain($domain)->group(function () {
        Route::get('/', fn () => Inertia::render('welcome', [
            'centralDomain' => StoreProvisioner::centralDomain(),
        ]))->name('home');

        // Public storefront lives on tenant subdomains (routes/tenant.php).

        Route::get('auth/google', [GoogleAuthController::class, 'redirect'])->name('google.redirect');
        Route::get('auth/google/callback', [GoogleAuthController::class, 'callback'])->name('google.callback');

        Route::get('subdomain-availability', SubdomainAvailabilityController::class)
            ->middleware(['auth', 'verified', 'throttle:20,1'])
            ->name('subdomain.availability');

        Route::middleware(['auth', 'verified'])->group(function () {
            Route::get('dashboard', DashboardController::class)->name('dashboard');

            Route::resource('stores', StoreController::class)
                ->except(['show'])
                ->names([
                    'create' => 'stores.create',
                    'store' => 'stores.store',
                    'edit' => 'stores.edit',
                    'update' => 'stores.update',
                    'destroy' => 'stores.destroy',
                ]);

            // Store manage page (custom show, since the resource slug is the binding key)
            Route::get('stores/{store}', [StoreController::class, 'show'])
                ->middleware(InitializeTenancyFromStore::class)
                ->name('stores.show')
                ->scopeBindings();

            Route::middleware(InitializeTenancyFromStore::class)->group(function () {
                Route::get('stores/{store}/products/media/{filename}', [ProductMediaController::class, 'manage'])
                    ->where('filename', '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg')
                    ->name('products.media');

                Route::get('stores/{store}/orders', [OrderController::class, 'index'])
                    ->name('orders.index');
                Route::get('stores/{store}/orders/{order}', [OrderController::class, 'show'])
                    ->name('orders.show');
                Route::patch('stores/{store}/orders/{order}/status', [OrderController::class, 'updateStatus'])
                    ->name('orders.status');
                Route::get('stores/{store}/orders/{order}/proof', [OrderProofController::class, 'show'])
                    ->name('orders.proof');

                Route::scopeBindings()->group(function () {
                    Route::resource('stores.categories', CategoryController::class)
                        ->except(['show'])
                        ->names([
                            'index' => 'categories.index',
                            'create' => 'categories.create',
                            'store' => 'categories.store',
                            'edit' => 'categories.edit',
                            'update' => 'categories.update',
                            'destroy' => 'categories.destroy',
                        ]);

                    Route::resource('stores.products', ProductController::class)
                        ->except(['show'])
                        ->names([
                            'index' => 'products.index',
                            'create' => 'products.create',
                            'store' => 'products.store',
                            'edit' => 'products.edit',
                            'update' => 'products.update',
                            'destroy' => 'products.destroy',
                        ]);

                    Route::post('stores/{store}/products/{product}/stock', [ProductStockController::class, 'update'])
                        ->name('products.stock');
                });
            });
        });

        require __DIR__.'/settings.php';
    });
}
