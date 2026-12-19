<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Store;
use App\Support\PhoneNumber;

class OrderMessageService
{
    public const DEFAULT_TEMPLATE = 'Halo {nama}, pesanan {kode} di {toko} sudah kami terima. Total: {total}. Status pesanan: {status}. Terima kasih!';

    public function renderTemplate(Store $store, Order $order): string
    {
        $template = is_string($store->whatsapp_template) && trim($store->whatsapp_template) !== ''
            ? $store->whatsapp_template
            : self::DEFAULT_TEMPLATE;

        return strtr($template, [
            '{nama}' => $order->buyer_name,
            '{kode}' => $order->code,
            '{toko}' => $store->name,
            '{total}' => self::formatRupiah($order->total),
            '{status}' => Order::STATUS_LABELS[$order->status] ?? $order->status,
        ]);
    }

    public function whatsappUrl(Store $store, Order $order): string
    {
        $phone = PhoneNumber::toInternational($order->buyer_phone);
        $text = rawurlencode($this->renderTemplate($store, $order));

        return 'https://wa.me/'.$phone.'?text='.$text;
    }

    public static function formatRupiah(int $amount): string
    {
        return 'Rp '.number_format($amount, 0, ',', '.');
    }
}
