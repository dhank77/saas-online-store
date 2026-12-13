<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class RecaptchaService
{
    /**
     * Verify a reCAPTCHA v3 token server-side.
     *
     * Fail-closed policy (keputusan Fase 0): when Google cannot be reached,
     * returns an error, or the score/action does not match, verification
     * fails. The only exception is an unconfigured local/testing
     * environment (no secret key), where verification is skipped so local
     * development works without keys; in production a missing secret fails.
     */
    public function verify(?string $token, string $action): bool
    {
        $secret = (string) config('services.recaptcha.secret_key', '');

        if ($secret === '') {
            if (app()->environment(['local', 'testing'])) {
                return true;
            }

            Log::error('reCAPTCHA secret key is not configured; failing closed.');

            return false;
        }

        if ($token === null || trim($token) === '') {
            return false;
        }

        try {
            $response = Http::timeout(5)->asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
                'secret' => $secret,
                'response' => $token,
            ]);
        } catch (\Throwable $e) {
            Log::warning('reCAPTCHA verification request failed; failing closed.', [
                'action' => $action,
                'error' => $e->getMessage(),
            ]);

            return false;
        }

        if (! $response->successful()) {
            Log::warning('reCAPTCHA verification returned a non-successful response; failing closed.', [
                'action' => $action,
                'status' => $response->status(),
            ]);

            return false;
        }

        $data = $response->json();

        if (! ($data['success'] ?? false)) {
            return false;
        }

        if (isset($data['action']) && $data['action'] !== $action) {
            return false;
        }

        $minScore = (float) config('services.recaptcha.min_score', 0.5);

        return (float) ($data['score'] ?? 0) >= $minScore;
    }
}
