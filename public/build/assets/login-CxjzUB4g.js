import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import {
    a as t,
    i as n,
    m as r,
    o as i,
    s as a,
    t as o,
} from './utils-CCYxXZOd.js';
import { t as s } from './arrow-right-ZByg2BHv.js';
import { t as c } from './google-button-CXPtD3In.js';
import { t as l } from './input-error-B63m2unB.js';
import { t as u } from './passkey-verify-BrTqwiZc.js';
import { t as d } from './password-input-C7VfhSo0.js';
import { t as f } from './text-link-PpDaSVtt.js';
import { o as p, t as m } from './button-BhvG6II_.js';
import { a as h, o as g, r as _, t as v } from './dist-DHYxuzub.js';
import { H as y, U as b, et as x, vt as S } from './app-Cgxzksv1.js';
import { t as C } from './dist-C61yyl6U.js';
import { t as w } from './check-BUWiWR1j.js';
import { t as T } from './label-DzKR7gPV.js';
import { t as E } from './spinner-y24Jj2OA.js';
import { t as D } from './use-recaptcha-BcN-Cwqg.js';
import { n as O } from './wayfinder-Dp7PqxvV.js';
import { n as k } from './password-CB_NxgQN.js';
var A = t(),
    j = e(r(), 1),
    M = n(),
    N = Object.defineProperty,
    P = (e, t) => N(e, `name`, { value: t, configurable: !0 }),
    F = `Checkbox`,
    [I, ee] = g(F),
    [L, R] = I(F);
function z(e) {
    let {
            __scopeCheckbox: t,
            checked: n,
            children: r,
            defaultChecked: i,
            disabled: a,
            form: o,
            name: s,
            onCheckedChange: c,
            required: l,
            value: u = `on`,
            internal_do_not_use_render: d,
        } = e,
        [f, p] = v({ prop: n, defaultProp: i ?? !1, onChange: c, caller: F }),
        [m, h] = j.useState(null),
        [g, _] = j.useState(null),
        [y, x] = j.useState(null),
        S = b(),
        C = m ? !!o || !!m.closest(`form`) : !S,
        w = {
            checked: f,
            disabled: a,
            setChecked: p,
            control: m,
            setControl: h,
            name: s,
            form: o,
            value: u,
            userClick: y,
            onUserClick: x,
            required: l,
            defaultChecked: !J(i) && i,
            isFormControl: C,
            bubbleInput: g,
            setBubbleInput: _,
        };
    return (0, M.jsx)(L, { scope: t, ...w, children: q(d) ? d(w) : r });
}
P(z, `CheckboxProvider`);
var B = `CheckboxTrigger`,
    V = j.forwardRef(
        P(function ({ __scopeCheckbox: e, onKeyDown: t, onClick: n, ...r }, i) {
            let {
                    control: a,
                    value: o,
                    disabled: s,
                    checked: c,
                    required: l,
                    setControl: u,
                    setChecked: d,
                    onUserClick: f,
                    isFormControl: m,
                    bubbleInput: g,
                } = R(B, e),
                _ = p(i, u),
                v = j.useRef(c);
            return (
                j.useEffect(() => {
                    let e = a?.form;
                    if (e) {
                        let t = P(() => d(v.current), `reset`);
                        return (
                            e.addEventListener(`reset`, t),
                            () => e.removeEventListener(`reset`, t)
                        );
                    }
                }, [a, d]),
                (0, M.jsx)(C.button, {
                    type: `button`,
                    role: `checkbox`,
                    'aria-checked': J(c) ? `mixed` : c,
                    'aria-required': l,
                    'data-state': Y(c),
                    'data-disabled': s ? `` : void 0,
                    disabled: s,
                    value: o,
                    ...r,
                    ref: _,
                    onKeyDown: h(t, (e) => {
                        e.key === `Enter` && e.preventDefault();
                    }),
                    onClick: h(n, (e) => {
                        let t = e.isPropagationStopped();
                        (f({
                            requestedChecked: J(c) ? !0 : !c,
                            hasConsumerStoppedPropagation: t,
                        }),
                            d((e) => (J(e) ? !0 : !e)),
                            g && m && (t || e.stopPropagation()));
                    }),
                })
            );
        }, `CheckboxTrigger`),
    ),
    H = j.forwardRef(
        P(function (e, t) {
            let {
                __scopeCheckbox: n,
                name: r,
                checked: i,
                defaultChecked: a,
                required: o,
                disabled: s,
                value: c,
                onCheckedChange: l,
                form: u,
                ...d
            } = e;
            return (0, M.jsx)(z, {
                __scopeCheckbox: n,
                checked: i,
                defaultChecked: a,
                disabled: s,
                required: o,
                onCheckedChange: l,
                name: r,
                form: u,
                value: c,
                internal_do_not_use_render: ({ isFormControl: e }) =>
                    (0, M.jsxs)(M.Fragment, {
                        children: [
                            (0, M.jsx)(V, { ...d, ref: t, __scopeCheckbox: n }),
                            e && (0, M.jsx)(K, { __scopeCheckbox: n }),
                        ],
                    }),
            });
        }, `Checkbox`),
    ),
    U = `CheckboxIndicator`,
    W = j.forwardRef(
        P(function (e, t) {
            let { __scopeCheckbox: n, forceMount: r, ...i } = e,
                a = R(U, n);
            return (0, M.jsx)(_, {
                present: r || J(a.checked) || a.checked === !0,
                children: (0, M.jsx)(C.span, {
                    'data-state': Y(a.checked),
                    'data-disabled': a.disabled ? `` : void 0,
                    ...i,
                    ref: t,
                    style: { pointerEvents: `none`, ...e.style },
                }),
            });
        }, `CheckboxIndicator`),
    ),
    G = `CheckboxBubbleInput`,
    K = j.forwardRef(
        P(function ({ __scopeCheckbox: e, onClick: t, ...n }, r) {
            let {
                    control: i,
                    userClick: a,
                    checked: o,
                    defaultChecked: s,
                    required: c,
                    disabled: l,
                    name: u,
                    value: d,
                    form: f,
                    bubbleInput: m,
                    setBubbleInput: g,
                } = R(G, e),
                _ = p(r, g),
                v = S(i),
                y = j.useRef(!1),
                b = j.useRef(o),
                x = j.useRef(a),
                w = j.useRef(null);
            j.useEffect(() => {
                let e = m;
                if (!e) return;
                let t = window.HTMLInputElement.prototype,
                    n = Object.getOwnPropertyDescriptor(t, `checked`).set;
                if (!n) return;
                let r = b.current !== o;
                b.current = o;
                let i = a !== null && a !== x.current;
                if (((x.current = a), i))
                    ((w.current = r ? null : a),
                        r && ((e.indeterminate = J(o)), n.call(e, !J(o) && o)),
                        e.dispatchEvent(
                            new Event(`click`, {
                                bubbles: !a.hasConsumerStoppedPropagation,
                            }),
                        ));
                else if (r) {
                    let t = w.current;
                    w.current = null;
                    let r = t?.requestedChecked === o;
                    ((y.current = !0),
                        (e.indeterminate = J(o)),
                        n.call(e, !J(o) && o),
                        e.dispatchEvent(
                            new Event(`click`, {
                                bubbles: !(
                                    r && t.hasConsumerStoppedPropagation
                                ),
                            }),
                        ),
                        (y.current = !1));
                }
            }, [m, o, a]);
            let T = j.useRef(!J(o) && o);
            return (0, M.jsx)(C.input, {
                type: `checkbox`,
                'aria-hidden': !0,
                defaultChecked: s ?? T.current,
                required: c,
                disabled: l,
                name: u,
                value: d,
                form: f,
                ...n,
                tabIndex: -1,
                ref: _,
                onClick: h(t, (e) => {
                    y.current && e.stopPropagation();
                }),
                style: {
                    ...n.style,
                    ...v,
                    position: `absolute`,
                    pointerEvents: `none`,
                    opacity: 0,
                    margin: 0,
                    transform: `translateX(-100%)`,
                },
            });
        }, `CheckboxBubbleInput`),
    );
function q(e) {
    return typeof e == `function`;
}
P(q, `isFunction`);
function J(e) {
    return e === `indeterminate`;
}
P(J, `isIndeterminate`);
function Y(e) {
    return J(e) ? `indeterminate` : e ? `checked` : `unchecked`;
}
P(Y, `getState`);
function X(e) {
    let t = (0, A.c)(9),
        n,
        r;
    t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
    let i;
    t[3] === n
        ? (i = t[4])
        : ((i = o(
              `peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50`,
              n,
          )),
          (t[3] = n),
          (t[4] = i));
    let a;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, M.jsx)(W, {
              'data-slot': `checkbox-indicator`,
              className: `flex items-center justify-center text-current transition-none`,
              children: (0, M.jsx)(w, { className: `size-3.5` }),
          })),
          (t[5] = a))
        : (a = t[5]);
    let s;
    return (
        t[6] !== r || t[7] !== i
            ? ((s = (0, M.jsx)(H, {
                  'data-slot': `checkbox`,
                  className: i,
                  ...r,
                  children: a,
              })),
              (t[6] = r),
              (t[7] = i),
              (t[8] = s))
            : (s = t[8]),
        s
    );
}
var Z = (e) => ({ url: Z.url(e), method: `post` });
((Z.definition = { methods: [`post`], url: `/login` }),
    (Z.url = (e) => Z.definition.url + O(e)),
    (Z.post = (e) => ({ url: Z.url(e), method: `post` })));
var Q = (e) => ({ action: Z.url(e), method: `post` });
((Q.post = (e) => ({ action: Z.url(e), method: `post` })),
    (Z.form = Q),
    Object.assign(Z, Z));
function $(e) {
    let t = (0, A.c)(13),
        { status: n, canResetPassword: r } = e,
        o = D(`login`),
        p;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, M.jsx)(a, { title: `Masuk ke Akun` })), (t[0] = p))
        : (p = t[0]);
    let h;
    t[1] === n
        ? (h = t[2])
        : ((h =
              n &&
              (0, M.jsx)(`div`, {
                  className: `rounded-lg border-2 border-dashed border-[#1B4FD8]/40 bg-[#1B4FD8]/10 px-3.5 py-2.5 text-center text-sm font-semibold text-[#1B4FD8] dark:text-[#8FB0FF]`,
                  children: n,
              })),
          (t[1] = n),
          (t[2] = h));
    let g;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, M.jsx)(u, {})), (t[3] = g))
        : (g = t[3]);
    let _, v;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = Z.form()), (v = [`password`]), (t[4] = _), (t[5] = v))
        : ((_ = t[4]), (v = t[5]));
    let b;
    t[6] !== r || t[7] !== o
        ? ((b = (0, M.jsx)(i, {
              ..._,
              resetOnSuccess: v,
              className: `flex flex-col gap-5`,
              children: (e) => {
                  let { processing: t, errors: n } = e;
                  return (0, M.jsxs)(M.Fragment, {
                      children: [
                          (0, M.jsx)(`input`, {
                              type: `hidden`,
                              name: `recaptcha_token`,
                              value: o,
                              readOnly: !0,
                          }),
                          (0, M.jsxs)(`div`, {
                              className: `grid gap-4`,
                              children: [
                                  (0, M.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, M.jsx)(T, {
                                              htmlFor: `email`,
                                              className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                              children: `Alamat Email`,
                                          }),
                                          (0, M.jsx)(x, {
                                              id: `email`,
                                              type: `email`,
                                              name: `email`,
                                              required: !0,
                                              autoFocus: !0,
                                              tabIndex: 1,
                                              autoComplete: `email`,
                                              placeholder: `nama@usahaanda.com`,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, M.jsx)(l, { message: n.email }),
                                      ],
                                  }),
                                  (0, M.jsxs)(`div`, {
                                      className: `grid gap-1.5`,
                                      children: [
                                          (0, M.jsxs)(`div`, {
                                              className: `flex items-center justify-between gap-2`,
                                              children: [
                                                  (0, M.jsx)(T, {
                                                      htmlFor: `password`,
                                                      className: `text-xs font-bold tracking-wide text-[#4A443C] uppercase dark:text-[#C5BEB2]`,
                                                      children: `Kata Sandi`,
                                                  }),
                                                  r &&
                                                      (0, M.jsx)(f, {
                                                          href: k(),
                                                          className: `text-xs font-semibold text-[#1B4FD8] decoration-[#1B4FD8]/40 hover:text-[#1540B0] dark:text-[#7AA3FF]`,
                                                          tabIndex: 5,
                                                          children: `Lupa kata sandi?`,
                                                      }),
                                              ],
                                          }),
                                          (0, M.jsx)(d, {
                                              id: `password`,
                                              name: `password`,
                                              required: !0,
                                              tabIndex: 2,
                                              autoComplete: `current-password`,
                                              placeholder: `Masukkan kata sandi`,
                                              className: `h-10 rounded-lg border-2 border-[#1A1815]/18 bg-[#F5EFE2] font-medium focus-visible:border-[#1B4FD8] dark:border-[#F5EFE2]/20 dark:bg-[#141210] dark:focus-visible:border-[#6694FF]`,
                                          }),
                                          (0, M.jsx)(l, {
                                              message: n.password,
                                          }),
                                      ],
                                  }),
                                  (0, M.jsxs)(`div`, {
                                      className: `flex items-center gap-2.5 pt-0.5`,
                                      children: [
                                          (0, M.jsx)(X, {
                                              id: `remember`,
                                              name: `remember`,
                                              tabIndex: 3,
                                              className: `border-2 border-[#1A1815]/30 data-[state=checked]:border-[#1B4FD8] data-[state=checked]:bg-[#1B4FD8] dark:border-[#F5EFE2]/30`,
                                          }),
                                          (0, M.jsx)(T, {
                                              htmlFor: `remember`,
                                              className: `text-sm font-medium text-[#4A443C] dark:text-[#C5BEB2]`,
                                              children: `Ingat saya di perangkat ini`,
                                          }),
                                      ],
                                  }),
                                  (0, M.jsxs)(m, {
                                      type: `submit`,
                                      className: `mt-1 h-11 w-full rounded-lg bg-[#D13B24] font-bold text-[#FFF9EE] hover:bg-[#B8301B] dark:bg-[#E5533B] dark:text-[#141210] dark:hover:bg-[#EF6852]`,
                                      tabIndex: 4,
                                      disabled: t,
                                      'data-test': `login-button`,
                                      children: [
                                          t && (0, M.jsx)(E, {}),
                                          `Masuk ke Dashboard`,
                                          (0, M.jsx)(s, {
                                              className: `size-4`,
                                          }),
                                      ],
                                  }),
                                  (0, M.jsx)(l, { message: n.recaptcha_token }),
                              ],
                          }),
                          (0, M.jsxs)(`div`, {
                              className: `border-t-2 border-dashed border-[#1A1815]/15 pt-4 text-center text-sm text-[#544D44] dark:border-[#F5EFE2]/15 dark:text-[#B4ACA0]`,
                              children: [
                                  `Belum punya akun?`,
                                  ` `,
                                  (0, M.jsx)(f, {
                                      href: y(),
                                      tabIndex: 6,
                                      className: `font-bold text-[#D13B24] decoration-[#D13B24]/40 hover:text-[#B8301B] dark:text-[#F0715B]`,
                                      children: `Buat toko gratis`,
                                  }),
                              ],
                          }),
                      ],
                  });
              },
          })),
          (t[6] = r),
          (t[7] = o),
          (t[8] = b))
        : (b = t[8]);
    let S;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, M.jsx)(c, {})), (t[9] = S))
        : (S = t[9]);
    let C;
    return (
        t[10] !== h || t[11] !== b
            ? ((C = (0, M.jsxs)(M.Fragment, { children: [p, h, g, b, S] })),
              (t[10] = h),
              (t[11] = b),
              (t[12] = C))
            : (C = t[12]),
        C
    );
}
$.layout = {
    title: `Masuk ke akun Anda`,
    description: `Kelola etalase, produk, dan stok toko Anda langsung dari dashboard.`,
};
export { $ as default };
