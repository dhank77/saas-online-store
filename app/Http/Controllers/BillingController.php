<?php

namespace App\Http\Controllers;

use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use App\Services\IpaymuService;
use App\Services\PromoCodeService;
use App\Services\StoreProvisioner;
use App\Services\SubscriptionService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class BillingController extends Controller
{
    public function __construct(
        protected IpaymuService $ipaymu,
        protected SubscriptionService $subscriptions,
        protected PromoCodeService $promos,
    ) {}

    public function show(Request $request, Store $store): Response
    {
        Gate::authorize('view', $store);
        StoreProvisioner::endTenancyIfInitialized();

        $payments = $store->payments()
            ->with('promoCode')
            ->latest('id')
            ->limit(5)
            ->get()
            ->map(fn (SubscriptionPayment $payment): array => $this->presentPayment($payment, $store));

        return Inertia::render('billing/show', [
            'store' => $this->presentStore($store),
            'subscription' => $this->presentSubscription($store),
            'billing' => $this->billingPlan(),
            'gatewayReady' => $this->ipaymu->isConfigured(),
            'payments' => $payments,
            'paymentsUrl' => route('billing.payments', ['store' => $store]),
        ]);
    }

    public function payments(Request $request, Store $store): Response
    {
        Gate::authorize('view', $store);
        StoreProvisioner::endTenancyIfInitialized();

        $payments = $store->payments()
            ->with('promoCode')
            ->latest('id')
            ->paginate(20)
            ->through(fn (SubscriptionPayment $payment): array => $this->presentPayment($payment, $store));

        return Inertia::render('billing/payments', [
            'store' => $this->presentStore($store),
            'subscription' => $this->presentSubscription($store),
            'payments' => $payments,
            'billingUrl' => route('billing.show', $store),
        ]);
    }

    public function pay(Request $request, Store $store): SymfonyResponse
    {
        Gate::authorize('view', $store);
        StoreProvisioner::endTenancyIfInitialized();

        if (! $this->ipaymu->isConfigured()) {
            return redirect()->route('billing.show', $store)
                ->with('error', 'Gateway pembayaran belum dikonfigurasi. Hubungi dukungan untuk mengaktifkan pembayaran langganan.');
        }

        $owner = $request->user();
        abort_if($owner === null, 403);

        $validated = $request->validate([
            'promo_code' => ['nullable', 'string', 'max:32'],
        ]);

        $price = (int) config('billing.price', 19900);
        $promoCode = is_string($validated['promo_code'] ?? null) ? $validated['promo_code'] : null;
        $resolved = $this->promos->resolveForBilling($promoCode, $price);

        $payment = $this->subscriptions->createPendingPayment(
            $store,
            $resolved['promo_code'],
            $resolved['discount_amount'],
        );

        try {
            $gateway = $this->ipaymu->createPayment($payment, $store, $owner);
            $this->subscriptions->attachGatewaySession($payment, $gateway['session_id']);
        } catch (\Throwable $e) {
            $this->subscriptions->markPaymentFailed($payment);
            Log::warning('Failed to start iPaymu payment session.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
                'error' => $e->getMessage(),
            ]);

            return redirect()->route('billing.show', $store)
                ->with('error', 'Pembayaran belum dapat dimulai. Silakan coba lagi beberapa saat.');
        }

        return Inertia::location($gateway['url']);
    }

    /**
     * Browser returnUrl from iPaymu. This page never activates or extends a
     * subscription; it only shows the status already written by webhook.
     */
    public function return(Request $request, Store $store, SubscriptionPayment $payment): RedirectResponse
    {
        return $this->handleBrowserReturn($store, $payment, 'Terima kasih. Pembayaran sedang diverifikasi oleh gateway.');
    }

    public function cancel(Request $request, Store $store, SubscriptionPayment $payment): RedirectResponse
    {
        return $this->handleBrowserReturn($store, $payment, 'Pembayaran dibatalkan. Anda dapat mencoba lagi kapan saja.');
    }

    public function invoice(Request $request, Store $store, SubscriptionPayment $payment): View
    {
        $this->authorizePayment($store, $payment);
        StoreProvisioner::endTenancyIfInitialized();

        abort_unless($payment->isPaid(), 404);

        $centralConnection = config('tenancy.database.central_connection');
        $owner = User::on($centralConnection)->find($store->user_id);

        return view('invoices.subscription', [
            'payment' => $payment,
            'store' => $store,
            'ownerName' => $owner->name,
            'ownerEmail' => $owner->email,
        ]);
    }

    protected function handleBrowserReturn(Store $store, SubscriptionPayment $payment, string $message): RedirectResponse
    {
        $this->authorizePayment($store, $payment);
        StoreProvisioner::endTenancyIfInitialized();

        $fresh = $payment->fresh();

        if ($fresh !== null && $fresh->isPaid()) {
            return redirect()->route('billing.show', $store)
                ->with('success', 'Pembayaran berhasil. Langganan toko Anda sudah aktif.');
        }

        return redirect()->route('billing.show', $store)
            ->with('success', $message);
    }

    protected function authorizePayment(Store $store, SubscriptionPayment $payment): void
    {
        Gate::authorize('view', $store);

        abort_unless($payment->store_id === $store->id, 404);
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentStore(Store $store): array
    {
        return [
            'id' => $store->id,
            'name' => $store->name,
            'slug' => $store->slug,
            'domain' => $store->domain,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentSubscription(Store $store): array
    {
        return [
            'status' => $store->subscription_status,
            'status_label' => $store->subscriptionStatusLabel(),
            'trial_ends_at' => $store->trial_ends_at?->toIso8601String(),
            'subscription_ends_at' => $store->subscription_ends_at?->toIso8601String(),
            'grace_ends_at' => $store->grace_ends_at?->toIso8601String(),
            'is_suspended' => $store->isSubscriptionSuspended(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function billingPlan(): array
    {
        return [
            'product_name' => (string) config('billing.product_name'),
            'price' => (int) config('billing.price'),
            'currency' => (string) config('billing.currency'),
            'trial_days' => (int) config('billing.trial_days'),
            'grace_days' => (int) config('billing.grace_days'),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentPayment(SubscriptionPayment $payment, Store $store): array
    {
        return [
            'id' => $payment->id,
            'reference' => $payment->reference,
            'status' => $payment->status,
            'status_label' => SubscriptionPayment::STATUS_LABELS[$payment->status] ?? ucfirst($payment->status),
            'amount' => $payment->amount,
            'discount_amount' => $payment->discount_amount,
            'promo_code' => $payment->promoCode?->code,
            'payment_channel' => $payment->payment_channel,
            'payment_method' => $payment->payment_method,
            'paid_at' => $payment->paid_at?->toIso8601String(),
            'period_start' => $payment->period_start?->toIso8601String(),
            'period_end' => $payment->period_end?->toIso8601String(),
            'created_at' => $payment->created_at?->toIso8601String(),
            'invoice_url' => $payment->isPaid()
                ? route('billing.invoice', ['store' => $store, 'payment' => $payment])
                : null,
        ];
    }
}
