import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const TONES = {
    success: { icon: CircleCheck, className: 'bg-success-soft text-success' },
    warning: { icon: TriangleAlert, className: 'bg-warning-soft text-warning' },
    danger: { icon: CircleAlert, className: 'bg-danger-soft text-danger' },
    info: { icon: Info, className: 'bg-info-soft text-info' },
};

export function Notice({
    tone,
    children,
    action,
    className,
}: {
    tone: keyof typeof TONES;
    children: ReactNode;
    action?: ReactNode;
    className?: string;
}) {
    const { icon: Icon, className: toneClass } = TONES[tone];

    return (
        <div
            role={tone === 'danger' ? 'alert' : 'status'}
            className={cn(
                'flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium',
                toneClass,
                className,
            )}
        >
            <div className="flex min-w-0 flex-1 basis-64 items-start gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
                <div className="min-w-0">{children}</div>
            </div>
            {action}
        </div>
    );
}
