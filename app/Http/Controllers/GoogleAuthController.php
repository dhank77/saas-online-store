<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse;

class GoogleAuthController extends Controller
{
    public function redirect(): RedirectResponse
    {
        // Google provider defaults already request openid/email/profile.
        return Socialite::driver('google')->redirect();
    }

    public function callback(Request $request): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (\Throwable $e) {
            report($e);

            return redirect()->route('login')->withErrors([
                'email' => 'Login dengan Google dibatalkan atau gagal. Silakan coba lagi.',
            ]);
        }

        $googleId = $googleUser->getId();
        $email = $googleUser->getEmail();

        if ($googleId === '' || $email === null) {
            return redirect()->route('login')->withErrors([
                'email' => 'Google tidak memberikan email. Silakan login dengan email dan kata sandi.',
            ]);
        }

        $user = User::where('google_id', $googleId)->first();

        if ($user === null) {
            $existing = User::where('email', $email)->first();

            if ($existing !== null) {
                // Only auto-link when Google verified the email address.
                $emailVerified = (bool) ($googleUser->user['email_verified'] ?? false);

                if (! $emailVerified) {
                    return redirect()->route('login')->withErrors([
                        'email' => 'Akun Google ini tidak dapat ditautkan otomatis. Login dengan email dan kata sandi, lalu hubungkan Google dari pengaturan keamanan.',
                    ]);
                }

                $existing->update(['google_id' => $googleId]);
                $user = $existing;
            } else {
                $user = User::create([
                    'name' => $googleUser->getName() ?? Str::before($email, '@'),
                    'email' => $email,
                    'google_id' => $googleId,
                    'password' => Str::random(32),
                ]);
                // Set explicitly (not mass-assigned): Google verified this email.
                $user->email_verified_at = now();
                $user->save();
            }
        }

        // Cabang Google tidak boleh melewati two-factor yang sudah aktif.
        if ($user->hasEnabledTwoFactorAuthentication()) {
            $request->session()->put('login.id', $user->id);

            return redirect()->route('two-factor.login');
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }
}
