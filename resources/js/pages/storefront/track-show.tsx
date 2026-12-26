import { Form, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    CreditCard,
    Upload,
} from 'lucide-react';
import OrderTrackingController from '@/actions/App/Http/Controllers/OrderTrackingController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { index as trackIndex } from '@/routes/storefront/track';
import type { Store, TrackedOrder } from '@/types';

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

export default function StorefrontTrackShow({
    store,
    cartCount,
    order,
    payment,
}: {
    store: Store;
    cartCount: number;
    order: TrackedOrder;
    payment: {
        bank_name: string | null;
        bank_account_number: string | null;
        bank_account_name: string | null;
        payment_instructions: string | null;
        gateway_url: string | null;
    };
}) {
    return (
        <StorefrontLayout
            store={store}
            cartCount={cartCount}
            title={`Pesanan ${order.code}`}
        >
            <Button asChild variant="ghost" size="sm">
                <Link href={trackIndex()}>
                    <ArrowLeft className="size-4" /> Lacak pesanan lain
                </Link>
            </Button>

            <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-sm text-neutral-500">Kode order</p>
                    <h1 className="font-mono text-2xl font-semibold tracking-tight">
                        {order.code}
                    </h1>
                    <p className="mt-1 text-sm text-neutral-500">
                        Dibuat {formatDateTime(order.created_at)}
                    </p>
                </div>
                <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${statusClass(order.status)}`}
                >
                    {order.status_label}
                </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
                <div className="space-y-6">
                    <section className="rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900">
                        <h2 className="font-semibold">Produk pesanan</h2>
                        <ul className="mt-4 divide-y divide-black/10 dark:divide-white/10">
                            {order.items.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex justify-between gap-3 py-3 text-sm"
                                >
                                    <span>
                                        {item.product_name}
                                        <span className="block text-xs text-neutral-500">
                                            {item.quantity} ×{' '}
                                            {formatRupiah(item.product_price)}
                                        </span>
                                    </span>
                                    <span className="font-medium whitespace-nowrap">
                                        {formatRupiah(item.line_total)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <dl className="mt-2 space-y-2 border-t border-black/10 pt-4 text-sm dark:border-white/10">
                            <div className="flex justify-between gap-3">
                                <dt className="text-neutral-500">Subtotal</dt>
                                <dd>{formatRupiah(order.subtotal)}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-neutral-500">
                                    Ongkir (
                                    {order.shipping_method === 'per_kg'
                                        ? 'per kg'
                                        : 'flat'}
                                    )
                                </dt>
                                <dd>{formatRupiah(order.shipping_cost)}</dd>
                            </div>
                            <div className="flex justify-between gap-3 border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10">
                                <dt>Total</dt>
                                <dd>{formatRupiah(order.total)}</dd>
                            </div>
                        </dl>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900">
                        <h2 className="flex items-center gap-2 font-semibold">
                            <CreditCard className="size-4" /> Pembayaran
                        </h2>
                        <p className="mt-2 text-sm text-neutral-500">
                            Metode:{' '}
                            <span className="font-medium text-current">
                                {order.payment_method_label}
                            </span>
                        </p>

                        {order.payment_method === 'manual_transfer' ? (
                            <>
                                <div className="mt-4 rounded-lg bg-neutral-50 p-4 text-sm dark:bg-neutral-800/60">
                                    <p className="font-medium">
                                        Transfer ke rekening toko
                                    </p>
                                    {payment.bank_name ||
                                    payment.bank_account_number ? (
                                        <div className="mt-1 space-y-0.5">
                                            {payment.bank_name && (
                                                <p>{payment.bank_name}</p>
                                            )}
                                            {payment.bank_account_number && (
                                                <p className="font-mono">
                                                    {
                                                        payment.bank_account_number
                                                    }
                                                </p>
                                            )}
                                            {payment.bank_account_name && (
                                                <p>
                                                    a.n.{' '}
                                                    {payment.bank_account_name}
                                                </p>
                                            )}
                                        </div>
                                    ) : (
                                        <p className="text-neutral-500">
                                            Hubungi penjual untuk informasi
                                            rekening.
                                        </p>
                                    )}
                                    {payment.payment_instructions && (
                                        <p className="mt-2 whitespace-pre-line text-neutral-600 dark:text-neutral-300">
                                            {payment.payment_instructions}
                                        </p>
                                    )}
                                </div>

                                {order.has_proof && order.proof_url && (
                                    <div className="mt-4">
                                        <p className="flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-400">
                                            <CheckCircle2 className="size-4" />{' '}
                                            Bukti transfer sudah diunggah
                                        </p>
                                        <a
                                            href={order.proof_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-2 block"
                                        >
                                            <img
                                                src={order.proof_url}
                                                alt={`Bukti transfer ${order.code}`}
                                                className="max-h-72 rounded-lg border border-black/10 object-contain dark:border-white/10"
                                            />
                                        </a>
                                    </div>
                                )}

                                {order.can_upload_proof && (
                                    <Form
                                        {...OrderTrackingController.uploadProof.form(
                                            { order: order.code },
                                        )}
                                        encType="multipart/form-data"
                                        className="mt-5 space-y-3"
                                    >
                                        {({ processing, errors }) => (
                                            <>
                                                <label
                                                    htmlFor="proof"
                                                    className="flex items-center gap-2 text-sm font-medium"
                                                >
                                                    <Upload className="size-4" />
                                                    {order.has_proof
                                                        ? 'Ganti bukti transfer'
                                                        : 'Unggah bukti transfer'}
                                                </label>
                                                <Input
                                                    id="proof"
                                                    name="proof"
                                                    type="file"
                                                    accept="image/jpeg,image/png,image/webp"
                                                    required
                                                />
                                                <p className="text-xs text-neutral-500">
                                                    JPG, PNG, atau WEBP,
                                                    maksimal 5MB. Gambar
                                                    dikompres otomatis.
                                                </p>
                                                <InputError
                                                    message={errors.proof}
                                                />
                                                <Button
                                                    type="submit"
                                                    disabled={processing}
                                                >
                                                    {processing
                                                        ? 'Mengunggah...'
                                                        : 'Kirim Bukti Transfer'}
                                                </Button>
                                            </>
                                        )}
                                    </Form>
                                )}

                                {!order.can_upload_proof &&
                                    !order.has_proof && (
                                        <p className="mt-4 flex items-center gap-2 text-sm text-neutral-500">
                                            <Clock className="size-4" /> Bukti
                                            transfer tidak dapat diunggah untuk
                                            status pesanan ini.
                                        </p>
                                    )}
                            </>
                        ) : (
                            <>
                                {payment.gateway_url ? (
                                    <div className="mt-4">
                                        <p className="text-sm text-neutral-600 dark:text-neutral-300">
                                            Selesaikan pembayaran melalui
                                            payment link toko berikut.
                                        </p>
                                        <Button asChild className="mt-3">
                                            <a
                                                href={payment.gateway_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Buka Payment Link
                                            </a>
                                        </Button>
                                    </div>
                                ) : (
                                    <p className="mt-4 text-sm text-neutral-500">
                                        Payment link belum tersedia. Hubungi
                                        penjual.
                                    </p>
                                )}
                            </>
                        )}
                    </section>
                </div>

                <aside className="h-fit space-y-6">
                    <section className="rounded-xl border border-black/10 bg-white p-5 text-sm dark:border-white/10 dark:bg-neutral-900">
                        <h2 className="font-semibold">Data pembeli</h2>
                        <dl className="mt-3 space-y-2">
                            <div>
                                <dt className="text-neutral-500">Nama</dt>
                                <dd>{order.buyer_name}</dd>
                            </div>
                            <div>
                                <dt className="text-neutral-500">Nomor HP</dt>
                                <dd>{order.buyer_phone}</dd>
                            </div>
                            <div>
                                <dt className="text-neutral-500">Alamat</dt>
                                <dd className="whitespace-pre-line">
                                    {order.buyer_address}
                                </dd>
                            </div>
                            {order.notes && (
                                <div>
                                    <dt className="text-neutral-500">
                                        Catatan
                                    </dt>
                                    <dd className="whitespace-pre-line">
                                        {order.notes}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </section>
                </aside>
            </div>
        </StorefrontLayout>
    );
}
