import { Form, Link } from '@inertiajs/react';
import { ArrowLeft, Package, ShoppingCart } from 'lucide-react';
import CartController from '@/actions/App/Http/Controllers/CartController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRupiah, formatWeightKilograms } from '@/lib/format';
import { show as storefrontShow } from '@/routes/storefront';
import { index as cartIndex } from '@/routes/storefront/cart';
import type { Product, Store } from '@/types';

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

    return (
        <StorefrontLayout store={store} cartCount={cartCount} title={product.name}>
            <Button asChild variant="ghost" size="sm">
                <Link href={storefrontShow()}>
                    <ArrowLeft className="size-4" /> Kembali ke {store.name}
                </Link>
            </Button>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div className="aspect-square overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900">
                    {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="size-full object-cover" />
                    ) : (
                        <div className="flex size-full items-center justify-center text-neutral-400">
                            <Package className="size-16" />
                        </div>
                    )}
                </div>

                <div>
                    {product.category && <p className="text-sm text-neutral-500">{product.category.name}</p>}
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">{product.name}</h1>
                    <p className="mt-3 text-2xl font-semibold">{formatRupiah(product.price)}</p>
                    <p className="mt-2 text-sm text-neutral-500">
                        {inStock ? `Stok tersedia: ${product.stock}` : 'Stok habis'} • Berat{' '}
                        {formatWeightKilograms(product.weight_grams)} kg
                    </p>

                    {product.description && (
                        <div className="mt-6 whitespace-pre-line text-neutral-700 dark:text-neutral-300">
                            {product.description}
                        </div>
                    )}

                    {inStock ? (
                        <Form
                            {...CartController.store.form({ product: product.slug })}
                            className="mt-8 space-y-3"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="flex flex-wrap items-end gap-3">
                                        <div className="grid gap-2">
                                            <label htmlFor="quantity" className="text-sm font-medium">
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
                                        <Button type="submit" disabled={processing}>
                                            <ShoppingCart className="size-4" />
                                            {processing ? 'Menambahkan...' : 'Tambah ke Keranjang'}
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
                        {store.phone && (
                            <Button asChild variant="outline">
                                <a
                                    href={`https://wa.me/${store.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Halo ${store.name}, saya mau pesan ${product.name}`)}`}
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
