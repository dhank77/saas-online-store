<?php

namespace App\Console\Commands;

use App\Services\CpanelService;
use Illuminate\Console\Command;
use Throwable;

class CheckCpanelCommand extends Command
{
    protected $signature = 'tenancy:cpanel-check';

    protected $description = 'Verifikasi koneksi cPanel UAPI, kredensial API token, konfigurasi database, dan subdomain';

    public function handle(CpanelService $cpanel): int
    {
        if (! $cpanel->isEnabled()) {
            $this->warn('Integrasi cPanel belum aktif (CPANEL_ENABLED=false).');
            $this->line('Set CPANEL_ENABLED=true, CPANEL_USERNAME, dan CPANEL_API_TOKEN di .env untuk mengaktifkan.');

            return self::FAILURE;
        }

        try {
            $info = $cpanel->checkConnection();
        } catch (Throwable $e) {
            $this->error('Koneksi cPanel UAPI gagal: '.$e->getMessage());

            return self::FAILURE;
        }

        $this->info('Koneksi cPanel UAPI berhasil diverifikasi.');
        $this->table(
            ['Pengaturan', 'Nilai'],
            [
                ['Transport Aktif', $info['transport']],
                ['Konfigurasi Host:Port', sprintf('%s:%d', $info['host'], $info['port'])],
                ['Username cPanel', $info['username']],
                ['User MySQL Tenant', $info['db_user']],
                ['Prefix DB Tenant', $info['db_prefix']],
                ['Contoh Nama DB Tenant', $info['sample_db_name']],
                ['Jumlah DB Terdeteksi', (string) $info['databases_count']],
                ['Otomasi Subdomain', $info['manage_subdomains'] ? 'Aktif' : 'Nonaktif'],
                ['Root Domain', $info['root_domain']],
                ['Document Root Subdomain', $info['subdomain_docroot']],
                ['Jumlah Subdomain Terdeteksi', $info['subdomains_count'] !== null ? (string) $info['subdomains_count'] : '-'],
            ],
        );

        return self::SUCCESS;
    }
}
