import { a as e, c as t, h as n, i as r, o as i } from './utils-CCYxXZOd.js';
import { t as a } from './arrow-right-ZByg2BHv.js';
import { dt as o, et as s } from './app-Cgxzksv1.js';
import { t as c } from './trash-2-9TSRqJVo.js';
import { t as l } from './CartController-DeY5tLVi.js';
import { t as u } from './input-error-B63m2unB.js';
import {
    a as d,
    n as f,
    r as p,
    t as m,
} from './storefront-layout-nAPYuTWa.js';
import { t as h } from './button-BhvG6II_.js';
import { n as g, r as _ } from './format-BpDzvlgn.js';
var v = e(),
    y = r();
function b(e) {
    let r = (0, v.c)(15),
        {
            store: b,
            items: x,
            subtotal: S,
            weight_grams: C,
            shipping_cost: w,
            shipping_mode: T,
            total: E,
            has_issues: D,
            cartCount: O,
        } = e,
        k;
    r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = function (e, t) {
              confirm(`Hapus "${t}" dari keranjang?`) &&
                  n.delete(l.destroy.url({ product: e }));
          }),
          (r[0] = k))
        : (k = r[0]);
    let A = k,
        j;
    r[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, y.jsxs)(`div`, {
              children: [
                  (0, y.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Keranjang Belanja`,
                  }),
                  (0, y.jsx)(`p`, {
                      className: `text-sm text-neutral-500`,
                      children: `Periksa produk sebelum lanjut ke checkout.`,
                  }),
              ],
          })),
          (r[1] = j))
        : (j = r[1]);
    let M;
    r[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, y.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-3`,
              children: [
                  j,
                  (0, y.jsx)(h, {
                      asChild: !0,
                      variant: `ghost`,
                      size: `sm`,
                      children: (0, y.jsx)(t, {
                          href: p(),
                          children: `Lanjut belanja`,
                      }),
                  }),
              ],
          })),
          (r[2] = M))
        : (M = r[2]);
    let N;
    r[3] !== D ||
    r[4] !== x ||
    r[5] !== w ||
    r[6] !== T ||
    r[7] !== S ||
    r[8] !== E ||
    r[9] !== C
        ? ((N =
              x.length === 0
                  ? (0, y.jsxs)(`div`, {
                        className: `mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed border-black/15 px-6 py-16 text-center dark:border-white/15`,
                        children: [
                            (0, y.jsx)(o, {
                                className: `size-10 text-neutral-400`,
                            }),
                            (0, y.jsx)(`p`, {
                                className: `font-medium`,
                                children: `Keranjang masih kosong`,
                            }),
                            (0, y.jsx)(`p`, {
                                className: `text-sm text-neutral-500`,
                                children: `Yuk pilih produk favoritmu di etalase.`,
                            }),
                            (0, y.jsx)(h, {
                                asChild: !0,
                                className: `mt-2`,
                                children: (0, y.jsx)(t, {
                                    href: p(),
                                    children: `Mulai Belanja`,
                                }),
                            }),
                        ],
                    })
                  : (0, y.jsxs)(`div`, {
                        className: `mt-6 grid gap-6 lg:grid-cols-[1fr_340px]`,
                        children: [
                            (0, y.jsx)(`ul`, {
                                className: `space-y-3`,
                                children: x.map((e) =>
                                    (0, y.jsxs)(
                                        `li`,
                                        {
                                            className: `flex flex-wrap gap-4 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900`,
                                            children: [
                                                (0, y.jsx)(t, {
                                                    href: f(e.slug),
                                                    className: `size-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800`,
                                                    children: e.image_url
                                                        ? (0, y.jsx)(`img`, {
                                                              src: e.image_url,
                                                              alt: e.name,
                                                              className: `size-full object-cover`,
                                                          })
                                                        : (0, y.jsx)(`span`, {
                                                              className: `flex size-full items-center justify-center text-neutral-400`,
                                                              children: (0,
                                                              y.jsx)(o, {
                                                                  className: `size-7`,
                                                              }),
                                                          }),
                                                }),
                                                (0, y.jsxs)(`div`, {
                                                    className: `min-w-0 flex-1`,
                                                    children: [
                                                        (0, y.jsx)(t, {
                                                            href: f(e.slug),
                                                            className: `font-medium hover:underline`,
                                                            children: e.name,
                                                        }),
                                                        (0, y.jsxs)(`p`, {
                                                            className: `text-sm text-neutral-500`,
                                                            children: [
                                                                g(e.price),
                                                                ` / item • Stok `,
                                                                e.stock,
                                                            ],
                                                        }),
                                                        !e.in_stock &&
                                                            (0, y.jsx)(`p`, {
                                                                className: `mt-1 text-sm text-red-600 dark:text-red-400`,
                                                                children: `Stok tidak cukup untuk jumlah ini. Kurangi jumlah atau hapus produk.`,
                                                            }),
                                                        (0, y.jsxs)(`div`, {
                                                            className: `mt-3 flex flex-wrap items-center gap-3`,
                                                            children: [
                                                                (0, y.jsx)(i, {
                                                                    ...l.update.form(
                                                                        {
                                                                            product:
                                                                                e.slug,
                                                                        },
                                                                    ),
                                                                    className: `flex items-end gap-2`,
                                                                    children: (
                                                                        t,
                                                                    ) => {
                                                                        let {
                                                                            processing:
                                                                                n,
                                                                            errors: r,
                                                                        } = t;
                                                                        return (0,
                                                                        y.jsxs)(
                                                                            y.Fragment,
                                                                            {
                                                                                children:
                                                                                    [
                                                                                        (0,
                                                                                        y.jsxs)(
                                                                                            `div`,
                                                                                            {
                                                                                                className: `grid gap-1`,
                                                                                                children:
                                                                                                    [
                                                                                                        (0,
                                                                                                        y.jsx)(
                                                                                                            `label`,
                                                                                                            {
                                                                                                                htmlFor: `quantity-${e.id}`,
                                                                                                                className: `text-xs text-neutral-500`,
                                                                                                                children: `Jumlah`,
                                                                                                            },
                                                                                                        ),
                                                                                                        (0,
                                                                                                        y.jsx)(
                                                                                                            s,
                                                                                                            {
                                                                                                                id: `quantity-${e.id}`,
                                                                                                                name: `quantity`,
                                                                                                                type: `number`,
                                                                                                                min: 1,
                                                                                                                max: Math.max(
                                                                                                                    1,
                                                                                                                    e.stock,
                                                                                                                ),
                                                                                                                defaultValue:
                                                                                                                    e.quantity,
                                                                                                                className: `w-20`,
                                                                                                            },
                                                                                                        ),
                                                                                                    ],
                                                                                            },
                                                                                        ),
                                                                                        (0,
                                                                                        y.jsx)(
                                                                                            h,
                                                                                            {
                                                                                                type: `submit`,
                                                                                                size: `sm`,
                                                                                                variant: `outline`,
                                                                                                disabled:
                                                                                                    n,
                                                                                                children: `Ubah`,
                                                                                            },
                                                                                        ),
                                                                                        (0,
                                                                                        y.jsx)(
                                                                                            u,
                                                                                            {
                                                                                                message:
                                                                                                    r.quantity,
                                                                                            },
                                                                                        ),
                                                                                    ],
                                                                            },
                                                                        );
                                                                    },
                                                                }),
                                                                (0, y.jsxs)(h, {
                                                                    type: `button`,
                                                                    size: `sm`,
                                                                    variant: `ghost`,
                                                                    onClick:
                                                                        () =>
                                                                            A(
                                                                                e.slug,
                                                                                e.name,
                                                                            ),
                                                                    children: [
                                                                        (0,
                                                                        y.jsx)(
                                                                            c,
                                                                            {
                                                                                className: `size-4`,
                                                                            },
                                                                        ),
                                                                        ` Hapus`,
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, y.jsx)(`div`, {
                                                    className: `ml-auto text-right font-semibold`,
                                                    children: g(e.line_total),
                                                }),
                                            ],
                                        },
                                        e.id,
                                    ),
                                ),
                            }),
                            (0, y.jsxs)(`aside`, {
                                className: `h-fit rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
                                children: [
                                    (0, y.jsx)(`h2`, {
                                        className: `font-semibold`,
                                        children: `Ringkasan`,
                                    }),
                                    (0, y.jsxs)(`dl`, {
                                        className: `mt-4 space-y-2 text-sm`,
                                        children: [
                                            (0, y.jsxs)(`div`, {
                                                className: `flex justify-between gap-3`,
                                                children: [
                                                    (0, y.jsx)(`dt`, {
                                                        className: `text-neutral-500`,
                                                        children: `Subtotal`,
                                                    }),
                                                    (0, y.jsx)(`dd`, {
                                                        children: g(S),
                                                    }),
                                                ],
                                            }),
                                            (0, y.jsxs)(`div`, {
                                                className: `flex justify-between gap-3`,
                                                children: [
                                                    (0, y.jsxs)(`dt`, {
                                                        className: `text-neutral-500`,
                                                        children: [
                                                            `Ongkir `,
                                                            T === `per_kg`
                                                                ? `(${_(C)} kg)`
                                                                : `(flat)`,
                                                        ],
                                                    }),
                                                    (0, y.jsx)(`dd`, {
                                                        children: g(w),
                                                    }),
                                                ],
                                            }),
                                            (0, y.jsxs)(`div`, {
                                                className: `flex justify-between gap-3 border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10`,
                                                children: [
                                                    (0, y.jsx)(`dt`, {
                                                        children: `Total`,
                                                    }),
                                                    (0, y.jsx)(`dd`, {
                                                        children: g(E),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    D &&
                                        (0, y.jsx)(`p`, {
                                            className: `mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300`,
                                            children: `Ada produk yang stoknya tidak mencukupi. Perbaiki dulu sebelum checkout.`,
                                        }),
                                    D
                                        ? (0, y.jsxs)(h, {
                                              className: `mt-5 w-full`,
                                              disabled: !0,
                                              children: [
                                                  `Lanjut ke Checkout `,
                                                  (0, y.jsx)(a, {
                                                      className: `size-4`,
                                                  }),
                                              ],
                                          })
                                        : (0, y.jsx)(h, {
                                              asChild: !0,
                                              className: `mt-5 w-full`,
                                              children: (0, y.jsxs)(t, {
                                                  href: d(),
                                                  children: [
                                                      `Lanjut ke Checkout `,
                                                      (0, y.jsx)(a, {
                                                          className: `size-4`,
                                                      }),
                                                  ],
                                              }),
                                          }),
                                ],
                            }),
                        ],
                    })),
          (r[3] = D),
          (r[4] = x),
          (r[5] = w),
          (r[6] = T),
          (r[7] = S),
          (r[8] = E),
          (r[9] = C),
          (r[10] = N))
        : (N = r[10]);
    let P;
    return (
        r[11] !== O || r[12] !== b || r[13] !== N
            ? ((P = (0, y.jsxs)(m, {
                  store: b,
                  cartCount: O,
                  title: `Keranjang`,
                  children: [M, N],
              })),
              (r[11] = O),
              (r[12] = b),
              (r[13] = N),
              (r[14] = P))
            : (P = r[14]),
        P
    );
}
export { b as default };
