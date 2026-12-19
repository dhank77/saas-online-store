<?php

namespace App\Http\Controllers;

use App\Models\Store;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse;

class GoogleAuthController extends Controller
{
    public function __construct(protected StoreProvisioner $provisioner) {}

    public function redirect(Request $request): RedirectResponse
    {
        $storeName = Str::limit(trim((string) $request->query('store_name', '')), 255, '');
        $storeSlug = strtolower(trim((string) $request->query('store_slug', '')));

        if ($storeName !== '' || $storeSlug !== '') {
            $request->session()->put('claimed_store', [
                'name' => $storeName,
                'slug' => $storeSlug,
            ]);
        } else {
            $request->session()->forget('claimed_store');
        }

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
            $request->session()->forget('claimed_store');
            $request->session()->put('login.id', $user->id);

            return redirect()->route('two-factor.login');
        }

        Auth::login($user);
        $request->session()->regenerate();

        $claimed = $request->session()->pull('claimed_store');
        $provisionedStore = null;

        if (is_array($claimed)) {
            $provisionedStore = $this->provisionClaimedStore($user, $claimed);
        }

        if ($provisionedStore !== null) {
            return redirect()->route('dashboard')
                ->with('success', 'Toko berhasil dibuat. Subdomain: '.$provisionedStore->domain);
        }

        return redirect()->intended(route('dashboard'));
    }

    /**
     * Provision a claimed store for a newly signed-in user if they do not yet
     * own a store and the requested slug is valid and available.
     *
     * @param  array{name?: string, slug?: string}  $claimed
     */
    protected function provisionClaimedStore(User $user, array $claimed): ?Store
    {
        StoreProvisioner::endTenancyIfInitialized();

        $storeName = trim((string) ($claimed['name'] ?? ''));
        $storeSlug = strtolower(trim((string) ($claimed['slug'] ?? '')));

        if ($storeSlug === '' && $storeName !== '') {
            $storeSlug = Str::slug($storeName);
        }

        if ($storeName === '' && $storeSlug !== '') {
            $storeName = Str::headline($storeSlug);
        }

        if (
            $storeSlug === ''
            || strlen($storeSlug) < 3
            || strlen($storeSlug) > 30
            || preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $storeSlug) !== 1
            || StoreProvisioner::isReservedSlug($storeSlug)
        ) {
            return null;
        }

        $domain = $storeSlug.'.'.StoreProvisioner::centralDomain();

        if (Store::where('slug', $storeSlug)->exists() || DB::table('domains')->where('domain', $domain)->exists()) {
            return null;
        }

        try {
            $store = DB::transaction(function () use ($user, $storeName, $storeSlug): ?Store {
                $lockedUser = User::whereKey($user->id)->lockForUpdate()->firstOrFail();

                if ($lockedUser->stores()->exists()) {
                    return null;
                }

                return $lockedUser->stores()->create([
                    'name' => $storeName,
                    'slug' => $storeSlug,
                    'is_active' => true,
                    'subscription_status' => 'trial',
                    'trial_ends_at' => now()->addDays(7),
                ]);
            });
        } catch (\Throwable $e) {
            report($e);

            return null;
        }

        if ($store === null) {
            return null;
        }

        try {
            $this->provisioner->provision($store);
        } catch (\Throwable $e) {
            $store->delete();
            report($e);

            return null;
        }

        return $store;
    }
}
