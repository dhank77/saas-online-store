import { Form, Link } from '@inertiajs/react';
import { PackageSearch } from 'lucide-react';
import OrderTrackingController from '@/actions/App/Http/Controllers/OrderTrackingController';
import InputError from '@/components/input-error';
import StorefrontLayout from '@/components/storefront-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { show as storefrontShow } from '@/routes/storefront';
import type { Store } from '@/types';

export default function StorefrontTrack({
    store,
    cartCount,
}: {
    store: Store;
    cartCount: number;
}) {
    return (
        <StorefrontLayout
            store={store}
            cartCount={cartCount}
            title="Lacak Pesanan"
        >
            <div className="mx-auto max-w-md">
                <div className="flex flex-col items-center text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                        <PackageSearch className="size-6" />
                    </span>
                    <h1 className="mt-4 text-2xl font-semibold tracking-tight">
                        Lacak Pesanan
                    </h1>
                    <p className="mt-1 text-sm text-neutral-500">
                        Masukkan kode order dan nomor HP yang dipakai saat
                        checkout.
                    </p>
                </div>

                <Form
                    {...OrderTrackingController.lookup.form()}
                    className="mt-6 space-y-4 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="code">Kode order</Label>
                                <Input
                                    id="code"
                                    name="code"
                                    required
                                    maxLength={32}
                                    placeholder="ORD-XXXXXXXX"
                                    className="font-mono uppercase"
                                />
                                <InputError message={errors.code} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="phone">Nomor HP</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    required
                                    inputMode="tel"
                                    placeholder="08xxxxxxxxxx"
                                />
                                <InputError message={errors.phone} />
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                {processing
                                    ? 'Mencari pesanan...'
                                    : 'Lacak Pesanan'}
                            </Button>
                        </>
                    )}
                </Form>

                <p className="mt-4 text-center text-sm text-neutral-500">
                    <Link href={storefrontShow()} className="hover:underline">
                        Kembali ke etalase
                    </Link>
                </p>
            </div>
        </StorefrontLayout>
    );
}
