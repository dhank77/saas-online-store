import { a as e, c as t, f as n, i as r, s as i } from './utils-CCYxXZOd.js';
import { t as a } from './triangle-alert-JB6XAICE.js';
import {
    L as o,
    i as s,
    m as c,
    mt as l,
    ot as u,
    p as d,
    s as f,
    st as p,
    y as m,
} from './app-Cgxzksv1.js';
import { t as h } from './external-link-CePeib6-.js';
import { t as g } from './plus-t66f5Oge.js';
import { t as _ } from './button-BhvG6II_.js';
import { t as v } from './format-BpDzvlgn.js';
import { r as y } from './billing-BX78FBHa.js';
var b = e(),
    x = r();
function S(e) {
    switch (e) {
        case `active`:
            return `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`;
        case `trial`:
            return `bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300`;
        case `grace`:
            return `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`;
        case `suspended`:
            return `bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300`;
        default:
            return `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`;
    }
}
function C(e) {
    let r = (0, b.c)(10),
        { stores: a } = e,
        { flash: o } = n().props,
        c;
    r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, x.jsx)(i, { title: `Dashboard` })), (r[0] = c))
        : (c = r[0]);
    let l;
    r[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, x.jsxs)(`div`, {
              children: [
                  (0, x.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Toko Saya`,
                  }),
                  (0, x.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Kelola toko, kategori, dan produk kamu dari sini.`,
                  }),
              ],
          })),
          (r[1] = l))
        : (l = r[1]);
    let d;
    r[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, x.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [
                  l,
                  (0, x.jsx)(_, {
                      asChild: !0,
                      children: (0, x.jsxs)(t, {
                          href: s(),
                          children: [
                              (0, x.jsx)(g, { className: `size-4` }),
                              ` Buat Toko Baru`,
                          ],
                      }),
                  }),
              ],
          })),
          (r[2] = d))
        : (d = r[2]);
    let f;
    r[3] === o
        ? (f = r[4])
        : ((f =
              o?.success &&
              (0, x.jsx)(`div`, {
                  className: `rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300`,
                  children: o.success,
              })),
          (r[3] = o),
          (r[4] = f));
    let p;
    r[5] === a
        ? (p = r[6])
        : ((p =
              a.length === 0
                  ? (0, x.jsxs)(`div`, {
                        className: `flex flex-col items-center gap-3 rounded-xl border border-dashed border-sidebar-border/70 px-6 py-16 text-center dark:border-sidebar-border`,
                        children: [
                            (0, x.jsx)(u, {
                                className: `size-10 text-muted-foreground`,
                            }),
                            (0, x.jsx)(`h2`, {
                                className: `text-lg font-medium`,
                                children: `Belum punya toko`,
                            }),
                            (0, x.jsxs)(`p`, {
                                className: `max-w-sm text-sm text-muted-foreground`,
                                children: [
                                    `Buat toko pertamamu, lalu tambahkan kategori dan produk. Etalase publik akan otomatis tersedia di `,
                                    (0, x.jsx)(`span`, {
                                        className: `font-medium`,
                                        children: `subdomain pilihanmu`,
                                    }),
                                    `.`,
                                ],
                            }),
                            (0, x.jsx)(_, {
                                asChild: !0,
                                className: `mt-2`,
                                children: (0, x.jsxs)(t, {
                                    href: s(),
                                    children: [
                                        (0, x.jsx)(g, { className: `size-4` }),
                                        ` Buat Toko Pertama`,
                                    ],
                                }),
                            }),
                        ],
                    })
                  : (0, x.jsx)(`div`, {
                        className: `grid gap-4 md:grid-cols-2 xl:grid-cols-3`,
                        children: a.map(w),
                    })),
          (r[5] = a),
          (r[6] = p));
    let m;
    return (
        r[7] !== f || r[8] !== p
            ? ((m = (0, x.jsxs)(x.Fragment, {
                  children: [
                      c,
                      (0, x.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [d, f, p],
                      }),
                  ],
              })),
              (r[7] = f),
              (r[8] = p),
              (r[9] = m))
            : (m = r[9]),
        m
    );
}
function w(e) {
    let n = e.subscription_status ?? `trial`,
        r = e.subscription_status_label ?? n,
        i =
            n === `trial`
                ? e.trial_ends_at
                : n === `grace`
                  ? e.grace_ends_at
                  : e.subscription_ends_at;
    return (0, x.jsxs)(
        `div`,
        {
            className: `flex flex-col rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border`,
            children: [
                (0, x.jsxs)(`div`, {
                    className: `flex items-start justify-between gap-2`,
                    children: [
                        (0, x.jsx)(`h2`, {
                            className: `font-semibold`,
                            children: e.name,
                        }),
                        (0, x.jsxs)(`div`, {
                            className: `flex shrink-0 flex-wrap justify-end gap-1`,
                            children: [
                                (0, x.jsx)(`span`, {
                                    className: `rounded-full px-2 py-0.5 text-xs font-medium ${e.is_active ? `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300` : `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`}`,
                                    children: e.is_active
                                        ? `Aktif`
                                        : `Nonaktif`,
                                }),
                                (0, x.jsx)(`span`, {
                                    className: `rounded-full px-2 py-0.5 text-xs font-medium ${S(n)}`,
                                    children: r,
                                }),
                            ],
                        }),
                    ],
                }),
                (0, x.jsx)(`p`, {
                    className: `mt-1 line-clamp-2 text-sm text-muted-foreground`,
                    children: e.description ?? `Tanpa deskripsi`,
                }),
                n === `suspended`
                    ? (0, x.jsxs)(`div`, {
                          className: `mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                          children: [
                              (0, x.jsx)(a, {
                                  className: `mt-0.5 size-3.5 shrink-0`,
                              }),
                              (0, x.jsx)(`span`, {
                                  children: `Toko nonaktif karena langganan berakhir. Perpanjang untuk mengaktifkan etalase kembali.`,
                              }),
                          ],
                      })
                    : n === `grace`
                      ? (0, x.jsxs)(`div`, {
                            className: `mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300`,
                            children: [
                                (0, x.jsx)(a, {
                                    className: `mt-0.5 size-3.5 shrink-0`,
                                }),
                                (0, x.jsxs)(`span`, {
                                    children: [
                                        `Masa tenggang sampai `,
                                        v(i ?? null),
                                        `. Segera perpanjang langganan.`,
                                    ],
                                }),
                            ],
                        })
                      : (0, x.jsx)(`p`, {
                            className: `mt-3 text-xs text-muted-foreground`,
                            children:
                                n === `trial`
                                    ? `Trial berakhir ${v(e.trial_ends_at ?? null)}`
                                    : `Langganan aktif sampai ${v(e.subscription_ends_at ?? null)}`,
                        }),
                (0, x.jsxs)(`dl`, {
                    className: `mt-4 grid grid-cols-4 gap-2 text-center`,
                    children: [
                        (0, x.jsxs)(`div`, {
                            className: `rounded-lg bg-muted/60 px-2 py-3`,
                            children: [
                                (0, x.jsx)(`dt`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: `Produk`,
                                }),
                                (0, x.jsx)(`dd`, {
                                    className: `text-lg font-semibold`,
                                    children: e.products_count,
                                }),
                            ],
                        }),
                        (0, x.jsxs)(`div`, {
                            className: `rounded-lg bg-muted/60 px-2 py-3`,
                            children: [
                                (0, x.jsx)(`dt`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: `Aktif`,
                                }),
                                (0, x.jsx)(`dd`, {
                                    className: `text-lg font-semibold`,
                                    children: e.active_products_count,
                                }),
                            ],
                        }),
                        (0, x.jsxs)(`div`, {
                            className: `rounded-lg bg-muted/60 px-2 py-3`,
                            children: [
                                (0, x.jsx)(`dt`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: `Kategori`,
                                }),
                                (0, x.jsx)(`dd`, {
                                    className: `text-lg font-semibold`,
                                    children: e.categories_count,
                                }),
                            ],
                        }),
                        (0, x.jsxs)(`div`, {
                            className: `rounded-lg bg-muted/60 px-2 py-3`,
                            children: [
                                (0, x.jsx)(`dt`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: `Pesanan`,
                                }),
                                (0, x.jsxs)(`dd`, {
                                    className: `text-lg font-semibold`,
                                    children: [
                                        e.orders_count ?? 0,
                                        (e.new_orders_count ?? 0) > 0 &&
                                            (0, x.jsxs)(`span`, {
                                                className: `ml-1 align-top text-[10px] font-semibold text-blue-700 dark:text-blue-400`,
                                                children: [
                                                    `+`,
                                                    e.new_orders_count,
                                                ],
                                            }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                (0, x.jsxs)(`div`, {
                    className: `mt-5 flex flex-wrap gap-2`,
                    children: [
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            children: (0, x.jsx)(t, {
                                href: f(e),
                                children: `Kelola`,
                            }),
                        }),
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            children: (0, x.jsx)(t, {
                                href: d(e),
                                children: `Produk`,
                            }),
                        }),
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            children: (0, x.jsx)(t, {
                                href: m(e),
                                children: `Kategori`,
                            }),
                        }),
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            children: (0, x.jsxs)(t, {
                                href: c(e),
                                children: [
                                    (0, x.jsx)(p, { className: `size-3.5` }),
                                    ` Pesanan`,
                                ],
                            }),
                        }),
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            variant:
                                n === `suspended` || n === `grace`
                                    ? `default`
                                    : `outline`,
                            children: (0, x.jsxs)(t, {
                                href: y({ store: e.slug }),
                                children: [
                                    (0, x.jsx)(l, { className: `size-3.5` }),
                                    n === `suspended` || n === `grace`
                                        ? `Perpanjang`
                                        : `Langganan`,
                                ],
                            }),
                        }),
                        (0, x.jsx)(_, {
                            asChild: !0,
                            size: `sm`,
                            variant: `ghost`,
                            children: (0, x.jsxs)(`a`, {
                                href: e.storefront_url,
                                target: `_blank`,
                                rel: `noreferrer`,
                                children: [
                                    (0, x.jsx)(h, { className: `size-3.5` }),
                                    ` Etalase`,
                                ],
                            }),
                        }),
                    ],
                }),
            ],
        },
        e.id,
    );
}
C.layout = { breadcrumbs: [{ title: `Dashboard`, href: o() }] };
export { C as default };
