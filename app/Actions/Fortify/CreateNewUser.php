<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\Store;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    public function __construct(protected StoreProvisioner $provisioner) {}

    /**
     * Validate and create a newly registered user, optionally provisioning a
     * claimed store subdomain from the landing page.
     *
     * @param  array<string, mixed>  $input
     */
    public function create(array $input): User
    {
        StoreProvisioner::endTenancyIfInitialized();

        $rawStoreName = trim((string) ($input['store_name'] ?? ''));
        $rawStoreSlug = strtolower(trim((string) ($input['store_slug'] ?? '')));

        $hasClaimedStore = $rawStoreName !== '' || $rawStoreSlug !== '';

        if ($hasClaimedStore) {
            if ($rawStoreSlug === '' && $rawStoreName !== '') {
                $rawStoreSlug = Str::slug($rawStoreName);
            }

            if ($rawStoreName === '' && $rawStoreSlug !== '') {
                $rawStoreName = Str::headline($rawStoreSlug);
            }
        }

        $dataToValidate = [
            ...$input,
            'store_name' => $hasClaimedStore ? $rawStoreName : null,
            'store_slug' => $hasClaimedStore ? $rawStoreSlug : null,
        ];

        $rules = [
            ...$this->profileRules(),
            'password' => $this->passwordRules(),
            'store_name' => ['nullable', 'string', 'max:255'],
            'store_slug' => $hasClaimedStore
                ? [
                    'required',
                    'string',
                    'min:3',
                    'max:30',
                    'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                    'not_in:'.implode(',', StoreProvisioner::RESERVED_SLUGS),
                    Rule::unique('stores', 'slug'),
                    function (string $attribute, mixed $value, \Closure $fail): void {
                        $domain = strtolower((string) $value).'.'.StoreProvisioner::centralDomain();

                        if (DB::table('domains')->where('domain', $domain)->exists()) {
                            $fail('Subdomain sudah dipakai toko lain.');
                        }
                    },
                ]
                : ['nullable'],
        ];

        Validator::make($dataToValidate, $rules, [
            'store_slug.min' => 'Subdomain minimal 3 karakter.',
            'store_slug.max' => 'Subdomain maksimal 30 karakter.',
            'store_slug.regex' => 'Subdomain hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).',
            'store_slug.not_in' => 'Subdomain ini dilindungi dan tidak bisa dipakai.',
            'store_slug.unique' => 'Subdomain sudah dipakai toko lain.',
        ])->validate();

        if (! $hasClaimedStore) {
            return User::create([
                'name' => $input['name'],
                'email' => $input['email'],
                'password' => $input['password'],
            ]);
        }

        try {
            /** @var array{user: User, store: Store} $created */
            $created = DB::transaction(function () use ($input, $rawStoreName, $rawStoreSlug): array {
                $user = User::create([
                    'name' => $input['name'],
                    'email' => $input['email'],
                    'password' => $input['password'],
                ]);

                $store = $user->stores()->create([
                    'name' => $rawStoreName,
                    'slug' => $rawStoreSlug,
                    'is_active' => true,
                    'subscription_status' => 'trial',
                    'trial_ends_at' => now()->addDays(7),
                ]);

                return ['user' => $user, 'store' => $store];
            });
        } catch (UniqueConstraintViolationException) {
            throw ValidationException::withMessages([
                'store_slug' => 'Subdomain sudah dipakai toko lain. Silakan pilih alamat lain.',
            ]);
        }

        try {
            $this->provisioner->provision($created['store']);
        } catch (\Throwable $e) {
            $created['store']->delete();
            $created['user']->delete();
            report($e);

            throw ValidationException::withMessages([
                'store_slug' => 'Subdomain tidak dapat dibuat saat ini. Coba alamat lain.',
            ]);
        }

        return $created['user'];
    }
}
