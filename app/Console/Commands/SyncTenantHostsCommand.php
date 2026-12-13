<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Stancl\Tenancy\Database\Models\Domain;

/**
 * Local-dev helper: Herd on Windows resolves sites from the hosts file
 * (one entry per site, no wildcards), so tenant subdomains such as
 * toko-demo.saas-toko-online.test do not resolve until they are added.
 * This command syncs all tenant domains from the database into a marked
 * block of the hosts file. It refuses to run in production.
 */
class SyncTenantHostsCommand extends Command
{
    protected $signature = 'tenancy:sync-hosts
                            {--hosts-file= : Path to the hosts file (default: OS default)}
                            {--dry-run : Print the entries without writing}';

    protected $description = 'Sync tenant domains into the local hosts file so tenant subdomains resolve via Herd (local dev only)';

    private const BEGIN_MARKER = '# BEGIN tokosaas tenant hosts (php artisan tenancy:sync-hosts)';

    private const END_MARKER = '# END tokosaas tenant hosts';

    public function handle(): int
    {
        if (app()->environment('production')) {
            $this->error('Refusing to run in production. The hosts file is a local-development facility; production DNS is managed by the server.');

            return self::FAILURE;
        }

        $hostsPath = $this->option('hosts-file') ?: $this->defaultHostsPath();
        $domains = Domain::query()->orderBy('domain')->pluck('domain')->all();

        if ($domains === []) {
            $this->warn('No tenant domains found in the database. Nothing to sync.');

            return self::SUCCESS;
        }

        $block = self::BEGIN_MARKER.PHP_EOL
            .collect($domains)->map(fn (string $domain) => '127.0.0.1 '.$domain)->implode(PHP_EOL)
            .PHP_EOL.self::END_MARKER;

        if ($this->option('dry-run')) {
            $this->info('Would write to '.$hostsPath.':');
            $this->line($block);

            return self::SUCCESS;
        }

        $contents = File::exists($hostsPath) ? File::get($hostsPath) : '';
        $updated = $this->replaceBlock($contents, $block);

        try {
            File::put($hostsPath, $updated);
        } catch (\Throwable $e) {
            $this->error('Could not write '.$hostsPath.' ('.$e->getMessage().').');
            $this->info('Re-run from an elevated PowerShell (this terminal is not administrator). Copy-paste this command:');
            $this->line("Start-Process powershell -Verb RunAs -ArgumentList '-NoProfile','-Command','cd ".getcwd()."; php artisan tenancy:sync-hosts'");
            $this->info('Or add these lines manually to '.$hostsPath.':');
            $this->line($block);

            return self::FAILURE;
        }

        $this->info('Synced '.count($domains).' tenant domain(s) into '.$hostsPath.':');
        foreach ($domains as $domain) {
            $this->line(' 127.0.0.1 '.$domain);
        }

        return self::SUCCESS;
    }

    private function replaceBlock(string $contents, string $block): string
    {
        $pattern = '/^'.preg_quote(self::BEGIN_MARKER, '/').'.*?^'.preg_quote(self::END_MARKER, '/').'\r?$/ms';

        if (preg_match($pattern, $contents) === 1) {
            return (string) preg_replace_callback($pattern, fn () => $block, $contents);
        }

        return rtrim($contents, "\r\n").PHP_EOL.PHP_EOL.$block.PHP_EOL;
    }

    private function defaultHostsPath(): string
    {
        if (PHP_OS_FAMILY === 'Windows') {
            $systemRoot = getenv('SystemRoot') ?: 'C:\\Windows';

            return $systemRoot.'\\System32\\drivers\\etc\\hosts';
        }

        return '/etc/hosts';
    }
}
