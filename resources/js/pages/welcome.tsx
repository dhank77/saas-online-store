import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    ChevronDown,
    Globe,
    Lock,
    Menu,
    Moon,
    Phone,
    Search,
    Store,
    Sun,
    X,
} from 'lucide-react';
import { useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { dashboard, login, register } from '@/routes';

type DemoProduct = {
    id: string;
    name: string;
    category: string;
    price: string;
    stock: number;
    note: string;
    swatch: string;
};

type DemoStore = {
    name: string;
    tagline: string;
    phone: string;
    city: string;
    categories: string[];
    products: DemoProduct[];
};

const DEMO_STORES: DemoStore[] = [
    {
        name: 'Kopi Nusantara',
        tagline:
            'Biji kopi single-origin disangrai segar setiap pekan dari petani Gayo, Toraja, dan Flores.',
        phone: '0812-3456-7890',
        city: 'Bandung',
        categories: ['Semua', 'Arabika', 'Seduh', 'Bundling'],
        products: [
            {
                id: 'gayo-wine',
                name: 'Gayo Wine Process 250g',
                category: 'Arabika',
                price: 'Rp 95.000',
                stock: 24,
                note: 'Berry, cokelat hitam, medium roast',
                swatch: 'bg-[#E9DFCE] text-[#3B2A1A] dark:bg-[#2B241C] dark:text-[#E7D8C3]',
            },
            {
                id: 'toraja-sapan',
                name: 'Toraja Sapan Washed 250g',
                category: 'Arabika',
                price: 'Rp 88.000',
                stock: 18,
                note: 'Jeruk manis, rempah lembut, bersih',
                swatch: 'bg-[#DCE6DF] text-[#173529] dark:bg-[#192B24] dark:text-[#CFE3D6]',
            },
            {
                id: 'drip-box',
                name: 'Drip Bag Harian (Isi 10)',
                category: 'Seduh',
                price: 'Rp 65.000',
                stock: 42,
                note: 'Siap seduh di kantor atau perjalanan',
                swatch: 'bg-[#EAE4DB] text-[#2D2926] dark:bg-[#262320] dark:text-[#E2DCD4]',
            },
            {
                id: 'tasting-flight',
                name: 'Paket Cicip 3 Daerah',
                category: 'Bundling',
                price: 'Rp 185.000',
                stock: 11,
                note: '3 × 100g Gayo, Toraja, dan Bajawa',
                swatch: 'bg-[#E5D7C6] text-[#3D2817] dark:bg-[#2E241B] dark:text-[#E8D6C2]',
            },
        ],
    },
    {
        name: 'Batik Kirana',
        tagline:
            'Busana batik cap dan tulis modern buatan perajin Solo dengan potongan siap pakai.',
        phone: '0813-9876-5432',
        city: 'Surakarta',
        categories: ['Semua', 'Outer', 'Kemeja', 'Aksesoris'],
        products: [
            {
                id: 'outer-parang',
                name: 'Outer Parang Linen',
                category: 'Outer',
                price: 'Rp 285.000',
                stock: 12,
                note: 'Katun linen adem, saku samping',
                swatch: 'bg-[#DFE2EA] text-[#1F273B] dark:bg-[#1E222E] dark:text-[#D7DDF0]',
            },
            {
                id: 'kemeja-kawung',
                name: 'Kemeja Kawung Slim',
                category: 'Kemeja',
                price: 'Rp 240.000',
                stock: 19,
                note: 'Katun primisima, jahitan halus',
                swatch: 'bg-[#EAE0D0] text-[#3A2C1A] dark:bg-[#2B241B] dark:text-[#E8DAC6]',
            },
            {
                id: 'scarf-sutra',
                name: 'Selendang Sutra Tulis',
                category: 'Aksesoris',
                price: 'Rp 175.000',
                stock: 9,
                note: 'Pewarna alami indigo dan soga',
                swatch: 'bg-[#EADCE0] text-[#3F1F28] dark:bg-[#2E1E23] dark:text-[#EED6DD]',
            },
            {
                id: 'vest-truntum',
                name: 'Vest Truntum Tenun',
                category: 'Outer',
                price: 'Rp 310.000',
                stock: 6,
                note: 'Edisi terbatas perajin Laweyan',
                swatch: 'bg-[#DCE5DF] text-[#183328] dark:bg-[#1A2922] dark:text-[#CFE2D7]',
            },
        ],
    },
    {
        name: 'Karya Keramik',
        tagline:
            'Peralatan makan dan vas keramik stoneware buatan tangan untuk meja makan dan kafe.',
        phone: '0815-2233-4455',
        city: 'Yogyakarta',
        categories: ['Semua', 'Mug', 'Piring', 'Vas'],
        products: [
            {
                id: 'mug-matcha',
                name: 'Mug Matcha Matte 280ml',
                category: 'Mug',
                price: 'Rp 115.000',
                stock: 16,
                note: 'Glasir doff tahan panas & microwave',
                swatch: 'bg-[#DCE5DC] text-[#1D3520] dark:bg-[#1B2B1E] dark:text-[#D2E4D4]',
            },
            {
                id: 'piring-oval',
                name: 'Piring Saji Oval 28cm',
                category: 'Piring',
                price: 'Rp 160.000',
                stock: 11,
                note: 'Bintik tanah liat alami, pinggir tipis',
                swatch: 'bg-[#E8E2D7] text-[#312B23] dark:bg-[#27231D] dark:text-[#E5DDD1]',
            },
            {
                id: 'vas-sand',
                name: 'Vas Leher Ramping Sand',
                category: 'Vas',
                price: 'Rp 195.000',
                stock: 7,
                note: 'Tinggi 22cm, tekstur pasir halus',
                swatch: 'bg-[#E9DDD0] text-[#3B2B1D] dark:bg-[#2C231B] dark:text-[#EAD9C8]',
            },
            {
                id: 'cangkir-espresso',
                name: 'Set Cangkir Espresso (2 pcs)',
                category: 'Mug',
                price: 'Rp 145.000',
                stock: 20,
                note: 'Kapasitas 90ml dengan tatakan',
                swatch: 'bg-[#DDE3E8] text-[#1E2B36] dark:bg-[#1C242B] dark:text-[#D4DFE8]',
            },
        ],
    },
];

const CAPABILITIES = [
    {
        title: 'Subdomain unik yang langsung aktif',
        detail: 'Setiap toko mendapatkan alamat web sendiri begitu dibuat. Sistem mengecek ketersediaan subdomain secara langsung sehingga link toko siap ditempel di bio Instagram, TikTok, dan WhatsApp.',
        tag: 'Multi-tenant domain',
    },
    {
        title: 'Banyak brand dalam satu dashboard',
        detail: 'Kelola lebih dari satu toko atau cabang tanpa keluar-masuk akun. Setiap toko memiliki daftar produk, kategori, kontak, dan status aktif/nonaktif yang sepenuhnya terpisah.',
        tag: 'Isolasi data per toko',
    },
    {
        title: 'Katalog Rupiah, foto, dan stok yang rapi',
        detail: 'Perbarui harga, jumlah stok, gambar produk, dan status tayang dalam beberapa klik. Produk yang habis atau sedang dinonaktifkan tidak akan membingungkan calon pembeli.',
        tag: 'Manajemen katalog',
    },
    {
        title: 'Pencarian dan filter kategori instan',
        detail: 'Pengunjung etalase dapat menyaring produk berdasarkan kategori dan mencari nama barang secara langsung tanpa memuat ulang halaman.',
        tag: 'Pengalaman pembeli',
    },
    {
        title: 'Perlindungan akun berstandar modern',
        detail: 'Masuk cepat menggunakan akun Google, aktifkan autentikasi dua faktor (2FA), atau gunakan Passkey agar kendali atas seluruh toko Anda tetap aman.',
        tag: 'Google Auth · 2FA · Passkey',
    },
];

const DASHBOARD_ROWS = [
    {
        name: 'Kopi Nusantara',
        domain: 'kopi-nusantara.toko.id',
        status: 'Aktif',
        products: 28,
        activeProducts: 26,
        categories: 4,
    },
    {
        name: 'Batik Kirana',
        domain: 'batik-kirana.toko.id',
        status: 'Aktif',
        products: 44,
        activeProducts: 40,
        categories: 6,
    },
    {
        name: 'Karya Keramik',
        domain: 'karya-keramik.toko.id',
        status: 'Aktif',
        products: 19,
        activeProducts: 19,
        categories: 3,
    },
];

const FAQS = [
    {
        question:
            'Apakah saya bisa membuat lebih dari satu toko dalam satu akun?',
        answer: 'Ya. Anda dapat membuat dan mengelola beberapa toko sekaligus dari satu dashboard. Setiap toko memiliki subdomain, kategori, kontak, dan daftar produknya masing-masing secara terpisah.',
    },
    {
        question: 'Bagaimana cara kerja subdomain untuk etalase toko saya?',
        answer: 'Saat Anda membuat toko baru, slug dan subdomain unik disiapkan otomatis dengan pengecekan ketersediaan langsung. Begitu toko berstatus aktif, halaman etalase publik langsung bisa dibuka pelanggan.',
    },
    {
        question:
            'Apakah saya perlu mengerti coding atau menyewa hosting sendiri?',
        answer: 'Tidak perlu. Seluruh tampilan etalase, dashboard pengelolaan produk, serta infrastruktur subdomain sudah siap pakai. Anda cukup mengisi profil toko, kategori, dan produk.',
    },
    {
        question:
            'Apakah tampilan etalase nyaman dibuka pelanggan dari smartphone?',
        answer: 'Ya. Etalase dirancang ringan dan responsif untuk layar ponsel maupun desktop, sehingga calon pembeli yang datang dari WhatsApp atau media sosial dapat langsung mencari produk tanpa hambatan.',
    },
    {
        question: 'Bagaimana keamanan akun dan data toko saya dijaga?',
        answer: 'Data setiap toko terisolasi per tenant. Akun Anda juga dapat diamankan dengan masuk melalui Google, autentikasi dua faktor (2FA), serta Passkey.',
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
    const [selectedStoreIndex, setSelectedStoreIndex] = useState(0);
    const [customStoreName, setCustomStoreName] = useState(DEMO_STORES[0].name);
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const activeStore = DEMO_STORES[selectedStoreIndex];
    const displayStoreName = customStoreName.trim() || activeStore.name;
    const previewSlug = toSubdomainSlug(displayStoreName);

    const filteredProducts = activeStore.products.filter((product) => {
        const matchesCategory =
            activeCategory === 'Semua' || product.category === activeCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesQuery =
            query === '' ||
            product.name.toLowerCase().includes(query) ||
            product.note.toLowerCase().includes(query);

        return matchesCategory && matchesQuery;
    });

    function handleSelectStore(index: number) {
        setSelectedStoreIndex(index);
        setCustomStoreName(DEMO_STORES[index].name);
        setActiveCategory('Semua');
        setSearchQuery('');
    }

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    return (
        <>
            <Head title="Platform Toko Online Multi-Tenant dengan Subdomain Sendiri" />

            <div className="min-h-screen bg-[#F6F3EC] text-[#171614] selection:bg-[#0F3D2E] selection:text-[#F6F3EC] dark:bg-[#11100E] dark:text-[#F4F0E8] dark:selection:bg-[#E0A444] dark:selection:text-[#11100E]">
                {/* Header */}
                <header className="sticky top-0 z-40 border-b border-[#171614]/12 bg-[#F6F3EC] dark:border-[#F4F0E8]/12 dark:bg-[#11100E]">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="flex items-center gap-2.5">
                            <span className="flex size-8 items-center justify-center rounded-md bg-[#0F3D2E] text-[#F6F3EC] dark:bg-[#E0A444] dark:text-[#11100E]">
                                <AppLogoIcon className="size-4 fill-current" />
                            </span>
                            <span className="font-display text-base font-bold tracking-[-0.02em]">
                                {brandName}
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-8 text-sm font-medium text-[#4D4A43] md:flex dark:text-[#B9B3A7]">
                            <a
                                href="#etalase"
                                className="transition-colors hover:text-[#171614] dark:hover:text-[#F4F0E8]"
                            >
                                Etalase
                            </a>
                            <a
                                href="#kemampuan"
                                className="transition-colors hover:text-[#171614] dark:hover:text-[#F4F0E8]"
                            >
                                Kemampuan
                            </a>
                            <a
                                href="#alur"
                                className="transition-colors hover:text-[#171614] dark:hover:text-[#F4F0E8]"
                            >
                                Alur Kerja
                            </a>
                            <a
                                href="#faq"
                                className="transition-colors hover:text-[#171614] dark:hover:text-[#F4F0E8]"
                            >
                                Tanya Jawab
                            </a>
                        </nav>

                        <div className="hidden items-center gap-2 md:flex">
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
                                className="text-[#4D4A43] hover:bg-[#171614]/8 hover:text-[#171614] dark:text-[#B9B3A7] dark:hover:bg-[#F4F0E8]/10 dark:hover:text-[#F4F0E8]"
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
                                    className="rounded-md bg-[#0F3D2E] px-4 text-[#F6F3EC] hover:bg-[#15523E] dark:bg-[#E0A444] dark:text-[#11100E] dark:hover:bg-[#EAB45C]"
                                >
                                    <Link href={dashboard()} prefetch>
                                        Buka Dashboard
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        asChild
                                        variant="ghost"
                                        className="text-[#171614] hover:bg-[#171614]/8 dark:text-[#F4F0E8] dark:hover:bg-[#F4F0E8]/10"
                                    >
                                        <Link href={login()} prefetch>
                                            Masuk
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        className="rounded-md bg-[#0F3D2E] px-4 text-[#F6F3EC] hover:bg-[#15523E] dark:bg-[#E0A444] dark:text-[#11100E] dark:hover:bg-[#EAB45C]"
                                    >
                                        <Link href={register()} prefetch>
                                            Buat Toko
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
                                aria-label="Buka menu navigasi"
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
                        <div className="border-t border-[#171614]/12 bg-[#F6F3EC] px-4 py-4 md:hidden dark:border-[#F4F0E8]/12 dark:bg-[#11100E]">
                            <div className="flex flex-col gap-2">
                                <a
                                    href="#etalase"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-medium text-[#4D4A43] hover:bg-[#171614]/6 hover:text-[#171614] dark:text-[#B9B3A7] dark:hover:bg-[#F4F0E8]/8 dark:hover:text-[#F4F0E8]"
                                >
                                    Etalase
                                </a>
                                <a
                                    href="#kemampuan"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-medium text-[#4D4A43] hover:bg-[#171614]/6 hover:text-[#171614] dark:text-[#B9B3A7] dark:hover:bg-[#F4F0E8]/8 dark:hover:text-[#F4F0E8]"
                                >
                                    Kemampuan
                                </a>
                                <a
                                    href="#alur"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-medium text-[#4D4A43] hover:bg-[#171614]/6 hover:text-[#171614] dark:text-[#B9B3A7] dark:hover:bg-[#F4F0E8]/8 dark:hover:text-[#F4F0E8]"
                                >
                                    Alur Kerja
                                </a>
                                <a
                                    href="#faq"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-medium text-[#4D4A43] hover:bg-[#171614]/6 hover:text-[#171614] dark:text-[#B9B3A7] dark:hover:bg-[#F4F0E8]/8 dark:hover:text-[#F4F0E8]"
                                >
                                    Tanya Jawab
                                </a>
                                <div className="mt-2 flex flex-col gap-2 border-t border-[#171614]/12 pt-3 dark:border-[#F4F0E8]/12">
                                    {auth.user ? (
                                        <Button
                                            asChild
                                            className="w-full bg-[#0F3D2E] text-[#F6F3EC] hover:bg-[#15523E] dark:bg-[#E0A444] dark:text-[#11100E]"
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
                                                className="w-full border-[#171614]/20 bg-transparent dark:border-[#F4F0E8]/20"
                                            >
                                                <Link href={login()}>
                                                    Masuk
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                className="w-full bg-[#0F3D2E] text-[#F6F3EC] hover:bg-[#15523E] dark:bg-[#E0A444] dark:text-[#11100E]"
                                            >
                                                <Link href={register()}>
                                                    Buat Toko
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
                    {/* First Viewport: Editorial Thesis + Working Subdomain Action + Live Storefront Stage */}
                    <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-24 lg:px-8">
                        <div className="grid items-end gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                                <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[4rem]">
                                    Toko online dengan subdomain sendiri, siap
                                    dibagikan hari ini.
                                </h1>
                            </div>

                            <div className="flex flex-col gap-5 lg:col-span-5 lg:pb-1">
                                <p className="max-w-md text-base leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                    Kelola satu atau beberapa etalase, susun
                                    kategori, dan perbarui stok produk dari satu
                                    dashboard tanpa pusing urusan server.
                                </p>

                                {/* Working Primary Action: Subdomain Claim Bar */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
                                        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#171614]/20 bg-[#FCFBF8] px-3 py-2.5 focus-within:border-[#0F3D2E] focus-within:ring-2 focus-within:ring-[#0F3D2E]/20 dark:border-[#F4F0E8]/20 dark:bg-[#191815] dark:focus-within:border-[#E0A444] dark:focus-within:ring-[#E0A444]/25">
                                            <Globe className="size-4 shrink-0 text-[#0F3D2E] dark:text-[#E0A444]" />
                                            <input
                                                type="text"
                                                value={customStoreName}
                                                maxLength={32}
                                                onChange={(e) =>
                                                    setCustomStoreName(
                                                        e.target.value,
                                                    )
                                                }
                                                aria-label="Nama toko untuk pratinjau subdomain"
                                                placeholder="Ketik nama toko Anda"
                                                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-[#78746B] dark:placeholder:text-[#8E887D]"
                                            />
                                        </label>

                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-auto rounded-lg bg-[#0F3D2E] px-5 py-2.5 text-sm font-semibold text-[#F6F3EC] hover:bg-[#15523E] dark:bg-[#E0A444] dark:text-[#11100E] dark:hover:bg-[#EAB45C]"
                                        >
                                            <Link
                                                href={
                                                    auth.user
                                                        ? dashboard()
                                                        : register()
                                                }
                                                prefetch
                                            >
                                                {auth.user
                                                    ? 'Kelola Toko'
                                                    : 'Klaim Subdomain'}
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                    <p className="font-mono text-xs text-[#59554D] dark:text-[#A59F93]">
                                        Pratinjau alamat:{' '}
                                        <span className="font-medium text-[#0F3D2E] dark:text-[#E0A444]">
                                            https://{previewSlug}.toko.id
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Storefront Stage (Flat, Single-Layer, Real Working Filters) */}
                        <div
                            id="etalase"
                            className="mt-12 scroll-mt-24 overflow-hidden rounded-2xl border border-[#171614]/15 bg-[#FCFBF8] dark:border-[#F4F0E8]/15 dark:bg-[#191815]"
                        >
                            {/* Stage Top Bar: Address + Preset Switcher */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171614]/12 bg-[#EFECE3] px-4 py-3 sm:px-6 dark:border-[#F4F0E8]/12 dark:bg-[#141310]">
                                <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#4D4A43] dark:text-[#B9B3A7]">
                                    <Lock className="size-3.5 shrink-0 text-[#0F3D2E] dark:text-[#E0A444]" />
                                    <span className="truncate">
                                        https://
                                        <strong className="font-semibold text-[#171614] dark:text-[#F4F0E8]">
                                            {previewSlug}
                                        </strong>
                                        .toko.id
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="mr-1 text-xs text-[#59554D] dark:text-[#9E988D]">
                                        Contoh etalase interaktif:
                                    </span>
                                    {DEMO_STORES.map((store, index) => (
                                        <button
                                            key={store.name}
                                            type="button"
                                            onClick={() =>
                                                handleSelectStore(index)
                                            }
                                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                                selectedStoreIndex === index
                                                    ? 'bg-[#0F3D2E] text-[#F6F3EC] dark:bg-[#E0A444] dark:text-[#11100E]'
                                                    : 'border border-[#171614]/15 bg-transparent text-[#4D4A43] hover:border-[#171614]/35 hover:text-[#171614] dark:border-[#F4F0E8]/15 dark:text-[#B9B3A7] dark:hover:border-[#F4F0E8]/35 dark:hover:text-[#F4F0E8]'
                                            }`}
                                        >
                                            {store.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Storefront Header */}
                            <div className="border-b border-[#171614]/10 px-4 py-6 sm:px-6 dark:border-[#F4F0E8]/10">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div className="flex items-start gap-3.5">
                                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#0F3D2E] text-[#F6F3EC] dark:bg-[#E0A444] dark:text-[#11100E]">
                                            <Store className="size-5" />
                                        </span>
                                        <div>
                                            <h2 className="font-display text-xl font-bold tracking-[-0.02em]">
                                                {displayStoreName}
                                            </h2>
                                            <p className="mt-1 max-w-2xl text-sm text-[#4D4A43] dark:text-[#B9B3A7]">
                                                {activeStore.tagline}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs font-medium text-[#4D4A43] dark:text-[#B9B3A7]">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Phone className="size-3.5 text-[#0F3D2E] dark:text-[#E0A444]" />
                                            {activeStore.phone}
                                        </span>
                                        <span>{activeStore.city}</span>
                                    </div>
                                </div>

                                {/* Working Search & Category Filter */}
                                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="relative w-full sm:max-w-xs">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#6B675E] dark:text-[#9E988D]" />
                                        <input
                                            type="search"
                                            value={searchQuery}
                                            onChange={(e) =>
                                                setSearchQuery(e.target.value)
                                            }
                                            placeholder={`Cari di ${displayStoreName}…`}
                                            className="w-full rounded-lg border border-[#171614]/15 bg-[#F6F3EC] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#0F3D2E] dark:border-[#F4F0E8]/15 dark:bg-[#11100E] dark:focus:border-[#E0A444]"
                                        />
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        {activeStore.categories.map(
                                            (category) => (
                                                <button
                                                    key={category}
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveCategory(
                                                            category,
                                                        )
                                                    }
                                                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                                                        activeCategory ===
                                                        category
                                                            ? 'bg-[#171614] text-[#F6F3EC] dark:bg-[#F4F0E8] dark:text-[#11100E]'
                                                            : 'border border-[#171614]/15 text-[#4D4A43] hover:text-[#171614] dark:border-[#F4F0E8]/15 dark:text-[#B9B3A7] dark:hover:text-[#F4F0E8]'
                                                    }`}
                                                >
                                                    {category}
                                                </button>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Storefront Product Catalog (Hairline Grid, No Nested Cards) */}
                            {filteredProducts.length === 0 ? (
                                <div className="px-6 py-14 text-center">
                                    <p className="text-sm font-medium">
                                        Tidak ada produk yang cocok dengan “
                                        {searchQuery}”.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setActiveCategory('Semua');
                                        }}
                                        className="mt-2 text-xs font-semibold text-[#0F3D2E] underline underline-offset-4 dark:text-[#E0A444]"
                                    >
                                        Tampilkan semua produk
                                    </button>
                                </div>
                            ) : (
                                <div className="grid divide-y divide-[#171614]/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:divide-[#F4F0E8]/10">
                                    {filteredProducts.map((product) => (
                                        <div
                                            key={product.id}
                                            className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#F6F3EC]/70 dark:hover:bg-[#11100E]/50"
                                        >
                                            <div className="flex flex-col gap-3">
                                                <div
                                                    className={`flex aspect-[4/3] items-end justify-between rounded-xl p-3.5 ${product.swatch}`}
                                                >
                                                    <span className="text-xs font-semibold tracking-tight opacity-85">
                                                        {product.category}
                                                    </span>
                                                    <span className="font-mono text-[11px] tabular-nums opacity-75">
                                                        Stok {product.stock}
                                                    </span>
                                                </div>

                                                <div>
                                                    <h3 className="font-display text-base font-semibold tracking-[-0.01em]">
                                                        {product.name}
                                                    </h3>
                                                    <p className="mt-1 text-xs leading-relaxed text-[#59554D] dark:text-[#A59F93]">
                                                        {product.note}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between border-t border-[#171614]/8 pt-3 dark:border-[#F4F0E8]/8">
                                                <span className="font-mono text-sm font-semibold tabular-nums">
                                                    {product.price}
                                                </span>
                                                <span className="text-xs font-medium text-[#0F3D2E] dark:text-[#E0A444]">
                                                    Tersedia
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Committed Color Field: Deep Botanical Forest Band — Platform Capabilities */}
                    <section
                        id="kemampuan"
                        className="scroll-mt-16 bg-[#0F3D2E] py-20 text-[#F6F3EC] sm:py-28 dark:bg-[#0B2D22]"
                    >
                        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                            <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                                <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-balance sm:text-4xl">
                                    Dibangun untuk pemilik bisnis yang ingin
                                    bergerak cepat, bukan mengurus server.
                                </h2>
                                <p className="max-w-md text-base leading-relaxed text-[#C6DDD4]">
                                    Semua fondasi toko online—mulai dari isolasi
                                    multi-toko, subdomain publik, sampai
                                    keamanan akun—bekerja rapi di balik layar.
                                </p>
                                <div className="pt-2">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="rounded-md bg-[#E0A444] px-5 font-semibold text-[#11100E] hover:bg-[#EAB45C]"
                                    >
                                        <Link
                                            href={
                                                auth.user
                                                    ? dashboard()
                                                    : register()
                                            }
                                            prefetch
                                        >
                                            {auth.user
                                                ? 'Masuk ke Dashboard'
                                                : 'Mulai Gratis Sekarang'}
                                            <ArrowUpRight className="size-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            <div className="divide-y divide-[#F6F3EC]/15 border-t border-b border-[#F6F3EC]/15 lg:col-span-7">
                                {CAPABILITIES.map((item) => (
                                    <div
                                        key={item.title}
                                        className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                                    >
                                        <div className="sm:col-span-4">
                                            <span className="font-mono text-xs text-[#E0A444]">
                                                {item.tag}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-2 sm:col-span-8">
                                            <h3 className="font-display text-xl font-semibold tracking-[-0.015em]">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-[#CFE3DB]">
                                                {item.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Workflow + Single-Layer Merchant Ledger */}
                    <section
                        id="alur"
                        className="scroll-mt-16 border-b border-[#171614]/12 py-20 sm:py-28 dark:border-[#F4F0E8]/12"
                    >
                        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-balance sm:text-4xl">
                                    Tiga langkah dari pendaftaran hingga link
                                    etalase siap dibagikan.
                                </h2>
                            </div>

                            <div className="mt-12 grid divide-y divide-[#171614]/12 border-y border-[#171614]/12 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-[#F4F0E8]/12 dark:border-[#F4F0E8]/12">
                                <div className="flex flex-col gap-3 py-7 md:pr-8">
                                    <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                                        Daftar atau masuk via Google
                                    </h3>
                                    <p className="text-sm leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                        Buat akun dengan email atau langsung
                                        hubungkan akun Google Anda. Tidak ada
                                        proses pemasangan plugin atau tema yang
                                        berbelit.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-3 py-7 md:px-8">
                                    <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                                        Tentukan nama dan subdomain toko
                                    </h3>
                                    <p className="text-sm leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                        Isi profil singkat, nomor kontak, dan
                                        pilih subdomain yang mudah diingat
                                        pelanggan. Etalase langsung aktif di
                                        alamat tersebut.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-3 py-7 md:pl-8">
                                    <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                                        Susun katalog dan bagikan link
                                    </h3>
                                    <p className="text-sm leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                        Tambahkan kategori dan produk beserta
                                        foto serta stoknya, lalu bagikan link
                                        etalase ke WhatsApp, Instagram, atau
                                        TikTok Anda.
                                    </p>
                                </div>
                            </div>

                            {/* Single-Layer Merchant Dashboard Ledger */}
                            <div className="mt-16 overflow-hidden rounded-2xl border border-[#171614]/15 bg-[#FCFBF8] dark:border-[#F4F0E8]/15 dark:bg-[#191815]">
                                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171614]/12 px-5 py-4 sm:px-6 dark:border-[#F4F0E8]/12">
                                    <div>
                                        <h3 className="font-display text-lg font-bold tracking-[-0.015em]">
                                            Gambaran Dashboard Pemilik Toko
                                        </h3>
                                        <p className="text-xs text-[#59554D] dark:text-[#A59F93]">
                                            Contoh tampilan pengelolaan beberapa
                                            toko aktif dalam satu akun.
                                        </p>
                                    </div>
                                    <span className="font-mono text-xs text-[#0F3D2E] dark:text-[#E0A444]">
                                        3 toko dikelola
                                    </span>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="border-b border-[#171614]/10 bg-[#EFECE3]/60 text-xs font-medium text-[#59554D] dark:border-[#F4F0E8]/10 dark:bg-[#141310] dark:text-[#A59F93]">
                                            <tr>
                                                <th className="px-5 py-3 sm:px-6">
                                                    Toko & Subdomain
                                                </th>
                                                <th className="px-4 py-3">
                                                    Status
                                                </th>
                                                <th className="px-4 py-3 text-right">
                                                    Produk
                                                </th>
                                                <th className="px-4 py-3 text-right">
                                                    Tayang
                                                </th>
                                                <th className="px-5 py-3 text-right sm:px-6">
                                                    Kategori
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#171614]/10 dark:divide-[#F4F0E8]/10">
                                            {DASHBOARD_ROWS.map((row) => (
                                                <tr
                                                    key={row.name}
                                                    className="transition-colors hover:bg-[#F6F3EC]/70 dark:hover:bg-[#11100E]/50"
                                                >
                                                    <td className="px-5 py-4 sm:px-6">
                                                        <p className="font-semibold">
                                                            {row.name}
                                                        </p>
                                                        <p className="font-mono text-xs text-[#59554D] dark:text-[#A59F93]">
                                                            {row.domain}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D2E]/10 px-2.5 py-0.5 text-xs font-medium text-[#0F3D2E] dark:bg-[#E0A444]/15 dark:text-[#E0A444]">
                                                            <span className="size-1.5 rounded-full bg-current" />
                                                            {row.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-4 text-right font-mono tabular-nums">
                                                        {row.products}
                                                    </td>
                                                    <td className="px-4 py-4 text-right font-mono tabular-nums">
                                                        {row.activeProducts}
                                                    </td>
                                                    <td className="px-5 py-4 text-right font-mono tabular-nums sm:px-6">
                                                        {row.categories}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Editorial FAQ Section */}
                    <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
                        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                            <div className="flex flex-col gap-3 lg:col-span-4">
                                <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] sm:text-4xl">
                                    Pertanyaan sebelum memulai
                                </h2>
                                <p className="text-sm leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                    Hal-hal penting tentang subdomain,
                                    multi-toko, dan keamanan akun Anda.
                                </p>
                            </div>

                            <div className="divide-y divide-[#171614]/12 border-t border-b border-[#171614]/12 lg:col-span-8 dark:divide-[#F4F0E8]/12 dark:border-[#F4F0E8]/12">
                                {FAQS.map((faq, index) => {
                                    const isOpen = openFaqIndex === index;
                                    return (
                                        <div key={faq.question}>
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                onClick={() =>
                                                    setOpenFaqIndex(
                                                        isOpen ? null : index,
                                                    )
                                                }
                                                className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold tracking-[-0.01em] transition-colors hover:text-[#0F3D2E] sm:text-lg dark:hover:text-[#E0A444]"
                                            >
                                                <span>{faq.question}</span>
                                                <ChevronDown
                                                    className={`size-4 shrink-0 text-[#59554D] transition-transform duration-200 dark:text-[#A59F93] ${
                                                        isOpen
                                                            ? 'rotate-180'
                                                            : ''
                                                    }`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[#4D4A43] dark:text-[#B9B3A7]">
                                                    {faq.answer}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Anchored Closing Band */}
                    <section className="bg-[#0F3D2E] text-[#F6F3EC] dark:bg-[#0B2D22]">
                        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-end md:py-24 lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-balance sm:text-5xl">
                                    Buka etalase pertama Anda hari ini.
                                </h2>
                                <p className="mt-4 max-w-xl text-base text-[#C6DDD4]">
                                    Daftar dalam hitungan detik, tentukan
                                    subdomain toko Anda, dan mulai tampilkan
                                    produk terbaik kepada calon pembeli.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                {auth.user ? (
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-11 rounded-md bg-[#E0A444] px-6 font-semibold text-[#11100E] hover:bg-[#EAB45C]"
                                    >
                                        <Link href={dashboard()} prefetch>
                                            Buka Dashboard
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-11 rounded-md bg-[#E0A444] px-6 font-semibold text-[#11100E] hover:bg-[#EAB45C]"
                                        >
                                            <Link href={register()} prefetch>
                                                Buat Toko Gratis
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            size="lg"
                                            variant="outline"
                                            className="h-11 rounded-md border-[#F6F3EC]/25 bg-transparent px-6 text-[#F6F3EC] hover:bg-[#F6F3EC]/10 hover:text-[#F6F3EC]"
                                        >
                                            <Link href={login()} prefetch>
                                                Masuk
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Minimal Hairline Footer */}
                        <footer className="border-t border-[#F6F3EC]/12">
                            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#B6D2C7] sm:flex-row sm:items-center sm:px-6 lg:px-8">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex size-6 items-center justify-center rounded bg-[#E0A444] text-[#11100E]">
                                        <AppLogoIcon className="size-3.5 fill-current" />
                                    </span>
                                    <span className="font-display text-sm font-semibold text-[#F6F3EC]">
                                        {brandName}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-6">
                                    <a
                                        href="#etalase"
                                        className="hover:text-[#F6F3EC]"
                                    >
                                        Etalase
                                    </a>
                                    <a
                                        href="#kemampuan"
                                        className="hover:text-[#F6F3EC]"
                                    >
                                        Kemampuan
                                    </a>
                                    <a
                                        href="#alur"
                                        className="hover:text-[#F6F3EC]"
                                    >
                                        Alur Kerja
                                    </a>
                                    <a
                                        href="#faq"
                                        className="hover:text-[#F6F3EC]"
                                    >
                                        Tanya Jawab
                                    </a>
                                </div>

                                <p>
                                    © {new Date().getFullYear()} {brandName}.
                                </p>
                            </div>
                        </footer>
                    </section>
                </main>
            </div>
        </>
    );
}
