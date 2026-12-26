import { a as e, i as t, s as n } from './utils-CCYxXZOd.js';
import { L as r, r as i } from './app-Cgxzksv1.js';
import { t as a } from './toko-forms-DP6dpq_4.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(13),
        { store: r, category: c } = e,
        l = `Edit ${c.name}`,
        u;
    t[0] === l
        ? (u = t[1])
        : ((u = (0, s.jsx)(n, { title: l })), (t[0] = l), (t[1] = u));
    let d;
    t[2] === c.name
        ? (d = t[3])
        : ((d = (0, s.jsx)(i, { title: `Edit Kategori`, description: c.name })),
          (t[2] = c.name),
          (t[3] = d));
    let f;
    t[4] !== c || t[5] !== r
        ? ((f = (0, s.jsx)(a, { store: r, category: c })),
          (t[4] = c),
          (t[5] = r),
          (t[6] = f))
        : (f = t[6]);
    let p;
    t[7] !== d || t[8] !== f
        ? ((p = (0, s.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [d, f],
          })),
          (t[7] = d),
          (t[8] = f),
          (t[9] = p))
        : (p = t[9]);
    let m;
    return (
        t[10] !== u || t[11] !== p
            ? ((m = (0, s.jsxs)(s.Fragment, { children: [u, p] })),
              (t[10] = u),
              (t[11] = p),
              (t[12] = m))
            : (m = t[12]),
        m
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: r() },
        { title: `Edit Kategori`, href: `/stores` },
    ],
};
export { c as default };
