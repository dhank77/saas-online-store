import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { StatusPill } from '@/components/status-pill';
import { Pagination } from '@/components/pagination';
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
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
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
                    <p className="rounded-lg border border-dashed border-input px-6 py-12 text-center text-sm text-muted-foreground">
                        {filters.search
                            ? `Tidak ada produk yang cocok dengan "${filters.search}".`
                            : 'Belum ada produk. Tambahkan produk pertamamu.'}
                    </p>
                ) : (
                    <>
                        <div className="overflow-x-auto rounded-lg border bg-card">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            Produk
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Kategori
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Harga
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Stok
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.data.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="border-b transition-colors last:border-0 hover:bg-muted/50"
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
                                                <StatusPill
                                                    status={
                                                        product.is_active
                                                            ? 'active'
                                                            : 'inactive'
                                                    }
                                                >
                                                    {product.is_active
                                                        ? 'Aktif'
                                                        : 'Nonaktif'}
                                                </StatusPill>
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
                            <Pagination links={products.links} />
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
