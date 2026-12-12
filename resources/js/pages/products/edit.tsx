import { Head, router } from '@inertiajs/react';
import Heading from '@/components/heading';
import { ProductForm } from '@/components/toko-forms';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { destroy } from '@/routes/products';
import type { Category, Product, Store } from '@/types';

export default function EditProduct({
    store,
    product,
    categories,
}: {
    store: Store;
    product: Product;
    categories: Category[];
}) {
    function remove() {
        if (confirm(`Hapus produk "${product.name}"?`)) {
            router.delete(destroy({ store: store.slug, product: product.slug }).url);
        }
    }

    return (
        <>
            <Head title={`Edit ${product.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading title="Edit Produk" description={product.name} />
                <ProductForm store={store} product={product} categories={categories} />

                <div className="max-w-xl rounded-xl border border-destructive/40 p-5">
                    <h2 className="font-medium text-destructive">Hapus produk</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Produk ini akan dihapus permanen dari toko.
                    </p>
                    <Button variant="destructive" className="mt-4" onClick={remove}>
                        Hapus Produk
                    </Button>
                </div>
            </div>
        </>
    );
}

EditProduct.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Edit Produk', href: '/stores' },
    ],
};
