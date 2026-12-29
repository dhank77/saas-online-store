import { Head, router, usePage } from '@inertiajs/react';
import { Plus, TicketPercent, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { selectClass } from '@/lib/field-class';
import { StatusPill } from '@/components/status-pill';
import { Notice } from '@/components/notice';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateTime } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import {
    destroy as destroyPromo,
    index as promosIndex,
    store as storePromo,
    toggle as togglePromo,
} from '@/routes/admin/promos';
import type { Paginated, PromoCode } from '@/types';

export default function AdminPromosIndex({
    promoCodes,
    discountTypes,
}: {
    promoCodes: Paginated<PromoCode>;
    discountTypes: Record<string, string>;
}) {
    const { flash, errors } = usePage<{
        flash?: { success?: string | null; error?: string | null };
        errors: Record<string, string>;
    }>().props;

    const [code, setCode] = useState('');
    const [description, setDescription] = useState('');
    const [discountType, setDiscountType] = useState('percentage');
    const [discountValue, setDiscountValue] = useState('10');
    const [maxRedemptions, setMaxRedemptions] = useState('');
    const [startsAt, setStartsAt] = useState('');
    const [expiresAt, setExpiresAt] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [processing, setProcessing] = useState<string | null>(null);

    function submitCreate(event: React.FormEvent) {
        event.preventDefault();
        setProcessing('create');
        router.post(
            storePromo.url(),
            {
                code,
                description,
                discount_type: discountType,
                discount_value: Number(discountValue),
                max_redemptions:
                    maxRedemptions === '' ? null : Number(maxRedemptions),
                starts_at: startsAt === '' ? null : startsAt,
                expires_at: expiresAt === '' ? null : expiresAt,
                is_active: isActive,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setCode('');
                    setDescription('');
                    setDiscountValue('10');
                    setMaxRedemptions('');
                    setStartsAt('');
                    setExpiresAt('');
                    setIsActive(true);
                },
                onFinish: () => setProcessing(null),
            },
        );
    }

    function handleToggle(promo: PromoCode) {
        setProcessing(`toggle-${promo.id}`);
        router.patch(
            togglePromo({ promo: promo.id }).url,
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessing(null),
            },
        );
    }

    function handleDelete(promo: PromoCode) {
        setProcessing(`delete-${promo.id}`);
        router.delete(destroyPromo({ promo: promo.id }).url, {
            preserveScroll: true,
            onFinish: () => setProcessing(null),
        });
    }

    return (
        <>
            <Head title="Kode Promo" />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading
                    title="Kode Promo"
                    description="Buat dan kelola kode promo langganan. Kode aktif dapat dipakai pemilik toko saat checkout."
                />

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}
                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                <form
                    onSubmit={submitCreate}
                    className="rounded-lg border bg-card p-5"
                >
                    <h2 className="flex items-center gap-2 text-base font-bold">
                        <Plus className="size-4" /> Buat Kode Promo Baru
                    </h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <div className="grid gap-2">
                            <Label htmlFor="promo-code">Kode</Label>
                            <Input
                                id="promo-code"
                                value={code}
                                onChange={(event) =>
                                    setCode(event.target.value.toUpperCase())
                                }
                                placeholder="HEMAT50"
                                required
                            />
                            <InputError message={errors.code} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-description">Deskripsi</Label>
                            <Input
                                id="promo-description"
                                value={description}
                                onChange={(event) =>
                                    setDescription(event.target.value)
                                }
                                placeholder="Promo akhir tahun"
                            />
                            <InputError message={errors.description} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-type">Jenis diskon</Label>
                            <select
                                id="promo-type"
                                value={discountType}
                                onChange={(event) =>
                                    setDiscountType(event.target.value)
                                }
                                className={selectClass}
                            >
                                {Object.entries(discountTypes).map(
                                    ([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ),
                                )}
                            </select>
                            <InputError message={errors.discount_type} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-value">
                                Nilai diskon{' '}
                                {discountType === 'percentage' ? '(%)' : '(Rp)'}
                            </Label>
                            <Input
                                id="promo-value"
                                type="number"
                                min={1}
                                value={discountValue}
                                onChange={(event) =>
                                    setDiscountValue(event.target.value)
                                }
                                required
                            />
                            <InputError message={errors.discount_value} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-max">
                                Batas pemakaian (kosongkan = tanpa batas)
                            </Label>
                            <Input
                                id="promo-max"
                                type="number"
                                min={1}
                                value={maxRedemptions}
                                onChange={(event) =>
                                    setMaxRedemptions(event.target.value)
                                }
                            />
                            <InputError message={errors.max_redemptions} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-starts">
                                Mulai berlaku (opsional)
                            </Label>
                            <Input
                                id="promo-starts"
                                type="datetime-local"
                                value={startsAt}
                                onChange={(event) =>
                                    setStartsAt(event.target.value)
                                }
                            />
                            <InputError message={errors.starts_at} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="promo-expires">
                                Berlaku sampai (opsional)
                            </Label>
                            <Input
                                id="promo-expires"
                                type="datetime-local"
                                value={expiresAt}
                                onChange={(event) =>
                                    setExpiresAt(event.target.value)
                                }
                            />
                            <InputError message={errors.expires_at} />
                        </div>
                        <div className="flex items-end gap-4">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={isActive}
                                    onChange={(event) =>
                                        setIsActive(event.target.checked)
                                    }
                                    className="size-4 rounded border-input"
                                />
                                Aktif
                            </label>
                            <Button
                                type="submit"
                                disabled={processing !== null}
                                className="ml-auto"
                            >
                                {processing === 'create'
                                    ? 'Menyimpan...'
                                    : 'Simpan Promo'}
                            </Button>
                        </div>
                    </div>
                </form>

                {promoCodes.data.length === 0 ? (
                    <p className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-input px-6 py-12 text-center text-sm text-muted-foreground">
                        <TicketPercent className="size-8" />
                        Belum ada kode promo.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-lg border bg-card">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                    <th className="px-4 py-3 font-semibold">
                                        Kode
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Diskon
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Pemakaian
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Periode
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {promoCodes.data.map((promo) => (
                                    <tr
                                        key={promo.id}
                                        className="border-b transition-colors last:border-0 hover:bg-muted/50"
                                    >
                                        <td className="px-4 py-3">
                                            <p className="font-mono font-semibold">
                                                {promo.code}
                                            </p>
                                            {promo.description && (
                                                <p className="text-xs text-muted-foreground">
                                                    {promo.description}
                                                </p>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <p>{promo.discount_label}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {promo.discount_type_label}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            {promo.redeemed_count}
                                            {promo.max_redemptions !== null
                                                ? ` / ${promo.max_redemptions}`
                                                : ' / ∞'}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted-foreground">
                                            <p>
                                                Mulai:{' '}
                                                {promo.starts_at
                                                    ? formatDateTime(
                                                          promo.starts_at,
                                                      )
                                                    : 'Sekarang'}
                                            </p>
                                            <p>
                                                Sampai:{' '}
                                                {promo.expires_at
                                                    ? formatDateTime(
                                                          promo.expires_at,
                                                      )
                                                    : 'Tanpa batas'}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <StatusPill
                                                status={
                                                    promo.is_available
                                                        ? 'active'
                                                        : promo.is_active
                                                          ? 'pending'
                                                          : 'inactive'
                                                }
                                            >
                                                {promo.is_active
                                                    ? promo.is_available
                                                        ? 'Aktif'
                                                        : 'Tidak berlaku'
                                                    : 'Nonaktif'}
                                            </StatusPill>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-2">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={
                                                        processing !== null
                                                    }
                                                    onClick={() =>
                                                        handleToggle(promo)
                                                    }
                                                >
                                                    {promo.is_active
                                                        ? 'Nonaktifkan'
                                                        : 'Aktifkan'}
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="destructive"
                                                    disabled={
                                                        processing !== null
                                                    }
                                                    onClick={() =>
                                                        handleDelete(promo)
                                                    }
                                                >
                                                    <Trash2 className="size-3.5" />{' '}
                                                    Hapus
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {promoCodes.last_page > 1 && (
                    <Pagination links={promoCodes.links} />
                )}
            </div>
        </>
    );
}

AdminPromosIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Kode Promo', href: promosIndex() },
    ],
};
