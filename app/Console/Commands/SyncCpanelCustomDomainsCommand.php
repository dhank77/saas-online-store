<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\Store;
use App\Services\CpanelService;
use Illuminate\Console\Command;
use Throwable;

class SyncCpanelCustomDomainsCommand extends Command
{
    protected $signature = 'tenancy:cpanel-sync-domains
                            {--domain= : Sinkronkan satu domain kustom tertentu saja}';

    protected $description = 'Daftarkan semua domain kustom toko ke VirtualHost cPanel (Document Root aplikasi) dan jalankan AutoSSL';

    public function handle(CpanelService $cpanel): int
    {
        if (! $cpanel->isEnabled()) {
            $this->warn('Integrasi cPanel belum aktif (CPANEL_ENABLED=false).');
            $this->line('Set CPANEL_ENABLED=true, CPANEL_USERNAME, dan CPANEL_API_TOKEN di .env terlebih dahulu.');

            return self::FAILURE;
        }

        $filterDomain = strtolower(trim((string) $this->option('domain')));

        $query = Store::query()->whereNotNull('custom_domain')->where('custom_domain', '!=', '');
        if ($filterDomain !== '') {
            $query->where('custom_domain', $filterDomain);
        }

        $stores = $query->orderBy('id')->get();

        if ($stores->isEmpty()) {
            $this->info('Tidak ada toko dengan domain kustom yang ditemukan.');

            return self::SUCCESS;
        }

        $rows = [];
        $hasFailure = false;

        foreach ($stores as $store) {
            $domain = (string) $store->custom_domain;

            try {
                $result = $cpanel->provisionCustomDomain($domain);

                $statusText = ! $result['docroot_matches']
                    ? 'DOCROOT SALAH ('.($result['actual_docroot'] ?? '-').')'
                    : ($result['created'] ? 'BARU DIDAFTARKAN' : 'TERDAFTAR');

                $sslText = $result['ssl_active']
                    ? 'SSL Aktif'
                    : ($result['autossl_triggered'] ? 'AutoSSL Dipicu' : 'Menunggu SSL');

                $rows[] = [$store->name, $domain, $result['expected_docroot'], $statusText, $sslText];

                if (! $result['docroot_matches']) {
                    $hasFailure = true;
                }
            } catch (Throwable $e) {
                $hasFailure = true;
                $rows[] = [$store->name, $domain, '-', 'GAGAL', $e->getMessage()];
            }
        }

        $this->table(['Toko', 'Domain Kustom', 'Target Docroot', 'Status cPanel', 'Status SSL'], $rows);

        return $hasFailure ? self::FAILURE : self::SUCCESS;
    }
}
