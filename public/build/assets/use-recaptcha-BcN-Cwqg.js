import { n as e } from './rolldown-runtime-WkwZ5CU-.js';
import { a as t, f as n, m as r } from './utils-CCYxXZOd.js';
var i = t(),
    a = e(r(), 1),
    o = null;
function s(e) {
    return window.grecaptcha
        ? Promise.resolve()
        : ((o ??= new Promise((t) => {
              let n = document.createElement(`script`);
              ((n.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(e)}`),
                  (n.async = !0),
                  (n.onload = () => t()),
                  (n.onerror = () => t()),
                  document.head.appendChild(n));
          })),
          o);
}
function c(e) {
    let t = (0, i.c)(4),
        { recaptchaSiteKey: r } = n().props,
        [o, c] = (0, a.useState)(``),
        u,
        d;
    return (
        t[0] !== e || t[1] !== r
            ? ((u = () => {
                  if (!r) return;
                  let t = !1,
                      n,
                      i = () => {
                          window.grecaptcha
                              ?.execute(r, { action: e })
                              .then((e) => {
                                  t || c(e);
                              })
                              .catch(l);
                      };
                  return (
                      s(r).then(() => {
                          !t &&
                              window.grecaptcha &&
                              (window.grecaptcha.ready(i),
                              (n = setInterval(i, 6e4)));
                      }),
                      () => {
                          ((t = !0), n && clearInterval(n));
                      }
                  );
              }),
              (d = [e, r]),
              (t[0] = e),
              (t[1] = r),
              (t[2] = u),
              (t[3] = d))
            : ((u = t[2]), (d = t[3])),
        (0, a.useEffect)(u, d),
        o
    );
}
function l() {}
export { c as t };
