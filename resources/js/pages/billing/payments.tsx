import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ReceiptText } from 'lucide-react';
import Heading from '@/components/heading';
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

function paymentStatusClass(status: string): string {
    switch (status) {
        case 'paid':
            return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
        case 'pending':
            return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
        case 'failed':
        case 'expired':
            return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
        default:
            return 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
    }
}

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
            <div className="flex flex-col gap-6 p-4 md:p-6">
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
                    <p className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        <ReceiptText className="size-8" />
                        Belum ada transaksi pembayaran untuk toko ini.
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-medium">
                                            Invoice
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Nominal
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Dibayar
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Periode
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.data.map((payment) => (
                                        <tr
                                            key={payment.id}
                                            className="border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs font-medium">
                                                {payment.reference}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatRupiah(payment.amount)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${paymentStatusClass(payment.status)}`}
                                                >
                                                    {payment.status_label}
                                                </span>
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
                            <nav className="flex flex-wrap gap-2">
                                {payments.links.map((link, i) => (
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

BillingPayments.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Langganan', href: '/stores' },
    ],
};
