<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;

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
        Route::inertia('/', 'welcome')->name('home');

        // Public storefront: /toko/{slug} and /toko/{slug}/{product-slug}
        Route::prefix('toko')->group(function () {
            Route::get('{store}', [StorefrontController::class, 'show'])
                ->name('storefront.show')
                ->scopeBindings();
            Route::get('{store}/{product}', [StorefrontController::class, 'product'])
                ->name('storefront.product')
                ->scopeBindings();
        });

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
                ->name('stores.show')
                ->scopeBindings();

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
            });
        });

        require __DIR__.'/settings.php';
    });
}
