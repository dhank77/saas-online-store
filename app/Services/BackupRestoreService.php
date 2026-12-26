<?php

namespace App\Services;

use App\Models\BackupRun;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use PDO;
use RuntimeException;
use Throwable;
use ZipArchive;

/**
 * Non-destructive restore drill: extracts the latest backup into isolated
 * temporary databases, verifies integrity + row counts, verifies tenant file
 * archive metadata, then discards the temporary test point. The live central
 * and tenant databases are never modified.
 */
class BackupRestoreService
{
    /**
     * @return array{passed: bool, message: string}
     */
    public function testRestore(BackupRun $run): array
    {
        $archivePath = null;
        $zip = null;

        try {
            if (! $run->isCompleted()) {
                throw new RuntimeException('Backup belum selesai atau gagal.');
            }

            $stream = Storage::disk($run->disk)->readStream($run->filename);

            if (! is_resource($stream)) {
                throw new RuntimeException('Arsip backup tidak ditemukan di penyimpanan.');
            }

            $archivePath = tempnam(sys_get_temp_dir(), 'tokosaas-restore-');

            if ($archivePath === false) {
                throw new RuntimeException('File sementara restore tidak dapat dibuat.');
            }

            $output = fopen($archivePath, 'wb');

            if ($output === false) {
                throw new RuntimeException('File sementara restore tidak dapat ditulis.');
            }

            stream_copy_to_stream($stream, $output);
            fclose($output);

            if (is_resource($stream)) {
                fclose($stream);
            }

            $zip = new ZipArchive;
            $opened = $zip->open($archivePath, ZipArchive::CHECKCONS);

            if ($opened !== true) {
                throw new RuntimeException('Arsip backup rusak atau bukan zip yang valid.');
            }

            $entryStats = $this->validateZipEntries($zip);
            $manifestRaw = $zip->getFromName('manifest.json');

            if (! is_string($manifestRaw)) {
                throw new RuntimeException('Manifest backup tidak ditemukan.');
            }

            $manifest = json_decode($manifestRaw, true, 512, JSON_THROW_ON_ERROR);

            if (! is_array($manifest) || ($manifest['version'] ?? null) !== 1) {
                throw new RuntimeException('Format manifest backup tidak dikenali.');
            }

            $central = $manifest['central'] ?? null;

            if (! is_array($central)) {
                throw new RuntimeException('Data database central tidak ada di manifest.');
            }

            $this->restoreDatabaseToTestPoint($zip, $central, 'central');

            $tenants = $manifest['tenants'] ?? null;

            if (! is_array($tenants)) {
                throw new RuntimeException('Data tenant tidak ada di manifest.');
            }

            foreach ($tenants as $tenant) {
                if (! is_array($tenant)) {
                    throw new RuntimeException('Entri tenant di manifest tidak valid.');
                }

                $tenantKey = (string) ($tenant['tenant_id'] ?? '');

                if ($tenantKey === '' || preg_match('/^[A-Za-z0-9-]+$/', $tenantKey) !== 1) {
                    throw new RuntimeException('ID tenant di manifest tidak valid.');
                }

                $database = $tenant['database'] ?? null;

                if (! is_array($database)) {
                    throw new RuntimeException('Data database tenant '.$tenantKey.' tidak valid.');
                }

                $this->restoreDatabaseToTestPoint($zip, $database, 'tenant '.$tenantKey);
                $this->verifyTenantFileArchive($tenantKey, $tenant, $entryStats);
            }

            $tenantCount = count($tenants);
            $message = sprintf(
                'Restore test lulus: database central dan %d database tenant terverifikasi di titik uji terisolasi.',
                $tenantCount,
            );

            $run->update([
                'restore_tested_at' => now(),
                'restore_test_result' => BackupRun::RESTORE_PASSED,
                'restore_test_message' => $message,
            ]);

            return ['passed' => true, 'message' => $message];
        } catch (Throwable $e) {
            $message = 'Restore test gagal: '.$e->getMessage();
            $run->update([
                'restore_tested_at' => now(),
                'restore_test_result' => BackupRun::RESTORE_FAILED,
                'restore_test_message' => mb_substr($message, 0, 2000),
            ]);

            return ['passed' => false, 'message' => $message];
        } finally {
            if ($zip instanceof ZipArchive) {
                @$zip->close();
            }

            if (is_string($archivePath) && is_file($archivePath)) {
                @unlink($archivePath);
            }
        }
    }

    /**
     * @return array<string, array{size: int}>
     */
    protected function validateZipEntries(ZipArchive $zip): array
    {
        $stats = [];

        for ($i = 0; $i < $zip->numFiles; $i++) {
            $name = $zip->getNameIndex($i);

            if (! is_string($name) || $name === '') {
                continue;
            }

            if (str_starts_with($name, '/') || str_contains($name, '\\') || in_array('..', explode('/', $name), true)) {
                throw new RuntimeException('Entri arsip tidak aman: '.$name);
            }

            $stat = $zip->statIndex($i);

            if ($stat === false) {
                throw new RuntimeException('Statistik entri arsip tidak dapat dibaca.');
            }

            if (! str_ends_with($name, '/')) {
                $stats[$name] = ['size' => (int) $stat['size']];
            }
        }

        return $stats;
    }

    /**
     * @param  array<string, mixed>  $tenant
     * @param  array<string, array{size: int}>  $entryStats
     */
    protected function verifyTenantFileArchive(string $tenantKey, array $tenant, array $entryStats): void
    {
        $expected = $tenant['files'] ?? null;

        if (! is_array($expected)) {
            return;
        }

        $prefix = 'tenants/'.$tenantKey.'/files/';
        $count = 0;
        $bytes = 0;

        foreach ($entryStats as $name => $stat) {
            if (str_starts_with($name, $prefix)) {
                $count++;
                $bytes += $stat['size'];
            }
        }

        if ($count !== (int) ($expected['count'] ?? 0) || $bytes !== (int) ($expected['bytes'] ?? 0)) {
            throw new RuntimeException('Arsip file tenant '.$tenantKey.' tidak lengkap.');
        }
    }

    /**
     * @param  array<string, mixed>  $database
     */
    protected function restoreDatabaseToTestPoint(ZipArchive $zip, array $database, string $label): void
    {
        $driver = (string) ($database['driver'] ?? '');
        $file = (string) ($database['file'] ?? '');
        $tables = $database['tables'] ?? null;

        if ($file === '' || ! is_array($tables)) {
            throw new RuntimeException('Metadata database '.$label.' tidak lengkap.');
        }

        $sql = $zip->getFromName($file);

        if (! is_string($sql)) {
            throw new RuntimeException('Dump database '.$label.' tidak ditemukan di arsip.');
        }

        /** @var array<string, mixed> $tableCounts */
        $tableCounts = $tables;

        if ($driver === 'sqlite') {
            $this->restoreSqlite($sql, $tableCounts, $label);

            return;
        }

        if ($driver === 'mysql') {
            $this->restoreMysql($sql, $tableCounts, $label);

            return;
        }

        throw new RuntimeException('Driver database tidak didukung untuk restore test: '.$driver);
    }

    /**
     * @param  array<string, mixed>  $expectedTables
     */
    protected function restoreSqlite(string $sql, array $expectedTables, string $label): void
    {
        $path = tempnam(sys_get_temp_dir(), 'tokosaas-restore-db-');

        if ($path === false) {
            throw new RuntimeException('Database uji SQLite tidak dapat dibuat.');
        }

        try {
            $pdo = new PDO('sqlite:'.$path);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $pdo->exec($sql);

            $integrity = $this->fetchScalar($pdo, 'PRAGMA integrity_check');

            if ($integrity !== 'ok') {
                throw new RuntimeException('Integritas database uji SQLite gagal: '.$label);
            }

            foreach ($expectedTables as $table => $expectedCount) {
                $quoted = '"'.str_replace('"', '""', (string) $table).'"';
                $actual = (int) $this->fetchScalar($pdo, 'SELECT COUNT(*) FROM '.$quoted);

                if ($actual !== (int) $expectedCount) {
                    throw new RuntimeException('Jumlah baris tabel '.$table.' pada '.$label.' tidak cocok.');
                }
            }
        } finally {
            $pdo = null;
            @unlink($path);
        }
    }

    /**
     * @param  array<string, mixed>  $expectedTables
     */
    protected function restoreMysql(string $sql, array $expectedTables, string $label): void
    {
        $centralConnectionName = (string) config('tenancy.database.central_connection', config('database.default'));
        $config = (array) config('database.connections.'.$centralConnectionName, []);
        $cpanel = app(CpanelService::class);
        $useCpanel = $cpanel->isEnabled();

        if ($useCpanel) {
            $tempDatabase = $cpanel->formatTenantDatabaseName('restore'.Str::lower(Str::random(12)));
        } else {
            $baseDatabase = preg_replace('/[^A-Za-z0-9_]/', '_', (string) ($config['database'] ?? 'central'));
            $tempDatabase = mb_substr((string) $baseDatabase, 0, 40).'_restore_'.Str::lower(Str::random(8));
        }

        $host = (string) ($config['host'] ?? '127.0.0.1');
        $port = (string) ($config['port'] ?? 3306);
        $username = (string) ($config['username'] ?? '');
        $password = (string) ($config['password'] ?? '');
        $socket = (string) ($config['unix_socket'] ?? '');

        $dsn = $socket !== ''
            ? 'mysql:unix_socket='.$socket.';charset=utf8mb4'
            : 'mysql:host='.$host.';port='.$port.';charset=utf8mb4';

        $pdo = new PDO($dsn, $username, $password, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]);

        $sqlPath = tempnam(sys_get_temp_dir(), 'tokosaas-restore-mysql-');

        if ($sqlPath === false) {
            throw new RuntimeException('File SQL sementara tidak dapat dibuat.');
        }

        try {
            if (file_put_contents($sqlPath, $sql) === false) {
                throw new RuntimeException('File SQL sementara tidak dapat ditulis.');
            }

            if ($useCpanel) {
                $cpanel->createDatabase($tempDatabase);
            } else {
                $pdo->exec('CREATE DATABASE `'.$tempDatabase.'` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
            }

            $binary = (string) config('backup.mysql.restore_binary', 'mysql');
            $command = [
                $binary,
                '--default-character-set=utf8mb4',
            ];

            if ($socket !== '') {
                $command[] = '--socket='.$socket;
            } else {
                $command[] = '--host='.$host;
                $command[] = '--port='.$port;
            }

            $command[] = '--user='.$username;
            $command[] = $tempDatabase;

            $environment = $password !== '' ? ['MYSQL_PWD' => $password] : [];
            $input = fopen($sqlPath, 'rb');

            if ($input === false) {
                throw new RuntimeException('File SQL sementara tidak dapat dibaca.');
            }

            try {
                $result = Process::env($environment)
                    ->timeout((int) config('backup.mysql.timeout', 300))
                    ->input($input)
                    ->run($command);
            } finally {
                if (is_resource($input)) {
                    fclose($input);
                }
            }

            if (! $result->successful()) {
                throw new RuntimeException('Import restore MySQL gagal untuk '.$label.': '.mb_substr(trim($result->errorOutput()), 0, 300));
            }

            $verifyPdo = new PDO(
                $socket !== ''
                    ? 'mysql:unix_socket='.$socket.';dbname='.$tempDatabase.';charset=utf8mb4'
                    : 'mysql:host='.$host.';port='.$port.';dbname='.$tempDatabase.';charset=utf8mb4',
                $username,
                $password,
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION],
            );

            foreach ($expectedTables as $table => $expectedCount) {
                $quoted = '`'.str_replace('`', '``', (string) $table).'`';
                $actual = (int) $this->fetchScalar($verifyPdo, 'SELECT COUNT(*) FROM '.$quoted);

                if ($actual !== (int) $expectedCount) {
                    throw new RuntimeException('Jumlah baris tabel '.$table.' pada '.$label.' tidak cocok.');
                }
            }

            $verifyPdo = null;
        } finally {
            try {
                if ($useCpanel) {
                    $cpanel->deleteDatabase($tempDatabase);
                } else {
                    $pdo->exec('DROP DATABASE IF EXISTS `'.$tempDatabase.'`');
                }
            } catch (Throwable) {
                // Best-effort cleanup of the temporary test database.
            }

            @unlink($sqlPath);
        }
    }

    protected function fetchScalar(PDO $pdo, string $sql): mixed
    {
        $statement = $pdo->query($sql);

        if ($statement === false) {
            throw new RuntimeException('Query verifikasi restore gagal.');
        }

        return $statement->fetchColumn();
    }
}
