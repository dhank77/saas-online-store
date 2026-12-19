<?php

namespace App\Support;

class PhoneNumber
{
    /**
     * Normalize an Indonesian phone number to digits starting with 0.
     */
    public static function normalize(?string $phone): string
    {
        $digits = preg_replace('/\D+/', '', (string) $phone) ?? '';

        if (str_starts_with($digits, '62')) {
            $digits = '0'.substr($digits, 2);
        }

        return $digits;
    }

    /**
     * Convert a normalized local number to the international digits wa.me expects.
     */
    public static function toInternational(?string $phone): string
    {
        $normalized = self::normalize($phone);

        if (str_starts_with($normalized, '0')) {
            return '62'.substr($normalized, 1);
        }

        return $normalized;
    }
}
