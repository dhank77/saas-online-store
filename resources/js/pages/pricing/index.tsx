import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    Check,
    Clock,
    CreditCard,
    LayoutGrid,
    ShieldCheck,
    Store,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { dashboard, home, login, register } from '@/routes';
import type { BillingPlan } from '@/types';

export default function PricingIndex({
    plan,
    hasStore,
}: {
    plan: BillingPlan;
    hasStore: boolean;
}) {
    const { auth } = usePage<{ auth: { user: { id: number } | null } }>().props;
    const features = [
        'Etalase toko online dengan subdomain sendiri',
        'Kelola produk, kategori, foto, harga, dan stok',
        'Keranjang belanja dan checkout tamu tanpa akun',
        'Lacak pesanan untuk pembeli',
        'Notifikasi pesanan baru via email',
        'Pembayaran langganan otomatis lewat payment gateway',
    ];

    return (
        <>
            <Head title="Harga" />
            <div className="min-h-screen bg-[#FFF9EE] text-[#1A1815] dark:bg-[#12110F] dark:text-[#F5EFE2]">
                <header className="border-b border-[#1A1815]/10 dark:border-[#F5EFE2]/10">
                    <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                        <Link
                            href={home()}
                            className="flex items-center gap-2 font-bold"
                        >
                            <span className="flex size-9 items-center justify-center rounded-xl bg-[#1B4FD8] text-white">
                                <Store className="size-4" />
                            </span>
                            Tokosaas
                        </Link>
                        <nav className="flex items-center gap-2">
                            {auth.user ? (
                                <Button
                                    asChild
                                    className="rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]"
                                >
                                    <Link href={dashboard()} prefetch>
                                        Buka Dashboard{' '}
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        asChild
                                        variant="ghost"
                                        className="font-semibold"
                                    >
                                        <Link href={login()} prefetch>
                                            Masuk
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        className="rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]"
                                    >
                                        <Link href={register()} prefetch>
                                            Buat Toko Gratis{' '}
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1B4FD8]/20 bg-[#1B4FD8]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#1B4FD8] dark:text-[#8FB0FF]">
                            <CreditCard className="size-3.5" /> Paket Standar
                        </span>
                        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Satu harga sederhana untuk toko online Anda
                        </h1>
                        <p className="mt-3 text-base text-[#544D44] dark:text-[#BDB5A9]">
                            Coba gratis {plan.trial_days} hari, lalu lanjutkan
                            dengan {formatRupiah(plan.price)} per bulan. Tanpa
                            biaya tersembunyi.
                        </p>
                    </div>

                    <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-[1.1fr_0.9fr]">
                        <div className="rounded-2xl border border-[#1A1815]/10 bg-white p-7 shadow-sm dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]">
                            <div className="flex items-baseline gap-2">
                                <span className="font-display text-4xl font-extrabold">
                                    {formatRupiah(plan.price)}
                                </span>
                                <span className="text-sm text-[#6B6257] dark:text-[#BDB5A9]">
                                    / bulan
                                </span>
                            </div>
                            <p className="mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]">
                                {plan.product_name}. Masa aktif 1 bulan per
                                pembayaran.
                            </p>

                            <ul className="mt-6 space-y-3">
                                {features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-2.5 text-sm"
                                    >
                                        <Check className="mt-0.5 size-4 shrink-0 text-[#1B4FD8]" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-7">
                                {auth.user ? (
                                    <Button
                                        asChild
                                        className="w-full rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]"
                                    >
                                        <Link
                                            href={
                                                hasStore
                                                    ? dashboard()
                                                    : register()
                                            }
                                            prefetch
                                        >
                                            {hasStore
                                                ? 'Kelola Langganan di Dashboard'
                                                : 'Buat Toko Sekarang'}
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button
                                        asChild
                                        className="w-full rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]"
                                    >
                                        <Link href={register()} prefetch>
                                            Buat Toko Gratis{' '}
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]">
                                <div className="flex items-center gap-2 font-bold">
                                    <Clock className="size-4 text-[#1B4FD8]" />{' '}
                                    Trial {plan.trial_days} hari
                                </div>
                                <p className="mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]">
                                    Semua fitur paket Standar bisa dipakai
                                    gratis selama {plan.trial_days} hari sejak
                                    toko dibuat.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]">
                                <div className="flex items-center gap-2 font-bold">
                                    <BadgeCheck className="size-4 text-[#1B4FD8]" />{' '}
                                    Masa tenggang {plan.grace_days} hari
                                </div>
                                <p className="mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]">
                                    Jika belum sempat membayar, toko tetap bisa
                                    diakses selama {plan.grace_days} hari
                                    sebelum dinonaktifkan sementara. Data tetap
                                    aman.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]">
                                <div className="flex items-center gap-2 font-bold">
                                    <ShieldCheck className="size-4 text-[#1B4FD8]" />{' '}
                                    Pembayaran aman
                                </div>
                                <p className="mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]">
                                    Pembayaran diproses melalui halaman resmi
                                    iPaymu. Langganan aktif otomatis setelah
                                    pembayaran terverifikasi.
                                </p>
                            </div>
                        </div>
                    </div>

                    {auth.user && !hasStore && (
                        <div className="mx-auto mt-8 flex max-w-4xl items-center gap-3 rounded-xl border border-[#1B4FD8]/20 bg-[#1B4FD8]/8 px-4 py-3 text-sm">
                            <LayoutGrid className="size-4 text-[#1B4FD8]" />
                            Buat toko pertamamu dulu, lalu kelola langganan dari
                            dashboard.
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}
