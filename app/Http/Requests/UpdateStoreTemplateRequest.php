<?php

namespace App\Http\Requests;

use App\Models\Store;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStoreTemplateRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Store|null $store */
        $store = $this->route('store');

        return $store !== null && ($this->user()?->can('update', $store) ?? false);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'template' => ['required', 'string', Rule::in(Store::TEMPLATE_KEYS)],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'template.required' => 'Pilih salah satu template terlebih dahulu.',
            'template.in' => 'Template yang dipilih tidak valid.',
        ];
    }
}
