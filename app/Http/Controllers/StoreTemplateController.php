<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateStoreTemplateRequest;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StoreTemplateController extends Controller
{
    public function edit(Store $store): Response
    {
        Gate::authorize('update', $store);

        return Inertia::render('stores/template', [
            'store' => [
                'id' => $store->id,
                'name' => $store->name,
                'slug' => $store->slug,
                'domain' => $store->domain,
                'description' => $store->description,
                'is_active' => $store->is_active,
                'template' => in_array($store->template, Store::TEMPLATE_KEYS, true)
                    ? $store->template
                    : Store::TEMPLATE_DEFAULT,
            ],
            'templates' => Store::availableTemplates(),
        ]);
    }

    public function update(UpdateStoreTemplateRequest $request, Store $store): RedirectResponse
    {
        $store->update([
            'template' => $request->validated('template'),
        ]);

        return to_route('stores.template.edit', $store)
            ->with('success', 'Template landing page toko berhasil diperbarui.');
    }
}
