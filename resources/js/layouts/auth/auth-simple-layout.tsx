import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const brandName = name || 'TokoOnline';

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    return (
        <div className="flex min-h-svh flex-col bg-[#F5EFE2] text-[#1A1815] selection:bg-[#D13B24] selection:text-[#FFF9EE] dark:bg-[#141210] dark:text-[#F5EFE2] dark:selection:bg-[#E5533B] dark:selection:text-[#141210]">
            {/* Top Bar matching Stempel & Label Kemasan */}
            <header className="border-b-2 border-dashed border-[#1A1815]/20 bg-[#F5EFE2] dark:border-[#F5EFE2]/20 dark:bg-[#141210]">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                    <Link href={home()} className="flex items-center gap-2.5">
                        <span className="flex size-8 -rotate-3 items-center justify-center rounded-md bg-[#D13B24] text-[#FFF9EE] dark:bg-[#E5533B] dark:text-[#141210]">
                            <AppLogoIcon className="size-4 fill-current" />
                        </span>
                        <span className="font-display text-base font-extrabold tracking-[-0.02em]">
                            {brandName}
                        </span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label={
                                resolvedAppearance === 'dark'
                                    ? 'Aktifkan mode terang'
                                    : 'Aktifkan mode gelap'
                            }
                            title={
                                resolvedAppearance === 'dark'
                                    ? 'Mode Terang'
                                    : 'Mode Gelap'
                            }
                            className="text-[#544D44] hover:bg-[#1A1815]/8 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/10 dark:hover:text-[#F5EFE2]"
                        >
                            {resolvedAppearance === 'dark' ? (
                                <Sun className="size-4" />
                            ) : (
                                <Moon className="size-4" />
                            )}
                        </Button>
                        <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className="font-semibold text-[#544D44] hover:bg-[#1A1815]/8 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/10 dark:hover:text-[#F5EFE2]"
                        >
                            <Link href={home()}>
                                <ArrowLeft className="size-4" />
                                Beranda
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Centered Label Sheet */}
            <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 md:py-14">
                <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#1A1815] bg-[#FFFDF7] dark:border-[#F5EFE2]/25 dark:bg-[#1C1916]">
                    {/* Cobalt Strip */}
                    <div className="flex items-center justify-between bg-[#1B4FD8] px-6 py-3 font-mono text-xs font-bold tracking-wide text-[#FFF9EE] uppercase dark:bg-[#173FA8]">
                        <span>{brandName}</span>
                        <span className="text-[#FDE047]">Akun Toko</span>
                    </div>

                    <div className="flex flex-col gap-6 p-6 sm:p-8">
                        <div className="flex flex-col gap-1.5 border-b-2 border-dashed border-[#1A1815]/15 pb-5 dark:border-[#F5EFE2]/15">
                            <h1 className="font-display text-2xl leading-tight font-extrabold tracking-[-0.025em]">
                                {title}
                            </h1>
                            {description && (
                                <p className="text-sm leading-relaxed text-[#544D44] dark:text-[#BDB5A9]">
                                    {description}
                                </p>
                            )}
                        </div>

                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
