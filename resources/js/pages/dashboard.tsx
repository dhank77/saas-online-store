import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    CreditCard,
    ExternalLink,
    Plus,
    ShoppingBag,
    Store as StoreIcon,
} from 'lucide-react';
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

function subscriptionClass(status: string): string {
    switch (status) {
        case 'active':
            return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
        case 'trial':
            return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
        case 'grace':
            return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
        case 'suspended':
            return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
        default:
            return 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
    }
}

export default function Dashboard({ stores }: { stores: DashboardStore[] }) {
    const { flash } = usePage<{
        flash?: { success?: string; error?: string };
    }>().props;

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Toko Saya
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Kelola toko, kategori, dan produk kamu dari sini.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={createStore()}>
                            <Plus className="size-4" /> Buat Toko Baru
                        </Link>
                    </Button>
                </div>

                {flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                {stores.length === 0 ? (
                    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-sidebar-border/70 px-6 py-16 text-center dark:border-sidebar-border">
                        <StoreIcon className="size-10 text-muted-foreground" />
                        <h2 className="text-lg font-medium">
                            Belum punya toko
                        </h2>
                        <p className="max-w-sm text-sm text-muted-foreground">
                            Buat toko pertamamu, lalu tambahkan kategori dan
                            produk. Etalase publik akan otomatis tersedia di{' '}
                            <span className="font-medium">
                                subdomain pilihanmu
                            </span>
                            .
                        </p>
                        <Button asChild className="mt-2">
                            <Link href={createStore()}>
                                <Plus className="size-4" /> Buat Toko Pertama
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {stores.map((store) => {
                            const subStatus =
                                store.subscription_status ?? 'trial';
                            const statusLabel =
                                store.subscription_status_label ?? subStatus;
                            const deadline =
                                subStatus === 'trial'
                                    ? store.trial_ends_at
                                    : subStatus === 'grace'
                                      ? store.grace_ends_at
                                      : store.subscription_ends_at;

                            return (
                                <div
                                    key={store.id}
                                    className="flex flex-col rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <h2 className="font-semibold">
                                            {store.name}
                                        </h2>
                                        <div className="flex shrink-0 flex-wrap justify-end gap-1">
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${store.is_active ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300' : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}`}
                                            >
                                                {store.is_active
                                                    ? 'Aktif'
                                                    : 'Nonaktif'}
                                            </span>
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs font-medium ${subscriptionClass(subStatus)}`}
                                            >
                                                {statusLabel}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                        {store.description ?? 'Tanpa deskripsi'}
                                    </p>

                                    {subStatus === 'suspended' ? (
                                        <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                                            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                                            <span>
                                                Toko nonaktif karena langganan
                                                berakhir. Perpanjang untuk
                                                mengaktifkan etalase kembali.
                                            </span>
                                        </div>
                                    ) : subStatus === 'grace' ? (
                                        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300">
                                            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                                            <span>
                                                Masa tenggang sampai{' '}
                                                {formatDateTime(
                                                    deadline ?? null,
                                                )}
                                                . Segera perpanjang langganan.
                                            </span>
                                        </div>
                                    ) : (
                                        <p className="mt-3 text-xs text-muted-foreground">
                                            {subStatus === 'trial'
                                                ? `Trial berakhir ${formatDateTime(store.trial_ends_at ?? null)}`
                                                : `Langganan aktif sampai ${formatDateTime(store.subscription_ends_at ?? null)}`}
                                        </p>
                                    )}

                                    <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
                                        <div className="rounded-lg bg-muted/60 px-2 py-3">
                                            <dt className="text-xs text-muted-foreground">
                                                Produk
                                            </dt>
                                            <dd className="text-lg font-semibold">
                                                {store.products_count}
                                            </dd>
                                        </div>
                                        <div className="rounded-lg bg-muted/60 px-2 py-3">
                                            <dt className="text-xs text-muted-foreground">
                                                Aktif
                                            </dt>
                                            <dd className="text-lg font-semibold">
                                                {store.active_products_count}
                                            </dd>
                                        </div>
                                        <div className="rounded-lg bg-muted/60 px-2 py-3">
                                            <dt className="text-xs text-muted-foreground">
                                                Kategori
                                            </dt>
                                            <dd className="text-lg font-semibold">
                                                {store.categories_count}
                                            </dd>
                                        </div>
                                        <div className="rounded-lg bg-muted/60 px-2 py-3">
                                            <dt className="text-xs text-muted-foreground">
                                                Pesanan
                                            </dt>
                                            <dd className="text-lg font-semibold">
                                                {store.orders_count ?? 0}
                                                {(store.new_orders_count ?? 0) >
                                                    0 && (
                                                    <span className="ml-1 align-top text-[10px] font-semibold text-blue-700 dark:text-blue-400">
                                                        +
                                                        {store.new_orders_count}
                                                    </span>
                                                )}
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        <Button asChild size="sm">
                                            <Link href={showStore(store)}>
                                                Kelola
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={productsIndex(store)}>
                                                Produk
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={categoriesIndex(store)}>
                                                Kategori
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={ordersIndex(store)}>
                                                <ShoppingBag className="size-3.5" />{' '}
                                                Pesanan
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant={
                                                subStatus === 'suspended' ||
                                                subStatus === 'grace'
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                        >
                                            <Link
                                                href={billingShow({
                                                    store: store.slug,
                                                })}
                                            >
                                                <CreditCard className="size-3.5" />
                                                {subStatus === 'suspended' ||
                                                subStatus === 'grace'
                                                    ? 'Perpanjang'
                                                    : 'Langganan'}
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="ghost"
                                        >
                                            <a
                                                href={store.storefront_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <ExternalLink className="size-3.5" />{' '}
                                                Etalase
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
};
