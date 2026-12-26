import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import {
    a as t,
    c as n,
    f as r,
    h as ee,
    i,
    m as a,
    s as te,
} from './utils-CCYxXZOd.js';
import { t as ne } from './clock-C0E17vze.js';
import { t as re } from './createLucideIcon-D7caUD82.js';
import { t as ie } from './message-circle-YSPsdQXe.js';
import {
    at as ae,
    ct as oe,
    ft as se,
    ot as o,
    st as ce,
    yt as s,
} from './app-Cgxzksv1.js';
import { t as le } from './phone-BmflZcWX.js';
import { t as ue } from './search-BRCU3NsC.js';
import { t as de } from './sparkles-CfEGrSrP.js';
import { t as fe } from './button-BhvG6II_.js';
import { n as c, t as l } from './wayfinder-Dp7PqxvV.js';
var pe = re(`CircleHelp`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`path`, { d: `M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`, key: `1u773s` }],
        [`path`, { d: `M12 17h.01`, key: `p32p05` }],
    ]),
    u = re(`Grid2x2`, [
        [`path`, { d: `M12 3v18`, key: `108xh3` }],
        [`path`, { d: `M3 12h18`, key: `1i2n21` }],
        [
            `rect`,
            {
                x: `3`,
                y: `3`,
                width: `18`,
                height: `18`,
                rx: `2`,
                key: `h1oib`,
            },
        ],
    ]),
    me = re(`MapPin`, [
        [
            `path`,
            {
                d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
                key: `1r0f0z`,
            },
        ],
        [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
    ]),
    he = re(`PackageSearch`, [
        [
            `path`,
            {
                d: `M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14`,
                key: `e7tb2h`,
            },
        ],
        [`path`, { d: `m7.5 4.27 9 5.15`, key: `1c824w` }],
        [`polyline`, { points: `3.29 7 12 12 20.71 7`, key: `ousv84` }],
        [`line`, { x1: `12`, x2: `12`, y1: `22`, y2: `12`, key: `a4e8g8` }],
        [`circle`, { cx: `18.5`, cy: `15.5`, r: `2.5`, key: `b5zd12` }],
        [`path`, { d: `M20.27 17.27 22 19`, key: `1l4muz` }],
    ]),
    ge = re(`ShoppingCart`, [
        [`circle`, { cx: `8`, cy: `21`, r: `1`, key: `jimo8o` }],
        [`circle`, { cx: `19`, cy: `21`, r: `1`, key: `13723u` }],
        [
            `path`,
            {
                d: `M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12`,
                key: `9zh506`,
            },
        ],
    ]),
    d = e(a(), 1),
    _e = t(),
    f = (e) => ({ url: f.url(e), method: `get` });
((f.definition = { methods: [`get`, `head`], url: `/keranjang` }),
    (f.url = (e) => f.definition.url + c(e)),
    (f.get = (e) => ({ url: f.url(e), method: `get` })),
    (f.head = (e) => ({ url: f.url(e), method: `head` })));
var p = (e) => ({ action: f.url(e), method: `get` });
((p.get = (e) => ({ action: f.url(e), method: `get` })),
    (p.head = (e) => ({
        action: f.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (f.form = p));
var m = (e, t) => ({ url: m.url(e, t), method: `post` });
((m.definition = { methods: [`post`], url: `/keranjang/{product}` }),
    (m.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { product: e }),
            Array.isArray(e) && (e = { product: e[0] }),
            (e = l(e)));
        let n = { product: e.product };
        return (
            m.definition.url
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (m.post = (e, t) => ({ url: m.url(e, t), method: `post` })));
var ve = (e, t) => ({ action: m.url(e, t), method: `post` });
((ve.post = (e, t) => ({ action: m.url(e, t), method: `post` })),
    (m.form = ve));
var h = (e, t) => ({ url: h.url(e, t), method: `patch` });
((h.definition = { methods: [`patch`], url: `/keranjang/{product}` }),
    (h.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { product: e }),
            Array.isArray(e) && (e = { product: e[0] }),
            (e = l(e)));
        let n = { product: e.product };
        return (
            h.definition.url
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (h.patch = (e, t) => ({ url: h.url(e, t), method: `patch` })));
var g = (e, t) => ({
    action: h.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((g.patch = (e, t) => ({
    action: h.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (h.form = g));
var _ = (e, t) => ({ url: _.url(e, t), method: `delete` });
((_.definition = { methods: [`delete`], url: `/keranjang/{product}` }),
    (_.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { product: e }),
            Array.isArray(e) && (e = { product: e[0] }),
            (e = l(e)));
        let n = { product: e.product };
        return (
            _.definition.url
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (_.delete = (e, t) => ({ url: _.url(e, t), method: `delete` })));
var v = (e, t) => ({
    action: _.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((v.delete = (e, t) => ({
    action: _.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (_.form = v));
var ye = {
        index: Object.assign(f, f),
        store: Object.assign(m, m),
        update: Object.assign(h, h),
        destroy: Object.assign(_, _),
    },
    y = (e) => ({ url: y.url(e), method: `get` });
((y.definition = { methods: [`get`, `head`], url: `/checkout` }),
    (y.url = (e) => y.definition.url + c(e)),
    (y.get = (e) => ({ url: y.url(e), method: `get` })),
    (y.head = (e) => ({ url: y.url(e), method: `head` })));
var b = (e) => ({ action: y.url(e), method: `get` });
((b.get = (e) => ({ action: y.url(e), method: `get` })),
    (b.head = (e) => ({
        action: y.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (y.form = b));
var x = (e) => ({ url: x.url(e), method: `post` });
((x.definition = { methods: [`post`], url: `/checkout` }),
    (x.url = (e) => x.definition.url + c(e)),
    (x.post = (e) => ({ url: x.url(e), method: `post` })));
var S = (e) => ({ action: x.url(e), method: `post` });
((S.post = (e) => ({ action: x.url(e), method: `post` })), (x.form = S));
var C = { index: Object.assign(y, y), store: Object.assign(x, x) },
    w = (e, t) => ({ url: w.url(e, t), method: `post` });
((w.definition = { methods: [`post`], url: `/lacak/{order}/bukti` }),
    (w.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { order: e }),
            Array.isArray(e) && (e = { order: e[0] }),
            (e = l(e)));
        let n = { order: e.order };
        return (
            w.definition.url
                .replace(`{order}`, n.order.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (w.post = (e, t) => ({ url: w.url(e, t), method: `post` })));
var T = (e, t) => ({ action: w.url(e, t), method: `post` });
((T.post = (e, t) => ({ action: w.url(e, t), method: `post` })), (w.form = T));
var be = { store: Object.assign(w, w) },
    E = (e) => ({ url: E.url(e), method: `get` });
((E.definition = { methods: [`get`, `head`], url: `/lacak` }),
    (E.url = (e) => E.definition.url + c(e)),
    (E.get = (e) => ({ url: E.url(e), method: `get` })),
    (E.head = (e) => ({ url: E.url(e), method: `head` })));
var D = (e) => ({ action: E.url(e), method: `get` });
((D.get = (e) => ({ action: E.url(e), method: `get` })),
    (D.head = (e) => ({
        action: E.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (E.form = D));
var O = (e) => ({ url: O.url(e), method: `post` });
((O.definition = { methods: [`post`], url: `/lacak` }),
    (O.url = (e) => O.definition.url + c(e)),
    (O.post = (e) => ({ url: O.url(e), method: `post` })));
var k = (e) => ({ action: O.url(e), method: `post` });
((k.post = (e) => ({ action: O.url(e), method: `post` })), (O.form = k));
var A = (e, t) => ({ url: A.url(e, t), method: `get` });
((A.definition = { methods: [`get`, `head`], url: `/lacak/{order}/bukti` }),
    (A.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { order: e }),
            Array.isArray(e) && (e = { order: e[0] }),
            (e = l(e)));
        let n = { order: e.order };
        return (
            A.definition.url
                .replace(`{order}`, n.order.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (A.get = (e, t) => ({ url: A.url(e, t), method: `get` })),
    (A.head = (e, t) => ({ url: A.url(e, t), method: `head` })));
var j = (e, t) => ({ action: A.url(e, t), method: `get` });
((j.get = (e, t) => ({ action: A.url(e, t), method: `get` })),
    (j.head = (e, t) => ({
        action: A.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (A.form = j));
var M = (e, t) => ({ url: M.url(e, t), method: `get` });
((M.definition = { methods: [`get`, `head`], url: `/lacak/{order}` }),
    (M.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { order: e }),
            Array.isArray(e) && (e = { order: e[0] }),
            (e = l(e)));
        let n = { order: e.order };
        return (
            M.definition.url
                .replace(`{order}`, n.order.toString())
                .replace(/\/+$/, ``) + c(t)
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
var P = {
        index: Object.assign(E, E),
        lookup: Object.assign(O, O),
        proof: Object.assign(A, be),
        show: Object.assign(M, M),
    },
    F = (e) => ({ url: F.url(e), method: `get` });
((F.definition = { methods: [`get`, `head`], url: `/` }),
    (F.url = (e) => F.definition.url + c(e)),
    (F.get = (e) => ({ url: F.url(e), method: `get` })),
    (F.head = (e) => ({ url: F.url(e), method: `head` })));
var I = (e) => ({ action: F.url(e), method: `get` });
((I.get = (e) => ({ action: F.url(e), method: `get` })),
    (I.head = (e) => ({
        action: F.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (F.form = I));
var L = (e, t) => ({ url: L.url(e, t), method: `get` });
((L.definition = {
    methods: [`get`, `head`],
    url: `/media/products/{filename}`,
}),
    (L.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) &&
            (e = { filename: e }),
            Array.isArray(e) && (e = { filename: e[0] }),
            (e = l(e)));
        let n = { filename: e.filename };
        return (
            L.definition.url
                .replace(`{filename}`, n.filename.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (L.get = (e, t) => ({ url: L.url(e, t), method: `get` })),
    (L.head = (e, t) => ({ url: L.url(e, t), method: `head` })));
var R = (e, t) => ({ action: L.url(e, t), method: `get` });
((R.get = (e, t) => ({ action: L.url(e, t), method: `get` })),
    (R.head = (e, t) => ({
        action: L.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (L.form = R));
var z = (e, t) => ({ url: z.url(e, t), method: `get` });
((z.definition = { methods: [`get`, `head`], url: `/{product}` }),
    (z.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { product: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `slug` in e &&
                (e = { product: e.slug }),
            Array.isArray(e) && (e = { product: e[0] }),
            (e = l(e)));
        let n = {
            product: typeof e.product == `object` ? e.product.slug : e.product,
        };
        return (
            z.definition.url
                .replace(`{product}`, n.product.toString())
                .replace(/\/+$/, ``) + c(t)
        );
    }),
    (z.get = (e, t) => ({ url: z.url(e, t), method: `get` })),
    (z.head = (e, t) => ({ url: z.url(e, t), method: `head` })));
var B = (e, t) => ({ action: z.url(e, t), method: `get` });
((B.get = (e, t) => ({ action: z.url(e, t), method: `get` })),
    (B.head = (e, t) => ({
        action: z.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (z.form = B),
    Object.assign(F, F),
    Object.assign(L, L),
    Object.assign(ye, ye),
    Object.assign(C, C),
    Object.assign(P, P),
    Object.assign(z, z));
var V = i();
function H(e) {
    let t = (0, _e.c)(310),
        {
            store: i,
            cartCount: a,
            title: re,
            searchValue: c,
            onSearchChange: l,
            children: p,
        } = e,
        m = a === void 0 ? 0 : a,
        ve = c === void 0 ? `` : c,
        { flash: h } = r().props,
        { resolvedAppearance: g, updateAppearance: _ } = s(),
        [v, ye] = (0, d.useState)(ve),
        y;
    t[0] === i.phone
        ? (y = t[1])
        : ((y = i.phone ? i.phone.replace(/[^0-9]/g, ``) : ``),
          (t[0] = i.phone),
          (t[1] = y));
    let b = y,
        x = b
            ? `https://wa.me/${b}?text=${encodeURIComponent(`Halo ${i.name}, saya ingin bertanya mengenai produk.`)}`
            : null,
        S = i.template ?? `default`,
        C;
    t[2] !== g || t[3] !== _
        ? ((C = function () {
              _(g === `dark` ? `light` : `dark`);
          }),
          (t[2] = g),
          (t[3] = _),
          (t[4] = C))
        : (C = t[4]);
    let w = C,
        T;
    t[5] !== v || t[6] !== l
        ? ((T = function (e) {
              (e.preventDefault(),
                  l
                      ? l(v)
                      : ee.get(
                            F().url,
                            { search: v },
                            { preserveState: !0, preserveScroll: !1 },
                        ));
          }),
          (t[5] = v),
          (t[6] = l),
          (t[7] = T))
        : (T = t[7]);
    let be = T;
    if (S === `sepatu`) {
        let e = re ? `${re} — ${i.name}` : i.name,
            r;
        t[8] === e
            ? (r = t[9])
            : ((r = (0, V.jsx)(te, { title: e })), (t[8] = e), (t[9] = r));
        let ee;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ee = (0, V.jsx)(n, {
                  href: F(),
                  className: `underline underline-offset-2`,
                  children: `Lihat semua koleksi`,
              })),
              (t[10] = ee))
            : (ee = t[10]);
        let a;
        t[11] === i.name
            ? (a = t[12])
            : ((a = (0, V.jsxs)(`div`, {
                  className: `bg-[#0A6B4E] px-4 py-2 text-center text-xs font-semibold text-white`,
                  children: [
                      `Yeay, lagi ada promo spesial di `,
                      i.name,
                      `!`,
                      ` `,
                      ee,
                  ],
              })),
              (t[11] = i.name),
              (t[12] = a));
        let ne;
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ne = F()), (t[13] = ne))
            : (ne = t[13]);
        let oe;
        t[14] === i.name
            ? (oe = t[15])
            : ((oe = i.name.slice(0, 2).toUpperCase()),
              (t[14] = i.name),
              (t[15] = oe));
        let o;
        t[16] === oe
            ? (o = t[17])
            : ((o = (0, V.jsx)(`span`, {
                  className: `flex size-9 items-center justify-center rounded-xl bg-[#0A6B4E] text-sm font-black tracking-tight text-white`,
                  children: oe,
              })),
              (t[16] = oe),
              (t[17] = o));
        let s;
        t[18] === i.name
            ? (s = t[19])
            : ((s = (0, V.jsx)(`span`, {
                  className: `block max-w-[180px] truncate text-base font-extrabold tracking-tight text-[#0A6B4E] dark:text-[#34D399]`,
                  children: i.name,
              })),
              (t[18] = i.name),
              (t[19] = s));
        let de;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((de = (0, V.jsx)(`span`, {
                  className: `block max-w-[180px] truncate text-[11px] text-neutral-500 dark:text-neutral-400`,
                  children: `Official Store`,
              })),
              (t[20] = de))
            : (de = t[20]);
        let fe;
        t[21] === s
            ? (fe = t[22])
            : ((fe = (0, V.jsxs)(`span`, {
                  className: `min-w-0`,
                  children: [s, de],
              })),
              (t[21] = s),
              (t[22] = fe));
        let c;
        t[23] !== o || t[24] !== fe
            ? ((c = (0, V.jsxs)(n, {
                  href: ne,
                  className: `flex items-center gap-2.5`,
                  children: [o, fe],
              })),
              (t[23] = o),
              (t[24] = fe),
              (t[25] = c))
            : (c = t[25]);
        let l;
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((l = (e) => ye(e.target.value)), (t[26] = l))
            : (l = t[26]);
        let u;
        t[27] === v
            ? (u = t[28])
            : ((u = (0, V.jsx)(`input`, {
                  type: `search`,
                  value: v,
                  onChange: l,
                  placeholder: `Cari produk...`,
                  className: `h-9 w-48 rounded-full border border-neutral-200 bg-neutral-50 pr-9 pl-3.5 text-xs transition-all outline-none focus:w-60 focus:border-[#0A6B4E] focus:bg-white dark:border-[#24342E] dark:bg-[#15201C] dark:focus:border-[#34D399]`,
              })),
              (t[27] = v),
              (t[28] = u));
        let ge;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ge = (0, V.jsx)(`button`, {
                  type: `submit`,
                  'aria-label': `Cari produk`,
                  className: `absolute top-1/2 right-2.5 -translate-y-1/2 text-neutral-400 hover:text-[#0A6B4E]`,
                  children: (0, V.jsx)(ue, { className: `size-3.5` }),
              })),
              (t[29] = ge))
            : (ge = t[29]);
        let d;
        t[30] !== be || t[31] !== u
            ? ((d = (0, V.jsxs)(`form`, {
                  onSubmit: be,
                  className: `relative hidden sm:block`,
                  children: [u, ge],
              })),
              (t[30] = be),
              (t[31] = u),
              (t[32] = d))
            : (d = t[32]);
        let _e;
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((_e = E()), (t[33] = _e))
            : (_e = t[33]);
        let ve;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ve = (0, V.jsxs)(n, {
                  href: _e,
                  className: `hidden h-9 items-center gap-1.5 rounded-full border border-neutral-200 px-3 text-xs font-medium text-neutral-700 transition-colors hover:border-[#0A6B4E] hover:text-[#0A6B4E] md:inline-flex dark:border-[#24342E] dark:text-neutral-300`,
                  children: [
                      (0, V.jsx)(he, { className: `size-3.5` }),
                      `Lacak`,
                  ],
              })),
              (t[34] = ve))
            : (ve = t[34]);
        let _;
        t[35] === g
            ? (_ = t[36])
            : ((_ =
                  g === `dark`
                      ? (0, V.jsx)(ae, { className: `size-4` })
                      : (0, V.jsx)(se, { className: `size-4` })),
              (t[35] = g),
              (t[36] = _));
        let y;
        t[37] !== _ || t[38] !== w
            ? ((y = (0, V.jsx)(`button`, {
                  type: `button`,
                  onClick: w,
                  'aria-label': `Ganti tema`,
                  className: `flex size-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-[#24342E] dark:text-neutral-300 dark:hover:bg-[#192622]`,
                  children: _,
              })),
              (t[37] = _),
              (t[38] = w),
              (t[39] = y))
            : (y = t[39]);
        let b;
        t[40] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((b = f()), (t[40] = b))
            : (b = t[40]);
        let S, C;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((S = (0, V.jsx)(ce, { className: `size-4` })),
              (C = (0, V.jsx)(`span`, {
                  className: `hidden sm:inline`,
                  children: `Keranjang`,
              })),
              (t[41] = S),
              (t[42] = C))
            : ((S = t[41]), (C = t[42]));
        let T;
        t[43] === m
            ? (T = t[44])
            : ((T =
                  m > 0 &&
                  (0, V.jsx)(`span`, {
                      className: `flex size-5 items-center justify-center rounded-full bg-[#FFD400] text-[10px] font-extrabold text-[#063F2E]`,
                      children: m,
                  })),
              (t[43] = m),
              (t[44] = T));
        let D;
        t[45] === T
            ? (D = t[46])
            : ((D = (0, V.jsxs)(n, {
                  href: b,
                  className: `inline-flex h-9 items-center gap-2 rounded-full bg-[#0A6B4E] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#08553E]`,
                  children: [S, C, T],
              })),
              (t[45] = T),
              (t[46] = D));
        let O;
        t[47] !== d || t[48] !== y || t[49] !== D
            ? ((O = (0, V.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [d, ve, y, D],
              })),
              (t[47] = d),
              (t[48] = y),
              (t[49] = D),
              (t[50] = O))
            : (O = t[50]);
        let k;
        t[51] !== c || t[52] !== O
            ? ((k = (0, V.jsx)(`header`, {
                  className: `sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md dark:border-[#1E2B26] dark:bg-[#101816]/95`,
                  children: (0, V.jsxs)(`div`, {
                      className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8`,
                      children: [c, O],
                  }),
              })),
              (t[51] = c),
              (t[52] = O),
              (t[53] = k))
            : (k = t[53]);
        let A;
        t[54] === h
            ? (A = t[55])
            : ((A =
                  h?.success &&
                  (0, V.jsx)(`div`, {
                      className: `mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8`,
                      children: (0, V.jsx)(`div`, {
                          className: `rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200`,
                          children: h.success,
                      }),
                  })),
              (t[54] = h),
              (t[55] = A));
        let j;
        t[56] === p
            ? (j = t[57])
            : ((j = (0, V.jsx)(`main`, {
                  className: `mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8`,
                  children: p,
              })),
              (t[56] = p),
              (t[57] = j));
        let M;
        t[58] === i.name
            ? (M = t[59])
            : ((M = (0, V.jsx)(`p`, {
                  className: `text-lg font-extrabold tracking-tight text-white`,
                  children: i.name,
              })),
              (t[58] = i.name),
              (t[59] = M));
        let N =
                i.description ||
                `Belanja produk berkualitas langsung dari etalase resmi kami.`,
            P;
        t[60] === N
            ? (P = t[61])
            : ((P = (0, V.jsx)(`p`, {
                  className: `mt-2 text-xs leading-relaxed text-emerald-100/80`,
                  children: N,
              })),
              (t[60] = N),
              (t[61] = P));
        let I;
        t[62] !== M || t[63] !== P
            ? ((I = (0, V.jsxs)(`div`, { children: [M, P] })),
              (t[62] = M),
              (t[63] = P),
              (t[64] = I))
            : (I = t[64]);
        let L;
        t[65] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((L = (0, V.jsx)(`p`, {
                  className: `text-xs font-bold tracking-wider text-[#FFD400] uppercase`,
                  children: `Navigasi`,
              })),
              (t[65] = L))
            : (L = t[65]);
        let R;
        t[66] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((R = (0, V.jsx)(`li`, {
                  children: (0, V.jsx)(n, {
                      href: F(),
                      className: `hover:text-white`,
                      children: `Beranda Etalase`,
                  }),
              })),
              (t[66] = R))
            : (R = t[66]);
        let z;
        t[67] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((z = f()), (t[67] = z))
            : (z = t[67]);
        let B;
        t[68] === m
            ? (B = t[69])
            : ((B = (0, V.jsx)(`li`, {
                  children: (0, V.jsxs)(n, {
                      href: z,
                      className: `hover:text-white`,
                      children: [`Keranjang Belanja (`, m, `)`],
                  }),
              })),
              (t[68] = m),
              (t[69] = B));
        let H;
        t[70] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((H = (0, V.jsx)(`li`, {
                  children: (0, V.jsx)(n, {
                      href: E(),
                      className: `hover:text-white`,
                      children: `Lacak Pesanan`,
                  }),
              })),
              (t[70] = H))
            : (H = t[70]);
        let U;
        t[71] === B
            ? (U = t[72])
            : ((U = (0, V.jsxs)(`div`, {
                  children: [
                      L,
                      (0, V.jsxs)(`ul`, {
                          className: `mt-3 space-y-2 text-xs text-emerald-100/90`,
                          children: [R, B, H],
                      }),
                  ],
              })),
              (t[71] = B),
              (t[72] = U));
        let W;
        t[73] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((W = (0, V.jsx)(`p`, {
                  className: `text-xs font-bold tracking-wider text-[#FFD400] uppercase`,
                  children: `Hubungi Kami`,
              })),
              (t[73] = W))
            : (W = t[73]);
        let G;
        t[74] === i.phone
            ? (G = t[75])
            : ((G =
                  i.phone &&
                  (0, V.jsxs)(`p`, {
                      className: `flex items-center gap-2`,
                      children: [
                          (0, V.jsx)(le, {
                              className: `size-3.5 text-[#FFD400]`,
                          }),
                          (0, V.jsx)(`span`, { children: i.phone }),
                      ],
                  })),
              (t[74] = i.phone),
              (t[75] = G));
        let K;
        t[76] === i.address
            ? (K = t[77])
            : ((K =
                  i.address &&
                  (0, V.jsxs)(`p`, {
                      className: `flex items-start gap-2`,
                      children: [
                          (0, V.jsx)(me, {
                              className: `mt-0.5 size-3.5 shrink-0 text-[#FFD400]`,
                          }),
                          (0, V.jsx)(`span`, { children: i.address }),
                      ],
                  })),
              (t[76] = i.address),
              (t[77] = K));
        let q;
        t[78] !== G || t[79] !== K
            ? ((q = (0, V.jsxs)(`div`, {
                  children: [
                      W,
                      (0, V.jsxs)(`div`, {
                          className: `mt-3 space-y-2 text-xs text-emerald-100/90`,
                          children: [G, K],
                      }),
                  ],
              })),
              (t[78] = G),
              (t[79] = K),
              (t[80] = q))
            : (q = t[80]);
        let J;
        t[81] !== I || t[82] !== U || t[83] !== q
            ? ((J = (0, V.jsxs)(`div`, {
                  className: `mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8`,
                  children: [I, U, q],
              })),
              (t[81] = I),
              (t[82] = U),
              (t[83] = q),
              (t[84] = J))
            : (J = t[84]);
        let Y;
        t[85] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((Y = new Date().getFullYear()), (t[85] = Y))
            : (Y = t[85]);
        let X;
        t[86] !== i.name || t[87] !== Y
            ? ((X = (0, V.jsxs)(`span`, {
                  children: [`© `, Y, ` `, i.name, `. All rights reserved.`],
              })),
              (t[86] = i.name),
              (t[87] = Y),
              (t[88] = X))
            : (X = t[88]);
        let Z;
        t[89] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((Z = (0, V.jsx)(`span`, {
                  children: `Pengiriman ke seluruh Indonesia`,
              })),
              (t[89] = Z))
            : (Z = t[89]);
        let Q;
        t[90] === X
            ? (Q = t[91])
            : ((Q = (0, V.jsx)(`div`, {
                  className: `border-t border-white/10`,
                  children: (0, V.jsxs)(`div`, {
                      className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-emerald-200/80 sm:px-6 lg:px-8`,
                      children: [X, Z],
                  }),
              })),
              (t[90] = X),
              (t[91] = Q));
        let $;
        t[92] !== J || t[93] !== Q
            ? (($ = (0, V.jsxs)(`footer`, {
                  className: `mt-12 bg-[#063F2E] text-emerald-50`,
                  children: [J, Q],
              })),
              (t[92] = J),
              (t[93] = Q),
              (t[94] = $))
            : ($ = t[94]);
        let xe;
        t[95] === x
            ? (xe = t[96])
            : ((xe =
                  x &&
                  (0, V.jsxs)(`div`, {
                      className: `fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2`,
                      children: [
                          (0, V.jsx)(`a`, {
                              href: x,
                              target: `_blank`,
                              rel: `noreferrer`,
                              'aria-label': `Chat WhatsApp`,
                              className: `flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105`,
                              children: (0, V.jsx)(ie, { className: `size-6` }),
                          }),
                          (0, V.jsxs)(`a`, {
                              href: x,
                              target: `_blank`,
                              rel: `noreferrer`,
                              className: `inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#063F2E] shadow-md transition-colors hover:bg-[#EAB308]`,
                              children: [
                                  (0, V.jsx)(pe, { className: `size-3.5` }),
                                  `Bantuan`,
                              ],
                          }),
                      ],
                  })),
              (t[95] = x),
              (t[96] = xe));
        let Se;
        t[97] !== k ||
        t[98] !== A ||
        t[99] !== j ||
        t[100] !== $ ||
        t[101] !== xe ||
        t[102] !== a
            ? ((Se = (0, V.jsxs)(`div`, {
                  className: `flex min-h-screen flex-col bg-white text-[#111827] selection:bg-[#0A6B4E] selection:text-white dark:bg-[#0C1110] dark:text-[#F3F4F6]`,
                  children: [a, k, A, j, $, xe],
              })),
              (t[97] = k),
              (t[98] = A),
              (t[99] = j),
              (t[100] = $),
              (t[101] = xe),
              (t[102] = a),
              (t[103] = Se))
            : (Se = t[103]);
        let Ce;
        return (
            t[104] !== Se || t[105] !== r
                ? ((Ce = (0, V.jsxs)(V.Fragment, { children: [r, Se] })),
                  (t[104] = Se),
                  (t[105] = r),
                  (t[106] = Ce))
                : (Ce = t[106]),
            Ce
        );
    }
    if (S === `mizanstore`) {
        let e = re ? `${re} — ${i.name}` : i.name,
            r;
        t[107] === e
            ? (r = t[108])
            : ((r = (0, V.jsx)(te, { title: e })), (t[107] = e), (t[108] = r));
        let ee = i.address || `Pengiriman ke seluruh Indonesia`,
            a;
        t[109] === ee
            ? (a = t[110])
            : ((a = (0, V.jsx)(`span`, {
                  className: `truncate`,
                  children: ee,
              })),
              (t[109] = ee),
              (t[110] = a));
        let ne;
        t[111] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ne = E()), (t[111] = ne))
            : (ne = t[111]);
        let oe;
        t[112] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((oe = (0, V.jsxs)(n, {
                  href: ne,
                  className: `inline-flex items-center gap-1 hover:text-[#E03131]`,
                  children: [
                      (0, V.jsx)(he, { className: `size-3` }),
                      `Tracking Order`,
                  ],
              })),
              (t[112] = oe))
            : (oe = t[112]);
        let o;
        t[113] === g
            ? (o = t[114])
            : ((o =
                  g === `dark`
                      ? (0, V.jsx)(ae, { className: `size-3.5` })
                      : (0, V.jsx)(se, { className: `size-3.5` })),
              (t[113] = g),
              (t[114] = o));
        let s;
        t[115] !== o || t[116] !== w
            ? ((s = (0, V.jsxs)(`div`, {
                  className: `flex items-center gap-4`,
                  children: [
                      oe,
                      (0, V.jsx)(`button`, {
                          type: `button`,
                          onClick: w,
                          'aria-label': `Ganti tema`,
                          className: `inline-flex items-center gap-1 hover:text-[#E03131]`,
                          children: o,
                      }),
                  ],
              })),
              (t[115] = o),
              (t[116] = w),
              (t[117] = s))
            : (s = t[117]);
        let de;
        t[118] !== s || t[119] !== a
            ? ((de = (0, V.jsx)(`div`, {
                  className: `border-b border-neutral-100 bg-neutral-50/80 text-[11px] text-neutral-500 dark:border-neutral-800 dark:bg-[#16161A] dark:text-neutral-400`,
                  children: (0, V.jsxs)(`div`, {
                      className: `mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8`,
                      children: [a, s],
                  }),
              })),
              (t[118] = s),
              (t[119] = a),
              (t[120] = de))
            : (de = t[120]);
        let fe;
        t[121] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((fe = F()), (t[121] = fe))
            : (fe = t[121]);
        let c;
        t[122] === i.name
            ? (c = t[123])
            : ((c = (0, V.jsx)(n, {
                  href: fe,
                  className: `shrink-0 text-xl font-black tracking-tight text-[#E03131] sm:text-2xl dark:text-[#FF6B6B]`,
                  children: i.name,
              })),
              (t[122] = i.name),
              (t[123] = c));
        let l;
        t[124] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((l = (e) => ye(e.target.value)), (t[124] = l))
            : (l = t[124]);
        let pe = `Cari produk di ${i.name}...`,
            u;
        t[125] !== v || t[126] !== pe
            ? ((u = (0, V.jsx)(`input`, {
                  type: `search`,
                  value: v,
                  onChange: l,
                  placeholder: pe,
                  className: `h-10 w-full rounded-full border border-neutral-200 bg-[#F5F5F7] pr-11 pl-4 text-sm transition-colors outline-none focus:border-[#E03131] focus:bg-white dark:border-neutral-700 dark:bg-[#1E1E24] dark:focus:border-[#FF6B6B]`,
              })),
              (t[125] = v),
              (t[126] = pe),
              (t[127] = u))
            : (u = t[127]);
        let ge;
        t[128] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ge = (0, V.jsx)(`button`, {
                  type: `submit`,
                  'aria-label': `Cari produk`,
                  className: `absolute top-1/2 right-1.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-[#E03131] hover:text-white`,
                  children: (0, V.jsx)(ue, { className: `size-4` }),
              })),
              (t[128] = ge))
            : (ge = t[128]);
        let d;
        t[129] === u
            ? (d = t[130])
            : ((d = (0, V.jsxs)(`div`, {
                  className: `relative mx-auto max-w-2xl`,
                  children: [u, ge],
              })),
              (t[129] = u),
              (t[130] = d));
        let _e;
        t[131] !== be || t[132] !== d
            ? ((_e = (0, V.jsx)(`form`, {
                  onSubmit: be,
                  className: `order-3 w-full md:order-2 md:flex-1`,
                  children: d,
              })),
              (t[131] = be),
              (t[132] = d),
              (t[133] = _e))
            : (_e = t[133]);
        let ve;
        t[134] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((ve = f()), (t[134] = ve))
            : (ve = t[134]);
        let _;
        t[135] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((_ = (0, V.jsx)(ce, {
                  className: `size-4 text-[#E03131] dark:text-[#FF6B6B]`,
              })),
              (t[135] = _))
            : (_ = t[135]);
        let y;
        t[136] === m
            ? (y = t[137])
            : ((y = (0, V.jsx)(`div`, {
                  className: `order-2 ml-auto flex shrink-0 items-center gap-3 text-xs font-medium text-neutral-600 md:order-3 md:ml-0 dark:text-neutral-300`,
                  children: (0, V.jsxs)(n, {
                      href: ve,
                      className: `inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-2 transition-colors hover:border-[#E03131] hover:text-[#E03131] dark:border-neutral-700`,
                      children: [
                          _,
                          (0, V.jsxs)(`span`, { children: [m, ` item`] }),
                      ],
                  }),
              })),
              (t[136] = m),
              (t[137] = y));
        let b;
        t[138] !== c || t[139] !== _e || t[140] !== y
            ? ((b = (0, V.jsx)(`header`, {
                  className: `sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#141418]/95`,
                  children: (0, V.jsx)(`div`, {
                      className: `mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8`,
                      children: (0, V.jsxs)(`div`, {
                          className: `flex flex-wrap items-center gap-4 md:flex-nowrap`,
                          children: [c, _e, y],
                      }),
                  }),
              })),
              (t[138] = c),
              (t[139] = _e),
              (t[140] = y),
              (t[141] = b))
            : (b = t[141]);
        let S;
        t[142] === h
            ? (S = t[143])
            : ((S =
                  h?.success &&
                  (0, V.jsx)(`div`, {
                      className: `mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8`,
                      children: (0, V.jsx)(`div`, {
                          className: `rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:border-green-900 dark:bg-green-950/60 dark:text-green-200`,
                          children: h.success,
                      }),
                  })),
              (t[142] = h),
              (t[143] = S));
        let C;
        t[144] === p
            ? (C = t[145])
            : ((C = (0, V.jsx)(`main`, {
                  className: `mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8`,
                  children: p,
              })),
              (t[144] = p),
              (t[145] = C));
        let T;
        t[146] === i.name
            ? (T = t[147])
            : ((T = (0, V.jsx)(`p`, {
                  className: `text-2xl font-black tracking-tight`,
                  children: i.name,
              })),
              (t[146] = i.name),
              (t[147] = T));
        let D;
        t[148] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((D = (0, V.jsx)(`p`, {
                  className: `mt-4 text-xs font-bold tracking-wider text-white/80 uppercase`,
                  children: `Contact Us`,
              })),
              (t[148] = D))
            : (D = t[148]);
        let O;
        t[149] === i.phone
            ? (O = t[150])
            : ((O =
                  i.phone &&
                  (0, V.jsxs)(`p`, {
                      className: `flex items-center gap-2`,
                      children: [
                          (0, V.jsx)(le, { className: `size-3.5` }),
                          (0, V.jsx)(`span`, { children: i.phone }),
                      ],
                  })),
              (t[149] = i.phone),
              (t[150] = O));
        let k;
        t[151] === x
            ? (k = t[152])
            : ((k =
                  x &&
                  (0, V.jsxs)(`a`, {
                      href: x,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `inline-flex items-center gap-2 underline underline-offset-2 hover:text-white`,
                      children: [
                          (0, V.jsx)(ie, { className: `size-3.5` }),
                          `Chat WhatsApp Customer Service`,
                      ],
                  })),
              (t[151] = x),
              (t[152] = k));
        let A;
        t[153] !== O || t[154] !== k
            ? ((A = (0, V.jsxs)(`div`, {
                  className: `mt-2.5 space-y-2 text-xs text-white/90`,
                  children: [O, k],
              })),
              (t[153] = O),
              (t[154] = k),
              (t[155] = A))
            : (A = t[155]);
        let j;
        t[156] !== T || t[157] !== A
            ? ((j = (0, V.jsxs)(`div`, { children: [T, D, A] })),
              (t[156] = T),
              (t[157] = A),
              (t[158] = j))
            : (j = t[158]);
        let M;
        t[159] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((M = (0, V.jsx)(`p`, {
                  className: `font-bold text-white`,
                  children: `Bantuan`,
              })),
              (t[159] = M))
            : (M = t[159]);
        let N;
        t[160] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((N = (0, V.jsx)(`li`, {
                  children: (0, V.jsx)(n, {
                      href: F(),
                      className: `hover:text-white`,
                      children: `Semua Produk`,
                  }),
              })),
              (t[160] = N))
            : (N = t[160]);
        let P;
        t[161] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((P = (0, V.jsx)(`li`, {
                  children: (0, V.jsx)(n, {
                      href: f(),
                      className: `hover:text-white`,
                      children: `Keranjang Belanja`,
                  }),
              })),
              (t[161] = P))
            : (P = t[161]);
        let I;
        t[162] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((I = (0, V.jsxs)(`div`, {
                  className: `text-xs`,
                  children: [
                      M,
                      (0, V.jsxs)(`ul`, {
                          className: `mt-3 space-y-2 text-white/85`,
                          children: [
                              N,
                              P,
                              (0, V.jsx)(`li`, {
                                  children: (0, V.jsx)(n, {
                                      href: E(),
                                      className: `hover:text-white`,
                                      children: `Lacak Pesanan`,
                                  }),
                              }),
                          ],
                      }),
                  ],
              })),
              (t[162] = I))
            : (I = t[162]);
        let L;
        t[163] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((L = (0, V.jsx)(me, { className: `size-3.5` })), (t[163] = L))
            : (L = t[163]);
        let R;
        t[164] === i.name
            ? (R = t[165])
            : ((R = (0, V.jsxs)(`p`, {
                  className: `flex items-center gap-1.5 text-xs font-bold text-[#D92B2B]`,
                  children: [L, i.name],
              })),
              (t[164] = i.name),
              (t[165] = R));
        let z =
                i.address ||
                `Pengiriman cepat dan aman ke seluruh wilayah Indonesia.`,
            B;
        t[166] === z
            ? (B = t[167])
            : ((B = (0, V.jsx)(`p`, {
                  className: `mt-2 text-xs leading-relaxed text-neutral-600`,
                  children: z,
              })),
              (t[166] = z),
              (t[167] = B));
        let H;
        t[168] === i.phone
            ? (H = t[169])
            : ((H =
                  i.phone &&
                  (0, V.jsx)(`p`, {
                      className: `mt-2 font-mono text-xs font-semibold text-neutral-800`,
                      children: i.phone,
                  })),
              (t[168] = i.phone),
              (t[169] = H));
        let U;
        t[170] !== R || t[171] !== B || t[172] !== H
            ? ((U = (0, V.jsx)(`div`, {
                  children: (0, V.jsxs)(`div`, {
                      className: `rounded-xl bg-white p-4 text-[#1F2937] shadow-sm`,
                      children: [R, B, H],
                  }),
              })),
              (t[170] = R),
              (t[171] = B),
              (t[172] = H),
              (t[173] = U))
            : (U = t[173]);
        let W;
        t[174] !== j || t[175] !== U
            ? ((W = (0, V.jsxs)(`div`, {
                  className: `mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8`,
                  children: [j, I, U],
              })),
              (t[174] = j),
              (t[175] = U),
              (t[176] = W))
            : (W = t[176]);
        let G;
        t[177] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((G = new Date().getFullYear()), (t[177] = G))
            : (G = t[177]);
        let K;
        t[178] === i.name
            ? (K = t[179])
            : ((K = i.name.toUpperCase()), (t[178] = i.name), (t[179] = K));
        let q;
        t[180] !== G || t[181] !== K
            ? ((q = (0, V.jsxs)(`span`, {
                  children: [`© `, G, ` `, K, `. All Rights Reserved.`],
              })),
              (t[180] = G),
              (t[181] = K),
              (t[182] = q))
            : (q = t[182]);
        let J;
        t[183] === x
            ? (J = t[184])
            : ((J =
                  x &&
                  (0, V.jsxs)(`a`, {
                      href: x,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 font-bold text-white transition-colors hover:bg-[#1FB857]`,
                      children: [
                          (0, V.jsx)(ie, { className: `size-3.5` }),
                          `WhatsApp Kami`,
                      ],
                  })),
              (t[183] = x),
              (t[184] = J));
        let Y;
        t[185] !== q || t[186] !== J
            ? ((Y = (0, V.jsx)(`div`, {
                  className: `bg-[#B91C1C]`,
                  children: (0, V.jsxs)(`div`, {
                      className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/85 sm:px-6 lg:px-8`,
                      children: [q, J],
                  }),
              })),
              (t[185] = q),
              (t[186] = J),
              (t[187] = Y))
            : (Y = t[187]);
        let X;
        t[188] !== W || t[189] !== Y
            ? ((X = (0, V.jsxs)(`footer`, {
                  className: `mt-10 bg-[#D92B2B] text-white`,
                  children: [W, Y],
              })),
              (t[188] = W),
              (t[189] = Y),
              (t[190] = X))
            : (X = t[190]);
        let Z;
        t[191] !== de ||
        t[192] !== b ||
        t[193] !== S ||
        t[194] !== C ||
        t[195] !== X
            ? ((Z = (0, V.jsxs)(`div`, {
                  className: `flex min-h-screen flex-col bg-white text-[#1F2937] selection:bg-[#E03131] selection:text-white dark:bg-[#111114] dark:text-[#F3F4F6]`,
                  children: [de, b, S, C, X],
              })),
              (t[191] = de),
              (t[192] = b),
              (t[193] = S),
              (t[194] = C),
              (t[195] = X),
              (t[196] = Z))
            : (Z = t[196]);
        let Q;
        return (
            t[197] !== Z || t[198] !== r
                ? ((Q = (0, V.jsxs)(V.Fragment, { children: [r, Z] })),
                  (t[197] = Z),
                  (t[198] = r),
                  (t[199] = Q))
                : (Q = t[199]),
            Q
        );
    }
    let D = re ? `${re} — ${i.name}` : i.name,
        O;
    t[200] === D
        ? (O = t[201])
        : ((O = (0, V.jsx)(te, { title: D })), (t[200] = D), (t[201] = O));
    let k;
    t[202] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, V.jsx)(me, { className: `size-3 text-[#0077FF]` })),
          (t[202] = k))
        : (k = t[202]);
    let A = i.address || `Pengiriman ke Seluruh Indonesia`,
        j;
    t[203] === A
        ? (j = t[204])
        : ((j = (0, V.jsx)(`div`, {
              className: `flex items-center gap-4`,
              children: (0, V.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                      k,
                      (0, V.jsx)(`span`, {
                          className: `truncate`,
                          children: A,
                      }),
                  ],
              }),
          })),
          (t[203] = A),
          (t[204] = j));
    let M;
    t[205] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = E()), (t[205] = M))
        : (M = t[205]);
    let N;
    t[206] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, V.jsxs)(n, {
              href: M,
              className: `inline-flex items-center gap-1 hover:text-[#0077FF]`,
              children: [
                  (0, V.jsx)(he, { className: `size-3` }),
                  `Lacak Pesanan`,
              ],
          })),
          (t[206] = N))
        : (N = t[206]);
    let P;
    t[207] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, V.jsxs)(`div`, {
              className: `flex items-center gap-4 font-medium`,
              children: [
                  N,
                  (0, V.jsxs)(`span`, {
                      className: `hidden items-center gap-1 sm:inline-flex`,
                      children: [
                          (0, V.jsx)(oe, {
                              className: `size-3 text-[#0077FF]`,
                          }),
                          `100% Terjamin`,
                      ],
                  }),
              ],
          })),
          (t[207] = P))
        : (P = t[207]);
    let I;
    t[208] === j
        ? (I = t[209])
        : ((I = (0, V.jsx)(`div`, {
              className: `border-b border-[#EFEFEF] bg-[#F5F5F5] text-[#555555] dark:border-[#1E232E] dark:bg-[#14171F] dark:text-[#9CA3AF]`,
              children: (0, V.jsxs)(`div`, {
                  className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8`,
                  children: [j, P],
              }),
          })),
          (t[208] = j),
          (t[209] = I));
    let L;
    t[210] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = F()), (t[210] = L))
        : (L = t[210]);
    let R;
    t[211] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, V.jsx)(`span`, {
              className: `flex size-9 items-center justify-center rounded-xl bg-[#0077FF] text-white`,
              children: (0, V.jsx)(o, { className: `size-4` }),
          })),
          (t[211] = R))
        : (R = t[211]);
    let z;
    t[212] === i.name
        ? (z = t[213])
        : ((z = (0, V.jsx)(`span`, {
              className: `block max-w-[160px] truncate text-base leading-tight font-extrabold tracking-tight text-[#0077FF] sm:max-w-[200px] sm:text-lg dark:text-[#60A5FA]`,
              children: i.name,
          })),
          (t[212] = i.name),
          (t[213] = z));
    let B;
    t[214] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, V.jsx)(`span`, {
              className: `block max-w-[160px] truncate text-[10px] font-medium text-[#6B7280] sm:max-w-[200px] dark:text-[#9CA3AF]`,
              children: `Belanja Mudah & Terjangkau`,
          })),
          (t[214] = B))
        : (B = t[214]);
    let H;
    t[215] === z
        ? (H = t[216])
        : ((H = (0, V.jsxs)(n, {
              href: L,
              className: `flex shrink-0 items-center gap-2.5`,
              children: [
                  R,
                  (0, V.jsxs)(`span`, {
                      className: `min-w-0`,
                      children: [z, B],
                  }),
              ],
          })),
          (t[215] = z),
          (t[216] = H));
    let W;
    t[217] === l
        ? (W = t[218])
        : ((W = (e) => {
              (ye(e.target.value), l && l(e.target.value));
          }),
          (t[217] = l),
          (t[218] = W));
    let G = `Cari produk di ${i.name}...`,
        K = `Cari produk di ${i.name}`,
        q;
    t[219] !== v || t[220] !== W || t[221] !== G || t[222] !== K
        ? ((q = (0, V.jsx)(`input`, {
              type: `search`,
              value: v,
              onChange: W,
              placeholder: G,
              'aria-label': K,
              className: `h-10 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-[#9CA3AF]`,
          })),
          (t[219] = v),
          (t[220] = W),
          (t[221] = G),
          (t[222] = K),
          (t[223] = q))
        : (q = t[223]);
    let J;
    t[224] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, V.jsx)(`button`, {
              type: `submit`,
              'aria-label': `Cari produk`,
              className: `flex h-10 items-center justify-center px-3.5 text-[#555555] transition-colors hover:text-[#0077FF] dark:text-[#9CA3AF]`,
              children: (0, V.jsx)(ue, { className: `size-4` }),
          })),
          (t[224] = J))
        : (J = t[224]);
    let Y;
    t[225] !== be || t[226] !== q
        ? ((Y = (0, V.jsxs)(`form`, {
              onSubmit: be,
              className: `order-3 flex w-full items-center overflow-hidden rounded-xl border border-[#E2E5EC] bg-[#F8F9FB] focus-within:border-[#0077FF] focus-within:bg-white md:order-2 md:flex-1 dark:border-[#2C3342] dark:bg-[#0F1115]`,
              children: [q, J],
          })),
          (t[225] = be),
          (t[226] = q),
          (t[227] = Y))
        : (Y = t[227]);
    let X = g === `dark` ? `Aktifkan mode terang` : `Aktifkan mode gelap`,
        Z = g === `dark` ? `Mode Terang` : `Mode Gelap`,
        Q;
    t[228] === g
        ? (Q = t[229])
        : ((Q =
              g === `dark`
                  ? (0, V.jsx)(ae, { className: `size-4` })
                  : (0, V.jsx)(se, { className: `size-4` })),
          (t[228] = g),
          (t[229] = Q));
    let $;
    t[230] !== X || t[231] !== Z || t[232] !== Q || t[233] !== w
        ? (($ = (0, V.jsx)(fe, {
              type: `button`,
              variant: `ghost`,
              size: `icon`,
              onClick: w,
              'aria-label': X,
              title: Z,
              className: `rounded-xl text-[#4B5563] hover:bg-[#F3F4F6] dark:text-[#D1D5DB] dark:hover:bg-[#232834]`,
              children: Q,
          })),
          (t[230] = X),
          (t[231] = Z),
          (t[232] = Q),
          (t[233] = w),
          (t[234] = $))
        : ($ = t[234]);
    let xe;
    t[235] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((xe = E()), (t[235] = xe))
        : (xe = t[235]);
    let Se;
    t[236] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Se = (0, V.jsxs)(n, {
              href: xe,
              prefetch: !0,
              className: `hidden flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F5F7FA] hover:text-[#0077FF] sm:flex dark:text-[#D1D5DB] dark:hover:bg-[#232834]`,
              children: [
                  (0, V.jsx)(he, { className: `size-4` }),
                  (0, V.jsx)(`span`, { children: `Lacak` }),
              ],
          })),
          (t[236] = Se))
        : (Se = t[236]);
    let Ce;
    t[237] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ce = f()), (t[237] = Ce))
        : (Ce = t[237]);
    let we;
    t[238] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = (0, V.jsx)(ge, { className: `size-4` })), (t[238] = we))
        : (we = t[238]);
    let Te;
    t[239] === m
        ? (Te = t[240])
        : ((Te =
              m > 0 &&
              (0, V.jsx)(`span`, {
                  className: `absolute -top-2 -right-2.5 inline-flex min-w-4 items-center justify-center rounded-full border border-white bg-[#FF8633] px-1 font-mono text-[10px] leading-tight font-bold text-white tabular-nums dark:border-[#171A21]`,
                  children: m,
              })),
          (t[239] = m),
          (t[240] = Te));
    let Ee;
    t[241] === Te
        ? (Ee = t[242])
        : ((Ee = (0, V.jsxs)(`span`, {
              className: `relative`,
              children: [we, Te],
          })),
          (t[241] = Te),
          (t[242] = Ee));
    let De;
    t[243] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((De = (0, V.jsx)(`span`, { children: `Keranjang` })), (t[243] = De))
        : (De = t[243]);
    let Oe;
    t[244] === Ee
        ? (Oe = t[245])
        : ((Oe = (0, V.jsxs)(n, {
              href: Ce,
              prefetch: !0,
              className: `relative flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F5F7FA] hover:text-[#0077FF] dark:text-[#D1D5DB] dark:hover:bg-[#232834]`,
              children: [Ee, De],
          })),
          (t[244] = Ee),
          (t[245] = Oe));
    let ke;
    t[246] !== $ || t[247] !== Oe
        ? ((ke = (0, V.jsxs)(`nav`, {
              className: `order-2 ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:order-3 md:ml-0`,
              children: [$, Se, Oe],
          })),
          (t[246] = $),
          (t[247] = Oe),
          (t[248] = ke))
        : (ke = t[248]);
    let Ae;
    t[249] !== H || t[250] !== Y || t[251] !== ke
        ? ((Ae = (0, V.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-3 md:flex-nowrap md:gap-5`,
              children: [H, Y, ke],
          })),
          (t[249] = H),
          (t[250] = Y),
          (t[251] = ke),
          (t[252] = Ae))
        : (Ae = t[252]);
    let je;
    t[253] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((je = (0, V.jsxs)(`a`, {
              href: `#kategori-populer`,
              className: `inline-flex items-center gap-1.5 text-[#111827] hover:text-[#0077FF] dark:text-white`,
              children: [
                  (0, V.jsx)(u, { className: `size-3.5 text-[#0077FF]` }),
                  `Kategori`,
              ],
          })),
          (t[253] = je))
        : (je = t[253]);
    let Me;
    t[254] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Me = (0, V.jsxs)(`div`, {
              className: `mt-2 hidden items-center gap-6 border-t border-[#F4F4F4] pt-2 text-xs font-semibold text-[#4B5563] md:flex dark:border-[#222733] dark:text-[#9CA3AF]`,
              children: [
                  je,
                  (0, V.jsxs)(`a`, {
                      href: `#promo-pilihan`,
                      className: `inline-flex items-center gap-1 hover:text-[#0077FF]`,
                      children: [
                          (0, V.jsx)(de, {
                              className: `size-3.5 text-[#FF8633]`,
                          }),
                          `Flash Sale`,
                      ],
                  }),
                  (0, V.jsx)(`a`, {
                      href: `#katalog-produk`,
                      className: `hover:text-[#0077FF]`,
                      children: `Rekomendasi Untukmu`,
                  }),
                  (0, V.jsx)(`a`, {
                      href: `#keunggulan-toko`,
                      className: `hover:text-[#0077FF]`,
                      children: `Keunggulan Toko`,
                  }),
              ],
          })),
          (t[254] = Me))
        : (Me = t[254]);
    let Ne;
    t[255] === Ae
        ? (Ne = t[256])
        : ((Ne = (0, V.jsx)(`header`, {
              className: `sticky top-0 z-40 border-b border-[#EFEFEF] bg-white dark:border-[#222733] dark:bg-[#171A21]`,
              children: (0, V.jsxs)(`div`, {
                  className: `mx-auto max-w-7xl px-4 pt-3 pb-2.5 sm:px-6 lg:px-8`,
                  children: [Ae, Me],
              }),
          })),
          (t[255] = Ae),
          (t[256] = Ne));
    let Pe;
    t[257] === h
        ? (Pe = t[258])
        : ((Pe =
              h?.success &&
              (0, V.jsx)(`div`, {
                  className: `mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8`,
                  children: (0, V.jsx)(`div`, {
                      className: `rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300`,
                      children: h.success,
                  }),
              })),
          (t[257] = h),
          (t[258] = Pe));
    let Fe;
    t[259] === p
        ? (Fe = t[260])
        : ((Fe = (0, V.jsx)(`main`, {
              className: `mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8`,
              children: p,
          })),
          (t[259] = p),
          (t[260] = Fe));
    let Ie;
    t[261] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, V.jsx)(`h3`, {
              className: `text-sm font-bold text-[#111827] dark:text-white`,
              children: `Layanan Pelanggan`,
          })),
          (t[261] = Ie))
        : (Ie = t[261]);
    let Le;
    t[262] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (0, V.jsx)(n, {
              href: E(),
              className: `text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]`,
              children: `Lacak Pesanan`,
          })),
          (t[262] = Le))
        : (Le = t[262]);
    let Re;
    t[263] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Re = (0, V.jsxs)(`div`, {
              className: `flex flex-col gap-2.5 text-xs`,
              children: [
                  Ie,
                  Le,
                  (0, V.jsx)(n, {
                      href: f(),
                      className: `text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]`,
                      children: `Keranjang Belanja`,
                  }),
                  (0, V.jsx)(`a`, {
                      href: `#katalog-produk`,
                      className: `text-[#6B7280] hover:text-[#0077FF] dark:text-[#9CA3AF]`,
                      children: `Semua Produk`,
                  }),
              ],
          })),
          (t[263] = Re))
        : (Re = t[263]);
    let ze;
    t[264] === i.name
        ? (ze = t[265])
        : ((ze = (0, V.jsxs)(`h3`, {
              className: `text-sm font-bold text-[#111827] dark:text-white`,
              children: [`Tentang `, i.name],
          })),
          (t[264] = i.name),
          (t[265] = ze));
    let Be =
            i.description ||
            `${i.name} menghadirkan produk pilihan berkualitas dengan harga terjangkau dan pengiriman cepat.`,
        Ve;
    t[266] === Be
        ? (Ve = t[267])
        : ((Ve = (0, V.jsx)(`p`, {
              className: `leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]`,
              children: Be,
          })),
          (t[266] = Be),
          (t[267] = Ve));
    let He;
    t[268] !== ze || t[269] !== Ve
        ? ((He = (0, V.jsxs)(`div`, {
              className: `flex flex-col gap-2.5 text-xs`,
              children: [ze, Ve],
          })),
          (t[268] = ze),
          (t[269] = Ve),
          (t[270] = He))
        : (He = t[270]);
    let Ue;
    t[271] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ue = (0, V.jsx)(`h3`, {
              className: `text-sm font-bold text-[#111827] dark:text-white`,
              children: `Metode & Pengiriman`,
          })),
          (t[271] = Ue))
        : (Ue = t[271]);
    let We;
    t[272] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, V.jsxs)(`div`, {
              className: `flex flex-col gap-2.5 text-xs`,
              children: [
                  Ue,
                  (0, V.jsx)(`div`, {
                      className: `flex flex-wrap gap-1.5`,
                      children: [
                          `Transfer Bank`,
                          `Kurir Reguler`,
                          `Pengiriman Instan`,
                          `Cek Resi`,
                      ].map(U),
                  }),
              ],
          })),
          (t[272] = We))
        : (We = t[272]);
    let Ge;
    t[273] === He
        ? (Ge = t[274])
        : ((Ge = (0, V.jsxs)(`div`, {
              className: `grid gap-6 sm:grid-cols-3 lg:col-span-8`,
              children: [Re, He, We],
          })),
          (t[273] = He),
          (t[274] = Ge));
    let Ke;
    t[275] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ke = (0, V.jsx)(`div`, {
              className: `bg-[#0077FF] px-5 py-3 text-sm font-bold text-white`,
              children: `Contact Center`,
          })),
          (t[275] = Ke))
        : (Ke = t[275]);
    let qe;
    t[276] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((qe = (0, V.jsx)(`p`, {
              className: `font-bold text-[#0077FF] dark:text-[#60A5FA]`,
              children: `Pembelian Online`,
          })),
          (t[276] = qe))
        : (qe = t[276]);
    let Je;
    t[277] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Je = (0, V.jsxs)(`div`, {
              children: [
                  qe,
                  (0, V.jsxs)(`p`, {
                      className: `mt-1 inline-flex items-center gap-1.5 text-[#4B5563] dark:text-[#D1D5DB]`,
                      children: [
                          (0, V.jsx)(ne, {
                              className: `size-3.5 text-[#6B7280]`,
                          }),
                          `Senin – Sabtu: 09:00 – 18:00 WIB`,
                      ],
                  }),
              ],
          })),
          (t[277] = Je))
        : (Je = t[277]);
    let Ye;
    t[278] !== i.phone || t[279] !== x
        ? ((Ye =
              i.phone &&
              (0, V.jsxs)(`div`, {
                  className: `flex flex-col gap-1 border-t border-[#F0F0F0] pt-3 dark:border-[#222733]`,
                  children: [
                      (0, V.jsxs)(`a`, {
                          href: `tel:${i.phone}`,
                          className: `inline-flex items-center gap-1.5 font-mono font-semibold text-[#111827] hover:text-[#0077FF] dark:text-white`,
                          children: [
                              (0, V.jsx)(le, {
                                  className: `size-3.5 text-[#0077FF]`,
                              }),
                              i.phone,
                          ],
                      }),
                      x &&
                          (0, V.jsxs)(`a`, {
                              href: x,
                              target: `_blank`,
                              rel: `noreferrer`,
                              className: `inline-flex items-center gap-1.5 font-semibold text-[#0077FF] hover:underline dark:text-[#60A5FA]`,
                              children: [
                                  (0, V.jsx)(ie, { className: `size-3.5` }),
                                  `Customer Service (WhatsApp)`,
                              ],
                          }),
                  ],
              })),
          (t[278] = i.phone),
          (t[279] = x),
          (t[280] = Ye))
        : (Ye = t[280]);
    let Xe;
    t[281] === i.address
        ? (Xe = t[282])
        : ((Xe =
              i.address &&
              (0, V.jsxs)(`div`, {
                  className: `border-t border-[#F0F0F0] pt-3 text-[#6B7280] dark:border-[#222733] dark:text-[#9CA3AF]`,
                  children: [
                      (0, V.jsx)(`p`, {
                          className: `font-semibold text-[#111827] dark:text-white`,
                          children: `Lokasi Toko`,
                      }),
                      (0, V.jsx)(`p`, {
                          className: `mt-0.5`,
                          children: i.address,
                      }),
                  ],
              })),
          (t[281] = i.address),
          (t[282] = Xe));
    let Ze;
    t[283] !== Ye || t[284] !== Xe
        ? ((Ze = (0, V.jsx)(`div`, {
              className: `lg:col-span-4`,
              children: (0, V.jsxs)(`div`, {
                  className: `overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:border-[#262B36] dark:bg-[#171A21]`,
                  children: [
                      Ke,
                      (0, V.jsxs)(`div`, {
                          className: `flex flex-col gap-3 p-5 text-xs`,
                          children: [Je, Ye, Xe],
                      }),
                  ],
              }),
          })),
          (t[283] = Ye),
          (t[284] = Xe),
          (t[285] = Ze))
        : (Ze = t[285]);
    let Qe;
    t[286] !== Ge || t[287] !== Ze
        ? ((Qe = (0, V.jsxs)(`div`, {
              className: `mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8`,
              children: [Ge, Ze],
          })),
          (t[286] = Ge),
          (t[287] = Ze),
          (t[288] = Qe))
        : (Qe = t[288]);
    let $e;
    t[289] === Symbol.for(`react.memo_cache_sentinel`)
        ? (($e = new Date().getFullYear()), (t[289] = $e))
        : ($e = t[289]);
    let et;
    t[290] !== i.name || t[291] !== $e
        ? ((et = (0, V.jsxs)(`span`, {
              children: [
                  `Copyright, `,
                  $e,
                  ` `,
                  i.name,
                  `. All rights reserved.`,
              ],
          })),
          (t[290] = i.name),
          (t[291] = $e),
          (t[292] = et))
        : (et = t[292]);
    let tt;
    t[293] === x
        ? (tt = t[294])
        : ((tt =
              x &&
              (0, V.jsxs)(`a`, {
                  href: x,
                  target: `_blank`,
                  rel: `noreferrer`,
                  className: `inline-flex items-center gap-1.5 rounded-full bg-[#0077FF] px-3.5 py-1.5 font-bold text-white hover:bg-[#005FCC]`,
                  children: [
                      (0, V.jsx)(ie, { className: `size-3.5` }),
                      `Butuh bantuan? Hubungi kami`,
                  ],
              })),
          (t[293] = x),
          (t[294] = tt));
    let nt;
    t[295] !== et || t[296] !== tt
        ? ((nt = (0, V.jsx)(`div`, {
              className: `border-t border-[#EFEFEF] bg-white dark:border-[#222733] dark:bg-[#171A21]`,
              children: (0, V.jsxs)(`div`, {
                  className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[#6B7280] sm:px-6 lg:px-8 dark:text-[#9CA3AF]`,
                  children: [et, tt],
              }),
          })),
          (t[295] = et),
          (t[296] = tt),
          (t[297] = nt))
        : (nt = t[297]);
    let rt;
    t[298] !== Qe || t[299] !== nt
        ? ((rt = (0, V.jsxs)(`footer`, {
              className: `mt-12 border-t border-[#EFEFEF] bg-[#FAFAFA] dark:border-[#222733] dark:bg-[#14171F]`,
              children: [Qe, nt],
          })),
          (t[298] = Qe),
          (t[299] = nt),
          (t[300] = rt))
        : (rt = t[300]);
    let it;
    t[301] !== I ||
    t[302] !== Ne ||
    t[303] !== Pe ||
    t[304] !== Fe ||
    t[305] !== rt
        ? ((it = (0, V.jsxs)(`div`, {
              className: `flex min-h-screen flex-col bg-white text-[#1F2937] selection:bg-[#0077FF] selection:text-white dark:bg-[#0F1115] dark:text-[#F3F4F6]`,
              children: [I, Ne, Pe, Fe, rt],
          })),
          (t[301] = I),
          (t[302] = Ne),
          (t[303] = Pe),
          (t[304] = Fe),
          (t[305] = rt),
          (t[306] = it))
        : (it = t[306]);
    let at;
    return (
        t[307] !== it || t[308] !== O
            ? ((at = (0, V.jsxs)(V.Fragment, { children: [O, it] })),
              (t[307] = it),
              (t[308] = O),
              (t[309] = at))
            : (at = t[309]),
        at
    );
}
function U(e) {
    return (0, V.jsx)(
        `span`,
        {
            className: `rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 font-medium text-[#4B5563] dark:border-[#2C3342] dark:bg-[#171A21] dark:text-[#D1D5DB]`,
            children: e,
        },
        e,
    );
}
export {
    y as a,
    he as c,
    pe as d,
    E as i,
    me as l,
    z as n,
    f as o,
    F as r,
    ge as s,
    H as t,
    u,
};
