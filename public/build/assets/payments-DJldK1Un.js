import { a as e, c as t, i as n, s as r } from './utils-CCYxXZOd.js';
import { L as i, gt as a, r as o } from './app-Cgxzksv1.js';
import { t as s } from './receipt-text-CoSKyByb.js';
import { t as c } from './button-BhvG6II_.js';
import { n as l, t as u } from './format-BpDzvlgn.js';
import { r as d } from './billing-BX78FBHa.js';
var f = e(),
    p = n();
function m(e) {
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
function h(e) {
    let n = (0, f.c)(22),
        { store: i, subscription: l, payments: u } = e,
        m = `Riwayat Pembayaran ${i.name}`,
        h;
    n[0] === m
        ? (h = n[1])
        : ((h = (0, p.jsx)(r, { title: m })), (n[0] = m), (n[1] = h));
    let v = `Semua transaksi langganan ${i.name} (${l.status_label})`,
        y;
    n[2] === v
        ? (y = n[3])
        : ((y = (0, p.jsx)(o, { title: `Riwayat Pembayaran`, description: v })),
          (n[2] = v),
          (n[3] = y));
    let b;
    n[4] === i.slug
        ? (b = n[5])
        : ((b = d({ store: i.slug })), (n[4] = i.slug), (n[5] = b));
    let x;
    n[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, p.jsx)(a, { className: `size-4` })), (n[6] = x))
        : (x = n[6]);
    let S;
    n[7] === b
        ? (S = n[8])
        : ((S = (0, p.jsx)(c, {
              asChild: !0,
              variant: `outline`,
              children: (0, p.jsxs)(t, {
                  href: b,
                  children: [x, ` Kembali ke Langganan`],
              }),
          })),
          (n[7] = b),
          (n[8] = S));
    let C;
    n[9] !== y || n[10] !== S
        ? ((C = (0, p.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [y, S],
          })),
          (n[9] = y),
          (n[10] = S),
          (n[11] = C))
        : (C = n[11]);
    let w;
    n[12] !== u.data || n[13] !== u.last_page || n[14] !== u.links
        ? ((w =
              u.data.length === 0
                  ? (0, p.jsxs)(`p`, {
                        className: `flex flex-col items-center gap-2 rounded-xl border border-dashed border-sidebar-border/70 px-6 py-12 text-center text-sm text-muted-foreground dark:border-sidebar-border`,
                        children: [
                            (0, p.jsx)(s, { className: `size-8` }),
                            `Belum ada transaksi pembayaran untuk toko ini.`,
                        ],
                    })
                  : (0, p.jsxs)(p.Fragment, {
                        children: [
                            (0, p.jsx)(`div`, {
                                className: `overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border`,
                                children: (0, p.jsxs)(`table`, {
                                    className: `w-full text-sm`,
                                    children: [
                                        (0, p.jsx)(`thead`, {
                                            children: (0, p.jsxs)(`tr`, {
                                                className: `border-b border-sidebar-border/70 text-left text-muted-foreground dark:border-sidebar-border`,
                                                children: [
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Invoice`,
                                                    }),
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Nominal`,
                                                    }),
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Status`,
                                                    }),
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Dibayar`,
                                                    }),
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Periode`,
                                                    }),
                                                    (0, p.jsx)(`th`, {
                                                        className: `px-4 py-3 font-medium`,
                                                        children: `Aksi`,
                                                    }),
                                                ],
                                            }),
                                        }),
                                        (0, p.jsx)(`tbody`, {
                                            children: u.data.map(_),
                                        }),
                                    ],
                                }),
                            }),
                            u.last_page > 1 &&
                                (0, p.jsx)(`nav`, {
                                    className: `flex flex-wrap gap-2`,
                                    children: u.links.map(g),
                                }),
                        ],
                    })),
          (n[12] = u.data),
          (n[13] = u.last_page),
          (n[14] = u.links),
          (n[15] = w))
        : (w = n[15]);
    let T;
    n[16] !== C || n[17] !== w
        ? ((T = (0, p.jsxs)(`div`, {
              className: `flex flex-col gap-6 p-4 md:p-6`,
              children: [C, w],
          })),
          (n[16] = C),
          (n[17] = w),
          (n[18] = T))
        : (T = n[18]);
    let E;
    return (
        n[19] !== T || n[20] !== h
            ? ((E = (0, p.jsxs)(p.Fragment, { children: [h, T] })),
              (n[19] = T),
              (n[20] = h),
              (n[21] = E))
            : (E = n[21]),
        E
    );
}
function g(e, n) {
    return (0, p.jsx)(
        c,
        {
            asChild: !0,
            size: `sm`,
            variant: e.active ? `default` : `outline`,
            disabled: !e.url,
            children: e.url
                ? (0, p.jsx)(t, {
                      href: e.url,
                      children: e.label.replace(/&[^;]+;/g, ``),
                  })
                : (0, p.jsx)(`span`, {
                      children: e.label.replace(/&[^;]+;/g, ``),
                  }),
        },
        n,
    );
}
function _(e) {
    return (0, p.jsxs)(
        `tr`,
        {
            className: `border-b border-sidebar-border/40 last:border-0 dark:border-sidebar-border/40`,
            children: [
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3 font-mono text-xs font-medium`,
                    children: e.reference,
                }),
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap`,
                    children: l(e.amount),
                }),
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: (0, p.jsx)(`span`, {
                        className: `rounded-full px-2 py-0.5 text-xs font-medium ${m(e.status)}`,
                        children: e.status_label,
                    }),
                }),
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children: u(e.paid_at),
                }),
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3 whitespace-nowrap text-muted-foreground`,
                    children:
                        e.period_start && e.period_end
                            ? `${u(e.period_start)} - ${u(e.period_end)}`
                            : `-`,
                }),
                (0, p.jsx)(`td`, {
                    className: `px-4 py-3`,
                    children: e.invoice_url
                        ? (0, p.jsx)(c, {
                              asChild: !0,
                              size: `sm`,
                              variant: `outline`,
                              children: (0, p.jsx)(`a`, {
                                  href: e.invoice_url,
                                  target: `_blank`,
                                  rel: `noreferrer`,
                                  children: `Invoice`,
                              }),
                          })
                        : (0, p.jsx)(`span`, {
                              className: `text-xs text-muted-foreground`,
                              children: `-`,
                          }),
                }),
            ],
        },
        e.id,
    );
}
h.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: i() },
        { title: `Langganan`, href: `/stores` },
    ],
};
export { h as default };
