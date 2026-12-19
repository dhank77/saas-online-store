<?php

namespace App\Services;

use App\Exceptions\InvalidProductImageException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Encoders\JpegEncoder;
use Intervention\Image\ImageManager;

/**
 * Stores product photos on the tenant-scoped private local disk.
 *
 * The tenancy FilesystemTenancyBootstrapper points the "local" disk at the
 * current tenant's storage directory, so paths written here are physically
 * separated per tenant and never publicly reachable by URL.
 */
class ProductImageService
{
    public const MAX_DIMENSION = 1200;

    public const JPEG_QUALITY = 80;

    public const PATH_PATTERN = '#^products/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$#';

    public const FILENAME_PATTERN = '#^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$#';

    /**
     * Re-encode an uploaded photo to a compressed JPEG (strips EXIF and any
     * non-image payload) and return its tenant-relative path.
     *
     * @throws InvalidProductImageException when PHP cannot decode the upload or
     *                                      the tenant photo quota is full
     */
    public function store(UploadedFile $file, ?string $replacingPath = null): string
    {
        try {
            $image = new ImageManager(new Driver)->decodePath($file->getPathname());
            $encoded = $image
                ->orient()
                ->scaleDown(self::MAX_DIMENSION, self::MAX_DIMENSION)
                ->encode(new JpegEncoder(quality: self::JPEG_QUALITY, strip: true));
        } catch (\Throwable) {
            throw InvalidProductImageException::unreadable();
        }

        $contents = (string) $encoded;
        $quotaBytes = $this->quotaBytes();

        if ($this->usedBytes($replacingPath) + strlen($contents) > $quotaBytes) {
            throw InvalidProductImageException::quotaExceeded($quotaBytes);
        }

        $path = 'products/'.Str::uuid()->toString().'.jpg';

        if (! Storage::disk('local')->put($path, $contents)) {
            throw new InvalidProductImageException('Foto gagal disimpan. Coba lagi.');
        }

        return $path;
    }

    protected function quotaBytes(): int
    {
        return max(1, (int) config('products.image_storage_quota_bytes', 100 * 1024 * 1024));
    }

    /**
     * Total bytes of photos currently stored for this tenant, excluding the
     * file that will be replaced by the new upload.
     */
    protected function usedBytes(?string $replacingPath = null): int
    {
        $disk = Storage::disk('local');

        if (! $disk->exists('products')) {
            return 0;
        }

        $used = 0;

        foreach ($disk->files('products') as $path) {
            if ($replacingPath !== null && $path === $replacingPath) {
                continue;
            }

            $used += (int) $disk->size($path);
        }

        return $used;
    }

    /**
     * Delete a tenant-scoped image path. Refuses anything outside the
     * generated products/{uuid}.jpg format.
     */
    public function delete(?string $path): void
    {
        if ($path === null || ! $this->isValidPath($path)) {
            return;
        }

        Storage::disk('local')->delete($path);
    }

    /**
     * Resolve the absolute path of a tenant-scoped stored image.
     */
    public function absolutePath(string $filename): ?string
    {
        if (! $this->isValidFilename($filename)) {
            return null;
        }

        $path = 'products/'.$filename;
        $disk = Storage::disk('local');

        return $disk->exists($path) ? $disk->path($path) : null;
    }

    public function isValidPath(string $path): bool
    {
        return preg_match(self::PATH_PATTERN, $path) === 1;
    }

    public function isValidFilename(string $filename): bool
    {
        return preg_match(self::FILENAME_PATTERN, $filename) === 1;
    }
}
