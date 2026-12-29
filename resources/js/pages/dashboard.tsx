import { Head, Link, usePage } from '@inertiajs/react';
import { ExternalLink, Plus, Store as StoreIcon } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import Heading from '@/components/heading';
import { Notice } from '@/components/notice';
import { StatusPill } from '@/components/status-pill';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/format';
import { dashboard } from '@/routes';
import { show as billingShow } from '@/routes/billing';
import { index as categoriesIndex } from '@/routes/categories';
import { index as ordersIndex } from '@/routes/orders';
import { index as productsIndex } from '@/routes/products';
import { create as createStore, show as showStore } from '@/routes/stores';
import type { Store } from '@/types';

type DashboardStore = Store & {
    products_count: number;
    active_products_count: number;
    categories_count: number;
    orders_count?: number;
    new_orders_count?: number;
    storefront_url: string;
};

function subscriptionNote(store: DashboardStore): string {
    switch (store.subscription_status) {
        case 'active':
            return `Langganan aktif sampai ${formatDateTime(store.subscription_ends_at ?? null)}`;
        case 'grace':
            return `Masa tenggang sampai ${formatDateTime(store.grace_ends_at ?? null)}. Segera perpanjang langganan.`;
        case 'suspended':
            return 'Etalase nonaktif karena langganan berakhir. Perpanjang untuk membukanya lagi.';
        default:
            return `Trial berakhir ${formatDateTime(store.trial_ends_at ?? null)}`;
    }
}

function StoreRow({ store }: { store: DashboardStore }) {
    const status = store.subscription_status ?? 'trial';
    const needsRenewal = status === 'grace' || status === 'suspended';
    const newOrders = store.new_orders_count ?? 0;
    const shortcuts = [
        {
            label: 'Pesanan',
            value: store.orders_count ?? 0,
            note: newOrders > 0 ? `${newOrders} baru` : null,
            href: ordersIndex(store),
        },
        {
            label: 'Produk',
            value: store.products_count,
            note: `${store.active_products_count} aktif`,
            href: productsIndex(store),
        },
        {
            label: 'Kategori',
            value: store.categories_count,
            note: null,
            href: categoriesIndex(store),
        },
    ];

    return (
        <li className="overflow-hidden rounded-lg border bg-card">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 p-5 md:p-6">
                <div className="min-w-0 flex-1 basis-72">
                    <div className="flex flex-wrap items-center gap-2">
                        <h2 className="mr-1 text-xl font-bold break-words">
                            <Link
                                href={showStore(store)}
                                className="hover:underline"
                            >
                                {store.name}
                            </Link>
                        </h2>
                        <StatusPill status={status}>
                            {store.subscription_status_label ?? status}
                        </StatusPill>
                        {!store.is_active && (
                            <StatusPill status="inactive">Nonaktif</StatusPill>
                        )}
                    </div>
                    <a
                        href={store.storefront_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex max-w-full items-center gap-1.5 text-sm font-semibold text-info hover:underline"
                    >
                        <span className="truncate">{store.domain}</span>
                        <ExternalLink className="size-3.5 shrink-0" />
                        <span className="sr-only">(buka etalase)</span>
                    </a>
                    {store.description && (
                        <p className="mt-2 line-clamp-2 max-w-prose text-sm text-muted-foreground">
                            {store.description}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline">
                        <Link href={showStore(store)}>Kelola</Link>
                    </Button>
                    <Button
                        asChild
                        variant={needsRenewal ? 'default' : 'outline'}
                    >
                        <Link href={billingShow({ store: store.slug })}>
                            {needsRenewal ? 'Perpanjang' : 'Langganan'}
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-3 divide-x border-t">
                {shortcuts.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className="px-4 py-4 transition-colors hover:bg-accent focus-visible:-outline-offset-2 md:px-6"
                    >
                        <span className="block text-sm text-muted-foreground">
                            {item.label}
                        </span>
                        <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                            <span className="text-2xl font-bold tabular-nums">
                                {item.value}
                            </span>
                            {item.note && (
                                <span
                                    className={
                                        item.label === 'Pesanan'
                                            ? 'text-sm font-bold text-primary'
                                            : 'text-sm text-muted-foreground'
                                    }
                                >
                                    {item.note}
                                </span>
                            )}
                        </span>
                    </Link>
                ))}
            </div>

            {needsRenewal ? (
                <Notice
                    tone={status === 'suspended' ? 'danger' : 'warning'}
                    className="rounded-none md:px-6"
                >
                    {subscriptionNote(store)}
                </Notice>
            ) : (
                <p className="border-t px-4 py-2.5 text-sm text-muted-foreground md:px-6">
                    {subscriptionNote(store)}
                </p>
            )}
        </li>
    );
}

export default function Dashboard({ stores }: { stores: DashboardStore[] }) {
    const { flash } = usePage<{
        flash?: { success?: string; error?: string };
    }>().props;

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Toko Saya"
                    description="Cek pesanan masuk, rapikan produk, dan buka etalase dari sini."
                    actions={
                        stores.length > 0 && (
                            <Button asChild>
                                <Link href={createStore()}>
                                    <Plus /> Buat Toko Baru
                                </Link>
                            </Button>
                        )
                    }
                />

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}
                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                {stores.length === 0 ? (
                    <EmptyState
                        icon={StoreIcon}
                        title="Belum punya toko"
                        action={
                            <Button asChild size="lg">
                                <Link href={createStore()}>
                                    <Plus /> Buat Toko Pertama
                                </Link>
                            </Button>
                        }
                    >
                        Buat toko dulu, lalu isi kategori dan produk. Etalasenya
                        langsung tersedia di subdomain pilihanmu.
                    </EmptyState>
                ) : (
                    <ul className="grid gap-5">
                        {stores.map((store) => (
                            <StoreRow key={store.id} store={store} />
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
};
