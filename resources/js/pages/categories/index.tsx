import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { create, destroy, edit } from '@/routes/categories';
import type { Category, Store } from '@/types';

export default function CategoriesIndex({
    store,
    categories,
}: {
    store: Store;
    categories: Category[];
}) {
    function remove(category: Category) {
        if (
            confirm(
                `Hapus kategori "${category.name}"? Produk di dalamnya tidak ikut terhapus.`,
            )
        ) {
            router.delete(
                destroy({ store: store.slug, category: category.slug }).url,
            );
        }
    }

    return (
        <>
            <Head title={`Kategori ${store.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Kategori"
                        description={`Kategori untuk ${store.name}`}
                    />
                    <Button asChild>
                        <Link href={create(store)}>
                            <Plus className="size-4" /> Tambah Kategori
                        </Link>
                    </Button>
                </div>

                {categories.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        Belum ada kategori. Tambahkan kategori untuk
                        mengorganisir produkmu.
                    </p>
                ) : (
                    <ul className="divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        {categories.map((category) => (
                            <li
                                key={category.id}
                                className="flex items-center justify-between gap-4 px-5 py-4"
                            >
                                <div>
                                    <p className="font-medium">
                                        {category.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {category.products_count ?? 0} produk
                                        {category.description
                                            ? ` · ${category.description}`
                                            : ''}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <Button asChild size="sm" variant="outline">
                                        <Link
                                            href={edit({
                                                store: store.slug,
                                                category: category.slug,
                                            })}
                                        >
                                            <Pencil className="size-3.5" /> Edit
                                        </Link>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => remove(category)}
                                    >
                                        <Trash2 className="size-3.5" /> Hapus
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

CategoriesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Kategori', href: '/stores' },
    ],
};
