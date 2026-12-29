import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { ProductForm } from '@/components/toko-forms';
import { dashboard } from '@/routes';
import type { Category, Store } from '@/types';

export default function CreateProduct({
    store,
    categories,
}: {
    store: Store;
    categories: Category[];
}) {
    return (
        <>
            <Head title="Tambah Produk" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Tambah Produk"
                    description={`Untuk toko ${store.name}`}
                />
                <ProductForm store={store} categories={categories} />
            </div>
        </>
    );
}

CreateProduct.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Tambah Produk', href: '/stores' },
    ],
};
