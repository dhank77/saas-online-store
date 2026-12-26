import { Form, Link } from '@inertiajs/react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import CheckoutController from '@/actions/App/Http/Controllers/CheckoutController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRecaptchaToken } from '@/hooks/use-recaptcha';
import { formatRupiah, formatWeightKilograms } from '@/lib/format';
import { index as cartIndex } from '@/routes/storefront/cart';
import type { CartItem, Store } from '@/types';

const textareaClass =
    'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm';

export default function StorefrontCheckout({
    store,
    items,
    subtotal,
    weight_grams,
    shipping_cost,
    shipping_mode,
    total,
    has_issues,
    cartCount,
    payment,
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
    payment: {
        manual_transfer: boolean;
        gateway_enabled: boolean;
        gateway_url: string | null;
        bank_name: string | null;
        bank_account_number: string | null;
        bank_account_name: string | null;
        payment_instructions: string | null;
    };
}) {
    const recaptchaToken = useRecaptchaToken('checkout');
    const [method, setMethod] = useState<'manual_transfer' | 'payment_gateway'>(
        'manual_transfer',
    );

    return (
        <StorefrontLayout store={store} cartCount={cartCount} title="Checkout">
            <Button asChild variant="ghost" size="sm">
                <Link href={cartIndex()}>
                    <ArrowLeft className="size-4" /> Kembali ke keranjang
                </Link>
            </Button>

            <h1 className="mt-3 text-2xl font-semibold tracking-tight">
                Checkout
            </h1>
            <p className="text-sm text-neutral-500">
                Isi data pembeli tanpa perlu membuat akun.
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
                <Form
                    {...CheckoutController.store.form()}
                    className="space-y-5 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900"
                >
                    {({ processing, errors }) => (
                        <>
                            <input
                                type="hidden"
                                name="recaptcha_token"
                                value={recaptchaToken}
                                readOnly
                            />

                            <div className="grid gap-2">
                                <Label htmlFor="buyer_name">Nama pembeli</Label>
                                <Input
                                    id="buyer_name"
                                    name="buyer_name"
                                    required
                                    maxLength={100}
                                />
                                <InputError message={errors.buyer_name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="buyer_phone">
                                    Nomor HP / WhatsApp
                                </Label>
                                <Input
                                    id="buyer_phone"
                                    name="buyer_phone"
                                    required
                                    inputMode="tel"
                                    placeholder="08xxxxxxxxxx"
                                />
                                <InputError message={errors.buyer_phone} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="buyer_address">
                                    Alamat pengiriman
                                </Label>
                                <textarea
                                    id="buyer_address"
                                    name="buyer_address"
                                    required
                                    maxLength={1000}
                                    rows={3}
                                    className={textareaClass}
                                />
                                <InputError message={errors.buyer_address} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="notes">
                                    Catatan (opsional)
                                </Label>
                                <textarea
                                    id="notes"
                                    name="notes"
                                    maxLength={500}
                                    rows={2}
                                    className={textareaClass}
                                    placeholder="mis. patokan alamat atau catatan pengiriman"
                                />
                                <InputError message={errors.notes} />
                            </div>

                            <fieldset className="space-y-3">
                                <legend className="text-sm font-medium">
                                    Metode pembayaran
                                </legend>

                                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 p-3 dark:border-white/10">
                                    <input
                                        type="radio"
                                        name="payment_method"
                                        value="manual_transfer"
                                        checked={method === 'manual_transfer'}
                                        onChange={() =>
                                            setMethod('manual_transfer')
                                        }
                                        className="mt-1"
                                    />
                                    <span>
                                        <span className="block text-sm font-medium">
                                            Transfer manual
                                        </span>
                                        <span className="block text-xs text-neutral-500">
                                            Bayar ke rekening toko lalu unggah
                                            bukti transfer di halaman lacak
                                            pesanan.
                                        </span>
                                    </span>
                                </label>

                                {payment.gateway_enabled && (
                                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 p-3 dark:border-white/10">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="payment_gateway"
                                            checked={
                                                method === 'payment_gateway'
                                            }
                                            onChange={() =>
                                                setMethod('payment_gateway')
                                            }
                                            className="mt-1"
                                        />
                                        <span>
                                            <span className="block text-sm font-medium">
                                                Payment link
                                            </span>
                                            <span className="block text-xs text-neutral-500">
                                                Anda akan diarahkan ke payment
                                                link toko setelah pesanan
                                                dibuat.
                                            </span>
                                        </span>
                                    </label>
                                )}
                                <InputError message={errors.payment_method} />
                            </fieldset>

                            {method === 'manual_transfer' && (
                                <div className="rounded-lg bg-neutral-50 p-4 text-sm dark:bg-neutral-800/60">
                                    <p className="font-medium">
                                        Rekening pembayaran
                                    </p>
                                    {payment.bank_name ||
                                    payment.bank_account_number ? (
                                        <div className="mt-1 space-y-0.5">
                                            {payment.bank_name && (
                                                <p>{payment.bank_name}</p>
                                            )}
                                            {payment.bank_account_number && (
                                                <p className="font-mono">
                                                    {
                                                        payment.bank_account_number
                                                    }
                                                </p>
                                            )}
                                            {payment.bank_account_name && (
                                                <p>
                                                    a.n.{' '}
                                                    {payment.bank_account_name}
                                                </p>
                                            )}
                                        </div>
                                    ) : (
                                        <p className="text-neutral-500">
                                            Rekening belum diatur pemilik toko.
                                        </p>
                                    )}
                                    {payment.payment_instructions && (
                                        <p className="mt-2 whitespace-pre-line text-neutral-600 dark:text-neutral-300">
                                            {payment.payment_instructions}
                                        </p>
                                    )}
                                </div>
                            )}

                            {method === 'payment_gateway' &&
                                payment.gateway_url && (
                                    <p className="rounded-lg bg-neutral-50 p-3 text-sm text-neutral-600 dark:bg-neutral-800/60 dark:text-neutral-300">
                                        Payment link:{' '}
                                        <span className="break-all">
                                            {payment.gateway_url}
                                        </span>
                                    </p>
                                )}

                            <InputError message={errors.recaptcha_token} />
                            <InputError message={errors.cart} />

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing || has_issues}
                            >
                                <ShieldCheck className="size-4" />
                                {processing
                                    ? 'Membuat pesanan...'
                                    : `Buat Pesanan • ${formatRupiah(total)}`}
                            </Button>
                            <p className="text-center text-xs text-neutral-500">
                                Stok akan dikunci dan dikurangi otomatis saat
                                pesanan dibuat.
                            </p>
                        </>
                    )}
                </Form>

                <aside className="h-fit rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900">
                    <h2 className="font-semibold">Pesanan Anda</h2>
                    <ul className="mt-4 space-y-3 text-sm">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="flex justify-between gap-3"
                            >
                                <span>
                                    {item.name}
                                    <span className="block text-xs text-neutral-500">
                                        {item.quantity} ×{' '}
                                        {formatRupiah(item.price)}
                                    </span>
                                </span>
                                <span className="whitespace-nowrap">
                                    {formatRupiah(item.line_total)}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <dl className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm dark:border-white/10">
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
                            Stok salah satu produk tidak mencukupi. Perbarui
                            keranjang dulu.
                        </p>
                    )}
                </aside>
            </div>
        </StorefrontLayout>
    );
}
