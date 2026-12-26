import { a as e, c as t, i as n, o as ee } from './utils-CCYxXZOd.js';
import { et as te, gt as ne, mt as re } from './app-Cgxzksv1.js';
import { t as r } from './createLucideIcon-D7caUD82.js';
import { t as ie } from './clock-C0E17vze.js';
import { t as ae } from './upload-BEkukWUA.js';
import { t as oe } from './OrderTrackingController-BVkBFpYG.js';
import { t as se } from './input-error-B63m2unB.js';
import { i as ce, t as i } from './storefront-layout-nAPYuTWa.js';
import { t as a } from './button-BhvG6II_.js';
import { n as o, t as le } from './format-BpDzvlgn.js';
var ue = r(`CircleCheck`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
    ]),
    de = e(),
    s = n();
function fe(e) {
    switch (e) {
        case `new`:
            return `bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300`;
        case `processing`:
            return `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`;
        case `shipped`:
            return `bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300`;
        case `completed`:
            return `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`;
        case `cancelled`:
            return `bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300`;
        default:
            return `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`;
    }
}
function c(e) {
    let n = (0, de.c)(96),
        { store: r, cartCount: c, order: l, payment: u } = e,
        d = `Pesanan ${l.code}`,
        f;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, s.jsx)(a, {
              asChild: !0,
              variant: `ghost`,
              size: `sm`,
              children: (0, s.jsxs)(t, {
                  href: ce(),
                  children: [
                      (0, s.jsx)(ne, { className: `size-4` }),
                      ` Lacak pesanan lain`,
                  ],
              }),
          })),
          (n[0] = f))
        : (f = n[0]);
    let p;
    n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, s.jsx)(`p`, {
              className: `text-sm text-neutral-500`,
              children: `Kode order`,
          })),
          (n[1] = p))
        : (p = n[1]);
    let m;
    n[2] === l.code
        ? (m = n[3])
        : ((m = (0, s.jsx)(`h1`, {
              className: `font-mono text-2xl font-semibold tracking-tight`,
              children: l.code,
          })),
          (n[2] = l.code),
          (n[3] = m));
    let h;
    n[4] === l.created_at
        ? (h = n[5])
        : ((h = le(l.created_at)), (n[4] = l.created_at), (n[5] = h));
    let g;
    n[6] === h
        ? (g = n[7])
        : ((g = (0, s.jsxs)(`p`, {
              className: `mt-1 text-sm text-neutral-500`,
              children: [`Dibuat `, h],
          })),
          (n[6] = h),
          (n[7] = g));
    let _;
    n[8] !== m || n[9] !== g
        ? ((_ = (0, s.jsxs)(`div`, { children: [p, m, g] })),
          (n[8] = m),
          (n[9] = g),
          (n[10] = _))
        : (_ = n[10]);
    let v;
    n[11] === l.status
        ? (v = n[12])
        : ((v = fe(l.status)), (n[11] = l.status), (n[12] = v));
    let y = `rounded-full px-3 py-1 text-sm font-medium ${v}`,
        b;
    n[13] !== l.status_label || n[14] !== y
        ? ((b = (0, s.jsx)(`span`, { className: y, children: l.status_label })),
          (n[13] = l.status_label),
          (n[14] = y),
          (n[15] = b))
        : (b = n[15]);
    let x;
    n[16] !== b || n[17] !== _
        ? ((x = (0, s.jsxs)(`div`, {
              className: `mt-3 flex flex-wrap items-start justify-between gap-4`,
              children: [_, b],
          })),
          (n[16] = b),
          (n[17] = _),
          (n[18] = x))
        : (x = n[18]);
    let S;
    n[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, s.jsx)(`h2`, {
              className: `font-semibold`,
              children: `Produk pesanan`,
          })),
          (n[19] = S))
        : (S = n[19]);
    let C;
    n[20] === l.items
        ? (C = n[21])
        : ((C = l.items.map(pe)), (n[20] = l.items), (n[21] = C));
    let w;
    n[22] === C
        ? (w = n[23])
        : ((w = (0, s.jsx)(`ul`, {
              className: `mt-4 divide-y divide-black/10 dark:divide-white/10`,
              children: C,
          })),
          (n[22] = C),
          (n[23] = w));
    let T;
    n[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, s.jsx)(`dt`, {
              className: `text-neutral-500`,
              children: `Subtotal`,
          })),
          (n[24] = T))
        : (T = n[24]);
    let E;
    n[25] === l.subtotal
        ? (E = n[26])
        : ((E = o(l.subtotal)), (n[25] = l.subtotal), (n[26] = E));
    let D;
    n[27] === E
        ? (D = n[28])
        : ((D = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [T, (0, s.jsx)(`dd`, { children: E })],
          })),
          (n[27] = E),
          (n[28] = D));
    let O = l.shipping_method === `per_kg` ? `per kg` : `flat`,
        k;
    n[29] === O
        ? (k = n[30])
        : ((k = (0, s.jsxs)(`dt`, {
              className: `text-neutral-500`,
              children: [`Ongkir (`, O, `)`],
          })),
          (n[29] = O),
          (n[30] = k));
    let A;
    n[31] === l.shipping_cost
        ? (A = n[32])
        : ((A = o(l.shipping_cost)), (n[31] = l.shipping_cost), (n[32] = A));
    let j;
    n[33] === A
        ? (j = n[34])
        : ((j = (0, s.jsx)(`dd`, { children: A })), (n[33] = A), (n[34] = j));
    let M;
    n[35] !== k || n[36] !== j
        ? ((M = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [k, j],
          })),
          (n[35] = k),
          (n[36] = j),
          (n[37] = M))
        : (M = n[37]);
    let N;
    n[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, s.jsx)(`dt`, { children: `Total` })), (n[38] = N))
        : (N = n[38]);
    let P;
    n[39] === l.total
        ? (P = n[40])
        : ((P = o(l.total)), (n[39] = l.total), (n[40] = P));
    let F;
    n[41] === P
        ? (F = n[42])
        : ((F = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3 border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10`,
              children: [N, (0, s.jsx)(`dd`, { children: P })],
          })),
          (n[41] = P),
          (n[42] = F));
    let I;
    n[43] !== D || n[44] !== M || n[45] !== F
        ? ((I = (0, s.jsxs)(`dl`, {
              className: `mt-2 space-y-2 border-t border-black/10 pt-4 text-sm dark:border-white/10`,
              children: [D, M, F],
          })),
          (n[43] = D),
          (n[44] = M),
          (n[45] = F),
          (n[46] = I))
        : (I = n[46]);
    let L;
    n[47] !== w || n[48] !== I
        ? ((L = (0, s.jsxs)(`section`, {
              className: `rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
              children: [S, w, I],
          })),
          (n[47] = w),
          (n[48] = I),
          (n[49] = L))
        : (L = n[49]);
    let R;
    n[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, s.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-semibold`,
              children: [
                  (0, s.jsx)(re, { className: `size-4` }),
                  ` Pembayaran`,
              ],
          })),
          (n[50] = R))
        : (R = n[50]);
    let z;
    n[51] === l.payment_method_label
        ? (z = n[52])
        : ((z = (0, s.jsxs)(`p`, {
              className: `mt-2 text-sm text-neutral-500`,
              children: [
                  `Metode: `,
                  (0, s.jsx)(`span`, {
                      className: `font-medium text-current`,
                      children: l.payment_method_label,
                  }),
              ],
          })),
          (n[51] = l.payment_method_label),
          (n[52] = z));
    let B;
    n[53] !== l.can_upload_proof ||
    n[54] !== l.code ||
    n[55] !== l.has_proof ||
    n[56] !== l.payment_method ||
    n[57] !== l.proof_url ||
    n[58] !== u.bank_account_name ||
    n[59] !== u.bank_account_number ||
    n[60] !== u.bank_name ||
    n[61] !== u.gateway_url ||
    n[62] !== u.payment_instructions
        ? ((B =
              l.payment_method === `manual_transfer`
                  ? (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsxs)(`div`, {
                                className: `mt-4 rounded-lg bg-neutral-50 p-4 text-sm dark:bg-neutral-800/60`,
                                children: [
                                    (0, s.jsx)(`p`, {
                                        className: `font-medium`,
                                        children: `Transfer ke rekening toko`,
                                    }),
                                    u.bank_name || u.bank_account_number
                                        ? (0, s.jsxs)(`div`, {
                                              className: `mt-1 space-y-0.5`,
                                              children: [
                                                  u.bank_name &&
                                                      (0, s.jsx)(`p`, {
                                                          children: u.bank_name,
                                                      }),
                                                  u.bank_account_number &&
                                                      (0, s.jsx)(`p`, {
                                                          className: `font-mono`,
                                                          children:
                                                              u.bank_account_number,
                                                      }),
                                                  u.bank_account_name &&
                                                      (0, s.jsxs)(`p`, {
                                                          children: [
                                                              `a.n. `,
                                                              u.bank_account_name,
                                                          ],
                                                      }),
                                              ],
                                          })
                                        : (0, s.jsx)(`p`, {
                                              className: `text-neutral-500`,
                                              children: `Hubungi penjual untuk informasi rekening.`,
                                          }),
                                    u.payment_instructions &&
                                        (0, s.jsx)(`p`, {
                                            className: `mt-2 whitespace-pre-line text-neutral-600 dark:text-neutral-300`,
                                            children: u.payment_instructions,
                                        }),
                                ],
                            }),
                            l.has_proof &&
                                l.proof_url &&
                                (0, s.jsxs)(`div`, {
                                    className: `mt-4`,
                                    children: [
                                        (0, s.jsxs)(`p`, {
                                            className: `flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-400`,
                                            children: [
                                                (0, s.jsx)(ue, {
                                                    className: `size-4`,
                                                }),
                                                ` Bukti transfer sudah diunggah`,
                                            ],
                                        }),
                                        (0, s.jsx)(`a`, {
                                            href: l.proof_url,
                                            target: `_blank`,
                                            rel: `noreferrer`,
                                            className: `mt-2 block`,
                                            children: (0, s.jsx)(`img`, {
                                                src: l.proof_url,
                                                alt: `Bukti transfer ${l.code}`,
                                                className: `max-h-72 rounded-lg border border-black/10 object-contain dark:border-white/10`,
                                            }),
                                        }),
                                    ],
                                }),
                            l.can_upload_proof &&
                                (0, s.jsx)(ee, {
                                    ...oe.uploadProof.form({ order: l.code }),
                                    encType: `multipart/form-data`,
                                    className: `mt-5 space-y-3`,
                                    children: (e) => {
                                        let { processing: t, errors: n } = e;
                                        return (0, s.jsxs)(s.Fragment, {
                                            children: [
                                                (0, s.jsxs)(`label`, {
                                                    htmlFor: `proof`,
                                                    className: `flex items-center gap-2 text-sm font-medium`,
                                                    children: [
                                                        (0, s.jsx)(ae, {
                                                            className: `size-4`,
                                                        }),
                                                        l.has_proof
                                                            ? `Ganti bukti transfer`
                                                            : `Unggah bukti transfer`,
                                                    ],
                                                }),
                                                (0, s.jsx)(te, {
                                                    id: `proof`,
                                                    name: `proof`,
                                                    type: `file`,
                                                    accept: `image/jpeg,image/png,image/webp`,
                                                    required: !0,
                                                }),
                                                (0, s.jsx)(`p`, {
                                                    className: `text-xs text-neutral-500`,
                                                    children: `JPG, PNG, atau WEBP, maksimal 5MB. Gambar dikompres otomatis.`,
                                                }),
                                                (0, s.jsx)(se, {
                                                    message: n.proof,
                                                }),
                                                (0, s.jsx)(a, {
                                                    type: `submit`,
                                                    disabled: t,
                                                    children: t
                                                        ? `Mengunggah...`
                                                        : `Kirim Bukti Transfer`,
                                                }),
                                            ],
                                        });
                                    },
                                }),
                            !l.can_upload_proof &&
                                !l.has_proof &&
                                (0, s.jsxs)(`p`, {
                                    className: `mt-4 flex items-center gap-2 text-sm text-neutral-500`,
                                    children: [
                                        (0, s.jsx)(ie, { className: `size-4` }),
                                        ` Bukti transfer tidak dapat diunggah untuk status pesanan ini.`,
                                    ],
                                }),
                        ],
                    })
                  : (0, s.jsx)(s.Fragment, {
                        children: u.gateway_url
                            ? (0, s.jsxs)(`div`, {
                                  className: `mt-4`,
                                  children: [
                                      (0, s.jsx)(`p`, {
                                          className: `text-sm text-neutral-600 dark:text-neutral-300`,
                                          children: `Selesaikan pembayaran melalui payment link toko berikut.`,
                                      }),
                                      (0, s.jsx)(a, {
                                          asChild: !0,
                                          className: `mt-3`,
                                          children: (0, s.jsx)(`a`, {
                                              href: u.gateway_url,
                                              target: `_blank`,
                                              rel: `noreferrer`,
                                              children: `Buka Payment Link`,
                                          }),
                                      }),
                                  ],
                              })
                            : (0, s.jsx)(`p`, {
                                  className: `mt-4 text-sm text-neutral-500`,
                                  children: `Payment link belum tersedia. Hubungi penjual.`,
                              }),
                    })),
          (n[53] = l.can_upload_proof),
          (n[54] = l.code),
          (n[55] = l.has_proof),
          (n[56] = l.payment_method),
          (n[57] = l.proof_url),
          (n[58] = u.bank_account_name),
          (n[59] = u.bank_account_number),
          (n[60] = u.bank_name),
          (n[61] = u.gateway_url),
          (n[62] = u.payment_instructions),
          (n[63] = B))
        : (B = n[63]);
    let V;
    n[64] !== z || n[65] !== B
        ? ((V = (0, s.jsxs)(`section`, {
              className: `rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
              children: [R, z, B],
          })),
          (n[64] = z),
          (n[65] = B),
          (n[66] = V))
        : (V = n[66]);
    let H;
    n[67] !== L || n[68] !== V
        ? ((H = (0, s.jsxs)(`div`, {
              className: `space-y-6`,
              children: [L, V],
          })),
          (n[67] = L),
          (n[68] = V),
          (n[69] = H))
        : (H = n[69]);
    let U;
    n[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, s.jsx)(`h2`, {
              className: `font-semibold`,
              children: `Data pembeli`,
          })),
          (n[70] = U))
        : (U = n[70]);
    let W;
    n[71] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, s.jsx)(`dt`, {
              className: `text-neutral-500`,
              children: `Nama`,
          })),
          (n[71] = W))
        : (W = n[71]);
    let G;
    n[72] === l.buyer_name
        ? (G = n[73])
        : ((G = (0, s.jsxs)(`div`, {
              children: [W, (0, s.jsx)(`dd`, { children: l.buyer_name })],
          })),
          (n[72] = l.buyer_name),
          (n[73] = G));
    let K;
    n[74] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, s.jsx)(`dt`, {
              className: `text-neutral-500`,
              children: `Nomor HP`,
          })),
          (n[74] = K))
        : (K = n[74]);
    let q;
    n[75] === l.buyer_phone
        ? (q = n[76])
        : ((q = (0, s.jsxs)(`div`, {
              children: [K, (0, s.jsx)(`dd`, { children: l.buyer_phone })],
          })),
          (n[75] = l.buyer_phone),
          (n[76] = q));
    let J;
    n[77] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, s.jsx)(`dt`, {
              className: `text-neutral-500`,
              children: `Alamat`,
          })),
          (n[77] = J))
        : (J = n[77]);
    let Y;
    n[78] === l.buyer_address
        ? (Y = n[79])
        : ((Y = (0, s.jsxs)(`div`, {
              children: [
                  J,
                  (0, s.jsx)(`dd`, {
                      className: `whitespace-pre-line`,
                      children: l.buyer_address,
                  }),
              ],
          })),
          (n[78] = l.buyer_address),
          (n[79] = Y));
    let X;
    n[80] === l.notes
        ? (X = n[81])
        : ((X =
              l.notes &&
              (0, s.jsxs)(`div`, {
                  children: [
                      (0, s.jsx)(`dt`, {
                          className: `text-neutral-500`,
                          children: `Catatan`,
                      }),
                      (0, s.jsx)(`dd`, {
                          className: `whitespace-pre-line`,
                          children: l.notes,
                      }),
                  ],
              })),
          (n[80] = l.notes),
          (n[81] = X));
    let Z;
    n[82] !== G || n[83] !== q || n[84] !== Y || n[85] !== X
        ? ((Z = (0, s.jsx)(`aside`, {
              className: `h-fit space-y-6`,
              children: (0, s.jsxs)(`section`, {
                  className: `rounded-xl border border-black/10 bg-white p-5 text-sm dark:border-white/10 dark:bg-neutral-900`,
                  children: [
                      U,
                      (0, s.jsxs)(`dl`, {
                          className: `mt-3 space-y-2`,
                          children: [G, q, Y, X],
                      }),
                  ],
              }),
          })),
          (n[82] = G),
          (n[83] = q),
          (n[84] = Y),
          (n[85] = X),
          (n[86] = Z))
        : (Z = n[86]);
    let Q;
    n[87] !== H || n[88] !== Z
        ? ((Q = (0, s.jsxs)(`div`, {
              className: `mt-6 grid gap-6 lg:grid-cols-[1fr_340px]`,
              children: [H, Z],
          })),
          (n[87] = H),
          (n[88] = Z),
          (n[89] = Q))
        : (Q = n[89]);
    let $;
    return (
        n[90] !== c || n[91] !== r || n[92] !== d || n[93] !== x || n[94] !== Q
            ? (($ = (0, s.jsxs)(i, {
                  store: r,
                  cartCount: c,
                  title: d,
                  children: [f, x, Q],
              })),
              (n[90] = c),
              (n[91] = r),
              (n[92] = d),
              (n[93] = x),
              (n[94] = Q),
              (n[95] = $))
            : ($ = n[95]),
        $
    );
}
function pe(e, t) {
    return (0, s.jsxs)(
        `li`,
        {
            className: `flex justify-between gap-3 py-3 text-sm`,
            children: [
                (0, s.jsxs)(`span`, {
                    children: [
                        e.product_name,
                        (0, s.jsxs)(`span`, {
                            className: `block text-xs text-neutral-500`,
                            children: [e.quantity, ` × `, o(e.product_price)],
                        }),
                    ],
                }),
                (0, s.jsx)(`span`, {
                    className: `whitespace-nowrap font-medium`,
                    children: o(e.line_total),
                }),
            ],
        },
        t,
    );
}
export { c as default };
