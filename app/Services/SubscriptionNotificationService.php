<?php

namespace App\Services;

use App\Mail\SubscriptionInvoicePaid;
use App\Mail\SubscriptionReminderMail;
use App\Mail\SubscriptionSuspended;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\SubscriptionReminder;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

/**
 * Billing emails to the central store owner. Every send is best effort: mail
 * outages are logged and never block verified payments or transitions.
 */
class SubscriptionNotificationService
{
    public function sendInvoice(SubscriptionPayment $payment, Store $store): void
    {
        $owner = $this->ownerFor($store);

        if ($owner === null) {
            return;
        }

        try {
            Mail::to($owner->email)->send(new SubscriptionInvoicePaid(
                ownerName: $owner->name,
                storeName: $store->name,
                invoiceNumber: $payment->reference,
                amount: $payment->amount,
                paidAt: $this->formatDate($payment->paid_at),
                periodStart: $this->formatDate($payment->period_start),
                periodEnd: $this->formatDate($payment->period_end),
                invoiceUrl: route('billing.invoice', ['store' => $store, 'payment' => $payment]),
                billingUrl: route('billing.show', $store),
            ));
        } catch (\Throwable $e) {
            Log::warning('Failed to send subscription invoice email.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
                'error' => $e->getMessage(),
            ]);
        }
    }

    public function sendReminder(Store $store, string $type, CarbonInterface $deadline, bool $isTrial): bool
    {
        $owner = $this->ownerFor($store);

        if ($owner === null) {
            return true;
        }

        try {
            Mail::to($owner->email)->send(new SubscriptionReminderMail(
                ownerName: $owner->name,
                storeName: $store->name,
                deadlineLabel: $type === SubscriptionReminder::TYPE_H1 ? '1 hari' : '2 hari',
                deadline: $this->formatDate($deadline),
                isTrial: $isTrial,
                billingUrl: route('billing.show', $store),
            ));
        } catch (\Throwable $e) {
            Log::warning('Failed to send subscription reminder email.', [
                'store_id' => $store->id,
                'type' => $type,
                'error' => $e->getMessage(),
            ]);

            return false;
        }

        return true;
    }

    public function sendSuspended(Store $store): void
    {
        $owner = $this->ownerFor($store);

        if ($owner === null) {
            return;
        }

        try {
            Mail::to($owner->email)->send(new SubscriptionSuspended(
                ownerName: $owner->name,
                storeName: $store->name,
                billingUrl: route('billing.show', $store),
            ));
        } catch (\Throwable $e) {
            Log::warning('Failed to send subscription suspended email.', [
                'store_id' => $store->id,
                'error' => $e->getMessage(),
            ]);
        }
    }

    protected function ownerFor(Store $store): ?User
    {
        $centralConnection = config('tenancy.database.central_connection');
        $centralStore = Store::on($centralConnection)->find($store->id);

        if ($centralStore === null) {
            return null;
        }

        $owner = User::on($centralConnection)->find($centralStore->user_id);

        if ($owner === null || $owner->email === '') {
            return null;
        }

        return $owner;
    }

    protected function formatDate(?CarbonInterface $date): string
    {
        if ($date === null) {
            return '-';
        }

        return $date->copy()->timezone('Asia/Jakarta')->format('d-m-Y H:i').' WIB';
    }
}
