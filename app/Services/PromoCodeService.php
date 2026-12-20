<?php

namespace App\Services;

use App\Models\PromoCode;
use Illuminate\Validation\ValidationException;

class PromoCodeService
{
    /**
     * Validate and resolve a promo code for a subscription invoice.
     *
     * @return array{promo_code: PromoCode|null, discount_amount: int, amount: int}
     *
     * @throws ValidationException
     */
    public function resolveForBilling(?string $code, int $price): array
    {
        $normalized = $this->normalizeCode($code);

        if ($normalized === '') {
            return [
                'promo_code' => null,
                'discount_amount' => 0,
                'amount' => $price,
            ];
        }

        $promo = PromoCode::query()->where('code', $normalized)->first();

        if ($promo === null) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo tidak ditemukan.',
            ]);
        }

        $now = now();

        if (! $promo->is_active) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo sedang tidak aktif.',
            ]);
        }

        if ($promo->starts_at !== null && $promo->starts_at->greaterThan($now)) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo belum berlaku.',
            ]);
        }

        if ($promo->expires_at !== null && $promo->expires_at->lessThanOrEqualTo($now)) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo sudah kedaluwarsa.',
            ]);
        }

        if ($promo->max_redemptions !== null && $promo->redeemed_count >= $promo->max_redemptions) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kuota kode promo sudah habis.',
            ]);
        }

        $rawDiscount = $promo->discount_type === PromoCode::TYPE_FIXED
            ? $promo->discount_value
            : (int) floor($price * $promo->discount_value / 100);

        if ($rawDiscount >= $price) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo tidak dapat menutup seluruh harga langganan.',
            ]);
        }

        $discount = $promo->discountFor($price);
        $amount = $price - $discount;

        if ($amount < 1) {
            throw ValidationException::withMessages([
                'promo_code' => 'Kode promo tidak dapat menutup seluruh harga langganan.',
            ]);
        }

        return [
            'promo_code' => $promo,
            'discount_amount' => $discount,
            'amount' => $amount,
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): PromoCode
    {
        $maxRedemptions = $data['max_redemptions'] ?? null;

        return PromoCode::query()->create([
            'code' => $this->normalizeCode((string) ($data['code'] ?? '')),
            'description' => isset($data['description']) && $data['description'] !== '' ? (string) $data['description'] : null,
            'discount_type' => (string) ($data['discount_type'] ?? PromoCode::TYPE_PERCENTAGE),
            'discount_value' => (int) ($data['discount_value'] ?? 0),
            'max_redemptions' => $maxRedemptions !== null && $maxRedemptions !== '' ? (int) $maxRedemptions : null,
            'redeemed_count' => 0,
            'starts_at' => $data['starts_at'] ?? null,
            'expires_at' => $data['expires_at'] ?? null,
            'is_active' => (bool) ($data['is_active'] ?? true),
        ]);
    }

    public function toggle(PromoCode $promo): PromoCode
    {
        $promo->update(['is_active' => ! $promo->is_active]);

        return $promo->fresh() ?? $promo;
    }

    public function delete(PromoCode $promo): void
    {
        $promo->delete();
    }

    public function normalizeCode(?string $code): string
    {
        return strtoupper(trim((string) $code));
    }
}
