<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * Records a reminder sent to a store owner so scheduler reruns stay
 * idempotent for the same billing period.
 *
 * @property int $id
 * @property int $store_id
 * @property string $type
 * @property string $period_key
 * @property Carbon $sent_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['store_id', 'type', 'period_key', 'sent_at'])]
class SubscriptionReminder extends Model
{
    public const TYPE_H2 = 'h2';

    public const TYPE_H1 = 'h1';

    /** @return BelongsTo<Store, $this> */
    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'sent_at' => 'datetime',
        ];
    }
}
