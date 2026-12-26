import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { create, show } from '@/routes/stores';
import type { Store } from '@/types';

export default function StoresIndex({ stores }: { stores: Store[] }) {
    return (
        <>
            <Head title="Toko Saya" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Toko Saya"
                        description="Semua toko milikmu"
                    />
                    <Button asChild>
                        <Link href={create()}>
                            <Plus className="size-4" /> Buat Toko
                        </Link>
                    </Button>
                </div>

                {stores.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border">
                        Belum ada toko. Buat toko pertamamu untuk mulai
                        berjualan.
                    </p>
                ) : (
                    <ul className="divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        {stores.map((store) => (
                            <li
                                key={store.id}
                                className="flex items-center justify-between gap-4 px-5 py-4"
                            >
                                <div>
                                    <Link
                                        href={show(store)}
                                        className="font-medium hover:underline"
                                    >
                                        {store.name}
                                    </Link>
                                    <p className="text-sm text-muted-foreground">
                                        {store.domain} ·{' '}
                                        {store.products_count ?? 0} produk ·{' '}
                                        {store.categories_count ?? 0} kategori
                                    </p>
                                </div>
                                <span
                                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${store.is_active ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300' : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}`}
                                >
                                    {store.is_active ? 'Aktif' : 'Nonaktif'}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

StoresIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Toko Saya', href: '/stores' },
    ],
};
