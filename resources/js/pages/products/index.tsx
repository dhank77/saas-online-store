import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRupiah } from '@/lib/format';
import { dashboard } from '@/routes';
import { create, destroy, edit, index } from '@/routes/products';
import type { Paginated, Product, Store } from '@/types';

export default function ProductsIndex({
    store,
    products,
    filters,
}: {
    store: Store;
    products: Paginated<Product>;
    filters: { search: string };
}) {
    function remove(product: Product) {
        if (confirm(`Hapus produk "${product.name}"?`)) {
            router.delete(
                destroy({ store: store.slug, product: product.slug }).url,
            );
        }
    }

    function search(value: string) {
        router.get(
            index(store).url,
            { search: value },
            { preserveState: true, preserveScroll: true },
        );
    }

    return (
        <>
            <Head title={`Produk ${store.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Produk"
                        description={`Produk milik ${store.name} (${products.total})`}
                    />
                    <Button asChild>
                        <Link href={create(store)}>
                            <Plus className="size-4" /> Tambah Produk
                        </Link>
                    </Button>
                </div>

                <div className="relative max-w-sm">
                    <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Cari produk…"
                        defaultValue={filters.search}
                        className="pl-9"
                        onChange={(e) => search(e.target.value)}
                    />
                </div>

                {products.data.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        {filters.search
                            ? `Tidak ada produk yang cocok dengan "${filters.search}".`
                            : 'Belum ada produk. Tambahkan produk pertamamu.'}
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border">
                                        <th className="px-4 py-3 font-medium">
                                            Produk
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Kategori
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Harga
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Stok
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.data.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {product.image_url && (
                                                        <img
                                                            src={
                                                                product.image_url
                                                            }
                                                            alt=""
                                                            className="size-10 rounded-md object-cover"
                                                        />
                                                    )}
                                                    <span className="font-medium">
                                                        {product.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                {product.category?.name ?? '—'}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatRupiah(product.price)}
                                            </td>
                                            <td className="px-4 py-3">
                                                {product.stock}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${product.is_active ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300' : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}`}
                                                >
                                                    {product.is_active
                                                        ? 'Aktif'
                                                        : 'Nonaktif'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-2">
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="outline"
                                                    >
                                                        <Link
                                                            href={edit({
                                                                store: store.slug,
                                                                product:
                                                                    product.slug,
                                                            })}
                                                        >
                                                            <Pencil className="size-3.5" />{' '}
                                                            Edit
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            remove(product)
                                                        }
                                                    >
                                                        <Trash2 className="size-3.5" />{' '}
                                                        Hapus
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {products.last_page > 1 && (
                            <nav className="flex flex-wrap gap-2">
                                {products.links.map((link, i) => (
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

ProductsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Produk', href: '/stores' },
    ],
};
