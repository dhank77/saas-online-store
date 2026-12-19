<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateOrderStatusRequest;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Services\OrderMessageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Owner order panel. Runs inside the tenant database context initialized by
 * InitializeTenancyFromStore middleware on these routes.
 */
class OrderController extends Controller
{
    public function __construct(protected OrderMessageService $messages) {}

    public function index(Request $request, Store $store): Response
    {
        $this->authorizeStore($store);

        $orders = Order::query()
            ->when($request->string('status')->isNotEmpty(), fn ($query) => $query->where('status', $request->string('status')->toString()))
            ->when($request->string('search')->isNotEmpty(), function ($query) use ($request): void {
                $search = '%'.$request->string('search').'%';

                $query->where(function ($inner) use ($search): void {
                    $inner->where('code', 'like', $search)
                        ->orWhere('buyer_name', 'like', $search)
                        ->orWhere('buyer_phone', 'like', $search);
                });
            })
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Order $order): array => $this->presentSummary($order));

        return Inertia::render('orders/index', [
            'store' => $store,
            'orders' => $orders,
            'filters' => [
                'search' => $request->string('search')->toString(),
                'status' => $request->string('status')->toString(),
            ],
            'statusOptions' => $this->statusOptions(),
        ]);
    }

    public function show(Store $store, string $order): Response
    {
        $this->authorizeStore($store);

        $orderModel = Order::query()->with('items')->where('code', $order)->firstOrFail();

        return Inertia::render('orders/show', [
            'store' => $store,
            'order' => $this->presentDetail($store, $orderModel),
            'statusOptions' => $this->statusOptions(),
            'nextStatuses' => array_map(
                fn (string $status): array => [
                    'value' => $status,
                    'label' => Order::STATUS_LABELS[$status],
                ],
                Order::TRANSITIONS[$orderModel->status] ?? [],
            ),
        ]);
    }

    public function updateStatus(UpdateOrderStatusRequest $request, Store $store, string $order): RedirectResponse
    {
        $this->authorizeStore($store);

        $newStatus = (string) $request->validated('status');

        DB::transaction(function () use ($order, $newStatus): void {
            $orderModel = Order::query()->where('code', $order)->lockForUpdate()->firstOrFail();

            if ($newStatus === $orderModel->status) {
                throw ValidationException::withMessages([
                    'status' => 'Status pesanan tidak berubah.',
                ]);
            }

            if (! in_array($newStatus, Order::TRANSITIONS[$orderModel->status] ?? [], true)) {
                throw ValidationException::withMessages([
                    'status' => 'Status tidak dapat diubah dari '.Order::STATUS_LABELS[$orderModel->status].' ke '.Order::STATUS_LABELS[$newStatus].'.',
                ]);
            }

            if ($newStatus === Order::STATUS_CANCELLED) {
                $items = $orderModel->items()->whereNotNull('product_id')->orderBy('product_id')->get();

                foreach ($items as $item) {
                    $product = Product::query()->whereKey($item->product_id)->lockForUpdate()->first();

                    if ($product !== null) {
                        $product->increment('stock', $item->quantity);
                    }
                }
            }

            $orderModel->update(['status' => $newStatus]);
        });

        return back()->with('success', 'Status pesanan berhasil diperbarui.');
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentSummary(Order $order): array
    {
        return [
            'code' => $order->code,
            'buyer_name' => $order->buyer_name,
            'buyer_phone' => $order->buyer_phone,
            'status' => $order->status,
            'status_label' => Order::STATUS_LABELS[$order->status] ?? $order->status,
            'payment_method' => $order->payment_method,
            'payment_method_label' => Order::PAYMENT_METHOD_LABELS[$order->payment_method] ?? $order->payment_method,
            'total' => $order->total,
            'has_proof' => $order->payment_proof_path !== null,
            'created_at' => $order->created_at?->toIso8601String(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentDetail(Store $store, Order $order): array
    {
        return [
            ...$this->presentSummary($order),
            'buyer_address' => $order->buyer_address,
            'notes' => $order->notes,
            'shipping_method' => $order->shipping_method,
            'shipping_cost' => $order->shipping_cost,
            'subtotal' => $order->subtotal,
            'items' => $order->items->map(fn ($item): array => [
                'product_name' => $item->product_name,
                'product_price' => $item->product_price,
                'quantity' => $item->quantity,
                'line_total' => $item->line_total,
            ])->values()->all(),
            'proof_url' => $order->payment_proof_path !== null
                ? route('orders.proof', ['store' => $store, 'order' => $order->code], absolute: false)
                : null,
            'whatsapp_message' => $this->messages->renderTemplate($store, $order),
            'whatsapp_url' => $this->messages->whatsappUrl($store, $order),
        ];
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    protected function statusOptions(): array
    {
        return array_map(
            fn (string $status): array => [
                'value' => $status,
                'label' => Order::STATUS_LABELS[$status],
            ],
            Order::STATUSES,
        );
    }

    protected function authorizeStore(Store $store): void
    {
        abort_unless($store->isProvisioned(), 404);
        Gate::authorize('update', $store);
    }
}
