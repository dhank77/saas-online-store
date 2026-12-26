import { Head } from '@inertiajs/react';
import { ArrowRight, Clock, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StorefrontSuspended({
    store,
    pricingUrl,
    loginUrl,
}: {
    store: { name: string; domain: string };
    pricingUrl: string;
    loginUrl: string;
}) {
    return (
        <>
            <Head title={`${store.name} - Toko Sedang Nonaktif`} />
            <main className="flex min-h-screen items-center justify-center bg-[#FFF9EE] px-4 py-12 text-[#1A1815] dark:bg-[#12110F] dark:text-[#F5EFE2]">
                <div className="w-full max-w-lg rounded-2xl border border-[#1A1815]/10 bg-white p-8 text-center shadow-sm dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#1B4FD8]/10 text-[#1B4FD8] dark:text-[#8FB0FF]">
                        <Store className="size-7" />
                    </span>
                    <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#1B4FD8] uppercase dark:text-[#8FB0FF]">
                        {store.domain}
                    </p>
                    <h1 className="mt-2 font-display text-2xl font-extrabold">
                        Toko sedang nonaktif
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-[#544D44] dark:text-[#BDB5A9]">
                        Etalase <strong>{store.name}</strong> sementara tidak
                        dapat diakses karena langganan toko sudah berakhir. Data
                        toko tetap tersimpan.
                    </p>

                    <div className="mt-6 flex items-start gap-2 rounded-xl border border-[#1A1815]/10 bg-[#FFF9EE] px-4 py-3 text-left text-sm text-[#544D44] dark:border-[#F5EFE2]/10 dark:bg-[#12110F] dark:text-[#BDB5A9]">
                        <Clock className="mt-0.5 size-4 shrink-0 text-[#1B4FD8]" />
                        <span>
                            Jika Anda pemilik toko, masuk ke dashboard untuk
                            memperpanjang langganan dan mengaktifkan kembali
                            etalase.
                        </span>
                    </div>

                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <Button
                            asChild
                            className="rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]"
                        >
                            <a href={loginUrl}>
                                Masuk ke Dashboard{' '}
                                <ArrowRight className="size-4" />
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="rounded-lg"
                        >
                            <a href={pricingUrl}>Lihat Harga Langganan</a>
                        </Button>
                    </div>
                </div>
            </main>
        </>
    );
}
