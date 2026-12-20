<?php

namespace App\Services;

use App\Exceptions\InvalidPaymentCallbackException;
use App\Models\Store;
use App\Models\SubscriptionPayment;
use App\Models\User;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * iPaymu API v2 client (redirect payment) and callback signature verifier.
 *
 * Sandbox: https://sandbox.ipaymu.com/api/v2
 * Production: https://my.ipaymu.com/api/v2
 */
class IpaymuService
{
    public function isConfigured(): bool
    {
        return filled(config('services.ipaymu.va')) && filled(config('services.ipaymu.api_key'));
    }

    public function baseUrl(): string
    {
        return filter_var(config('services.ipaymu.sandbox', true), FILTER_VALIDATE_BOOL)
            ? 'https://sandbox.ipaymu.com/api/v2'
            : 'https://my.ipaymu.com/api/v2';
    }

    public function notifyUrl(): string
    {
        $configured = trim((string) config('services.ipaymu.callback_url'));

        if ($configured !== '') {
            return $configured;
        }

        return route('ipaymu.callback');
    }

    /**
     * Create a hosted redirect payment session and return its checkout URL.
     *
     * @return array{url: string, session_id: string|null}
     */
    public function createPayment(SubscriptionPayment $payment, Store $store, User $owner): array
    {
        if (! $this->isConfigured()) {
            throw new RuntimeException('Kredensial iPaymu belum dikonfigurasi.');
        }

        $va = trim((string) config('services.ipaymu.va'));
        $apiKey = trim((string) config('services.ipaymu.api_key'));

        $payload = [
            'product' => [(string) config('billing.product_name', 'Langganan Tokosaas Standar')],
            'qty' => ['1'],
            'price' => [(string) $payment->amount],
            'description' => ['Perpanjangan langganan toko '.$store->name.' selama 1 bulan'],
            'returnUrl' => route('billing.return', ['store' => $store, 'payment' => $payment]),
            'notifyUrl' => $this->notifyUrl(),
            'cancelUrl' => route('billing.cancel', ['store' => $store, 'payment' => $payment]),
            'referenceId' => $payment->reference,
            'buyerName' => $owner->name,
            'buyerEmail' => $owner->email,
            'feeDirection' => 'MERCHANT',
            'expired' => (int) config('billing.payment_expiry_hours', 24),
        ];

        $body = json_encode($payload, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
        $timestamp = now()->timezone('Asia/Jakarta')->format('YmdHis');
        $signature = $this->requestSignature('POST', $va, $body, $apiKey);

        try {
            $response = Http::withHeaders([
                'Accept' => 'application/json',
                'va' => $va,
                'signature' => $signature,
                'timestamp' => $timestamp,
            ])
                ->timeout(15)
                ->connectTimeout(5)
                ->withBody($body, 'application/json')
                ->post($this->baseUrl().'/payment');
        } catch (ConnectionException $e) {
            Log::warning('iPaymu payment request failed to connect.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
            ]);

            throw new RuntimeException('Gateway pembayaran tidak dapat dihubungi. Coba lagi beberapa saat.', 0, $e);
        }

        if (! $response->successful()) {
            Log::warning('iPaymu payment request returned a non-success HTTP status.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
                'http_status' => $response->status(),
                'gateway_message' => $response->json('Message'),
            ]);

            throw new RuntimeException('Gateway pembayaran sedang bermasalah. Coba lagi beberapa saat.');
        }

        $data = $response->json();

        if (! is_array($data) || (int) ($data['Status'] ?? 0) !== 200) {
            Log::warning('iPaymu payment response was not successful.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
                'gateway_status' => is_array($data) ? ($data['Status'] ?? null) : null,
            ]);

            throw new RuntimeException('Gateway pembayaran menolak permintaan. Coba lagi beberapa saat.');
        }

        $paymentData = $data['Data'] ?? null;
        $url = is_array($paymentData) ? ($paymentData['Url'] ?? null) : null;
        $sessionId = is_array($paymentData) ? ($paymentData['SessionID'] ?? null) : null;

        if (! is_string($url) || ! $this->isSafeGatewayUrl($url)) {
            Log::warning('iPaymu payment response did not include a valid redirect URL.', [
                'store_id' => $store->id,
                'reference' => $payment->reference,
            ]);

            throw new RuntimeException('Gateway pembayaran tidak mengembalikan tautan pembayaran yang valid.');
        }

        return [
            'url' => $url,
            'session_id' => is_string($sessionId) && $sessionId !== '' ? $sessionId : null,
        ];
    }

    /**
     * Request signature: HMAC-SHA256 of METHOD:VA:SHA256(body):APIKey using APIKey.
     */
    public function requestSignature(string $method, string $va, string $body, string $apiKey): string
    {
        $bodyHash = hash('sha256', $body);
        $stringToSign = strtoupper($method).':'.$va.':'.$bodyHash.':'.$apiKey;

        return hash_hmac('sha256', $stringToSign, $apiKey);
    }

    public function callbackUsesJson(string $rawBody, ?string $contentType): bool
    {
        $contentType = strtolower((string) $contentType);

        return str_contains($contentType, 'json') || str_starts_with(ltrim($rawBody), '{');
    }

    /**
     * Decode the raw callback body. JSON payloads keep their native types;
     * form-urlencoded payloads are normalized exactly as iPaymu signs them.
     *
     * @return array<string, mixed>
     */
    public function decodeCallback(string $rawBody, bool $isJson): array
    {
        if ($isJson) {
            try {
                $decoded = json_decode($rawBody, true, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException) {
                throw new InvalidPaymentCallbackException('Invalid JSON payload', 400);
            }

            if (! is_array($decoded) || array_is_list($decoded)) {
                throw new InvalidPaymentCallbackException('Invalid JSON payload', 400);
            }

            /** @var array<string, mixed> $decoded */
            return $decoded;
        }

        parse_str($rawBody, $parsed);

        /** @var array<string, mixed> $parsed */
        return $this->normalizeFormCallback($parsed);
    }

    /**
     * Normalize form-urlencoded callback values before signature calculation.
     *
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    public function normalizeFormCallback(array $payload): array
    {
        $result = [];

        foreach ($payload as $key => $value) {
            $key = (string) $key;

            if ($key === 'is_escrow') {
                $result[$key] = in_array(strtolower((string) $value), ['1', 'true'], true);
            } elseif (in_array($key, ['trx_id', 'status_code', 'transaction_status_code', 'paid_off'], true)) {
                $result[$key] = (int) $value;
            } elseif ($key === 'additional_info') {
                $result[$key] = $value === '[]' ? [] : $value;
            } else {
                $result[$key] = is_array($value) ? $value : (string) $value;
            }
        }

        if (! array_key_exists('additional_info', $result)) {
            $result['additional_info'] = [];
        }

        return $result;
    }

    /**
     * Verify X-Signature using the merchant VA number as the HMAC secret.
     *
     * @param  array<string, mixed>  $payload
     */
    public function validCallbackSignature(array $payload, ?string $signature): bool
    {
        $va = trim((string) config('services.ipaymu.va'));

        if ($va === '' || $signature === null || trim($signature) === '') {
            return false;
        }

        unset($payload['signature']);

        if (! array_key_exists('additional_info', $payload)) {
            $payload['additional_info'] = [];
        }

        ksort($payload, SORT_STRING);

        $json = json_encode($payload);

        if ($json === false) {
            return false;
        }

        $calculated = hash_hmac('sha256', $json, $va);

        return hash_equals($calculated, strtolower(trim($signature)));
    }

    protected function isSafeGatewayUrl(string $url): bool
    {
        if (filter_var($url, FILTER_VALIDATE_URL) === false) {
            return false;
        }

        $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));
        $host = strtolower((string) parse_url($url, PHP_URL_HOST));

        if (! in_array($scheme, ['http', 'https'], true) || $host === '') {
            return false;
        }

        return $host === 'ipaymu.com' || str_ends_with($host, '.ipaymu.com');
    }
}
