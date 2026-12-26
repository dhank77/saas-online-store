import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, i as n, m as r, o as i } from './utils-CCYxXZOd.js';
import { n as a, t as o } from './wayfinder-Dp7PqxvV.js';
import { t as s } from './input-error-B63m2unB.js';
import { t as c } from './button-BhvG6II_.js';
import { et as l } from './app-Cgxzksv1.js';
import { t as u } from './label-DzKR7gPV.js';
var d = e(r(), 1),
    f = t(),
    p = (e, t) => ({ url: p.url(e, t), method: `get` });
((p.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/categories`,
}),
    (p.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            p.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (p.get = (e, t) => ({ url: p.url(e, t), method: `get` })),
    (p.head = (e, t) => ({ url: p.url(e, t), method: `head` })));
var m = (e, t) => ({ action: p.url(e, t), method: `get` });
((m.get = (e, t) => ({ action: p.url(e, t), method: `get` })),
    (m.head = (e, t) => ({
        action: p.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (p.form = m));
var h = (e, t) => ({ url: h.url(e, t), method: `get` });
((h.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/categories/create`,
}),
    (h.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            h.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (h.get = (e, t) => ({ url: h.url(e, t), method: `get` })),
    (h.head = (e, t) => ({ url: h.url(e, t), method: `head` })));
var g = (e, t) => ({ action: h.url(e, t), method: `get` });
((g.get = (e, t) => ({ action: h.url(e, t), method: `get` })),
    (g.head = (e, t) => ({
        action: h.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (h.form = g));
var _ = (e, t) => ({ url: _.url(e, t), method: `post` });
((_.definition = {
    methods: [`post`],
    url: `//bikintokoon.my.id/stores/{store}/categories`,
}),
    (_.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            _.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (_.post = (e, t) => ({ url: _.url(e, t), method: `post` })));
var v = (e, t) => ({ action: _.url(e, t), method: `post` });
((v.post = (e, t) => ({ action: _.url(e, t), method: `post` })), (_.form = v));
var y = (e, t) => ({ url: y.url(e, t), method: `get` });
((y.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/categories/{category}/edit`,
}),
    (y.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], category: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            category: e.category,
        };
        return (
            y.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{category}`, n.category.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (y.get = (e, t) => ({ url: y.url(e, t), method: `get` })),
    (y.head = (e, t) => ({ url: y.url(e, t), method: `head` })));
var b = (e, t) => ({ action: y.url(e, t), method: `get` });
((b.get = (e, t) => ({ action: y.url(e, t), method: `get` })),
    (b.head = (e, t) => ({
        action: y.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (y.form = b));
var x = (e, t) => ({ url: x.url(e, t), method: `put` });
((x.definition = {
    methods: [`put`, `patch`],
    url: `//bikintokoon.my.id/stores/{store}/categories/{category}`,
}),
    (x.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], category: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            category: e.category,
        };
        return (
            x.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{category}`, n.category.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (x.put = (e, t) => ({ url: x.url(e, t), method: `put` })),
    (x.patch = (e, t) => ({ url: x.url(e, t), method: `patch` })));
var S = (e, t) => ({
    action: x.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((S.put = (e, t) => ({
    action: x.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (S.patch = (e, t) => ({
        action: x.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `PATCH`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `post`,
    })),
    (x.form = S));
var C = (e, t) => ({ url: C.url(e, t), method: `delete` });
((C.definition = {
    methods: [`delete`],
    url: `//bikintokoon.my.id/stores/{store}/categories/{category}`,
}),
    (C.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], category: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            category: e.category,
        };
        return (
            C.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{category}`, n.category.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (C.delete = (e, t) => ({ url: C.url(e, t), method: `delete` })));
var w = (e, t) => ({
    action: C.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((w.delete = (e, t) => ({
    action: C.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (C.form = w));
var T = { index: p, create: h, store: _, edit: y, update: x, destroy: C },
    E = (e, t) => ({ url: E.url(e, t), method: `get` });
((E.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/products`,
}),
    (E.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            E.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (E.get = (e, t) => ({ url: E.url(e, t), method: `get` })),
    (E.head = (e, t) => ({ url: E.url(e, t), method: `head` })));
var D = (e, t) => ({ action: E.url(e, t), method: `get` });
((D.get = (e, t) => ({ action: E.url(e, t), method: `get` })),
    (D.head = (e, t) => ({
        action: E.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (E.form = D));
var O = (e, t) => ({ url: O.url(e, t), method: `get` });
((O.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/products/create`,
}),
    (O.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            O.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (O.get = (e, t) => ({ url: O.url(e, t), method: `get` })),
    (O.head = (e, t) => ({ url: O.url(e, t), method: `head` })));
var k = (e, t) => ({ action: O.url(e, t), method: `get` });
((k.get = (e, t) => ({ action: O.url(e, t), method: `get` })),
    (k.head = (e, t) => ({
        action: O.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (O.form = k));
var A = (e, t) => ({ url: A.url(e, t), method: `post` });
((A.definition = {
    methods: [`post`],
    url: `//bikintokoon.my.id/stores/{store}/products`,
}),
    (A.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            A.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (A.post = (e, t) => ({ url: A.url(e, t), method: `post` })));
var j = (e, t) => ({ action: A.url(e, t), method: `post` });
((j.post = (e, t) => ({ action: A.url(e, t), method: `post` })), (A.form = j));
var M = (e, t) => ({ url: M.url(e, t), method: `get` });
((M.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/products/{product}/edit`,
}),
    (M.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], product: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            product: e.product,
        };
        return (
            M.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (M.get = (e, t) => ({ url: M.url(e, t), method: `get` })),
    (M.head = (e, t) => ({ url: M.url(e, t), method: `head` })));
var N = (e, t) => ({ action: M.url(e, t), method: `get` });
((N.get = (e, t) => ({ action: M.url(e, t), method: `get` })),
    (N.head = (e, t) => ({
        action: M.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (M.form = N));
var P = (e, t) => ({ url: P.url(e, t), method: `put` });
((P.definition = {
    methods: [`put`, `patch`],
    url: `//bikintokoon.my.id/stores/{store}/products/{product}`,
}),
    (P.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], product: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            product: e.product,
        };
        return (
            P.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (P.put = (e, t) => ({ url: P.url(e, t), method: `put` })),
    (P.patch = (e, t) => ({ url: P.url(e, t), method: `patch` })));
var F = (e, t) => ({
    action: P.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((F.put = (e, t) => ({
    action: P.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (F.patch = (e, t) => ({
        action: P.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `PATCH`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `post`,
    })),
    (P.form = F));
var I = (e, t) => ({ url: I.url(e, t), method: `delete` });
((I.definition = {
    methods: [`delete`],
    url: `//bikintokoon.my.id/stores/{store}/products/{product}`,
}),
    (I.url = (e, t) => {
        (Array.isArray(e) && (e = { store: e[0], product: e[1] }), (e = o(e)));
        let n = {
            store: typeof e.store == `object` ? e.store.slug : e.store,
            product: e.product,
        };
        return (
            I.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (I.delete = (e, t) => ({ url: I.url(e, t), method: `delete` })));
var ee = (e, t) => ({
    action: I.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((ee.delete = (e, t) => ({
    action: I.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (I.form = ee));
var te = { index: E, create: O, store: A, edit: M, update: P, destroy: I },
    L = (e) => ({ url: L.url(e), method: `get` });
((L.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores`,
}),
    (L.url = (e) => L.definition.url + a(e)),
    (L.get = (e) => ({ url: L.url(e), method: `get` })),
    (L.head = (e) => ({ url: L.url(e), method: `head` })));
var R = (e) => ({ action: L.url(e), method: `get` });
((R.get = (e) => ({ action: L.url(e), method: `get` })),
    (R.head = (e) => ({
        action: L.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (L.form = R));
var z = (e) => ({ url: z.url(e), method: `get` });
((z.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/create`,
}),
    (z.url = (e) => z.definition.url + a(e)),
    (z.get = (e) => ({ url: z.url(e), method: `get` })),
    (z.head = (e) => ({ url: z.url(e), method: `head` })));
var B = (e) => ({ action: z.url(e), method: `get` });
((B.get = (e) => ({ action: z.url(e), method: `get` })),
    (B.head = (e) => ({
        action: z.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (z.form = B));
var V = (e) => ({ url: V.url(e), method: `post` });
((V.definition = { methods: [`post`], url: `//bikintokoon.my.id/stores` }),
    (V.url = (e) => V.definition.url + a(e)),
    (V.post = (e) => ({ url: V.url(e), method: `post` })));
var H = (e) => ({ action: V.url(e), method: `post` });
((H.post = (e) => ({ action: V.url(e), method: `post` })), (V.form = H));
var U = (e, t) => ({ url: U.url(e, t), method: `get` });
((U.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}/edit`,
}),
    (U.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            U.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (U.get = (e, t) => ({ url: U.url(e, t), method: `get` })),
    (U.head = (e, t) => ({ url: U.url(e, t), method: `head` })));
var W = (e, t) => ({ action: U.url(e, t), method: `get` });
((W.get = (e, t) => ({ action: U.url(e, t), method: `get` })),
    (W.head = (e, t) => ({
        action: U.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (U.form = W));
var G = (e, t) => ({ url: G.url(e, t), method: `put` });
((G.definition = {
    methods: [`put`, `patch`],
    url: `//bikintokoon.my.id/stores/{store}`,
}),
    (G.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            G.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (G.put = (e, t) => ({ url: G.url(e, t), method: `put` })),
    (G.patch = (e, t) => ({ url: G.url(e, t), method: `patch` })));
var K = (e, t) => ({
    action: G.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((K.put = (e, t) => ({
    action: G.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (K.patch = (e, t) => ({
        action: G.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `PATCH`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `post`,
    })),
    (G.form = K));
var q = (e, t) => ({ url: q.url(e, t), method: `delete` });
((q.definition = {
    methods: [`delete`],
    url: `//bikintokoon.my.id/stores/{store}`,
}),
    (q.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            q.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (q.delete = (e, t) => ({ url: q.url(e, t), method: `delete` })));
var J = (e, t) => ({
    action: q.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((J.delete = (e, t) => ({
    action: q.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (q.form = J));
var Y = (e, t) => ({ url: Y.url(e, t), method: `get` });
((Y.definition = {
    methods: [`get`, `head`],
    url: `//bikintokoon.my.id/stores/{store}`,
}),
    (Y.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { store: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { store: e.slug }),
            Array.isArray(e) && (e = { store: e[0] }),
            (e = o(e)));
        let n = { store: typeof e.store == `object` ? e.store.slug : e.store };
        return (
            Y.definition.url
                .replace(`{store}`, n.store.toString())
                .replace(/\/+$/, ``) + a(t)
        );
    }),
    (Y.get = (e, t) => ({ url: Y.url(e, t), method: `get` })),
    (Y.head = (e, t) => ({ url: Y.url(e, t), method: `head` })));
var X = (e, t) => ({ action: Y.url(e, t), method: `get` });
((X.get = (e, t) => ({ action: Y.url(e, t), method: `get` })),
    (X.head = (e, t) => ({
        action: Y.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Y.form = X));
var ne = {
        index: L,
        create: z,
        store: V,
        edit: U,
        update: G,
        destroy: q,
        show: Y,
    },
    Z = n(),
    Q = `border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
    re = `border-input focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`;
function $(e) {
    let t = (0, f.c)(9),
        { label: n, htmlFor: r, error: i, children: a } = e,
        o;
    t[0] !== r || t[1] !== n
        ? ((o = (0, Z.jsx)(u, { htmlFor: r, children: n })),
          (t[0] = r),
          (t[1] = n),
          (t[2] = o))
        : (o = t[2]);
    let c;
    t[3] === i
        ? (c = t[4])
        : ((c = (0, Z.jsx)(s, { message: i })), (t[3] = i), (t[4] = c));
    let l;
    return (
        t[5] !== a || t[6] !== o || t[7] !== c
            ? ((l = (0, Z.jsxs)(`div`, {
                  className: `grid gap-2`,
                  children: [o, a, c],
              })),
              (t[5] = a),
              (t[6] = o),
              (t[7] = c),
              (t[8] = l))
            : (l = t[8]),
        l
    );
}
function ie(e) {
    let t = (0, f.c)(9),
        { defaultChecked: n, id: r } = e,
        i;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, Z.jsx)(`input`, {
              type: `hidden`,
              name: `is_active`,
              value: `0`,
          })),
          (t[0] = i))
        : (i = t[0]);
    let a;
    t[1] !== n || t[2] !== r
        ? ((a = (0, Z.jsx)(`input`, {
              id: r,
              type: `checkbox`,
              name: `is_active`,
              value: `1`,
              defaultChecked: n,
              className: `size-4 rounded border-input`,
          })),
          (t[1] = n),
          (t[2] = r),
          (t[3] = a))
        : (a = t[3]);
    let o;
    t[4] === r
        ? (o = t[5])
        : ((o = (0, Z.jsx)(u, {
              htmlFor: r,
              children: `Aktif (tampil di etalase publik)`,
          })),
          (t[4] = r),
          (t[5] = o));
    let s;
    return (
        t[6] !== a || t[7] !== o
            ? ((s = (0, Z.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [i, a, o],
              })),
              (t[6] = a),
              (t[7] = o),
              (t[8] = s))
            : (s = t[8]),
        s
    );
}
function ae(e) {
    let t = (0, f.c)(15),
        { store: n } = e,
        [r, a] = (0, d.useState)(null),
        [o, u] = (0, d.useState)(null),
        p = (0, d.useRef)(null),
        m = (0, d.useRef)(null),
        h;
    t[0] === n?.slug
        ? (h = t[1])
        : ((h = function (e) {
              p.current && clearTimeout(p.current);
              let t = e.trim().toLowerCase();
              t === `` || t === n?.slug
                  ? a(null)
                  : (p.current = setTimeout(() => {
                        fetch(
                            `/subdomain-availability?slug=${encodeURIComponent(t)}`,
                            {
                                credentials: `same-origin`,
                                headers: { Accept: `application/json` },
                            },
                        )
                            .then(se)
                            .then((e) => a(e))
                            .catch(() => a(null));
                    }, 400));
          }),
          (t[0] = n?.slug),
          (t[1] = h));
    let g = h,
        _;
    t[2] === n?.custom_domain
        ? (_ = t[3])
        : ((_ = function (e) {
              m.current && clearTimeout(m.current);
              let t = e.trim().toLowerCase();
              t === `` || t === n?.custom_domain
                  ? u(null)
                  : (m.current = setTimeout(() => {
                        fetch(
                            `/subdomain-availability?domain=${encodeURIComponent(t)}`,
                            {
                                credentials: `same-origin`,
                                headers: { Accept: `application/json` },
                            },
                        )
                            .then(oe)
                            .then((e) => u(e))
                            .catch(() => u(null));
                    }, 400));
          }),
          (t[2] = n?.custom_domain),
          (t[3] = _));
    let v = _,
        y;
    t[4] === n
        ? (y = t[5])
        : ((y = n ? ne.update.form(n) : ne.store.form()),
          (t[4] = n),
          (t[5] = y));
    let b;
    t[6] !== v || t[7] !== g || t[8] !== o || t[9] !== r || t[10] !== n
        ? ((b = (e) => {
              let { processing: t, errors: i } = e;
              return (0, Z.jsxs)(Z.Fragment, {
                  children: [
                      (0, Z.jsx)($, {
                          label: `Nama toko`,
                          htmlFor: `name`,
                          error: i.name,
                          children: (0, Z.jsx)(l, {
                              id: `name`,
                              name: `name`,
                              required: !0,
                              defaultValue: n?.name ?? ``,
                              placeholder: `mis. Toko Berkah Jaya`,
                          }),
                      }),
                      (0, Z.jsx)($, {
                          label: `Subdomain toko`,
                          htmlFor: `slug`,
                          error: i.slug,
                          children: (0, Z.jsx)(l, {
                              id: `slug`,
                              name: `slug`,
                              defaultValue: n?.slug ?? ``,
                              placeholder: `nama-toko — kosongkan untuk otomatis dari nama`,
                              onChange: (e) => g(e.target.value),
                          }),
                      }),
                      r &&
                          (0, Z.jsx)(`p`, {
                              className: `-mt-4 text-sm ${r.available ? `text-green-600 dark:text-green-400` : `text-red-600 dark:text-red-400`}`,
                              children: r.message,
                          }),
                      (0, Z.jsxs)(`p`, {
                          className: `-mt-4 text-sm text-muted-foreground`,
                          children: [
                              `Alamat toko kamu: `,
                              (0, Z.jsx)(`span`, {
                                  className: `font-medium`,
                                  children: `subdomain.domain-utamamu`,
                              }),
                              `. Boleh diganti kapan saja — alamat lama dialihkan selama 30 hari.`,
                          ],
                      }),
                      (0, Z.jsx)($, {
                          label: `Domain kustom (opsional)`,
                          htmlFor: `custom_domain`,
                          error: i.custom_domain,
                          children: (0, Z.jsx)(l, {
                              id: `custom_domain`,
                              name: `custom_domain`,
                              defaultValue: n?.custom_domain ?? ``,
                              placeholder: `mis. toko.kedai.jabardigital.id`,
                              onChange: (e) => v(e.target.value),
                          }),
                      }),
                      o &&
                          (0, Z.jsx)(`p`, {
                              className: `-mt-4 text-sm ${o.available ? `text-green-600 dark:text-green-400` : `text-red-600 dark:text-red-400`}`,
                              children: o.message,
                          }),
                      (0, Z.jsx)(`p`, {
                          className: `-mt-4 text-sm text-muted-foreground`,
                          children: `Jika diisi, domain kustom jadi alamat toko. Subdomain tetap tersedia sebagai redirect selama 30 hari.`,
                      }),
                      (0, Z.jsx)($, {
                          label: `Deskripsi`,
                          htmlFor: `description`,
                          error: i.description,
                          children: (0, Z.jsx)(`textarea`, {
                              id: `description`,
                              name: `description`,
                              rows: 3,
                              defaultValue: n?.description ?? ``,
                              className: Q,
                              placeholder: `Ceritakan sedikit tentang toko kamu`,
                          }),
                      }),
                      (0, Z.jsx)($, {
                          label: `Nomor HP/WA`,
                          htmlFor: `phone`,
                          error: i.phone,
                          children: (0, Z.jsx)(l, {
                              id: `phone`,
                              name: `phone`,
                              defaultValue: n?.phone ?? ``,
                              placeholder: `08xxxxxxxxxx`,
                          }),
                      }),
                      (0, Z.jsx)($, {
                          label: `Alamat`,
                          htmlFor: `address`,
                          error: i.address,
                          children: (0, Z.jsx)(`textarea`, {
                              id: `address`,
                              name: `address`,
                              rows: 2,
                              defaultValue: n?.address ?? ``,
                              className: Q,
                          }),
                      }),
                      (0, Z.jsxs)(`div`, {
                          className: `space-y-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border`,
                          children: [
                              (0, Z.jsxs)(`div`, {
                                  children: [
                                      (0, Z.jsx)(`h2`, {
                                          className: `font-medium`,
                                          children: `Pengiriman`,
                                      }),
                                      (0, Z.jsx)(`p`, {
                                          className: `text-sm text-muted-foreground`,
                                          children: `Ongkir dihitung otomatis saat checkout dari berat produk.`,
                                      }),
                                  ],
                              }),
                              (0, Z.jsx)($, {
                                  label: `Metode ongkir`,
                                  htmlFor: `shipping_mode`,
                                  error: i.shipping_mode,
                                  children: (0, Z.jsxs)(`select`, {
                                      id: `shipping_mode`,
                                      name: `shipping_mode`,
                                      defaultValue: n?.shipping_mode ?? `flat`,
                                      className: re,
                                      children: [
                                          (0, Z.jsx)(`option`, {
                                              value: `flat`,
                                              children: `Flat per pengiriman`,
                                          }),
                                          (0, Z.jsx)(`option`, {
                                              value: `per_kg`,
                                              children: `Per kg (dibulatkan ke atas)`,
                                          }),
                                      ],
                                  }),
                              }),
                              (0, Z.jsxs)(`div`, {
                                  className: `grid gap-4 sm:grid-cols-2`,
                                  children: [
                                      (0, Z.jsx)($, {
                                          label: `Ongkir flat (Rp)`,
                                          htmlFor: `shipping_flat_cost`,
                                          error: i.shipping_flat_cost,
                                          children: (0, Z.jsx)(l, {
                                              id: `shipping_flat_cost`,
                                              name: `shipping_flat_cost`,
                                              type: `number`,
                                              min: 0,
                                              defaultValue:
                                                  n?.shipping_flat_cost ?? 0,
                                          }),
                                      }),
                                      (0, Z.jsx)($, {
                                          label: `Ongkir per kg (Rp)`,
                                          htmlFor: `shipping_per_kg_cost`,
                                          error: i.shipping_per_kg_cost,
                                          children: (0, Z.jsx)(l, {
                                              id: `shipping_per_kg_cost`,
                                              name: `shipping_per_kg_cost`,
                                              type: `number`,
                                              min: 0,
                                              defaultValue:
                                                  n?.shipping_per_kg_cost ?? 0,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                      (0, Z.jsxs)(`div`, {
                          className: `space-y-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border`,
                          children: [
                              (0, Z.jsxs)(`div`, {
                                  children: [
                                      (0, Z.jsx)(`h2`, {
                                          className: `font-medium`,
                                          children: `Pembayaran`,
                                      }),
                                      (0, Z.jsx)(`p`, {
                                          className: `text-sm text-muted-foreground`,
                                          children: `Rekening manual ditampilkan ke pembeli setelah checkout atau saat memilih transfer manual. Kosongkan payment link untuk menonaktifkannya.`,
                                      }),
                                  ],
                              }),
                              (0, Z.jsx)($, {
                                  label: `Nama bank`,
                                  htmlFor: `bank_name`,
                                  error: i.bank_name,
                                  children: (0, Z.jsx)(l, {
                                      id: `bank_name`,
                                      name: `bank_name`,
                                      defaultValue: n?.bank_name ?? ``,
                                      placeholder: `mis. BCA, BRI, Mandiri`,
                                  }),
                              }),
                              (0, Z.jsxs)(`div`, {
                                  className: `grid gap-4 sm:grid-cols-2`,
                                  children: [
                                      (0, Z.jsx)($, {
                                          label: `Nomor rekening`,
                                          htmlFor: `bank_account_number`,
                                          error: i.bank_account_number,
                                          children: (0, Z.jsx)(l, {
                                              id: `bank_account_number`,
                                              name: `bank_account_number`,
                                              defaultValue:
                                                  n?.bank_account_number ?? ``,
                                              placeholder: `1234567890`,
                                          }),
                                      }),
                                      (0, Z.jsx)($, {
                                          label: `Atas nama`,
                                          htmlFor: `bank_account_name`,
                                          error: i.bank_account_name,
                                          children: (0, Z.jsx)(l, {
                                              id: `bank_account_name`,
                                              name: `bank_account_name`,
                                              defaultValue:
                                                  n?.bank_account_name ?? ``,
                                              placeholder: `Nama pemilik rekening`,
                                          }),
                                      }),
                                  ],
                              }),
                              (0, Z.jsx)($, {
                                  label: `Instruksi pembayaran`,
                                  htmlFor: `payment_instructions`,
                                  error: i.payment_instructions,
                                  children: (0, Z.jsx)(`textarea`, {
                                      id: `payment_instructions`,
                                      name: `payment_instructions`,
                                      rows: 3,
                                      defaultValue:
                                          n?.payment_instructions ?? ``,
                                      className: Q,
                                      placeholder: `mis. Transfer sesuai total lalu unggah bukti di halaman lacak pesanan.`,
                                  }),
                              }),
                              (0, Z.jsx)($, {
                                  label: `Payment link gateway (opsional)`,
                                  htmlFor: `payment_gateway_url`,
                                  error: i.payment_gateway_url,
                                  children: (0, Z.jsx)(l, {
                                      id: `payment_gateway_url`,
                                      name: `payment_gateway_url`,
                                      type: `url`,
                                      defaultValue:
                                          n?.payment_gateway_url ?? ``,
                                      placeholder: `https://pay.contoh.com/toko-anda`,
                                  }),
                              }),
                              (0, Z.jsx)($, {
                                  label: `Template pesan WhatsApp`,
                                  htmlFor: `whatsapp_template`,
                                  error: i.whatsapp_template,
                                  children: (0, Z.jsx)(`textarea`, {
                                      id: `whatsapp_template`,
                                      name: `whatsapp_template`,
                                      rows: 3,
                                      defaultValue: n?.whatsapp_template ?? ``,
                                      className: Q,
                                      placeholder: `Halo {nama}, pesanan {kode} di {toko} sudah kami terima. Total: {total}. Status: {status}.`,
                                  }),
                              }),
                              (0, Z.jsxs)(`p`, {
                                  className: `-mt-2 text-xs text-muted-foreground`,
                                  children: [
                                      `Placeholder tersedia: `,
                                      (0, Z.jsx)(`code`, {
                                          children: `{nama}`,
                                      }),
                                      `, `,
                                      (0, Z.jsx)(`code`, {
                                          children: `{kode}`,
                                      }),
                                      `,`,
                                      ` `,
                                      (0, Z.jsx)(`code`, {
                                          children: `{toko}`,
                                      }),
                                      `, `,
                                      (0, Z.jsx)(`code`, {
                                          children: `{total}`,
                                      }),
                                      `, `,
                                      (0, Z.jsx)(`code`, {
                                          children: `{status}`,
                                      }),
                                      `.`,
                                  ],
                              }),
                          ],
                      }),
                      (0, Z.jsx)(ie, {
                          id: `is_active`,
                          defaultChecked: n?.is_active ?? !0,
                      }),
                      (0, Z.jsx)(s, { message: i.is_active }),
                      (0, Z.jsx)(c, {
                          disabled: t,
                          children: n ? `Simpan Perubahan` : `Buat Toko`,
                      }),
                  ],
              });
          }),
          (t[6] = v),
          (t[7] = g),
          (t[8] = o),
          (t[9] = r),
          (t[10] = n),
          (t[11] = b))
        : (b = t[11]);
    let x;
    return (
        t[12] !== y || t[13] !== b
            ? ((x = (0, Z.jsx)(i, {
                  ...y,
                  className: `max-w-xl space-y-6`,
                  children: b,
              })),
              (t[12] = y),
              (t[13] = b),
              (t[14] = x))
            : (x = t[14]),
        x
    );
}
function oe(e) {
    return e.json();
}
function se(e) {
    return e.json();
}
function ce(e) {
    let t = (0, f.c)(8),
        { store: n, category: r } = e,
        a;
    t[0] !== r || t[1] !== n
        ? ((a = r
              ? T.update.form({ store: n.slug, category: r.slug })
              : T.store.form(n)),
          (t[0] = r),
          (t[1] = n),
          (t[2] = a))
        : (a = t[2]);
    let o;
    t[3] === r
        ? (o = t[4])
        : ((o = (e) => {
              let { processing: t, errors: n } = e;
              return (0, Z.jsxs)(Z.Fragment, {
                  children: [
                      (0, Z.jsx)($, {
                          label: `Nama kategori`,
                          htmlFor: `name`,
                          error: n.name,
                          children: (0, Z.jsx)(l, {
                              id: `name`,
                              name: `name`,
                              required: !0,
                              defaultValue: r?.name ?? ``,
                              placeholder: `mis. Makanan, Pakaian, Elektronik`,
                          }),
                      }),
                      (0, Z.jsx)($, {
                          label: `Deskripsi`,
                          htmlFor: `description`,
                          error: n.description,
                          children: (0, Z.jsx)(`textarea`, {
                              id: `description`,
                              name: `description`,
                              rows: 3,
                              defaultValue: r?.description ?? ``,
                              className: Q,
                          }),
                      }),
                      (0, Z.jsx)(c, {
                          disabled: t,
                          children: r ? `Simpan Perubahan` : `Buat Kategori`,
                      }),
                  ],
              });
          }),
          (t[3] = r),
          (t[4] = o));
    let s;
    return (
        t[5] !== a || t[6] !== o
            ? ((s = (0, Z.jsx)(i, {
                  ...a,
                  className: `max-w-xl space-y-6`,
                  children: o,
              })),
              (t[5] = a),
              (t[6] = o),
              (t[7] = s))
            : (s = t[7]),
        s
    );
}
function le(e) {
    let t = (0, f.c)(13),
        { store: n, product: r, categories: a } = e,
        [o, u] = (0, d.useState)(null),
        p,
        m;
    (t[0] === o
        ? ((p = t[1]), (m = t[2]))
        : ((p = () => () => {
              o && URL.revokeObjectURL(o);
          }),
          (m = [o]),
          (t[0] = o),
          (t[1] = p),
          (t[2] = m)),
        (0, d.useEffect)(p, m));
    let h;
    t[3] !== r || t[4] !== n
        ? ((h = r
              ? {
                    action: te.update.url({ store: n.slug, product: r.slug }),
                    method: `post`,
                }
              : te.store.form(n)),
          (t[3] = r),
          (t[4] = n),
          (t[5] = h))
        : (h = t[5]);
    let g = h,
        _;
    t[6] !== a || t[7] !== o || t[8] !== r
        ? ((_ = (e) => {
              let { processing: t, errors: n } = e;
              return (0, Z.jsxs)(Z.Fragment, {
                  children: [
                      r &&
                          (0, Z.jsx)(`input`, {
                              type: `hidden`,
                              name: `_method`,
                              value: `PUT`,
                          }),
                      (0, Z.jsx)($, {
                          label: `Nama produk`,
                          htmlFor: `name`,
                          error: n.name,
                          children: (0, Z.jsx)(l, {
                              id: `name`,
                              name: `name`,
                              required: !0,
                              defaultValue: r?.name ?? ``,
                              placeholder: `mis. Kopi Susu 1 Liter`,
                          }),
                      }),
                      (0, Z.jsx)($, {
                          label: `Kategori`,
                          htmlFor: `category_id`,
                          error: n.category_id,
                          children: (0, Z.jsxs)(`select`, {
                              id: `category_id`,
                              name: `category_id`,
                              defaultValue: r?.category_id ?? ``,
                              className: re,
                              children: [
                                  (0, Z.jsx)(`option`, {
                                      value: ``,
                                      children: `Tanpa kategori`,
                                  }),
                                  a.map(ue),
                              ],
                          }),
                      }),
                      (0, Z.jsxs)(`div`, {
                          className: `grid gap-4 sm:grid-cols-3`,
                          children: [
                              (0, Z.jsx)($, {
                                  label: `Harga (Rp)`,
                                  htmlFor: `price`,
                                  error: n.price,
                                  children: (0, Z.jsx)(l, {
                                      id: `price`,
                                      name: `price`,
                                      type: `number`,
                                      min: 0,
                                      required: !0,
                                      defaultValue: r?.price ?? ``,
                                      placeholder: `25000`,
                                  }),
                              }),
                              (0, Z.jsx)($, {
                                  label: `Stok`,
                                  htmlFor: `stock`,
                                  error: n.stock,
                                  children: (0, Z.jsx)(l, {
                                      id: `stock`,
                                      name: `stock`,
                                      type: `number`,
                                      min: 0,
                                      required: !0,
                                      defaultValue: r?.stock ?? 0,
                                  }),
                              }),
                              (0, Z.jsx)($, {
                                  label: `Berat (gram)`,
                                  htmlFor: `weight_grams`,
                                  error: n.weight_grams,
                                  children: (0, Z.jsx)(l, {
                                      id: `weight_grams`,
                                      name: `weight_grams`,
                                      type: `number`,
                                      min: 1,
                                      defaultValue: r?.weight_grams ?? 1e3,
                                  }),
                              }),
                          ],
                      }),
                      (0, Z.jsx)(`p`, {
                          className: `-mt-4 text-sm text-muted-foreground`,
                          children: `Berat dipakai untuk menghitung ongkir per kg (dibulatkan ke atas per 1000 gram).`,
                      }),
                      (0, Z.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, Z.jsxs)($, {
                                  label: `Foto produk`,
                                  htmlFor: `image`,
                                  error: n.image,
                                  children: [
                                      (o ?? r?.image_url) &&
                                          (0, Z.jsx)(`img`, {
                                              src: o ?? r?.image_url ?? ``,
                                              alt: `Pratinjau foto produk`,
                                              className: `aspect-square w-40 rounded-lg border object-cover`,
                                          }),
                                      (0, Z.jsx)(l, {
                                          id: `image`,
                                          name: `image`,
                                          type: `file`,
                                          accept: `image/jpeg,image/png,image/webp`,
                                          onChange: (e) => {
                                              let t = e.target.files?.[0];
                                              u(
                                                  t
                                                      ? URL.createObjectURL(t)
                                                      : null,
                                              );
                                          },
                                      }),
                                  ],
                              }),
                              (0, Z.jsx)(`p`, {
                                  className: `-mt-4 text-sm text-muted-foreground`,
                                  children: `JPG, PNG, atau WEBP, maksimal 5MB. Foto otomatis dikompres dan (saat ganti foto) file lama dihapus.`,
                              }),
                          ],
                      }),
                      (0, Z.jsx)($, {
                          label: `Deskripsi`,
                          htmlFor: `description`,
                          error: n.description,
                          children: (0, Z.jsx)(`textarea`, {
                              id: `description`,
                              name: `description`,
                              rows: 4,
                              defaultValue: r?.description ?? ``,
                              className: Q,
                          }),
                      }),
                      (0, Z.jsx)(ie, {
                          id: `is_active`,
                          defaultChecked: r?.is_active ?? !0,
                      }),
                      (0, Z.jsx)(s, { message: n.is_active }),
                      (0, Z.jsx)(c, {
                          disabled: t,
                          children: r ? `Simpan Perubahan` : `Tambah Produk`,
                      }),
                  ],
              });
          }),
          (t[6] = a),
          (t[7] = o),
          (t[8] = r),
          (t[9] = _))
        : (_ = t[9]);
    let v;
    return (
        t[10] !== g || t[11] !== _
            ? ((v = (0, Z.jsx)(i, {
                  ...g,
                  encType: `multipart/form-data`,
                  className: `max-w-xl space-y-6`,
                  children: _,
              })),
              (t[10] = g),
              (t[11] = _),
              (t[12] = v))
            : (v = t[12]),
        v
    );
}
function ue(e) {
    return (0, Z.jsx)(`option`, { value: e.id, children: e.name }, e.id);
}
export { le as n, ae as r, ce as t };
