import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    BadgeCheck,
    ChevronLeft,
    ChevronRight,
    HelpCircle,
    MapPin,
    MessageCircle,
    Moon,
    Package,
    PackageSearch,
    Phone,
    Search,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Sun,
    Truck,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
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
        badge: 'MEGA SALE SPESIAL',
        headline: 'Koleksi Pilihan Nyaman Dipakai Setiap Hari',
        subtext:
            'Kualitas terjamin langsung dari etalase resmi dengan pengiriman cepat ke seluruh Indonesia.',
        cta: 'Belanja Sekarang',
    },
    {
        badge: 'RILISAN TERBARU',
        headline: 'Desain Modern & Fungsional untuk Aktivitasmu',
        subtext:
            'Temukan produk unggulan dengan stok terbarui dan harga transparan tanpa biaya tersembunyi.',
        cta: 'Lihat Koleksi',
    },
    {
        badge: 'JAMINAN ORIGINAL',
        headline: 'Pesan Praktis, Lacak Pengiriman Kapan Saja',
        subtext:
            'Checkout cepat langsung dari HP dan dukungan CS ramah siap membantu lewat WhatsApp.',
        cta: 'Jelajahi Katalog',
    },
];

const CARD_FEATURES = [
    { icon: ShieldCheck, label: 'Original' },
    { icon: Truck, label: 'Kirim Cepat' },
    { icon: BadgeCheck, label: 'Terjamin' },
];

export default function SepatuTemplate({
    store,
    products,
    categories,
    filters,
    cartCount,
}: {
    store: Store;
    products: Paginated<Product>;
    categories: Category[];
    filters: { search: string; category: string };
    cartCount: number;
}) {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [activeSlide, setActiveSlide] = useState(0);
    const [showAnnouncement, setShowAnnouncement] = useState(true);
    const [localSearch, setLocalSearch] = useState(filters.search);

    const hasActiveFilter = filters.search !== '' || filters.category !== '';
    const slide = HERO_SLIDES[activeSlide];
    const waNumber = store.phone ? store.phone.replace(/[^0-9]/g, '') : '';
    const waUrl = waNumber
        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo ${store.name}, saya ingin bertanya mengenai produk.`)}`
        : null;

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

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        applyFilters({ search: localSearch });
    }

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    return (
        <>
            <Head title={store.name} />
            <div data-etalase="sepatu" className="flex min-h-screen flex-col bg-white text-[#111827] selection:bg-[#0A6B4E] selection:text-white dark:bg-[#0C1110] dark:text-[#F3F4F6]">
                {/* Top Emerald Announcement Bar (K-Walk Signature) */}
                {showAnnouncement && (
                    <div className="relative bg-[#0A6B4E] px-4 py-2 text-center text-xs font-semibold text-white">
                        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-6">
                            <span>
                                Yeay, lagi ada promo spesial di {store.name}!
                                Yuk,{' '}
                                <a
                                    href="#katalog-sepatu"
                                    className="underline underline-offset-2"
                                >
                                    cek sekarang!
                                </a>
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowAnnouncement(false)}
                            aria-label="Tutup pengumuman"
                            className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-white/80 hover:bg-white/10 hover:text-white"
                        >
                            <X className="size-3.5" />
                        </button>
                    </div>
                )}

                {/* Minimal Clean Brand Header */}
                <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md dark:border-[#1E2B26] dark:bg-[#101816]/95">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
                        <Link
                            href={storefrontShow()}
                            className="flex items-center gap-2.5"
                        >
                            <span className="flex size-9 items-center justify-center rounded-xl bg-[#0A6B4E] text-sm font-black tracking-tight text-white">
                                {store.name.slice(0, 2).toUpperCase()}
                            </span>
                            <span className="min-w-0">
                                <span className="block max-w-[180px] truncate text-base font-extrabold tracking-tight text-[#0A6B4E] dark:text-[#34D399]">
                                    {store.name}
                                </span>
                                <span className="block max-w-[180px] truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                                    Official Store
                                </span>
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-5 text-sm font-medium text-neutral-600 lg:flex dark:text-neutral-300">
                            <button
                                type="button"
                                onClick={() =>
                                    applyFilters({ category: '', search: '' })
                                }
                                className={`transition-colors hover:text-[#0A6B4E] dark:hover:text-[#34D399] ${
                                    !hasActiveFilter
                                        ? 'font-semibold text-[#0A6B4E] dark:text-[#34D399]'
                                        : ''
                                }`}
                            >
                                Beranda
                            </button>
                            {categories.slice(0, 4).map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() =>
                                        applyFilters({
                                            category: category.slug,
                                        })
                                    }
                                    className={`transition-colors hover:text-[#0A6B4E] dark:hover:text-[#34D399] ${
                                        filters.category === category.slug
                                            ? 'font-semibold text-[#0A6B4E] dark:text-[#34D399]'
                                            : ''
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                            <Link
                                href={trackIndex()}
                                className="inline-flex items-center gap-1 transition-colors hover:text-[#0A6B4E] dark:hover:text-[#34D399]"
                            >
                                <PackageSearch className="size-3.5" />
                                Lacak Pesanan
                            </Link>
                        </nav>

                        <div className="flex items-center gap-2">
                            <form
                                onSubmit={handleSearchSubmit}
                                className="relative hidden sm:block"
                            >
                                <input
                                    type="search"
                                    value={localSearch}
                                    onChange={(e) =>
                                        setLocalSearch(e.target.value)
                                    }
                                    placeholder="Cari produk..."
                                    className="h-9 w-44 rounded-full border border-neutral-200 bg-neutral-50 pr-9 pl-3.5 text-xs transition-all outline-none focus:w-56 focus:border-[#0A6B4E] focus:bg-white dark:border-[#24342E] dark:bg-[#15201C] dark:focus:border-[#34D399]"
                                />
                                <button
                                    type="submit"
                                    aria-label="Cari produk"
                                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-neutral-400 hover:text-[#0A6B4E]"
                                >
                                    <Search className="size-3.5" />
                                </button>
                            </form>

                            <button
                                type="button"
                                onClick={toggleTheme}
                                aria-label="Ganti tema"
                                className="flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-[#24342E] dark:text-neutral-300 dark:hover:bg-[#192622]"
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="size-4" />
                                ) : (
                                    <Moon className="size-4" />
                                )}
                            </button>

                            <Link
                                href={cartIndex()}
                                className="relative inline-flex h-9 items-center gap-2 rounded-full bg-[#0A6B4E] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#08553E]"
                            >
                                <ShoppingBag className="size-4" />
                                <span className="hidden sm:inline">
                                    Keranjang
                                </span>
                                {cartCount > 0 && (
                                    <span className="flex size-5 items-center justify-center rounded-full bg-[#FFD400] text-[10px] font-extrabold text-[#063F2E]">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>

                    {/* Mobile search bar */}
                    <div className="border-t border-neutral-100 px-4 py-2 sm:hidden dark:border-[#1E2B26]">
                        <form
                            onSubmit={handleSearchSubmit}
                            className="relative"
                        >
                            <input
                                type="search"
                                value={localSearch}
                                onChange={(e) => setLocalSearch(e.target.value)}
                                placeholder={`Cari di ${store.name}...`}
                                className="h-9 w-full rounded-full border border-neutral-200 bg-neutral-50 pr-9 pl-3.5 text-xs outline-none focus:border-[#0A6B4E] dark:border-[#24342E] dark:bg-[#15201C]"
                            />
                            <button
                                type="submit"
                                aria-label="Cari produk"
                                className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400"
                            >
                                <Search className="size-3.5" />
                            </button>
                        </form>
                    </div>
                </header>

                {flash?.success && (
                    <div className="mx-auto mt-4 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
                            {flash.success}
                        </div>
                    </div>
                )}

                {/* Full-width Deep Emerald Hero Banner */}
                {!hasActiveFilter && (
                    <section className="relative overflow-hidden bg-gradient-to-r from-[#042D21] via-[#0A6B4E] to-[#064331] text-white">
                        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[#FFD400]/10 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-emerald-300/10 blur-3xl" />

                        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFD400] px-3.5 py-1 text-xs font-black tracking-wider text-[#042D21] uppercase shadow-sm">
                                <Sparkles className="size-3.5" />
                                {slide.badge}
                            </span>

                            <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
                                {slide.headline}
                            </h1>
                            <p className="mt-3 max-w-xl text-sm text-emerald-100/90 sm:text-base">
                                {store.description || slide.subtext}
                            </p>

                            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                                <a
                                    href="#katalog-sepatu"
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#063F2E] shadow-sm transition-colors hover:bg-[#FFD400]"
                                >
                                    {slide.cta}
                                    <ChevronRight className="size-4" />
                                </a>
                                <Link
                                    href={trackIndex()}
                                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                                >
                                    <PackageSearch className="size-4" />
                                    Lacak Pesanan
                                </Link>
                            </div>

                            {/* Carousel Dots & Controls */}
                            <div className="mt-8 flex items-center gap-3">
                                <button
                                    type="button"
                                    aria-label="Slide sebelumnya"
                                    onClick={() =>
                                        setActiveSlide((prev) =>
                                            prev === 0
                                                ? HERO_SLIDES.length - 1
                                                : prev - 1,
                                        )
                                    }
                                    className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <div className="flex items-center gap-1.5">
                                    {HERO_SLIDES.map((item, idx) => (
                                        <button
                                            key={item.badge}
                                            type="button"
                                            aria-label={`Banner ${idx + 1}`}
                                            onClick={() => setActiveSlide(idx)}
                                            className={`h-2 rounded-full transition-all ${
                                                activeSlide === idx
                                                    ? 'w-6 bg-[#FFD400]'
                                                    : 'w-2 bg-white/40 hover:bg-white/70'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    aria-label="Slide berikutnya"
                                    onClick={() =>
                                        setActiveSlide((prev) =>
                                            prev === HERO_SLIDES.length - 1
                                                ? 0
                                                : prev + 1,
                                        )
                                    }
                                    className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                            </div>
                        </div>
                    </section>
                )}

                {/* Main Catalog Section */}
                <main
                    id="katalog-sepatu"
                    className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8"
                >
                    {/* Editorial Centered Heading */}
                    <div className="text-center">
                        <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                            {filters.category
                                ? (categories.find(
                                      (c) => c.slug === filters.category,
                                  )?.name ?? 'Koleksi Pilihan')
                                : filters.search
                                  ? `Hasil Pencarian "${filters.search}"`
                                  : `Koleksi Pilihan | ${store.name}`}
                        </h2>
                        <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
                            {products.total > 0
                                ? `Menampilkan ${products.total} produk terbaik siap kirim`
                                : 'Belum ada produk yang cocok dengan filter saat ini'}
                        </p>
                    </div>

                    {/* Category Filter Pills */}
                    {categories.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                            <button
                                type="button"
                                onClick={() => applyFilters({ category: '' })}
                                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                                    filters.category === ''
                                        ? 'bg-[#0A6B4E] text-white'
                                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#0A6B4E] hover:text-[#0A6B4E] dark:border-[#24342E] dark:bg-[#15201C] dark:text-neutral-300'
                                }`}
                            >
                                Semua Produk
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() =>
                                        applyFilters({
                                            category: category.slug,
                                        })
                                    }
                                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                                        filters.category === category.slug
                                            ? 'bg-[#0A6B4E] text-white'
                                            : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#0A6B4E] hover:text-[#0A6B4E] dark:border-[#24342E] dark:bg-[#15201C] dark:text-neutral-300'
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                            {hasActiveFilter && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLocalSearch('');
                                        applyFilters({
                                            search: '',
                                            category: '',
                                        });
                                    }}
                                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                                >
                                    <X className="size-3.5" />
                                    Reset
                                </button>
                            )}
                        </div>
                    )}

                    {/* Product Grid (Signature Framed Showcase Cards) */}
                    {products.data.length === 0 ? (
                        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-neutral-200 px-6 py-16 text-center dark:border-[#24342E]">
                            <Package className="size-10 text-neutral-400" />
                            <p className="text-base font-semibold">
                                Belum ada produk ditemukan
                            </p>
                            <p className="max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
                                {hasActiveFilter
                                    ? 'Coba ubah kata kunci pencarian atau pilih kategori lain.'
                                    : 'Pemilik toko belum menambahkan produk ke etalase ini.'}
                            </p>
                            {hasActiveFilter && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLocalSearch('');
                                        applyFilters({
                                            search: '',
                                            category: '',
                                        });
                                    }}
                                    className="mt-2 rounded-full bg-[#0A6B4E] px-5 py-2 text-xs font-bold text-white hover:bg-[#08553E]"
                                >
                                    Lihat Semua Produk
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {products.data.map((product) => (
                                <Link
                                    key={product.id}
                                    href={storefrontProduct(product)}
                                    className="group flex flex-col"
                                >
                                    {/* Framed Off-White Card Container */}
                                    <div className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#F4F5F7] p-3.5 transition-all group-hover:-translate-y-0.5 group-hover:border-[#0A6B4E]/40 group-hover:shadow-md dark:border-[#21302B] dark:bg-[#15201C]">
                                        <div className="flex items-center justify-between gap-2 text-[11px]">
                                            <span className="truncate font-semibold text-neutral-700 dark:text-neutral-200">
                                                {product.category?.name ??
                                                    'Koleksi'}
                                            </span>
                                            <span className="shrink-0 font-bold tracking-tight text-[#0A6B4E]/80 dark:text-[#34D399]/80">
                                                {store.name.slice(0, 12)}
                                            </span>
                                        </div>

                                        <div className="relative my-3 aspect-square overflow-hidden rounded-xl bg-white dark:bg-[#0F1714]">
                                            {product.image_url ? (
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700">
                                                    <Package className="size-12" />
                                                </div>
                                            )}
                                            {product.stock <= 0 && (
                                                <span className="absolute inset-x-0 bottom-0 bg-neutral-900/75 py-1 text-center text-[11px] font-bold text-white">
                                                    Stok Habis
                                                </span>
                                            )}
                                        </div>

                                        {/* Emerald Promo / Availability Ribbon */}
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className={`inline-flex flex-1 items-center justify-center rounded-md px-2.5 py-1 text-[10px] font-extrabold tracking-wide uppercase ${
                                                    product.stock > 0
                                                        ? 'bg-[#0A6B4E] text-white'
                                                        : 'bg-neutral-300 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200'
                                                }`}
                                            >
                                                {product.stock > 0
                                                    ? `Siap Kirim · Stok ${product.stock}`
                                                    : 'Stok Kosong'}
                                            </span>
                                            <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-600 shadow-2xs dark:bg-[#0F1714] dark:text-neutral-300">
                                                {formatWeightKilograms(
                                                    product.weight_grams,
                                                )}
                                            </span>
                                        </div>

                                        {/* 3-Icon Feature Strip */}
                                        <div className="mt-3 grid grid-cols-3 gap-1 border-t border-neutral-200/80 pt-2.5 text-center dark:border-[#24342E]">
                                            {CARD_FEATURES.map((feat) => (
                                                <div
                                                    key={feat.label}
                                                    className="flex flex-col items-center gap-0.5 text-[9px] font-medium text-neutral-500 dark:text-neutral-400"
                                                >
                                                    <feat.icon className="size-3.5 text-[#0A6B4E] dark:text-[#34D399]" />
                                                    <span>{feat.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Clean Title & Price Below Card */}
                                    <div className="mt-3 px-1">
                                        <h3 className="line-clamp-2 text-sm font-medium text-[#111827] group-hover:text-[#0A6B4E] dark:text-white dark:group-hover:text-[#34D399]">
                                            {product.name}
                                        </h3>
                                        <p className="mt-1 text-base font-extrabold text-[#111827] dark:text-white">
                                            {formatRupiah(product.price)}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {products.last_page > 1 && (
                        <nav className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
                            {products.links.map((link, index) => (
                                <Link
                                    key={`${link.label}-${index}`}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                        link.active
                                            ? 'bg-[#0A6B4E] text-white'
                                            : link.url
                                              ? 'border border-neutral-200 text-neutral-700 hover:border-[#0A6B4E] hover:text-[#0A6B4E] dark:border-[#24342E] dark:text-neutral-300'
                                              : 'pointer-events-none opacity-40'
                                    }`}
                                >
                                    {link.label
                                        .replace('&laquo;', '«')
                                        .replace('&raquo;', '»')}
                                </Link>
                            ))}
                        </nav>
                    )}
                </main>

                {/* Deep Forest Green Footer */}
                <footer className="mt-12 bg-[#063F2E] text-emerald-50">
                    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
                        <div>
                            <p className="text-lg font-extrabold tracking-tight text-white">
                                {store.name}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-emerald-100/80">
                                {store.description ||
                                    'Belanja produk berkualitas langsung dari etalase resmi kami.'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-bold tracking-wider text-[#FFD400] uppercase">
                                Navigasi
                            </p>
                            <ul className="mt-3 space-y-2 text-xs text-emerald-100/90">
                                <li>
                                    <Link
                                        href={storefrontShow()}
                                        className="hover:text-white"
                                    >
                                        Beranda Etalase
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={cartIndex()}
                                        className="hover:text-white"
                                    >
                                        Keranjang Belanja ({cartCount})
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={trackIndex()}
                                        className="hover:text-white"
                                    >
                                        Lacak Pesanan
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <p className="text-xs font-bold tracking-wider text-[#FFD400] uppercase">
                                Hubungi Kami
                            </p>
                            <div className="mt-3 space-y-2 text-xs text-emerald-100/90">
                                {store.phone && (
                                    <p className="flex items-center gap-2">
                                        <Phone className="size-3.5 text-[#FFD400]" />
                                        <span>{store.phone}</span>
                                    </p>
                                )}
                                {store.address && (
                                    <p className="flex items-start gap-2">
                                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#FFD400]" />
                                        <span>{store.address}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-white/10">
                        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-emerald-200/80 sm:px-6 lg:px-8">
                            <span>
                                &copy; {new Date().getFullYear()} {store.name}.
                                All rights reserved.
                            </span>
                            <span>Pengiriman ke seluruh Indonesia</span>
                        </div>
                    </div>
                </footer>

                {/* Floating WhatsApp & Bantuan Widget (K-Walk Signature) */}
                {waUrl && (
                    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
                        <a
                            href={waUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Chat WhatsApp"
                            className="flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
                        >
                            <MessageCircle className="size-6" />
                        </a>
                        <a
                            href={waUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#063F2E] shadow-md transition-colors hover:bg-[#EAB308]"
                        >
                            <HelpCircle className="size-3.5" />
                            Bantuan
                        </a>
                    </div>
                )}
            </div>
        </>
    );
}
