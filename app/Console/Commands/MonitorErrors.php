<?php

namespace App\Console\Commands;

use App\Services\ErrorMonitorService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('monitor:errors')]
#[Description('Periksa lonjakan error terpusat, kirim email peringatan bila melewati ambang batas, dan bersihkan event lama')]
class MonitorErrors extends Command
{
    public function handle(ErrorMonitorService $monitor): int
    {
        $result = $monitor->checkForSpike();
        $pruned = $monitor->pruneOldEvents();

        if ($result['triggered']) {
            $this->warn(sprintf(
                'Lonjakan error terdeteksi: %d error dalam %d menit (ambang %d). Email alert: %s.',
                $result['count'],
                $result['window'],
                $result['threshold'],
                $result['alerted'] ? 'terkirim' : 'tidak terkirim',
            ));
        } else {
            $this->info(sprintf(
                'Aman: %d error dalam %d menit terakhir (ambang %d). %d event lama dihapus.',
                $result['count'],
                $result['window'],
                $result['threshold'],
                $pruned,
            ));
        }

        return self::SUCCESS;
    }
}
