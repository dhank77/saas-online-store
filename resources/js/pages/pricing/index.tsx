import { Head, Link, usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { PublicFooter, PublicHeader } from '@/components/spanduk/public-header';
import { Kain, NamaLukis } from '@/components/spanduk/spanduk';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/format';
import { dashboard, register } from '@/routes';
import { create as createStore } from '@/routes/stores';
import type { BillingPlan } from '@/types';

const FEATURES = [
    'Etalase toko online dengan subdomain sendiri',
    'Kelola produk, kategori, foto, harga, dan stok',
    'Keranjang belanja dan checkout tamu tanpa akun',
    'Lacak pesanan untuk pembeli',
    'Notifikasi pesanan baru via email',
    'Pembayaran langganan otomatis lewat payment gateway',
];

export default function PricingIndex({
    plan,
    hasStore,
}: {
    plan: BillingPlan;
    hasStore: boolean;
}) {
    const { auth } = usePage<{ auth: { user: { id: number } | null } }>().props;
    const action = !auth.user
        ? { label: 'Buat Toko Gratis', href: register() }
        : hasStore
          ? { label: 'Kelola Langganan di Dashboard', href: dashboard() }
          : { label: 'Buat Toko Sekarang', href: createStore() };
    const terms = [
        {
            title: `Gratis ${plan.trial_days} hari pertama`,
            detail: `Semua fitur bisa dipakai gratis selama ${plan.trial_days} hari sejak toko dibuat.`,
        },
        {
            title: `Telat bayar? Ada tenggang ${plan.grace_days} hari`,
            detail: `Toko tetap bisa diakses selama ${plan.grace_days} hari sebelum dinonaktifkan sementara. Data tetap aman.`,
        },
        {
            title: 'Bayar lewat iPaymu',
            detail: 'Pembayaran diproses di halaman resmi iPaymu. Langganan aktif otomatis setelah pembayaran terverifikasi.',
        },
    ];

    return (
        <>
            <Head title="Harga" />
            <div className="flex min-h-screen flex-col bg-background">
                <PublicHeader />
                <main className="flex-1">
                    <Kain>
                        <div className="mx-auto max-w-6xl px-6 py-12 text-center sm:py-16">
                            <h1 className="text-2xl leading-tight font-extrabold text-biru sm:text-4xl">
                                Satu harga untuk satu toko
                            </h1>
                            <p className="mt-5 -rotate-2">
                                <NamaLukis>
                                    {formatRupiah(plan.price).replace(
                                        /\u00a0/g,
                                        ' ',
                                    )}
                                </NamaLukis>
                            </p>
                            <p className="mt-5 text-lg font-bold sm:text-2xl">
                                per bulan, setelah coba gratis {plan.trial_days}{' '}
                                hari
                            </p>
                            <Button
                                asChild
                                className="mt-7 h-14 bg-magenta px-8 text-lg font-extrabold text-white hover:bg-magenta-deep focus-visible:outline-biru dark:hover:bg-magenta-deep"
                            >
                                <Link href={action.href} prefetch>
                                    {action.label}
                                </Link>
                            </Button>
                        </div>
                    </Kain>

                    <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-14 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
                        <section>
                            <h2 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                                Yang Anda dapat
                            </h2>
                            <p className="mt-3 text-muted-foreground">
                                {plan.product_name}. Masa aktif 1 bulan per
                                pembayaran, tanpa biaya tersembunyi.
                            </p>
                            <ul className="mt-7 space-y-4">
                                {FEATURES.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-3 text-lg leading-snug font-semibold"
                                    >
                                        <Check
                                            aria-hidden
                                            className="mt-0.5 size-5 shrink-0 stroke-[3] text-success"
                                        />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </section>
                        <section>
                            <h2 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                                Aturan mainnya
                            </h2>
                            <dl className="mt-7 divide-y border-y">
                                {terms.map((term) => (
                                    <div key={term.title} className="py-5">
                                        <dt className="text-lg font-bold">
                                            {term.title}
                                        </dt>
                                        <dd className="mt-1 text-base leading-relaxed text-muted-foreground">
                                            {term.detail}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    </div>
                </main>
                <PublicFooter />
            </div>
        </>
    );
}
