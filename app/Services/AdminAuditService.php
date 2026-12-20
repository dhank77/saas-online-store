<?php

namespace App\Services;

use App\Models\AdminAuditLog;
use App\Models\Store;
use App\Models\User;
use Illuminate\Http\Request;

/**
 * Central writer for the immutable admin audit trail.
 */
class AdminAuditService
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function record(
        ?User $actor,
        string $action,
        ?Store $store = null,
        array $metadata = [],
        ?string $description = null,
    ): AdminAuditLog {
        $request = app()->bound('request') ? request() : null;
        $connection = config('tenancy.database.central_connection');

        $log = new AdminAuditLog;
        $log->setConnection(is_string($connection) && $connection !== '' ? $connection : null);
        $log->fill([
            'actor_id' => $actor?->id,
            'actor_email' => $actor?->email,
            'store_id' => $store?->id,
            'action' => $action,
            'description' => $description !== null ? mb_substr($description, 0, 255) : null,
            'metadata' => $metadata,
            'ip_address' => $request instanceof Request ? $request->ip() : null,
            'user_agent' => $request instanceof Request && $request->userAgent() !== null
                ? mb_substr((string) $request->userAgent(), 0, 255)
                : null,
        ]);
        $log->save();

        return $log;
    }
}
