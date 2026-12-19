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
            <div className="relative text-center text-xs font-semibold text-[#544D44] dark:text-[#B4ACA0]">
                <span className="relative z-10 bg-[#FFFDF7] px-3 dark:bg-[#1C1916]">
                    atau
                </span>
                <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-[#1A1815]/15 dark:border-[#F5EFE2]/15" />
            </div>
            <Button
                asChild
                variant="outline"
                className="h-10 w-full rounded-lg border-2 border-[#1A1815]/20 bg-transparent font-bold text-[#1A1815] hover:bg-[#F5EFE2] dark:border-[#F5EFE2]/20 dark:text-[#F5EFE2] dark:hover:bg-[#141210]"
                data-test="google-login-button"
            >
                <a href={href}>
                    <span className="font-extrabold text-[#4285F4]">G</span>
                    Lanjutkan dengan Google
                </a>
            </Button>
        </div>
    );
}
