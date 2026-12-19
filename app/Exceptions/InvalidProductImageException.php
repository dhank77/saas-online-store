<?php

namespace App\Exceptions;

use RuntimeException;

class InvalidProductImageException extends RuntimeException
{
    public static function unreadable(): self
    {
        return new self('Foto tidak dapat diproses. Coba unggah foto lain.');
    }

    public static function quotaExceeded(int $maxBytes): self
    {
        $megabytes = max(1, (int) round($maxBytes / 1024 / 1024));

        return new self("Kuota penyimpanan foto toko (maksimal {$megabytes} MB) sudah penuh. Hapus beberapa foto produk untuk mengosongkan ruang.");
    }
}
