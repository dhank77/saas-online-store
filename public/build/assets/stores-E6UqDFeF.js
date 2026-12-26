import { a as e, c as t, i as n, s as r } from './utils-CCYxXZOd.js';
import { t as i } from './plus-t66f5Oge.js';
import { L as a, i as o, r as s, s as c } from './app-Cgxzksv1.js';
import { t as l } from './button-BhvG6II_.js';
var u = e(),
    d = n();
function f(e) {
    let n = (0, u.c)(5),
        { stores: a } = e,
        c;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, d.jsx)(r, { title: `Toko Saya` })), (n[0] = c))
        : (c = n[0]);
    let f;
    n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, d.jsx)(s, {
              title: `Toko Saya`,
              description: `Semua toko milikmu`,
          })),
          (n[1] = f))
        : (f = n[1]);
    let m;
    n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [
                  f,
                  (0, d.jsx)(l, {
                      asChild: !0,
                      children: (0, d.jsxs)(t, {
                          href: o(),
                          children: [
                              (0, d.jsx)(i, { className: `size-4` }),
                              ` Buat Toko`,
                          ],
                      }),
                  }),
              ],
          })),
          (n[2] = m))
        : (m = n[2]);
    let h;
    return (
        n[3] === a
            ? (h = n[4])
            : ((h = (0, d.jsxs)(d.Fragment, {
                  children: [
                      c,
                      (0, d.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [
                              m,
                              a.length === 0
                                  ? (0, d.jsx)(`p`, {
                                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                                        children: `Belum ada toko. Buat toko pertamamu untuk mulai berjualan.`,
                                    })
                                  : (0, d.jsx)(`ul`, {
                                        className: `divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                                        children: a.map(p),
                                    }),
                          ],
                      }),
                  ],
              })),
              (n[3] = a),
              (n[4] = h)),
        h
    );
}
function p(e) {
    return (0, d.jsxs)(
        `li`,
        {
            className: `flex items-center justify-between gap-4 px-5 py-4`,
            children: [
                (0, d.jsxs)(`div`, {
                    children: [
                        (0, d.jsx)(t, {
                            href: c(e),
                            className: `font-medium hover:underline`,
                            children: e.name,
                        }),
                        (0, d.jsxs)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: [
                                e.domain,
                                ` · `,
                                e.products_count ?? 0,
                                ` produk ·`,
                                ` `,
                                e.categories_count ?? 0,
                                ` kategori`,
                            ],
                        }),
                    ],
                }),
                (0, d.jsx)(`span`, {
                    className: `rounded-full px-2 py-0.5 text-xs font-medium ${e.is_active ? `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300` : `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`}`,
                    children: e.is_active ? `Aktif` : `Nonaktif`,
                }),
            ],
        },
        e.id,
    );
}
f.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: a() },
        { title: `Toko Saya`, href: `/stores` },
    ],
};
export { f as default };
