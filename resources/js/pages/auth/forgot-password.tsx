// Components
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRecaptchaToken } from '@/hooks/use-recaptcha';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    const recaptchaToken = useRecaptchaToken('forgot_password');

    return (
        <>
            <Head title="Lupa kata sandi" />

            {status && (
                <div className="rounded-lg bg-success-soft px-4 py-3 text-sm font-medium text-success">
                    {status}
                </div>
            )}

            <div className="space-y-6">
                <Form {...email.form()}>
                    {({ processing, errors }) => (
                        <>
                            <input
                                type="hidden"
                                name="recaptcha_token"
                                value={recaptchaToken}
                                readOnly
                            />
                            <div className="grid gap-2">
                                <Label htmlFor="email">Alamat email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="off"
                                    autoFocus
                                    placeholder="nama@usahaanda.com"
                                />

                                <InputError message={errors.email} />
                                <InputError message={errors.recaptcha_token} />
                            </div>

                            <div className="my-6 flex items-center justify-start">
                                <Button
                                    size="lg"
                                    className="w-full"
                                    disabled={processing}
                                    data-test="email-password-reset-link-button"
                                >
                                    {processing && (
                                        <LoaderCircle className="h-4 w-4 animate-spin" />
                                    )}
                                    Kirim link atur ulang
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                <div className="space-x-1 text-center text-sm text-muted-foreground">
                    <span>Sudah ingat?</span>
                    <TextLink href={login()}>Masuk</TextLink>
                </div>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Lupa kata sandi?',
    description:
        'Tulis email Anda, kami kirim link untuk membuat kata sandi baru.',
};
