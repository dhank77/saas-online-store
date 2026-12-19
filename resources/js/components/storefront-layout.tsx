import { Head, Link, usePage } from '@inertiajs/react';
import { PackageSearch, ShoppingCart, Store as StoreIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { show as storefrontShow } from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import { index as trackIndex } from '@/routes/storefront/track';
import type { Store } from '@/types';

export default function StorefrontLayout({
    store,
    cartCount = 0,
    title,
    children,
}: {
    store: Store;
    cartCount?: number;
    title?: string;
    children: React.ReactNode;
}) {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;

    return (
        <>
            <Head title={title ? `${title} — ${store.name}` : store.name} />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-neutral-950 dark:text-neutral-100">
                <header className="border-b border-black/10 dark:border-white/10">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 lg:px-8">
                        <Link href={storefrontShow()} className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-[#1b1b18] text-white dark:bg-white dark:text-[#1b1b18]">
                                <StoreIcon className="size-5" />
                            </span>
                            <span>
                                <span className="block text-lg leading-tight font-semibold">{store.name}</span>
                                <span className="block text-sm text-neutral-500 dark:text-neutral-400">
                                    {store.domain}
                                </span>
                            </span>
                        </Link>

                        <nav className="flex items-center gap-2">
                            <Button asChild variant="ghost" size="sm">
                                <Link href={trackIndex()}>
                                    <PackageSearch className="size-4" />
                                    <span className="hidden sm:inline">Lacak Pesanan</span>
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                                <Link href={cartIndex()}>
                                    <ShoppingCart className="size-4" />
                                    Keranjang
                                    {cartCount > 0 && (
                                        <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-[#1b1b18] px-1.5 text-xs font-semibold text-white dark:bg-white dark:text-[#1b1b18]">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            </Button>
                        </nav>
                    </div>
                </header>

                {flash?.success && (
                    <div className="mx-auto max-w-6xl px-4 pt-4 lg:px-8">
                        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                            {flash.success}
                        </div>
                    </div>
                )}

                <main className="mx-auto max-w-6xl px-4 py-6 lg:px-8">{children}</main>

                <footer className="border-t border-black/10 dark:border-white/10">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-neutral-500 lg:px-8">
                        <span>
                            © {new Date().getFullYear()} {store.name}
                            {store.address ? ` • ${store.address}` : ''}
                        </span>
                        {store.phone && (
                            <a href={`tel:${store.phone}`} className="hover:underline">
                                {store.phone}
                            </a>
                        )}
                    </div>
                </footer>
            </div>
        </>
    );
}
