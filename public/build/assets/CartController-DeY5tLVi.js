import { n as e, t } from './wayfinder-Dp7PqxvV.js';
var n = (e) => ({ url: n.url(e), method: `get` });
((n.definition = { methods: [`get`, `head`], url: `/keranjang` }),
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
var i = (e, t) => ({ url: i.url(e, t), method: `post` });
((i.definition = { methods: [`post`], url: `/keranjang/{product}` }),
    (i.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { product: n }),
            Array.isArray(n) && (n = { product: n[0] }),
            (n = t(n)));
        let a = { product: n.product };
        return (
            i.definition.url
                .replace(`{product}`, a.product.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (i.post = (e, t) => ({ url: i.url(e, t), method: `post` })));
var a = (e, t) => ({ action: i.url(e, t), method: `post` });
((a.post = (e, t) => ({ action: i.url(e, t), method: `post` })), (i.form = a));
var o = (e, t) => ({ url: o.url(e, t), method: `patch` });
((o.definition = { methods: [`patch`], url: `/keranjang/{product}` }),
    (o.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { product: n }),
            Array.isArray(n) && (n = { product: n[0] }),
            (n = t(n)));
        let i = { product: n.product };
        return (
            o.definition.url
                .replace(`{product}`, i.product.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (o.patch = (e, t) => ({ url: o.url(e, t), method: `patch` })));
var s = (e, t) => ({
    action: o.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((s.patch = (e, t) => ({
    action: o.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (o.form = s));
var c = (e, t) => ({ url: c.url(e, t), method: `delete` });
((c.definition = { methods: [`delete`], url: `/keranjang/{product}` }),
    (c.url = (n, r) => {
        ((typeof n == `string` || typeof n == `number`) && (n = { product: n }),
            Array.isArray(n) && (n = { product: n[0] }),
            (n = t(n)));
        let i = { product: n.product };
        return (
            c.definition.url
                .replace(`{product}`, i.product.toString())
                .replace(/\/+$/, ``) + e(r)
        );
    }),
    (c.delete = (e, t) => ({ url: c.url(e, t), method: `delete` })));
var l = (e, t) => ({
    action: c.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((l.delete = (e, t) => ({
    action: c.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (c.form = l));
var u = { index: n, store: i, update: o, destroy: c };
export { u as t };
