import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import {
    a as t,
    c as ee,
    f as te,
    h as ne,
    i as n,
    m as re,
    s as ie,
} from './utils-CCYxXZOd.js';
import {
    A as ae,
    F as oe,
    M as se,
    N as ce,
    b as le,
    et as ue,
    gt as de,
    j as fe,
    r as pe,
} from './app-Cgxzksv1.js';
import { t as r } from './createLucideIcon-D7caUD82.js';
import { t as me } from './trash-2-9TSRqJVo.js';
import { t as he } from './input-error-B63m2unB.js';
import { t as ge } from './button-BhvG6II_.js';
import { t as _e } from './label-DzKR7gPV.js';
import { n as i, t as a } from './format-BpDzvlgn.js';
var ve = r(`CalendarPlus`, [
        [`path`, { d: `M8 2v4`, key: `1cmpym` }],
        [`path`, { d: `M16 2v4`, key: `4m81vk` }],
        [
            `path`,
            {
                d: `M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8`,
                key: `3spt84`,
            },
        ],
        [`path`, { d: `M3 10h18`, key: `8toen8` }],
        [`path`, { d: `M16 19h6`, key: `xwg31i` }],
        [`path`, { d: `M19 16v6`, key: `tddt3s` }],
    ]),
    ye = r(`CirclePlay`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`polygon`, { points: `10 8 16 12 10 16 10 8`, key: `1cimsy` }],
    ]),
    be = r(`ShieldAlert`, [
        [
            `path`,
            {
                d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
                key: `oel41y`,
            },
        ],
        [`path`, { d: `M12 8v4`, key: `1got3b` }],
        [`path`, { d: `M12 16h.01`, key: `1drbdi` }],
    ]),
    xe = t(),
    o = e(re(), 1),
    s = n();
function Se(e) {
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
var Ce = `border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px]`;
function c(e) {
    let t = (0, xe.c)(189),
        { tenant: n, payments: re, auditLogs: le } = e,
        { flash: r, errors: i } = te().props,
        [c, Ee] = (0, o.useState)(`30`),
        [l, De] = (0, o.useState)(``),
        [u, Oe] = (0, o.useState)(``),
        [d, ke] = (0, o.useState)(``),
        [f, Ae] = (0, o.useState)(``),
        [p, m] = (0, o.useState)(null),
        je;
    t[0] !== c || t[1] !== l || t[2] !== n.slug
        ? ((je = function (e) {
              (e.preventDefault(),
                  m(`extend`),
                  ne.post(
                      fe({ store: n.slug }).url,
                      { days: Number(c), note: l },
                      {
                          preserveScroll: !0,
                          onSuccess: () => {
                              (De(``), Ee(`30`));
                          },
                          onFinish: () => m(null),
                      },
                  ));
          }),
          (t[0] = c),
          (t[1] = l),
          (t[2] = n.slug),
          (t[3] = je))
        : (je = t[3]);
    let Me = je,
        Ne;
    t[4] !== u || t[5] !== n.slug
        ? ((Ne = function () {
              (m(`reactivate`),
                  ne.post(
                      ce({ store: n.slug }).url,
                      { note: u },
                      {
                          preserveScroll: !0,
                          onSuccess: () => Oe(``),
                          onFinish: () => m(null),
                      },
                  ));
          }),
          (t[4] = u),
          (t[5] = n.slug),
          (t[6] = Ne))
        : (Ne = t[6]);
    let Pe = Ne,
        Fe;
    t[7] !== d || t[8] !== n.slug
        ? ((Fe = function (e) {
              (e.preventDefault(),
                  m(`suspend`),
                  ne.post(
                      oe({ store: n.slug }).url,
                      { reason: d },
                      {
                          preserveScroll: !0,
                          onSuccess: () => ke(``),
                          onFinish: () => m(null),
                      },
                  ));
          }),
          (t[7] = d),
          (t[8] = n.slug),
          (t[9] = Fe))
        : (Fe = t[9]);
    let Ie = Fe,
        Le;
    t[10] !== f || t[11] !== n.slug
        ? ((Le = function (e) {
              (e.preventDefault(),
                  m(`delete`),
                  ne.delete(ae({ store: n.slug }).url, {
                      data: { confirmation: f },
                      preserveScroll: !0,
                      onFinish: () => m(null),
                  }));
          }),
          (t[10] = f),
          (t[11] = n.slug),
          (t[12] = Le))
        : (Le = t[12]);
    let Re = Le,
        ze = `Tenant ${n.name}`,
        h;
    t[13] === ze
        ? (h = t[14])
        : ((h = (0, s.jsx)(ie, { title: ze })), (t[13] = ze), (t[14] = h));
    let Be = `${n.domain} • Pemilik: ${n.owner?.name ?? `-`} (${n.owner?.email ?? `-`})`,
        g;
    t[15] !== Be || t[16] !== n.name
        ? ((g = (0, s.jsx)(pe, { title: n.name, description: Be })),
          (t[15] = Be),
          (t[16] = n.name),
          (t[17] = g))
        : (g = t[17]);
    let Ve;
    t[18] === n.subscription_status
        ? (Ve = t[19])
        : ((Ve = Se(n.subscription_status)),
          (t[18] = n.subscription_status),
          (t[19] = Ve));
    let He = `mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${Ve}`,
        _;
    t[20] !== He || t[21] !== n.subscription_status_label
        ? ((_ = (0, s.jsx)(`span`, {
              className: He,
              children: n.subscription_status_label,
          })),
          (t[20] = He),
          (t[21] = n.subscription_status_label),
          (t[22] = _))
        : (_ = t[22]);
    let v;
    t[23] !== _ || t[24] !== g
        ? ((v = (0, s.jsxs)(`div`, { children: [g, _] })),
          (t[23] = _),
          (t[24] = g),
          (t[25] = v))
        : (v = t[25]);
    let Ue;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ue = (0, s.jsx)(ge, {
              asChild: !0,
              variant: `outline`,
              children: (0, s.jsxs)(ee, {
                  href: se(),
                  children: [
                      (0, s.jsx)(de, { className: `size-4` }),
                      ` Kembali ke Tenant`,
                  ],
              }),
          })),
          (t[26] = Ue))
        : (Ue = t[26]);
    let y;
    t[27] === v
        ? (y = t[28])
        : ((y = (0, s.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [v, Ue],
          })),
          (t[27] = v),
          (t[28] = y));
    let b;
    t[29] === r
        ? (b = t[30])
        : ((b =
              r?.success &&
              (0, s.jsx)(`div`, {
                  className: `rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300`,
                  children: r.success,
              })),
          (t[29] = r),
          (t[30] = b));
    let x;
    t[31] === r
        ? (x = t[32])
        : ((x =
              r?.error &&
              (0, s.jsx)(`div`, {
                  className: `rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300`,
                  children: r.error,
              })),
          (t[31] = r),
          (t[32] = x));
    let We;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, s.jsx)(`h2`, {
              className: `font-medium`,
              children: `Informasi Tenant`,
          })),
          (t[33] = We))
        : (We = t[33]);
    let Ge;
    t[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ge = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Slug`,
          })),
          (t[34] = Ge))
        : (Ge = t[34]);
    let S;
    t[35] === n.slug
        ? (S = t[36])
        : ((S = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [
                  Ge,
                  (0, s.jsx)(`dd`, {
                      className: `font-mono text-xs`,
                      children: n.slug,
                  }),
              ],
          })),
          (t[35] = n.slug),
          (t[36] = S));
    let Ke;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ke = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Tenant ID`,
          })),
          (t[37] = Ke))
        : (Ke = t[37]);
    let qe = n.tenant_id ?? `-`,
        C;
    t[38] === qe
        ? (C = t[39])
        : ((C = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [
                  Ke,
                  (0, s.jsx)(`dd`, {
                      className: `font-mono text-xs`,
                      children: qe,
                  }),
              ],
          })),
          (t[38] = qe),
          (t[39] = C));
    let Je;
    t[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Je = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Provisioned`,
          })),
          (t[40] = Je))
        : (Je = t[40]);
    let Ye = n.is_provisioned ? `Ya` : `Belum`,
        w;
    t[41] === Ye
        ? (w = t[42])
        : ((w = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [Je, (0, s.jsx)(`dd`, { children: Ye })],
          })),
          (t[41] = Ye),
          (t[42] = w));
    let Xe;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Xe = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Dibuat`,
          })),
          (t[43] = Xe))
        : (Xe = t[43]);
    let T;
    t[44] === n.created_at
        ? (T = t[45])
        : ((T = a(n.created_at)), (t[44] = n.created_at), (t[45] = T));
    let E;
    t[46] === T
        ? (E = t[47])
        : ((E = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [Xe, (0, s.jsx)(`dd`, { children: T })],
          })),
          (t[46] = T),
          (t[47] = E));
    let Ze;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ze = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Telepon`,
          })),
          (t[48] = Ze))
        : (Ze = t[48]);
    let Qe = n.phone ?? `-`,
        D;
    t[49] === Qe
        ? (D = t[50])
        : ((D = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [Ze, (0, s.jsx)(`dd`, { children: Qe })],
          })),
          (t[49] = Qe),
          (t[50] = D));
    let $e;
    t[51] === Symbol.for(`react.memo_cache_sentinel`)
        ? (($e = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Alamat`,
          })),
          (t[51] = $e))
        : ($e = t[51]);
    let et = n.address ?? `-`,
        O;
    t[52] === et
        ? (O = t[53])
        : ((O = (0, s.jsxs)(`div`, {
              children: [$e, (0, s.jsx)(`dd`, { children: et })],
          })),
          (t[52] = et),
          (t[53] = O));
    let k;
    t[54] !== S ||
    t[55] !== C ||
    t[56] !== w ||
    t[57] !== E ||
    t[58] !== D ||
    t[59] !== O
        ? ((k = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border`,
              children: [
                  We,
                  (0, s.jsxs)(`dl`, {
                      className: `mt-3 space-y-2`,
                      children: [S, C, w, E, D, O],
                  }),
              ],
          })),
          (t[54] = S),
          (t[55] = C),
          (t[56] = w),
          (t[57] = E),
          (t[58] = D),
          (t[59] = O),
          (t[60] = k))
        : (k = t[60]);
    let tt;
    t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((tt = (0, s.jsx)(`h2`, {
              className: `font-medium`,
              children: `Masa Langganan`,
          })),
          (t[61] = tt))
        : (tt = t[61]);
    let nt;
    t[62] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((nt = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Trial berakhir`,
          })),
          (t[62] = nt))
        : (nt = t[62]);
    let A;
    t[63] === n.trial_ends_at
        ? (A = t[64])
        : ((A = a(n.trial_ends_at)), (t[63] = n.trial_ends_at), (t[64] = A));
    let j;
    t[65] === A
        ? (j = t[66])
        : ((j = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [nt, (0, s.jsx)(`dd`, { children: A })],
          })),
          (t[65] = A),
          (t[66] = j));
    let rt;
    t[67] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((rt = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Langganan berakhir`,
          })),
          (t[67] = rt))
        : (rt = t[67]);
    let M;
    t[68] === n.subscription_ends_at
        ? (M = t[69])
        : ((M = a(n.subscription_ends_at)),
          (t[68] = n.subscription_ends_at),
          (t[69] = M));
    let N;
    t[70] === M
        ? (N = t[71])
        : ((N = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [rt, (0, s.jsx)(`dd`, { children: M })],
          })),
          (t[70] = M),
          (t[71] = N));
    let it;
    t[72] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((it = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Masa tenggang`,
          })),
          (t[72] = it))
        : (it = t[72]);
    let P;
    t[73] === n.grace_ends_at
        ? (P = t[74])
        : ((P = a(n.grace_ends_at)), (t[73] = n.grace_ends_at), (t[74] = P));
    let F;
    t[75] === P
        ? (F = t[76])
        : ((F = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [it, (0, s.jsx)(`dd`, { children: P })],
          })),
          (t[75] = P),
          (t[76] = F));
    let at;
    t[77] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((at = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Suspend manual`,
          })),
          (t[77] = at))
        : (at = t[77]);
    let ot;
    t[78] === n.suspended_manually_at
        ? (ot = t[79])
        : ((ot = n.suspended_manually_at ? a(n.suspended_manually_at) : `-`),
          (t[78] = n.suspended_manually_at),
          (t[79] = ot));
    let I;
    t[80] === ot
        ? (I = t[81])
        : ((I = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [at, (0, s.jsx)(`dd`, { children: ot })],
          })),
          (t[80] = ot),
          (t[81] = I));
    let st;
    t[82] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((st = (0, s.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Verifikasi email`,
          })),
          (t[82] = st))
        : (st = t[82]);
    let ct = n.owner?.email ?? `-`,
        L;
    t[83] === ct
        ? (L = t[84])
        : ((L = (0, s.jsxs)(`div`, {
              className: `flex justify-between gap-3`,
              children: [st, (0, s.jsx)(`dd`, { children: ct })],
          })),
          (t[83] = ct),
          (t[84] = L));
    let R;
    t[85] !== j || t[86] !== N || t[87] !== F || t[88] !== I || t[89] !== L
        ? ((R = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border`,
              children: [
                  tt,
                  (0, s.jsxs)(`dl`, {
                      className: `mt-3 space-y-2`,
                      children: [j, N, F, I, L],
                  }),
              ],
          })),
          (t[85] = j),
          (t[86] = N),
          (t[87] = F),
          (t[88] = I),
          (t[89] = L),
          (t[90] = R))
        : (R = t[90]);
    let lt;
    t[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((lt = (0, s.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium`,
              children: [
                  (0, s.jsx)(ve, { className: `size-4` }),
                  ` Perpanjangan Manual`,
              ],
          })),
          (t[91] = lt))
        : (lt = t[91]);
    let ut;
    t[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ut = (0, s.jsx)(_e, {
              htmlFor: `extend-days`,
              children: `Jumlah hari`,
          })),
          (t[92] = ut))
        : (ut = t[92]);
    let dt;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((dt = (e) => Ee(e.target.value)), (t[93] = dt))
        : (dt = t[93]);
    let z;
    t[94] === c
        ? (z = t[95])
        : ((z = (0, s.jsx)(ue, {
              id: `extend-days`,
              type: `number`,
              min: 1,
              max: 365,
              value: c,
              onChange: dt,
              required: !0,
          })),
          (t[94] = c),
          (t[95] = z));
    let B;
    t[96] === i.days
        ? (B = t[97])
        : ((B = (0, s.jsx)(he, { message: i.days })),
          (t[96] = i.days),
          (t[97] = B));
    let V;
    t[98] !== z || t[99] !== B
        ? ((V = (0, s.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [ut, z, B],
          })),
          (t[98] = z),
          (t[99] = B),
          (t[100] = V))
        : (V = t[100]);
    let ft;
    t[101] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ft = (0, s.jsx)(_e, {
              htmlFor: `extend-note`,
              children: `Catatan (opsional)`,
          })),
          (t[101] = ft))
        : (ft = t[101]);
    let pt;
    t[102] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((pt = (e) => De(e.target.value)), (t[102] = pt))
        : (pt = t[102]);
    let H;
    t[103] === l
        ? (H = t[104])
        : ((H = (0, s.jsx)(`textarea`, {
              id: `extend-note`,
              rows: 2,
              className: Ce,
              value: l,
              onChange: pt,
          })),
          (t[103] = l),
          (t[104] = H));
    let U;
    t[105] === i.note
        ? (U = t[106])
        : ((U = (0, s.jsx)(he, { message: i.note })),
          (t[105] = i.note),
          (t[106] = U));
    let W;
    t[107] !== H || t[108] !== U
        ? ((W = (0, s.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [ft, H, U],
          })),
          (t[107] = H),
          (t[108] = U),
          (t[109] = W))
        : (W = t[109]);
    let mt = p !== null,
        ht = p === `extend` ? `Memproses...` : `Perpanjang Langganan`,
        G;
    t[110] !== mt || t[111] !== ht
        ? ((G = (0, s.jsx)(ge, {
              type: `submit`,
              size: `sm`,
              disabled: mt,
              children: ht,
          })),
          (t[110] = mt),
          (t[111] = ht),
          (t[112] = G))
        : (G = t[112]);
    let K;
    t[113] !== Me || t[114] !== V || t[115] !== W || t[116] !== G
        ? ((K = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border`,
              children: [
                  lt,
                  (0, s.jsxs)(`form`, {
                      onSubmit: Me,
                      className: `mt-3 space-y-3`,
                      children: [V, W, G],
                  }),
              ],
          })),
          (t[113] = Me),
          (t[114] = V),
          (t[115] = W),
          (t[116] = G),
          (t[117] = K))
        : (K = t[117]);
    let q;
    t[118] !== k || t[119] !== R || t[120] !== K
        ? ((q = (0, s.jsxs)(`div`, {
              className: `grid gap-4 lg:grid-cols-3`,
              children: [k, R, K],
          })),
          (t[118] = k),
          (t[119] = R),
          (t[120] = K),
          (t[121] = q))
        : (q = t[121]);
    let J;
    t[122] !== p ||
    t[123] !== u ||
    t[124] !== Pe ||
    t[125] !== n.subscription_status
        ? ((J =
              n.subscription_status === `suspended` &&
              (0, s.jsxs)(`div`, {
                  className: `rounded-xl border border-sidebar-border/70 p-5 text-sm dark:border-sidebar-border`,
                  children: [
                      (0, s.jsxs)(`h2`, {
                          className: `flex items-center gap-2 font-medium`,
                          children: [
                              (0, s.jsx)(ye, { className: `size-4` }),
                              ` Aktifkan Kembali`,
                          ],
                      }),
                      (0, s.jsx)(`p`, {
                          className: `mt-2 text-muted-foreground`,
                          children: `Mengaktifkan kembali tenant sesuai masa langganan/trial yang masih berlaku.`,
                      }),
                      (0, s.jsxs)(`div`, {
                          className: `mt-3 grid gap-2`,
                          children: [
                              (0, s.jsx)(_e, {
                                  htmlFor: `reactivate-note`,
                                  children: `Catatan (opsional)`,
                              }),
                              (0, s.jsx)(ue, {
                                  id: `reactivate-note`,
                                  value: u,
                                  onChange: (e) => Oe(e.target.value),
                              }),
                          ],
                      }),
                      (0, s.jsx)(ge, {
                          type: `button`,
                          size: `sm`,
                          className: `mt-3`,
                          onClick: Pe,
                          disabled: p !== null,
                          children:
                              p === `reactivate`
                                  ? `Memproses...`
                                  : `Aktifkan Kembali`,
                      }),
                  ],
              })),
          (t[122] = p),
          (t[123] = u),
          (t[124] = Pe),
          (t[125] = n.subscription_status),
          (t[126] = J))
        : (J = t[126]);
    let gt, _t;
    t[127] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((gt = (0, s.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium text-amber-800 dark:text-amber-300`,
              children: [
                  (0, s.jsx)(be, { className: `size-4` }),
                  ` Suspend Manual`,
              ],
          })),
          (_t = (0, s.jsx)(`p`, {
              className: `mt-2 text-muted-foreground`,
              children: `Etalase tenant langsung dinonaktifkan, data tetap tersimpan. Aksi ini memerlukan konfirmasi kata sandi admin.`,
          })),
          (t[127] = gt),
          (t[128] = _t))
        : ((gt = t[127]), (_t = t[128]));
    let vt;
    t[129] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((vt = (0, s.jsx)(_e, {
              htmlFor: `suspend-reason`,
              children: `Alasan penangguhan`,
          })),
          (t[129] = vt))
        : (vt = t[129]);
    let yt;
    t[130] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((yt = (e) => ke(e.target.value)), (t[130] = yt))
        : (yt = t[130]);
    let Y;
    t[131] === d
        ? (Y = t[132])
        : ((Y = (0, s.jsx)(`textarea`, {
              id: `suspend-reason`,
              rows: 2,
              className: Ce,
              value: d,
              onChange: yt,
              required: !0,
          })),
          (t[131] = d),
          (t[132] = Y));
    let X;
    t[133] === i.reason
        ? (X = t[134])
        : ((X = (0, s.jsx)(he, { message: i.reason })),
          (t[133] = i.reason),
          (t[134] = X));
    let Z;
    t[135] !== Y || t[136] !== X
        ? ((Z = (0, s.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [vt, Y, X],
          })),
          (t[135] = Y),
          (t[136] = X),
          (t[137] = Z))
        : (Z = t[137]);
    let bt = p !== null || n.subscription_status === `suspended`,
        xt = p === `suspend` ? `Memproses...` : `Suspend Tenant`,
        Q;
    t[138] !== bt || t[139] !== xt
        ? ((Q = (0, s.jsx)(ge, {
              type: `submit`,
              size: `sm`,
              variant: `destructive`,
              disabled: bt,
              children: xt,
          })),
          (t[138] = bt),
          (t[139] = xt),
          (t[140] = Q))
        : (Q = t[140]);
    let St;
    t[141] !== Ie || t[142] !== Z || t[143] !== Q
        ? ((St = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-amber-200 p-5 text-sm dark:border-amber-900`,
              children: [
                  gt,
                  _t,
                  (0, s.jsxs)(`form`, {
                      onSubmit: Ie,
                      className: `mt-3 space-y-3`,
                      children: [Z, Q],
                  }),
              ],
          })),
          (t[141] = Ie),
          (t[142] = Z),
          (t[143] = Q),
          (t[144] = St))
        : (St = t[144]);
    let Ct;
    t[145] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ct = (0, s.jsxs)(`h2`, {
              className: `flex items-center gap-2 font-medium text-red-800 dark:text-red-300`,
              children: [
                  (0, s.jsx)(me, { className: `size-4` }),
                  ` Hapus Tenant Permanen`,
              ],
          })),
          (t[145] = Ct))
        : (Ct = t[145]);
    let wt;
    t[146] === n.slug
        ? (wt = t[147])
        : ((wt = (0, s.jsxs)(`p`, {
              className: `mt-2 text-muted-foreground`,
              children: [
                  `Menghapus database tenant, file tenant, dan data toko. Tidak dapat dibatalkan. Ketik`,
                  ` `,
                  (0, s.jsx)(`span`, {
                      className: `font-mono font-semibold`,
                      children: n.slug,
                  }),
                  ` untuk konfirmasi. Memerlukan konfirmasi kata sandi admin.`,
              ],
          })),
          (t[146] = n.slug),
          (t[147] = wt));
    let Tt;
    t[148] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Tt = (0, s.jsx)(_e, {
              htmlFor: `delete-confirmation`,
              children: `Konfirmasi slug toko`,
          })),
          (t[148] = Tt))
        : (Tt = t[148]);
    let Et;
    t[149] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Et = (e) => Ae(e.target.value)), (t[149] = Et))
        : (Et = t[149]);
    let $;
    t[150] !== f || t[151] !== n.slug
        ? (($ = (0, s.jsx)(ue, {
              id: `delete-confirmation`,
              value: f,
              onChange: Et,
              placeholder: n.slug,
              required: !0,
          })),
          (t[150] = f),
          (t[151] = n.slug),
          (t[152] = $))
        : ($ = t[152]);
    let Dt;
    t[153] === i.confirmation
        ? (Dt = t[154])
        : ((Dt = (0, s.jsx)(he, { message: i.confirmation })),
          (t[153] = i.confirmation),
          (t[154] = Dt));
    let Ot;
    t[155] !== $ || t[156] !== Dt
        ? ((Ot = (0, s.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [Tt, $, Dt],
          })),
          (t[155] = $),
          (t[156] = Dt),
          (t[157] = Ot))
        : (Ot = t[157]);
    let kt = p !== null || f !== n.slug,
        At = p === `delete` ? `Memproses...` : `Hapus Permanen`,
        jt;
    t[158] !== kt || t[159] !== At
        ? ((jt = (0, s.jsx)(ge, {
              type: `submit`,
              size: `sm`,
              variant: `destructive`,
              disabled: kt,
              children: At,
          })),
          (t[158] = kt),
          (t[159] = At),
          (t[160] = jt))
        : (jt = t[160]);
    let Mt;
    t[161] !== Re || t[162] !== Ot || t[163] !== jt
        ? ((Mt = (0, s.jsxs)(`form`, {
              onSubmit: Re,
              className: `mt-3 space-y-3`,
              children: [Ot, jt],
          })),
          (t[161] = Re),
          (t[162] = Ot),
          (t[163] = jt),
          (t[164] = Mt))
        : (Mt = t[164]);
    let Nt;
    t[165] !== wt || t[166] !== Mt
        ? ((Nt = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-red-200 p-5 text-sm dark:border-red-900`,
              children: [Ct, wt, Mt],
          })),
          (t[165] = wt),
          (t[166] = Mt),
          (t[167] = Nt))
        : (Nt = t[167]);
    let Pt;
    t[168] !== J || t[169] !== St || t[170] !== Nt
        ? ((Pt = (0, s.jsxs)(`div`, {
              className: `grid gap-4 lg:grid-cols-3`,
              children: [J, St, Nt],
          })),
          (t[168] = J),
          (t[169] = St),
          (t[170] = Nt),
          (t[171] = Pt))
        : (Pt = t[171]);
    let Ft;
    t[172] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ft = (0, s.jsx)(`div`, {
              className: `border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border`,
              children: (0, s.jsx)(`h2`, {
                  className: `font-medium`,
                  children: `Riwayat Pembayaran`,
              }),
          })),
          (t[172] = Ft))
        : (Ft = t[172]);
    let It;
    t[173] === re
        ? (It = t[174])
        : ((It = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
              children: [
                  Ft,
                  re.length === 0
                      ? (0, s.jsx)(`p`, {
                            className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                            children: `Belum ada transaksi pembayaran.`,
                        })
                      : (0, s.jsx)(`div`, {
                            className: `overflow-x-auto`,
                            children: (0, s.jsxs)(`table`, {
                                className: `w-full text-sm`,
                                children: [
                                    (0, s.jsx)(`thead`, {
                                        children: (0, s.jsxs)(`tr`, {
                                            className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                            children: [
                                                (0, s.jsx)(`th`, {
                                                    className: `px-4 py-3 font-medium`,
                                                    children: `Invoice`,
                                                }),
                                                (0, s.jsx)(`th`, {
                                                    className: `px-4 py-3 font-medium`,
                                                    children: `Nominal`,
                                                }),
                                                (0, s.jsx)(`th`, {
                                                    className: `px-4 py-3 font-medium`,
                                                    children: `Status`,
                                                }),
                                                (0, s.jsx)(`th`, {
                                                    className: `px-4 py-3 font-medium`,
                                                    children: `Dibayar`,
                                                }),
                                                (0, s.jsx)(`th`, {
                                                    className: `px-4 py-3 font-medium`,
                                                    children: `Periode`,
                                                }),
                                            ],
                                        }),
                                    }),
                                    (0, s.jsx)(`tbody`, {
                                        children: re.map(Te),
                                    }),
                                ],
                            }),
                        }),
              ],
          })),
          (t[173] = re),
          (t[174] = It));
    let Lt;
    t[175] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Lt = (0, s.jsx)(`div`, {
              className: `border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border`,
              children: (0, s.jsx)(`h2`, {
                  className: `font-medium`,
                  children: `Audit Log Tenant`,
              }),
          })),
          (t[175] = Lt))
        : (Lt = t[175]);
    let Rt;
    t[176] === le
        ? (Rt = t[177])
        : ((Rt = (0, s.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
              children: [
                  Lt,
                  le.length === 0
                      ? (0, s.jsx)(`p`, {
                            className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                            children: `Belum ada aksi admin untuk tenant ini.`,
                        })
                      : (0, s.jsx)(`ul`, {
                            className: `divide-y divide-sidebar-border/50 dark:divide-sidebar-border/50`,
                            children: le.map(we),
                        }),
              ],
          })),
          (t[176] = le),
          (t[177] = Rt));
    let zt;
    t[178] !== y ||
    t[179] !== b ||
    t[180] !== x ||
    t[181] !== q ||
    t[182] !== Pt ||
    t[183] !== It ||
    t[184] !== Rt
        ? ((zt = (0, s.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [y, b, x, q, Pt, It, Rt],
          })),
          (t[178] = y),
          (t[179] = b),
          (t[180] = x),
          (t[181] = q),
          (t[182] = Pt),
          (t[183] = It),
          (t[184] = Rt),
          (t[185] = zt))
        : (zt = t[185]);
    let Bt;
    return (
        t[186] !== h || t[187] !== zt
            ? ((Bt = (0, s.jsxs)(s.Fragment, { children: [h, zt] })),
              (t[186] = h),
              (t[187] = zt),
              (t[188] = Bt))
            : (Bt = t[188]),
        Bt
    );
}
function we(e) {
    return (0, s.jsxs)(
        `li`,
        {
            className: `px-5 py-3 text-sm`,
            children: [
                (0, s.jsx)(`p`, {
                    className: `font-medium`,
                    children: e.description ?? e.action,
                }),
                (0, s.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [
                        e.actor_email ?? `Sistem`,
                        ` • `,
                        a(e.created_at),
                        ` •`,
                        ` `,
                        e.ip_address ?? `-`,
                    ],
                }),
            ],
        },
        e.id,
    );
}
function Te(e) {
    return (0, s.jsxs)(
        `tr`,
        {
            className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
            children: [
                (0, s.jsx)(`td`, {
                    className: `px-4 py-3 font-mono text-xs`,
                    children: e.reference,
                }),
                (0, s.jsxs)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap`,
                    children: [
                        i(e.amount),
                        e.discount_amount > 0 &&
                            (0, s.jsxs)(`span`, {
                                className: `block text-xs text-muted-foreground`,
                                children: [
                                    `Diskon `,
                                    i(e.discount_amount),
                                    e.promo_code ? ` (${e.promo_code})` : ``,
                                ],
                            }),
                    ],
                }),
                (0, s.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: e.status_label,
                }),
                (0, s.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children: a(e.paid_at),
                }),
                (0, s.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children:
                        e.period_start && e.period_end
                            ? `${a(e.period_start)} - ${a(e.period_end)}`
                            : `-`,
                }),
            ],
        },
        e.id,
    );
}
c.layout = {
    breadcrumbs: [
        { title: `Admin`, href: le() },
        { title: `Tenant`, href: se() },
        { title: `Detail`, href: se() },
    ],
};
export { c as default };
