<?php

namespace App\Http\Controllers;

use App\Http\Requests\SaveStoreRequest;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StoreController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Store::class);

        $stores = $request->user()->stores()
            ->withCount(['products', 'categories'])
            ->latest()
            ->get();

        return Inertia::render('stores/index', ['stores' => $stores]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Store::class);

        return Inertia::render('stores/create');
    }

    public function store(SaveStoreRequest $request): RedirectResponse
    {
        $store = $request->user()->stores()->create([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->route('stores.show', $store)
            ->with('success', 'Toko berhasil dibuat.');
    }

    public function show(Store $store): Response
    {
        Gate::authorize('view', $store);

        $store->loadCount(['products', 'categories']);
        $recentProducts = $store->products()->with('category')->latest()->limit(5)->get();

        return Inertia::render('stores/show', [
            'store' => $store,
            'recentProducts' => $recentProducts,
        ]);
    }

    public function edit(Store $store): Response
    {
        Gate::authorize('update', $store);

        return Inertia::render('stores/edit', ['store' => $store]);
    }

    public function update(SaveStoreRequest $request, Store $store): RedirectResponse
    {
        $store->update([
            ...$request->validated(),
            'is_active' => $request->boolean('is_active'),
        ]);

        return redirect()->route('stores.show', $store)
            ->with('success', 'Toko berhasil diperbarui.');
    }

    public function destroy(Store $store): RedirectResponse
    {
        Gate::authorize('delete', $store);

        $store->delete();

        return redirect()->route('dashboard')
            ->with('success', 'Toko berhasil dihapus.');
    }
}
