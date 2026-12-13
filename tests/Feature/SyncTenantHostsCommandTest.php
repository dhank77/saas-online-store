<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Stancl\Tenancy\Database\Models\Domain;

beforeEach(function () {
    $this->hostsPath = sys_get_temp_dir().'/tokosaas-hosts-'.uniqid().'.txt';
    File::put($this->hostsPath, "127.0.0.1 localhost\r\n127.0.0.1 saas-toko-online.test\r\n");

    DB::table('tenants')->insert([
        'id' => 'host-test-1',
        'data' => json_encode([]),
        'created_at' => now(),
        'updated_at' => now(),
    ]);
});

afterEach(function () {
    File::delete($this->hostsPath);
});

test('sync-hosts writes tenant domains into a marked block and replaces it on re-run', function () {
    Domain::create(['domain' => 'toko-demo.saas-toko-online.test', 'tenant_id' => 'host-test-1']);
    Domain::create(['domain' => 'kedai-baru.saas-toko-online.test', 'tenant_id' => 'host-test-1']);

    $this->artisan('tenancy:sync-hosts', ['--hosts-file' => $this->hostsPath])
        ->assertSuccessful();

    $contents = File::get($this->hostsPath);
    expect($contents)->toContain('127.0.0.1 toko-demo.saas-toko-online.test')
        ->and($contents)->toContain('127.0.0.1 kedai-baru.saas-toko-online.test')
        ->and($contents)->toContain('saas-toko-online.test')
        ->and(substr_count($contents, 'BEGIN tokosaas tenant hosts'))->toBe(1);

    // Re-run replaces the block instead of duplicating it.
    $this->artisan('tenancy:sync-hosts', ['--hosts-file' => $this->hostsPath])
        ->assertSuccessful();

    $contents = File::get($this->hostsPath);
    expect(substr_count($contents, 'BEGIN tokosaas tenant hosts'))->toBe(1)
        ->and(substr_count($contents, 'toko-demo.saas-toko-online.test'))->toBe(1);
});

test('sync-hosts dry-run does not write the hosts file', function () {
    Domain::create(['domain' => 'toko-demo.saas-toko-online.test', 'tenant_id' => 'host-test-1']);
    $before = File::get($this->hostsPath);

    $this->artisan('tenancy:sync-hosts', ['--hosts-file' => $this->hostsPath, '--dry-run' => true])
        ->assertSuccessful()
        ->expectsOutputToContain('toko-demo.saas-toko-online.test');

    expect(File::get($this->hostsPath))->toBe($before);
});
