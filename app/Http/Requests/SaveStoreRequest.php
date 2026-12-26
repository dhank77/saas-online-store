<?php

namespace App\Http\Requests;

use App\Models\Store;
use App\Services\CustomDomainService;
use App\Services\StoreProvisioner;
use Closure;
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

    protected function prepareForValidation(): void
    {
        $customDomain = $this->input('custom_domain');

        if (is_string($customDomain)) {
            $normalized = CustomDomainService::normalizeInput($customDomain);
            $this->merge(['custom_domain' => $normalized !== '' ? $normalized : null]);
        }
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
            'custom_domain' => [
                'nullable',
                'string',
                'max:255',
                'regex:/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/',
                function (string $attribute, mixed $value, Closure $fail): void {
                    if (is_string($value) && $value !== '' && app(CustomDomainService::class)->isForbiddenCustomDomain($value)) {
                        $fail('Domain ini dilindungi oleh platform dan tidak dapat dipakai sebagai domain kustom.');
                    }
                },
            ],
            'description' => ['nullable', 'string', 'max:2000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:1000'],
            'shipping_mode' => ['sometimes', 'string', 'in:flat,per_kg'],
            'shipping_flat_cost' => ['sometimes', 'integer', 'min:0', 'max:1000000000'],
            'shipping_per_kg_cost' => ['sometimes', 'integer', 'min:0', 'max:1000000000'],
            'bank_name' => ['nullable', 'string', 'max:100'],
            'bank_account_number' => ['nullable', 'string', 'max:64'],
            'bank_account_name' => ['nullable', 'string', 'max:100'],
            'payment_instructions' => ['nullable', 'string', 'max:2000'],
            'payment_gateway_url' => ['nullable', 'string', 'url:http,https', 'max:2048'],
            'whatsapp_template' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
