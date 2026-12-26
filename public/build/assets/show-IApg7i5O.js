import {
    a as e,
    c as t,
    f as n,
    i as r,
    o as ee,
    s as te,
} from './utils-CCYxXZOd.js';
import { L as i, gt as ne, m as re } from './app-Cgxzksv1.js';
import { t as ie } from './message-circle-YSPsdQXe.js';
import { t as ae } from './package-check-DF6l8KLk.js';
import { t as oe } from './upload-BEkukWUA.js';
import { n as a, t as o } from './wayfinder-Dp7PqxvV.js';
import { t as se } from './input-error-B63m2unB.js';
import { t as s } from './button-BhvG6II_.js';
import { t as ce } from './label-DzKR7gPV.js';
import { n as c, t as le } from './format-BpDzvlgn.js';
var ue = e(),
    l = (e, t) => ({ url: l.url(e, t), method: `get` });
((l.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/orders`,
}),
    (l.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            l.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (l.get = (e, t) => ({ url: l.url(e, t), method: `get` })),
    (l.head = (e, t) => ({ url: l.url(e, t), method: `head` })));
var u = (e, t) => ({ action: l.url(e, t), method: `get` });
((u.get = (e, t) => ({ action: l.url(e, t), method: `get` })),
    (u.head = (e, t) => ({
        action: l.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (l.form = u));
var d = (e, t) => ({ url: d.url(e, t), method: `get` });
((d.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/orders/{order}`,
}),
    (d.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], order: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            order: e.order,
        };
        return (
            d.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{order}`, n.order.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (d.get = (e, t) => ({ url: d.url(e, t), method: `get` })),
    (d.head = (e, t) => ({ url: d.url(e, t), method: `head` })));
var f = (e, t) => ({ action: d.url(e, t), method: `get` });
((f.get = (e, t) => ({ action: d.url(e, t), method: `get` })),
    (f.head = (e, t) => ({
        action: d.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (d.form = f));
var p = (e, t) => ({ url: p.url(e, t), method: `patch` });
((p.definition = {
    methods: [`patch`],
    url: `//bikintokoon.my.id/stores/{store}/orders/{order}/status`,
}),
    (p.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], order: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            order: e.order,
        };
        return (
            p.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{order}`, n.order.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (p.patch = (e, t) => ({ url: p.url(e, t), method: `patch` })));
var m = (e, t) => ({
    action: p.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((m.patch = (e, t) => ({
    action: p.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (p.form = m));
var de = { index: l, show: d, updateStatus: p },
    h = r(),
    fe = `border-input focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`;
function pe(e) {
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
function g(e) {
    let r = (0, ue.c)(110),
        { store: i, order: a, nextStatuses: o } = e,
        { flash: l } = n().props,
        u = `Pesanan ${a.code}`,
        d;
    r[0] === u
        ? (d = r[1])
        : ((d = (0, h.jsx)(te, { title: u })), (r[0] = u), (r[1] = d));
    let f;
    r[2] === i.slug
        ? (f = r[3])
        : ((f = re({ store: i.slug })), (r[2] = i.slug), (r[3] = f));
    let p;
    r[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, h.jsx)(ne, { className: `size-4` })), (r[4] = p))
        : (p = r[4]);
    let m;
    r[5] === f
        ? (m = r[6])
        : ((m = (0, h.jsx)(`div`, {
              children: (0, h.jsx)(s, {
                  asChild: !0,
                  variant: `ghost`,
                  size: `sm`,
                  children: (0, h.jsxs)(t, {
                      href: f,
                      children: [p, ` Kembali ke daftar pesanan`],
                  }),
              }),
          })),
          (r[5] = f),
          (r[6] = m));
    let g;
    r[7] === l
        ? (g = r[8])
        : ((g =
              l?.success &&
              (0, h.jsx)(`div`, {
                  className: `rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300`,
                  children: l.success,
              })),
          (r[7] = l),
          (r[8] = g));
    let _;
    r[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, h.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Kode pesanan`,
          })),
          (r[9] = _))
        : (_ = r[9]);
    let v;
    r[10] === a.code
        ? (v = r[11])
        : ((v = (0, h.jsx)(`h1`, {
              className: `font-mono text-2xl font-semibold tracking-tight`,
              children: a.code,
          })),
          (r[10] = a.code),
          (r[11] = v));
    let y;
    r[12] === a.created_at
        ? (y = r[13])
        : ((y = le(a.created_at)), (r[12] = a.created_at), (r[13] = y));
    let b;
    r[14] !== a.payment_method_label || r[15] !== y
        ? ((b = (0, h.jsxs)(`p`, {
              className: `mt-1 text-sm text-muted-foreground`,
              children: [`Dibuat `, y, ` • `, a.payment_method_label],
          })),
          (r[14] = a.payment_method_label),
          (r[15] = y),
          (r[16] = b))
        : (b = r[16]);
    let x;
    r[17] !== b || r[18] !== v
        ? ((x = (0, h.jsxs)(`div`, { children: [_, v, b] })),
          (r[17] = b),
          (r[18] = v),
          (r[19] = x))
        : (x = r[19]);
    let _e;
    r[20] === a.status
        ? (_e = r[21])
        : ((_e = pe(a.status)), (r[20] = a.status), (r[21] = _e));
    let ve = `rounded-full px-3 py-1 text-sm font-medium ${_e}`,
        S;
    r[22] !== a.status_label || r[23] !== ve
        ? ((S = (0, h.jsx)(`span`, {
              className: ve,
              children: a.status_label,
          })),
          (r[22] = a.status_label),
          (r[23] = ve),
          (r[24] = S))
        : (S = r[24]);
    let C;
    r[25] !== x || r[26] !== S
        ? ((C = (0, h.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [x, S],
          })),
          (r[25] = x),
          (r[26] = S),
          (r[27] = C))
        : (C = r[27]);
    let ye;
    r[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ye = (0, h.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium`,
              children: [
                  (0, h.jsx)(ae, { className: `size-4` }),
                  ` Produk pesanan`,
              ],
          })),
          (r[28] = ye))
        : (ye = r[28]);
    let w;
    r[29] === a.items
        ? (w = r[30])
        : ((w = a.items.map(ge)), (r[29] = a.items), (r[30] = w));
    let T;
    r[31] === w
        ? (T = r[32])
        : ((T = (0, h.jsx)(`ul`, {
              className: `mt-4 divide-y divide-sidebar-border/70 dark:divide-sidebar-border`,
              children: w,
          })),
          (r[31] = w),
          (r[32] = T));
    let be;
    r[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((be = (0, h.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Subtotal`,
          })),
          (r[33] = be))
        : (be = r[33]);
    let E;
    r[34] === a.subtotal
        ? (E = r[35])
        : ((E = c(a.subtotal)), (r[34] = a.subtotal), (r[35] = E));
    let D;
    r[36] === E
        ? (D = r[37])
        : ((D = (0, h.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [be, (0, h.jsx)(`dd`, { children: E })],
          })),
          (r[36] = E),
          (r[37] = D));
    let xe = a.shipping_method === `per_kg` ? `per kg` : `flat`,
        O;
    r[38] === xe
        ? (O = r[39])
        : ((O = (0, h.jsxs)(`dt`, {
              className: `text-muted-foreground`,
              children: [`Ongkir (`, xe, `)`],
          })),
          (r[38] = xe),
          (r[39] = O));
    let k;
    r[40] === a.shipping_cost
        ? (k = r[41])
        : ((k = c(a.shipping_cost)), (r[40] = a.shipping_cost), (r[41] = k));
    let A;
    r[42] === k
        ? (A = r[43])
        : ((A = (0, h.jsx)(`dd`, { children: k })), (r[42] = k), (r[43] = A));
    let j;
    r[44] !== O || r[45] !== A
        ? ((j = (0, h.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [O, A],
          })),
          (r[44] = O),
          (r[45] = A),
          (r[46] = j))
        : (j = r[46]);
    let M;
    r[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, h.jsx)(`dt`, { children: `Total` })), (r[47] = M))
        : (M = r[47]);
    let N;
    r[48] === a.total
        ? (N = r[49])
        : ((N = c(a.total)), (r[48] = a.total), (r[49] = N));
    let P;
    r[50] === N
        ? (P = r[51])
        : ((P = (0, h.jsxs)(`div`, {
              className: `flex justify-between gap-3 border-t border-sidebar-border/70 pt-2 text-base font-semibold dark:border-sidebar-border`,
              children: [M, (0, h.jsx)(`dd`, { children: N })],
          })),
          (r[50] = N),
          (r[51] = P));
    let F;
    r[52] !== D || r[53] !== j || r[54] !== P
        ? ((F = (0, h.jsxs)(`dl`, {
              className: `mt-2 space-y-2 border-t border-sidebar-border/70 pt-4 text-sm dark:border-sidebar-border`,
              children: [D, j, P],
          })),
          (r[52] = D),
          (r[53] = j),
          (r[54] = P),
          (r[55] = F))
        : (F = r[55]);
    let I;
    r[56] !== T || r[57] !== F
        ? ((I = (0, h.jsxs)(`section`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
              children: [ye, T, F],
          })),
          (r[56] = T),
          (r[57] = F),
          (r[58] = I))
        : (I = r[58]);
    let L;
    r[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, h.jsx)(`h2`, {
              className: `font-medium`,
              children: `Bukti transfer`,
          })),
          (r[59] = L))
        : (L = r[59]);
    let R;
    r[60] !== a.code ||
    r[61] !== a.has_proof ||
    r[62] !== a.payment_method ||
    r[63] !== a.proof_url
        ? ((R = (0, h.jsxs)(`section`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
              children: [
                  L,
                  a.payment_method === `manual_transfer`
                      ? a.has_proof && a.proof_url
                          ? (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(`a`, {
                                        href: a.proof_url,
                                        target: `_blank`,
                                        rel: `noreferrer`,
                                        className: `mt-3 block`,
                                        children: (0, h.jsx)(`img`, {
                                            src: a.proof_url,
                                            alt: `Bukti transfer ${a.code}`,
                                            className: `max-h-96 rounded-lg border border-sidebar-border/70 object-contain dark:border-sidebar-border`,
                                        }),
                                    }),
                                    (0, h.jsx)(s, {
                                        asChild: !0,
                                        variant: `outline`,
                                        size: `sm`,
                                        className: `mt-3`,
                                        children: (0, h.jsxs)(`a`, {
                                            href: a.proof_url,
                                            target: `_blank`,
                                            rel: `noreferrer`,
                                            children: [
                                                (0, h.jsx)(oe, {
                                                    className: `size-3.5`,
                                                }),
                                                ` Buka bukti ukuran penuh`,
                                            ],
                                        }),
                                    }),
                                ],
                            })
                          : (0, h.jsx)(`p`, {
                                className: `mt-2 text-sm text-muted-foreground`,
                                children: `Pembeli belum mengunggah bukti transfer.`,
                            })
                      : (0, h.jsx)(`p`, {
                            className: `mt-2 text-sm text-muted-foreground`,
                            children: `Pembeli memilih payment link; bukti transfer tidak diperlukan.`,
                        }),
              ],
          })),
          (r[60] = a.code),
          (r[61] = a.has_proof),
          (r[62] = a.payment_method),
          (r[63] = a.proof_url),
          (r[64] = R))
        : (R = r[64]);
    let z;
    r[65] !== I || r[66] !== R
        ? ((z = (0, h.jsxs)(`div`, {
              className: `space-y-6`,
              children: [I, R],
          })),
          (r[65] = I),
          (r[66] = R),
          (r[67] = z))
        : (z = r[67]);
    let B;
    r[68] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, h.jsx)(`h2`, {
              className: `font-medium`,
              children: `Data pembeli`,
          })),
          (r[68] = B))
        : (B = r[68]);
    let V;
    r[69] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (0, h.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Nama`,
          })),
          (r[69] = V))
        : (V = r[69]);
    let H;
    r[70] === a.buyer_name
        ? (H = r[71])
        : ((H = (0, h.jsxs)(`div`, {
              children: [V, (0, h.jsx)(`dd`, { children: a.buyer_name })],
          })),
          (r[70] = a.buyer_name),
          (r[71] = H));
    let U;
    r[72] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, h.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Nomor HP`,
          })),
          (r[72] = U))
        : (U = r[72]);
    let W;
    r[73] === a.buyer_phone
        ? (W = r[74])
        : ((W = (0, h.jsxs)(`div`, {
              children: [U, (0, h.jsx)(`dd`, { children: a.buyer_phone })],
          })),
          (r[73] = a.buyer_phone),
          (r[74] = W));
    let Se;
    r[75] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Se = (0, h.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Alamat`,
          })),
          (r[75] = Se))
        : (Se = r[75]);
    let G;
    r[76] === a.buyer_address
        ? (G = r[77])
        : ((G = (0, h.jsxs)(`div`, {
              children: [
                  Se,
                  (0, h.jsx)(`dd`, {
                      className: `whitespace-pre-line`,
                      children: a.buyer_address,
                  }),
              ],
          })),
          (r[76] = a.buyer_address),
          (r[77] = G));
    let K;
    r[78] === a.notes
        ? (K = r[79])
        : ((K =
              a.notes &&
              (0, h.jsxs)(`div`, {
                  children: [
                      (0, h.jsx)(`dt`, {
                          className: `text-muted-foreground`,
                          children: `Catatan`,
                      }),
                      (0, h.jsx)(`dd`, {
                          className: `whitespace-pre-line`,
                          children: a.notes,
                      }),
                  ],
              })),
          (r[78] = a.notes),
          (r[79] = K));
    let q;
    r[80] !== H || r[81] !== W || r[82] !== G || r[83] !== K
        ? ((q = (0, h.jsxs)(`dl`, {
              className: `mt-3 space-y-3`,
              children: [H, W, G, K],
          })),
          (r[80] = H),
          (r[81] = W),
          (r[82] = G),
          (r[83] = K),
          (r[84] = q))
        : (q = r[84]);
    let Ce;
    r[85] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ce = (0, h.jsx)(ie, { className: `size-4` })), (r[85] = Ce))
        : (Ce = r[85]);
    let J;
    r[86] === a.whatsapp_url
        ? (J = r[87])
        : ((J = (0, h.jsx)(s, {
              asChild: !0,
              variant: `outline`,
              size: `sm`,
              className: `mt-4 w-full`,
              children: (0, h.jsxs)(`a`, {
                  href: a.whatsapp_url,
                  target: `_blank`,
                  rel: `noreferrer`,
                  children: [Ce, ` Chat pembeli via WhatsApp`],
              }),
          })),
          (r[86] = a.whatsapp_url),
          (r[87] = J));
    let Y;
    r[88] !== q || r[89] !== J
        ? ((Y = (0, h.jsxs)(`section`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border`,
              children: [B, q, J],
          })),
          (r[88] = q),
          (r[89] = J),
          (r[90] = Y))
        : (Y = r[90]);
    let we;
    r[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = (0, h.jsx)(`h2`, {
              className: `font-medium`,
              children: `Ubah status`,
          })),
          (r[91] = we))
        : (we = r[91]);
    let X;
    r[92] !== o || r[93] !== a.code || r[94] !== i.slug
        ? ((X = (0, h.jsxs)(`section`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border`,
              children: [
                  we,
                  o.length === 0
                      ? (0, h.jsx)(`p`, {
                            className: `mt-2 text-sm text-muted-foreground`,
                            children: `Status pesanan ini sudah final dan tidak dapat diubah lagi.`,
                        })
                      : (0, h.jsx)(ee, {
                            ...de.updateStatus.form({
                                store: i.slug,
                                order: a.code,
                            }),
                            className: `mt-3 space-y-3`,
                            children: (e) => {
                                let { processing: t, errors: n } = e;
                                return (0, h.jsxs)(h.Fragment, {
                                    children: [
                                        (0, h.jsxs)(`div`, {
                                            className: `grid gap-2`,
                                            children: [
                                                (0, h.jsx)(ce, {
                                                    htmlFor: `status`,
                                                    children: `Status baru`,
                                                }),
                                                (0, h.jsx)(`select`, {
                                                    id: `status`,
                                                    name: `status`,
                                                    className: fe,
                                                    children: o.map(he),
                                                }),
                                                (0, h.jsx)(se, {
                                                    message: n.status,
                                                }),
                                            ],
                                        }),
                                        o.some(me) &&
                                            (0, h.jsx)(`p`, {
                                                className: `text-xs text-muted-foreground`,
                                                children: `Membatalkan pesanan akan mengembalikan stok produk.`,
                                            }),
                                        (0, h.jsx)(s, {
                                            type: `submit`,
                                            className: `w-full`,
                                            disabled: t,
                                            children: t
                                                ? `Menyimpan...`
                                                : `Simpan Status`,
                                        }),
                                    ],
                                });
                            },
                        }),
              ],
          })),
          (r[92] = o),
          (r[93] = a.code),
          (r[94] = i.slug),
          (r[95] = X))
        : (X = r[95]);
    let Z;
    r[96] !== Y || r[97] !== X
        ? ((Z = (0, h.jsxs)(`aside`, {
              className: `space-y-6`,
              children: [Y, X],
          })),
          (r[96] = Y),
          (r[97] = X),
          (r[98] = Z))
        : (Z = r[98]);
    let Q;
    r[99] !== z || r[100] !== Z
        ? ((Q = (0, h.jsxs)(`div`, {
              className: `grid gap-6 lg:grid-cols-[1fr_360px]`,
              children: [z, Z],
          })),
          (r[99] = z),
          (r[100] = Z),
          (r[101] = Q))
        : (Q = r[101]);
    let $;
    r[102] !== C || r[103] !== m || r[104] !== Q || r[105] !== g
        ? (($ = (0, h.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [m, g, C, Q],
          })),
          (r[102] = C),
          (r[103] = m),
          (r[104] = Q),
          (r[105] = g),
          (r[106] = $))
        : ($ = r[106]);
    let Te;
    return (
        r[107] !== d || r[108] !== $
            ? ((Te = (0, h.jsxs)(h.Fragment, { children: [d, $] })),
              (r[107] = d),
              (r[108] = $),
              (r[109] = Te))
            : (Te = r[109]),
        Te
    );
}
function me(e) {
    return e.value === `cancelled`;
}
function he(e) {
    return (0, h.jsx)(`option`, { value: e.value, children: e.label }, e.value);
}
function ge(e, t) {
    return (0, h.jsxs)(
        `li`,
        {
            className: `flex justify-between gap-3 py-3 text-sm`,
            children: [
                (0, h.jsxs)(`span`, {
                    children: [
                        e.product_name,
                        (0, h.jsxs)(`span`, {
                            className: `block text-xs text-muted-foreground`,
                            children: [e.quantity, ` × `, c(e.product_price)],
                        }),
                    ],
                }),
                (0, h.jsx)(`span`, {
                    className: `whitespace-nowrap font-medium`,
                    children: c(e.line_total),
                }),
            ],
        },
        t,
    );
}
g.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: i() },
        { title: `Pesanan`, href: `/stores` },
    ],
};
export { g as default };
