<?php

use App\Models\Store;
use App\Models\User;
use App\Services\RecaptchaService;
use Illuminate\Support\Facades\Http;

beforeEach(function () {
    config([
        'services.recaptcha.secret_key' => 'test-secret',
        'services.recaptcha.site_key' => 'test-site-key',
        'services.recaptcha.min_score' => 0.5,
    ]);
});

function fakeSiteverify(array $payload, int $status = 200): void
{
    Http::fake([
        'www.google.com/recaptcha/api/siteverify*' => Http::response($payload, $status),
    ]);
}

test('login passes recaptcha with a valid high-score token', function () {
    User::factory()->create(['email' => 'ada@example.com']);
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'login']);

    $this->post(route('login.store'), [
        'email' => 'ada@example.com',
        'password' => 'password-salah',
        'recaptcha_token' => 'valid-token',
    ])->assertSessionHasErrors('email')
        ->assertSessionDoesntHaveErrors('recaptcha_token');
});

test('login without a recaptcha token is rejected', function () {
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'login']);

    $this->post(route('login.store'), [
        'email' => 'ada@example.com',
        'password' => 'password-salah',
    ])->assertSessionHasErrors('recaptcha_token');
});

test('login with a low score token is rejected', function () {
    fakeSiteverify(['success' => true, 'score' => 0.1, 'action' => 'login']);

    $this->post(route('login.store'), [
        'email' => 'ada@example.com',
        'password' => 'password-salah',
        'recaptcha_token' => 'bot-token',
    ])->assertSessionHasErrors('recaptcha_token');
});

test('login fails closed when siteverify returns an error status', function () {
    fakeSiteverify(['success' => false], 500);

    $this->post(route('login.store'), [
        'email' => 'ada@example.com',
        'password' => 'password-salah',
        'recaptcha_token' => 'token',
    ])->assertSessionHasErrors('recaptcha_token');
});

test('login fails closed when siteverify cannot be reached', function () {
    Http::fake([
        'www.google.com/recaptcha/api/siteverify*' => Http::failedConnection(),
    ]);

    $this->post(route('login.store'), [
        'email' => 'ada@example.com',
        'password' => 'password-salah',
        'recaptcha_token' => 'token',
    ])->assertSessionHasErrors('recaptcha_token');
});

test('register with a valid token creates the user', function () {
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'register']);

    $this->post(route('register.store'), [
        'name' => 'Pengguna Baru',
        'email' => 'baru@example.com',
        'password' => 'Password123!',
        'password_confirmation' => 'Password123!',
        'recaptcha_token' => 'valid-token',
    ])->assertRedirect(route('dashboard'));

    $this->assertDatabaseHas('users', ['email' => 'baru@example.com']);
});

test('register without a recaptcha token is rejected', function () {
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'register']);

    $this->post(route('register.store'), [
        'name' => 'Pengguna Baru',
        'email' => 'baru@example.com',
        'password' => 'Password123!',
        'password_confirmation' => 'Password123!',
    ])->assertSessionHasErrors('recaptcha_token');

    $this->assertDatabaseMissing('users', ['email' => 'baru@example.com']);
});

test('forgot password with a valid token responds generically for unknown emails', function () {
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'forgot_password']);

    $this->post(route('password.email'), [
        'email' => 'tidakada@example.com',
        'recaptcha_token' => 'valid-token',
    ])->assertSessionHas('status');
});

test('forgot password throttled response is also generic for existing emails', function () {
    User::factory()->create(['email' => 'ada@example.com']);
    fakeSiteverify(['success' => true, 'score' => 0.9, 'action' => 'forgot_password']);

    $this->post(route('password.email'), [
        'email' => 'ada@example.com',
        'recaptcha_token' => 'valid-token',
    ])->assertSessionHas('status');

    // Second request within the broker throttle window would normally
    // reveal the account exists; the response must stay generic.
    $this->post(route('password.email'), [
        'email' => 'ada@example.com',
        'recaptcha_token' => 'valid-token',
    ])->assertSessionHas('status')
        ->assertSessionDoesntHaveErrors('email');
});

test('recaptcha service skips verification locally when unconfigured but fails closed in production', function () {
    config(['services.recaptcha.secret_key' => '']);

    expect(app(RecaptchaService::class)->verify(null, 'login'))->toBeTrue();

    app()->instance('env', 'production');
    config(['app.env' => 'production']);

    expect(app(RecaptchaService::class)->verify('token', 'login'))->toBeFalse();
});

test('subdomain availability reports available, reserved, taken, and invalid slugs', function () {
    $user = User::factory()->create();
    Store::factory()->for($user)->create(['slug' => 'sudah-dipakai']);

    $this->actingAs($user)->getJson(route('subdomain.availability', ['slug' => 'bebas-baru']))
        ->assertOk()->assertJson(['available' => true, 'reason' => 'available']);

    $this->actingAs($user)->getJson(route('subdomain.availability', ['slug' => 'admin']))
        ->assertOk()->assertJson(['available' => false, 'reason' => 'reserved']);

    $this->actingAs($user)->getJson(route('subdomain.availability', ['slug' => 'sudah-dipakai']))
        ->assertOk()->assertJson(['available' => false, 'reason' => 'taken']);

    $this->actingAs($user)->getJson(route('subdomain.availability', ['slug' => 'Tidak Valid!']))
        ->assertOk()->assertJson(['available' => false, 'reason' => 'invalid']);
});

test('guests cannot check subdomain availability', function () {
    $this->getJson(route('subdomain.availability', ['slug' => 'bebas-baru']))
        ->assertUnauthorized();
});
