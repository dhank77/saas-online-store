import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { StoreForm } from '@/components/toko-forms';
import { dashboard } from '@/routes';

export default function CreateStore() {
    return (
        <>
            <Head title="Buat Toko" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Buat Toko Baru"
                    description="Slug toko dibuat otomatis dari nama toko."
                />
                <StoreForm />
            </div>
        </>
    );
}

CreateStore.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Buat Toko', href: '/stores/create' },
    ],
};
