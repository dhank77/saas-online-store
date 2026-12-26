import { a as e, c as t, h as n, i as r, s as i } from './utils-CCYxXZOd.js';
import { t as a } from './eye-yZwWkl5J.js';
import { t as o } from './createLucideIcon-D7caUD82.js';
import { t as s } from './search-BRCU3NsC.js';
import { L as c, et as l, h as u, m as d, r as f } from './app-Cgxzksv1.js';
import { t as p } from './button-BhvG6II_.js';
import { n as m, t as h } from './format-BpDzvlgn.js';
var g = o(`Image`, [
        [
            `rect`,
            {
                width: `18`,
                height: `18`,
                x: `3`,
                y: `3`,
                rx: `2`,
                ry: `2`,
                key: `1m3agn`,
            },
        ],
        [`circle`, { cx: `9`, cy: `9`, r: `2`, key: `af1f0g` }],
        [
            `path`,
            { d: `m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`, key: `1xmnt7` },
        ],
    ]),
    _ = e(),
    v = r();
function y(e) {
    switch (e) {
        case `new`:
            return `bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300`;
        case `processing`:
            return `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`;
        case `shipped`:
            return `bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300`;
        case `completed`:
            return `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`;
        case `cancelled`:
            return `bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300`;
        default:
            return `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`;
    }
}
function b(e) {
    let r = (0, _.c)(46),
        { store: o, orders: c, filters: b, statusOptions: S } = e,
        C;
    r[0] !== b.search || r[1] !== b.status || r[2] !== o.slug
        ? ((C = function (e) {
              n.get(
                  d({ store: o.slug }).url,
                  {
                      search: e.search ?? b.search,
                      status: e.status ?? b.status,
                  },
                  { preserveState: !0, preserveScroll: !0 },
              );
          }),
          (r[0] = b.search),
          (r[1] = b.status),
          (r[2] = o.slug),
          (r[3] = C))
        : (C = r[3]);
    let w = C,
        T = `Pesanan ${o.name}`,
        E;
    r[4] === T
        ? (E = r[5])
        : ((E = (0, v.jsx)(i, { title: T })), (r[4] = T), (r[5] = E));
    let D = `Pesanan masuk untuk ${o.name} (${c.total})`,
        O;
    r[6] === D
        ? (O = r[7])
        : ((O = (0, v.jsx)(f, { title: `Pesanan`, description: D })),
          (r[6] = D),
          (r[7] = O));
    let k;
    r[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, v.jsx)(s, {
              className: `absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
          })),
          (r[8] = k))
        : (k = r[8]);
    let A;
    r[9] === w
        ? (A = r[10])
        : ((A = (e) => w({ search: e.target.value })), (r[9] = w), (r[10] = A));
    let j;
    r[11] !== b.search || r[12] !== A
        ? ((j = (0, v.jsxs)(`div`, {
              className: `relative w-full max-w-sm`,
              children: [
                  k,
                  (0, v.jsx)(l, {
                      type: `search`,
                      placeholder: `Cari kode, nama, atau nomor HP...`,
                      defaultValue: b.search,
                      className: `pl-9`,
                      onChange: A,
                  }),
              ],
          })),
          (r[11] = b.search),
          (r[12] = A),
          (r[13] = j))
        : (j = r[13]);
    let M = b.status === `` ? `default` : `outline`,
        N;
    r[14] === w
        ? (N = r[15])
        : ((N = () => w({ status: `` })), (r[14] = w), (r[15] = N));
    let P;
    r[16] !== N || r[17] !== M
        ? ((P = (0, v.jsx)(p, {
              size: `sm`,
              variant: M,
              onClick: N,
              children: `Semua`,
          })),
          (r[16] = N),
          (r[17] = M),
          (r[18] = P))
        : (P = r[18]);
    let F;
    if (r[19] !== w || r[20] !== b.status || r[21] !== S) {
        let e;
        (r[23] !== w || r[24] !== b.status
            ? ((e = (e) =>
                  (0, v.jsx)(
                      p,
                      {
                          size: `sm`,
                          variant: b.status === e.value ? `default` : `outline`,
                          onClick: () => w({ status: e.value }),
                          children: e.label,
                      },
                      e.value,
                  )),
              (r[23] = w),
              (r[24] = b.status),
              (r[25] = e))
            : (e = r[25]),
            (F = S.map(e)),
            (r[19] = w),
            (r[20] = b.status),
            (r[21] = S),
            (r[22] = F));
    } else F = r[22];
    let I;
    r[26] !== P || r[27] !== F
        ? ((I = (0, v.jsxs)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [P, F],
          })),
          (r[26] = P),
          (r[27] = F),
          (r[28] = I))
        : (I = r[28]);
    let L;
    r[29] !== I || r[30] !== j
        ? ((L = (0, v.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-3`,
              children: [j, I],
          })),
          (r[29] = I),
          (r[30] = j),
          (r[31] = L))
        : (L = r[31]);
    let R;
    r[32] !== b.search ||
    r[33] !== b.status ||
    r[34] !== c.data ||
    r[35] !== c.last_page ||
    r[36] !== c.links ||
    r[37] !== o.slug
        ? ((R =
              c.data.length === 0
                  ? (0, v.jsx)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children:
                            b.search || b.status
                                ? `Tidak ada pesanan yang cocok dengan filter ini.`
                                : `Belum ada pesanan masuk. Pesanan dari etalase akan tampil di sini.`,
                    })
                  : (0, v.jsxs)(v.Fragment, {
                        children: [
                            (0, v.jsx)(`div`, {
                                className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                                children: (0, v.jsxs)(`table`, {
                                    className: `w-full text-sm`,
                                    children: [
                                        (0, v.jsx)(`thead`, {
                                            children: (0, v.jsxs)(`tr`, {
                                                className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                                children: [
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Kode`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Pembeli`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Total`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Pembayaran`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Status`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Dibuat`,
                                                    }),
                                                    (0, v.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Aksi`,
                                                    }),
                                                ],
                                            }),
                                        }),
                                        (0, v.jsx)(`tbody`, {
                                            children: c.data.map((e) =>
                                                (0, v.jsxs)(
                                                    `tr`,
                                                    {
                                                        className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
                                                        children: [
                                                            (0, v.jsx)(`td`, {
                                                                className: `px-4 py-3 font-mono font-medium`,
                                                                children:
                                                                    e.code,
                                                            }),
                                                            (0, v.jsxs)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: [
                                                                    (0, v.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `block`,
                                                                            children:
                                                                                e.buyer_name,
                                                                        },
                                                                    ),
                                                                    (0, v.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `block text-xs text-muted-foreground`,
                                                                            children:
                                                                                e.buyer_phone,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            (0, v.jsx)(`td`, {
                                                                className: `px-4 py-3 whitespace-nowrap`,
                                                                children: m(
                                                                    e.total,
                                                                ),
                                                            }),
                                                            (0, v.jsxs)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: [
                                                                    (0, v.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `block`,
                                                                            children:
                                                                                e.payment_method_label,
                                                                        },
                                                                    ),
                                                                    e.has_proof &&
                                                                        (0,
                                                                        v.jsxs)(
                                                                            `span`,
                                                                            {
                                                                                className: `mt-1 inline-flex items-center gap-1 text-xs text-green-700 dark:text-green-400`,
                                                                                children:
                                                                                    [
                                                                                        (0,
                                                                                        v.jsx)(
                                                                                            g,
                                                                                            {
                                                                                                className: `size-3`,
                                                                                            },
                                                                                        ),
                                                                                        ` Bukti ada`,
                                                                                    ],
                                                                            },
                                                                        ),
                                                                ],
                                                            }),
                                                            (0, v.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: (0,
                                                                v.jsx)(`span`, {
                                                                    className: `rounded-full px-2 py-0.5 text-xs font-medium ${y(e.status)}`,
                                                                    children:
                                                                        e.status_label,
                                                                }),
                                                            }),
                                                            (0, v.jsx)(`td`, {
                                                                className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                                                                children: h(
                                                                    e.created_at,
                                                                ),
                                                            }),
                                                            (0, v.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: (0,
                                                                v.jsx)(p, {
                                                                    asChild: !0,
                                                                    size: `sm`,
                                                                    variant: `outline`,
                                                                    children:
                                                                        (0,
                                                                        v.jsxs)(
                                                                            t,
                                                                            {
                                                                                href: u(
                                                                                    {
                                                                                        store: o.slug,
                                                                                        order: e.code,
                                                                                    },
                                                                                ),
                                                                                children:
                                                                                    [
                                                                                        (0,
                                                                                        v.jsx)(
                                                                                            a,
                                                                                            {
                                                                                                className: `size-3.5`,
                                                                                            },
                                                                                        ),
                                                                                        ` Detail`,
                                                                                    ],
                                                                            },
                                                                        ),
                                                                }),
                                                            }),
                                                        ],
                                                    },
                                                    e.code,
                                                ),
                                            ),
                                        }),
                                    ],
                                }),
                            }),
                            c.last_page > 1 &&
                                (0, v.jsx)(`nav`, {
                                    className: `flex flex-wrap gap-2`,
                                    children: c.links.map(x),
                                }),
                        ],
                    })),
          (r[32] = b.search),
          (r[33] = b.status),
          (r[34] = c.data),
          (r[35] = c.last_page),
          (r[36] = c.links),
          (r[37] = o.slug),
          (r[38] = R))
        : (R = r[38]);
    let z;
    r[39] !== L || r[40] !== R || r[41] !== O
        ? ((z = (0, v.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [O, L, R],
          })),
          (r[39] = L),
          (r[40] = R),
          (r[41] = O),
          (r[42] = z))
        : (z = r[42]);
    let B;
    return (
        r[43] !== z || r[44] !== E
            ? ((B = (0, v.jsxs)(v.Fragment, { children: [E, z] })),
              (r[43] = z),
              (r[44] = E),
              (r[45] = B))
            : (B = r[45]),
        B
    );
}
function x(e, n) {
    return (0, v.jsx)(
        p,
        {
            asChild: !0,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            children: e.url
                ? (0, v.jsx)(t, {
                      href: e.url,
                      children: e.label.replace(/&[^;]+;/g, ``),
                  })
                : (0, v.jsx)(`span`, {
                      children: e.label.replace(/&[^;]+;/g, ``),
                  }),
        },
        n,
    );
}
b.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: c() },
        { title: `Pesanan`, href: `/stores` },
    ],
};
export { b as default };
