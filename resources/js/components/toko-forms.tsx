import { Form, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import CategoryController from '@/actions/App/Http/Controllers/CategoryController';
import ProductController from '@/actions/App/Http/Controllers/ProductController';
import StoreController from '@/actions/App/Http/Controllers/StoreController';
import {
    CustomDomainInstructions,
    normalizeDomainInput,
} from '@/components/custom-domain-instructions';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Category, DomainSetupConfig, Product, Store } from '@/types';

const textareaClass =
    'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm';

const selectClass =
    'border-input focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm';

function Field({
    label,
    htmlFor,
    error,
    children,
}: {
    label: string;
    htmlFor: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
            <InputError message={error} />
        </div>
    );
}

function ActiveCheckbox({
    defaultChecked,
    id,
}: {
    defaultChecked: boolean;
    id: string;
}) {
    return (
        <div className="flex items-center gap-2">
            <input type="hidden" name="is_active" value="0" />
            <input
                id={id}
                type="checkbox"
                name="is_active"
                value="1"
                defaultChecked={defaultChecked}
                className="size-4 rounded border-input"
            />
            <Label htmlFor={id}>Aktif (tampil di etalase publik)</Label>
        </div>
    );
}

export function StoreForm({ store }: { store?: Store }) {
    const { domainSetup } = usePage<{ domainSetup?: DomainSetupConfig }>()
        .props;
    const resolvedDomainSetup: DomainSetupConfig = domainSetup ?? {
        central_domain: 'domain-utamamu',
        cname_target: 'domain-utamamu',
        server_ip: null,
    };

    const [slugInput, setSlugInput] = useState(store?.slug ?? '');
    const [customDomainInput, setCustomDomainInput] = useState(
        store?.custom_domain ?? '',
    );
    const [showGuidePreview, setShowGuidePreview] = useState(false);
    const [slugStatus, setSlugStatus] = useState<{
        available: boolean;
        message: string;
    } | null>(null);
    const [domainStatus, setDomainStatus] = useState<{
        available: boolean;
        message: string;
    } | null>(null);
    const slugTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const domainTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const normalizedCustomDomain = normalizeDomainInput(customDomainInput);
    const previewSlug =
        slugInput.trim().toLowerCase() || store?.slug || 'nama-toko';
    const fullSubdomain = `${previewSlug}.${resolvedDomainSetup.central_domain}`;
    const isRemovingExistingCustomDomain =
        Boolean(store?.custom_domain) && normalizedCustomDomain === '';
    const isChangingExistingSlug =
        Boolean(store?.slug) &&
        slugInput.trim().toLowerCase() !== '' &&
        slugInput.trim().toLowerCase() !== store?.slug;

    function checkSlug(value: string) {
        setSlugInput(value);
        if (slugTimer.current) {
            clearTimeout(slugTimer.current);
        }

        const slug = value.trim().toLowerCase();

        if (slug === '' || slug === store?.slug) {
            setSlugStatus(null);
            return;
        }

        slugTimer.current = setTimeout(() => {
            fetch(`/subdomain-availability?slug=${encodeURIComponent(slug)}`, {
                credentials: 'same-origin',
                headers: { Accept: 'application/json' },
            })
                .then((response) => response.json())
                .then((data: { available: boolean; message: string }) =>
                    setSlugStatus(data),
                )
                .catch(() => setSlugStatus(null));
        }, 400);
    }

    function checkDomain(value: string) {
        setCustomDomainInput(value);
        if (domainTimer.current) {
            clearTimeout(domainTimer.current);
        }

        const domain = normalizeDomainInput(value);

        if (domain === '' || domain === store?.custom_domain) {
            setDomainStatus(null);
            return;
        }

        domainTimer.current = setTimeout(() => {
            fetch(
                `/subdomain-availability?domain=${encodeURIComponent(domain)}`,
                {
                    credentials: 'same-origin',
                    headers: { Accept: 'application/json' },
                },
            )
                .then((response) => response.json())
                .then((data: { available: boolean; message: string }) =>
                    setDomainStatus(data),
                )
                .catch(() => setDomainStatus(null));
        }, 400);
    }

    return (
        <Form
            {...(store
                ? StoreController.update.form(store)
                : StoreController.store.form())}
            className="max-w-xl space-y-6"
        >
            {({ processing, errors }) => (
                <>
                    <Field label="Nama toko" htmlFor="name" error={errors.name}>
                        <Input
                            id="name"
                            name="name"
                            required
                            defaultValue={store?.name ?? ''}
                            placeholder="mis. Toko Berkah Jaya"
                        />
                    </Field>

                    <Field
                        label="Subdomain toko"
                        htmlFor="slug"
                        error={errors.slug}
                    >
                        <Input
                            id="slug"
                            name="slug"
                            defaultValue={store?.slug ?? ''}
                            placeholder="nama-toko — kosongkan untuk otomatis dari nama"
                            onChange={(event) => checkSlug(event.target.value)}
                        />
                    </Field>
                    {slugStatus && (
                        <p
                            className={`-mt-4 text-sm ${slugStatus.available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                        >
                            {slugStatus.message}
                        </p>
                    )}
                    <p className="-mt-4 text-sm text-muted-foreground">
                        Alamat subdomain toko kamu:{' '}
                        <span className="font-medium">{fullSubdomain}</span>.
                        Boleh diganti kapan saja — alamat lama dialihkan selama
                        30 hari.
                    </p>
                    {isChangingExistingSlug && store?.slug && (
                        <p className="-mt-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                            Subdomain akan diubah dari{' '}
                            <code className="font-mono">
                                {store.slug}.
                                {resolvedDomainSetup.central_domain}
                            </code>{' '}
                            ke{' '}
                            <code className="font-mono">{fullSubdomain}</code>.
                            Subdomain baru langsung aktif otomatis tanpa
                            pengaturan DNS manual, dan link lama tetap dialihkan
                            selama 30 hari.
                        </p>
                    )}

                    <Field
                        label="Domain kustom (opsional)"
                        htmlFor="custom_domain"
                        error={errors.custom_domain}
                    >
                        <Input
                            id="custom_domain"
                            name="custom_domain"
                            defaultValue={store?.custom_domain ?? ''}
                            placeholder="mis. toko.brandanda.id atau brandanda.id"
                            onChange={(event) =>
                                checkDomain(event.target.value)
                            }
                        />
                    </Field>
                    {domainStatus && (
                        <p
                            className={`-mt-4 text-sm ${domainStatus.available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                        >
                            {domainStatus.message}
                        </p>
                    )}
                    <div className="-mt-4 space-y-2">
                        <p className="text-sm text-muted-foreground">
                            Jika diisi, domain kustom jadi alamat utama toko.
                            Subdomain{' '}
                            <span className="font-medium">{fullSubdomain}</span>{' '}
                            tetap tersedia sebagai redirect.
                            {normalizedCustomDomain === '' &&
                                !isRemovingExistingCustomDomain && (
                                    <>
                                        {' '}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowGuidePreview(
                                                    (prev) => !prev,
                                                )
                                            }
                                            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                                        >
                                            {showGuidePreview
                                                ? 'Sembunyikan panduan DNS'
                                                : 'Lihat langkah pengaturan DNS domain'}
                                        </button>
                                    </>
                                )}
                        </p>
                    </div>

                    {isRemovingExistingCustomDomain && store?.custom_domain && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                            <p className="font-medium">
                                Melepas domain kustom ({store.custom_domain})
                            </p>
                            <p className="mt-1">
                                Setelah disimpan, alamat utama toko akan kembali
                                ke{' '}
                                <code className="font-mono">
                                    {fullSubdomain}
                                </code>
                                . Jika ingin pengunjung yang masih membuka{' '}
                                <code className="font-mono">
                                    {store.custom_domain}
                                </code>{' '}
                                otomatis dialihkan selama masa transisi 30 hari,
                                biarkan record DNS domain tersebut tetap
                                mengarah terlebih dahulu sebelum menghapusnya
                                dari panel domain Anda.
                            </p>
                        </div>
                    )}

                    {(normalizedCustomDomain !== '' || showGuidePreview) && (
                        <CustomDomainInstructions
                            domain={
                                normalizedCustomDomain || 'toko.brandanda.id'
                            }
                            domainSetup={resolvedDomainSetup}
                            previousDomain={store?.custom_domain}
                            fallbackSubdomain={fullSubdomain}
                            storeSlug={store?.slug}
                            savedCustomDomain={store?.custom_domain}
                        />
                    )}

                    <Field
                        label="Deskripsi"
                        htmlFor="description"
                        error={errors.description}
                    >
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            defaultValue={store?.description ?? ''}
                            className={textareaClass}
                            placeholder="Ceritakan sedikit tentang toko kamu"
                        />
                    </Field>

                    <Field
                        label="Nomor HP/WA"
                        htmlFor="phone"
                        error={errors.phone}
                    >
                        <Input
                            id="phone"
                            name="phone"
                            defaultValue={store?.phone ?? ''}
                            placeholder="08xxxxxxxxxx"
                        />
                    </Field>

                    <Field
                        label="Alamat"
                        htmlFor="address"
                        error={errors.address}
                    >
                        <textarea
                            id="address"
                            name="address"
                            rows={2}
                            defaultValue={store?.address ?? ''}
                            className={textareaClass}
                        />
                    </Field>

                    <div className="space-y-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div>
                            <h2 className="font-medium">Pengiriman</h2>
                            <p className="text-sm text-muted-foreground">
                                Ongkir dihitung otomatis saat checkout dari
                                berat produk.
                            </p>
                        </div>

                        <Field
                            label="Metode ongkir"
                            htmlFor="shipping_mode"
                            error={errors.shipping_mode}
                        >
                            <select
                                id="shipping_mode"
                                name="shipping_mode"
                                defaultValue={store?.shipping_mode ?? 'flat'}
                                className={selectClass}
                            >
                                <option value="flat">
                                    Flat per pengiriman
                                </option>
                                <option value="per_kg">
                                    Per kg (dibulatkan ke atas)
                                </option>
                            </select>
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field
                                label="Ongkir flat (Rp)"
                                htmlFor="shipping_flat_cost"
                                error={errors.shipping_flat_cost}
                            >
                                <Input
                                    id="shipping_flat_cost"
                                    name="shipping_flat_cost"
                                    type="number"
                                    min={0}
                                    defaultValue={
                                        store?.shipping_flat_cost ?? 0
                                    }
                                />
                            </Field>
                            <Field
                                label="Ongkir per kg (Rp)"
                                htmlFor="shipping_per_kg_cost"
                                error={errors.shipping_per_kg_cost}
                            >
                                <Input
                                    id="shipping_per_kg_cost"
                                    name="shipping_per_kg_cost"
                                    type="number"
                                    min={0}
                                    defaultValue={
                                        store?.shipping_per_kg_cost ?? 0
                                    }
                                />
                            </Field>
                        </div>
                    </div>

                    <div className="space-y-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div>
                            <h2 className="font-medium">Pembayaran</h2>
                            <p className="text-sm text-muted-foreground">
                                Rekening manual ditampilkan ke pembeli setelah
                                checkout atau saat memilih transfer manual.
                                Kosongkan payment link untuk menonaktifkannya.
                            </p>
                        </div>

                        <Field
                            label="Nama bank"
                            htmlFor="bank_name"
                            error={errors.bank_name}
                        >
                            <Input
                                id="bank_name"
                                name="bank_name"
                                defaultValue={store?.bank_name ?? ''}
                                placeholder="mis. BCA, BRI, Mandiri"
                            />
                        </Field>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field
                                label="Nomor rekening"
                                htmlFor="bank_account_number"
                                error={errors.bank_account_number}
                            >
                                <Input
                                    id="bank_account_number"
                                    name="bank_account_number"
                                    defaultValue={
                                        store?.bank_account_number ?? ''
                                    }
                                    placeholder="1234567890"
                                />
                            </Field>
                            <Field
                                label="Atas nama"
                                htmlFor="bank_account_name"
                                error={errors.bank_account_name}
                            >
                                <Input
                                    id="bank_account_name"
                                    name="bank_account_name"
                                    defaultValue={
                                        store?.bank_account_name ?? ''
                                    }
                                    placeholder="Nama pemilik rekening"
                                />
                            </Field>
                        </div>

                        <Field
                            label="Instruksi pembayaran"
                            htmlFor="payment_instructions"
                            error={errors.payment_instructions}
                        >
                            <textarea
                                id="payment_instructions"
                                name="payment_instructions"
                                rows={3}
                                defaultValue={store?.payment_instructions ?? ''}
                                className={textareaClass}
                                placeholder="mis. Transfer sesuai total lalu unggah bukti di halaman lacak pesanan."
                            />
                        </Field>

                        <Field
                            label="Payment link gateway (opsional)"
                            htmlFor="payment_gateway_url"
                            error={errors.payment_gateway_url}
                        >
                            <Input
                                id="payment_gateway_url"
                                name="payment_gateway_url"
                                type="url"
                                defaultValue={store?.payment_gateway_url ?? ''}
                                placeholder="https://pay.contoh.com/toko-anda"
                            />
                        </Field>

                        <Field
                            label="Template pesan WhatsApp"
                            htmlFor="whatsapp_template"
                            error={errors.whatsapp_template}
                        >
                            <textarea
                                id="whatsapp_template"
                                name="whatsapp_template"
                                rows={3}
                                defaultValue={store?.whatsapp_template ?? ''}
                                className={textareaClass}
                                placeholder="Halo {nama}, pesanan {kode} di {toko} sudah kami terima. Total: {total}. Status: {status}."
                            />
                        </Field>
                        <p className="-mt-2 text-xs text-muted-foreground">
                            Placeholder tersedia: <code>{'{nama}'}</code>,{' '}
                            <code>{'{kode}'}</code>, <code>{'{toko}'}</code>,{' '}
                            <code>{'{total}'}</code>, <code>{'{status}'}</code>.
                        </p>
                    </div>

                    <ActiveCheckbox
                        id="is_active"
                        defaultChecked={store?.is_active ?? true}
                    />
                    <InputError message={errors.is_active} />

                    <Button disabled={processing}>
                        {store ? 'Simpan Perubahan' : 'Buat Toko'}
                    </Button>
                </>
            )}
        </Form>
    );
}

export function CategoryForm({
    store,
    category,
}: {
    store: Store;
    category?: Category;
}) {
    return (
        <Form
            {...(category
                ? CategoryController.update.form({
                      store: store.slug,
                      category: category.slug,
                  })
                : CategoryController.store.form(store))}
            className="max-w-xl space-y-6"
        >
            {({ processing, errors }) => (
                <>
                    <Field
                        label="Nama kategori"
                        htmlFor="name"
                        error={errors.name}
                    >
                        <Input
                            id="name"
                            name="name"
                            required
                            defaultValue={category?.name ?? ''}
                            placeholder="mis. Makanan, Pakaian, Elektronik"
                        />
                    </Field>

                    <Field
                        label="Deskripsi"
                        htmlFor="description"
                        error={errors.description}
                    >
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            defaultValue={category?.description ?? ''}
                            className={textareaClass}
                        />
                    </Field>

                    <Button disabled={processing}>
                        {category ? 'Simpan Perubahan' : 'Buat Kategori'}
                    </Button>
                </>
            )}
        </Form>
    );
}

export function ProductForm({
    store,
    product,
    categories,
}: {
    store: Store;
    product?: Product;
    categories: Category[];
}) {
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    // File uploads must travel as multipart POST; Laravel's _method spoofing
    // lets the server route the update to the PUT handler.
    const formProps = product
        ? {
              action: ProductController.update.url({
                  store: store.slug,
                  product: product.slug,
              }),
              method: 'post' as const,
          }
        : ProductController.store.form(store);

    return (
        <Form
            {...formProps}
            encType="multipart/form-data"
            className="max-w-xl space-y-6"
        >
            {({ processing, errors }) => (
                <>
                    {product && (
                        <input type="hidden" name="_method" value="PUT" />
                    )}

                    <Field
                        label="Nama produk"
                        htmlFor="name"
                        error={errors.name}
                    >
                        <Input
                            id="name"
                            name="name"
                            required
                            defaultValue={product?.name ?? ''}
                            placeholder="mis. Kopi Susu 1 Liter"
                        />
                    </Field>

                    <Field
                        label="Kategori"
                        htmlFor="category_id"
                        error={errors.category_id}
                    >
                        <select
                            id="category_id"
                            name="category_id"
                            defaultValue={product?.category_id ?? ''}
                            className={selectClass}
                        >
                            <option value="">Tanpa kategori</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field
                            label="Harga (Rp)"
                            htmlFor="price"
                            error={errors.price}
                        >
                            <Input
                                id="price"
                                name="price"
                                type="number"
                                min={0}
                                required
                                defaultValue={product?.price ?? ''}
                                placeholder="25000"
                            />
                        </Field>

                        <Field
                            label="Stok"
                            htmlFor="stock"
                            error={errors.stock}
                        >
                            <Input
                                id="stock"
                                name="stock"
                                type="number"
                                min={0}
                                required
                                defaultValue={product?.stock ?? 0}
                            />
                        </Field>

                        <Field
                            label="Berat (gram)"
                            htmlFor="weight_grams"
                            error={errors.weight_grams}
                        >
                            <Input
                                id="weight_grams"
                                name="weight_grams"
                                type="number"
                                min={1}
                                defaultValue={product?.weight_grams ?? 1000}
                            />
                        </Field>
                    </div>
                    <p className="-mt-4 text-sm text-muted-foreground">
                        Berat dipakai untuk menghitung ongkir per kg (dibulatkan
                        ke atas per 1000 gram).
                    </p>

                    <div className="grid gap-2">
                        <Field
                            label="Foto produk"
                            htmlFor="image"
                            error={errors.image}
                        >
                            {(preview ?? product?.image_url) && (
                                <img
                                    src={preview ?? product?.image_url ?? ''}
                                    alt="Pratinjau foto produk"
                                    className="aspect-square w-40 rounded-lg border object-cover"
                                />
                            )}
                            <Input
                                id="image"
                                name="image"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    setPreview(
                                        file ? URL.createObjectURL(file) : null,
                                    );
                                }}
                            />
                        </Field>
                        <p className="-mt-4 text-sm text-muted-foreground">
                            JPG, PNG, atau WEBP, maksimal 5MB. Foto otomatis
                            dikompres dan &#40;saat ganti foto&#41; file lama
                            dihapus.
                        </p>
                    </div>

                    <Field
                        label="Deskripsi"
                        htmlFor="description"
                        error={errors.description}
                    >
                        <textarea
                            id="description"
                            name="description"
                            rows={4}
                            defaultValue={product?.description ?? ''}
                            className={textareaClass}
                        />
                    </Field>

                    <ActiveCheckbox
                        id="is_active"
                        defaultChecked={product?.is_active ?? true}
                    />
                    <InputError message={errors.is_active} />

                    <Button disabled={processing}>
                        {product ? 'Simpan Perubahan' : 'Tambah Produk'}
                    </Button>
                </>
            )}
        </Form>
    );
}
