import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarPlus,
    PlayCircle,
    ShieldAlert,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import Heading from '@/components/heading';
import { textareaClass } from '@/lib/field-class';
import { StatusPill } from '@/components/status-pill';
import { Notice } from '@/components/notice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateTime, formatRupiah } from '@/lib/format';
import { dashboard as adminDashboard } from '@/routes/admin';
import {
    destroy as destroyTenant,
    extend,
    index as tenantsIndex,
    reactivate,
    suspend,
} from '@/routes/admin/tenants';
import type { AdminAuditLog, AdminPayment, AdminTenantDetail } from '@/types';

export default function AdminTenantShow({
    tenant,
    payments,
    auditLogs,
}: {
    tenant: AdminTenantDetail;
    payments: AdminPayment[];
    auditLogs: AdminAuditLog[];
}) {
    const { flash, errors } = usePage<{
        flash?: { success?: string | null; error?: string | null };
        errors: Record<string, string>;
    }>().props;

    const [days, setDays] = useState('30');
    const [extendNote, setExtendNote] = useState('');
    const [reactivateNote, setReactivateNote] = useState('');
    const [reason, setReason] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [processing, setProcessing] = useState<string | null>(null);

    function submitExtend(event: React.FormEvent) {
        event.preventDefault();
        setProcessing('extend');
        router.post(
            extend({ store: tenant.slug }).url,
            { days: Number(days), note: extendNote },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setExtendNote('');
                    setDays('30');
                },
                onFinish: () => setProcessing(null),
            },
        );
    }

    function submitReactivate() {
        setProcessing('reactivate');
        router.post(
            reactivate({ store: tenant.slug }).url,
            { note: reactivateNote },
            {
                preserveScroll: true,
                onSuccess: () => setReactivateNote(''),
                onFinish: () => setProcessing(null),
            },
        );
    }

    function submitSuspend(event: React.FormEvent) {
        event.preventDefault();
        setProcessing('suspend');
        router.post(
            suspend({ store: tenant.slug }).url,
            { reason },
            {
                preserveScroll: true,
                onSuccess: () => setReason(''),
                onFinish: () => setProcessing(null),
            },
        );
    }

    function submitDelete(event: React.FormEvent) {
        event.preventDefault();
        setProcessing('delete');
        router.delete(destroyTenant({ store: tenant.slug }).url, {
            data: { confirmation },
            preserveScroll: true,
            onFinish: () => setProcessing(null),
        });
    }

    return (
        <>
            <Head title={`Tenant ${tenant.name}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <Heading
                            title={tenant.name}
                            description={`${tenant.domain} • Pemilik: ${tenant.owner?.name ?? '-'} (${tenant.owner?.email ?? '-'})`}
                        />
                        <StatusPill status={tenant.subscription_status}>
                            {tenant.subscription_status_label}
                        </StatusPill>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={tenantsIndex()}>
                            <ArrowLeft className="size-4" /> Kembali ke Tenant
                        </Link>
                    </Button>
                </div>

                {flash?.success && (
                    <Notice tone="success">{flash.success}</Notice>
                )}
                {flash?.error && <Notice tone="danger">{flash.error}</Notice>}

                <div className="grid gap-4 lg:grid-cols-3">
                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="text-base font-bold">
                            Informasi Tenant
                        </h2>
                        <dl className="mt-3 space-y-2">
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">Slug</dt>
                                <dd className="font-mono text-xs">
                                    {tenant.slug}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Tenant ID
                                </dt>
                                <dd className="font-mono text-xs">
                                    {tenant.tenant_id ?? '-'}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Provisioned
                                </dt>
                                <dd>
                                    {tenant.is_provisioned ? 'Ya' : 'Belum'}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Dibuat
                                </dt>
                                <dd>{formatDateTime(tenant.created_at)}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Telepon
                                </dt>
                                <dd>{tenant.phone ?? '-'}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">
                                    Alamat
                                </dt>
                                <dd>{tenant.address ?? '-'}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="text-base font-bold">Masa Langganan</h2>
                        <dl className="mt-3 space-y-2">
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Trial berakhir
                                </dt>
                                <dd>{formatDateTime(tenant.trial_ends_at)}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Langganan berakhir
                                </dt>
                                <dd>
                                    {formatDateTime(
                                        tenant.subscription_ends_at,
                                    )}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Masa tenggang
                                </dt>
                                <dd>{formatDateTime(tenant.grace_ends_at)}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Suspend manual
                                </dt>
                                <dd>
                                    {tenant.suspended_manually_at
                                        ? formatDateTime(
                                              tenant.suspended_manually_at,
                                          )
                                        : '-'}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">
                                    Verifikasi email
                                </dt>
                                <dd>{tenant.owner?.email ?? '-'}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold">
                            <CalendarPlus className="size-4" /> Perpanjangan
                            Manual
                        </h2>
                        <form
                            onSubmit={submitExtend}
                            className="mt-3 space-y-3"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="extend-days">Jumlah hari</Label>
                                <Input
                                    id="extend-days"
                                    type="number"
                                    min={1}
                                    max={365}
                                    value={days}
                                    onChange={(event) =>
                                        setDays(event.target.value)
                                    }
                                    required
                                />
                                <InputError message={errors.days} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="extend-note">
                                    Catatan (opsional)
                                </Label>
                                <textarea
                                    id="extend-note"
                                    rows={2}
                                    className={textareaClass}
                                    value={extendNote}
                                    onChange={(event) =>
                                        setExtendNote(event.target.value)
                                    }
                                />
                                <InputError message={errors.note} />
                            </div>
                            <Button
                                type="submit"
                                size="sm"
                                disabled={processing !== null}
                            >
                                {processing === 'extend'
                                    ? 'Memproses...'
                                    : 'Perpanjang Langganan'}
                            </Button>
                        </form>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    {tenant.subscription_status === 'suspended' && (
                        <div className="rounded-lg border bg-card p-5 text-sm">
                            <h2 className="flex items-center gap-2 text-base font-bold">
                                <PlayCircle className="size-4" /> Aktifkan
                                Kembali
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                Mengaktifkan kembali tenant sesuai masa
                                langganan/trial yang masih berlaku.
                            </p>
                            <div className="mt-3 grid gap-2">
                                <Label htmlFor="reactivate-note">
                                    Catatan (opsional)
                                </Label>
                                <Input
                                    id="reactivate-note"
                                    value={reactivateNote}
                                    onChange={(event) =>
                                        setReactivateNote(event.target.value)
                                    }
                                />
                            </div>
                            <Button
                                type="button"
                                size="sm"
                                className="mt-3"
                                onClick={submitReactivate}
                                disabled={processing !== null}
                            >
                                {processing === 'reactivate'
                                    ? 'Memproses...'
                                    : 'Aktifkan Kembali'}
                            </Button>
                        </div>
                    )}

                    <div className="rounded-lg border bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold text-warning">
                            <ShieldAlert className="size-4" /> Suspend Manual
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Etalase tenant langsung dinonaktifkan, data tetap
                            tersimpan. Aksi ini memerlukan konfirmasi kata sandi
                            admin.
                        </p>
                        <form
                            onSubmit={submitSuspend}
                            className="mt-3 space-y-3"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="suspend-reason">
                                    Alasan penangguhan
                                </Label>
                                <textarea
                                    id="suspend-reason"
                                    rows={2}
                                    className={textareaClass}
                                    value={reason}
                                    onChange={(event) =>
                                        setReason(event.target.value)
                                    }
                                    required
                                />
                                <InputError message={errors.reason} />
                            </div>
                            <Button
                                type="submit"
                                size="sm"
                                variant="destructive"
                                disabled={
                                    processing !== null ||
                                    tenant.subscription_status === 'suspended'
                                }
                            >
                                {processing === 'suspend'
                                    ? 'Memproses...'
                                    : 'Suspend Tenant'}
                            </Button>
                        </form>
                    </div>

                    <div className="rounded-lg border border-destructive/50 bg-card p-5 text-sm">
                        <h2 className="flex items-center gap-2 text-base font-bold text-danger">
                            <Trash2 className="size-4" /> Hapus Tenant Permanen
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Menghapus database tenant, file tenant, dan data
                            toko. Tidak dapat dibatalkan. Ketik{' '}
                            <span className="font-mono font-semibold">
                                {tenant.slug}
                            </span>{' '}
                            untuk konfirmasi. Memerlukan konfirmasi kata sandi
                            admin.
                        </p>
                        <form
                            onSubmit={submitDelete}
                            className="mt-3 space-y-3"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="delete-confirmation">
                                    Konfirmasi slug toko
                                </Label>
                                <Input
                                    id="delete-confirmation"
                                    value={confirmation}
                                    onChange={(event) =>
                                        setConfirmation(event.target.value)
                                    }
                                    placeholder={tenant.slug}
                                    required
                                />
                                <InputError message={errors.confirmation} />
                            </div>
                            <Button
                                type="submit"
                                size="sm"
                                variant="destructive"
                                disabled={
                                    processing !== null ||
                                    confirmation !== tenant.slug
                                }
                            >
                                {processing === 'delete'
                                    ? 'Memproses...'
                                    : 'Hapus Permanen'}
                            </Button>
                        </form>
                    </div>
                </div>

                <div className="rounded-lg border bg-card">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-base font-bold">
                            Riwayat Pembayaran
                        </h2>
                    </div>
                    {payments.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                            Belum ada transaksi pembayaran.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/60 text-left text-muted-foreground">
                                        <th className="px-4 py-3 font-semibold">
                                            Invoice
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Nominal
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Dibayar
                                        </th>
                                        <th className="px-4 py-3 font-semibold">
                                            Periode
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.map((payment) => (
                                        <tr
                                            key={payment.id}
                                            className="border-b transition-colors last:border-0 hover:bg-muted/50"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {payment.reference}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {formatRupiah(payment.amount)}
                                                {payment.discount_amount >
                                                    0 && (
                                                    <span className="block text-xs text-muted-foreground">
                                                        Diskon{' '}
                                                        {formatRupiah(
                                                            payment.discount_amount,
                                                        )}
                                                        {payment.promo_code
                                                            ? ` (${payment.promo_code})`
                                                            : ''}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                {payment.status_label}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {formatDateTime(
                                                    payment.paid_at,
                                                )}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                                {payment.period_start &&
                                                payment.period_end
                                                    ? `${formatDateTime(payment.period_start)} - ${formatDateTime(payment.period_end)}`
                                                    : '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="rounded-lg border bg-card">
                    <div className="border-b px-5 py-4">
                        <h2 className="text-base font-bold">
                            Audit Log Tenant
                        </h2>
                    </div>
                    {auditLogs.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                            Belum ada aksi admin untuk tenant ini.
                        </p>
                    ) : (
                        <ul className="divide-y">
                            {auditLogs.map((log) => (
                                <li key={log.id} className="px-5 py-3 text-sm">
                                    <p className="font-medium">
                                        {log.description ?? log.action}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {log.actor_email ?? 'Sistem'} •{' '}
                                        {formatDateTime(log.created_at)} •{' '}
                                        {log.ip_address ?? '-'}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </>
    );
}

AdminTenantShow.layout = {
    breadcrumbs: [
        { title: 'Admin', href: adminDashboard() },
        { title: 'Tenant', href: tenantsIndex() },
        { title: 'Detail', href: tenantsIndex() },
    ],
};
