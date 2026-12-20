<?php

namespace App\Services;

use App\Exceptions\InvalidPaymentCallbackException;
use App\Models\PromoCode;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use Carbon\Carbon;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon as IlluminateCarbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Subscription checkout creation, verified webhook activation, and the
 * trial -> active -> grace -> suspended billing state transitions.
 */
class SubscriptionService
{
    public function __construct(protected SubscriptionNotificationService $notifications) {}

    public function createPendingPayment(Store $store, ?PromoCode $promo = null, int $discountAmount = 0): SubscriptionPayment
    {
        $price = (int) config('billing.price', 19900);
        $discount = $promo !== null ? max(0, min($discountAmount, $price - 1)) : 0;

        return DB::transaction(function () use ($store, $promo, $discount, $price): SubscriptionPayment {
            if ($promo !== null) {
                $lockedPromo = PromoCode::query()->lockForUpdate()->find($promo->id);

                if ($lockedPromo === null) {
                    throw ValidationException::withMessages([
                        'promo_code' => 'Kode promo tidak ditemukan.',
                    ]);
                }

                $this->assertPromoQuotaAvailable($lockedPromo);
            }

            return $store->payments()->create([
                'promo_code_id' => $promo?->id,
                'provider' => 'ipaymu',
                'reference' => $this->generateReference(),
                'status' => SubscriptionPayment::STATUS_PENDING,
                'amount' => $price - $discount,
                'discount_amount' => $discount,
            ]);
        });
    }

    /**
     * Enforce the promo quota atomically while the promo row is locked, so
     * several checkouts cannot all pass the check before any of them redeems.
     * Pending checkouts older than the gateway expiry no longer count because
     * their iPaymu session can no longer be paid.
     */
    protected function assertPromoQuotaAvailable(PromoCode $promo): void
    {
        if ($promo->max_redemptions === null) {
            return;
        }

        $expiryHours = max(1, (int) config('billing.payment_expiry_hours', 24));

        $used = SubscriptionPayment::query()
            ->where('promo_code_id', $promo->id)
            ->where(function ($query) use ($expiryHours): void {
                $query->where('status', SubscriptionPayment::STATUS_PAID)
                    ->orWhere(function ($pending) use ($expiryHours): void {
                        $pending->where('status', SubscriptionPayment::STATUS_PENDING)
                            ->where('created_at', '>=', now()->subHours($expiryHours));
                    });
            })
            ->count();

        if ($used >= $promo->max_redemptions) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kuota kode promo sudah habis.',
            ]);
        }
    }

    public function attachGatewaySession(SubscriptionPayment $payment, ?string $sessionId): void
    {
        if ($sessionId !== null && $sessionId !== '') {
            $payment->update(['provider_session_id' => mb_substr($sessionId, 0, 128)]);
        }
    }

    public function markPaymentFailed(SubscriptionPayment $payment): void
    {
        if ($payment->status === SubscriptionPayment::STATUS_PENDING) {
            $payment->update(['status' => SubscriptionPayment::STATUS_FAILED]);
        }
    }

    /**
     * Process a callback whose signature has already been verified. Only a
     * verified, amount-matched, non-replayed paid callback activates or
     * extends a store.
     *
     * @param  array<string, mixed>  $payload
     *
     * @throws InvalidPaymentCallbackException
     */
    public function processVerifiedCallback(array $payload): void
    {
        $reference = $this->extractReference($payload);

        if ($reference === null) {
            throw new InvalidPaymentCallbackException('Referensi transaksi tidak ditemukan.', 422);
        }

        $payment = SubscriptionPayment::query()->where('reference', $reference)->first();

        if ($payment === null) {
            throw new InvalidPaymentCallbackException('Transaksi tidak dikenal.', 404);
        }

        $this->validateMerchant($payload);
        $this->validateAmount($payment, $payload);
        $this->validateSession($payment, $payload);

        // Any later/duplicate callback for an already-paid invoice is a no-op.
        if ($payment->isPaid()) {
            return;
        }

        if ($this->isRefund($payload)) {
            $this->markFailedIfPending($payment);

            return;
        }

        $status = $this->classifyStatus($payload);

        if ($status === 'paid') {
            $this->activateFromPaidCallback($payment, $payload);

            return;
        }

        if ($status === 'expired') {
            $this->markExpired($payment);

            return;
        }

        if ($status === 'pending') {
            return;
        }

        throw new InvalidPaymentCallbackException('Status pembayaran tidak dikenali.', 422);
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function extractReference(array $payload): ?string
    {
        $camel = $payload['referenceId'] ?? null;
        $snake = $payload['reference_id'] ?? null;

        if (is_string($camel) && is_string($snake) && $camel !== '' && $snake !== '' && $camel !== $snake) {
            throw new InvalidPaymentCallbackException('Referensi transaksi tidak konsisten.', 422);
        }

        $reference = is_string($camel) && $camel !== '' ? $camel : (is_string($snake) ? $snake : null);

        return $reference !== null && $reference !== '' ? trim($reference) : null;
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function validateMerchant(array $payload): void
    {
        if (! array_key_exists('merchant', $payload)) {
            return;
        }

        $configuredVa = trim((string) config('services.ipaymu.va'));

        if ($configuredVa === '' || ! hash_equals($configuredVa, trim((string) $payload['merchant']))) {
            throw new InvalidPaymentCallbackException('Merchant tidak cocok.', 422);
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function validateAmount(SubscriptionPayment $payment, array $payload): void
    {
        $parsed = [];

        foreach (['sub_total', 'amount', 'total'] as $key) {
            if (array_key_exists($key, $payload) && $payload[$key] !== null && $payload[$key] !== '') {
                if (! is_numeric($payload[$key])) {
                    throw new InvalidPaymentCallbackException('Nominal pembayaran tidak cocok.', 422);
                }

                $parsed[$key] = (int) round((float) $payload[$key]);
            }
        }

        if ($parsed === []) {
            throw new InvalidPaymentCallbackException('Nominal pembayaran tidak ditemukan.', 422);
        }

        if (array_key_exists('amount', $parsed) && array_key_exists('total', $parsed) && $parsed['amount'] !== $parsed['total']) {
            throw new InvalidPaymentCallbackException('Nominal pembayaran tidak cocok.', 422);
        }

        if (array_key_exists('sub_total', $parsed)) {
            if ($parsed['sub_total'] !== $payment->amount) {
                throw new InvalidPaymentCallbackException('Nominal pembayaran tidak cocok.', 422);
            }

            foreach (['amount', 'total'] as $key) {
                if (array_key_exists($key, $parsed) && $parsed[$key] < $payment->amount) {
                    throw new InvalidPaymentCallbackException('Nominal pembayaran tidak cocok.', 422);
                }
            }

            return;
        }

        foreach ($parsed as $value) {
            if ($value !== $payment->amount) {
                throw new InvalidPaymentCallbackException('Nominal pembayaran tidak cocok.', 422);
            }
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function validateSession(SubscriptionPayment $payment, array $payload): void
    {
        $callbackSession = $payload['sid'] ?? null;
        $storedSession = $payment->provider_session_id;

        if (is_string($callbackSession) && $callbackSession !== '' && is_string($storedSession) && $storedSession !== '') {
            if (! hash_equals($storedSession, $callbackSession)) {
                throw new InvalidPaymentCallbackException('Sesi pembayaran tidak cocok.', 422);
            }
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function classifyStatus(array $payload): string
    {
        $statusText = strtolower(trim((string) ($payload['status'] ?? '')));
        $statusCode = array_key_exists('status_code', $payload) && $payload['status_code'] !== ''
            ? (int) $payload['status_code']
            : null;
        $transactionStatus = array_key_exists('transaction_status_code', $payload) && $payload['transaction_status_code'] !== ''
            ? (int) $payload['transaction_status_code']
            : null;

        if ($statusCode === -2 || $statusText === 'expired') {
            return 'expired';
        }

        if ($statusText === 'pending' || $statusCode === 0) {
            return 'pending';
        }

        if ($transactionStatus !== null && ! in_array($transactionStatus, [1, 6, 7], true)) {
            if ($transactionStatus === 0) {
                return 'pending';
            }

            if ($transactionStatus === -2) {
                return 'expired';
            }

            return 'unknown';
        }

        if ($statusCode === 1 || $statusText === 'berhasil') {
            return 'paid';
        }

        return 'unknown';
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function isRefund(array $payload): bool
    {
        $value = $payload['is_refund'] ?? false;

        if (is_bool($value)) {
            return $value;
        }

        return filter_var($value, FILTER_VALIDATE_BOOL);
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function activateFromPaidCallback(SubscriptionPayment $payment, array $payload): void
    {
        $trxId = $this->extractTrxId($payload);

        if ($trxId === null) {
            throw new InvalidPaymentCallbackException('ID transaksi gateway tidak ditemukan.', 422);
        }

        $paidAt = $this->parsePaidAt($payload['paid_at'] ?? null);
        $channel = isset($payload['channel']) ? mb_substr((string) $payload['channel'], 0, 64) : null;
        $method = isset($payload['via']) ? mb_substr((string) $payload['via'], 0, 32) : null;

        /** @var array{payment: SubscriptionPayment, store: Store}|null $activated */
        $activated = DB::transaction(function () use ($payment, $trxId, $paidAt, $channel, $method): ?array {
            $lockedPayment = SubscriptionPayment::query()->lockForUpdate()->findOrFail($payment->id);

            if ($lockedPayment->isPaid()) {
                return null;
            }

            $trxAlreadyUsed = SubscriptionPayment::query()
                ->where('provider', $lockedPayment->provider)
                ->where('provider_trx_id', $trxId)
                ->where('id', '!=', $lockedPayment->id)
                ->exists();

            if ($trxAlreadyUsed) {
                throw new InvalidPaymentCallbackException('ID transaksi sudah digunakan.', 422);
            }

            if ($lockedPayment->promo_code_id !== null) {
                $promo = PromoCode::query()->lockForUpdate()->find($lockedPayment->promo_code_id);

                if ($promo !== null) {
                    $promo->increment('redeemed_count');
                }
            }

            $store = Store::query()->lockForUpdate()->find($lockedPayment->store_id);

            if ($store === null) {
                throw new InvalidPaymentCallbackException('Toko tidak ditemukan.', 404);
            }

            $periodStart = $this->periodStartFor($store);
            $periodEnd = $periodStart->copy()->addMonthNoOverflow();

            $lockedPayment->update([
                'status' => SubscriptionPayment::STATUS_PAID,
                'provider_trx_id' => $trxId,
                'payment_channel' => $channel,
                'payment_method' => $method,
                'paid_at' => $paidAt,
                'period_start' => $periodStart,
                'period_end' => $periodEnd,
            ]);

            $storeUpdates = [
                'subscription_ends_at' => $periodEnd,
                'grace_ends_at' => null,
            ];

            if ($store->suspended_manually_at === null) {
                $storeUpdates['subscription_status'] = Store::SUBSCRIPTION_ACTIVE;
            }

            $store->update($storeUpdates);

            return ['payment' => $lockedPayment, 'store' => $store];
        });

        if ($activated !== null) {
            $this->notifications->sendInvoice($activated['payment'], $activated['store']);
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    protected function extractTrxId(array $payload): ?string
    {
        $value = $payload['trx_id'] ?? null;

        if (! is_scalar($value)) {
            return null;
        }

        $trxId = trim((string) $value);

        if ($trxId === '' || mb_strlen($trxId) > 128) {
            return null;
        }

        return $trxId;
    }

    protected function periodStartFor(Store $store): CarbonInterface
    {
        $now = now();

        if ($store->subscription_ends_at !== null && $store->subscription_ends_at->greaterThan($now)) {
            return $store->subscription_ends_at->copy();
        }

        return $now;
    }

    protected function parsePaidAt(mixed $value): CarbonInterface
    {
        if (is_string($value) && trim($value) !== '') {
            try {
                return Carbon::parse(trim($value), 'Asia/Jakarta')->utc();
            } catch (\Throwable) {
                // Fall through to the callback processing time.
            }
        }

        return now();
    }

    protected function markExpired(SubscriptionPayment $payment): void
    {
        DB::transaction(function () use ($payment): void {
            $lockedPayment = SubscriptionPayment::query()->lockForUpdate()->find($payment->id);

            if ($lockedPayment === null || $lockedPayment->isPaid()) {
                return;
            }

            if ($lockedPayment->status === SubscriptionPayment::STATUS_PENDING) {
                $lockedPayment->update(['status' => SubscriptionPayment::STATUS_EXPIRED]);
            }
        });
    }

    protected function markFailedIfPending(SubscriptionPayment $payment): void
    {
        DB::transaction(function () use ($payment): void {
            $lockedPayment = SubscriptionPayment::query()->lockForUpdate()->find($payment->id);

            if ($lockedPayment === null || $lockedPayment->isPaid()) {
                return;
            }

            if ($lockedPayment->status === SubscriptionPayment::STATUS_PENDING) {
                $lockedPayment->update(['status' => SubscriptionPayment::STATUS_FAILED]);
            }
        });
    }

    protected function generateReference(): string
    {
        do {
            $reference = 'INV-'.IlluminateCarbon::now()->format('Ymd').'-'.Str::upper(Str::random(12));
        } while (SubscriptionPayment::query()->where('reference', $reference)->exists());

        return $reference;
    }
}
