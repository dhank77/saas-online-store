<?php

declare(strict_types=1);

namespace App\Services;

use Closure;

class CustomDomainService
{
    /**
     * Optional test/custom resolver returning raw DNS records for a hostname and type mask.
     *
     * @var (Closure(string, int): array<int, array<string, mixed>>)|null
     */
    protected ?Closure $resolver = null;

    /**
     * Configure a custom DNS record resolver (primarily for deterministic testing).
     *
     * @param  (Closure(string, int): array<int, array<string, mixed>>)|null  $resolver
     */
    public function resolveUsing(?Closure $resolver): void
    {
        $this->resolver = $resolver;
    }

    public function centralDomain(): string
    {
        return strtolower(trim(StoreProvisioner::centralDomain()));
    }

    public function cnameTarget(): string
    {
        $configured = strtolower(trim((string) config('services.custom_domain.cname_target', '')));

        return $configured !== '' ? rtrim($configured, '.') : $this->centralDomain();
    }

    public function serverIp(): ?string
    {
        $configured = trim((string) config('services.custom_domain.server_ip', ''));

        if ($configured !== '' && filter_var($configured, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4) !== false) {
            return $configured;
        }

        $serverAddr = trim((string) ($_SERVER['SERVER_ADDR'] ?? ''));

        if (
            $serverAddr !== ''
            && filter_var(
                $serverAddr,
                FILTER_VALIDATE_IP,
                FILTER_FLAG_IPV4 | FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE,
            ) !== false
        ) {
            return $serverAddr;
        }

        return null;
    }

    /**
     * Normalize user input (strips accidental http/https scheme, port, path, and trailing dots).
     */
    public static function normalizeInput(string $raw): string
    {
        $trimmed = strtolower(trim($raw));

        if ($trimmed === '') {
            return '';
        }

        if (str_contains($trimmed, '://')) {
            $host = parse_url($trimmed, PHP_URL_HOST);
            $trimmed = is_string($host) ? $host : $trimmed;
        } else {
            $trimmed = explode('/', $trimmed)[0];
            $trimmed = explode('?', $trimmed)[0];
            $trimmed = explode(':', $trimmed)[0];
        }

        return trim($trimmed, '. ');
    }

    public function isForbiddenCustomDomain(string $domain): bool
    {
        $normalized = strtolower(trim($domain));
        $central = $this->centralDomain();

        if ($normalized === '' || $normalized === $central) {
            return true;
        }

        // Disallow claiming reserved platform subdomains under the central domain
        $suffix = '.'.$central;
        if (str_ends_with($normalized, $suffix)) {
            $prefix = substr($normalized, 0, -strlen($suffix));
            if (! str_contains($prefix, '.') && StoreProvisioner::isReservedSlug($prefix)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Shared payload sent to the frontend for DNS setup instructions.
     *
     * @return array{
     *     central_domain: string,
     *     cname_target: string,
     *     server_ip: string|null,
     * }
     */
    public function setupConfig(): array
    {
        return [
            'central_domain' => $this->centralDomain(),
            'cname_target' => $this->cnameTarget(),
            'server_ip' => $this->serverIp(),
        ];
    }

    /**
     * Check whether a custom domain's DNS records point to the platform's CNAME target or server IP.
     *
     * @return array{
     *     domain: string,
     *     verified: bool,
     *     status: 'verified'|'pending'|'misconfigured',
     *     detected_cname: list<string>,
     *     detected_ips: list<string>,
     *     expected_cname: string,
     *     expected_ip: string|null,
     *     message: string,
     * }
     */
    public function checkDns(string $domain): array
    {
        $normalizedDomain = self::normalizeInput($domain);
        $expectedCname = $this->cnameTarget();
        $expectedIp = $this->serverIp();

        $cnameRecords = $this->queryRecords($normalizedDomain, DNS_CNAME);
        $aRecords = $this->queryRecords($normalizedDomain, DNS_A);

        $detectedCnames = [];
        foreach ($cnameRecords as $record) {
            $target = isset($record['target']) && is_string($record['target'])
                ? strtolower(rtrim(trim($record['target']), '.'))
                : '';
            if ($target !== '') {
                $detectedCnames[] = $target;
            }
        }
        $detectedCnames = array_values(array_unique($detectedCnames));

        $detectedIps = [];
        foreach ($aRecords as $record) {
            $ip = isset($record['ip']) && is_string($record['ip']) ? trim($record['ip']) : '';
            if ($ip !== '') {
                $detectedIps[] = $ip;
            }
        }
        $detectedIps = array_values(array_unique($detectedIps));

        $acceptableIps = [];
        if ($expectedIp !== null) {
            $acceptableIps[] = $expectedIp;
        }

        if ($expectedCname !== '' && ! in_array($expectedCname, ['localhost', '127.0.0.1'], true)) {
            foreach ($this->queryRecords($expectedCname, DNS_A) as $targetRecord) {
                $ip = isset($targetRecord['ip']) && is_string($targetRecord['ip']) ? trim($targetRecord['ip']) : '';
                if ($ip !== '') {
                    $acceptableIps[] = $ip;
                }
            }
        }
        $acceptableIps = array_values(array_unique($acceptableIps));

        $cnameMatches = in_array($expectedCname, $detectedCnames, true);
        $ipMatches = count(array_intersect($detectedIps, $acceptableIps)) > 0;

        if ($cnameMatches || $ipMatches) {
            return [
                'domain' => $normalizedDomain,
                'verified' => true,
                'status' => 'verified',
                'detected_cname' => $detectedCnames,
                'detected_ips' => $detectedIps,
                'expected_cname' => $expectedCname,
                'expected_ip' => $expectedIp,
                'message' => 'DNS domain kustom sudah mengarah ke server toko dengan benar.',
            ];
        }

        if ($detectedCnames === [] && $detectedIps === []) {
            return [
                'domain' => $normalizedDomain,
                'verified' => false,
                'status' => 'pending',
                'detected_cname' => [],
                'detected_ips' => [],
                'expected_cname' => $expectedCname,
                'expected_ip' => $expectedIp,
                'message' => 'Record DNS belum terdeteksi. Pastikan record sudah disimpan di penyedia domain dan tunggu propagasi DNS (beberapa menit hingga maks. 24 jam).',
            ];
        }

        $currentTargets = array_merge($detectedCnames, $detectedIps);

        return [
            'domain' => $normalizedDomain,
            'verified' => false,
            'status' => 'misconfigured',
            'detected_cname' => $detectedCnames,
            'detected_ips' => $detectedIps,
            'expected_cname' => $expectedCname,
            'expected_ip' => $expectedIp,
            'message' => 'Domain saat ini mengarah ke '.implode(', ', $currentTargets).'. Sesuaikan record DNS dengan target di bawah (atau matikan Proxy/awan oranye Cloudflare sementara jika sedang verifikasi).',
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    protected function queryRecords(string $host, int $type): array
    {
        if ($host === '' || preg_match('/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/', $host) !== 1) {
            return [];
        }

        if ($this->resolver !== null) {
            return ($this->resolver)($host, $type);
        }

        $records = @dns_get_record($host, $type);

        return is_array($records) ? $records : [];
    }
}
