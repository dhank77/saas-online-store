<?php

namespace App\Listeners;

use Illuminate\Log\Events\MessageLogged;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Persists error-level log events into the central error_events table for
 * spike detection and the admin operations page. Never logs or throws, to
 * avoid recursion when the database/log backend is unhealthy.
 */
class RecordErrorEvent
{
    /** @var list<string> */
    protected array $levels = ['error', 'critical', 'alert', 'emergency'];

    protected static bool $recording = false;

    public function handle(MessageLogged $event): void
    {
        if (static::$recording || ! in_array(strtolower($event->level), $this->levels, true)) {
            return;
        }

        static::$recording = true;

        try {
            $connectionName = config('tenancy.database.central_connection', config('database.default'));
            $exception = $event->context['exception'] ?? null;
            $exceptionClass = null;
            $location = null;

            if ($exception instanceof Throwable) {
                $exceptionClass = $exception::class;
                $location = mb_substr($exception->getFile().':'.$exception->getLine(), 0, 500);
            }

            DB::connection(is_string($connectionName) && $connectionName !== '' ? $connectionName : null)
                ->table('error_events')
                ->insert([
                    'level' => mb_substr(strtolower($event->level), 0, 16),
                    'exception_class' => $exceptionClass !== null ? mb_substr($exceptionClass, 0, 255) : null,
                    'message' => mb_substr((string) $event->message, 0, 1000),
                    'location' => $location,
                    'occurred_at' => now(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
        } catch (Throwable) {
            // Monitoring must never break the request or provoke more logging.
        } finally {
            static::$recording = false;
        }
    }
}
