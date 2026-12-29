import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CreditCard,
    ReceiptText,
    RefreshCw,
} from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { StatusPill } from '@/components/status-pill';
import { Notice } from '@/components/notice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { pay, payments as paymentsIndex } from '@/routes/billing';
import type {
    BillingPlan,
    SubscriptionPayment,
    SubscriptionState,
} from '@/types';

type BillingStore = {
    id: number;
    name: string;
    slug: string;
    domain: string;
};

export default function BillingShow({
    store,
    subscription,
    billing,
    gatewayReady,
    payments,
    paymentsUrl,
}: {
    store: BillingStore;
    subscription: SubscriptionState;
    billing: BillingPlan;
    gatewayReady: boolean;
    payments: SubscriptionPayment[];
    paymentsUrl: string;
}) {
    const { flash, errors } = usePage<{
        flash?: { success?: string | null; error?: string | null };
        errors: Record<string, string>;
    }>().props;
    const [processing, setProcessing] = useState(false);
    const [promoCode, setPromoCode] = useState('');

    const deadline =
        subscription.status === 'trial'
            ? subscription.trial_ends_at
            : subscription.status === 'grace'
              ? subscription.grace_ends_at
              : subscription.subscription_ends_at;

    function startPayment() {
        setProcessing(true);
        router.post(
            pay({ store: store.slug }).url,
            { promo_code: promoCode.trim() === '' ? null : promoCode.trim() },
            {
                onFinish: () => setProcessing(false),
            },
        );
    }

    return (
        <>
            <Head title={`Langganan ${store.name}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Langganan"
                        description={`Status dan riwayat pembayaran untuk ${store.name} (${store.domain})`}
                    />
                    <Button asChild variant="outline">
                        <Link href={dashboard()}>
                            <ArrowLeft className="size-4" /> Dashboard
                        </Link>
                    </Button>
                </div>

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}

                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                {subscription.status === 'grace' && (
                    <Notice tone="warning">
                        Langganan sudah berakhir dan toko sedang dalam masa
                        tenggang sampai{' '}
                        <strong>
                            {formatDateTime(subscription.grace_ends_at)}
                        </strong>
                        . Perpanjang sebelum masa tenggang habis agar etalase
                        tidak dinonaktifkan.
                    </Notice>
                )}

                {subscription.status === 'suspended' && (
                    <Notice tone="danger">
                        Toko sedang nonaktif karena langganan berakhir. Data
                        toko tetap tersimpan. Perpanjang langganan untuk
                        mengaktifkan etalase kembali.
                    </Notice>
                )}

                <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-lg border bg-card p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Status Langganan
                                </p>
                                <div className="mt-2 flex items-center gap-2">
                                    <StatusPill status={subscription.status}>
                                        {subscription.status_label}
                                    </StatusPill>
                                    <span className="text-sm text-muted-foreground">
                                        {subscription.status === 'active'
                                            ? `Aktif sampai ${formatDateTime(subscription.subscription_ends_at)}`
                                            : subscription.status === 'trial'
                                              ? `Trial berakhir ${formatDateTime(subscription.trial_ends_at)}`
                                              : subscription.status === 'grace'
                                                ? `Masa tenggang sampai ${formatDateTime(subscription.grace_ends_at)}`
                                                : `Dinonaktifkan sejak ${formatDateTime(deadline)}`}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t pt-5">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Paket Standar
                                </p>
                                <p className="mt-1 text-2xl font-bold tabular-nums">
                                    {formatRupiah(billing.price)}{' '}
                                    <span className="text-sm font-normal text-muted-foreground">
                                        / bulan
                                    </span>
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {billing.product_name}
                                </p>
                            </div>
                            <div className="grid w-full max-w-xs gap-2">
                                <Label htmlFor="promo-code">
                                    Kode Promo (opsional)
                                </Label>
                                <Input
                                    id="promo-code"
                                    value={promoCode}
                                    onChange={(event) =>
                                        setPromoCode(
                                            event.target.value.toUpperCase(),
                                        )
                                    }
                                    placeholder="mis. HEMAT50"
                                />
                                <InputError message={errors.promo_code} />
                            </div>
                            <Button
                                onClick={startPayment}
                                disabled={!gatewayReady || processing}
                            >
                                {processing ? (
                                    <RefreshCw className="size-4 animate-spin" />
                                ) : (
                                    <CreditCard className="size-4" />
                                )}
                                {processing
                                    ? 'Mengarahkan...'
                                    : 'Bayar & Perpanjang'}
                            </Button>
                        </div>

                        {!gatewayReady && (
                            <p className="mt-3 text-sm text-warning">
                                Gateway pembayaran belum dikonfigurasi. Hubungi
                                dukungan untuk mengaktifkan pembayaran
                                langganan.
                            </p>
                        )}
                    </div>

                    <div className="rounded-lg border bg-card p-6 text-sm">
                        <h2 className="text-base font-bold">
                            Cara kerja langganan
                        </h2>
                        <ul className="mt-3 space-y-2 text-muted-foreground">
                            <li>
                                &bull; Trial gratis {billing.trial_days} hari
                                sejak toko dibuat.
                            </li>
                            <li>
                                &bull; Setelah membayar, langganan aktif selama
                                1 bulan dan otomatis diperpanjang dari tanggal
                                jatuh tempo jika masih aktif.
                            </li>
                            <li>
                                &bull; Jika lewat jatuh tempo, toko masih dapat
                                diakses selama masa tenggang{' '}
                                {billing.grace_days} hari.
                            </li>
                            <li>
                                &bull; Setelah masa tenggang habis, etalase
                                dinonaktifkan sementara sampai diperpanjang.
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="rounded-lg border bg-card">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
                        <h2 className="flex items-center gap-2 text-base font-bold">
                            <ReceiptText className="size-4" /> Pembayaran
                            Terakhir
                        </h2>
                        <Button asChild size="sm" variant="outline">
                            <Link href={paymentsIndex({ store: store.slug })}>
                                Lihat Semua Riwayat
                            </Link>
                        </Button>
                    </div>

                    {payments.length === 0 ? (
                        <p className="px-5 py-10 text-center text-sm text-muted-foreground">
                            Belum ada transaksi pembayaran untuk toko ini.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            Invoice
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Nominal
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
                                    {payments.map((payment) => (
                                        <tr
                                            key={payment.id}
                                            className="border-b transition-colors last:border-0 hover:bg-muted/50"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs font-medium">
                                                {payment.reference}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatRupiah(payment.amount)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusPill
                                                    status={payment.status}
                                                >
                                                    {payment.status_label}
                                                </StatusPill>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(
                                                    payment.created_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                {payment.invoice_url ? (
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="outline"
                                                    >
                                                        <a
                                                            href={
                                                                payment.invoice_url
                                                            }
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Invoice
                                                        </a>
                                                    </Button>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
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

BillingShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Langganan', href: '/stores' },
    ],
};
