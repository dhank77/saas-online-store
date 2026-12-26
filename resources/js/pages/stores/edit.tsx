import { Head, router } from '@inertiajs/react';
import Heading from '@/components/heading';
import { StoreForm } from '@/components/toko-forms';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { destroy } from '@/routes/stores';
import type { Store } from '@/types';

export default function EditStore({ store }: { store: Store }) {
    function remove() {
        if (
            confirm(
                `Hapus toko "${store.name}"? Semua produk dan kategorinya ikut terhapus.`,
            )
        ) {
            router.delete(destroy(store).url);
        }
    }

    return (
        <>
            <Head title={`Edit ${store.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading title="Edit Toko" description={store.name} />
                <StoreForm store={store} />

                <div className="max-w-xl rounded-xl border border-destructive/40 p-5">
                    <h2 className="font-medium text-destructive">Hapus toko</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Toko, semua kategori, dan semua produk di dalamnya akan
                        dihapus permanen.
                    </p>
                    <Button
                        variant="destructive"
                        className="mt-4"
                        onClick={remove}
                    >
                        Hapus Toko
                    </Button>
                </div>
            </div>
        </>
    );
}

EditStore.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Edit Toko', href: '/stores' },
    ],
};
