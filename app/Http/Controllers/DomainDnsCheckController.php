<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Store;
use App\Services\CpanelService;
use App\Services\CustomDomainService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Gate;
use Throwable;

class DomainDnsCheckController extends Controller
{
    public function __invoke(Store $store, CustomDomainService $customDomains, CpanelService $cpanel): JsonResponse
    {
        Gate::authorize('view', $store);

        $customDomain = trim((string) $store->custom_domain);

        if ($customDomain === '') {
            return response()->json([
                'domain' => null,
                'verified' => false,
                'status' => 'none',
                'detected_cname' => [],
                'detected_ips' => [],
                'expected_cname' => $customDomains->cnameTarget(),
                'expected_ip' => $customDomains->serverIp(),
                'message' => 'Toko ini belum menggunakan domain kustom.',
                'hosting_status' => 'not_checked',
                'ssl_active' => false,
                'autossl_triggered' => false,
                'expected_docroot' => null,
                'hosting_message' => null,
            ], 422);
        }

        $dnsResult = $customDomains->checkDns($customDomain);

        if (! $dnsResult['verified']) {
            return response()->json([
                ...$dnsResult,
                'hosting_status' => 'not_checked',
                'ssl_active' => false,
                'autossl_triggered' => false,
                'expected_docroot' => null,
                'hosting_message' => null,
            ]);
        }

        if ($cpanel->isEnabled() && $cpanel->managesCustomDomains()) {
            try {
                $provisioned = $cpanel->provisionCustomDomain($customDomain);

                if (! $provisioned['docroot_matches']) {
                    return response()->json([
                        ...$dnsResult,
                        'hosting_status' => 'docroot_mismatch',
                        'ssl_active' => $provisioned['ssl_active'],
                        'autossl_triggered' => $provisioned['autossl_triggered'],
                        'expected_docroot' => $provisioned['expected_docroot'],
                        'hosting_message' => sprintf(
                            'Domain terdaftar di cPanel pada folder "%s", bukan Document Root aplikasi ("%s"). Ubah Document Root %s di menu cPanel → Domains ke "%s" agar tidak ter-redirect ke website utama hosting.',
                            $provisioned['actual_docroot'] ?? '-',
                            $provisioned['expected_docroot'],
                            $customDomain,
                            $provisioned['expected_docroot'],
                        ),
                    ]);
                }

                if ($provisioned['ssl_active']) {
                    return response()->json([
                        ...$dnsResult,
                        'hosting_status' => 'active',
                        'ssl_active' => true,
                        'autossl_triggered' => false,
                        'expected_docroot' => $provisioned['expected_docroot'],
                        'hosting_message' => sprintf(
                            'VirtualHost server & sertifikat SSL sudah aktif. Etalase siap dibuka di https://%s.',
                            $customDomain,
                        ),
                    ]);
                }

                $prefix = $provisioned['created']
                    ? sprintf('Domain %s berhasil didaftarkan ke VirtualHost cPanel (%s). ', $customDomain, $provisioned['expected_docroot'])
                    : sprintf('Domain %s sudah terdaftar di VirtualHost cPanel (%s). ', $customDomain, $provisioned['expected_docroot']);

                return response()->json([
                    ...$dnsResult,
                    'hosting_status' => 'provisioning_ssl',
                    'ssl_active' => false,
                    'autossl_triggered' => $provisioned['autossl_triggered'],
                    'expected_docroot' => $provisioned['expected_docroot'],
                    'hosting_message' => $prefix.'Sertifikat SSL (AutoSSL) sedang diterbitkan otomatis oleh server (biasanya 1–5 menit). Klik tombol cek lagi sebentar lagi.',
                ]);
            } catch (Throwable $e) {
                report($e);

                $expectedDocroot = null;
                try {
                    $expectedDocroot = $cpanel->resolveSubdomainDocroot();
                } catch (Throwable) {
                }

                return response()->json([
                    ...$dnsResult,
                    'hosting_status' => 'cpanel_error',
                    'ssl_active' => false,
                    'autossl_triggered' => false,
                    'expected_docroot' => $expectedDocroot,
                    'hosting_message' => sprintf(
                        'DNS sudah terhubung, tetapi pendaftaran otomatis VirtualHost/SSL di cPanel gagal (%s). Tambahkan %s di menu cPanel → Domains dengan Document Root "%s" (jangan arahkan ke public_html website lain), lalu jalankan SSL/TLS Status → Run AutoSSL.',
                        $e->getMessage(),
                        $customDomain,
                        $expectedDocroot ?? 'folder public aplikasi',
                    ),
                ]);
            }
        }

        return response()->json([
            ...$dnsResult,
            'hosting_status' => 'manual_required',
            'ssl_active' => false,
            'autossl_triggered' => false,
            'expected_docroot' => null,
            'hosting_message' => sprintf(
                'Otomasi cPanel belum aktif (CPANEL_ENABLED=false). Agar %s tidak jatuh ke domain utama server dan memiliki SSL valid, daftarkan %s di menu cPanel → Domains dengan Document Root mengarah ke folder public aplikasi ini, lalu jalankan SSL/TLS Status → Run AutoSSL.',
                $customDomain,
                $customDomain,
            ),
        ]);
    }
}
