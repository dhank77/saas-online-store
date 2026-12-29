import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function EmptyState({
    icon: Icon,
    title,
    children,
    action,
}: {
    icon: LucideIcon;
    title: string;
    children?: ReactNode;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col items-center rounded-lg border border-dashed border-input px-6 py-14 text-center">
            <Icon className="size-8 text-muted-foreground" aria-hidden />
            <p className="mt-4 text-base font-bold">{title}</p>
            {children && (
                <div className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {children}
                </div>
            )}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
