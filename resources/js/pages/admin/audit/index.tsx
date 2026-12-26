import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateTime } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as auditIndex } from '@/routes/admin/audit';
import type { AdminAuditLog, Paginated } from '@/types';

export default function AdminAuditIndex({
    logs,
    filters,
    actions,
}: {
    logs: Paginated<AdminAuditLog>;
    filters: { action: string; search: string };
    actions: string[];
}) {
    const [search, setSearch] = useState(filters.search);
    const [action, setAction] = useState(filters.action);

    function applyFilters(event: React.FormEvent) {
        event.preventDefault();
        router.get(
            auditIndex.url(),
            {
                ...(search.trim() !== '' ? { search: search.trim() } : {}),
                ...(action !== '' ? { action } : {}),
            },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Audit Log Admin" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading
                    title="Audit Log Admin"
                    description="Jejak audit semua aksi admin: siapa, kapan, tenant mana, dan detail perubahannya."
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
                            placeholder="Cari aktor, aksi, atau deskripsi"
                            className="pl-9"
                        />
                    </div>
                    <select
                        value={action}
                        onChange={(event) => setAction(event.target.value)}
                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
                    >
                        <option value="">Semua Aksi</option>
                        {actions.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                    <Button type="submit">Filter</Button>
                </form>

                {logs.data.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        Belum ada catatan audit yang cocok.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                    <th className="px-4 py-3 font-medium">
                                        Waktu
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Admin
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Aksi
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Deskripsi
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Tenant
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        IP
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.data.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="border-b border-sidebar-border/40 align-top last:border-0 dark:border-sidebar-border/40"
                                    >
                                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                            {formatDateTime(log.created_at)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {log.actor_email ?? 'Sistem'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs dark:bg-neutral-800">
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <p>{log.description ?? '-'}</p>
                                            {log.metadata &&
                                                Object.keys(log.metadata)
                                                    .length > 0 && (
                                                    <details className="mt-1">
                                                        <summary className="cursor-pointer text-xs text-muted-foreground">
                                                            Detail metadata
                                                        </summary>
                                                        <pre className="mt-1 max-w-md overflow-x-auto rounded bg-neutral-100 p-2 text-xs dark:bg-neutral-800">
                                                            {JSON.stringify(
                                                                log.metadata,
                                                                null,
                                                                2,
                                                            )}
                                                        </pre>
                                                    </details>
                                                )}
                                        </td>
                                        <td className="px-4 py-3">
                                            {log.store_id ?? '-'}
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                                            {log.ip_address ?? '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {logs.last_page > 1 && (
                    <nav className="flex flex-wrap gap-2">
                        {logs.links.map((link, index) => (
                            <Button
                                key={index}
                                type="button"
                                size="sm"
                                variant={link.active ? 'default' : 'outline'}
                                disabled={!link.url}
                                onClick={() =>
                                    link.url && router.visit(link.url)
                                }
                            >
                                {link.label.replace(/&[^;]+;/g, '')}
                            </Button>
                        ))}
                    </nav>
                )}
            </div>
        </>
    );
}

AdminAuditIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Audit Log', href: auditIndex() },
    ],
};
