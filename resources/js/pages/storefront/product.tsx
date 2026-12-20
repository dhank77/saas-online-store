import { Form, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    BadgeCheck,
    MessageCircle,
    Package,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Truck,
} from 'lucide-react';
import CartController from '@/actions/App/Http/Controllers/CartController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRupiah, formatWeightKilograms } from '@/lib/format';
import { show as storefrontShow } from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import type { Product, Store } from '@/types';

const SEPATU_FEATURES = [
    { icon: ShieldCheck, label: 'Original' },
    { icon: Truck, label: 'Kirim Cepat' },
    { icon: BadgeCheck, label: 'Terjamin' },
];

export default function StorefrontProduct({
    store,
    product,
    cartCount,
}: {
    store: Store;
    product: Product;
    cartCount: number;
}) {
    const inStock = product.stock > 0;
    const template = store.template ?? 'default';
    const waUrl = store.phone
        ? `https://wa.me/${store.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Halo ${store.name}, saya mau pesan ${product.name}`)}`
        : null;

    if (template === 'sepatu') {
        return (
            <StorefrontLayout
                store={store}
                cartCount={cartCount}
                title={product.name}
            >
                <Link
                    href={storefrontShow()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A6B4E] dark:text-neutral-400 dark:hover:text-[#34D399]"
                >
                    <ArrowLeft className="size-3.5" />
                    Kembali ke {store.name}
                </Link>

                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                    {/* Framed K-Walk Showcase Box */}
                    <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#F4F5F7] p-5 dark:border-[#21302B] dark:bg-[#15201C]">
                            <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-neutral-700 dark:text-neutral-200">
                                    {product.category?.name ?? 'Koleksi Resmi'}
                                </span>
                                <span className="font-bold text-[#0A6B4E] dark:text-[#34D399]">
                                    {store.name}
                                </span>
                            </div>

                            <div className="relative my-4 aspect-square overflow-hidden rounded-xl bg-white dark:bg-[#0F1714]">
                                {product.image_url ? (
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700">
                                        <Package className="size-16" />
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <span
                                    className={`inline-flex flex-1 items-center justify-center rounded-lg px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase ${
                                        inStock
                                            ? 'bg-[#0A6B4E] text-white'
                                            : 'bg-neutral-300 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200'
                                    }`}
                                >
                                    {inStock
                                        ? `Siap Kirim · Stok ${product.stock}`
                                        : 'Stok Habis'}
                                </span>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600 shadow-2xs dark:bg-[#0F1714] dark:text-neutral-300">
                                    {formatWeightKilograms(
                                        product.weight_grams,
                                    )}
                                </span>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-neutral-200/80 pt-3 text-center dark:border-[#24342E]">
                                {SEPATU_FEATURES.map((feat) => (
                                    <div
                                        key={feat.label}
                                        className="flex flex-col items-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-300"
                                    >
                                        <feat.icon className="size-4 text-[#0A6B4E] dark:text-[#34D399]" />
                                        <span>{feat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Product Info & Cart Form */}
                    <div className="flex flex-col lg:col-span-6">
                        {product.category && (
                            <span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#0A6B4E] dark:bg-emerald-950/60 dark:text-[#34D399]">
                                {product.category.name}
                            </span>
                        )}
                        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                            {product.name}
                        </h1>
                        <p className="mt-3 text-3xl font-black text-[#0A6B4E] dark:text-[#34D399]">
                            {formatRupiah(product.price)}
                        </p>
                        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                            {inStock
                                ? `Tersedia ${product.stock} pcs`
                                : 'Stok sedang kosong'}{' '}
                            · Berat{' '}
                            {formatWeightKilograms(product.weight_grams)}
                        </p>

                        {product.description && (
                            <div className="mt-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:border-[#21302B] dark:bg-[#15201C]/70 dark:text-neutral-300">
                                {product.description}
                            </div>
                        )}

                        {inStock ? (
                            <Form
                                {...CartController.store.form({
                                    product: product.slug,
                                })}
                                className="mt-7 space-y-3"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="flex flex-wrap items-end gap-3">
                                            <div className="grid gap-1.5">
                                                <label
                                                    htmlFor="quantity"
                                                    className="text-xs font-semibold text-neutral-600 dark:text-neutral-300"
                                                >
                                                    Jumlah
                                                </label>
                                                <Input
                                                    id="quantity"
                                                    name="quantity"
                                                    type="number"
                                                    min={1}
                                                    max={product.stock}
                                                    defaultValue={1}
                                                    className="h-11 w-24 rounded-full text-center font-semibold"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0A6B4E] px-6 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#08553E] disabled:opacity-50"
                                            >
                                                <ShoppingBag className="size-4" />
                                                {processing
                                                    ? 'Menambahkan...'
                                                    : 'Tambah ke Keranjang'}
                                            </button>
                                        </div>
                                        <InputError message={errors.quantity} />
                                    </>
                                )}
                            </Form>
                        ) : (
                            <p className="mt-7 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-sm text-neutral-500 dark:border-[#24342E]">
                                Produk ini sedang habis.
                            </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-2.5">
                            <Link
                                href={cartIndex()}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#0A6B4E] hover:text-[#0A6B4E] dark:border-[#24342E] dark:text-neutral-200"
                            >
                                Lihat Keranjang
                            </Link>
                            {waUrl && (
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#25D366]/10 px-5 text-xs font-bold text-[#0A6B4E] transition-colors hover:bg-[#25D366]/20 dark:text-[#34D399]"
                                >
                                    <MessageCircle className="size-4" />
                                    Tanya via WhatsApp
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </StorefrontLayout>
        );
    }

    if (template === 'mizanstore') {
        return (
            <StorefrontLayout
                store={store}
                cartCount={cartCount}
                title={product.name}
            >
                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <Link
                        href={storefrontShow()}
                        className="hover:text-[#E03131]"
                    >
                        {store.name}
                    </Link>
                    {product.category && (
                        <>
                            <span>/</span>
                            <span className="font-medium text-[#E03131] dark:text-[#FF6B6B]">
                                {product.category.name}
                            </span>
                        </>
                    )}
                </div>

                <div className="mt-5 grid gap-8 md:grid-cols-12">
                    {/* Portrait Editorial Cover Box */}
                    <div className="md:col-span-5 lg:col-span-4">
                        <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs dark:border-neutral-800 dark:bg-[#17171B]">
                            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900">
                                {product.image_url ? (
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700">
                                        <Package className="size-16" />
                                    </div>
                                )}
                            </div>
                            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                                <div
                                    className={`h-full rounded-full ${
                                        inStock ? 'w-3/4 bg-[#16A34A]' : 'w-0'
                                    }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Editorial Product Details */}
                    <div className="md:col-span-7 lg:col-span-8">
                        {product.category && (
                            <p className="text-xs font-bold tracking-wide text-[#E03131] uppercase dark:text-[#FF6B6B]">
                                {product.category.name}
                            </p>
                        )}
                        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                            {product.name}
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <p className="text-3xl font-black text-[#111827] dark:text-white">
                                {formatRupiah(product.price)}
                            </p>
                            <span
                                className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                                    inStock
                                        ? 'bg-[#FFE8E8] text-[#D92B2B] dark:bg-red-950 dark:text-red-300'
                                        : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                                }`}
                            >
                                {inStock
                                    ? `Stok tersedia: ${product.stock}`
                                    : 'Stok habis'}
                            </span>
                        </div>

                        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-4 text-xs sm:grid-cols-3 dark:border-neutral-800 dark:bg-[#17171B]">
                            <div>
                                <dt className="text-neutral-500 dark:text-neutral-400">
                                    Kategori
                                </dt>
                                <dd className="mt-0.5 font-semibold text-[#111827] dark:text-white">
                                    {product.category?.name ?? 'Umum'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-neutral-500 dark:text-neutral-400">
                                    Berat
                                </dt>
                                <dd className="mt-0.5 font-semibold text-[#111827] dark:text-white">
                                    {formatWeightKilograms(
                                        product.weight_grams,
                                    )}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-neutral-500 dark:text-neutral-400">
                                    Status
                                </dt>
                                <dd className="mt-0.5 font-semibold text-[#16A34A]">
                                    {inStock ? 'Siap Kirim' : 'Habis'}
                                </dd>
                            </div>
                        </dl>

                        {product.description && (
                            <div className="mt-6">
                                <h2 className="text-sm font-bold text-[#111827] dark:text-white">
                                    Deskripsi Produk
                                </h2>
                                <div className="mt-2 text-sm leading-relaxed whitespace-pre-line text-neutral-600 dark:text-neutral-300">
                                    {product.description}
                                </div>
                            </div>
                        )}

                        {inStock ? (
                            <Form
                                {...CartController.store.form({
                                    product: product.slug,
                                })}
                                className="mt-7 space-y-3"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="flex flex-wrap items-end gap-3">
                                            <div className="grid gap-1.5">
                                                <label
                                                    htmlFor="quantity"
                                                    className="text-xs font-semibold text-neutral-600 dark:text-neutral-300"
                                                >
                                                    Jumlah
                                                </label>
                                                <Input
                                                    id="quantity"
                                                    name="quantity"
                                                    type="number"
                                                    min={1}
                                                    max={product.stock}
                                                    defaultValue={1}
                                                    className="h-11 w-24 rounded-full text-center font-semibold"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#E03131] px-7 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#C81E1E] disabled:opacity-50"
                                            >
                                                <ShoppingBag className="size-4" />
                                                {processing
                                                    ? 'Menambahkan...'
                                                    : 'Tambah ke Keranjang'}
                                            </button>
                                        </div>
                                        <InputError message={errors.quantity} />
                                    </>
                                )}
                            </Form>
                        ) : (
                            <p className="mt-7 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-sm text-neutral-500 dark:border-neutral-700">
                                Produk ini sedang habis.
                            </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-2.5">
                            <Link
                                href={cartIndex()}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700 dark:text-neutral-200"
                            >
                                Lihat Keranjang ({cartCount})
                            </Link>
                            {waUrl && (
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#25D366] hover:text-[#16A34A] dark:border-neutral-700 dark:text-neutral-200"
                                >
                                    <MessageCircle className="size-4" />
                                    Tanya via WhatsApp
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </StorefrontLayout>
        );
    }

    return (
        <StorefrontLayout
            store={store}
            cartCount={cartCount}
            title={product.name}
        >
            <Button asChild variant="ghost" size="sm">
                <Link href={storefrontShow()}>
                    <ArrowLeft className="size-4" /> Kembali ke {store.name}
                </Link>
            </Button>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div className="aspect-square overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="size-full object-cover"
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center text-neutral-400">
                            <Package className="size-16" />
                        </div>
                    )}
                </div>

                <div>
                    {product.category && (
                        <p className="text-sm text-neutral-500">
                            {product.category.name}
                        </p>
                    )}
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        {product.name}
                    </h1>
                    <p className="mt-3 text-2xl font-semibold">
                        {formatRupiah(product.price)}
                    </p>
                    <p className="mt-2 text-sm text-neutral-500">
                        {inStock
                            ? `Stok tersedia: ${product.stock}`
                            : 'Stok habis'}{' '}
                        • Berat {formatWeightKilograms(product.weight_grams)}
                    </p>

                    {product.description && (
                        <div className="mt-6 whitespace-pre-line text-neutral-700 dark:text-neutral-300">
                            {product.description}
                        </div>
                    )}

                    {inStock ? (
                        <Form
                            {...CartController.store.form({
                                product: product.slug,
                            })}
                            className="mt-8 space-y-3"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="flex flex-wrap items-end gap-3">
                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="quantity"
                                                className="text-sm font-medium"
                                            >
                                                Jumlah
                                            </label>
                                            <Input
                                                id="quantity"
                                                name="quantity"
                                                type="number"
                                                min={1}
                                                max={product.stock}
                                                defaultValue={1}
                                                className="w-24"
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                        >
                                            <ShoppingCart className="size-4" />
                                            {processing
                                                ? 'Menambahkan...'
                                                : 'Tambah ke Keranjang'}
                                        </Button>
                                    </div>
                                    <InputError message={errors.quantity} />
                                </>
                            )}
                        </Form>
                    ) : (
                        <p className="mt-8 rounded-lg border border-dashed border-black/15 px-4 py-3 text-sm text-neutral-500 dark:border-white/15">
                            Produk ini sedang habis.
                        </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={cartIndex()}>Lihat Keranjang</Link>
                        </Button>
                        {waUrl && (
                            <Button asChild variant="outline">
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Tanya via WhatsApp
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </StorefrontLayout>
    );
}
