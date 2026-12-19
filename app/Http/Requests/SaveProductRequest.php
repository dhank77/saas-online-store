<?php

namespace App\Http\Requests;

use App\Models\Store;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        $store = $this->route('store');

        return $store instanceof Store
            && ($this->user()?->can('update', $store) ?? false);
    }

    /**
     * Runs inside the tenant context initialized by InitializeTenancyFromStore,
     * so the category existence check runs against this tenant's database.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'price' => ['required', 'integer', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'weight_grams' => ['sometimes', 'integer', 'min:1', 'max:1000000'],
            'category_id' => [
                'nullable',
                'integer',
                Rule::exists('categories', 'id'),
            ],
            'image' => [
                'nullable',
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
                'dimensions:max_width=4096,max_height=4096',
            ],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'image.uploaded' => 'Foto gagal diunggah. Pastikan ukuran file maksimal 5MB.',
            'weight_grams.min' => 'Berat produk minimal 1 gram.',
            'weight_grams.max' => 'Berat produk terlalu besar.',
            'weight_grams.integer' => 'Berat produk harus berupa angka bulat (gram).',
            'image.file' => 'Foto harus berupa file gambar.',
            'image.image' => 'Foto harus berupa gambar JPG, PNG, atau WEBP.',
            'image.mimes' => 'Format foto harus JPG, PNG, atau WEBP.',
            'image.max' => 'Ukuran foto maksimal 5MB.',
            'image.dimensions' => 'Dimensi foto maksimal 4096×4096 piksel.',
        ];
    }
}
