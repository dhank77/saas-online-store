<?php

namespace App\Http\Controllers;

use App\Exceptions\InvalidPaymentProofException;
use App\Http\Requests\TrackOrderRequest;
use App\Http\Requests\UploadPaymentProofRequest;
use App\Models\Order;
use App\Models\Store;
use App\Services\CartService;
use App\Services\PaymentProofService;
use App\Support\PhoneNumber;
use Illuminate\Contracts\Cache\LockTimeoutException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class OrderTrackingController extends TenantController
{
    public function __construct(
        protected CartService $cart,
        protected PaymentProofService $proofs,
    ) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active, 404);

        return Inertia::render('storefront/track', [
            'store' => $this->presentStore($store),
            'cartCount' => $this->cart->count(),
        ]);
    }

    public function lookup(TrackOrderRequest $request): RedirectResponse
    {
        $this->ensureActiveStore();

        $validated = $request->validated();
        $code = strtoupper(trim((string) $validated['code']));
        $phone = PhoneNumber::normalize((string) $validated['phone']);

        $order = Order::query()
            ->where('code', $code)
            ->where('buyer_phone', $phone)
            ->first();

        if ($order === null) {
            throw ValidationException::withMessages([
                'code' => 'Kode order atau nomor HP tidak cocok.',
            ]);
        }

        $request->session()->put('tracked_orders.'.$order->code, $order->buyer_phone);

        return redirect()->route('storefront.track.show', ['order' => $order->code]);
    }

    public function show(Request $request, string $order): Response|RedirectResponse
    {
        $store = $this->currentStore();

        if ($redirect = $this->redirectOldDomain($request, $store)) {
            return $redirect;
        }

        abort_unless($store->is_active, 404);

        $orderModel = Order::query()->with('items')->where('code', strtoupper($order))->firstOrFail();

        if (! $this->isTracked($request, $orderModel)) {
            return redirect()->route('storefront.track.index')
                ->with('success', 'Masukkan kode order dan nomor HP untuk melihat pesanan.');
        }

        $canUploadProof = $orderModel->payment_method === Order::PAYMENT_MANUAL_TRANSFER
            && ! in_array($orderModel->status, [Order::STATUS_CANCELLED, Order::STATUS_COMPLETED], true);

        return Inertia::render('storefront/track-show', [
            'store' => $this->presentStore($store),
            'cartCount' => $this->cart->count(),
            'order' => $this->presentOrder($store, $orderModel, $canUploadProof),
            'payment' => [
                'bank_name' => $store->bank_name,
                'bank_account_number' => $store->bank_account_number,
                'bank_account_name' => $store->bank_account_name,
                'payment_instructions' => $store->payment_instructions,
                'gateway_url' => $orderModel->payment_method === Order::PAYMENT_GATEWAY ? $store->payment_gateway_url : null,
            ],
        ]);
    }

    public function uploadProof(UploadPaymentProofRequest $request, string $order): RedirectResponse
    {
        $this->ensureActiveStore();

        $orderModel = Order::query()->where('code', strtoupper($order))->firstOrFail();

        abort_unless($this->isTracked($request, $orderModel), 404);

        if ($orderModel->payment_method !== Order::PAYMENT_MANUAL_TRANSFER
            || in_array($orderModel->status, [Order::STATUS_CANCELLED, Order::STATUS_COMPLETED], true)) {
            throw ValidationException::withMessages([
                'proof' => 'Bukti transfer tidak dapat diunggah untuk pesanan ini.',
            ]);
        }

        $file = $request->file('proof');

        if ($file === null) {
            throw ValidationException::withMessages(['proof' => 'Pilih file bukti transfer.']);
        }

        $tenantKey = (string) (tenant()?->getTenantKey() ?? 'central');
        $lock = Cache::lock('payment-proof-upload:'.$tenantKey, 30);

        try {
            $lock->block(10, function () use ($orderModel, $file): void {
                $freshOrder = Order::query()->whereKey($orderModel->id)->firstOrFail();

                if ($freshOrder->payment_method !== Order::PAYMENT_MANUAL_TRANSFER
                    || in_array($freshOrder->status, [Order::STATUS_CANCELLED, Order::STATUS_COMPLETED], true)) {
                    throw ValidationException::withMessages([
                        'proof' => 'Bukti transfer tidak dapat diunggah untuk pesanan ini.',
                    ]);
                }

                $oldPath = $freshOrder->payment_proof_path;

                try {
                    $newPath = $this->proofs->store($file, $oldPath);
                } catch (InvalidPaymentProofException $e) {
                    throw ValidationException::withMessages(['proof' => $e->getMessage()]);
                }

                try {
                    $freshOrder->update(['payment_proof_path' => $newPath]);
                } catch (\Throwable $e) {
                    $this->proofs->delete($newPath);
                    throw $e;
                }

                if ($oldPath !== null && $oldPath !== $newPath) {
                    $this->proofs->delete($oldPath);
                }
            });
        } catch (LockTimeoutException) {
            throw ValidationException::withMessages([
                'proof' => 'Bukti transfer sedang diproses. Coba lagi sebentar lagi.',
            ]);
        }

        return back()->with('success', 'Bukti transfer berhasil diunggah.');
    }

    public function proof(Request $request, string $order): BinaryFileResponse
    {
        $this->ensureActiveStore();

        $orderModel = Order::query()->where('code', strtoupper($order))->firstOrFail();

        abort_unless($this->isTracked($request, $orderModel), 404);

        $path = $this->proofs->absolutePath($orderModel->payment_proof_path);

        abort_if($path === null, 404);

        return response()->file($path, [
            'Content-Type' => 'image/jpeg',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ])->setPrivate();
    }

    protected function isTracked(Request $request, Order $order): bool
    {
        $trackedPhone = $request->session()->get('tracked_orders.'.$order->code);

        return is_string($trackedPhone) && hash_equals($order->buyer_phone, $trackedPhone);
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentOrder(Store $store, Order $order, bool $canUploadProof): array
    {
        return [
            'code' => $order->code,
            'status' => $order->status,
            'status_label' => Order::STATUS_LABELS[$order->status] ?? $order->status,
            'payment_method' => $order->payment_method,
            'payment_method_label' => Order::PAYMENT_METHOD_LABELS[$order->payment_method] ?? $order->payment_method,
            'buyer_name' => $order->buyer_name,
            'buyer_phone' => $order->buyer_phone,
            'buyer_address' => $order->buyer_address,
            'notes' => $order->notes,
            'shipping_method' => $order->shipping_method,
            'shipping_cost' => $order->shipping_cost,
            'subtotal' => $order->subtotal,
            'total' => $order->total,
            'created_at' => $order->created_at?->toIso8601String(),
            'items' => $order->items->map(fn ($item): array => [
                'product_name' => $item->product_name,
                'product_price' => $item->product_price,
                'quantity' => $item->quantity,
                'line_total' => $item->line_total,
            ])->values()->all(),
            'has_proof' => $order->payment_proof_path !== null,
            'proof_url' => $order->payment_proof_path !== null
                ? route('storefront.track.proof', ['order' => $order->code], absolute: false)
                : null,
            'can_upload_proof' => $canUploadProof,
        ];
    }
}
