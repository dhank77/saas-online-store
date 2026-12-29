import {
    AlertTriangle,
    Check,
    CheckCircle2,
    Clock,
    Copy,
    Globe,
    Info,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { DnsCheckResult, DomainSetupConfig } from '@/types';

const MULTI_PART_PUBLIC_SUFFIXES = [
    'co.id',
    'or.id',
    'ac.id',
    'sch.id',
    'go.id',
    'mil.id',
    'net.id',
    'web.id',
    'my.id',
    'biz.id',
    'desa.id',
    'ponpes.id',
    'co.uk',
    'org.uk',
    'com.au',
    'com.sg',
    'com.my',
];

export function normalizeDomainInput(raw: string): string {
    let value = raw.trim().toLowerCase();

    if (!value) {
        return '';
    }

    if (value.includes('://')) {
        try {
            value = new URL(value).hostname;
        } catch {
            value = value.split('://')[1] ?? value;
        }
    }

    value = value.split('/')[0] ?? value;
    value = value.split('?')[0] ?? value;
    value = value.split(':')[0] ?? value;

    return value.replace(/^\.+|\.+$/g, '').trim();
}

function parseDomainParts(rawDomain: string): {
    normalized: string;
    isApex: boolean;
    hostLabel: string;
    rootDomain: string;
} {
    const normalized = normalizeDomainInput(rawDomain);
    const labels = normalized.split('.').filter(Boolean);

    if (labels.length < 2) {
        return {
            normalized: normalized || 'toko.domainanda.id',
            isApex: false,
            hostLabel: normalized || 'toko',
            rootDomain: 'domainanda.id',
        };
    }

    const lastTwo = labels.slice(-2).join('.');
    const suffixPartsCount = MULTI_PART_PUBLIC_SUFFIXES.includes(lastTwo)
        ? 2
        : 1;
    const apexPartsCount = suffixPartsCount + 1;

    if (labels.length <= apexPartsCount) {
        return {
            normalized,
            isApex: true,
            hostLabel: '@',
            rootDomain: normalized,
        };
    }

    const rootDomain = labels.slice(-apexPartsCount).join('.');
    const hostLabel = labels.slice(0, labels.length - apexPartsCount).join('.');

    return {
        normalized,
        isApex: false,
        hostLabel,
        rootDomain,
    };
}

function CopyableValue({ value, label }: { value: string; label: string }) {
    const [copied, setCopied] = useState(false);

    function handleCopy() {
        if (typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }

        navigator.clipboard
            .writeText(value)
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
            })
            .catch(() => {});
    }

    return (
        <span className="inline-flex items-center gap-1.5">
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-medium break-all">
                {value}
            </code>
            <button
                type="button"
                onClick={handleCopy}
                title={`Salin ${label}`}
                aria-label={`Salin ${label}`}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
                {copied ? (
                    <>
                        <Check className="size-3.5 text-green-600 dark:text-green-400" />
                        <span className="text-green-600 dark:text-green-400">
                            Tersalin
                        </span>
                    </>
                ) : (
                    <Copy className="size-3.5" />
                )}
            </button>
        </span>
    );
}

export function CustomDomainInstructions({
    domain,
    domainSetup,
    previousDomain,
    fallbackSubdomain,
    storeSlug,
    savedCustomDomain,
}: {
    domain: string;
    domainSetup: DomainSetupConfig;
    previousDomain?: string | null;
    fallbackSubdomain?: string | null;
    storeSlug?: string;
    savedCustomDomain?: string | null;
}) {
    const [checkingDns, setCheckingDns] = useState(false);
    const [dnsResult, setDnsResult] = useState<DnsCheckResult | null>(null);

    const parsed = parseDomainParts(domain);
    const cnameTarget = domainSetup.cname_target || domainSetup.central_domain;
    const serverIp = domainSetup.server_ip;

    const canVerifySavedDns =
        Boolean(storeSlug) &&
        Boolean(savedCustomDomain) &&
        normalizeDomainInput(savedCustomDomain ?? '') === parsed.normalized;

    const isChangingExistingCustomDomain =
        Boolean(previousDomain) &&
        normalizeDomainInput(previousDomain ?? '') !== parsed.normalized;

    const primaryRecord = parsed.isApex
        ? serverIp
            ? {
                  type: 'A',
                  host: '@',
                  value: serverIp,
                  ttl: 'Auto / 3600',
              }
            : {
                  type: 'CNAME / ALIAS',
                  host: '@',
                  value: cnameTarget,
                  ttl: 'Auto / 3600',
              }
        : {
              type: 'CNAME',
              host: parsed.hostLabel,
              value: cnameTarget,
              ttl: 'Auto / 3600',
          };

    function verifyDns() {
        if (!storeSlug || checkingDns) {
            return;
        }

        setCheckingDns(true);
        fetch(`/stores/${encodeURIComponent(storeSlug)}/domain-check`, {
            credentials: 'same-origin',
            headers: { Accept: 'application/json' },
        })
            .then((response) => response.json())
            .then((data: DnsCheckResult) => setDnsResult(data))
            .catch(() =>
                setDnsResult({
                    domain: parsed.normalized,
                    verified: false,
                    status: 'pending',
                    detected_cname: [],
                    detected_ips: [],
                    expected_cname: cnameTarget,
                    expected_ip: serverIp,
                    message:
                        'Tidak dapat memeriksa DNS saat ini. Coba lagi beberapa saat.',
                }),
            )
            .finally(() => setCheckingDns(false));
    }

    return (
        <div className="space-y-4 rounded-xl border border-blue-200/80 bg-blue-50/40 p-4 text-sm dark:border-blue-900/60 dark:bg-blue-950/20">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                    <Globe className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <div>
                        <h3 className="font-medium text-foreground">
                            Instruksi Pengaturan Domain{' '}
                            <span className="font-mono text-xs text-blue-700 dark:text-blue-300">
                                ({parsed.normalized})
                            </span>
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Agar domain Anda mengarah ke etalase toko, lakukan
                            pengaturan DNS berikut di panel penyedia domain
                            Anda.
                        </p>
                    </div>
                </div>

                {canVerifySavedDns && (
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={verifyDns}
                        disabled={checkingDns}
                    >
                        <RefreshCw
                            className={`size-3.5 ${checkingDns ? 'animate-spin' : ''}`}
                        />
                        {checkingDns
                            ? 'Memeriksa...'
                            : 'Cek DNS & Aktifkan SSL'}
                    </Button>
                )}
            </div>

            {dnsResult && canVerifySavedDns && (
                <div
                    className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-xs ${
                        dnsResult.status === 'verified' &&
                        dnsResult.hosting_status === 'active'
                            ? 'border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300'
                            : dnsResult.status === 'verified' &&
                                dnsResult.hosting_status === 'provisioning_ssl'
                              ? 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200'
                              : dnsResult.status === 'verified'
                                ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200'
                                : dnsResult.status === 'misconfigured'
                                  ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300'
                                  : 'border-neutral-200 bg-background text-muted-foreground dark:border-neutral-800'
                    }`}
                >
                    {dnsResult.status === 'verified' &&
                    dnsResult.hosting_status === 'active' ? (
                        <ShieldCheck className="mt-0.5 size-4 shrink-0" />
                    ) : dnsResult.status === 'verified' &&
                      dnsResult.hosting_status === 'provisioning_ssl' ? (
                        <Clock className="mt-0.5 size-4 shrink-0" />
                    ) : dnsResult.status === 'verified' ||
                      dnsResult.status === 'misconfigured' ? (
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                    ) : (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 opacity-60" />
                    )}
                    <div className="space-y-1">
                        <p className="font-medium">
                            {dnsResult.status === 'verified' &&
                            dnsResult.hosting_status === 'active'
                                ? 'DNS, Server & SSL Aktif'
                                : dnsResult.status === 'verified' &&
                                    dnsResult.hosting_status ===
                                        'provisioning_ssl'
                                  ? 'DNS Terhubung · Menerbitkan Sertifikat SSL (AutoSSL)'
                                  : dnsResult.status === 'verified'
                                    ? 'DNS Terhubung · Perlu Sinkronisasi VirtualHost / SSL Server'
                                    : dnsResult.status === 'misconfigured'
                                      ? 'DNS Perlu Disesuaikan'
                                      : 'Menunggu Propagasi DNS'}
                        </p>
                        <p>{dnsResult.message}</p>
                        {dnsResult.hosting_message && (
                            <p className="pt-0.5 font-medium">
                                {dnsResult.hosting_message}
                            </p>
                        )}
                    </div>
                </div>
            )}

            <ol className="list-decimal space-y-2.5 pl-4 text-xs text-foreground/90">
                <li>
                    Buka menu <strong>DNS Management / Zone Editor</strong>{' '}
                    untuk domain{' '}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                        {parsed.rootDomain}
                    </code>{' '}
                    di penyedia domain Anda (Cloudflare, Niagahoster,
                    Domainesia, Rumahweb, Namecheap, dsb.).
                </li>
                <li>
                    Hapus record{' '}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                        A
                    </code>
                    ,{' '}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                        AAAA
                    </code>
                    , atau{' '}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                        CNAME
                    </code>{' '}
                    lama pada host{' '}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                        {primaryRecord.host}
                    </code>{' '}
                    bila ada (misalnya halaman parkir bawaan registrar), lalu
                    tambahkan record baru berikut:
                </li>
            </ol>

            <div className="overflow-x-auto rounded-lg border bg-background">
                <table className="w-full text-left text-xs">
                    <thead className="border-b bg-muted/50 text-muted-foreground">
                        <tr>
                            <th className="px-3 py-2 font-medium">Tipe</th>
                            <th className="px-3 py-2 font-medium">
                                Host / Name
                            </th>
                            <th className="px-3 py-2 font-medium">
                                Target / Value
                            </th>
                            <th className="px-3 py-2 font-medium">TTL</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="px-3 py-2.5 font-mono font-semibold">
                                {primaryRecord.type}
                            </td>
                            <td className="px-3 py-2.5">
                                <CopyableValue
                                    value={primaryRecord.host}
                                    label="Host DNS"
                                />
                            </td>
                            <td className="px-3 py-2.5">
                                <CopyableValue
                                    value={primaryRecord.value}
                                    label="Target DNS"
                                />
                            </td>
                            <td className="px-3 py-2.5 text-muted-foreground">
                                {primaryRecord.ttl}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="space-y-1.5 text-xs text-muted-foreground">
                {!parsed.isApex && serverIp && (
                    <p className="flex items-start gap-1.5">
                        <Info className="mt-0.5 size-3.5 shrink-0" />
                        <span>
                            Alternatif: jika panel DNS Anda meminta alamat IP,
                            gunakan record <strong>A</strong> dengan Host{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                {parsed.hostLabel}
                            </code>{' '}
                            ke{' '}
                            <CopyableValue value={serverIp} label="IP Server" />
                            .
                        </span>
                    </p>
                )}

                {parsed.isApex && serverIp && (
                    <p className="flex items-start gap-1.5">
                        <Info className="mt-0.5 size-3.5 shrink-0" />
                        <span>
                            Jika memakai Cloudflare atau DNS dengan{' '}
                            <em>CNAME Flattening / ALIAS</em>, Anda juga dapat
                            memakai record <strong>CNAME</strong> Host{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                @
                            </code>{' '}
                            ke{' '}
                            <CopyableValue
                                value={cnameTarget}
                                label="Target CNAME"
                            />
                            . Tambahkan pula <strong>CNAME</strong>{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                www
                            </code>{' '}
                            bila ingin versi{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                www
                            </code>{' '}
                            ikut diarahkan.
                        </span>
                    </p>
                )}

                {parsed.isApex && !serverIp && (
                    <p className="flex items-start gap-1.5">
                        <Info className="mt-0.5 size-3.5 shrink-0" />
                        <span>
                            Domain utama (<em>root/apex</em>{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                @
                            </code>
                            ) memerlukan penyedia DNS yang mendukung{' '}
                            <em>CNAME Flattening / ALIAS</em> (seperti
                            Cloudflare), atau gunakan subdomain seperti{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                toko.{parsed.rootDomain}
                            </code>{' '}
                            /{' '}
                            <code className="rounded bg-muted px-1 py-0.5 font-mono">
                                www.{parsed.rootDomain}
                            </code>
                            .
                        </span>
                    </p>
                )}

                <p>
                    <strong>Aktivasi Server &amp; SSL:</strong> Setelah
                    menyimpan record DNS dan propagasi selesai (biasanya 5–30
                    menit, maks. 1×24 jam), klik tombol{' '}
                    <strong>Cek DNS &amp; Aktifkan SSL</strong> agar server
                    mendaftarkan domain Anda dan menerbitkan sertifikat HTTPS (
                    <em>AutoSSL</em>, sekitar 1–5 menit). Sebelum SSL aktif,
                    membuka domain dapat memunculkan peringatan SSL atau terarah
                    ke domain default server. Jika memakai{' '}
                    <strong>Cloudflare</strong>, set ke{' '}
                    <strong>DNS Only (awan abu-abu)</strong> terlebih dahulu
                    sampai SSL aktif, atau gunakan mode SSL/TLS{' '}
                    <strong>Full</strong> bila Proxy (awan oranye) dinyalakan.
                </p>

                {isChangingExistingCustomDomain && previousDomain && (
                    <p className="rounded-md border border-amber-200/80 bg-amber-50/70 px-2.5 py-2 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                        <strong>Mengganti domain dari {previousDomain}:</strong>{' '}
                        Biarkan record DNS pada domain lama tetap mengarah
                        selama maksimal <strong>30 hari</strong> bila Anda ingin
                        pengunjung dari tautan lama otomatis dialihkan (
                        <em>redirect</em>) ke{' '}
                        <strong>{parsed.normalized}</strong>.
                    </p>
                )}

                {fallbackSubdomain && (
                    <p>
                        <strong>Alamat cadangan:</strong> Subdomain{' '}
                        <code className="rounded bg-muted px-1 py-0.5 font-mono">
                            {fallbackSubdomain}
                        </code>{' '}
                        tetap aktif dan otomatis mengalihkan pengunjung ke
                        domain kustom Anda.
                    </p>
                )}
            </div>
        </div>
    );
}
