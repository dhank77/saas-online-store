import { a as e, c as t, f as n, i as r, s as i } from './utils-CCYxXZOd.js';
import { t as a } from './arrow-right-ZByg2BHv.js';
import { t as o } from './badge-check-sqBErZGV.js';
import { t as s } from './check-BUWiWR1j.js';
import { t as c } from './clock-C0E17vze.js';
import {
    H as l,
    L as u,
    R as d,
    ct as f,
    mt as p,
    ot as m,
    pt as h,
    z as g,
} from './app-Cgxzksv1.js';
import { t as _ } from './button-BhvG6II_.js';
import { n as v } from './format-BpDzvlgn.js';
var y = e(),
    b = r();
function x(e) {
    let r = (0, y.c)(53),
        { plan: s, hasStore: x } = e,
        { auth: C } = n().props,
        w;
    r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = [
              `Etalase toko online dengan subdomain sendiri`,
              `Kelola produk, kategori, foto, harga, dan stok`,
              `Keranjang belanja dan checkout tamu tanpa akun`,
              `Lacak pesanan untuk pembeli`,
              `Notifikasi pesanan baru via email`,
              `Pembayaran langganan otomatis lewat payment gateway`,
          ]),
          (r[0] = w))
        : (w = r[0]);
    let T = w,
        E;
    r[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, b.jsx)(i, { title: `Harga` })), (r[1] = E))
        : (E = r[1]);
    let D;
    r[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = d()), (r[2] = D))
        : (D = r[2]);
    let O;
    r[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, b.jsxs)(t, {
              href: D,
              className: `flex items-center gap-2 font-bold`,
              children: [
                  (0, b.jsx)(`span`, {
                      className: `flex size-9 items-center justify-center rounded-xl bg-[#1B4FD8] text-white`,
                      children: (0, b.jsx)(m, { className: `size-4` }),
                  }),
                  `Tokosaas`,
              ],
          })),
          (r[3] = O))
        : (O = r[3]);
    let k;
    r[4] === C.user
        ? (k = r[5])
        : ((k = (0, b.jsx)(`header`, {
              className: `border-b border-[#1A1815]/10 dark:border-[#F5EFE2]/10`,
              children: (0, b.jsxs)(`div`, {
                  className: `mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6`,
                  children: [
                      O,
                      (0, b.jsx)(`nav`, {
                          className: `flex items-center gap-2`,
                          children: C.user
                              ? (0, b.jsx)(_, {
                                    asChild: !0,
                                    className: `rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]`,
                                    children: (0, b.jsxs)(t, {
                                        href: u(),
                                        prefetch: !0,
                                        children: [
                                            `Buka Dashboard `,
                                            (0, b.jsx)(a, {
                                                className: `size-4`,
                                            }),
                                        ],
                                    }),
                                })
                              : (0, b.jsxs)(b.Fragment, {
                                    children: [
                                        (0, b.jsx)(_, {
                                            asChild: !0,
                                            variant: `ghost`,
                                            className: `font-semibold`,
                                            children: (0, b.jsx)(t, {
                                                href: g(),
                                                prefetch: !0,
                                                children: `Masuk`,
                                            }),
                                        }),
                                        (0, b.jsx)(_, {
                                            asChild: !0,
                                            className: `rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]`,
                                            children: (0, b.jsxs)(t, {
                                                href: l(),
                                                prefetch: !0,
                                                children: [
                                                    `Buat Toko Gratis `,
                                                    (0, b.jsx)(a, {
                                                        className: `size-4`,
                                                    }),
                                                ],
                                            }),
                                        }),
                                    ],
                                }),
                      }),
                  ],
              }),
          })),
          (r[4] = C.user),
          (r[5] = k));
    let A, j;
    r[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, b.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5 rounded-full border border-[#1B4FD8]/20 bg-[#1B4FD8]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#1B4FD8] dark:text-[#8FB0FF]`,
              children: [
                  (0, b.jsx)(p, { className: `size-3.5` }),
                  ` Paket Standar`,
              ],
          })),
          (j = (0, b.jsx)(`h1`, {
              className: `mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl`,
              children: `Satu harga sederhana untuk toko online Anda`,
          })),
          (r[6] = A),
          (r[7] = j))
        : ((A = r[6]), (j = r[7]));
    let M = s.trial_days,
        N;
    r[8] === s.price
        ? (N = r[9])
        : ((N = v(s.price)), (r[8] = s.price), (r[9] = N));
    let P;
    r[10] !== s.trial_days || r[11] !== N
        ? ((P = (0, b.jsxs)(`div`, {
              className: `mx-auto max-w-2xl text-center`,
              children: [
                  A,
                  j,
                  (0, b.jsxs)(`p`, {
                      className: `mt-3 text-base text-[#544D44] dark:text-[#BDB5A9]`,
                      children: [
                          `Coba gratis `,
                          M,
                          ` hari, lalu lanjutkan dengan `,
                          N,
                          ` per bulan. Tanpa biaya tersembunyi.`,
                      ],
                  }),
              ],
          })),
          (r[10] = s.trial_days),
          (r[11] = N),
          (r[12] = P))
        : (P = r[12]);
    let F;
    r[13] === s.price
        ? (F = r[14])
        : ((F = v(s.price)), (r[13] = s.price), (r[14] = F));
    let I;
    r[15] === F
        ? (I = r[16])
        : ((I = (0, b.jsx)(`span`, {
              className: `font-display text-4xl font-extrabold`,
              children: F,
          })),
          (r[15] = F),
          (r[16] = I));
    let L;
    r[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, b.jsx)(`span`, {
              className: `text-sm text-[#6B6257] dark:text-[#BDB5A9]`,
              children: `/ bulan`,
          })),
          (r[17] = L))
        : (L = r[17]);
    let R;
    r[18] === I
        ? (R = r[19])
        : ((R = (0, b.jsxs)(`div`, {
              className: `flex items-baseline gap-2`,
              children: [I, L],
          })),
          (r[18] = I),
          (r[19] = R));
    let z;
    r[20] === s.product_name
        ? (z = r[21])
        : ((z = (0, b.jsxs)(`p`, {
              className: `mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]`,
              children: [
                  s.product_name,
                  `. Masa aktif 1 bulan per pembayaran.`,
              ],
          })),
          (r[20] = s.product_name),
          (r[21] = z));
    let B;
    r[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, b.jsx)(`ul`, {
              className: `mt-6 space-y-3`,
              children: T.map(S),
          })),
          (r[22] = B))
        : (B = r[22]);
    let V;
    r[23] !== C.user || r[24] !== x
        ? ((V = (0, b.jsx)(`div`, {
              className: `mt-7`,
              children: C.user
                  ? (0, b.jsx)(_, {
                        asChild: !0,
                        className: `w-full rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]`,
                        children: (0, b.jsxs)(t, {
                            href: x ? u() : l(),
                            prefetch: !0,
                            children: [
                                x
                                    ? `Kelola Langganan di Dashboard`
                                    : `Buat Toko Sekarang`,
                                (0, b.jsx)(a, { className: `size-4` }),
                            ],
                        }),
                    })
                  : (0, b.jsx)(_, {
                        asChild: !0,
                        className: `w-full rounded-lg bg-[#1B4FD8] font-bold text-white hover:bg-[#1540B0]`,
                        children: (0, b.jsxs)(t, {
                            href: l(),
                            prefetch: !0,
                            children: [
                                `Buat Toko Gratis `,
                                (0, b.jsx)(a, { className: `size-4` }),
                            ],
                        }),
                    }),
          })),
          (r[23] = C.user),
          (r[24] = x),
          (r[25] = V))
        : (V = r[25]);
    let H;
    r[26] !== R || r[27] !== z || r[28] !== V
        ? ((H = (0, b.jsxs)(`div`, {
              className: `rounded-2xl border border-[#1A1815]/10 bg-white p-7 shadow-sm dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]`,
              children: [R, z, B, V],
          })),
          (r[26] = R),
          (r[27] = z),
          (r[28] = V),
          (r[29] = H))
        : (H = r[29]);
    let U;
    r[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, b.jsx)(c, { className: `size-4 text-[#1B4FD8]` })),
          (r[30] = U))
        : (U = r[30]);
    let W;
    r[31] === s.trial_days
        ? (W = r[32])
        : ((W = (0, b.jsxs)(`div`, {
              className: `rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]`,
              children: [
                  (0, b.jsxs)(`div`, {
                      className: `flex items-center gap-2 font-bold`,
                      children: [U, ` Trial `, s.trial_days, ` hari`],
                  }),
                  (0, b.jsxs)(`p`, {
                      className: `mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]`,
                      children: [
                          `Semua fitur paket Standar bisa dipakai gratis selama `,
                          s.trial_days,
                          ` hari sejak toko dibuat.`,
                      ],
                  }),
              ],
          })),
          (r[31] = s.trial_days),
          (r[32] = W));
    let G;
    r[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = (0, b.jsx)(o, { className: `size-4 text-[#1B4FD8]` })),
          (r[33] = G))
        : (G = r[33]);
    let K;
    r[34] === s.grace_days
        ? (K = r[35])
        : ((K = (0, b.jsxs)(`div`, {
              className: `rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]`,
              children: [
                  (0, b.jsxs)(`div`, {
                      className: `flex items-center gap-2 font-bold`,
                      children: [G, ` Masa tenggang `, s.grace_days, ` hari`],
                  }),
                  (0, b.jsxs)(`p`, {
                      className: `mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]`,
                      children: [
                          `Jika belum sempat membayar, toko tetap bisa diakses selama `,
                          s.grace_days,
                          ` hari sebelum dinonaktifkan sementara. Data tetap aman.`,
                      ],
                  }),
              ],
          })),
          (r[34] = s.grace_days),
          (r[35] = K));
    let q;
    r[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((q = (0, b.jsxs)(`div`, {
              className: `rounded-2xl border border-[#1A1815]/10 bg-white p-6 dark:border-[#F5EFE2]/10 dark:bg-[#1B1916]`,
              children: [
                  (0, b.jsxs)(`div`, {
                      className: `flex items-center gap-2 font-bold`,
                      children: [
                          (0, b.jsx)(f, { className: `size-4 text-[#1B4FD8]` }),
                          ` Pembayaran aman`,
                      ],
                  }),
                  (0, b.jsx)(`p`, {
                      className: `mt-2 text-sm text-[#544D44] dark:text-[#BDB5A9]`,
                      children: `Pembayaran diproses melalui halaman resmi iPaymu. Langganan aktif otomatis setelah pembayaran terverifikasi.`,
                  }),
              ],
          })),
          (r[36] = q))
        : (q = r[36]);
    let J;
    r[37] !== W || r[38] !== K
        ? ((J = (0, b.jsxs)(`div`, {
              className: `flex flex-col gap-4`,
              children: [W, K, q],
          })),
          (r[37] = W),
          (r[38] = K),
          (r[39] = J))
        : (J = r[39]);
    let Y;
    r[40] !== H || r[41] !== J
        ? ((Y = (0, b.jsxs)(`div`, {
              className: `mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-[1.1fr_0.9fr]`,
              children: [H, J],
          })),
          (r[40] = H),
          (r[41] = J),
          (r[42] = Y))
        : (Y = r[42]);
    let X;
    r[43] !== C.user || r[44] !== x
        ? ((X =
              C.user &&
              !x &&
              (0, b.jsxs)(`div`, {
                  className: `mx-auto mt-8 flex max-w-4xl items-center gap-3 rounded-xl border border-[#1B4FD8]/20 bg-[#1B4FD8]/8 px-4 py-3 text-sm`,
                  children: [
                      (0, b.jsx)(h, { className: `size-4 text-[#1B4FD8]` }),
                      `Buat toko pertamamu dulu, lalu kelola langganan dari dashboard.`,
                  ],
              })),
          (r[43] = C.user),
          (r[44] = x),
          (r[45] = X))
        : (X = r[45]);
    let Z;
    r[46] !== P || r[47] !== Y || r[48] !== X
        ? ((Z = (0, b.jsxs)(`main`, {
              className: `mx-auto max-w-6xl px-4 py-14 sm:px-6`,
              children: [P, Y, X],
          })),
          (r[46] = P),
          (r[47] = Y),
          (r[48] = X),
          (r[49] = Z))
        : (Z = r[49]);
    let Q;
    return (
        r[50] !== Z || r[51] !== k
            ? ((Q = (0, b.jsxs)(b.Fragment, {
                  children: [
                      E,
                      (0, b.jsxs)(`div`, {
                          className: `min-h-screen bg-[#FFF9EE] text-[#1A1815] dark:bg-[#12110F] dark:text-[#F5EFE2]`,
                          children: [k, Z],
                      }),
                  ],
              })),
              (r[50] = Z),
              (r[51] = k),
              (r[52] = Q))
            : (Q = r[52]),
        Q
    );
}
function S(e) {
    return (0, b.jsxs)(
        `li`,
        {
            className: `flex items-start gap-2.5 text-sm`,
            children: [
                (0, b.jsx)(s, {
                    className: `mt-0.5 size-4 shrink-0 text-[#1B4FD8]`,
                }),
                (0, b.jsx)(`span`, { children: e }),
            ],
        },
        e,
    );
}
export { x as default };
