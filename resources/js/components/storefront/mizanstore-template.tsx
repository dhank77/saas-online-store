import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ChevronRight,
    MapPin,
    MessageCircle,
    Moon,
    Package,
    PackageSearch,
    Phone,
    Search,
    ShoppingBag,
    Sparkles,
    Sun,
    Tag,
    Truck,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import { formatRupiah } from '@/lib/format';
import {
    product as storefrontProduct,
    show as storefrontShow,
} from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import { index as trackIndex } from '@/routes/storefront/track';
import type { Category, Paginated, Product, Store } from '@/types';

const SHELF_THEMES = [
    {
        gradient: 'from-[#0EA5A4] to-[#0F766E]',
        badge: 'Pilihan Editor',
        tagline: 'Koleksi terbaik yang paling banyak dicari pelanggan.',
    },
    {
        gradient: 'from-[#EA5858] to-[#C81E1E]',
        badge: 'Paling Populer',
        tagline: 'Kurasi produk unggulan dengan stok siap kirim.',
    },
    {
        gradient: 'from-[#7C3AED] to-[#4F46E5]',
        badge: 'Koleksi Spesial',
        tagline: 'Inspirasi belanja harian langsung dari etalase kami.',
    },
    {
        gradient: 'from-[#16A34A] to-[#15803D]',
        badge: 'Rekomendasi',
        tagline: 'Temukan produk favorit untuk melengkapi kebutuhanmu.',
    },
];

const MINI_PROMOS = [
    {
        title: 'Koleksi Terbaru',
        subtitle: 'Rilisan fresh siap kirim',
        bg: 'from-[#2563EB] to-[#1D4ED8]',
    },
    {
        title: 'Pilihan Editor',
        subtitle: 'Kurasi produk terbaik',
        bg: 'from-[#0EA5A4] to-[#0F766E]',
    },
    {
        title: 'Harga Bersahabat',
        subtitle: 'Langsung dari etalase resmi',
        bg: 'from-[#EA580C] to-[#C2410C]',
    },
    {
        title: 'Lacak Pesanan',
        subtitle: 'Pantau pengiriman real-time',
        bg: 'from-[#7C3AED] to-[#6D28D9]',
        isTrack: true,
    },
];

function EditorialProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={storefrontProduct(product)}
            className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-white transition-all hover:-translate-y-0.5 hover:border-[#E03131]/40 hover:shadow-md dark:border-neutral-800 dark:bg-[#17171B]"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700">
                        <Package className="size-10" />
                    </div>
                )}
                {product.stock <= 0 && (
                    <span className="absolute inset-x-0 bottom-0 bg-neutral-900/75 py-1 text-center text-[10px] font-bold text-white">
                        Stok Habis
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-3">
                <span className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                    {product.category?.name ?? 'Koleksi Toko'}
                </span>
                <h3 className="mt-0.5 line-clamp-2 text-xs font-medium text-[#1F2937] group-hover:text-[#E03131] sm:text-sm dark:text-neutral-100 dark:group-hover:text-[#FF6B6B]">
                    {product.name}
                </h3>

                <div className="mt-auto pt-2.5">
                    <p className="text-sm font-extrabold text-[#111827] dark:text-white">
                        {formatRupiah(product.price)}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5">
                        <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                product.stock > 0
                                    ? 'bg-[#FFE8E8] text-[#D92B2B] dark:bg-red-950 dark:text-red-300'
                                    : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                            }`}
                        >
                            {product.stock > 0
                                ? `Stok ${product.stock}`
                                : 'Habis'}
                        </span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                        <div
                            className={`h-full rounded-full ${
                                product.stock > 0 ? 'w-3/4 bg-[#16A34A]' : 'w-0'
                            }`}
                        />
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default function MizanstoreTemplate({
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
    const [localSearch, setLocalSearch] = useState(filters.search);

    const hasActiveFilter = filters.search !== '' || filters.category !== '';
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

    // Group visible products by category for Mizanstore's signature colorful shelves
    const categoryShelves = categories
        .map((category, index) => ({
            category,
            theme: SHELF_THEMES[index % SHELF_THEMES.length],
            items: products.data
                .filter((p) => p.category_id === category.id)
                .slice(0, 5),
        }))
        .filter((shelf) => shelf.items.length > 0)
        .slice(0, 3);

    return (
        <>
            <Head title={store.name} />
            <div data-etalase="mizanstore" className="flex min-h-screen flex-col bg-white text-[#1F2937] selection:bg-[#E03131] selection:text-white dark:bg-[#111114] dark:text-[#F3F4F6]">
                {/* Top Minimal Utility Strip */}
                <div className="border-b border-neutral-100 bg-neutral-50/80 text-[11px] text-neutral-500 dark:border-neutral-800 dark:bg-[#16161A] dark:text-neutral-400">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
                        <span className="truncate">
                            {store.address || 'Pengiriman ke seluruh Indonesia'}
                        </span>
                        <div className="flex items-center gap-4">
                            <Link
                                href={trackIndex()}
                                className="inline-flex items-center gap-1 hover:text-[#E03131]"
                            >
                                <PackageSearch className="size-3" />
                                Tracking Order
                            </Link>
                            <button
                                type="button"
                                onClick={toggleTheme}
                                aria-label="Ganti tema"
                                className="inline-flex items-center gap-1 hover:text-[#E03131]"
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="size-3.5" />
                                ) : (
                                    <Moon className="size-3.5" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main White Header with Crimson Wordmark & Pill Search */}
                <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#141418]/95">
                    <div className="mx-auto max-w-7xl px-4 pt-3 pb-2.5 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-center gap-4 md:flex-nowrap">
                            {/* Crimson Brand Wordmark */}
                            <Link
                                href={storefrontShow()}
                                className="shrink-0 text-xl font-black tracking-tight text-[#E03131] sm:text-2xl dark:text-[#FF6B6B]"
                            >
                                {store.name}
                            </Link>

                            {/* Centered Pill Search Bar */}
                            <form
                                onSubmit={handleSearchSubmit}
                                className="order-3 w-full md:order-2 md:flex-1"
                            >
                                <div className="relative mx-auto max-w-2xl">
                                    <input
                                        type="search"
                                        value={localSearch}
                                        onChange={(e) =>
                                            setLocalSearch(e.target.value)
                                        }
                                        placeholder={`Cari produk di ${store.name}...`}
                                        className="h-10 w-full rounded-full border border-neutral-200 bg-[#F5F5F7] pr-11 pl-4 text-sm transition-colors outline-none focus:border-[#E03131] focus:bg-white dark:border-neutral-700 dark:bg-[#1E1E24] dark:focus:border-[#FF6B6B]"
                                    />
                                    <button
                                        type="submit"
                                        aria-label="Cari produk"
                                        className="absolute top-1/2 right-1.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-[#E03131] hover:text-white"
                                    >
                                        <Search className="size-4" />
                                    </button>
                                </div>
                            </form>

                            {/* Right Cart & Track Links */}
                            <div className="order-2 ml-auto flex shrink-0 items-center gap-4 text-xs font-medium text-neutral-600 md:order-3 md:ml-0 dark:text-neutral-300">
                                <Link
                                    href={cartIndex()}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-2 transition-colors hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700"
                                >
                                    <ShoppingBag className="size-4 text-[#E03131] dark:text-[#FF6B6B]" />
                                    <span>{cartCount} item</span>
                                </Link>
                            </div>
                        </div>

                        {/* Centered Secondary Category Sub-Nav */}
                        <nav className="mt-2.5 flex items-center justify-start gap-5 overflow-x-auto pb-0.5 text-xs font-medium text-neutral-600 md:justify-center dark:text-neutral-300">
                            <button
                                type="button"
                                onClick={() =>
                                    applyFilters({ category: '', search: '' })
                                }
                                className={`shrink-0 transition-colors hover:text-[#E03131] ${
                                    !hasActiveFilter
                                        ? 'font-bold text-[#E03131] dark:text-[#FF6B6B]'
                                        : ''
                                }`}
                            >
                                Semua Produk
                            </button>
                            {categories.slice(0, 6).map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() =>
                                        applyFilters({
                                            category: category.slug,
                                        })
                                    }
                                    className={`shrink-0 transition-colors hover:text-[#E03131] ${
                                        filters.category === category.slug
                                            ? 'font-bold text-[#E03131] dark:text-[#FF6B6B]'
                                            : ''
                                    }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                            <Link
                                href={trackIndex()}
                                className="shrink-0 transition-colors hover:text-[#E03131]"
                            >
                                Tracking Order
                            </Link>
                        </nav>
                    </div>
                </header>

                {flash?.success && (
                    <div className="mx-auto mt-4 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/60 dark:text-green-200">
                            {flash.success}
                        </div>
                    </div>
                )}

                <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-6 sm:px-6 lg:px-8">
                    {/* Rounded Hero Banner + 4 Mini Promo Cards */}
                    {!hasActiveFilter && (
                        <section className="flex flex-col gap-4">
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FFF1F2] via-[#FFE4E6] to-[#FEF3C7] p-6 sm:p-10 dark:from-[#2B1419] dark:via-[#2A171C] dark:to-[#292114]">
                                <div className="relative z-10 max-w-2xl">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E03131] px-3 py-1 text-[11px] font-bold text-white">
                                        <Sparkles className="size-3" />
                                        PROMO &amp; KOLEKSI PILIHAN
                                    </span>
                                    <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
                                        Temukan Koleksi Terbaik dari{' '}
                                        {store.name}
                                    </h1>
                                    <p className="mt-2 max-w-xl text-sm text-neutral-600 dark:text-neutral-300">
                                        {store.description ||
                                            'Belanja produk pilihan berkualitas dengan harga jujur, pengiriman aman, dan pelayanan ramah.'}
                                    </p>
                                    <div className="mt-5 flex flex-wrap items-center gap-3">
                                        <a
                                            href="#katalog-editorial"
                                            className="inline-flex items-center gap-1.5 rounded-full bg-[#E03131] px-6 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#C81E1E]"
                                        >
                                            Selengkapnya
                                            <ChevronRight className="size-4" />
                                        </a>
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#111827] dark:bg-black/30 dark:text-white">
                                            <Truck className="size-3.5 text-[#E03131]" />
                                            Pengiriman ke Seluruh Indonesia
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* 4-Column Mini Promo Strip */}
                            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                                {MINI_PROMOS.map((promo) =>
                                    promo.isTrack ? (
                                        <Link
                                            key={promo.title}
                                            href={trackIndex()}
                                            className={`flex items-center justify-between rounded-xl bg-gradient-to-r p-4 text-white transition-transform hover:-translate-y-0.5 ${promo.bg}`}
                                        >
                                            <div>
                                                <p className="text-sm font-extrabold">
                                                    {promo.title}
                                                </p>
                                                <p className="mt-0.5 text-[11px] text-white/85">
                                                    {promo.subtitle}
                                                </p>
                                            </div>
                                            <ArrowRight className="size-4 shrink-0" />
                                        </Link>
                                    ) : (
                                        <a
                                            key={promo.title}
                                            href="#katalog-editorial"
                                            className={`flex items-center justify-between rounded-xl bg-gradient-to-r p-4 text-white transition-transform hover:-translate-y-0.5 ${promo.bg}`}
                                        >
                                            <div>
                                                <p className="text-sm font-extrabold">
                                                    {promo.title}
                                                </p>
                                                <p className="mt-0.5 text-[11px] text-white/85">
                                                    {promo.subtitle}
                                                </p>
                                            </div>
                                            <Tag className="size-4 shrink-0 opacity-85" />
                                        </a>
                                    ),
                                )}
                            </div>
                        </section>
                    )}

                    {/* Curated Category Shelves with Colorful Left Banner Card (Mizanstore Signature) */}
                    {!hasActiveFilter &&
                        categoryShelves.map(({ category, theme, items }) => (
                            <section
                                key={category.id}
                                className="flex flex-col gap-4"
                            >
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-bold tracking-tight text-[#111827] sm:text-xl dark:text-white">
                                        {category.name}
                                    </h2>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            applyFilters({
                                                category: category.slug,
                                            })
                                        }
                                        className="text-xs font-semibold text-[#E03131] hover:underline dark:text-[#FF6B6B]"
                                    >
                                        Lihat Semua
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                                    {/* Left Colored Editorial Banner Card */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            applyFilters({
                                                category: category.slug,
                                            })
                                        }
                                        className={`flex flex-col justify-between rounded-2xl bg-gradient-to-b p-5 text-left text-white shadow-xs transition-transform hover:-translate-y-0.5 ${theme.gradient}`}
                                    >
                                        <div>
                                            <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold">
                                                {theme.badge}
                                            </span>
                                            <h3 className="mt-3 text-lg leading-snug font-extrabold">
                                                {category.name}
                                            </h3>
                                            <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                                                {category.description ||
                                                    theme.tagline}
                                            </p>
                                        </div>
                                        <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold">
                                            Lihat Koleksi
                                            <ChevronRight className="size-3.5" />
                                        </span>
                                    </button>

                                    {/* Right 5 Product Cards */}
                                    {items.map((product) => (
                                        <EditorialProductCard
                                            key={product.id}
                                            product={product}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}

                    {/* Full Product Catalog Section */}
                    <section
                        id="katalog-editorial"
                        className="flex flex-col gap-5"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-bold tracking-tight text-[#111827] sm:text-xl dark:text-white">
                                    {filters.category
                                        ? (categories.find(
                                              (c) =>
                                                  c.slug === filters.category,
                                          )?.name ?? 'Katalog Produk')
                                        : filters.search
                                          ? `Hasil Pencarian "${filters.search}"`
                                          : 'Semua Koleksi & Special Offer'}
                                </h2>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                    {products.total} produk tersedia
                                </p>
                            </div>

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
                                    className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-600 hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700 dark:text-neutral-300"
                                >
                                    <X className="size-3.5" />
                                    Hapus Filter
                                </button>
                            )}
                        </div>

                        {products.data.length === 0 ? (
                            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-neutral-200 px-6 py-16 text-center dark:border-neutral-800">
                                <Package className="size-10 text-neutral-400" />
                                <p className="text-base font-semibold">
                                    Belum ada produk
                                </p>
                                <p className="max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
                                    {hasActiveFilter
                                        ? 'Tidak ada produk yang cocok dengan pencarian atau kategori ini.'
                                        : 'Etalase ini belum memiliki produk yang ditampilkan.'}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                                {products.data.map((product) => (
                                    <EditorialProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {products.last_page > 1 && (
                            <nav className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                                {products.links.map((link, index) => (
                                    <Link
                                        key={`${link.label}-${index}`}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                            link.active
                                                ? 'bg-[#E03131] text-white'
                                                : link.url
                                                  ? 'border border-neutral-200 text-neutral-700 hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700 dark:text-neutral-300'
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
                    </section>
                </main>

                {/* Iconic Crimson Red Footer (Mizanstore Signature) */}
                <footer className="mt-10 bg-[#D92B2B] text-white">
                    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
                        {/* Left Column: Brand & Contact */}
                        <div>
                            <p className="text-2xl font-black tracking-tight">
                                {store.name}
                            </p>
                            <p className="mt-4 text-xs font-bold tracking-wider text-white/80 uppercase">
                                Contact Us
                            </p>
                            <div className="mt-2.5 space-y-2 text-xs text-white/90">
                                {store.phone && (
                                    <p className="flex items-center gap-2">
                                        <Phone className="size-3.5" />
                                        <span>{store.phone}</span>
                                    </p>
                                )}
                                {waUrl && (
                                    <a
                                        href={waUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 underline underline-offset-2 hover:text-white"
                                    >
                                        <MessageCircle className="size-3.5" />
                                        Chat WhatsApp Customer Service
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Center Column: Links */}
                        <div className="grid grid-cols-2 gap-6 text-xs">
                            <div>
                                <p className="font-bold text-white">
                                    {store.name}
                                </p>
                                <ul className="mt-3 space-y-2 text-white/85">
                                    <li>
                                        <Link
                                            href={storefrontShow()}
                                            className="hover:text-white"
                                        >
                                            Semua Produk
                                        </Link>
                                    </li>
                                    {categories.slice(0, 4).map((category) => (
                                        <li key={category.id}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    applyFilters({
                                                        category: category.slug,
                                                    })
                                                }
                                                className="text-left hover:text-white"
                                            >
                                                {category.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="font-bold text-white">Bantuan</p>
                                <ul className="mt-3 space-y-2 text-white/85">
                                    <li>
                                        <Link
                                            href={cartIndex()}
                                            className="hover:text-white"
                                        >
                                            Keranjang Belanja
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
                        </div>

                        {/* Right Column: Store Location Card */}
                        <div>
                            <div className="rounded-xl bg-white p-4 text-[#1F2937] shadow-sm">
                                <p className="flex items-center gap-1.5 text-xs font-bold text-[#D92B2B]">
                                    <MapPin className="size-3.5" />
                                    {store.name}
                                </p>
                                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                                    {store.address ||
                                        'Pengiriman cepat dan aman ke seluruh wilayah Indonesia.'}
                                </p>
                                {store.phone && (
                                    <p className="mt-2 font-mono text-xs font-semibold text-neutral-800">
                                        {store.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#B91C1C]">
                        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/85 sm:px-6 lg:px-8">
                            <span>
                                &copy; {new Date().getFullYear()}{' '}
                                {store.name.toUpperCase()}. All Rights Reserved.
                            </span>
                            {waUrl && (
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 font-bold text-white transition-colors hover:bg-[#1FB857]"
                                >
                                    <MessageCircle className="size-3.5" />
                                    WhatsApp Kami
                                </a>
                            )}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
