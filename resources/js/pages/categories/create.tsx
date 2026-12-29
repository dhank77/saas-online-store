import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { CategoryForm } from '@/components/toko-forms';
import { dashboard } from '@/routes';
import type { Store } from '@/types';

export default function CreateCategory({ store }: { store: Store }) {
    return (
        <>
            <Head title="Tambah Kategori" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Tambah Kategori"
                    description={`Untuk toko ${store.name}`}
                />
                <CategoryForm store={store} />
            </div>
        </>
    );
}

CreateCategory.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Tambah Kategori', href: '/stores' },
    ],
};
