import { a as e, c as t, i as n, o as r } from './utils-CCYxXZOd.js';
import { c as i, r as a, t as o } from './storefront-layout-nAPYuTWa.js';
import { t as s } from './OrderTrackingController-BVkBFpYG.js';
import { t as c } from './input-error-B63m2unB.js';
import { t as l } from './button-BhvG6II_.js';
import { et as u } from './app-Cgxzksv1.js';
import { t as d } from './label-DzKR7gPV.js';
var f = e(),
    p = n();
function m(e) {
    let n = (0, f.c)(6),
        { store: c, cartCount: l } = e,
        u;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, p.jsxs)(`div`, {
              className: `flex flex-col items-center text-center`,
              children: [
                  (0, p.jsx)(`span`, {
                      className: `flex size-12 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800`,
                      children: (0, p.jsx)(i, { className: `size-6` }),
                  }),
                  (0, p.jsx)(`h1`, {
                      className: `mt-4 text-2xl font-semibold tracking-tight`,
                      children: `Lacak Pesanan`,
                  }),
                  (0, p.jsx)(`p`, {
                      className: `mt-1 text-sm text-neutral-500`,
                      children: `Masukkan kode order dan nomor HP yang dipakai saat checkout.`,
                  }),
              ],
          })),
          (n[0] = u))
        : (u = n[0]);
    let d;
    n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, p.jsx)(r, {
              ...s.lookup.form(),
              className: `mt-6 space-y-4 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
              children: h,
          })),
          (n[1] = d))
        : (d = n[1]);
    let m;
    n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, p.jsxs)(`div`, {
              className: `mx-auto max-w-md`,
              children: [
                  u,
                  d,
                  (0, p.jsx)(`p`, {
                      className: `mt-4 text-center text-sm text-neutral-500`,
                      children: (0, p.jsx)(t, {
                          href: a(),
                          className: `hover:underline`,
                          children: `Kembali ke etalase`,
                      }),
                  }),
              ],
          })),
          (n[2] = m))
        : (m = n[2]);
    let g;
    return (
        n[3] !== l || n[4] !== c
            ? ((g = (0, p.jsx)(o, {
                  store: c,
                  cartCount: l,
                  title: `Lacak Pesanan`,
                  children: m,
              })),
              (n[3] = l),
              (n[4] = c),
              (n[5] = g))
            : (g = n[5]),
        g
    );
}
function h(e) {
    let { processing: t, errors: n } = e;
    return (0, p.jsxs)(p.Fragment, {
        children: [
            (0, p.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, p.jsx)(d, { htmlFor: `code`, children: `Kode order` }),
                    (0, p.jsx)(u, {
                        id: `code`,
                        name: `code`,
                        required: !0,
                        maxLength: 32,
                        placeholder: `ORD-XXXXXXXX`,
                        className: `font-mono uppercase`,
                    }),
                    (0, p.jsx)(c, { message: n.code }),
                ],
            }),
            (0, p.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, p.jsx)(d, { htmlFor: `phone`, children: `Nomor HP` }),
                    (0, p.jsx)(u, {
                        id: `phone`,
                        name: `phone`,
                        required: !0,
                        inputMode: `tel`,
                        placeholder: `08xxxxxxxxxx`,
                    }),
                    (0, p.jsx)(c, { message: n.phone }),
                ],
            }),
            (0, p.jsx)(l, {
                type: `submit`,
                className: `w-full`,
                disabled: t,
                children: t ? `Mencari pesanan...` : `Lacak Pesanan`,
            }),
        ],
    });
}
export { m as default };
