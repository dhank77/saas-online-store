import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, h as n, i as r, m as i, s as a } from './utils-CCYxXZOd.js';
import { t as o } from './search-BRCU3NsC.js';
import { T as s, b as c, et as l, r as u } from './app-Cgxzksv1.js';
import { t as d } from './button-BhvG6II_.js';
import { t as f } from './format-BpDzvlgn.js';
var p = t(),
    m = e(i(), 1),
    h = r();
function g(e) {
    let t = (0, p.c)(30),
        { logs: r, filters: i, actions: c } = e,
        [f, g] = (0, m.useState)(i.search),
        [b, x] = (0, m.useState)(i.action),
        S;
    t[0] !== b || t[1] !== f
        ? ((S = function (e) {
              (e.preventDefault(),
                  n.get(
                      s.url(),
                      {
                          ...(f.trim() === `` ? {} : { search: f.trim() }),
                          ...(b === `` ? {} : { action: b }),
                      },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = b),
          (t[1] = f),
          (t[2] = S))
        : (S = t[2]);
    let C = S,
        w;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, h.jsx)(a, { title: `Audit Log Admin` })), (t[3] = w))
        : (w = t[3]);
    let T;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, h.jsx)(u, {
              title: `Audit Log Admin`,
              description: `Jejak audit semua aksi admin: siapa, kapan, tenant mana, dan detail perubahannya.`,
          })),
          (t[4] = T))
        : (T = t[4]);
    let E;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, h.jsx)(o, {
              className: `absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground`,
          })),
          (t[5] = E))
        : (E = t[5]);
    let D;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (e) => g(e.target.value)), (t[6] = D))
        : (D = t[6]);
    let O;
    t[7] === f
        ? (O = t[8])
        : ((O = (0, h.jsxs)(`div`, {
              className: `relative min-w-64 flex-1`,
              children: [
                  E,
                  (0, h.jsx)(l, {
                      value: f,
                      onChange: D,
                      placeholder: `Cari aktor, aksi, atau deskripsi`,
                      className: `pl-9`,
                  }),
              ],
          })),
          (t[7] = f),
          (t[8] = O));
    let k;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (e) => x(e.target.value)), (t[9] = k))
        : (k = t[9]);
    let A;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, h.jsx)(`option`, { value: ``, children: `Semua Aksi` })),
          (t[10] = A))
        : (A = t[10]);
    let j;
    t[11] === c ? (j = t[12]) : ((j = c.map(y)), (t[11] = c), (t[12] = j));
    let M;
    t[13] !== b || t[14] !== j
        ? ((M = (0, h.jsxs)(`select`, {
              value: b,
              onChange: k,
              className: `border-input h-9 rounded-md border bg-transparent px-3 text-sm shadow-xs`,
              children: [A, j],
          })),
          (t[13] = b),
          (t[14] = j),
          (t[15] = M))
        : (M = t[15]);
    let N;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, h.jsx)(d, { type: `submit`, children: `Filter` })),
          (t[16] = N))
        : (N = t[16]);
    let P;
    t[17] !== C || t[18] !== M || t[19] !== O
        ? ((P = (0, h.jsxs)(`form`, {
              onSubmit: C,
              className: `flex flex-wrap items-center gap-2`,
              children: [O, M, N],
          })),
          (t[17] = C),
          (t[18] = M),
          (t[19] = O),
          (t[20] = P))
        : (P = t[20]);
    let F;
    t[21] === r.data
        ? (F = t[22])
        : ((F =
              r.data.length === 0
                  ? (0, h.jsx)(`p`, {
                        className: `rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: `Belum ada catatan audit yang cocok.`,
                    })
                  : (0, h.jsx)(`div`, {
                        className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                        children: (0, h.jsxs)(`table`, {
                            className: `w-full text-sm`,
                            children: [
                                (0, h.jsx)(`thead`, {
                                    children: (0, h.jsxs)(`tr`, {
                                        className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                        children: [
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Waktu`,
                                            }),
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Admin`,
                                            }),
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Aksi`,
                                            }),
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Deskripsi`,
                                            }),
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `Tenant`,
                                            }),
                                            (0, h.jsx)(`th`, {
                                                className: `px-4 py-3 font-medium`,
                                                children: `IP`,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, h.jsx)(`tbody`, {
                                    children: r.data.map(v),
                                }),
                            ],
                        }),
                    })),
          (t[21] = r.data),
          (t[22] = F));
    let I;
    t[23] !== r.last_page || t[24] !== r.links
        ? ((I =
              r.last_page > 1 &&
              (0, h.jsx)(`nav`, {
                  className: `flex flex-wrap gap-2`,
                  children: r.links.map(_),
              })),
          (t[23] = r.last_page),
          (t[24] = r.links),
          (t[25] = I))
        : (I = t[25]);
    let L;
    return (
        t[26] !== P || t[27] !== F || t[28] !== I
            ? ((L = (0, h.jsxs)(h.Fragment, {
                  children: [
                      w,
                      (0, h.jsxs)(`div`, {
                          className: `flex flex-col gap-6 p-4 md:p-6`,
                          children: [T, P, F, I],
                      }),
                  ],
              })),
              (t[26] = P),
              (t[27] = F),
              (t[28] = I),
              (t[29] = L))
            : (L = t[29]),
        L
    );
}
function _(e, t) {
    return (0, h.jsx)(
        d,
        {
            type: `button`,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            onClick: () => e.url && n.visit(e.url),
            children: e.label.replace(/&[^;]+;/g, ``),
        },
        t,
    );
}
function v(e) {
    return (0, h.jsxs)(
        `tr`,
        {
            className: `border-b border-sidebar-border/40 align-top last:border-0 dark:border-sidebar-border/40`,
            children: [
                (0, h.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children: f(e.created_at),
                }),
                (0, h.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: e.actor_email ?? `Sistem`,
                }),
                (0, h.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: (0, h.jsx)(`span`, {
                        className: `rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs dark:bg-neutral-800`,
                        children: e.action,
                    }),
                }),
                (0, h.jsxs)(`td`, {
                    className: `px-4 py-3`,
                    children: [
                        (0, h.jsx)(`p`, { children: e.description ?? `-` }),
                        e.metadata &&
                            Object.keys(e.metadata).length > 0 &&
                            (0, h.jsxs)(`details`, {
                                className: `mt-1`,
                                children: [
                                    (0, h.jsx)(`summary`, {
                                        className: `cursor-pointer text-xs text-muted-foreground`,
                                        children: `Detail metadata`,
                                    }),
                                    (0, h.jsx)(`pre`, {
                                        className: `mt-1 max-w-md overflow-x-auto rounded bg-neutral-100 p-2 text-xs dark:bg-neutral-800`,
                                        children: JSON.stringify(
                                            e.metadata,
                                            null,
                                            2,
                                        ),
                                    }),
                                ],
                            }),
                    ],
                }),
                (0, h.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: e.store_id ?? `-`,
                }),
                (0, h.jsx)(`td`, {
                    className: `px-4 py-3 font-mono text-xs text-muted-foreground`,
                    children: e.ip_address ?? `-`,
                }),
            ],
        },
        e.id,
    );
}
function y(e) {
    return (0, h.jsx)(`option`, { value: e, children: e }, e);
}
g.layout = {
    breadcrumbs: [
        { title: `Admin`, href: c() },
        { title: `Audit Log`, href: s() },
    ],
};
export { g as default };
