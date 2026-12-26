<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveStoreRequest;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class StoreController extends Controller
{
    public function __construct(protected StoreProvisioner $provisioner) {}

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Store::class);
        StoreProvisioner::endTenancyIfInitialized();

        $stores = $request->user()->stores()
            ->latest()
            ->get()
            ->map(function (Store $store): array {
                $counts = $this->provisioner->withTenant($store, fn (): array => [
                    'products_count' => Product::count(),
                    'categories_count' => Category::count(),
                ]) ?? ['products_count' => 0, 'categories_count' => 0];

                return [...$store->toArray(), ...$counts, 'domain' => $store->domain];
            });

        return Inertia::render('stores/index', [
            'stores' => $stores,
            'centralDomain' => StoreProvisioner::centralDomain(),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Store::class);

        return Inertia::render('stores/create');
    }

    public function store(SaveStoreRequest $request): RedirectResponse
    {
        StoreProvisioner::endTenancyIfInitialized();

        $validated = $request->validated();
        $slug = $validated['slug'] ?? null;
        unset($validated['slug']);

        $customDomain = $validated['custom_domain'] ?? null;
        if (is_string($customDomain) && $customDomain !== ''
            && DB::table('domains')->where('domain', $customDomain)->exists()) {
            return back()->withInput()->withErrors(['custom_domain' => 'Domain kustom sudah dipakai.']);
        }

        if ($slug === null || $slug === '') {
            $baseSlug = Str::slug($validated['name']) ?: 'toko';
            $slug = $baseSlug;
            $counter = 2;
            while (Store::where('slug', $slug)->exists()) {
                $slug = $baseSlug.'-'.$counter++;
            }
        }

        try {
            // Paket Standar: 1 toko per akun (keputusan Fase 0). The user row
            // lock serializes concurrent creates for the same account.
            $store = DB::transaction(function () use ($request, $validated, $slug): Store {
                $user = User::whereKey($request->user()->id)->lockForUpdate()->firstOrFail();

                if ($user->stores()->exists()) {
                    throw ValidationException::withMessages([
                        'name' => 'Paket Standar hanya mengizinkan 1 toko per akun. Hapus toko yang ada atau hubungi dukungan untuk paket lebih besar.',
                    ]);
                }

                return $user->stores()->create([
                    ...$validated,
                    'slug' => $slug,
                    'is_active' => $request->boolean('is_active', true),
                    'subscription_status' => 'trial',
                    'trial_ends_at' => now()->addDays((int) config('billing.trial_days', 7)),
                ]);
            });
        } catch (UniqueConstraintViolationException) {
            return back()->withInput()->withErrors(['slug' => 'Subdomain sudah dipakai. Pilih subdomain lain.']);
        }

        try {
            $this->provisioner->provision($store);
        } catch (\Throwable $e) {
            $store->delete();
            report($e);

            return back()->withErrors(['slug' => 'Subdomain tidak dapat dibuat saat ini. Coba slug lain atau hubungi dukungan.']);
        }

        $successMessage = filled($store->custom_domain)
            ? 'Toko berhasil dibuat. Ikuti instruksi pengaturan DNS di bawah agar domain '.$store->custom_domain.' dapat diakses.'
            : 'Toko berhasil dibuat. Domain: '.$store->domain;

        return redirect()->route('stores.show', $store)
            ->with('success', $successMessage);
    }

    public function show(Store $store): Response
    {
        Gate::authorize('view', $store);

        $data = $this->provisioner->withTenant($store, fn (): array => [
            'products_count' => Product::count(),
            'categories_count' => Category::count(),
            'orders_count' => Order::count(),
            'new_orders_count' => Order::where('status', Order::STATUS_NEW)->count(),
            'recentProducts' => Product::with('category')->latest()->limit(5)->get(),
        ]) ?? [
            'products_count' => 0,
            'categories_count' => 0,
            'orders_count' => 0,
            'new_orders_count' => 0,
            'recentProducts' => [],
        ];

        return Inertia::render('stores/show', [
            'store' => [
                ...$store->toArray(),
                'domain' => $store->domain,
                'subscription_status_label' => $store->subscriptionStatusLabel(),
                'products_count' => $data['products_count'],
                'categories_count' => $data['categories_count'],
                'orders_count' => $data['orders_count'],
                'new_orders_count' => $data['new_orders_count'],
            ],
            'recentProducts' => $data['recentProducts'],
        ]);
    }

    public function edit(Store $store): Response
    {
        Gate::authorize('update', $store);

        return Inertia::render('stores/edit', ['store' => $store]);
    }

    public function update(SaveStoreRequest $request, Store $store): RedirectResponse
    {
        StoreProvisioner::endTenancyIfInitialized();

        $validated = $request->validated();
        $newSlug = $validated['slug'] ?? $store->slug;
        unset($validated['slug']);

        $newCustomDomain = $validated['custom_domain'] ?? $store->custom_domain;
        if (is_string($newCustomDomain) && $newCustomDomain !== '' && $newCustomDomain !== $store->custom_domain) {
            if (DB::table('domains')->where('domain', $newCustomDomain)->exists()) {
                return back()->withInput()->withErrors(['custom_domain' => 'Domain kustom sudah dipakai.']);
            }
        }

        $slugChanged = $newSlug !== $store->slug;

        $store->update([
            ...$validated,
            'slug' => $newSlug,
            'is_active' => $request->boolean('is_active'),
        ]);

        $customDomainChanged = false;
        if ($store->isProvisioned()) {
            if ($store->wasChanged('custom_domain')) {
                $customDomainChanged = true;
                $this->provisioner->setDomain($store, (string) $store->domain);
            } elseif ($slugChanged) {
                $this->provisioner->changeDomain($store, $newSlug);
            }
        }

        $successMessage = 'Toko berhasil diperbarui.';
        if ($customDomainChanged && filled($store->custom_domain)) {
            $successMessage = 'Domain kustom diperbarui ke '.$store->custom_domain.'. Ikuti instruksi pengaturan DNS di bawah agar domain segera aktif.';
        } elseif ($customDomainChanged && blank($store->custom_domain)) {
            $successMessage = 'Domain kustom dilepas. Toko kembali menggunakan subdomain '.$store->domain.'.';
        } elseif ($slugChanged) {
            $successMessage = 'Subdomain toko diperbarui ke '.$store->slug.'.'.StoreProvisioner::centralDomain().'. Alamat lama tetap dialihkan selama 30 hari.';
        }

        return redirect()->route('stores.show', $store)
            ->with('success', $successMessage);
    }

    public function destroy(Store $store): RedirectResponse
    {
        Gate::authorize('delete', $store);
        StoreProvisioner::endTenancyIfInitialized();

        $this->provisioner->deprovision($store);
        $store->delete();

        return redirect()->route('dashboard')
            ->with('success', 'Toko berhasil dihapus.');
    }
}
