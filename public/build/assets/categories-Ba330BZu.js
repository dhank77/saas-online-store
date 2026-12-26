import { a as e, c as t, h as n, i as r, s as i } from './utils-CCYxXZOd.js';
import { t as a } from './pencil-CgFk93d7.js';
import { t as o } from './plus-t66f5Oge.js';
import { t as s } from './trash-2-9TSRqJVo.js';
import { L as c, _ as l, g as u, r as d, v as f } from './app-Cgxzksv1.js';
import { t as p } from './button-BhvG6II_.js';
var m = e(),
    h = r();
function g(e) {
    let r = (0, m.c)(24),
        { store: c, categories: g } = e,
        _;
    r[0] === c.slug
        ? (_ = r[1])
        : ((_ = function (e) {
              confirm(
                  `Hapus kategori "${e.name}"? Produk di dalamnya tidak ikut terhapus.`,
              ) && n.delete(l({ store: c.slug, category: e.slug }).url);
          }),
          (r[0] = c.slug),
          (r[1] = _));
    let v = _,
        y = `Kategori ${c.name}`,
        b;
    r[2] === y
        ? (b = r[3])
        : ((b = (0, h.jsx)(i, { title: y })), (r[2] = y), (r[3] = b));
    let x = `Kategori untuk ${c.name}`,
        S;
    r[4] === x
        ? (S = r[5])
        : ((S = (0, h.jsx)(d, { title: `Kategori`, description: x })),
          (r[4] = x),
          (r[5] = S));
    let C;
    r[6] === c ? (C = r[7]) : ((C = u(c)), (r[6] = c), (r[7] = C));
    let w;
    r[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, h.jsx)(o, { className: `size-4` })), (r[8] = w))
        : (w = r[8]);
    let T;
    r[9] === C
        ? (T = r[10])
        : ((T = (0, h.jsx)(p, {
              asChild: !0,
              children: (0, h.jsxs)(t, {
                  href: C,
                  children: [w, ` Tambah Kategori`],
              }),
          })),
          (r[9] = C),
          (r[10] = T));
    let E;
    r[11] !== S || r[12] !== T
        ? ((E = (0, h.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [S, T],
          })),
          (r[11] = S),
          (r[12] = T),
          (r[13] = E))
        : (E = r[13]);
    let D;
    r[14] !== g || r[15] !== v || r[16] !== c.slug
        ? ((D =
              g.length === 0
                  ? (0, h.jsx)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: `Belum ada kategori. Tambahkan kategori untuk mengorganisir produkmu.`,
                    })
                  : (0, h.jsx)(`ul`, {
                        className: `divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                        children: g.map((e) =>
                            (0, h.jsxs)(
                                `li`,
                                {
                                    className: `flex items-center justify-between gap-4 px-5 py-4`,
                                    children: [
                                        (0, h.jsxs)(`div`, {
                                            children: [
                                                (0, h.jsx)(`p`, {
                                                    className: `font-medium`,
                                                    children: e.name,
                                                }),
                                                (0, h.jsxs)(`p`, {
                                                    className: `text-sm text-muted-foreground`,
                                                    children: [
                                                        e.products_count ?? 0,
                                                        ` produk`,
                                                        e.description
                                                            ? ` · ${e.description}`
                                                            : ``,
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, h.jsxs)(`div`, {
                                            className: `flex gap-2`,
                                            children: [
                                                (0, h.jsx)(p, {
                                                    asChild: !0,
                                                    size: `sm`,
                                                    variant: `outline`,
                                                    children: (0, h.jsxs)(t, {
                                                        href: f({
                                                            store: c.slug,
                                                            category: e.slug,
                                                        }),
                                                        children: [
                                                            (0, h.jsx)(a, {
                                                                className: `size-3.5`,
                                                            }),
                                                            ` Edit`,
                                                        ],
                                                    }),
                                                }),
                                                (0, h.jsxs)(p, {
                                                    size: `sm`,
                                                    variant: `outline`,
                                                    onClick: () => v(e),
                                                    children: [
                                                        (0, h.jsx)(s, {
                                                            className: `size-3.5`,
                                                        }),
                                                        ` Hapus`,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                e.id,
                            ),
                        ),
                    })),
          (r[14] = g),
          (r[15] = v),
          (r[16] = c.slug),
          (r[17] = D))
        : (D = r[17]);
    let O;
    r[18] !== D || r[19] !== E
        ? ((O = (0, h.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [E, D],
          })),
          (r[18] = D),
          (r[19] = E),
          (r[20] = O))
        : (O = r[20]);
    let k;
    return (
        r[21] !== O || r[22] !== b
            ? ((k = (0, h.jsxs)(h.Fragment, { children: [b, O] })),
              (r[21] = O),
              (r[22] = b),
              (r[23] = k))
            : (k = r[23]),
        k
    );
}
g.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: c() },
        { title: `Kategori`, href: `/stores` },
    ],
};
export { g as default };
