<?php

namespace App\Console\Commands;

use App\Models\AdminAuditLog;
use App\Models\BackupRun;
use App\Services\AdminAuditService;
use App\Services\BackupRestoreService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('backup:restore-test {--latest : Uji backup selesai terbaru} {--id= : ID backup run yang akan diuji}')]
#[Description('Uji restore backup ke database titik uji terisolasi tanpa menyentuh data live')]
class RestoreTestBackup extends Command
{
    public function handle(BackupRestoreService $restore, AdminAuditService $audit): int
    {
        $idOption = $this->option('id');

        if (is_string($idOption) && $idOption !== '') {
            if (! ctype_digit($idOption)) {
                $this->error('ID backup tidak valid.');

                return self::FAILURE;
            }

            $run = BackupRun::query()->find((int) $idOption);
        } else {
            $run = BackupRun::query()->completed()->latest('id')->first();
        }

        if (! $run instanceof BackupRun) {
            $this->error('Backup selesai tidak ditemukan.');

            return self::FAILURE;
        }

        $result = $restore->testRestore($run);

        $audit->record(
            actor: null,
            action: AdminAuditLog::ACTION_BACKUP_RESTORE_TESTED,
            metadata: [
                'backup_run_id' => $run->id,
                'filename' => $run->filename,
                'passed' => $result['passed'],
                'message' => $result['message'],
                'source' => 'command',
            ],
            description: 'Uji restore backup '.$run->filename.': '.($result['passed'] ? 'lulus' : 'gagal'),
        );

        if (! $result['passed']) {
            $this->error($result['message']);

            return self::FAILURE;
        }

        $this->info($result['message']);

        return self::SUCCESS;
    }
}
