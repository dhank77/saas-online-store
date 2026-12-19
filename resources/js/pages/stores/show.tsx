import { Head, Link } from '@inertiajs/react';
import { ExternalLink, LayoutGrid, Package, Pencil, ShoppingBag, Tags } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { index as categoriesIndex } from '@/routes/categories';
import { index as ordersIndex } from '@/routes/orders';
import { index as productsIndex } from '@/routes/products';
import { edit as editStore } from '@/routes/stores';
import type { Product, Store } from '@/types';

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
    const stats = [
        { label: 'Total Produk', value: store.products_count, icon: Package },
        { label: 'Kategori', value: store.categories_count, icon: Tags },
        {
            label: (store.new_orders_count ?? 0) > 0 ? `Pesanan Baru (${store.new_orders_count})` : 'Total Pesanan',
            value: store.orders_count ?? 0,
            icon: ShoppingBag,
        },
    ];

    return (
        <>
            <Head title={store.name} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">{store.name}</h1>
                        <p className="text-sm text-muted-foreground">
                            {store.domain}
                            {!store.is_active && ' · Nonaktif (tidak tampil publik)'}
                        </p>
                        {store.description && (
                            <p className="mt-2 max-w-xl text-sm">{store.description}</p>
                        )}
                        {(store.phone || store.address) && (
                            <p className="mt-1 text-sm text-muted-foreground">
                                {[store.phone, store.address].filter(Boolean).join(' · ')}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <a href={`https://${store.domain}`} target="_blank" rel="noreferrer">
                                <ExternalLink className="size-4" /> Lihat Etalase
                            </a>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={editStore(store)}>
                                <Pencil className="size-4" /> Edit Toko
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex items-center gap-4 rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border"
                        >
                            <stat.icon className="size-8 text-muted-foreground" />
                            <div>
                                <p className="text-2xl font-semibold">{stat.value}</p>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Link
                        href={productsIndex(store)}
                        className="group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border"
                    >
                        <Package className="mb-3 size-6" />
                        <h2 className="font-medium group-hover:underline">Produk</h2>
                        <p className="text-sm text-muted-foreground">
                            Tambah, edit, dan atur stok serta harga produk.
                        </p>
                    </Link>
                    <Link
                        href={categoriesIndex(store)}
                        className="group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border"
                    >
                        <Tags className="mb-3 size-6" />
                        <h2 className="font-medium group-hover:underline">Kategori</h2>
                        <p className="text-sm text-muted-foreground">
                            Kelompokkan produk agar mudah dicari pembeli.
                        </p>
                    </Link>
                    <Link
                        href={ordersIndex(store)}
                        className="group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border"
                    >
                        <ShoppingBag className="mb-3 size-6" />
                        <h2 className="font-medium group-hover:underline">Pesanan</h2>
                        <p className="text-sm text-muted-foreground">
                            Lihat pesanan masuk, bukti transfer, dan perbarui status pengiriman.
                        </p>
                    </Link>
                </div>

                <section>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 font-medium">
                            <LayoutGrid className="size-4" /> Produk Terbaru
                        </h2>
                        <Link href={productsIndex(store)} className="text-sm text-muted-foreground hover:underline">
                            Lihat semua
                        </Link>
                    </div>
                    {recentProducts.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-10 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                            Belum ada produk.{' '}
                            <Link href={productsIndex(store)} className="underline">
                                Tambah produk pertama
                            </Link>
                        </p>
                    ) : (
                        <ul className="divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                            {recentProducts.map((product) => (
                                <li key={product.id} className="flex items-center justify-between px-5 py-3">
                                    <div>
                                        <p className="font-medium">{product.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {product.category?.name ?? 'Tanpa kategori'} · Stok {product.stock} ·{' '}
                                            {product.is_active ? 'Aktif' : 'Nonaktif'}
                                        </p>
                                    </div>
                                    <p className="font-medium">{formatRupiah(product.price)}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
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
