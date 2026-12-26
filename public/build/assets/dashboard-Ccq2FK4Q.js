import { a as e, c as t, i as n, s as r } from './utils-CCYxXZOd.js';
import {
    D as i,
    M as a,
    P as o,
    S as s,
    T as c,
    _t as l,
    b as u,
    lt as d,
    nt as f,
    ot as ee,
    r as p,
    rt as te,
} from './app-Cgxzksv1.js';
import { t as ne } from './triangle-alert-JB6XAICE.js';
import { t as m } from './createLucideIcon-D7caUD82.js';
import { t as h } from './button-BhvG6II_.js';
import { n as g, t as _ } from './format-BpDzvlgn.js';
var re = m(`CircleDollarSign`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [
            `path`,
            { d: `M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8`, key: `1h4pet` },
        ],
        [`path`, { d: `M12 18V6`, key: `zqpxq5` }],
    ]),
    ie = m(`TrendingUp`, [
        [`polyline`, { points: `22 7 13.5 15.5 8.5 10.5 2 17`, key: `126l90` }],
        [`polyline`, { points: `16 7 22 7 22 13`, key: `kwv8wd` }],
    ]),
    v = e(),
    y = n();
function b(e) {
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
function x(e) {
    let t = (0, v.c)(15),
        { label: n, value: r, hint: i, icon: a } = e,
        o;
    t[0] === n
        ? (o = t[1])
        : ((o = (0, y.jsx)(`p`, {
              className: `text-xs font-medium tracking-wide text-muted-foreground uppercase`,
              children: n,
          })),
          (t[0] = n),
          (t[1] = o));
    let s;
    t[2] === r
        ? (s = t[3])
        : ((s = (0, y.jsx)(`p`, {
              className: `mt-2 font-display text-2xl font-bold`,
              children: r,
          })),
          (t[2] = r),
          (t[3] = s));
    let c;
    t[4] === i
        ? (c = t[5])
        : ((c =
              i &&
              (0, y.jsx)(`p`, {
                  className: `mt-1 text-xs text-muted-foreground`,
                  children: i,
              })),
          (t[4] = i),
          (t[5] = c));
    let l;
    t[6] !== o || t[7] !== s || t[8] !== c
        ? ((l = (0, y.jsxs)(`div`, { children: [o, s, c] })),
          (t[6] = o),
          (t[7] = s),
          (t[8] = c),
          (t[9] = l))
        : (l = t[9]);
    let u;
    t[10] === a
        ? (u = t[11])
        : ((u = (0, y.jsx)(a, { className: `size-5 text-muted-foreground` })),
          (t[10] = a),
          (t[11] = u));
    let d;
    return (
        t[12] !== l || t[13] !== u
            ? ((d = (0, y.jsx)(`div`, {
                  className: `rounded-xl border border-sidebar-border/70 bg-card p-5 dark:border-sidebar-border`,
                  children: (0, y.jsxs)(`div`, {
                      className: `flex items-start justify-between gap-3`,
                      children: [l, u],
                  }),
              })),
              (t[12] = l),
              (t[13] = u),
              (t[14] = d))
            : (d = t[14]),
        d
    );
}
function S(e) {
    let n = (0, v.c)(53),
        { metrics: o, recentTenants: u, recentAuditLogs: m } = e,
        _;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, y.jsx)(r, { title: `Ringkasan Admin` })), (n[0] = _))
        : (_ = n[0]);
    let b;
    n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, y.jsx)(p, {
              title: `Ringkasan Platform`,
              description: `Metrik pertumbuhan tenant, pendapatan langganan, dan aktivitas admin terbaru.`,
          })),
          (n[1] = b))
        : (b = n[1]);
    let S;
    n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, y.jsx)(h, {
              asChild: !0,
              variant: `outline`,
              children: (0, y.jsxs)(t, {
                  href: a(),
                  children: [
                      (0, y.jsx)(f, { className: `size-4` }),
                      ` Kelola Tenant`,
                  ],
              }),
          })),
          (n[2] = S))
        : (S = n[2]);
    let C;
    n[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, y.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [
                  b,
                  (0, y.jsxs)(`div`, {
                      className: `flex flex-wrap gap-2`,
                      children: [
                          S,
                          (0, y.jsx)(h, {
                              asChild: !0,
                              variant: `outline`,
                              children: (0, y.jsxs)(t, {
                                  href: s(),
                                  children: [
                                      (0, y.jsx)(l, { className: `size-4` }),
                                      ` Operasional`,
                                  ],
                              }),
                          }),
                      ],
                  }),
              ],
          })),
          (n[3] = C))
        : (C = n[3]);
    let w = `${o.new_tenants_30_days} baru dalam 30 hari`,
        T;
    n[4] !== o.tenants_total || n[5] !== w
        ? ((T = (0, y.jsx)(x, {
              label: `Total Tenant`,
              value: o.tenants_total,
              hint: w,
              icon: ee,
          })),
          (n[4] = o.tenants_total),
          (n[5] = w),
          (n[6] = T))
        : (T = n[6]);
    let E = `Pendapatan ${o.month_label}`,
        D;
    n[7] === o.revenue_this_month
        ? (D = n[8])
        : ((D = g(o.revenue_this_month)),
          (n[7] = o.revenue_this_month),
          (n[8] = D));
    let se = o.paid_transactions_this_month,
        O;
    n[9] === o.revenue_last_month
        ? (O = n[10])
        : ((O = g(o.revenue_last_month)),
          (n[9] = o.revenue_last_month),
          (n[10] = O));
    let k = `${se} transaksi lunas • bulan lalu ${O}`,
        A;
    n[11] !== k || n[12] !== E || n[13] !== D
        ? ((A = (0, y.jsx)(x, { label: E, value: D, hint: k, icon: re })),
          (n[11] = k),
          (n[12] = E),
          (n[13] = D),
          (n[14] = A))
        : (A = n[14]);
    let j = `${o.trial_count} trial • ${o.grace_count} masa tenggang`,
        M;
    n[15] !== o.active_count || n[16] !== j
        ? ((M = (0, y.jsx)(x, {
              label: `Tenant Aktif`,
              value: o.active_count,
              hint: j,
              icon: ie,
          })),
          (n[15] = o.active_count),
          (n[16] = j),
          (n[17] = M))
        : (M = n[17]);
    let N = `${o.users_total} total akun pengguna`,
        P;
    n[18] !== o.suspended_count || n[19] !== N
        ? ((P = (0, y.jsx)(x, {
              label: `Tenant Suspended`,
              value: o.suspended_count,
              hint: N,
              icon: ne,
          })),
          (n[18] = o.suspended_count),
          (n[19] = N),
          (n[20] = P))
        : (P = n[20]);
    let F;
    n[21] !== A || n[22] !== M || n[23] !== P || n[24] !== T
        ? ((F = (0, y.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`,
              children: [T, A, M, P],
          })),
          (n[21] = A),
          (n[22] = M),
          (n[23] = P),
          (n[24] = T),
          (n[25] = F))
        : (F = n[25]);
    let I;
    n[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = a()), (n[26] = I))
        : (I = n[26]);
    let L;
    n[27] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, y.jsxs)(t, {
              href: I,
              className: `flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border`,
              children: [
                  (0, y.jsx)(f, { className: `size-4` }),
                  ` Tenant & Langganan`,
              ],
          })),
          (n[27] = L))
        : (L = n[27]);
    let R;
    n[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = i()), (n[28] = R))
        : (R = n[28]);
    let z;
    n[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, y.jsx)(te, { className: `size-4` })), (n[29] = z))
        : (z = n[29]);
    let B;
    n[30] === o.active_promo_codes
        ? (B = n[31])
        : ((B = (0, y.jsxs)(t, {
              href: R,
              className: `flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border`,
              children: [z, ` Kode Promo (`, o.active_promo_codes, ` aktif)`],
          })),
          (n[30] = o.active_promo_codes),
          (n[31] = B));
    let V;
    n[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = c()), (n[32] = V))
        : (V = n[32]);
    let H;
    n[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, y.jsxs)(t, {
              href: V,
              className: `flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border`,
              children: [
                  (0, y.jsx)(d, { className: `size-4` }),
                  ` Audit Log Admin`,
              ],
          })),
          (n[33] = H))
        : (H = n[33]);
    let U;
    n[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = s()), (n[34] = U))
        : (U = n[34]);
    let W;
    n[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, y.jsxs)(t, {
              href: U,
              className: `flex items-center gap-3 rounded-xl border border-sidebar-border/70 px-4 py-3 text-sm font-medium transition hover:bg-accent dark:border-sidebar-border`,
              children: [
                  (0, y.jsx)(l, { className: `size-4` }),
                  ` Backup & Monitoring`,
              ],
          })),
          (n[35] = W))
        : (W = n[35]);
    let G;
    n[36] === B
        ? (G = n[37])
        : ((G = (0, y.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
              children: [L, B, H, W],
          })),
          (n[36] = B),
          (n[37] = G));
    let K;
    n[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, y.jsx)(`h2`, {
              className: `font-medium`,
              children: `Tenant Terbaru`,
          })),
          (n[38] = K))
        : (K = n[38]);
    let q;
    n[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((q = (0, y.jsxs)(`div`, {
              className: `flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border`,
              children: [
                  K,
                  (0, y.jsx)(h, {
                      asChild: !0,
                      size: `sm`,
                      variant: `outline`,
                      children: (0, y.jsx)(t, {
                          href: a(),
                          children: `Lihat Semua`,
                      }),
                  }),
              ],
          })),
          (n[39] = q))
        : (q = n[39]);
    let J;
    n[40] === u
        ? (J = n[41])
        : ((J = (0, y.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
              children: [
                  q,
                  u.length === 0
                      ? (0, y.jsx)(`p`, {
                            className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                            children: `Belum ada tenant.`,
                        })
                      : (0, y.jsx)(`ul`, {
                            className: `divide-y divide-sidebar-border/50 dark:divide-sidebar-border/50`,
                            children: u.map(oe),
                        }),
              ],
          })),
          (n[40] = u),
          (n[41] = J));
    let Y;
    n[42] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, y.jsx)(`h2`, {
              className: `font-medium`,
              children: `Aktivitas Admin Terbaru`,
          })),
          (n[42] = Y))
        : (Y = n[42]);
    let X;
    n[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, y.jsxs)(`div`, {
              className: `flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4 dark:border-sidebar-border`,
              children: [
                  Y,
                  (0, y.jsx)(h, {
                      asChild: !0,
                      size: `sm`,
                      variant: `outline`,
                      children: (0, y.jsx)(t, {
                          href: c(),
                          children: `Lihat Semua`,
                      }),
                  }),
              ],
          })),
          (n[43] = X))
        : (X = n[43]);
    let Z;
    n[44] === m
        ? (Z = n[45])
        : ((Z = (0, y.jsxs)(`div`, {
              className: `rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
              children: [
                  X,
                  m.length === 0
                      ? (0, y.jsx)(`p`, {
                            className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                            children: `Belum ada aktivitas admin tercatat.`,
                        })
                      : (0, y.jsx)(`ul`, {
                            className: `divide-y divide-sidebar-border/50 dark:divide-sidebar-border/50`,
                            children: m.map(ae),
                        }),
              ],
          })),
          (n[44] = m),
          (n[45] = Z));
    let Q;
    n[46] !== J || n[47] !== Z
        ? ((Q = (0, y.jsxs)(`div`, {
              className: `grid gap-4 lg:grid-cols-2`,
              children: [J, Z],
          })),
          (n[46] = J),
          (n[47] = Z),
          (n[48] = Q))
        : (Q = n[48]);
    let $;
    return (
        n[49] !== F || n[50] !== G || n[51] !== Q
            ? (($ = (0, y.jsxs)(y.Fragment, {
                  children: [
                      _,
                      (0, y.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [C, F, G, Q],
                      }),
                  ],
              })),
              (n[49] = F),
              (n[50] = G),
              (n[51] = Q),
              (n[52] = $))
            : ($ = n[52]),
        $
    );
}
function ae(e) {
    return (0, y.jsxs)(
        `li`,
        {
            className: `px-5 py-3`,
            children: [
                (0, y.jsx)(`p`, {
                    className: `text-sm font-medium`,
                    children: e.description ?? e.action,
                }),
                (0, y.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [
                        e.actor_email ?? `Sistem`,
                        ` • `,
                        _(e.created_at),
                    ],
                }),
            ],
        },
        e.id,
    );
}
function oe(e) {
    return (0, y.jsxs)(
        `li`,
        {
            className: `flex items-center justify-between gap-3 px-5 py-3`,
            children: [
                (0, y.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                        (0, y.jsx)(t, {
                            href: o({ store: e.slug }),
                            className: `font-medium hover:underline`,
                            children: e.name,
                        }),
                        (0, y.jsxs)(`p`, {
                            className: `truncate text-xs text-muted-foreground`,
                            children: [
                                e.domain,
                                e.owner_email ? ` • ${e.owner_email}` : ``,
                            ],
                        }),
                    ],
                }),
                (0, y.jsxs)(`div`, {
                    className: `flex flex-col items-end gap-1`,
                    children: [
                        (0, y.jsx)(`span`, {
                            className: `rounded-full px-2 py-0.5 text-xs font-medium ${b(e.subscription_status)}`,
                            children: e.subscription_status_label,
                        }),
                        (0, y.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: _(e.created_at),
                        }),
                    ],
                }),
            ],
        },
        e.id,
    );
}
S.layout = {
    breadcrumbs: [
        { title: `Admin`, href: u() },
        { title: `Ringkasan`, href: u() },
    ],
};
export { S as default };
