import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import {
    a as t,
    f as ee,
    h as te,
    i as n,
    m as ne,
    s as re,
} from './utils-CCYxXZOd.js';
import { t as ie } from './plus-t66f5Oge.js';
import {
    D as r,
    E as ae,
    O as oe,
    b as i,
    et as a,
    k as se,
    r as ce,
    rt as le,
} from './app-Cgxzksv1.js';
import { t as ue } from './trash-2-9TSRqJVo.js';
import { t as o } from './input-error-B63m2unB.js';
import { t as de } from './button-BhvG6II_.js';
import { t as s } from './label-DzKR7gPV.js';
import { t as fe } from './format-BpDzvlgn.js';
var pe = t(),
    c = e(ne(), 1),
    l = n();
function u(e) {
    let t = (0, pe.c)(119),
        { promoCodes: n, discountTypes: ne } = e,
        { flash: r, errors: i } = ee().props,
        [u, ge] = (0, c.useState)(``),
        [d, _e] = (0, c.useState)(``),
        [f, ve] = (0, c.useState)(`percentage`),
        [p, ye] = (0, c.useState)(`10`),
        [m, be] = (0, c.useState)(``),
        [h, xe] = (0, c.useState)(``),
        [g, Se] = (0, c.useState)(``),
        [_, Ce] = (0, c.useState)(!0),
        [v, y] = (0, c.useState)(null),
        we;
    t[0] !== u ||
    t[1] !== d ||
    t[2] !== f ||
    t[3] !== p ||
    t[4] !== g ||
    t[5] !== _ ||
    t[6] !== m ||
    t[7] !== h
        ? ((we = function (e) {
              (e.preventDefault(),
                  y(`create`),
                  te.post(
                      oe.url(),
                      {
                          code: u,
                          description: d,
                          discount_type: f,
                          discount_value: Number(p),
                          max_redemptions: m === `` ? null : Number(m),
                          starts_at: h === `` ? null : h,
                          expires_at: g === `` ? null : g,
                          is_active: _,
                      },
                      {
                          preserveScroll: !0,
                          onSuccess: () => {
                              (ge(``),
                                  _e(``),
                                  ye(`10`),
                                  be(``),
                                  xe(``),
                                  Se(``),
                                  Ce(!0));
                          },
                          onFinish: () => y(null),
                      },
                  ));
          }),
          (t[0] = u),
          (t[1] = d),
          (t[2] = f),
          (t[3] = p),
          (t[4] = g),
          (t[5] = _),
          (t[6] = m),
          (t[7] = h),
          (t[8] = we))
        : (we = t[8]);
    let Te = we,
        Ee;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ee = function (e) {
              (y(`toggle-${e.id}`),
                  te.patch(
                      se({ promo: e.id }).url,
                      {},
                      { preserveScroll: !0, onFinish: () => y(null) },
                  ));
          }),
          (t[9] = Ee))
        : (Ee = t[9]);
    let De = Ee,
        Oe;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Oe = function (e) {
              (y(`delete-${e.id}`),
                  te.delete(ae({ promo: e.id }).url, {
                      preserveScroll: !0,
                      onFinish: () => y(null),
                  }));
          }),
          (t[10] = Oe))
        : (Oe = t[10]);
    let ke = Oe,
        Ae;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ae = (0, l.jsx)(re, { title: `Kode Promo` })), (t[11] = Ae))
        : (Ae = t[11]);
    let je;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((je = (0, l.jsx)(ce, {
              title: `Kode Promo`,
              description: `Buat dan kelola kode promo langganan. Kode aktif dapat dipakai pemilik toko saat checkout.`,
          })),
          (t[12] = je))
        : (je = t[12]);
    let b;
    t[13] === r
        ? (b = t[14])
        : ((b =
              r?.success &&
              (0, l.jsx)(`div`, {
                  className: `rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300`,
                  children: r.success,
              })),
          (t[13] = r),
          (t[14] = b));
    let x;
    t[15] === r
        ? (x = t[16])
        : ((x =
              r?.error &&
              (0, l.jsx)(`div`, {
                  className: `rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                  children: r.error,
              })),
          (t[15] = r),
          (t[16] = x));
    let S;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, l.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium`,
              children: [
                  (0, l.jsx)(ie, { className: `size-4` }),
                  ` Buat Kode Promo Baru`,
              ],
          })),
          (t[17] = S))
        : (S = t[17]);
    let Me;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Me = (0, l.jsx)(s, { htmlFor: `promo-code`, children: `Kode` })),
          (t[18] = Me))
        : (Me = t[18]);
    let Ne;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ne = (e) => ge(e.target.value.toUpperCase())), (t[19] = Ne))
        : (Ne = t[19]);
    let C;
    t[20] === u
        ? (C = t[21])
        : ((C = (0, l.jsx)(a, {
              id: `promo-code`,
              value: u,
              onChange: Ne,
              placeholder: `HEMAT50`,
              required: !0,
          })),
          (t[20] = u),
          (t[21] = C));
    let w;
    t[22] === i.code
        ? (w = t[23])
        : ((w = (0, l.jsx)(o, { message: i.code })),
          (t[22] = i.code),
          (t[23] = w));
    let T;
    t[24] !== C || t[25] !== w
        ? ((T = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Me, C, w],
          })),
          (t[24] = C),
          (t[25] = w),
          (t[26] = T))
        : (T = t[26]);
    let Pe;
    t[27] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Pe = (0, l.jsx)(s, {
              htmlFor: `promo-description`,
              children: `Deskripsi`,
          })),
          (t[27] = Pe))
        : (Pe = t[27]);
    let Fe;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Fe = (e) => _e(e.target.value)), (t[28] = Fe))
        : (Fe = t[28]);
    let E;
    t[29] === d
        ? (E = t[30])
        : ((E = (0, l.jsx)(a, {
              id: `promo-description`,
              value: d,
              onChange: Fe,
              placeholder: `Promo akhir tahun`,
          })),
          (t[29] = d),
          (t[30] = E));
    let D;
    t[31] === i.description
        ? (D = t[32])
        : ((D = (0, l.jsx)(o, { message: i.description })),
          (t[31] = i.description),
          (t[32] = D));
    let O;
    t[33] !== E || t[34] !== D
        ? ((O = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Pe, E, D],
          })),
          (t[33] = E),
          (t[34] = D),
          (t[35] = O))
        : (O = t[35]);
    let Ie;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, l.jsx)(s, {
              htmlFor: `promo-type`,
              children: `Jenis diskon`,
          })),
          (t[36] = Ie))
        : (Ie = t[36]);
    let Le;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (e) => ve(e.target.value)), (t[37] = Le))
        : (Le = t[37]);
    let k;
    t[38] === ne
        ? (k = t[39])
        : ((k = Object.entries(ne).map(he)), (t[38] = ne), (t[39] = k));
    let A;
    t[40] !== f || t[41] !== k
        ? ((A = (0, l.jsx)(`select`, {
              id: `promo-type`,
              value: f,
              onChange: Le,
              className: `border-input h-9 rounded-md border bg-transparent px-3 text-sm shadow-xs`,
              children: k,
          })),
          (t[40] = f),
          (t[41] = k),
          (t[42] = A))
        : (A = t[42]);
    let j;
    t[43] === i.discount_type
        ? (j = t[44])
        : ((j = (0, l.jsx)(o, { message: i.discount_type })),
          (t[43] = i.discount_type),
          (t[44] = j));
    let M;
    t[45] !== A || t[46] !== j
        ? ((M = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Ie, A, j],
          })),
          (t[45] = A),
          (t[46] = j),
          (t[47] = M))
        : (M = t[47]);
    let Re = f === `percentage` ? `(%)` : `(Rp)`,
        N;
    t[48] === Re
        ? (N = t[49])
        : ((N = (0, l.jsxs)(s, {
              htmlFor: `promo-value`,
              children: [`Nilai diskon `, Re],
          })),
          (t[48] = Re),
          (t[49] = N));
    let ze;
    t[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ze = (e) => ye(e.target.value)), (t[50] = ze))
        : (ze = t[50]);
    let P;
    t[51] === p
        ? (P = t[52])
        : ((P = (0, l.jsx)(a, {
              id: `promo-value`,
              type: `number`,
              min: 1,
              value: p,
              onChange: ze,
              required: !0,
          })),
          (t[51] = p),
          (t[52] = P));
    let F;
    t[53] === i.discount_value
        ? (F = t[54])
        : ((F = (0, l.jsx)(o, { message: i.discount_value })),
          (t[53] = i.discount_value),
          (t[54] = F));
    let I;
    t[55] !== N || t[56] !== P || t[57] !== F
        ? ((I = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [N, P, F],
          })),
          (t[55] = N),
          (t[56] = P),
          (t[57] = F),
          (t[58] = I))
        : (I = t[58]);
    let Be;
    t[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = (0, l.jsx)(s, {
              htmlFor: `promo-max`,
              children: `Batas pemakaian (kosongkan = tanpa batas)`,
          })),
          (t[59] = Be))
        : (Be = t[59]);
    let Ve;
    t[60] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ve = (e) => be(e.target.value)), (t[60] = Ve))
        : (Ve = t[60]);
    let L;
    t[61] === m
        ? (L = t[62])
        : ((L = (0, l.jsx)(a, {
              id: `promo-max`,
              type: `number`,
              min: 1,
              value: m,
              onChange: Ve,
          })),
          (t[61] = m),
          (t[62] = L));
    let R;
    t[63] === i.max_redemptions
        ? (R = t[64])
        : ((R = (0, l.jsx)(o, { message: i.max_redemptions })),
          (t[63] = i.max_redemptions),
          (t[64] = R));
    let z;
    t[65] !== L || t[66] !== R
        ? ((z = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Be, L, R],
          })),
          (t[65] = L),
          (t[66] = R),
          (t[67] = z))
        : (z = t[67]);
    let He;
    t[68] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((He = (0, l.jsx)(s, {
              htmlFor: `promo-starts`,
              children: `Mulai berlaku (opsional)`,
          })),
          (t[68] = He))
        : (He = t[68]);
    let Ue;
    t[69] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ue = (e) => xe(e.target.value)), (t[69] = Ue))
        : (Ue = t[69]);
    let B;
    t[70] === h
        ? (B = t[71])
        : ((B = (0, l.jsx)(a, {
              id: `promo-starts`,
              type: `datetime-local`,
              value: h,
              onChange: Ue,
          })),
          (t[70] = h),
          (t[71] = B));
    let V;
    t[72] === i.starts_at
        ? (V = t[73])
        : ((V = (0, l.jsx)(o, { message: i.starts_at })),
          (t[72] = i.starts_at),
          (t[73] = V));
    let H;
    t[74] !== B || t[75] !== V
        ? ((H = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [He, B, V],
          })),
          (t[74] = B),
          (t[75] = V),
          (t[76] = H))
        : (H = t[76]);
    let We;
    t[77] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, l.jsx)(s, {
              htmlFor: `promo-expires`,
              children: `Berlaku sampai (opsional)`,
          })),
          (t[77] = We))
        : (We = t[77]);
    let Ge;
    t[78] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ge = (e) => Se(e.target.value)), (t[78] = Ge))
        : (Ge = t[78]);
    let U;
    t[79] === g
        ? (U = t[80])
        : ((U = (0, l.jsx)(a, {
              id: `promo-expires`,
              type: `datetime-local`,
              value: g,
              onChange: Ge,
          })),
          (t[79] = g),
          (t[80] = U));
    let W;
    t[81] === i.expires_at
        ? (W = t[82])
        : ((W = (0, l.jsx)(o, { message: i.expires_at })),
          (t[81] = i.expires_at),
          (t[82] = W));
    let G;
    t[83] !== U || t[84] !== W
        ? ((G = (0, l.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [We, U, W],
          })),
          (t[83] = U),
          (t[84] = W),
          (t[85] = G))
        : (G = t[85]);
    let Ke;
    t[86] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ke = (e) => Ce(e.target.checked)), (t[86] = Ke))
        : (Ke = t[86]);
    let K;
    t[87] === _
        ? (K = t[88])
        : ((K = (0, l.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, l.jsx)(`input`, {
                      type: `checkbox`,
                      checked: _,
                      onChange: Ke,
                      className: `size-4 rounded border-input`,
                  }),
                  `Aktif`,
              ],
          })),
          (t[87] = _),
          (t[88] = K));
    let qe = v !== null,
        Je = v === `create` ? `Menyimpan...` : `Simpan Promo`,
        q;
    t[89] !== qe || t[90] !== Je
        ? ((q = (0, l.jsx)(de, {
              type: `submit`,
              disabled: qe,
              className: `ml-auto`,
              children: Je,
          })),
          (t[89] = qe),
          (t[90] = Je),
          (t[91] = q))
        : (q = t[91]);
    let J;
    t[92] !== K || t[93] !== q
        ? ((J = (0, l.jsxs)(`div`, {
              className: `flex items-end gap-4`,
              children: [K, q],
          })),
          (t[92] = K),
          (t[93] = q),
          (t[94] = J))
        : (J = t[94]);
    let Y;
    t[95] !== T ||
    t[96] !== O ||
    t[97] !== M ||
    t[98] !== I ||
    t[99] !== z ||
    t[100] !== H ||
    t[101] !== G ||
    t[102] !== J
        ? ((Y = (0, l.jsxs)(`div`, {
              className: `mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4`,
              children: [T, O, M, I, z, H, G, J],
          })),
          (t[95] = T),
          (t[96] = O),
          (t[97] = M),
          (t[98] = I),
          (t[99] = z),
          (t[100] = H),
          (t[101] = G),
          (t[102] = J),
          (t[103] = Y))
        : (Y = t[103]);
    let X;
    t[104] !== Te || t[105] !== Y
        ? ((X = (0, l.jsxs)(`form`, {
              onSubmit: Te,
              className: `rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
              children: [S, Y],
          })),
          (t[104] = Te),
          (t[105] = Y),
          (t[106] = X))
        : (X = t[106]);
    let Z;
    t[107] !== v || t[108] !== n.data
        ? ((Z =
              n.data.length === 0
                  ? (0, l.jsxs)(`p`, {
                        className: `flex flex-col items-center gap-2 rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: [
                            (0, l.jsx)(le, { className: `size-8` }),
                            `Belum ada kode promo.`,
                        ],
                    })
                  : (0, l.jsx)(`div`, {
                        className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                        children: (0, l.jsxs)(`table`, {
                            className: `w-full text-sm`,
                            children: [
                                (0, l.jsx)(`thead`, {
                                    children: (0, l.jsxs)(`tr`, {
                                        className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                        children: [
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Kode`,
                                            }),
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Diskon`,
                                            }),
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Pemakaian`,
                                            }),
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Periode`,
                                            }),
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Status`,
                                            }),
                                            (0, l.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Aksi`,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, l.jsx)(`tbody`, {
                                    children: n.data.map((e) =>
                                        (0, l.jsxs)(
                                            `tr`,
                                            {
                                                className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
                                                children: [
                                                    (0, l.jsxs)(`td`, {
                                                        className: `px-4 py-3`,
                                                        children: [
                                                            (0, l.jsx)(`p`, {
                                                                className: `font-mono font-semibold`,
                                                                children:
                                                                    e.code,
                                                            }),
                                                            e.description &&
                                                                (0, l.jsx)(
                                                                    `p`,
                                                                    {
                                                                        className: `text-xs text-muted-foreground`,
                                                                        children:
                                                                            e.description,
                                                                    },
                                                                ),
                                                        ],
                                                    }),
                                                    (0, l.jsxs)(`td`, {
                                                        className: `px-4 py-3`,
                                                        children: [
                                                            (0, l.jsx)(`p`, {
                                                                children:
                                                                    e.discount_label,
                                                            }),
                                                            (0, l.jsx)(`p`, {
                                                                className: `text-xs text-muted-foreground`,
                                                                children:
                                                                    e.discount_type_label,
                                                            }),
                                                        ],
                                                    }),
                                                    (0, l.jsxs)(`td`, {
                                                        className: `px-4 py-3 whitespace-nowrap`,
                                                        children: [
                                                            e.redeemed_count,
                                                            e.max_redemptions ===
                                                            null
                                                                ? ` / ∞`
                                                                : ` / ${e.max_redemptions}`,
                                                        ],
                                                    }),
                                                    (0, l.jsxs)(`td`, {
                                                        className: `px-4 py-3 text-xs text-muted-foreground`,
                                                        children: [
                                                            (0, l.jsxs)(`p`, {
                                                                children: [
                                                                    `Mulai: `,
                                                                    e.starts_at
                                                                        ? fe(
                                                                              e.starts_at,
                                                                          )
                                                                        : `Sekarang`,
                                                                ],
                                                            }),
                                                            (0, l.jsxs)(`p`, {
                                                                children: [
                                                                    `Sampai:`,
                                                                    ` `,
                                                                    e.expires_at
                                                                        ? fe(
                                                                              e.expires_at,
                                                                          )
                                                                        : `Tanpa batas`,
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                                    (0, l.jsx)(`td`, {
                                                        className: `px-4 py-3`,
                                                        children: (0, l.jsx)(
                                                            `span`,
                                                            {
                                                                className: `rounded-full px-2 py-0.5 text-xs font-medium ${e.is_available ? `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300` : e.is_active ? `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300` : `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`}`,
                                                                children:
                                                                    e.is_active
                                                                        ? e.is_available
                                                                            ? `Aktif`
                                                                            : `Tidak berlaku`
                                                                        : `Nonaktif`,
                                                            },
                                                        ),
                                                    }),
                                                    (0, l.jsx)(`td`, {
                                                        className: `px-4 py-3`,
                                                        children: (0, l.jsxs)(
                                                            `div`,
                                                            {
                                                                className: `flex flex-wrap gap-2`,
                                                                children: [
                                                                    (0, l.jsx)(
                                                                        de,
                                                                        {
                                                                            type: `button`,
                                                                            size: `sm`,
                                                                            variant: `outline`,
                                                                            disabled:
                                                                                v !==
                                                                                null,
                                                                            onClick:
                                                                                () =>
                                                                                    De(
                                                                                        e,
                                                                                    ),
                                                                            children:
                                                                                e.is_active
                                                                                    ? `Nonaktifkan`
                                                                                    : `Aktifkan`,
                                                                        },
                                                                    ),
                                                                    (0, l.jsxs)(
                                                                        de,
                                                                        {
                                                                            type: `button`,
                                                                            size: `sm`,
                                                                            variant: `destructive`,
                                                                            disabled:
                                                                                v !==
                                                                                null,
                                                                            onClick:
                                                                                () =>
                                                                                    ke(
                                                                                        e,
                                                                                    ),
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    l.jsx)(
                                                                                        ue,
                                                                                        {
                                                                                            className: `size-3.5`,
                                                                                        },
                                                                                    ),
                                                                                    ` Hapus`,
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            },
                                            e.id,
                                        ),
                                    ),
                                }),
                            ],
                        }),
                    })),
          (t[107] = v),
          (t[108] = n.data),
          (t[109] = Z))
        : (Z = t[109]);
    let Q;
    t[110] !== n.last_page || t[111] !== n.links
        ? ((Q =
              n.last_page > 1 &&
              (0, l.jsx)(`nav`, {
                  className: `flex flex-wrap gap-2`,
                  children: n.links.map(me),
              })),
          (t[110] = n.last_page),
          (t[111] = n.links),
          (t[112] = Q))
        : (Q = t[112]);
    let $;
    return (
        t[113] !== X ||
        t[114] !== Z ||
        t[115] !== Q ||
        t[116] !== b ||
        t[117] !== x
            ? (($ = (0, l.jsxs)(l.Fragment, {
                  children: [
                      Ae,
                      (0, l.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [je, b, x, X, Z, Q],
                      }),
                  ],
              })),
              (t[113] = X),
              (t[114] = Z),
              (t[115] = Q),
              (t[116] = b),
              (t[117] = x),
              (t[118] = $))
            : ($ = t[118]),
        $
    );
}
function me(e, t) {
    return (0, l.jsx)(
        de,
        {
            type: `button`,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            onClick: () => e.url && te.visit(e.url),
            children: e.label.replace(/&[^;]+;/g, ``),
        },
        t,
    );
}
function he(e) {
    let [t, ee] = e;
    return (0, l.jsx)(`option`, { value: t, children: ee }, t);
}
u.layout = {
    breadcrumbs: [
        { title: `Admin`, href: i() },
        { title: `Kode Promo`, href: r() },
    ],
};
export { u as default };
