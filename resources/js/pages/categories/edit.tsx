import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { CategoryForm } from '@/components/toko-forms';
import { dashboard } from '@/routes';
import type { Category, Store } from '@/types';

export default function EditCategory({
    store,
    category,
}: {
    store: Store;
    category: Category;
}) {
    return (
        <>
            <Head title={`Edit ${category.name}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading title="Edit Kategori" description={category.name} />
                <CategoryForm store={store} category={category} />
            </div>
        </>
    );
}

EditCategory.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Edit Kategori', href: '/stores' },
    ],
};
