<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * Immutable audit trail entry for privileged admin actions.
 *
 * @property int $id
 * @property int|null $actor_id
 * @property string|null $actor_email
 * @property int|null $store_id
 * @property string $action
 * @property string|null $description
 * @property array<string, mixed>|null $metadata
 * @property string|null $ip_address
 * @property string|null $user_agent
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'actor_id', 'actor_email', 'store_id', 'action', 'description',
    'metadata', 'ip_address', 'user_agent',
])]
class AdminAuditLog extends Model
{
    public const ACTION_TENANT_SUSPENDED = 'tenant.suspended';

    public const ACTION_TENANT_REACTIVATED = 'tenant.reactivated';

    public const ACTION_TENANT_EXTENDED = 'tenant.extended';

    public const ACTION_TENANT_DELETED = 'tenant.deleted';

    public const ACTION_PROMO_CREATED = 'promo.created';

    public const ACTION_PROMO_TOGGLED = 'promo.toggled';

    public const ACTION_PROMO_DELETED = 'promo.deleted';

    public const ACTION_BACKUP_CREATED = 'backup.created';

    public const ACTION_BACKUP_RESTORE_TESTED = 'backup.restore_tested';

    /** @return BelongsTo<User, $this> */
    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_id');
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'metadata' => 'array',
        ];
    }
}
