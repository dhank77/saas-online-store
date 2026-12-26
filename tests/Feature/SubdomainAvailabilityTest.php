<?php

use App\Models\User;

test('custom domain availability endpoint rejects invalid format', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('http://saas-toko-online.test/subdomain-availability?domain=bukan-domain')
        ->assertOk()
        ->assertJson([
            'available' => false,
            'reason' => 'invalid',
        ]);
});

test('custom domain availability endpoint reports an available domain', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('http://saas-toko-online.test/subdomain-availability?domain=toko.kedai.jabardigital.id')
        ->assertOk()
        ->assertJson([
            'available' => true,
            'reason' => 'available',
            'message' => 'Domain tersedia: toko.kedai.jabardigital.id',
        ]);
});

test('custom domain availability endpoint rejects central platform domain', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get('http://saas-toko-online.test/subdomain-availability?domain=saas-toko-online.test')
        ->assertOk()
        ->assertJson([
            'available' => false,
            'reason' => 'reserved',
        ]);
});
