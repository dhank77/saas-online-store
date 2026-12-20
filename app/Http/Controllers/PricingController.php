<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PricingController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return Inertia::render('pricing/index', [
            'plan' => [
                'product_name' => (string) config('billing.product_name'),
                'price' => (int) config('billing.price'),
                'currency' => (string) config('billing.currency'),
                'trial_days' => (int) config('billing.trial_days'),
                'grace_days' => (int) config('billing.grace_days'),
            ],
            'hasStore' => $request->user()?->stores()->exists() ?? false,
        ]);
    }
}
