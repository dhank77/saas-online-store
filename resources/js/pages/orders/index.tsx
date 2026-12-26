import { Head, Link, router } from '@inertiajs/react';
import { Eye, Image as ImageIcon, Search } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { index, show } from '@/routes/orders';
import type { OrderSummary, Paginated, StatusOption, Store } from '@/types';

function statusClass(status: string): string {
    switch (status) {
        case 'new':
            return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
        case 'processing':
            return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
        case 'shipped':
            return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300';
        case 'completed':
            return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
        case 'cancelled':
            return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
        default:
            return 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
    }
}

export default function OrdersIndex({
    store,
    orders,
    filters,
    statusOptions,
}: {
    store: Store;
    orders: Paginated<OrderSummary>;
    filters: { search: string; status: string };
    statusOptions: StatusOption[];
}) {
    function applyFilters(next: { search?: string; status?: string }) {
        router.get(
            index({ store: store.slug }).url,
            {
                search: next.search ?? filters.search,
                status: next.status ?? filters.status,
            },
            { preserveState: true, preserveScroll: true },
        );
    }

    return (
        <>
            <Head title={`Pesanan ${store.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading
                    title="Pesanan"
                    description={`Pesanan masuk untuk ${store.name} (${orders.total})`}
                />

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Cari kode, nama, atau nomor HP..."
                            defaultValue={filters.search}
                            className="pl-9"
                            onChange={(e) =>
                                applyFilters({ search: e.target.value })
                            }
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            size="sm"
                            variant={
                                filters.status === '' ? 'default' : 'outline'
                            }
                            onClick={() => applyFilters({ status: '' })}
                        >
                            Semua
                        </Button>
                        {statusOptions.map((option) => (
                            <Button
                                key={option.value}
                                size="sm"
                                variant={
                                    filters.status === option.value
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() =>
                                    applyFilters({ status: option.value })
                                }
                            >
                                {option.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {orders.data.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        {filters.search || filters.status
                            ? 'Tidak ada pesanan yang cocok dengan filter ini.'
                            : 'Belum ada pesanan masuk. Pesanan dari etalase akan tampil di sini.'}
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-medium">
                                            Kode
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Pembeli
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Total
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Pembayaran
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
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
                                    {orders.data.map((order) => (
                                        <tr
                                            key={order.code}
                                            className="border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40"
                                        >
                                            <td className="px-4 py-3 font-mono font-medium">
                                                {order.code}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="block">
                                                    {order.buyer_name}
                                                </span>
                                                <span className="block text-xs text-muted-foreground">
                                                    {order.buyer_phone}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatRupiah(order.total)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="block">
                                                    {order.payment_method_label}
                                                </span>
                                                {order.has_proof && (
                                                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-700 dark:text-green-400">
                                                        <ImageIcon className="size-3" />{' '}
                                                        Bukti ada
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(order.status)}`}
                                                >
                                                    {order.status_label}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(
                                                    order.created_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                >
                                                    <Link
                                                        href={show({
                                                            store: store.slug,
                                                            order: order.code,
                                                        })}
                                                    >
                                                        <Eye className="size-3.5" />{' '}
                                                        Detail
                                                    </Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {orders.last_page > 1 && (
                            <nav className="flex flex-wrap gap-2">
                                {orders.links.map((link, i) => (
                                    <Button
                                        key={i}
                                        asChild
                                        size="sm"
                                        variant={
                                            link.active ? 'default' : 'outline'
                                        }
                                        disabled={!link.url}
                                    >
                                        {link.url ? (
                                            <Link href={link.url}>
                                                {link.label.replace(
                                                    /&[^;]+;/g,
                                                    '',
                                                )}
                                            </Link>
                                        ) : (
                                            <span>
                                                {link.label.replace(
                                                    /&[^;]+;/g,
                                                    '',
                                                )}
                                            </span>
                                        )}
                                    </Button>
                                ))}
                            </nav>
                        )}
                    </>
                )}
            </div>
        </>
    );
}

OrdersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Pesanan', href: '/stores' },
    ],
};
