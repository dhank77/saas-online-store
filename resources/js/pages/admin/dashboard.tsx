import { Head, Link } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    CircleDollarSign,
    ScrollText,
    Store,
    TicketPercent,
    TrendingUp,
    Users,
} from 'lucide-react';
import Heading from '@/components/heading';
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

function statusClass(status: string): string {
    switch (status) {
        case 'active':
            return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
        case 'trial':
            return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
        case 'grace':
            return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
        case 'suspended':
            return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
        default:
            return 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
    }
}

function StatCard({
    label,
    value,
    hint,
    icon: Icon,
}: {
    label: string;
    value: string | number;
    hint?: string;
    icon: React.ComponentType<{ className?: string }>;
}) {
    return (
        <div className="rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold">
                        {value}
                    </p>
                    {hint && (
                        <p className="mt-1 text-xs text-muted-foreground">
                            {hint}
                        </p>
                    )}
                </div>
                <Icon className="size-5 text-muted-foreground" />
            </div>
        </div>
    );
}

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
            <div className="flex flex-col gap-6 p-4 md:p-6">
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
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        label="Total Tenant"
                        value={metrics.tenants_total}
                        hint={`${metrics.new_tenants_30_days} baru dalam 30 hari`}
                        icon={Store}
                    />
                    <StatCard
                        label={`Pendapatan ${metrics.month_label}`}
                        value={formatRupiah(metrics.revenue_this_month)}
                        hint={`${metrics.paid_transactions_this_month} transaksi lunas • bulan lalu ${formatRupiah(metrics.revenue_last_month)}`}
                        icon={CircleDollarSign}
                    />
                    <StatCard
                        label="Tenant Aktif"
                        value={metrics.active_count}
                        hint={`${metrics.trial_count} trial • ${metrics.grace_count} masa tenggang`}
                        icon={TrendingUp}
                    />
                    <StatCard
                        label="Tenant Suspended"
                        value={metrics.suspended_count}
                        hint={`${metrics.users_total} total akun pengguna`}
                        icon={AlertTriangle}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Link
                        href={tenantsIndex()}
                        className="flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border"
                    >
                        <Users className="size-4" /> Tenant & Langganan
                    </Link>
                    <Link
                        href={promosIndex()}
                        className="flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border"
                    >
                        <TicketPercent className="size-4" /> Kode Promo (
                        {metrics.active_promo_codes} aktif)
                    </Link>
                    <Link
                        href={auditIndex()}
                        className="flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border"
                    >
                        <ScrollText className="size-4" /> Audit Log Admin
                    </Link>
                    <Link
                        href={operationsIndex()}
                        className="flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border"
                    >
                        <Activity className="size-4" /> Backup & Monitoring
                    </Link>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                            <h2 className="font-medium">Tenant Terbaru</h2>
                            <Button asChild size="sm" variant="outline">
                                <Link href={tenantsIndex()}>Lihat Semua</Link>
                            </Button>
                        </div>
                        {recentTenants.length === 0 ? (
                            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                                Belum ada tenant.
                            </p>
                        ) : (
                            <ul className="divide-y divide-sidebar-border/50 dark:divide-sidebar-border/50">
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
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(tenant.subscription_status)}`}
                                            >
                                                {
                                                    tenant.subscription_status_label
                                                }
                                            </span>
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

                    <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border">
                            <h2 className="font-medium">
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
                            <ul className="divide-y divide-sidebar-border/50 dark:divide-sidebar-border/50">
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
