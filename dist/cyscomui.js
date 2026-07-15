import Xs, { useEffect as ke, useRef as de, useState as De, useCallback as gs, useMemo as _n, useLayoutEffect as Ws } from "react";
import rt, { gsap as ye } from "gsap";
import { Terminal as Bs, X as Us, ArrowRight as Gs } from "lucide-react";
import { AnimatePresence as kn, motion as ut } from "framer-motion";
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
    var l = null;
    if (i !== void 0 && (l = "" + i), r.key !== void 0 && (l = "" + r.key), "key" in r) {
      i = {};
      for (var o in r)
        o !== "key" && (i[o] = r[o]);
    } else i = r;
    return r = i.ref, {
      $$typeof: s,
      type: t,
      key: l,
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
    function s(d) {
      if (d == null) return null;
      if (typeof d == "function")
        return d.$$typeof === oe ? null : d.displayName || d.name || null;
      if (typeof d == "string") return d;
      switch (d) {
        case I:
          return "Fragment";
        case W:
          return "Profiler";
        case ee:
          return "StrictMode";
        case E:
          return "Suspense";
        case j:
          return "SuspenseList";
        case b:
          return "Activity";
      }
      if (typeof d == "object")
        switch (typeof d.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), d.$$typeof) {
          case X:
            return "Portal";
          case N:
            return d.displayName || "Context";
          case _:
            return (d._context.displayName || "Context") + ".Consumer";
          case O:
            var T = d.render;
            return d = d.displayName, d || (d = T.displayName || T.name || "", d = d !== "" ? "ForwardRef(" + d + ")" : "ForwardRef"), d;
          case $:
            return T = d.displayName || null, T !== null ? T : s(d.type) || "Memo";
          case Q:
            T = d._payload, d = d._init;
            try {
              return s(d(T));
            } catch {
            }
        }
      return null;
    }
    function e(d) {
      return "" + d;
    }
    function n(d) {
      try {
        e(d);
        var T = !1;
      } catch {
        T = !0;
      }
      if (T) {
        T = console;
        var B = T.error, U = typeof Symbol == "function" && Symbol.toStringTag && d[Symbol.toStringTag] || d.constructor.name || "Object";
        return B.call(
          T,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          U
        ), e(d);
      }
    }
    function t(d) {
      if (d === I) return "<>";
      if (typeof d == "object" && d !== null && d.$$typeof === Q)
        return "<...>";
      try {
        var T = s(d);
        return T ? "<" + T + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function r() {
      var d = S.A;
      return d === null ? null : d.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function l(d) {
      if (je.call(d, "key")) {
        var T = Object.getOwnPropertyDescriptor(d, "key").get;
        if (T && T.isReactWarning) return !1;
      }
      return d.key !== void 0;
    }
    function o(d, T) {
      function B() {
        A || (A = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          T
        ));
      }
      B.isReactWarning = !0, Object.defineProperty(d, "key", {
        get: B,
        configurable: !0
      });
    }
    function h() {
      var d = s(this.type);
      return v[d] || (v[d] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), d = this.props.ref, d !== void 0 ? d : null;
    }
    function m(d, T, B, U, ue, ae) {
      var P = B.ref;
      return d = {
        $$typeof: x,
        type: d,
        key: T,
        props: B,
        _owner: U
      }, (P !== void 0 ? P : null) !== null ? Object.defineProperty(d, "ref", {
        enumerable: !1,
        get: h
      }) : Object.defineProperty(d, "ref", { enumerable: !1, value: null }), d._store = {}, Object.defineProperty(d._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(d, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(d, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ue
      }), Object.defineProperty(d, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ae
      }), Object.freeze && (Object.freeze(d.props), Object.freeze(d)), d;
    }
    function C(d, T, B, U, ue, ae) {
      var P = T.children;
      if (P !== void 0)
        if (U)
          if (L(P)) {
            for (U = 0; U < P.length; U++)
              g(P[U]);
            Object.freeze && Object.freeze(P);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else g(P);
      if (je.call(T, "key")) {
        P = s(d);
        var ne = Object.keys(T).filter(function(Qe) {
          return Qe !== "key";
        });
        U = 0 < ne.length ? "{key: someKey, " + ne.join(": ..., ") + ": ...}" : "{key: someKey}", c[P + U] || (ne = 0 < ne.length ? "{" + ne.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          U,
          P,
          ne,
          P
        ), c[P + U] = !0);
      }
      if (P = null, B !== void 0 && (n(B), P = "" + B), l(T) && (n(T.key), P = "" + T.key), "key" in T) {
        B = {};
        for (var ce in T)
          ce !== "key" && (B[ce] = T[ce]);
      } else B = T;
      return P && o(
        B,
        typeof d == "function" ? d.displayName || d.name || "Unknown" : d
      ), m(
        d,
        P,
        B,
        r(),
        ue,
        ae
      );
    }
    function g(d) {
      p(d) ? d._store && (d._store.validated = 1) : typeof d == "object" && d !== null && d.$$typeof === Q && (d._payload.status === "fulfilled" ? p(d._payload.value) && d._payload.value._store && (d._payload.value._store.validated = 1) : d._store && (d._store.validated = 1));
    }
    function p(d) {
      return typeof d == "object" && d !== null && d.$$typeof === x;
    }
    var u = Xs, x = Symbol.for("react.transitional.element"), X = Symbol.for("react.portal"), I = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), W = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), N = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), E = Symbol.for("react.suspense"), j = Symbol.for("react.suspense_list"), $ = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), oe = Symbol.for("react.client.reference"), S = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, je = Object.prototype.hasOwnProperty, L = Array.isArray, z = console.createTask ? console.createTask : function() {
      return null;
    };
    u = {
      react_stack_bottom_frame: function(d) {
        return d();
      }
    };
    var A, v = {}, R = u.react_stack_bottom_frame.bind(
      u,
      i
    )(), y = z(t(i)), c = {};
    _r.Fragment = I, _r.jsx = function(d, T, B) {
      var U = 1e4 > S.recentlyCreatedOwnerStacks++;
      return C(
        d,
        T,
        B,
        !1,
        U ? Error("react-stack-top-frame") : R,
        U ? z(t(d)) : y
      );
    }, _r.jsxs = function(d, T, B) {
      var U = 1e4 > S.recentlyCreatedOwnerStacks++;
      return C(
        d,
        T,
        B,
        !0,
        U ? Error("react-stack-top-frame") : R,
        U ? z(t(d)) : y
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
const Gn = ({ id: s, title: e, rightIcon: n, leftIcon: t, containerClass: r, onClick: i, variant: l = "primary" }) => {
  const o = l === "secondary";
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
  ke(s, []);
}, Qs = function(s) {
  var e = de(s);
  e.current = s, Zs(function() {
    return function() {
      return e.current();
    };
  });
}, ei = function(s) {
  var e = de(0), n = De(s), t = n[0], r = n[1], i = gs(function(l) {
    cancelAnimationFrame(e.current), e.current = requestAnimationFrame(function() {
      r(l);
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
  return ke(function() {
    var t = function() {
      n(function(r) {
        var i = window.pageXOffset, l = window.pageYOffset;
        return r.x !== i || r.y !== l ? {
          x: i,
          y: l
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
const Ni = ({
  logoSrc: s = "/img/logo.png",
  navItems: e = [],
  actionButtons: n = [],
  audioSrc: t = "",
  onLogoClick: r
}) => {
  const [i, l] = De(!1), [o, h] = De(!1), [m, C] = De(!1), g = de(null), p = de(null), { y: u } = ti(), [x, X] = De(!0), [I, ee] = De(0), W = () => {
    l((_) => !_), h((_) => !_);
  };
  return ke(() => {
    g.current && (i ? g.current.play() : g.current.pause());
  }, [i]), ke(() => {
    var _, N, O;
    u === 0 ? (X(!0), (_ = p.current) == null || _.classList.remove("floating-nav")) : u > I && u > window.innerHeight ? (X(!1), (N = p.current) == null || N.classList.add("floating-nav")) : u < I && (X(!0), (O = p.current) == null || O.classList.add("floating-nav")), ee(u);
  }, [u, I]), ke(() => {
    p.current && rt.to(p.current, {
      y: x ? 0 : -100,
      opacity: x ? 1 : 0,
      duration: 0.3,
      ease: "power2.inOut"
    });
  }, [x]), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      "div",
      {
        ref: p,
        className: "fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6",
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
            /* @__PURE__ */ a.jsx("div", { className: "hidden md:flex items-center gap-3", children: n.map((_, N) => /* @__PURE__ */ a.jsx(
              Gn,
              {
                id: _.id,
                title: _.label,
                rightIcon: _.icon,
                variant: _.variant || "primary",
                containerClass: _.containerClass || "flex items-center justify-center gap-1",
                onClick: _.onClick
              },
              _.id || N
            )) })
          ] }),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              className: "md:hidden z-50 flex flex-col gap-1.5 p-2",
              onClick: () => C(!m),
              "aria-label": "Toggle menu",
              children: [
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${m ? "rotate-45 translate-y-2" : ""}` }),
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${m ? "opacity-0" : ""}` }),
                /* @__PURE__ */ a.jsx("span", { className: `block h-0.5 w-6 bg-blue-50 transition-all duration-300 ${m ? "-rotate-45 -translate-y-2" : ""}` })
              ]
            }
          ),
          /* @__PURE__ */ a.jsxs("div", { className: "hidden md:flex h-full items-center", children: [
            /* @__PURE__ */ a.jsx("div", { className: "md:flex md:items-center md:gap-1", children: e.map((_, N) => /* @__PURE__ */ a.jsx(
              "a",
              {
                href: _.url,
                className: "nav-hover-btn scroll-smooth",
                onClick: (O) => {
                  _.onClick && (O.preventDefault(), _.onClick());
                },
                children: _.label
              },
              N
            )) }),
            t && /* @__PURE__ */ a.jsxs(
              "button",
              {
                onClick: W,
                className: "ml-10 flex items-center space-x-0.5",
                children: [
                  /* @__PURE__ */ a.jsx(
                    "audio",
                    {
                      ref: g,
                      src: t,
                      loop: !0,
                      preload: "none"
                    }
                  ),
                  [1, 2, 3, 4].map((_) => /* @__PURE__ */ a.jsx(
                    "div",
                    {
                      className: Ft("indicator-line", {
                        active: o
                      }),
                      style: {
                        animationDelay: `${_ * 0.1}s`
                      }
                    },
                    _
                  ))
                ]
              }
            )
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ a.jsx("div", { className: `md:hidden fixed inset-0 bg-black z-40 transition-all duration-500 ${m ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`, children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center justify-start min-h-full pt-32 pb-8 px-6 text-center overflow-y-auto", children: [
      /* @__PURE__ */ a.jsx("div", { className: `flex flex-col gap-3 w-full max-w-xs mb-8 transition-all duration-500 delay-100 ${m ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`, children: n.map((_, N) => /* @__PURE__ */ a.jsx(
        Gn,
        {
          id: `mobile-${_.id}`,
          title: _.label,
          rightIcon: _.icon,
          variant: _.variant || "primary",
          containerClass: _.containerClass || "!w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs",
          onClick: (O) => {
            C(!1), _.onClick && _.onClick(O);
          }
        },
        `mobile-${_.id || N}`
      )) }),
      /* @__PURE__ */ a.jsx("div", { className: `w-12 h-[1px] bg-zinc-800 mb-8 transition-all duration-500 delay-200 ${m ? "scale-100 opacity-100" : "scale-0 opacity-0"}` }),
      /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-6 items-center w-full", children: e.map((_, N) => /* @__PURE__ */ a.jsx(
        "a",
        {
          href: _.url,
          className: `text-2xl font-black font-zentry uppercase tracking-widest text-zinc-300 hover:text-white transition-all transform ${m ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
          style: { transitionDelay: `${200 + N * 50}ms`, transitionDuration: "500ms" },
          onClick: (O) => {
            C(!1), _.onClick && (O.preventDefault(), _.onClick(O));
          },
          children: _.label
        },
        N
      )) }),
      /* @__PURE__ */ a.jsx("div", { className: `w-12 h-[1px] bg-zinc-800 mt-8 mb-8 transition-all duration-500 delay-[500ms] ${m ? "scale-100 opacity-100" : "scale-0 opacity-0"}` }),
      t && /* @__PURE__ */ a.jsxs(
        "button",
        {
          onClick: W,
          className: `flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 px-6 py-2.5 rounded-full uppercase text-[10px] font-bold tracking-widest text-zinc-400 transition-all duration-500 delay-[600ms] ${m ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
          children: [
            "Toggle Audio",
            /* @__PURE__ */ a.jsx("div", { className: "flex items-center space-x-0.5", children: [1, 2, 3, 4].map((_) => /* @__PURE__ */ a.jsx(
              "div",
              {
                className: Ft("indicator-line", {
                  active: o
                }),
                style: {
                  animationDelay: `${_ * 0.1}s`
                }
              },
              _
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
var Ie, nn, lt, It, Yt, dr, xs, Vt, hr, vs, Pt, yt, ys, ws = function() {
  return Ie || typeof window < "u" && (Ie = window.gsap) && Ie.registerPlugin && Ie;
}, bs = 1, fr = [], K = [], Et = [], Rr = Date.now, En = function(e, n) {
  return n;
}, si = function() {
  var e = hr.core, n = e.bridge || {}, t = e._scrollers, r = e._proxies;
  t.push.apply(t, K), r.push.apply(r, Et), K = t, Et = r, En = function(l, o) {
    return n[l](o);
  };
}, $t = function(e, n) {
  return ~Et.indexOf(e) && Et[Et.indexOf(e) + 1][n];
}, Pr = function(e) {
  return !!~vs.indexOf(e);
}, Ve = function(e, n, t, r, i) {
  return e.addEventListener(n, t, {
    passive: r !== !1,
    capture: !!i
  });
}, Ge = function(e, n, t, r) {
  return e.removeEventListener(n, t, !!r);
}, Wr = "scrollLeft", Br = "scrollTop", Cn = function() {
  return Pt && Pt.isPressed || K.cache++;
}, un = function(e, n) {
  var t = function r(i) {
    if (i || i === 0) {
      bs && (lt.history.scrollRestoration = "manual");
      var l = Pt && Pt.isPressed;
      i = r.v = Math.round(i) || (Pt && Pt.iOS ? 1 : 0), e(i), r.cacheID = K.cache, l && En("ss", i);
    } else (n || K.cache !== r.cacheID || En("ref")) && (r.cacheID = K.cache, r.v = e());
    return r.v + r.offset;
  };
  return t.offset = 0, e && t;
}, Ze = {
  s: Wr,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: un(function(s) {
    return arguments.length ? lt.scrollTo(s, Se.sc()) : lt.pageXOffset || It[Wr] || Yt[Wr] || dr[Wr] || 0;
  })
}, Se = {
  s: Br,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: Ze,
  sc: un(function(s) {
    return arguments.length ? lt.scrollTo(Ze.sc(), s) : lt.pageYOffset || It[Br] || Yt[Br] || dr[Br] || 0;
  })
}, tt = function(e, n) {
  return (n && n._ctx && n._ctx.selector || Ie.utils.toArray)(e)[0] || (typeof e == "string" && Ie.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null);
}, ii = function(e, n) {
  for (var t = n.length; t--; )
    if (n[t] === e || n[t].contains(e))
      return !0;
  return !1;
}, Ht = function(e, n) {
  var t = n.s, r = n.sc;
  Pr(e) && (e = It.scrollingElement || Yt);
  var i = K.indexOf(e), l = r === Se.sc ? 1 : 2;
  !~i && (i = K.push(e) - 1), K[i + l] || Ve(e, "scroll", Cn);
  var o = K[i + l], h = o || (K[i + l] = un($t(e, t), !0) || (Pr(e) ? r : un(function(m) {
    return arguments.length ? e[t] = m : e[t];
  })));
  return h.target = e, o || (h.smooth = Ie.getProperty(e, "scrollBehavior") === "smooth"), h;
}, Nn = function(e, n, t) {
  var r = e, i = e, l = Rr(), o = l, h = n || 50, m = Math.max(500, h * 3), C = function(x, X) {
    var I = Rr();
    X || I - l > h ? (i = r, r = x, o = l, l = I) : t ? r += x : r = i + (x - i) / (I - o) * (l - o);
  }, g = function() {
    i = r = t ? 0 : r, o = l = 0;
  }, p = function(x) {
    var X = o, I = i, ee = Rr();
    return (x || x === 0) && x !== r && C(x), l === o || ee - o > m ? 0 : (r + (t ? I : -I)) / ((t ? ee : l) - X) * 1e3;
  };
  return {
    update: C,
    reset: g,
    getVelocity: p
  };
}, kr = function(e, n) {
  return n && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e;
}, qn = function(e) {
  var n = Math.max.apply(Math, e), t = Math.min.apply(Math, e);
  return Math.abs(n) >= Math.abs(t) ? n : t;
}, _s = function() {
  hr = Ie.core.globals().ScrollTrigger, hr && hr.core && si();
}, ks = function(e) {
  return Ie = e || ws(), !nn && Ie && typeof document < "u" && document.body && (lt = window, It = document, Yt = It.documentElement, dr = It.body, vs = [lt, It, Yt, dr], Ie.utils.clamp, ys = Ie.core.context || function() {
  }, Vt = "onpointerenter" in dr ? "pointer" : "mouse", xs = we.isTouch = lt.matchMedia && lt.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in lt || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, yt = we.eventTypes = ("ontouchstart" in Yt ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in Yt ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return bs = 0;
  }, 500), nn = 1), hr || _s(), nn;
};
Ze.op = Se;
K.cache = 0;
var we = /* @__PURE__ */ function() {
  function s(n) {
    this.init(n);
  }
  var e = s.prototype;
  return e.init = function(t) {
    nn || ks(Ie) || console.warn("Please gsap.registerPlugin(Observer)"), hr || _s();
    var r = t.tolerance, i = t.dragMinimum, l = t.type, o = t.target, h = t.lineHeight, m = t.debounce, C = t.preventDefault, g = t.onStop, p = t.onStopDelay, u = t.ignore, x = t.wheelSpeed, X = t.event, I = t.onDragStart, ee = t.onDragEnd, W = t.onDrag, _ = t.onPress, N = t.onRelease, O = t.onRight, E = t.onLeft, j = t.onUp, $ = t.onDown, Q = t.onChangeX, b = t.onChangeY, oe = t.onChange, S = t.onToggleX, je = t.onToggleY, L = t.onHover, z = t.onHoverEnd, A = t.onMove, v = t.ignoreCheck, R = t.isNormalizer, y = t.onGestureStart, c = t.onGestureEnd, d = t.onWheel, T = t.onEnable, B = t.onDisable, U = t.onClick, ue = t.scrollSpeed, ae = t.capture, P = t.allowClicks, ne = t.lockAxis, ce = t.onLockAxis;
    this.target = o = tt(o) || Yt, this.vars = t, u && (u = Ie.utils.toArray(u)), r = r || 1e-9, i = i || 0, x = x || 1, ue = ue || 1, l = l || "wheel,touch,pointer", m = m !== !1, h || (h = parseFloat(lt.getComputedStyle(dr).lineHeight) || 22);
    var Qe, Ee, Ce, J, he, Ye, Fe, f = this, Re = 0, et = 0, nt = t.passive || !C && t.passive !== !1, ge = Ht(o, Ze), Ct = Ht(o, Se), At = ge(), Xt = Ct(), Pe = ~l.indexOf("touch") && !~l.indexOf("pointer") && yt[0] === "pointerdown", Ot = Pr(o), xe = o.ownerDocument || It, pt = [0, 0, 0], ct = [0, 0, 0], Nt = 0, xr = function() {
      return Nt = Rr();
    }, be = function(D, re) {
      return (f.event = D) && u && ii(D.target, u) || re && Pe && D.pointerType !== "touch" || v && v(D, re);
    }, $r = function() {
      f._vx.reset(), f._vy.reset(), Ee.pause(), g && g(f);
    }, Tt = function() {
      var D = f.deltaX = qn(pt), re = f.deltaY = qn(ct), w = Math.abs(D) >= r, Y = Math.abs(re) >= r;
      oe && (w || Y) && oe(f, D, re, pt, ct), w && (O && f.deltaX > 0 && O(f), E && f.deltaX < 0 && E(f), Q && Q(f), S && f.deltaX < 0 != Re < 0 && S(f), Re = f.deltaX, pt[0] = pt[1] = pt[2] = 0), Y && ($ && f.deltaY > 0 && $(f), j && f.deltaY < 0 && j(f), b && b(f), je && f.deltaY < 0 != et < 0 && je(f), et = f.deltaY, ct[0] = ct[1] = ct[2] = 0), (J || Ce) && (A && A(f), Ce && (I && Ce === 1 && I(f), W && W(f), Ce = 0), J = !1), Ye && !(Ye = !1) && ce && ce(f), he && (d(f), he = !1), Qe = 0;
    }, nr = function(D, re, w) {
      pt[w] += D, ct[w] += re, f._vx.update(D), f._vy.update(re), m ? Qe || (Qe = requestAnimationFrame(Tt)) : Tt();
    }, sr = function(D, re) {
      ne && !Fe && (f.axis = Fe = Math.abs(D) > Math.abs(re) ? "x" : "y", Ye = !0), Fe !== "y" && (pt[2] += D, f._vx.update(D, !0)), Fe !== "x" && (ct[2] += re, f._vy.update(re, !0)), m ? Qe || (Qe = requestAnimationFrame(Tt)) : Tt();
    }, Dt = function(D) {
      if (!be(D, 1)) {
        D = kr(D, C);
        var re = D.clientX, w = D.clientY, Y = re - f.x, M = w - f.y, F = f.isDragging;
        f.x = re, f.y = w, (F || (Y || M) && (Math.abs(f.startX - re) >= i || Math.abs(f.startY - w) >= i)) && (Ce || (Ce = F ? 2 : 1), F || (f.isDragging = !0), sr(Y, M));
      }
    }, Wt = f.onPress = function(H) {
      be(H, 1) || H && H.button || (f.axis = Fe = null, Ee.pause(), f.isPressed = !0, H = kr(H), Re = et = 0, f.startX = f.x = H.clientX, f.startY = f.y = H.clientY, f._vx.reset(), f._vy.reset(), Ve(R ? o : xe, yt[1], Dt, nt, !0), f.deltaX = f.deltaY = 0, _ && _(f));
    }, Z = f.onRelease = function(H) {
      if (!be(H, 1)) {
        Ge(R ? o : xe, yt[1], Dt, !0);
        var D = !isNaN(f.y - f.startY), re = f.isDragging, w = re && (Math.abs(f.x - f.startX) > 3 || Math.abs(f.y - f.startY) > 3), Y = kr(H);
        !w && D && (f._vx.reset(), f._vy.reset(), C && P && Ie.delayedCall(0.08, function() {
          if (Rr() - Nt > 300 && !H.defaultPrevented) {
            if (H.target.click)
              H.target.click();
            else if (xe.createEvent) {
              var M = xe.createEvent("MouseEvents");
              M.initMouseEvent("click", !0, !0, lt, 1, Y.screenX, Y.screenY, Y.clientX, Y.clientY, !1, !1, !1, !1, 0, null), H.target.dispatchEvent(M);
            }
          }
        })), f.isDragging = f.isGesturing = f.isPressed = !1, g && re && !R && Ee.restart(!0), Ce && Tt(), ee && re && ee(f), N && N(f, w);
      }
    }, Bt = function(D) {
      return D.touches && D.touches.length > 1 && (f.isGesturing = !0) && y(D, f.isDragging);
    }, gt = function() {
      return (f.isGesturing = !1) || c(f);
    }, mt = function(D) {
      if (!be(D)) {
        var re = ge(), w = Ct();
        nr((re - At) * ue, (w - Xt) * ue, 1), At = re, Xt = w, g && Ee.restart(!0);
      }
    }, xt = function(D) {
      if (!be(D)) {
        D = kr(D, C), d && (he = !0);
        var re = (D.deltaMode === 1 ? h : D.deltaMode === 2 ? lt.innerHeight : 1) * x;
        nr(D.deltaX * re, D.deltaY * re, 0), g && !R && Ee.restart(!0);
      }
    }, Ut = function(D) {
      if (!be(D)) {
        var re = D.clientX, w = D.clientY, Y = re - f.x, M = w - f.y;
        f.x = re, f.y = w, J = !0, g && Ee.restart(!0), (Y || M) && sr(Y, M);
      }
    }, ir = function(D) {
      f.event = D, L(f);
    }, St = function(D) {
      f.event = D, z(f);
    }, vr = function(D) {
      return be(D) || kr(D, C) && U(f);
    };
    Ee = f._dc = Ie.delayedCall(p || 0.25, $r).pause(), f.deltaX = f.deltaY = 0, f._vx = Nn(0, 50, !0), f._vy = Nn(0, 50, !0), f.scrollX = ge, f.scrollY = Ct, f.isDragging = f.isGesturing = f.isPressed = !1, ys(this), f.enable = function(H) {
      return f.isEnabled || (Ve(Ot ? xe : o, "scroll", Cn), l.indexOf("scroll") >= 0 && Ve(Ot ? xe : o, "scroll", mt, nt, ae), l.indexOf("wheel") >= 0 && Ve(o, "wheel", xt, nt, ae), (l.indexOf("touch") >= 0 && xs || l.indexOf("pointer") >= 0) && (Ve(o, yt[0], Wt, nt, ae), Ve(xe, yt[2], Z), Ve(xe, yt[3], Z), P && Ve(o, "click", xr, !0, !0), U && Ve(o, "click", vr), y && Ve(xe, "gesturestart", Bt), c && Ve(xe, "gestureend", gt), L && Ve(o, Vt + "enter", ir), z && Ve(o, Vt + "leave", St), A && Ve(o, Vt + "move", Ut)), f.isEnabled = !0, f.isDragging = f.isGesturing = f.isPressed = J = Ce = !1, f._vx.reset(), f._vy.reset(), At = ge(), Xt = Ct(), H && H.type && Wt(H), T && T(f)), f;
    }, f.disable = function() {
      f.isEnabled && (fr.filter(function(H) {
        return H !== f && Pr(H.target);
      }).length || Ge(Ot ? xe : o, "scroll", Cn), f.isPressed && (f._vx.reset(), f._vy.reset(), Ge(R ? o : xe, yt[1], Dt, !0)), Ge(Ot ? xe : o, "scroll", mt, ae), Ge(o, "wheel", xt, ae), Ge(o, yt[0], Wt, ae), Ge(xe, yt[2], Z), Ge(xe, yt[3], Z), Ge(o, "click", xr, !0), Ge(o, "click", vr), Ge(xe, "gesturestart", Bt), Ge(xe, "gestureend", gt), Ge(o, Vt + "enter", ir), Ge(o, Vt + "leave", St), Ge(o, Vt + "move", Ut), f.isEnabled = f.isPressed = f.isDragging = !1, B && B(f));
    }, f.kill = f.revert = function() {
      f.disable();
      var H = fr.indexOf(f);
      H >= 0 && fr.splice(H, 1), Pt === f && (Pt = 0);
    }, fr.push(f), R && Pr(o) && (Pt = f), f.enable(X);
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
we.version = "3.15.0";
we.create = function(s) {
  return new we(s);
};
we.register = ks;
we.getAll = function() {
  return fr.slice();
};
we.getById = function(s) {
  return fr.filter(function(e) {
    return e.vars.id === s;
  })[0];
};
ws() && Ie.registerPlugin(we);
/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var k, cr, q, ie, at, se, Dn, fn, Yr, Mr, Er, Ur, We, pn, Tn, Ke, Kn, Jn, ur, js, mn, Es, qe, Sn, Cs, Ns, zt, Rn, Ln, pr, zn, Ar, Pn, xn, Gr = 1, Be = Date.now, vn = Be(), ht = 0, Cr = 0, Zn = function(e, n, t) {
  var r = ot(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
  return t["_" + n + "Clamp"] = r, r ? e.substr(6, e.length - 7) : e;
}, Qn = function(e, n) {
  return n && (!ot(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e;
}, oi = function s() {
  return Cr && requestAnimationFrame(s);
}, es = function() {
  return pn = 1;
}, ts = function() {
  return pn = 0;
}, kt = function(e) {
  return e;
}, Nr = function(e) {
  return Math.round(e * 1e5) / 1e5 || 0;
}, Ts = function() {
  return typeof window < "u";
}, Ss = function() {
  return k || Ts() && (k = window.gsap) && k.registerPlugin && k;
}, er = function(e) {
  return !!~Dn.indexOf(e);
}, Rs = function(e) {
  return (e === "Height" ? zn : q["inner" + e]) || at["client" + e] || se["client" + e];
}, Ps = function(e) {
  return $t(e, "getBoundingClientRect") || (er(e) ? function() {
    return cn.width = q.innerWidth, cn.height = zn, cn;
  } : function() {
    return Rt(e);
  });
}, ai = function(e, n, t) {
  var r = t.d, i = t.d2, l = t.a;
  return (l = $t(e, "getBoundingClientRect")) ? function() {
    return l()[r];
  } : function() {
    return (n ? Rs(i) : e["client" + i]) || 0;
  };
}, li = function(e, n) {
  return !n || ~Et.indexOf(e) ? Ps(e) : function() {
    return cn;
  };
}, jt = function(e, n) {
  var t = n.s, r = n.d2, i = n.d, l = n.a;
  return Math.max(0, (t = "scroll" + r) && (l = $t(e, t)) ? l() - Ps(e)()[i] : er(e) ? (at[t] || se[t]) - Rs(r) : e[t] - e["offset" + r]);
}, Vr = function(e, n) {
  for (var t = 0; t < ur.length; t += 3)
    (!n || ~n.indexOf(ur[t + 1])) && e(ur[t], ur[t + 1], ur[t + 2]);
}, ot = function(e) {
  return typeof e == "string";
}, Ue = function(e) {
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
}, ar = Math.abs, Ms = "left", As = "top", In = "right", Yn = "bottom", Jt = "width", Zt = "height", Or = "Right", Dr = "Left", Lr = "Top", zr = "Bottom", _e = "padding", ft = "margin", mr = "Width", Fn = "Height", Te = "px", dt = function(e) {
  return q.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}, ci = function(e) {
  var n = dt(e).position;
  e.style.position = n === "absolute" || n === "fixed" ? n : "relative";
}, rs = function(e, n) {
  for (var t in n)
    t in e || (e[t] = n[t]);
  return e;
}, Rt = function(e, n) {
  var t = n && dt(e)[Tn] !== "matrix(1, 0, 0, 1, 0, 0)" && k.to(e, {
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
}, dn = function(e, n) {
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
  return t ? function(r, i, l) {
    l === void 0 && (l = 1e-3);
    var o;
    if (!i)
      return n(r);
    if (i > 0) {
      for (r -= l, o = 0; o < t.length; o++)
        if (t[o] >= r)
          return t[o];
      return t[o - 1];
    } else
      for (o = t.length, r += l; o--; )
        if (t[o] <= r)
          return t[o];
    return t[0];
  } : function(r, i, l) {
    l === void 0 && (l = 1e-3);
    var o = n(r);
    return !i || Math.abs(o - r) < l || o - r < 0 == i < 0 ? o : n(i < 0 ? r - e : r + e);
  };
}, fi = function(e) {
  return function(n, t) {
    return $n(Os(e))(n, t.direction);
  };
}, qr = function(e, n, t, r) {
  return t.split(",").forEach(function(i) {
    return e(n, i, r);
  });
}, Oe = function(e, n, t, r, i) {
  return e.addEventListener(n, t, {
    passive: !r,
    capture: !!i
  });
}, Ae = function(e, n, t, r) {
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
  if (ot(e)) {
    var t = e.indexOf("="), r = ~t ? +(e.charAt(t - 1) + 1) * parseFloat(e.substr(t + 1)) : 0;
    ~t && (e.indexOf("%") > t && (r *= n / 100), e = e.substr(0, t - 1)), e = r + (e in hn ? hn[e] * n : ~e.indexOf("%") ? parseFloat(e) * n / 100 : parseFloat(e) || 0);
  }
  return e;
}, Zr = function(e, n, t, r, i, l, o, h) {
  var m = i.startColor, C = i.endColor, g = i.fontSize, p = i.indent, u = i.fontWeight, x = ie.createElement("div"), X = er(t) || $t(t, "pinType") === "fixed", I = e.indexOf("scroller") !== -1, ee = X ? se : t.tagName === "IFRAME" ? t.contentDocument.body : t, W = e.indexOf("start") !== -1, _ = W ? m : C, N = "border-color:" + _ + ";font-size:" + g + ";color:" + _ + ";font-weight:" + u + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return N += "position:" + ((I || h) && X ? "fixed;" : "absolute;"), (I || h || !X) && (N += (r === Se ? In : Yn) + ":" + (l + parseFloat(p)) + "px;"), o && (N += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), x._isStart = W, x.setAttribute("class", "gsap-marker-" + e + (n ? " marker-" + n : "")), x.style.cssText = N, x.innerText = n || n === 0 ? e + "-" + n : e, ee.children[0] ? ee.insertBefore(x, ee.children[0]) : ee.appendChild(x), x._offset = x["offset" + r.op.d2], on(x, 0, r, W), x;
}, on = function(e, n, t, r) {
  var i = {
    display: "block"
  }, l = t[r ? "os2" : "p2"], o = t[r ? "p2" : "os2"];
  e._isFlipped = r, i[t.a + "Percent"] = r ? -100 : 0, i[t.a] = r ? "1px" : 0, i["border" + l + mr] = 1, i["border" + o + mr] = 0, i[t.p] = n + "px", k.set(e, i);
}, G = [], Mn = {}, Fr, ss = function() {
  return Be() - ht > 34 && (Fr || (Fr = requestAnimationFrame(Mt)));
}, lr = function() {
  (!qe || !qe.isPressed || qe.startX > se.clientWidth) && (K.cache++, qe ? Fr || (Fr = requestAnimationFrame(Mt)) : Mt(), ht || rr("scrollStart"), ht = Be());
}, yn = function() {
  Ns = q.innerWidth, Cs = q.innerHeight;
}, Sr = function(e) {
  K.cache++, (e === !0 || !We && !Es && !ie.fullscreenElement && !ie.webkitFullscreenElement && (!Sn || Ns !== q.innerWidth || Math.abs(q.innerHeight - Cs) > q.innerHeight * 0.25)) && fn.restart(!0);
}, tr = {}, di = [], Ds = function s() {
  return Ae(V, "scrollEnd", s) || Kt(!0);
}, rr = function(e) {
  return tr[e] && tr[e].map(function(n) {
    return n();
  }) || di;
}, it = [], Ls = function(e) {
  for (var n = 0; n < it.length; n += 5)
    (!e || it[n + 4] && it[n + 4].query === e) && (it[n].style.cssText = it[n + 1], it[n].getBBox && it[n].setAttribute("transform", it[n + 2] || ""), it[n + 3].uncache = 1);
}, zs = function() {
  return K.forEach(function(e) {
    return Ue(e) && ++e.cacheID && (e.rec = e());
  });
}, Hn = function(e, n) {
  var t;
  for (Ke = 0; Ke < G.length; Ke++)
    t = G[Ke], t && (!n || t._ctx === n) && (e ? t.kill(1) : t.revert(!0, !0));
  Ar = !0, n && Ls(n), n || rr("revert");
}, Is = function(e, n) {
  K.cache++, (n || !Je) && K.forEach(function(t) {
    return Ue(t) && t.cacheID++ && (t.rec = 0);
  }), ot(e) && (q.history.scrollRestoration = Ln = e);
}, Je, Qt = 0, is, hi = function() {
  if (is !== Qt) {
    var e = is = Qt;
    requestAnimationFrame(function() {
      return e === Qt && Kt(!0);
    });
  }
}, Ys = function() {
  se.appendChild(pr), zn = !qe && pr.offsetHeight || q.innerHeight, se.removeChild(pr);
}, os = function(e) {
  return Yr(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n) {
    return n.style.display = e ? "none" : "block";
  });
}, Kt = function(e, n) {
  if (at = ie.documentElement, se = ie.body, Dn = [q, ie, at, se], ht && !e && !Ar) {
    Oe(V, "scrollEnd", Ds);
    return;
  }
  Ys(), Je = V.isRefreshing = !0, Ar || zs();
  var t = rr("refreshInit");
  js && V.sort(), n || Hn(), K.forEach(function(r) {
    Ue(r) && (r.smooth && (r.target.style.scrollBehavior = "auto"), r(0));
  }), G.slice(0).forEach(function(r) {
    return r.refresh();
  }), Ar = !1, G.forEach(function(r) {
    if (r._subPinOffset && r.pin) {
      var i = r.vars.horizontal ? "offsetWidth" : "offsetHeight", l = r.pin[i];
      r.revert(!0, 1), r.adjustPinSpacing(r.pin[i] - l), r.refresh();
    }
  }), Pn = 1, os(!0), G.forEach(function(r) {
    var i = jt(r.scroller, r._dir), l = r.vars.end === "max" || r._endClamp && r.end > i, o = r._startClamp && r.start >= i;
    (l || o) && r.setPositions(o ? i - 1 : r.start, l ? Math.max(o ? i : r.start + 1, i) : r.end, !0);
  }), os(!1), Pn = 0, t.forEach(function(r) {
    return r && r.render && r.render(-1);
  }), K.forEach(function(r) {
    Ue(r) && (r.smooth && requestAnimationFrame(function() {
      return r.target.style.scrollBehavior = "smooth";
    }), r.rec && r(r.rec));
  }), Is(Ln, 1), fn.pause(), Qt++, Je = 2, Mt(2), G.forEach(function(r) {
    return Ue(r.vars.onRefresh) && r.vars.onRefresh(r);
  }), Je = V.isRefreshing = !1, rr("refresh");
}, An = 0, an = 1, Ir, Mt = function(e) {
  if (e === 2 || !Je && !Ar) {
    V.isUpdating = !0, Ir && Ir.update(0);
    var n = G.length, t = Be(), r = t - vn >= 50, i = n && G[0].scroll();
    if (an = An > i ? -1 : 1, Je || (An = i), r && (ht && !pn && t - ht > 200 && (ht = 0, rr("scrollEnd")), Er = vn, vn = t), an < 0) {
      for (Ke = n; Ke-- > 0; )
        G[Ke] && G[Ke].update(0, r);
      an = 1;
    } else
      for (Ke = 0; Ke < n; Ke++)
        G[Ke] && G[Ke].update(0, r);
    V.isUpdating = !1;
  }
  Fr = 0;
}, On = [Ms, As, Yn, In, ft + zr, ft + Or, ft + Lr, ft + Dr, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], ln = On.concat([Jt, Zt, "boxSizing", "max" + mr, "max" + Fn, "position", ft, _e, _e + Lr, _e + Or, _e + zr, _e + Dr]), pi = function(e, n, t) {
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
    for (var i = On.length, l = n.style, o = e.style, h; i--; )
      h = On[i], l[h] = t[h];
    l.position = t.position === "absolute" ? "absolute" : "relative", t.display === "inline" && (l.display = "inline-block"), o[Yn] = o[In] = "auto", l.flexBasis = t.flexBasis || "auto", l.overflow = "visible", l.boxSizing = "border-box", l[Jt] = dn(e, Ze) + Te, l[Zt] = dn(e, Se) + Te, l[_e] = o[ft] = o[As] = o[Ms] = "0", gr(r), o[Jt] = o["max" + mr] = t[Jt], o[Zt] = o["max" + Fn] = t[Zt], o[_e] = t[_e], e.parentNode !== n && (e.parentNode.insertBefore(n, e), n.appendChild(e)), e._gsap.swappedIn = !0;
  }
}, gi = /([A-Z])/g, gr = function(e) {
  if (e) {
    var n = e.t.style, t = e.length, r = 0, i, l;
    for ((e.t._gsap || k.core.getCache(e.t)).uncache = 1; r < t; r += 2)
      l = e[r + 1], i = e[r], l ? n[i] = l : n[i] && n.removeProperty(i.replace(gi, "-$1").toLowerCase());
  }
}, Qr = function(e) {
  for (var n = ln.length, t = e.style, r = [], i = 0; i < n; i++)
    r.push(ln[i], t[ln[i]]);
  return r.t = e, r;
}, mi = function(e, n, t) {
  for (var r = [], i = e.length, l = t ? 8 : 0, o; l < i; l += 2)
    o = e[l], r.push(o, o in n ? n[o] : e[l + 1]);
  return r.t = e.t, r;
}, cn = {
  left: 0,
  top: 0
}, as = function(e, n, t, r, i, l, o, h, m, C, g, p, u, x) {
  Ue(e) && (e = e(h)), ot(e) && e.substr(0, 3) === "max" && (e = p + (e.charAt(4) === "=" ? sn("0" + e.substr(3), t) : 0));
  var X = u ? u.time() : 0, I, ee, W;
  if (u && u.seek(0), isNaN(e) || (e = +e), Tr(e))
    u && (e = k.utils.mapRange(u.scrollTrigger.start, u.scrollTrigger.end, 0, p, e)), o && on(o, t, r, !0);
  else {
    Ue(n) && (n = n(h));
    var _ = (e || "0").split(" "), N, O, E, j;
    W = tt(n, h) || se, N = Rt(W) || {}, (!N || !N.left && !N.top) && dt(W).display === "none" && (j = W.style.display, W.style.display = "block", N = Rt(W), j ? W.style.display = j : W.style.removeProperty("display")), O = sn(_[0], N[r.d]), E = sn(_[1] || "0", t), e = N[r.p] - m[r.p] - C + O + i - E, o && on(o, E, r, t - E < 20 || o._isStart && E > 20), t -= t - E;
  }
  if (x && (h[x] = e || -1e-3, e < 0 && (e = 0)), l) {
    var $ = e + t, Q = l._isStart;
    I = "scroll" + r.d2, on(l, $, r, Q && $ > 20 || !Q && (g ? Math.max(se[I], at[I]) : l.parentNode[I]) <= $ + 1), g && (m = Rt(o), g && (l.style[r.op.p] = m[r.op.p] - r.op.m - l._offset + Te));
  }
  return u && W && (I = Rt(W), u.seek(p), ee = Rt(W), u._caScrollDist = I[r.p] - ee[r.p], e = e / u._caScrollDist * p), u && u.seek(X), u ? e : Math.round(e);
}, xi = /(webkit|moz|length|cssText|inset)/i, ls = function(e, n, t, r) {
  if (e.parentNode !== n) {
    var i = e.style, l, o;
    if (n === se) {
      e._stOrig = i.cssText, o = dt(e);
      for (l in o)
        !+l && !xi.test(l) && o[l] && typeof i[l] == "string" && l !== "0" && (i[l] = o[l]);
      i.top = t, i.left = r;
    } else
      i.cssText = e._stOrig;
    k.core.getCache(e).uncache = 1, n.appendChild(e);
  }
}, Fs = function(e, n, t) {
  var r = n, i = r;
  return function(l) {
    var o = Math.round(e());
    return o !== r && o !== i && Math.abs(o - r) > 3 && Math.abs(o - i) > 3 && (l = o, t && t()), i = r, r = Math.round(l), r;
  };
}, en = function(e, n, t) {
  var r = {};
  r[n.p] = "+=" + t, k.set(e, r);
}, cs = function(e, n) {
  var t = Ht(e, n), r = "_scroll" + n.p2, i = function l(o, h, m, C, g) {
    var p = l.tween, u = h.onComplete, x = {};
    m = m || t();
    var X = Fs(t, m, function() {
      p.kill(), l.tween = 0;
    });
    return g = C && g || 0, C = C || o - m, p && p.kill(), h[r] = o, h.inherit = !1, h.modifiers = x, x[r] = function() {
      return X(m + C * p.ratio + g * p.ratio * p.ratio);
    }, h.onUpdate = function() {
      K.cache++, l.tween && Mt();
    }, h.onComplete = function() {
      l.tween = 0, u && u.call(p);
    }, p = l.tween = k.to(e, h), p;
  };
  return e[r] = t, t.wheelHandler = function() {
    return i.tween && i.tween.kill() && (i.tween = 0);
  }, Oe(e, "wheel", t.wheelHandler), V.isTouch && Oe(e, "touchmove", t.wheelHandler), i;
}, V = /* @__PURE__ */ function() {
  function s(n, t) {
    cr || s.register(k) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), Rn(this), this.init(n, t);
  }
  var e = s.prototype;
  return e.init = function(t, r) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Cr) {
      this.update = this.refresh = this.kill = kt;
      return;
    }
    t = rs(ot(t) || Tr(t) || t.nodeType ? {
      trigger: t
    } : t, Jr);
    var i = t, l = i.onUpdate, o = i.toggleClass, h = i.id, m = i.onToggle, C = i.onRefresh, g = i.scrub, p = i.trigger, u = i.pin, x = i.pinSpacing, X = i.invalidateOnRefresh, I = i.anticipatePin, ee = i.onScrubComplete, W = i.onSnapComplete, _ = i.once, N = i.snap, O = i.pinReparent, E = i.pinSpacer, j = i.containerAnimation, $ = i.fastScrollEnd, Q = i.preventOverlaps, b = t.horizontal || t.containerAnimation && t.horizontal !== !1 ? Ze : Se, oe = !g && g !== 0, S = tt(t.scroller || q), je = k.core.getCache(S), L = er(S), z = ("pinType" in t ? t.pinType : $t(S, "pinType") || L && "fixed") === "fixed", A = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack], v = oe && t.toggleActions.split(" "), R = "markers" in t ? t.markers : Jr.markers, y = L ? 0 : parseFloat(dt(S)["border" + b.p2 + mr]) || 0, c = this, d = t.onRefreshInit && function() {
      return t.onRefreshInit(c);
    }, T = ai(S, L, b), B = li(S, L), U = 0, ue = 0, ae = 0, P = Ht(S, b), ne, ce, Qe, Ee, Ce, J, he, Ye, Fe, f, Re, et, nt, ge, Ct, At, Xt, Pe, Ot, xe, pt, ct, Nt, xr, be, $r, Tt, nr, sr, Dt, Wt, Z, Bt, gt, mt, xt, Ut, ir, St;
    if (c._startClamp = c._endClamp = !1, c._dir = b, I *= 45, c.scroller = S, c.scroll = j ? j.time.bind(j) : P, Ee = P(), c.vars = t, r = r || t.animation, "refreshPriority" in t && (js = 1, t.refreshPriority === -9999 && (Ir = c)), je.tweenScroll = je.tweenScroll || {
      top: cs(S, Se),
      left: cs(S, Ze)
    }, c.tweenTo = ne = je.tweenScroll[b.p], c.scrubDuration = function(w) {
      Bt = Tr(w) && w, Bt ? Z ? Z.duration(w) : Z = k.to(r, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: Bt,
        paused: !0,
        onComplete: function() {
          return ee && ee(c);
        }
      }) : (Z && Z.progress(1).kill(), Z = 0);
    }, r && (r.vars.lazy = !1, r._initted && !c.isReverted || r.vars.immediateRender !== !1 && t.immediateRender !== !1 && r.duration() && r.render(0, !0, !0), c.animation = r.pause(), r.scrollTrigger = c, c.scrubDuration(g), Dt = 0, h || (h = r.vars.id)), N && ((!qt(N) || N.push) && (N = {
      snapTo: N
    }), "scrollBehavior" in se.style && k.set(L ? [se, at] : S, {
      scrollBehavior: "auto"
    }), K.forEach(function(w) {
      return Ue(w) && w.target === (L ? ie.scrollingElement || at : S) && (w.smooth = !1);
    }), Qe = Ue(N.snapTo) ? N.snapTo : N.snapTo === "labels" ? ui(r) : N.snapTo === "labelsDirectional" ? fi(r) : N.directional !== !1 ? function(w, Y) {
      return $n(N.snapTo)(w, Be() - ue < 500 ? 0 : Y.direction);
    } : k.utils.snap(N.snapTo), gt = N.duration || {
      min: 0.1,
      max: 2
    }, gt = qt(gt) ? Mr(gt.min, gt.max) : Mr(gt, gt), mt = k.delayedCall(N.delay || Bt / 2 || 0.1, function() {
      var w = P(), Y = Be() - ue < 500, M = ne.tween;
      if ((Y || Math.abs(c.getVelocity()) < 10) && !M && !pn && U !== w) {
        var F = (w - J) / ge, Me = r && !oe ? r.totalProgress() : F, te = Y ? 0 : (Me - Wt) / (Be() - Er) * 1e3 || 0, ve = k.utils.clamp(-F, 1 - F, ar(te / 2) * te / 0.185), $e = F + (N.inertia === !1 ? 0 : ve), me, fe, le = N, vt = le.onStart, pe = le.onInterrupt, st = le.onComplete;
        if (me = Qe($e, c), Tr(me) || (me = $e), fe = Math.max(0, Math.round(J + me * ge)), w <= he && w >= J && fe !== w) {
          if (M && !M._initted && M.data <= ar(fe - w))
            return;
          N.inertia === !1 && (ve = me - F), ne(fe, {
            duration: gt(ar(Math.max(ar($e - Me), ar(me - Me)) * 0.185 / te / 0.05 || 0)),
            ease: N.ease || "power3",
            data: ar(fe - w),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return mt.restart(!0) && pe && or(c, pe);
            },
            onComplete: function() {
              c.update(), U = P(), r && !oe && (Z ? Z.resetTo("totalProgress", me, r._tTime / r._tDur) : r.progress(me)), Dt = Wt = r && !oe ? r.totalProgress() : c.progress, W && W(c), st && or(c, st);
            }
          }, w, ve * ge, fe - w - ve * ge), vt && or(c, vt, ne.tween);
        }
      } else c.isActive && U !== w && mt.restart(!0);
    }).pause()), h && (Mn[h] = c), p = c.trigger = tt(p || u !== !0 && u), St = p && p._gsap && p._gsap.stRevert, St && (St = St(c)), u = u === !0 ? p : tt(u), ot(o) && (o = {
      targets: p,
      className: o
    }), u && (x === !1 || x === ft || (x = !x && u.parentNode && u.parentNode.style && dt(u.parentNode).display === "flex" ? !1 : _e), c.pin = u, ce = k.core.getCache(u), ce.spacer ? Ct = ce.pinState : (E && (E = tt(E), E && !E.nodeType && (E = E.current || E.nativeElement), ce.spacerIsNative = !!E, E && (ce.spacerState = Qr(E))), ce.spacer = Pe = E || ie.createElement("div"), Pe.classList.add("pin-spacer"), h && Pe.classList.add("pin-spacer-" + h), ce.pinState = Ct = Qr(u)), t.force3D !== !1 && k.set(u, {
      force3D: !0
    }), c.spacer = Pe = ce.spacer, sr = dt(u), xr = sr[x + b.os2], xe = k.getProperty(u), pt = k.quickSetter(u, b.a, Te), wn(u, Pe, sr), Xt = Qr(u)), R) {
      et = qt(R) ? rs(R, ns) : ns, f = Zr("scroller-start", h, S, b, et, 0), Re = Zr("scroller-end", h, S, b, et, 0, f), Ot = f["offset" + b.op.d2];
      var vr = tt($t(S, "content") || S);
      Ye = this.markerStart = Zr("start", h, vr, b, et, Ot, 0, j), Fe = this.markerEnd = Zr("end", h, vr, b, et, Ot, 0, j), j && (ir = k.quickSetter([Ye, Fe], b.a, Te)), !z && !(Et.length && $t(S, "fixedMarkers") === !0) && (ci(L ? se : S), k.set([f, Re], {
        force3D: !0
      }), $r = k.quickSetter(f, b.a, Te), nr = k.quickSetter(Re, b.a, Te));
    }
    if (j) {
      var H = j.vars.onUpdate, D = j.vars.onUpdateParams;
      j.eventCallback("onUpdate", function() {
        c.update(0, 0, 1), H && H.apply(j, D || []);
      });
    }
    if (c.previous = function() {
      return G[G.indexOf(c) - 1];
    }, c.next = function() {
      return G[G.indexOf(c) + 1];
    }, c.revert = function(w, Y) {
      if (!Y)
        return c.kill(!0);
      var M = w !== !1 || !c.enabled, F = We;
      M !== c.isReverted && (M && (xt = Math.max(P(), c.scroll.rec || 0), ae = c.progress, Ut = r && r.progress()), Ye && [Ye, Fe, f, Re].forEach(function(Me) {
        return Me.style.display = M ? "none" : "block";
      }), M && (We = c, c.update(M)), u && (!O || !c.isActive) && (M ? pi(u, Pe, Ct) : wn(u, Pe, dt(u), be)), M || c.update(M), We = F, c.isReverted = M);
    }, c.refresh = function(w, Y, M, F) {
      if (!((We || !c.enabled) && !Y)) {
        if (u && w && ht) {
          Oe(s, "scrollEnd", Ds);
          return;
        }
        !Je && d && d(c), We = c, ne.tween && !M && (ne.tween.kill(), ne.tween = 0), Z && Z.pause(), X && r && (r.revert({
          kill: !1
        }).invalidate(), r.getChildren ? r.getChildren(!0, !0, !1).forEach(function(Lt) {
          return Lt.vars.immediateRender && Lt.render(0, !0, !0);
        }) : r.vars.immediateRender && r.render(0, !0, !0)), c.isReverted || c.revert(!0, !0), c._subPinOffset = !1;
        var Me = T(), te = B(), ve = j ? j.duration() : jt(S, b), $e = ge <= 0.01 || !ge, me = 0, fe = F || 0, le = qt(M) ? M.end : t.end, vt = t.endTrigger || p, pe = qt(M) ? M.start : t.start || (t.start === 0 || !p ? 0 : u ? "0 0" : "0 100%"), st = c.pinnedContainer = t.pinnedContainer && tt(t.pinnedContainer, c), wt = p && Math.max(0, G.indexOf(c)) || 0, Le = wt, ze, He, Gt, Hr, Xe, Ne, bt, gn, Wn, yr, _t, wr, Xr;
        for (R && qt(M) && (wr = k.getProperty(f, b.p), Xr = k.getProperty(Re, b.p)); Le-- > 0; )
          Ne = G[Le], Ne.end || Ne.refresh(0, 1) || (We = c), bt = Ne.pin, bt && (bt === p || bt === u || bt === st) && !Ne.isReverted && (yr || (yr = []), yr.unshift(Ne), Ne.revert(!0, !0)), Ne !== G[Le] && (wt--, Le--);
        for (Ue(pe) && (pe = pe(c)), pe = Zn(pe, "start", c), J = as(pe, p, Me, b, P(), Ye, f, c, te, y, z, ve, j, c._startClamp && "_startClamp") || (u ? -1e-3 : 0), Ue(le) && (le = le(c)), ot(le) && !le.indexOf("+=") && (~le.indexOf(" ") ? le = (ot(pe) ? pe.split(" ")[0] : "") + le : (me = sn(le.substr(2), Me), le = ot(pe) ? pe : (j ? k.utils.mapRange(0, j.duration(), j.scrollTrigger.start, j.scrollTrigger.end, J) : J) + me, vt = p)), le = Zn(le, "end", c), he = Math.max(J, as(le || (vt ? "100% 0" : ve), vt, Me, b, P() + me, Fe, Re, c, te, y, z, ve, j, c._endClamp && "_endClamp")) || -1e-3, me = 0, Le = wt; Le--; )
          Ne = G[Le] || {}, bt = Ne.pin, bt && Ne.start - Ne._pinPush <= J && !j && Ne.end > 0 && (ze = Ne.end - (c._startClamp ? Math.max(0, Ne.start) : Ne.start), (bt === p && Ne.start - Ne._pinPush < J || bt === st) && isNaN(pe) && (me += ze * (1 - Ne.progress)), bt === u && (fe += ze));
        if (J += me, he += me, c._startClamp && (c._startClamp += me), c._endClamp && !Je && (c._endClamp = he || -1e-3, he = Math.min(he, jt(S, b))), ge = he - J || (J -= 0.01) && 1e-3, $e && (ae = k.utils.clamp(0, 1, k.utils.normalize(J, he, xt))), c._pinPush = fe, Ye && me && (ze = {}, ze[b.a] = "+=" + me, st && (ze[b.p] = "-=" + P()), k.set([Ye, Fe], ze)), u && !(Pn && c.end >= jt(S, b)))
          ze = dt(u), Hr = b === Se, Gt = P(), ct = parseFloat(xe(b.a)) + fe, !ve && he > 1 && (_t = (L ? ie.scrollingElement || at : S).style, _t = {
            style: _t,
            value: _t["overflow" + b.a.toUpperCase()]
          }, L && dt(se)["overflow" + b.a.toUpperCase()] !== "scroll" && (_t.style["overflow" + b.a.toUpperCase()] = "scroll")), wn(u, Pe, ze), Xt = Qr(u), He = Rt(u, !0), gn = z && Ht(S, Hr ? Ze : Se)(), x ? (be = [x + b.os2, ge + fe + Te], be.t = Pe, Le = x === _e ? dn(u, b) + ge + fe : 0, Le && (be.push(b.d, Le + Te), Pe.style.flexBasis !== "auto" && (Pe.style.flexBasis = Le + Te)), gr(be), st && G.forEach(function(Lt) {
            Lt.pin === st && Lt.vars.pinSpacing !== !1 && (Lt._subPinOffset = !0);
          }), z && P(xt)) : (Le = dn(u, b), Le && Pe.style.flexBasis !== "auto" && (Pe.style.flexBasis = Le + Te)), z && (Xe = {
            top: He.top + (Hr ? Gt - J : gn) + Te,
            left: He.left + (Hr ? gn : Gt - J) + Te,
            boxSizing: "border-box",
            position: "fixed"
          }, Xe[Jt] = Xe["max" + mr] = Math.ceil(He.width) + Te, Xe[Zt] = Xe["max" + Fn] = Math.ceil(He.height) + Te, Xe[ft] = Xe[ft + Lr] = Xe[ft + Or] = Xe[ft + zr] = Xe[ft + Dr] = "0", Xe[_e] = ze[_e], Xe[_e + Lr] = ze[_e + Lr], Xe[_e + Or] = ze[_e + Or], Xe[_e + zr] = ze[_e + zr], Xe[_e + Dr] = ze[_e + Dr], At = mi(Ct, Xe, O), Je && P(0)), r ? (Wn = r._initted, mn(1), r.render(r.duration(), !0, !0), Nt = xe(b.a) - ct + ge + fe, Tt = Math.abs(ge - Nt) > 1, z && Tt && At.splice(At.length - 2, 2), r.render(0, !0, !0), Wn || r.invalidate(!0), r.parent || r.totalTime(r.totalTime()), mn(0)) : Nt = ge, _t && (_t.value ? _t.style["overflow" + b.a.toUpperCase()] = _t.value : _t.style.removeProperty("overflow-" + b.a));
        else if (p && P() && !j)
          for (He = p.parentNode; He && He !== se; )
            He._pinOffset && (J -= He._pinOffset, he -= He._pinOffset), He = He.parentNode;
        yr && yr.forEach(function(Lt) {
          return Lt.revert(!1, !0);
        }), c.start = J, c.end = he, Ee = Ce = Je ? xt : P(), !j && !Je && (Ee < xt && P(xt), c.scroll.rec = 0), c.revert(!1, !0), ue = Be(), mt && (U = -1, mt.restart(!0)), We = 0, r && oe && (r._initted || Ut) && r.progress() !== Ut && r.progress(Ut || 0, !0).render(r.time(), !0, !0), ($e || ae !== c.progress || j || X || r && !r._initted) && (r && !oe && (r._initted || ae || r.vars.immediateRender !== !1) && r.totalProgress(j && J < -1e-3 && !ae ? k.utils.normalize(J, he, 0) : ae, !0), c.progress = $e || (Ee - J) / ge === ae ? 0 : ae), u && x && (Pe._pinOffset = Math.round(c.progress * Nt)), Z && Z.invalidate(), isNaN(wr) || (wr -= k.getProperty(f, b.p), Xr -= k.getProperty(Re, b.p), en(f, b, wr), en(Ye, b, wr - (F || 0)), en(Re, b, Xr), en(Fe, b, Xr - (F || 0))), $e && !Je && c.update(), C && !Je && !nt && (nt = !0, C(c), nt = !1);
      }
    }, c.getVelocity = function() {
      return (P() - Ce) / (Be() - Er) * 1e3 || 0;
    }, c.endAnimation = function() {
      jr(c.callbackAnimation), r && (Z ? Z.progress(1) : r.paused() ? oe || jr(r, c.direction < 0, 1) : jr(r, r.reversed()));
    }, c.labelToScroll = function(w) {
      return r && r.labels && (J || c.refresh() || J) + r.labels[w] / r.duration() * ge || 0;
    }, c.getTrailing = function(w) {
      var Y = G.indexOf(c), M = c.direction > 0 ? G.slice(0, Y).reverse() : G.slice(Y + 1);
      return (ot(w) ? M.filter(function(F) {
        return F.vars.preventOverlaps === w;
      }) : M).filter(function(F) {
        return c.direction > 0 ? F.end <= J : F.start >= he;
      });
    }, c.update = function(w, Y, M) {
      if (!(j && !M && !w)) {
        var F = Je === !0 ? xt : c.scroll(), Me = w ? 0 : (F - J) / ge, te = Me < 0 ? 0 : Me > 1 ? 1 : Me || 0, ve = c.progress, $e, me, fe, le, vt, pe, st, wt;
        if (Y && (Ce = Ee, Ee = j ? P() : F, N && (Wt = Dt, Dt = r && !oe ? r.totalProgress() : te)), I && u && !We && !Gr && ht && (!te && J < F + (F - Ce) / (Be() - Er) * I ? te = 1e-4 : te === 1 && he > F + (F - Ce) / (Be() - Er) * I && (te = 0.9999)), te !== ve && c.enabled) {
          if ($e = c.isActive = !!te && te < 1, me = !!ve && ve < 1, pe = $e !== me, vt = pe || !!te != !!ve, c.direction = te > ve ? 1 : -1, c.progress = te, vt && !We && (fe = te && !ve ? 0 : te === 1 ? 1 : ve === 1 ? 2 : 3, oe && (le = !pe && v[fe + 1] !== "none" && v[fe + 1] || v[fe], wt = r && (le === "complete" || le === "reset" || le in r))), Q && (pe || wt) && (wt || g || !r) && (Ue(Q) ? Q(c) : c.getTrailing(Q).forEach(function(Gt) {
            return Gt.endAnimation();
          })), oe || (Z && !We && !Gr ? (Z._dp._time - Z._start !== Z._time && Z.render(Z._dp._time - Z._start), Z.resetTo ? Z.resetTo("totalProgress", te, r._tTime / r._tDur) : (Z.vars.totalProgress = te, Z.invalidate().restart())) : r && r.totalProgress(te, !!(We && (ue || w)))), u) {
            if (w && x && (Pe.style[x + b.os2] = xr), !z)
              pt(Nr(ct + Nt * te));
            else if (vt) {
              if (st = !w && te > ve && he + 1 > F && F + 1 >= jt(S, b), O)
                if (!w && ($e || st)) {
                  var Le = Rt(u, !0), ze = F - J;
                  ls(u, se, Le.top + (b === Se ? ze : 0) + Te, Le.left + (b === Se ? 0 : ze) + Te);
                } else
                  ls(u, Pe);
              gr($e || st ? At : Xt), Tt && te < 1 && $e || pt(ct + (te === 1 && !st ? Nt : 0));
            }
          }
          N && !ne.tween && !We && !Gr && mt.restart(!0), o && (pe || _ && te && (te < 1 || !xn)) && Yr(o.targets).forEach(function(Gt) {
            return Gt.classList[$e || _ ? "add" : "remove"](o.className);
          }), l && !oe && !w && l(c), vt && !We ? (oe && (wt && (le === "complete" ? r.pause().totalProgress(1) : le === "reset" ? r.restart(!0).pause() : le === "restart" ? r.restart(!0) : r[le]()), l && l(c)), (pe || !xn) && (m && pe && or(c, m), A[fe] && or(c, A[fe]), _ && (te === 1 ? c.kill(!1, 1) : A[fe] = 0), pe || (fe = te === 1 ? 1 : 3, A[fe] && or(c, A[fe]))), $ && !$e && Math.abs(c.getVelocity()) > (Tr($) ? $ : 2500) && (jr(c.callbackAnimation), Z ? Z.progress(1) : jr(r, le === "reverse" ? 1 : !te, 1))) : oe && l && !We && l(c);
        }
        if (nr) {
          var He = j ? F / j.duration() * (j._caScrollDist || 0) : F;
          $r(He + (f._isFlipped ? 1 : 0)), nr(He);
        }
        ir && ir(-F / j.duration() * (j._caScrollDist || 0));
      }
    }, c.enable = function(w, Y) {
      c.enabled || (c.enabled = !0, Oe(S, "resize", Sr), L || Oe(S, "scroll", lr), d && Oe(s, "refreshInit", d), w !== !1 && (c.progress = ae = 0, Ee = Ce = U = P()), Y !== !1 && c.refresh());
    }, c.getTween = function(w) {
      return w && ne ? ne.tween : Z;
    }, c.setPositions = function(w, Y, M, F) {
      if (j) {
        var Me = j.scrollTrigger, te = j.duration(), ve = Me.end - Me.start;
        w = Me.start + ve * w / te, Y = Me.start + ve * Y / te;
      }
      c.refresh(!1, !1, {
        start: Qn(w, M && !!c._startClamp),
        end: Qn(Y, M && !!c._endClamp)
      }, F), c.update();
    }, c.adjustPinSpacing = function(w) {
      if (be && w) {
        var Y = be.indexOf(b.d) + 1;
        be[Y] = parseFloat(be[Y]) + w + Te, be[1] = parseFloat(be[1]) + w + Te, gr(be);
      }
    }, c.disable = function(w, Y) {
      if (w !== !1 && c.revert(!0, !0), c.enabled && (c.enabled = c.isActive = !1, Y || Z && Z.pause(), xt = 0, ce && (ce.uncache = 1), d && Ae(s, "refreshInit", d), mt && (mt.pause(), ne.tween && ne.tween.kill() && (ne.tween = 0)), !L)) {
        for (var M = G.length; M--; )
          if (G[M].scroller === S && G[M] !== c)
            return;
        Ae(S, "resize", Sr), L || Ae(S, "scroll", lr);
      }
    }, c.kill = function(w, Y) {
      c.disable(w, Y), Z && !Y && Z.kill(), h && delete Mn[h];
      var M = G.indexOf(c);
      M >= 0 && G.splice(M, 1), M === Ke && an > 0 && Ke--, M = 0, G.forEach(function(F) {
        return F.scroller === c.scroller && (M = 1);
      }), M || Je || (c.scroll.rec = 0), r && (r.scrollTrigger = null, w && r.revert({
        kill: !1
      }), Y || r.kill()), Ye && [Ye, Fe, f, Re].forEach(function(F) {
        return F.parentNode && F.parentNode.removeChild(F);
      }), Ir === c && (Ir = 0), u && (ce && (ce.uncache = 1), M = 0, G.forEach(function(F) {
        return F.pin === u && M++;
      }), M || (ce.spacer = 0)), t.onKill && t.onKill(c);
    }, G.push(c), c.enable(!1, !1), St && St(c), r && r.add && !ge) {
      var re = c.update;
      c.update = function() {
        c.update = re, K.cache++, J || he || c.refresh();
      }, k.delayedCall(0.01, c.update), ge = 0.01, J = he = 0;
    } else
      c.refresh();
    u && hi();
  }, s.register = function(t) {
    return cr || (k = t || Ss(), Ts() && window.document && s.enable(), cr = Cr), cr;
  }, s.defaults = function(t) {
    if (t)
      for (var r in t)
        Jr[r] = t[r];
    return Jr;
  }, s.disable = function(t, r) {
    Cr = 0, G.forEach(function(l) {
      return l[r ? "kill" : "disable"](t);
    }), Ae(q, "wheel", lr), Ae(ie, "scroll", lr), clearInterval(Ur), Ae(ie, "touchcancel", kt), Ae(se, "touchstart", kt), qr(Ae, ie, "pointerdown,touchstart,mousedown", es), qr(Ae, ie, "pointerup,touchend,mouseup", ts), fn.kill(), Vr(Ae);
    for (var i = 0; i < K.length; i += 3)
      Kr(Ae, K[i], K[i + 1]), Kr(Ae, K[i], K[i + 2]);
  }, s.enable = function() {
    if (q = window, ie = document, at = ie.documentElement, se = ie.body, k) {
      if (Yr = k.utils.toArray, Mr = k.utils.clamp, Rn = k.core.context || kt, mn = k.core.suppressOverwrites || kt, Ln = q.history.scrollRestoration || "auto", An = q.pageYOffset || 0, k.core.globals("ScrollTrigger", s), se) {
        Cr = 1, pr = document.createElement("div"), pr.style.height = "100vh", pr.style.position = "absolute", Ys(), oi(), we.register(k), s.isTouch = we.isTouch, zt = we.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Sn = we.isTouch === 1, Oe(q, "wheel", lr), Dn = [q, ie, at, se], k.matchMedia ? (s.matchMedia = function(C) {
          var g = k.matchMedia(), p;
          for (p in C)
            g.add(p, C[p]);
          return g;
        }, k.addEventListener("matchMediaInit", function() {
          zs(), Hn();
        }), k.addEventListener("matchMediaRevert", function() {
          return Ls();
        }), k.addEventListener("matchMedia", function() {
          Kt(0, 1), rr("matchMedia");
        }), k.matchMedia().add("(orientation: portrait)", function() {
          return yn(), yn;
        })) : console.warn("Requires GSAP 3.11.0 or later"), yn(), Oe(ie, "scroll", lr);
        var t = se.hasAttribute("style"), r = se.style, i = r.borderTopStyle, l = k.core.Animation.prototype, o, h;
        for (l.revert || Object.defineProperty(l, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), r.borderTopStyle = "solid", o = Rt(se), Se.m = Math.round(o.top + Se.sc()) || 0, Ze.m = Math.round(o.left + Ze.sc()) || 0, i ? r.borderTopStyle = i : r.removeProperty("border-top-style"), t || (se.setAttribute("style", ""), se.removeAttribute("style")), Ur = setInterval(ss, 250), k.delayedCall(0.5, function() {
          return Gr = 0;
        }), Oe(ie, "touchcancel", kt), Oe(se, "touchstart", kt), qr(Oe, ie, "pointerdown,touchstart,mousedown", es), qr(Oe, ie, "pointerup,touchend,mouseup", ts), Tn = k.utils.checkPrefix("transform"), ln.push(Tn), cr = Be(), fn = k.delayedCall(0.2, Kt).pause(), ur = [ie, "visibilitychange", function() {
          var C = q.innerWidth, g = q.innerHeight;
          ie.hidden ? (Kn = C, Jn = g) : (Kn !== C || Jn !== g) && Sr();
        }, ie, "DOMContentLoaded", Kt, q, "load", Kt, q, "resize", Sr], Vr(Oe), G.forEach(function(C) {
          return C.enable(0, 1);
        }), h = 0; h < K.length; h += 3)
          Kr(Ae, K[h], K[h + 1]), Kr(Ae, K[h], K[h + 2]);
      } else if (ie) {
        var m = function C() {
          s.enable(), ie.removeEventListener("DOMContentLoaded", C);
        };
        ie.addEventListener("DOMContentLoaded", m);
      }
    }
  }, s.config = function(t) {
    "limitCallbacks" in t && (xn = !!t.limitCallbacks);
    var r = t.syncInterval;
    r && clearInterval(Ur) || (Ur = r) && setInterval(ss, r), "ignoreMobileResize" in t && (Sn = s.isTouch === 1 && t.ignoreMobileResize), "autoRefreshEvents" in t && (Vr(Ae) || Vr(Oe, t.autoRefreshEvents || "none"), Es = (t.autoRefreshEvents + "").indexOf("resize") === -1);
  }, s.scrollerProxy = function(t, r) {
    var i = tt(t), l = K.indexOf(i), o = er(i);
    ~l && K.splice(l, o ? 6 : 2), r && (o ? Et.unshift(q, r, se, r, at, r) : Et.unshift(i, r));
  }, s.clearMatchMedia = function(t) {
    G.forEach(function(r) {
      return r._ctx && r._ctx.query === t && r._ctx.kill(!0, !0);
    });
  }, s.isInViewport = function(t, r, i) {
    var l = (ot(t) ? tt(t) : t).getBoundingClientRect(), o = l[i ? Jt : Zt] * r || 0;
    return i ? l.right - o > 0 && l.left + o < q.innerWidth : l.bottom - o > 0 && l.top + o < q.innerHeight;
  }, s.positionInViewport = function(t, r, i) {
    ot(t) && (t = tt(t));
    var l = t.getBoundingClientRect(), o = l[i ? Jt : Zt], h = r == null ? o / 2 : r in hn ? hn[r] * o : ~r.indexOf("%") ? parseFloat(r) * o / 100 : parseFloat(r) || 0;
    return i ? (l.left + h) / q.innerWidth : (l.top + h) / q.innerHeight;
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
      var n = it.indexOf(e);
      n >= 0 && it.splice(n, 5), it.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), k.core.getCache(e), Rn());
    }
  }) : it;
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
  return jt(s, e ? Ze : Se);
};
V.getScrollFunc = function(s, e) {
  return Ht(tt(s), e ? Ze : Se);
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
  return !!ht;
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
  var n = [], t = {}, r = e.interval || 0.016, i = e.batchMax || 1e9, l = function(m, C) {
    var g = [], p = [], u = k.delayedCall(r, function() {
      C(g, p), g = [], p = [];
    }).pause();
    return function(x) {
      g.length || u.restart(!0), g.push(x.trigger), p.push(x), i <= g.length && u.progress(1);
    };
  }, o;
  for (o in e)
    t[o] = o.substr(0, 2) === "on" && Ue(e[o]) && o !== "onRefreshInit" ? l(o, e[o]) : e[o];
  return Ue(i) && (i = i(), Oe(V, "refresh", function() {
    return i = e.batchMax();
  })), Yr(s).forEach(function(h) {
    var m = {};
    for (o in t)
      m[o] = t[o];
    m.trigger = h, n.push(V.create(m));
  }), n;
};
var us = function(e, n, t, r) {
  return n > r ? e(r) : n < 0 && e(0), t > r ? (r - n) / (t - n) : t < 0 ? n / (n - t) : 1;
}, bn = function s(e, n) {
  n === !0 ? e.style.removeProperty("touch-action") : e.style.touchAction = n === !0 ? "auto" : n ? "pan-" + n + (we.isTouch ? " pinch-zoom" : "") : "none", e === at && s(se, n);
}, tn = {
  auto: 1,
  scroll: 1
}, vi = function(e) {
  var n = e.event, t = e.target, r = e.axis, i = (n.changedTouches ? n.changedTouches[0] : n).target, l = i._gsap || k.core.getCache(i), o = Be(), h;
  if (!l._isScrollT || o - l._isScrollT > 2e3) {
    for (; i && i !== se && (i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth || !(tn[(h = dt(i)).overflowY] || tn[h.overflowX])); )
      i = i.parentNode;
    l._isScroll = i && i !== t && !er(i) && (tn[(h = dt(i)).overflowY] || tn[h.overflowX]), l._isScrollT = o;
  }
  (l._isScroll || r === "x") && (n.stopPropagation(), n._gsapAllow = !0);
}, $s = function(e, n, t, r) {
  return we.create({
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
      return t && Oe(ie, we.eventTypes[0], ds, !1, !0);
    },
    onDisable: function() {
      return Ae(ie, we.eventTypes[0], ds, !0);
    }
  });
}, yi = /(input|label|select|textarea)/i, fs, ds = function(e) {
  var n = yi.test(e.target.tagName);
  (n || fs) && (e._gsapAllow = !0, fs = n);
}, wi = function(e) {
  qt(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
  var n = e, t = n.normalizeScrollX, r = n.momentum, i = n.allowNestedScroll, l = n.onRelease, o, h, m = tt(e.target) || at, C = k.core.globals().ScrollSmoother, g = C && C.get(), p = zt && (e.content && tt(e.content) || g && e.content !== !1 && !g.smooth() && g.content()), u = Ht(m, Se), x = Ht(m, Ze), X = 1, I = (we.isTouch && q.visualViewport ? q.visualViewport.scale * q.visualViewport.width : q.outerWidth) / q.innerWidth, ee = 0, W = Ue(r) ? function() {
    return r(o);
  } : function() {
    return r || 2.8;
  }, _, N, O = $s(m, e.type, !0, i), E = function() {
    return N = !1;
  }, j = kt, $ = kt, Q = function() {
    h = jt(m, Se), $ = Mr(zt ? 1 : 0, h), t && (j = Mr(0, jt(m, Ze))), _ = Qt;
  }, b = function() {
    p._gsap.y = Nr(parseFloat(p._gsap.y) + u.offset) + "px", p.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(p._gsap.y) + ", 0, 1)", u.offset = u.cacheID = 0;
  }, oe = function() {
    if (N) {
      requestAnimationFrame(E);
      var R = Nr(o.deltaY / 2), y = $(u.v - R);
      if (p && y !== u.v + u.offset) {
        u.offset = y - u.v;
        var c = Nr((parseFloat(p && p._gsap.y) || 0) - u.offset);
        p.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + c + ", 0, 1)", p._gsap.y = c + "px", u.cacheID = K.cache, Mt();
      }
      return !0;
    }
    u.offset && b(), N = !0;
  }, S, je, L, z, A = function() {
    Q(), S.isActive() && S.vars.scrollY > h && (u() > h ? S.progress(1) && u(h) : S.resetTo("scrollY", h));
  };
  return p && k.set(p, {
    y: "+=0"
  }), e.ignoreCheck = function(v) {
    return zt && v.type === "touchmove" && oe() || X > 1.05 && v.type !== "touchstart" || o.isGesturing || v.touches && v.touches.length > 1;
  }, e.onPress = function() {
    N = !1;
    var v = X;
    X = Nr((q.visualViewport && q.visualViewport.scale || 1) / I), S.pause(), v !== X && bn(m, X > 1.01 ? !0 : t ? !1 : "x"), je = x(), L = u(), Q(), _ = Qt;
  }, e.onRelease = e.onGestureStart = function(v, R) {
    if (u.offset && b(), !R)
      z.restart(!0);
    else {
      K.cache++;
      var y = W(), c, d;
      t && (c = x(), d = c + y * 0.05 * -v.velocityX / 0.227, y *= us(x, c, d, jt(m, Ze)), S.vars.scrollX = j(d)), c = u(), d = c + y * 0.05 * -v.velocityY / 0.227, y *= us(u, c, d, jt(m, Se)), S.vars.scrollY = $(d), S.invalidate().duration(y).play(0.01), (zt && S.vars.scrollY >= h || c >= h - 1) && k.to({}, {
        onUpdate: A,
        duration: y
      });
    }
    l && l(v);
  }, e.onWheel = function() {
    S._ts && S.pause(), Be() - ee > 1e3 && (_ = 0, ee = Be());
  }, e.onChange = function(v, R, y, c, d) {
    if (Qt !== _ && Q(), R && t && x(j(c[2] === R ? je + (v.startX - v.x) : x() + R - c[1])), y) {
      u.offset && b();
      var T = d[2] === y, B = T ? L + v.startY - v.y : u() + y - d[1], U = $(B);
      T && B !== U && (L += U - B), u(U);
    }
    (y || R) && Mt();
  }, e.onEnable = function() {
    bn(m, t ? !1 : "x"), V.addEventListener("refresh", A), Oe(q, "resize", A), u.smooth && (u.target.style.scrollBehavior = "auto", u.smooth = x.smooth = !1), O.enable();
  }, e.onDisable = function() {
    bn(m, !0), Ae(q, "resize", A), V.removeEventListener("refresh", A), O.kill();
  }, e.lockAxis = e.lockAxis !== !1, o = new we(e), o.iOS = zt, zt && !u() && u(1), zt && k.ticker.add(kt), z = o._dc, S = k.to(o, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: t ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: Fs(u, u(), function() {
        return S.pause();
      })
    },
    onUpdate: Mt,
    onComplete: z.vars.onComplete
  }), o;
};
V.sort = function(s) {
  if (Ue(s))
    return G.sort(s);
  var e = q.pageYOffset || 0;
  return V.getAll().forEach(function(n) {
    return n._sortY = n.trigger ? e + n.trigger.getBoundingClientRect().top : n.start + q.innerHeight;
  }), G.sort(s || function(n, t) {
    return (n.vars.refreshPriority || 0) * -1e6 + (n.vars.containerAnimation ? 1e6 : n._sortY) - ((t.vars.containerAnimation ? 1e6 : t._sortY) + (t.vars.refreshPriority || 0) * -1e6);
  });
};
V.observe = function(s) {
  return new we(s);
};
V.normalizeScroll = function(s) {
  if (typeof s > "u")
    return qe;
  if (s === !0 && qe)
    return qe.enable();
  if (s === !1) {
    qe && qe.kill(), qe = s;
    return;
  }
  var e = s instanceof we ? s : wi(s);
  return qe && qe.target === e.target && qe.kill(), er(e.target) && (qe = e), e;
};
V.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: Nn,
  _inputObserver: $s,
  _scrollers: K,
  _proxies: Et,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      ht || rr("scrollStart"), ht = Be();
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
  const l = de(null), o = de(null), [h, m] = De(0), [C, g] = De([]), [p, u] = De(""), [x, X] = De(!1), I = de(null), ee = de([]), W = de({ x: 0, y: 0 }), _ = de(null), N = () => {
    const O = [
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
    ], E = [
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
    ], j = ["Loading", "Initializing", "Mounting", "Rendering", "Importing"], $ = ["OK", "DONE", "READY", "LOADED"], Q = Math.random() > 0.5 ? O : E, b = Q[Math.floor(Math.random() * Q.length)], oe = j[Math.floor(Math.random() * j.length)], S = $[Math.floor(Math.random() * $.length)];
    return `${oe} ${b}... [${S}]`;
  };
  return ke(() => (I.current = setInterval(() => {
    u(N());
  }, 80), () => {
    I.current && clearInterval(I.current);
  }), []), ke(() => {
    const O = o.current;
    if (!O) return;
    const E = O.getContext("2d"), j = () => {
      O.width = window.innerWidth, O.height = window.innerHeight;
    };
    j(), window.addEventListener("resize", j);
    const $ = 100, Q = /* @__PURE__ */ new Map(), b = (A, v) => {
      const R = Math.floor(A / $), y = Math.floor(v / $);
      return `${R},${y}`;
    }, oe = (A, v, R) => {
      const y = [], c = Math.floor(A / $), d = Math.floor(v / $), T = Math.ceil(R / $);
      for (let B = -T; B <= T; B++)
        for (let U = -T; U <= T; U++) {
          const ue = `${c + B},${d + U}`, ae = Q.get(ue);
          ae && y.push(...ae);
        }
      return y;
    };
    class S {
      constructor() {
        this.x = Math.random() * O.width, this.y = Math.random() * O.height, this.vx = (Math.random() - 0.5) * 0.5, this.vy = (Math.random() - 0.5) * 0.5, this.radius = Math.random() * 2 + 1, this.opacity = Math.random() * 0.5 + 0.3, this.cellKey = b(this.x, this.y);
      }
      update() {
        this.x += this.vx, this.y += this.vy, this.x < 0 && (this.x = O.width), this.x > O.width && (this.x = 0), this.y < 0 && (this.y = O.height), this.y > O.height && (this.y = 0), this.cellKey = b(this.x, this.y);
      }
      draw() {
        E.beginPath(), E.arc(this.x, this.y, this.radius, 0, Math.PI * 2), E.fillStyle = `rgba(59, 130, 246, ${this.opacity})`, E.fill();
      }
    }
    const je = 50;
    ee.current = Array.from({ length: je }, () => new S());
    const L = (A) => {
      W.current = { x: A.clientX, y: A.clientY };
    };
    window.addEventListener("mousemove", L);
    const z = () => {
      E.clearRect(0, 0, O.width, O.height), Q.clear(), ee.current.forEach((y) => {
        y.update(), y.draw();
        const c = Q.get(y.cellKey);
        c ? c.push(y) : Q.set(y.cellKey, [y]);
      });
      const A = W.current, v = 150;
      oe(A.x, A.y, v).forEach((y) => {
        const c = A.x - y.x, d = A.y - y.y, T = Math.sqrt(c * c + d * d);
        if (T < v) {
          const B = (1 - T / v) * 0.5;
          E.beginPath(), E.moveTo(y.x, y.y), E.lineTo(A.x, A.y), E.strokeStyle = `rgba(96, 165, 250, ${B})`, E.lineWidth = 1, E.stroke(), oe(y.x, y.y, 100).forEach((ue) => {
            if (ue === y) return;
            const ae = y.x - ue.x, P = y.y - ue.y, ne = Math.sqrt(ae * ae + P * P);
            if (ne < 100) {
              const ce = (1 - ne / 100) * 0.3;
              E.beginPath(), E.moveTo(y.x, y.y), E.lineTo(ue.x, ue.y), E.strokeStyle = `rgba(59, 130, 246, ${ce})`, E.lineWidth = 0.5, E.stroke();
            }
          });
        }
      }), _.current = requestAnimationFrame(z);
    };
    return z(), () => {
      window.removeEventListener("resize", j), window.removeEventListener("mousemove", L), _.current && cancelAnimationFrame(_.current);
    };
  }, []), ke(() => {
    if (!s || s.length === 0) {
      m(100);
      return;
    }
    let O = 0;
    const E = s.length;
    let j = !0;
    const $ = (L) => {
      if (!j) return;
      O++;
      const z = Math.min(95, Math.round(O / E * 95));
      m(z), g((A) => [...A, L]);
    }, Q = (L) => new Promise((z) => {
      const A = L.split("/").pop(), v = new Image();
      v.onload = () => {
        $(A), z(L);
      }, v.onerror = () => {
        $(A), z(L);
      };
      const R = new URL(L, window.location.origin).href;
      v.src = R;
    }), b = (L) => new Promise((z) => {
      const A = L.split("/").pop(), v = document.createElement("video");
      v.preload = "auto", v.muted = !0, v.playsInline = !0;
      const R = () => {
        $(A), setTimeout(() => {
          v.src = "", v.load();
        }, 100), z(L);
      }, y = () => {
        $(A), z(L);
      };
      v.addEventListener("canplaythrough", R, { once: !0 }), v.addEventListener("error", y, { once: !0 }), setTimeout(() => {
        !v.readyState >= 3 && R();
      }, 3e4);
      const c = new URL(L, window.location.origin).href;
      v.src = c, v.load();
    }), oe = (L) => new Promise((z) => {
      const A = L.split("/").pop(), v = new Audio(), R = () => {
        $(A), z(L);
      }, y = () => {
        $(A), z(L);
      };
      v.addEventListener("canplaythrough", R, { once: !0 }), v.addEventListener("error", y, { once: !0 });
      const c = new URL(L, window.location.origin).href;
      v.src = c, v.load();
    }), S = (L, z) => new Promise((A) => {
      const v = z.split("/").pop(), R = new FontFace(L, `url(${z})`), y = () => {
        $(v), A(z);
      };
      R.load().then(() => {
        document.fonts.add(R), y();
      }).catch(() => {
        y();
      });
    });
    return (async () => {
      const L = s.map((z) => {
        const { type: A, src: v, fontFamily: R } = z;
        switch (A) {
          case "image":
            return Q(v);
          case "video":
            return b(v);
          case "audio":
            return oe(v);
          case "font":
            return S(R, v);
          default: {
            const y = (v == null ? void 0 : v.split("/").pop()) || "unknown";
            return $(y), Promise.resolve();
          }
        }
      });
      await Promise.all(L), j && m(Math.min(100, 96)), await new Promise((z) => {
        typeof rt < "u" && rt.plugins && rt.plugins.scrollTrigger, z();
      }), j && m(Math.min(100, 97)), await new Promise((z) => setTimeout(z, 1500)), j && (m(100), X(!0));
    })(), () => {
      j = !1;
    };
  }, [s]), ke(() => {
    if (h >= 100 && x) {
      const O = setTimeout(() => {
        rt.to(l.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => {
            e == null || e();
          }
        });
      }, 500);
      return () => clearTimeout(O);
    }
  }, [h, x, e]), /* @__PURE__ */ a.jsxs("div", { ref: l, className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden perspective-1000", children: [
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
        /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-1", children: C.slice(-3).reverse().map((O, E) => /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 text-[10px] font-mono text-blue-400/60 animate-fade-in", children: [
          /* @__PURE__ */ a.jsx("span", { className: "text-green-400", children: "✓" }),
          /* @__PURE__ */ a.jsx("span", { className: "truncate", children: O })
        ] }, E)) })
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
  const t = de(null), r = de(null), i = de(null), l = de(null), o = _n(
    () => ({
      borderWidth: 3,
      cornerSize: 12,
      parallaxStrength: 5e-5
    }),
    []
  ), h = gs((m, C) => {
    t.current && ye.to(t.current, {
      x: m,
      y: C,
      duration: 0.1,
      ease: "power3.out"
    });
  }, []);
  return ke(() => {
    if (!t.current) return;
    const m = document.body.style.cursor;
    n && (document.body.style.cursor = "none");
    const C = t.current;
    r.current = C.querySelectorAll(".target-cursor-corner");
    let g = null, p = null, u = null, x = !1;
    const X = (E) => {
      p && E.removeEventListener("mousemove", p), u && E.removeEventListener("mouseleave", u), p = null, u = null;
    };
    ye.set(C, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    }), (() => {
      i.current && i.current.kill(), i.current = ye.timeline({ repeat: -1 }).to(C, { rotation: "+=360", duration: e, ease: "none" });
    })();
    const ee = (E) => h(E.clientX, E.clientY);
    window.addEventListener("mousemove", ee);
    const W = () => {
      if (!g || !t.current) return;
      const E = ye.getProperty(t.current, "x"), j = ye.getProperty(t.current, "y"), $ = document.elementFromPoint(E, j);
      $ && ($ === g || $.closest(s) === g) || u && u();
    };
    window.addEventListener("scroll", W, { passive: !0 });
    const _ = () => {
      l.current && (ye.to(l.current, { scale: 0.7, duration: 0.3 }), ye.to(t.current, { scale: 0.9, duration: 0.2 }));
    }, N = () => {
      l.current && (ye.to(l.current, { scale: 1, duration: 0.3 }), ye.to(t.current, { scale: 1, duration: 0.2 }));
    };
    window.addEventListener("mousedown", _), window.addEventListener("mouseup", N);
    const O = (E) => {
      var A;
      const j = E.target, $ = [];
      let Q = j;
      for (; Q && Q !== document.body; )
        Q.matches(s) && $.push(Q), Q = Q.parentElement;
      const b = $[0] || null;
      if (!b || !t.current || !r.current || g === b) return;
      g && X(g), g = b, Array.from(r.current).forEach((v) => {
        ye.killTweensOf(v);
      }), ye.killTweensOf(t.current, "rotation"), (A = i.current) == null || A.pause(), ye.set(t.current, { rotation: 0 });
      const S = (v, R) => {
        const y = b.getBoundingClientRect(), c = t.current.getBoundingClientRect(), d = c.left + c.width / 2, T = c.top + c.height / 2, [B, U, ue, ae] = Array.from(r.current), { borderWidth: P, cornerSize: ne, parallaxStrength: ce } = o;
        let Qe = {
          x: y.left - d - P,
          y: y.top - T - P
        }, Ee = {
          x: y.right - d + P - ne,
          y: y.top - T - P
        }, Ce = {
          x: y.right - d + P - ne,
          y: y.bottom - T + P - ne
        }, J = {
          x: y.left - d - P,
          y: y.bottom - T + P - ne
        };
        if (v !== void 0 && R !== void 0) {
          const f = y.left + y.width / 2, Re = y.top + y.height / 2, et = (v - f) * ce, nt = (R - Re) * ce;
          Qe.x += et, Qe.y += nt, Ee.x += et, Ee.y += nt, Ce.x += et, Ce.y += nt, J.x += et, J.y += nt;
        }
        const he = ye.timeline(), Ye = [B, U, ue, ae], Fe = [Qe, Ee, Ce, J];
        Ye.forEach((f, Re) => {
          he.to(
            f,
            {
              x: Fe[Re].x,
              y: Fe[Re].y,
              duration: 0.2,
              ease: "power2.out"
            },
            0
          );
        });
      };
      x = !0, S(), setTimeout(() => {
        x = !1;
      }, 1);
      let je = null;
      const L = (v) => {
        je || x || (je = requestAnimationFrame(() => {
          const R = v;
          S(R.clientX, R.clientY), je = null;
        }));
      }, z = () => {
        if (g = null, x = !1, r.current) {
          const v = Array.from(r.current);
          ye.killTweensOf(v);
          const { cornerSize: R } = o, y = [
            { x: -R * 1.5, y: -R * 1.5 },
            { x: R * 0.5, y: -R * 1.5 },
            { x: R * 0.5, y: R * 0.5 },
            { x: -R * 1.5, y: R * 0.5 }
          ], c = ye.timeline();
          v.forEach((d, T) => {
            c.to(
              d,
              {
                x: y[T].x,
                y: y[T].y,
                duration: 0.3,
                ease: "power3.out"
              },
              0
            );
          });
        }
        setTimeout(() => {
          if (!g && t.current && i.current) {
            const R = ye.getProperty(t.current, "rotation") % 360;
            i.current.kill(), i.current = ye.timeline({ repeat: -1 }).to(t.current, { rotation: "+=360", duration: e, ease: "none" }), ye.to(t.current, {
              rotation: R + 360,
              duration: e * (1 - R / 360),
              ease: "none",
              onComplete: () => {
                var y;
                (y = i.current) == null || y.restart();
              }
            });
          }
        }, 50), X(b);
      };
      p = L, u = z, b.addEventListener("mousemove", L), b.addEventListener("mouseleave", z);
    };
    return window.addEventListener("mouseover", O, { passive: !0 }), () => {
      var E;
      window.removeEventListener("mousemove", ee), window.removeEventListener("mouseover", O), window.removeEventListener("scroll", W), window.removeEventListener("mousedown", _), window.removeEventListener("mouseup", N), g && X(g), (E = i.current) == null || E.kill(), document.body.style.cursor = m;
    };
  }, [s, e, h, o, n]), /* @__PURE__ */ a.jsxs("div", { ref: t, className: "fixed top-0 left-0 w-0 h-0 pointer-events-none z-[9999] mix-blend-difference transform -translate-x-1/2 -translate-y-1/2 hidden md:block", style: { willChange: "transform" }, children: [
    /* @__PURE__ */ a.jsx(
      "div",
      {
        ref: l,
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
ye.registerPlugin(V);
const bi = (s) => s ? s.split("<br />").map((e) => {
  const n = [];
  let t = "", r = !1, i = !1, l = 0;
  for (; l < e.length; )
    e.startsWith("<b>", l) ? (i = !0, l += 3) : e.startsWith("</b>", l) ? (i = !1, l += 4) : e[l] === " " ? (t && (n.push({ text: t, isBold: r }), t = ""), l++) : (t === "" && (r = i), t += e[l], l++);
  return t && n.push({ text: t, isBold: r }), n;
}) : [], Ri = ({ title: s, containerClass: e }) => {
  const n = de(null), t = bi(s);
  return ke(() => {
    const r = ye.context(() => {
      ye.timeline({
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
      children: r.map((l, o) => /* @__PURE__ */ a.jsx(
        "span",
        {
          className: "animated-word",
          children: l.isBold ? /* @__PURE__ */ a.jsx("b", { children: l.text }) : l.text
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
let hs = typeof document < "u" ? Ws : ke, ps = (s) => s && !Array.isArray(s) && typeof s == "object", rn = [], _i = {}, Hs = rt;
const Xn = (s, e = rn) => {
  let n = _i;
  ps(s) ? (n = s, s = null, e = "dependencies" in n ? n.dependencies : rn) : ps(e) && (n = e, e = "dependencies" in n ? n.dependencies : rn), s && typeof s != "function" && console.warn("First parameter must be a function or config object");
  const { scope: t, revertOnUpdate: r } = n, i = de(!1), l = de(Hs.context(() => {
  }, t)), o = de((m) => l.current.add(null, m)), h = e && e.length && !r;
  return h && hs(() => (i.current = !0, () => l.current.revert()), rn), hs(() => {
    if (s && l.current.add(s, t), !h || !i.current)
      return () => l.current.revert();
  }, e), { context: l.current, contextSafe: o.current };
};
Xn.register = (s) => {
  Hs = s;
};
Xn.headless = !0;
rt.registerPlugin(V);
const Pi = ({ logoSrc: s = "/img/logo.png", triggerSelector: e = "#hero" }) => {
  const n = de(null), t = de(null);
  return Xn(() => {
    const r = t.current;
    setTimeout(() => {
      const i = document.querySelector(e);
      if (!i) {
        rt.set(n.current, { scale: 1, x: 0, y: 0, opacity: 1 });
        return;
      }
      const o = (() => {
        if (!r) return { x: 0, y: 0 };
        const h = r.getBoundingClientRect(), m = window.innerWidth / 2 - (h.left + h.width / 2), C = window.innerHeight / 2 - (h.top + h.height / 2);
        return { x: m, y: C };
      })();
      rt.set(n.current, {
        x: o.x,
        y: o.y,
        scale: 15
      }), rt.to(n.current, {
        x: 0,
        y: 0,
        scale: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: i,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: !0
        }
      });
    }, 50);
  }, { scope: n }), /* @__PURE__ */ a.jsx("div", { ref: n, className: "z-[100] relative origin-center will-change-transform", children: /* @__PURE__ */ a.jsx(
    "img",
    {
      ref: t,
      src: s,
      alt: "Logo",
      className: "w-8 h-8 md:w-10 md:h-10 rounded-full",
      loading: "lazy",
      decoding: "async"
    }
  ) });
}, Mi = () => {
  const s = de(null);
  return ke(() => {
    const e = s.current;
    if (!e) return;
    const n = e.getContext("2d");
    let t, r = [];
    const i = () => {
      e.width = window.innerWidth, e.height = window.innerHeight;
    };
    i(), window.addEventListener("resize", i);
    class l {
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
    let m = 0;
    const C = () => {
      if (n.clearRect(0, 0, e.width, e.height), r.length < o && (m++, m % h === 0)) {
        const g = r.length * 2;
        r.push(new l(g));
      }
      r.forEach((g) => {
        g.update(), g.draw();
      }), r.forEach((g, p) => {
        r.slice(p + 1).forEach((u) => {
          if (g.opacity > 0 && u.opacity > 0) {
            const x = g.x - u.x, X = g.y - u.y, I = x * x + X * X, ee = 120;
            if (I < ee * ee) {
              const W = Math.sqrt(I), _ = Math.min(g.opacity, u.opacity) * 0.15 * (1 - W / ee);
              n.strokeStyle = `rgba(147, 197, 253, ${_})`, n.lineWidth = 0.8, n.beginPath(), n.moveTo(g.x, g.y), n.lineTo(u.x, u.y), n.stroke();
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
  const [t, r] = De(""), i = de(null);
  if (ke(() => {
    const o = (h) => {
      (h.ctrlKey || h.metaKey) && h.key === "k" && (h.preventDefault(), e((m) => !m)), h.key === "Escape" && s && e(!1);
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [s, e]), ke(() => {
    s && i.current ? i.current.focus() : r("");
  }, [s]), !s) return null;
  const l = n.filter(
    (o) => {
      var h;
      return o.label.toLowerCase().includes(t.toLowerCase()) || ((h = o.keywords) == null ? void 0 : h.some((m) => m.toLowerCase().includes(t.toLowerCase())));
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
    /* @__PURE__ */ a.jsx("div", { className: "max-h-[60vh] overflow-y-auto p-2", children: l.length === 0 ? /* @__PURE__ */ a.jsx("div", { className: "px-4 py-8 text-center text-zinc-500 font-mono text-sm", children: "No matching commands found." }) : /* @__PURE__ */ a.jsx("div", { className: "flex flex-col gap-1", children: l.map((o, h) => /* @__PURE__ */ a.jsxs(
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
  const [n, t] = De(0), [r, i] = De(!1), l = de(null);
  ke(() => {
    if (r || !(s != null && s.length)) return;
    const p = setInterval(() => {
      t((u) => (u + 1) % s.length);
    }, 4e3);
    return () => clearInterval(p);
  }, [r, s == null ? void 0 : s.length]);
  const o = () => {
    s != null && s.length && t((p) => (p - 1 + s.length) % s.length);
  }, h = () => {
    s != null && s.length && t((p) => (p + 1) % s.length);
  }, m = (p) => {
    t(p);
  }, g = (() => {
    if (!(s != null && s.length)) return [];
    const p = [];
    for (let u = 0; u < e; u++) {
      const x = u - Math.floor(e / 2);
      p.push((n + x + s.length) % s.length);
    }
    return p;
  })();
  return s != null && s.length ? /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: l,
      className: "relative w-full py-12 px-4 md:px-8",
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onTouchStart: () => i(!0),
      onTouchEnd: () => i(!1),
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "relative h-[450px] md:h-[600px] mb-8 rounded-xl overflow-hidden", children: /* @__PURE__ */ a.jsx(kn, { mode: "wait", children: /* @__PURE__ */ a.jsx(
          ut.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.9 },
            transition: { duration: 0.5, ease: "easeInOut" },
            className: "absolute inset-0 w-full h-full",
            children: /* @__PURE__ */ a.jsxs("div", { className: "relative w-full h-full bg-gradient-to-br from-blue-900/20 via-indigo-900/20 to-black/40 rounded-xl overflow-hidden", children: [
              /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0", children: s[n].content }),
              /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" }),
              /* @__PURE__ */ a.jsx("div", { className: "absolute bottom-0 left-0 right-0 p-6 md:p-8", children: /* @__PURE__ */ a.jsxs(
                ut.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -20 },
                  transition: { duration: 0.5 },
                  children: [
                    /* @__PURE__ */ a.jsx("h3", { className: "font-zentry text-2xl md:text-3xl font-black uppercase text-white mb-2", children: s[n].title }),
                    /* @__PURE__ */ a.jsx("p", { className: "font-general text-sm md:text-base text-white/80 line-clamp-2", children: s[n].description })
                  ]
                }
              ) })
            ] })
          },
          n
        ) }) }),
        /* @__PURE__ */ a.jsx("div", { className: "flex justify-center gap-3 md:gap-4 mb-8", children: g.map((p, u) => {
          const x = p === n;
          return /* @__PURE__ */ a.jsxs(
            ut.button,
            {
              onClick: () => m(p),
              initial: { scale: x ? 1 : 0.8 },
              animate: {
                scale: x ? 1 : 0.8,
                opacity: x ? 1 : 0.6
              },
              whileHover: { scale: 0.9 },
              className: Ft(
                "relative rounded-lg overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400",
                x ? "ring-2 ring-blue-400 scale-100" : "hover:ring-1 hover:ring-white/30"
              ),
              style: {
                width: x ? "120px" : "80px",
                height: "80px"
              },
              children: [
                /* @__PURE__ */ a.jsx("div", { className: "w-full h-full bg-white/5 rounded-lg overflow-hidden", children: s[p].content }),
                x && /* @__PURE__ */ a.jsx(
                  ut.div,
                  {
                    className: "absolute inset-0 border-2 border-blue-400 rounded-lg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 }
                  }
                )
              ]
            },
            `${p}-${u}`
          );
        }) }),
        /* @__PURE__ */ a.jsxs("div", { className: "flex justify-center items-center gap-6 md:gap-8 mb-8", children: [
          /* @__PURE__ */ a.jsx(
            ut.button,
            {
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              onClick: o,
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
            ut.button,
            {
              whileHover: { scale: 1.1 },
              whileTap: { scale: 0.95 },
              onClick: h,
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
        /* @__PURE__ */ a.jsx("div", { className: "flex justify-center gap-2 px-4", children: s.map((p, u) => /* @__PURE__ */ a.jsx(
          ut.button,
          {
            onClick: () => m(u),
            className: "relative h-1 rounded-full overflow-hidden bg-white/20 focus:outline-none transition-all duration-300",
            initial: { width: u === n ? 48 : 24 },
            animate: { width: u === n ? 48 : 24 },
            whileHover: { backgroundColor: "rgba(255,255,255,0.3)" },
            "aria-label": `Go to photo ${u + 1}`,
            children: u === n && /* @__PURE__ */ a.jsx(
              ut.div,
              {
                className: "absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full origin-left",
                initial: { scaleX: 0 },
                animate: { scaleX: r ? 0 : 1 },
                transition: r ? { duration: 0 } : { duration: 4, ease: "linear" },
                style: { transformOrigin: "left" }
              }
            )
          },
          u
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
  shadowColor: l = "rgba(250, 204, 21, 0.5)"
}) => {
  const [o, h] = De(0), [m, C] = De(0);
  return ke(() => {
    const g = () => {
      const p = document.getElementById("sticky-scroll-list-section");
      if (!p) return;
      const u = p.getBoundingClientRect(), x = p.offsetHeight, X = window.innerHeight, I = -u.top, ee = x - X, W = Math.min(Math.max(I / ee, 0), 1);
      if (C(W), t.length > 0) {
        const _ = Math.floor(W * t.length), N = Math.min(Math.max(_, 0), t.length - 1);
        h(N);
      }
    };
    return window.addEventListener("scroll", g), g(), () => window.removeEventListener("scroll", g);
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
              children: t.map((g, p) => /* @__PURE__ */ a.jsx(
                "div",
                {
                  className: `transition-all duration-500 ease-out transform text-center md:text-right ${o === p ? "scale-110 md:translate-x-4" : "scale-100 translate-x-0"}`,
                  children: /* @__PURE__ */ a.jsxs("div", { className: "flex items-center justify-center md:justify-end space-x-4", children: [
                    /* @__PURE__ */ a.jsxs("div", { className: "hidden md:flex items-center space-x-3", children: [
                      /* @__PURE__ */ a.jsx("span", { className: "text-xs font-medium text-gray-500 tracking-wider", children: g.subtitle || e }),
                      /* @__PURE__ */ a.jsx("div", { className: "w-6 h-px bg-gray-700" })
                    ] }),
                    /* @__PURE__ */ a.jsx(
                      "h3",
                      {
                        className: `text-2xl lg:text-3xl xl:text-4xl font-black transition-all duration-500 whitespace-nowrap ${o === p ? `${r} drop-shadow-lg` : g.highlight ? r : "text-white opacity-60"}`,
                        style: {
                          textShadow: o === p ? `0 0 20px ${l}` : "none"
                        },
                        children: g.name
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
        style: { width: `${m * 100}%` }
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
  const [n, t] = De(0), [r, i] = De(!1), l = _n(() => [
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
  ke(() => {
    if (r || !(s != null && s.length)) return;
    const C = setInterval(() => {
      t((g) => (g + 1) % s.length);
    }, 3e3);
    return () => clearInterval(C);
  }, [r, s == null ? void 0 : s.length]);
  const h = o[n % o.length], m = l[n % l.length];
  return s != null && s.length ? /* @__PURE__ */ a.jsxs(
    ut.div,
    {
      animate: { backgroundColor: m },
      transition: { duration: 0.8, ease: "easeInOut" },
      className: "relative flex h-[30rem] justify-center space-x-10 lg:space-x-20 rounded-md p-5",
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onTouchStart: () => i(!0),
      onTouchEnd: () => i(!1),
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "relative flex items-center", children: /* @__PURE__ */ a.jsxs("div", { className: "max-w-xl w-full", children: [
          /* @__PURE__ */ a.jsx(kn, { mode: "wait", children: /* @__PURE__ */ a.jsxs(
            ut.div,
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
          /* @__PURE__ */ a.jsx("div", { className: "flex gap-2 mt-8 items-center", children: s.map((C, g) => /* @__PURE__ */ a.jsx(
            "button",
            {
              onClick: () => t(g),
              "aria-label": `Go to slide ${g + 1}`,
              className: "relative h-[3px] rounded-full overflow-hidden bg-white/20 transition-all duration-500 focus:outline-none",
              style: { width: g === n ? 56 : 16 },
              children: g === n && /* @__PURE__ */ a.jsx(
                ut.div,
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
            g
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
              ut.div,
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
  const e = de(null), [n, t] = De("");
  return ke(() => {
    fetch(s).then((r) => r.text()).then((r) => {
      t(r);
    });
  }, [s]), ke(() => {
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
  Ni as Navbar,
  Mi as ParticleBackground,
  Oi as PhotoCarousel,
  Ti as Preloader,
  zi as StickyScroll,
  Di as StickyScrollList,
  Si as TargetCursor
};
