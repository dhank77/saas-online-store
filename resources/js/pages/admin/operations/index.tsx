import { Head, router, usePage } from '@inertiajs/react';
import {
    Activity,
    DatabaseBackup,
    ExternalLink,
    HeartPulse,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import {
    backup as runBackup,
    index as operationsIndex,
    monitorCheck,
    restoreTest,
} from '@/routes/admin/operations';
import type { BackupRun, ErrorEventItem, Paginated } from '@/types';

type MonitoringInfo = {
    recent_error_count: number;
    spike_window_minutes: number;
    spike_threshold: number;
    alert_email: string;
    health_url: string;
    backup_disk: string;
    retention_days: number;
    latest_completed_backup: BackupRun | null;
};

function formatBytes(value: number | null): string {
    if (value === null) {
        return '-';
    }

    if (value < 1024) {
        return `${value} B`;
    }

    if (value < 1024 * 1024) {
        return `${(value / 1024).toFixed(1)} KB`;
    }

    return `${(value / (1024 * 1024)).toFixed(1)} MB`;
}

function backupStatusClass(status: string): string {
    switch (status) {
        case 'completed':
            return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
        case 'failed':
            return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
        default:
            return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
    }
}

export default function AdminOperationsIndex({
    backups,
    monitoring,
    recentErrors,
}: {
    backups: Paginated<BackupRun>;
    monitoring: MonitoringInfo;
    recentErrors: ErrorEventItem[];
}) {
    const { flash } = usePage<{
        flash?: { success?: string | null; error?: string | null };
    }>().props;
    const [processing, setProcessing] = useState<string | null>(null);

    function handleRunBackup() {
        setProcessing('backup');
        router.post(
            runBackup.url(),
            {},
            { preserveScroll: true, onFinish: () => setProcessing(null) },
        );
    }

    function handleRestoreTest(run: BackupRun) {
        setProcessing(`restore-${run.id}`);
        router.post(
            restoreTest({ run: run.id }).url,
            {},
            { preserveScroll: true, onFinish: () => setProcessing(null) },
        );
    }

    function handleMonitorCheck() {
        setProcessing('monitor');
        router.post(
            monitorCheck.url(),
            {},
            { preserveScroll: true, onFinish: () => setProcessing(null) },
        );
    }

    return (
        <>
            <Head title="Operasional" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading
                    title="Operasional"
                    description="Backup terjadwal database & file tenant, uji restore, health check, dan pemantauan error terpusat."
                />

                {flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                        {flash.error}
                    </div>
                )}

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border">
                        <h2 className="flex items-center gap-2 font-medium">
                            <HeartPulse className="size-4" /> Health Check
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Endpoint uptime publik:{' '}
                            <span className="font-mono text-xs">
                                {monitoring.health_url}
                            </span>
                        </p>
                        <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="mt-3"
                        >
                            <a
                                href={monitoring.health_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Buka /up <ExternalLink className="size-3.5" />
                            </a>
                        </Button>
                    </div>

                    <div className="rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border">
                        <h2 className="flex items-center gap-2 font-medium">
                            <Activity className="size-4" /> Monitoring Error
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            <span className="font-semibold text-foreground">
                                {monitoring.recent_error_count}
                            </span>{' '}
                            error dalam {monitoring.spike_window_minutes} menit
                            terakhir. Ambang alert: {monitoring.spike_threshold}{' '}
                            error.
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Email alert:{' '}
                            {monitoring.alert_email || 'belum dikonfigurasi'}
                        </p>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="mt-3"
                            disabled={processing !== null}
                            onClick={handleMonitorCheck}
                        >
                            {processing === 'monitor'
                                ? 'Memeriksa...'
                                : 'Periksa Sekarang'}
                        </Button>
                    </div>

                    <div className="rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border">
                        <h2 className="flex items-center gap-2 font-medium">
                            <DatabaseBackup className="size-4" /> Backup
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Disk:{' '}
                            <span className="font-mono text-xs">
                                {monitoring.backup_disk}
                            </span>{' '}
                            • Retensi {monitoring.retention_days} hari. Jadwal:
                            harian 02:00 dan uji restore mingguan.
                        </p>
                        <Button
                            type="button"
                            size="sm"
                            className="mt-3"
                            disabled={processing !== null}
                            onClick={handleRunBackup}
                        >
                            {processing === 'backup'
                                ? 'Membuat backup...'
                                : 'Jalankan Backup Sekarang'}
                        </Button>
                    </div>
                </div>

                {monitoring.latest_completed_backup && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border">
                        <div>
                            <h2 className="flex items-center gap-2 font-medium">
                                <ShieldCheck className="size-4" /> Backup
                                Selesai Terbaru
                            </h2>
                            <p className="mt-1 text-muted-foreground">
                                <span className="font-mono text-xs">
                                    {
                                        monitoring.latest_completed_backup
                                            .filename
                                    }
                                </span>{' '}
                                •{' '}
                                {formatBytes(
                                    monitoring.latest_completed_backup
                                        .size_bytes,
                                )}{' '}
                                •{' '}
                                {
                                    monitoring.latest_completed_backup
                                        .tenant_count
                                }{' '}
                                tenant
                            </p>
                            {monitoring.latest_completed_backup
                                .restore_test_result && (
                                <p
                                    className={`mt-1 text-xs ${
                                        monitoring.latest_completed_backup
                                            .restore_test_result === 'passed'
                                            ? 'text-green-700 dark:text-green-400'
                                            : 'text-red-700 dark:text-red-400'
                                    }`}
                                >
                                    Uji restore terakhir:{' '}
                                    {
                                        monitoring.latest_completed_backup
                                            .restore_test_result
                                    }{' '}
                                    •{' '}
                                    {formatDateTime(
                                        monitoring.latest_completed_backup
                                            .restore_tested_at,
                                    )}
                                </p>
                            )}
                        </div>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={processing !== null}
                            onClick={() =>
                                handleRestoreTest(
                                    monitoring.latest_completed_backup as BackupRun,
                                )
                            }
                        >
                            {processing ===
                            `restore-${monitoring.latest_completed_backup.id}`
                                ? 'Menguji restore...'
                                : 'Uji Restore Backup Terbaru'}
                        </Button>
                    </div>
                )}

                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                        <h2 className="font-medium">Riwayat Backup</h2>
                    </div>
                    {backups.data.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                            Belum ada backup. Jalankan backup manual atau tunggu
                            jadwal harian.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-medium">
                                            File
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Ukuran
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Tenant
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Mulai
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Uji Restore
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {backups.data.map((run) => (
                                        <tr
                                            key={run.id}
                                            className="border-b border-sidebar-border/40 align-top last:border-0 dark:border-sidebar-border/40"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {run.filename}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${backupStatusClass(run.status)}`}
                                                >
                                                    {run.status}
                                                </span>
                                                {run.failure_reason && (
                                                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                                        {run.failure_reason}
                                                    </p>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatBytes(run.size_bytes)}
                                            </td>
                                            <td className="px-4 py-3">
                                                {run.tenant_count}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(run.started_at)}
                                            </td>
                                            <td className="px-4 py-3">
                                                {run.restore_test_result ? (
                                                    <>
                                                        <span
                                                            className={
                                                                run.restore_test_result ===
                                                                'passed'
                                                                    ? 'text-green-700 dark:text-green-400'
                                                                    : 'text-red-700 dark:text-red-400'
                                                            }
                                                        >
                                                            {
                                                                run.restore_test_result
                                                            }
                                                        </span>
                                                        <p className="text-xs text-muted-foreground">
                                                            {formatDateTime(
                                                                run.restore_tested_at,
                                                            )}
                                                        </p>
                                                    </>
                                                ) : (
                                                    <span className="text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
                                                {run.restore_test_message && (
                                                    <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                                                        {
                                                            run.restore_test_message
                                                        }
                                                    </p>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                {run.status === 'completed' && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        disabled={
                                                            processing !== null
                                                        }
                                                        onClick={() =>
                                                            handleRestoreTest(
                                                                run,
                                                            )
                                                        }
                                                    >
                                                        {processing ===
                                                        `restore-${run.id}`
                                                            ? 'Menguji...'
                                                            : 'Uji Restore'}
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                        <h2 className="font-medium">Error Terbaru</h2>
                    </div>
                    {recentErrors.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                            Tidak ada error tercatat.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-medium">
                                            Waktu
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Level
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Pesan
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Lokasi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentErrors.map((event) => (
                                        <tr
                                            key={event.id}
                                            className="border-b border-sidebar-border/40 align-top last:border-0 dark:border-sidebar-border/40"
                                        >
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(
                                                    event.occurred_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-xs font-semibold uppercase">
                                                {event.level}
                                            </td>
                                            <td className="px-4 py-3">
                                                {event.exception_class && (
                                                    <p className="font-mono text-xs">
                                                        {event.exception_class}
                                                    </p>
                                                )}
                                                <p className="max-w-lg break-words">
                                                    {event.message ?? '-'}
                                                </p>
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                                                {event.location ?? '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

AdminOperationsIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Operasional', href: operationsIndex() },
    ],
};
