<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminAuditLog;
use App\Services\StoreProvisioner;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $action = trim($request->string('action')->toString());
        $search = trim($request->string('search')->toString());

        $logs = AdminAuditLog::query()
            ->when($action !== '', fn ($query) => $query->where('action', $action))
            ->when($search !== '', function ($query) use ($search): void {
                $like = '%'.str_replace(['%', '_'], ['\%', '\_'], $search).'%';
                $query->where(function ($nested) use ($like): void {
                    $nested->where('actor_email', 'like', $like)
                        ->orWhere('description', 'like', $like)
                        ->orWhere('action', 'like', $like);
                });
            })
            ->latest('id')
            ->paginate(25)
            ->withQueryString()
            ->through(fn (AdminAuditLog $log): array => [
                'id' => $log->id,
                'actor_id' => $log->actor_id,
                'actor_email' => $log->actor_email,
                'store_id' => $log->store_id,
                'action' => $log->action,
                'description' => $log->description,
                'metadata' => $log->metadata,
                'ip_address' => $log->ip_address,
                'user_agent' => $log->user_agent,
                'created_at' => $log->created_at?->toIso8601String(),
            ]);

        $actions = AdminAuditLog::query()
            ->select('action')
            ->distinct()
            ->orderBy('action')
            ->pluck('action')
            ->values()
            ->all();

        return Inertia::render('admin/audit/index', [
            'logs' => $logs,
            'filters' => [
                'action' => $action,
                'search' => $search,
            ],
            'actions' => $actions,
        ]);
    }
}
