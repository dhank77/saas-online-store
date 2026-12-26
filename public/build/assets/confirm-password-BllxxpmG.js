import { a as e, i as t, o as n, s as r } from './utils-CCYxXZOd.js';
import { t as i } from './input-error-B63m2unB.js';
import { t as a } from './password-input-C7VfhSo0.js';
import { t as o } from './button-BhvG6II_.js';
import { t as s } from './label-DzKR7gPV.js';
import { t as c } from './spinner-y24Jj2OA.js';
import { n as l } from './confirm-Culw9Q-x.js';
import { n as u } from './wayfinder-Dp7PqxvV.js';
import { t as d } from './passkey-verify-BrTqwiZc.js';
var f = e(),
    p = (e) => ({ url: p.url(e), method: `get` });
((p.definition = {
    methods: [`get`, `head`],
    url: `/passkeys/confirm/options`,
}),
    (p.url = (e) => p.definition.url + u(e)),
    (p.get = (e) => ({ url: p.url(e), method: `get` })),
    (p.head = (e) => ({ url: p.url(e), method: `head` })));
var m = (e) => ({ action: p.url(e), method: `get` });
((m.get = (e) => ({ action: p.url(e), method: `get` })),
    (m.head = (e) => ({
        action: p.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (p.form = m));
var h = (e) => ({ url: h.url(e), method: `post` });
((h.definition = { methods: [`post`], url: `/passkeys/confirm` }),
    (h.url = (e) => h.definition.url + u(e)),
    (h.post = (e) => ({ url: h.url(e), method: `post` })));
var g = (e) => ({ action: h.url(e), method: `post` });
((g.post = (e) => ({ action: h.url(e), method: `post` })), (h.form = g));
var _ = t();
function v() {
    let e = (0, f.c)(3),
        t;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, _.jsx)(r, { title: `Confirm password` })), (e[0] = t))
        : (t = e[0]);
    let i;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, _.jsx)(d, {
              routes: { options: p(), submit: h() },
              label: `Confirm with passkey`,
              loadingLabel: `Confirming...`,
              separator: `Or confirm with password`,
          })),
          (e[1] = i))
        : (i = e[1]);
    let a;
    return (
        e[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((a = (0, _.jsxs)(_.Fragment, {
                  children: [
                      t,
                      i,
                      (0, _.jsx)(n, {
                          ...l.form(),
                          resetOnSuccess: [`password`],
                          children: y,
                      }),
                  ],
              })),
              (e[2] = a))
            : (a = e[2]),
        a
    );
}
function y(e) {
    let { processing: t, errors: n } = e;
    return (0, _.jsxs)(`div`, {
        className: `space-y-6`,
        children: [
            (0, _.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, _.jsx)(s, {
                        htmlFor: `password`,
                        children: `Password`,
                    }),
                    (0, _.jsx)(a, {
                        id: `password`,
                        name: `password`,
                        placeholder: `Password`,
                        autoComplete: `current-password`,
                        autoFocus: !0,
                    }),
                    (0, _.jsx)(i, { message: n.password }),
                ],
            }),
            (0, _.jsx)(`div`, {
                className: `flex items-center`,
                children: (0, _.jsxs)(o, {
                    className: `w-full`,
                    disabled: t,
                    'data-test': `confirm-password-button`,
                    children: [t && (0, _.jsx)(c, {}), `Confirm password`],
                }),
            }),
        ],
    });
}
v.layout = {
    title: `Confirm password`,
    description: `This is a secure area of the application. Please confirm your password before continuing.`,
};
export { v as default };
