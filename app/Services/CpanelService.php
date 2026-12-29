<?php

namespace App\Services;

use App\Exceptions\CpanelApiException;
use App\Exceptions\CpanelTransportException;
use App\Jobs\TriggerCpanelAutoSslJob;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Str;
use Throwable;

/**
 * Automates cPanel shared-hosting tenant database and subdomain lifecycle via
 * cPanel UAPI. Supports two transports:
 * 1. Local `/usr/bin/uapi` CLI binary (bypasses port 2083 firewall & SSL issues)
 * 2. HTTPS UAPI with automatic fallback from `127.0.0.1:2083` to `https://cpanel.<domain>`
 *    (port 443 service proxy) and the server's native WHM hostname.
 */
class CpanelService
{
    protected ?string $resolvedHttpBaseUrl = null;

    protected ?string $activeTransport = null;

    public function isEnabled(): bool
    {
        return (bool) config('services.cpanel.enabled', false);
    }

    public function managesSubdomains(): bool
    {
        return (bool) config('services.cpanel.manage_subdomains', true);
    }

    public function managesCustomDomains(): bool
    {
        return (bool) config('services.cpanel.manage_custom_domains', true);
    }

    public function activeTransport(): ?string
    {
        return $this->activeTransport;
    }

    public function username(): string
    {
        $username = trim((string) config('services.cpanel.username', ''));

        if ($username === '' || preg_match('/^[a-zA-Z0-9_]+$/', $username) !== 1) {
            throw new CpanelApiException('CPANEL_USERNAME belum diatur atau formatnya tidak valid.');
        }

        return $username;
    }

    public function rootDomain(): string
    {
        $configured = strtolower(trim((string) config('services.cpanel.root_domain', '')));
        $domain = $configured !== '' ? $configured : strtolower(StoreProvisioner::centralDomain());

        if ($domain === '' || preg_match('/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/', $domain) !== 1) {
            throw new CpanelApiException('CPANEL_ROOT_DOMAIN tidak valid: '.$domain);
        }

        return $domain;
    }

    public function databaseUser(): string
    {
        $configured = trim((string) config('services.cpanel.db_user', ''));

        if ($configured !== '') {
            $user = $configured;
        } else {
            $centralConnection = (string) config('tenancy.database.central_connection', config('database.default'));
            $user = trim((string) config("database.connections.{$centralConnection}.username", ''));
        }

        if ($user === '' || preg_match('/^[a-zA-Z0-9_]{1,64}$/', $user) !== 1) {
            throw new CpanelApiException('CPANEL_DB_USER / DB_USERNAME tidak valid untuk cPanel MySQL.');
        }

        return $user;
    }

    public function databasePrefix(): string
    {
        $configured = trim((string) config('services.cpanel.db_prefix', ''));

        if ($configured !== '') {
            if (preg_match('/^[a-zA-Z0-9_]+$/', $configured) !== 1) {
                throw new CpanelApiException('CPANEL_DB_PREFIX hanya boleh berisi huruf, angka, dan underscore (_).');
            }

            return str_ends_with($configured, '_') ? $configured : $configured.'_';
        }

        $username = $this->username();
        $centralConnection = (string) config('tenancy.database.central_connection', config('database.default'));
        $centralDb = trim((string) config("database.connections.{$centralConnection}.database", ''));

        if ($centralDb !== '' && str_contains($centralDb, '_')) {
            $candidatePrefix = Str::before($centralDb, '_');

            if ($candidatePrefix !== '' && str_starts_with($username, $candidatePrefix) && preg_match('/^[a-zA-Z0-9]+$/', $candidatePrefix) === 1) {
                return $candidatePrefix.'_t_';
            }
        }

        return $username.'_t_';
    }

    /**
     * Format a tenant database name compatible with cPanel UAPI rules:
     * - Starts with the cPanel account prefix (`<cpuser>_`)
     * - Contains only `[a-zA-Z0-9_]` (UUID hyphens stripped)
     * - At most 64 characters total
     */
    public function formatTenantDatabaseName(string $tenantKey): string
    {
        $sanitizedKey = (string) preg_replace('/[^a-zA-Z0-9]/', '', $tenantKey);

        if ($sanitizedKey === '') {
            throw new CpanelApiException('Tenant key kosong atau tidak valid untuk nama database cPanel.');
        }

        $prefix = $this->databasePrefix();
        $maxKeyLength = 64 - strlen($prefix);

        if ($maxKeyLength < 8) {
            throw new CpanelApiException('CPANEL_DB_PREFIX terlalu panjang sehingga melebihi batas 64 karakter MySQL.');
        }

        return $prefix.substr($sanitizedKey, 0, $maxKeyLength);
    }

    /**
     * Resolve the document root relative to the cPanel user's home directory
     * as expected by `SubDomain::addsubdomain` (`dir` parameter).
     */
    public function resolveSubdomainDocroot(): string
    {
        $username = $this->username();
        $configured = trim((string) config('services.cpanel.subdomain_docroot', ''));
        $normalizedPublic = rtrim(str_replace('\\', '/', public_path()), '/');
        $normalizedBase = rtrim(str_replace('\\', '/', base_path()), '/');
        $homeDir = $this->detectHomeDirectory($username, $normalizedPublic);

        $rawPath = $configured !== '' ? $configured : $normalizedPublic;
        $normalized = rtrim(str_replace('\\', '/', $rawPath), '/');

        if ($homeDir !== null && str_starts_with($normalized, $homeDir.'/')) {
            $relative = substr($normalized, strlen($homeDir) + 1);
        } elseif (preg_match('#^/home[^/]*/'.preg_quote($username, '#').'/(.+)$#', $normalized, $matches) === 1) {
            $relative = $matches[1];
        } elseif ($configured !== '') {
            $relative = ltrim($normalized, '/');
        } else {
            $relative = 'public_html';
        }

        $relative = trim($relative, '/');

        // Guard against pointing CPANEL_SUBDOMAIN_DOCROOT at the Laravel project
        // root (above `public/`), which causes LiteSpeed/Apache 404 on `/` and
        // exposes non-public directories.
        if (
            $homeDir !== null
            && $relative !== ''
            && $homeDir.'/'.$relative === $normalizedBase
            && $normalizedPublic === $normalizedBase.'/public'
        ) {
            $relative .= '/public';
        }

        if ($relative === '' || in_array('..', explode('/', $relative), true) || preg_match('#^[a-zA-Z0-9._/-]+$#', $relative) !== 1) {
            throw new CpanelApiException('CPANEL_SUBDOMAIN_DOCROOT tidak valid atau tidak aman.');
        }

        return $relative;
    }

    protected function detectHomeDirectory(string $username, string $normalizedPublicPath): ?string
    {
        if (preg_match('#^(/home[^/]*/'.preg_quote($username, '#').')(?:/|$)#', $normalizedPublicPath, $matches) === 1) {
            return $matches[1];
        }

        if (preg_match('#^(/.+/'.preg_quote($username, '#').')(?:/|$)#', $normalizedPublicPath, $matches) === 1) {
            return $matches[1];
        }

        $envHome = $_SERVER['HOME'] ?? getenv('HOME');
        if (is_string($envHome) && $envHome !== '') {
            $normalizedHome = rtrim(str_replace('\\', '/', $envHome), '/');
            if ($normalizedHome !== '' && str_starts_with($normalizedPublicPath, $normalizedHome.'/')) {
                return $normalizedHome;
            }
        }

        return null;
    }

    /**
     * Extract the single-label subdomain prefix when `$fqdn` is a direct
     * subdomain of `rootDomain()` (e.g. `tokoberkah.domain.id` -> `tokoberkah`).
     * Returns null for external custom domains (`toko.pelanggan.com`).
     */
    public function extractSubdomainLabel(string $fqdn): ?string
    {
        $host = strtolower(trim($fqdn));
        $rootDomain = $this->rootDomain();
        $suffix = '.'.$rootDomain;

        if (! str_ends_with($host, $suffix)) {
            return null;
        }

        $label = substr($host, 0, -strlen($suffix));

        if ($label === '' || str_contains($label, '.')) {
            return null;
        }

        if (preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $label) !== 1) {
            throw new CpanelApiException('Label subdomain tidak valid untuk cPanel: '.$label);
        }

        return $label;
    }

    public function createDatabase(string $database): void
    {
        $this->assertValidDatabaseName($database);
        $dbUser = $this->databaseUser();

        $this->uapi('Mysql', 'create_database', [
            'name' => $database,
        ]);

        try {
            $this->uapi('Mysql', 'set_privileges_on_database', [
                'user' => $dbUser,
                'database' => $database,
                'privileges' => 'ALL PRIVILEGES',
            ]);
        } catch (Throwable $e) {
            try {
                $this->deleteDatabase($database);
            } catch (Throwable $cleanupException) {
                report($cleanupException);
            }

            throw $e;
        }
    }

    public function deleteDatabase(string $database): void
    {
        $this->assertValidDatabaseName($database);

        $centralConnection = (string) config('tenancy.database.central_connection', config('database.default'));
        $centralDatabase = (string) config("database.connections.{$centralConnection}.database", '');

        if ($centralDatabase !== '' && $database === $centralDatabase) {
            throw new CpanelApiException('Menolak menghapus database central melalui cPanel UAPI.');
        }

        try {
            $this->uapi('Mysql', 'delete_database', [
                'name' => $database,
            ]);
        } catch (CpanelApiException $e) {
            if ($this->isNotFoundMessage($e->getMessage())) {
                return;
            }

            throw $e;
        }
    }

    public function databaseExists(string $database): bool
    {
        $this->assertValidDatabaseName($database);

        $result = $this->uapi('Mysql', 'list_databases');
        $items = $result['data'] ?? [];

        if (! is_array($items)) {
            return false;
        }

        foreach ($items as $item) {
            if (is_string($item) && $item === $database) {
                return true;
            }

            if (is_array($item) && ($item['database'] ?? null) === $database) {
                return true;
            }
        }

        return false;
    }

    public function createSubdomain(string $fqdn): void
    {
        if (! $this->isEnabled() || ! $this->managesSubdomains()) {
            return;
        }

        $label = $this->extractSubdomainLabel($fqdn);

        if ($label === null) {
            return;
        }

        if (StoreProvisioner::isReservedSlug($label)) {
            throw new CpanelApiException('Subdomain terproteksi tidak boleh dibuat di cPanel: '.$label);
        }

        $this->uapi('SubDomain', 'addsubdomain', [
            'domain' => $label,
            'rootdomain' => $this->rootDomain(),
            'dir' => $this->resolveSubdomainDocroot(),
        ]);
    }

    public function deleteSubdomain(string $fqdn): void
    {
        if (! $this->isEnabled() || ! $this->managesSubdomains()) {
            return;
        }

        $label = $this->extractSubdomainLabel($fqdn);

        if ($label === null) {
            return;
        }

        try {
            $this->uapi('SubDomain', 'delsubdomain', [
                'domain' => $label.'.'.$this->rootDomain(),
            ]);
        } catch (CpanelApiException $e) {
            if ($this->isNotFoundMessage($e->getMessage())) {
                return;
            }

            throw $e;
        }
    }

    public function isExternalCustomDomain(string $fqdn): bool
    {
        $host = strtolower(trim($fqdn));

        if ($host === '' || preg_match('/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/', $host) !== 1) {
            return false;
        }

        $rootDomain = $this->rootDomain();

        return $host !== $rootDomain && ! str_ends_with($host, '.'.$rootDomain);
    }

    /**
     * Deterministic internal subdomain label required by cPanel `AddonDomain::addaddondomain`.
     */
    public function formatAddonSubdomainLabel(string $fqdn): string
    {
        $host = strtolower(trim($fqdn));
        $slug = trim((string) preg_replace('/[^a-z0-9]+/', '-', $host), '-');
        $slug = substr($slug !== '' ? $slug : 'domain', 0, 18);
        $slug = rtrim($slug, '-');
        $hash = substr(hash('sha256', $host), 0, 6);

        return 'cd-'.$slug.'-'.$hash;
    }

    /**
     * Inspect how a custom domain is currently configured inside cPanel (`DomainInfo::domains_data`).
     *
     * @return array{
     *     registered: bool,
     *     type: 'main'|'addon'|'subdomain'|'parked'|null,
     *     document_root: string|null,
     *     expected_docroot: string,
     *     docroot_matches: bool,
     *     subdomain_key: string|null,
     * }
     */
    public function inspectCustomDomain(string $fqdn): array
    {
        $host = strtolower(trim($fqdn));
        $expectedDocroot = $this->resolveSubdomainDocroot();
        $response = $this->uapi('DomainInfo', 'domains_data');
        $data = is_array($response['data'] ?? null) ? $response['data'] : [];

        $mainDomain = is_array($data['main_domain'] ?? null) ? $data['main_domain'] : [];
        $mainDocroot = isset($mainDomain['documentroot']) && is_string($mainDomain['documentroot'])
            ? $mainDomain['documentroot']
            : null;

        if (isset($mainDomain['domain']) && strtolower((string) $mainDomain['domain']) === $host) {
            return [
                'registered' => true,
                'type' => 'main',
                'document_root' => $mainDocroot,
                'expected_docroot' => $expectedDocroot,
                'docroot_matches' => $this->documentRootMatches($mainDocroot, $expectedDocroot),
                'subdomain_key' => null,
            ];
        }

        foreach (['addon_domains' => 'addon', 'sub_domains' => 'subdomain', 'parked_domains' => 'parked'] as $key => $type) {
            $items = is_array($data[$key] ?? null) ? $data[$key] : [];
            foreach ($items as $item) {
                if (is_string($item) && strtolower($item) === $host) {
                    $effectiveDocroot = $type === 'parked' ? $mainDocroot : null;

                    return [
                        'registered' => true,
                        'type' => $type,
                        'document_root' => $effectiveDocroot,
                        'expected_docroot' => $expectedDocroot,
                        'docroot_matches' => $effectiveDocroot !== null
                            ? $this->documentRootMatches($effectiveDocroot, $expectedDocroot)
                            : false,
                        'subdomain_key' => null,
                    ];
                }

                if (is_array($item) && strtolower((string) ($item['domain'] ?? '')) === $host) {
                    $docroot = isset($item['documentroot']) && is_string($item['documentroot'])
                        ? $item['documentroot']
                        : ($type === 'parked' ? $mainDocroot : null);
                    $subdomainKey = isset($item['domainkey']) && is_string($item['domainkey']) && $item['domainkey'] !== ''
                        ? $item['domainkey']
                        : (isset($item['sub_domain']) && is_string($item['sub_domain']) ? $item['sub_domain'] : null);

                    return [
                        'registered' => true,
                        'type' => $type,
                        'document_root' => $docroot,
                        'expected_docroot' => $expectedDocroot,
                        'docroot_matches' => $this->documentRootMatches($docroot, $expectedDocroot),
                        'subdomain_key' => $subdomainKey,
                    ];
                }
            }
        }

        return [
            'registered' => false,
            'type' => null,
            'document_root' => null,
            'expected_docroot' => $expectedDocroot,
            'docroot_matches' => false,
            'subdomain_key' => null,
        ];
    }

    /**
     * Check whether cPanel has an active, non-self-signed SSL certificate covering `$fqdn`.
     */
    public function hasActiveSsl(string $fqdn): bool
    {
        $host = strtolower(trim($fqdn));

        if ($host === '') {
            return false;
        }

        try {
            $response = $this->uapi('SSL', 'installed_hosts');
        } catch (CpanelApiException) {
            return false;
        }

        $hosts = is_array($response['data'] ?? null) ? $response['data'] : [];

        foreach ($hosts as $entry) {
            if (! is_array($entry)) {
                continue;
            }

            $cert = is_array($entry['certificate'] ?? null) ? $entry['certificate'] : [];

            if ((int) ($cert['is_self_signed'] ?? $entry['is_self_signed'] ?? 0) === 1) {
                continue;
            }

            if (isset($cert['not_after']) && (int) $cert['not_after'] > 0 && (int) $cert['not_after'] <= time()) {
                continue;
            }

            $domains = [];
            if (is_array($entry['domains'] ?? null)) {
                $domains = array_merge($domains, $entry['domains']);
            }
            if (is_array($cert['domains'] ?? null)) {
                $domains = array_merge($domains, $cert['domains']);
            }
            if (isset($entry['servername']) && is_string($entry['servername'])) {
                $domains[] = $entry['servername'];
            }

            foreach ($domains as $candidate) {
                if (! is_string($candidate)) {
                    continue;
                }

                $pattern = strtolower(trim($candidate));
                if ($pattern === $host) {
                    return true;
                }

                if (str_starts_with($pattern, '*.')) {
                    $wildcardBase = substr($pattern, 2);
                    $suffix = '.'.$wildcardBase;
                    if (str_ends_with($host, $suffix)) {
                        $prefix = substr($host, 0, -strlen($suffix));
                        if ($prefix !== '' && ! str_contains($prefix, '.')) {
                            return true;
                        }
                    }
                }
            }
        }

        return false;
    }

    /**
     * Ensure `.well-known/pki-validation` and `.well-known/acme-challenge` exist
     * inside `public/` with world-readable directory permissions so LiteSpeed/Apache
     * can immediately serve cPanel AutoSSL HTTP-01 DCV challenge files.
     */
    public function ensureDcvDirectoriesExist(): void
    {
        if (app()->runningUnitTests()) {
            return;
        }

        foreach (['.well-known', '.well-known/pki-validation', '.well-known/acme-challenge'] as $relativeDir) {
            $path = public_path($relativeDir);

            try {
                if (! is_dir($path)) {
                    File::makeDirectory($path, 0755, true, true);
                }
            } catch (Throwable) {
                // Ignore read-only filesystem edge cases; AutoSSL will still attempt creation.
            }
        }
    }

    /**
     * Trigger cPanel AutoSSL check (`SSL::start_autossl_check`) so newly added
     * custom domains receive their free Let's Encrypt / Sectigo certificate immediately.
     */
    public function startAutoSsl(bool $scheduleFollowUp = false, ?string $domain = null): bool
    {
        $this->ensureDcvDirectoriesExist();

        $triggered = false;

        try {
            $this->uapi('SSL', 'start_autossl_check');
            $triggered = true;
        } catch (CpanelApiException) {
            $triggered = false;
        }

        // When a VirtualHost was just created, LiteSpeed/Apache reloads httpd.conf
        // asynchronously over several seconds. Schedule a follow-up AutoSSL check
        // so that if the immediate DCV probe hits LiteSpeed mid-reload (404),
        // AutoSSL automatically re-runs once the new VirtualHost is active.
        if ($scheduleFollowUp && $domain !== null && config('queue.default') !== 'sync') {
            try {
                TriggerCpanelAutoSslJob::dispatch($domain)->delay(now()->addSeconds(20));
            } catch (Throwable $e) {
                report($e);
            }
        }

        return $triggered;
    }

    /**
     * Ensure a custom domain is registered in cPanel pointing to the Laravel `public`
     * document root (not the hosting account's unrelated primary domain) and trigger AutoSSL.
     *
     * @return array{
     *     registered: bool,
     *     created: bool,
     *     docroot_matches: bool,
     *     expected_docroot: string,
     *     actual_docroot: string|null,
     *     ssl_active: bool,
     *     autossl_triggered: bool,
     * }
     */
    public function provisionCustomDomain(string $fqdn): array
    {
        $host = strtolower(trim($fqdn));
        $expectedDocroot = $this->resolveSubdomainDocroot();

        if (! $this->isEnabled() || ! $this->managesCustomDomains()) {
            return [
                'registered' => false,
                'created' => false,
                'docroot_matches' => false,
                'expected_docroot' => $expectedDocroot,
                'actual_docroot' => null,
                'ssl_active' => false,
                'autossl_triggered' => false,
            ];
        }

        $rootDomain = $this->rootDomain();

        // Multi-level subdomain under rootDomain (e.g. toko.kedai.rootdomain.id)
        if ($host !== $rootDomain && str_ends_with($host, '.'.$rootDomain)) {
            $subPrefix = substr($host, 0, -strlen('.'.$rootDomain));
            $state = $this->inspectCustomDomain($host);
            $created = false;

            if (! $state['registered']) {
                $this->uapi('SubDomain', 'addsubdomain', [
                    'domain' => $subPrefix,
                    'rootdomain' => $rootDomain,
                    'dir' => $expectedDocroot,
                ]);
                $created = true;
                $state = [
                    'registered' => true,
                    'document_root' => $expectedDocroot,
                    'docroot_matches' => true,
                ];
            }

            $sslActive = $this->hasActiveSsl($host);
            $autoSslTriggered = ! $sslActive ? $this->startAutoSsl($created, $host) : false;

            return [
                'registered' => true,
                'created' => $created,
                'docroot_matches' => $state['docroot_matches'],
                'expected_docroot' => $expectedDocroot,
                'actual_docroot' => $state['document_root'],
                'ssl_active' => $sslActive,
                'autossl_triggered' => $autoSslTriggered,
            ];
        }

        if (! $this->isExternalCustomDomain($host)) {
            return [
                'registered' => true,
                'created' => false,
                'docroot_matches' => true,
                'expected_docroot' => $expectedDocroot,
                'actual_docroot' => $expectedDocroot,
                'ssl_active' => $this->hasActiveSsl($host),
                'autossl_triggered' => false,
            ];
        }

        $state = $this->inspectCustomDomain($host);
        $created = false;

        // If the domain was previously parked as an Alias on a different primary site
        // (e.g. parked on public_html of another website while this SaaS app runs in its own docroot),
        // unpark it first so we can re-bind it to the Laravel public docroot.
        if ($state['registered'] && $state['type'] === 'parked' && ! $state['docroot_matches']) {
            $this->uapi('Park', 'unpark', ['domain' => $host]);
            $state['registered'] = false;
        }

        if (! $state['registered']) {
            $this->addExternalDomainToCpanel($host, $expectedDocroot);
            $created = true;
            $state = [
                'registered' => true,
                'document_root' => $expectedDocroot,
                'docroot_matches' => true,
            ];
        }

        $sslActive = $this->hasActiveSsl($host);
        $autoSslTriggered = ! $sslActive ? $this->startAutoSsl($created, $host) : false;

        return [
            'registered' => $state['registered'],
            'created' => $created,
            'docroot_matches' => $state['docroot_matches'],
            'expected_docroot' => $expectedDocroot,
            'actual_docroot' => $state['document_root'],
            'ssl_active' => $sslActive,
            'autossl_triggered' => $autoSslTriggered,
        ];
    }

    public function deleteCustomDomain(string $fqdn): void
    {
        if (! $this->isEnabled() || ! $this->managesCustomDomains()) {
            return;
        }

        $host = strtolower(trim($fqdn));

        if (! $this->isExternalCustomDomain($host)) {
            return;
        }

        try {
            $state = $this->inspectCustomDomain($host);
        } catch (CpanelApiException) {
            return;
        }

        if (! $state['registered'] || $state['type'] === 'main') {
            return;
        }

        try {
            if ($state['type'] === 'parked') {
                $this->uapi('Park', 'unpark', ['domain' => $host]);

                return;
            }

            if ($state['type'] === 'addon') {
                $subdomainKey = $state['subdomain_key'];

                if ($subdomainKey === null || $subdomainKey === '') {
                    $subdomainKey = $this->lookupAddonSubdomainKey($host);
                }

                if ($subdomainKey !== null && $subdomainKey !== '') {
                    $this->callAddonDomainApi('deladdondomain', [
                        'domain' => $host,
                        'subdomain' => $subdomainKey,
                    ]);
                }
            }
        } catch (CpanelApiException $e) {
            if ($this->isNotFoundMessage($e->getMessage())) {
                return;
            }

            throw $e;
        }
    }

    protected function addExternalDomainToCpanel(string $host, string $expectedDocroot): void
    {
        $subLabel = $this->formatAddonSubdomainLabel($host);

        try {
            $this->callAddonDomainApi('addaddondomain', [
                'newdomain' => $host,
                'subdomain' => $subLabel,
                'dir' => $expectedDocroot,
            ]);
        } catch (CpanelApiException $e) {
            if ($this->isAlreadyExistsMessage($e->getMessage())) {
                return;
            }

            // Fallback to Alias/Parked domain ONLY if the Laravel app actually lives in
            // the main account's `public_html` and addon domain quota is 0.
            if ($expectedDocroot === 'public_html' && $this->isQuotaExceededMessage($e->getMessage())) {
                $this->uapi('Park', 'park', ['domain' => $host]);

                return;
            }

            throw $e;
        }
    }

    /**
     * Execute an `AddonDomain` action via cPanel API 2 (`cpapi2` / `/json-api/cpanel`),
     * which is available across all cPanel & WHM versions.
     *
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    protected function callAddonDomainApi(string $function, array $params): array
    {
        return $this->cpapi2('AddonDomain', $function, $params);
    }

    protected function lookupAddonSubdomainKey(string $host): ?string
    {
        $result = $this->cpapi2('AddonDomain', 'listaddondomains');
        $rows = is_array($result['data'] ?? null) ? $result['data'] : [];

        foreach ($rows as $row) {
            if (! is_array($row) || strtolower((string) ($row['domain'] ?? '')) !== $host) {
                continue;
            }

            $key = (string) ($row['domainkey'] ?? $row['fullsubdomain'] ?? $row['subdomain'] ?? '');

            if ($key !== '') {
                return $key;
            }
        }

        return null;
    }

    protected function documentRootMatches(?string $actualDocroot, string $expectedRelativeDocroot): bool
    {
        if ($actualDocroot === null || trim($actualDocroot) === '') {
            return false;
        }

        $actual = rtrim(str_replace('\\', '/', trim($actualDocroot)), '/');
        $expected = trim(str_replace('\\', '/', $expectedRelativeDocroot), '/');

        if ($actual === $expected || $actual === '/'.$expected) {
            return true;
        }

        $username = $this->username();

        if (preg_match('#^/home[^/]*/'.preg_quote($username, '#').'/'.preg_quote($expected, '#').'$#', $actual) === 1) {
            return true;
        }

        return str_ends_with($actual, '/'.$username.'/'.$expected);
    }

    /**
     * Non-destructive health check for `php artisan tenancy:cpanel-check`.
     *
     * @return array{
     *     transport: string,
     *     host: string,
     *     port: int,
     *     username: string,
     *     db_user: string,
     *     db_prefix: string,
     *     sample_db_name: string,
     *     databases_count: int,
     *     manage_subdomains: bool,
     *     root_domain: string,
     *     subdomain_docroot: string,
     *     subdomains_count: int|null,
     * }
     */
    public function checkConnection(): array
    {
        $databasesResponse = $this->uapi('Mysql', 'list_databases');
        $databases = is_array($databasesResponse['data'] ?? null) ? $databasesResponse['data'] : [];

        $subdomainsCount = null;
        if ($this->managesSubdomains()) {
            $subdomainsResponse = $this->uapi('SubDomain', 'listsubdomains');
            $subdomains = is_array($subdomainsResponse['data'] ?? null) ? $subdomainsResponse['data'] : [];
            $subdomainsCount = count($subdomains);
        }

        [$host, $port] = $this->parseConfiguredEndpoint();

        return [
            'transport' => $this->activeTransport ?? 'unknown',
            'host' => $host,
            'port' => $port,
            'username' => $this->username(),
            'db_user' => $this->databaseUser(),
            'db_prefix' => $this->databasePrefix(),
            'sample_db_name' => $this->formatTenantDatabaseName('00000000-0000-0000-0000-000000000000'),
            'databases_count' => count($databases),
            'manage_subdomains' => $this->managesSubdomains(),
            'root_domain' => $this->rootDomain(),
            'subdomain_docroot' => $this->resolveSubdomainDocroot(),
            'subdomains_count' => $subdomainsCount,
        ];
    }

    /**
     * Execute a cPanel UAPI call via local CLI `/usr/bin/uapi` (when running on
     * the cPanel server with `proc_open` enabled) or HTTPS UAPI (with automatic
     * port-443 proxy subdomain & server hostname fallback when `127.0.0.1:2083`
     * is blocked by the shared-hosting firewall).
     *
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    public function uapi(string $module, string $function, array $params = []): array
    {
        if (preg_match('/^[A-Za-z0-9_]+$/', $module) !== 1 || preg_match('/^[A-Za-z0-9_]+$/', $function) !== 1) {
            throw new CpanelApiException('Modul atau fungsi UAPI cPanel tidak valid.');
        }

        foreach (array_keys($params) as $paramKey) {
            if (preg_match('/^[A-Za-z0-9_-]+$/', (string) $paramKey) !== 1) {
                throw new CpanelApiException('Nama parameter UAPI cPanel tidak valid: '.$paramKey);
            }
        }

        $driver = strtolower(trim((string) config('services.cpanel.driver', 'auto')));

        if ($driver === '') {
            $driver = 'auto';
        }

        if (! in_array($driver, ['auto', 'cli', 'http'], true)) {
            throw new CpanelApiException('CPANEL_DRIVER tidak valid (gunakan auto, cli, atau http).');
        }

        $cliError = null;

        if ($driver === 'cli' || $driver === 'auto') {
            $binary = $this->resolveCliBinary($driver);

            if ($binary !== null) {
                try {
                    return $this->uapiViaCli($binary, $module, $function, $params);
                } catch (CpanelTransportException $e) {
                    if ($driver === 'cli') {
                        throw new CpanelApiException($e->getMessage(), 0, $e);
                    }

                    $cliError = $e->getMessage();
                }
            } elseif ($driver === 'cli') {
                throw new CpanelApiException('Binary CLI cPanel UAPI (/usr/bin/uapi) tidak ditemukan atau proc_open dinonaktifkan.');
            }
        }

        return $this->uapiViaHttp($module, $function, $params, $cliError);
    }

    /**
     * Execute a cPanel API 2 call via local `/usr/bin/cpapi2` or HTTPS `/json-api/cpanel`
     * (used for `AddonDomain` operations which live in API 2 on cPanel & WHM).
     *
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    public function cpapi2(string $module, string $function, array $params = []): array
    {
        if (preg_match('/^[A-Za-z0-9_]+$/', $module) !== 1 || preg_match('/^[A-Za-z0-9_]+$/', $function) !== 1) {
            throw new CpanelApiException('Modul atau fungsi API2 cPanel tidak valid.');
        }

        foreach (array_keys($params) as $paramKey) {
            if (preg_match('/^[A-Za-z0-9_-]+$/', (string) $paramKey) !== 1) {
                throw new CpanelApiException('Nama parameter API2 cPanel tidak valid: '.$paramKey);
            }
        }

        $driver = strtolower(trim((string) config('services.cpanel.driver', 'auto')));
        if ($driver === '') {
            $driver = 'auto';
        }

        if (! in_array($driver, ['auto', 'cli', 'http'], true)) {
            throw new CpanelApiException('CPANEL_DRIVER tidak valid (gunakan auto, cli, atau http).');
        }

        $cliError = null;

        if ($driver === 'cli' || $driver === 'auto') {
            $binary = $this->resolveCpapi2Binary($driver);

            if ($binary !== null) {
                try {
                    return $this->cpapi2ViaCli($binary, $module, $function, $params);
                } catch (CpanelTransportException $e) {
                    if ($driver === 'cli') {
                        throw new CpanelApiException($e->getMessage(), 0, $e);
                    }

                    $cliError = $e->getMessage();
                }
            } elseif ($driver === 'cli') {
                throw new CpanelApiException('Binary CLI cPanel API2 (/usr/bin/cpapi2) tidak ditemukan atau proc_open dinonaktifkan.');
            }
        }

        return $this->cpapi2ViaHttp($module, $function, $params, $cliError);
    }

    /**
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    protected function cpapi2ViaCli(string $binary, string $module, string $function, array $params): array
    {
        $command = [$binary, '--output=json'];

        if (function_exists('posix_geteuid') && posix_geteuid() === 0) {
            $command[] = '--user='.$this->username();
        }

        $command[] = $module;
        $command[] = $function;

        foreach ($params as $key => $value) {
            $command[] = $key.'='.(string) $value;
        }

        $timeout = max(5, (int) config('services.cpanel.timeout', 30));

        try {
            $result = Process::timeout($timeout)->run($command);
        } catch (Throwable $e) {
            throw new CpanelTransportException('Eksekusi CLI cpapi2 gagal: '.$e->getMessage(), 0, $e);
        }

        $stdout = trim($result->output());

        if ($stdout === '') {
            $stderr = trim($result->errorOutput());
            throw new CpanelTransportException(
                'CLI cpapi2 tidak mengembalikan output JSON'.($stderr !== '' ? ' ('.mb_substr($stderr, 0, 200).')' : '.'),
            );
        }

        $decoded = json_decode($stdout, true);

        if (! is_array($decoded)) {
            throw new CpanelTransportException('Output CLI cpapi2 bukan JSON yang valid: '.mb_substr($stdout, 0, 200));
        }

        $payload = isset($decoded['cpanelresult']) && is_array($decoded['cpanelresult'])
            ? $decoded['cpanelresult']
            : $decoded;

        $this->activeTransport = 'cli ('.$binary.')';

        return $this->ensureCpapi2Succeeded($module, $function, $payload);
    }

    /**
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    protected function cpapi2ViaHttp(string $module, string $function, array $params, ?string $cliError = null): array
    {
        $username = $this->username();
        $token = trim((string) config('services.cpanel.api_token', ''));

        if ($token === '') {
            throw new CpanelApiException('CPANEL_API_TOKEN belum diatur di .env.');
        }

        $verifySsl = (bool) config('services.cpanel.verify_ssl', true);
        $timeout = max(5, (int) config('services.cpanel.timeout', 30));
        $connectTimeout = min(5, $timeout);
        $candidates = $this->candidateHttpBaseUrls();
        $attemptErrors = [];

        if ($cliError !== null) {
            $attemptErrors[] = 'cli -> '.$this->sanitizeMessage($cliError, $token);
        }

        $queryParams = [
            'cpanel_jsonapi_user' => $username,
            'cpanel_jsonapi_apiversion' => 2,
            'cpanel_jsonapi_module' => $module,
            'cpanel_jsonapi_func' => $function,
            ...$params,
        ];

        foreach ($candidates as $index => $baseUrl) {
            $isLast = $index === count($candidates) - 1;
            $url = $baseUrl.'/json-api/cpanel';

            try {
                $response = Http::withHeaders([
                    'Authorization' => 'cpanel '.$username.':'.$token,
                    'Accept' => 'application/json',
                ])
                    ->withOptions(['verify' => $verifySsl])
                    ->connectTimeout($connectTimeout)
                    ->timeout($timeout)
                    ->get($url, $queryParams);
            } catch (ConnectionException $e) {
                $attemptErrors[] = $baseUrl.' -> '.$this->sanitizeMessage($e->getMessage(), $token);

                if ($this->resolvedHttpBaseUrl === $baseUrl) {
                    $this->resolvedHttpBaseUrl = null;
                }

                continue;
            }

            if ($response->status() === 401 || $response->status() === 403) {
                throw new CpanelApiException(
                    sprintf('Autentikasi cPanel API2 ditolak (HTTP %d) pada %s::%s di %s. Periksa CPANEL_USERNAME dan CPANEL_API_TOKEN.', $response->status(), $module, $function, $baseUrl),
                );
            }

            if (! $response->successful()) {
                if (! $isLast && in_array($response->status(), [404, 502, 503, 504], true)) {
                    $attemptErrors[] = $baseUrl.' -> HTTP '.$response->status();

                    continue;
                }

                throw new CpanelApiException(
                    sprintf('cPanel API2 %s::%s di %s gagal dengan HTTP %d.', $module, $function, $baseUrl, $response->status()),
                );
            }

            $decoded = $response->json();
            $payload = is_array($decoded) && isset($decoded['cpanelresult']) && is_array($decoded['cpanelresult'])
                ? $decoded['cpanelresult']
                : null;

            if (! is_array($payload)) {
                if (! $isLast) {
                    $attemptErrors[] = $baseUrl.' -> respons bukan JSON cPanel API2';

                    continue;
                }

                throw new CpanelApiException(
                    sprintf('Respons cPanel API2 %s::%s di %s bukan JSON cPanel yang valid.', $module, $function, $baseUrl),
                );
            }

            $this->resolvedHttpBaseUrl = $baseUrl;
            $this->activeTransport = 'http ('.$baseUrl.')';

            return $this->ensureCpapi2Succeeded($module, $function, $payload);
        }

        $summary = implode(' | ', $attemptErrors);

        throw new CpanelApiException(
            sprintf(
                'Tidak dapat terhubung ke cPanel API2 (%s::%s). Percobaan: [%s].',
                $module,
                $function,
                $summary !== '' ? $summary : 'tidak ada endpoint',
            ),
        );
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    protected function ensureCpapi2Succeeded(string $module, string $function, array $payload): array
    {
        if (isset($payload['error']) && is_string($payload['error']) && trim($payload['error']) !== '') {
            throw new CpanelApiException(
                sprintf('cPanel API2 %s::%s gagal: %s', $module, $function, trim($payload['error'])),
            );
        }

        $data = $payload['data'] ?? null;
        if (is_array($data) && isset($data[0]) && is_array($data[0]) && array_key_exists('result', $data[0])) {
            if ((int) $data[0]['result'] !== 1) {
                $reason = trim((string) ($data[0]['reason'] ?? ''));

                throw new CpanelApiException(
                    sprintf(
                        'cPanel API2 %s::%s gagal: %s',
                        $module,
                        $function,
                        $reason !== '' ? $reason : 'Result 0 tanpa pesan error.',
                    ),
                );
            }
        }

        if (isset($payload['event']) && is_array($payload['event']) && isset($payload['event']['result']) && (int) $payload['event']['result'] !== 1) {
            $reason = trim((string) ($payload['event']['reason'] ?? ''));

            throw new CpanelApiException(
                sprintf(
                    'cPanel API2 %s::%s gagal: %s',
                    $module,
                    $function,
                    $reason !== '' ? $reason : 'Event result 0.',
                ),
            );
        }

        return $payload;
    }

    protected function resolveCpapi2Binary(string $driver): ?string
    {
        $configured = trim((string) config('services.cpanel.cpapi2_binary', ''));

        if ($driver === 'auto' && app()->runningUnitTests() && $configured === '') {
            return null;
        }

        if (! function_exists('proc_open')) {
            return null;
        }

        if ($configured !== '') {
            if ($driver === 'cli' && app()->runningUnitTests()) {
                return $configured;
            }

            return is_file($configured) && is_executable($configured) ? $configured : null;
        }

        foreach (['/usr/bin/cpapi2', '/usr/local/cpanel/bin/cpapi2'] as $candidate) {
            if (is_file($candidate) && is_executable($candidate)) {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    protected function uapiViaCli(string $binary, string $module, string $function, array $params): array
    {
        $command = [$binary, '--output=json'];

        if (function_exists('posix_geteuid') && posix_geteuid() === 0) {
            $command[] = '--user='.$this->username();
        }

        $command[] = $module;
        $command[] = $function;

        foreach ($params as $key => $value) {
            $command[] = $key.'='.(string) $value;
        }

        $timeout = max(5, (int) config('services.cpanel.timeout', 30));

        try {
            $result = Process::timeout($timeout)->run($command);
        } catch (Throwable $e) {
            throw new CpanelTransportException('Eksekusi CLI uapi gagal: '.$e->getMessage(), 0, $e);
        }

        $stdout = trim($result->output());

        if ($stdout === '') {
            $stderr = trim($result->errorOutput());
            throw new CpanelTransportException(
                'CLI uapi tidak mengembalikan output JSON'.($stderr !== '' ? ' ('.mb_substr($stderr, 0, 200).')' : '.'),
            );
        }

        $decoded = json_decode($stdout, true);

        if (! is_array($decoded)) {
            throw new CpanelTransportException('Output CLI uapi bukan JSON yang valid: '.mb_substr($stdout, 0, 200));
        }

        $payload = isset($decoded['result']) && is_array($decoded['result'])
            ? $decoded['result']
            : $decoded;

        if (! array_key_exists('status', $payload)) {
            throw new CpanelTransportException('Struktur JSON CLI uapi tidak dikenali.');
        }

        $this->activeTransport = 'cli ('.$binary.')';

        return $this->ensureUapiStatusSucceeded($module, $function, $payload);
    }

    /**
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    protected function uapiViaHttp(string $module, string $function, array $params, ?string $cliError = null): array
    {
        $username = $this->username();
        $token = trim((string) config('services.cpanel.api_token', ''));

        if ($token === '') {
            throw new CpanelApiException('CPANEL_API_TOKEN belum diatur di .env.');
        }

        $verifySsl = (bool) config('services.cpanel.verify_ssl', true);
        $timeout = max(5, (int) config('services.cpanel.timeout', 30));
        $connectTimeout = min(5, $timeout);
        $candidates = $this->candidateHttpBaseUrls();
        $attemptErrors = [];

        if ($cliError !== null) {
            $attemptErrors[] = 'cli -> '.$this->sanitizeMessage($cliError, $token);
        }

        foreach ($candidates as $index => $baseUrl) {
            $isLast = $index === count($candidates) - 1;
            $url = $baseUrl.'/execute/'.$module.'/'.$function;

            try {
                $response = Http::withHeaders([
                    'Authorization' => 'cpanel '.$username.':'.$token,
                    'Accept' => 'application/json',
                ])
                    ->withOptions(['verify' => $verifySsl])
                    ->connectTimeout($connectTimeout)
                    ->timeout($timeout)
                    ->get($url, $params);
            } catch (ConnectionException $e) {
                $attemptErrors[] = $baseUrl.' -> '.$this->sanitizeMessage($e->getMessage(), $token);

                if ($this->resolvedHttpBaseUrl === $baseUrl) {
                    $this->resolvedHttpBaseUrl = null;
                }

                continue;
            }

            if ($response->status() === 401 || $response->status() === 403) {
                throw new CpanelApiException(
                    sprintf('Autentikasi cPanel UAPI ditolak (HTTP %d) pada %s::%s di %s. Periksa CPANEL_USERNAME dan CPANEL_API_TOKEN.', $response->status(), $module, $function, $baseUrl),
                );
            }

            if (! $response->successful()) {
                if (! $isLast && in_array($response->status(), [404, 502, 503, 504], true)) {
                    $attemptErrors[] = $baseUrl.' -> HTTP '.$response->status();

                    continue;
                }

                throw new CpanelApiException(
                    sprintf('cPanel UAPI %s::%s di %s gagal dengan HTTP %d.', $module, $function, $baseUrl, $response->status()),
                );
            }

            $decoded = $response->json();
            $payload = is_array($decoded) && isset($decoded['result']) && is_array($decoded['result'])
                ? $decoded['result']
                : $decoded;

            if (! is_array($payload) || ! array_key_exists('status', $payload)) {
                if (! $isLast) {
                    $attemptErrors[] = $baseUrl.' -> respons bukan JSON cPanel UAPI';

                    continue;
                }

                throw new CpanelApiException(
                    sprintf('Respons cPanel UAPI %s::%s di %s bukan JSON cPanel yang valid.', $module, $function, $baseUrl),
                );
            }

            $this->resolvedHttpBaseUrl = $baseUrl;
            $this->activeTransport = 'http ('.$baseUrl.')';

            return $this->ensureUapiStatusSucceeded($module, $function, $payload);
        }

        $summary = implode(' | ', $attemptErrors);

        throw new CpanelApiException(
            sprintf(
                'Tidak dapat terhubung ke cPanel UAPI (%s::%s). Percobaan: [%s]. Jika port 2083 diblokir firewall hosting, set CPANEL_HOST=cpanel.<domainanda> & CPANEL_PORT=443 (atau isi hostname server dari URL login cPanel Anda). Jika sedang berjalan di laptop lokal tanpa cPanel, set CPANEL_ENABLED=false.',
                $module,
                $function,
                $summary !== '' ? $summary : 'tidak ada endpoint',
            ),
        );
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    protected function ensureUapiStatusSucceeded(string $module, string $function, array $payload): array
    {
        if ((int) ($payload['status'] ?? 0) !== 1) {
            $rawErrors = $payload['errors'] ?? [];
            $messages = is_array($rawErrors)
                ? implode('; ', array_map(static fn (mixed $err): string => trim((string) $err), $rawErrors))
                : trim((string) $rawErrors);

            throw new CpanelApiException(
                sprintf(
                    'cPanel UAPI %s::%s gagal: %s',
                    $module,
                    $function,
                    $messages !== '' ? $messages : 'Status 0 tanpa pesan error.',
                ),
            );
        }

        return $payload;
    }

    protected function resolveCliBinary(string $driver): ?string
    {
        $configured = trim((string) config('services.cpanel.uapi_binary', ''));

        if ($driver === 'auto' && app()->runningUnitTests() && $configured === '') {
            return null;
        }

        if (! function_exists('proc_open')) {
            return null;
        }

        if ($configured !== '') {
            if ($driver === 'cli' && app()->runningUnitTests()) {
                return $configured;
            }

            return is_file($configured) && is_executable($configured) ? $configured : null;
        }

        foreach (['/usr/bin/uapi', '/usr/local/cpanel/bin/uapi'] as $candidate) {
            if (is_file($candidate) && is_executable($candidate)) {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * Ordered list of HTTPS base URLs to try for cPanel UAPI.
     *
     * @return list<string>
     */
    protected function candidateHttpBaseUrls(): array
    {
        [$host, $port] = $this->parseConfiguredEndpoint();
        $urls = [];

        if ($this->resolvedHttpBaseUrl !== null) {
            $urls[] = $this->resolvedHttpBaseUrl;
        }

        $urls[] = $this->formatHttpsBaseUrl($host, $port);

        if (str_starts_with($host, 'cpanel.') && $port !== 443) {
            $urls[] = $this->formatHttpsBaseUrl($host, 443);
        }

        $allowFallbacks = (bool) config('services.cpanel.http_fallbacks', true);
        $isLoopback = in_array($host, ['127.0.0.1', 'localhost'], true);

        if ($allowFallbacks && $isLoopback) {
            $rootDomain = strtolower(trim((string) config('services.cpanel.root_domain', '')));
            if ($rootDomain === '') {
                $rootDomain = strtolower(StoreProvisioner::centralDomain());
            }

            if ($this->isRoutablePublicDomain($rootDomain)) {
                $urls[] = $this->formatHttpsBaseUrl('cpanel.'.$rootDomain, 443);
                $urls[] = $this->formatHttpsBaseUrl($rootDomain, 2083);
            }

            $serverHostname = $this->detectServerHostname();
            if ($serverHostname !== null && $this->isRoutablePublicDomain($serverHostname)) {
                $urls[] = $this->formatHttpsBaseUrl($serverHostname, 2083);
                $urls[] = $this->formatHttpsBaseUrl('cpanel.'.$serverHostname, 443);
            }
        }

        return array_values(array_unique($urls));
    }

    /**
     * Parse `CPANEL_HOST` and `CPANEL_PORT`, tolerating full URLs pasted from
     * a browser bar (e.g. `https://srv1.hosting.com:2083/cpsess.../index.html`).
     *
     * @return array{0: string, 1: int}
     */
    protected function parseConfiguredEndpoint(): array
    {
        $rawHost = trim((string) config('services.cpanel.host', '127.0.0.1'));
        $configuredPort = (int) config('services.cpanel.port', 2083);
        $portFromHost = null;

        if (str_contains($rawHost, '://')) {
            $parsed = parse_url($rawHost);
            $host = is_array($parsed) ? (string) ($parsed['host'] ?? '') : '';
            $portFromHost = is_array($parsed) && isset($parsed['port']) ? (int) $parsed['port'] : null;

            if ($portFromHost === null && str_starts_with(strtolower($host), 'cpanel.') && $configuredPort === 2083) {
                $portFromHost = 443;
            }
        } else {
            $clean = explode('/', $rawHost)[0];
            if (str_contains($clean, ':')) {
                [$hostPart, $portPart] = explode(':', $clean, 2);
                $host = $hostPart;
                if (ctype_digit($portPart)) {
                    $portFromHost = (int) $portPart;
                }
            } else {
                $host = $clean;
            }
        }

        $host = strtolower(trim($host));

        if ($host === '' || preg_match('/^[a-z0-9.-]+$/', $host) !== 1) {
            throw new CpanelApiException('CPANEL_HOST tidak valid: '.$rawHost);
        }

        $port = $portFromHost ?? $configuredPort;

        if ($port < 1 || $port > 65535) {
            throw new CpanelApiException('CPANEL_PORT tidak valid.');
        }

        return [$host, $port];
    }

    protected function formatHttpsBaseUrl(string $host, int $port): string
    {
        return $port === 443
            ? 'https://'.$host
            : sprintf('https://%s:%d', $host, $port);
    }

    protected function isRoutablePublicDomain(string $domain): bool
    {
        if ($domain === '' || ! str_contains($domain, '.') || preg_match('/^[a-z0-9.-]+$/', $domain) !== 1) {
            return false;
        }

        if (filter_var($domain, FILTER_VALIDATE_IP) !== false) {
            return ! in_array($domain, ['127.0.0.1', '0.0.0.0'], true);
        }

        foreach (['.test', '.local', '.localhost', '.invalid', '.example', '.lan', '.internal'] as $reservedTld) {
            if (str_ends_with($domain, $reservedTld)) {
                return false;
            }
        }

        return true;
    }

    protected function detectServerHostname(): ?string
    {
        if (app()->runningUnitTests()) {
            $override = config('services.cpanel.server_hostname');

            return is_string($override) && $override !== '' ? strtolower(trim($override)) : null;
        }

        $hostname = gethostname();

        return is_string($hostname) && $hostname !== '' ? strtolower(trim($hostname)) : null;
    }

    protected function sanitizeMessage(string $message, string $token): string
    {
        $sanitized = $token !== '' ? str_replace($token, '[REDACTED]', $message) : $message;

        return mb_substr(trim($sanitized), 0, 240);
    }

    protected function assertValidDatabaseName(string $database): void
    {
        if (preg_match('/^[a-zA-Z0-9_]{1,64}$/', $database) !== 1) {
            throw new CpanelApiException('Nama database tidak valid untuk cPanel MySQL: '.$database);
        }
    }

    protected function isNotFoundMessage(string $message): bool
    {
        $lower = strtolower($message);

        return str_contains($lower, 'does not exist')
            || str_contains($lower, 'not exist')
            || str_contains($lower, 'do not exist')
            || str_contains($lower, 'unable to find')
            || str_contains($lower, 'could not find');
    }

    protected function isAlreadyExistsMessage(string $message): bool
    {
        $lower = strtolower($message);

        return str_contains($lower, 'already exists')
            || str_contains($lower, 'already configured')
            || str_contains($lower, 'is already owned');
    }

    protected function isQuotaExceededMessage(string $message): bool
    {
        $lower = strtolower($message);

        return str_contains($lower, 'maximum number of addon')
            || str_contains($lower, 'exceeded the maximum')
            || str_contains($lower, '0 addon domains');
    }
}
