import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Clock,
    Grid2x2,
    MapPin,
    MessageCircle,
    Moon,
    PackageSearch,
    Phone,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
    Store as StoreIcon,
    Sun,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { show as storefrontShow } from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import { index as trackIndex } from '@/routes/storefront/track';
import type { Store } from '@/types';

export default function StorefrontLayout({
    store,
    cartCount = 0,
    title,
    searchValue = '',
    onSearchChange,
    children,
}: {
    store: Store;
    cartCount?: number;
    title?: string;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    children: React.ReactNode;
}) {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [localSearch, setLocalSearch] = useState(searchValue);

    const waNumber = store.phone ? store.phone.replace(/[^0-9]/g, '') : '';
    const waUrl = waNumber
        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo ${store.name}, saya ingin bertanya mengenai produk.`)}`
        : null;

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (onSearchChange) {
            onSearchChange(localSearch);

            return;
        }

        router.get(
            storefrontShow().url,
            { search: localSearch },
            { preserveState: true, preserveScroll: false },
        );
    }

    return (
        <>
            <Head title={title ? `${title} — ${store.name}` : store.name} />
            <div className="flex min-h-screen flex-col bg-white text-[#1F2937] selection:bg-[#0077FF] selection:text-white dark:bg-[#0F1115] dark:text-[#F3F4F6]">
                {/* Light Gray Top Utility Strip (matching screenshot) */}
                <div className="border-b border-[#EFEFEF] bg-[#F5F5F5] text-[#555555] dark:border-[#1E232E] dark:bg-[#14171F] dark:text-[#9CA3AF]">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
                        <div className="flex items-center gap-4">
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin className="size-3 text-[#0077FF]" />
                                <span className="truncate">
                                    {store.address ||
                                        'Pengiriman ke Seluruh Indonesia'}
                                </span>
                            </span>
                        </div>

                        <div className="flex items-center gap-4 font-medium">
                            <Link
                                href={trackIndex()}
                                className="inline-flex items-center gap-1 hover:text-[#0077FF]"
                            >
                                <PackageSearch className="size-3" />
                                Lacak Pesanan
                            </Link>
                            <span className="hidden items-center gap-1 sm:inline-flex">
                                <ShieldCheck className="size-3 text-[#0077FF]" />
                                100% Terjamin
                            </span>
                        </div>
                    </div>
                </div>

                {/* Main Sticky White Header + Sub-nav */}
                <header className="sticky top-0 z-40 border-b border-[#EFEFEF] bg-white dark:border-[#222733] dark:bg-[#171A21]">
                    <div className="mx-auto max-w-7xl px-4 pt-3 pb-2.5 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-center gap-3 md:flex-nowrap md:gap-5">
                            {/* Store Logo & Name */}
                            <Link
                                href={storefrontShow()}
                                className="flex shrink-0 items-center gap-2.5"
                            >
                                <span className="flex size-9 items-center justify-center rounded-xl bg-[#0077FF] text-white">
                                    <StoreIcon className="size-4" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block max-w-[160px] truncate text-base leading-tight font-extrabold tracking-tight text-[#0077FF] sm:max-w-[200px] sm:text-lg dark:text-[#60A5FA]">
                                        {store.name}
                                    </span>
                                    <span className="block max-w-[160px] truncate text-[10px] font-medium text-[#6B7280] sm:max-w-[200px] dark:text-[#9CA3AF]">
                                        Belanja Mudah &amp; Terjangkau
                                    </span>
                                </span>
                            </Link>

                            {/* Clean Soft-Border Search Input */}
                            <form
                                onSubmit={handleSearchSubmit}
                                className="order-3 flex w-full items-center overflow-hidden rounded-xl border border-[#E2E5EC] bg-[#F8F9FB] focus-within:border-[#0077FF] focus-within:bg-white md:order-2 md:flex-1 dark:border-[#2C3342] dark:bg-[#0F1115]"
                            >
                                <input
                                    type="search"
                                    value={localSearch}
                                    onChange={(e) => {
                                        setLocalSearch(e.target.value);
                                        if (onSearchChange) {
                                            onSearchChange(e.target.value);
                                        }
                                    }}
                                    placeholder={`Cari produk di ${store.name}...`}
                                    aria-label={`Cari produk di ${store.name}`}
                                    className="h-10 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-[#9CA3AF]"
                                />
                                <button
                                    type="submit"
                                    aria-label="Cari produk"
                                    className="flex h-10 items-center justify-center px-3.5 text-[#555555] transition-colors hover:text-[#0077FF] dark:text-[#9CA3AF]"
                                >
                                    <Search className="size-4" />
                                </button>
                            </form>

                            {/* Right Icon Actions */}
                            <nav className="order-2 ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:order-3 md:ml-0">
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
                                    className="rounded-xl text-[#4B5563] hover:bg-[#F3F4F6] dark:text-[#D1D5DB] dark:hover:bg-[#232834]"
                                >
                                    {resolvedAppearance === 'dark' ? (
                                        <Sun className="size-4" />
                                    ) : (
                                        <Moon className="size-4" />
                                    )}
                                </Button>

                                <Link
                                    href={trackIndex()}
                                    prefetch
                                    className="hidden flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F5F7FA] hover:text-[#0077FF] sm:flex dark:text-[#D1D5DB] dark:hover:bg-[#232834]"
                                >
                                    <PackageSearch className="size-4" />
                                    <span>Lacak</span>
                                </Link>

                                <Link
                                    href={cartIndex()}
                                    prefetch
                                    className="relative flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F5F7FA] hover:text-[#0077FF] dark:text-[#D1D5DB] dark:hover:bg-[#232834]"
                                >
                                    <span className="relative">
                                        <ShoppingCart className="size-4" />
                                        {cartCount > 0 && (
                                            <span className="absolute -top-2 -right-2.5 inline-flex min-w-4 items-center justify-center rounded-full border border-white bg-[#FF8633] px-1 font-mono text-[10px] leading-tight font-bold text-white tabular-nums dark:border-[#171A21]">
                                                {cartCount}
                                            </span>
                                        )}
                                    </span>
                                    <span>Keranjang</span>
                                </Link>
                            </nav>
                        </div>

                        {/* Sub-navigation bar matching screenshot */}
                        <div className="mt-2 hidden items-center gap-6 border-t border-[#F4F4F4] pt-2 text-xs font-semibold text-[#4B5563] md:flex dark:border-[#222733] dark:text-[#9CA3AF]">
                            <a
                                href="#kategori-populer"
                                className="inline-flex items-center gap-1.5 text-[#111827] hover:text-[#0077FF] dark:text-white"
                            >
                                <Grid2x2 className="size-3.5 text-[#0077FF]" />
                                Kategori
                            </a>
                            <a
                                href="#promo-pilihan"
                                className="inline-flex items-center gap-1 hover:text-[#0077FF]"
                            >
                                <Sparkles className="size-3.5 text-[#FF8633]" />
                                Flash Sale
                            </a>
                            <a
                                href="#katalog-produk"
                                className="hover:text-[#0077FF]"
                            >
                                Rekomendasi Untukmu
                            </a>
                            <a
                                href="#keunggulan-toko"
                                className="hover:text-[#0077FF]"
                            >
                                Keunggulan Toko
                            </a>
                        </div>
                    </div>
                </header>

                {flash?.success && (
                    <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {flash.success}
                        </div>
                    </div>
                )}

                <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8">
                    {children}
                </main>

                {/* Footer with Iconic Blue-Header Contact Center Card (matching Page 3 of PDF) */}
                <footer className="mt-12 border-t border-[#EFEFEF] bg-[#FAFAFA] dark:border-[#222733] dark:bg-[#14171F]">
                    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                        {/* Left Columns */}
                        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                            <div className="flex flex-col gap-2.5 text-xs">
                                <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                                    Layanan Pelanggan
                                </h3>
                                <Link
                                    href={trackIndex()}
                                    className="text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]"
                                >
                                    Lacak Pesanan
                                </Link>
                                <Link
                                    href={cartIndex()}
                                    className="text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]"
                                >
                                    Keranjang Belanja
                                </Link>
                                <a
                                    href="#katalog-produk"
                                    className="text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]"
                                >
                                    Semua Produk
                                </a>
                            </div>

                            <div className="flex flex-col gap-2.5 text-xs">
                                <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                                    Tentang {store.name}
                                </h3>
                                <p className="leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                                    {store.description ||
                                        `${store.name} menghadirkan produk pilihan berkualitas dengan harga terjangkau dan pengiriman cepat.`}
                                </p>
                            </div>

                            <div className="flex flex-col gap-2.5 text-xs">
                                <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                                    Metode &amp; Pengiriman
                                </h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        'Transfer Bank',
                                        'Kurir Reguler',
                                        'Pengiriman Instan',
                                        'Cek Resi',
                                    ].map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#4B5563] dark:border-[#2C3342] dark:bg-[#171A21] dark:text-[#D1D5DB]"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Iconic Contact Center Card */}
                        <div className="lg:col-span-4">
                            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:border-[#262B36] dark:bg-[#171A21]">
                                <div className="bg-[#0077FF] px-5 py-3 text-sm font-bold text-white">
                                    Contact Center
                                </div>
                                <div className="flex flex-col gap-3 p-5 text-xs">
                                    <div>
                                        <p className="font-bold text-[#0077FF] dark:text-[#60A5FA]">
                                            Pembelian Online
                                        </p>
                                        <p className="mt-1 inline-flex items-center gap-1.5 text-[#4B5563] dark:text-[#D1D5DB]">
                                            <Clock className="size-3.5 text-[#6B7280]" />
                                            Senin – Sabtu: 09:00 – 18:00 WIB
                                        </p>
                                    </div>

                                    {store.phone && (
                                        <div className="flex flex-col gap-1 border-t border-[#F0F0F0] pt-3 dark:border-[#222733]">
                                            <a
                                                href={`tel:${store.phone}`}
                                                className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#111827] hover:text-[#0077FF] dark:text-white"
                                            >
                                                <Phone className="size-3.5 text-[#0077FF]" />
                                                {store.phone}
                                            </a>
                                            {waUrl && (
                                                <a
                                                    href={waUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 font-semibold text-[#0077FF] hover:underline dark:text-[#60A5FA]"
                                                >
                                                    <MessageCircle className="size-3.5" />
                                                    Customer Service (WhatsApp)
                                                </a>
                                            )}
                                        </div>
                                    )}

                                    {store.address && (
                                        <div className="border-t border-[#F0F0F0] pt-3 text-[#6B7280] dark:border-[#222733] dark:text-[#9CA3AF]">
                                            <p className="font-semibold text-[#111827] dark:text-white">
                                                Lokasi Toko
                                            </p>
                                            <p className="mt-0.5">
                                                {store.address}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#EFEFEF] bg-white dark:border-[#222733] dark:bg-[#171A21]">
                        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[#6B7280] sm:px-6 lg:px-8 dark:text-[#9CA3AF]">
                            <span>
                                Copyright, {new Date().getFullYear()}{' '}
                                {store.name}. All rights reserved.
                            </span>
                            {waUrl && (
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0077FF] px-3.5 py-1.5 font-bold text-white hover:bg-[#005FCC]"
                                >
                                    <MessageCircle className="size-3.5" />
                                    Butuh bantuan? Hubungi kami
                                </a>
                            )}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
