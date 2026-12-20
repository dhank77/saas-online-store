<?php

namespace App\Services;

use App\Mail\ErrorSpikeAlert;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ErrorMonitorService
{
    public function recentCount(?int $minutes = null): int
    {
        $window = $minutes ?? (int) config('monitoring.spike_window_minutes', 15);

        return (int) $this->table()
            ->where('occurred_at', '>=', now()->subMinutes($window))
            ->count();
    }

    /**
     * @return array{triggered: bool, alerted: bool, count: int, threshold: int, window: int}
     */
    public function checkForSpike(): array
    {
        $window = (int) config('monitoring.spike_window_minutes', 15);
        $threshold = max(1, (int) config('monitoring.spike_threshold', 10));
        $count = $this->recentCount($window);

        if ($count < $threshold) {
            return [
                'triggered' => false,
                'alerted' => false,
                'count' => $count,
                'threshold' => $threshold,
                'window' => $window,
            ];
        }

        $cacheKey = 'monitoring:error-spike-alert';
        $email = trim((string) config('monitoring.alert_email'));

        if ($email === '' || Cache::has($cacheKey)) {
            return [
                'triggered' => true,
                'alerted' => false,
                'count' => $count,
                'threshold' => $threshold,
                'window' => $window,
            ];
        }

        try {
            Mail::to($email)->send(new ErrorSpikeAlert($count, $threshold, $window));
        } catch (Throwable $e) {
            Log::warning('Failed to send error spike alert email.', [
                'error' => $e->getMessage(),
            ]);

            return [
                'triggered' => true,
                'alerted' => false,
                'count' => $count,
                'threshold' => $threshold,
                'window' => $window,
            ];
        }

        Cache::put(
            $cacheKey,
            now()->toIso8601String(),
            now()->addMinutes(max(1, (int) config('monitoring.cooldown_minutes', 60))),
        );

        return [
            'triggered' => true,
            'alerted' => true,
            'count' => $count,
            'threshold' => $threshold,
            'window' => $window,
        ];
    }

    public function pruneOldEvents(): int
    {
        $retentionDays = (int) config('monitoring.retention_days', 30);

        if ($retentionDays < 1) {
            return 0;
        }

        return $this->table()
            ->where('occurred_at', '<', now()->subDays($retentionDays))
            ->delete();
    }

    protected function table(): Builder
    {
        $connectionName = config('tenancy.database.central_connection', config('database.default'));

        return DB::connection(is_string($connectionName) && $connectionName !== '' ? $connectionName : null)
            ->table('error_events');
    }
}
