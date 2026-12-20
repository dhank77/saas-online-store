import { Head, router, usePage } from '@inertiajs/react';
import { Check, ExternalLink, Palette, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { show as showStore } from '@/routes/stores';
import {
    edit as editStoreTemplate,
    update as updateStoreTemplate,
} from '@/routes/stores/template';
import type { Store, StoreTemplateKey, StoreTemplateOption } from '@/types';

type TemplateStore = Pick<
    Store,
    'id' | 'name' | 'slug' | 'domain' | 'description' | 'is_active'
> & {
    template: StoreTemplateKey;
};

function TemplatePreview({
    templateKey,
    storeName,
}: {
    templateKey: StoreTemplateKey;
    storeName: string;
}) {
    if (templateKey === 'sepatu') {
        return (
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white text-[10px] shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
                <div className="bg-[#0A6B4E] px-3 py-1 text-center text-[8px] font-semibold text-white">
                    Yeay, lagi ada promo spesial di {storeName}!
                </div>
                <div className="flex items-center justify-between border-b border-neutral-100 px-3 py-1.5 dark:border-neutral-800">
                    <span className="font-bold tracking-tight text-[#0A6B4E]">
                        {storeName}
                    </span>
                    <div className="flex gap-1.5 text-[8px] text-neutral-400">
                        <span>Koleksi</span>
                        <span>Promo</span>
                        <span>Keranjang</span>
                    </div>
                </div>
                <div className="bg-gradient-to-r from-[#063F2E] via-[#0B6E4F] to-[#0A5C43] px-3 py-3 text-white">
                    <div className="inline-block rounded bg-[#FFD400] px-1.5 py-0.5 text-[7px] font-extrabold text-[#063F2E]">
                        MEGA SALE
                    </div>
                    <p className="mt-1 text-[10px] font-bold">
                        Koleksi Pilihan Nyaman Dipakai
                    </p>
                    <div className="mt-1.5 flex justify-center gap-1">
                        <span className="size-1 rounded-full bg-white" />
                        <span className="size-1 rounded-full bg-white/40" />
                        <span className="size-1 rounded-full bg-white/40" />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-2.5">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="rounded-md bg-[#F4F5F7] p-1.5 dark:bg-neutral-900"
                        >
                            <div className="h-9 rounded bg-white/80 dark:bg-neutral-800" />
                            <div className="mt-1 rounded-xs bg-[#0A6B4E] px-1 py-0.5 text-[6px] font-bold text-white">
                                HEMAT 25%
                            </div>
                            <div className="mt-1 h-1.5 w-3/4 rounded bg-neutral-300 dark:bg-neutral-700" />
                            <div className="mt-0.5 h-1.5 w-1/2 rounded bg-neutral-900 dark:bg-neutral-300" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (templateKey === 'mizanstore') {
        return (
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white text-[10px] shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
                <div className="flex items-center justify-between gap-2 border-b border-neutral-100 px-3 py-1.5 dark:border-neutral-800">
                    <span className="font-extrabold tracking-tight text-[#E03131]">
                        {storeName}
                    </span>
                    <div className="h-3 flex-1 rounded-full bg-neutral-100 dark:bg-neutral-800" />
                    <span className="text-[7px] text-neutral-400">0 item</span>
                </div>
                <div className="p-2.5">
                    <div className="rounded-lg bg-gradient-to-r from-[#FFF1F2] via-[#FFE4E6] to-[#FEF3C7] p-2.5">
                        <span className="inline-block rounded-full bg-[#E03131] px-1.5 py-0.5 text-[6px] font-bold text-white">
                            PROMO SPESIAL
                        </span>
                        <p className="mt-1 text-[9px] font-bold text-neutral-900">
                            Kurasi Koleksi Pilihan Editor
                        </p>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                        <div className="flex flex-col justify-between rounded-md bg-gradient-to-b from-[#0EA5A4] to-[#0F766E] p-1.5 text-white">
                            <span className="text-[7px] leading-tight font-bold">
                                Pilihan Editor
                            </span>
                            <span className="text-[6px] text-white/80">
                                Lihat semua →
                            </span>
                        </div>
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="rounded-md border border-neutral-100 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900"
                            >
                                <div className="h-10 rounded-xs bg-neutral-100 dark:bg-neutral-800" />
                                <div className="mt-1 h-1.5 w-4/5 rounded bg-neutral-300 dark:bg-neutral-700" />
                                <div className="mt-0.5 inline-block rounded-xs bg-[#FFE8E8] px-1 text-[6px] font-bold text-[#E03131]">
                                    Baru
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-[#D92B2B] px-3 py-1.5 text-[7px] font-semibold text-white">
                    {storeName} · Bantuan · Kontak Kami
                </div>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white text-[10px] shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between border-b border-neutral-100 bg-neutral-50 px-3 py-1 text-[7px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900">
                <span>Pengiriman Seluruh Indonesia</span>
                <span>Lacak Pesanan</span>
            </div>
            <div className="flex items-center gap-2 border-b border-neutral-100 px-3 py-1.5 dark:border-neutral-800">
                <span className="font-extrabold text-[#0077FF]">
                    {storeName}
                </span>
                <div className="h-3 flex-1 rounded bg-neutral-100 dark:bg-neutral-800" />
                <div className="size-3 rounded bg-[#0077FF]" />
            </div>
            <div className="p-2.5">
                <div className="rounded-lg bg-gradient-to-r from-[#E85D4A] via-[#DF4B3F] to-[#B91C1C] p-2.5 text-white">
                    <span className="text-[6px] font-bold uppercase opacity-90">
                        Promo Spesial
                    </span>
                    <p className="mt-0.5 text-[9px] font-bold">
                        Belanja Lebih Hemat Setiap Hari
                    </p>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="rounded-md border border-neutral-100 bg-white p-1.5 dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            <div className="h-9 rounded bg-neutral-100 dark:bg-neutral-800" />
                            <div className="mt-1 h-1.5 w-4/5 rounded bg-neutral-300 dark:bg-neutral-700" />
                            <div className="mt-0.5 h-1.5 w-1/2 rounded bg-[#0077FF]" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function StoreTemplatePage({
    store,
    templates,
}: {
    store: TemplateStore;
    templates: StoreTemplateOption[];
}) {
    const { flash, errors } = usePage<{
        flash?: { success?: string | null; error?: string | null };
        errors: Record<string, string>;
    }>().props;
    const [selected, setSelected] = useState<StoreTemplateKey>(store.template);
    const [processing, setProcessing] = useState(false);

    const hasChanged = selected !== store.template;

    function handleSave() {
        setProcessing(true);
        router.patch(
            updateStoreTemplate(store).url,
            { template: selected },
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            },
        );
    }

    return (
        <>
            <Head title={`Template — ${store.name}`} />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <Heading
                        title="Template Landing Page"
                        description={`Pilih tampilan etalase publik untuk ${store.name} (${store.domain}).`}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                        <Button asChild variant="outline">
                            <a
                                href={`https://${store.domain}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <ExternalLink className="size-4" /> Lihat
                                Etalase
                            </a>
                        </Button>
                        <Button
                            onClick={handleSave}
                            disabled={processing || !hasChanged}
                        >
                            <Palette className="size-4" />
                            {processing ? 'Menyimpan...' : 'Simpan Template'}
                        </Button>
                    </div>
                </div>

                {flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                <InputError message={errors.template} />

                <div className="grid gap-5 lg:grid-cols-3">
                    {templates.map((template) => {
                        const isSelected = selected === template.key;
                        const isCurrent = store.template === template.key;

                        return (
                            <button
                                key={template.key}
                                type="button"
                                onClick={() => setSelected(template.key)}
                                className={`group flex flex-col rounded-2xl border p-4 text-left transition-all ${
                                    isSelected
                                        ? 'border-primary bg-primary/[0.02] ring-2 ring-primary/20 dark:bg-primary/[0.06]'
                                        : 'border-sidebar-border/70 hover:border-foreground/30 dark:border-sidebar-border'
                                }`}
                            >
                                <TemplatePreview
                                    templateKey={template.key}
                                    storeName={store.name}
                                />

                                <div className="mt-4 flex items-start justify-between gap-2">
                                    <div>
                                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                            <span
                                                className="size-2 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        template.accent,
                                                }}
                                            />
                                            {template.category}
                                        </span>
                                        <h2 className="mt-0.5 text-base font-semibold">
                                            {template.name}
                                        </h2>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        {isCurrent && (
                                            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-950 dark:text-green-300">
                                                Aktif
                                            </span>
                                        )}
                                        <span
                                            className={`flex size-6 items-center justify-center rounded-full border transition-colors ${
                                                isSelected
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-muted-foreground/30 text-transparent'
                                            }`}
                                        >
                                            <Check className="size-3.5" />
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    {template.description}
                                </p>

                                <ul className="mt-4 flex flex-wrap gap-1.5">
                                    {template.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                                        >
                                            <Sparkles className="size-3 text-foreground/60" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </button>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

StoreTemplatePage.layout = (props: { store: TemplateStore }) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: props.store.name, href: showStore(props.store) },
        { title: 'Template', href: editStoreTemplate(props.store) },
    ],
});
