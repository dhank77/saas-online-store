<?php

namespace App\Http\Requests;

use App\Models\Store;
use App\Services\StoreProvisioner;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        $store = $this->route('store');

        if ($store instanceof Store) {
            return $this->user()?->can('update', $store) ?? false;
        }

        return $this->user()?->can('create', Store::class) ?? false;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $store = $this->route('store');

        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'min:3',
                'max:30',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                'not_in:'.implode(',', StoreProvisioner::RESERVED_SLUGS),
                Rule::unique('stores', 'slug')->ignore($store instanceof Store ? $store->id : null),
            ],
            'description' => ['nullable', 'string', 'max:2000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
