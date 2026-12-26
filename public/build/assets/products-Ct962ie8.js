import { a as e, c as t, h as n, i as r, s as i } from './utils-CCYxXZOd.js';
import { t as a } from './pencil-CgFk93d7.js';
import { t as o } from './plus-t66f5Oge.js';
import { t as s } from './search-BRCU3NsC.js';
import { t as c } from './trash-2-9TSRqJVo.js';
import {
    L as l,
    d as u,
    et as d,
    f,
    p,
    r as m,
    u as h,
} from './app-Cgxzksv1.js';
import { t as g } from './button-BhvG6II_.js';
import { n as _ } from './format-BpDzvlgn.js';
var v = e(),
    y = r();
function b(e) {
    let r = (0, v.c)(36),
        { store: l, products: b, filters: S } = e,
        C;
    r[0] === l.slug
        ? (C = r[1])
        : ((C = function (e) {
              confirm(`Hapus produk "${e.name}"?`) &&
                  n.delete(u({ store: l.slug, product: e.slug }).url);
          }),
          (r[0] = l.slug),
          (r[1] = C));
    let w = C,
        T;
    r[2] === l
        ? (T = r[3])
        : ((T = function (e) {
              n.get(
                  p(l).url,
                  { search: e },
                  { preserveState: !0, preserveScroll: !0 },
              );
          }),
          (r[2] = l),
          (r[3] = T));
    let E = T,
        D = `Produk ${l.name}`,
        O;
    r[4] === D
        ? (O = r[5])
        : ((O = (0, y.jsx)(i, { title: D })), (r[4] = D), (r[5] = O));
    let k = `Produk milik ${l.name} (${b.total})`,
        A;
    r[6] === k
        ? (A = r[7])
        : ((A = (0, y.jsx)(m, { title: `Produk`, description: k })),
          (r[6] = k),
          (r[7] = A));
    let j;
    r[8] === l ? (j = r[9]) : ((j = h(l)), (r[8] = l), (r[9] = j));
    let M;
    r[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, y.jsx)(o, { className: `size-4` })), (r[10] = M))
        : (M = r[10]);
    let N;
    r[11] === j
        ? (N = r[12])
        : ((N = (0, y.jsx)(g, {
              asChild: !0,
              children: (0, y.jsxs)(t, {
                  href: j,
                  children: [M, ` Tambah Produk`],
              }),
          })),
          (r[11] = j),
          (r[12] = N));
    let P;
    r[13] !== A || r[14] !== N
        ? ((P = (0, y.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [A, N],
          })),
          (r[13] = A),
          (r[14] = N),
          (r[15] = P))
        : (P = r[15]);
    let F;
    r[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, y.jsx)(s, {
              className: `absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
          })),
          (r[16] = F))
        : (F = r[16]);
    let I;
    r[17] === E
        ? (I = r[18])
        : ((I = (e) => E(e.target.value)), (r[17] = E), (r[18] = I));
    let L;
    r[19] !== S.search || r[20] !== I
        ? ((L = (0, y.jsxs)(`div`, {
              className: `relative max-w-sm`,
              children: [
                  F,
                  (0, y.jsx)(d, {
                      type: `search`,
                      placeholder: `Cari produk…`,
                      defaultValue: S.search,
                      className: `pl-9`,
                      onChange: I,
                  }),
              ],
          })),
          (r[19] = S.search),
          (r[20] = I),
          (r[21] = L))
        : (L = r[21]);
    let R;
    r[22] !== S.search ||
    r[23] !== b.data ||
    r[24] !== b.last_page ||
    r[25] !== b.links ||
    r[26] !== w ||
    r[27] !== l.slug
        ? ((R =
              b.data.length === 0
                  ? (0, y.jsx)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: S.search
                            ? `Tidak ada produk yang cocok dengan "${S.search}".`
                            : `Belum ada produk. Tambahkan produk pertamamu.`,
                    })
                  : (0, y.jsxs)(y.Fragment, {
                        children: [
                            (0, y.jsx)(`div`, {
                                className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                                children: (0, y.jsxs)(`table`, {
                                    className: `w-full text-sm`,
                                    children: [
                                        (0, y.jsx)(`thead`, {
                                            children: (0, y.jsxs)(`tr`, {
                                                className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                                children: [
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Produk`,
                                                    }),
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Kategori`,
                                                    }),
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Harga`,
                                                    }),
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Stok`,
                                                    }),
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Status`,
                                                    }),
                                                    (0, y.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Aksi`,
                                                    }),
                                                ],
                                            }),
                                        }),
                                        (0, y.jsx)(`tbody`, {
                                            children: b.data.map((e) =>
                                                (0, y.jsxs)(
                                                    `tr`,
                                                    {
                                                        className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
                                                        children: [
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: (0,
                                                                y.jsxs)(`div`, {
                                                                    className: `flex items-center gap-3`,
                                                                    children: [
                                                                        e.image_url &&
                                                                            (0,
                                                                            y.jsx)(
                                                                                `img`,
                                                                                {
                                                                                    src: e.image_url,
                                                                                    alt: ``,
                                                                                    className: `size-10 rounded-md object-cover`,
                                                                                },
                                                                            ),
                                                                        (0,
                                                                        y.jsx)(
                                                                            `span`,
                                                                            {
                                                                                className: `font-medium`,
                                                                                children:
                                                                                    e.name,
                                                                            },
                                                                        ),
                                                                    ],
                                                                }),
                                                            }),
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children:
                                                                    e.category
                                                                        ?.name ??
                                                                    `—`,
                                                            }),
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3 whitespace-nowrap`,
                                                                children: _(
                                                                    e.price,
                                                                ),
                                                            }),
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children:
                                                                    e.stock,
                                                            }),
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: (0,
                                                                y.jsx)(`span`, {
                                                                    className: `rounded-full px-2 py-0.5 text-xs font-medium ${e.is_active ? `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300` : `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`}`,
                                                                    children:
                                                                        e.is_active
                                                                            ? `Aktif`
                                                                            : `Nonaktif`,
                                                                }),
                                                            }),
                                                            (0, y.jsx)(`td`, {
                                                                className: `px-4 py-3`,
                                                                children: (0,
                                                                y.jsxs)(`div`, {
                                                                    className: `flex gap-2`,
                                                                    children: [
                                                                        (0,
                                                                        y.jsx)(
                                                                            g,
                                                                            {
                                                                                asChild:
                                                                                    !0,
                                                                                size: `sm`,
                                                                                variant: `outline`,
                                                                                children:
                                                                                    (0,
                                                                                    y.jsxs)(
                                                                                        t,
                                                                                        {
                                                                                            href: f(
                                                                                                {
                                                                                                    store: l.slug,
                                                                                                    product:
                                                                                                        e.slug,
                                                                                                },
                                                                                            ),
                                                                                            children:
                                                                                                [
                                                                                                    (0,
                                                                                                    y.jsx)(
                                                                                                        a,
                                                                                                        {
                                                                                                            className: `size-3.5`,
                                                                                                        },
                                                                                                    ),
                                                                                                    ` Edit`,
                                                                                                ],
                                                                                        },
                                                                                    ),
                                                                            },
                                                                        ),
                                                                        (0,
                                                                        y.jsxs)(
                                                                            g,
                                                                            {
                                                                                size: `sm`,
                                                                                variant: `outline`,
                                                                                onClick:
                                                                                    () =>
                                                                                        w(
                                                                                            e,
                                                                                        ),
                                                                                children:
                                                                                    [
                                                                                        (0,
                                                                                        y.jsx)(
                                                                                            c,
                                                                                            {
                                                                                                className: `size-3.5`,
                                                                                            },
                                                                                        ),
                                                                                        ` Hapus`,
                                                                                    ],
                                                                            },
                                                                        ),
                                                                    ],
                                                                }),
                                                            }),
                                                        ],
                                                    },
                                                    e.id,
                                                ),
                                            ),
                                        }),
                                    ],
                                }),
                            }),
                            b.last_page > 1 &&
                                (0, y.jsx)(`nav`, {
                                    className: `flex flex-wrap gap-2`,
                                    children: b.links.map(x),
                                }),
                        ],
                    })),
          (r[22] = S.search),
          (r[23] = b.data),
          (r[24] = b.last_page),
          (r[25] = b.links),
          (r[26] = w),
          (r[27] = l.slug),
          (r[28] = R))
        : (R = r[28]);
    let z;
    r[29] !== P || r[30] !== L || r[31] !== R
        ? ((z = (0, y.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [P, L, R],
          })),
          (r[29] = P),
          (r[30] = L),
          (r[31] = R),
          (r[32] = z))
        : (z = r[32]);
    let B;
    return (
        r[33] !== z || r[34] !== O
            ? ((B = (0, y.jsxs)(y.Fragment, { children: [O, z] })),
              (r[33] = z),
              (r[34] = O),
              (r[35] = B))
            : (B = r[35]),
        B
    );
}
function x(e, n) {
    return (0, y.jsx)(
        g,
        {
            asChild: !0,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            children: e.url
                ? (0, y.jsx)(t, {
                      href: e.url,
                      children: e.label.replace(/&[^;]+;/g, ``),
                  })
                : (0, y.jsx)(`span`, {
                      children: e.label.replace(/&[^;]+;/g, ``),
                  }),
        },
        n,
    );
}
b.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: l() },
        { title: `Produk`, href: `/stores` },
    ],
};
export { b as default };
