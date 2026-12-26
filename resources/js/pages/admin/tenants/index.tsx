import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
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
            <div className="flex flex-col gap-6 p-4 md:p-6">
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
                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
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
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        Tidak ada tenant yang cocok dengan filter.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                    <th className="px-4 py-3 font-medium">
                                        Toko
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Pemilik
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Berakhir
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Dibuat
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {tenants.data.map((tenant) => (
                                    <tr
                                        key={tenant.id}
                                        className="border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40"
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
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(tenant.subscription_status)}`}
                                            >
                                                {
                                                    tenant.subscription_status_label
                                                }
                                            </span>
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

                {tenants.last_page > 1 && (
                    <nav className="flex flex-wrap gap-2">
                        {tenants.links.map((link, index) => (
                            <Button
                                key={index}
                                asChild
                                size="sm"
                                variant={link.active ? 'default' : 'outline'}
                                disabled={!link.url}
                            >
                                {link.url ? (
                                    <Link href={link.url}>
                                        {link.label.replace(/&[^;]+;/g, '')}
                                    </Link>
                                ) : (
                                    <span>
                                        {link.label.replace(/&[^;]+;/g, '')}
                                    </span>
                                )}
                            </Button>
                        ))}
                    </nav>
                )}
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
