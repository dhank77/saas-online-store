<?php

namespace App\Http\Middleware;

use App\Services\RecaptchaService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;

/**
 * Verifies reCAPTCHA v3 tokens on sensitive central auth endpoints.
 * Fails closed: any verification failure rejects the request before it
 * reaches Fortify. Also rate-limits registration attempts per IP.
 */
class VerifyRecaptcha
{
    /**
     * Route name => reCAPTCHA action.
     *
     * @var array<string, string>
     */
    protected array $actions = [
        'login.store' => 'login',
        'register.store' => 'register',
        'password.email' => 'forgot_password',
        'storefront.checkout.store' => 'checkout',
    ];

    public function __construct(protected RecaptchaService $recaptcha) {}

    /**
     * @param  Closure(Request): Response  $next
     *
     * @throws ValidationException
     */
    public function handle(Request $request, Closure $next): Response
    {
        $action = $this->actions[$request->route()?->getName() ?? ''] ?? null;

        if ($action === null || ! $request->isMethod('POST')) {
            return $next($request);
        }

        if ($request->route()?->getName() === 'register.store') {
            $key = 'register:'.$request->ip();
            if (RateLimiter::tooManyAttempts($key, 5)) {
                abort(429);
            }
            RateLimiter::hit($key, 60);
        }

        $token = $request->input('recaptcha_token');

        if (! $this->recaptcha->verify(is_string($token) ? $token : null, $action)) {
            throw ValidationException::withMessages([
                'recaptcha_token' => 'Verifikasi keamanan gagal. Silakan muat ulang halaman dan coba lagi.',
            ]);
        }

        return $next($request);
    }
}
