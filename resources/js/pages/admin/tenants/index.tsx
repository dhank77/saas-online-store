import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import { selectClass } from '@/lib/field-class';
import { StatusPill } from '@/components/status-pill';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateTime } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import {
    index as tenantsIndex,
    show as tenantShow,
} from '@/routes/admin/tenants';
import type { AdminTenant, Paginated } from '@/types';

const statuses = [
    { value: '', label: 'Semua Status' },
    { value: 'trial', label: 'Trial' },
    { value: 'active', label: 'Aktif' },
    { value: 'grace', label: 'Masa Tenggang' },
    { value: 'suspended', label: 'Suspended' },
];

export default function AdminTenantsIndex({
    tenants,
    filters,
}: {
    tenants: Paginated<AdminTenant>;
    filters: { status: string; search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);

    function applyFilters(event: React.FormEvent) {
        event.preventDefault();
        router.get(
            tenantsIndex.url(),
            {
                ...(search.trim() !== '' ? { search: search.trim() } : {}),
                ...(status !== '' ? { status } : {}),
            },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Kelola Tenant" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Tenant"
                    description="Daftar semua toko/tenant, status langganan, dan akses cepat ke detail tenant."
                />

                <form
                    onSubmit={applyFilters}
                    className="flex flex-wrap items-center gap-2"
                >
                    <div className="relative min-w-64 flex-1">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Cari nama toko, subdomain, atau email pemilik"
                            className="pl-9"
                        />
                    </div>
                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                        aria-label="Filter status"
                        className={`${selectClass} sm:w-48`}
                    >
                        {statuses.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <Button type="submit">Filter</Button>
                </form>

                {tenants.data.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-input px-6 py-12 text-center text-sm text-muted-foreground">
                        Tidak ada tenant yang cocok dengan filter.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-lg border bg-card">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                    <th className="px-4 py-3 font-semibold">
                                        Toko
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Pemilik
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Berakhir
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Dibuat
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {tenants.data.map((tenant) => (
                                    <tr
                                        key={tenant.id}
                                        className="border-b transition-colors last:border-0 hover:bg-muted/50"
                                    >
                                        <td className="px-4 py-3">
                                            <Link
                                                href={tenantShow({
                                                    store: tenant.slug,
                                                })}
                                                className="font-medium hover:underline"
                                            >
                                                {tenant.name}
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {tenant.domain}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <p>{tenant.owner.name ?? '-'}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {tenant.owner.email ?? '-'}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <StatusPill
                                                status={
                                                    tenant.subscription_status
                                                }
                                            >
                                                {
                                                    tenant.subscription_status_label
                                                }
                                            </StatusPill>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                            {tenant.subscription_status ===
                                            'trial'
                                                ? formatDateTime(
                                                      tenant.trial_ends_at,
                                                  )
                                                : tenant.subscription_status ===
                                                    'grace'
                                                  ? formatDateTime(
                                                        tenant.grace_ends_at,
                                                    )
                                                  : formatDateTime(
                                                        tenant.subscription_ends_at,
                                                    )}
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                            {formatDateTime(tenant.created_at)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Button
                                                asChild
                                                size="sm"
                                                variant="outline"
                                            >
                                                <Link
                                                    href={tenantShow({
                                                        store: tenant.slug,
                                                    })}
                                                >
                                                    Detail
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tenants.last_page > 1 && <Pagination links={tenants.links} />}
            </div>
        </>
    );
}

AdminTenantsIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Tenant', href: tenantsIndex() },
    ],
};
