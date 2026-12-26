import { a as e, i as t, s as n } from './utils-CCYxXZOd.js';
import { L as r, r as i } from './app-Cgxzksv1.js';
import { t as a } from './toko-forms-DP6dpq_4.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(8),
        { store: r } = e,
        c;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, s.jsx)(n, { title: `Tambah Kategori` })), (t[0] = c))
        : (c = t[0]);
    let l = `Untuk toko ${r.name}`,
        u;
    t[1] === l
        ? (u = t[2])
        : ((u = (0, s.jsx)(i, { title: `Tambah Kategori`, description: l })),
          (t[1] = l),
          (t[2] = u));
    let d;
    t[3] === r
        ? (d = t[4])
        : ((d = (0, s.jsx)(a, { store: r })), (t[3] = r), (t[4] = d));
    let f;
    return (
        t[5] !== u || t[6] !== d
            ? ((f = (0, s.jsxs)(s.Fragment, {
                  children: [
                      c,
                      (0, s.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [u, d],
                      }),
                  ],
              })),
              (t[5] = u),
              (t[6] = d),
              (t[7] = f))
            : (f = t[7]),
        f
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: r() },
        { title: `Tambah Kategori`, href: `/stores` },
    ],
};
export { c as default };
