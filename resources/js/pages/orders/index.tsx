import { Head, Link, router } from '@inertiajs/react';
import { Eye, Image as ImageIcon, Search } from 'lucide-react';
import Heading from '@/components/heading';
import { StatusPill } from '@/components/status-pill';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { index, show } from '@/routes/orders';
import type { OrderSummary, Paginated, StatusOption, Store } from '@/types';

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
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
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
                    <p className="rounded-lg border border-dashed border-input px-6 py-12 text-center text-sm text-muted-foreground">
                        {filters.search || filters.status
                            ? 'Tidak ada pesanan yang cocok dengan filter ini.'
                            : 'Belum ada pesanan masuk. Pesanan dari etalase akan tampil di sini.'}
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-lg border bg-card">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            Kode
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Pembeli
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Total
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Pembayaran
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Status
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
                                    {orders.data.map((order) => (
                                        <tr
                                            key={order.code}
                                            className="border-b transition-colors last:border-0 hover:bg-muted/50"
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
                                                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-success">
                                                        <ImageIcon className="size-3" />{' '}
                                                        Bukti ada
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusPill
                                                    status={order.status}
                                                >
                                                    {order.status_label}
                                                </StatusPill>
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
                            <Pagination links={orders.links} />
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
