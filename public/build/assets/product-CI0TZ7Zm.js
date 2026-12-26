import { a as e, c as t, i as n, o as r } from './utils-CCYxXZOd.js';
import {
    ct as i,
    dt as a,
    et as o,
    gt as s,
    st as ee,
} from './app-Cgxzksv1.js';
import { t as c } from './badge-check-sqBErZGV.js';
import { t as te } from './message-circle-YSPsdQXe.js';
import {
    o as l,
    r as u,
    s as d,
    t as f,
} from './storefront-layout-nAPYuTWa.js';
import { t as p } from './truck-D0hfHJqd.js';
import { t as m } from './CartController-DeY5tLVi.js';
import { t as h } from './input-error-B63m2unB.js';
import { t as g } from './button-BhvG6II_.js';
import { n as _, r as v } from './format-BpDzvlgn.js';
var y = e(),
    b = n(),
    x = [
        { icon: i, label: `Original` },
        { icon: p, label: `Kirim Cepat` },
        { icon: c, label: `Terjamin` },
    ];
function S(e) {
    let n = (0, y.c)(198),
        { store: i, product: c, cartCount: p } = e,
        S = c.stock > 0,
        w = i.template ?? `default`,
        T;
    n[0] !== c.name || n[1] !== i.name || n[2] !== i.phone
        ? ((T = i.phone
              ? `https://wa.me/${i.phone.replace(/[^0-9]/g, ``)}?text=${encodeURIComponent(`Halo ${i.name}, saya mau pesan ${c.name}`)}`
              : null),
          (n[0] = c.name),
          (n[1] = i.name),
          (n[2] = i.phone),
          (n[3] = T))
        : (T = n[3]);
    let E = T;
    if (w === `sepatu`) {
        let e = c.name,
            d;
        n[4] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((d = u()), (n[4] = d))
            : (d = n[4]);
        let g;
        n[5] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((g = (0, b.jsx)(s, { className: `size-3.5` })), (n[5] = g))
            : (g = n[5]);
        let y;
        n[6] === i.name
            ? (y = n[7])
            : ((y = (0, b.jsxs)(t, {
                  href: d,
                  className: `inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A6B4E] dark:text-neutral-400 dark:hover:text-[#34D399]`,
                  children: [g, `Kembali ke `, i.name],
              })),
              (n[6] = i.name),
              (n[7] = y));
        let w = c.category?.name ?? `Koleksi Resmi`,
            T;
        n[8] === w
            ? (T = n[9])
            : ((T = (0, b.jsx)(`span`, {
                  className: `font-semibold text-neutral-700 dark:text-neutral-200`,
                  children: w,
              })),
              (n[8] = w),
              (n[9] = T));
        let D;
        n[10] === i.name
            ? (D = n[11])
            : ((D = (0, b.jsx)(`span`, {
                  className: `font-bold text-[#0A6B4E] dark:text-[#34D399]`,
                  children: i.name,
              })),
              (n[10] = i.name),
              (n[11] = D));
        let O;
        n[12] !== T || n[13] !== D
            ? ((O = (0, b.jsxs)(`div`, {
                  className: `flex items-center justify-between text-xs`,
                  children: [T, D],
              })),
              (n[12] = T),
              (n[13] = D),
              (n[14] = O))
            : (O = n[14]);
        let k;
        n[15] !== c.image_url || n[16] !== c.name
            ? ((k = (0, b.jsx)(`div`, {
                  className: `relative my-4 aspect-square overflow-hidden rounded-xl bg-white dark:bg-[#0F1714]`,
                  children: c.image_url
                      ? (0, b.jsx)(`img`, {
                            src: c.image_url,
                            alt: c.name,
                            className: `size-full object-cover`,
                        })
                      : (0, b.jsx)(`div`, {
                            className: `flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700`,
                            children: (0, b.jsx)(a, { className: `size-16` }),
                        }),
              })),
              (n[15] = c.image_url),
              (n[16] = c.name),
              (n[17] = k))
            : (k = n[17]);
        let A = `inline-flex flex-1 items-center justify-center rounded-lg px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase ${S ? `bg-[#0A6B4E] text-white` : `bg-neutral-300 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200`}`,
            j = S ? `Siap Kirim · Stok ${c.stock}` : `Stok Habis`,
            M;
        n[18] !== A || n[19] !== j
            ? ((M = (0, b.jsx)(`span`, { className: A, children: j })),
              (n[18] = A),
              (n[19] = j),
              (n[20] = M))
            : (M = n[20]);
        let N;
        n[21] === c.weight_grams
            ? (N = n[22])
            : ((N = v(c.weight_grams)), (n[21] = c.weight_grams), (n[22] = N));
        let P;
        n[23] === N
            ? (P = n[24])
            : ((P = (0, b.jsx)(`span`, {
                  className: `rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600 shadow-2xs dark:bg-[#0F1714] dark:text-neutral-300`,
                  children: N,
              })),
              (n[23] = N),
              (n[24] = P));
        let F;
        n[25] !== M || n[26] !== P
            ? ((F = (0, b.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2`,
                  children: [M, P],
              })),
              (n[25] = M),
              (n[26] = P),
              (n[27] = F))
            : (F = n[27]);
        let I;
        n[28] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((I = (0, b.jsx)(`div`, {
                  className: `mt-4 grid grid-cols-3 gap-2 border-t border-neutral-200/80 pt-3 text-center dark:border-[#24342E]`,
                  children: x.map(C),
              })),
              (n[28] = I))
            : (I = n[28]);
        let L;
        n[29] !== k || n[30] !== F || n[31] !== O
            ? ((L = (0, b.jsx)(`div`, {
                  className: `lg:col-span-6`,
                  children: (0, b.jsxs)(`div`, {
                      className: `overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#F4F5F7] p-5 dark:border-[#21302B] dark:bg-[#15201C]`,
                      children: [O, k, F, I],
                  }),
              })),
              (n[29] = k),
              (n[30] = F),
              (n[31] = O),
              (n[32] = L))
            : (L = n[32]);
        let R;
        n[33] === c.category
            ? (R = n[34])
            : ((R =
                  c.category &&
                  (0, b.jsx)(`span`, {
                      className: `inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#0A6B4E] dark:bg-emerald-950/60 dark:text-[#34D399]`,
                      children: c.category.name,
                  })),
              (n[33] = c.category),
              (n[34] = R));
        let z;
        n[35] === c.name
            ? (z = n[36])
            : ((z = (0, b.jsx)(`h1`, {
                  className: `mt-2.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl dark:text-white`,
                  children: c.name,
              })),
              (n[35] = c.name),
              (n[36] = z));
        let B;
        n[37] === c.price
            ? (B = n[38])
            : ((B = _(c.price)), (n[37] = c.price), (n[38] = B));
        let V;
        n[39] === B
            ? (V = n[40])
            : ((V = (0, b.jsx)(`p`, {
                  className: `mt-3 text-3xl font-black text-[#0A6B4E] dark:text-[#34D399]`,
                  children: B,
              })),
              (n[39] = B),
              (n[40] = V));
        let H = S ? `Tersedia ${c.stock} pcs` : `Stok sedang kosong`,
            U;
        n[41] === c.weight_grams
            ? (U = n[42])
            : ((U = v(c.weight_grams)), (n[41] = c.weight_grams), (n[42] = U));
        let W;
        n[43] !== H || n[44] !== U
            ? ((W = (0, b.jsxs)(`p`, {
                  className: `mt-2 text-xs text-neutral-500 dark:text-neutral-400`,
                  children: [H, ` `, `· Berat`, ` `, U],
              })),
              (n[43] = H),
              (n[44] = U),
              (n[45] = W))
            : (W = n[45]);
        let G;
        n[46] === c.description
            ? (G = n[47])
            : ((G =
                  c.description &&
                  (0, b.jsx)(`div`, {
                      className: `mt-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:border-[#21302B] dark:bg-[#15201C]/70 dark:text-neutral-300`,
                      children: c.description,
                  })),
              (n[46] = c.description),
              (n[47] = G));
        let K;
        n[48] !== S || n[49] !== c.slug || n[50] !== c.stock
            ? ((K = S
                  ? (0, b.jsx)(r, {
                        ...m.store.form({ product: c.slug }),
                        className: `mt-7 space-y-3`,
                        children: (e) => {
                            let { processing: t, errors: n } = e;
                            return (0, b.jsxs)(b.Fragment, {
                                children: [
                                    (0, b.jsxs)(`div`, {
                                        className: `flex flex-wrap items-end gap-3`,
                                        children: [
                                            (0, b.jsxs)(`div`, {
                                                className: `grid gap-1.5`,
                                                children: [
                                                    (0, b.jsx)(`label`, {
                                                        htmlFor: `quantity`,
                                                        className: `text-xs font-semibold text-neutral-600 dark:text-neutral-300`,
                                                        children: `Jumlah`,
                                                    }),
                                                    (0, b.jsx)(o, {
                                                        id: `quantity`,
                                                        name: `quantity`,
                                                        type: `number`,
                                                        min: 1,
                                                        max: c.stock,
                                                        defaultValue: 1,
                                                        className: `h-11 w-24 rounded-full text-center font-semibold`,
                                                    }),
                                                ],
                                            }),
                                            (0, b.jsxs)(`button`, {
                                                type: `submit`,
                                                disabled: t,
                                                className: `inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0A6B4E] px-6 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#08553E] disabled:opacity-50`,
                                                children: [
                                                    (0, b.jsx)(ee, {
                                                        className: `size-4`,
                                                    }),
                                                    t
                                                        ? `Menambahkan...`
                                                        : `Tambah ke Keranjang`,
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, b.jsx)(h, { message: n.quantity }),
                                ],
                            });
                        },
                    })
                  : (0, b.jsx)(`p`, {
                        className: `mt-7 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-sm text-neutral-500 dark:border-[#24342E]`,
                        children: `Produk ini sedang habis.`,
                    })),
              (n[48] = S),
              (n[49] = c.slug),
              (n[50] = c.stock),
              (n[51] = K))
            : (K = n[51]);
        let q;
        n[52] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((q = (0, b.jsx)(t, {
                  href: l(),
                  className: `inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#0A6B4E] hover:text-[#0A6B4E] dark:border-[#24342E] dark:text-neutral-200`,
                  children: `Lihat Keranjang`,
              })),
              (n[52] = q))
            : (q = n[52]);
        let J;
        n[53] === E
            ? (J = n[54])
            : ((J =
                  E &&
                  (0, b.jsxs)(`a`, {
                      href: E,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#25D366]/10 px-5 text-xs font-bold text-[#0A6B4E] transition-colors hover:bg-[#25D366]/20 dark:text-[#34D399]`,
                      children: [
                          (0, b.jsx)(te, { className: `size-4` }),
                          `Tanya via WhatsApp`,
                      ],
                  })),
              (n[53] = E),
              (n[54] = J));
        let Y;
        n[55] === J
            ? (Y = n[56])
            : ((Y = (0, b.jsxs)(`div`, {
                  className: `mt-4 flex flex-wrap gap-2.5`,
                  children: [q, J],
              })),
              (n[55] = J),
              (n[56] = Y));
        let X;
        n[57] !== R ||
        n[58] !== z ||
        n[59] !== V ||
        n[60] !== W ||
        n[61] !== G ||
        n[62] !== K ||
        n[63] !== Y
            ? ((X = (0, b.jsxs)(`div`, {
                  className: `flex flex-col lg:col-span-6`,
                  children: [R, z, V, W, G, K, Y],
              })),
              (n[57] = R),
              (n[58] = z),
              (n[59] = V),
              (n[60] = W),
              (n[61] = G),
              (n[62] = K),
              (n[63] = Y),
              (n[64] = X))
            : (X = n[64]);
        let Z;
        n[65] !== L || n[66] !== X
            ? ((Z = (0, b.jsxs)(`div`, {
                  className: `mt-6 grid gap-8 lg:grid-cols-12`,
                  children: [L, X],
              })),
              (n[65] = L),
              (n[66] = X),
              (n[67] = Z))
            : (Z = n[67]);
        let Q;
        return (
            n[68] !== p ||
            n[69] !== c.name ||
            n[70] !== i ||
            n[71] !== Z ||
            n[72] !== y
                ? ((Q = (0, b.jsxs)(f, {
                      store: i,
                      cartCount: p,
                      title: e,
                      children: [y, Z],
                  })),
                  (n[68] = p),
                  (n[69] = c.name),
                  (n[70] = i),
                  (n[71] = Z),
                  (n[72] = y),
                  (n[73] = Q))
                : (Q = n[73]),
            Q
        );
    }
    if (w === `mizanstore`) {
        let e = c.name,
            s;
        n[74] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((s = u()), (n[74] = s))
            : (s = n[74]);
        let d;
        n[75] === i.name
            ? (d = n[76])
            : ((d = (0, b.jsx)(t, {
                  href: s,
                  className: `hover:text-[#E03131]`,
                  children: i.name,
              })),
              (n[75] = i.name),
              (n[76] = d));
        let g;
        n[77] === c.category
            ? (g = n[78])
            : ((g =
                  c.category &&
                  (0, b.jsxs)(b.Fragment, {
                      children: [
                          (0, b.jsx)(`span`, { children: `/` }),
                          (0, b.jsx)(`span`, {
                              className: `font-medium text-[#E03131] dark:text-[#FF6B6B]`,
                              children: c.category.name,
                          }),
                      ],
                  })),
              (n[77] = c.category),
              (n[78] = g));
        let y;
        n[79] !== d || n[80] !== g
            ? ((y = (0, b.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400`,
                  children: [d, g],
              })),
              (n[79] = d),
              (n[80] = g),
              (n[81] = y))
            : (y = n[81]);
        let x;
        n[82] !== c.image_url || n[83] !== c.name
            ? ((x = (0, b.jsx)(`div`, {
                  className: `aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900`,
                  children: c.image_url
                      ? (0, b.jsx)(`img`, {
                            src: c.image_url,
                            alt: c.name,
                            className: `size-full object-cover`,
                        })
                      : (0, b.jsx)(`div`, {
                            className: `flex size-full items-center justify-center text-neutral-300 dark:text-neutral-700`,
                            children: (0, b.jsx)(a, { className: `size-16` }),
                        }),
              })),
              (n[82] = c.image_url),
              (n[83] = c.name),
              (n[84] = x))
            : (x = n[84]);
        let C = `h-full rounded-full ${S ? `w-3/4 bg-[#16A34A]` : `w-0`}`,
            w;
        n[85] === C
            ? (w = n[86])
            : ((w = (0, b.jsx)(`div`, {
                  className: `mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800`,
                  children: (0, b.jsx)(`div`, { className: C }),
              })),
              (n[85] = C),
              (n[86] = w));
        let T;
        n[87] !== x || n[88] !== w
            ? ((T = (0, b.jsx)(`div`, {
                  className: `md:col-span-5 lg:col-span-4`,
                  children: (0, b.jsxs)(`div`, {
                      className: `overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs dark:border-neutral-800 dark:bg-[#17171B]`,
                      children: [x, w],
                  }),
              })),
              (n[87] = x),
              (n[88] = w),
              (n[89] = T))
            : (T = n[89]);
        let D;
        n[90] === c.category
            ? (D = n[91])
            : ((D =
                  c.category &&
                  (0, b.jsx)(`p`, {
                      className: `text-xs font-bold tracking-wide text-[#E03131] uppercase dark:text-[#FF6B6B]`,
                      children: c.category.name,
                  })),
              (n[90] = c.category),
              (n[91] = D));
        let O;
        n[92] === c.name
            ? (O = n[93])
            : ((O = (0, b.jsx)(`h1`, {
                  className: `mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl dark:text-white`,
                  children: c.name,
              })),
              (n[92] = c.name),
              (n[93] = O));
        let k;
        n[94] === c.price
            ? (k = n[95])
            : ((k = _(c.price)), (n[94] = c.price), (n[95] = k));
        let A;
        n[96] === k
            ? (A = n[97])
            : ((A = (0, b.jsx)(`p`, {
                  className: `text-3xl font-black text-[#111827] dark:text-white`,
                  children: k,
              })),
              (n[96] = k),
              (n[97] = A));
        let j = `rounded-md px-2.5 py-1 text-xs font-bold ${S ? `bg-[#FFE8E8] text-[#D92B2B] dark:bg-red-950 dark:text-red-300` : `bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400`}`,
            M = S ? `Stok tersedia: ${c.stock}` : `Stok habis`,
            N;
        n[98] !== j || n[99] !== M
            ? ((N = (0, b.jsx)(`span`, { className: j, children: M })),
              (n[98] = j),
              (n[99] = M),
              (n[100] = N))
            : (N = n[100]);
        let P;
        n[101] !== A || n[102] !== N
            ? ((P = (0, b.jsxs)(`div`, {
                  className: `mt-4 flex flex-wrap items-center gap-3`,
                  children: [A, N],
              })),
              (n[101] = A),
              (n[102] = N),
              (n[103] = P))
            : (P = n[103]);
        let F;
        n[104] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((F = (0, b.jsx)(`dt`, {
                  className: `text-neutral-500 dark:text-neutral-400`,
                  children: `Kategori`,
              })),
              (n[104] = F))
            : (F = n[104]);
        let I = c.category?.name ?? `Umum`,
            L;
        n[105] === I
            ? (L = n[106])
            : ((L = (0, b.jsxs)(`div`, {
                  children: [
                      F,
                      (0, b.jsx)(`dd`, {
                          className: `mt-0.5 font-semibold text-[#111827] dark:text-white`,
                          children: I,
                      }),
                  ],
              })),
              (n[105] = I),
              (n[106] = L));
        let R;
        n[107] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((R = (0, b.jsx)(`dt`, {
                  className: `text-neutral-500 dark:text-neutral-400`,
                  children: `Berat`,
              })),
              (n[107] = R))
            : (R = n[107]);
        let z;
        n[108] === c.weight_grams
            ? (z = n[109])
            : ((z = v(c.weight_grams)),
              (n[108] = c.weight_grams),
              (n[109] = z));
        let B;
        n[110] === z
            ? (B = n[111])
            : ((B = (0, b.jsxs)(`div`, {
                  children: [
                      R,
                      (0, b.jsx)(`dd`, {
                          className: `mt-0.5 font-semibold text-[#111827] dark:text-white`,
                          children: z,
                      }),
                  ],
              })),
              (n[110] = z),
              (n[111] = B));
        let V;
        n[112] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((V = (0, b.jsx)(`dt`, {
                  className: `text-neutral-500 dark:text-neutral-400`,
                  children: `Status`,
              })),
              (n[112] = V))
            : (V = n[112]);
        let H = S ? `Siap Kirim` : `Habis`,
            U;
        n[113] === H
            ? (U = n[114])
            : ((U = (0, b.jsxs)(`div`, {
                  children: [
                      V,
                      (0, b.jsx)(`dd`, {
                          className: `mt-0.5 font-semibold text-[#16A34A]`,
                          children: H,
                      }),
                  ],
              })),
              (n[113] = H),
              (n[114] = U));
        let W;
        n[115] !== L || n[116] !== B || n[117] !== U
            ? ((W = (0, b.jsxs)(`dl`, {
                  className: `mt-5 grid grid-cols-2 gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-4 text-xs sm:grid-cols-3 dark:border-neutral-800 dark:bg-[#17171B]`,
                  children: [L, B, U],
              })),
              (n[115] = L),
              (n[116] = B),
              (n[117] = U),
              (n[118] = W))
            : (W = n[118]);
        let G;
        n[119] === c.description
            ? (G = n[120])
            : ((G =
                  c.description &&
                  (0, b.jsxs)(`div`, {
                      className: `mt-6`,
                      children: [
                          (0, b.jsx)(`h2`, {
                              className: `text-sm font-bold text-[#111827] dark:text-white`,
                              children: `Deskripsi Produk`,
                          }),
                          (0, b.jsx)(`div`, {
                              className: `mt-2 text-sm leading-relaxed whitespace-pre-line text-neutral-600 dark:text-neutral-300`,
                              children: c.description,
                          }),
                      ],
                  })),
              (n[119] = c.description),
              (n[120] = G));
        let K;
        n[121] !== S || n[122] !== c.slug || n[123] !== c.stock
            ? ((K = S
                  ? (0, b.jsx)(r, {
                        ...m.store.form({ product: c.slug }),
                        className: `mt-7 space-y-3`,
                        children: (e) => {
                            let { processing: t, errors: n } = e;
                            return (0, b.jsxs)(b.Fragment, {
                                children: [
                                    (0, b.jsxs)(`div`, {
                                        className: `flex flex-wrap items-end gap-3`,
                                        children: [
                                            (0, b.jsxs)(`div`, {
                                                className: `grid gap-1.5`,
                                                children: [
                                                    (0, b.jsx)(`label`, {
                                                        htmlFor: `quantity`,
                                                        className: `text-xs font-semibold text-neutral-600 dark:text-neutral-300`,
                                                        children: `Jumlah`,
                                                    }),
                                                    (0, b.jsx)(o, {
                                                        id: `quantity`,
                                                        name: `quantity`,
                                                        type: `number`,
                                                        min: 1,
                                                        max: c.stock,
                                                        defaultValue: 1,
                                                        className: `h-11 w-24 rounded-full text-center font-semibold`,
                                                    }),
                                                ],
                                            }),
                                            (0, b.jsxs)(`button`, {
                                                type: `submit`,
                                                disabled: t,
                                                className: `inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#E03131] px-7 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#C81E1E] disabled:opacity-50`,
                                                children: [
                                                    (0, b.jsx)(ee, {
                                                        className: `size-4`,
                                                    }),
                                                    t
                                                        ? `Menambahkan...`
                                                        : `Tambah ke Keranjang`,
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, b.jsx)(h, { message: n.quantity }),
                                ],
                            });
                        },
                    })
                  : (0, b.jsx)(`p`, {
                        className: `mt-7 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-sm text-neutral-500 dark:border-neutral-700`,
                        children: `Produk ini sedang habis.`,
                    })),
              (n[121] = S),
              (n[122] = c.slug),
              (n[123] = c.stock),
              (n[124] = K))
            : (K = n[124]);
        let q;
        n[125] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((q = l()), (n[125] = q))
            : (q = n[125]);
        let J;
        n[126] === p
            ? (J = n[127])
            : ((J = (0, b.jsxs)(t, {
                  href: q,
                  className: `inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700 dark:text-neutral-200`,
                  children: [`Lihat Keranjang (`, p, `)`],
              })),
              (n[126] = p),
              (n[127] = J));
        let Y;
        n[128] === E
            ? (Y = n[129])
            : ((Y =
                  E &&
                  (0, b.jsxs)(`a`, {
                      href: E,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `inline-flex h-10 items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 text-xs font-bold text-neutral-700 transition-colors hover:border-[#25D366] hover:text-[#16A34A] dark:border-neutral-700 dark:text-neutral-200`,
                      children: [
                          (0, b.jsx)(te, { className: `size-4` }),
                          `Tanya via WhatsApp`,
                      ],
                  })),
              (n[128] = E),
              (n[129] = Y));
        let X;
        n[130] !== J || n[131] !== Y
            ? ((X = (0, b.jsxs)(`div`, {
                  className: `mt-4 flex flex-wrap gap-2.5`,
                  children: [J, Y],
              })),
              (n[130] = J),
              (n[131] = Y),
              (n[132] = X))
            : (X = n[132]);
        let Z;
        n[133] !== D ||
        n[134] !== O ||
        n[135] !== P ||
        n[136] !== W ||
        n[137] !== G ||
        n[138] !== K ||
        n[139] !== X
            ? ((Z = (0, b.jsxs)(`div`, {
                  className: `md:col-span-7 lg:col-span-8`,
                  children: [D, O, P, W, G, K, X],
              })),
              (n[133] = D),
              (n[134] = O),
              (n[135] = P),
              (n[136] = W),
              (n[137] = G),
              (n[138] = K),
              (n[139] = X),
              (n[140] = Z))
            : (Z = n[140]);
        let Q;
        n[141] !== T || n[142] !== Z
            ? ((Q = (0, b.jsxs)(`div`, {
                  className: `mt-5 grid gap-8 md:grid-cols-12`,
                  children: [T, Z],
              })),
              (n[141] = T),
              (n[142] = Z),
              (n[143] = Q))
            : (Q = n[143]);
        let $;
        return (
            n[144] !== p ||
            n[145] !== c.name ||
            n[146] !== i ||
            n[147] !== Q ||
            n[148] !== y
                ? (($ = (0, b.jsxs)(f, {
                      store: i,
                      cartCount: p,
                      title: e,
                      children: [y, Q],
                  })),
                  (n[144] = p),
                  (n[145] = c.name),
                  (n[146] = i),
                  (n[147] = Q),
                  (n[148] = y),
                  (n[149] = $))
                : ($ = n[149]),
            $
        );
    }
    let D = c.name,
        O,
        k;
    n[150] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = u()),
          (k = (0, b.jsx)(s, { className: `size-4` })),
          (n[150] = O),
          (n[151] = k))
        : ((O = n[150]), (k = n[151]));
    let A;
    n[152] === i.name
        ? (A = n[153])
        : ((A = (0, b.jsx)(g, {
              asChild: !0,
              variant: `ghost`,
              size: `sm`,
              children: (0, b.jsxs)(t, {
                  href: O,
                  children: [k, ` Kembali ke `, i.name],
              }),
          })),
          (n[152] = i.name),
          (n[153] = A));
    let j;
    n[154] !== c.image_url || n[155] !== c.name
        ? ((j = (0, b.jsx)(`div`, {
              className: `aspect-square overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900`,
              children: c.image_url
                  ? (0, b.jsx)(`img`, {
                        src: c.image_url,
                        alt: c.name,
                        className: `size-full object-cover`,
                    })
                  : (0, b.jsx)(`div`, {
                        className: `flex size-full items-center justify-center text-neutral-400`,
                        children: (0, b.jsx)(a, { className: `size-16` }),
                    }),
          })),
          (n[154] = c.image_url),
          (n[155] = c.name),
          (n[156] = j))
        : (j = n[156]);
    let M;
    n[157] === c.category
        ? (M = n[158])
        : ((M =
              c.category &&
              (0, b.jsx)(`p`, {
                  className: `text-sm text-neutral-500`,
                  children: c.category.name,
              })),
          (n[157] = c.category),
          (n[158] = M));
    let N;
    n[159] === c.name
        ? (N = n[160])
        : ((N = (0, b.jsx)(`h1`, {
              className: `mt-1 text-3xl font-semibold tracking-tight`,
              children: c.name,
          })),
          (n[159] = c.name),
          (n[160] = N));
    let P;
    n[161] === c.price
        ? (P = n[162])
        : ((P = _(c.price)), (n[161] = c.price), (n[162] = P));
    let F;
    n[163] === P
        ? (F = n[164])
        : ((F = (0, b.jsx)(`p`, {
              className: `mt-3 text-2xl font-semibold`,
              children: P,
          })),
          (n[163] = P),
          (n[164] = F));
    let I = S ? `Stok tersedia: ${c.stock}` : `Stok habis`,
        L;
    n[165] === c.weight_grams
        ? (L = n[166])
        : ((L = v(c.weight_grams)), (n[165] = c.weight_grams), (n[166] = L));
    let R;
    n[167] !== I || n[168] !== L
        ? ((R = (0, b.jsxs)(`p`, {
              className: `mt-2 text-sm text-neutral-500`,
              children: [I, ` `, `• Berat `, L],
          })),
          (n[167] = I),
          (n[168] = L),
          (n[169] = R))
        : (R = n[169]);
    let z;
    n[170] === c.description
        ? (z = n[171])
        : ((z =
              c.description &&
              (0, b.jsx)(`div`, {
                  className: `mt-6 whitespace-pre-line text-neutral-700 dark:text-neutral-300`,
                  children: c.description,
              })),
          (n[170] = c.description),
          (n[171] = z));
    let B;
    n[172] !== S || n[173] !== c.slug || n[174] !== c.stock
        ? ((B = S
              ? (0, b.jsx)(r, {
                    ...m.store.form({ product: c.slug }),
                    className: `mt-8 space-y-3`,
                    children: (e) => {
                        let { processing: t, errors: n } = e;
                        return (0, b.jsxs)(b.Fragment, {
                            children: [
                                (0, b.jsxs)(`div`, {
                                    className: `flex flex-wrap items-end gap-3`,
                                    children: [
                                        (0, b.jsxs)(`div`, {
                                            className: `grid gap-2`,
                                            children: [
                                                (0, b.jsx)(`label`, {
                                                    htmlFor: `quantity`,
                                                    className: `text-sm font-medium`,
                                                    children: `Jumlah`,
                                                }),
                                                (0, b.jsx)(o, {
                                                    id: `quantity`,
                                                    name: `quantity`,
                                                    type: `number`,
                                                    min: 1,
                                                    max: c.stock,
                                                    defaultValue: 1,
                                                    className: `w-24`,
                                                }),
                                            ],
                                        }),
                                        (0, b.jsxs)(g, {
                                            type: `submit`,
                                            disabled: t,
                                            children: [
                                                (0, b.jsx)(d, {
                                                    className: `size-4`,
                                                }),
                                                t
                                                    ? `Menambahkan...`
                                                    : `Tambah ke Keranjang`,
                                            ],
                                        }),
                                    ],
                                }),
                                (0, b.jsx)(h, { message: n.quantity }),
                            ],
                        });
                    },
                })
              : (0, b.jsx)(`p`, {
                    className: `mt-8 rounded-lg border border-dashed border-black/15 px-4 py-3 text-sm text-neutral-500 dark:border-white/15`,
                    children: `Produk ini sedang habis.`,
                })),
          (n[172] = S),
          (n[173] = c.slug),
          (n[174] = c.stock),
          (n[175] = B))
        : (B = n[175]);
    let V;
    n[176] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (0, b.jsx)(g, {
              asChild: !0,
              variant: `outline`,
              children: (0, b.jsx)(t, {
                  href: l(),
                  children: `Lihat Keranjang`,
              }),
          })),
          (n[176] = V))
        : (V = n[176]);
    let H;
    n[177] === E
        ? (H = n[178])
        : ((H =
              E &&
              (0, b.jsx)(g, {
                  asChild: !0,
                  variant: `outline`,
                  children: (0, b.jsx)(`a`, {
                      href: E,
                      target: `_blank`,
                      rel: `noreferrer`,
                      children: `Tanya via WhatsApp`,
                  }),
              })),
          (n[177] = E),
          (n[178] = H));
    let U;
    n[179] === H
        ? (U = n[180])
        : ((U = (0, b.jsxs)(`div`, {
              className: `mt-4 flex flex-wrap gap-2`,
              children: [V, H],
          })),
          (n[179] = H),
          (n[180] = U));
    let W;
    n[181] !== F ||
    n[182] !== R ||
    n[183] !== z ||
    n[184] !== B ||
    n[185] !== U ||
    n[186] !== M ||
    n[187] !== N
        ? ((W = (0, b.jsxs)(`div`, { children: [M, N, F, R, z, B, U] })),
          (n[181] = F),
          (n[182] = R),
          (n[183] = z),
          (n[184] = B),
          (n[185] = U),
          (n[186] = M),
          (n[187] = N),
          (n[188] = W))
        : (W = n[188]);
    let G;
    n[189] !== W || n[190] !== j
        ? ((G = (0, b.jsxs)(`div`, {
              className: `mt-6 grid gap-8 md:grid-cols-2`,
              children: [j, W],
          })),
          (n[189] = W),
          (n[190] = j),
          (n[191] = G))
        : (G = n[191]);
    let K;
    return (
        n[192] !== p ||
        n[193] !== c.name ||
        n[194] !== i ||
        n[195] !== G ||
        n[196] !== A
            ? ((K = (0, b.jsxs)(f, {
                  store: i,
                  cartCount: p,
                  title: D,
                  children: [A, G],
              })),
              (n[192] = p),
              (n[193] = c.name),
              (n[194] = i),
              (n[195] = G),
              (n[196] = A),
              (n[197] = K))
            : (K = n[197]),
        K
    );
}
function C(e) {
    return (0, b.jsxs)(
        `div`,
        {
            className: `flex flex-col items-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-300`,
            children: [
                (0, b.jsx)(e.icon, {
                    className: `size-4 text-[#0A6B4E] dark:text-[#34D399]`,
                }),
                (0, b.jsx)(`span`, { children: e.label }),
            ],
        },
        e.label,
    );
}
export { S as default };
