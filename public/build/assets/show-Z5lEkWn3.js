import { a as e, c as t, i as n, s as r } from './utils-CCYxXZOd.js';
import { t as ee } from './triangle-alert-JB6XAICE.js';
import {
    L as i,
    dt as a,
    it as o,
    m as s,
    mt as c,
    o as l,
    p as u,
    pt as d,
    st as f,
    y as te,
} from './app-Cgxzksv1.js';
import { t as ne } from './external-link-CePeib6-.js';
import { t as re } from './pencil-CgFk93d7.js';
import { t as p } from './button-BhvG6II_.js';
import { n as m, t as ie } from './format-BpDzvlgn.js';
import { r as h } from './billing-BX78FBHa.js';
var ae = e(),
    g = n();
function _(e) {
    let n = (0, ae.c)(134),
        { store: i, recentProducts: m } = e,
        _;
    n[0] === i.products_count
        ? (_ = n[1])
        : ((_ = { label: `Total Produk`, value: i.products_count, icon: a }),
          (n[0] = i.products_count),
          (n[1] = _));
    let v;
    n[2] === i.categories_count
        ? (v = n[3])
        : ((v = { label: `Kategori`, value: i.categories_count, icon: o }),
          (n[2] = i.categories_count),
          (n[3] = v));
    let ce =
            (i.new_orders_count ?? 0) > 0
                ? `Pesanan Baru (${i.new_orders_count})`
                : `Total Pesanan`,
        le = i.orders_count ?? 0,
        y;
    n[4] !== ce || n[5] !== le
        ? ((y = { label: ce, value: le, icon: f }),
          (n[4] = ce),
          (n[5] = le),
          (n[6] = y))
        : (y = n[6]);
    let ue;
    n[7] !== _ || n[8] !== v || n[9] !== y
        ? ((ue = [_, v, y]), (n[7] = _), (n[8] = v), (n[9] = y), (n[10] = ue))
        : (ue = n[10]);
    let de = ue,
        b;
    n[11] === i.name
        ? (b = n[12])
        : ((b = (0, g.jsx)(r, { title: i.name })),
          (n[11] = i.name),
          (n[12] = b));
    let x;
    n[13] === i.name
        ? (x = n[14])
        : ((x = (0, g.jsx)(`h1`, {
              className: `text-2xl font-semibold tracking-tight`,
              children: i.name,
          })),
          (n[13] = i.name),
          (n[14] = x));
    let fe = !i.is_active && ` · Nonaktif (tidak tampil publik)`,
        S;
    n[15] !== i.domain || n[16] !== fe
        ? ((S = (0, g.jsxs)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: [i.domain, fe],
          })),
          (n[15] = i.domain),
          (n[16] = fe),
          (n[17] = S))
        : (S = n[17]);
    let C;
    n[18] === i.description
        ? (C = n[19])
        : ((C =
              i.description &&
              (0, g.jsx)(`p`, {
                  className: `mt-2 max-w-xl text-sm`,
                  children: i.description,
              })),
          (n[18] = i.description),
          (n[19] = C));
    let w;
    n[20] !== i.address || n[21] !== i.phone
        ? ((w =
              (i.phone || i.address) &&
              (0, g.jsx)(`p`, {
                  className: `mt-1 text-sm text-muted-foreground`,
                  children: [i.phone, i.address].filter(Boolean).join(` · `),
              })),
          (n[20] = i.address),
          (n[21] = i.phone),
          (n[22] = w))
        : (w = n[22]);
    let T;
    n[23] !== S || n[24] !== C || n[25] !== w || n[26] !== x
        ? ((T = (0, g.jsxs)(`div`, { children: [x, S, C, w] })),
          (n[23] = S),
          (n[24] = C),
          (n[25] = w),
          (n[26] = x),
          (n[27] = T))
        : (T = n[27]);
    let E;
    n[28] === i.slug
        ? (E = n[29])
        : ((E = h({ store: i.slug })), (n[28] = i.slug), (n[29] = E));
    let pe;
    n[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((pe = (0, g.jsx)(c, { className: `size-4` })), (n[30] = pe))
        : (pe = n[30]);
    let D;
    n[31] === E
        ? (D = n[32])
        : ((D = (0, g.jsx)(p, {
              asChild: !0,
              variant: `outline`,
              children: (0, g.jsxs)(t, {
                  href: E,
                  children: [pe, ` Langganan`],
              }),
          })),
          (n[31] = E),
          (n[32] = D));
    let me = `https://${i.domain}`,
        O;
    n[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, g.jsx)(ne, { className: `size-4` })), (n[33] = O))
        : (O = n[33]);
    let k;
    n[34] === me
        ? (k = n[35])
        : ((k = (0, g.jsx)(p, {
              asChild: !0,
              variant: `outline`,
              children: (0, g.jsxs)(`a`, {
                  href: me,
                  target: `_blank`,
                  rel: `noreferrer`,
                  children: [O, ` Lihat Etalase`],
              }),
          })),
          (n[34] = me),
          (n[35] = k));
    let A;
    n[36] === i ? (A = n[37]) : ((A = l(i)), (n[36] = i), (n[37] = A));
    let he;
    n[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((he = (0, g.jsx)(re, { className: `size-4` })), (n[38] = he))
        : (he = n[38]);
    let j;
    n[39] === A
        ? (j = n[40])
        : ((j = (0, g.jsx)(p, {
              asChild: !0,
              variant: `outline`,
              children: (0, g.jsxs)(t, {
                  href: A,
                  children: [he, ` Edit Toko`],
              }),
          })),
          (n[39] = A),
          (n[40] = j));
    let M;
    n[41] !== D || n[42] !== k || n[43] !== j
        ? ((M = (0, g.jsxs)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [D, k, j],
          })),
          (n[41] = D),
          (n[42] = k),
          (n[43] = j),
          (n[44] = M))
        : (M = n[44]);
    let N;
    n[45] !== T || n[46] !== M
        ? ((N = (0, g.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [T, M],
          })),
          (n[45] = T),
          (n[46] = M),
          (n[47] = N))
        : (N = n[47]);
    let P;
    bb0: {
        let e = i.subscription_status ?? `trial`,
            r = i.subscription_status_label ?? e,
            a =
                e === `trial`
                    ? i.trial_ends_at
                    : e === `grace`
                      ? i.grace_ends_at
                      : i.subscription_ends_at;
        if (e === `suspended`) {
            let e;
            n[48] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, g.jsx)(ee, {
                      className: `mt-0.5 size-4 shrink-0`,
                  })),
                  (n[48] = e))
                : (e = n[48]);
            let a;
            n[49] === r
                ? (a = n[50])
                : ((a = (0, g.jsxs)(`span`, {
                      className: `flex items-start gap-2`,
                      children: [
                          e,
                          `Langganan `,
                          r,
                          `: toko sedang nonaktif. Perpanjang untuk mengaktifkan etalase kembali.`,
                      ],
                  })),
                  (n[49] = r),
                  (n[50] = a));
            let o;
            n[51] === i.slug
                ? (o = n[52])
                : ((o = h({ store: i.slug })), (n[51] = i.slug), (n[52] = o));
            let s;
            n[53] === o
                ? (s = n[54])
                : ((s = (0, g.jsx)(p, {
                      asChild: !0,
                      size: `sm`,
                      children: (0, g.jsx)(t, {
                          href: o,
                          children: `Perpanjang Sekarang`,
                      }),
                  })),
                  (n[53] = o),
                  (n[54] = s));
            let c;
            (n[55] !== a || n[56] !== s
                ? ((c = (0, g.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                      children: [a, s],
                  })),
                  (n[55] = a),
                  (n[56] = s),
                  (n[57] = c))
                : (c = n[57]),
                (P = c));
            break bb0;
        }
        if (e === `grace`) {
            let e;
            n[58] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, g.jsx)(ee, {
                      className: `mt-0.5 size-4 shrink-0`,
                  })),
                  (n[58] = e))
                : (e = n[58]);
            let o = a ?? null,
                s;
            n[59] === o ? (s = n[60]) : ((s = ie(o)), (n[59] = o), (n[60] = s));
            let c;
            n[61] !== r || n[62] !== s
                ? ((c = (0, g.jsxs)(`span`, {
                      className: `flex items-start gap-2`,
                      children: [
                          e,
                          `Langganan `,
                          r,
                          ` sampai `,
                          s,
                          `. Segera perpanjang agar toko tidak dinonaktifkan.`,
                      ],
                  })),
                  (n[61] = r),
                  (n[62] = s),
                  (n[63] = c))
                : (c = n[63]);
            let l;
            n[64] === i.slug
                ? (l = n[65])
                : ((l = h({ store: i.slug })), (n[64] = i.slug), (n[65] = l));
            let u;
            n[66] === l
                ? (u = n[67])
                : ((u = (0, g.jsx)(p, {
                      asChild: !0,
                      size: `sm`,
                      children: (0, g.jsx)(t, {
                          href: l,
                          children: `Perpanjang`,
                      }),
                  })),
                  (n[66] = l),
                  (n[67] = u));
            let d;
            (n[68] !== c || n[69] !== u
                ? ((d = (0, g.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300`,
                      children: [c, u],
                  })),
                  (n[68] = c),
                  (n[69] = u),
                  (n[70] = d))
                : (d = n[70]),
                (P = d));
            break bb0;
        }
        let o;
        n[71] === r
            ? (o = n[72])
            : ((o = (0, g.jsx)(`strong`, { children: r })),
              (n[71] = r),
              (n[72] = o));
        let s;
        n[73] !== a || n[74] !== e
            ? ((s =
                  a &&
                  (0, g.jsxs)(g.Fragment, {
                      children: [
                          ` `,
                          `·`,
                          ` `,
                          e === `trial` ? `Trial berakhir` : `Jatuh tempo`,
                          ` `,
                          ie(a ?? null),
                      ],
                  })),
              (n[73] = a),
              (n[74] = e),
              (n[75] = s))
            : (s = n[75]);
        let c;
        n[76] !== o || n[77] !== s
            ? ((c = (0, g.jsxs)(`span`, {
                  children: [`Status langganan: `, o, s],
              })),
              (n[76] = o),
              (n[77] = s),
              (n[78] = c))
            : (c = n[78]);
        let l;
        n[79] === i.slug
            ? (l = n[80])
            : ((l = h({ store: i.slug })), (n[79] = i.slug), (n[80] = l));
        let u = e === `trial` ? `Berlangganan` : `Perpanjang`,
            d;
        n[81] !== l || n[82] !== u
            ? ((d = (0, g.jsx)(p, {
                  asChild: !0,
                  size: `sm`,
                  variant: `outline`,
                  children: (0, g.jsx)(t, { href: l, children: u }),
              })),
              (n[81] = l),
              (n[82] = u),
              (n[83] = d))
            : (d = n[83]);
        let f;
        (n[84] !== c || n[85] !== d
            ? ((f = (0, g.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm dark:border-sidebar-border`,
                  children: [c, d],
              })),
              (n[84] = c),
              (n[85] = d),
              (n[86] = f))
            : (f = n[86]),
            (P = f));
    }
    let F;
    n[87] === de
        ? (F = n[88])
        : ((F = (0, g.jsx)(`div`, {
              className: `grid gap-4 sm:grid-cols-3`,
              children: de.map(se),
          })),
          (n[87] = de),
          (n[88] = F));
    let I;
    n[89] === i ? (I = n[90]) : ((I = u(i)), (n[89] = i), (n[90] = I));
    let L, R, z;
    n[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, g.jsx)(a, { className: `mb-3 size-6` })),
          (R = (0, g.jsx)(`h2`, {
              className: `font-medium group-hover:underline`,
              children: `Produk`,
          })),
          (z = (0, g.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Tambah, edit, dan atur stok serta harga produk.`,
          })),
          (n[91] = L),
          (n[92] = R),
          (n[93] = z))
        : ((L = n[91]), (R = n[92]), (z = n[93]));
    let B;
    n[94] === I
        ? (B = n[95])
        : ((B = (0, g.jsxs)(t, {
              href: I,
              className: `group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border`,
              children: [L, R, z],
          })),
          (n[94] = I),
          (n[95] = B));
    let V;
    n[96] === i ? (V = n[97]) : ((V = te(i)), (n[96] = i), (n[97] = V));
    let H, U, W;
    n[98] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, g.jsx)(o, { className: `mb-3 size-6` })),
          (U = (0, g.jsx)(`h2`, {
              className: `font-medium group-hover:underline`,
              children: `Kategori`,
          })),
          (W = (0, g.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Kelompokkan produk agar mudah dicari pembeli.`,
          })),
          (n[98] = H),
          (n[99] = U),
          (n[100] = W))
        : ((H = n[98]), (U = n[99]), (W = n[100]));
    let G;
    n[101] === V
        ? (G = n[102])
        : ((G = (0, g.jsxs)(t, {
              href: V,
              className: `group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border`,
              children: [H, U, W],
          })),
          (n[101] = V),
          (n[102] = G));
    let K;
    n[103] === i ? (K = n[104]) : ((K = s(i)), (n[103] = i), (n[104] = K));
    let ge, _e, ve;
    n[105] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ge = (0, g.jsx)(f, { className: `mb-3 size-6` })),
          (_e = (0, g.jsx)(`h2`, {
              className: `font-medium group-hover:underline`,
              children: `Pesanan`,
          })),
          (ve = (0, g.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Lihat pesanan masuk, bukti transfer, dan perbarui status pengiriman.`,
          })),
          (n[105] = ge),
          (n[106] = _e),
          (n[107] = ve))
        : ((ge = n[105]), (_e = n[106]), (ve = n[107]));
    let q;
    n[108] === K
        ? (q = n[109])
        : ((q = (0, g.jsxs)(t, {
              href: K,
              className: `group rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border`,
              children: [ge, _e, ve],
          })),
          (n[108] = K),
          (n[109] = q));
    let J;
    n[110] !== B || n[111] !== G || n[112] !== q
        ? ((J = (0, g.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-3`,
              children: [B, G, q],
          })),
          (n[110] = B),
          (n[111] = G),
          (n[112] = q),
          (n[113] = J))
        : (J = n[113]);
    let ye;
    n[114] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ye = (0, g.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium`,
              children: [
                  (0, g.jsx)(d, { className: `size-4` }),
                  ` Produk Terbaru`,
              ],
          })),
          (n[114] = ye))
        : (ye = n[114]);
    let Y;
    n[115] === i ? (Y = n[116]) : ((Y = u(i)), (n[115] = i), (n[116] = Y));
    let X;
    n[117] === Y
        ? (X = n[118])
        : ((X = (0, g.jsxs)(`div`, {
              className: `mb-3 flex items-center justify-between`,
              children: [
                  ye,
                  (0, g.jsx)(t, {
                      href: Y,
                      className: `text-sm text-muted-foreground hover:underline`,
                      children: `Lihat semua`,
                  }),
              ],
          })),
          (n[117] = Y),
          (n[118] = X));
    let Z;
    n[119] !== m || n[120] !== i
        ? ((Z =
              m.length === 0
                  ? (0, g.jsxs)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-10 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: [
                            `Belum ada produk.`,
                            ` `,
                            (0, g.jsx)(t, {
                                href: u(i),
                                className: `underline`,
                                children: `Tambah produk pertama`,
                            }),
                        ],
                    })
                  : (0, g.jsx)(`ul`, {
                        className: `divide-y rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                        children: m.map(oe),
                    })),
          (n[119] = m),
          (n[120] = i),
          (n[121] = Z))
        : (Z = n[121]);
    let Q;
    n[122] !== X || n[123] !== Z
        ? ((Q = (0, g.jsxs)(`section`, { children: [X, Z] })),
          (n[122] = X),
          (n[123] = Z),
          (n[124] = Q))
        : (Q = n[124]);
    let $;
    n[125] !== N || n[126] !== P || n[127] !== F || n[128] !== J || n[129] !== Q
        ? (($ = (0, g.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [N, P, F, J, Q],
          })),
          (n[125] = N),
          (n[126] = P),
          (n[127] = F),
          (n[128] = J),
          (n[129] = Q),
          (n[130] = $))
        : ($ = n[130]);
    let be;
    return (
        n[131] !== $ || n[132] !== b
            ? ((be = (0, g.jsxs)(g.Fragment, { children: [b, $] })),
              (n[131] = $),
              (n[132] = b),
              (n[133] = be))
            : (be = n[133]),
        be
    );
}
function oe(e) {
    return (0, g.jsxs)(
        `li`,
        {
            className: `flex items-center justify-between px-5 py-3`,
            children: [
                (0, g.jsxs)(`div`, {
                    children: [
                        (0, g.jsx)(`p`, {
                            className: `font-medium`,
                            children: e.name,
                        }),
                        (0, g.jsxs)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: [
                                e.category?.name ?? `Tanpa kategori`,
                                ` · Stok `,
                                e.stock,
                                ` ·`,
                                ` `,
                                e.is_active ? `Aktif` : `Nonaktif`,
                            ],
                        }),
                    ],
                }),
                (0, g.jsx)(`p`, {
                    className: `font-medium`,
                    children: m(e.price),
                }),
            ],
        },
        e.id,
    );
}
function se(e) {
    return (0, g.jsxs)(
        `div`,
        {
            className: `flex items-center gap-4 rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
            children: [
                (0, g.jsx)(e.icon, {
                    className: `size-8 text-muted-foreground`,
                }),
                (0, g.jsxs)(`div`, {
                    children: [
                        (0, g.jsx)(`p`, {
                            className: `text-2xl font-semibold`,
                            children: e.value,
                        }),
                        (0, g.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: e.label,
                        }),
                    ],
                }),
            ],
        },
        e.label,
    );
}
_.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: i() },
        { title: `Kelola Toko`, href: `/stores` },
    ],
};
export { _ as default };
