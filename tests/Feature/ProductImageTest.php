<?php

use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Services\ProductImageService;
use App\Services\StoreProvisioner;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config([
        'cache.default' => 'database',
        'tenancy.cache.stores' => ['database'],
    ]);
});

afterEach(function () {
    StoreProvisioner::endTenancyIfInitialized();

    foreach (Store::whereNotNull('tenant_id')->get() as $store) {
        app(StoreProvisioner::class)->deprovision($store);
        $store->delete();
    }
});

function catalogStore(User $owner, array $attributes = []): Store
{
    $store = Store::factory()->for($owner)->create($attributes);
    app(StoreProvisioner::class)->provision($store);

    return $store->fresh();
}

function withinCatalog(Store $store, Closure $callback): mixed
{
    return app(StoreProvisioner::class)->withTenant($store, $callback);
}

test('owner can upload a product photo that is compressed and stored per tenant', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-1a']);

    $upload = UploadedFile::fake()->image('foto.jpg', 2400, 1600);

    $this->actingAs($owner)
        ->post(route('products.store', $store), [
            'name' => 'Kopi Susu',
            'price' => 25000,
            'stock' => 10,
            'image' => $upload,
        ])
        ->assertRedirect(route('products.index', $store))
        ->assertSessionHasNoErrors();

    $product = withinCatalog($store, fn () => Product::firstOrFail());

    expect($product->image_path)->toMatch(ProductImageService::PATH_PATTERN)
        ->and($product->image_path)->toStartWith('products/');

    withinCatalog($store, function () use ($product): void {
        $disk = Storage::disk('local');

        expect($disk->exists($product->image_path))->toBeTrue();

        $info = getimagesize($disk->path($product->image_path));
        expect($info)->not->toBeFalse()
            ->and($info[0])->toBe(1200)
            ->and($info[1])->toBe(800)
            ->and($info[2])->toBe(IMAGETYPE_JPEG);
    });

    $this->actingAs($owner)
        ->get(route('products.edit', [$store, $product]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('products/edit')
            ->where('product.image_url', fn (string $url) => str_contains($url, '/stores/'.$store->slug.'/products/media/'))
        );
});

test('tenant photo is served publicly with safe headers and hidden when product is inactive', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-2a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Teh Manis',
        'price' => 5000,
        'stock' => 2,
        'image' => UploadedFile::fake()->image('teh.png', 400, 300),
    ])->assertSessionHasNoErrors();

    $product = withinCatalog($store, fn () => Product::firstOrFail());
    $filename = basename($product->image_path);

    $this->get('http://'.$store->domain.'/media/products/'.$filename)
        ->assertOk()
        ->assertHeader('Content-Type', 'image/jpeg')
        ->assertHeader('X-Content-Type-Options', 'nosniff');

    $this->get('http://'.$store->domain.'/')
        ->assertInertia(fn (Assert $page) => $page
            ->where('products.data.0.image_url', '/media/products/'.$filename)
        );

    withinCatalog($store, fn () => $product->update(['is_active' => false]));

    $this->get('http://'.$store->domain.'/media/products/'.$filename)->assertNotFound();
});

test('replacing or deleting a product removes the old photo file', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-3a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Produk Foto',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('lama.jpg', 300, 300),
    ])->assertSessionHasNoErrors();

    $product = withinCatalog($store, fn () => Product::firstOrFail());
    $oldPath = $product->image_path;

    // Mimic a browser multipart update (POST + _method=PUT).
    $this->actingAs($owner)->post(route('products.update', [$store, $product]), [
        '_method' => 'PUT',
        'name' => 'Produk Foto',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('baru.jpg', 500, 400),
    ])->assertRedirect(route('products.index', $store))
        ->assertSessionHasNoErrors();

    $updated = withinCatalog($store, fn () => Product::firstOrFail());
    expect($updated->image_path)->not->toBe($oldPath);

    withinCatalog($store, function () use ($oldPath, $updated): void {
        $disk = Storage::disk('local');
        expect($disk->exists($oldPath))->toBeFalse()
            ->and($disk->exists($updated->image_path))->toBeTrue();
    });

    $newPath = $updated->image_path;

    $this->actingAs($owner)
        ->delete(route('products.destroy', [$store, $updated]))
        ->assertRedirect(route('products.index', $store));

    withinCatalog($store, function () use ($newPath): void {
        expect(Storage::disk('local')->exists($newPath))->toBeFalse();
    });
});

test('invalid photo uploads are rejected and store no files', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-4a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Script',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->createWithContent('evil.jpg', '<?php echo "x"; ?>'),
    ])->assertSessionHasErrors('image');

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Terlalu Besar',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('besar.jpg', 5000, 100),
    ])->assertSessionHasErrors('image');

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Bukan Gambar',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->create('dokumen.pdf', 100, 'application/pdf'),
    ])->assertSessionHasErrors('image');

    expect(withinCatalog($store, fn () => Product::count()))->toBe(0);

    withinCatalog($store, function (): void {
        expect(Storage::disk('local')->files('products'))->toBe([]);
    });
});

test('photos cannot be read across tenant boundaries', function () {
    $ownerA = User::factory()->create();
    $ownerB = User::factory()->create();
    $storeA = catalogStore($ownerA, ['slug' => 'toko-foto-5a']);
    $storeB = catalogStore($ownerB, ['slug' => 'toko-foto-5b']);

    $this->actingAs($ownerA)->post(route('products.store', $storeA), [
        'name' => 'Rahasia A',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('a.jpg', 300, 300),
    ])->assertSessionHasNoErrors();

    $productA = withinCatalog($storeA, fn () => Product::firstOrFail());
    $filename = basename($productA->image_path);

    // Tenant B's subdomain only resolves from tenant B's storage root.
    $this->get('http://'.$storeB->domain.'/media/products/'.$filename)->assertNotFound();
    StoreProvisioner::endTenancyIfInitialized();

    // Central dashboard media route requires ownership of the store.
    $adminMediaUrl = route('products.media', ['store' => $storeA, 'filename' => $filename]);
    $this->actingAs($ownerB)->get($adminMediaUrl)->assertForbidden();
    StoreProvisioner::endTenancyIfInitialized();
    $this->actingAs($ownerA)->get($adminMediaUrl)
        ->assertOk()
        ->assertHeader('Content-Type', 'image/jpeg');
    StoreProvisioner::endTenancyIfInitialized();

    // Traversal / malformed filenames never resolve to a file.
    $this->get('http://'.$storeA->domain.'/media/products/..%2F..%2F.env')->assertNotFound();
    StoreProvisioner::endTenancyIfInitialized();
    $this->get('http://'.$storeA->domain.'/media/products/not-a-real-file.jpg')->assertNotFound();
    StoreProvisioner::endTenancyIfInitialized();
});

test('old subdomain serves photos only during the 30-day redirect window', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-7a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Foto Lama',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('foto.jpg', 300, 300),
    ])->assertSessionHasNoErrors();

    StoreProvisioner::endTenancyIfInitialized();
    $product = withinCatalog($store, fn () => Product::firstOrFail());
    $filename = basename($product->image_path);

    StoreProvisioner::endTenancyIfInitialized();
    $store->update(['slug' => 'toko-foto-7b']);
    app(StoreProvisioner::class)->changeDomain($store->fresh(), 'toko-foto-7b');

    $this->get('http://toko-foto-7a.saas-toko-online.test/media/products/'.$filename)
        ->assertRedirect('https://toko-foto-7b.saas-toko-online.test/media/products/'.$filename);

    StoreProvisioner::endTenancyIfInitialized();
    DB::table('domains')
        ->where('domain', 'like', 'toko-foto-7a.%')
        ->update(['created_at' => now()->subDays(31)]);

    $this->get('http://toko-foto-7a.saas-toko-online.test/media/products/'.$filename)
        ->assertNotFound();
});

test('product photo storage is capped per tenant', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-8a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Foto Pertama',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('pertama.jpg', 300, 300),
    ])->assertSessionHasNoErrors();

    $first = withinCatalog($store, fn () => Product::firstOrFail());

    config(['products.image_storage_quota_bytes' => 1]);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Foto Kedua',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('kedua.jpg', 300, 300),
    ])->assertSessionHasErrors('image');

    expect(withinCatalog($store, fn () => Product::count()))->toBe(1);

    withinCatalog($store, function () use ($first): void {
        $files = Storage::disk('local')->files('products');

        expect($files)->toHaveCount(1)
            ->and($files[0])->toBe($first->image_path);
    });
});

test('deleting a store removes its tenant storage directory', function () {
    $owner = User::factory()->create();
    $store = catalogStore($owner, ['slug' => 'toko-foto-6a']);

    $this->actingAs($owner)->post(route('products.store', $store), [
        'name' => 'Foto',
        'price' => 1000,
        'stock' => 1,
        'image' => UploadedFile::fake()->image('foto.jpg', 300, 300),
    ])->assertSessionHasNoErrors();

    $product = withinCatalog($store, fn () => Product::firstOrFail());
    $absolutePath = withinCatalog($store, fn () => Storage::disk('local')->path($product->image_path));
    $tenantStorage = dirname(dirname(dirname($absolutePath)));

    expect(is_file($absolutePath))->toBeTrue();

    StoreProvisioner::endTenancyIfInitialized();
    app(StoreProvisioner::class)->deprovision($store);
    $store->delete();

    expect(is_dir($tenantStorage))->toBeFalse();
});
