import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronDown,
    Globe,
    Layers,
    Lock,
    Menu,
    Moon,
    Package,
    Search,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Store,
    Sun,
    Tag,
    X,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { dashboard, login, register } from '@/routes';

const DEMO_PRESETS = [
    {
        name: 'Kopi Nusantara',
        tagline: 'Biji kopi pilihan langsung dari petani lokal',
        categories: ['Semua', 'Arabika', 'Robusta', 'Seduh'],
        products: [
            {
                name: 'Gayo Wine 250g',
                category: 'Arabika',
                price: 'Rp 95.000',
                stock: 'Stok 24',
                accent: 'from-amber-500/20 to-orange-500/10',
            },
            {
                name: 'Toraja Sapan 250g',
                category: 'Arabika',
                price: 'Rp 88.000',
                stock: 'Stok 18',
                accent: 'from-emerald-500/20 to-teal-500/10',
            },
            {
                name: 'Drip Bag Box (10)',
                category: 'Seduh',
                price: 'Rp 65.000',
                stock: 'Stok 42',
                accent: 'from-stone-500/20 to-neutral-500/10',
            },
        ],
    },
    {
        name: 'Batik Kirana',
        tagline: 'Koleksi batik modern buatan pengrajin Solo',
        categories: ['Semua', 'Kemeja', 'Outer', 'Aksesoris'],
        products: [
            {
                name: 'Outer Parang Linen',
                category: 'Outer',
                price: 'Rp 285.000',
                stock: 'Stok 12',
                accent: 'from-indigo-500/20 to-violet-500/10',
            },
            {
                name: 'Kemeja Kawung Slim',
                category: 'Kemeja',
                price: 'Rp 240.000',
                stock: 'Stok 19',
                accent: 'from-amber-500/20 to-yellow-500/10',
            },
            {
                name: 'Scarf Sutra Tulis',
                category: 'Aksesoris',
                price: 'Rp 175.000',
                stock: 'Stok 9',
                accent: 'from-rose-500/20 to-pink-500/10',
            },
        ],
    },
    {
        name: 'Karya Keramik',
        tagline: 'Peralatan makan keramik handmade untuk rumah Anda',
        categories: ['Semua', 'Mug', 'Piring', 'Vas'],
        products: [
            {
                name: 'Mug Matcha Matte',
                category: 'Mug',
                price: 'Rp 115.000',
                stock: 'Stok 16',
                accent: 'from-emerald-500/20 to-lime-500/10',
            },
            {
                name: 'Piring Saji Oval',
                category: 'Piring',
                price: 'Rp 160.000',
                stock: 'Stok 11',
                accent: 'from-sky-500/20 to-cyan-500/10',
            },
            {
                name: 'Vas Minimalis Sand',
                category: 'Vas',
                price: 'Rp 195.000',
                stock: 'Stok 7',
                accent: 'from-orange-500/20 to-amber-500/10',
            },
        ],
    },
];

const FEATURES = [
    {
        icon: Globe,
        title: 'Subdomain Eksklusif Otomatis',
        description:
            'Setiap toko langsung mendapatkan alamat web unik sendiri dengan pengecekan ketersediaan real-time tanpa konfigurasi server yang rumit.',
    },
    {
        icon: Layers,
        title: 'Kelola Banyak Toko Sekaligus',
        description:
            'Punya beberapa brand atau cabang? Atur seluruh toko, katalog, dan status aktifnya dari satu dashboard terpadu tanpa gonta-ganti akun.',
    },
    {
        icon: Package,
        title: 'Katalog Produk & Stok Rapi',
        description:
            'Tambahkan foto produk, harga Rupiah, deskripsi lengkap, serta pantau stok dan status publikasi produk dalam hitungan detik.',
    },
    {
        icon: Tag,
        title: 'Kategori & Pencarian Cepat',
        description:
            'Bantu calon pembeli menemukan barang yang mereka cari lebih cepat lewat filter kategori yang rapi dan pencarian instan di etalase.',
    },
    {
        icon: Smartphone,
        title: 'Etalase Responsif di Semua Layar',
        description:
            'Tampilan katalog bersih, ringan, dan nyaman dibuka dari smartphone maupun desktop — siap dibagikan ke WhatsApp dan media sosial.',
    },
    {
        icon: ShieldCheck,
        title: 'Keamanan Akun Modern',
        description:
            'Dilengkapi masuk cepat via Google, autentikasi dua faktor (2FA), serta dukungan Passkey agar data bisnis Anda selalu terlindungi.',
    },
];

const STEPS = [
    {
        number: '01',
        title: 'Daftar dalam Sekejap',
        description:
            'Buat akun gratis menggunakan email atau masuk langsung dengan akun Google Anda tanpa proses verifikasi berbelit.',
    },
    {
        number: '02',
        title: 'Buat Toko & Pilih Subdomain',
        description:
            'Masukkan nama brand, deskripsi, dan kontak toko Anda. Subdomain etalase langsung aktif dan siap diakses publik.',
    },
    {
        number: '03',
        title: 'Unggah Produk & Bagikan Link',
        description:
            'Susun kategori, tambahkan produk terbaik Anda, lalu bagikan link toko ke bio Instagram, TikTok, maupun WhatsApp pelanggan.',
    },
];

const USE_CASES = [
    {
        title: 'UMKM & Kuliner Lokal',
        description:
            'Tampilkan menu, harga terbaru, dan ketersediaan stok harian tanpa perlu kirim daftar harga manual berulang kali.',
    },
    {
        title: 'Brand Fashion & Kreatif',
        description:
            'Bangun kesan profesional dengan etalase bersih dan alamat subdomain khusus yang mudah diingat pelanggan.',
    },
    {
        title: 'Pebisnis Multi-Brand',
        description:
            'Pisahkan katalog untuk setiap lini produk dengan data dan tampilan etalase yang terisolasi rapi dalam satu akun.',
    },
    {
        title: 'Reseller & Toko Baru',
        description:
            'Mulai berjualan online hari ini tanpa biaya sewa developer, tanpa pusing urusan hosting, dan langsung siap pakai.',
    },
];

const FAQS = [
    {
        question:
            'Apakah saya bisa membuat lebih dari satu toko dalam satu akun?',
        answer: 'Ya. Anda dapat membuat dan mengelola beberapa toko sekaligus dari satu dashboard. Setiap toko memiliki subdomain, kategori, dan daftar produknya masing-masing secara terpisah.',
    },
    {
        question: 'Bagaimana cara kerja subdomain untuk etalase toko saya?',
        answer: 'Saat Anda membuat toko baru, sistem akan menyiapkan slug dan subdomain unik untuk toko tersebut. Begitu toko diaktifkan, link etalase publik langsung bisa dibuka oleh pelanggan Anda.',
    },
    {
        question:
            'Apakah saya perlu mengerti coding atau menyewa hosting sendiri?',
        answer: 'Tidak perlu sama sekali. Semua infrastruktur, tampilan etalase, dan dashboard pengelolaan produk sudah siap pakai. Anda cukup fokus mengisi produk dan mempromosikan toko.',
    },
    {
        question: 'Apakah etalase toko nyaman dibuka pelanggan lewat HP?',
        answer: 'Tentu. Etalase dirancang responsif dan ringan sehingga pelanggan yang mengklik link dari WhatsApp, Instagram, atau TikTok dapat langsung menjelajahi produk dengan mulus.',
    },
    {
        question: 'Bagaimana keamanan akun dan data toko saya dijaga?',
        answer: 'Data setiap toko terisolasi dengan baik. Selain itu, akun Anda dapat dilindungi dengan login Google, autentikasi dua faktor (2FA), serta Passkey modern.',
    },
];

function toSubdomainSlug(value: string): string {
    const cleaned = value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');

    return cleaned || 'toko-anda';
}

export default function Welcome() {
    const { auth, name } = usePage().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const brandName = name || 'TokoOnline';
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }
    const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
    const [customStoreName, setCustomStoreName] = useState(
        DEMO_PRESETS[0].name,
    );
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const activePreset = DEMO_PRESETS[selectedPresetIndex];
    const displayStoreName = customStoreName.trim() || activePreset.name;
    const previewSlug = toSubdomainSlug(displayStoreName);

    function handleSelectPreset(index: number) {
        setSelectedPresetIndex(index);
        setCustomStoreName(DEMO_PRESETS[index].name);
    }

    return (
        <>
            <Head title="Platform Toko Online Multi-Tenant — Buat Etalase Profesional dalam Hitungan Menit" />

            <div className="min-h-screen bg-background text-foreground selection:bg-emerald-500/20 selection:text-emerald-900 dark:selection:text-emerald-200">
                {/* Sticky Navigation */}
                <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="flex items-center gap-2.5">
                            <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs">
                                <AppLogoIcon className="size-5 fill-current" />
                            </span>
                            <span className="text-base font-semibold tracking-tight">
                                {brandName}
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
                            <a
                                href="#fitur"
                                className="transition-colors hover:text-foreground"
                            >
                                Fitur
                            </a>
                            <a
                                href="#cara-kerja"
                                className="transition-colors hover:text-foreground"
                            >
                                Cara Kerja
                            </a>
                            <a
                                href="#keunggulan"
                                className="transition-colors hover:text-foreground"
                            >
                                Keunggulan
                            </a>
                            <a
                                href="#faq"
                                className="transition-colors hover:text-foreground"
                            >
                                FAQ
                            </a>
                        </nav>

                        <div className="hidden items-center gap-2.5 md:flex">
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
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="size-4" />
                                ) : (
                                    <Moon className="size-4" />
                                )}
                            </Button>
                            {auth.user ? (
                                <Button
                                    asChild
                                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                                >
                                    <Link href={dashboard()} prefetch>
                                        Buka Dashboard
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild variant="ghost">
                                        <Link href={login()} prefetch>
                                            Masuk
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        className="bg-emerald-600 text-white hover:bg-emerald-700"
                                    >
                                        <Link href={register()} prefetch>
                                            Mulai Gratis
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>

                        <div className="flex items-center gap-1 md:hidden">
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
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="size-4" />
                                ) : (
                                    <Moon className="size-4" />
                                )}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label="Toggle menu navigasi"
                                onClick={() =>
                                    setMobileMenuOpen((prev) => !prev)
                                }
                            >
                                {mobileMenuOpen ? (
                                    <X className="size-5" />
                                ) : (
                                    <Menu className="size-5" />
                                )}
                            </Button>
                        </div>
                    </div>

                    {mobileMenuOpen && (
                        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
                            <div className="flex flex-col gap-3">
                                <a
                                    href="#fitur"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                                >
                                    Fitur
                                </a>
                                <a
                                    href="#cara-kerja"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                                >
                                    Cara Kerja
                                </a>
                                <a
                                    href="#keunggulan"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                                >
                                    Keunggulan
                                </a>
                                <a
                                    href="#faq"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                                >
                                    FAQ
                                </a>

                                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                                    {auth.user ? (
                                        <Button
                                            asChild
                                            className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                                        >
                                            <Link href={dashboard()}>
                                                Buka Dashboard
                                            </Link>
                                        </Button>
                                    ) : (
                                        <>
                                            <Button
                                                asChild
                                                variant="outline"
                                                className="w-full"
                                            >
                                                <Link href={login()}>
                                                    Masuk
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                                            >
                                                <Link href={register()}>
                                                    Mulai Gratis
                                                </Link>
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </header>

                <main>
                    {/* Hero Section */}
                    <section className="relative overflow-hidden border-b border-border/60">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.2),transparent_70%)]"
                        />

                        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
                            {/* Left Column: Copy & CTA */}
                            <div className="flex flex-col gap-6 lg:col-span-6">
                                <Badge
                                    variant="secondary"
                                    className="border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-300"
                                >
                                    <Sparkles className="size-3.5" />
                                    Platform Toko Online Multi-Tenant untuk UMKM
                                    & Brand Lokal
                                </Badge>

                                <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                                    Bangun Toko Online dengan{' '}
                                    <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                                        Subdomain Sendiri
                                    </span>{' '}
                                    dalam Hitungan Menit
                                </h1>

                                <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                    Kelola katalog produk, kategori, dan banyak
                                    toko sekaligus dari satu dashboard praktis.
                                    Etalase publik langsung aktif, tampil
                                    profesional, dan siap dibagikan ke calon
                                    pembeli Anda.
                                </p>

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    {auth.user ? (
                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-11 bg-emerald-600 px-6 text-white shadow-sm hover:bg-emerald-700"
                                        >
                                            <Link href={dashboard()} prefetch>
                                                Kelola Toko Saya
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                    ) : (
                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-11 bg-emerald-600 px-6 text-white shadow-sm hover:bg-emerald-700"
                                        >
                                            <Link href={register()} prefetch>
                                                Buat Toko Gratis Sekarang
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                    )}
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="h-11 px-6"
                                    >
                                        <a href="#cara-kerja">
                                            Lihat Cara Kerja
                                        </a>
                                    </Button>
                                </div>

                                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                                        Tanpa keahlian coding
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                                        Subdomain otomatis aktif
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                                        Multi-toko dalam 1 akun
                                    </li>
                                </ul>
                            </div>

                            {/* Right Column: Interactive Storefront Preview */}
                            <div className="flex flex-col gap-4 lg:col-span-6">
                                <div className="rounded-2xl border border-border bg-card p-3 shadow-xl shadow-black/5 dark:shadow-black/30">
                                    {/* Interactive Store Name Input */}
                                    <div className="mb-3 flex flex-col gap-2.5 rounded-xl border border-border/80 bg-muted/40 p-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <label
                                                htmlFor="preview-store-name"
                                                className="text-xs font-medium text-muted-foreground"
                                            >
                                                Coba ketik nama toko Anda:
                                            </label>
                                            <div className="flex flex-wrap gap-1.5">
                                                {DEMO_PRESETS.map(
                                                    (preset, idx) => (
                                                        <button
                                                            key={preset.name}
                                                            type="button"
                                                            onClick={() =>
                                                                handleSelectPreset(
                                                                    idx,
                                                                )
                                                            }
                                                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                                                                selectedPresetIndex ===
                                                                idx
                                                                    ? 'bg-emerald-600 text-white'
                                                                    : 'bg-background text-muted-foreground hover:text-foreground'
                                                            }`}
                                                        >
                                                            {preset.name}
                                                        </button>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm">
                                            <Store className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                            <input
                                                id="preview-store-name"
                                                type="text"
                                                value={customStoreName}
                                                maxLength={32}
                                                onChange={(e) =>
                                                    setCustomStoreName(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Contoh: Kopi Nusantara"
                                                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground"
                                            />
                                        </div>
                                    </div>

                                    {/* Browser Frame Mockup */}
                                    <div className="overflow-hidden rounded-xl border border-border bg-background">
                                        {/* Browser Address Bar */}
                                        <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-3 py-2.5">
                                            <div className="flex items-center gap-1.5">
                                                <span className="size-2.5 rounded-full bg-rose-400/80" />
                                                <span className="size-2.5 rounded-full bg-amber-400/80" />
                                                <span className="size-2.5 rounded-full bg-emerald-400/80" />
                                            </div>
                                            <div className="mx-auto flex max-w-xs grow items-center justify-center gap-1.5 rounded-md border border-border/80 bg-background px-2.5 py-1 text-xs text-muted-foreground">
                                                <Lock className="size-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                                <span className="truncate font-medium text-foreground">
                                                    {previewSlug}
                                                </span>
                                                <span className="shrink-0 opacity-70">
                                                    .toko.id
                                                </span>
                                            </div>
                                            <span className="hidden rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline-block dark:text-emerald-300">
                                                Aktif
                                            </span>
                                        </div>

                                        {/* Storefront Preview Body */}
                                        <div className="p-4">
                                            <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
                                                <div className="flex min-w-0 items-center gap-2.5">
                                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                                                        <Store className="size-4" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold">
                                                            {displayStoreName}
                                                        </p>
                                                        <p className="truncate text-xs text-muted-foreground">
                                                            {
                                                                activePreset.tagline
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="hidden items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground sm:flex">
                                                    <Search className="size-3" />
                                                    <span>Cari produk…</span>
                                                </div>
                                            </div>

                                            {/* Category Pills */}
                                            <div className="mt-3 flex flex-wrap gap-1.5">
                                                {activePreset.categories.map(
                                                    (cat, idx) => (
                                                        <span
                                                            key={cat}
                                                            className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                                                                idx === 0
                                                                    ? 'bg-foreground text-background'
                                                                    : 'border border-border bg-background text-muted-foreground'
                                                            }`}
                                                        >
                                                            {cat}
                                                        </span>
                                                    ),
                                                )}
                                            </div>

                                            {/* Product Grid */}
                                            <div className="mt-3 grid grid-cols-3 gap-2.5">
                                                {activePreset.products.map(
                                                    (product) => (
                                                        <div
                                                            key={product.name}
                                                            className="overflow-hidden rounded-lg border border-border/80 bg-card"
                                                        >
                                                            <div
                                                                className={`flex aspect-square items-center justify-center bg-gradient-to-br ${product.accent}`}
                                                            >
                                                                <Package className="size-6 text-foreground/45" />
                                                            </div>
                                                            <div className="p-2">
                                                                <p className="truncate text-[10px] text-muted-foreground">
                                                                    {
                                                                        product.category
                                                                    }
                                                                </p>
                                                                <p className="mt-0.5 truncate text-xs font-medium">
                                                                    {
                                                                        product.name
                                                                    }
                                                                </p>
                                                                <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                                                    {
                                                                        product.price
                                                                    }
                                                                </p>
                                                                <p className="text-[10px] text-muted-foreground">
                                                                    {
                                                                        product.stock
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Value Highlights Strip */}
                    <section className="border-b border-border/60 bg-muted/30">
                        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    &lt; 2 Menit
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    Dari pendaftaran sampai etalase siap
                                    dibagikan
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Multi-Toko
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    Kelola banyak brand & cabang dalam satu akun
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    100% Terisolasi
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    Subdomain dan data katalog terpisah tiap
                                    toko
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    2FA & Passkey
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    Standar keamanan modern plus login Google
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Features Section */}
                    <section id="fitur" className="scroll-mt-20 py-20 sm:py-24">
                        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                            <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
                                <Badge variant="outline" className="px-3 py-1">
                                    Fitur Lengkap
                                </Badge>
                                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                                    Semua yang Anda Butuhkan untuk Berjualan
                                    Online
                                </h2>
                                <p className="text-base text-muted-foreground">
                                    Dirancang agar pemilik bisnis bisa langsung
                                    fokus pada produk dan pelanggan, tanpa
                                    terbebani urusan teknis.
                                </p>
                            </div>

                            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {FEATURES.map((feature) => {
                                    const Icon = feature.icon;
                                    return (
                                        <div
                                            key={feature.title}
                                            className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:border-emerald-500/40 hover:shadow-md"
                                        >
                                            <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:text-emerald-400">
                                                <Icon className="size-5" />
                                            </span>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-lg font-semibold tracking-tight">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-sm leading-relaxed text-muted-foreground">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* How It Works Section */}
                    <section
                        id="cara-kerja"
                        className="scroll-mt-20 border-y border-border/60 bg-muted/30 py-20 sm:py-24"
                    >
                        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                            <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
                                <Badge variant="outline" className="px-3 py-1">
                                    Cara Kerja
                                </Badge>
                                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                                    Tiga Langkah Mudah Menuju Toko Online
                                    Pertama Anda
                                </h2>
                                <p className="text-base text-muted-foreground">
                                    Tanpa instalasi rumit. Ikuti alur singkat
                                    ini dan etalase Anda langsung online.
                                </p>
                            </div>

                            <div className="mt-14 grid gap-6 md:grid-cols-3">
                                {STEPS.map((step) => (
                                    <div
                                        key={step.number}
                                        className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
                                    >
                                        <span className="inline-flex w-fit items-center rounded-lg bg-emerald-500/10 px-3 py-1 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                                            Langkah {step.number}
                                        </span>
                                        <h3 className="text-xl font-semibold tracking-tight">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {step.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Audience & Dashboard Spotlight */}
                    <section
                        id="keunggulan"
                        className="scroll-mt-20 py-20 sm:py-24"
                    >
                        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                            <div className="flex flex-col gap-6 lg:col-span-6">
                                <Badge variant="outline" className="px-3 py-1">
                                    Cocok untuk Berbagai Skala Bisnis
                                </Badge>
                                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                                    Satu Dashboard Terpadu, Kendali Penuh atas
                                    Seluruh Toko Anda
                                </h2>
                                <p className="text-base leading-relaxed text-muted-foreground">
                                    Pantau jumlah produk aktif, kategori, dan
                                    akses langsung ke setiap etalase publik
                                    hanya dengan satu klik.
                                </p>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    {USE_CASES.map((item) => (
                                        <div
                                            key={item.title}
                                            className="flex flex-col gap-1.5 rounded-xl border border-border/80 bg-card p-4"
                                        >
                                            <div className="flex items-center gap-2">
                                                <Check className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                                <h3 className="text-sm font-semibold">
                                                    {item.title}
                                                </h3>
                                            </div>
                                            <p className="text-xs leading-relaxed text-muted-foreground">
                                                {item.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Dashboard Preview Card */}
                            <div className="lg:col-span-6">
                                <div className="rounded-2xl border border-border bg-card p-5 shadow-lg shadow-black/5 dark:shadow-black/30">
                                    <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                                        <div>
                                            <p className="text-sm font-semibold">
                                                Dashboard Merchant
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Kelola toko, kategori, dan
                                                produk dari satu tempat
                                            </p>
                                        </div>
                                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white">
                                            <Zap className="size-3.5" />
                                            Multi-Toko Aktif
                                        </span>
                                    </div>

                                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                        {[
                                            {
                                                name: 'Kopi Nusantara',
                                                domain: 'kopi-nusantara.toko.id',
                                                products: 28,
                                                active: 26,
                                                categories: 5,
                                            },
                                            {
                                                name: 'Batik Kirana',
                                                domain: 'batik-kirana.toko.id',
                                                products: 44,
                                                active: 40,
                                                categories: 6,
                                            },
                                        ].map((store) => (
                                            <div
                                                key={store.name}
                                                className="flex flex-col gap-3 rounded-xl border border-border/80 bg-background p-4"
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold">
                                                            {store.name}
                                                        </p>
                                                        <p className="truncate text-xs text-muted-foreground">
                                                            {store.domain}
                                                        </p>
                                                    </div>
                                                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                                        Aktif
                                                    </span>
                                                </div>

                                                <dl className="grid grid-cols-3 gap-1.5 text-center">
                                                    <div className="rounded-lg bg-muted/60 px-2 py-2">
                                                        <dt className="text-[10px] text-muted-foreground">
                                                            Produk
                                                        </dt>
                                                        <dd className="text-sm font-semibold">
                                                            {store.products}
                                                        </dd>
                                                    </div>
                                                    <div className="rounded-lg bg-muted/60 px-2 py-2">
                                                        <dt className="text-[10px] text-muted-foreground">
                                                            Aktif
                                                        </dt>
                                                        <dd className="text-sm font-semibold">
                                                            {store.active}
                                                        </dd>
                                                    </div>
                                                    <div className="rounded-lg bg-muted/60 px-2 py-2">
                                                        <dt className="text-[10px] text-muted-foreground">
                                                            Kategori
                                                        </dt>
                                                        <dd className="text-sm font-semibold">
                                                            {store.categories}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section
                        id="faq"
                        className="scroll-mt-20 border-t border-border/60 bg-muted/30 py-20 sm:py-24"
                    >
                        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col items-center gap-3 text-center">
                                <Badge variant="outline" className="px-3 py-1">
                                    Pertanyaan Umum
                                </Badge>
                                <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                                    Masih Ada Pertanyaan?
                                </h2>
                                <p className="text-base text-muted-foreground">
                                    Berikut jawaban singkat atas hal-hal yang
                                    paling sering ditanyakan calon pengguna.
                                </p>
                            </div>

                            <div className="mt-12 flex flex-col gap-3">
                                {FAQS.map((faq, index) => {
                                    const isOpen = openFaqIndex === index;
                                    return (
                                        <div
                                            key={faq.question}
                                            className="overflow-hidden rounded-xl border border-border bg-card"
                                        >
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                onClick={() =>
                                                    setOpenFaqIndex(
                                                        isOpen ? null : index,
                                                    )
                                                }
                                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition-colors hover:bg-muted/40 sm:text-base"
                                            >
                                                <span>{faq.question}</span>
                                                <ChevronDown
                                                    className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                                                        isOpen
                                                            ? 'rotate-180'
                                                            : ''
                                                    }`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <div className="border-t border-border/60 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                                                    {faq.answer}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Final Conversion CTA */}
                    <section className="py-20 sm:py-24">
                        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                            <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-zinc-950 px-6 py-14 text-center text-white shadow-xl sm:px-12 sm:py-16 dark:border-emerald-500/30 dark:bg-zinc-900">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.28),transparent_55%)]"
                                />
                                <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
                                    <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                                        Siap Membawa Bisnis Anda ke Level
                                        Berikutnya?
                                    </h2>
                                    <p className="text-base text-zinc-300">
                                        Buat toko online profesional dengan
                                        subdomain pilihan Anda hari ini. Cepat
                                        disiapkan, mudah dikelola, dan siap
                                        menyambut pelanggan baru.
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                                        {auth.user ? (
                                            <Button
                                                asChild
                                                size="lg"
                                                className="h-11 bg-emerald-500 px-6 text-zinc-950 hover:bg-emerald-400"
                                            >
                                                <Link
                                                    href={dashboard()}
                                                    prefetch
                                                >
                                                    Buka Dashboard
                                                    <ArrowRight className="size-4" />
                                                </Link>
                                            </Button>
                                        ) : (
                                            <>
                                                <Button
                                                    asChild
                                                    size="lg"
                                                    className="h-11 bg-emerald-500 px-6 font-semibold text-zinc-950 hover:bg-emerald-400"
                                                >
                                                    <Link
                                                        href={register()}
                                                        prefetch
                                                    >
                                                        Buat Toko Gratis
                                                        Sekarang
                                                        <ArrowRight className="size-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    size="lg"
                                                    variant="outline"
                                                    className="h-11 border-white/20 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
                                                >
                                                    <Link
                                                        href={login()}
                                                        prefetch
                                                    >
                                                        Masuk ke Akun
                                                    </Link>
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-border bg-background">
                    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
                        <div className="flex items-center gap-2.5">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                                <AppLogoIcon className="size-4 fill-current" />
                            </span>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold">
                                    {brandName}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    Platform Toko Online Multi-Tenant
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                            <a href="#fitur" className="hover:text-foreground">
                                Fitur
                            </a>
                            <a
                                href="#cara-kerja"
                                className="hover:text-foreground"
                            >
                                Cara Kerja
                            </a>
                            <a
                                href="#keunggulan"
                                className="hover:text-foreground"
                            >
                                Keunggulan
                            </a>
                            <a href="#faq" className="hover:text-foreground">
                                FAQ
                            </a>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            © {new Date().getFullYear()} {brandName}. Semua hak
                            dilindungi.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
