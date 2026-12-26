import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, c as n, h as r, i, m as a, s as o } from './utils-CCYxXZOd.js';
import { t as s } from './search-BRCU3NsC.js';
import { M as c, P as l, b as u, et as d, r as f } from './app-Cgxzksv1.js';
import { t as p } from './button-BhvG6II_.js';
import { t as m } from './format-BpDzvlgn.js';
var h = t(),
    g = e(a(), 1),
    _ = i(),
    v = [
        { value: ``, label: `Semua Status` },
        { value: `trial`, label: `Trial` },
        { value: `active`, label: `Aktif` },
        { value: `grace`, label: `Masa Tenggang` },
        { value: `suspended`, label: `Suspended` },
    ];
function y(e) {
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
function b(e) {
    let t = (0, h.c)(27),
        { tenants: n, filters: i } = e,
        [a, l] = (0, g.useState)(i.search),
        [u, m] = (0, g.useState)(i.status),
        y;
    t[0] !== a || t[1] !== u
        ? ((y = function (e) {
              (e.preventDefault(),
                  r.get(
                      c.url(),
                      {
                          ...(a.trim() === `` ? {} : { search: a.trim() }),
                          ...(u === `` ? {} : { status: u }),
                      },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = a),
          (t[1] = u),
          (t[2] = y))
        : (y = t[2]);
    let b = y,
        w;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, _.jsx)(o, { title: `Kelola Tenant` })), (t[3] = w))
        : (w = t[3]);
    let T;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, _.jsx)(f, {
              title: `Tenant`,
              description: `Daftar semua toko/tenant, status langganan, dan akses cepat ke detail tenant.`,
          })),
          (t[4] = T))
        : (T = t[4]);
    let E;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, _.jsx)(s, {
              className: `absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
          })),
          (t[5] = E))
        : (E = t[5]);
    let D;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (e) => l(e.target.value)), (t[6] = D))
        : (D = t[6]);
    let O;
    t[7] === a
        ? (O = t[8])
        : ((O = (0, _.jsxs)(`div`, {
              className: `relative min-w-64 flex-1`,
              children: [
                  E,
                  (0, _.jsx)(d, {
                      value: a,
                      onChange: D,
                      placeholder: `Cari nama toko, subdomain, atau email pemilik`,
                      className: `pl-9`,
                  }),
              ],
          })),
          (t[7] = a),
          (t[8] = O));
    let k;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (e) => m(e.target.value)), (t[9] = k))
        : (k = t[9]);
    let A;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = v.map(C)), (t[10] = A))
        : (A = t[10]);
    let j;
    t[11] === u
        ? (j = t[12])
        : ((j = (0, _.jsx)(`select`, {
              value: u,
              onChange: k,
              className: `border-input h-9 rounded-md border bg-transparent px-3 text-sm shadow-xs`,
              children: A,
          })),
          (t[11] = u),
          (t[12] = j));
    let M;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, _.jsx)(p, { type: `submit`, children: `Filter` })),
          (t[13] = M))
        : (M = t[13]);
    let N;
    t[14] !== b || t[15] !== O || t[16] !== j
        ? ((N = (0, _.jsxs)(`form`, {
              onSubmit: b,
              className: `flex flex-wrap items-center gap-2`,
              children: [O, j, M],
          })),
          (t[14] = b),
          (t[15] = O),
          (t[16] = j),
          (t[17] = N))
        : (N = t[17]);
    let P;
    t[18] === n.data
        ? (P = t[19])
        : ((P =
              n.data.length === 0
                  ? (0, _.jsx)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: `Tidak ada tenant yang cocok dengan filter.`,
                    })
                  : (0, _.jsx)(`div`, {
                        className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                        children: (0, _.jsxs)(`table`, {
                            className: `w-full text-sm`,
                            children: [
                                (0, _.jsx)(`thead`, {
                                    children: (0, _.jsxs)(`tr`, {
                                        className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                        children: [
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Toko`,
                                            }),
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Pemilik`,
                                            }),
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Status`,
                                            }),
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Berakhir`,
                                            }),
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Dibuat`,
                                            }),
                                            (0, _.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Aksi`,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, _.jsx)(`tbody`, {
                                    children: n.data.map(S),
                                }),
                            ],
                        }),
                    })),
          (t[18] = n.data),
          (t[19] = P));
    let F;
    t[20] !== n.last_page || t[21] !== n.links
        ? ((F =
              n.last_page > 1 &&
              (0, _.jsx)(`nav`, {
                  className: `flex flex-wrap gap-2`,
                  children: n.links.map(x),
              })),
          (t[20] = n.last_page),
          (t[21] = n.links),
          (t[22] = F))
        : (F = t[22]);
    let I;
    return (
        t[23] !== N || t[24] !== P || t[25] !== F
            ? ((I = (0, _.jsxs)(_.Fragment, {
                  children: [
                      w,
                      (0, _.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [T, N, P, F],
                      }),
                  ],
              })),
              (t[23] = N),
              (t[24] = P),
              (t[25] = F),
              (t[26] = I))
            : (I = t[26]),
        I
    );
}
function x(e, t) {
    return (0, _.jsx)(
        p,
        {
            asChild: !0,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            children: e.url
                ? (0, _.jsx)(n, {
                      href: e.url,
                      children: e.label.replace(/&[^;]+;/g, ``),
                  })
                : (0, _.jsx)(`span`, {
                      children: e.label.replace(/&[^;]+;/g, ``),
                  }),
        },
        t,
    );
}
function S(e) {
    return (0, _.jsxs)(
        `tr`,
        {
            className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
            children: [
                (0, _.jsxs)(`td`, {
                    className: `px-4 py-3`,
                    children: [
                        (0, _.jsx)(n, {
                            href: l({ store: e.slug }),
                            className: `font-medium hover:underline`,
                            children: e.name,
                        }),
                        (0, _.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.domain,
                        }),
                    ],
                }),
                (0, _.jsxs)(`td`, {
                    className: `px-4 py-3`,
                    children: [
                        (0, _.jsx)(`p`, { children: e.owner.name ?? `-` }),
                        (0, _.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.owner.email ?? `-`,
                        }),
                    ],
                }),
                (0, _.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: (0, _.jsx)(`span`, {
                        className: `rounded-full px-2 py-0.5 text-xs font-medium ${y(e.subscription_status)}`,
                        children: e.subscription_status_label,
                    }),
                }),
                (0, _.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children:
                        e.subscription_status === `trial`
                            ? m(e.trial_ends_at)
                            : e.subscription_status === `grace`
                              ? m(e.grace_ends_at)
                              : m(e.subscription_ends_at),
                }),
                (0, _.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children: m(e.created_at),
                }),
                (0, _.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: (0, _.jsx)(p, {
                        asChild: !0,
                        size: `sm`,
                        variant: `outline`,
                        children: (0, _.jsx)(n, {
                            href: l({ store: e.slug }),
                            children: `Detail`,
                        }),
                    }),
                }),
            ],
        },
        e.id,
    );
}
function C(e) {
    return (0, _.jsx)(`option`, { value: e.value, children: e.label }, e.value);
}
b.layout = {
    breadcrumbs: [
        { title: `Admin`, href: u() },
        { title: `Tenant`, href: c() },
    ],
};
export { b as default };
