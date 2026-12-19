<?php

namespace App\Exceptions;

use RuntimeException;

class InvalidPaymentProofException extends RuntimeException
{
    public static function unreadable(): self
    {
        return new self('Bukti transfer tidak dapat diproses. Unggah gambar JPG, PNG, atau WEBP lain.');
    }

    public static function quotaExceeded(int $maxBytes): self
    {
        $megabytes = max(1, (int) round($maxBytes / 1024 / 1024));

        return new self("Kuota penyimpanan bukti transfer toko (maksimal {$megabytes} MB) sudah penuh. Hubungi pemilik toko.");
    }
}
