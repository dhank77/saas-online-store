import { a as e, h as t, i as n, s as r } from './utils-CCYxXZOd.js';
import { L as i, a, r as o } from './app-Cgxzksv1.js';
import { r as s } from './toko-forms-DP6dpq_4.js';
import { t as c } from './button-BhvG6II_.js';
var l = e(),
    u = n();
function d(e) {
    let n = (0, l.c)(19),
        { store: i } = e,
        d;
    n[0] === i
        ? (d = n[1])
        : ((d = function () {
              confirm(
                  `Hapus toko "${i.name}"? Semua produk dan kategorinya ikut terhapus.`,
              ) && t.delete(a(i).url);
          }),
          (n[0] = i),
          (n[1] = d));
    let f = d,
        p = `Edit ${i.name}`,
        m;
    n[2] === p
        ? (m = n[3])
        : ((m = (0, u.jsx)(r, { title: p })), (n[2] = p), (n[3] = m));
    let h;
    n[4] === i.name
        ? (h = n[5])
        : ((h = (0, u.jsx)(o, { title: `Edit Toko`, description: i.name })),
          (n[4] = i.name),
          (n[5] = h));
    let g;
    n[6] === i
        ? (g = n[7])
        : ((g = (0, u.jsx)(s, { store: i })), (n[6] = i), (n[7] = g));
    let _, v;
    n[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, u.jsx)(`h2`, {
              className: `font-medium text-destructive`,
              children: `Hapus toko`,
          })),
          (v = (0, u.jsx)(`p`, {
              className: `mt-1 text-sm text-muted-foreground`,
              children: `Toko, semua kategori, dan semua produk di dalamnya akan dihapus permanen.`,
          })),
          (n[8] = _),
          (n[9] = v))
        : ((_ = n[8]), (v = n[9]));
    let y;
    n[10] === f
        ? (y = n[11])
        : ((y = (0, u.jsxs)(`div`, {
              className: `max-w-xl rounded-xl border border-destructive/40 p-5`,
              children: [
                  _,
                  v,
                  (0, u.jsx)(c, {
                      variant: `destructive`,
                      className: `mt-4`,
                      onClick: f,
                      children: `Hapus Toko`,
                  }),
              ],
          })),
          (n[10] = f),
          (n[11] = y));
    let b;
    n[12] !== h || n[13] !== g || n[14] !== y
        ? ((b = (0, u.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [h, g, y],
          })),
          (n[12] = h),
          (n[13] = g),
          (n[14] = y),
          (n[15] = b))
        : (b = n[15]);
    let x;
    return (
        n[16] !== m || n[17] !== b
            ? ((x = (0, u.jsxs)(u.Fragment, { children: [m, b] })),
              (n[16] = m),
              (n[17] = b),
              (n[18] = x))
            : (x = n[18]),
        x
    );
}
d.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: i() },
        { title: `Edit Toko`, href: `/stores` },
    ],
};
export { d as default };
