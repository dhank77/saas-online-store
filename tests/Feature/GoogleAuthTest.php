<?php

use App\Models\User;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as SocialiteUser;

function fakeGoogleUser(array $overrides = []): SocialiteUser
{
    return SocialiteUser::fake([
        'id' => 'google-123',
        'name' => 'Budi Santoso',
        'email' => 'budi@gmail.com',
        'user' => ['email_verified' => true],
        ...$overrides,
    ]);
}

test('google redirect route redirects to the google driver', function () {
    Socialite::fake('google');

    $this->get(route('google.redirect'))->assertRedirect();
});

test('google callback creates a new verified user and logs them in', function () {
    Socialite::fake('google', fakeGoogleUser());

    $this->get(route('google.callback', ['code' => 'fake-code']))
        ->assertRedirect(route('dashboard'));

    $this->assertAuthenticated();
    $this->assertDatabaseHas('users', [
        'email' => 'budi@gmail.com',
        'google_id' => 'google-123',
    ]);
    expect(User::first()->email_verified_at)->not->toBeNull()
        ->and(User::first()->password)->not->toBe('');
});

test('google callback logs in an existing google user', function () {
    $user = User::factory()->create(['email' => 'budi@gmail.com', 'google_id' => 'google-123']);

    Socialite::fake('google', fakeGoogleUser());

    $this->get(route('google.callback', ['code' => 'fake-code']))
        ->assertRedirect(route('dashboard'));

    $this->assertAuthenticatedAs($user);
    expect(User::count())->toBe(1);
});

test('google callback links a verified google email to an existing account', function () {
    $user = User::factory()->create(['email' => 'budi@gmail.com', 'google_id' => null]);

    Socialite::fake('google', fakeGoogleUser());

    $this->get(route('google.callback', ['code' => 'fake-code']))
        ->assertRedirect(route('dashboard'));

    $this->assertAuthenticatedAs($user);
    expect($user->fresh()->google_id)->toBe('google-123');
});

test('google callback does not link an unverified google email', function () {
    User::factory()->create(['email' => 'budi@gmail.com', 'google_id' => null]);

    Socialite::fake('google', fakeGoogleUser(['user' => ['email_verified' => false]]));

    $this->get(route('google.callback', ['code' => 'fake-code']))
        ->assertRedirect(route('login'))
        ->assertSessionHasErrors('email');

    $this->assertGuest();
    expect(User::first()->google_id)->toBeNull();
});

test('google callback for a two-factor user goes to the challenge instead of logging in', function () {
    $user = User::factory()->withTwoFactor()->create(['email' => 'budi@gmail.com', 'google_id' => 'google-123']);

    Socialite::fake('google', fakeGoogleUser());

    $this->get(route('google.callback', ['code' => 'fake-code']))
        ->assertRedirect(route('two-factor.login'))
        ->assertSessionHas('login.id', $user->id);

    $this->assertGuest();
});
