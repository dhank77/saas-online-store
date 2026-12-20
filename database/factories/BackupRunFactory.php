<?php

namespace Database\Factories;

use App\Models\BackupRun;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<BackupRun>
 */
class BackupRunFactory extends Factory
{
    public function definition(): array
    {
        return [
            'disk' => 'backups',
            'filename' => 'tokosaas-backup-'.now()->format('Ymd-His').'-'.Str::lower(Str::random(6)).'.zip',
            'status' => BackupRun::STATUS_COMPLETED,
            'size_bytes' => fake()->numberBetween(1000, 1000000),
            'tenant_count' => fake()->numberBetween(0, 5),
            'failure_reason' => null,
            'started_at' => now(),
            'finished_at' => now(),
        ];
    }

    public function failed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => BackupRun::STATUS_FAILED,
            'failure_reason' => 'Backup failed in test.',
        ]);
    }
}
