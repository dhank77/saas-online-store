import { a as e, i as t, s as n } from './utils-CCYxXZOd.js';
import { L as r, r as i } from './app-Cgxzksv1.js';
import { r as a } from './toko-forms-DP6dpq_4.js';
var o = e(),
    s = t();
function c() {
    let e = (0, o.c)(2),
        t;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, s.jsx)(n, { title: `Buat Toko` })), (e[0] = t))
        : (t = e[0]);
    let r;
    return (
        e[1] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((r = (0, s.jsxs)(s.Fragment, {
                  children: [
                      t,
                      (0, s.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [
                              (0, s.jsx)(i, {
                                  title: `Buat Toko Baru`,
                                  description: `Slug toko dibuat otomatis dari nama toko.`,
                              }),
                              (0, s.jsx)(a, {}),
                          ],
                      }),
                  ],
              })),
              (e[1] = r))
            : (r = e[1]),
        r
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: r() },
        { title: `Buat Toko`, href: `/stores/create` },
    ],
};
export { c as default };
