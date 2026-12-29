import { Head, Link, usePage } from '@inertiajs/react';
import { CreditCard, ExternalLink, Package, Pencil } from 'lucide-react';
import { CustomDomainInstructions } from '@/components/custom-domain-instructions';
import { EmptyState } from '@/components/empty-state';
import Heading from '@/components/heading';
import { Notice } from '@/components/notice';
import { StatusPill } from '@/components/status-pill';
import { Button } from '@/components/ui/button';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { show as billingShow } from '@/routes/billing';
import { index as categoriesIndex } from '@/routes/categories';
import { index as ordersIndex } from '@/routes/orders';
import {
    create as createProduct,
    index as productsIndex,
} from '@/routes/products';
import { edit as editStore } from '@/routes/stores';
import type { DomainSetupConfig, Product, Store } from '@/types';

function SubscriptionBar({ store }: { store: Store }) {
    const status = store.subscription_status ?? 'trial';
    const label = store.subscription_status_label ?? status;
    const billingUrl = billingShow({ store: store.slug });

    if (status === 'suspended') {
        return (
            <Notice
                tone="danger"
                action={
                    <Button asChild size="sm">
                        <Link href={billingUrl}>Perpanjang Sekarang</Link>
                    </Button>
                }
            >
                Langganan {label}: toko sedang nonaktif. Perpanjang untuk
                mengaktifkan etalase kembali.
            </Notice>
        );
    }

    if (status === 'grace') {
        return (
            <Notice
                tone="warning"
                action={
                    <Button asChild size="sm">
                        <Link href={billingUrl}>Perpanjang</Link>
                    </Button>
                }
            >
                Langganan {label} sampai{' '}
                {formatDateTime(store.grace_ends_at ?? null)}. Segera perpanjang
                agar toko tidak dinonaktifkan.
            </Notice>
        );
    }

    const deadline =
        status === 'trial' ? store.trial_ends_at : store.subscription_ends_at;

    return (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <StatusPill status={status}>{label}</StatusPill>
            {deadline && (
                <span className="text-muted-foreground">
                    {status === 'trial' ? 'Trial berakhir' : 'Jatuh tempo'}{' '}
                    {formatDateTime(deadline)}
                </span>
            )}
            <Link
                href={billingUrl}
                className="font-semibold text-info underline-offset-4 hover:underline"
            >
                {status === 'trial' ? 'Berlangganan' : 'Perpanjang'}
            </Link>
        </div>
    );
}

export default function ShowStore({
    store,
    recentProducts,
}: {
    store: Store & {
        products_count: number;
        categories_count: number;
        orders_count: number;
        new_orders_count: number;
    };
    recentProducts: Product[];
}) {
    const { flash, domainSetup } = usePage<{
        flash?: { success?: string | null; error?: string | null };
        domainSetup?: DomainSetupConfig;
    }>().props;

    const resolvedDomainSetup: DomainSetupConfig = domainSetup ?? {
        central_domain: 'localhost',
        cname_target: 'localhost',
        server_ip: null,
    };
    const newOrders = store.new_orders_count ?? 0;

    return (
        <>
            <Head title={store.name} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}
                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                <Heading
                    title={store.name}
                    description={
                        <>
                            <p>
                                {store.domain}
                                {!store.is_active &&
                                    ' · Nonaktif (tidak tampil publik)'}
                            </p>
                            {store.description && (
                                <p className="mt-2 text-foreground">
                                    {store.description}
                                </p>
                            )}
                            {(store.phone || store.address) && (
                                <p className="mt-1">
                                    {[store.phone, store.address]
                                        .filter(Boolean)
                                        .join(' · ')}
                                </p>
                            )}
                        </>
                    }
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <Link href={billingShow({ store: store.slug })}>
                                    <CreditCard /> Langganan
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href={editStore(store)}>
                                    <Pencil /> Edit Toko
                                </Link>
                            </Button>
                            <Button asChild>
                                <a
                                    href={`https://${store.domain}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <ExternalLink /> Lihat Etalase
                                </a>
                            </Button>
                        </>
                    }
                />

                <SubscriptionBar store={store} />

                {store.custom_domain && (
                    <CustomDomainInstructions
                        domain={store.custom_domain}
                        domainSetup={resolvedDomainSetup}
                        fallbackSubdomain={`${store.slug}.${resolvedDomainSetup.central_domain}`}
                        storeSlug={store.slug}
                        savedCustomDomain={store.custom_domain}
                    />
                )}

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
                    <nav
                        aria-label="Kelola isi toko"
                        className="flex flex-col divide-y overflow-hidden rounded-lg border bg-card"
                    >
                        <Link
                            href={ordersIndex(store)}
                            className="flex-1 p-5 transition-colors hover:bg-accent focus-visible:-outline-offset-2"
                        >
                            <span className="flex items-baseline justify-between gap-3">
                                <span className="text-base font-bold">
                                    Pesanan
                                </span>
                                <span className="text-3xl font-bold tabular-nums">
                                    {store.orders_count ?? 0}
                                </span>
                            </span>
                            <span
                                className={
                                    newOrders > 0
                                        ? 'mt-1 block text-sm font-bold text-primary'
                                        : 'mt-1 block text-sm text-muted-foreground'
                                }
                            >
                                {newOrders > 0
                                    ? `${newOrders} pesanan baru menunggu diproses`
                                    : 'Bukti transfer dan status pengiriman'}
                            </span>
                        </Link>
                        <Link
                            href={productsIndex(store)}
                            className="p-5 transition-colors hover:bg-accent focus-visible:-outline-offset-2"
                        >
                            <span className="flex items-baseline justify-between gap-3">
                                <span className="text-base font-bold">
                                    Produk
                                </span>
                                <span className="text-xl font-bold tabular-nums">
                                    {store.products_count}
                                </span>
                            </span>
                            <span className="mt-1 block text-sm text-muted-foreground">
                                Atur foto, harga, dan stok
                            </span>
                        </Link>
                        <Link
                            href={categoriesIndex(store)}
                            className="p-5 transition-colors hover:bg-accent focus-visible:-outline-offset-2"
                        >
                            <span className="flex items-baseline justify-between gap-3">
                                <span className="text-base font-bold">
                                    Kategori
                                </span>
                                <span className="text-xl font-bold tabular-nums">
                                    {store.categories_count}
                                </span>
                            </span>
                            <span className="mt-1 block text-sm text-muted-foreground">
                                Kelompokkan produk agar mudah dicari
                            </span>
                        </Link>
                    </nav>

                    <section>
                        <div className="mb-3 flex items-center justify-between gap-4">
                            <h2 className="text-lg font-bold">
                                Produk terbaru
                            </h2>
                            <Link
                                href={productsIndex(store)}
                                className="text-sm font-semibold text-info underline-offset-4 hover:underline"
                            >
                                Lihat semua
                            </Link>
                        </div>
                        {recentProducts.length === 0 ? (
                            <EmptyState
                                icon={Package}
                                title="Belum ada produk"
                                action={
                                    <Button asChild>
                                        <Link href={createProduct(store)}>
                                            Tambah produk pertama
                                        </Link>
                                    </Button>
                                }
                            >
                                Begitu produk ditambahkan, barangnya langsung
                                tampil di etalase.
                            </EmptyState>
                        ) : (
                            <ul className="divide-y rounded-lg border bg-card">
                                {recentProducts.map((product) => (
                                    <li
                                        key={product.id}
                                        className="flex items-center gap-4 px-4 py-3 md:px-5"
                                    >
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt=""
                                                className="size-12 shrink-0 rounded object-cover"
                                            />
                                        ) : (
                                            <span className="flex size-12 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground">
                                                <Package className="size-5" />
                                            </span>
                                        )}
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-semibold">
                                                {product.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {product.category?.name ??
                                                    'Tanpa kategori'}{' '}
                                                · Stok {product.stock}
                                                {!product.is_active &&
                                                    ' · Nonaktif'}
                                            </p>
                                        </div>
                                        <p className="font-bold whitespace-nowrap tabular-nums">
                                            {formatRupiah(product.price)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </div>
        </>
    );
}

ShowStore.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Kelola Toko', href: '/stores' },
    ],
};
