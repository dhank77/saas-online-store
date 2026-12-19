<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Store;
use App\Services\PaymentProofService;
use Illuminate\Support\Facades\Gate;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class OrderProofController extends Controller
{
    public function __construct(protected PaymentProofService $proofs) {}

    public function show(Store $store, string $order): BinaryFileResponse
    {
        abort_unless($store->isProvisioned(), 404);
        Gate::authorize('update', $store);

        $orderModel = Order::query()->where('code', $order)->firstOrFail();
        $path = $this->proofs->absolutePath($orderModel->payment_proof_path);

        abort_if($path === null, 404);

        return response()->file($path, [
            'Content-Type' => 'image/jpeg',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ])->setPrivate();
    }
}
