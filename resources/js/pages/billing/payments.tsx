import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ReceiptText } from 'lucide-react';
import Heading from '@/components/heading';
import { StatusPill } from '@/components/status-pill';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { show as billingShow } from '@/routes/billing';
import type {
    Paginated,
    SubscriptionPayment,
    SubscriptionState,
} from '@/types';

type BillingStore = {
    id: number;
    name: string;
    slug: string;
    domain: string;
};

export default function BillingPayments({
    store,
    subscription,
    payments,
}: {
    store: BillingStore;
    subscription: SubscriptionState;
    payments: Paginated<SubscriptionPayment>;
}) {
    return (
        <>
            <Head title={`Riwayat Pembayaran ${store.name}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Riwayat Pembayaran"
                        description={`Semua transaksi langganan ${store.name} (${subscription.status_label})`}
                    />
                    <Button asChild variant="outline">
                        <Link href={billingShow({ store: store.slug })}>
                            <ArrowLeft className="size-4" /> Kembali ke
                            Langganan
                        </Link>
                    </Button>
                </div>

                {payments.data.length === 0 ? (
                    <p className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-input px-6 py-12 text-center text-sm text-muted-foreground">
                        <ReceiptText className="size-8" />
                        Belum ada transaksi pembayaran untuk toko ini.
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-lg border bg-card">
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
                                            Dibayar
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Periode
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.data.map((payment) => (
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
                                                    payment.paid_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {payment.period_start &&
                                                payment.period_end
                                                    ? `${formatDateTime(payment.period_start)} - ${formatDateTime(payment.period_end)}`
                                                    : '-'}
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

                        {payments.last_page > 1 && (
                            <Pagination links={payments.links} />
                        )}
                    </>
                )}
            </div>
        </>
    );
}

BillingPayments.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Langganan', href: '/stores' },
    ],
};
