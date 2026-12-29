import { usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

type Props = {
    storeName?: string;
    storeSlug?: string;
};

/**
 * "Continue with Google" button. Rendered only when Google OAuth is
 * configured (GOOGLE_CLIENT_ID set); the shared `googleEnabled` prop
 * comes from HandleInertiaRequests.
 */
export default function GoogleButton({ storeName, storeSlug }: Props) {
    const { googleEnabled } = usePage<{ googleEnabled?: boolean }>().props;

    if (!googleEnabled) {
        return null;
    }

    const params = new URLSearchParams();
    if (storeName?.trim()) {
        params.set('store_name', storeName.trim());
    }
    if (storeSlug?.trim()) {
        params.set('store_slug', storeSlug.trim());
    }
    const query = params.toString();
    const href = query ? `/auth/google?${query}` : '/auth/google';

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                atau
            </div>
            <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full"
                data-test="google-login-button"
            >
                <a href={href}>
                    <span className="font-extrabold">G</span>
                    Lanjutkan dengan Google
                </a>
            </Button>
        </div>
    );
}
