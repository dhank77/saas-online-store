import { cn } from '@/lib/utils';

type Tone = 'success' | 'warning' | 'info' | 'danger' | 'neutral';

const TONE_CLASS: Record<Tone, string> = {
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
    info: 'bg-info-soft text-info',
    danger: 'bg-danger-soft text-danger',
    neutral: 'bg-muted text-muted-foreground',
};

/** Satu kosakata warna untuk status langganan, pembayaran, dan pesanan. */
const STATUS_TONE: Record<string, Tone> = {
    active: 'success',
    paid: 'success',
    completed: 'success',
    success: 'success',
    trial: 'info',
    new: 'info',
    shipped: 'info',
    grace: 'warning',
    pending: 'warning',
    processing: 'warning',
    suspended: 'danger',
    failed: 'danger',
    expired: 'danger',
    cancelled: 'danger',
};

export function statusTone(status: string): string {
    return TONE_CLASS[STATUS_TONE[status] ?? 'neutral'];
}

export function StatusPill({
    status,
    children,
    className,
}: {
    status: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex w-fit shrink-0 items-center rounded px-2 py-0.5 text-xs font-semibold whitespace-nowrap',
                statusTone(status),
                className,
            )}
        >
            {children}
        </span>
    );
}
