import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Lubang mata ayam di sudut kain. */
function MataAyam({ className }: { className: string }) {
    return (
        <span
            aria-hidden
            className={cn(
                'absolute z-10 size-4 rounded-full border-[3px] border-white bg-tinta',
                className,
            )}
        />
    );
}

/** Kain kuning berpelisir biru yang terbentang selebar wadahnya. */
export function Kain({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'relative overflow-hidden border-y-[14px] border-biru bg-kain text-tinta sm:border-y-[20px]',
                className,
            )}
        >
            <MataAyam className="top-3 left-3 sm:top-4 sm:left-4" />
            <MataAyam className="top-3 right-3 sm:top-4 sm:right-4" />
            <MataAyam className="bottom-3 left-3 sm:bottom-4 sm:left-4" />
            <MataAyam className="right-3 bottom-3 sm:right-4 sm:bottom-4" />
            {children}
        </div>
    );
}

/**
 * Nama usaha yang dilukis sebesar kainnya. Ukuran huruf mengikuti panjang
 * nama, memakai lebar wadah (container query), bukan lebar layar.
 */
export function NamaLukis({
    children,
    className,
}: {
    children: string;
    className?: string;
}) {
    const longestWord = Math.max(
        ...children.split(/\s+/).map((word) => word.length),
        4,
    );
    const perLine =
        children.length > 17
            ? Math.max(longestWord, Math.ceil(children.length / 2) + 2)
            : Math.max(children.length, 7);

    return (
        <span className="@container block w-full">
            <span
                style={
                    {
                        '--ponsel': `min(6.500rem, ${(150 / longestWord).toFixed(1)}cqi)`,
                        '--lebar': `min(12rem, ${(166 / perLine).toFixed(1)}cqi)`,
                    } as CSSProperties
                }
                className={cn(
                    'block text-center huruf-lukis text-[length:var(--ponsel)] leading-[0.98] tracking-[-0.01em] text-balance [overflow-wrap:anywhere] text-magenta @3xl:text-[length:var(--lebar)]',
                    className,
                )}
            >
                {children}
            </span>
        </span>
    );
}
