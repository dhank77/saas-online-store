import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Barang } from '@/components/spanduk/barang';
import { NamaLukis } from '@/components/spanduk/spanduk';
import { ThemeToggle } from '@/components/spanduk/theme-toggle';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props;

    return (
        <div className="grid min-h-svh grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-1">
            <aside className="relative flex flex-col justify-center overflow-hidden border-b-[12px] border-biru bg-kain px-6 py-7 text-tinta lg:border-r-[20px] lg:border-b-0 lg:px-10 lg:py-14">
                <Link
                    href={home()}
                    className="mx-auto block w-full max-w-56 -rotate-2 focus-visible:outline-biru lg:max-w-xl"
                >
                    <NamaLukis>{name || 'TokoOnline'}</NamaLukis>
                </Link>
                <p className="mt-8 hidden text-center text-2xl font-extrabold text-biru lg:block">
                    Buka toko di link sendiri
                </p>
                <div className="mt-12 hidden items-end justify-center gap-10 lg:flex">
                    <Barang jenis="bolu" className="w-1/4 -rotate-6" />
                    <Barang jenis="kopi-merah" className="w-1/4" />
                    <Barang jenis="kemeja" className="w-1/4 rotate-6" />
                </div>
            </aside>

            <main className="flex flex-col px-4 pb-14 sm:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Button asChild variant="ghost" className="-ml-3">
                        <Link href={home()}>
                            <ArrowLeft />
                            Beranda
                        </Link>
                    </Button>
                    <ThemeToggle />
                </div>
                <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 pt-4">
                    <div>
                        <h1 className="text-3xl leading-tight font-extrabold tracking-tight">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-2 text-base text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>
                    {children}
                </div>
            </main>
        </div>
    );
}
