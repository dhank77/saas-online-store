import { Head, Link } from '@inertiajs/react';
import { Activity, TicketPercent, Users } from 'lucide-react';
import Heading from '@/components/heading';
import { StatusPill } from '@/components/status-pill';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as auditIndex } from '@/routes/admin/audit';
import { index as operationsIndex } from '@/routes/admin/operations';
import { index as promosIndex } from '@/routes/admin/promos';
import {
    index as tenantsIndex,
    show as tenantShow,
} from '@/routes/admin/tenants';
import type { AdminAuditLog, AdminMetrics, AdminTenant } from '@/types';

type RecentTenant = Pick<
    AdminTenant,
    | 'id'
    | 'name'
    | 'slug'
    | 'domain'
    | 'subscription_status'
    | 'subscription_status_label'
> & {
    owner_name: string | null;
    owner_email: string | null;
    created_at: string | null;
};

export default function AdminDashboard({
    metrics,
    recentTenants,
    recentAuditLogs,
}: {
    metrics: AdminMetrics;
    recentTenants: RecentTenant[];
    recentAuditLogs: AdminAuditLog[];
}) {
    return (
        <>
            <Head title="Ringkasan Admin" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Ringkasan Platform"
                        description="Metrik pertumbuhan tenant, pendapatan langganan, dan aktivitas admin terbaru."
                    />
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={tenantsIndex()}>
                                <Users className="size-4" /> Kelola Tenant
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={operationsIndex()}>
                                <Activity className="size-4" /> Operasional
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={promosIndex()}>
                                <TicketPercent className="size-4" /> Kode Promo
                                ({metrics.active_promo_codes} aktif)
                            </Link>
                        </Button>
                    </div>
                </div>

                <section className="grid overflow-hidden rounded-lg border bg-card lg:grid-cols-[1.2fr_1fr]">
                    <div className="border-b p-5 md:p-6 lg:border-r lg:border-b-0">
                        <h2 className="text-sm text-muted-foreground">
                            Pendapatan {metrics.month_label}
                        </h2>
                        <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                            {formatRupiah(metrics.revenue_this_month)}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {metrics.paid_transactions_this_month} transaksi
                            lunas. Bulan lalu{' '}
                            {formatRupiah(metrics.revenue_last_month)}.
                        </p>
                    </div>
                    <div className="p-5 md:p-6">
                        <h2 className="text-sm text-muted-foreground">
                            {metrics.tenants_total} tenant,{' '}
                            {metrics.new_tenants_30_days} baru dalam 30 hari,{' '}
                            {metrics.users_total} akun pengguna
                        </h2>
                        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                            {[
                                ['active', 'Aktif', metrics.active_count],
                                ['trial', 'Trial', metrics.trial_count],
                                ['grace', 'Masa tenggang', metrics.grace_count],
                                [
                                    'suspended',
                                    'Suspended',
                                    metrics.suspended_count,
                                ],
                            ].map(([status, label, count]) => (
                                <div
                                    key={status}
                                    className="flex items-center justify-between gap-3"
                                >
                                    <dt>
                                        <StatusPill status={String(status)}>
                                            {label}
                                        </StatusPill>
                                    </dt>
                                    <dd className="text-lg font-bold">
                                        {count}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-lg border bg-card">
                        <div className="flex items-center justify-between border-b px-5 py-4">
                            <h2 className="text-base font-bold">
                                Tenant Terbaru
                            </h2>
                            <Button asChild size="sm" variant="outline">
                                <Link href={tenantsIndex()}>Lihat Semua</Link>
                            </Button>
                        </div>
                        {recentTenants.length === 0 ? (
                            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                                Belum ada tenant.
                            </p>
                        ) : (
                            <ul className="divide-y">
                                {recentTenants.map((tenant) => (
                                    <li
                                        key={tenant.id}
                                        className="flex items-center justify-between gap-3 px-5 py-3"
                                    >
                                        <div className="min-w-0">
                                            <Link
                                                href={tenantShow({
                                                    store: tenant.slug,
                                                })}
                                                className="font-medium hover:underline"
                                            >
                                                {tenant.name}
                                            </Link>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {tenant.domain}
                                                {tenant.owner_email
                                                    ? ` • ${tenant.owner_email}`
                                                    : ''}
                                            </p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <StatusPill
                                                status={
                                                    tenant.subscription_status
                                                }
                                            >
                                                {
                                                    tenant.subscription_status_label
                                                }
                                            </StatusPill>
                                            <span className="text-xs text-muted-foreground">
                                                {formatDateTime(
                                                    tenant.created_at,
                                                )}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="rounded-lg border bg-card">
                        <div className="flex items-center justify-between border-b px-5 py-4">
                            <h2 className="text-base font-bold">
                                Aktivitas Admin Terbaru
                            </h2>
                            <Button asChild size="sm" variant="outline">
                                <Link href={auditIndex()}>Lihat Semua</Link>
                            </Button>
                        </div>
                        {recentAuditLogs.length === 0 ? (
                            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                                Belum ada aktivitas admin tercatat.
                            </p>
                        ) : (
                            <ul className="divide-y">
                                {recentAuditLogs.map((log) => (
                                    <li key={log.id} className="px-5 py-3">
                                        <p className="text-sm font-medium">
                                            {log.description ?? log.action}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {log.actor_email ?? 'Sistem'} •{' '}
                                            {formatDateTime(log.created_at)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Ringkasan', href: adminDashboard() },
    ],
};
