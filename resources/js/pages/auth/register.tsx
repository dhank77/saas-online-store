import { Form, Head } from '@inertiajs/react';
import { ArrowRight, Globe, Store } from 'lucide-react';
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

                        {/* Claimed Store / Subdomain Label Section */}
                        <div className="flex flex-col gap-3 rounded-xl border-2 border-dashed border-[#1B4FD8]/45 bg-[#F5EFE2] p-4 dark:border-[#6694FF]/40 dark:bg-[#141210]">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wide text-[#1B4FD8] uppercase dark:text-[#7AA3FF]">
                                    <Store className="size-3.5" />
                                    {hasClaimed
                                        ? 'Link toko siap didaftarkan'
                                        : 'Link toko pertama (opsional)'}
                                </span>
                            </div>

                            <div className="grid gap-3">
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="store_name"
                                        className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                    >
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
                                        className="h-9 rounded-lg border-2 border-[#1A1815]/18 bg-[#FFFDF7] text-sm font-semibold focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#1C1916] dark:focus-visible:border-[#6694FF]"
                                    />
                                    <InputError message={errors.store_name} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="store_slug"
                                        className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                    >
                                        Alamat Subdomain
                                    </Label>
                                    <div className="flex items-center overflow-hidden rounded-lg border-2 border-[#1A1815]/18 bg-[#FFFDF7] focus-within:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#1C1916] dark:focus-within:border-[#6694FF]">
                                        <span className="flex items-center pl-2.5 text-[#1B4FD8] dark:text-[#7AA3FF]">
                                            <Globe className="size-3.5" />
                                        </span>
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
                                            className="h-9 min-w-0 flex-1 bg-transparent px-2 font-mono text-xs font-bold outline-none placeholder:font-normal placeholder:text-[#847C71] dark:placeholder:text-[#968E83]"
                                        />
                                        <span className="shrink-0 border-l border-dashed border-[#1A1815]/20 bg-[#F5EFE2] px-2.5 py-2 font-mono text-[11px] font-medium text-[#544D44] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:text-[#B4ACA0]">
                                            .{centralDomain}
                                        </span>
                                    </div>
                                    <InputError message={errors.store_slug} />
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-4">
                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="name"
                                    className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                >
                                    Nama Lengkap Anda
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Nama pemilik toko"
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="email"
                                    className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                >
                                    Alamat Email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="nama@usahaanda.com"
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="password"
                                    className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                >
                                    Kata Sandi
                                </Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Buat kata sandi"
                                    passwordrules={passwordRules}
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                >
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
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-11 w-full rounded-lg bg-[#D13B24] font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210] dark:hover:bg-[#EF6852]"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                {hasClaimed
                                    ? 'Daftar & Aktifkan Toko'
                                    : 'Buat Akun Gratis'}
                                <ArrowRight className="size-4" />
                            </Button>
                            <InputError message={errors.recaptcha_token} />
                        </div>

                        <div className="border-t-2 border-dashed border-[#1A1815]/15 pt-4 text-center text-sm text-[#544D44] dark:border-[#F5EFE2]/15 dark:text-[#B4ACA0]">
                            Sudah punya akun?{' '}
                            <TextLink
                                href={login()}
                                tabIndex={6}
                                className="font-bold text-[#1B4FD8] decoration-[#1B4FD8]/40 hover:text-[#1540B0] dark:text-[#7AA3FF]"
                            >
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
