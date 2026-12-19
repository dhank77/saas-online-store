<?php

namespace App\Http\Requests;

use App\Models\Order;
use App\Support\PhoneNumber;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class CheckoutRequest extends FormRequest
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
        return [
            'buyer_name' => ['required', 'string', 'max:100'],
            'buyer_phone' => ['required', 'string', 'max:20', 'regex:/^\+?[0-9][0-9\s\-]{6,18}$/'],
            'buyer_address' => ['required', 'string', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:500'],
            'payment_method' => ['required', 'string', Rule::in([Order::PAYMENT_MANUAL_TRANSFER, Order::PAYMENT_GATEWAY])],
        ];
    }

    /**
     * @return array<int, callable(Validator): void>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($validator->errors()->has('buyer_phone')) {
                    return;
                }

                $length = strlen(PhoneNumber::normalize($this->string('buyer_phone')->toString()));

                if ($length < 8 || $length > 15) {
                    $validator->errors()->add('buyer_phone', 'Nomor HP tidak valid.');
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
            'buyer_name.required' => 'Nama pembeli wajib diisi.',
            'buyer_name.max' => 'Nama pembeli maksimal 100 karakter.',
            'buyer_phone.required' => 'Nomor HP/WhatsApp wajib diisi.',
            'buyer_phone.regex' => 'Format nomor HP tidak valid.',
            'buyer_address.required' => 'Alamat pengiriman wajib diisi.',
            'buyer_address.max' => 'Alamat pengiriman maksimal 1000 karakter.',
            'notes.max' => 'Catatan maksimal 500 karakter.',
            'payment_method.required' => 'Pilih metode pembayaran.',
            'payment_method.in' => 'Metode pembayaran tidak valid.',
        ];
    }
}
