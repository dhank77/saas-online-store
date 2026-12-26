import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, c as n, i as r, m as i, o as ee } from './utils-CCYxXZOd.js';
import { ct as te, et as a, gt as ne } from './app-Cgxzksv1.js';
import { n as o } from './wayfinder-Dp7PqxvV.js';
import { t as s } from './input-error-B63m2unB.js';
import { o as c, t as l } from './storefront-layout-nAPYuTWa.js';
import { t as u } from './button-BhvG6II_.js';
import { t as d } from './label-DzKR7gPV.js';
import { t as f } from './use-recaptcha-BcN-Cwqg.js';
import { n as p, r as m } from './format-BpDzvlgn.js';
var h = e(i(), 1),
    g = t(),
    _ = (e) => ({ url: _.url(e), method: `get` });
((_.definition = { methods: [`get`, `head`], url: `/checkout` }),
    (_.url = (e) => _.definition.url + o(e)),
    (_.get = (e) => ({ url: _.url(e), method: `get` })),
    (_.head = (e) => ({ url: _.url(e), method: `head` })));
var v = (e) => ({ action: _.url(e), method: `get` });
((v.get = (e) => ({ action: _.url(e), method: `get` })),
    (v.head = (e) => ({
        action: _.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (_.form = v));
var y = (e) => ({ url: y.url(e), method: `post` });
((y.definition = { methods: [`post`], url: `/checkout` }),
    (y.url = (e) => y.definition.url + o(e)),
    (y.post = (e) => ({ url: y.url(e), method: `post` })));
var b = (e) => ({ action: y.url(e), method: `post` });
((b.post = (e) => ({ action: y.url(e), method: `post` })), (y.form = b));
var re = { index: _, store: y },
    x = r(),
    S = `border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm`;
function C(e) {
    let t = (0, g.c)(59),
        {
            store: r,
            items: i,
            subtotal: o,
            weight_grams: _,
            shipping_cost: v,
            shipping_mode: y,
            total: b,
            has_issues: C,
            cartCount: T,
            payment: E,
        } = e,
        D = f(`checkout`),
        [O, k] = (0, h.useState)(`manual_transfer`),
        A,
        j,
        M;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, x.jsx)(u, {
              asChild: !0,
              variant: `ghost`,
              size: `sm`,
              children: (0, x.jsxs)(n, {
                  href: c(),
                  children: [
                      (0, x.jsx)(ne, { className: `size-4` }),
                      ` Kembali ke keranjang`,
                  ],
              }),
          })),
          (j = (0, x.jsx)(`h1`, {
              className: `mt-3 text-2xl font-semibold tracking-tight`,
              children: `Checkout`,
          })),
          (M = (0, x.jsx)(`p`, {
              className: `text-sm text-neutral-500`,
              children: `Isi data pembeli tanpa perlu membuat akun.`,
          })),
          (t[0] = A),
          (t[1] = j),
          (t[2] = M))
        : ((A = t[0]), (j = t[1]), (M = t[2]));
    let N;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = re.store.form()), (t[3] = N))
        : (N = t[3]);
    let P;
    t[4] !== C ||
    t[5] !== O ||
    t[6] !== E.bank_account_name ||
    t[7] !== E.bank_account_number ||
    t[8] !== E.bank_name ||
    t[9] !== E.gateway_enabled ||
    t[10] !== E.gateway_url ||
    t[11] !== E.payment_instructions ||
    t[12] !== D ||
    t[13] !== b
        ? ((P = (0, x.jsx)(ee, {
              ...N,
              className: `space-y-5 rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
              children: (e) => {
                  let { processing: t, errors: n } = e;
                  return (0, x.jsxs)(x.Fragment, {
                      children: [
                          (0, x.jsx)(`input`, {
                              type: `hidden`,
                              name: `recaptcha_token`,
                              value: D,
                              readOnly: !0,
                          }),
                          (0, x.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, x.jsx)(d, {
                                      htmlFor: `buyer_name`,
                                      children: `Nama pembeli`,
                                  }),
                                  (0, x.jsx)(a, {
                                      id: `buyer_name`,
                                      name: `buyer_name`,
                                      required: !0,
                                      maxLength: 100,
                                  }),
                                  (0, x.jsx)(s, { message: n.buyer_name }),
                              ],
                          }),
                          (0, x.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, x.jsx)(d, {
                                      htmlFor: `buyer_phone`,
                                      children: `Nomor HP / WhatsApp`,
                                  }),
                                  (0, x.jsx)(a, {
                                      id: `buyer_phone`,
                                      name: `buyer_phone`,
                                      required: !0,
                                      inputMode: `tel`,
                                      placeholder: `08xxxxxxxxxx`,
                                  }),
                                  (0, x.jsx)(s, { message: n.buyer_phone }),
                              ],
                          }),
                          (0, x.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, x.jsx)(d, {
                                      htmlFor: `buyer_address`,
                                      children: `Alamat pengiriman`,
                                  }),
                                  (0, x.jsx)(`textarea`, {
                                      id: `buyer_address`,
                                      name: `buyer_address`,
                                      required: !0,
                                      maxLength: 1e3,
                                      rows: 3,
                                      className: S,
                                  }),
                                  (0, x.jsx)(s, { message: n.buyer_address }),
                              ],
                          }),
                          (0, x.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, x.jsx)(d, {
                                      htmlFor: `notes`,
                                      children: `Catatan (opsional)`,
                                  }),
                                  (0, x.jsx)(`textarea`, {
                                      id: `notes`,
                                      name: `notes`,
                                      maxLength: 500,
                                      rows: 2,
                                      className: S,
                                      placeholder: `mis. patokan alamat atau catatan pengiriman`,
                                  }),
                                  (0, x.jsx)(s, { message: n.notes }),
                              ],
                          }),
                          (0, x.jsxs)(`fieldset`, {
                              className: `space-y-3`,
                              children: [
                                  (0, x.jsx)(`legend`, {
                                      className: `text-sm font-medium`,
                                      children: `Metode pembayaran`,
                                  }),
                                  (0, x.jsxs)(`label`, {
                                      className: `flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 p-3 dark:border-white/10`,
                                      children: [
                                          (0, x.jsx)(`input`, {
                                              type: `radio`,
                                              name: `payment_method`,
                                              value: `manual_transfer`,
                                              checked: O === `manual_transfer`,
                                              onChange: () =>
                                                  k(`manual_transfer`),
                                              className: `mt-1`,
                                          }),
                                          (0, x.jsxs)(`span`, {
                                              children: [
                                                  (0, x.jsx)(`span`, {
                                                      className: `block text-sm font-medium`,
                                                      children: `Transfer manual`,
                                                  }),
                                                  (0, x.jsx)(`span`, {
                                                      className: `block text-xs text-neutral-500`,
                                                      children: `Bayar ke rekening toko lalu unggah bukti transfer di halaman lacak pesanan.`,
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  E.gateway_enabled &&
                                      (0, x.jsxs)(`label`, {
                                          className: `flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 p-3 dark:border-white/10`,
                                          children: [
                                              (0, x.jsx)(`input`, {
                                                  type: `radio`,
                                                  name: `payment_method`,
                                                  value: `payment_gateway`,
                                                  checked:
                                                      O === `payment_gateway`,
                                                  onChange: () =>
                                                      k(`payment_gateway`),
                                                  className: `mt-1`,
                                              }),
                                              (0, x.jsxs)(`span`, {
                                                  children: [
                                                      (0, x.jsx)(`span`, {
                                                          className: `block text-sm font-medium`,
                                                          children: `Payment link`,
                                                      }),
                                                      (0, x.jsx)(`span`, {
                                                          className: `block text-xs text-neutral-500`,
                                                          children: `Anda akan diarahkan ke payment link toko setelah pesanan dibuat.`,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  (0, x.jsx)(s, { message: n.payment_method }),
                              ],
                          }),
                          O === `manual_transfer` &&
                              (0, x.jsxs)(`div`, {
                                  className: `rounded-lg bg-neutral-50 p-4 text-sm dark:bg-neutral-800/60`,
                                  children: [
                                      (0, x.jsx)(`p`, {
                                          className: `font-medium`,
                                          children: `Rekening pembayaran`,
                                      }),
                                      E.bank_name || E.bank_account_number
                                          ? (0, x.jsxs)(`div`, {
                                                className: `mt-1 space-y-0.5`,
                                                children: [
                                                    E.bank_name &&
                                                        (0, x.jsx)(`p`, {
                                                            children:
                                                                E.bank_name,
                                                        }),
                                                    E.bank_account_number &&
                                                        (0, x.jsx)(`p`, {
                                                            className: `font-mono`,
                                                            children:
                                                                E.bank_account_number,
                                                        }),
                                                    E.bank_account_name &&
                                                        (0, x.jsxs)(`p`, {
                                                            children: [
                                                                `a.n. `,
                                                                E.bank_account_name,
                                                            ],
                                                        }),
                                                ],
                                            })
                                          : (0, x.jsx)(`p`, {
                                                className: `text-neutral-500`,
                                                children: `Rekening belum diatur pemilik toko.`,
                                            }),
                                      E.payment_instructions &&
                                          (0, x.jsx)(`p`, {
                                              className: `mt-2 whitespace-pre-line text-neutral-600 dark:text-neutral-300`,
                                              children: E.payment_instructions,
                                          }),
                                  ],
                              }),
                          O === `payment_gateway` &&
                              E.gateway_url &&
                              (0, x.jsxs)(`p`, {
                                  className: `rounded-lg bg-neutral-50 p-3 text-sm text-neutral-600 dark:bg-neutral-800/60 dark:text-neutral-300`,
                                  children: [
                                      `Payment link: `,
                                      (0, x.jsx)(`span`, {
                                          className: `break-all`,
                                          children: E.gateway_url,
                                      }),
                                  ],
                              }),
                          (0, x.jsx)(s, { message: n.recaptcha_token }),
                          (0, x.jsx)(s, { message: n.cart }),
                          (0, x.jsxs)(u, {
                              type: `submit`,
                              className: `w-full`,
                              disabled: t || C,
                              children: [
                                  (0, x.jsx)(te, { className: `size-4` }),
                                  t
                                      ? `Membuat pesanan...`
                                      : `Buat Pesanan • ${p(b)}`,
                              ],
                          }),
                          (0, x.jsx)(`p`, {
                              className: `text-center text-xs text-neutral-500`,
                              children: `Stok akan dikunci dan dikurangi otomatis saat pesanan dibuat.`,
                          }),
                      ],
                  });
              },
          })),
          (t[4] = C),
          (t[5] = O),
          (t[6] = E.bank_account_name),
          (t[7] = E.bank_account_number),
          (t[8] = E.bank_name),
          (t[9] = E.gateway_enabled),
          (t[10] = E.gateway_url),
          (t[11] = E.payment_instructions),
          (t[12] = D),
          (t[13] = b),
          (t[14] = P))
        : (P = t[14]);
    let F;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, x.jsx)(`h2`, {
              className: `font-semibold`,
              children: `Pesanan Anda`,
          })),
          (t[15] = F))
        : (F = t[15]);
    let I;
    t[16] === i ? (I = t[17]) : ((I = i.map(w)), (t[16] = i), (t[17] = I));
    let L;
    t[18] === I
        ? (L = t[19])
        : ((L = (0, x.jsx)(`ul`, {
              className: `mt-4 space-y-3 text-sm`,
              children: I,
          })),
          (t[18] = I),
          (t[19] = L));
    let R;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, x.jsx)(`dt`, {
              className: `text-neutral-500`,
              children: `Subtotal`,
          })),
          (t[20] = R))
        : (R = t[20]);
    let z;
    t[21] === o ? (z = t[22]) : ((z = p(o)), (t[21] = o), (t[22] = z));
    let B;
    t[23] === z
        ? (B = t[24])
        : ((B = (0, x.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [R, (0, x.jsx)(`dd`, { children: z })],
          })),
          (t[23] = z),
          (t[24] = B));
    let V;
    t[25] !== y || t[26] !== _
        ? ((V = y === `per_kg` ? `(${m(_)} kg)` : `(flat)`),
          (t[25] = y),
          (t[26] = _),
          (t[27] = V))
        : (V = t[27]);
    let H;
    t[28] === V
        ? (H = t[29])
        : ((H = (0, x.jsxs)(`dt`, {
              className: `text-neutral-500`,
              children: [`Ongkir `, V],
          })),
          (t[28] = V),
          (t[29] = H));
    let U;
    t[30] === v ? (U = t[31]) : ((U = p(v)), (t[30] = v), (t[31] = U));
    let W;
    t[32] === U
        ? (W = t[33])
        : ((W = (0, x.jsx)(`dd`, { children: U })), (t[32] = U), (t[33] = W));
    let G;
    t[34] !== H || t[35] !== W
        ? ((G = (0, x.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [H, W],
          })),
          (t[34] = H),
          (t[35] = W),
          (t[36] = G))
        : (G = t[36]);
    let K;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, x.jsx)(`dt`, { children: `Total` })), (t[37] = K))
        : (K = t[37]);
    let q;
    t[38] === b ? (q = t[39]) : ((q = p(b)), (t[38] = b), (t[39] = q));
    let J;
    t[40] === q
        ? (J = t[41])
        : ((J = (0, x.jsxs)(`div`, {
              className: `flex justify-between gap-3 border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10`,
              children: [K, (0, x.jsx)(`dd`, { children: q })],
          })),
          (t[40] = q),
          (t[41] = J));
    let Y;
    t[42] !== B || t[43] !== G || t[44] !== J
        ? ((Y = (0, x.jsxs)(`dl`, {
              className: `mt-4 space-y-2 border-t border-black/10 pt-4 text-sm dark:border-white/10`,
              children: [B, G, J],
          })),
          (t[42] = B),
          (t[43] = G),
          (t[44] = J),
          (t[45] = Y))
        : (Y = t[45]);
    let X;
    t[46] === C
        ? (X = t[47])
        : ((X =
              C &&
              (0, x.jsx)(`p`, {
                  className: `mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300`,
                  children: `Stok salah satu produk tidak mencukupi. Perbarui keranjang dulu.`,
              })),
          (t[46] = C),
          (t[47] = X));
    let Z;
    t[48] !== Y || t[49] !== X || t[50] !== L
        ? ((Z = (0, x.jsxs)(`aside`, {
              className: `h-fit rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-neutral-900`,
              children: [F, L, Y, X],
          })),
          (t[48] = Y),
          (t[49] = X),
          (t[50] = L),
          (t[51] = Z))
        : (Z = t[51]);
    let Q;
    t[52] !== Z || t[53] !== P
        ? ((Q = (0, x.jsxs)(`div`, {
              className: `mt-6 grid gap-6 lg:grid-cols-[1fr_340px]`,
              children: [P, Z],
          })),
          (t[52] = Z),
          (t[53] = P),
          (t[54] = Q))
        : (Q = t[54]);
    let $;
    return (
        t[55] !== T || t[56] !== r || t[57] !== Q
            ? (($ = (0, x.jsxs)(l, {
                  store: r,
                  cartCount: T,
                  title: `Checkout`,
                  children: [A, j, M, Q],
              })),
              (t[55] = T),
              (t[56] = r),
              (t[57] = Q),
              (t[58] = $))
            : ($ = t[58]),
        $
    );
}
function w(e) {
    return (0, x.jsxs)(
        `li`,
        {
            className: `flex justify-between gap-3`,
            children: [
                (0, x.jsxs)(`span`, {
                    children: [
                        e.name,
                        (0, x.jsxs)(`span`, {
                            className: `block text-xs text-neutral-500`,
                            children: [e.quantity, ` × `, p(e.price)],
                        }),
                    ],
                }),
                (0, x.jsx)(`span`, {
                    className: `whitespace-nowrap`,
                    children: p(e.line_total),
                }),
            ],
        },
        e.id,
    );
}
export { C as default };
