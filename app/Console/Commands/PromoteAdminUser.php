<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('admin:promote {email : Email pengguna yang akan dijadikan admin} {--demote : Cabut hak admin pengguna}')]
#[Description('Promosikan pengguna menjadi superadmin platform atau cabut hak adminnya')]
class PromoteAdminUser extends Command
{
    public function handle(): int
    {
        $email = trim((string) $this->argument('email'));

        if ($email === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Email tidak valid.');

            return self::FAILURE;
        }

        $user = User::query()->where('email', $email)->first();

        if (! $user instanceof User) {
            $this->error('Pengguna dengan email '.$email.' tidak ditemukan.');

            return self::FAILURE;
        }

        $demote = (bool) $this->option('demote');
        $role = $demote ? User::ROLE_USER : User::ROLE_ADMIN;

        $user->forceFill(['role' => $role])->save();

        $this->info($demote
            ? 'Hak admin dicabut dari '.$user->email.'.'
            : 'Pengguna '.$user->email.' sekarang adalah superadmin platform.');

        return self::SUCCESS;
    }
}
