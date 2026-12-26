import { a as e, i as t, s as n } from './utils-CCYxXZOd.js';
import { t as r } from './arrow-right-ZByg2BHv.js';
import { t as i } from './clock-C0E17vze.js';
import { ot as a } from './app-Cgxzksv1.js';
import { t as o } from './button-BhvG6II_.js';
var s = e(),
    c = t();
function l(e) {
    let t = (0, s.c)(24),
        { store: l, pricingUrl: u, loginUrl: d } = e,
        f = `${l.name} - Toko Sedang Nonaktif`,
        p;
    t[0] === f
        ? (p = t[1])
        : ((p = (0, c.jsx)(n, { title: f })), (t[0] = f), (t[1] = p));
    let m;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, c.jsx)(`span`, {
              className: `mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#1B4FD8]/10 text-[#1B4FD8] dark:text-[#8FB0FF]`,
              children: (0, c.jsx)(a, { className: `size-7` }),
          })),
          (t[2] = m))
        : (m = t[2]);
    let h;
    t[3] === l.domain
        ? (h = t[4])
        : ((h = (0, c.jsx)(`p`, {
              className: `mt-5 text-xs font-bold tracking-[0.18em] text-[#1B4FD8] uppercase dark:text-[#8FB0FF]`,
              children: l.domain,
          })),
          (t[3] = l.domain),
          (t[4] = h));
    let g;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, c.jsx)(`h1`, {
              className: `mt-2 font-display text-2xl font-extrabold`,
              children: `Toko sedang nonaktif`,
          })),
          (t[5] = g))
        : (g = t[5]);
    let _;
    t[6] === l.name
        ? (_ = t[7])
        : ((_ = (0, c.jsxs)(`p`, {
              className: `mt-3 text-sm leading-relaxed text-[#544D44] dark:text-[#BDB5A9]`,
              children: [
                  `Etalase `,
                  (0, c.jsx)(`strong`, { children: l.name }),
                  ` sementara tidak dapat diakses karena langganan toko sudah berakhir. Data toko tetap tersimpan.`,
              ],
          })),
          (t[6] = l.name),
          (t[7] = _));
    let v;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, c.jsxs)(`div`, {
              className: `mt-6 flex items-start gap-2 rounded-xl border border-[#1A1815]/10 bg-[#FFF9EE] px-4 py-3 text-left text-sm text-[#544D44] dark:border-[#F5EFE2]/10 dark:bg-[#12110F] dark:text-[#BDB5A9]`,
              children: [
                  (0, c.jsx)(i, {
                      className: `mt-0.5 size-4 shrink-0 text-[#1B4FD8]`,
                  }),
                  (0, c.jsx)(`span`, {
                      children: `Jika Anda pemilik toko, masuk ke dashboard untuk memperpanjang langganan dan mengaktifkan kembali etalase.`,
                  }),
              ],
          })),
          (t[8] = v))
        : (v = t[8]);
    let y;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, c.jsx)(r, { className: `size-4` })), (t[9] = y))
        : (y = t[9]);
    let b;
    t[10] === d
        ? (b = t[11])
        : ((b = (0, c.jsx)(o, {
              asChild: !0,
              className: `rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]`,
              children: (0, c.jsxs)(`a`, {
                  href: d,
                  children: [`Masuk ke Dashboard `, y],
              }),
          })),
          (t[10] = d),
          (t[11] = b));
    let x;
    t[12] === u
        ? (x = t[13])
        : ((x = (0, c.jsx)(o, {
              asChild: !0,
              variant: `outline`,
              className: `rounded-lg`,
              children: (0, c.jsx)(`a`, {
                  href: u,
                  children: `Lihat Harga Langganan`,
              }),
          })),
          (t[12] = u),
          (t[13] = x));
    let S;
    t[14] !== x || t[15] !== b
        ? ((S = (0, c.jsxs)(`div`, {
              className: `mt-6 flex flex-wrap justify-center gap-2`,
              children: [b, x],
          })),
          (t[14] = x),
          (t[15] = b),
          (t[16] = S))
        : (S = t[16]);
    let C;
    t[17] !== S || t[18] !== h || t[19] !== _
        ? ((C = (0, c.jsx)(`main`, {
              className: `flex min-h-screen items-center justify-center bg-[#FFF9EE] px-4 py-12 text-[#1A1815] dark:bg-[#12110F] dark:text-[#F5EFE2]`,
              children: (0, c.jsxs)(`div`, {
                  className: `w-full max-w-lg rounded-2xl border border-[#1A1815]/10 bg-white p-8 text-center shadow-sm dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]`,
                  children: [m, h, g, _, v, S],
              }),
          })),
          (t[17] = S),
          (t[18] = h),
          (t[19] = _),
          (t[20] = C))
        : (C = t[20]);
    let w;
    return (
        t[21] !== C || t[22] !== p
            ? ((w = (0, c.jsxs)(c.Fragment, { children: [p, C] })),
              (t[21] = C),
              (t[22] = p),
              (t[23] = w))
            : (w = t[23]),
        w
    );
}
export { l as default };
