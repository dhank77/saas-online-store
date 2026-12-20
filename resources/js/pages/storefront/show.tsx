import { Link, router } from '@inertiajs/react';
import {
    BadgePercent,
    ChevronLeft,
    ChevronRight,
    Flame,
    Gift,
    Grid2x2,
    Headphones,
    Megaphone,
    Package,
    PackageCheck,
    PackageSearch,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
    Tag,
    Truck,
    X,
    Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import MizanstoreTemplate from '@/components/storefront/mizanstore-template';
import SepatuTemplate from '@/components/storefront/sepatu-template';
import StorefrontLayout from '@/components/storefront-layout';
import { formatRupiah, formatWeightKilograms } from '@/lib/format';
import {
    product as storefrontProduct,
    show as storefrontShow,
} from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import { index as trackIndex } from '@/routes/storefront/track';
import type { Category, Paginated, Product, Store } from '@/types';

const HERO_SLIDES = [
    {
        badge: 'PROMO SPESIAL',
        title: 'Belanja Produk Pilihan Lebih Hemat Mulai Rp10RB-an',
        subtitle:
            'Katalog lengkap langsung dari etalase resmi, harga transparan, dan siap kirim setiap hari.',
        cta: 'Cek Sekarang',
        bg: 'from-[#E85D4A] via-[#DF4B3F] to-[#B91C1C]',
        ctaBg: 'bg-[#0077FF] text-white hover:bg-[#005FCC]',
    },
    {
        badge: 'KOLEKSI TERBARU',
        title: 'Produk Baru Siap Kirim untuk Kebutuhan Harian Anda',
        subtitle:
            'Temukan rilisan terbaru dan item favorit pelanggan dengan stok terbarui secara langsung.',
        cta: 'Lihat Katalog',
        bg: 'from-[#0077FF] via-[#005FCC] to-[#003F91]',
        ctaBg: 'bg-[#FFC713] text-[#111827] hover:bg-[#F5BC00]',
    },
    {
        badge: 'PAKET HEMAT',
        title: 'Pesan Mudah, Lacak Pesanan Langsung dari HP',
        subtitle:
            'Checkout praktis tanpa ribet dan pantau status pengiriman kapan saja.',
        cta: 'Belanja Sekarang',
        bg: 'from-[#FF8633] via-[#EB5400] to-[#C2410C]',
        ctaBg: 'bg-white text-[#C2410C] hover:bg-[#FFF7ED]',
    },
];

const DUMMY_PROMO_PRODUCTS = [
    {
        id: 'demo-1',
        name: 'Produk Unggulan #1 (Contoh Etalase)',
        category: 'Terlaris',
        price: 89000,
        originalPrice: 125000,
        discount: '29%',
        stock: 18,
        swatch: 'from-[#DBEAFE] to-[#BFDBFE] text-[#1E40AF]',
    },
    {
        id: 'demo-2',
        name: 'Paket Hemat Favorit (Contoh Etalase)',
        category: 'Bundling',
        price: 145000,
        originalPrice: 199000,
        discount: '27%',
        stock: 12,
        swatch: 'from-[#FFEDD5] to-[#FED7AA] text-[#9A3412]',
    },
    {
        id: 'demo-3',
        name: 'Koleksi Terbaru Edisi Spesial (Contoh)',
        category: 'Terbaru',
        price: 65000,
        originalPrice: 85000,
        discount: '24%',
        stock: 25,
        swatch: 'from-[#DCFCE7] to-[#BBF7D0] text-[#166534]',
    },
    {
        id: 'demo-4',
        name: 'Aksesoris Harian Praktis (Contoh)',
        category: 'Harian',
        price: 49000,
        originalPrice: 69000,
        discount: '29%',
        stock: 31,
        swatch: 'from-[#FEF3C7] to-[#FDE68A] text-[#92400E]',
    },
    {
        id: 'demo-5',
        name: 'Set Kado & Hampers Pilihan (Contoh)',
        category: 'Hampers',
        price: 195000,
        originalPrice: 245000,
        discount: '20%',
        stock: 9,
        swatch: 'from-[#FCE7F3] to-[#FBCFE8] text-[#9D174D]',
    },
    {
        id: 'demo-6',
        name: 'Item Favorit Pelanggan (Contoh)',
        category: 'Favorit',
        price: 72000,
        originalPrice: 95000,
        discount: '24%',
        stock: 15,
        swatch: 'from-[#EDE9FE] to-[#DDD6FE] text-[#5B21B6]',
    },
];

const DUMMY_CATEGORIES = [
    { name: 'Terlaris', count: 12, color: 'bg-[#E6F1FF] text-[#0077FF]' },
    { name: 'Produk Baru', count: 8, color: 'bg-[#FFF0E5] text-[#EB5400]' },
    { name: 'Paket Hemat', count: 6, color: 'bg-[#FEF9C3] text-[#A16207]' },
    {
        name: 'Kebutuhan Harian',
        count: 14,
        color: 'bg-[#DCFCE7] text-[#15803D]',
    },
    { name: 'Hampers & Kado', count: 5, color: 'bg-[#FCE7F3] text-[#BE185D]' },
    { name: 'Aksesoris', count: 9, color: 'bg-[#EDE9FE] text-[#6D28D9]' },
    { name: 'Perlengkapan', count: 7, color: 'bg-[#E0F2FE] text-[#0369A1]' },
    { name: 'Rekomendasi', count: 10, color: 'bg-[#FEE2E2] text-[#B91C1C]' },
];

const VALUE_PILLARS = [
    {
        icon: PackageCheck,
        title: 'Produk Terlengkap',
        desc: 'Produk lengkap dan pilihan terbaik untuk Anda.',
        color: 'bg-[#E6F1FF] text-[#0077FF] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]',
    },
    {
        icon: Truck,
        title: 'Pengiriman Tercepat',
        desc: 'Pesanan diproses cepat & dikemas aman.',
        color: 'bg-[#FFF0E5] text-[#EB5400] dark:bg-[#FF8633]/20 dark:text-[#FF9E5E]',
    },
    {
        icon: ShieldCheck,
        title: 'Produk Terjamin',
        desc: 'Etalase resmi dengan stok selalu terpantau.',
        color: 'bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-400',
    },
    {
        icon: Tag,
        title: 'Harga Termurah',
        desc: 'Harga jujur, terjangkau langsung dari toko.',
        color: 'bg-[#FEF9C3] text-[#A16207] dark:bg-amber-500/20 dark:text-amber-300',
    },
    {
        icon: Headphones,
        title: 'Layanan Ramah',
        desc: 'Siap bantu pertanyaan langsung via WhatsApp.',
        color: 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-violet-500/20 dark:text-violet-300',
    },
];

function formatCountdown(totalSeconds: number): {
    hours: string;
    minutes: string;
    seconds: string;
} {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return {
        hours: String(hrs).padStart(2, '0'),
        minutes: String(mins).padStart(2, '0'),
        seconds: String(secs).padStart(2, '0'),
    };
}

type StorefrontShowProps = {
    store: Store;
    products: Paginated<Product>;
    categories: Category[];
    filters: { search: string; category: string };
    cartCount: number;
};

export default function StorefrontShow(props: StorefrontShowProps) {
    if (props.store.template === 'sepatu') {
        return <SepatuTemplate {...props} />;
    }

    if (props.store.template === 'mizanstore') {
        return <MizanstoreTemplate {...props} />;
    }

    return <DefaultStorefrontTemplate {...props} />;
}

function DefaultStorefrontTemplate({
    store,
    products,
    categories,
    filters,
    cartCount,
}: StorefrontShowProps) {
    const [activeSlide, setActiveSlide] = useState(0);
    const [countdownSeconds, setCountdownSeconds] = useState(
        2 * 3600 + 25 * 60 + 29,
    );

    useEffect(() => {
        const timer = window.setInterval(() => {
            setCountdownSeconds((prev) =>
                prev > 0 ? prev - 1 : 2 * 3600 + 25 * 60,
            );
        }, 1000);

        return () => window.clearInterval(timer);
    }, []);

    function applyFilters(next: { search?: string; category?: string }) {
        router.get(
            storefrontShow().url,
            {
                search: next.search ?? filters.search,
                category: next.category ?? filters.category,
            },
            { preserveState: true, preserveScroll: true },
        );
    }

    const hasActiveFilter = filters.search !== '' || filters.category !== '';
    const slide = HERO_SLIDES[activeSlide];
    const clock = formatCountdown(countdownSeconds);
    const promoProducts = products.data.slice(0, 6);
    const waNumber = store.phone ? store.phone.replace(/[^0-9]/g, '') : '';
    const waUrl = waNumber
        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo ${store.name}, saya ingin bertanya mengenai produk.`)}`
        : null;

    return (
        <StorefrontLayout
            store={store}
            cartCount={cartCount}
            searchValue={filters.search}
            onSearchChange={(value) => applyFilters({ search: value })}
        >
            <div className="flex flex-col gap-7">
                {/* 1. Hero Bento Grid (Exact JakartaNotebook Layout: 8-col Main + Right 2-Top + 1-Bottom) */}
                {!hasActiveFilter && (
                    <section className="grid gap-3 lg:grid-cols-12">
                        {/* Left 8-col Main Carousel */}
                        <div
                            className={`relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white sm:min-h-[300px] sm:p-8 lg:col-span-8 ${slide.bg}`}
                        >
                            <div className="relative z-10 flex flex-col gap-2.5">
                                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-[11px] font-extrabold tracking-wide">
                                    <Sparkles className="size-3.5 text-[#FFC713]" />
                                    {slide.badge} · {store.name.toUpperCase()}
                                </span>
                                <h1 className="max-w-lg font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                                    {slide.title}
                                </h1>
                                <p className="max-w-md text-xs leading-relaxed text-white/90 sm:text-sm">
                                    {slide.subtitle}
                                </p>
                            </div>

                            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4">
                                <a
                                    href="#katalog-produk"
                                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold transition-colors sm:text-sm ${slide.ctaBg}`}
                                >
                                    {slide.cta}
                                    <ChevronRight className="size-4" />
                                </a>

                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1.5">
                                        {HERO_SLIDES.map((item, idx) => (
                                            <button
                                                key={item.badge}
                                                type="button"
                                                aria-label={`Banner promo ${idx + 1}`}
                                                onClick={() =>
                                                    setActiveSlide(idx)
                                                }
                                                className={`h-2 rounded-full transition-all ${
                                                    activeSlide === idx
                                                        ? 'w-5 bg-white'
                                                        : 'w-2 bg-white/45 hover:bg-white/75'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        aria-label="Banner sebelumnya"
                                        onClick={() =>
                                            setActiveSlide((prev) =>
                                                prev === 0
                                                    ? HERO_SLIDES.length - 1
                                                    : prev - 1,
                                            )
                                        }
                                        className="ml-1 flex size-7 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/40"
                                    >
                                        <ChevronLeft className="size-4" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Banner berikutnya"
                                        onClick={() =>
                                            setActiveSlide(
                                                (prev) =>
                                                    (prev + 1) %
                                                    HERO_SLIDES.length,
                                            )
                                        }
                                        className="flex size-7 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/40"
                                    >
                                        <ChevronRight className="size-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right 4-col: 2 Side-by-Side Square Tiles + 1 Wide Bottom Banner */}
                        <div className="grid gap-3 lg:col-span-4">
                            <div className="grid grid-cols-2 gap-3">
                                <a
                                    href="#promo-pilihan"
                                    className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FACC15] to-[#EAB308] p-4 text-[#111827] transition-transform hover:scale-[1.01]"
                                >
                                    <span className="text-[11px] font-extrabold uppercase opacity-80">
                                        Best Seller
                                    </span>
                                    <div className="mt-3">
                                        <p className="font-display text-sm leading-tight font-extrabold">
                                            Produk Terlaris
                                        </p>
                                        <p className="mt-1 inline-block rounded-full bg-[#111827] px-2 py-0.5 text-[10px] font-bold text-white">
                                            Cek Sekarang
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href="#promo-pilihan"
                                    className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FF8633] to-[#EA580C] p-4 text-white transition-transform hover:scale-[1.01]"
                                >
                                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase">
                                        <BadgePercent className="size-3.5" />
                                        Diskon
                                    </span>
                                    <div className="mt-3">
                                        <p className="font-display text-sm leading-tight font-extrabold">
                                            Hemat s/d 30%
                                        </p>
                                        <p className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#EA580C]">
                                            Promo Hari Ini
                                        </p>
                                    </div>
                                </a>
                            </div>

                            <a
                                href="#katalog-produk"
                                className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#1D4ED8] to-[#0077FF] p-4 text-white transition-transform hover:scale-[1.01]"
                            >
                                <div>
                                    <span className="inline-block rounded bg-[#FFC713] px-2 py-0.5 text-[10px] font-extrabold text-[#111827]">
                                        PAKET BUNDLING
                                    </span>
                                    <p className="mt-1.5 font-display text-base leading-tight font-extrabold">
                                        Belanja Lebih Hemat Sekaligus
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-white/85">
                                        Gabung beberapa produk dalam 1 ongkir.
                                    </p>
                                </div>
                                <Gift className="size-9 shrink-0 text-[#FFC713]" />
                            </a>
                        </div>
                    </section>
                )}

                {/* 2. Slim Centered Announcement Strip (matching Page 1 of PDF) */}
                <section className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#D7E6FF] bg-[#EEF5FF] px-4 py-2.5 text-center text-xs text-[#1E3A8A] dark:border-[#1E3A8A] dark:bg-[#0077FF]/15 dark:text-[#BFDBFE]">
                    <Megaphone className="size-3.5 shrink-0 text-[#0077FF] dark:text-[#60A5FA]" />
                    <span>
                        {store.description
                            ? store.description
                            : `PENGUMUMAN: Selamat datang di etalase resmi ${store.name}. Untuk bantuan pesanan, hubungi kami langsung.`}
                    </span>
                    {waUrl && (
                        <a
                            href={waUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[#0077FF] underline underline-offset-2 dark:text-[#60A5FA]"
                        >
                            Klik di Sini
                        </a>
                    )}
                </section>

                {/* 3. Quick Menu Circular Icon Row (#SudahPastiMurahnya style) */}
                {!hasActiveFilter && (
                    <section>
                        <h2 className="mb-3 font-display text-base font-extrabold tracking-tight text-[#111827] dark:text-white">
                            Jelajah Cepat {store.name}
                        </h2>
                        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
                            {[
                                {
                                    label: 'Flash Sale',
                                    icon: Flame,
                                    href: '#promo-pilihan',
                                    color: 'bg-[#FFF0E5] text-[#EB5400] dark:bg-[#FF8633]/20 dark:text-[#FF9E5E]',
                                },
                                {
                                    label: 'Produk Baru',
                                    icon: Sparkles,
                                    href: '#katalog-produk',
                                    color: 'bg-[#E6F1FF] text-[#0077FF] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]',
                                },
                                {
                                    label: 'Kategori',
                                    icon: Grid2x2,
                                    href: '#kategori-populer',
                                    color: 'bg-[#EDE9FE] text-[#6D28D9] dark:bg-violet-500/20 dark:text-violet-300',
                                },
                                {
                                    label: 'Stok Ready',
                                    icon: PackageCheck,
                                    href: '#katalog-produk',
                                    color: 'bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-500/20 dark:text-emerald-400',
                                },
                                {
                                    label: 'Paket Hemat',
                                    icon: Gift,
                                    href: '#katalog-produk',
                                    color: 'bg-[#FCE7F3] text-[#BE185D] dark:bg-pink-500/20 dark:text-pink-300',
                                },
                                {
                                    label: 'Keunggulan',
                                    icon: ShieldCheck,
                                    href: '#keunggulan-toko',
                                    color: 'bg-[#FEF9C3] text-[#A16207] dark:bg-amber-500/20 dark:text-amber-300',
                                },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="group flex flex-col items-center gap-2 text-center"
                                    >
                                        <span
                                            className={`flex size-12 items-center justify-center rounded-full transition-transform group-hover:scale-105 ${item.color}`}
                                        >
                                            <Icon className="size-5" />
                                        </span>
                                        <span className="text-[11px] font-semibold text-[#374151] group-hover:text-[#0077FF] dark:text-[#D1D5DB]">
                                            {item.label}
                                        </span>
                                    </a>
                                );
                            })}

                            <Link
                                href={trackIndex()}
                                className="group flex flex-col items-center gap-2 text-center"
                            >
                                <span className="flex size-12 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7] transition-transform group-hover:scale-105 dark:bg-sky-500/20 dark:text-sky-300">
                                    <PackageSearch className="size-5" />
                                </span>
                                <span className="text-[11px] font-semibold text-[#374151] group-hover:text-[#0077FF] dark:text-[#D1D5DB]">
                                    Lacak Order
                                </span>
                            </Link>

                            <Link
                                href={cartIndex()}
                                className="group flex flex-col items-center gap-2 text-center"
                            >
                                <span className="flex size-12 items-center justify-center rounded-full bg-[#FFEDD5] text-[#EA580C] transition-transform group-hover:scale-105 dark:bg-orange-500/20 dark:text-orange-300">
                                    <ShoppingCart className="size-5" />
                                </span>
                                <span className="text-[11px] font-semibold text-[#374151] group-hover:text-[#0077FF] dark:text-[#D1D5DB]">
                                    Keranjang
                                </span>
                            </Link>
                        </div>
                    </section>
                )}

                {/* 4. Flash Sale Section (Clean White + Orange Title + Red Countdown Boxes matching Page 1 of PDF) */}
                {!hasActiveFilter && (
                    <section id="promo-pilihan" className="scroll-mt-24">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Zap className="size-5 fill-[#FF8633] text-[#FF8633]" />
                                <h2 className="font-display text-lg font-extrabold tracking-tight text-[#FF8633]">
                                    Flash Sale
                                </h2>
                                <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                                    Pilihan {store.name}
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs">
                                <span className="text-[#6B7280] dark:text-[#9CA3AF]">
                                    Berakhir dalam
                                </span>
                                <span className="rounded bg-[#EF4444] px-1.5 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                                    {clock.hours}
                                </span>
                                <span className="font-bold text-[#EF4444]">
                                    :
                                </span>
                                <span className="rounded bg-[#EF4444] px-1.5 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                                    {clock.minutes}
                                </span>
                                <span className="font-bold text-[#EF4444]">
                                    :
                                </span>
                                <span className="rounded bg-[#EF4444] px-1.5 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                                    {clock.seconds}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                            {promoProducts.length > 0
                                ? promoProducts.map((product) => (
                                      <Link
                                          key={product.id}
                                          href={storefrontProduct(product.slug)}
                                          prefetch
                                          className="group flex flex-col overflow-hidden rounded-xl border border-[#EFEFEF] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:border-[#0077FF]/45 hover:shadow-md dark:border-[#262B36] dark:bg-[#171A21]"
                                      >
                                          <div className="relative aspect-square overflow-hidden bg-[#F5F5F5] dark:bg-[#1E232E]">
                                              {product.image_url ? (
                                                  <img
                                                      src={product.image_url}
                                                      alt={product.name}
                                                      loading="lazy"
                                                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                  />
                                              ) : (
                                                  <div className="flex size-full items-center justify-center text-[#9CA3AF]">
                                                      <Package className="size-8" />
                                                  </div>
                                              )}
                                          </div>
                                          <div className="flex flex-1 flex-col justify-between gap-1.5 p-2.5">
                                              <h3 className="line-clamp-2 text-xs leading-snug font-medium text-[#1F2937] group-hover:text-[#0077FF] dark:text-[#F3F4F6]">
                                                  {product.name}
                                              </h3>
                                              <div>
                                                  <p className="font-mono text-sm font-extrabold text-[#EF4444] tabular-nums dark:text-[#F87171]">
                                                      {formatRupiah(
                                                          product.price,
                                                      )}
                                                  </p>
                                                  <p className="mt-0.5 text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                                                      {product.stock > 0
                                                          ? `Stok ${product.stock}`
                                                          : 'Stok habis'}
                                                  </p>
                                              </div>
                                          </div>
                                      </Link>
                                  ))
                                : DUMMY_PROMO_PRODUCTS.map((item) => (
                                      <a
                                          key={item.id}
                                          href="#katalog-produk"
                                          className="group flex flex-col overflow-hidden rounded-xl border border-[#EFEFEF] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:border-[#0077FF]/45 hover:shadow-md dark:border-[#262B36] dark:bg-[#171A21]"
                                      >
                                          <div
                                              className={`relative flex aspect-square items-center justify-center bg-gradient-to-br p-4 ${item.swatch}`}
                                          >
                                              <Package className="size-9 opacity-65" />
                                              <span className="absolute right-2 bottom-2 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-[#111827]">
                                                  Contoh
                                              </span>
                                          </div>
                                          <div className="flex flex-1 flex-col justify-between gap-1.5 p-2.5">
                                              <h3 className="line-clamp-2 text-xs leading-snug font-medium text-[#1F2937] dark:text-[#F3F4F6]">
                                                  {item.name}
                                              </h3>
                                              <div>
                                                  <div className="flex items-center gap-1.5">
                                                      <span className="font-mono text-sm font-extrabold text-[#EF4444] tabular-nums dark:text-[#F87171]">
                                                          {formatRupiah(
                                                              item.price,
                                                          )}
                                                      </span>
                                                      <span className="rounded bg-[#FEE2E2] px-1 py-0.5 text-[10px] font-bold text-[#DC2626] dark:bg-red-500/20 dark:text-red-300">
                                                          -{item.discount}
                                                      </span>
                                                  </div>
                                                  <p className="font-mono text-[11px] text-[#9CA3AF] tabular-nums line-through">
                                                      {formatRupiah(
                                                          item.originalPrice,
                                                      )}
                                                  </p>
                                              </div>
                                          </div>
                                      </a>
                                  ))}
                        </div>
                    </section>
                )}

                {/* 5. Mid-Page Long Promotional Banner (matching "BRAND DAY" royal blue strip on Page 1 of PDF) */}
                {!hasActiveFilter && (
                    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0F2C67] via-[#1B4FD8] to-[#0077FF] px-6 py-5 text-white">
                        <div className="flex flex-wrap items-center gap-4">
                            <span className="rounded-lg bg-white px-3.5 py-1.5 font-display text-sm font-black tracking-tight text-[#0F2C67]">
                                OFFICIAL STORE
                            </span>
                            <div>
                                <p className="text-xs font-medium text-white/85">
                                    Koleksi Pilihan {store.name}
                                </p>
                                <p className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                                    Belanja Langsung, Stok Selalu Terbaru
                                </p>
                            </div>
                        </div>
                        <a
                            href="#katalog-produk"
                            className="rounded-xl border border-white/40 bg-white/15 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#0F2C67] sm:text-sm"
                        >
                            Cek Sekarang
                        </a>
                    </section>
                )}

                {/* 6. Kategori Populer (Horizontal Square Tiles matching Page 1 of PDF) */}
                {!hasActiveFilter && (
                    <section id="kategori-populer" className="scroll-mt-24">
                        <h2 className="mb-3 font-display text-base font-extrabold tracking-tight text-[#111827] dark:text-white">
                            Kategori Populer
                        </h2>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                            {categories.length > 0
                                ? categories.slice(0, 8).map((category) => (
                                      <button
                                          key={category.id}
                                          type="button"
                                          onClick={() =>
                                              applyFilters({
                                                  category: category.slug,
                                              })
                                          }
                                          className="flex flex-col items-center gap-2 rounded-xl border border-[#EFEFEF] bg-white p-3 text-center transition-all hover:border-[#0077FF] hover:shadow-xs dark:border-[#262B36] dark:bg-[#171A21]"
                                      >
                                          <span className="flex size-11 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#0077FF] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]">
                                              <Tag className="size-5" />
                                          </span>
                                          <span className="line-clamp-1 text-xs font-semibold text-[#1F2937] dark:text-[#F3F4F6]">
                                              {category.name}
                                          </span>
                                          <span className="font-mono text-[10px] text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                                              {category.products_count ?? 0}{' '}
                                              produk
                                          </span>
                                      </button>
                                  ))
                                : DUMMY_CATEGORIES.map((cat) => (
                                      <a
                                          key={cat.name}
                                          href="#katalog-produk"
                                          className="flex flex-col items-center gap-2 rounded-xl border border-[#EFEFEF] bg-white p-3 text-center transition-all hover:border-[#0077FF] hover:shadow-xs dark:border-[#262B36] dark:bg-[#171A21]"
                                      >
                                          <span
                                              className={`flex size-11 items-center justify-center rounded-xl ${cat.color}`}
                                          >
                                              <Tag className="size-5" />
                                          </span>
                                          <span className="line-clamp-1 text-xs font-semibold text-[#1F2937] dark:text-[#F3F4F6]">
                                              {cat.name}
                                          </span>
                                          <span className="font-mono text-[10px] text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                                              Contoh · {cat.count}
                                          </span>
                                      </a>
                                  ))}
                        </div>
                    </section>
                )}

                {/* 7. Rekomendasi Untukmu — Real Store Product Catalog (matching Page 2 dense grid) */}
                <section id="katalog-produk" className="scroll-mt-24">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <Sparkles className="size-4 text-[#0077FF]" />
                            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#111827] dark:text-white">
                                {filters.search
                                    ? `Hasil pencarian “${filters.search}”`
                                    : 'Rekomendasi Untukmu'}
                            </h2>
                            <span className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                                ({products.total} produk)
                            </span>
                        </div>

                        {hasActiveFilter && (
                            <button
                                type="button"
                                onClick={() =>
                                    applyFilters({ search: '', category: '' })
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-[#0077FF]/30 bg-[#E6F1FF] px-3 py-1 text-xs font-bold text-[#0077FF] hover:bg-[#CCE4FF] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]"
                            >
                                <X className="size-3.5" />
                                Reset Filter
                            </button>
                        )}
                    </div>

                    {/* Category Filter Chips */}
                    {categories.length > 0 && (
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => applyFilters({ category: '' })}
                                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    filters.category === ''
                                        ? 'border-[#0077FF] bg-[#E6F1FF] text-[#0077FF] dark:border-[#3B82F6] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]'
                                        : 'border-[#DDDDDD] bg-white text-[#374151] hover:bg-[#FAFAFA] dark:border-[#2E3442] dark:bg-[#171A21] dark:text-[#D1D5DB]'
                                }`}
                            >
                                Semua
                            </button>
                            {categories.map((category) => {
                                const isActive =
                                    filters.category === category.slug;
                                return (
                                    <button
                                        key={category.id}
                                        type="button"
                                        onClick={() =>
                                            applyFilters({
                                                category: category.slug,
                                            })
                                        }
                                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                            isActive
                                                ? 'border-[#0077FF] bg-[#E6F1FF] text-[#0077FF] dark:border-[#3B82F6] dark:bg-[#0077FF]/20 dark:text-[#60A5FA]'
                                                : 'border-[#DDDDDD] bg-white text-[#374151] hover:bg-[#FAFAFA] dark:border-[#2E3442] dark:bg-[#171A21] dark:text-[#D1D5DB]'
                                        }`}
                                    >
                                        {category.name}
                                        {typeof category.products_count ===
                                            'number' && (
                                            <span className="ml-1 font-mono text-[11px] opacity-70">
                                                ({category.products_count})
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Dense 2/3/4/6-Column Product Grid */}
                    {products.data.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-[#D1D5DB] bg-[#FAFAFA] px-6 py-16 text-center dark:border-[#2E3442] dark:bg-[#171A21]">
                            <Package className="size-10 text-[#9CA3AF]" />
                            <p className="font-display text-base font-bold">
                                {hasActiveFilter
                                    ? 'Produk tidak ditemukan'
                                    : 'Belum ada produk'}
                            </p>
                            <p className="max-w-sm text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                                {hasActiveFilter
                                    ? 'Coba kata kunci lain atau klik Reset Filter untuk melihat semua produk.'
                                    : 'Toko ini belum menambahkan produk apa pun ke katalog.'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {products.data.map((product) => {
                                const outOfStock = product.stock <= 0;
                                return (
                                    <Link
                                        key={product.id}
                                        href={storefrontProduct(product.slug)}
                                        prefetch
                                        className="group flex flex-col overflow-hidden rounded-xl border border-[#EFEFEF] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:border-[#0077FF]/45 hover:shadow-md dark:border-[#262B36] dark:bg-[#171A21]"
                                    >
                                        <div className="relative aspect-square overflow-hidden bg-[#F5F5F5] dark:bg-[#1E232E]">
                                            {product.image_url ? (
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className={`size-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                                        outOfStock
                                                            ? 'opacity-55 grayscale-[30%]'
                                                            : ''
                                                    }`}
                                                />
                                            ) : (
                                                <div className="flex size-full items-center justify-center text-[#9CA3AF]">
                                                    <Package className="size-9" />
                                                </div>
                                            )}

                                            {outOfStock ? (
                                                <span className="absolute top-2 left-2 rounded bg-[#111827]/80 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                                    Habis
                                                </span>
                                            ) : (
                                                product.stock <= 5 && (
                                                    <span className="absolute top-2 left-2 rounded bg-[#0077FF] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                                        Stok Terbatas
                                                    </span>
                                                )
                                            )}
                                        </div>

                                        <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
                                            <div>
                                                <h3 className="line-clamp-2 text-xs leading-snug font-medium text-[#1F2937] group-hover:text-[#0077FF] dark:text-[#F3F4F6]">
                                                    {product.name}
                                                </h3>
                                                {product.category && (
                                                    <p className="mt-1 truncate text-[10px] text-[#6B7280] dark:text-[#9CA3AF]">
                                                        {product.category.name}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="border-t border-[#F4F4F4] pt-2 dark:border-[#222733]">
                                                <p className="font-mono text-sm font-extrabold text-[#EF4444] tabular-nums dark:text-[#F87171]">
                                                    {formatRupiah(
                                                        product.price,
                                                    )}
                                                </p>
                                                <p className="mt-0.5 font-mono text-[10px] text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                                                    {outOfStock
                                                        ? 'Stok habis'
                                                        : `Tersedia ${product.stock}`}
                                                    {product.weight_grams > 0
                                                        ? ` · ${formatWeightKilograms(product.weight_grams)} kg`
                                                        : ''}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {/* Centered Pagination */}
                    {products.last_page > 1 && (
                        <nav
                            aria-label="Navigasi halaman produk"
                            className="mt-6 flex flex-wrap items-center justify-center gap-1.5"
                        >
                            {products.links.map((link, i) => {
                                const label = link.label
                                    .replace(/&[^;]+;/g, '')
                                    .trim();
                                if (!link.url) {
                                    return (
                                        <span
                                            key={i}
                                            className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium text-[#9CA3AF] dark:border-[#262B36]"
                                        >
                                            {label}
                                        </span>
                                    );
                                }

                                return (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        preserveScroll
                                        className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                                            link.active
                                                ? 'bg-[#0077FF] text-white'
                                                : 'border border-[#0077FF]/40 text-[#0077FF] hover:bg-[#E6F1FF] dark:border-[#3B82F6]/40 dark:text-[#60A5FA]'
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                );
                            })}
                        </nav>
                    )}
                </section>

                {/* 8. 5-Column Store Value Pillars (matching Page 3 of PDF) */}
                <section
                    id="keunggulan-toko"
                    className="scroll-mt-24 border-t border-[#EFEFEF] pt-8 dark:border-[#222733]"
                >
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {VALUE_PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.title}
                                    className="flex flex-col items-center gap-2 text-center"
                                >
                                    <span
                                        className={`flex size-12 items-center justify-center rounded-2xl ${pillar.color}`}
                                    >
                                        <Icon className="size-6" />
                                    </span>
                                    <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                                        {pillar.title}
                                    </h3>
                                    <p className="max-w-[200px] text-xs leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                                        {pillar.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </StorefrontLayout>
    );
}
