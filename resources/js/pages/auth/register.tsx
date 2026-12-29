import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';
import GoogleButton from '@/components/google-button';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useRecaptchaToken } from '@/hooks/use-recaptcha';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
    claimedStoreName?: string;
    claimedStoreSlug?: string;
    centralDomain?: string;
};

function sanitizeSlug(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 30);
}

export default function Register({
    passwordRules,
    claimedStoreName = '',
    claimedStoreSlug = '',
    centralDomain = 'toko.id',
}: Props) {
    const recaptchaToken = useRecaptchaToken('register');
    const initialSlug =
        claimedStoreSlug !== ''
            ? sanitizeSlug(claimedStoreSlug)
            : sanitizeSlug(claimedStoreName);

    const [storeName, setStoreName] = useState(claimedStoreName);
    const [storeSlug, setStoreSlug] = useState(initialSlug);
    const [slugTouched, setSlugTouched] = useState(claimedStoreSlug !== '');

    const hasClaimed = storeName.trim() !== '' || storeSlug.trim() !== '';

    function handleStoreNameChange(value: string) {
        setStoreName(value);
        if (!slugTouched) {
            setStoreSlug(sanitizeSlug(value));
        }
    }

    function handleStoreSlugChange(value: string) {
        setSlugTouched(true);
        setStoreSlug(
            value
                .toLowerCase()
                .replace(/[^a-z0-9-]/g, '')
                .slice(0, 30),
        );
    }

    return (
        <>
            <Head title="Buat Akun & Toko" />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <input
                            type="hidden"
                            name="recaptcha_token"
                            value={recaptchaToken}
                            readOnly
                        />

                        <fieldset className="rounded-lg bg-kain p-4 text-tinta sm:p-5">
                            <legend className="sr-only">Toko pertama</legend>
                            <p className="mb-4 text-base font-bold">
                                {hasClaimed
                                    ? 'Link toko siap didaftarkan'
                                    : 'Toko pertama (boleh diisi nanti)'}
                            </p>

                            <div className="grid gap-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="store_name">
                                        Nama Usaha / Toko
                                    </Label>
                                    <Input
                                        id="store_name"
                                        type="text"
                                        name="store_name"
                                        value={storeName}
                                        onChange={(e) =>
                                            handleStoreNameChange(
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: Dapur Kue Sari"
                                        className="h-11 border-transparent bg-white font-semibold text-tinta placeholder:text-[#625c78] focus-visible:border-biru focus-visible:ring-biru dark:bg-white"
                                    />
                                    <InputError message={errors.store_name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="store_slug">
                                        Alamat Subdomain
                                    </Label>
                                    <div className="flex items-center overflow-hidden rounded-md bg-white focus-within:ring-[3px] focus-within:ring-biru">
                                        <input
                                            id="store_slug"
                                            type="text"
                                            name="store_slug"
                                            value={storeSlug}
                                            onChange={(e) =>
                                                handleStoreSlugChange(
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="dapur-kue-sari"
                                            className="h-11 min-w-0 flex-1 bg-transparent px-3 text-base font-bold outline-none placeholder:font-normal placeholder:text-[#625c78] md:text-sm"
                                        />
                                        <span className="max-w-[55%] shrink-0 truncate pr-3 text-sm font-semibold text-biru">
                                            .{centralDomain}
                                        </span>
                                    </div>
                                    <InputError message={errors.store_slug} />
                                </div>
                            </div>
                        </fieldset>

                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Lengkap Anda</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Nama pemilik toko"
                                    className="h-11"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Alamat Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="nama@usahaanda.com"
                                    className="h-11"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Kata Sandi</Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Buat kata sandi"
                                    passwordrules={passwordRules}
                                    className="h-11"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">
                                    Konfirmasi Kata Sandi
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Ulangi kata sandi"
                                    passwordrules={passwordRules}
                                    className="h-11"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="mt-1 w-full"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                {hasClaimed
                                    ? 'Daftar & Aktifkan Toko'
                                    : 'Buat Akun Gratis'}
                            </Button>
                            <InputError message={errors.recaptcha_token} />
                        </div>

                        <div className="text-center text-sm text-muted-foreground">
                            Sudah punya akun?{' '}
                            <TextLink href={login()} tabIndex={6}>
                                Masuk di sini
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            <GoogleButton storeName={storeName} storeSlug={storeSlug} />
        </>
    );
}

Register.layout = {
    title: 'Buka akun & etalase pertama Anda',
    description:
        'Daftar gratis dan langsung aktifkan link toko pilihan Anda dalam satu langkah.',
};
