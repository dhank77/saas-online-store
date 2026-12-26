import { Form, Link, router } from '@inertiajs/react';
import { ArrowRight, Package, Trash2 } from 'lucide-react';
import CartController from '@/actions/App/Http/Controllers/CartController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatRupiah, formatWeightKilograms } from '@/lib/format';
import {
    show as storefrontShow,
    product as storefrontProduct,
} from '@/routes/storefront';
import { index as checkoutIndex } from '@/routes/storefront/checkout';
import type { CartItem, Store } from '@/types';

export default function StorefrontCart({
    store,
    items,
    subtotal,
    weight_grams,
    shipping_cost,
    shipping_mode,
    total,
    has_issues,
    cartCount,
}: {
    store: Store;
    items: CartItem[];
    subtotal: number;
    weight_grams: number;
    shipping_cost: number;
    shipping_mode: string;
    total: number;
    has_issues: boolean;
    cartCount: number;
}) {
    function remove(slug: string, name: string) {
        if (confirm(`Hapus "${name}" dari keranjang?`)) {
            router.delete(CartController.destroy.url({ product: slug }));
        }
    }

    return (
        <StorefrontLayout store={store} cartCount={cartCount} title="Keranjang">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Keranjang Belanja
                    </h1>
                    <p className="text-sm text-neutral-500">
                        Periksa produk sebelum lanjut ke checkout.
                    </p>
                </div>
                <Button asChild variant="ghost" size="sm">
                    <Link href={storefrontShow()}>Lanjut belanja</Link>
                </Button>
            </div>

            {items.length === 0 ? (
                <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed border-black/15 px-6 py-16 text-center dark:border-white/15">
                    <Package className="size-10 text-neutral-400" />
                    <p className="font-medium">Keranjang masih kosong</p>
                    <p className="text-sm text-neutral-500">
                        Yuk pilih produk favoritmu di etalase.
                    </p>
                    <Button asChild className="mt-2">
                        <Link href={storefrontShow()}>Mulai Belanja</Link>
                    </Button>
                </div>
            ) : (
                <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
                    <ul className="space-y-3">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="flex flex-wrap gap-4 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900"
                            >
                                <Link
                                    href={storefrontProduct(item.slug)}
                                    className="size-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800"
                                >
                                    {item.image_url ? (
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            className="size-full object-cover"
                                        />
                                    ) : (
                                        <span className="flex size-full items-center justify-center text-neutral-400">
                                            <Package className="size-7" />
                                        </span>
                                    )}
                                </Link>

                                <div className="min-w-0 flex-1">
                                    <Link
                                        href={storefrontProduct(item.slug)}
                                        className="font-medium hover:underline"
                                    >
                                        {item.name}
                                    </Link>
                                    <p className="text-sm text-neutral-500">
                                        {formatRupiah(item.price)} / item • Stok{' '}
                                        {item.stock}
                                    </p>
                                    {!item.in_stock && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                            Stok tidak cukup untuk jumlah ini.
                                            Kurangi jumlah atau hapus produk.
                                        </p>
                                    )}
                                    <div className="mt-3 flex flex-wrap items-center gap-3">
                                        <Form
                                            {...CartController.update.form({
                                                product: item.slug,
                                            })}
                                            className="flex items-end gap-2"
                                        >
                                            {({ processing, errors }) => (
                                                <>
                                                    <div className="grid gap-1">
                                                        <label
                                                            htmlFor={`quantity-${item.id}`}
                                                            className="text-xs text-neutral-500"
                                                        >
                                                            Jumlah
                                                        </label>
                                                        <Input
                                                            id={`quantity-${item.id}`}
                                                            name="quantity"
                                                            type="number"
                                                            min={1}
                                                            max={Math.max(
                                                                1,
                                                                item.stock,
                                                            )}
                                                            defaultValue={
                                                                item.quantity
                                                            }
                                                            className="w-20"
                                                        />
                                                    </div>
                                                    <Button
                                                        type="submit"
                                                        size="sm"
                                                        variant="outline"
                                                        disabled={processing}
                                                    >
                                                        Ubah
                                                    </Button>
                                                    <InputError
                                                        message={
                                                            errors.quantity
                                                        }
                                                    />
                                                </>
                                            )}
                                        </Form>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={() =>
                                                remove(item.slug, item.name)
                                            }
                                        >
                                            <Trash2 className="size-4" /> Hapus
                                        </Button>
                                    </div>
                                </div>

                                <div className="ml-auto text-right font-semibold">
                                    {formatRupiah(item.line_total)}
                                </div>
                            </li>
                        ))}
                    </ul>

                    <aside className="h-fit rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900">
                        <h2 className="font-semibold">Ringkasan</h2>
                        <dl className="mt-4 space-y-2 text-sm">
                            <div className="flex justify-between gap-3">
                                <dt className="text-neutral-500">Subtotal</dt>
                                <dd>{formatRupiah(subtotal)}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-neutral-500">
                                    Ongkir{' '}
                                    {shipping_mode === 'per_kg'
                                        ? `(${formatWeightKilograms(weight_grams)} kg)`
                                        : '(flat)'}
                                </dt>
                                <dd>{formatRupiah(shipping_cost)}</dd>
                            </div>
                            <div className="flex justify-between gap-3 border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10">
                                <dt>Total</dt>
                                <dd>{formatRupiah(total)}</dd>
                            </div>
                        </dl>

                        {has_issues && (
                            <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300">
                                Ada produk yang stoknya tidak mencukupi.
                                Perbaiki dulu sebelum checkout.
                            </p>
                        )}

                        {has_issues ? (
                            <Button className="mt-5 w-full" disabled>
                                Lanjut ke Checkout{' '}
                                <ArrowRight className="size-4" />
                            </Button>
                        ) : (
                            <Button asChild className="mt-5 w-full">
                                <Link href={checkoutIndex()}>
                                    Lanjut ke Checkout{' '}
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        )}
                    </aside>
                </div>
            )}
        </StorefrontLayout>
    );
}
