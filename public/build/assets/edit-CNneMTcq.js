import { a as e, h as t, i as n, o as r, s as i } from './utils-CCYxXZOd.js';
import { L as a, d as o, et as s, r as c } from './app-Cgxzksv1.js';
import { t as l } from './input-error-B63m2unB.js';
import { n as u } from './toko-forms-DP6dpq_4.js';
import { t as d } from './button-BhvG6II_.js';
import { t as f } from './label-DzKR7gPV.js';
import { n as p, t as m } from './wayfinder-Dp7PqxvV.js';
var h = e(),
    g = (e, t) => ({ url: g.url(e, t), method: `post` });
((g.definition = {
    methods: [`post`],
    url: `//bikintokoon.my.id/stores/{store}/products/{product}/stock`,
}),
    (g.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], product: e[1] }), (e = m(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            product: e.product,
        };
        return (
            g.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + p(t)
        );
    }),
    (g.post = (e, t) => ({ url: g.url(e, t), method: `post` })));
var _ = (e, t) => ({ action: g.url(e, t), method: `post` });
((_.post = (e, t) => ({ action: g.url(e, t), method: `post` })), (g.form = _));
var v = { update: g },
    y = n();
function b(e) {
    let n = (0, h.c)(35),
        { store: a, product: s, categories: l } = e,
        f;
    n[0] !== s.name || n[1] !== s.slug || n[2] !== a.slug
        ? ((f = function () {
              confirm(`Hapus produk "${s.name}"?`) &&
                  t.delete(o({ store: a.slug, product: s.slug }).url);
          }),
          (n[0] = s.name),
          (n[1] = s.slug),
          (n[2] = a.slug),
          (n[3] = f))
        : (f = n[3]);
    let p = f,
        m = `Edit ${s.name}`,
        g;
    n[4] === m
        ? (g = n[5])
        : ((g = (0, y.jsx)(i, { title: m })), (n[4] = m), (n[5] = g));
    let _;
    n[6] === s.name
        ? (_ = n[7])
        : ((_ = (0, y.jsx)(c, { title: `Edit Produk`, description: s.name })),
          (n[6] = s.name),
          (n[7] = _));
    let b;
    n[8] !== l || n[9] !== s || n[10] !== a
        ? ((b = (0, y.jsx)(u, { store: a, product: s, categories: l })),
          (n[8] = l),
          (n[9] = s),
          (n[10] = a),
          (n[11] = b))
        : (b = n[11]);
    let S;
    n[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, y.jsx)(`h2`, {
              className: `font-medium`,
              children: `Penyesuaian stok`,
          })),
          (n[12] = S))
        : (S = n[12]);
    let C;
    n[13] === s.stock
        ? (C = n[14])
        : ((C = (0, y.jsxs)(`p`, {
              className: `mt-1 text-sm text-muted-foreground`,
              children: [
                  `Stok saat ini: `,
                  (0, y.jsx)(`span`, {
                      className: `font-medium`,
                      children: s.stock,
                  }),
                  `. Catat barang masuk atau keluar tanpa mengubah data produk lainnya.`,
              ],
          })),
          (n[13] = s.stock),
          (n[14] = C));
    let w;
    n[15] !== s.slug || n[16] !== a.slug
        ? ((w = v.update.form({ store: a.slug, product: s.slug })),
          (n[15] = s.slug),
          (n[16] = a.slug),
          (n[17] = w))
        : (w = n[17]);
    let T;
    n[18] === w
        ? (T = n[19])
        : ((T = (0, y.jsx)(r, {
              ...w,
              className: `mt-4 flex flex-wrap items-end gap-3`,
              children: x,
          })),
          (n[18] = w),
          (n[19] = T));
    let E;
    n[20] !== C || n[21] !== T
        ? ((E = (0, y.jsxs)(`div`, {
              className: `max-w-xl rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
              children: [S, C, T],
          })),
          (n[20] = C),
          (n[21] = T),
          (n[22] = E))
        : (E = n[22]);
    let D, O;
    n[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, y.jsx)(`h2`, {
              className: `font-medium text-destructive`,
              children: `Hapus produk`,
          })),
          (O = (0, y.jsx)(`p`, {
              className: `mt-1 text-sm text-muted-foreground`,
              children: `Produk ini akan dihapus permanen dari toko.`,
          })),
          (n[23] = D),
          (n[24] = O))
        : ((D = n[23]), (O = n[24]));
    let k;
    n[25] === p
        ? (k = n[26])
        : ((k = (0, y.jsxs)(`div`, {
              className: `max-w-xl rounded-xl border border-destructive/40 p-5`,
              children: [
                  D,
                  O,
                  (0, y.jsx)(d, {
                      variant: `destructive`,
                      className: `mt-4`,
                      onClick: p,
                      children: `Hapus Produk`,
                  }),
              ],
          })),
          (n[25] = p),
          (n[26] = k));
    let A;
    n[27] !== E || n[28] !== k || n[29] !== _ || n[30] !== b
        ? ((A = (0, y.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [_, b, E, k],
          })),
          (n[27] = E),
          (n[28] = k),
          (n[29] = _),
          (n[30] = b),
          (n[31] = A))
        : (A = n[31]);
    let j;
    return (
        n[32] !== A || n[33] !== g
            ? ((j = (0, y.jsxs)(y.Fragment, { children: [g, A] })),
              (n[32] = A),
              (n[33] = g),
              (n[34] = j))
            : (j = n[34]),
        j
    );
}
function x(e) {
    let { processing: t, errors: n } = e;
    return (0, y.jsxs)(y.Fragment, {
        children: [
            (0, y.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, y.jsx)(f, { htmlFor: `direction`, children: `Jenis` }),
                    (0, y.jsxs)(`select`, {
                        id: `direction`,
                        name: `direction`,
                        defaultValue: `in`,
                        className: `border-input focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-32 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:ring-[3px] md:text-sm`,
                        children: [
                            (0, y.jsx)(`option`, {
                                value: `in`,
                                children: `Masuk (+)`,
                            }),
                            (0, y.jsx)(`option`, {
                                value: `out`,
                                children: `Keluar (−)`,
                            }),
                        ],
                    }),
                    (0, y.jsx)(l, { message: n.direction }),
                ],
            }),
            (0, y.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, y.jsx)(f, { htmlFor: `quantity`, children: `Jumlah` }),
                    (0, y.jsx)(s, {
                        id: `quantity`,
                        name: `quantity`,
                        type: `number`,
                        min: 1,
                        required: !0,
                        placeholder: `mis. 10`,
                        className: `w-32`,
                    }),
                    (0, y.jsx)(l, { message: n.quantity }),
                ],
            }),
            (0, y.jsx)(d, { disabled: t, children: `Simpan Stok` }),
        ],
    });
}
b.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: a() },
        { title: `Edit Produk`, href: `/stores` },
    ],
};
export { b as default };
