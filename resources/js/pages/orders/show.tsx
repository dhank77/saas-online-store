import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, MessageCircle, PackageCheck, Upload } from 'lucide-react';
import OrderController from '@/actions/App/Http/Controllers/OrderController';
import InputError from '@/components/input-error';
import { selectClass } from '@/lib/field-class';
import { StatusPill } from '@/components/status-pill';
import { Notice } from '@/components/notice';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { index } from '@/routes/orders';
import type { OrderDetail, StatusOption, Store } from '@/types';

export default function OrderShow({
    store,
    order,
    nextStatuses,
}: {
    store: Store;
    order: OrderDetail;
    statusOptions: StatusOption[];
    nextStatuses: StatusOption[];
}) {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;

    return (
        <>
            <Head title={`Pesanan ${order.code}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <div>
                    <Button asChild variant="ghost" size="sm">
                        <Link href={index({ store: store.slug })}>
                            <ArrowLeft className="size-4" /> Kembali ke daftar
                            pesanan
                        </Link>
                    </Button>
                </div>

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}

                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Kode pesanan
                        </p>
                        <h1 className="font-mono text-2xl font-semibold tracking-tight">
                            {order.code}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Dibuat {formatDateTime(order.created_at)} •{' '}
                            {order.payment_method_label}
                        </p>
                    </div>
                    <StatusPill status={order.status}>
                        {order.status_label}
                    </StatusPill>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-6">
                        <section className="rounded-lg border bg-card p-5">
                            <h2 className="flex items-center gap-2 text-base font-bold">
                                <PackageCheck className="size-4" /> Produk
                                pesanan
                            </h2>
                            <ul className="mt-4 divide-y">
                                {order.items.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex justify-between gap-3 py-3 text-sm"
                                    >
                                        <span>
                                            {item.product_name}
                                            <span className="block text-xs text-muted-foreground">
                                                {item.quantity} ×{' '}
                                                {formatRupiah(
                                                    item.product_price,
                                                )}
                                            </span>
                                        </span>
                                        <span className="font-medium whitespace-nowrap">
                                            {formatRupiah(item.line_total)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <dl className="mt-2 space-y-2 border-t pt-4 text-sm">
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">
                                        Subtotal
                                    </dt>
                                    <dd>{formatRupiah(order.subtotal)}</dd>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <dt className="text-muted-foreground">
                                        Ongkir (
                                        {order.shipping_method === 'per_kg'
                                            ? 'per kg'
                                            : 'flat'}
                                        )
                                    </dt>
                                    <dd>{formatRupiah(order.shipping_cost)}</dd>
                                </div>
                                <div className="flex justify-between gap-3 border-t pt-2 text-base font-semibold">
                                    <dt>Total</dt>
                                    <dd>{formatRupiah(order.total)}</dd>
                                </div>
                            </dl>
                        </section>

                        <section className="rounded-lg border bg-card p-5">
                            <h2 className="text-base font-bold">
                                Bukti transfer
                            </h2>
                            {order.payment_method !== 'manual_transfer' ? (
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Pembeli memilih payment link; bukti transfer
                                    tidak diperlukan.
                                </p>
                            ) : order.has_proof && order.proof_url ? (
                                <>
                                    <a
                                        href={order.proof_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 block"
                                    >
                                        <img
                                            src={order.proof_url}
                                            alt={`Bukti transfer ${order.code}`}
                                            className="max-h-96 rounded-lg border bg-card object-contain"
                                        />
                                    </a>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="mt-3"
                                    >
                                        <a
                                            href={order.proof_url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <Upload className="size-3.5" /> Buka
                                            bukti ukuran penuh
                                        </a>
                                    </Button>
                                </>
                            ) : (
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Pembeli belum mengunggah bukti transfer.
                                </p>
                            )}
                        </section>
                    </div>

                    <aside className="space-y-6">
                        <section className="rounded-lg border bg-card p-5 text-sm">
                            <h2 className="text-base font-bold">
                                Data pembeli
                            </h2>
                            <dl className="mt-3 space-y-3">
                                <div>
                                    <dt className="text-muted-foreground">
                                        Nama
                                    </dt>
                                    <dd>{order.buyer_name}</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">
                                        Nomor HP
                                    </dt>
                                    <dd>{order.buyer_phone}</dd>
                                </div>
                                <div>
                                    <dt className="text-muted-foreground">
                                        Alamat
                                    </dt>
                                    <dd className="whitespace-pre-line">
                                        {order.buyer_address}
                                    </dd>
                                </div>
                                {order.notes && (
                                    <div>
                                        <dt className="text-muted-foreground">
                                            Catatan
                                        </dt>
                                        <dd className="whitespace-pre-line">
                                            {order.notes}
                                        </dd>
                                    </div>
                                )}
                            </dl>
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="mt-4 w-full"
                            >
                                <a
                                    href={order.whatsapp_url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <MessageCircle className="size-4" /> Chat
                                    pembeli via WhatsApp
                                </a>
                            </Button>
                        </section>

                        <section className="rounded-lg border bg-card p-5">
                            <h2 className="text-base font-bold">Ubah status</h2>
                            {nextStatuses.length === 0 ? (
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Status pesanan ini sudah final dan tidak
                                    dapat diubah lagi.
                                </p>
                            ) : (
                                <Form
                                    {...OrderController.updateStatus.form({
                                        store: store.slug,
                                        order: order.code,
                                    })}
                                    className="mt-3 space-y-3"
                                >
                                    {({ processing, errors }) => (
                                        <>
                                            <div className="grid gap-2">
                                                <Label htmlFor="status">
                                                    Status baru
                                                </Label>
                                                <select
                                                    id="status"
                                                    name="status"
                                                    className={selectClass}
                                                >
                                                    {nextStatuses.map(
                                                        (option) => (
                                                            <option
                                                                key={
                                                                    option.value
                                                                }
                                                                value={
                                                                    option.value
                                                                }
                                                            >
                                                                {option.label}
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                                <InputError
                                                    message={errors.status}
                                                />
                                            </div>
                                            {nextStatuses.some(
                                                (option) =>
                                                    option.value ===
                                                    'cancelled',
                                            ) && (
                                                <p className="text-xs text-muted-foreground">
                                                    Membatalkan pesanan akan
                                                    mengembalikan stok produk.
                                                </p>
                                            )}
                                            <Button
                                                type="submit"
                                                className="w-full"
                                                disabled={processing}
                                            >
                                                {processing
                                                    ? 'Menyimpan...'
                                                    : 'Simpan Status'}
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            )}
                        </section>
                    </aside>
                </div>
            </div>
        </>
    );
}

OrderShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Pesanan', href: '/stores' },
    ],
};
