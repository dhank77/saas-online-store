<?php

namespace App\Services;

use App\Exceptions\InvalidPaymentProofException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Encoders\JpegEncoder;
use Intervention\Image\ImageManager;

/**
 * Stores transfer proof images on the tenant-scoped private local disk.
 * Every upload is re-encoded to JPEG, stripping EXIF and any non-image
 * payload, and the tenant's proof quota is enforced before writing.
 */
class PaymentProofService
{
    public const MAX_DIMENSION = 1600;

    public const MAX_SOURCE_DIMENSION = 4096;

    public const JPEG_QUALITY = 80;

    public const PATH_PATTERN = '#^payment-proofs/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$#';

    /**
     * @throws InvalidPaymentProofException
     */
    public function store(UploadedFile $file, ?string $replacingPath = null): string
    {
        $dimensions = @getimagesize($file->getPathname());

        if (
            $dimensions === false
            || $dimensions[0] < 1
            || $dimensions[1] < 1
            || $dimensions[0] > self::MAX_SOURCE_DIMENSION
            || $dimensions[1] > self::MAX_SOURCE_DIMENSION
        ) {
            throw InvalidPaymentProofException::unreadable();
        }

        try {
            $image = new ImageManager(new Driver)->decodePath($file->getPathname());
            $encoded = $image
                ->orient()
                ->scaleDown(self::MAX_DIMENSION, self::MAX_DIMENSION)
                ->encode(new JpegEncoder(quality: self::JPEG_QUALITY, strip: true));
        } catch (\Throwable) {
            throw InvalidPaymentProofException::unreadable();
        }

        $contents = (string) $encoded;
        $quotaBytes = $this->quotaBytes();

        if ($this->usedBytes($replacingPath) + strlen($contents) > $quotaBytes) {
            throw InvalidPaymentProofException::quotaExceeded($quotaBytes);
        }

        $path = 'payment-proofs/'.Str::uuid()->toString().'.jpg';

        if (! Storage::disk('local')->put($path, $contents)) {
            throw new InvalidPaymentProofException('Bukti transfer gagal disimpan. Coba lagi.');
        }

        return $path;
    }

    public function absolutePath(?string $path): ?string
    {
        if ($path === null || ! $this->isValidPath($path)) {
            return null;
        }

        $disk = Storage::disk('local');

        return $disk->exists($path) ? $disk->path($path) : null;
    }

    public function delete(?string $path): void
    {
        if ($path === null || ! $this->isValidPath($path)) {
            return;
        }

        Storage::disk('local')->delete($path);
    }

    public function isValidPath(string $path): bool
    {
        return preg_match(self::PATH_PATTERN, $path) === 1;
    }

    protected function quotaBytes(): int
    {
        return max(1, (int) config('orders.proof_storage_quota_bytes', 50 * 1024 * 1024));
    }

    protected function usedBytes(?string $replacingPath = null): int
    {
        $disk = Storage::disk('local');

        if (! $disk->exists('payment-proofs')) {
            return 0;
        }

        $used = 0;

        foreach ($disk->files('payment-proofs') as $path) {
            if ($replacingPath !== null && $path === $replacingPath) {
                continue;
            }

            $used += (int) $disk->size($path);
        }

        return $used;
    }
}
