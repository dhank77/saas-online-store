<?php

namespace App\Http\Requests;

use App\Models\Store;
use Illuminate\Foundation\Http\FormRequest;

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
        return [
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
