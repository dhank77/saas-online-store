<?php

namespace App\Services;

use App\Mail\NewOrderPlaced;
use App\Models\Order;
use App\Models\Store;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class OrderNotificationService
{
    public function __construct(protected OrderMessageService $messages) {}

    /**
     * Email the store owner (central account) about a new tenant order.
     * The email uses scalar snapshot data only and failures are logged so a
     * mail outage never cancels an already-created order.
     */
    public function notifyOwner(Store $store, Order $order): void
    {
        $centralConnection = config('tenancy.database.central_connection');
        $centralStore = Store::on($centralConnection)->find($store->id);

        if ($centralStore === null) {
            return;
        }

        $owner = User::on($centralConnection)->find($centralStore->user_id);

        if ($owner === null || $owner->email === '') {
            return;
        }

        $items = [];

        foreach ($order->items()->get() as $item) {
            $items[] = [
                'name' => $item->product_name,
                'quantity' => $item->quantity,
                'line_total' => $item->line_total,
            ];
        }

        try {
            Mail::to($owner->email)->send(new NewOrderPlaced(
                storeName: $centralStore->name,
                orderCode: $order->code,
                buyerName: $order->buyer_name,
                buyerPhone: $order->buyer_phone,
                total: $order->total,
                items: $items,
                ordersUrl: route('orders.show', ['store' => $centralStore, 'order' => $order->code]),
                whatsappUrl: $this->messages->whatsappUrl($centralStore, $order),
            ));
        } catch (\Throwable $e) {
            Log::warning('Failed to send new order notification email.', [
                'order' => $order->code,
                'store_id' => $centralStore->id,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
