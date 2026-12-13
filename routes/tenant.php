<?php

declare(strict_types=1);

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
    Route::get('/{product}', [StorefrontController::class, 'product'])->name('storefront.product');
});
