import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import {
    a as t,
    c as ee,
    f as te,
    h as ne,
    i as n,
    m as r,
    s as re,
} from './utils-CCYxXZOd.js';
import { t as ie } from './triangle-alert-JB6XAICE.js';
import {
    L as ae,
    et as oe,
    gt as se,
    mt as ce,
    r as le,
} from './app-Cgxzksv1.js';
import { t as ue } from './receipt-text-CoSKyByb.js';
import { t as de } from './refresh-cw-CWD5tAXI.js';
import { t as fe } from './input-error-B63m2unB.js';
import { t as i } from './button-BhvG6II_.js';
import { t as pe } from './label-DzKR7gPV.js';
import { n as me, t as a } from './format-BpDzvlgn.js';
import { n as he, t as ge } from './billing-BX78FBHa.js';
var _e = t(),
    ve = e(r(), 1),
    o = n();
function ye(e) {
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
function s(e) {
    switch (e) {
        case `paid`:
            return `bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`;
        case `pending`:
            return `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`;
        case `failed`:
        case `expired`:
            return `bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300`;
        default:
            return `bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`;
    }
}
function c(e) {
    let t = (0, _e.c)(107),
        {
            store: n,
            subscription: r,
            billing: s,
            gatewayReady: c,
            payments: l,
        } = e,
        { flash: u, errors: xe } = te().props,
        [d, Se] = (0, ve.useState)(!1),
        [f, Ce] = (0, ve.useState)(``),
        we =
            r.status === `trial`
                ? r.trial_ends_at
                : r.status === `grace`
                  ? r.grace_ends_at
                  : r.subscription_ends_at,
        Te;
    t[0] !== f || t[1] !== n.slug
        ? ((Te = function () {
              (Se(!0),
                  ne.post(
                      ge({ store: n.slug }).url,
                      { promo_code: f.trim() === `` ? null : f.trim() },
                      { onFinish: () => Se(!1) },
                  ));
          }),
          (t[0] = f),
          (t[1] = n.slug),
          (t[2] = Te))
        : (Te = t[2]);
    let Ee = Te,
        De = `Langganan ${n.name}`,
        p;
    t[3] === De
        ? (p = t[4])
        : ((p = (0, o.jsx)(re, { title: De })), (t[3] = De), (t[4] = p));
    let Oe = `Status dan riwayat pembayaran untuk ${n.name} (${n.domain})`,
        m;
    t[5] === Oe
        ? (m = t[6])
        : ((m = (0, o.jsx)(le, { title: `Langganan`, description: Oe })),
          (t[5] = Oe),
          (t[6] = m));
    let h;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, o.jsx)(i, {
              asChild: !0,
              variant: `outline`,
              children: (0, o.jsxs)(ee, {
                  href: ae(),
                  children: [
                      (0, o.jsx)(se, { className: `size-4` }),
                      ` Dashboard`,
                  ],
              }),
          })),
          (t[7] = h))
        : (h = t[7]);
    let g;
    t[8] === m
        ? (g = t[9])
        : ((g = (0, o.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [m, h],
          })),
          (t[8] = m),
          (t[9] = g));
    let _;
    t[10] === u
        ? (_ = t[11])
        : ((_ =
              u?.success &&
              (0, o.jsx)(`div`, {
                  className: `rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300`,
                  children: u.success,
              })),
          (t[10] = u),
          (t[11] = _));
    let v;
    t[12] === u
        ? (v = t[13])
        : ((v =
              u?.error &&
              (0, o.jsxs)(`div`, {
                  className: `flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                  children: [
                      (0, o.jsx)(ie, { className: `mt-0.5 size-4 shrink-0` }),
                      (0, o.jsx)(`span`, { children: u.error }),
                  ],
              })),
          (t[12] = u),
          (t[13] = v));
    let y;
    t[14] !== r.grace_ends_at || t[15] !== r.status
        ? ((y =
              r.status === `grace` &&
              (0, o.jsxs)(`div`, {
                  className: `flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300`,
                  children: [
                      (0, o.jsx)(ie, { className: `mt-0.5 size-4 shrink-0` }),
                      (0, o.jsxs)(`span`, {
                          children: [
                              `Langganan sudah berakhir dan toko sedang dalam masa tenggang sampai`,
                              ` `,
                              (0, o.jsx)(`strong`, {
                                  children: a(r.grace_ends_at),
                              }),
                              `. Perpanjang sebelum masa tenggang habis agar etalase tidak dinonaktifkan.`,
                          ],
                      }),
                  ],
              })),
          (t[14] = r.grace_ends_at),
          (t[15] = r.status),
          (t[16] = y))
        : (y = t[16]);
    let b;
    t[17] === r.status
        ? (b = t[18])
        : ((b =
              r.status === `suspended` &&
              (0, o.jsxs)(`div`, {
                  className: `flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                  children: [
                      (0, o.jsx)(ie, { className: `mt-0.5 size-4 shrink-0` }),
                      (0, o.jsx)(`span`, {
                          children: `Toko sedang nonaktif karena langganan berakhir. Data toko tetap tersimpan. Perpanjang langganan untuk mengaktifkan etalase kembali.`,
                      }),
                  ],
              })),
          (t[17] = r.status),
          (t[18] = b));
    let x;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, o.jsx)(`p`, {
              className: `text-xs font-medium tracking-wide text-muted-foreground uppercase`,
              children: `Status Langganan`,
          })),
          (t[19] = x))
        : (x = t[19]);
    let S;
    t[20] === r.status
        ? (S = t[21])
        : ((S = ye(r.status)), (t[20] = r.status), (t[21] = S));
    let ke = `rounded-full px-2.5 py-0.5 text-xs font-semibold ${S}`,
        C;
    t[22] !== r.status_label || t[23] !== ke
        ? ((C = (0, o.jsx)(`span`, {
              className: ke,
              children: r.status_label,
          })),
          (t[22] = r.status_label),
          (t[23] = ke),
          (t[24] = C))
        : (C = t[24]);
    let w;
    t[25] !== we ||
    t[26] !== r.grace_ends_at ||
    t[27] !== r.status ||
    t[28] !== r.subscription_ends_at ||
    t[29] !== r.trial_ends_at
        ? ((w =
              r.status === `active`
                  ? `Aktif sampai ${a(r.subscription_ends_at)}`
                  : r.status === `trial`
                    ? `Trial berakhir ${a(r.trial_ends_at)}`
                    : r.status === `grace`
                      ? `Masa tenggang sampai ${a(r.grace_ends_at)}`
                      : `Dinonaktifkan sejak ${a(we)}`),
          (t[25] = we),
          (t[26] = r.grace_ends_at),
          (t[27] = r.status),
          (t[28] = r.subscription_ends_at),
          (t[29] = r.trial_ends_at),
          (t[30] = w))
        : (w = t[30]);
    let T;
    t[31] === w
        ? (T = t[32])
        : ((T = (0, o.jsx)(`span`, {
              className: `text-sm text-muted-foreground`,
              children: w,
          })),
          (t[31] = w),
          (t[32] = T));
    let E;
    t[33] !== C || t[34] !== T
        ? ((E = (0, o.jsx)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: (0, o.jsxs)(`div`, {
                  children: [
                      x,
                      (0, o.jsxs)(`div`, {
                          className: `mt-2 flex items-center gap-2`,
                          children: [C, T],
                      }),
                  ],
              }),
          })),
          (t[33] = C),
          (t[34] = T),
          (t[35] = E))
        : (E = t[35]);
    let D;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, o.jsx)(`p`, {
              className: `text-xs font-medium tracking-wide text-muted-foreground uppercase`,
              children: `Paket Standar`,
          })),
          (t[36] = D))
        : (D = t[36]);
    let O;
    t[37] === s.price
        ? (O = t[38])
        : ((O = me(s.price)), (t[37] = s.price), (t[38] = O));
    let k;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, o.jsx)(`span`, {
              className: `text-sm font-normal text-muted-foreground`,
              children: `/ bulan`,
          })),
          (t[39] = k))
        : (k = t[39]);
    let A;
    t[40] === O
        ? (A = t[41])
        : ((A = (0, o.jsxs)(`p`, {
              className: `mt-1 font-display text-2xl font-bold`,
              children: [O, ` `, k],
          })),
          (t[40] = O),
          (t[41] = A));
    let j;
    t[42] === s.product_name
        ? (j = t[43])
        : ((j = (0, o.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: s.product_name,
          })),
          (t[42] = s.product_name),
          (t[43] = j));
    let M;
    t[44] !== A || t[45] !== j
        ? ((M = (0, o.jsxs)(`div`, { children: [D, A, j] })),
          (t[44] = A),
          (t[45] = j),
          (t[46] = M))
        : (M = t[46]);
    let N;
    t[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, o.jsx)(pe, {
              htmlFor: `promo-code`,
              children: `Kode Promo (opsional)`,
          })),
          (t[47] = N))
        : (N = t[47]);
    let Ae;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ae = (e) => Ce(e.target.value.toUpperCase())), (t[48] = Ae))
        : (Ae = t[48]);
    let P;
    t[49] === f
        ? (P = t[50])
        : ((P = (0, o.jsx)(oe, {
              id: `promo-code`,
              value: f,
              onChange: Ae,
              placeholder: `mis. HEMAT50`,
          })),
          (t[49] = f),
          (t[50] = P));
    let F;
    t[51] === xe.promo_code
        ? (F = t[52])
        : ((F = (0, o.jsx)(fe, { message: xe.promo_code })),
          (t[51] = xe.promo_code),
          (t[52] = F));
    let I;
    t[53] !== P || t[54] !== F
        ? ((I = (0, o.jsxs)(`div`, {
              className: `grid w-full max-w-xs gap-2`,
              children: [N, P, F],
          })),
          (t[53] = P),
          (t[54] = F),
          (t[55] = I))
        : (I = t[55]);
    let je = !c || d,
        L;
    t[56] === d
        ? (L = t[57])
        : ((L = d
              ? (0, o.jsx)(de, { className: `size-4 animate-spin` })
              : (0, o.jsx)(ce, { className: `size-4` })),
          (t[56] = d),
          (t[57] = L));
    let Me = d ? `Mengarahkan...` : `Bayar & Perpanjang`,
        R;
    t[58] !== Ee || t[59] !== je || t[60] !== L || t[61] !== Me
        ? ((R = (0, o.jsxs)(i, {
              onClick: Ee,
              disabled: je,
              children: [L, Me],
          })),
          (t[58] = Ee),
          (t[59] = je),
          (t[60] = L),
          (t[61] = Me),
          (t[62] = R))
        : (R = t[62]);
    let z;
    t[63] !== M || t[64] !== I || t[65] !== R
        ? ((z = (0, o.jsxs)(`div`, {
              className: `mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-sidebar-border/70 pt-5 dark:border-sidebar-border`,
              children: [M, I, R],
          })),
          (t[63] = M),
          (t[64] = I),
          (t[65] = R),
          (t[66] = z))
        : (z = t[66]);
    let B;
    t[67] === c
        ? (B = t[68])
        : ((B =
              !c &&
              (0, o.jsx)(`p`, {
                  className: `mt-3 text-sm text-amber-700 dark:text-amber-400`,
                  children: `Gateway pembayaran belum dikonfigurasi. Hubungi dukungan untuk mengaktifkan pembayaran langganan.`,
              })),
          (t[67] = c),
          (t[68] = B));
    let V;
    t[69] !== E || t[70] !== z || t[71] !== B
        ? ((V = (0, o.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border`,
              children: [E, z, B],
          })),
          (t[69] = E),
          (t[70] = z),
          (t[71] = B),
          (t[72] = V))
        : (V = t[72]);
    let H;
    t[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, o.jsx)(`h2`, {
              className: `font-medium`,
              children: `Cara kerja langganan`,
          })),
          (t[73] = H))
        : (H = t[73]);
    let U;
    t[74] === s.trial_days
        ? (U = t[75])
        : ((U = (0, o.jsxs)(`li`, {
              children: [
                  `• Trial gratis `,
                  s.trial_days,
                  ` hari sejak toko dibuat.`,
              ],
          })),
          (t[74] = s.trial_days),
          (t[75] = U));
    let W;
    t[76] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, o.jsx)(`li`, {
              children: `• Setelah membayar, langganan aktif selama 1 bulan dan otomatis diperpanjang dari tanggal jatuh tempo jika masih aktif.`,
          })),
          (t[76] = W))
        : (W = t[76]);
    let G;
    t[77] === s.grace_days
        ? (G = t[78])
        : ((G = (0, o.jsxs)(`li`, {
              children: [
                  `• Jika lewat jatuh tempo, toko masih dapat diakses selama masa tenggang `,
                  s.grace_days,
                  ` hari.`,
              ],
          })),
          (t[77] = s.grace_days),
          (t[78] = G));
    let Ne;
    t[79] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ne = (0, o.jsx)(`li`, {
              children: `• Setelah masa tenggang habis, etalase dinonaktifkan sementara sampai diperpanjang.`,
          })),
          (t[79] = Ne))
        : (Ne = t[79]);
    let K;
    t[80] !== U || t[81] !== G
        ? ((K = (0, o.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 p-6 text-sm dark:border-sidebar-border`,
              children: [
                  H,
                  (0, o.jsxs)(`ul`, {
                      className: `mt-3 space-y-2 text-muted-foreground`,
                      children: [U, W, G, Ne],
                  }),
              ],
          })),
          (t[80] = U),
          (t[81] = G),
          (t[82] = K))
        : (K = t[82]);
    let q;
    t[83] !== V || t[84] !== K
        ? ((q = (0, o.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-[1.2fr_0.8fr]`,
              children: [V, K],
          })),
          (t[83] = V),
          (t[84] = K),
          (t[85] = q))
        : (q = t[85]);
    let Pe;
    t[86] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Pe = (0, o.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium`,
              children: [
                  (0, o.jsx)(ue, { className: `size-4` }),
                  ` Pembayaran Terakhir`,
              ],
          })),
          (t[86] = Pe))
        : (Pe = t[86]);
    let J;
    t[87] === n.slug
        ? (J = t[88])
        : ((J = he({ store: n.slug })), (t[87] = n.slug), (t[88] = J));
    let Y;
    t[89] === J
        ? (Y = t[90])
        : ((Y = (0, o.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3 border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border`,
              children: [
                  Pe,
                  (0, o.jsx)(i, {
                      asChild: !0,
                      size: `sm`,
                      variant: `outline`,
                      children: (0, o.jsx)(ee, {
                          href: J,
                          children: `Lihat Semua Riwayat`,
                      }),
                  }),
              ],
          })),
          (t[89] = J),
          (t[90] = Y));
    let X;
    t[91] === l
        ? (X = t[92])
        : ((X =
              l.length === 0
                  ? (0, o.jsx)(`p`, {
                        className: `px-5 py-10 text-center text-sm text-muted-foreground`,
                        children: `Belum ada transaksi pembayaran untuk toko ini.`,
                    })
                  : (0, o.jsx)(`div`, {
                        className: `overflow-x-auto`,
                        children: (0, o.jsxs)(`table`, {
                            className: `w-full text-sm`,
                            children: [
                                (0, o.jsx)(`thead`, {
                                    children: (0, o.jsxs)(`tr`, {
                                        className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                        children: [
                                            (0, o.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Invoice`,
                                            }),
                                            (0, o.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Nominal`,
                                            }),
                                            (0, o.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Status`,
                                            }),
                                            (0, o.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Dibuat`,
                                            }),
                                            (0, o.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Aksi`,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, o.jsx)(`tbody`, { children: l.map(be) }),
                            ],
                        }),
                    })),
          (t[91] = l),
          (t[92] = X));
    let Z;
    t[93] !== Y || t[94] !== X
        ? ((Z = (0, o.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
              children: [Y, X],
          })),
          (t[93] = Y),
          (t[94] = X),
          (t[95] = Z))
        : (Z = t[95]);
    let Q;
    t[96] !== y ||
    t[97] !== b ||
    t[98] !== q ||
    t[99] !== Z ||
    t[100] !== g ||
    t[101] !== _ ||
    t[102] !== v
        ? ((Q = (0, o.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [g, _, v, y, b, q, Z],
          })),
          (t[96] = y),
          (t[97] = b),
          (t[98] = q),
          (t[99] = Z),
          (t[100] = g),
          (t[101] = _),
          (t[102] = v),
          (t[103] = Q))
        : (Q = t[103]);
    let $;
    return (
        t[104] !== p || t[105] !== Q
            ? (($ = (0, o.jsxs)(o.Fragment, { children: [p, Q] })),
              (t[104] = p),
              (t[105] = Q),
              (t[106] = $))
            : ($ = t[106]),
        $
    );
}
function be(e) {
    return (0, o.jsxs)(
        `tr`,
        {
            className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
            children: [
                (0, o.jsx)(`td`, {
                    className: `px-4 py-3 font-mono text-xs font-medium`,
                    children: e.reference,
                }),
                (0, o.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap`,
                    children: me(e.amount),
                }),
                (0, o.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: (0, o.jsx)(`span`, {
                        className: `rounded-full px-2 py-0.5 text-xs font-medium ${s(e.status)}`,
                        children: e.status_label,
                    }),
                }),
                (0, o.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children: a(e.created_at),
                }),
                (0, o.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: e.invoice_url
                        ? (0, o.jsx)(i, {
                              asChild: !0,
                              size: `sm`,
                              variant: `outline`,
                              children: (0, o.jsx)(`a`, {
                                  href: e.invoice_url,
                                  target: `_blank`,
                                  rel: `noreferrer`,
                                  children: `Invoice`,
                              }),
                          })
                        : (0, o.jsx)(`span`, {
                              className: `text-xs text-muted-foreground`,
                              children: `-`,
                          }),
                }),
            ],
        },
        e.id,
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: ae() },
        { title: `Langganan`, href: `/stores` },
    ],
};
export { c as default };
