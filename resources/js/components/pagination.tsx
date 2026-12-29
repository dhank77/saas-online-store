import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types';

function cleanLabel(label: string): string {
    return label.replace(/&[^;]+;/g, '').trim();
}

export function Pagination({
    links,
    label = 'Navigasi halaman',
    className,
}: {
    links: Paginated<unknown>['links'];
    label?: string;
    className?: string;
}) {
    const base =
        'inline-flex h-10 min-w-10 items-center justify-center rounded-md px-3 text-sm font-semibold';

    return (
        <nav
            aria-label={label}
            className={cn('flex flex-wrap items-center gap-1', className)}
        >
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        aria-current={link.active ? 'page' : undefined}
                        className={cn(
                            base,
                            'transition-colors',
                            link.active
                                ? 'bg-primary text-primary-foreground'
                                : 'hover:bg-accent hover:text-accent-foreground',
                        )}
                    >
                        {cleanLabel(link.label)}
                    </Link>
                ) : (
                    <span
                        key={index}
                        className={cn(base, 'text-muted-foreground')}
                    >
                        {cleanLabel(link.label)}
                    </span>
                ),
            )}
        </nav>
    );
}
