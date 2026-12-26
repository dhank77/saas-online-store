import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, i as n, m as r, o as i, s as a } from './utils-CCYxXZOd.js';
import { t as o } from './arrow-right-ZByg2BHv.js';
import { t as s } from './globe-wYXTE-B3.js';
import { et as c, ot as l, z as u } from './app-Cgxzksv1.js';
import { t as d } from './google-button-CXPtD3In.js';
import { t as f } from './input-error-B63m2unB.js';
import { t as p } from './password-input-C7VfhSo0.js';
import { t as m } from './text-link-PpDaSVtt.js';
import { t as h } from './button-BhvG6II_.js';
import { t as g } from './label-DzKR7gPV.js';
import { t as _ } from './spinner-y24Jj2OA.js';
import { t as v } from './use-recaptcha-BcN-Cwqg.js';
import { n as y } from './wayfinder-Dp7PqxvV.js';
var b = e(r(), 1),
    x = t(),
    S = (e) => ({ url: S.url(e), method: `post` });
((S.definition = { methods: [`post`], url: `/register` }),
    (S.url = (e) => S.definition.url + y(e)),
    (S.post = (e) => ({ url: S.url(e), method: `post` })));
var C = (e) => ({ action: S.url(e), method: `post` });
((C.post = (e) => ({ action: S.url(e), method: `post` })),
    (S.form = C),
    Object.assign(S, S));
var w = n();
function T(e) {
    return e
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, ``)
        .replace(/\s+/g, `-`)
        .replace(/-+/g, `-`)
        .replace(/^-+|-+$/g, ``)
        .slice(0, 30);
}
function E(e) {
    let t = (0, x.c)(26),
        {
            passwordRules: n,
            claimedStoreName: r,
            claimedStoreSlug: y,
            centralDomain: C,
        } = e,
        E = r === void 0 ? `` : r,
        D = y === void 0 ? `` : y,
        O = C === void 0 ? `toko.id` : C,
        k = v(`register`),
        A;
    t[0] !== E || t[1] !== D
        ? ((A = T(D === `` ? E : D)), (t[0] = E), (t[1] = D), (t[2] = A))
        : (A = t[2]);
    let j = A,
        [M, N] = (0, b.useState)(E),
        [P, F] = (0, b.useState)(j),
        [I, L] = (0, b.useState)(D !== ``),
        R;
    t[3] !== M || t[4] !== P
        ? ((R = M.trim() !== `` || P.trim() !== ``),
          (t[3] = M),
          (t[4] = P),
          (t[5] = R))
        : (R = t[5]);
    let z = R,
        B;
    t[6] === I
        ? (B = t[7])
        : ((B = function (e) {
              (N(e), I || F(T(e)));
          }),
          (t[6] = I),
          (t[7] = B));
    let V = B,
        H;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = function (e) {
              (L(!0),
                  F(
                      e
                          .toLowerCase()
                          .replace(/[^a-z0-9-]/g, ``)
                          .slice(0, 30),
                  ));
          }),
          (t[8] = H))
        : (H = t[8]);
    let U = H,
        W;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, w.jsx)(a, { title: `Buat Akun & Toko` })), (t[9] = W))
        : (W = t[9]);
    let G, K;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = S.form()),
          (G = [`password`, `password_confirmation`]),
          (t[10] = G),
          (t[11] = K))
        : ((G = t[10]), (K = t[11]));
    let q;
    t[12] !== O ||
    t[13] !== V ||
    t[14] !== z ||
    t[15] !== n ||
    t[16] !== k ||
    t[17] !== M ||
    t[18] !== P
        ? ((q = (0, w.jsx)(i, {
              ...K,
              resetOnSuccess: G,
              disableWhileProcessing: !0,
              className: `flex flex-col gap-5`,
              children: (e) => {
                  let { processing: t, errors: r } = e;
                  return (0, w.jsxs)(w.Fragment, {
                      children: [
                          (0, w.jsx)(`input`, {
                              type: `hidden`,
                              name: `recaptcha_token`,
                              value: k,
                              readOnly: !0,
                          }),
                          (0, w.jsxs)(`div`, {
                              className: `flex flex-col gap-3 rounded-xl border-2 border-dashed border-[#1B4FD8]/45 bg-[#F5EFE2] p-4 dark:border-[#6694FF]/40 dark:bg-[#141210]`,
                              children: [
                                  (0, w.jsx)(`div`, {
                                      className: `flex items-center justify-between gap-2`,
                                      children: (0, w.jsxs)(`span`, {
                                          className: `inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wide text-[#1B4FD8] uppercase dark:text-[#7AA3FF]`,
                                          children: [
                                              (0, w.jsx)(l, {
                                                  className: `size-3.5`,
                                              }),
                                              z
                                                  ? `Link toko siap didaftarkan`
                                                  : `Link toko pertama (opsional)`,
                                          ],
                                      }),
                                  }),
                                  (0, w.jsxs)(`div`, {
                                      className: `grid gap-3`,
                                      children: [
                                          (0, w.jsxs)(`div`, {
                                              className: `grid gap-1.5`,
                                              children: [
                                                  (0, w.jsx)(g, {
                                                      htmlFor: `store_name`,
                                                      className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                                      children: `Nama Usaha / Toko`,
                                                  }),
                                                  (0, w.jsx)(c, {
                                                      id: `store_name`,
                                                      type: `text`,
                                                      name: `store_name`,
                                                      value: M,
                                                      onChange: (e) =>
                                                          V(e.target.value),
                                                      placeholder: `Contoh: Dapur Kue Sari`,
                                                      className: `h-9 rounded-lg border-2 border-[#1A1815]/18 bg-[#FFFDF7] text-sm font-semibold focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#1C1916] dark:focus-visible:border-[#6694FF]`,
                                                  }),
                                                  (0, w.jsx)(f, {
                                                      message: r.store_name,
                                                  }),
                                              ],
                                          }),
                                          (0, w.jsxs)(`div`, {
                                              className: `grid gap-1.5`,
                                              children: [
                                                  (0, w.jsx)(g, {
                                                      htmlFor: `store_slug`,
                                                      className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                                      children: `Alamat Subdomain`,
                                                  }),
                                                  (0, w.jsxs)(`div`, {
                                                      className: `flex items-center overflow-hidden rounded-lg border-2 border-[#1A1815]/18 bg-[#FFFDF7] focus-within:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#1C1916] dark:focus-within:border-[#6694FF]`,
                                                      children: [
                                                          (0, w.jsx)(`span`, {
                                                              className: `flex items-center pl-2.5 text-[#1B4FD8] dark:text-[#7AA3FF]`,
                                                              children: (0,
                                                              w.jsx)(s, {
                                                                  className: `size-3.5`,
                                                              }),
                                                          }),
                                                          (0, w.jsx)(`input`, {
                                                              id: `store_slug`,
                                                              type: `text`,
                                                              name: `store_slug`,
                                                              value: P,
                                                              onChange: (e) =>
                                                                  U(
                                                                      e.target
                                                                          .value,
                                                                  ),
                                                              placeholder: `dapur-kue-sari`,
                                                              className: `h-9 min-w-0 flex-1 bg-transparent px-2 font-mono text-xs font-bold outline-none placeholder:font-normal placeholder:text-[#847C71] dark:placeholder:text-[#968E83]`,
                                                          }),
                                                          (0, w.jsxs)(`span`, {
                                                              className: `shrink-0 border-l border-dashed border-[#1A1815]/20 bg-[#F5EFE2] px-2.5 py-2 font-mono text-[11px] font-medium text-[#544D44] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:text-[#B4ACA0]`,
                                                              children: [
                                                                  `.`,
                                                                  O,
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                                  (0, w.jsx)(f, {
                                                      message: r.store_slug,
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          (0, w.jsxs)(`div`, {
                              className: `grid gap-4`,
                              children: [
                                  (0, w.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, w.jsx)(g, {
                                              htmlFor: `name`,
                                              className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                              children: `Nama Lengkap Anda`,
                                          }),
                                          (0, w.jsx)(c, {
                                              id: `name`,
                                              type: `text`,
                                              required: !0,
                                              autoFocus: !0,
                                              tabIndex: 1,
                                              autoComplete: `name`,
                                              name: `name`,
                                              placeholder: `Nama pemilik toko`,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, w.jsx)(f, { message: r.name }),
                                      ],
                                  }),
                                  (0, w.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, w.jsx)(g, {
                                              htmlFor: `email`,
                                              className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                              children: `Alamat Email`,
                                          }),
                                          (0, w.jsx)(c, {
                                              id: `email`,
                                              type: `email`,
                                              required: !0,
                                              tabIndex: 2,
                                              autoComplete: `email`,
                                              name: `email`,
                                              placeholder: `nama@usahaanda.com`,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, w.jsx)(f, { message: r.email }),
                                      ],
                                  }),
                                  (0, w.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, w.jsx)(g, {
                                              htmlFor: `password`,
                                              className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                              children: `Kata Sandi`,
                                          }),
                                          (0, w.jsx)(p, {
                                              id: `password`,
                                              required: !0,
                                              tabIndex: 3,
                                              autoComplete: `new-password`,
                                              name: `password`,
                                              placeholder: `Buat kata sandi`,
                                              passwordrules: n,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, w.jsx)(f, {
                                              message: r.password,
                                          }),
                                      ],
                                  }),
                                  (0, w.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, w.jsx)(g, {
                                              htmlFor: `password_confirmation`,
                                              className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                              children: `Konfirmasi Kata Sandi`,
                                          }),
                                          (0, w.jsx)(p, {
                                              id: `password_confirmation`,
                                              required: !0,
                                              tabIndex: 4,
                                              autoComplete: `new-password`,
                                              name: `password_confirmation`,
                                              placeholder: `Ulangi kata sandi`,
                                              passwordrules: n,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, w.jsx)(f, {
                                              message: r.password_confirmation,
                                          }),
                                      ],
                                  }),
                                  (0, w.jsxs)(h, {
                                      type: `submit`,
                                      className: `mt-1 h-11 w-full rounded-lg bg-[#D13B24] font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210] dark:hover:bg-[#EF6852]`,
                                      tabIndex: 5,
                                      'data-test': `register-user-button`,
                                      children: [
                                          t && (0, w.jsx)(_, {}),
                                          z
                                              ? `Daftar & Aktifkan Toko`
                                              : `Buat Akun Gratis`,
                                          (0, w.jsx)(o, {
                                              className: `size-4`,
                                          }),
                                      ],
                                  }),
                                  (0, w.jsx)(f, { message: r.recaptcha_token }),
                              ],
                          }),
                          (0, w.jsxs)(`div`, {
                              className: `border-t-2 border-dashed border-[#1A1815]/15 pt-4 text-center text-sm text-[#544D44] dark:border-[#F5EFE2]/15 dark:text-[#B4ACA0]`,
                              children: [
                                  `Sudah punya akun?`,
                                  ` `,
                                  (0, w.jsx)(m, {
                                      href: u(),
                                      tabIndex: 6,
                                      className: `font-bold text-[#1B4FD8] decoration-[#1B4FD8]/40 hover:text-[#1540B0] dark:text-[#7AA3FF]`,
                                      children: `Masuk di sini`,
                                  }),
                              ],
                          }),
                      ],
                  });
              },
          })),
          (t[12] = O),
          (t[13] = V),
          (t[14] = z),
          (t[15] = n),
          (t[16] = k),
          (t[17] = M),
          (t[18] = P),
          (t[19] = q))
        : (q = t[19]);
    let J;
    t[20] !== M || t[21] !== P
        ? ((J = (0, w.jsx)(d, { storeName: M, storeSlug: P })),
          (t[20] = M),
          (t[21] = P),
          (t[22] = J))
        : (J = t[22]);
    let Y;
    return (
        t[23] !== q || t[24] !== J
            ? ((Y = (0, w.jsxs)(w.Fragment, { children: [W, q, J] })),
              (t[23] = q),
              (t[24] = J),
              (t[25] = Y))
            : (Y = t[25]),
        Y
    );
}
E.layout = {
    title: `Buka akun & etalase pertama Anda`,
    description: `Daftar gratis dan langsung aktifkan link toko pilihan Anda dalam satu langkah.`,
};
export { E as default };
