import type { ReactNode } from 'react';

export default function Heading({
    title,
    description,
    variant = 'default',
    actions,
}: {
    title: string;
    description?: ReactNode;
    variant?: 'default' | 'small';
    actions?: ReactNode;
}) {
    if (variant === 'small') {
        return (
            <header>
                <h2 className="mb-0.5 text-lg font-bold">{title}</h2>
                {description && (
                    <p className="max-w-prose text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </header>
        );
    }

    return (
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight break-words md:text-[1.75rem] md:leading-9">
                    {title}
                </h1>
                {description && (
                    <div className="mt-1 max-w-prose text-sm text-muted-foreground">
                        {description}
                    </div>
                )}
            </div>
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </header>
    );
}
