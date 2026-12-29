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
import { StatusPill } from '@/components/status-pill';
import { Notice } from '@/components/notice';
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
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Operasional"
                    description="Backup terjadwal database & file tenant, uji restore, health check, dan pemantauan error terpusat."
                />

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}
                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold">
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

                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold">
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

                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold">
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
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-5 text-sm">
                        <div>
                            <h2 className="flex items-center gap-2 text-base font-bold">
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
                                            ? 'text-success'
                                            : 'text-danger'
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

                <div className="rounded-lg border bg-card">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-base font-bold">Riwayat Backup</h2>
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
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            File
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Ukuran
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Tenant
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Mulai
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Uji Restore
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {backups.data.map((run) => (
                                        <tr
                                            key={run.id}
                                            className="border-b align-top transition-colors last:border-0 hover:bg-muted/50"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {run.filename}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusPill status={run.status}>
                                                    {run.status}
                                                </StatusPill>
                                                {run.failure_reason && (
                                                    <p className="mt-1 text-xs text-danger">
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
                                                                    ? 'text-success'
                                                                    : 'text-danger'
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

                <div className="rounded-lg border bg-card">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-base font-bold">Error Terbaru</h2>
                    </div>
                    {recentErrors.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                            Tidak ada error tercatat.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            Waktu
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Level
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Pesan
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Lokasi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentErrors.map((event) => (
                                        <tr
                                            key={event.id}
                                            className="border-b align-top transition-colors last:border-0 hover:bg-muted/50"
                                        >
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(
                                                    event.occurred_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-xs font-semibold">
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
