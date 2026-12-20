<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Database\Factories\PromoCodeFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * Subscription promo code. Discount applies once to the next invoice.
 *
 * @property int $id
 * @property string $code
 * @property string|null $description
 * @property string $discount_type
 * @property int $discount_value
 * @property int|null $max_redemptions
 * @property int $redeemed_count
 * @property Carbon|null $starts_at
 * @property Carbon|null $expires_at
 * @property bool $is_active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'code', 'description', 'discount_type', 'discount_value',
    'max_redemptions', 'redeemed_count', 'starts_at', 'expires_at', 'is_active',
])]
class PromoCode extends Model
{
    /** @use HasFactory<PromoCodeFactory> */
    use HasFactory;

    public const TYPE_PERCENTAGE = 'percentage';

    public const TYPE_FIXED = 'fixed';

    /** @var array<string, string> */
    public const TYPE_LABELS = [
        self::TYPE_PERCENTAGE => 'Persentase',
        self::TYPE_FIXED => 'Potongan Tetap',
    ];

    public function discountFor(int $price): int
    {
        if ($price <= 0) {
            return 0;
        }

        $discount = $this->discount_type === self::TYPE_FIXED
            ? $this->discount_value
            : (int) floor($price * $this->discount_value / 100);

        return max(0, min($discount, $price - 1));
    }

    public function isAvailableAt(CarbonInterface $now): bool
    {
        if (! $this->is_active) {
            return false;
        }

        if ($this->starts_at !== null && $this->starts_at->greaterThan($now)) {
            return false;
        }

        if ($this->expires_at !== null && $this->expires_at->lessThanOrEqualTo($now)) {
            return false;
        }

        if ($this->max_redemptions !== null && $this->redeemed_count >= $this->max_redemptions) {
            return false;
        }

        return true;
    }

    public function discountLabel(): string
    {
        return $this->discount_type === self::TYPE_FIXED
            ? 'Rp '.number_format($this->discount_value, 0, ',', '.')
            : $this->discount_value.'%';
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'discount_value' => 'integer',
            'max_redemptions' => 'integer',
            'redeemed_count' => 'integer',
            'is_active' => 'boolean',
            'starts_at' => 'datetime',
            'expires_at' => 'datetime',
        ];
    }
}
