import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    ChevronDown,
    Copy,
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
import { dashboard, login, pricing, register } from '@/routes';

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
        name: 'Dapur Kue Sari',
        tagline:
            'Kue basah, bolu lembut, dan hampers rumahan yang dipanggang segar setiap pagi.',
        phone: '0812-3456-7890',
        city: 'Semarang',
        categories: ['Semua', 'Bolu', 'Kue Basah', 'Hampers'],
        products: [
            {
                id: 'bolu-pandan',
                name: 'Bolu Pandan Santan 20cm',
                category: 'Bolu',
                price: 'Rp 75.000',
                stock: 14,
                note: 'Wangi daun pandan asli, tekstur empuk tanpa pengawet.',
                swatch: 'bg-[#F8DFC1] text-[#5B2810] dark:bg-[#322417] dark:text-[#F5D9B8]',
            },
            {
                id: 'risol-mayo',
                name: 'Risol Mayo Smoked Beef (Isi 6)',
                category: 'Kue Basah',
                price: 'Rp 42.000',
                stock: 22,
                note: 'Kulit tipis gurih, isian padat cocok untuk suguhan keluarga.',
                swatch: 'bg-[#D8E4F8] text-[#14326E] dark:bg-[#1A263D] dark:text-[#CFE0FF]',
            },
            {
                id: 'brownies-fudge',
                name: 'Fudgy Brownies Almond',
                category: 'Bolu',
                price: 'Rp 85.000',
                stock: 9,
                note: 'Cokelat pekat dengan taburan kacang almond panggang.',
                swatch: 'bg-[#E2EBD9] text-[#1E4425] dark:bg-[#1C2D20] dark:text-[#D1E8D1]',
            },
            {
                id: 'paket-hampers',
                name: 'Hampers Kue Kering 3 Toples',
                category: 'Hampers',
                price: 'Rp 195.000',
                stock: 7,
                note: 'Nastar, kastengel, dan putri salju dalam kotak pita siap kirim.',
                swatch: 'bg-[#F5D5CE] text-[#5C1D13] dark:bg-[#351F1B] dark:text-[#F6CFC6]',
            },
        ],
    },
    {
        name: 'Kopi Senja',
        tagline:
            'Biji kopi sangrai segar dari petani Nusantara, siap seduh di rumah atau kedai.',
        phone: '0813-8877-6655',
        city: 'Bandung',
        categories: ['Semua', 'Arabika', 'Seduh', 'Paket'],
        products: [
            {
                id: 'gayo-wine',
                name: 'Gayo Wine Process 250g',
                category: 'Arabika',
                price: 'Rp 95.000',
                stock: 24,
                note: 'Aroma buah berry dan cokelat hitam, sangrai medium.',
                swatch: 'bg-[#F8DFC1] text-[#5B2810] dark:bg-[#322417] dark:text-[#F5D9B8]',
            },
            {
                id: 'toraja-sapan',
                name: 'Toraja Sapan Washed 250g',
                category: 'Arabika',
                price: 'Rp 88.000',
                stock: 18,
                note: 'Segar dengan sentuhan jeruk manis dan rempah lembut.',
                swatch: 'bg-[#E2EBD9] text-[#1E4425] dark:bg-[#1C2D20] dark:text-[#D1E8D1]',
            },
            {
                id: 'drip-harian',
                name: 'Kopi Drip Harian (Isi 10)',
                category: 'Seduh',
                price: 'Rp 65.000',
                stock: 40,
                note: 'Tinggal tuang air panas, praktis dibawa kerja atau traveling.',
                swatch: 'bg-[#D8E4F8] text-[#14326E] dark:bg-[#1A263D] dark:text-[#CFE0FF]',
            },
            {
                id: 'paket-cicip',
                name: 'Paket Cicip 3 Daerah',
                category: 'Paket',
                price: 'Rp 185.000',
                stock: 11,
                note: '3 bungkus @100g: Gayo, Toraja, dan Flores Bajawa.',
                swatch: 'bg-[#F5D5CE] text-[#5C1D13] dark:bg-[#351F1B] dark:text-[#F6CFC6]',
            },
        ],
    },
    {
        name: 'Batik Kirana',
        tagline:
            'Pakaian batik cap dan tulis modern buatan perajin Solo yang nyaman dipakai harian.',
        phone: '0815-2233-4455',
        city: 'Surakarta',
        categories: ['Semua', 'Outer', 'Kemeja', 'Aksesoris'],
        products: [
            {
                id: 'outer-parang',
                name: 'Outer Parang Linen',
                category: 'Outer',
                price: 'Rp 285.000',
                stock: 12,
                note: 'Bahan katun linen adem dengan saku kanan-kiri.',
                swatch: 'bg-[#D8E4F8] text-[#14326E] dark:bg-[#1A263D] dark:text-[#CFE0FF]',
            },
            {
                id: 'kemeja-kawung',
                name: 'Kemeja Kawung Lengan Pendek',
                category: 'Kemeja',
                price: 'Rp 240.000',
                stock: 19,
                note: 'Katun primisima halus, potongan rapi untuk kerja maupun santai.',
                swatch: 'bg-[#F8DFC1] text-[#5B2810] dark:bg-[#322417] dark:text-[#F5D9B8]',
            },
            {
                id: 'scarf-sutra',
                name: 'Selendang Sutra Tulis',
                category: 'Aksesoris',
                price: 'Rp 175.000',
                stock: 9,
                note: 'Pewarna alami indigo dan soga, lembut di kulit.',
                swatch: 'bg-[#F5D5CE] text-[#5C1D13] dark:bg-[#351F1B] dark:text-[#F6CFC6]',
            },
            {
                id: 'vest-truntum',
                name: 'Vest Truntum Tenun',
                category: 'Outer',
                price: 'Rp 310.000',
                stock: 6,
                note: 'Stok terbatas hasil karya perajin kampung Laweyan.',
                swatch: 'bg-[#E2EBD9] text-[#1E4425] dark:bg-[#1C2D20] dark:text-[#D1E8D1]',
            },
        ],
    },
];

const BENEFITS = [
    {
        label: 'STEMPEL LINK',
        title: 'Link toko sendiri, siap tempel di bio IG & WhatsApp',
        detail: 'Begitu toko dibuat, Anda langsung punya alamat khusus seperti dapur-kue-sari.toko.id. Tidak perlu lagi kirim foto dan daftar harga satu per satu di chat.',
    },
    {
        label: 'TAG HARGA RAPI',
        title: 'Ubah harga, foto, dan stok kapan saja',
        detail: 'Stok baru datang atau ada produk yang habis? Perbarui dari dashboard dalam hitungan detik agar pembeli selalu melihat informasi terbaru.',
    },
    {
        label: 'MULTI USAHA',
        title: 'Punya beberapa usaha? Urus semua dalam satu akun',
        detail: 'Jualan kue rumahan sekaligus katering, atau punya dua brand berbeda—kelola semuanya dari satu dashboard dengan etalase yang tetap terpisah rapi.',
    },
    {
        label: 'NYAMAN DI HP',
        title: 'Pembeli gampang cari barang dari ponsel',
        detail: 'Tampilan ringan dan bersih saat dibuka dari link WA, Instagram, atau TikTok. Pelanggan tinggal klik kategori atau ketik nama barang.',
    },
    {
        label: 'AKUN AMAN',
        title: 'Masuk cepat via Google, lengkap dengan 2FA & Passkey',
        detail: 'Login praktis memakai akun Google tanpa repot hafal banyak sandi, sekaligus tetap aman berkat dukungan autentikasi dua faktor dan Passkey.',
    },
];

const STEPS = [
    {
        stamp: 'DAFTAR',
        title: 'Buat akun pakai email atau Google',
        detail: 'Daftar dalam sekejap tanpa perlu paham coding, tanpa sewa hosting, dan tanpa pasang plugin tambahan.',
    },
    {
        stamp: 'CAP TOKO',
        title: 'Tulis nama usaha & pilih alamat link',
        detail: 'Isi profil singkat, nomor kontak, lalu pilih subdomain pilihan Anda. Link etalase langsung aktif.',
    },
    {
        stamp: 'BAGIKAN',
        title: 'Pajang produk & tempel link di bio',
        detail: 'Tambahkan foto, harga Rupiah, dan stok. Tinggal bagikan link toko Anda ke pelanggan di WA dan media sosial.',
    },
];

const FAQS = [
    {
        question:
            'Saya tidak mengerti coding, apa tetap bisa bikin toko di sini?',
        answer: 'Sangat bisa. Semua tampilan etalase dan halaman pengelolaannya sudah siap pakai. Anda tinggal isi nama toko, buat kategori, lalu masukkan foto dan harga produk seperti mengisi formulir biasa.',
    },
    {
        question:
            'Kalau saya punya lebih dari satu jenis usaha, apakah harus bikin akun baru?',
        answer: 'Tidak perlu. Satu akun bisa dipakai untuk mengelola beberapa toko sekaligus. Masing-masing toko tetap punya alamat subdomain, kategori, dan daftar produk sendiri.',
    },
    {
        question:
            'Bagaimana tampilannya kalau pelanggan klik link toko saya dari WhatsApp atau bio Instagram?',
        answer: 'Etalase dibuat ringan dan rapi di layar HP. Pembeli bisa langsung melihat daftar produk, menyaring kategori, mencari barang, serta melihat nomor kontak toko Anda.',
    },
    {
        question:
            'Apakah saya bisa menonaktifkan produk atau toko sementara saat sedang libur?',
        answer: 'Bisa. Anda dapat mengatur status aktif/nonaktif untuk setiap produk maupun toko kapan saja dari dashboard tanpa menghapus data yang sudah diunggah.',
    },
    {
        question: 'Apakah data toko dan akun saya aman?',
        answer: 'Ya. Setiap toko dikelola terpisah sesuai pemiliknya, dan akun Anda mendukung masuk lewat Google, autentikasi dua faktor (2FA), serta Passkey.',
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

export default function Welcome({
    centralDomain = 'toko.id',
}: {
    centralDomain?: string;
}) {
    const { auth, name } = usePage().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const brandName = name || 'TokoOnline';

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedStoreIndex, setSelectedStoreIndex] = useState(0);
    const [customStoreName, setCustomStoreName] = useState(DEMO_STORES[0].name);
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProductId, setSelectedProductId] = useState<string | null>(
        null,
    );
    const [copiedLink, setCopiedLink] = useState(false);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const activeStore = DEMO_STORES[selectedStoreIndex];
    const displayStoreName = customStoreName.trim() || activeStore.name;
    const previewSlug = toSubdomainSlug(displayStoreName);
    const previewUrl = `https://${previewSlug}.${centralDomain}`;
    const claimRegisterRoute = register({
        query: {
            store_name: displayStoreName,
            store_slug: previewSlug,
        },
    });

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

    const selectedProduct =
        activeStore.products.find((item) => item.id === selectedProductId) ??
        null;

    function handleSelectStore(index: number) {
        setSelectedStoreIndex(index);
        setCustomStoreName(DEMO_STORES[index].name);
        setActiveCategory('Semua');
        setSearchQuery('');
        setSelectedProductId(null);
    }

    function handleCopyPreviewUrl() {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            void navigator.clipboard.writeText(previewUrl);
        }
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 1800);
    }

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    return (
        <>
            <Head title="Buat Toko Online Sendiri untuk UMKM & Brand Lokal" />

            <div className="min-h-screen bg-[#F5EFE2] text-[#1A1815] selection:bg-[#D13B24] selection:text-[#FFF9EE] dark:bg-[#141210] dark:text-[#F5EFE2] dark:selection:bg-[#E5533B] dark:selection:text-[#141210]">
                {/* Header with Perforated Dashed Rule */}
                <header className="sticky top-0 z-40 border-b-2 border-dashed border-[#1A1815]/20 bg-[#F5EFE2] dark:border-[#F5EFE2]/20 dark:bg-[#141210]">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="flex items-center gap-2.5">
                            <span className="flex size-8 -rotate-3 items-center justify-center rounded-md bg-[#D13B24] text-[#FFF9EE] dark:bg-[#E5533B] dark:text-[#141210]">
                                <AppLogoIcon className="size-4 fill-current" />
                            </span>
                            <span className="font-display text-base font-extrabold tracking-[-0.02em]">
                                {brandName}
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#544D44] md:flex dark:text-[#BDB5A9]">
                            <a
                                href="#coba-stempel"
                                className="transition-colors hover:text-[#1A1815] dark:hover:text-[#F5EFE2]"
                            >
                                Coba Stempel
                            </a>
                            <a
                                href="#kenapa"
                                className="transition-colors hover:text-[#1A1815] dark:hover:text-[#F5EFE2]"
                            >
                                Kenapa di Sini
                            </a>
                            <a
                                href="#cara-mulai"
                                className="transition-colors hover:text-[#1A1815] dark:hover:text-[#F5EFE2]"
                            >
                                Cara Mulai
                            </a>
                            <a
                                href="#faq"
                                className="transition-colors hover:text-[#1A1815] dark:hover:text-[#F5EFE2]"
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
                                className="hidden font-semibold text-[#1A1815] hover:bg-[#1A1815]/8 sm:inline-flex dark:text-[#F5EFE2] dark:hover:bg-[#F5EFE2]/10"
                            >
                                <Link href={pricing()} prefetch>
                                    Harga
                                </Link>
                            </Button>

                            {auth.user ? (
                                <Button
                                    asChild
                                    className="rounded-lg bg-[#1B4FD8] px-4 font-bold text-[#FFF9EE] hover:bg-[#1540B0] dark:bg-[#3B6FF0] dark:text-[#FFF9EE] dark:hover:bg-[#5280F5]"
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
                                        className="font-semibold text-[#1A1815] hover:bg-[#1A1815]/8 dark:text-[#F5EFE2] dark:hover:bg-[#F5EFE2]/10"
                                    >
                                        <Link href={login()} prefetch>
                                            Masuk
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        className="rounded-lg bg-[#1B4FD8] px-4 font-bold text-[#FFF9EE] hover:bg-[#1540B0] dark:bg-[#3B6FF0] dark:text-[#FFF9EE] dark:hover:bg-[#5280F5]"
                                    >
                                        <Link href={register()} prefetch>
                                            Buat Toko Gratis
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
                        <div className="border-t-2 border-dashed border-[#1A1815]/15 bg-[#F5EFE2] px-4 py-4 md:hidden dark:border-[#F5EFE2]/15 dark:bg-[#141210]">
                            <div className="flex flex-col gap-2">
                                <a
                                    href="#coba-stempel"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-semibold text-[#544D44] hover:bg-[#1A1815]/6 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/8 dark:hover:text-[#F5EFE2]"
                                >
                                    Coba Stempel
                                </a>
                                <a
                                    href="#kenapa"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-semibold text-[#544D44] hover:bg-[#1A1815]/6 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/8 dark:hover:text-[#F5EFE2]"
                                >
                                    Kenapa di Sini
                                </a>
                                <a
                                    href="#cara-mulai"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-semibold text-[#544D44] hover:bg-[#1A1815]/6 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/8 dark:hover:text-[#F5EFE2]"
                                >
                                    Cara Mulai
                                </a>
                                <a
                                    href="#faq"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-md px-2 py-2 text-sm font-semibold text-[#544D44] hover:bg-[#1A1815]/6 hover:text-[#1A1815] dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/8 dark:hover:text-[#F5EFE2]"
                                >
                                    Tanya Jawab
                                </a>
                                <div className="mt-2 flex flex-col gap-2 border-t-2 border-dashed border-[#1A1815]/15 pt-3 dark:border-[#F5EFE2]/15">
                                    {auth.user ? (
                                        <Button
                                            asChild
                                            className="w-full bg-[#1B4FD8] font-bold text-[#FFF9EE] hover:bg-[#1540B0]"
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
                                                className="w-full border-2 border-[#1A1815]/25 bg-transparent font-semibold dark:border-[#F5EFE2]/25"
                                            >
                                                <Link href={login()}>
                                                    Masuk
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                className="w-full bg-[#1B4FD8] font-bold text-[#FFF9EE] hover:bg-[#1540B0]"
                                            >
                                                <Link href={register()}>
                                                    Buat Toko Gratis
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
                    {/* First Viewport: Stamp Headline + Label Input Bar + Perforated Storefront Sheet */}
                    <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-24 lg:px-8">
                        <div className="grid items-end gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                                <h1 className="font-display text-4xl leading-[1.03] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.85rem]">
                                    Cap nama usaha Anda,{' '}
                                    <span className="inline-block -rotate-1 rounded-md bg-[#D13B24] px-3 py-0.5 text-[#FFF9EE] dark:bg-[#E5533B] dark:text-[#141210]">
                                        langsung jadi
                                    </span>{' '}
                                    etalase siap jual.
                                </h1>
                            </div>

                            <div className="flex flex-col gap-4 lg:col-span-5 lg:pb-1">
                                <p className="max-w-md text-base leading-relaxed text-[#4A443C] dark:text-[#C5BEB2]">
                                    Seperti label kemasan yang rapi: ketik nama
                                    toko, dapatkan link subdomain sendiri, lalu
                                    tempel di bio Instagram dan WhatsApp.
                                </p>

                                {/* Tactile Label Input Bar */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex flex-col gap-2 rounded-xl border-2 border-[#1A1815] bg-[#FFFDF7] p-2 sm:flex-row sm:items-stretch dark:border-[#F5EFE2]/30 dark:bg-[#1C1916]">
                                        <label className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2">
                                            <Globe className="size-4 shrink-0 text-[#1B4FD8] dark:text-[#6694FF]" />
                                            <input
                                                type="text"
                                                value={customStoreName}
                                                maxLength={32}
                                                onChange={(e) =>
                                                    setCustomStoreName(
                                                        e.target.value,
                                                    )
                                                }
                                                aria-label="Ketik nama usaha Anda untuk melihat pratinjau link toko"
                                                placeholder="Tulis nama usaha Anda…"
                                                className="w-full min-w-0 bg-transparent text-sm font-bold outline-none placeholder:font-normal placeholder:text-[#847C71] dark:placeholder:text-[#968E83]"
                                            />
                                        </label>

                                        <Button
                                            asChild
                                            size="lg"
                                            className="h-auto rounded-lg bg-[#D13B24] px-5 py-2.5 text-sm font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210] dark:hover:bg-[#EF6852]"
                                        >
                                            <Link
                                                href={
                                                    auth.user
                                                        ? dashboard()
                                                        : claimRegisterRoute
                                                }
                                                prefetch
                                            >
                                                {auth.user
                                                    ? 'Kelola Toko'
                                                    : 'Klaim Link Toko'}
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#544D44] dark:text-[#B4ACA0]">
                                        <span className="font-mono">
                                            Alamat pratinjau:{' '}
                                            <strong className="font-semibold text-[#1B4FD8] dark:text-[#7AA3FF]">
                                                {previewUrl}
                                            </strong>
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleCopyPreviewUrl}
                                            className="inline-flex items-center gap-1 font-semibold text-[#D13B24] underline-offset-4 hover:underline dark:text-[#F0715B]"
                                        >
                                            {copiedLink ? (
                                                <>
                                                    <Check className="size-3.5" />
                                                    Disalin
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="size-3.5" />
                                                    Salin contoh link
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Packaging Label Sheet — Interactive Storefront */}
                        <div
                            id="coba-stempel"
                            className="mt-10 scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#1A1815] bg-[#FFFDF7] dark:border-[#F5EFE2]/25 dark:bg-[#1C1916]"
                        >
                            {/* Cobalt Shipping-Label Strip */}
                            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1B4FD8] px-4 py-3 text-[#FFF9EE] sm:px-6 dark:bg-[#173FA8]">
                                <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
                                    <Lock className="size-3.5 shrink-0 text-[#FDE047]" />
                                    <span className="truncate">
                                        https://
                                        <strong className="font-bold underline decoration-[#FDE047]/70 underline-offset-2">
                                            {previewSlug}
                                        </strong>
                                        .{centralDomain}
                                    </span>
                                    <span className="hidden rounded bg-[#FFF9EE]/15 px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase sm:inline-block">
                                        Etalase Aktif
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="mr-1 text-xs text-[#DBE6FF]">
                                        Contoh usaha:
                                    </span>
                                    {DEMO_STORES.map((store, index) => (
                                        <button
                                            key={store.name}
                                            type="button"
                                            onClick={() =>
                                                handleSelectStore(index)
                                            }
                                            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                                                selectedStoreIndex === index
                                                    ? 'bg-[#FFF9EE] text-[#1B4FD8]'
                                                    : 'border border-[#FFF9EE]/30 bg-transparent text-[#FFF9EE] hover:bg-[#FFF9EE]/15'
                                            }`}
                                        >
                                            {store.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Store Identity + Working Search & Category Pills */}
                            <div className="border-b-2 border-dashed border-[#1A1815]/18 px-4 py-6 sm:px-6 dark:border-[#F5EFE2]/18">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div className="flex items-start gap-3.5">
                                        <span className="flex size-11 shrink-0 -rotate-2 items-center justify-center rounded-xl bg-[#D13B24] text-[#FFF9EE] dark:bg-[#E5533B] dark:text-[#141210]">
                                            <Store className="size-5" />
                                        </span>
                                        <div>
                                            <h2 className="font-display text-xl font-extrabold tracking-[-0.02em]">
                                                {displayStoreName}
                                            </h2>
                                            <p className="mt-1 max-w-2xl text-sm text-[#4A443C] dark:text-[#C5BEB2]">
                                                {activeStore.tagline}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs font-semibold text-[#4A443C] dark:text-[#C5BEB2]">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Phone className="size-3.5 text-[#D13B24] dark:text-[#F0715B]" />
                                            {activeStore.phone}
                                        </span>
                                        <span>{activeStore.city}</span>
                                    </div>
                                </div>

                                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="relative w-full sm:max-w-xs">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#746D63] dark:text-[#9E968A]" />
                                        <input
                                            type="search"
                                            value={searchQuery}
                                            onChange={(e) =>
                                                setSearchQuery(e.target.value)
                                            }
                                            placeholder={`Cari di ${displayStoreName}…`}
                                            className="w-full rounded-lg border-2 border-[#1A1815]/15 bg-[#F5EFE2] py-2 pr-3 pl-9 text-sm font-medium outline-none focus:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus:border-[#6694FF]"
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
                                                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                                                        activeCategory ===
                                                        category
                                                            ? 'bg-[#1A1815] text-[#FFF9EE] dark:bg-[#F5EFE2] dark:text-[#141210]'
                                                            : 'border border-[#1A1815]/20 text-[#4A443C] hover:border-[#1A1815] hover:text-[#1A1815] dark:border-[#F5EFE2]/20 dark:text-[#BDB5A9] dark:hover:border-[#F5EFE2] dark:hover:text-[#F5EFE2]'
                                                    }`}
                                                >
                                                    {category}
                                                </button>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Interactive Product Detail Strip */}
                            {selectedProduct && (
                                <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#1A1815]/18 bg-[#F5EFE2] px-4 py-4 sm:px-6 dark:border-[#F5EFE2]/18 dark:bg-[#141210]">
                                    <div className="min-w-0">
                                        <p className="font-mono text-xs font-bold text-[#1B4FD8] uppercase dark:text-[#7AA3FF]">
                                            Detail contoh ·{' '}
                                            {selectedProduct.category} · Stok{' '}
                                            {selectedProduct.stock}
                                        </p>
                                        <p className="mt-0.5 font-display text-base font-extrabold">
                                            {selectedProduct.name} —{' '}
                                            <span className="font-mono text-[#D13B24] tabular-nums dark:text-[#F0715B]">
                                                {selectedProduct.price}
                                            </span>
                                        </p>
                                        <p className="mt-0.5 text-xs text-[#4A443C] dark:text-[#C5BEB2]">
                                            {selectedProduct.note}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            className="rounded-lg bg-[#D13B24] font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210]"
                                        >
                                            <Link
                                                href={
                                                    auth.user
                                                        ? dashboard()
                                                        : claimRegisterRoute
                                                }
                                                prefetch
                                            >
                                                Buat Etalase Seperti Ini
                                            </Link>
                                        </Button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedProductId(null)
                                            }
                                            aria-label="Tutup detail produk"
                                            className="rounded-md p-1.5 text-[#544D44] hover:bg-[#1A1815]/8 dark:text-[#BDB5A9] dark:hover:bg-[#F5EFE2]/10"
                                        >
                                            <X className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Perforated Price-Tag Product Grid */}
                            {filteredProducts.length === 0 ? (
                                <div className="px-6 py-14 text-center">
                                    <p className="text-sm font-semibold">
                                        Produk “{searchQuery}” tidak ditemukan
                                        di contoh etalase ini.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setActiveCategory('Semua');
                                        }}
                                        className="mt-2 text-xs font-bold text-[#D13B24] underline underline-offset-4 dark:text-[#F0715B]"
                                    >
                                        Tampilkan semua produk
                                    </button>
                                </div>
                            ) : (
                                <div className="grid divide-y-2 divide-dashed divide-[#1A1815]/15 sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 lg:grid-cols-4 dark:divide-[#F5EFE2]/15">
                                    {filteredProducts.map((product) => {
                                        const isSelected =
                                            selectedProductId === product.id;
                                        return (
                                            <button
                                                key={product.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedProductId(
                                                        isSelected
                                                            ? null
                                                            : product.id,
                                                    )
                                                }
                                                className={`flex flex-col justify-between gap-4 p-5 text-left transition-colors ${
                                                    isSelected
                                                        ? 'bg-[#F5EFE2] dark:bg-[#141210]'
                                                        : 'hover:bg-[#F5EFE2]/60 dark:hover:bg-[#141210]/50'
                                                }`}
                                            >
                                                <div className="flex w-full flex-col gap-3">
                                                    <div
                                                        className={`flex aspect-[4/3] items-end justify-between rounded-xl p-3.5 ${product.swatch}`}
                                                    >
                                                        <span className="font-mono text-[11px] font-bold uppercase">
                                                            {product.category}
                                                        </span>
                                                        <span className="font-mono text-[11px] font-semibold tabular-nums">
                                                            Stok {product.stock}
                                                        </span>
                                                    </div>

                                                    <div>
                                                        <h3 className="font-display text-base font-extrabold tracking-[-0.015em]">
                                                            {product.name}
                                                        </h3>
                                                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#544D44] dark:text-[#B4ACA0]">
                                                            {product.note}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex w-full items-center justify-between border-t border-dashed border-[#1A1815]/20 pt-3 dark:border-[#F5EFE2]/20">
                                                    <span className="font-mono text-sm font-bold text-[#D13B24] tabular-nums dark:text-[#F0715B]">
                                                        {product.price}
                                                    </span>
                                                    <span className="text-xs font-bold text-[#1B4FD8] dark:text-[#7AA3FF]">
                                                        {isSelected
                                                            ? 'Sedang dilihat'
                                                            : 'Lihat detail'}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Committed Cobalt Band: Practical UMKM Benefits */}
                    <section
                        id="kenapa"
                        className="scroll-mt-16 bg-[#1B4FD8] py-20 text-[#FFF9EE] sm:py-28 dark:bg-[#14399E]"
                    >
                        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                            <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                                <h2 className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl">
                                    Semua yang dibutuhkan pemilik UMKM, tanpa
                                    ribet urusan teknis.
                                </h2>
                                <p className="max-w-md text-base leading-relaxed text-[#D8E5FF]">
                                    Fokus siapkan produk terbaik Anda—etalase,
                                    link subdomain, kategori, dan keamanan akun
                                    langsung siap dipakai dari hari pertama.
                                </p>
                                <div className="pt-2">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="rounded-lg bg-[#FFF9EE] px-5 font-extrabold text-[#1B4FD8] hover:bg-[#F5EFE2]"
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
                                                ? 'Buka Dashboard Saya'
                                                : 'Daftar & Buat Toko Pertama'}
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            <div className="divide-y-2 divide-dashed divide-[#FFF9EE]/20 border-y-2 border-dashed border-[#FFF9EE]/20 lg:col-span-7">
                                {BENEFITS.map((item) => (
                                    <div
                                        key={item.title}
                                        className="grid gap-2.5 py-6 sm:grid-cols-12 sm:gap-6"
                                    >
                                        <div className="sm:col-span-4">
                                            <span className="inline-block rounded bg-[#FFF9EE]/15 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-[#FDE047]">
                                                {item.label}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-2 sm:col-span-8">
                                            <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-[#E2ECFF]">
                                                {item.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Perforated 3-Step Strip */}
                    <section
                        id="cara-mulai"
                        className="scroll-mt-16 border-b-2 border-dashed border-[#1A1815]/18 py-20 sm:py-28 dark:border-[#F5EFE2]/18"
                    >
                        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl">
                                    Tiga langkah santai sampai link toko Anda
                                    siap dibagikan.
                                </h2>
                            </div>

                            <div className="mt-12 grid divide-y-2 divide-dashed divide-[#1A1815]/18 border-y-2 border-dashed border-[#1A1815]/18 md:grid-cols-3 md:divide-x-2 md:divide-y-0 dark:divide-[#F5EFE2]/18 dark:border-[#F5EFE2]/18">
                                {STEPS.map((step, index) => (
                                    <div
                                        key={step.title}
                                        className={`flex flex-col gap-3 py-8 ${
                                            index === 0
                                                ? 'md:pr-8'
                                                : index === 1
                                                  ? 'md:px-8'
                                                  : 'md:pl-8'
                                        }`}
                                    >
                                        <span className="inline-flex w-fit -rotate-1 rounded border-2 border-[#D13B24] px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-[#D13B24] dark:border-[#F0715B] dark:text-[#F0715B]">
                                            {step.stamp}
                                        </span>
                                        <h3 className="font-display text-xl font-extrabold tracking-[-0.015em]">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-[#4A443C] dark:text-[#C5BEB2]">
                                            {step.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Conversational FAQ */}
                    <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
                        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                            <div className="flex flex-col gap-3 lg:col-span-4">
                                <h2 className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-4xl">
                                    Sering ditanyakan pemilik usaha
                                </h2>
                                <p className="text-sm leading-relaxed text-[#4A443C] dark:text-[#C5BEB2]">
                                    Jawaban singkat dan jujur sebelum Anda
                                    membuka etalase pertama.
                                </p>
                            </div>

                            <div className="divide-y-2 divide-dashed divide-[#1A1815]/18 border-y-2 border-dashed border-[#1A1815]/18 lg:col-span-8 dark:divide-[#F5EFE2]/18 dark:border-[#F5EFE2]/18">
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
                                                className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-bold tracking-[-0.01em] transition-colors hover:text-[#D13B24] sm:text-lg dark:hover:text-[#F0715B]"
                                            >
                                                <span>{faq.question}</span>
                                                <ChevronDown
                                                    className={`size-4 shrink-0 text-[#544D44] transition-transform duration-200 dark:text-[#B4ACA0] ${
                                                        isOpen
                                                            ? 'rotate-180'
                                                            : ''
                                                    }`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[#4A443C] dark:text-[#C5BEB2]">
                                                    {faq.answer}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Anchored Ink Closing Band + Minimal Dashed Footer */}
                    <section className="bg-[#1A1815] text-[#FFF9EE] dark:bg-[#0D0C0A]">
                        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-end md:py-24 lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-display text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
                                    Siap cap nama toko Anda dan mulai berjualan?
                                </h2>
                                <p className="mt-4 max-w-xl text-base text-[#CFC8BC]">
                                    Daftar gratis sekarang, pilih alamat
                                    subdomain toko Anda, dan langsung pajang
                                    produk terbaik untuk pelanggan.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                {auth.user ? (
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-11 rounded-lg bg-[#D13B24] px-6 font-bold text-[#FFF9EE] hover:bg-[#E54D35]"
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
                                            className="h-11 rounded-lg bg-[#D13B24] px-6 font-bold text-[#FFF9EE] hover:bg-[#E54D35]"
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
                                            className="h-11 rounded-lg border-[#FFF9EE]/25 bg-transparent px-6 font-semibold text-[#FFF9EE] hover:bg-[#FFF9EE]/10 hover:text-[#FFF9EE]"
                                        >
                                            <Link href={login()} prefetch>
                                                Sudah Punya Akun? Masuk
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>

                        <footer className="border-t-2 border-dashed border-[#FFF9EE]/15">
                            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#B5AEA2] sm:flex-row sm:items-center sm:px-6 lg:px-8">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex size-6 -rotate-3 items-center justify-center rounded bg-[#D13B24] text-[#FFF9EE]">
                                        <AppLogoIcon className="size-3.5 fill-current" />
                                    </span>
                                    <span className="font-display text-sm font-bold text-[#FFF9EE]">
                                        {brandName}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-6">
                                    <a
                                        href="#coba-stempel"
                                        className="hover:text-[#FFF9EE]"
                                    >
                                        Coba Stempel
                                    </a>
                                    <a
                                        href="#kenapa"
                                        className="hover:text-[#FFF9EE]"
                                    >
                                        Kenapa di Sini
                                    </a>
                                    <a
                                        href="#cara-mulai"
                                        className="hover:text-[#FFF9EE]"
                                    >
                                        Cara Mulai
                                    </a>
                                    <a
                                        href="#faq"
                                        className="hover:text-[#FFF9EE]"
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
