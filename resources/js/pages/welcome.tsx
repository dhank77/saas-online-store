import { Head, Link, usePage } from '@inertiajs/react';
import { Check, ChevronDown, Copy, Search } from 'lucide-react';
import { useState } from 'react';
import type { JenisBarang } from '@/components/spanduk/barang';
import { Barang } from '@/components/spanduk/barang';
import { PublicFooter, PublicHeader } from '@/components/spanduk/public-header';
import { Kain, NamaLukis } from '@/components/spanduk/spanduk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { dashboard, login, register } from '@/routes';

type DemoProduct = {
    id: string;
    name: string;
    category: string;
    price: string;
    stock: number;
    note: string;
    gambar: JenisBarang;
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
                gambar: 'bolu',
            },
            {
                id: 'risol-mayo',
                name: 'Risol Mayo Smoked Beef (Isi 6)',
                category: 'Kue Basah',
                price: 'Rp 42.000',
                stock: 22,
                note: 'Kulit tipis gurih, isian padat cocok untuk suguhan keluarga.',
                gambar: 'risol',
            },
            {
                id: 'brownies-fudge',
                name: 'Fudgy Brownies Almond',
                category: 'Bolu',
                price: 'Rp 85.000',
                stock: 9,
                note: 'Cokelat pekat dengan taburan kacang almond panggang.',
                gambar: 'brownies',
            },
            {
                id: 'paket-hampers',
                name: 'Hampers Kue Kering 3 Toples',
                category: 'Hampers',
                price: 'Rp 195.000',
                stock: 7,
                note: 'Nastar, kastengel, dan putri salju dalam kotak pita siap kirim.',
                gambar: 'hampers',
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
                gambar: 'kopi-merah',
            },
            {
                id: 'toraja-sapan',
                name: 'Toraja Sapan Washed 250g',
                category: 'Arabika',
                price: 'Rp 88.000',
                stock: 18,
                note: 'Segar dengan sentuhan jeruk manis dan rempah lembut.',
                gambar: 'kopi-hijau',
            },
            {
                id: 'drip-harian',
                name: 'Kopi Drip Harian (Isi 10)',
                category: 'Seduh',
                price: 'Rp 65.000',
                stock: 40,
                note: 'Tinggal tuang air panas, praktis dibawa kerja atau traveling.',
                gambar: 'drip',
            },
            {
                id: 'paket-cicip',
                name: 'Paket Cicip 3 Daerah',
                category: 'Paket',
                price: 'Rp 185.000',
                stock: 11,
                note: '3 bungkus @100g: Gayo, Toraja, dan Flores Bajawa.',
                gambar: 'cicip',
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
                gambar: 'outer',
            },
            {
                id: 'kemeja-kawung',
                name: 'Kemeja Kawung Lengan Pendek',
                category: 'Kemeja',
                price: 'Rp 240.000',
                stock: 19,
                note: 'Katun primisima halus, potongan rapi untuk kerja maupun santai.',
                gambar: 'kemeja',
            },
            {
                id: 'scarf-sutra',
                name: 'Selendang Sutra Tulis',
                category: 'Aksesoris',
                price: 'Rp 175.000',
                stock: 9,
                note: 'Pewarna alami indigo dan soga, lembut di kulit.',
                gambar: 'selendang',
            },
            {
                id: 'vest-truntum',
                name: 'Vest Truntum Tenun',
                category: 'Outer',
                price: 'Rp 310.000',
                stock: 6,
                note: 'Stok terbatas hasil karya perajin kampung Laweyan.',
                gambar: 'vest',
            },
        ],
    },
];

const BENEFITS = [
    {
        title: 'Link toko sendiri, siap tempel di bio IG & WhatsApp',
        detail: 'Begitu toko dibuat, Anda langsung punya alamat khusus seperti dapur-kue-sari.toko.id. Tidak perlu lagi kirim foto dan daftar harga satu per satu di chat.',
    },
    {
        title: 'Ubah harga, foto, dan stok kapan saja',
        detail: 'Stok baru datang atau ada produk yang habis? Perbarui dari dashboard dalam hitungan detik agar pembeli selalu melihat informasi terbaru.',
    },
    {
        title: 'Punya beberapa usaha? Urus semua dalam satu akun',
        detail: 'Jualan kue rumahan sekaligus katering, atau punya dua brand berbeda? Kelola semuanya dari satu dashboard dengan etalase yang tetap terpisah rapi.',
    },
    {
        title: 'Pembeli gampang cari barang dari ponsel',
        detail: 'Tampilan ringan dan bersih saat dibuka dari link WA, Instagram, atau TikTok. Pelanggan tinggal klik kategori atau ketik nama barang.',
    },
    {
        title: 'Masuk cepat via Google, lengkap dengan 2FA & Passkey',
        detail: 'Login praktis memakai akun Google tanpa repot hafal banyak sandi, sekaligus tetap aman berkat dukungan autentikasi dua faktor dan Passkey.',
    },
];

const STEPS = [
    {
        title: 'Buat akun pakai email atau Google',
        detail: 'Daftar dalam sekejap tanpa perlu paham coding, tanpa sewa hosting, dan tanpa pasang plugin tambahan.',
    },
    {
        title: 'Tulis nama usaha & pilih alamat link',
        detail: 'Isi profil singkat, nomor kontak, lalu pilih subdomain pilihan Anda. Link etalase langsung aktif.',
    },
    {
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

const SECTION_LINKS = [
    { label: 'Contoh Lapak', href: '#coba-lapak' },
    { label: 'Kenapa di Sini', href: '#kenapa' },
    { label: 'Cara Mulai', href: '#cara-mulai' },
    { label: 'Tanya Jawab', href: '#faq' },
];

const PANEL_COLORS = [
    'bg-magenta text-white',
    'bg-kain text-tinta',
    'bg-hijau text-white',
    'bg-biru text-white',
];

const FLAG_COLORS = [
    'bg-kain text-tinta',
    'bg-magenta text-white',
    'bg-white text-tinta',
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
    const { auth } = usePage().props;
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

    return (
        <>
            <Head title="Buat Toko Online Sendiri untuk UMKM & Brand Lokal" />

            <div className="min-h-screen bg-background">
                <PublicHeader links={SECTION_LINKS} />

                <main>
                    <section aria-labelledby="judul-utama">
                        <div className="mx-auto max-w-[90rem] px-4 pt-3 pb-6 sm:px-8 sm:pt-5 sm:pb-8">
                            <h1
                                id="judul-utama"
                                className="text-3xl leading-[1.1] font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
                            >
                                Pasang nama usaha Anda. Tokonya langsung buka.
                            </h1>
                        </div>

                        <Kain>
                            <div className="mx-auto grid max-w-[96rem] grid-cols-2 items-center gap-x-4 px-5 pt-8 pb-9 sm:px-10 lg:grid-cols-[11rem_minmax(0,1fr)_11rem] lg:gap-x-8 lg:py-14 xl:grid-cols-[14rem_minmax(0,1fr)_14rem]">
                                <Barang
                                    jenis={activeStore.products[0].gambar}
                                    className="order-2 mx-auto mt-6 w-28 -rotate-6 sm:w-40 lg:order-1 lg:mt-0 lg:w-full"
                                />
                                <div className="order-1 col-span-2 -rotate-2 lg:order-2 lg:col-span-1">
                                    <p
                                        key={selectedStoreIndex}
                                        aria-live="polite"
                                        className="animate-lukis"
                                    >
                                        <NamaLukis>
                                            {displayStoreName}
                                        </NamaLukis>
                                    </p>
                                    <p className="mt-4 text-center text-lg font-extrabold text-biru sm:text-2xl">
                                        {activeStore.categories
                                            .slice(1)
                                            .join(' · ')}
                                    </p>
                                </div>
                                <Barang
                                    jenis={activeStore.products[3].gambar}
                                    className="order-3 mx-auto mt-6 w-28 rotate-6 sm:w-40 lg:mt-0 lg:w-full"
                                />
                            </div>
                        </Kain>

                        <div className="bg-biru pt-3 pb-7 text-white sm:pb-8">
                            <div className="mx-auto grid max-w-[90rem] gap-x-10 gap-y-5 px-4 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
                                <div>
                                    <label
                                        htmlFor="nama-usaha"
                                        className="text-base font-bold"
                                    >
                                        Tulis nama usaha Anda
                                    </label>
                                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                                        <input
                                            id="nama-usaha"
                                            type="text"
                                            value={customStoreName}
                                            maxLength={32}
                                            onChange={(e) =>
                                                setCustomStoreName(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="mis. Warung Bu Tini"
                                            className="h-14 w-full min-w-0 rounded-md bg-white sm:flex-1 px-4 text-lg font-bold text-tinta caret-magenta outline-none placeholder:font-normal placeholder:text-[#625c78] focus-visible:ring-4 focus-visible:ring-kain"
                                        />
                                        <Button
                                            asChild
                                            className="h-14 bg-kain px-7 text-lg font-extrabold text-tinta hover:bg-white focus-visible:outline-white dark:hover:bg-white"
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
                                                    : 'Pakai nama ini'}
                                            </Link>
                                        </Button>
                                    </div>
                                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-base">
                                        <span className="min-w-0 break-all">
                                            Alamat tokonya nanti{' '}
                                            <strong className="font-bold text-kain">
                                                {previewSlug}.{centralDomain}
                                            </strong>
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleCopyPreviewUrl}
                                            className="inline-flex items-center gap-1.5 py-1 text-sm font-bold underline underline-offset-4 hover:no-underline focus-visible:outline-white"
                                        >
                                            {copiedLink ? (
                                                <Check className="size-4" />
                                            ) : (
                                                <Copy className="size-4" />
                                            )}
                                            {copiedLink
                                                ? 'Disalin'
                                                : 'Salin contoh link'}
                                        </button>
                                    </div>
                                </div>

                                <fieldset>
                                    <legend className="text-base font-bold">
                                        Atau lihat contoh usaha
                                    </legend>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {DEMO_STORES.map((store, index) => (
                                            <button
                                                key={store.name}
                                                type="button"
                                                aria-pressed={
                                                    selectedStoreIndex === index
                                                }
                                                onClick={() =>
                                                    handleSelectStore(index)
                                                }
                                                className={cn(
                                                    'h-11 rounded-md border-2 px-4 text-sm font-bold transition-colors focus-visible:outline-white',
                                                    selectedStoreIndex === index
                                                        ? 'border-white bg-white text-biru'
                                                        : 'border-white/45 hover:border-white',
                                                )}
                                            >
                                                {store.name}
                                            </button>
                                        ))}
                                    </div>
                                </fieldset>
                            </div>
                        </div>
                    </section>

                    <section
                        id="coba-lapak"
                        aria-labelledby="judul-lapak"
                        className="scroll-mt-4"
                    >
                        <div className="mx-auto max-w-[90rem] px-4 pt-16 pb-8 sm:px-8 sm:pt-24">
                            <h2
                                id="judul-lapak"
                                className="max-w-4xl font-display text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl"
                            >
                                Begini lapaknya dilihat pembeli
                            </h2>
                            <p className="mt-4 max-w-[62ch] text-lg text-muted-foreground">
                                {activeStore.tagline} Pembeli tinggal pilih
                                kategori atau ketik nama barang.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <div className="relative w-full sm:w-72">
                                    <Search className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        type="search"
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        aria-label="Cari barang contoh"
                                        placeholder="Cari barang"
                                        className="h-12 pl-10 text-base md:text-base"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {activeStore.categories.map((category) => (
                                        <Button
                                            key={category}
                                            type="button"
                                            variant={
                                                activeCategory === category
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            aria-pressed={
                                                activeCategory === category
                                            }
                                            onClick={() =>
                                                setActiveCategory(category)
                                            }
                                            className="h-12 px-5"
                                        >
                                            {category}
                                        </Button>
                                    ))}
                                </div>
                                <p className="text-sm text-muted-foreground lg:ml-auto">
                                    Barang, harga, dan stok di sini cuma contoh.
                                </p>
                            </div>
                        </div>

                        {filteredProducts.length === 0 ? (
                            <div className="bg-muted px-4 py-20 text-center">
                                <p className="text-xl font-bold">
                                    Barangnya tidak ketemu
                                </p>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="mt-4"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setActiveCategory('Semua');
                                    }}
                                >
                                    Tampilkan semua barang
                                </Button>
                            </div>
                        ) : (
                            <ul className="grid grid-cols-2 lg:grid-cols-4">
                                {filteredProducts.map((product) => {
                                    const isSelected =
                                        selectedProductId === product.id;

                                    return (
                                        <li key={product.id}>
                                            <button
                                                type="button"
                                                aria-pressed={isSelected}
                                                onClick={() =>
                                                    setSelectedProductId(
                                                        isSelected
                                                            ? null
                                                            : product.id,
                                                    )
                                                }
                                                className={cn(
                                                    'group flex h-full w-full flex-col p-4 text-left focus-visible:-outline-offset-4 focus-visible:outline-current sm:p-7',
                                                    PANEL_COLORS[
                                                        activeStore.products.indexOf(
                                                            product,
                                                        ) % PANEL_COLORS.length
                                                    ],
                                                )}
                                            >
                                                <Barang
                                                    jenis={product.gambar}
                                                    className="mx-auto my-5 w-full max-w-56 transition-transform duration-200 group-hover:-rotate-3 sm:my-8"
                                                />
                                                <span className="mt-auto text-base leading-snug font-bold sm:text-xl">
                                                    {product.name}
                                                </span>
                                                <span className="mt-1 text-2xl font-extrabold tabular-nums sm:text-4xl">
                                                    {product.price}
                                                </span>
                                                <span className="mt-2 text-sm font-semibold underline underline-offset-4">
                                                    {isSelected
                                                        ? 'Sedang dilihat'
                                                        : 'Lihat detail'}
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        {selectedProduct && (
                            <div
                                aria-live="polite"
                                className="border-b bg-card"
                            >
                                <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
                                    <div className="min-w-0 flex-1 basis-72">
                                        <p className="text-lg font-bold">
                                            {selectedProduct.name},{' '}
                                            {selectedProduct.price}
                                        </p>
                                        <p className="mt-0.5 text-muted-foreground">
                                            {selectedProduct.note} Stok{' '}
                                            {selectedProduct.stock}. Pesan ke{' '}
                                            {displayStoreName},{' '}
                                            {activeStore.city}.
                                        </p>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            setSelectedProductId(null)
                                        }
                                    >
                                        Tutup detail
                                    </Button>
                                </div>
                            </div>
                        )}
                    </section>

                    <section
                        id="kenapa"
                        className="mx-auto grid max-w-[90rem] scroll-mt-4 gap-x-16 gap-y-10 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
                    >
                        <div className="lg:sticky lg:top-10 lg:self-start">
                            <h2 className="font-display text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl">
                                Anda urus dagangan, tokonya kami siapkan
                            </h2>
                            <p className="mt-5 max-w-[48ch] text-lg text-muted-foreground">
                                Etalase, link subdomain, kategori, dan keamanan
                                akun siap dipakai dari hari pertama.
                            </p>
                            <Button asChild size="lg" className="mt-7">
                                <Link
                                    href={auth.user ? dashboard() : register()}
                                    prefetch
                                >
                                    {auth.user
                                        ? 'Buka Dashboard Saya'
                                        : 'Daftar & Buat Toko Pertama'}
                                </Link>
                            </Button>
                        </div>
                        <ul className="divide-y-2 divide-foreground border-y-2 border-foreground">
                            {BENEFITS.map((item) => (
                                <li key={item.title} className="py-6 sm:py-7">
                                    <h3 className="text-xl leading-snug font-extrabold sm:text-2xl">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
                                        {item.detail}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section
                        id="cara-mulai"
                        className="scroll-mt-4 bg-biru pt-16 pb-16 text-white sm:pt-24 sm:pb-20"
                    >
                        <div className="mx-auto max-w-[90rem] px-4 sm:px-8">
                            <h2 className="max-w-3xl font-display text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl">
                                Tiga langkah, link toko siap disebar
                            </h2>
                        </div>
                        <div className="mt-12 h-1.5 bg-white" aria-hidden />
                        <ol className="mx-auto grid max-w-[90rem] gap-6 px-4 sm:px-8 md:grid-cols-3">
                            {STEPS.map((step, index) => (
                                <li
                                    key={step.title}
                                    className={cn(
                                        'px-6 pt-8 pb-20 [clip-path:polygon(0_0,100%_0,100%_calc(100%-3rem),50%_100%,0_calc(100%-3rem))] sm:px-8 sm:pt-10 sm:pb-24',
                                        FLAG_COLORS[index],
                                    )}
                                >
                                    <h3 className="text-2xl leading-tight font-extrabold text-balance">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-base leading-relaxed">
                                        {step.detail}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section
                        id="faq"
                        className="mx-auto max-w-5xl scroll-mt-4 px-4 py-20 sm:px-8 sm:py-28"
                    >
                        <h2 className="font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
                            Yang sering ditanyakan
                        </h2>
                        <div className="mt-10 divide-y border-y">
                            {FAQS.map((faq, index) => {
                                const isOpen = openFaqIndex === index;

                                return (
                                    <div key={faq.question}>
                                        <h3>
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={`jawaban-${index}`}
                                                onClick={() =>
                                                    setOpenFaqIndex(
                                                        isOpen ? null : index,
                                                    )
                                                }
                                                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg leading-snug font-bold transition-colors hover:text-primary sm:text-xl"
                                            >
                                                {faq.question}
                                                <ChevronDown
                                                    aria-hidden
                                                    className={cn(
                                                        'size-5 shrink-0 transition-transform duration-200',
                                                        isOpen && 'rotate-180',
                                                    )}
                                                />
                                            </button>
                                        </h3>
                                        <p
                                            id={`jawaban-${index}`}
                                            hidden={!isOpen}
                                            className="max-w-[68ch] pb-6 text-base leading-relaxed text-muted-foreground"
                                        >
                                            {faq.answer}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <section aria-labelledby="judul-penutup">
                        <Kain>
                            <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-24">
                                <h2
                                    id="judul-penutup"
                                    className="huruf-lukis text-5xl leading-[1.02] text-balance [overflow-wrap:anywhere] text-magenta sm:text-7xl lg:text-8xl"
                                >
                                    {displayStoreName} siap buka?
                                </h2>
                                <p className="mx-auto mt-6 max-w-[52ch] text-lg font-semibold">
                                    Daftar, pilih alamat subdomain, lalu pajang
                                    produk pertama Anda.
                                </p>
                                <div className="mt-8 flex flex-wrap justify-center gap-3">
                                    <Button
                                        asChild
                                        className="h-14 bg-magenta px-8 text-lg font-extrabold text-white hover:bg-magenta-deep focus-visible:outline-biru dark:hover:bg-magenta-deep"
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
                                                ? 'Buka Dashboard'
                                                : 'Buat Toko Gratis'}
                                        </Link>
                                    </Button>
                                    {!auth.user && (
                                        <Button
                                            asChild
                                            className="h-14 border-2 border-biru bg-transparent px-7 text-lg font-bold text-biru hover:bg-biru hover:text-white focus-visible:outline-biru dark:hover:bg-biru"
                                        >
                                            <Link href={login()} prefetch>
                                                Sudah punya akun? Masuk
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Kain>
                    </section>
                </main>

                <PublicFooter links={SECTION_LINKS} />
            </div>
        </>
    );
}
