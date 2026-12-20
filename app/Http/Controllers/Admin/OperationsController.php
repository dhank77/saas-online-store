<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminAuditLog;
use App\Models\BackupRun;
use App\Models\ErrorEvent;
use App\Models\User;
use App\Services\AdminAuditService;
use App\Services\BackupRestoreService;
use App\Services\BackupService;
use App\Services\ErrorMonitorService;
use App\Services\StoreProvisioner;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class OperationsController extends Controller
{
    public function __construct(
        protected BackupService $backups,
        protected BackupRestoreService $restore,
        protected ErrorMonitorService $monitor,
        protected AdminAuditService $audit,
    ) {}

    public function index(Request $request): Response
    {
        StoreProvisioner::endTenancyIfInitialized();

        $backups = BackupRun::query()
            ->latest('id')
            ->paginate(10)
            ->through(fn (BackupRun $run): array => $this->presentBackup($run));

        $latestCompleted = BackupRun::query()->completed()->latest('id')->first();
        $recentErrors = ErrorEvent::query()
            ->latest('occurred_at')
            ->limit(15)
            ->get()
            ->map(fn (ErrorEvent $event): array => [
                'id' => $event->id,
                'level' => $event->level,
                'exception_class' => $event->exception_class,
                'message' => $event->message,
                'location' => $event->location,
                'occurred_at' => $event->occurred_at->toIso8601String(),
            ])
            ->values();

        return Inertia::render('admin/operations/index', [
            'backups' => $backups,
            'monitoring' => [
                'recent_error_count' => $this->monitor->recentCount(),
                'spike_window_minutes' => (int) config('monitoring.spike_window_minutes', 15),
                'spike_threshold' => (int) config('monitoring.spike_threshold', 10),
                'alert_email' => (string) config('monitoring.alert_email', ''),
                'health_url' => url('/up'),
                'backup_disk' => (string) config('backup.disk', 'backups'),
                'retention_days' => (int) config('backup.retention_days', 14),
                'latest_completed_backup' => $latestCompleted instanceof BackupRun
                    ? $this->presentBackup($latestCompleted)
                    : null,
            ],
            'recentErrors' => $recentErrors,
        ]);
    }

    public function runBackup(Request $request): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        try {
            $run = $this->backups->run();
            $pruned = $this->backups->pruneOldBackups();
        } catch (Throwable $e) {
            Log::error('Manual backup failed.', [
                'error' => $e->getMessage(),
            ]);

            return back()->with('error', 'Backup gagal: '.$e->getMessage());
        }

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_BACKUP_CREATED,
            metadata: [
                'backup_run_id' => $run->id,
                'filename' => $run->filename,
                'size_bytes' => $run->size_bytes,
                'tenant_count' => $run->tenant_count,
                'pruned' => $pruned,
            ],
            description: 'Backup manual dibuat: '.$run->filename,
        );

        return back()->with('success', 'Backup berhasil dibuat: '.$run->filename);
    }

    public function restoreTest(Request $request, BackupRun $run): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $result = $this->restore->testRestore($run);

        $this->audit->record(
            actor: $actor,
            action: AdminAuditLog::ACTION_BACKUP_RESTORE_TESTED,
            metadata: [
                'backup_run_id' => $run->id,
                'filename' => $run->filename,
                'passed' => $result['passed'],
                'message' => $result['message'],
            ],
            description: 'Uji restore backup '.$run->filename.': '.($result['passed'] ? 'lulus' : 'gagal'),
        );

        if (! $result['passed']) {
            return back()->with('error', $result['message']);
        }

        return back()->with('success', $result['message']);
    }

    public function monitorCheck(Request $request): RedirectResponse
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        $result = $this->monitor->checkForSpike();

        if (! $result['triggered']) {
            return back()->with('success', sprintf(
                'Tidak ada lonjakan error: %d error dalam %d menit terakhir (ambang batas %d).',
                $result['count'],
                $result['window'],
                $result['threshold'],
            ));
        }

        return back()->with('success', $result['alerted']
            ? 'Lonjakan error terdeteksi dan email peringatan telah dikirim.'
            : 'Lonjakan error terdeteksi, namun email peringatan tidak dikirim (masih cooldown atau email belum dikonfigurasi).');
    }

    /**
     * @return array<string, mixed>
     */
    protected function presentBackup(BackupRun $run): array
    {
        return [
            'id' => $run->id,
            'disk' => $run->disk,
            'filename' => $run->filename,
            'status' => $run->status,
            'size_bytes' => $run->size_bytes,
            'tenant_count' => $run->tenant_count,
            'failure_reason' => $run->failure_reason,
            'started_at' => $run->started_at->toIso8601String(),
            'finished_at' => $run->finished_at?->toIso8601String(),
            'restore_tested_at' => $run->restore_tested_at?->toIso8601String(),
            'restore_test_result' => $run->restore_test_result,
            'restore_test_message' => $run->restore_test_message,
        ];
    }
}
