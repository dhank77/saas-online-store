import { a as e, f as t, i as n } from './utils-CCYxXZOd.js';
import { t as r } from './button-BhvG6II_.js';
var i = e(),
    a = n();
function o(e) {
    let n = (0, i.c)(7),
        { storeName: o, storeSlug: s } = e,
        { googleEnabled: c } = t().props;
    if (!c) return null;
    let l;
    if (n[0] !== o || n[1] !== s) {
        let e = new URLSearchParams();
        (o?.trim() && e.set(`store_name`, o.trim()),
            s?.trim() && e.set(`store_slug`, s.trim()),
            (l = e.toString()),
            (n[0] = o),
            (n[1] = s),
            (n[2] = l));
    } else l = n[2];
    let u = l,
        d = u ? `/auth/google?${u}` : `/auth/google`,
        f;
    n[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, a.jsxs)(`div`, {
              className: `relative text-center text-xs font-semibold text-[#544D44] dark:text-[#B4ACA0]`,
              children: [
                  (0, a.jsx)(`span`, {
                      className: `relative z-10 bg-[#FFFDF7] px-3 dark:bg-[#1C1916]`,
                      children: `atau`,
                  }),
                  (0, a.jsx)(`span`, {
                      className: `absolute inset-x-0 top-1/2 border-t-2 border-dashed border-[#1A1815]/15 dark:border-[#F5EFE2]/15`,
                  }),
              ],
          })),
          (n[3] = f))
        : (f = n[3]);
    let p;
    n[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, a.jsx)(`span`, {
              className: `font-extrabold text-[#4285F4]`,
              children: `G`,
          })),
          (n[4] = p))
        : (p = n[4]);
    let m;
    return (
        n[5] === d
            ? (m = n[6])
            : ((m = (0, a.jsxs)(`div`, {
                  className: `flex flex-col gap-4`,
                  children: [
                      f,
                      (0, a.jsx)(r, {
                          asChild: !0,
                          variant: `outline`,
                          className: `h-10 w-full rounded-lg border-2 border-[#1A1815]/20 bg-transparent font-bold text-[#1A1815] hover:bg-[#F5EFE2] dark:border-[#F5EFE2]/20 dark:text-[#F5EFE2] dark:hover:bg-[#141210]`,
                          'data-test': `google-login-button`,
                          children: (0, a.jsxs)(`a`, {
                              href: d,
                              children: [p, `Lanjutkan dengan Google`],
                          }),
                      }),
                  ],
              })),
              (n[5] = d),
              (n[6] = m)),
        m
    );
}
export { o as t };
