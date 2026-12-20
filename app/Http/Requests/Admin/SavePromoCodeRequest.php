<?php

namespace App\Http\Requests\Admin;

use App\Models\PromoCode;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class SavePromoCodeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() === true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'code' => strtoupper(trim((string) $this->input('code'))),
            'is_active' => $this->boolean('is_active', true),
        ]);
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'code' => ['required', 'string', 'max:32', 'regex:/^[A-Z0-9_-]+$/', Rule::unique('promo_codes', 'code')],
            'description' => ['nullable', 'string', 'max:255'],
            'discount_type' => ['required', Rule::in([PromoCode::TYPE_PERCENTAGE, PromoCode::TYPE_FIXED])],
            'discount_value' => ['required', 'integer', 'min:1', 'max:100000000'],
            'max_redemptions' => ['nullable', 'integer', 'min:1', 'max:1000000'],
            'starts_at' => ['nullable', 'date'],
            'expires_at' => ['nullable', 'date', 'after:starts_at'],
        ];
    }

    /**
     * @return array<int, callable>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($this->input('discount_type') === PromoCode::TYPE_PERCENTAGE
                    && is_numeric($this->input('discount_value'))
                    && (int) $this->input('discount_value') > 100) {
                    $validator->errors()->add('discount_value', 'Persentase diskon maksimal 100%.');
                }
            },
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'code.required' => 'Kode promo wajib diisi.',
            'code.regex' => 'Kode promo hanya boleh berisi huruf, angka, tanda hubung, dan garis bawah.',
            'code.unique' => 'Kode promo sudah digunakan.',
            'discount_type.required' => 'Jenis diskon wajib dipilih.',
            'discount_type.in' => 'Jenis diskon tidak valid.',
            'discount_value.required' => 'Nilai diskon wajib diisi.',
            'discount_value.min' => 'Nilai diskon minimal 1.',
            'expires_at.after' => 'Tanggal kedaluwarsa harus setelah tanggal mulai.',
        ];
    }
}
