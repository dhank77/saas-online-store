import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { show as storefrontShow } from '@/routes/storefront';
import type { Product, Store } from '@/types';

export default function StorefrontProduct({ store, product }: { store: Store; product: Product }) {
    const inStock = product.stock > 0;

    return (
        <>
            <Head title={`${product.name} — ${store.name}`} />
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-neutral-950 dark:text-neutral-100">
                <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={storefrontShow(store)}>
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
                            {product.category && (
                                <p className="text-sm text-neutral-500">{product.category.name}</p>
                            )}
                            <h1 className="mt-1 text-3xl font-semibold tracking-tight">{product.name}</h1>
                            <p className="mt-3 text-2xl font-semibold">{formatRupiah(product.price)}</p>
                            <p className="mt-2 text-sm text-neutral-500">
                                {inStock ? `Stok tersedia: ${product.stock}` : 'Stok habis'}
                            </p>

                            {product.description && (
                                <div className="mt-6 whitespace-pre-line text-neutral-700 dark:text-neutral-300">
                                    {product.description}
                                </div>
                            )}

                            {store.phone && (
                                <Button asChild className="mt-8">
                                    <a
                                        href={`https://wa.me/${store.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Halo ${store.name}, saya mau pesan ${product.name}`)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Pesan via WhatsApp
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
