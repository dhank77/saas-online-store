<?php

namespace App\Http\Requests\Admin;

use App\Models\Store;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DeleteTenantRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() === true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $store = $this->route('store');
        $slug = $store instanceof Store ? $store->slug : '';

        return [
            'confirmation' => ['required', 'string', Rule::in([$slug])],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'confirmation.required' => 'Ketik slug toko untuk mengonfirmasi penghapusan.',
            'confirmation.in' => 'Konfirmasi tidak cocok dengan slug toko.',
        ];
    }
}
