import { n as e, t } from './wayfinder-Dp7PqxvV.js';
var n = (e) => ({ url: n.url(e), method: `get` });
((n.definition = { methods: [`get`, `head`], url: `/lacak` }),
    (n.url = (t) => n.definition.url + e(t)),
    (n.get = (e) => ({ url: n.url(e), method: `get` })),
    (n.head = (e) => ({ url: n.url(e), method: `head` })));
var r = (e) => ({ action: n.url(e), method: `get` });
((r.get = (e) => ({ action: n.url(e), method: `get` })),
    (r.head = (e) => ({
        action: n.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (n.form = r));
var i = (e) => ({ url: i.url(e), method: `post` });
((i.definition = { methods: [`post`], url: `/lacak` }),
    (i.url = (t) => i.definition.url + e(t)),
    (i.post = (e) => ({ url: i.url(e), method: `post` })));
var a = (e) => ({ action: i.url(e), method: `post` });
((a.post = (e) => ({ action: i.url(e), method: `post` })), (i.form = a));
var o = (e, t) => ({ url: o.url(e, t), method: `get` });
((o.definition = { methods: [`get`, `head`], url: `/lacak/{order}/bukti` }),
    (o.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { order: n }),
            Array.isArray(n) && (n = { order: n[0] }),
            (n = t(n)));
        let i = { order: n.order };
        return (
            o.definition.url
                .replace(`{order}`, i.order.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (o.get = (e, t) => ({ url: o.url(e, t), method: `get` })),
    (o.head = (e, t) => ({ url: o.url(e, t), method: `head` })));
var s = (e, t) => ({ action: o.url(e, t), method: `get` });
((s.get = (e, t) => ({ action: o.url(e, t), method: `get` })),
    (s.head = (e, t) => ({
        action: o.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (o.form = s));
var c = (e, t) => ({ url: c.url(e, t), method: `post` });
((c.definition = { methods: [`post`], url: `/lacak/{order}/bukti` }),
    (c.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { order: n }),
            Array.isArray(n) && (n = { order: n[0] }),
            (n = t(n)));
        let i = { order: n.order };
        return (
            c.definition.url
                .replace(`{order}`, i.order.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (c.post = (e, t) => ({ url: c.url(e, t), method: `post` })));
var l = (e, t) => ({ action: c.url(e, t), method: `post` });
((l.post = (e, t) => ({ action: c.url(e, t), method: `post` })), (c.form = l));
var u = (e, t) => ({ url: u.url(e, t), method: `get` });
((u.definition = { methods: [`get`, `head`], url: `/lacak/{order}` }),
    (u.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { order: n }),
            Array.isArray(n) && (n = { order: n[0] }),
            (n = t(n)));
        let i = { order: n.order };
        return (
            u.definition.url
                .replace(`{order}`, i.order.toString())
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
var f = { index: n, lookup: i, proof: o, uploadProof: c, show: u };
export { f as t };
