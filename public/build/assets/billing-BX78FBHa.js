import { n as e, t } from './wayfinder-Dp7PqxvV.js';
var n = (e, t) => ({ url: n.url(e, t), method: `get` });
((n.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/billing`,
}),
    (n.url = (r, i) => {
        ((typeof r == `string` || typeof r == `number`) && (r = { store: r }),
            typeof r == `object` &&
                !Array.isArray(r) &&
                `slug` in r &&
                (r = { store: r.slug }),
            Array.isArray(r) && (r = { store: r[0] }),
            (r = t(r)));
        let a = { store: typeof r.store == `object` ? r.store.slug : r.store };
        return (
            n.definition.url
                .replace(`{store}`, a.store.toString())
                .replace(/\/+$/, ``) + e(i)
        );
    }),
    (n.get = (e, t) => ({ url: n.url(e, t), method: `get` })),
    (n.head = (e, t) => ({ url: n.url(e, t), method: `head` })));
var r = (e, t) => ({ action: n.url(e, t), method: `get` });
((r.get = (e, t) => ({ action: n.url(e, t), method: `get` })),
    (r.head = (e, t) => ({
        action: n.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (n.form = r));
var i = (e, t) => ({ url: i.url(e, t), method: `get` });
((i.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/billing/payments`,
}),
    (i.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { store: n }),
            typeof n == `object` &&
                !Array.isArray(n) &&
                `slug` in n &&
                (n = { store: n.slug }),
            Array.isArray(n) && (n = { store: n[0] }),
            (n = t(n)));
        let a = { store: typeof n.store == `object` ? n.store.slug : n.store };
        return (
            i.definition.url
                .replace(`{store}`, a.store.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (i.get = (e, t) => ({ url: i.url(e, t), method: `get` })),
    (i.head = (e, t) => ({ url: i.url(e, t), method: `head` })));
var a = (e, t) => ({ action: i.url(e, t), method: `get` });
((a.get = (e, t) => ({ action: i.url(e, t), method: `get` })),
    (a.head = (e, t) => ({
        action: i.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (i.form = a));
var o = (e, t) => ({ url: o.url(e, t), method: `post` });
((o.definition = {
    methods: [`post`],
    url: `//bikintokoon.my.id/stores/{store}/billing/pay`,
}),
    (o.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { store: n }),
            typeof n == `object` &&
                !Array.isArray(n) &&
                `slug` in n &&
                (n = { store: n.slug }),
            Array.isArray(n) && (n = { store: n[0] }),
            (n = t(n)));
        let i = { store: typeof n.store == `object` ? n.store.slug : n.store };
        return (
            o.definition.url
                .replace(`{store}`, i.store.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (o.post = (e, t) => ({ url: o.url(e, t), method: `post` })));
var s = (e, t) => ({ action: o.url(e, t), method: `post` });
((s.post = (e, t) => ({ action: o.url(e, t), method: `post` })), (o.form = s));
var c = (e, t) => ({ url: c.url(e, t), method: `get` });
((c.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/billing/payments/{payment}/return`,
}),
    (c.url = (n, r) => {
        (Array.isArray(n) && (n = { store: n[0], payment: n[1] }), (n = t(n)));
        let i = {
            store: typeof n.store == `object` ? n.store.slug : n.store,
            payment:
                typeof n.payment == `object` ? n.payment.reference : n.payment,
        };
        return (
            c.definition.url
                .replace(`{store}`, i.store.toString())
                .replace(`{payment}`, i.payment.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (c.get = (e, t) => ({ url: c.url(e, t), method: `get` })),
    (c.head = (e, t) => ({ url: c.url(e, t), method: `head` })));
var l = (e, t) => ({ action: c.url(e, t), method: `get` });
((l.get = (e, t) => ({ action: c.url(e, t), method: `get` })),
    (l.head = (e, t) => ({
        action: c.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (c.form = l));
var u = (e, t) => ({ url: u.url(e, t), method: `get` });
((u.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/billing/payments/{payment}/cancel`,
}),
    (u.url = (n, r) => {
        (Array.isArray(n) && (n = { store: n[0], payment: n[1] }), (n = t(n)));
        let i = {
            store: typeof n.store == `object` ? n.store.slug : n.store,
            payment:
                typeof n.payment == `object` ? n.payment.reference : n.payment,
        };
        return (
            u.definition.url
                .replace(`{store}`, i.store.toString())
                .replace(`{payment}`, i.payment.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (u.get = (e, t) => ({ url: u.url(e, t), method: `get` })),
    (u.head = (e, t) => ({ url: u.url(e, t), method: `head` })));
var d = (e, t) => ({ action: u.url(e, t), method: `get` });
((d.get = (e, t) => ({ action: u.url(e, t), method: `get` })),
    (d.head = (e, t) => ({
        action: u.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (u.form = d));
var f = (e, t) => ({ url: f.url(e, t), method: `get` });
((f.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/billing/payments/{payment}/invoice`,
}),
    (f.url = (n, r) => {
        (Array.isArray(n) && (n = { store: n[0], payment: n[1] }), (n = t(n)));
        let i = {
            store: typeof n.store == `object` ? n.store.slug : n.store,
            payment:
                typeof n.payment == `object` ? n.payment.reference : n.payment,
        };
        return (
            f.definition.url
                .replace(`{store}`, i.store.toString())
                .replace(`{payment}`, i.payment.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (f.get = (e, t) => ({ url: f.url(e, t), method: `get` })),
    (f.head = (e, t) => ({ url: f.url(e, t), method: `head` })));
var p = (e, t) => ({ action: f.url(e, t), method: `get` });
((p.get = (e, t) => ({ action: f.url(e, t), method: `get` })),
    (p.head = (e, t) => ({
        action: f.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (f.form = p),
    Object.assign(n, n),
    Object.assign(i, i),
    Object.assign(o, o),
    Object.assign(c, c),
    Object.assign(u, u),
    Object.assign(f, f));
export { i as n, n as r, o as t };
