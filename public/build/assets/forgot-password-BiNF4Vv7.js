import { a as e, i as t, o as n, s as r } from './utils-CCYxXZOd.js';
import { t as i } from './loader-circle-C-gTvrpE.js';
import { t as a } from './input-error-B63m2unB.js';
import { t as o } from './text-link-PpDaSVtt.js';
import { t as s } from './button-BhvG6II_.js';
import { et as c, z as l } from './app-Cgxzksv1.js';
import { t as u } from './label-DzKR7gPV.js';
import { t as d } from './use-recaptcha-BcN-Cwqg.js';
import { t as f } from './password-CB_NxgQN.js';
var p = e(),
    m = t();
function h(e) {
    let t = (0, p.c)(13),
        { status: h } = e,
        g = d(`forgot_password`),
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, m.jsx)(r, { title: `Forgot password` })), (t[0] = _))
        : (_ = t[0]);
    let v;
    t[1] === h
        ? (v = t[2])
        : ((v =
              h &&
              (0, m.jsx)(`div`, {
                  className: `mb-4 text-center text-sm font-medium text-green-600`,
                  children: h,
              })),
          (t[1] = h),
          (t[2] = v));
    let y;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = f.form()), (t[3] = y))
        : (y = t[3]);
    let b;
    t[4] === g
        ? (b = t[5])
        : ((b = (0, m.jsx)(n, {
              ...y,
              children: (e) => {
                  let { processing: t, errors: n } = e;
                  return (0, m.jsxs)(m.Fragment, {
                      children: [
                          (0, m.jsx)(`input`, {
                              type: `hidden`,
                              name: `recaptcha_token`,
                              value: g,
                              readOnly: !0,
                          }),
                          (0, m.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, m.jsx)(u, {
                                      htmlFor: `email`,
                                      children: `Email address`,
                                  }),
                                  (0, m.jsx)(c, {
                                      id: `email`,
                                      type: `email`,
                                      name: `email`,
                                      autoComplete: `off`,
                                      autoFocus: !0,
                                      placeholder: `email@example.com`,
                                  }),
                                  (0, m.jsx)(a, { message: n.email }),
                                  (0, m.jsx)(a, { message: n.recaptcha_token }),
                              ],
                          }),
                          (0, m.jsx)(`div`, {
                              className: `my-6 flex items-center justify-start`,
                              children: (0, m.jsxs)(s, {
                                  className: `w-full`,
                                  disabled: t,
                                  'data-test': `email-password-reset-link-button`,
                                  children: [
                                      t &&
                                          (0, m.jsx)(i, {
                                              className: `h-4 w-4 animate-spin`,
                                          }),
                                      `Email password reset link`,
                                  ],
                              }),
                          }),
                      ],
                  });
              },
          })),
          (t[4] = g),
          (t[5] = b));
    let x;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, m.jsx)(`span`, { children: `Or, return to` })), (t[6] = x))
        : (x = t[6]);
    let S;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, m.jsxs)(`div`, {
              className: `space-x-1 text-center text-sm text-muted-foreground`,
              children: [x, (0, m.jsx)(o, { href: l(), children: `log in` })],
          })),
          (t[7] = S))
        : (S = t[7]);
    let C;
    t[8] === b
        ? (C = t[9])
        : ((C = (0, m.jsxs)(`div`, {
              className: `space-y-6`,
              children: [b, S],
          })),
          (t[8] = b),
          (t[9] = C));
    let w;
    return (
        t[10] !== v || t[11] !== C
            ? ((w = (0, m.jsxs)(m.Fragment, { children: [_, v, C] })),
              (t[10] = v),
              (t[11] = C),
              (t[12] = w))
            : (w = t[12]),
        w
    );
}
h.layout = {
    title: `Forgot password`,
    description: `Enter your email to receive a password reset link`,
};
export { h as default };
