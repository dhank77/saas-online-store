import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { ThemeToggle } from '@/components/spanduk/theme-toggle';
import { Button } from '@/components/ui/button';
import { dashboard, home, login, pricing, register } from '@/routes';

export type PublicLink = { label: string; href: string };

export function BrandMark() {
    const { name } = usePage().props;

    return (
        <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-kain text-biru">
                <AppLogoIcon className="size-6 fill-current" />
            </span>
            <span className="truncate text-lg font-extrabold tracking-tight">
                {name || 'TokoOnline'}
            </span>
        </span>
    );
}

export function PublicHeader({ links = [] }: { links?: PublicLink[] }) {
    const { auth } = usePage().props;
    const [open, setOpen] = useState(false);
    const linkClass =
        'rounded-md px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground';

    return (
        <header className="relative z-40 bg-background">
            <div className="mx-auto flex h-17 max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-8">
                <Link href={home()} className="min-w-0">
                    <BrandMark />
                </Link>

                <nav
                    aria-label="Menu utama"
                    className="hidden items-center lg:flex"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={linkClass}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link href={pricing()} className={linkClass}>
                        Harga
                    </Link>
                </nav>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <div className="hidden items-center gap-1 sm:flex">
                        {auth.user ? (
                            <Button asChild>
                                <Link href={dashboard()} prefetch>
                                    Buka Dashboard
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button asChild variant="ghost">
                                    <Link href={login()} prefetch>
                                        Masuk
                                    </Link>
                                </Button>
                                <Button asChild>
                                    <Link href={register()} prefetch>
                                        Buat Toko
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        aria-expanded={open}
                        aria-controls="menu-ponsel"
                        aria-label={open ? 'Tutup menu' : 'Buka menu'}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X /> : <Menu />}
                    </Button>
                </div>
            </div>

            {open && (
                <nav
                    id="menu-ponsel"
                    aria-label="Menu ponsel"
                    className="absolute inset-x-0 top-full flex flex-col border-y bg-card px-4 py-3 lg:hidden"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className={linkClass}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link href={pricing()} className={linkClass}>
                        Harga
                    </Link>
                    <div className="mt-3 grid gap-2 sm:hidden">
                        {auth.user ? (
                            <Button asChild size="lg">
                                <Link href={dashboard()}>Buka Dashboard</Link>
                            </Button>
                        ) : (
                            <>
                                <Button asChild size="lg">
                                    <Link href={register()}>Buat Toko</Link>
                                </Button>
                                <Button asChild size="lg" variant="outline">
                                    <Link href={login()}>Masuk</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </nav>
            )}
        </header>
    );
}

export function PublicFooter({ links = [] }: { links?: PublicLink[] }) {
    const { name } = usePage().props;

    return (
        <footer className="bg-biru-deep text-white">
            <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-x-10 gap-y-5 px-4 py-8 text-sm sm:px-8">
                <BrandMark />
                <nav
                    aria-label="Menu bawah"
                    className="flex flex-wrap gap-x-6 gap-y-2 font-semibold"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="py-1 underline-offset-4 hover:underline"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link
                        href={pricing()}
                        className="py-1 underline-offset-4 hover:underline"
                    >
                        Harga
                    </Link>
                </nav>
                <p>
                    © {new Date().getFullYear()} {name || 'TokoOnline'}
                </p>
            </div>
        </footer>
    );
}
