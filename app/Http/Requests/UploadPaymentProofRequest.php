<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UploadPaymentProofRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $maxKilobytes = max(1, (int) config('orders.proof_max_kilobytes', 5120));

        return [
            'proof' => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'extensions:jpg,jpeg,png,webp',
                'dimensions:max_width=4096,max_height=4096',
                'max:'.$maxKilobytes,
            ],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'proof.required' => 'Pilih file bukti transfer.',
            'proof.file' => 'Bukti transfer tidak valid.',
            'proof.image' => 'Bukti transfer harus berupa gambar JPG, PNG, atau WEBP.',
            'proof.mimes' => 'Bukti transfer harus berupa gambar JPG, PNG, atau WEBP.',
            'proof.extensions' => 'Ekstensi file bukti transfer tidak valid.',
            'proof.dimensions' => 'Dimensi gambar bukti transfer maksimal 4096x4096 piksel.',
            'proof.max' => 'Ukuran bukti transfer maksimal 5 MB.',
        ];
    }
}
