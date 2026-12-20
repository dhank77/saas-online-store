<?php

namespace App\Console\Commands;

use App\Services\BackupService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Throwable;

#[Signature('backup:run {--no-prune : Jangan hapus backup lama setelah membuat backup}')]
#[Description('Buat arsip backup database central, database tenant, dan file tenant lalu pangkas backup lama')]
class RunBackup extends Command
{
    public function handle(BackupService $backups): int
    {
        try {
            $run = $backups->run();
        } catch (Throwable $e) {
            $this->error('Backup gagal: '.$e->getMessage());

            return self::FAILURE;
        }

        $pruned = $this->option('no-prune') ? 0 : $backups->pruneOldBackups();

        $this->info(sprintf(
            'Backup berhasil: %s (%d tenant, %s bytes), %d backup lama dihapus.',
            $run->filename,
            $run->tenant_count,
            number_format((int) $run->size_bytes, 0, ',', '.'),
            $pruned,
        ));

        return self::SUCCESS;
    }
}
