<?php

namespace App\Models;

use Database\Factories\OrderFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * Tenant-database model: guest order placed on a store's subdomain.
 *
 * @property int $id
 * @property string $code
 * @property string $buyer_name
 * @property string $buyer_phone
 * @property string $buyer_address
 * @property string|null $notes
 * @property string $shipping_method
 * @property int $shipping_cost
 * @property int $subtotal
 * @property int $total
 * @property string $payment_method
 * @property string $status
 * @property string|null $payment_proof_path
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'code', 'buyer_name', 'buyer_phone', 'buyer_address', 'notes',
    'shipping_method', 'shipping_cost', 'subtotal', 'total',
    'payment_method', 'status', 'payment_proof_path',
])]
class Order extends Model
{
    public const STATUS_NEW = 'new';

    public const STATUS_PROCESSING = 'processing';

    public const STATUS_SHIPPED = 'shipped';

    public const STATUS_COMPLETED = 'completed';

    public const STATUS_CANCELLED = 'cancelled';

    /** @var list<string> */
    public const STATUSES = [
        self::STATUS_NEW,
        self::STATUS_PROCESSING,
        self::STATUS_SHIPPED,
        self::STATUS_COMPLETED,
        self::STATUS_CANCELLED,
    ];

    /** @var array<string, list<string>> */
    public const TRANSITIONS = [
        self::STATUS_NEW => [self::STATUS_PROCESSING, self::STATUS_CANCELLED],
        self::STATUS_PROCESSING => [self::STATUS_SHIPPED, self::STATUS_CANCELLED],
        self::STATUS_SHIPPED => [self::STATUS_COMPLETED],
        self::STATUS_COMPLETED => [],
        self::STATUS_CANCELLED => [],
    ];

    /** @var array<string, string> */
    public const STATUS_LABELS = [
        self::STATUS_NEW => 'Baru',
        self::STATUS_PROCESSING => 'Diproses',
        self::STATUS_SHIPPED => 'Dikirim',
        self::STATUS_COMPLETED => 'Selesai',
        self::STATUS_CANCELLED => 'Dibatalkan',
    ];

    /** @var array<string, string> */
    public const PAYMENT_METHOD_LABELS = [
        'manual_transfer' => 'Transfer Manual',
        'payment_gateway' => 'Payment Link',
    ];

    public const PAYMENT_MANUAL_TRANSFER = 'manual_transfer';

    public const PAYMENT_GATEWAY = 'payment_gateway';

    /** @use HasFactory<OrderFactory> */
    use HasFactory;

    public function getRouteKeyName(): string
    {
        return 'code';
    }

    /** @return HasMany<OrderItem, $this> */
    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'shipping_cost' => 'integer',
            'subtotal' => 'integer',
            'total' => 'integer',
        ];
    }
}
