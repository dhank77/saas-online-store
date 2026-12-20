<?php

namespace App\Services;

use App\Models\BackupRun;
use App\Models\Store;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;
use RuntimeException;
use SplFileInfo;
use ZipArchive;

/**
 * Builds one archive per run containing the central database, every tenant
 * database, and every tenant's private storage files. Archives are written to
 * a separate configurable disk/path (BACKUP_DISK / BACKUP_PATH) and pruned by
 * BACKUP_RETENTION_DAYS.
 */
class BackupService
{
    public function __construct(
        protected DatabaseDumper $dumper,
        protected StoreProvisioner $provisioner,
    ) {}

    public function run(): BackupRun
    {
        StoreProvisioner::endTenancyIfInitialized();

        $diskName = (string) config('backup.disk', 'backups');
        $filename = 'tokosaas-backup-'.now()->format('Ymd-His').'-'.Str::lower(Str::random(6)).'.zip';
        $run = BackupRun::query()->create([
            'disk' => $diskName,
            'filename' => $filename,
            'status' => BackupRun::STATUS_RUNNING,
            'started_at' => now(),
        ]);

        $tempDirectory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'tokosaas-backup-'.Str::uuid()->toString();
        $dumpDirectory = $tempDirectory.DIRECTORY_SEPARATOR.'dump';
        $zipPath = $tempDirectory.DIRECTORY_SEPARATOR.'archive.zip';

        try {
            File::makeDirectory($dumpDirectory, 0755, true);

            $centralConnectionName = (string) config('tenancy.database.central_connection', config('database.default'));
            $centralConnection = DB::connection($centralConnectionName);
            $centralRelativePath = 'central/database.sql';
            $centralDump = $this->dumper->dump($centralConnection, $dumpDirectory.DIRECTORY_SEPARATOR.'central'.DIRECTORY_SEPARATOR.'database.sql');

            $manifest = [
                'version' => 1,
                'created_at' => now()->toIso8601String(),
                'central' => [
                    'driver' => $centralDump['driver'],
                    'file' => $centralRelativePath,
                    'tables' => $centralDump['tables'],
                ],
                'tenants' => [],
            ];

            /** @var array<string, list<array{path: string, entry: string}>> $tenantFiles */
            $tenantFiles = [];
            $tenants = Store::query()->whereNotNull('tenant_id')->orderBy('id')->get();

            foreach ($tenants as $store) {
                $tenant = $store->tenant;

                if ($tenant === null) {
                    continue;
                }

                $tenantKey = (string) $tenant->getTenantKey();

                if (preg_match('/^[A-Za-z0-9-]+$/', $tenantKey) !== 1) {
                    throw new RuntimeException('ID tenant tidak valid untuk backup.');
                }

                $tenantDbRelative = 'tenants/'.$tenantKey.'/database.sql';
                $tenantDbDestination = $dumpDirectory.DIRECTORY_SEPARATOR.str_replace('/', DIRECTORY_SEPARATOR, $tenantDbRelative);

                $tenantDump = $this->provisioner->withTenant($store, function () use ($tenantDbDestination): array {
                    $connection = DB::connection();

                    return $this->dumper->dump($connection, $tenantDbDestination);
                });

                if (! is_array($tenantDump)) {
                    throw new RuntimeException('Database tenant '.$tenantKey.' tidak dapat di-backup.');
                }

                $files = $this->collectTenantFiles($tenantKey);
                $tenantFiles[$tenantKey] = array_map(
                    static fn (array $file): array => [
                        'path' => $file['path'],
                        'entry' => 'tenants/'.$tenantKey.'/files/'.$file['relative'],
                    ],
                    $files,
                );

                $manifest['tenants'][] = [
                    'store_id' => $store->id,
                    'store_slug' => $store->slug,
                    'tenant_id' => $tenantKey,
                    'database' => [
                        'driver' => $tenantDump['driver'],
                        'file' => $tenantDbRelative,
                        'tables' => $tenantDump['tables'],
                    ],
                    'files' => [
                        'count' => count($files),
                        'bytes' => array_sum(array_column($files, 'bytes')),
                    ],
                ];
            }

            $zip = new ZipArchive;

            if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
                throw new RuntimeException('Arsip backup tidak dapat dibuat.');
            }

            $zip->addFile($dumpDirectory.DIRECTORY_SEPARATOR.'central'.DIRECTORY_SEPARATOR.'database.sql', $centralRelativePath);

            foreach ($manifest['tenants'] as $tenantEntry) {
                $zip->addFile(
                    $dumpDirectory.DIRECTORY_SEPARATOR.str_replace('/', DIRECTORY_SEPARATOR, $tenantEntry['database']['file']),
                    $tenantEntry['database']['file'],
                );
            }

            foreach ($tenantFiles as $files) {
                foreach ($files as $file) {
                    $zip->addFile($file['path'], $file['entry']);
                }
            }

            $zip->addFromString(
                'manifest.json',
                json_encode($manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR),
            );

            if (! $zip->close()) {
                throw new RuntimeException('Arsip backup gagal ditutup.');
            }

            $stream = fopen($zipPath, 'rb');

            if ($stream === false) {
                throw new RuntimeException('Arsip backup tidak dapat dibaca.');
            }

            try {
                $stored = Storage::disk($diskName)->writeStream($filename, $stream);
            } finally {
                if (is_resource($stream)) {
                    fclose($stream);
                }
            }

            if (! $stored) {
                throw new RuntimeException('Arsip backup gagal disimpan ke penyimpanan terpisah.');
            }

            $size = filesize($zipPath);

            $run->update([
                'status' => BackupRun::STATUS_COMPLETED,
                'size_bytes' => $size === false ? null : $size,
                'tenant_count' => count($manifest['tenants']),
                'finished_at' => now(),
            ]);

            return $run->fresh() ?? $run;
        } catch (\Throwable $e) {
            $run->update([
                'status' => BackupRun::STATUS_FAILED,
                'failure_reason' => mb_substr($e->getMessage(), 0, 500),
                'finished_at' => now(),
            ]);

            throw $e;
        } finally {
            if (is_dir($tempDirectory)) {
                File::deleteDirectory($tempDirectory);
            }
        }
    }

    public function pruneOldBackups(): int
    {
        StoreProvisioner::endTenancyIfInitialized();

        $retentionDays = (int) config('backup.retention_days', 14);

        if ($retentionDays < 1) {
            return 0;
        }

        $cutoff = now()->subDays($retentionDays);
        $disk = Storage::disk((string) config('backup.disk', 'backups'));
        $deleted = 0;

        foreach ($disk->files() as $file) {
            $basename = basename($file);

            if (! str_starts_with($basename, 'tokosaas-backup-') || ! str_ends_with($basename, '.zip')) {
                continue;
            }

            if ($disk->lastModified($file) < $cutoff->timestamp) {
                if ($disk->delete($file)) {
                    $deleted++;
                }
            }
        }

        BackupRun::query()->where('created_at', '<', $cutoff)->delete();

        return $deleted;
    }

    /**
     * @return list<array{path: string, relative: string, bytes: int}>
     */
    protected function collectTenantFiles(string $tenantKey): array
    {
        if (! (bool) config('backup.include_tenant_files', true)) {
            return [];
        }

        $directory = storage_path(config('tenancy.filesystem.suffix_base', 'tenant').$tenantKey);

        if (! is_dir($directory)) {
            return [];
        }

        $files = [];
        $iterator = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($directory, \FilesystemIterator::SKIP_DOTS),
        );

        /** @var SplFileInfo $file */
        foreach ($iterator as $file) {
            if ($file->isLink() || ! $file->isFile()) {
                continue;
            }

            $absolute = $file->getPathname();
            $relative = str_replace('\\', '/', substr($absolute, strlen($directory) + 1));

            $files[] = [
                'path' => $absolute,
                'relative' => ltrim($relative, '/'),
                'bytes' => $file->getSize(),
            ];
        }

        return $files;
    }
}
