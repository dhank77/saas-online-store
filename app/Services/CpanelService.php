<?php

namespace App\Services;

use App\Exceptions\CpanelApiException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Throwable;

/**
 * Automates cPanel shared-hosting tenant database and subdomain lifecycle via
 * cPanel UAPI (port 2083, API token authentication). Disabled by default so
 * local development and VPS deployments run standard SQL/wildcard workflows.
 */
class CpanelService
{
    public function isEnabled(): bool
    {
        return (bool) config('services.cpanel.enabled', false);
    }

    public function managesSubdomains(): bool
    {
        return (bool) config('services.cpanel.manage_subdomains', true);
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
        $rawPath = $configured !== '' ? $configured : public_path();
        $normalized = str_replace('\\', '/', $rawPath);

        if (preg_match('#^/home\d*/'.preg_quote($username, '#').'/(.+)$#', $normalized, $matches) === 1) {
            $relative = $matches[1];
        } elseif ($configured !== '') {
            $relative = ltrim($normalized, '/');
        } else {
            $relative = 'public_html';
        }

        $relative = trim($relative, '/');

        if ($relative === '' || in_array('..', explode('/', $relative), true) || preg_match('#^[a-zA-Z0-9._/-]+$#', $relative) !== 1) {
            throw new CpanelApiException('CPANEL_SUBDOMAIN_DOCROOT tidak valid atau tidak aman.');
        }

        return $relative;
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

    /**
     * Non-destructive health check for `php artisan tenancy:cpanel-check`.
     *
     * @return array{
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

        return [
            'host' => $this->host(),
            'port' => $this->port(),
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
     * Execute a cPanel UAPI call over HTTPS port 2083 using an API token.
     *
     * @param  array<string, scalar>  $params
     * @return array<string, mixed>
     */
    public function uapi(string $module, string $function, array $params = []): array
    {
        if (preg_match('/^[A-Za-z0-9_]+$/', $module) !== 1 || preg_match('/^[A-Za-z0-9_]+$/', $function) !== 1) {
            throw new CpanelApiException('Modul atau fungsi UAPI cPanel tidak valid.');
        }

        $username = $this->username();
        $token = trim((string) config('services.cpanel.api_token', ''));

        if ($token === '') {
            throw new CpanelApiException('CPANEL_API_TOKEN belum diatur di .env.');
        }

        $url = sprintf('https://%s:%d/execute/%s/%s', $this->host(), $this->port(), $module, $function);
        $verifySsl = (bool) config('services.cpanel.verify_ssl', true);
        $timeout = max(5, (int) config('services.cpanel.timeout', 30));

        try {
            $response = Http::withHeaders([
                'Authorization' => 'cpanel '.$username.':'.$token,
                'Accept' => 'application/json',
            ])
                ->withOptions(['verify' => $verifySsl])
                ->timeout($timeout)
                ->get($url, $params);
        } catch (ConnectionException $e) {
            throw new CpanelApiException(
                sprintf('Tidak dapat terhubung ke cPanel UAPI (%s::%s di %s:%d). Periksa CPANEL_HOST, CPANEL_PORT, dan CPANEL_VERIFY_SSL.', $module, $function, $this->host(), $this->port()),
                0,
                $e,
            );
        }

        if ($response->status() === 401 || $response->status() === 403) {
            throw new CpanelApiException(
                sprintf('Autentikasi cPanel UAPI ditolak (HTTP %d) pada %s::%s. Periksa CPANEL_USERNAME dan CPANEL_API_TOKEN.', $response->status(), $module, $function),
            );
        }

        if (! $response->successful()) {
            throw new CpanelApiException(
                sprintf('cPanel UAPI %s::%s gagal dengan HTTP %d.', $module, $function, $response->status()),
            );
        }

        $payload = $response->json();

        if (! is_array($payload)) {
            throw new CpanelApiException(
                sprintf('Respons cPanel UAPI %s::%s bukan JSON yang valid.', $module, $function),
            );
        }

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

    protected function host(): string
    {
        $host = trim((string) config('services.cpanel.host', '127.0.0.1'));
        $host = (string) preg_replace('#^https?://#i', '', $host);
        $host = rtrim($host, '/');

        if ($host === '' || preg_match('/^[a-zA-Z0-9.-]+$/', $host) !== 1) {
            throw new CpanelApiException('CPANEL_HOST tidak valid.');
        }

        return $host;
    }

    protected function port(): int
    {
        $port = (int) config('services.cpanel.port', 2083);

        if ($port < 1 || $port > 65535) {
            throw new CpanelApiException('CPANEL_PORT tidak valid.');
        }

        return $port;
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
}
