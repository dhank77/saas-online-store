import { Form, Head } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import GoogleButton from '@/components/google-button';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useRecaptchaToken } from '@/hooks/use-recaptcha';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const recaptchaToken = useRecaptchaToken('login');

    return (
        <>
            <Head title="Masuk ke Akun" />

            {status && (
                <div className="rounded-lg border-2 border-dashed border-[#1B4FD8]/40 bg-[#1B4FD8]/10 px-3.5 py-2.5 text-center text-sm font-semibold text-[#1B4FD8] dark:text-[#8FB0FF]">
                    {status}
                </div>
            )}

            <PasskeyVerify />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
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
                        <div className="grid gap-4">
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
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="nama@usahaanda.com"
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between gap-2">
                                    <Label
                                        htmlFor="password"
                                        className="text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]"
                                    >
                                        Kata Sandi
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="text-xs font-semibold text-[#1B4FD8] decoration-[#1B4FD8]/40 hover:text-[#1540B0] dark:text-[#7AA3FF]"
                                            tabIndex={5}
                                        >
                                            Lupa kata sandi?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Masukkan kata sandi"
                                    className="h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center gap-2.5 pt-0.5">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-2 border-[#1A1815]/30 data-[state=checked]:border-[#1B4FD8] data-[state=checked]:bg-[#1B4FD8] dark:border-[#F5EFE2]/30"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="text-sm font-medium text-[#4A443C] dark:text-[#C5BEB2]"
                                >
                                    Ingat saya di perangkat ini
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-11 w-full rounded-lg bg-[#D13B24] font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210] dark:hover:bg-[#EF6852]"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Masuk ke Dashboard
                                <ArrowRight className="size-4" />
                            </Button>
                            <InputError message={errors.recaptcha_token} />
                        </div>

                        <div className="border-t-2 border-dashed border-[#1A1815]/15 pt-4 text-center text-sm text-[#544D44] dark:border-[#F5EFE2]/15 dark:text-[#B4ACA0]">
                            Belum punya akun?{' '}
                            <TextLink
                                href={register()}
                                tabIndex={6}
                                className="font-bold text-[#D13B24] decoration-[#D13B24]/40 hover:text-[#B8301B] dark:text-[#F0715B]"
                            >
                                Buat toko gratis
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            <GoogleButton />
        </>
    );
}

Login.layout = {
    title: 'Masuk ke akun Anda',
    description:
        'Kelola etalase, produk, dan stok toko Anda langsung dari dashboard.',
};
