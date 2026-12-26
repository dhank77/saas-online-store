import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type RecaptchaGlobal = {
    ready: (callback: () => void) => void;
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
    interface Window {
        grecaptcha?: RecaptchaGlobal;
    }
}

let scriptPromise: Promise<void> | null = null;

function loadRecaptchaScript(siteKey: string): Promise<void> {
    if (window.grecaptcha) {
        return Promise.resolve();
    }

    scriptPromise ??= new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => resolve();
        document.head.appendChild(script);
    });

    return scriptPromise;
}

/**
 * Loads reCAPTCHA v3 (when a site key is configured) and keeps a fresh
 * token available for the given action. Tokens expire after ~2 minutes,
 * so we refresh every 60 seconds. Returns '' when reCAPTCHA is not
 * configured locally — the server skips verification in that case
 * (and fails closed in production, where keys must be set).
 */
export function useRecaptchaToken(action: string): string {
    const { recaptchaSiteKey } = usePage<{ recaptchaSiteKey?: string | null }>()
        .props;
    const [token, setToken] = useState('');

    useEffect(() => {
        if (!recaptchaSiteKey) {
            return;
        }

        let cancelled = false;
        let interval: ReturnType<typeof setInterval> | undefined;

        const execute = () => {
            window.grecaptcha
                ?.execute(recaptchaSiteKey, { action })
                .then((freshToken) => {
                    if (!cancelled) {
                        setToken(freshToken);
                    }
                })
                .catch(() => undefined);
        };

        loadRecaptchaScript(recaptchaSiteKey).then(() => {
            if (cancelled || !window.grecaptcha) {
                return;
            }

            window.grecaptcha.ready(execute);
            interval = setInterval(execute, 60_000);
        });

        return () => {
            cancelled = true;
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [action, recaptchaSiteKey]);

    return token;
}
