import Ws, { useEffect as me, useRef as de, useState as Oe, useCallback as gs, useMemo as _n, useLayoutEffect as Xs } from "react";
import rt, { gsap as ve } from "gsap";
import { Terminal as Bs, X as Us, ArrowRight as Gs } from "lucide-react";
import { AnimatePresence as kn, motion as ot } from "framer-motion";
var jn = { exports: {} }, br = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bn;
function Vs() {
  if (Bn) return br;
  Bn = 1;
  var s = Symbol.for("react.transitional.element"), e = Symbol.for("react.fragment");
  function n(t, r, i) {
    var c = null;
    if (i !== void 0 && (c = "" + i), r.key !== void 0 && (c = "" + r.key), "key" in r) {
      i = {};
      for (var o in r)
        o !== "key" && (i[o] = r[o]);
    } else i = r;
    return r = i.ref, {
      $$typeof: s,
      type: t,
      key: c,
      ref: r !== void 0 ? r : null,
      props: i
    };
  }
  return br.Fragment = e, br.jsx = n, br.jsxs = n, br;
}
var _r = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Un;
function qs() {
  return Un || (Un = 1, process.env.NODE_ENV !== "production" && function() {
    function s(u) {
      if (u == null) return null;
      if (typeof u == "function")
        return u.$$typeof === ee ? null : u.displayName || u.name || null;
      if (typeof u == "string") return u;
      switch (u) {
        case S:
          return "Fragment";
        case v:
          return "Profiler";
        case J:
          return "StrictMode";
        case P:
          return "Suspense";
        case E:
          return "SuspenseList";
        case b:
          return "Activity";
      }
      if (typeof u == "object")
        switch (typeof u.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), u.$$typeof) {
          case R:
            return "Portal";
          case T:
            return u.displayName || "Context";
          case I:
            return (u._context.displayName || "Context") + ".Consumer";
          case U:
            var N = u.render;
            return u = u.displayName, u || (u = N.displayName || N.name || "", u = u !== "" ? "ForwardRef(" + u + ")" : "ForwardRef"), u;
          case D:
            return N = u.displayName || null, N !== null ? N : s(u.type) || "Memo";
          case re:
            N = u._payload, u = u._init;
            try {
              return s(u(N));
            } catch {
            }
        }
      return null;
    }
    function e(u) {
      return "" + u;
    }
    function n(u) {
      try {
        e(u);
        var N = !1;
      } catch {
        N = !0;
      }
      if (N) {
        N = console;
        var $ = N.error, Y = typeof Symbol == "function" && Symbol.toStringTag && u[Symbol.toStringTag] || u.constructor.name || "Object";
        return $.call(
          N,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          Y
        ), e(u);
      }
    }
    function t(u) {
      if (u === S) return "<>";
      if (typeof u == "object" && u !== null && u.$$typeof === re)
        return "<...>";
      try {
        var N = s(u);
        return N ? "<" + N + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var u = j.A;
      return u === null ? null : u.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function c(u) {
      if (Ie.call(u, "key")) {
        var N = Object.getOwnPropertyDescriptor(u, "key").get;
        if (N && N.isReactWarning) return !1;
      }
      return u.key !== void 0;
    }
    function o(u, N) {
      function $() {
        A || (A = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          N
        ));
      }
      $.isReactWarning = !0, Object.defineProperty(u, "key", {
        get: $,
        configurable: !0
      });
    }
    function h() {
      var u = s(this.type);
      return w[u] || (w[u] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), u = this.props.ref, u !== void 0 ? u : null;
    }
    function x(u, N, $, Y, he, ae) {
      var F = $.ref;
      return u = {
        $$typeof: g,
        type: u,
        key: N,
        props: $,
        _owner: Y
      }, (F !== void 0 ? F : null) !== null ? Object.defineProperty(u, "ref", {
        enumerable: !1,
        get: h
      }) : Object.defineProperty(u, "ref", { enumerable: !1, value: null }), u._store = {}, Object.defineProperty(u._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(u, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(u, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: he
      }), Object.defineProperty(u, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ae
      }), Object.freeze && (Object.freeze(u.props), Object.freeze(u)), u;
    }
    function C(u, N, $, Y, he, ae) {
      var F = N.children;
      if (F !== void 0)
        if (Y)
          if (L(F)) {
            for (Y = 0; Y < F.length; Y++)
              m(F[Y]);
            Object.freeze && Object.freeze(F);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else m(F);
      if (Ie.call(N, "key")) {
        F = s(u);
        var le = Object.keys(N).filter(function(Ue) {
          return Ue !== "key";
        });
        Y = 0 < le.length ? "{key: someKey, " + le.join(": ..., ") + ": ...}" : "{key: someKey}", l[F + Y] || (le = 0 < le.length ? "{" + le.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          Y,
          F,
          le,
          F
        ), l[F + Y] = !0);
      }
      if (F = null, $ !== void 0 && (n($), F = "" + $), c(N) && (n(N.key), F = "" + N.key), "key" in N) {
        $ = {};
        for (var ne in N)
          ne !== "key" && ($[ne] = N[ne]);
      } else $ = N;
      return F && o(
        $,
        typeof u == "function" ? u.displayName || u.name || "Unknown" : u
      ), x(
        u,
        F,
        $,
        r(),
        he,
        ae
      );
    }
    function m(u) {
      p(u) ? u._store && (u._store.validated = 1) : typeof u == "object" && u !== null && u.$$typeof === re && (u._payload.status === "fulfilled" ? p(u._payload.value) && u._payload.value._store && (u._payload.value._store.validated = 1) : u._store && (u._store.validated = 1));
    }
    function p(u) {
      return typeof u == "object" && u !== null && u.$$typeof === g;
    }
    var d = Ws, g = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), S = Symbol.for("react.fragment"), J = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), I = Symbol.for("react.consumer"), T = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), re = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), ee = Symbol.for("react.client.reference"), j = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ie = Object.prototype.hasOwnProperty, L = Array.isArray, z = console.createTask ? console.createTask : function() {
      return null;
    };
    d = {
      react_stack_bottom_frame: function(u) {
        return u();
      }
    };
    var A, w = {}, H = d.react_stack_bottom_frame.bind(
      d,
      i
    )(), _ = z(t(i)), l = {};
    _r.Fragment = S, _r.jsx = function(u, N, $) {
      var Y = 1e4 > j.recentlyCreatedOwnerStacks++;
      return C(
        u,
        N,
        $,
        !1,
        Y ? Error("react-stack-top-frame") : H,
        Y ? z(t(u)) : _
      );
    }, _r.jsxs = function(u, N, $) {
      var Y = 1e4 > j.recentlyCreatedOwnerStacks++;
      return C(
        u,
        N,
        $,
        !0,
        Y ? Error("react-stack-top-frame") : H,
        Y ? z(t(u)) : _
      );
    };
  }()), _r;
}
process.env.NODE_ENV === "production" ? jn.exports = Vs() : jn.exports = qs();
var a = jn.exports;
function ms(s) {
  var e, n, t = "";
  if (typeof s == "string" || typeof s == "number") t += s;
  else if (typeof s == "object") if (Array.isArray(s)) {
    var r = s.length;
    for (e = 0; e < r; e++) s[e] && (n = ms(s[e])) && (t && (t += " "), t += n);
  } else for (n in s) s[n] && (t && (t += " "), t += n);
  return t;
}
function Ft() {
  for (var s, e, n = 0, t = "", r = arguments.length; n < r; n++) (s = arguments[n]) && (e = ms(s)) && (t && (t += " "), t += e);
  return t;
}
const Gn = ({ id: s, title: e, rightIcon: n, leftIcon: t, containerClass: r, onClick: i, variant: c = "primary" }) => {
  const o = c === "secondary";
  return /* @__PURE__ */ a.jsxs(
    "button",
    {
      id: s,
      className: Ft(
        "group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full px-5 md:px-7 py-2 md:py-3 font-general text-xs uppercase transition-all duration-300 cursor-target flex items-center justify-center",
        o ? "bg-blue-50 text-black hover:bg-blue-100" : "bg-blue-600 text-white shadow-lg hover:bg-blue-700",
        r
      ),
      onClick: i,
      children: [
        t && /* @__PURE__ */ a.jsx("span", { className: Ft(
          "mr-2 transition-transform duration-300",
          o ? "group-hover:scale-110" : "group-hover:scale-125 group-hover:text-pink-300"
        ), children: t }),
        /* @__PURE__ */ a.jsx("span", { className: "relative inline-flex overflow-hidden whitespace-nowrap", children: o ? /* @__PURE__ */ a.jsx("div", { className: "translate-y-0 transition duration-300 group-hover:text-blue-800 whitespace-nowrap", children: e }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("div", { className: "translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12 whitespace-nowrap", children: e }),
          /* @__PURE__ */ a.jsx("div", { className: "absolute translate-y-[164%] skew-y-12 text-pink-300 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0 whitespace-nowrap", children: e })
        ] }) }),
        n && /* @__PURE__ */ a.jsx("span", { className: Ft(
          "ml-2 transition-transform duration-300",
          o ? "group-hover:scale-110" : "group-hover:scale-125 group-hover:text-pink-300"
        ), children: n })
      ]
    }
  );
};
function Ks(s) {
  for (var e = [], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  s && s.addEventListener && s.addEventListener.apply(s, e);
}
function Js(s) {
  for (var e = [], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  s && s.removeEventListener && s.removeEventListener.apply(s, e);
}
var Vn = typeof window < "u", Zs = function(s) {
  me(s, []);
}, Qs = function(s) {
  var e = de(s);
  e.current = s, Zs(function() {
    return function() {
      return e.current();
    };
  });
}, ei = function(s) {
  var e = de(0), n = Oe(s), t = n[0], r = n[1], i = gs(function(c) {
    cancelAnimationFrame(e.current), e.current = requestAnimationFrame(function() {
      r(c);
    });
  }, []);
  return Qs(function() {
    cancelAnimationFrame(e.current);
  }), [t, i];
}, ti = function() {
  var s = ei(function() {
    return {
      x: Vn ? window.pageXOffset : 0,
      y: Vn ? window.pageYOffset : 0
    };
  }), e = s[0], n = s[1];
  return me(function() {
    var t = function() {
      n(function(r) {
        var i = window.pageXOffset, c = window.pageYOffset;
        return r.x !== i || r.y !== c ? {
          x: i,
          y: c
        } : r;
      });
    };
    return t(), Ks(window, "scroll", t, {
      capture: !1,
      passive: !0
    }), function() {
      Js(window, "scroll", t);
    };
  }, []), e;
};
const Ci = ({
  logoSrc: s = "/img/logo.png",
  navItems: e = [],
  actionButtons: n = [],
  audioSrc: t = "",
  onLogoClick: r
}) => {
  const [i, c] = Oe(!1), [o, h] = Oe(!1), [x, C] = Oe(!1), m = de(null), p = de(null), { y: d } = ti(), [g, R] = Oe(!0), S = de(0), J = () => {
    c((v) => !v), h((v) => !v);
  };
  return me(() => {
    var v, I;
    i ? (v = m.current) == null || v.play() : (I = m.current) == null || I.pause();
  }, [i]), me(() => {
    S.current = window.scrollY;
  }, []), me(() => {
    var v, I, T;
    d === 0 ? (R(!0), (v = p.current) == null || v.classList.remove("floating-nav")) : d > S.current && d > window.innerHeight ? (R(!1), (I = p.current) == null || I.classList.add("floating-nav")) : d < S.current && (R(!0), (T = p.current) == null || T.classList.add("floating-nav")), S.current = d;
  }, [d]), me(() => {
    p.current && rt.to(p.current, {
      y: g ? 0 : -100,
      opacity: g ? 1 : 0,
      duration: 0.3,
      ease: "power2.inOut"
    });
  }, [g]), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      "div",
      {
        ref: p,
        className: "fixed inset-x-0 top-4 h-16 border-none transition-colors duration-700 sm:inset-x-6",
        style: { zIndex: 9999 },
        children: /* @__PURE__ */ a.jsx("header", { className: "absolute top-1/2 w-full -translate-y-1/2", children: /* @__PURE__ */ a.jsxs("nav", { className: "flex size-full items-center justify-between p-4", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-4 md:gap-7", children: [
            s && /* @__PURE__ */ a.jsx(
              "img",
              {
                src: s,
                alt: "Logo",
                className: "w-10 h-10 object-contain cursor-pointer",
                onClick: r
              }
            ),
            /* @__PURE__ */ a.jsx("div", { className: "hidden md:flex items-center gap-3", children: n.map((v, I) => /* @__PURE__ */ a.jsx(
              Gn,
              {
                id: v.id,
                title: v.label,
                rightIcon: v.icon,
                variant: v.variant || "primary",
                containerClass: v.containerClass || "flex items-center justify-center gap-1",
                onClick: v.onClick
              },
              v.id || I
            )) })
          ] }),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              className: "md:hidden z-50 flex flex-col gap-1.5 p-2",
              onClick: () => C(!x),
              "aria-label": "Toggle menu",
              children: [
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${x ? "rotate-45 translate-y-2" : ""}` }),
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${x ? "opacity-0" : ""}` }),
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${x ? "-rotate-45 -translate-y-2" : ""}` })
              ]
            }
          ),
          /* @__PURE__ */ a.jsxs("div", { className: "hidden md:flex h-full items-center", children: [
            /* @__PURE__ */ a.jsx("div", { className: "md:flex md:items-center md:gap-1", children: e.map((v, I) => /* @__PURE__ */ a.jsx(
              "a",
              {
                href: v.url,
                className: "nav-hover-btn scroll-smooth",
                onClick: (T) => {
                  v.onClick && (T.preventDefault(), v.onClick());
                },
                children: v.label
              },
              I
            )) }),
            t && /* @__PURE__ */ a.jsxs(
              "button",
              {
                onClick: J,
                className: "ml-10 flex items-center space-x-0.5",
                children: [
                  /* @__PURE__ */ a.jsx(
                    "audio",
                    {
                      ref: m,
                      src: t,
                      loop: !0,
                      preload: "none"
                    }
                  ),
                  [1, 2, 3, 4].map((v) => /* @__PURE__ */ a.jsx(
                    "div",
                    {
                      className: Ft("indicator-line", {
                        active: o
                      }),
                      style: {
                        animationDelay: `${v * 0.1}s`
                      }
                    },
                    v
                  ))
                ]
              }
            )
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ a.jsx("div", { className: `md:hidden fixed inset-0 bg-black z-40 transition-all duration-500 ${x ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`, children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center justify-start min-h-full pt-32 pb-8 px-6 text-center overflow-y-auto", children: [
      /* @__PURE__ */ a.jsx("div", { className: `flex flex-col gap-3 w-full max-w-xs mb-8 transition-all duration-500 delay-100 ${x ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`, children: n.map((v, I) => /* @__PURE__ */ a.jsx(
        Gn,
        {
          id: `mobile-${v.id}`,
          title: v.label,
          rightIcon: v.icon,
          variant: v.variant || "primary",
          containerClass: v.containerClass || "!w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs",
          onClick: (T) => {
            C(!1), v.onClick && v.onClick(T);
          }
        },
        `mobile-${v.id || I}`
      )) }),
      /* @__PURE__ */ a.jsx("div", { className: `w-12 h-[1px] bg-zinc-800 mb-8 transition-all duration-500 delay-200 ${x ? "scale-100 opacity-100" : "scale-0 opacity-0"}` }),
      /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-6 items-center w-full", children: e.map((v, I) => /* @__PURE__ */ a.jsx(
        "a",
        {
          href: v.url,
          className: `text-2xl font-black font-zentry uppercase tracking-widest text-zinc-300 hover:text-white transition-all transform ${x ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
          style: { transitionDelay: `${200 + I * 50}ms`, transitionDuration: "500ms" },
          onClick: (T) => {
            C(!1), v.onClick && (T.preventDefault(), v.onClick(T));
          },
          children: v.label
        },
        I
      )) }),
      /* @__PURE__ */ a.jsx("div", { className: `w-12 h-[1px] bg-zinc-800 mt-8 mb-8 transition-all duration-500 delay-[500ms] ${x ? "scale-100 opacity-100" : "scale-0 opacity-0"}` }),
      t && /* @__PURE__ */ a.jsxs(
        "button",
        {
          onClick: J,
          className: `flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 px-6 py-2.5 rounded-full uppercase text-[10px] font-bold tracking-widest text-zinc-400 transition-all duration-500 delay-[600ms] ${x ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
          children: [
            "Toggle Audio",
            /* @__PURE__ */ a.jsx("div", { className: "flex items-center space-x-0.5", children: [1, 2, 3, 4].map((v) => /* @__PURE__ */ a.jsx(
              "div",
              {
                className: Ft("indicator-line", {
                  active: o
                }),
                style: {
                  animationDelay: `${v * 0.1}s`
                }
              },
              v
            )) })
          ]
        }
      )
    ] }) })
  ] });
};
function ri(s, e) {
  for (var n = 0; n < e.length; n++) {
    var t = e[n];
    t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(s, t.key, t);
  }
}
function ni(s, e, n) {
  return e && ri(s.prototype, e), s;
}
/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var ze, nn, ut, It, Yt, fr, xs, Vt, hr, vs, Pt, wt, ys, ws = function() {
  return ze || typeof window < "u" && (ze = window.gsap) && ze.registerPlugin && ze;
}, bs = 1, dr = [], K = [], Nt = [], Rr = Date.now, En = function(e, n) {
  return n;
}, si = function() {
  var e = hr.core, n = e.bridge || {}, t = e._scrollers, r = e._proxies;
  t.push.apply(t, K), r.push.apply(r, Nt), K = t, Nt = r, En = function(c, o) {
    return n[c](o);
  };
}, $t = function(e, n) {
  return ~Nt.indexOf(e) && Nt[Nt.indexOf(e) + 1][n];
}, Pr = function(e) {
  return !!~vs.indexOf(e);
}, qe = function(e, n, t, r, i) {
  return e.addEventListener(n, t, {
    passive: r !== !1,
    capture: !!i
  });
}, Ve = function(e, n, t, r) {
  return e.removeEventListener(n, t, !!r);
}, Xr = "scrollLeft", Br = "scrollTop", Nn = function() {
  return Pt && Pt.isPressed || K.cache++;
}, un = function(e, n) {
  var t = function r(i) {
    if (i || i === 0) {
      bs && (ut.history.scrollRestoration = "manual");
      var c = Pt && Pt.isPressed;
      i = r.v = Math.round(i) || (Pt && Pt.iOS ? 1 : 0), e(i), r.cacheID = K.cache, c && En("ss", i);
    } else (n || K.cache !== r.cacheID || En("ref")) && (r.cacheID = K.cache, r.v = e());
    return r.v + r.offset;
  };
  return t.offset = 0, e && t;
}, Qe = {
  s: Xr,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: un(function(s) {
    return arguments.length ? ut.scrollTo(s, Ce.sc()) : ut.pageXOffset || It[Xr] || Yt[Xr] || fr[Xr] || 0;
  })
}, Ce = {
  s: Br,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: Qe,
  sc: un(function(s) {
    return arguments.length ? ut.scrollTo(Qe.sc(), s) : ut.pageYOffset || It[Br] || Yt[Br] || fr[Br] || 0;
  })
}, tt = function(e, n) {
  return (n && n._ctx && n._ctx.selector || ze.utils.toArray)(e)[0] || (typeof e == "string" && ze.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null);
}, ii = function(e, n) {
  for (var t = n.length; t--; )
    if (n[t] === e || n[t].contains(e))
      return !0;
  return !1;
}, Ht = function(e, n) {
  var t = n.s, r = n.sc;
  Pr(e) && (e = It.scrollingElement || Yt);
  var i = K.indexOf(e), c = r === Ce.sc ? 1 : 2;
  !~i && (i = K.push(e) - 1), K[i + c] || qe(e, "scroll", Nn);
  var o = K[i + c], h = o || (K[i + c] = un($t(e, t), !0) || (Pr(e) ? r : un(function(x) {
    return arguments.length ? e[t] = x : e[t];
  })));
  return h.target = e, o || (h.smooth = ze.getProperty(e, "scrollBehavior") === "smooth"), h;
}, Cn = function(e, n, t) {
  var r = e, i = e, c = Rr(), o = c, h = n || 50, x = Math.max(500, h * 3), C = function(g, R) {
    var S = Rr();
    R || S - c > h ? (i = r, r = g, o = c, c = S) : t ? r += g : r = i + (g - i) / (S - o) * (c - o);
  }, m = function() {
    i = r = t ? 0 : r, o = c = 0;
  }, p = function(g) {
    var R = o, S = i, J = Rr();
    return (g || g === 0) && g !== r && C(g), c === o || J - o > x ? 0 : (r + (t ? S : -S)) / ((t ? J : c) - R) * 1e3;
  };
  return {
    update: C,
    reset: m,
    getVelocity: p
  };
}, kr = function(e, n) {
  return n && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e;
}, qn = function(e) {
  var n = Math.max.apply(Math, e), t = Math.min.apply(Math, e);
  return Math.abs(n) >= Math.abs(t) ? n : t;
}, _s = function() {
  hr = ze.core.globals().ScrollTrigger, hr && hr.core && si();
}, ks = function(e) {
  return ze = e || ws(), !nn && ze && typeof document < "u" && document.body && (ut = window, It = document, Yt = It.documentElement, fr = It.body, vs = [ut, It, Yt, fr], ze.utils.clamp, ys = ze.core.context || function() {
  }, Vt = "onpointerenter" in fr ? "pointer" : "mouse", xs = be.isTouch = ut.matchMedia && ut.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in ut || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, wt = be.eventTypes = ("ontouchstart" in Yt ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in Yt ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return bs = 0;
  }, 500), nn = 1), hr || _s(), nn;
};
Qe.op = Ce;
K.cache = 0;
var be = /* @__PURE__ */ function() {
  function s(n) {
    this.init(n);
  }
  var e = s.prototype;
  return e.init = function(t) {
    nn || ks(ze) || console.warn("Please gsap.registerPlugin(Observer)"), hr || _s();
    var r = t.tolerance, i = t.dragMinimum, c = t.type, o = t.target, h = t.lineHeight, x = t.debounce, C = t.preventDefault, m = t.onStop, p = t.onStopDelay, d = t.ignore, g = t.wheelSpeed, R = t.event, S = t.onDragStart, J = t.onDragEnd, v = t.onDrag, I = t.onPress, T = t.onRelease, U = t.onRight, P = t.onLeft, E = t.onUp, D = t.onDown, re = t.onChangeX, b = t.onChangeY, ee = t.onChange, j = t.onToggleX, Ie = t.onToggleY, L = t.onHover, z = t.onHoverEnd, A = t.onMove, w = t.ignoreCheck, H = t.isNormalizer, _ = t.onGestureStart, l = t.onGestureEnd, u = t.onWheel, N = t.onEnable, $ = t.onDisable, Y = t.onClick, he = t.scrollSpeed, ae = t.capture, F = t.allowClicks, le = t.lockAxis, ne = t.onLockAxis;
    this.target = o = tt(o) || Yt, this.vars = t, d && (d = ze.utils.toArray(d)), r = r || 1e-9, i = i || 0, g = g || 1, he = he || 1, c = c || "wheel,touch,pointer", x = x !== !1, h || (h = parseFloat(ut.getComputedStyle(fr).lineHeight) || 22);
    var Ue, Te, je, Z, fe, Se, Ge, f = this, Ye = 0, nt = 0, st = t.passive || !C && t.passive !== !1, ce = Ht(o, Qe), et = Ht(o, Ce), At = ce(), Wt = et(), Re = ~c.indexOf("touch") && !~c.indexOf("pointer") && wt[0] === "pointerdown", Ot = Pr(o), ye = o.ownerDocument || It, gt = [0, 0, 0], dt = [0, 0, 0], Ct = 0, xr = function() {
      return Ct = Rr();
    }, _e = function(O, se) {
      return (f.event = O) && d && ii(O.target, d) || se && Re && O.pointerType !== "touch" || w && w(O, se);
    }, $r = function() {
      f._vx.reset(), f._vy.reset(), Te.pause(), m && m(f);
    }, Tt = function() {
      var O = f.deltaX = qn(gt), se = f.deltaY = qn(dt), y = Math.abs(O) >= r, W = Math.abs(se) >= r;
      ee && (y || W) && ee(f, O, se, gt, dt), y && (U && f.deltaX > 0 && U(f), P && f.deltaX < 0 && P(f), re && re(f), j && f.deltaX < 0 != Ye < 0 && j(f), Ye = f.deltaX, gt[0] = gt[1] = gt[2] = 0), W && (D && f.deltaY > 0 && D(f), E && f.deltaY < 0 && E(f), b && b(f), Ie && f.deltaY < 0 != nt < 0 && Ie(f), nt = f.deltaY, dt[0] = dt[1] = dt[2] = 0), (Z || je) && (A && A(f), je && (S && je === 1 && S(f), v && v(f), je = 0), Z = !1), Se && !(Se = !1) && ne && ne(f), fe && (u(f), fe = !1), Ue = 0;
    }, nr = function(O, se, y) {
      gt[y] += O, dt[y] += se, f._vx.update(O), f._vy.update(se), x ? Ue || (Ue = requestAnimationFrame(Tt)) : Tt();
    }, sr = function(O, se) {
      le && !Ge && (f.axis = Ge = Math.abs(O) > Math.abs(se) ? "x" : "y", Se = !0), Ge !== "y" && (gt[2] += O, f._vx.update(O, !0)), Ge !== "x" && (dt[2] += se, f._vy.update(se, !0)), x ? Ue || (Ue = requestAnimationFrame(Tt)) : Tt();
    }, Dt = function(O) {
      if (!_e(O, 1)) {
        O = kr(O, C);
        var se = O.clientX, y = O.clientY, W = se - f.x, M = y - f.y, X = f.isDragging;
        f.x = se, f.y = y, (X || (W || M) && (Math.abs(f.startX - se) >= i || Math.abs(f.startY - y) >= i)) && (je || (je = X ? 2 : 1), X || (f.isDragging = !0), sr(W, M));
      }
    }, Xt = f.onPress = function(B) {
      _e(B, 1) || B && B.button || (f.axis = Ge = null, Te.pause(), f.isPressed = !0, B = kr(B), Ye = nt = 0, f.startX = f.x = B.clientX, f.startY = f.y = B.clientY, f._vx.reset(), f._vy.reset(), qe(H ? o : ye, wt[1], Dt, st, !0), f.deltaX = f.deltaY = 0, I && I(f));
    }, Q = f.onRelease = function(B) {
      if (!_e(B, 1)) {
        Ve(H ? o : ye, wt[1], Dt, !0);
        var O = !isNaN(f.y - f.startY), se = f.isDragging, y = se && (Math.abs(f.x - f.startX) > 3 || Math.abs(f.y - f.startY) > 3), W = kr(B);
        !y && O && (f._vx.reset(), f._vy.reset(), C && F && ze.delayedCall(0.08, function() {
          if (Rr() - Ct > 300 && !B.defaultPrevented) {
            if (B.target.click)
              B.target.click();
            else if (ye.createEvent) {
              var M = ye.createEvent("MouseEvents");
              M.initMouseEvent("click", !0, !0, ut, 1, W.screenX, W.screenY, W.clientX, W.clientY, !1, !1, !1, !1, 0, null), B.target.dispatchEvent(M);
            }
          }
        })), f.isDragging = f.isGesturing = f.isPressed = !1, m && se && !H && Te.restart(!0), je && Tt(), J && se && J(f), T && T(f, y);
      }
    }, Bt = function(O) {
      return O.touches && O.touches.length > 1 && (f.isGesturing = !0) && _(O, f.isDragging);
    }, mt = function() {
      return (f.isGesturing = !1) || l(f);
    }, xt = function(O) {
      if (!_e(O)) {
        var se = ce(), y = et();
        nr((se - At) * he, (y - Wt) * he, 1), At = se, Wt = y, m && Te.restart(!0);
      }
    }, vt = function(O) {
      if (!_e(O)) {
        O = kr(O, C), u && (fe = !0);
        var se = (O.deltaMode === 1 ? h : O.deltaMode === 2 ? ut.innerHeight : 1) * g;
        nr(O.deltaX * se, O.deltaY * se, 0), m && !H && Te.restart(!0);
      }
    }, Ut = function(O) {
      if (!_e(O)) {
        var se = O.clientX, y = O.clientY, W = se - f.x, M = y - f.y;
        f.x = se, f.y = y, Z = !0, m && Te.restart(!0), (W || M) && sr(W, M);
      }
    }, ir = function(O) {
      f.event = O, L(f);
    }, St = function(O) {
      f.event = O, z(f);
    }, vr = function(O) {
      return _e(O) || kr(O, C) && Y(f);
    };
    Te = f._dc = ze.delayedCall(p || 0.25, $r).pause(), f.deltaX = f.deltaY = 0, f._vx = Cn(0, 50, !0), f._vy = Cn(0, 50, !0), f.scrollX = ce, f.scrollY = et, f.isDragging = f.isGesturing = f.isPressed = !1, ys(this), f.enable = function(B) {
      return f.isEnabled || (qe(Ot ? ye : o, "scroll", Nn), c.indexOf("scroll") >= 0 && qe(Ot ? ye : o, "scroll", xt, st, ae), c.indexOf("wheel") >= 0 && qe(o, "wheel", vt, st, ae), (c.indexOf("touch") >= 0 && xs || c.indexOf("pointer") >= 0) && (qe(o, wt[0], Xt, st, ae), qe(ye, wt[2], Q), qe(ye, wt[3], Q), F && qe(o, "click", xr, !0, !0), Y && qe(o, "click", vr), _ && qe(ye, "gesturestart", Bt), l && qe(ye, "gestureend", mt), L && qe(o, Vt + "enter", ir), z && qe(o, Vt + "leave", St), A && qe(o, Vt + "move", Ut)), f.isEnabled = !0, f.isDragging = f.isGesturing = f.isPressed = Z = je = !1, f._vx.reset(), f._vy.reset(), At = ce(), Wt = et(), B && B.type && Xt(B), N && N(f)), f;
    }, f.disable = function() {
      f.isEnabled && (dr.filter(function(B) {
        return B !== f && Pr(B.target);
      }).length || Ve(Ot ? ye : o, "scroll", Nn), f.isPressed && (f._vx.reset(), f._vy.reset(), Ve(H ? o : ye, wt[1], Dt, !0)), Ve(Ot ? ye : o, "scroll", xt, ae), Ve(o, "wheel", vt, ae), Ve(o, wt[0], Xt, ae), Ve(ye, wt[2], Q), Ve(ye, wt[3], Q), Ve(o, "click", xr, !0), Ve(o, "click", vr), Ve(ye, "gesturestart", Bt), Ve(ye, "gestureend", mt), Ve(o, Vt + "enter", ir), Ve(o, Vt + "leave", St), Ve(o, Vt + "move", Ut), f.isEnabled = f.isPressed = f.isDragging = !1, $ && $(f));
    }, f.kill = f.revert = function() {
      f.disable();
      var B = dr.indexOf(f);
      B >= 0 && dr.splice(B, 1), Pt === f && (Pt = 0);
    }, dr.push(f), H && Pr(o) && (Pt = f), f.enable(R);
  }, ni(s, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity();
    }
  }]), s;
}();
be.version = "3.15.0";
be.create = function(s) {
  return new be(s);
};
be.register = ks;
be.getAll = function() {
  return dr.slice();
};
be.getById = function(s) {
  return dr.filter(function(e) {
    return e.vars.id === s;
  })[0];
};
ws() && ze.registerPlugin(be);
/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var k, cr, q, oe, ct, ie, Dn, dn, Yr, Mr, Er, Ur, We, pn, Tn, Je, Kn, Jn, ur, js, mn, Es, Ke, Sn, Ns, Cs, zt, Rn, Ln, pr, zn, Ar, Pn, xn, Gr = 1, Xe = Date.now, vn = Xe(), pt = 0, Nr = 0, Zn = function(e, n, t) {
  var r = lt(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
  return t["_" + n + "Clamp"] = r, r ? e.substr(6, e.length - 7) : e;
}, Qn = function(e, n) {
  return n && (!lt(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e;
}, oi = function s() {
  return Nr && requestAnimationFrame(s);
}, es = function() {
  return pn = 1;
}, ts = function() {
  return pn = 0;
}, jt = function(e) {
  return e;
}, Cr = function(e) {
  return Math.round(e * 1e5) / 1e5 || 0;
}, Ts = function() {
  return typeof window < "u";
}, Ss = function() {
  return k || Ts() && (k = window.gsap) && k.registerPlugin && k;
}, er = function(e) {
  return !!~Dn.indexOf(e);
}, Rs = function(e) {
  return (e === "Height" ? zn : q["inner" + e]) || ct["client" + e] || ie["client" + e];
}, Ps = function(e) {
  return $t(e, "getBoundingClientRect") || (er(e) ? function() {
    return cn.width = q.innerWidth, cn.height = zn, cn;
  } : function() {
    return Rt(e);
  });
}, ai = function(e, n, t) {
  var r = t.d, i = t.d2, c = t.a;
  return (c = $t(e, "getBoundingClientRect")) ? function() {
    return c()[r];
  } : function() {
    return (n ? Rs(i) : e["client" + i]) || 0;
  };
}, li = function(e, n) {
  return !n || ~Nt.indexOf(e) ? Ps(e) : function() {
    return cn;
  };
}, Et = function(e, n) {
  var t = n.s, r = n.d2, i = n.d, c = n.a;
  return Math.max(0, (t = "scroll" + r) && (c = $t(e, t)) ? c() - Ps(e)()[i] : er(e) ? (ct[t] || ie[t]) - Rs(r) : e[t] - e["offset" + r]);
}, Vr = function(e, n) {
  for (var t = 0; t < ur.length; t += 3)
    (!n || ~n.indexOf(ur[t + 1])) && e(ur[t], ur[t + 1], ur[t + 2]);
}, lt = function(e) {
  return typeof e == "string";
}, Be = function(e) {
  return typeof e == "function";
}, Tr = function(e) {
  return typeof e == "number";
}, qt = function(e) {
  return typeof e == "object";
}, jr = function(e, n, t) {
  return e && e.progress(n ? 0 : 1) && t && e.pause();
}, or = function(e, n, t) {
  if (e.enabled) {
    var r = e._ctx ? e._ctx.add(function() {
      return n(e, t);
    }) : n(e, t);
    r && r.totalTime && (e.callbackAnimation = r);
  }
}, ar = Math.abs, Ms = "left", As = "top", In = "right", Yn = "bottom", Jt = "width", Zt = "height", Or = "Right", Dr = "Left", Lr = "Top", zr = "Bottom", ke = "padding", ft = "margin", mr = "Width", Fn = "Height", Ne = "px", ht = function(e) {
  return q.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}, ci = function(e) {
  var n = ht(e).position;
  e.style.position = n === "absolute" || n === "fixed" ? n : "relative";
}, rs = function(e, n) {
  for (var t in n)
    t in e || (e[t] = n[t]);
  return e;
}, Rt = function(e, n) {
  var t = n && ht(e)[Tn] !== "matrix(1, 0, 0, 1, 0, 0)" && k.to(e, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), r = e.getBoundingClientRect ? e.getBoundingClientRect() : e.scrollingElement.getBoundingClientRect();
  return t && t.progress(0).kill(), r;
}, fn = function(e, n) {
  var t = n.d2;
  return e["offset" + t] || e["client" + t] || 0;
}, Os = function(e) {
  var n = [], t = e.labels, r = e.duration(), i;
  for (i in t)
    n.push(t[i] / r);
  return n;
}, ui = function(e) {
  return function(n) {
    return k.utils.snap(Os(e), n);
  };
}, $n = function(e) {
  var n = k.utils.snap(e), t = Array.isArray(e) && e.slice(0).sort(function(r, i) {
    return r - i;
  });
  return t ? function(r, i, c) {
    c === void 0 && (c = 1e-3);
    var o;
    if (!i)
      return n(r);
    if (i > 0) {
      for (r -= c, o = 0; o < t.length; o++)
        if (t[o] >= r)
          return t[o];
      return t[o - 1];
    } else
      for (o = t.length, r += c; o--; )
        if (t[o] <= r)
          return t[o];
    return t[0];
  } : function(r, i, c) {
    c === void 0 && (c = 1e-3);
    var o = n(r);
    return !i || Math.abs(o - r) < c || o - r < 0 == i < 0 ? o : n(i < 0 ? r - e : r + e);
  };
}, di = function(e) {
  return function(n, t) {
    return $n(Os(e))(n, t.direction);
  };
}, qr = function(e, n, t, r) {
  return t.split(",").forEach(function(i) {
    return e(n, i, r);
  });
}, Ae = function(e, n, t, r, i) {
  return e.addEventListener(n, t, {
    passive: !r,
    capture: !!i
  });
}, Me = function(e, n, t, r) {
  return e.removeEventListener(n, t, !!r);
}, Kr = function(e, n, t) {
  t = t && t.wheelHandler, t && (e(n, "wheel", t), e(n, "touchmove", t));
}, ns = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
}, Jr = {
  toggleActions: "play",
  anticipatePin: 0
}, hn = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
}, sn = function(e, n) {
  if (lt(e)) {
    var t = e.indexOf("="), r = ~t ? +(e.charAt(t - 1) + 1) * parseFloat(e.substr(t + 1)) : 0;
    ~t && (e.indexOf("%") > t && (r *= n / 100), e = e.substr(0, t - 1)), e = r + (e in hn ? hn[e] * n : ~e.indexOf("%") ? parseFloat(e) * n / 100 : parseFloat(e) || 0);
  }
  return e;
}, Zr = function(e, n, t, r, i, c, o, h) {
  var x = i.startColor, C = i.endColor, m = i.fontSize, p = i.indent, d = i.fontWeight, g = oe.createElement("div"), R = er(t) || $t(t, "pinType") === "fixed", S = e.indexOf("scroller") !== -1, J = R ? ie : t.tagName === "IFRAME" ? t.contentDocument.body : t, v = e.indexOf("start") !== -1, I = v ? x : C, T = "border-color:" + I + ";font-size:" + m + ";color:" + I + ";font-weight:" + d + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return T += "position:" + ((S || h) && R ? "fixed;" : "absolute;"), (S || h || !R) && (T += (r === Ce ? In : Yn) + ":" + (c + parseFloat(p)) + "px;"), o && (T += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), g._isStart = v, g.setAttribute("class", "gsap-marker-" + e + (n ? " marker-" + n : "")), g.style.cssText = T, g.innerText = n || n === 0 ? e + "-" + n : e, J.children[0] ? J.insertBefore(g, J.children[0]) : J.appendChild(g), g._offset = g["offset" + r.op.d2], on(g, 0, r, v), g;
}, on = function(e, n, t, r) {
  var i = {
    display: "block"
  }, c = t[r ? "os2" : "p2"], o = t[r ? "p2" : "os2"];
  e._isFlipped = r, i[t.a + "Percent"] = r ? -100 : 0, i[t.a] = r ? "1px" : 0, i["border" + c + mr] = 1, i["border" + o + mr] = 0, i[t.p] = n + "px", k.set(e, i);
}, G = [], Mn = {}, Fr, ss = function() {
  return Xe() - pt > 34 && (Fr || (Fr = requestAnimationFrame(Mt)));
}, lr = function() {
  (!Ke || !Ke.isPressed || Ke.startX > ie.clientWidth) && (K.cache++, Ke ? Fr || (Fr = requestAnimationFrame(Mt)) : Mt(), pt || rr("scrollStart"), pt = Xe());
}, yn = function() {
  Cs = q.innerWidth, Ns = q.innerHeight;
}, Sr = function(e) {
  K.cache++, (e === !0 || !We && !Es && !oe.fullscreenElement && !oe.webkitFullscreenElement && (!Sn || Cs !== q.innerWidth || Math.abs(q.innerHeight - Ns) > q.innerHeight * 0.25)) && dn.restart(!0);
}, tr = {}, fi = [], Ds = function s() {
  return Me(V, "scrollEnd", s) || Kt(!0);
}, rr = function(e) {
  return tr[e] && tr[e].map(function(n) {
    return n();
  }) || fi;
}, at = [], Ls = function(e) {
  for (var n = 0; n < at.length; n += 5)
    (!e || at[n + 4] && at[n + 4].query === e) && (at[n].style.cssText = at[n + 1], at[n].getBBox && at[n].setAttribute("transform", at[n + 2] || ""), at[n + 3].uncache = 1);
}, zs = function() {
  return K.forEach(function(e) {
    return Be(e) && ++e.cacheID && (e.rec = e());
  });
}, Hn = function(e, n) {
  var t;
  for (Je = 0; Je < G.length; Je++)
    t = G[Je], t && (!n || t._ctx === n) && (e ? t.kill(1) : t.revert(!0, !0));
  Ar = !0, n && Ls(n), n || rr("revert");
}, Is = function(e, n) {
  K.cache++, (n || !Ze) && K.forEach(function(t) {
    return Be(t) && t.cacheID++ && (t.rec = 0);
  }), lt(e) && (q.history.scrollRestoration = Ln = e);
}, Ze, Qt = 0, is, hi = function() {
  if (is !== Qt) {
    var e = is = Qt;
    requestAnimationFrame(function() {
      return e === Qt && Kt(!0);
    });
  }
}, Ys = function() {
  ie.appendChild(pr), zn = !Ke && pr.offsetHeight || q.innerHeight, ie.removeChild(pr);
}, os = function(e) {
  return Yr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n) {
    return n.style.display = e ? "none" : "block";
  });
}, Kt = function(e, n) {
  if (ct = oe.documentElement, ie = oe.body, Dn = [q, oe, ct, ie], pt && !e && !Ar) {
    Ae(V, "scrollEnd", Ds);
    return;
  }
  Ys(), Ze = V.isRefreshing = !0, Ar || zs();
  var t = rr("refreshInit");
  js && V.sort(), n || Hn(), K.forEach(function(r) {
    Be(r) && (r.smooth && (r.target.style.scrollBehavior = "auto"), r(0));
  }), G.slice(0).forEach(function(r) {
    return r.refresh();
  }), Ar = !1, G.forEach(function(r) {
    if (r._subPinOffset && r.pin) {
      var i = r.vars.horizontal ? "offsetWidth" : "offsetHeight", c = r.pin[i];
      r.revert(!0, 1), r.adjustPinSpacing(r.pin[i] - c), r.refresh();
    }
  }), Pn = 1, os(!0), G.forEach(function(r) {
    var i = Et(r.scroller, r._dir), c = r.vars.end === "max" || r._endClamp && r.end > i, o = r._startClamp && r.start >= i;
    (c || o) && r.setPositions(o ? i - 1 : r.start, c ? Math.max(o ? i : r.start + 1, i) : r.end, !0);
  }), os(!1), Pn = 0, t.forEach(function(r) {
    return r && r.render && r.render(-1);
  }), K.forEach(function(r) {
    Be(r) && (r.smooth && requestAnimationFrame(function() {
      return r.target.style.scrollBehavior = "smooth";
    }), r.rec && r(r.rec));
  }), Is(Ln, 1), dn.pause(), Qt++, Ze = 2, Mt(2), G.forEach(function(r) {
    return Be(r.vars.onRefresh) && r.vars.onRefresh(r);
  }), Ze = V.isRefreshing = !1, rr("refresh");
}, An = 0, an = 1, Ir, Mt = function(e) {
  if (e === 2 || !Ze && !Ar) {
    V.isUpdating = !0, Ir && Ir.update(0);
    var n = G.length, t = Xe(), r = t - vn >= 50, i = n && G[0].scroll();
    if (an = An > i ? -1 : 1, Ze || (An = i), r && (pt && !pn && t - pt > 200 && (pt = 0, rr("scrollEnd")), Er = vn, vn = t), an < 0) {
      for (Je = n; Je-- > 0; )
        G[Je] && G[Je].update(0, r);
      an = 1;
    } else
      for (Je = 0; Je < n; Je++)
        G[Je] && G[Je].update(0, r);
    V.isUpdating = !1;
  }
  Fr = 0;
}, On = [Ms, As, Yn, In, ft + zr, ft + Or, ft + Lr, ft + Dr, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], ln = On.concat([Jt, Zt, "boxSizing", "max" + mr, "max" + Fn, "position", ft, ke, ke + Lr, ke + Or, ke + zr, ke + Dr]), pi = function(e, n, t) {
  gr(t);
  var r = e._gsap;
  if (r.spacerIsNative)
    gr(r.spacerState);
  else if (e._gsap.swappedIn) {
    var i = n.parentNode;
    i && (i.insertBefore(e, n), i.removeChild(n));
  }
  e._gsap.swappedIn = !1;
}, wn = function(e, n, t, r) {
  if (!e._gsap.swappedIn) {
    for (var i = On.length, c = n.style, o = e.style, h; i--; )
      h = On[i], c[h] = t[h];
    c.position = t.position === "absolute" ? "absolute" : "relative", t.display === "inline" && (c.display = "inline-block"), o[Yn] = o[In] = "auto", c.flexBasis = t.flexBasis || "auto", c.overflow = "visible", c.boxSizing = "border-box", c[Jt] = fn(e, Qe) + Ne, c[Zt] = fn(e, Ce) + Ne, c[ke] = o[ft] = o[As] = o[Ms] = "0", gr(r), o[Jt] = o["max" + mr] = t[Jt], o[Zt] = o["max" + Fn] = t[Zt], o[ke] = t[ke], e.parentNode !== n && (e.parentNode.insertBefore(n, e), n.appendChild(e)), e._gsap.swappedIn = !0;
  }
}, gi = /([A-Z])/g, gr = function(e) {
  if (e) {
    var n = e.t.style, t = e.length, r = 0, i, c;
    for ((e.t._gsap || k.core.getCache(e.t)).uncache = 1; r < t; r += 2)
      c = e[r + 1], i = e[r], c ? n[i] = c : n[i] && n.removeProperty(i.replace(gi, "-$1").toLowerCase());
  }
}, Qr = function(e) {
  for (var n = ln.length, t = e.style, r = [], i = 0; i < n; i++)
    r.push(ln[i], t[ln[i]]);
  return r.t = e, r;
}, mi = function(e, n, t) {
  for (var r = [], i = e.length, c = t ? 8 : 0, o; c < i; c += 2)
    o = e[c], r.push(o, o in n ? n[o] : e[c + 1]);
  return r.t = e.t, r;
}, cn = {
  left: 0,
  top: 0
}, as = function(e, n, t, r, i, c, o, h, x, C, m, p, d, g) {
  Be(e) && (e = e(h)), lt(e) && e.substr(0, 3) === "max" && (e = p + (e.charAt(4) === "=" ? sn("0" + e.substr(3), t) : 0));
  var R = d ? d.time() : 0, S, J, v;
  if (d && d.seek(0), isNaN(e) || (e = +e), Tr(e))
    d && (e = k.utils.mapRange(d.scrollTrigger.start, d.scrollTrigger.end, 0, p, e)), o && on(o, t, r, !0);
  else {
    Be(n) && (n = n(h));
    var I = (e || "0").split(" "), T, U, P, E;
    v = tt(n, h) || ie, T = Rt(v) || {}, (!T || !T.left && !T.top) && ht(v).display === "none" && (E = v.style.display, v.style.display = "block", T = Rt(v), E ? v.style.display = E : v.style.removeProperty("display")), U = sn(I[0], T[r.d]), P = sn(I[1] || "0", t), e = T[r.p] - x[r.p] - C + U + i - P, o && on(o, P, r, t - P < 20 || o._isStart && P > 20), t -= t - P;
  }
  if (g && (h[g] = e || -1e-3, e < 0 && (e = 0)), c) {
    var D = e + t, re = c._isStart;
    S = "scroll" + r.d2, on(c, D, r, re && D > 20 || !re && (m ? Math.max(ie[S], ct[S]) : c.parentNode[S]) <= D + 1), m && (x = Rt(o), m && (c.style[r.op.p] = x[r.op.p] - r.op.m - c._offset + Ne));
  }
  return d && v && (S = Rt(v), d.seek(p), J = Rt(v), d._caScrollDist = S[r.p] - J[r.p], e = e / d._caScrollDist * p), d && d.seek(R), d ? e : Math.round(e);
}, xi = /(webkit|moz|length|cssText|inset)/i, ls = function(e, n, t, r) {
  if (e.parentNode !== n) {
    var i = e.style, c, o;
    if (n === ie) {
      e._stOrig = i.cssText, o = ht(e);
      for (c in o)
        !+c && !xi.test(c) && o[c] && typeof i[c] == "string" && c !== "0" && (i[c] = o[c]);
      i.top = t, i.left = r;
    } else
      i.cssText = e._stOrig;
    k.core.getCache(e).uncache = 1, n.appendChild(e);
  }
}, Fs = function(e, n, t) {
  var r = n, i = r;
  return function(c) {
    var o = Math.round(e());
    return o !== r && o !== i && Math.abs(o - r) > 3 && Math.abs(o - i) > 3 && (c = o, t && t()), i = r, r = Math.round(c), r;
  };
}, en = function(e, n, t) {
  var r = {};
  r[n.p] = "+=" + t, k.set(e, r);
}, cs = function(e, n) {
  var t = Ht(e, n), r = "_scroll" + n.p2, i = function c(o, h, x, C, m) {
    var p = c.tween, d = h.onComplete, g = {};
    x = x || t();
    var R = Fs(t, x, function() {
      p.kill(), c.tween = 0;
    });
    return m = C && m || 0, C = C || o - x, p && p.kill(), h[r] = o, h.inherit = !1, h.modifiers = g, g[r] = function() {
      return R(x + C * p.ratio + m * p.ratio * p.ratio);
    }, h.onUpdate = function() {
      K.cache++, c.tween && Mt();
    }, h.onComplete = function() {
      c.tween = 0, d && d.call(p);
    }, p = c.tween = k.to(e, h), p;
  };
  return e[r] = t, t.wheelHandler = function() {
    return i.tween && i.tween.kill() && (i.tween = 0);
  }, Ae(e, "wheel", t.wheelHandler), V.isTouch && Ae(e, "touchmove", t.wheelHandler), i;
}, V = /* @__PURE__ */ function() {
  function s(n, t) {
    cr || s.register(k) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), Rn(this), this.init(n, t);
  }
  var e = s.prototype;
  return e.init = function(t, r) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Nr) {
      this.update = this.refresh = this.kill = jt;
      return;
    }
    t = rs(lt(t) || Tr(t) || t.nodeType ? {
      trigger: t
    } : t, Jr);
    var i = t, c = i.onUpdate, o = i.toggleClass, h = i.id, x = i.onToggle, C = i.onRefresh, m = i.scrub, p = i.trigger, d = i.pin, g = i.pinSpacing, R = i.invalidateOnRefresh, S = i.anticipatePin, J = i.onScrubComplete, v = i.onSnapComplete, I = i.once, T = i.snap, U = i.pinReparent, P = i.pinSpacer, E = i.containerAnimation, D = i.fastScrollEnd, re = i.preventOverlaps, b = t.horizontal || t.containerAnimation && t.horizontal !== !1 ? Qe : Ce, ee = !m && m !== 0, j = tt(t.scroller || q), Ie = k.core.getCache(j), L = er(j), z = ("pinType" in t ? t.pinType : $t(j, "pinType") || L && "fixed") === "fixed", A = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack], w = ee && t.toggleActions.split(" "), H = "markers" in t ? t.markers : Jr.markers, _ = L ? 0 : parseFloat(ht(j)["border" + b.p2 + mr]) || 0, l = this, u = t.onRefreshInit && function() {
      return t.onRefreshInit(l);
    }, N = ai(j, L, b), $ = li(j, L), Y = 0, he = 0, ae = 0, F = Ht(j, b), le, ne, Ue, Te, je, Z, fe, Se, Ge, f, Ye, nt, st, ce, et, At, Wt, Re, Ot, ye, gt, dt, Ct, xr, _e, $r, Tt, nr, sr, Dt, Xt, Q, Bt, mt, xt, vt, Ut, ir, St;
    if (l._startClamp = l._endClamp = !1, l._dir = b, S *= 45, l.scroller = j, l.scroll = E ? E.time.bind(E) : F, Te = F(), l.vars = t, r = r || t.animation, "refreshPriority" in t && (js = 1, t.refreshPriority === -9999 && (Ir = l)), Ie.tweenScroll = Ie.tweenScroll || {
      top: cs(j, Ce),
      left: cs(j, Qe)
    }, l.tweenTo = le = Ie.tweenScroll[b.p], l.scrubDuration = function(y) {
      Bt = Tr(y) && y, Bt ? Q ? Q.duration(y) : Q = k.to(r, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: Bt,
        paused: !0,
        onComplete: function() {
          return J && J(l);
        }
      }) : (Q && Q.progress(1).kill(), Q = 0);
    }, r && (r.vars.lazy = !1, r._initted && !l.isReverted || r.vars.immediateRender !== !1 && t.immediateRender !== !1 && r.duration() && r.render(0, !0, !0), l.animation = r.pause(), r.scrollTrigger = l, l.scrubDuration(m), Dt = 0, h || (h = r.vars.id)), T && ((!qt(T) || T.push) && (T = {
      snapTo: T
    }), "scrollBehavior" in ie.style && k.set(L ? [ie, ct] : j, {
      scrollBehavior: "auto"
    }), K.forEach(function(y) {
      return Be(y) && y.target === (L ? oe.scrollingElement || ct : j) && (y.smooth = !1);
    }), Ue = Be(T.snapTo) ? T.snapTo : T.snapTo === "labels" ? ui(r) : T.snapTo === "labelsDirectional" ? di(r) : T.directional !== !1 ? function(y, W) {
      return $n(T.snapTo)(y, Xe() - he < 500 ? 0 : W.direction);
    } : k.utils.snap(T.snapTo), mt = T.duration || {
      min: 0.1,
      max: 2
    }, mt = qt(mt) ? Mr(mt.min, mt.max) : Mr(mt, mt), xt = k.delayedCall(T.delay || Bt / 2 || 0.1, function() {
      var y = F(), W = Xe() - he < 500, M = le.tween;
      if ((W || Math.abs(l.getVelocity()) < 10) && !M && !pn && Y !== y) {
        var X = (y - Z) / ce, Pe = r && !ee ? r.totalProgress() : X, te = W ? 0 : (Pe - Xt) / (Xe() - Er) * 1e3 || 0, we = k.utils.clamp(-X, 1 - X, ar(te / 2) * te / 0.185), Fe = X + (T.inertia === !1 ? 0 : we), xe, pe, ue = T, yt = ue.onStart, ge = ue.onInterrupt, it = ue.onComplete;
        if (xe = Ue(Fe, l), Tr(xe) || (xe = Fe), pe = Math.max(0, Math.round(Z + xe * ce)), y <= fe && y >= Z && pe !== y) {
          if (M && !M._initted && M.data <= ar(pe - y))
            return;
          T.inertia === !1 && (we = xe - X), le(pe, {
            duration: mt(ar(Math.max(ar(Fe - Pe), ar(xe - Pe)) * 0.185 / te / 0.05 || 0)),
            ease: T.ease || "power3",
            data: ar(pe - y),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return xt.restart(!0) && ge && or(l, ge);
            },
            onComplete: function() {
              l.update(), Y = F(), r && !ee && (Q ? Q.resetTo("totalProgress", xe, r._tTime / r._tDur) : r.progress(xe)), Dt = Xt = r && !ee ? r.totalProgress() : l.progress, v && v(l), it && or(l, it);
            }
          }, y, we * ce, pe - y - we * ce), yt && or(l, yt, le.tween);
        }
      } else l.isActive && Y !== y && xt.restart(!0);
    }).pause()), h && (Mn[h] = l), p = l.trigger = tt(p || d !== !0 && d), St = p && p._gsap && p._gsap.stRevert, St && (St = St(l)), d = d === !0 ? p : tt(d), lt(o) && (o = {
      targets: p,
      className: o
    }), d && (g === !1 || g === ft || (g = !g && d.parentNode && d.parentNode.style && ht(d.parentNode).display === "flex" ? !1 : ke), l.pin = d, ne = k.core.getCache(d), ne.spacer ? et = ne.pinState : (P && (P = tt(P), P && !P.nodeType && (P = P.current || P.nativeElement), ne.spacerIsNative = !!P, P && (ne.spacerState = Qr(P))), ne.spacer = Re = P || oe.createElement("div"), Re.classList.add("pin-spacer"), h && Re.classList.add("pin-spacer-" + h), ne.pinState = et = Qr(d)), t.force3D !== !1 && k.set(d, {
      force3D: !0
    }), l.spacer = Re = ne.spacer, sr = ht(d), xr = sr[g + b.os2], ye = k.getProperty(d), gt = k.quickSetter(d, b.a, Ne), wn(d, Re, sr), Wt = Qr(d)), H) {
      nt = qt(H) ? rs(H, ns) : ns, f = Zr("scroller-start", h, j, b, nt, 0), Ye = Zr("scroller-end", h, j, b, nt, 0, f), Ot = f["offset" + b.op.d2];
      var vr = tt($t(j, "content") || j);
      Se = this.markerStart = Zr("start", h, vr, b, nt, Ot, 0, E), Ge = this.markerEnd = Zr("end", h, vr, b, nt, Ot, 0, E), E && (ir = k.quickSetter([Se, Ge], b.a, Ne)), !z && !(Nt.length && $t(j, "fixedMarkers") === !0) && (ci(L ? ie : j), k.set([f, Ye], {
        force3D: !0
      }), $r = k.quickSetter(f, b.a, Ne), nr = k.quickSetter(Ye, b.a, Ne));
    }
    if (E) {
      var B = E.vars.onUpdate, O = E.vars.onUpdateParams;
      E.eventCallback("onUpdate", function() {
        l.update(0, 0, 1), B && B.apply(E, O || []);
      });
    }
    if (l.previous = function() {
      return G[G.indexOf(l) - 1];
    }, l.next = function() {
      return G[G.indexOf(l) + 1];
    }, l.revert = function(y, W) {
      if (!W)
        return l.kill(!0);
      var M = y !== !1 || !l.enabled, X = We;
      M !== l.isReverted && (M && (vt = Math.max(F(), l.scroll.rec || 0), ae = l.progress, Ut = r && r.progress()), Se && [Se, Ge, f, Ye].forEach(function(Pe) {
        return Pe.style.display = M ? "none" : "block";
      }), M && (We = l, l.update(M)), d && (!U || !l.isActive) && (M ? pi(d, Re, et) : wn(d, Re, ht(d), _e)), M || l.update(M), We = X, l.isReverted = M);
    }, l.refresh = function(y, W, M, X) {
      if (!((We || !l.enabled) && !W)) {
        if (d && y && pt) {
          Ae(s, "scrollEnd", Ds);
          return;
        }
        !Ze && u && u(l), We = l, le.tween && !M && (le.tween.kill(), le.tween = 0), Q && Q.pause(), R && r && (r.revert({
          kill: !1
        }).invalidate(), r.getChildren ? r.getChildren(!0, !0, !1).forEach(function(Lt) {
          return Lt.vars.immediateRender && Lt.render(0, !0, !0);
        }) : r.vars.immediateRender && r.render(0, !0, !0)), l.isReverted || l.revert(!0, !0), l._subPinOffset = !1;
        var Pe = N(), te = $(), we = E ? E.duration() : Et(j, b), Fe = ce <= 0.01 || !ce, xe = 0, pe = X || 0, ue = qt(M) ? M.end : t.end, yt = t.endTrigger || p, ge = qt(M) ? M.start : t.start || (t.start === 0 || !p ? 0 : d ? "0 0" : "0 100%"), it = l.pinnedContainer = t.pinnedContainer && tt(t.pinnedContainer, l), bt = p && Math.max(0, G.indexOf(l)) || 0, De = bt, Le, $e, Gt, Hr, He, Ee, _t, gn, Xn, yr, kt, wr, Wr;
        for (H && qt(M) && (wr = k.getProperty(f, b.p), Wr = k.getProperty(Ye, b.p)); De-- > 0; )
          Ee = G[De], Ee.end || Ee.refresh(0, 1) || (We = l), _t = Ee.pin, _t && (_t === p || _t === d || _t === it) && !Ee.isReverted && (yr || (yr = []), yr.unshift(Ee), Ee.revert(!0, !0)), Ee !== G[De] && (bt--, De--);
        for (Be(ge) && (ge = ge(l)), ge = Zn(ge, "start", l), Z = as(ge, p, Pe, b, F(), Se, f, l, te, _, z, we, E, l._startClamp && "_startClamp") || (d ? -1e-3 : 0), Be(ue) && (ue = ue(l)), lt(ue) && !ue.indexOf("+=") && (~ue.indexOf(" ") ? ue = (lt(ge) ? ge.split(" ")[0] : "") + ue : (xe = sn(ue.substr(2), Pe), ue = lt(ge) ? ge : (E ? k.utils.mapRange(0, E.duration(), E.scrollTrigger.start, E.scrollTrigger.end, Z) : Z) + xe, yt = p)), ue = Zn(ue, "end", l), fe = Math.max(Z, as(ue || (yt ? "100% 0" : we), yt, Pe, b, F() + xe, Ge, Ye, l, te, _, z, we, E, l._endClamp && "_endClamp")) || -1e-3, xe = 0, De = bt; De--; )
          Ee = G[De] || {}, _t = Ee.pin, _t && Ee.start - Ee._pinPush <= Z && !E && Ee.end > 0 && (Le = Ee.end - (l._startClamp ? Math.max(0, Ee.start) : Ee.start), (_t === p && Ee.start - Ee._pinPush < Z || _t === it) && isNaN(ge) && (xe += Le * (1 - Ee.progress)), _t === d && (pe += Le));
        if (Z += xe, fe += xe, l._startClamp && (l._startClamp += xe), l._endClamp && !Ze && (l._endClamp = fe || -1e-3, fe = Math.min(fe, Et(j, b))), ce = fe - Z || (Z -= 0.01) && 1e-3, Fe && (ae = k.utils.clamp(0, 1, k.utils.normalize(Z, fe, vt))), l._pinPush = pe, Se && xe && (Le = {}, Le[b.a] = "+=" + xe, it && (Le[b.p] = "-=" + F()), k.set([Se, Ge], Le)), d && !(Pn && l.end >= Et(j, b)))
          Le = ht(d), Hr = b === Ce, Gt = F(), dt = parseFloat(ye(b.a)) + pe, !we && fe > 1 && (kt = (L ? oe.scrollingElement || ct : j).style, kt = {
            style: kt,
            value: kt["overflow" + b.a.toUpperCase()]
          }, L && ht(ie)["overflow" + b.a.toUpperCase()] !== "scroll" && (kt.style["overflow" + b.a.toUpperCase()] = "scroll")), wn(d, Re, Le), Wt = Qr(d), $e = Rt(d, !0), gn = z && Ht(j, Hr ? Qe : Ce)(), g ? (_e = [g + b.os2, ce + pe + Ne], _e.t = Re, De = g === ke ? fn(d, b) + ce + pe : 0, De && (_e.push(b.d, De + Ne), Re.style.flexBasis !== "auto" && (Re.style.flexBasis = De + Ne)), gr(_e), it && G.forEach(function(Lt) {
            Lt.pin === it && Lt.vars.pinSpacing !== !1 && (Lt._subPinOffset = !0);
          }), z && F(vt)) : (De = fn(d, b), De && Re.style.flexBasis !== "auto" && (Re.style.flexBasis = De + Ne)), z && (He = {
            top: $e.top + (Hr ? Gt - Z : gn) + Ne,
            left: $e.left + (Hr ? gn : Gt - Z) + Ne,
            boxSizing: "border-box",
            position: "fixed"
          }, He[Jt] = He["max" + mr] = Math.ceil($e.width) + Ne, He[Zt] = He["max" + Fn] = Math.ceil($e.height) + Ne, He[ft] = He[ft + Lr] = He[ft + Or] = He[ft + zr] = He[ft + Dr] = "0", He[ke] = Le[ke], He[ke + Lr] = Le[ke + Lr], He[ke + Or] = Le[ke + Or], He[ke + zr] = Le[ke + zr], He[ke + Dr] = Le[ke + Dr], At = mi(et, He, U), Ze && F(0)), r ? (Xn = r._initted, mn(1), r.render(r.duration(), !0, !0), Ct = ye(b.a) - dt + ce + pe, Tt = Math.abs(ce - Ct) > 1, z && Tt && At.splice(At.length - 2, 2), r.render(0, !0, !0), Xn || r.invalidate(!0), r.parent || r.totalTime(r.totalTime()), mn(0)) : Ct = ce, kt && (kt.value ? kt.style["overflow" + b.a.toUpperCase()] = kt.value : kt.style.removeProperty("overflow-" + b.a));
        else if (p && F() && !E)
          for ($e = p.parentNode; $e && $e !== ie; )
            $e._pinOffset && (Z -= $e._pinOffset, fe -= $e._pinOffset), $e = $e.parentNode;
        yr && yr.forEach(function(Lt) {
          return Lt.revert(!1, !0);
        }), l.start = Z, l.end = fe, Te = je = Ze ? vt : F(), !E && !Ze && (Te < vt && F(vt), l.scroll.rec = 0), l.revert(!1, !0), he = Xe(), xt && (Y = -1, xt.restart(!0)), We = 0, r && ee && (r._initted || Ut) && r.progress() !== Ut && r.progress(Ut || 0, !0).render(r.time(), !0, !0), (Fe || ae !== l.progress || E || R || r && !r._initted) && (r && !ee && (r._initted || ae || r.vars.immediateRender !== !1) && r.totalProgress(E && Z < -1e-3 && !ae ? k.utils.normalize(Z, fe, 0) : ae, !0), l.progress = Fe || (Te - Z) / ce === ae ? 0 : ae), d && g && (Re._pinOffset = Math.round(l.progress * Ct)), Q && Q.invalidate(), isNaN(wr) || (wr -= k.getProperty(f, b.p), Wr -= k.getProperty(Ye, b.p), en(f, b, wr), en(Se, b, wr - (X || 0)), en(Ye, b, Wr), en(Ge, b, Wr - (X || 0))), Fe && !Ze && l.update(), C && !Ze && !st && (st = !0, C(l), st = !1);
      }
    }, l.getVelocity = function() {
      return (F() - je) / (Xe() - Er) * 1e3 || 0;
    }, l.endAnimation = function() {
      jr(l.callbackAnimation), r && (Q ? Q.progress(1) : r.paused() ? ee || jr(r, l.direction < 0, 1) : jr(r, r.reversed()));
    }, l.labelToScroll = function(y) {
      return r && r.labels && (Z || l.refresh() || Z) + r.labels[y] / r.duration() * ce || 0;
    }, l.getTrailing = function(y) {
      var W = G.indexOf(l), M = l.direction > 0 ? G.slice(0, W).reverse() : G.slice(W + 1);
      return (lt(y) ? M.filter(function(X) {
        return X.vars.preventOverlaps === y;
      }) : M).filter(function(X) {
        return l.direction > 0 ? X.end <= Z : X.start >= fe;
      });
    }, l.update = function(y, W, M) {
      if (!(E && !M && !y)) {
        var X = Ze === !0 ? vt : l.scroll(), Pe = y ? 0 : (X - Z) / ce, te = Pe < 0 ? 0 : Pe > 1 ? 1 : Pe || 0, we = l.progress, Fe, xe, pe, ue, yt, ge, it, bt;
        if (W && (je = Te, Te = E ? F() : X, T && (Xt = Dt, Dt = r && !ee ? r.totalProgress() : te)), S && d && !We && !Gr && pt && (!te && Z < X + (X - je) / (Xe() - Er) * S ? te = 1e-4 : te === 1 && fe > X + (X - je) / (Xe() - Er) * S && (te = 0.9999)), te !== we && l.enabled) {
          if (Fe = l.isActive = !!te && te < 1, xe = !!we && we < 1, ge = Fe !== xe, yt = ge || !!te != !!we, l.direction = te > we ? 1 : -1, l.progress = te, yt && !We && (pe = te && !we ? 0 : te === 1 ? 1 : we === 1 ? 2 : 3, ee && (ue = !ge && w[pe + 1] !== "none" && w[pe + 1] || w[pe], bt = r && (ue === "complete" || ue === "reset" || ue in r))), re && (ge || bt) && (bt || m || !r) && (Be(re) ? re(l) : l.getTrailing(re).forEach(function(Gt) {
            return Gt.endAnimation();
          })), ee || (Q && !We && !Gr ? (Q._dp._time - Q._start !== Q._time && Q.render(Q._dp._time - Q._start), Q.resetTo ? Q.resetTo("totalProgress", te, r._tTime / r._tDur) : (Q.vars.totalProgress = te, Q.invalidate().restart())) : r && r.totalProgress(te, !!(We && (he || y)))), d) {
            if (y && g && (Re.style[g + b.os2] = xr), !z)
              gt(Cr(dt + Ct * te));
            else if (yt) {
              if (it = !y && te > we && fe + 1 > X && X + 1 >= Et(j, b), U)
                if (!y && (Fe || it)) {
                  var De = Rt(d, !0), Le = X - Z;
                  ls(d, ie, De.top + (b === Ce ? Le : 0) + Ne, De.left + (b === Ce ? 0 : Le) + Ne);
                } else
                  ls(d, Re);
              gr(Fe || it ? At : Wt), Tt && te < 1 && Fe || gt(dt + (te === 1 && !it ? Ct : 0));
            }
          }
          T && !le.tween && !We && !Gr && xt.restart(!0), o && (ge || I && te && (te < 1 || !xn)) && Yr(o.targets).forEach(function(Gt) {
            return Gt.classList[Fe || I ? "add" : "remove"](o.className);
          }), c && !ee && !y && c(l), yt && !We ? (ee && (bt && (ue === "complete" ? r.pause().totalProgress(1) : ue === "reset" ? r.restart(!0).pause() : ue === "restart" ? r.restart(!0) : r[ue]()), c && c(l)), (ge || !xn) && (x && ge && or(l, x), A[pe] && or(l, A[pe]), I && (te === 1 ? l.kill(!1, 1) : A[pe] = 0), ge || (pe = te === 1 ? 1 : 3, A[pe] && or(l, A[pe]))), D && !Fe && Math.abs(l.getVelocity()) > (Tr(D) ? D : 2500) && (jr(l.callbackAnimation), Q ? Q.progress(1) : jr(r, ue === "reverse" ? 1 : !te, 1))) : ee && c && !We && c(l);
        }
        if (nr) {
          var $e = E ? X / E.duration() * (E._caScrollDist || 0) : X;
          $r($e + (f._isFlipped ? 1 : 0)), nr($e);
        }
        ir && ir(-X / E.duration() * (E._caScrollDist || 0));
      }
    }, l.enable = function(y, W) {
      l.enabled || (l.enabled = !0, Ae(j, "resize", Sr), L || Ae(j, "scroll", lr), u && Ae(s, "refreshInit", u), y !== !1 && (l.progress = ae = 0, Te = je = Y = F()), W !== !1 && l.refresh());
    }, l.getTween = function(y) {
      return y && le ? le.tween : Q;
    }, l.setPositions = function(y, W, M, X) {
      if (E) {
        var Pe = E.scrollTrigger, te = E.duration(), we = Pe.end - Pe.start;
        y = Pe.start + we * y / te, W = Pe.start + we * W / te;
      }
      l.refresh(!1, !1, {
        start: Qn(y, M && !!l._startClamp),
        end: Qn(W, M && !!l._endClamp)
      }, X), l.update();
    }, l.adjustPinSpacing = function(y) {
      if (_e && y) {
        var W = _e.indexOf(b.d) + 1;
        _e[W] = parseFloat(_e[W]) + y + Ne, _e[1] = parseFloat(_e[1]) + y + Ne, gr(_e);
      }
    }, l.disable = function(y, W) {
      if (y !== !1 && l.revert(!0, !0), l.enabled && (l.enabled = l.isActive = !1, W || Q && Q.pause(), vt = 0, ne && (ne.uncache = 1), u && Me(s, "refreshInit", u), xt && (xt.pause(), le.tween && le.tween.kill() && (le.tween = 0)), !L)) {
        for (var M = G.length; M--; )
          if (G[M].scroller === j && G[M] !== l)
            return;
        Me(j, "resize", Sr), L || Me(j, "scroll", lr);
      }
    }, l.kill = function(y, W) {
      l.disable(y, W), Q && !W && Q.kill(), h && delete Mn[h];
      var M = G.indexOf(l);
      M >= 0 && G.splice(M, 1), M === Je && an > 0 && Je--, M = 0, G.forEach(function(X) {
        return X.scroller === l.scroller && (M = 1);
      }), M || Ze || (l.scroll.rec = 0), r && (r.scrollTrigger = null, y && r.revert({
        kill: !1
      }), W || r.kill()), Se && [Se, Ge, f, Ye].forEach(function(X) {
        return X.parentNode && X.parentNode.removeChild(X);
      }), Ir === l && (Ir = 0), d && (ne && (ne.uncache = 1), M = 0, G.forEach(function(X) {
        return X.pin === d && M++;
      }), M || (ne.spacer = 0)), t.onKill && t.onKill(l);
    }, G.push(l), l.enable(!1, !1), St && St(l), r && r.add && !ce) {
      var se = l.update;
      l.update = function() {
        l.update = se, K.cache++, Z || fe || l.refresh();
      }, k.delayedCall(0.01, l.update), ce = 0.01, Z = fe = 0;
    } else
      l.refresh();
    d && hi();
  }, s.register = function(t) {
    return cr || (k = t || Ss(), Ts() && window.document && s.enable(), cr = Nr), cr;
  }, s.defaults = function(t) {
    if (t)
      for (var r in t)
        Jr[r] = t[r];
    return Jr;
  }, s.disable = function(t, r) {
    Nr = 0, G.forEach(function(c) {
      return c[r ? "kill" : "disable"](t);
    }), Me(q, "wheel", lr), Me(oe, "scroll", lr), clearInterval(Ur), Me(oe, "touchcancel", jt), Me(ie, "touchstart", jt), qr(Me, oe, "pointerdown,touchstart,mousedown", es), qr(Me, oe, "pointerup,touchend,mouseup", ts), dn.kill(), Vr(Me);
    for (var i = 0; i < K.length; i += 3)
      Kr(Me, K[i], K[i + 1]), Kr(Me, K[i], K[i + 2]);
  }, s.enable = function() {
    if (q = window, oe = document, ct = oe.documentElement, ie = oe.body, k) {
      if (Yr = k.utils.toArray, Mr = k.utils.clamp, Rn = k.core.context || jt, mn = k.core.suppressOverwrites || jt, Ln = q.history.scrollRestoration || "auto", An = q.pageYOffset || 0, k.core.globals("ScrollTrigger", s), ie) {
        Nr = 1, pr = document.createElement("div"), pr.style.height = "100vh", pr.style.position = "absolute", Ys(), oi(), be.register(k), s.isTouch = be.isTouch, zt = be.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Sn = be.isTouch === 1, Ae(q, "wheel", lr), Dn = [q, oe, ct, ie], k.matchMedia ? (s.matchMedia = function(C) {
          var m = k.matchMedia(), p;
          for (p in C)
            m.add(p, C[p]);
          return m;
        }, k.addEventListener("matchMediaInit", function() {
          zs(), Hn();
        }), k.addEventListener("matchMediaRevert", function() {
          return Ls();
        }), k.addEventListener("matchMedia", function() {
          Kt(0, 1), rr("matchMedia");
        }), k.matchMedia().add("(orientation: portrait)", function() {
          return yn(), yn;
        })) : console.warn("Requires GSAP 3.11.0 or later"), yn(), Ae(oe, "scroll", lr);
        var t = ie.hasAttribute("style"), r = ie.style, i = r.borderTopStyle, c = k.core.Animation.prototype, o, h;
        for (c.revert || Object.defineProperty(c, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), r.borderTopStyle = "solid", o = Rt(ie), Ce.m = Math.round(o.top + Ce.sc()) || 0, Qe.m = Math.round(o.left + Qe.sc()) || 0, i ? r.borderTopStyle = i : r.removeProperty("border-top-style"), t || (ie.setAttribute("style", ""), ie.removeAttribute("style")), Ur = setInterval(ss, 250), k.delayedCall(0.5, function() {
          return Gr = 0;
        }), Ae(oe, "touchcancel", jt), Ae(ie, "touchstart", jt), qr(Ae, oe, "pointerdown,touchstart,mousedown", es), qr(Ae, oe, "pointerup,touchend,mouseup", ts), Tn = k.utils.checkPrefix("transform"), ln.push(Tn), cr = Xe(), dn = k.delayedCall(0.2, Kt).pause(), ur = [oe, "visibilitychange", function() {
          var C = q.innerWidth, m = q.innerHeight;
          oe.hidden ? (Kn = C, Jn = m) : (Kn !== C || Jn !== m) && Sr();
        }, oe, "DOMContentLoaded", Kt, q, "load", Kt, q, "resize", Sr], Vr(Ae), G.forEach(function(C) {
          return C.enable(0, 1);
        }), h = 0; h < K.length; h += 3)
          Kr(Me, K[h], K[h + 1]), Kr(Me, K[h], K[h + 2]);
      } else if (oe) {
        var x = function C() {
          s.enable(), oe.removeEventListener("DOMContentLoaded", C);
        };
        oe.addEventListener("DOMContentLoaded", x);
      }
    }
  }, s.config = function(t) {
    "limitCallbacks" in t && (xn = !!t.limitCallbacks);
    var r = t.syncInterval;
    r && clearInterval(Ur) || (Ur = r) && setInterval(ss, r), "ignoreMobileResize" in t && (Sn = s.isTouch === 1 && t.ignoreMobileResize), "autoRefreshEvents" in t && (Vr(Me) || Vr(Ae, t.autoRefreshEvents || "none"), Es = (t.autoRefreshEvents + "").indexOf("resize") === -1);
  }, s.scrollerProxy = function(t, r) {
    var i = tt(t), c = K.indexOf(i), o = er(i);
    ~c && K.splice(c, o ? 6 : 2), r && (o ? Nt.unshift(q, r, ie, r, ct, r) : Nt.unshift(i, r));
  }, s.clearMatchMedia = function(t) {
    G.forEach(function(r) {
      return r._ctx && r._ctx.query === t && r._ctx.kill(!0, !0);
    });
  }, s.isInViewport = function(t, r, i) {
    var c = (lt(t) ? tt(t) : t).getBoundingClientRect(), o = c[i ? Jt : Zt] * r || 0;
    return i ? c.right - o > 0 && c.left + o < q.innerWidth : c.bottom - o > 0 && c.top + o < q.innerHeight;
  }, s.positionInViewport = function(t, r, i) {
    lt(t) && (t = tt(t));
    var c = t.getBoundingClientRect(), o = c[i ? Jt : Zt], h = r == null ? o / 2 : r in hn ? hn[r] * o : ~r.indexOf("%") ? parseFloat(r) * o / 100 : parseFloat(r) || 0;
    return i ? (c.left + h) / q.innerWidth : (c.top + h) / q.innerHeight;
  }, s.killAll = function(t) {
    if (G.slice(0).forEach(function(i) {
      return i.vars.id !== "ScrollSmoother" && i.kill();
    }), t !== !0) {
      var r = tr.killAll || [];
      tr = {}, r.forEach(function(i) {
        return i();
      });
    }
  }, s;
}();
V.version = "3.15.0";
V.saveStyles = function(s) {
  return s ? Yr(s).forEach(function(e) {
    if (e && e.style) {
      var n = at.indexOf(e);
      n >= 0 && at.splice(n, 5), at.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), k.core.getCache(e), Rn());
    }
  }) : at;
};
V.revert = function(s, e) {
  return Hn(!s, e);
};
V.create = function(s, e) {
  return new V(s, e);
};
V.refresh = function(s) {
  return s ? Sr(!0) : (cr || V.register()) && Kt(!0);
};
V.update = function(s) {
  return ++K.cache && Mt(s === !0 ? 2 : 0);
};
V.clearScrollMemory = Is;
V.maxScroll = function(s, e) {
  return Et(s, e ? Qe : Ce);
};
V.getScrollFunc = function(s, e) {
  return Ht(tt(s), e ? Qe : Ce);
};
V.getById = function(s) {
  return Mn[s];
};
V.getAll = function() {
  return G.filter(function(s) {
    return s.vars.id !== "ScrollSmoother";
  });
};
V.isScrolling = function() {
  return !!pt;
};
V.snapDirectional = $n;
V.addEventListener = function(s, e) {
  var n = tr[s] || (tr[s] = []);
  ~n.indexOf(e) || n.push(e);
};
V.removeEventListener = function(s, e) {
  var n = tr[s], t = n && n.indexOf(e);
  t >= 0 && n.splice(t, 1);
};
V.batch = function(s, e) {
  var n = [], t = {}, r = e.interval || 0.016, i = e.batchMax || 1e9, c = function(x, C) {
    var m = [], p = [], d = k.delayedCall(r, function() {
      C(m, p), m = [], p = [];
    }).pause();
    return function(g) {
      m.length || d.restart(!0), m.push(g.trigger), p.push(g), i <= m.length && d.progress(1);
    };
  }, o;
  for (o in e)
    t[o] = o.substr(0, 2) === "on" && Be(e[o]) && o !== "onRefreshInit" ? c(o, e[o]) : e[o];
  return Be(i) && (i = i(), Ae(V, "refresh", function() {
    return i = e.batchMax();
  })), Yr(s).forEach(function(h) {
    var x = {};
    for (o in t)
      x[o] = t[o];
    x.trigger = h, n.push(V.create(x));
  }), n;
};
var us = function(e, n, t, r) {
  return n > r ? e(r) : n < 0 && e(0), t > r ? (r - n) / (t - n) : t < 0 ? n / (n - t) : 1;
}, bn = function s(e, n) {
  n === !0 ? e.style.removeProperty("touch-action") : e.style.touchAction = n === !0 ? "auto" : n ? "pan-" + n + (be.isTouch ? " pinch-zoom" : "") : "none", e === ct && s(ie, n);
}, tn = {
  auto: 1,
  scroll: 1
}, vi = function(e) {
  var n = e.event, t = e.target, r = e.axis, i = (n.changedTouches ? n.changedTouches[0] : n).target, c = i._gsap || k.core.getCache(i), o = Xe(), h;
  if (!c._isScrollT || o - c._isScrollT > 2e3) {
    for (; i && i !== ie && (i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth || !(tn[(h = ht(i)).overflowY] || tn[h.overflowX])); )
      i = i.parentNode;
    c._isScroll = i && i !== t && !er(i) && (tn[(h = ht(i)).overflowY] || tn[h.overflowX]), c._isScrollT = o;
  }
  (c._isScroll || r === "x") && (n.stopPropagation(), n._gsapAllow = !0);
}, $s = function(e, n, t, r) {
  return be.create({
    target: e,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: n,
    onWheel: r = r && vi,
    onPress: r,
    onDrag: r,
    onScroll: r,
    onEnable: function() {
      return t && Ae(oe, be.eventTypes[0], fs, !1, !0);
    },
    onDisable: function() {
      return Me(oe, be.eventTypes[0], fs, !0);
    }
  });
}, yi = /(input|label|select|textarea)/i, ds, fs = function(e) {
  var n = yi.test(e.target.tagName);
  (n || ds) && (e._gsapAllow = !0, ds = n);
}, wi = function(e) {
  qt(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
  var n = e, t = n.normalizeScrollX, r = n.momentum, i = n.allowNestedScroll, c = n.onRelease, o, h, x = tt(e.target) || ct, C = k.core.globals().ScrollSmoother, m = C && C.get(), p = zt && (e.content && tt(e.content) || m && e.content !== !1 && !m.smooth() && m.content()), d = Ht(x, Ce), g = Ht(x, Qe), R = 1, S = (be.isTouch && q.visualViewport ? q.visualViewport.scale * q.visualViewport.width : q.outerWidth) / q.innerWidth, J = 0, v = Be(r) ? function() {
    return r(o);
  } : function() {
    return r || 2.8;
  }, I, T, U = $s(x, e.type, !0, i), P = function() {
    return T = !1;
  }, E = jt, D = jt, re = function() {
    h = Et(x, Ce), D = Mr(zt ? 1 : 0, h), t && (E = Mr(0, Et(x, Qe))), I = Qt;
  }, b = function() {
    p._gsap.y = Cr(parseFloat(p._gsap.y) + d.offset) + "px", p.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(p._gsap.y) + ", 0, 1)", d.offset = d.cacheID = 0;
  }, ee = function() {
    if (T) {
      requestAnimationFrame(P);
      var H = Cr(o.deltaY / 2), _ = D(d.v - H);
      if (p && _ !== d.v + d.offset) {
        d.offset = _ - d.v;
        var l = Cr((parseFloat(p && p._gsap.y) || 0) - d.offset);
        p.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + l + ", 0, 1)", p._gsap.y = l + "px", d.cacheID = K.cache, Mt();
      }
      return !0;
    }
    d.offset && b(), T = !0;
  }, j, Ie, L, z, A = function() {
    re(), j.isActive() && j.vars.scrollY > h && (d() > h ? j.progress(1) && d(h) : j.resetTo("scrollY", h));
  };
  return p && k.set(p, {
    y: "+=0"
  }), e.ignoreCheck = function(w) {
    return zt && w.type === "touchmove" && ee() || R > 1.05 && w.type !== "touchstart" || o.isGesturing || w.touches && w.touches.length > 1;
  }, e.onPress = function() {
    T = !1;
    var w = R;
    R = Cr((q.visualViewport && q.visualViewport.scale || 1) / S), j.pause(), w !== R && bn(x, R > 1.01 ? !0 : t ? !1 : "x"), Ie = g(), L = d(), re(), I = Qt;
  }, e.onRelease = e.onGestureStart = function(w, H) {
    if (d.offset && b(), !H)
      z.restart(!0);
    else {
      K.cache++;
      var _ = v(), l, u;
      t && (l = g(), u = l + _ * 0.05 * -w.velocityX / 0.227, _ *= us(g, l, u, Et(x, Qe)), j.vars.scrollX = E(u)), l = d(), u = l + _ * 0.05 * -w.velocityY / 0.227, _ *= us(d, l, u, Et(x, Ce)), j.vars.scrollY = D(u), j.invalidate().duration(_).play(0.01), (zt && j.vars.scrollY >= h || l >= h - 1) && k.to({}, {
        onUpdate: A,
        duration: _
      });
    }
    c && c(w);
  }, e.onWheel = function() {
    j._ts && j.pause(), Xe() - J > 1e3 && (I = 0, J = Xe());
  }, e.onChange = function(w, H, _, l, u) {
    if (Qt !== I && re(), H && t && g(E(l[2] === H ? Ie + (w.startX - w.x) : g() + H - l[1])), _) {
      d.offset && b();
      var N = u[2] === _, $ = N ? L + w.startY - w.y : d() + _ - u[1], Y = D($);
      N && $ !== Y && (L += Y - $), d(Y);
    }
    (_ || H) && Mt();
  }, e.onEnable = function() {
    bn(x, t ? !1 : "x"), V.addEventListener("refresh", A), Ae(q, "resize", A), d.smooth && (d.target.style.scrollBehavior = "auto", d.smooth = g.smooth = !1), U.enable();
  }, e.onDisable = function() {
    bn(x, !0), Me(q, "resize", A), V.removeEventListener("refresh", A), U.kill();
  }, e.lockAxis = e.lockAxis !== !1, o = new be(e), o.iOS = zt, zt && !d() && d(1), zt && k.ticker.add(jt), z = o._dc, j = k.to(o, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: t ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: Fs(d, d(), function() {
        return j.pause();
      })
    },
    onUpdate: Mt,
    onComplete: z.vars.onComplete
  }), o;
};
V.sort = function(s) {
  if (Be(s))
    return G.sort(s);
  var e = q.pageYOffset || 0;
  return V.getAll().forEach(function(n) {
    return n._sortY = n.trigger ? e + n.trigger.getBoundingClientRect().top : n.start + q.innerHeight;
  }), G.sort(s || function(n, t) {
    return (n.vars.refreshPriority || 0) * -1e6 + (n.vars.containerAnimation ? 1e6 : n._sortY) - ((t.vars.containerAnimation ? 1e6 : t._sortY) + (t.vars.refreshPriority || 0) * -1e6);
  });
};
V.observe = function(s) {
  return new be(s);
};
V.normalizeScroll = function(s) {
  if (typeof s > "u")
    return Ke;
  if (s === !0 && Ke)
    return Ke.enable();
  if (s === !1) {
    Ke && Ke.kill(), Ke = s;
    return;
  }
  var e = s instanceof be ? s : wi(s);
  return Ke && Ke.target === e.target && Ke.kill(), er(e.target) && (Ke = e), e;
};
V.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: Cn,
  _inputObserver: $s,
  _scrollers: K,
  _proxies: Nt,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      pt || rr("scrollStart"), pt = Xe();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return We;
    }
  }
};
Ss() && k.registerPlugin(V);
rt.registerPlugin(V);
const Ti = ({
  assets: s = [],
  onComplete: e,
  title: n = "Loading",
  subtitle: t = "Establishing Secure Uplink",
  systemProcessText: r = "System Process",
  loadingFilesText: i = "Loading files:"
}) => {
  const c = de(null), o = de(null), [h, x] = Oe(0), [C, m] = Oe([]), [p, d] = Oe(""), [g, R] = Oe(!1), S = de(null), J = de([]), v = de({ x: 0, y: 0 }), I = de(null), T = () => {
    const U = [
      "kernel32.dll",
      "user32.dll",
      "gdi32.dll",
      "advapi32.dll",
      "shell32.dll",
      "ole32.dll",
      "oleaut32.dll",
      "msvcrt.dll",
      "comdlg32.dll",
      "winmm.dll",
      "ws2_32.dll",
      "opengl32.dll",
      "ntdll.dll",
      "bcrypt.dll",
      "crypt32.dll",
      "urlmon.dll",
      "winhttp.dll",
      "msvcp140.dll",
      "vcruntime140.dll"
    ], P = [
      "App.jsx",
      "Hero.jsx",
      "Navbar.jsx",
      "Footer.jsx",
      "Button.jsx",
      "Features.jsx",
      "Story.jsx",
      "Contact.jsx",
      "About.jsx",
      "OurTeam.jsx",
      "AnimatedTitle.jsx",
      "VideoPreview.jsx",
      "PastEvents.jsx",
      "Preloader.jsx",
      "ParticleBackground.jsx",
      "ScrollToTop.jsx",
      "newstick.tsx",
      "sticky_scroll.jsx"
    ], E = ["Loading", "Initializing", "Mounting", "Rendering", "Importing"], D = ["OK", "DONE", "READY", "LOADED"], re = Math.random() > 0.5 ? U : P, b = re[Math.floor(Math.random() * re.length)], ee = E[Math.floor(Math.random() * E.length)], j = D[Math.floor(Math.random() * D.length)];
    return `${ee} ${b}... [${j}]`;
  };
  return me(() => (S.current = setInterval(() => {
    d(T());
  }, 80), () => {
    S.current && clearInterval(S.current);
  }), []), me(() => {
    const U = o.current;
    if (!U) return;
    const P = U.getContext("2d"), E = () => {
      U.width = window.innerWidth, U.height = window.innerHeight;
    };
    E(), window.addEventListener("resize", E);
    const D = 100, re = /* @__PURE__ */ new Map(), b = (A, w) => {
      const H = Math.floor(A / D), _ = Math.floor(w / D);
      return `${H},${_}`;
    }, ee = (A, w, H) => {
      const _ = [], l = Math.floor(A / D), u = Math.floor(w / D), N = Math.ceil(H / D);
      for (let $ = -N; $ <= N; $++)
        for (let Y = -N; Y <= N; Y++) {
          const he = `${l + $},${u + Y}`, ae = re.get(he);
          ae && _.push(...ae);
        }
      return _;
    };
    class j {
      constructor() {
        this.x = Math.random() * U.width, this.y = Math.random() * U.height, this.vx = (Math.random() - 0.5) * 0.5, this.vy = (Math.random() - 0.5) * 0.5, this.radius = Math.random() * 2 + 1, this.opacity = Math.random() * 0.5 + 0.3, this.cellKey = b(this.x, this.y);
      }
      update() {
        this.x += this.vx, this.y += this.vy, this.x < 0 && (this.x = U.width), this.x > U.width && (this.x = 0), this.y < 0 && (this.y = U.height), this.y > U.height && (this.y = 0), this.cellKey = b(this.x, this.y);
      }
      draw() {
        P.beginPath(), P.arc(this.x, this.y, this.radius, 0, Math.PI * 2), P.fillStyle = `rgba(59, 130, 246, ${this.opacity})`, P.fill();
      }
    }
    const Ie = 50;
    J.current = Array.from({ length: Ie }, () => new j());
    const L = (A) => {
      v.current = { x: A.clientX, y: A.clientY };
    };
    window.addEventListener("mousemove", L);
    const z = () => {
      P.clearRect(0, 0, U.width, U.height), re.clear(), J.current.forEach((_) => {
        _.update(), _.draw();
        const l = re.get(_.cellKey);
        l ? l.push(_) : re.set(_.cellKey, [_]);
      });
      const A = v.current, w = 150;
      ee(A.x, A.y, w).forEach((_) => {
        const l = A.x - _.x, u = A.y - _.y, N = Math.sqrt(l * l + u * u);
        if (N < w) {
          const $ = (1 - N / w) * 0.5;
          P.beginPath(), P.moveTo(_.x, _.y), P.lineTo(A.x, A.y), P.strokeStyle = `rgba(96, 165, 250, ${$})`, P.lineWidth = 1, P.stroke(), ee(_.x, _.y, 100).forEach((he) => {
            if (he === _) return;
            const ae = _.x - he.x, F = _.y - he.y, le = Math.sqrt(ae * ae + F * F);
            if (le < 100) {
              const ne = (1 - le / 100) * 0.3;
              P.beginPath(), P.moveTo(_.x, _.y), P.lineTo(he.x, he.y), P.strokeStyle = `rgba(59, 130, 246, ${ne})`, P.lineWidth = 0.5, P.stroke();
            }
          });
        }
      }), I.current = requestAnimationFrame(z);
    };
    return z(), () => {
      window.removeEventListener("resize", E), window.removeEventListener("mousemove", L), I.current && cancelAnimationFrame(I.current);
    };
  }, []), me(() => {
    if (!s || s.length === 0) {
      x(100);
      return;
    }
    let U = 0;
    const P = s.length;
    let E = !0;
    const D = (L) => {
      if (!E) return;
      U++;
      const z = Math.min(95, Math.round(U / P * 95));
      x(z), m((A) => [...A, L]);
    }, re = (L) => new Promise((z) => {
      const A = L.split("/").pop(), w = new Image();
      w.onload = () => {
        D(A), z(L);
      }, w.onerror = () => {
        D(A), z(L);
      };
      const H = new URL(L, window.location.origin).href;
      w.src = H;
    }), b = (L) => new Promise((z) => {
      const A = L.split("/").pop(), w = document.createElement("video");
      w.preload = "auto", w.muted = !0, w.playsInline = !0;
      const H = () => {
        D(A), setTimeout(() => {
          w.src = "", w.load();
        }, 100), z(L);
      }, _ = () => {
        D(A), z(L);
      };
      w.addEventListener("canplaythrough", H, { once: !0 }), w.addEventListener("error", _, { once: !0 }), setTimeout(() => {
        !w.readyState >= 3 && H();
      }, 3e4);
      const l = new URL(L, window.location.origin).href;
      w.src = l, w.load();
    }), ee = (L) => new Promise((z) => {
      const A = L.split("/").pop(), w = new Audio(), H = () => {
        D(A), z(L);
      }, _ = () => {
        D(A), z(L);
      };
      w.addEventListener("canplaythrough", H, { once: !0 }), w.addEventListener("error", _, { once: !0 });
      const l = new URL(L, window.location.origin).href;
      w.src = l, w.load();
    }), j = (L, z) => new Promise((A) => {
      const w = z.split("/").pop(), H = new FontFace(L, `url(${z})`), _ = () => {
        D(w), A(z);
      };
      H.load().then(() => {
        document.fonts.add(H), _();
      }).catch(() => {
        _();
      });
    });
    return (async () => {
      const L = s.map((z) => {
        const { type: A, src: w, fontFamily: H } = z;
        switch (A) {
          case "image":
            return re(w);
          case "video":
            return b(w);
          case "audio":
            return ee(w);
          case "font":
            return j(H, w);
          default: {
            const _ = (w == null ? void 0 : w.split("/").pop()) || "unknown";
            return D(_), Promise.resolve();
          }
        }
      });
      await Promise.all(L), E && x(Math.min(100, 96)), await new Promise((z) => {
        typeof rt < "u" && rt.plugins && rt.plugins.scrollTrigger, z();
      }), E && x(Math.min(100, 97)), await new Promise((z) => setTimeout(z, 1500)), E && (x(100), R(!0));
    })(), () => {
      E = !1;
    };
  }, [s]), me(() => {
    if (h >= 100 && g) {
      const U = setTimeout(() => {
        rt.to(c.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => {
            e == null || e();
          }
        });
      }, 500);
      return () => clearTimeout(U);
    }
  }, [h, g, e]), /* @__PURE__ */ a.jsxs("div", { ref: c, className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden perspective-1000", children: [
    /* @__PURE__ */ a.jsx(
      "canvas",
      {
        ref: o,
        className: "absolute inset-0 pointer-events-none",
        style: { zIndex: 1 }
      }
    ),
    /* @__PURE__ */ a.jsxs("div", { className: "absolute inset-0 pointer-events-none", style: { zIndex: 0 }, children: [
      /* @__PURE__ */ a.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
          style: {
            backgroundImage: `
              linear-gradient(to right, rgba(30, 58, 138, 0.4) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(30, 58, 138, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "4rem 4rem",
            maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)"
          }
        }
      ),
      /* @__PURE__ */ a.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay",
          style: { backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/10 blur-[120px] animate-pulse", style: { zIndex: 0 } }),
    /* @__PURE__ */ a.jsx("div", { className: "absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px] animate-pulse delay-1000", style: { zIndex: 0 } }),
    /* @__PURE__ */ a.jsxs("div", { className: "relative z-10 flex flex-col items-center justify-center p-8 md:p-12", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center gap-2 mb-8", children: [
        /* @__PURE__ */ a.jsx("h1", { className: "text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-blue-300 tracking-tighter uppercase font-zentry", style: { textShadow: "0 0 20px rgba(6,182,212,0.5)" }, children: n }),
        /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ a.jsx("div", { className: "h-px w-8 bg-blue-500/50" }),
          /* @__PURE__ */ a.jsx("p", { className: "text-blue-300 font-mono text-xs md:text-sm tracking-[0.2em] uppercase", children: t }),
          /* @__PURE__ */ a.jsx("div", { className: "h-px w-8 bg-blue-500/50" })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "relative flex items-center justify-center mb-6", children: [
        /* @__PURE__ */ a.jsxs("svg", { className: "w-48 h-48 -rotate-90 transform", viewBox: "0 0 160 160", children: [
          /* @__PURE__ */ a.jsx(
            "circle",
            {
              cx: "80",
              cy: "80",
              r: "70",
              stroke: "#1e293b",
              strokeWidth: "2",
              fill: "none",
              strokeDasharray: "4 4"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "circle",
            {
              cx: "80",
              cy: "80",
              r: "60",
              stroke: "#0f172a",
              strokeWidth: "6",
              fill: "none",
              className: "opacity-50"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "circle",
            {
              cx: "80",
              cy: "80",
              r: "60",
              stroke: "url(#loading-gradient)",
              strokeWidth: "6",
              fill: "none",
              strokeLinecap: "round",
              strokeDasharray: 2 * Math.PI * 60,
              strokeDashoffset: 2 * Math.PI * 60 * (1 - h / 100),
              className: "transition-all duration-300 ease-out drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]"
            }
          ),
          /* @__PURE__ */ a.jsx("defs", { children: /* @__PURE__ */ a.jsxs("linearGradient", { id: "loading-gradient", x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ a.jsx("stop", { offset: "0%", stopColor: "#22d3ee" }),
            /* @__PURE__ */ a.jsx("stop", { offset: "100%", stopColor: "#3b82f6" })
          ] }) })
        ] }),
        /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center font-mono text-cyan-50", children: /* @__PURE__ */ a.jsxs("span", { className: "text-4xl font-bold tracking-tighter tabular-nums drop-shadow-md", children: [
          h,
          /* @__PURE__ */ a.jsx("span", { className: "text-lg text-cyan-400/80", children: "%" })
        ] }) })
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "w-full max-w-md px-4", children: /* @__PURE__ */ a.jsxs("div", { className: "bg-slate-900/30 border border-blue-900/30 rounded-lg p-3 backdrop-blur-sm", children: [
        /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ a.jsx("div", { className: "w-2 h-2 bg-cyan-400 rounded-full animate-pulse" }),
          /* @__PURE__ */ a.jsx("span", { className: "text-cyan-300 text-xs font-mono uppercase tracking-wide", children: r })
        ] }),
        /* @__PURE__ */ a.jsx("div", { className: "text-green-400 text-sm font-mono truncate", children: p || "Initializing..." })
      ] }) }),
      /* @__PURE__ */ a.jsxs("div", { className: "w-full max-w-md px-4 mt-3", children: [
        /* @__PURE__ */ a.jsx("div", { className: "text-cyan-300/70 text-[10px] font-mono uppercase tracking-wide mb-1 px-1", children: i }),
        /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-1", children: C.slice(-3).reverse().map((U, P) => /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 text-[10px] font-mono text-blue-400/60 animate-fade-in", children: [
          /* @__PURE__ */ a.jsx("span", { className: "text-green-400", children: "✓" }),
          /* @__PURE__ */ a.jsx("span", { className: "truncate", children: U })
        ] }, P)) })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("style", { children: `
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .perspective-1000 {
            perspective: 1000px;
        }
      ` })
  ] });
}, Si = ({ targetSelector: s = ".cursor-target", spinDuration: e = 2, hideDefaultCursor: n = !0 }) => {
  const t = de(null), r = de(null), i = de(null), c = de(null), o = _n(
    () => ({
      borderWidth: 3,
      cornerSize: 12,
      parallaxStrength: 5e-5
    }),
    []
  ), h = de(null), x = de(null);
  me(() => {
    t.current && (h.current = ve.quickTo(t.current, "x", { duration: 0.1, ease: "power3.out" }), x.current = ve.quickTo(t.current, "y", { duration: 0.1, ease: "power3.out" }));
  }, []);
  const C = gs((m, p) => {
    h.current && x.current && (h.current(m), x.current(p));
  }, []);
  return me(() => {
    if (!t.current) return;
    const m = document.body.style.cursor;
    n && (document.body.style.cursor = "none");
    const p = t.current;
    r.current = p.querySelectorAll(".target-cursor-corner");
    let d = null, g = null, R = null, S = !1;
    const J = (D) => {
      g && D.removeEventListener("mousemove", g), R && D.removeEventListener("mouseleave", R), g = null, R = null;
    };
    ve.set(p, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    }), (() => {
      i.current && i.current.kill(), i.current = ve.timeline({ repeat: -1 }).to(p, { rotation: "+=360", duration: e, ease: "none" });
    })();
    const I = (D) => C(D.clientX, D.clientY);
    window.addEventListener("mousemove", I);
    const T = () => {
      if (!d || !t.current) return;
      const D = ve.getProperty(t.current, "x"), re = ve.getProperty(t.current, "y"), b = document.elementFromPoint(D, re);
      b && (b === d || b.closest(s) === d) || R && R();
    };
    window.addEventListener("scroll", T, { passive: !0 });
    const U = () => {
      c.current && (ve.to(c.current, { scale: 0.7, duration: 0.3 }), ve.to(t.current, { scale: 0.9, duration: 0.2 }));
    }, P = () => {
      c.current && (ve.to(c.current, { scale: 1, duration: 0.3 }), ve.to(t.current, { scale: 1, duration: 0.2 }));
    };
    window.addEventListener("mousedown", U), window.addEventListener("mouseup", P);
    const E = (D) => {
      var H;
      const re = D.target, b = [];
      let ee = re;
      for (; ee && ee !== document.body; )
        ee.matches(s) && b.push(ee), ee = ee.parentElement;
      const j = b[0] || null;
      if (!j || !t.current || !r.current || d === j) return;
      d && J(d), d = j, Array.from(r.current).forEach((_) => {
        ve.killTweensOf(_);
      }), ve.killTweensOf(t.current, "rotation"), (H = i.current) == null || H.pause(), ve.set(t.current, { rotation: 0 });
      const L = (_, l) => {
        const u = j.getBoundingClientRect(), N = t.current.getBoundingClientRect(), $ = N.left + N.width / 2, Y = N.top + N.height / 2, [he, ae, F, le] = Array.from(r.current), { borderWidth: ne, cornerSize: Ue, parallaxStrength: Te } = o;
        let je = {
          x: u.left - $ - ne,
          y: u.top - Y - ne
        }, Z = {
          x: u.right - $ + ne - Ue,
          y: u.top - Y - ne
        }, fe = {
          x: u.right - $ + ne - Ue,
          y: u.bottom - Y + ne - Ue
        }, Se = {
          x: u.left - $ - ne,
          y: u.bottom - Y + ne - Ue
        };
        if (_ !== void 0 && l !== void 0) {
          const nt = u.left + u.width / 2, st = u.top + u.height / 2, ce = (_ - nt) * Te, et = (l - st) * Te;
          je.x += ce, je.y += et, Z.x += ce, Z.y += et, fe.x += ce, fe.y += et, Se.x += ce, Se.y += et;
        }
        const Ge = ve.timeline(), f = [he, ae, F, le], Ye = [je, Z, fe, Se];
        f.forEach((nt, st) => {
          Ge.to(
            nt,
            {
              x: Ye[st].x,
              y: Ye[st].y,
              duration: 0.2,
              ease: "power2.out"
            },
            0
          );
        });
      };
      S = !0, L(), setTimeout(() => {
        S = !1;
      }, 1);
      let z = null;
      const A = (_) => {
        z || S || (z = requestAnimationFrame(() => {
          const l = _;
          L(l.clientX, l.clientY), z = null;
        }));
      }, w = () => {
        if (d = null, S = !1, r.current) {
          const _ = Array.from(r.current);
          ve.killTweensOf(_);
          const { cornerSize: l } = o, u = [
            { x: -l * 1.5, y: -l * 1.5 },
            { x: l * 0.5, y: -l * 1.5 },
            { x: l * 0.5, y: l * 0.5 },
            { x: -l * 1.5, y: l * 0.5 }
          ], N = ve.timeline();
          _.forEach(($, Y) => {
            N.to(
              $,
              {
                x: u[Y].x,
                y: u[Y].y,
                duration: 0.3,
                ease: "power3.out"
              },
              0
            );
          });
        }
        setTimeout(() => {
          if (!d && t.current && i.current) {
            const l = ve.getProperty(t.current, "rotation") % 360;
            i.current.kill(), i.current = ve.timeline({ repeat: -1 }).to(t.current, { rotation: "+=360", duration: e, ease: "none" }), ve.to(t.current, {
              rotation: l + 360,
              duration: e * (1 - l / 360),
              ease: "none",
              onComplete: () => {
                var u;
                (u = i.current) == null || u.restart();
              }
            });
          }
        }, 50), J(j);
      };
      g = A, R = w, j.addEventListener("mousemove", A), j.addEventListener("mouseleave", w);
    };
    return window.addEventListener("mouseover", E, { passive: !0 }), () => {
      var D;
      window.removeEventListener("mousemove", I), window.removeEventListener("mouseover", E), window.removeEventListener("scroll", T), window.removeEventListener("mousedown", U), window.removeEventListener("mouseup", P), d && J(d), (D = i.current) == null || D.kill(), document.body.style.cursor = m;
    };
  }, [s, e, C, o, n]), /* @__PURE__ */ a.jsxs("div", { ref: t, className: "fixed top-0 left-0 w-0 h-0 pointer-events-none z-[9999] mix-blend-difference transform -translate-x-1/2 -translate-y-1/2 hidden md:block", style: { willChange: "transform" }, children: [
    /* @__PURE__ */ a.jsx(
      "div",
      {
        ref: c,
        className: "absolute left-1/2 top-1/2 w-1 h-1 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2",
        style: { willChange: "transform" }
      }
    ),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "target-cursor-corner absolute left-1/2 top-1/2 w-3 h-3 border-[3px] border-white transform -translate-x-[150%] -translate-y-[150%] border-r-0 border-b-0",
        style: { willChange: "transform" }
      }
    ),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "target-cursor-corner absolute left-1/2 top-1/2 w-3 h-3 border-[3px] border-white transform translate-x-1/2 -translate-y-[150%] border-l-0 border-b-0",
        style: { willChange: "transform" }
      }
    ),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "target-cursor-corner absolute left-1/2 top-1/2 w-3 h-3 border-[3px] border-white transform translate-x-1/2 translate-y-1/2 border-l-0 border-t-0",
        style: { willChange: "transform" }
      }
    ),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "target-cursor-corner absolute left-1/2 top-1/2 w-3 h-3 border-[3px] border-white transform -translate-x-[150%] translate-y-1/2 border-r-0 border-t-0",
        style: { willChange: "transform" }
      }
    )
  ] });
};
ve.registerPlugin(V);
const bi = (s) => s ? s.split("<br />").map((e) => {
  const n = [];
  let t = "", r = !1, i = !1, c = 0;
  for (; c < e.length; )
    e.startsWith("<b>", c) ? (i = !0, c += 3) : e.startsWith("</b>", c) ? (i = !1, c += 4) : e[c] === " " ? (t && (n.push({ text: t, isBold: r }), t = ""), c++) : (t === "" && (r = i), t += e[c], c++);
  return t && n.push({ text: t, isBold: r }), n;
}) : [], Ri = ({ title: s, containerClass: e }) => {
  const n = de(null), t = bi(s);
  return me(() => {
    const r = ve.context(() => {
      ve.timeline({
        scrollTrigger: {
          trigger: n.current,
          start: "100 bottom",
          end: "center bottom",
          toggleActions: "play none none reverse"
        }
      }).to(
        ".animated-word",
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
          ease: "power2.inOut",
          stagger: 0.02
        },
        0
      );
    }, n);
    return () => r.revert();
  }, []), /* @__PURE__ */ a.jsx("div", { ref: n, className: Ft("animated-title", e), children: t.map((r, i) => /* @__PURE__ */ a.jsx(
    "div",
    {
      className: "flex-center max-w-full flex-wrap gap-1 md:gap-2 px-4 md:px-10 lg:gap-3",
      children: r.map((c, o) => /* @__PURE__ */ a.jsx(
        "span",
        {
          className: "animated-word",
          children: c.isBold ? /* @__PURE__ */ a.jsx("b", { children: c.text }) : c.text
        },
        o
      ))
    },
    i
  )) });
};
/*!
 * @gsap/react 2.1.2
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/
let hs = typeof document < "u" ? Xs : me, ps = (s) => s && !Array.isArray(s) && typeof s == "object", rn = [], _i = {}, Hs = rt;
const Wn = (s, e = rn) => {
  let n = _i;
  ps(s) ? (n = s, s = null, e = "dependencies" in n ? n.dependencies : rn) : ps(e) && (n = e, e = "dependencies" in n ? n.dependencies : rn), s && typeof s != "function" && console.warn("First parameter must be a function or config object");
  const { scope: t, revertOnUpdate: r } = n, i = de(!1), c = de(Hs.context(() => {
  }, t)), o = de((x) => c.current.add(null, x)), h = e && e.length && !r;
  return h && hs(() => (i.current = !0, () => c.current.revert()), rn), hs(() => {
    if (s && c.current.add(s, t), !h || !i.current)
      return () => c.current.revert();
  }, e), { context: c.current, contextSafe: o.current };
};
Wn.register = (s) => {
  Hs = s;
};
Wn.headless = !0;
rt.registerPlugin(V);
const Pi = ({ logoSrc: s = "/img/logo.png", triggerSelector: e = "#hero" }) => {
  const n = de(null), t = de(null);
  Wn(() => {
    const i = t.current;
    setTimeout(() => {
      const c = document.querySelector(e);
      if (!c) {
        rt.set(n.current, { scale: 1, x: 0, y: 0, opacity: 1 });
        return;
      }
      const h = (() => {
        if (!i) return { x: 0, y: 0 };
        const x = i.getBoundingClientRect(), C = window.innerWidth / 2 - (x.left + x.width / 2), m = window.innerHeight / 2 - (x.top + x.height / 2);
        return { x: C, y: m };
      })();
      rt.set(n.current, {
        x: h.x,
        y: h.y,
        scale: 15
      }), rt.to(n.current, {
        x: 0,
        y: 0,
        scale: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: c,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: !0
        }
      });
    }, 50);
  }, { scope: n });
  const r = (s == null ? void 0 : s.endsWith(".webm")) || (s == null ? void 0 : s.endsWith(".mp4"));
  return /* @__PURE__ */ a.jsx("div", { ref: n, className: "z-[100] relative origin-center will-change-transform", children: r ? /* @__PURE__ */ a.jsx(
    "video",
    {
      ref: t,
      src: s,
      className: "w-8 h-8 md:w-10 md:h-10 rounded-full object-cover",
      autoPlay: !0,
      muted: !0,
      loop: !0,
      playsInline: !0
    }
  ) : /* @__PURE__ */ a.jsx(
    "img",
    {
      ref: t,
      src: s,
      alt: "Logo",
      className: "w-8 h-8 md:w-10 md:h-10 rounded-full object-cover",
      loading: "lazy",
      decoding: "async"
    }
  ) });
}, Mi = () => {
  const s = de(null);
  return me(() => {
    const e = s.current;
    if (!e) return;
    const n = e.getContext("2d");
    let t, r = [];
    const i = () => {
      e.width = window.innerWidth, e.height = window.innerHeight;
    };
    i(), window.addEventListener("resize", i);
    class c {
      constructor(p = 0) {
        this.x = Math.random() * e.width, this.y = Math.random() * e.height, this.size = Math.random() * 2 + 0.5, this.speedX = Math.random() * 0.5 - 0.25, this.speedY = Math.random() * 0.5 - 0.25, this.targetOpacity = Math.random() * 0.5 + 0.3, this.opacity = 0, this.fadeInDelay = p, this.fadeInSpeed = 0.02;
      }
      update() {
        this.fadeInDelay > 0 ? this.fadeInDelay-- : this.opacity < this.targetOpacity && (this.opacity += this.fadeInSpeed, this.opacity > this.targetOpacity && (this.opacity = this.targetOpacity)), this.x += this.speedX, this.y += this.speedY, this.x > e.width && (this.x = 0), this.x < 0 && (this.x = e.width), this.y > e.height && (this.y = 0), this.y < 0 && (this.y = e.height);
      }
      draw() {
        this.opacity > 0 && (n.fillStyle = `rgba(147, 197, 253, ${this.opacity})`, n.beginPath(), n.arc(this.x, this.y, this.size, 0, Math.PI * 2), n.fill());
      }
    }
    const o = 40, h = 10;
    let x = 0;
    const C = () => {
      if (n.clearRect(0, 0, e.width, e.height), r.length < o && (x++, x % h === 0)) {
        const m = r.length * 2;
        r.push(new c(m));
      }
      r.forEach((m) => {
        m.update(), m.draw();
      }), r.forEach((m, p) => {
        r.slice(p + 1).forEach((d) => {
          if (m.opacity > 0 && d.opacity > 0) {
            const g = m.x - d.x, R = m.y - d.y, S = g * g + R * R, J = 120;
            if (S < J * J) {
              const v = Math.sqrt(S), I = Math.min(m.opacity, d.opacity) * 0.15 * (1 - v / J);
              n.strokeStyle = `rgba(147, 197, 253, ${I})`, n.lineWidth = 0.8, n.beginPath(), n.moveTo(m.x, m.y), n.lineTo(d.x, d.y), n.stroke();
            }
          }
        });
      }), t = requestAnimationFrame(C);
    };
    return C(), () => {
      window.removeEventListener("resize", i), cancelAnimationFrame(t);
    };
  }, []), /* @__PURE__ */ a.jsx(
    "canvas",
    {
      ref: s,
      className: "absolute left-0 top-0 size-full",
      style: { pointerEvents: "none" }
    }
  );
};
function Ai({ isOpen: s, setIsOpen: e, actions: n = [] }) {
  const [t, r] = Oe(""), i = de(null);
  if (me(() => {
    const o = (h) => {
      (h.ctrlKey || h.metaKey) && h.key === "k" && (h.preventDefault(), e((x) => !x)), h.key === "Escape" && s && e(!1);
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [s, e]), me(() => {
    s && i.current ? i.current.focus() : r("");
  }, [s]), !s) return null;
  const c = n.filter(
    (o) => {
      var h;
      return o.label.toLowerCase().includes(t.toLowerCase()) || ((h = o.keywords) == null ? void 0 : h.some((x) => x.toLowerCase().includes(t.toLowerCase())));
    }
  );
  return /* @__PURE__ */ a.jsx("div", { className: "fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ a.jsxs("div", { className: "bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-zinc-800 bg-zinc-900/50", children: [
      /* @__PURE__ */ a.jsx(Bs, { size: 18, className: "text-green-400" }),
      /* @__PURE__ */ a.jsx(
        "input",
        {
          ref: i,
          type: "text",
          className: "flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-zinc-600",
          placeholder: "Type a command or search... (ESC to close)",
          value: t,
          onChange: (o) => r(o.target.value)
        }
      ),
      /* @__PURE__ */ a.jsx("button", { onClick: () => e(!1), className: "text-zinc-500 hover:text-white cursor-pointer", children: /* @__PURE__ */ a.jsx(Us, { size: 16 }) })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "max-h-[60vh] overflow-y-auto p-2", children: c.length === 0 ? /* @__PURE__ */ a.jsx("div", { className: "px-4 py-8 text-center text-zinc-500 font-mono text-sm", children: "No matching commands found." }) : /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-1", children: c.map((o, h) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        onClick: () => {
          o.onExecute(), e(!1);
        },
        className: "flex items-center justify-between w-full text-left px-3 py-2.5 rounded-lg hover:bg-zinc-800/80 transition-colors group cursor-target",
        children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ a.jsx("span", { className: "text-zinc-400 group-hover:text-green-400 transition-colors", children: o.icon || /* @__PURE__ */ a.jsx(Gs, { size: 14 }) }),
            /* @__PURE__ */ a.jsx("span", { className: "text-sm font-mono text-zinc-300 group-hover:text-white", children: o.label })
          ] }),
          o.shortcut && /* @__PURE__ */ a.jsx("span", { className: "text-[10px] font-mono bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-500", children: o.shortcut })
        ]
      },
      h
    )) }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "px-4 py-2 border-t border-zinc-800 bg-zinc-900/30 flex justify-between items-center text-[10px] text-zinc-500 font-mono uppercase", children: [
      /* @__PURE__ */ a.jsx("span", { children: "Command Module Active" }),
      /* @__PURE__ */ a.jsx("span", { children: "Click outside or ESC to close" })
    ] })
  ] }) });
}
const Oi = ({
  content: s,
  gridCols: e = 3
}) => {
  const [n, t] = Oe(0), [r, i] = Oe(!1), [c, o] = Oe(!1), h = de(null);
  me(() => {
    o(!1);
  }, [n]), me(() => {
    if (r || c || !(s != null && s.length)) return;
    const g = setInterval(() => {
      t((R) => (R + 1) % s.length);
    }, 4e3);
    return () => clearInterval(g);
  }, [r, s == null ? void 0 : s.length]);
  const x = () => {
    s != null && s.length && t((g) => (g - 1 + s.length) % s.length);
  }, C = () => {
    s != null && s.length && t((g) => (g + 1) % s.length);
  }, m = (g) => {
    t(g);
  }, d = (() => {
    if (!(s != null && s.length)) return [];
    const g = [];
    for (let R = 0; R < e; R++) {
      const S = R - Math.floor(e / 2);
      g.push((n + S + s.length) % s.length);
    }
    return g;
  })();
  return s != null && s.length ? /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: h,
      className: "relative w-full py-12 px-4 md:px-8",
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onTouchStart: () => i(!0),
      onTouchEnd: () => i(!1),
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "relative h-[450px] md:h-[600px] mb-8 rounded-xl overflow-hidden", style: { perspective: "1000px" }, children: /* @__PURE__ */ a.jsx(kn, { mode: "wait", children: /* @__PURE__ */ a.jsx(
          ot.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.9 },
            transition: { duration: 0.5, ease: "easeInOut" },
            className: "absolute inset-0 w-full h-full",
            style: { perspective: "1000px" },
            children: /* @__PURE__ */ a.jsxs(
              ot.div,
              {
                className: "relative w-full h-full transition-transform duration-700 cursor-pointer",
                style: { transformStyle: "preserve-3d" },
                animate: { rotateY: c ? 180 : 0 },
                onClick: () => o(!c),
                children: [
                  /* @__PURE__ */ a.jsxs(
                    "div",
                    {
                      className: "absolute inset-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-indigo-900/20 to-black/40 rounded-xl overflow-hidden",
                      style: { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" },
                      children: [
                        /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0", children: s[n].content }),
                        /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" }),
                        /* @__PURE__ */ a.jsx("div", { className: "absolute bottom-0 left-0 right-0 p-6 md:p-8", children: /* @__PURE__ */ a.jsxs(
                          ot.div,
                          {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            exit: { opacity: 0, y: -20 },
                            transition: { duration: 0.5 },
                            children: [
                              /* @__PURE__ */ a.jsx("h3", { className: "font-zentry text-2xl md:text-3xl font-black uppercase text-white mb-2", children: s[n].title }),
                              /* @__PURE__ */ a.jsx("p", { className: "font-general text-sm md:text-base text-white/80 line-clamp-2", children: s[n].description }),
                              /* @__PURE__ */ a.jsxs("div", { className: "mt-4 text-blue-300 font-general text-sm flex items-center gap-2", children: [
                                /* @__PURE__ */ a.jsx("span", { children: "Click to reveal details" }),
                                /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4 animate-bounce", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" }) })
                              ] })
                            ]
                          }
                        ) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ a.jsxs(
                    "div",
                    {
                      className: "absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-black rounded-xl overflow-hidden border-2 border-blue-500/30 p-6 md:p-12 flex flex-col justify-center items-center",
                      style: {
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)"
                      },
                      children: [
                        /* @__PURE__ */ a.jsx("h3", { className: "font-zentry text-3xl md:text-4xl font-black uppercase text-blue-400 mb-6 text-center", children: s[n].title }),
                        /* @__PURE__ */ a.jsx("div", { className: "font-general text-base md:text-lg text-white/90 leading-relaxed text-center max-w-3xl mx-auto overflow-y-auto", children: s[n].description }),
                        /* @__PURE__ */ a.jsxs("div", { className: "mt-8 text-white/50 font-general text-sm flex items-center justify-center gap-2", children: [
                          /* @__PURE__ */ a.jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" }) }),
                          /* @__PURE__ */ a.jsx("span", { children: "Click to flip back" })
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          },
          n
        ) }) }),
        /* @__PURE__ */ a.jsx("div", { className: "flex justify-center gap-3 md:gap-4 mb-8", children: d.map((g, R) => {
          const S = g === n;
          return /* @__PURE__ */ a.jsxs(
            ot.button,
            {
              onClick: () => m(g),
              initial: { scale: S ? 1 : 0.8 },
              animate: {
                scale: S ? 1 : 0.8,
                opacity: S ? 1 : 0.6
              },
              whileHover: { scale: 0.9 },
              className: Ft(
                "relative rounded-lg overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400",
                S ? "ring-2 ring-blue-400 scale-100" : "hover:ring-1 hover:ring-white/30"
              ),
              style: {
                width: S ? "120px" : "80px",
                height: "80px"
              },
              children: [
                /* @__PURE__ */ a.jsx("div", { className: "w-full h-full bg-white/5 rounded-lg overflow-hidden", children: s[g].content }),
                S && /* @__PURE__ */ a.jsx(
                  ot.div,
                  {
                    className: "absolute inset-0 border-2 border-blue-400 rounded-lg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 }
                  }
                )
              ]
            },
            `${g}-${R}`
          );
        }) }),
        /* @__PURE__ */ a.jsxs("div", { className: "flex justify-center items-center gap-6 md:gap-8 mb-8", children: [
          /* @__PURE__ */ a.jsx(
            ot.button,
            {
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              onClick: x,
              className: "relative group p-3 rounded-full bg-white/10 hover:bg-blue-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400",
              "aria-label": "Previous photo",
              children: /* @__PURE__ */ a.jsx(
                "svg",
                {
                  className: "w-6 h-6 text-white",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ a.jsx(
                    "path",
                    {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2,
                      d: "M15 19l-7-7 7-7"
                    }
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ a.jsxs("div", { className: "text-white/60 font-general text-sm md:text-base", children: [
            /* @__PURE__ */ a.jsx("span", { className: "font-bold text-white", children: n + 1 }),
            " / ",
            s.length
          ] }),
          /* @__PURE__ */ a.jsx(
            ot.button,
            {
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              onClick: C,
              className: "relative group p-3 rounded-full bg-white/10 hover:bg-blue-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400",
              "aria-label": "Next photo",
              children: /* @__PURE__ */ a.jsx(
                "svg",
                {
                  className: "w-6 h-6 text-white",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ a.jsx(
                    "path",
                    {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2,
                      d: "M9 5l7 7-7 7"
                    }
                  )
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ a.jsx("div", { className: "flex justify-center gap-2 px-4", children: s.map((g, R) => /* @__PURE__ */ a.jsx(
          ot.button,
          {
            onClick: () => m(R),
            className: "relative h-1 rounded-full overflow-hidden bg-white/20 focus:outline-none transition-all duration-300",
            initial: { width: R === n ? 48 : 24 },
            animate: { width: R === n ? 48 : 24 },
            whileHover: { backgroundColor: "rgba(255,255,255,0.3)" },
            "aria-label": `Go to photo ${R + 1}`,
            children: R === n && /* @__PURE__ */ a.jsx(
              ot.div,
              {
                className: "absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full origin-left",
                initial: { scaleX: 0 },
                animate: { scaleX: r ? 0 : 1 },
                transition: r ? { duration: 0 } : { duration: 4, ease: "linear" },
                style: { transformOrigin: "left" }
              }
            )
          },
          R
        )) })
      ]
    }
  ) : null;
}, Di = ({
  title: s = "OUR PARTNERS",
  subtitle: e = "BACKERS",
  description: n = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("span", { className: "text-white font-medium", children: "Our backers" }),
    " include top-tier VCs, funds, and companies, providing expertise, network and resources to fuel our project's success."
  ] }),
  items: t = [],
  highlightColor: r = "text-yellow-400",
  progressColor: i = "bg-yellow-400",
  shadowColor: c = "rgba(250, 204, 21, 0.5)"
}) => {
  const [o, h] = Oe(0), [x, C] = Oe(0);
  return me(() => {
    const m = () => {
      const p = document.getElementById("sticky-scroll-list-section");
      if (!p) return;
      const d = p.getBoundingClientRect(), g = p.offsetHeight, R = window.innerHeight, S = -d.top, J = g - R, v = Math.min(Math.max(S / J, 0), 1);
      if (C(v), t.length > 0) {
        const I = Math.floor(v * t.length), T = Math.min(Math.max(I, 0), t.length - 1);
        h(T);
      }
    };
    return window.addEventListener("scroll", m), m(), () => window.removeEventListener("scroll", m);
  }, [t.length]), t.length ? /* @__PURE__ */ a.jsx("div", { id: "sticky-scroll-list-section", className: "min-h-[300vh] bg-black relative", children: /* @__PURE__ */ a.jsxs("div", { className: "sticky top-0 h-screen flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ a.jsx("div", { className: "container mx-auto px-8 lg:px-16", children: /* @__PURE__ */ a.jsxs("div", { className: "relative w-full h-full flex", children: [
      /* @__PURE__ */ a.jsx("div", { className: "absolute left-8 lg:left-16 top-1/2 transform -translate-y-1/2 max-w-md z-10 hidden md:block", children: /* @__PURE__ */ a.jsx("p", { className: "text-gray-300 text-lg leading-relaxed font-light", children: n }) }),
      /* @__PURE__ */ a.jsx("div", { className: "flex-1 flex items-center justify-center lg:justify-end", children: /* @__PURE__ */ a.jsxs("div", { className: "relative max-w-4xl w-full", children: [
        /* @__PURE__ */ a.jsxs("div", { className: "absolute right-0 top-1/2 transform -translate-y-1/2 space-y-2 z-0 hidden md:block", children: [
          /* @__PURE__ */ a.jsx("div", { className: `w-8 h-16 ${i} opacity-80` }),
          /* @__PURE__ */ a.jsx("div", { className: `w-4 h-12 ${i} opacity-60` }),
          /* @__PURE__ */ a.jsx("div", { className: `w-6 h-8 ${i} opacity-40` })
        ] }),
        /* @__PURE__ */ a.jsxs("div", { className: "relative z-10 h-screen flex flex-col justify-center overflow-hidden", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "mb-8 text-center md:text-right flex flex-col items-center md:items-end", children: [
            /* @__PURE__ */ a.jsxs("div", { className: "flex items-center space-x-4 mb-2", children: [
              /* @__PURE__ */ a.jsx("span", { className: "text-xs font-medium text-gray-500 tracking-wider", children: e }),
              /* @__PURE__ */ a.jsx("div", { className: "w-6 h-px bg-gray-700" })
            ] }),
            /* @__PURE__ */ a.jsx("h2", { className: "text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight", children: s })
          ] }),
          /* @__PURE__ */ a.jsx("div", { className: "flex items-center justify-center md:justify-end min-h-[400px]", children: /* @__PURE__ */ a.jsx(
            "div",
            {
              className: "transition-transform duration-700 ease-out space-y-4",
              style: {
                transform: `translateY(${(4 - o) * 80}px)`
              },
              children: t.map((m, p) => /* @__PURE__ */ a.jsx(
                "div",
                {
                  className: `transition-all duration-500 ease-out transform text-center md:text-right ${o === p ? "scale-110 md:translate-x-4" : "scale-100 translate-x-0"}`,
                  children: /* @__PURE__ */ a.jsxs("div", { className: "flex items-center justify-center md:justify-end space-x-4", children: [
                    /* @__PURE__ */ a.jsxs("div", { className: "hidden md:flex items-center space-x-3", children: [
                      /* @__PURE__ */ a.jsx("span", { className: "text-xs font-medium text-gray-500 tracking-wider", children: m.subtitle || e }),
                      /* @__PURE__ */ a.jsx("div", { className: "w-6 h-px bg-gray-700" })
                    ] }),
                    /* @__PURE__ */ a.jsx(
                      "h3",
                      {
                        className: `text-2xl lg:text-3xl xl:text-4xl font-black transition-all duration-500 whitespace-nowrap ${o === p ? `${r} drop-shadow-lg` : m.highlight ? r : "text-white opacity-60"}`,
                        style: {
                          textShadow: o === p ? `0 0 20px ${c}` : "none"
                        },
                        children: m.name
                      }
                    )
                  ] })
                },
                p
              ))
            }
          ) })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("div", { className: "absolute bottom-8 left-1/2 transform -translate-x-1/2", children: /* @__PURE__ */ a.jsx("div", { className: "w-32 h-1 bg-gray-800 rounded-full overflow-hidden", children: /* @__PURE__ */ a.jsx(
      "div",
      {
        className: `h-full ${i} transition-all duration-300 ease-out`,
        style: { width: `${x * 100}%` }
      }
    ) }) })
  ] }) }) : null;
}, Li = ({ src: s, alt: e, className: n = "" }) => /* @__PURE__ */ a.jsx("div", { className: `w-full h-full relative overflow-hidden ${n}`, children: /* @__PURE__ */ a.jsx(
  "img",
  {
    src: s,
    alt: e,
    loading: "lazy",
    className: "size-full object-cover",
    style: {
      opacity: 0,
      transition: "opacity 0.7s ease-in"
    },
    onLoad: (t) => {
      t.currentTarget.style.opacity = 1;
    }
  }
) }), zi = ({
  content: s,
  contentClassName: e
}) => {
  const [n, t] = Oe(0), [r, i] = Oe(!1), c = _n(() => [
    "#172554",
    "#1e1b4b",
    "#0c4a6e",
    "#052e16",
    "#1c1917",
    "#0f172a"
  ], []), o = _n(() => [
    "linear-gradient(to bottom right, #06b6d4, #10b981)",
    "linear-gradient(to bottom right, #ec4899, #6366f1)",
    "linear-gradient(to bottom right, #f97316, #eab308)",
    "linear-gradient(to bottom right, #3b82f6, #8b5cf6)",
    "linear-gradient(to bottom right, #14b8a6, #06b6d4)",
    "linear-gradient(to bottom right, #f43f5e, #fb923c)"
  ], []);
  me(() => {
    if (r || !(s != null && s.length)) return;
    const C = setInterval(() => {
      t((m) => (m + 1) % s.length);
    }, 3e3);
    return () => clearInterval(C);
  }, [r, s == null ? void 0 : s.length]);
  const h = o[n % o.length], x = c[n % c.length];
  return s != null && s.length ? /* @__PURE__ */ a.jsxs(
    ot.div,
    {
      animate: { backgroundColor: x },
      transition: { duration: 0.8, ease: "easeInOut" },
      className: "relative flex h-[30rem] justify-center space-x-10 lg:space-x-20 rounded-md p-5",
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onTouchStart: () => i(!0),
      onTouchEnd: () => i(!1),
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "relative flex items-center", children: /* @__PURE__ */ a.jsxs("div", { className: "max-w-xl w-full", children: [
          /* @__PURE__ */ a.jsx(kn, { mode: "wait", children: /* @__PURE__ */ a.jsxs(
            ot.div,
            {
              initial: { opacity: 0, x: -60 },
              animate: { opacity: 1, x: 0 },
              exit: { opacity: 0, x: 60 },
              transition: { duration: 0.55, ease: "easeInOut" },
              children: [
                /* @__PURE__ */ a.jsx("h2", { className: "font-zentry text-4xl md:text-5xl font-black uppercase leading-tight text-white special-font", children: s[n].title }),
                /* @__PURE__ */ a.jsx("p", { className: "mt-6 max-w-lg font-general text-sm md:text-base text-white/75 leading-relaxed", children: s[n].description })
              ]
            },
            n
          ) }),
          /* @__PURE__ */ a.jsx("div", { className: "flex gap-2 mt-8 items-center", children: s.map((C, m) => /* @__PURE__ */ a.jsx(
            "button",
            {
              onClick: () => t(m),
              "aria-label": `Go to slide ${m + 1}`,
              className: "relative h-[3px] rounded-full overflow-hidden bg-white/20 transition-all duration-500 focus:outline-none",
              style: { width: m === n ? 56 : 16 },
              children: m === n && /* @__PURE__ */ a.jsx(
                ot.div,
                {
                  className: "absolute inset-0 bg-white rounded-full origin-left",
                  initial: { scaleX: 0 },
                  animate: { scaleX: r ? 0 : 1 },
                  transition: r ? { duration: 0 } : { duration: 3, ease: "linear" },
                  style: { transformOrigin: "left" }
                },
                `progress-${n}-${r}`
              )
            },
            m
          )) }),
          r && /* @__PURE__ */ a.jsx("p", { className: "mt-2 font-general text-[10px] uppercase tracking-widest text-white/30", children: "paused — move mouse away to resume" })
        ] }) }),
        /* @__PURE__ */ a.jsx(
          "div",
          {
            className: Ft(
              "sticky top-20 hidden h-60 w-96 overflow-hidden rounded-xl lg:flex items-center justify-center flex-shrink-0",
              e
            ),
            style: { background: h, transition: "background 0.8s ease" },
            children: /* @__PURE__ */ a.jsx(kn, { mode: "wait", children: /* @__PURE__ */ a.jsx(
              ot.div,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 1.05 },
                transition: { duration: 0.5, ease: "easeInOut" },
                className: "w-full h-full",
                children: s[n].content ?? null
              },
              n
            ) })
          }
        )
      ]
    }
  ) : null;
}, Ii = ({ vectorSrc: s = "/img/cyscomlogo_vector.svg" }) => {
  const e = de(null), [n, t] = Oe("");
  return me(() => {
    fetch(s).then((r) => r.text()).then((r) => {
      t(r);
    });
  }, [s]), me(() => {
    n && e.current && (setTimeout(() => {
      const r = e.current.querySelectorAll("polyline, path, line");
      rt.set(r, {
        strokeDasharray: "40 120",
        strokeDashoffset: 0,
        strokeWidth: 4
      }), rt.to(r, {
        strokeDashoffset: -160,
        duration: 3,
        ease: "none",
        repeat: -1
      });
    }, 50), rt.to(e.current, {
      opacity: 1,
      scale: 1.02,
      duration: 5,
      ease: "sine.inOut",
      yoyo: !0,
      repeat: -1
    }));
  }, [n]), /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: e,
      className: "absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden",
      style: {
        filter: "drop-shadow(0 0 30px rgba(10, 107, 255, 1)) drop-shadow(0 0 10px rgba(0, 255, 255, 0.8))",
        mixBlendMode: "screen",
        opacity: 0.75
      },
      children: [
        /* @__PURE__ */ a.jsx("style", { children: `
        .cyber-svg-wrapper svg {
          height: 90vh !important;
          width: auto !important;
          max-width: 100vw;
          object-fit: contain;
        }
      ` }),
        /* @__PURE__ */ a.jsx(
          "div",
          {
            className: "cyber-svg-wrapper w-full h-full flex items-center justify-center",
            dangerouslySetInnerHTML: { __html: n }
          }
        )
      ]
    }
  );
};
export {
  Pi as AnimatedLogo,
  Ri as AnimatedTitle,
  Gn as Button,
  Ai as CommandPalette,
  Ii as CyberVectorBackdrop,
  Li as EasedImage,
  Ci as Navbar,
  Mi as ParticleBackground,
  Oi as PhotoCarousel,
  Ti as Preloader,
  zi as StickyScroll,
  Di as StickyScrollList,
  Si as TargetCursor
};
