<?php

namespace App\Models;

use Database\Factories\BackupRunFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $disk
 * @property string $filename
 * @property string $status
 * @property int|null $size_bytes
 * @property int $tenant_count
 * @property string|null $failure_reason
 * @property Carbon $started_at
 * @property Carbon|null $finished_at
 * @property Carbon|null $restore_tested_at
 * @property string|null $restore_test_result
 * @property string|null $restore_test_message
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'disk', 'filename', 'status', 'size_bytes', 'tenant_count', 'failure_reason',
    'started_at', 'finished_at', 'restore_tested_at', 'restore_test_result',
    'restore_test_message',
])]
class BackupRun extends Model
{
    /** @use HasFactory<BackupRunFactory> */
    use HasFactory;

    public const STATUS_RUNNING = 'running';

    public const STATUS_COMPLETED = 'completed';

    public const STATUS_FAILED = 'failed';

    public const RESTORE_PASSED = 'passed';

    public const RESTORE_FAILED = 'failed';

    public function isCompleted(): bool
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    /**
     * @param  Builder<BackupRun>  $query
     * @return Builder<BackupRun>
     */
    public function scopeCompleted(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_COMPLETED);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'size_bytes' => 'integer',
            'tenant_count' => 'integer',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
            'restore_tested_at' => 'datetime',
        ];
    }
}
