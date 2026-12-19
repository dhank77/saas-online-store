<?php

declare(strict_types=1);

use App\Http\Controllers\ProductMediaController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;
use Stancl\Tenancy\Middleware;

/*
|--------------------------------------------------------------------------
| Tenant Routes
|--------------------------------------------------------------------------
|
| Public storefront for one shop (one tenant = one subdomain = one database).
| Tenancy is initialized by domain; all catalog queries run in the tenant DB.
|
*/

Route::middleware([
    'web',
    Middleware\InitializeTenancyByDomain::class,
    Middleware\PreventAccessFromUnwantedDomains::class,
    Middleware\ScopeSessions::class,
])->group(function () {
    Route::get('/', [StorefrontController::class, 'show'])->name('storefront.show');
    Route::get('/media/products/{filename}', [ProductMediaController::class, 'storefront'])
        ->where('filename', '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg')
        ->name('storefront.media');
    Route::get('/{product}', [StorefrontController::class, 'product'])->name('storefront.product');
});
