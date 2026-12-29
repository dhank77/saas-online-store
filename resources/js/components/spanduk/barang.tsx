import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const TINTA = '#1a1433';
const KUNING = '#ffd60a';
const MAGENTA = '#d1006c';
const BIRU = '#2f62d9';
const HIJAU = '#17a364';
const COKELAT = '#8a4b24';
const PUTIH = '#ffffff';

function KopiBag({ x = 0, color }: { x?: number; color: string }) {
    return (
        <g transform={`translate(${x} 0)`}>
            <path d="M54 24h52l6 82H48l6-82Z" fill={color} />
            <path d="M54 24l4-12h44l4 12H54Z" fill={PUTIH} />
            <path d="M62 50h36v32H62z" fill={PUTIH} />
            <path
                d="M80 56c10 3 10 17 0 20-10-3-10-17 0-20Zm0 0c-4 7 4 13 0 20"
                fill={COKELAT}
            />
        </g>
    );
}

const GAMBAR = {
    bolu: (
        <>
            <path
                d="M22 62c0-24 26-38 58-38s58 14 58 38v22c0 12-26 20-58 20s-58-8-58-20V62Z"
                fill={HIJAU}
            />
            <ellipse cx="80" cy="58" rx="58" ry="26" fill="#8fd9a8" />
            <ellipse cx="80" cy="57" rx="17" ry="8" fill={TINTA} />
            <path
                d="M42 52l9 4M62 40l7 5M98 41l-6 5M118 54l-10 3M104 72l-6-5M58 73l5-6"
                fill="none"
            />
        </>
    ),
    risol: (
        <>
            <path
                d="M18 84c-5-10 2-20 13-23l72-17c12-3 21 3 22 13 1 9-5 17-16 19L40 95c-10 2-18-2-22-11Z"
                fill="#f3a63b"
            />
            <path
                d="M36 46c-3-10 4-18 14-20l62-10c11-2 19 4 20 13 1 8-5 15-14 17L55 58c-9 2-16-3-19-12Z"
                fill="#f7bf5e"
            />
            <path
                d="M126 23c-7 3-8 15-1 20M119 51c-7 4-7 15 1 20M52 38l10-2M76 34l12-2M46 76l10-3M72 69l12-3"
                fill="none"
            />
            <path
                d="M122 88c6-14 18-12 20-22 7 14-4 27-17 28l-3-6Z"
                fill={HIJAU}
            />
        </>
    ),
    brownies: (
        <>
            <path d="M20 60l62-28 58 22-60 32-60-26Z" fill="#a9643a" />
            <path d="M20 60v24l60 26V86L20 60Z" fill={COKELAT} />
            <path d="M80 86v24l60-32V54L80 86Z" fill="#6f3817" />
            <path
                d="M58 57c6-6 13-6 17-1-5 5-12 6-17 1ZM86 48c6-5 13-5 17 0-5 5-12 5-17 0ZM88 68c6-6 13-6 17-1-5 5-12 6-17 1Z"
                fill={KUNING}
            />
        </>
    ),
    hampers: (
        <>
            {[
                [18, KUNING],
                [60, '#f3a63b'],
                [102, PUTIH],
            ].map(([x, color]) => (
                <g key={x} transform={`translate(${x} 0)`}>
                    <rect y="34" width="40" height="68" rx="7" fill={PUTIH} />
                    <path
                        d="M3 62h34v31a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V62Z"
                        fill={String(color)}
                    />
                    <rect
                        x="-2"
                        y="20"
                        width="44"
                        height="17"
                        rx="4"
                        fill={MAGENTA}
                    />
                </g>
            ))}
            <path d="M14 78h134" stroke={BIRU} strokeWidth="9" />
            <path
                d="M81 78c-20-20-28 6 0 0Zm0 0c20-20 28 6 0 0Z"
                fill={KUNING}
            />
        </>
    ),
    'kopi-merah': <KopiBag color={MAGENTA} />,
    'kopi-hijau': <KopiBag color={HIJAU} />,
    drip: (
        <>
            <path
                d="M46 62h62v26c0 11-9 19-20 19H66c-11 0-20-8-20-19V62Z"
                fill={PUTIH}
            />
            <path d="M108 70h8c14 0 14 24-2 24h-7" fill="none" />
            <path d="M50 28h54l-8 40H58l-8-40Z" fill="#f7e3bf" />
            <path d="M53 42h48l-5 26H58l-5-26Z" fill={COKELAT} />
            <path d="M50 28l-16 8 16 8M104 28l16 8-14 8" fill={PUTIH} />
            <path d="M68 18c-5-6 5-8 0-14M84 18c-5-6 5-8 0-14" fill="none" />
        </>
    ),
    cicip: (
        <>
            <KopiBag x={-34} color={HIJAU} />
            <KopiBag x={34} color={BIRU} />
            <KopiBag color={KUNING} />
        </>
    ),
    outer: (
        <>
            <path
                d="M62 14l-28 14-20 50 22 10 8-20-2 40h76l-2-40 8 20 22-10-20-50-28-14-18 12-18-12Z"
                fill={BIRU}
            />
            <path d="M62 14l14 94h8l14-94-18 12-18-12Z" fill={PUTIH} />
            <path
                d="M48 50l16-14M46 72l22-20M48 96l22-20M112 50L98 36M114 72L94 52M112 96L92 76"
                stroke={KUNING}
                fill="none"
            />
        </>
    ),
    kemeja: (
        <>
            <path
                d="M60 14L30 26 14 54l22 12 8-10v52h72V56l8 10 22-12-16-28-30-12-20 14-20-14Z"
                fill={KUNING}
            />
            <path
                d="M60 14l20 14-12 12-12-22 4-4Zm40 0L80 28l12 12 12-22-4-4Z"
                fill={PUTIH}
            />
            <path d="M80 30v78" fill="none" />
            {[
                [58, 60],
                [100, 60],
                [58, 88],
                [100, 88],
            ].map(([x, y]) => (
                <path
                    key={`${x}-${y}`}
                    d={`M${x} ${y}m-8 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0m8 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0m-4-6a4 4 0 1 0 8 0a4 4 0 1 0-8 0m0 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0`}
                    fill={COKELAT}
                    strokeWidth="1.500"
                />
            ))}
        </>
    ),
    selendang: (
        <>
            <path
                d="M36 16c26 14 62 14 88 0l8 20c-30 18-74 18-104 0l8-20Z"
                fill={MAGENTA}
            />
            <path
                d="M34 38l26 9-4 57H30l4-66ZM126 38l-26 9 4 57h26l-4-66Z"
                fill={BIRU}
            />
            <path
                d="M34 58l24 6M33 74l24 4M126 58l-24 6M127 74l-24 4"
                stroke={KUNING}
                fill="none"
            />
            <path
                d="M34 104v9M42 104v9M50 104v9M110 104v9M118 104v9M126 104v9"
                fill="none"
            />
        </>
    ),
    vest: (
        <>
            <path
                d="M56 14L42 18c4 16 0 24-8 32l4 58h40V58L56 14ZM104 14l14 4c-4 16 0 24 8 32l-4 58H82V58l22-44Z"
                fill={HIJAU}
            />
            <path
                d="M46 66h22M46 82h22M92 66h22M92 82h22"
                stroke={KUNING}
                strokeWidth="5"
                fill="none"
            />
            <circle cx="74" cy="72" r="2.500" fill={PUTIH} />
            <circle cx="74" cy="88" r="2.500" fill={PUTIH} />
        </>
    ),
} satisfies Record<string, ReactNode>;

export type JenisBarang = keyof typeof GAMBAR;

/** Barang dagangan bergaya cat spanduk: warna rata, satu garis tinta, garis luar putih. */
export function Barang({
    jenis,
    className,
}: {
    jenis: JenisBarang;
    className?: string;
}) {
    return (
        <svg
            viewBox="0 -4 160 128"
            aria-hidden
            strokeLinejoin="round"
            strokeLinecap="round"
            className={cn('overflow-visible', className)}
        >
            <g
                stroke="#fff"
                strokeWidth="13"
                className="[&_*]:fill-white [&_*]:stroke-white"
            >
                {GAMBAR[jenis]}
            </g>
            <g stroke={TINTA} strokeWidth="3.500">
                {GAMBAR[jenis]}
            </g>
        </svg>
    );
}
