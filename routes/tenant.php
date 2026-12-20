<?php

declare(strict_types=1);

use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\OrderTrackingController;
use App\Http\Controllers\ProductMediaController;
use App\Http\Controllers\StorefrontController;
use App\Http\Middleware\EnsureTenantSubscriptionIsActive;
use Illuminate\Support\Facades\Route;
use Stancl\Tenancy\Middleware;

/*
|--------------------------------------------------------------------------
| Tenant Routes
|--------------------------------------------------------------------------
|
| Public storefront for one shop (one tenant = one subdomain = one database).
| Tenancy is initialized by domain; all catalog, cart, and order queries run
| in the tenant DB. ScopeSessions binds shopper sessions to this tenant.
|
*/

Route::middleware([
    'web',
    Middleware\InitializeTenancyByDomain::class,
    Middleware\PreventAccessFromUnwantedDomains::class,
    Middleware\ScopeSessions::class,
    EnsureTenantSubscriptionIsActive::class,
])->group(function () {
    Route::get('/', [StorefrontController::class, 'show'])->name('storefront.show');
    Route::get('/media/products/{filename}', [ProductMediaController::class, 'storefront'])
        ->where('filename', '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg')
        ->name('storefront.media');

    Route::get('/keranjang', [CartController::class, 'index'])->name('storefront.cart.index');
    Route::post('/keranjang/{product}', [CartController::class, 'store'])->name('storefront.cart.store');
    Route::patch('/keranjang/{product}', [CartController::class, 'update'])->name('storefront.cart.update');
    Route::delete('/keranjang/{product}', [CartController::class, 'destroy'])->name('storefront.cart.destroy');

    Route::get('/checkout', [CheckoutController::class, 'index'])->name('storefront.checkout.index');
    Route::post('/checkout', [CheckoutController::class, 'store'])
        ->middleware('throttle:20,1')
        ->name('storefront.checkout.store');

    Route::get('/lacak', [OrderTrackingController::class, 'index'])->name('storefront.track.index');
    Route::post('/lacak', [OrderTrackingController::class, 'lookup'])
        ->middleware('throttle:10,1')
        ->name('storefront.track.lookup');
    Route::get('/lacak/{order}/bukti', [OrderTrackingController::class, 'proof'])->name('storefront.track.proof');
    Route::post('/lacak/{order}/bukti', [OrderTrackingController::class, 'uploadProof'])
        ->middleware('throttle:10,1')
        ->name('storefront.track.proof.store');
    Route::get('/lacak/{order}', [OrderTrackingController::class, 'show'])->name('storefront.track.show');

    Route::get('/{product}', [StorefrontController::class, 'product'])->name('storefront.product');
});
