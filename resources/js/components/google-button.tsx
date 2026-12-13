import { usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

/**
 * "Continue with Google" button. Rendered only when Google OAuth is
 * configured (GOOGLE_CLIENT_ID set); the shared `googleEnabled` prop
 * comes from HandleInertiaRequests.
 */
export default function GoogleButton() {
    const { googleEnabled } = usePage<{ googleEnabled?: boolean }>().props;

    if (!googleEnabled) {
        return null;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="relative text-center text-sm">
                <span className="relative z-10 bg-background px-2 text-muted-foreground">atau</span>
                <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
            </div>
            <Button asChild variant="outline" className="w-full" data-test="google-login-button">
                <a href="/auth/google">
                    <span className="font-bold text-[#4285F4]">G</span>
                    Lanjutkan dengan Google
                </a>
            </Button>
        </div>
    );
}
