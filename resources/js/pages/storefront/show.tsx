import { Head, Link, router } from '@inertiajs/react';
import { Package, Phone, Search, Store as StoreIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRupiah } from '@/lib/format';
import { show as storefrontShow, product as storefrontProduct } from '@/routes/storefront';
import type { Category, Paginated, Product, Store } from '@/types';

export default function StorefrontShow({
    store,
    products,
    categories,
    filters,
}: {
    store: Store;
    products: Paginated<Product>;
    categories: Category[];
    filters: { search: string; category: string };
}) {
    function applyFilters(next: { search?: string; category?: string }) {
        router.get(
            storefrontShow(store).url,
            {
                search: next.search ?? filters.search,
                category: next.category ?? filters.category,
            },
            { preserveState: true, preserveScroll: true },
        );
    }

    return (
        <>
            <Head title={store.name} />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-neutral-950 dark:text-neutral-100">
                <header className="border-b border-black/10 dark:border-white/10">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 lg:px-8">
                        <div className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-[#1b1b18] text-white dark:bg-white dark:text-[#1b1b18]">
                                <StoreIcon className="size-5" />
                            </span>
                            <div>
                                <p className="text-lg leading-tight font-semibold">{store.name}</p>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400">/toko/{store.slug}</p>
                            </div>
                        </div>
                        {store.phone && (
                            <a href={`tel:${store.phone}`} className="flex items-center gap-2 text-sm hover:underline">
                                <Phone className="size-4" /> {store.phone}
                            </a>
                        )}
                    </div>
                    {store.description && (
                        <div className="mx-auto max-w-6xl px-4 pb-6 lg:px-8">
                            <p className="max-w-2xl text-neutral-600 dark:text-neutral-300">{store.description}</p>
                        </div>
                    )}
                </header>

                <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
                    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder={`Cari produk di ${store.name}…`}
                                defaultValue={filters.search}
                                className="pl-9"
                                onChange={(e) => applyFilters({ search: e.target.value })}
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Button
                                size="sm"
                                variant={filters.category === '' ? 'default' : 'outline'}
                                onClick={() => applyFilters({ category: '' })}
                            >
                                Semua
                            </Button>
                            {categories.map((category) => (
                                <Button
                                    key={category.id}
                                    size="sm"
                                    variant={filters.category === category.slug ? 'default' : 'outline'}
                                    onClick={() => applyFilters({ category: category.slug })}
                                >
                                    {category.name}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {products.data.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-black/15 px-6 py-16 text-center dark:border-white/15">
                            <Package className="size-10 text-neutral-400" />
                            <p className="font-medium">Belum ada produk</p>
                            <p className="text-sm text-neutral-500">
                                {filters.search || filters.category
                                    ? 'Tidak ada produk yang cocok dengan filter ini.'
                                    : 'Toko ini belum menambahkan produk apa pun.'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.data.map((product) => (
                                <Link
                                    key={product.id}
                                    href={storefrontProduct({ store: store.slug, product: product.slug })}
                                    className="group overflow-hidden rounded-xl border border-black/10 bg-white transition-shadow hover:shadow-md dark:border-white/10 dark:bg-neutral-900"
                                >
                                    <div className="aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                className="size-full object-cover transition-transform group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex size-full items-center justify-center text-neutral-400">
                                                <Package className="size-10" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        {product.category && (
                                            <p className="text-xs text-neutral-500">{product.category.name}</p>
                                        )}
                                        <h2 className="mt-1 font-medium group-hover:underline">{product.name}</h2>
                                        <p className="mt-2 font-semibold">{formatRupiah(product.price)}</p>
                                        <p className="mt-1 text-sm text-neutral-500">
                                            {product.stock > 0 ? `Stok ${product.stock}` : 'Stok habis'}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {products.last_page > 1 && (
                        <nav className="mt-8 flex flex-wrap justify-center gap-2">
                            {products.links.map((link, i) =>
                                link.url ? (
                                    <Button key={i} asChild size="sm" variant={link.active ? 'default' : 'outline'}>
                                        <Link href={link.url}>{link.label.replace(/&[^;]+;/g, '')}</Link>
                                    </Button>
                                ) : (
                                    <Button key={i} size="sm" variant="outline" disabled>
                                        {link.label.replace(/&[^;]+;/g, '')}
                                    </Button>
                                ),
                            )}
                        </nav>
                    )}
                </main>

                <footer className="border-t border-black/10 dark:border-white/10">
                    <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-neutral-500 lg:px-8">
                        © {new Date().getFullYear()} {store.name}
                        {store.address ? ` · ${store.address}` : ''}
                    </div>
                </footer>
            </div>
        </>
    );
}
