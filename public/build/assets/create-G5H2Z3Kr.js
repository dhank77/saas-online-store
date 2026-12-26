import { a as e, i as t, s as n } from './utils-CCYxXZOd.js';
import { L as r, r as i } from './app-Cgxzksv1.js';
import { n as a } from './toko-forms-DP6dpq_4.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(9),
        { store: r, categories: c } = e,
        l;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, s.jsx)(n, { title: `Tambah Produk` })), (t[0] = l))
        : (l = t[0]);
    let u = `Untuk toko ${r.name}`,
        d;
    t[1] === u
        ? (d = t[2])
        : ((d = (0, s.jsx)(i, { title: `Tambah Produk`, description: u })),
          (t[1] = u),
          (t[2] = d));
    let f;
    t[3] !== c || t[4] !== r
        ? ((f = (0, s.jsx)(a, { store: r, categories: c })),
          (t[3] = c),
          (t[4] = r),
          (t[5] = f))
        : (f = t[5]);
    let p;
    return (
        t[6] !== d || t[7] !== f
            ? ((p = (0, s.jsxs)(s.Fragment, {
                  children: [
                      l,
                      (0, s.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [d, f],
                      }),
                  ],
              })),
              (t[6] = d),
              (t[7] = f),
              (t[8] = p))
            : (p = t[8]),
        p
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: r() },
        { title: `Tambah Produk`, href: `/stores` },
    ],
};
export { c as default };
