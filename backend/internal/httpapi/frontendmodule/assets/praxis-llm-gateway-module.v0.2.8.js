var Jy = (n) => {
  throw TypeError(n);
};
var Wy = (n, o, r) => o.has(n) || Jy("Cannot " + r);
var Rt = (n, o, r) => (Wy(n, o, "read from private field"), r ? r.call(n) : o.get(n)), e0 = (n, o, r) => o.has(n) ? Jy("Cannot add the same private member more than once") : o instanceof WeakSet ? o.add(n) : o.set(n, r), wd = (n, o, r, a) => (Wy(n, o, "write to private field"), a ? a.call(n, r) : o.set(n, r), r);
function B1(n, o) {
  for (var r = 0; r < o.length; r++) {
    const a = o[r];
    if (typeof a != "string" && !Array.isArray(a)) {
      for (const u in a)
        if (u !== "default" && !(u in n)) {
          const f = Object.getOwnPropertyDescriptor(a, u);
          f && Object.defineProperty(n, u, f.get ? f : {
            enumerable: !0,
            get: () => a[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function sx(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Ed = { exports: {} }, Wr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var t0;
function I1() {
  if (t0) return Wr;
  t0 = 1;
  var n = Symbol.for("react.transitional.element"), o = Symbol.for("react.fragment");
  function r(a, u, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), u.key !== void 0 && (d = "" + u.key), "key" in u) {
      f = {};
      for (var p in u)
        p !== "key" && (f[p] = u[p]);
    } else f = u;
    return u = f.ref, {
      $$typeof: n,
      type: a,
      key: d,
      ref: u !== void 0 ? u : null,
      props: f
    };
  }
  return Wr.Fragment = o, Wr.jsx = r, Wr.jsxs = r, Wr;
}
var n0;
function k1() {
  return n0 || (n0 = 1, Ed.exports = I1()), Ed.exports;
}
var x = k1(), Td = { exports: {} }, ea = {}, Od = { exports: {} }, Dd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var i0;
function G1() {
  return i0 || (i0 = 1, (function(n) {
    function o(Q, ie) {
      var ee = Q.length;
      Q.push(ie);
      e: for (; 0 < ee; ) {
        var ae = ee - 1 >>> 1, te = Q[ae];
        if (0 < u(te, ie))
          Q[ae] = ie, Q[ee] = te, ee = ae;
        else break e;
      }
    }
    function r(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function a(Q) {
      if (Q.length === 0) return null;
      var ie = Q[0], ee = Q.pop();
      if (ee !== ie) {
        Q[0] = ee;
        e: for (var ae = 0, te = Q.length, ye = te >>> 1; ae < ye; ) {
          var Ae = 2 * (ae + 1) - 1, Le = Q[Ae], M = Ae + 1, J = Q[M];
          if (0 > u(Le, ee))
            M < te && 0 > u(J, Le) ? (Q[ae] = J, Q[M] = ee, ae = M) : (Q[ae] = Le, Q[Ae] = ee, ae = Ae);
          else if (M < te && 0 > u(J, ee))
            Q[ae] = J, Q[M] = ee, ae = M;
          else break e;
        }
      }
      return ie;
    }
    function u(Q, ie) {
      var ee = Q.sortIndex - ie.sortIndex;
      return ee !== 0 ? ee : Q.id - ie.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var g = [], y = [], b = 1, h = null, S = 3, _ = !1, w = !1, R = !1, T = !1, E = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    function P(Q) {
      for (var ie = r(y); ie !== null; ) {
        if (ie.callback === null) a(y);
        else if (ie.startTime <= Q)
          a(y), ie.sortIndex = ie.expirationTime, o(g, ie);
        else break;
        ie = r(y);
      }
    }
    function A(Q) {
      if (R = !1, P(Q), !w)
        if (r(g) !== null)
          w = !0, V || (V = !0, Z());
        else {
          var ie = r(y);
          ie !== null && pe(A, ie.startTime - Q);
        }
    }
    var V = !1, $ = -1, K = 5, N = -1;
    function G() {
      return T ? !0 : !(n.unstable_now() - N < K);
    }
    function F() {
      if (T = !1, V) {
        var Q = n.unstable_now();
        N = Q;
        var ie = !0;
        try {
          e: {
            w = !1, R && (R = !1, H($), $ = -1), _ = !0;
            var ee = S;
            try {
              t: {
                for (P(Q), h = r(g); h !== null && !(h.expirationTime > Q && G()); ) {
                  var ae = h.callback;
                  if (typeof ae == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var te = ae(
                      h.expirationTime <= Q
                    );
                    if (Q = n.unstable_now(), typeof te == "function") {
                      h.callback = te, P(Q), ie = !0;
                      break t;
                    }
                    h === r(g) && a(g), P(Q);
                  } else a(g);
                  h = r(g);
                }
                if (h !== null) ie = !0;
                else {
                  var ye = r(y);
                  ye !== null && pe(
                    A,
                    ye.startTime - Q
                  ), ie = !1;
                }
              }
              break e;
            } finally {
              h = null, S = ee, _ = !1;
            }
            ie = void 0;
          }
        } finally {
          ie ? Z() : V = !1;
        }
      }
    }
    var Z;
    if (typeof z == "function")
      Z = function() {
        z(F);
      };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), se = ce.port2;
      ce.port1.onmessage = F, Z = function() {
        se.postMessage(null);
      };
    } else
      Z = function() {
        E(F, 0);
      };
    function pe(Q, ie) {
      $ = E(function() {
        Q(n.unstable_now());
      }, ie);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, n.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : K = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(Q) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var ie = 3;
          break;
        default:
          ie = S;
      }
      var ee = S;
      S = ie;
      try {
        return Q();
      } finally {
        S = ee;
      }
    }, n.unstable_requestPaint = function() {
      T = !0;
    }, n.unstable_runWithPriority = function(Q, ie) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var ee = S;
      S = Q;
      try {
        return ie();
      } finally {
        S = ee;
      }
    }, n.unstable_scheduleCallback = function(Q, ie, ee) {
      var ae = n.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? ae + ee : ae) : ee = ae, Q) {
        case 1:
          var te = -1;
          break;
        case 2:
          te = 250;
          break;
        case 5:
          te = 1073741823;
          break;
        case 4:
          te = 1e4;
          break;
        default:
          te = 5e3;
      }
      return te = ee + te, Q = {
        id: b++,
        callback: ie,
        priorityLevel: Q,
        startTime: ee,
        expirationTime: te,
        sortIndex: -1
      }, ee > ae ? (Q.sortIndex = ee, o(y, Q), r(g) === null && Q === r(y) && (R ? (H($), $ = -1) : R = !0, pe(A, ee - ae))) : (Q.sortIndex = te, o(g, Q), w || _ || (w = !0, V || (V = !0, Z()))), Q;
    }, n.unstable_shouldYield = G, n.unstable_wrapCallback = function(Q) {
      var ie = S;
      return function() {
        var ee = S;
        S = ie;
        try {
          return Q.apply(this, arguments);
        } finally {
          S = ee;
        }
      };
    };
  })(Dd)), Dd;
}
var o0;
function q1() {
  return o0 || (o0 = 1, Od.exports = G1()), Od.exports;
}
var Md = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l0;
function F1() {
  if (l0) return xe;
  l0 = 1;
  var n = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function w(M) {
    return M === null || typeof M != "object" ? null : (M = _ && M[_] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var R = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, T = Object.assign, E = {};
  function H(M, J, oe) {
    this.props = M, this.context = J, this.refs = E, this.updater = oe || R;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(M, J) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, J, "setState");
  }, H.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function z() {
  }
  z.prototype = H.prototype;
  function P(M, J, oe) {
    this.props = M, this.context = J, this.refs = E, this.updater = oe || R;
  }
  var A = P.prototype = new z();
  A.constructor = P, T(A, H.prototype), A.isPureReactComponent = !0;
  var V = Array.isArray;
  function $() {
  }
  var K = { H: null, A: null, T: null, S: null }, N = Object.prototype.hasOwnProperty;
  function G(M, J, oe) {
    var re = oe.ref;
    return {
      $$typeof: n,
      type: M,
      key: J,
      ref: re !== void 0 ? re : null,
      props: oe
    };
  }
  function F(M, J) {
    return G(M.type, J, M.props);
  }
  function Z(M) {
    return typeof M == "object" && M !== null && M.$$typeof === n;
  }
  function ce(M) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(oe) {
      return J[oe];
    });
  }
  var se = /\/+/g;
  function pe(M, J) {
    return typeof M == "object" && M !== null && M.key != null ? ce("" + M.key) : J.toString(36);
  }
  function Q(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then($, $) : (M.status = "pending", M.then(
          function(J) {
            M.status === "pending" && (M.status = "fulfilled", M.value = J);
          },
          function(J) {
            M.status === "pending" && (M.status = "rejected", M.reason = J);
          }
        )), M.status) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function ie(M, J, oe, re, Se) {
    var be = typeof M;
    (be === "undefined" || be === "boolean") && (M = null);
    var q = !1;
    if (M === null) q = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          q = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case n:
            case o:
              q = !0;
              break;
            case b:
              return q = M._init, ie(
                q(M._payload),
                J,
                oe,
                re,
                Se
              );
          }
      }
    if (q)
      return Se = Se(M), q = re === "" ? "." + pe(M, 0) : re, V(Se) ? (oe = "", q != null && (oe = q.replace(se, "$&/") + "/"), ie(Se, J, oe, "", function(me) {
        return me;
      })) : Se != null && (Z(Se) && (Se = F(
        Se,
        oe + (Se.key == null || M && M.key === Se.key ? "" : ("" + Se.key).replace(
          se,
          "$&/"
        ) + "/") + q
      )), J.push(Se)), 1;
    q = 0;
    var W = re === "" ? "." : re + ":";
    if (V(M))
      for (var le = 0; le < M.length; le++)
        re = M[le], be = W + pe(re, le), q += ie(
          re,
          J,
          oe,
          be,
          Se
        );
    else if (le = w(M), typeof le == "function")
      for (M = le.call(M), le = 0; !(re = M.next()).done; )
        re = re.value, be = W + pe(re, le++), q += ie(
          re,
          J,
          oe,
          be,
          Se
        );
    else if (be === "object") {
      if (typeof M.then == "function")
        return ie(
          Q(M),
          J,
          oe,
          re,
          Se
        );
      throw J = String(M), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return q;
  }
  function ee(M, J, oe) {
    if (M == null) return M;
    var re = [], Se = 0;
    return ie(M, re, "", "", function(be) {
      return J.call(oe, be, Se++);
    }), re;
  }
  function ae(M) {
    if (M._status === -1) {
      var J = M._result, oe = J();
      oe.then(
        function(re) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = re, oe.status === void 0 && (oe.status = "fulfilled", oe.value = re));
        },
        function(re) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = re, oe.status === void 0 && (oe.status = "rejected", oe.reason = re));
        }
      ), M._status === -1 && (M._status = 0, M._result = oe);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var te = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function ye(M) {
    var J = K.T, oe = {};
    oe.types = J !== null ? J.types : null, K.T = oe;
    try {
      var re = M(), Se = K.S;
      Se !== null && Se(oe, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then($, te);
    } catch (be) {
      te(be);
    } finally {
      J !== null && oe.types !== null && (J.types = oe.types), K.T = J;
    }
  }
  function Ae(M) {
    var J = K.T;
    if (J !== null) {
      var oe = J.types;
      oe === null ? J.types = [M] : oe.indexOf(M) === -1 && oe.push(M);
    } else ye(Ae.bind(null, M));
  }
  var Le = {
    map: ee,
    forEach: function(M, J, oe) {
      ee(
        M,
        function() {
          J.apply(this, arguments);
        },
        oe
      );
    },
    count: function(M) {
      var J = 0;
      return ee(M, function() {
        J++;
      }), J;
    },
    toArray: function(M) {
      return ee(M, function(J) {
        return J;
      }) || [];
    },
    only: function(M) {
      if (!Z(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return xe.Activity = h, xe.Children = Le, xe.Component = H, xe.Fragment = r, xe.Profiler = u, xe.PureComponent = P, xe.StrictMode = a, xe.Suspense = g, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = K, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return K.H.useMemoCache(M);
    }
  }, xe.addTransitionType = Ae, xe.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(M, J, oe) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var re = T({}, M.props), Se = M.key;
    if (J != null)
      for (be in J.key !== void 0 && (Se = "" + J.key), J)
        !N.call(J, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && J.ref === void 0 || (re[be] = J[be]);
    var be = arguments.length - 2;
    if (be === 1) re.children = oe;
    else if (1 < be) {
      for (var q = Array(be), W = 0; W < be; W++)
        q[W] = arguments[W + 2];
      re.children = q;
    }
    return G(M.type, Se, re);
  }, xe.createContext = function(M) {
    return M = {
      $$typeof: d,
      _currentValue: M,
      _currentValue2: M,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, M.Provider = M, M.Consumer = {
      $$typeof: f,
      _context: M
    }, M;
  }, xe.createElement = function(M, J, oe) {
    var re, Se = {}, be = null;
    if (J != null)
      for (re in J.key !== void 0 && (be = "" + J.key), J)
        N.call(J, re) && re !== "key" && re !== "__self" && re !== "__source" && (Se[re] = J[re]);
    var q = arguments.length - 2;
    if (q === 1) Se.children = oe;
    else if (1 < q) {
      for (var W = Array(q), le = 0; le < q; le++)
        W[le] = arguments[le + 2];
      Se.children = W;
    }
    if (M && M.defaultProps)
      for (re in q = M.defaultProps, q)
        Se[re] === void 0 && (Se[re] = q[re]);
    return G(M, be, Se);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(M) {
    return { $$typeof: p, render: M };
  }, xe.isValidElement = Z, xe.lazy = function(M) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: M },
      _init: ae
    };
  }, xe.memo = function(M, J) {
    return {
      $$typeof: y,
      type: M,
      compare: J === void 0 ? null : J
    };
  }, xe.startTransition = ye, xe.unstable_useCacheRefresh = function() {
    return K.H.useCacheRefresh();
  }, xe.use = function(M) {
    return K.H.use(M);
  }, xe.useActionState = function(M, J, oe) {
    return K.H.useActionState(M, J, oe);
  }, xe.useCallback = function(M, J) {
    return K.H.useCallback(M, J);
  }, xe.useContext = function(M) {
    return K.H.useContext(M);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(M, J) {
    return K.H.useDeferredValue(M, J);
  }, xe.useEffect = function(M, J) {
    return K.H.useEffect(M, J);
  }, xe.useEffectEvent = function(M) {
    return K.H.useEffectEvent(M);
  }, xe.useId = function() {
    return K.H.useId();
  }, xe.useImperativeHandle = function(M, J, oe) {
    return K.H.useImperativeHandle(M, J, oe);
  }, xe.useInsertionEffect = function(M, J) {
    return K.H.useInsertionEffect(M, J);
  }, xe.useLayoutEffect = function(M, J) {
    return K.H.useLayoutEffect(M, J);
  }, xe.useMemo = function(M, J) {
    return K.H.useMemo(M, J);
  }, xe.useOptimistic = function(M, J) {
    return K.H.useOptimistic(M, J);
  }, xe.useReducer = function(M, J, oe) {
    return K.H.useReducer(M, J, oe);
  }, xe.useRef = function(M) {
    return K.H.useRef(M);
  }, xe.useState = function(M) {
    return K.H.useState(M);
  }, xe.useSyncExternalStore = function(M, J, oe) {
    return K.H.useSyncExternalStore(
      M,
      J,
      oe
    );
  }, xe.useTransition = function() {
    return K.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var r0;
function Hp() {
  return r0 || (r0 = 1, Md.exports = F1()), Md.exports;
}
var Ad = { exports: {} }, wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var a0;
function K1() {
  if (a0) return wt;
  a0 = 1;
  var n = Hp();
  function o(b) {
    var h = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        h += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var a = {
    d: {
      f: r,
      r: function() {
        throw Error(o(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(b, h, S) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: b,
      containerInfo: h,
      implementation: S
    };
  }
  var g = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(b, h) {
    if (b === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, wt.browser = function(b) {
    return { $$typeof: f, _reason: b };
  }, wt.createPortal = function(b, h) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(o(299));
    return p(b, h, null, S);
  }, wt.flushSync = function(b) {
    var h = g.T, S = a.p;
    try {
      if (g.T = null, a.p = 2, b) return b();
    } finally {
      g.T = h, a.p = S, a.d.f();
    }
  }, wt.preconnect = function(b, h) {
    typeof b == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, a.d.C(b, h));
  }, wt.prefetchDNS = function(b) {
    typeof b == "string" && a.d.D(b);
  }, wt.preinit = function(b, h) {
    if (typeof b == "string" && h && typeof h.as == "string") {
      var S = h.as, _ = y(S, h.crossOrigin), w = typeof h.integrity == "string" ? h.integrity : void 0, R = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? a.d.S(
        b,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: _,
          integrity: w,
          fetchPriority: R
        }
      ) : S === "script" && a.d.X(b, {
        crossOrigin: _,
        integrity: w,
        fetchPriority: R,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, wt.preinitModule = function(b, h) {
    if (typeof b == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var S = y(
            h.as,
            h.crossOrigin
          );
          a.d.M(b, {
            crossOrigin: S,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && a.d.M(b);
  }, wt.preload = function(b, h) {
    if (typeof b == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var S = h.as, _ = y(S, h.crossOrigin);
      a.d.L(b, S, {
        crossOrigin: _,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, wt.preloadModule = function(b, h) {
    if (typeof b == "string")
      if (h) {
        var S = y(h.as, h.crossOrigin);
        a.d.m(b, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: S,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else a.d.m(b);
  }, wt.requestFormReset = function(b) {
    a.d.r(b);
  }, wt.unstable_batchedUpdates = function(b, h) {
    return b(h);
  }, wt.useFormState = function(b, h, S) {
    return g.H.useFormState(b, h, S);
  }, wt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var u0;
function fx() {
  if (u0) return Ad.exports;
  u0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Ad.exports = K1(), Ad.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var c0;
function Y1() {
  if (c0) return ea;
  c0 = 1;
  var n = q1(), o = Hp(), r = fx();
  function a(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        t += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, i = t; i && !i.alternate; )
      t = i, (t.flags & 4098) !== 0 && (e = t.return), i = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(a(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var i = e, l = t; ; ) {
      var c = i.return;
      if (c === null) break;
      var s = c.alternate;
      if (s === null) {
        if (l = c.return, l !== null) {
          i = l;
          continue;
        }
        break;
      }
      if (c.child === s.child) {
        for (s = c.child; s; ) {
          if (s === i) return g(c), e;
          if (s === l) return g(c), t;
          s = s.sibling;
        }
        throw Error(a(188));
      }
      if (i.return !== l.return) i = c, l = s;
      else {
        for (var m = !1, C = c.child; C; ) {
          if (C === i) {
            m = !0, i = c, l = s;
            break;
          }
          if (C === l) {
            m = !0, l = c, i = s;
            break;
          }
          C = C.sibling;
        }
        if (!m) {
          for (C = s.child; C; ) {
            if (C === i) {
              m = !0, i = s, l = c;
              break;
            }
            if (C === l) {
              m = !0, l = s, i = c;
              break;
            }
            C = C.sibling;
          }
          if (!m) throw Error(a(189));
        }
      }
      if (i.alternate !== l) throw Error(a(190));
    }
    if (i.tag !== 3) throw Error(a(188));
    return i.stateNode.current === i ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, i, l, c, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, l, c, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        i,
        l,
        c,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function _(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function w(e) {
    var t = [null, null], i = S(e);
    return i === null || R(
      t,
      e,
      i.child,
      { foundSelf: !1 }
    ), t;
  }
  function R(e, t, i, l) {
    for (; i !== null; ) {
      if (i === t) l.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (l.foundSelf) return e[1] = i, !0;
        e[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && R(
        e,
        t,
        i.child,
        l
      ))
        return !0;
      i = i.sibling;
    }
    return !1;
  }
  function T(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(a(559));
    }
  }
  var E = null, H = null;
  function z(e, t, i) {
    return e === i ? !0 : e === t ? (E = e, !0) : !1;
  }
  function P(e, t, i) {
    return e === i ? (H = e, !1) : e === t ? (H !== null && (E = e), !0) : !1;
  }
  function A(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function V(e, t, i) {
    for (var l = 0, c = e; c; c = i(c)) l++;
    c = 0;
    for (var s = t; s; s = i(s)) c++;
    for (; 0 < l - c; ) e = i(e), l--;
    for (; 0 < c - l; ) t = i(t), c--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = i(e), t = i(t);
    }
    return null;
  }
  var $ = Object.assign, K = Symbol.for("react.element"), N = Symbol.for("react.transitional.element"), G = Symbol.for("react.portal"), F = Symbol.for("react.fragment"), Z = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), se = Symbol.for("react.consumer"), pe = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), ie = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), ye = Symbol.for("react.activity"), Ae = Symbol.for("react.legacy_hidden"), Le = Symbol.for("react.memo_cache_sentinel"), M = Symbol.for("react.view_transition"), J = Symbol.for("react.recoverable"), oe = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = oe && e[oe] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case F:
        return "Fragment";
      case ce:
        return "Profiler";
      case Z:
        return "StrictMode";
      case ie:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case ye:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case G:
          return "Portal";
        case pe:
          return e.displayName || "Context";
        case se:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ae:
          return t = e.displayName || null, t !== null ? t : be(e.type) || "Memo";
        case te:
          t = e._payload, e = e._init;
          try {
            return be(e(t));
          } catch {
          }
      }
    return null;
  }
  var q = Array.isArray, W = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Oe = -1;
  function dt(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > Oe || (e.current = Re[Oe], Re[Oe] = null, Oe--);
  }
  function ze(e, t) {
    Oe++, Re[Oe] = e.current, e.current = t;
  }
  var ln = dt(null), Ro = dt(null), An = dt(null), li = dt(null);
  function ma(e, t) {
    switch (ze(An, t), ze(Ro, e), ze(ln, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ay(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ay(t), e = uy(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Ye(ln), ze(ln, e);
  }
  function nl() {
    Ye(ln), Ye(Ro), Ye(An);
  }
  function Gc(e) {
    var t = e.memoizedState;
    t !== null && (kl._currentValue = t.memoizedState, ze(li, e)), t = ln.current;
    var i = uy(t, e.type);
    t !== i && (ze(Ro, e), ze(ln, i));
  }
  function va(e) {
    Ro.current === e && (Ye(ln), Ye(Ro)), li.current === e && (Ye(li), kl._currentValue = me);
  }
  var qc, Og;
  function Ui(e) {
    if (qc === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        qc = t && t[1] || "", Og = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + qc + e + Og;
  }
  var Fc = !1;
  function Kc(e, t) {
    if (!e || Fc) return "";
    Fc = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var X = function() {
                throw Error();
              };
              if (Object.defineProperty(X.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(X, []);
                } catch (ne) {
                  var j = ne;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (ne) {
                  j = ne;
                }
                X = !1;
                try {
                  var I = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), X = !0, new e();
                } finally {
                  X && (I !== void 0 ? Object.defineProperty(e.prototype, "props", I) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ne) {
                j = ne;
              }
              (X = e()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (ne) {
            if (ne && j && typeof ne.stack == "string")
              return [ne.stack, j.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = l.DetermineComponentFrameRoot(), m = s[0], C = s[1];
      if (m && C) {
        var O = m.split(`
`), L = C.split(`
`);
        for (c = l = 0; l < O.length && !O[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; c < L.length && !L[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (l === O.length || c === L.length)
          for (l = O.length - 1, c = L.length - 1; 1 <= l && 0 <= c && O[l] !== L[c]; )
            c--;
        for (; 1 <= l && 0 <= c; l--, c--)
          if (O[l] !== L[c]) {
            if (l !== 1 || c !== 1)
              do
                if (l--, c--, 0 > c || O[l] !== L[c]) {
                  var k = `
` + O[l].replace(" at new ", " at ");
                  return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
                }
              while (1 <= l && 0 <= c);
            break;
          }
      }
    } finally {
      Fc = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? Ui(i) : "";
  }
  function qC(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ui(e.type);
      case 16:
        return Ui("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ui("Suspense Fallback") : Ui("Suspense");
      case 19:
        return Ui("SuspenseList");
      case 0:
      case 15:
        return Kc(e.type, !1);
      case 11:
        return Kc(e.type.render, !1);
      case 1:
        return Kc(e.type, !0);
      case 31:
        return Ui("Activity");
      case 30:
        return Ui("ViewTransition");
      default:
        return "";
    }
  }
  function Dg(e) {
    try {
      var t = "", i = null;
      do
        t += qC(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Yc = Object.prototype.hasOwnProperty, Xc = n.unstable_scheduleCallback, Zc = n.unstable_cancelCallback, FC = n.unstable_shouldYield, KC = n.unstable_requestPaint, kt = n.unstable_now, YC = n.unstable_getCurrentPriorityLevel, Mg = n.unstable_ImmediatePriority, Ag = n.unstable_UserBlockingPriority, ha = n.unstable_NormalPriority, XC = n.unstable_LowPriority, Ng = n.unstable_IdlePriority, ZC = n.log, QC = n.unstable_setDisableYieldValue, rr = null, Gt = null;
  function Li(e) {
    if (typeof ZC == "function" && QC(e), Gt && typeof Gt.setStrictMode == "function")
      try {
        Gt.setStrictMode(rr, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : e_, JC = Math.log, WC = Math.LN2;
  function e_(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (JC(e) / WC | 0) | 0;
  }
  var ya = 256, xa = 262144, Sa = 4194304;
  function wo(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ba(e, t, i) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var c = 0, s = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var C = l & 134217727;
    return C !== 0 ? (l = C & ~s, l !== 0 ? c = wo(l) : (m &= C, m !== 0 ? c = wo(m) : i || (i = C & ~e, i !== 0 && (c = wo(i))))) : (C = l & ~s, C !== 0 ? c = wo(C) : m !== 0 ? c = wo(m) : i || (i = l & ~e, i !== 0 && (c = wo(i)))), c === 0 ? 0 : t !== 0 && t !== c && (t & s) === 0 && (s = c & -c, i = t & -t, s >= i || s === 32 && (i & 4194048) !== 0) ? t : c;
  }
  function ar(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function zg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var l = 31 - qt(i), c = 1 << l;
        t |= e[l], i &= ~c;
      }
    return t;
  }
  function t_(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function jg() {
    var e = Sa;
    return Sa <<= 1, (Sa & 62914560) === 0 && (Sa = 4194304), e;
  }
  function Qc(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function ur(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function n_(e, t, i, l, c, s) {
    var m = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var C = e.entanglements, O = e.expirationTimes, L = e.hiddenUpdates;
    for (i = m & ~i; 0 < i; ) {
      var k = 31 - qt(i), X = 1 << k;
      C[k] = 0, O[k] = -1;
      var j = L[k];
      if (j !== null)
        for (L[k] = null, k = 0; k < j.length; k++) {
          var I = j[k];
          I !== null && (I.lane &= -536870913);
        }
      i &= ~X;
    }
    l !== 0 && Pg(e, l, 0), s !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function Pg(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | i & 261930;
  }
  function Hg(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var l = 31 - qt(i), c = 1 << l;
      c & t | e[l] & t && (e[l] |= t), i &= ~c;
    }
  }
  function Ug(e, t) {
    var i = t & -t;
    return i = (i & 42) !== 0 ? 1 : Jc(i), (i & (e.suspendedLanes | t)) !== 0 ? 0 : i;
  }
  function Jc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Wc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Lg() {
    var e = le.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : qy(e.type));
  }
  function $g(e, t) {
    var i = le.p;
    try {
      return le.p = e, t();
    } finally {
      le.p = i;
    }
  }
  var ri = Math.random().toString(36).slice(2), yt = "__reactFiber$" + ri, zt = "__reactProps$" + ri, il = "__reactContainer$" + ri, Vg = "__reactEvents$" + ri, i_ = "__reactListeners$" + ri, o_ = "__reactHandles$" + ri, Bg = "__reactResources$" + ri, cr = "__reactMarker$" + ri, Ca = "__reactLoad$" + ri;
  function _a(e) {
    delete e[yt], delete e[zt], delete e[i_], delete e[o_];
  }
  function Eo(e) {
    var t;
    if (t = e[yt]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[il] || i[yt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = wy(e); e !== null; ) {
            if (i = e[yt]) return i;
            e = wy(e);
          }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function ol(e) {
    if (e = e[yt] || e[il]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function sr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(a(33));
  }
  function ll(e) {
    var t = e[Bg];
    return t || (t = e[Bg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function pt(e) {
    e[cr] = !0;
  }
  function Ig(e) {
    e[Ca] = void 0;
  }
  var kg = /* @__PURE__ */ new Set(), Gg = {};
  function To(e, t) {
    rl(e, t), rl(e + "Capture", t);
  }
  function rl(e, t) {
    for (Gg[e] = t, e = 0; e < t.length; e++)
      kg.add(t[e]);
  }
  var l_ = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qg = {}, Fg = {};
  function r_(e) {
    return Yc.call(Fg, e) ? !0 : Yc.call(qg, e) ? !1 : l_.test(e) ? Fg[e] = !0 : (qg[e] = !0, !1);
  }
  var je = !1;
  function Kg() {
    var e = je;
    return je = !1, e;
  }
  function Ra(e, t, i) {
    if (r_(t))
      if (i === null) e.removeAttribute(t);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, i);
      }
  }
  function wa(e, t, i) {
    if (i === null) e.removeAttribute(t);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, i);
    }
  }
  function ai(e, t, i, l) {
    if (l === null) e.removeAttribute(i);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(i);
          return;
      }
      e.setAttributeNS(t, i, l);
    }
  }
  function Ft(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Yg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function a_(e, t, i) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var c = l.get, s = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(m) {
          i = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(m) {
          i = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function es(e) {
    if (!e._valueTracker) {
      var t = Yg(e) ? "checked" : "value";
      e._valueTracker = a_(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xg(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), l = "";
    return e && (l = Yg(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== i ? (t.setValue(e), !0) : !1;
  }
  var u_ = /[\n"\\]/g;
  function rn(e) {
    return e.replace(
      u_,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ts(e, t, i, l, c, s, m, C) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? ns(e, Ft(e.value)) : ns(e, Ft(t)) : i != null ? ns(e, Ft(i)) : l != null && e.removeAttribute("value"), c == null && s != null && (e.defaultChecked = !!s), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? e.name = "" + Ft(C) : e.removeAttribute("name");
  }
  function Zg(e, t, i, l, c, s, m, C) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || i != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        es(e);
        return;
      }
      i = i != null ? "" + Ft(i) : "", t = t != null ? "" + Ft(t) : i, C || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? c, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = C ? e.checked : !!l, e.defaultChecked = !!l, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), es(e);
  }
  function ns(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function al(e, t, i, l) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < i.length; c++)
        t["$" + i[c]] = !0;
      for (i = 0; i < e.length; i++)
        c = t.hasOwnProperty("$" + e[i].value), e[i].selected !== c && (e[i].selected = c), c && l && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + Ft(i), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === i) {
          e[c].selected = !0, l && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Qg(e, t, i) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + Ft(i) : "";
  }
  function Jg(e, t, i, l) {
    if (t == null) {
      if (l != null) {
        if (i != null) throw Error(a(92));
        if (q(l)) {
          if (1 < l.length) throw Error(a(93));
          l = l[0];
        }
        i = l;
      }
      i == null && (i = ""), t = i;
    }
    i = Ft(t), e.defaultValue = i, l = e.textContent, l === i && l !== "" && l !== null && (e.value = l), es(e);
  }
  function ul(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var c_ = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Wg(e, t, i) {
    var l = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, i) : typeof i != "number" || i === 0 || c_.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function em(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, i != null) {
      for (var l in i)
        !i.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", je = !0);
      for (var c in t)
        l = t[c], t.hasOwnProperty(c) && i[c] !== l && (Wg(e, c, l), je = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Wg(e, s, t[s]);
  }
  function is(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var s_ = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), f_ = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ea(e) {
    return f_.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Nn() {
  }
  var os = null;
  function ls(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var cl = null, sl = null;
  function tm(e) {
    var t = ol(e);
    if (t && (e = t.stateNode)) {
      var i = e[zt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ts(
            e,
            i.value,
            i.defaultValue,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name
          ), t = i.name, i.type === "radio" && t != null) {
            for (i = e; i.parentNode; ) i = i.parentNode;
            for (i = i.querySelectorAll(
              'input[name="' + rn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < i.length; t++) {
              var l = i[t];
              if (l !== e && l.form === e.form) {
                var c = l[zt] || null;
                if (!c) throw Error(a(90));
                ts(
                  l,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                );
              }
            }
            for (t = 0; t < i.length; t++)
              l = i[t], l.form === e.form && Xg(l);
          }
          break e;
        case "textarea":
          Qg(e, i.value, i.defaultValue);
          break e;
        case "select":
          t = i.value, t != null && al(e, !!i.multiple, t, !1);
      }
    }
  }
  var rs = !1;
  function nm(e, t, i) {
    if (rs) return e(t, i);
    rs = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (rs = !1, (cl !== null || sl !== null) && (Eu(), cl && (t = cl, e = sl, sl = cl = null, tm(t), e)))
        for (t = 0; t < e.length; t++) tm(e[t]);
    }
  }
  function fr(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var l = i[zt] || null;
    if (l === null) return null;
    i = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (i && typeof i != "function")
      throw Error(
        a(231, t, typeof i)
      );
    return i;
  }
  var ui = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), as = !1;
  if (ui)
    try {
      var dr = {};
      Object.defineProperty(dr, "passive", {
        get: function() {
          as = !0;
        }
      }), window.addEventListener("test", dr, dr), window.removeEventListener("test", dr, dr);
    } catch {
      as = !1;
    }
  var $i = null, us = null, Ta = null;
  function im() {
    if (Ta) return Ta;
    var e, t = us, i = t.length, l, c = "value" in $i ? $i.value : $i.textContent, s = c.length;
    for (e = 0; e < i && t[e] === c[e]; e++) ;
    var m = i - e;
    for (l = 1; l <= m && t[i - l] === c[s - l]; l++) ;
    return Ta = c.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Oa(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Da() {
    return !0;
  }
  function om() {
    return !1;
  }
  function Dt(e) {
    function t(i, l, c, s, m) {
      this._reactName = i, this._targetInst = c, this.type = l, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var C in e)
        e.hasOwnProperty(C) && (i = e[C], this[C] = i ? i(s) : s[C]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Da : om, this.isPropagationStopped = om, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Da);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Da);
      },
      persist: function() {
      },
      isPersistent: Da
    }), t;
  }
  var Vi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ma = Dt(Vi), pr = $({}, Vi, { view: 0, detail: 0 }), d_ = Dt(pr), cs, ss, gr, Aa = $({}, pr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ds,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== gr && (gr && e.type === "mousemove" ? (cs = e.screenX - gr.screenX, ss = e.screenY - gr.screenY) : ss = cs = 0, gr = e), cs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ss;
    }
  }), lm = Dt(Aa), p_ = $({}, Aa, { dataTransfer: 0 }), g_ = Dt(p_), m_ = $({}, pr, { relatedTarget: 0 }), fs = Dt(m_), v_ = $({}, Vi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), h_ = Dt(v_), y_ = $({}, Vi, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), x_ = Dt(y_), S_ = $({}, Vi, { data: 0 }), rm = Dt(S_), b_ = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, C_ = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, __ = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function R_(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = __[e]) ? !!t[e] : !1;
  }
  function ds() {
    return R_;
  }
  var w_ = $({}, pr, {
    key: function(e) {
      if (e.key) {
        var t = b_[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Oa(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? C_[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ds,
    charCode: function(e) {
      return e.type === "keypress" ? Oa(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Oa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), E_ = Dt(w_), T_ = $({}, Aa, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), am = Dt(T_), O_ = $({}, Vi, { submitter: 0 }), D_ = Dt(O_), M_ = $({}, pr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ds
  }), A_ = Dt(M_), N_ = $({}, Vi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z_ = Dt(N_), j_ = $({}, Aa, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), P_ = Dt(j_), H_ = $({}, Vi, {
    newState: 0,
    oldState: 0,
    source: 0
  }), U_ = Dt(H_), L_ = [9, 13, 27, 32], ps = ui && "CompositionEvent" in window, mr = null;
  ui && "documentMode" in document && (mr = document.documentMode);
  var $_ = ui && "TextEvent" in window && !mr, um = ui && (!ps || mr && 8 < mr && 11 >= mr), cm = " ", sm = !1;
  function fm(e, t) {
    switch (e) {
      case "keyup":
        return L_.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function dm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fl = !1;
  function V_(e, t) {
    switch (e) {
      case "compositionend":
        return dm(t);
      case "keypress":
        return t.which !== 32 ? null : (sm = !0, cm);
      case "textInput":
        return e = t.data, e === cm && sm ? null : e;
      default:
        return null;
    }
  }
  function B_(e, t) {
    if (fl)
      return e === "compositionend" || !ps && fm(e, t) ? (e = im(), Ta = us = $i = null, fl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return um && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var I_ = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function pm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!I_[e.type] : t === "textarea";
  }
  function gm(e, t, i, l) {
    cl ? sl ? sl.push(l) : sl = [l] : cl = l, t = Nu(t, "onChange"), 0 < t.length && (i = new Ma(
      "onChange",
      "change",
      null,
      i,
      l
    ), e.push({ event: i, listeners: t }));
  }
  var vr = null, hr = null;
  function k_(e) {
    ty(e, 0);
  }
  function Na(e) {
    var t = sr(e);
    if (Xg(t)) return e;
  }
  function mm(e, t) {
    if (e === "change") return t;
  }
  var vm = !1;
  if (ui) {
    var gs;
    if (ui) {
      var ms = "oninput" in document;
      if (!ms) {
        var hm = document.createElement("div");
        hm.setAttribute("oninput", "return;"), ms = typeof hm.oninput == "function";
      }
      gs = ms;
    } else gs = !1;
    vm = gs && (!document.documentMode || 9 < document.documentMode);
  }
  function ym() {
    vr && (vr.detachEvent("onpropertychange", xm), hr = vr = null);
  }
  function xm(e) {
    if (e.propertyName === "value" && Na(hr)) {
      var t = [];
      gm(
        t,
        hr,
        e,
        ls(e)
      ), nm(k_, t);
    }
  }
  function G_(e, t, i) {
    e === "focusin" ? (ym(), vr = t, hr = i, vr.attachEvent("onpropertychange", xm)) : e === "focusout" && ym();
  }
  function q_(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Na(hr);
  }
  function F_(e, t) {
    if (e === "click") return Na(t);
  }
  function K_(e, t) {
    if (e === "input" || e === "change")
      return Na(t);
  }
  function Y_(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Kt = typeof Object.is == "function" ? Object.is : Y_;
  function yr(e, t) {
    if (Kt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), l = Object.keys(t);
    if (i.length !== l.length) return !1;
    for (l = 0; l < i.length; l++) {
      var c = i[l];
      if (!Yc.call(t, c) || !Kt(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function vs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Sm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function bm(e, t) {
    var i = Sm(e);
    e = 0;
    for (var l; i; ) {
      if (i.nodeType === 3) {
        if (l = e + i.textContent.length, e <= t && l >= t)
          return { node: i, offset: t - e };
        e = l;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = Sm(i);
    }
  }
  function Cm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Cm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _m(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = vs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = vs(e.document);
    }
    return t;
  }
  function hs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var X_ = ui && "documentMode" in document && 11 >= document.documentMode, dl = null, ys = null, xr = null, xs = !1;
  function Rm(e, t, i) {
    var l = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    xs || dl == null || dl !== vs(l) || (l = dl, "selectionStart" in l && hs(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), xr && yr(xr, l) || (xr = l, l = Nu(ys, "onSelect"), 0 < l.length && (t = new Ma(
      "onSelect",
      "select",
      null,
      t,
      i
    ), e.push({ event: t, listeners: l }), t.target = dl)));
  }
  function Oo(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var pl = {
    animationend: Oo("Animation", "AnimationEnd"),
    animationiteration: Oo("Animation", "AnimationIteration"),
    animationstart: Oo("Animation", "AnimationStart"),
    transitionrun: Oo("Transition", "TransitionRun"),
    transitionstart: Oo("Transition", "TransitionStart"),
    transitioncancel: Oo("Transition", "TransitionCancel"),
    transitionend: Oo("Transition", "TransitionEnd")
  }, Ss = {}, wm = {};
  ui && (wm = document.createElement("div").style, "AnimationEvent" in window || (delete pl.animationend.animation, delete pl.animationiteration.animation, delete pl.animationstart.animation), "TransitionEvent" in window || delete pl.transitionend.transition);
  function Do(e) {
    if (Ss[e]) return Ss[e];
    if (!pl[e]) return e;
    var t = pl[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in wm)
        return Ss[e] = t[i];
    return e;
  }
  var Em = Do("animationend"), Tm = Do("animationiteration"), Om = Do("animationstart"), Z_ = Do("transitionrun"), Q_ = Do("transitionstart"), J_ = Do("transitioncancel"), Dm = Do("transitionend"), Mm = /* @__PURE__ */ new Map(), bs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bs.push("scrollEnd");
  function Sn(e, t) {
    Mm.set(e, t), To(t, [e]);
  }
  var W_ = 0;
  function ci(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Rn.identifierPrefix;
    var i = W_++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function Am(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, i = zl;
    if (i !== null)
      for (var l = 0; l < i.length; l++) {
        var c = e[i[l]];
        if (c != null) {
          if (c === "none") return "none";
          t = t == null ? c : t + (" " + c);
        }
      }
    return t ?? e.default;
  }
  function si(e, t) {
    return e = Am(e), t = Am(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var za = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, an = [], gl = 0, Cs = 0;
  function ja() {
    for (var e = gl, t = Cs = gl = 0; t < e; ) {
      var i = an[t];
      an[t++] = null;
      var l = an[t];
      an[t++] = null;
      var c = an[t];
      an[t++] = null;
      var s = an[t];
      if (an[t++] = null, l !== null && c !== null) {
        var m = l.pending;
        m === null ? c.next = c : (c.next = m.next, m.next = c), l.pending = c;
      }
      s !== 0 && Nm(i, c, s);
    }
  }
  function Pa(e, t, i, l) {
    an[gl++] = e, an[gl++] = t, an[gl++] = i, an[gl++] = l, Cs |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function _s(e, t, i, l) {
    return Pa(e, t, i, l), Ha(e);
  }
  function Mo(e, t) {
    return Pa(e, null, null, t), Ha(e);
  }
  function Nm(e, t, i) {
    e.lanes |= i;
    var l = e.alternate;
    l !== null && (l.lanes |= i);
    for (var c = !1, s = e.return; s !== null; )
      s.childLanes |= i, l = s.alternate, l !== null && (l.childLanes |= i), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (c = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, c && t !== null && (c = 31 - qt(i), e = s.hiddenUpdates, l = e[c], l === null ? e[c] = [t] : l.push(t), t.lane = i | 536870912), s) : null;
  }
  function Ha(e) {
    if (50 < Br)
      throw Br = 0, wu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ml = {};
  function eR(e, t, i, l) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, i, l) {
    return new eR(e, t, i, l);
  }
  function Rs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function fi(e, t) {
    var i = e.alternate;
    return i === null ? (i = jt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function zm(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ua(e, t, i, l, c, s) {
    var m = 0;
    if (l = e, typeof l == "function") Rs(l) && (m = 1);
    else if (typeof l == "string")
      m = O1(
        e,
        i,
        ln.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case ye:
          return e = jt(31, i, t, c), e.elementType = ye, e.lanes = s, e;
        case F:
          return Ao(i.children, c, s, t);
        case Z:
          m = 8, c |= 24;
          break;
        case ce:
          return e = jt(12, i, t, c | 2), e.elementType = ce, e.lanes = s, e;
        case ie:
          return e = jt(13, i, t, c), e.elementType = ie, e.lanes = s, e;
        case ee:
          return e = jt(19, i, t, c), e.elementType = ee, e.lanes = s, e;
        case Ae:
        case M:
          return e = c | 32, e = jt(30, i, t, e), e.elementType = M, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case pe:
                m = 10;
                break e;
              case se:
                m = 9;
                break e;
              case Q:
                m = 11;
                break e;
              case ae:
                m = 14;
                break e;
              case te:
                m = 16, l = null;
                break e;
            }
          m = 29, i = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = jt(m, i, t, c), t.elementType = e, t.type = l, t.lanes = s, t;
  }
  function Ao(e, t, i, l) {
    return e = jt(7, e, l, t), e.lanes = i, e;
  }
  function ws(e, t, i) {
    return e = jt(6, e, null, t), e.lanes = i, e;
  }
  function jm(e) {
    var t = jt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Es(e, t, i) {
    return t = jt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = i, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Pm = /* @__PURE__ */ new WeakMap();
  function un(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = Pm.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: Dg(t)
      }, Pm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Dg(t)
    };
  }
  var vl = [], hl = 0, La = null, Sr = 0, cn = [], sn = 0, Bi = null, zn = 1, jn = "";
  function di(e, t) {
    vl[hl++] = Sr, vl[hl++] = La, La = e, Sr = t;
  }
  function Hm(e, t, i) {
    cn[sn++] = zn, cn[sn++] = jn, cn[sn++] = Bi, Bi = e;
    var l = zn;
    e = jn;
    var c = 32 - qt(l) - 1;
    l &= ~(1 << c), i += 1;
    var s = 32 - qt(t) + c;
    if (30 < s) {
      var m = c - c % 5;
      s = (l & (1 << m) - 1).toString(32), l >>= m, c -= m, zn = 1 << 32 - qt(t) + c | i << c | l, jn = s + e;
    } else
      zn = 1 << s | i << c | l, jn = e;
  }
  function $a(e) {
    e.return !== null && (di(e, 1), Hm(e, 1, 0));
  }
  function Ts(e) {
    for (; e === La; )
      La = vl[--hl], vl[hl] = null, Sr = vl[--hl], vl[hl] = null;
    for (; e === Bi; )
      Bi = cn[--sn], cn[sn] = null, jn = cn[--sn], cn[sn] = null, zn = cn[--sn], cn[sn] = null;
  }
  function Um(e, t) {
    cn[sn++] = zn, cn[sn++] = jn, cn[sn++] = Bi, zn = t.id, jn = t.overflow, Bi = e;
  }
  var gt = null, qe = null, we = !1, Ii = null, fn = !1, Os = Error(a(519));
  function ki(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw br(un(t, e)), Os;
  }
  function Lm(e) {
    var t = e.stateNode, i = e.type, l = e.memoizedProps;
    switch (t[yt] = e, t[zt] = l, i) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < kr.length; i++)
          Te(kr[i], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Zg(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), Jg(t, l.value, l.defaultValue, l.children);
    }
    i = l.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || l.suppressHydrationWarning === !0 || ly(t.textContent, i) ? (l.popover != null && (Te("beforetoggle", t), Te("toggle", t)), l.onScroll != null && Te("scroll", t), l.onScrollEnd != null && Te("scrollend", t), l.onClick != null && (t.onclick = Nn), t = !0) : t = !1, t || ki(e, !0);
  }
  function Va(e) {
    for (gt = e.return; gt; )
      switch (gt.tag) {
        case 5:
        case 31:
        case 13:
          fn = !1;
          return;
        case 27:
        case 3:
          fn = !0;
          return;
        default:
          gt = gt.return;
      }
  }
  function yl(e) {
    if (e !== gt) return !1;
    if (!we) return Va(e), we = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || ld(e.type, e.memoizedProps)), i = !i), i && qe && ki(e), Va(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = Ry(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = Ry(e);
    } else
      t === 27 ? (t = qe, lo(e.type) ? (e = gd, gd = null, qe = e) : qe = t) : qe = gt ? pn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function No() {
    qe = gt = null, we = !1;
  }
  function Ds() {
    var e = Ii;
    return e !== null && (Ut === null ? Ut = e : Ut.push.apply(
      Ut,
      e
    ), Ii = null), e;
  }
  function br(e) {
    Ii === null ? Ii = [e] : Ii.push(e);
  }
  var Ms = dt(null), zo = null, pi = null;
  function Gi(e, t, i) {
    ze(Ms, t._currentValue), t._currentValue = i;
  }
  function gi(e) {
    e._currentValue = Ms.current, Ye(Ms);
  }
  function Ba(e, t, i) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function As(e, t, i, l) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var s = c.dependencies;
      if (s !== null) {
        var m = c.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var C = s;
          s = c;
          for (var O = 0; O < t.length; O++)
            if (C.context === t[O]) {
              s.lanes |= i, C = s.alternate, C !== null && (C.lanes |= i), Ba(
                s.return,
                i,
                e
              ), l || (m = null);
              break e;
            }
          s = C.next;
        }
      } else if (c.tag === 18) {
        if (m = c.return, m === null) throw Error(a(341));
        m.lanes |= i, s = m.alternate, s !== null && (s.lanes |= i), Ba(m, i, e), m = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= i, m = c.alternate, m !== null && (m.lanes |= i), Ba(
          c.return,
          i,
          e
        ), m = c.child, m = m !== null ? m.sibling : null) : m = c.child;
      if (m !== null) m.return = c;
      else
        for (m = c; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (c = m.sibling, c !== null) {
            c.return = m.return, m = c;
            break;
          }
          m = m.return;
        }
      c = m;
    }
  }
  function jo(e, t, i, l) {
    e = null;
    for (var c = t, s = !1; c !== null; ) {
      if (!s) {
        if ((c.flags & 524288) !== 0) s = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var m = c.alternate;
        if (m === null) throw Error(a(387));
        if (m = m.memoizedProps, m !== null) {
          var C = c.type;
          Kt(c.pendingProps.value, m.value) || (e !== null ? e.push(C) : e = [C]);
        }
      } else if (c === li.current) {
        if (m = c.alternate, m === null) throw Error(a(387));
        m.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(kl) : e = [kl]);
      }
      c = c.return;
    }
    return e !== null && As(
      t,
      e,
      i,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Ia(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Kt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Po(e) {
    zo = e, pi = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function xt(e) {
    return $m(zo, e);
  }
  function ka(e, t) {
    return zo === null && Po(e), $m(e, t);
  }
  function $m(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, pi === null) {
      if (e === null) throw Error(a(308));
      pi = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else pi = pi.next = t;
    return i;
  }
  var tR = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(i, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(i) {
        return i();
      });
    };
  }, nR = n.unstable_scheduleCallback, iR = n.unstable_NormalPriority, ot = {
    $$typeof: pe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ns() {
    return {
      controller: new tR(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Cr(e) {
    e.refCount--, e.refCount === 0 && nR(iR, function() {
      e.controller.abort();
    });
  }
  function Vm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        i.indexOf(l) === -1 && i.push(l);
      }
    }
  }
  var _r = null;
  function oR(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Rr = null, zs = 0, Ho = 0, xl = null;
  function lR(e, t) {
    if (Rr === null) {
      var i = Rr = [];
      zs = 0, Ho = Zf(), xl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          i.push(l);
        }
      };
    }
    return zs++, t.then(Bm, Bm), t;
  }
  function Bm() {
    if (--zs === 0 && (_r = null, Rr !== null)) {
      xl !== null && (xl.status = "fulfilled");
      var e = Rr;
      Rr = null, Ho = 0, xl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function rR(e, t) {
    var i = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        i.push(c);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var c = 0; c < i.length; c++) (0, i[c])(t);
      },
      function(c) {
        for (l.status = "rejected", l.reason = c, c = 0; c < i.length; c++)
          (0, i[c])(void 0);
      }
    ), l;
  }
  var Im = W.S;
  W.S = function(e, t) {
    if (jh = kt(), typeof t == "object" && t !== null && typeof t.then == "function" && lR(e, t), _r !== null)
      for (var i = Ul; i !== null; )
        Vm(i, _r), i = i.next;
    if (i = e.types, i !== null) {
      for (var l = Ul; l !== null; )
        Vm(l, i), l = l.next;
      if (Ho !== 0) {
        l = _r, l === null && (l = _r = []);
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          l.indexOf(s) === -1 && l.push(s);
        }
      }
    }
    Im !== null && Im(e, t);
  };
  var Uo = dt(null);
  function js() {
    var e = Uo.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function Ga(e, t) {
    t === null ? ze(Uo, Uo.current) : ze(Uo, t.pool);
  }
  function km() {
    var e = js();
    return e === null ? null : { parent: ot._currentValue, pool: e };
  }
  var Sl = Error(a(460)), Ps = Error(a(474)), qa = Error(a(542)), Fa = { then: function() {
  } };
  function Gm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function qm(e, t, i) {
    switch (i = e[i], i === void 0 ? e.push(t) : i !== t && (t.then(Nn, Nn), t = i), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Km(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Nn, Nn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(a(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var c = t;
                c.status = "fulfilled", c.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var c = t;
                c.status = "rejected", c.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Km(e), e;
        }
        throw $o = t, Sl;
    }
  }
  function Lo(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? ($o = i, Sl) : i;
    }
  }
  var $o = null;
  function Fm() {
    if ($o === null) throw Error(a(459));
    var e = $o;
    return $o = null, e;
  }
  function Km(e) {
    if (e === Sl || e === qa)
      throw Error(a(483));
  }
  var bl = null, wr = 0;
  function Ka(e) {
    var t = wr;
    return wr += 1, bl === null && (bl = []), qm(bl, e, t);
  }
  function qi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ya(e, t) {
    throw t.$$typeof === K ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(
      a(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ym(e) {
    function t(U, D) {
      if (e) {
        var B = U.deletions;
        B === null ? (U.deletions = [D], U.flags |= 16) : B.push(D);
      }
    }
    function i(U, D) {
      if (!e) return null;
      for (; D !== null; )
        t(U, D), D = D.sibling;
      return null;
    }
    function l(U) {
      for (var D = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? D.set(U.index, U) : D.set(U.key, U), U = U.sibling;
      return D;
    }
    function c(U, D) {
      return U = fi(U, D), U.index = 0, U.sibling = null, U;
    }
    function s(U, D, B) {
      return U.index = B, e ? (B = U.alternate, B !== null ? (B = B.index, B < D ? (U.flags |= 2, D) : B) : (U.flags |= 134217730, D)) : (U.flags |= 1048576, D);
    }
    function m(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function C(U, D, B, Y) {
      return D === null || D.tag !== 6 ? (D = ws(B, U.mode, Y), D.return = U, D) : (D = c(D, B), D.return = U, D);
    }
    function O(U, D, B, Y) {
      var ue = B.type;
      return ue === F ? (U = k(
        U,
        D,
        B.props.children,
        Y,
        B.key
      ), qi(U, B), U) : D !== null && (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === te && Lo(ue) === D.type) ? (D = c(D, B.props), qi(D, B), D.return = U, D) : (D = Ua(
        B.type,
        B.key,
        B.props,
        null,
        U.mode,
        Y
      ), qi(D, B), D.return = U, D);
    }
    function L(U, D, B, Y) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== B.containerInfo || D.stateNode.implementation !== B.implementation ? (D = Es(B, U.mode, Y), D.return = U, D) : (D = c(D, B.children || []), D.return = U, D);
    }
    function k(U, D, B, Y, ue) {
      return D === null || D.tag !== 7 ? (D = Ao(
        B,
        U.mode,
        Y,
        ue
      ), D.return = U, D) : (D = c(D, B), D.return = U, D);
    }
    function X(U, D, B) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = ws(
          "" + D,
          U.mode,
          B
        ), D.return = U, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case N:
            return B = Ua(
              D.type,
              D.key,
              D.props,
              null,
              U.mode,
              B
            ), qi(B, D), B.return = U, B;
          case G:
            return D = Es(
              D,
              U.mode,
              B
            ), D.return = U, D;
          case te:
            return D = Lo(D), X(U, D, B);
        }
        if (q(D) || re(D))
          return D = Ao(
            D,
            U.mode,
            B,
            null
          ), D.return = U, D;
        if (typeof D.then == "function")
          return X(U, Ka(D), B);
        if (D.$$typeof === pe)
          return X(
            U,
            ka(U, D),
            B
          );
        Ya(U, D);
      }
      return null;
    }
    function j(U, D, B, Y) {
      var ue = D !== null ? D.key : null;
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return ue !== null ? null : C(U, D, "" + B, Y);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case N:
            return B.key === ue ? O(U, D, B, Y) : null;
          case G:
            return B.key === ue ? L(U, D, B, Y) : null;
          case te:
            return B = Lo(B), j(U, D, B, Y);
        }
        if (q(B) || re(B))
          return ue !== null ? null : k(U, D, B, Y, null);
        if (typeof B.then == "function")
          return j(
            U,
            D,
            Ka(B),
            Y
          );
        if (B.$$typeof === pe)
          return j(
            U,
            D,
            ka(U, B),
            Y
          );
        Ya(U, B);
      }
      return null;
    }
    function I(U, D, B, Y, ue) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return U = U.get(B) || null, C(D, U, "" + Y, ue);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case N:
            return U = U.get(
              Y.key === null ? B : Y.key
            ) || null, O(D, U, Y, ue);
          case G:
            return U = U.get(
              Y.key === null ? B : Y.key
            ) || null, L(D, U, Y, ue);
          case te:
            return Y = Lo(Y), I(
              U,
              D,
              B,
              Y,
              ue
            );
        }
        if (q(Y) || re(Y))
          return U = U.get(B) || null, k(D, U, Y, ue, null);
        if (typeof Y.then == "function")
          return I(
            U,
            D,
            B,
            Ka(Y),
            ue
          );
        if (Y.$$typeof === pe)
          return I(
            U,
            D,
            B,
            ka(D, Y),
            ue
          );
        Ya(D, Y);
      }
      return null;
    }
    function ne(U, D, B, Y) {
      for (var ue = null, Me = null, de = D, ge = D = 0, at = null; de !== null && ge < B.length; ge++) {
        de.index > ge ? (at = de, de = null) : at = de.sibling;
        var Ne = j(
          U,
          de,
          B[ge],
          Y
        );
        if (Ne === null) {
          de === null && (de = at);
          break;
        }
        e && de && Ne.alternate === null && t(U, de), D = s(Ne, D, ge), Me === null ? ue = Ne : Me.sibling = Ne, Me = Ne, de = at;
      }
      if (ge === B.length)
        return i(U, de), we && di(U, ge), ue;
      if (de === null) {
        for (; ge < B.length; ge++)
          de = X(U, B[ge], Y), de !== null && (D = s(
            de,
            D,
            ge
          ), Me === null ? ue = de : Me.sibling = de, Me = de);
        return we && di(U, ge), ue;
      }
      for (de = l(de); ge < B.length; ge++)
        at = I(
          de,
          U,
          ge,
          B[ge],
          Y
        ), at !== null && (e && (Ne = at.alternate, Ne !== null && de.delete(Ne.key === null ? ge : Ne.key)), D = s(
          at,
          D,
          ge
        ), Me === null ? ue = at : Me.sibling = at, Me = at);
      return e && de.forEach(function(so) {
        return t(U, so);
      }), we && di(U, ge), ue;
    }
    function fe(U, D, B, Y) {
      if (B == null) throw Error(a(151));
      for (var ue = null, Me = null, de = D, ge = D = 0, at = null, Ne = B.next(); de !== null && !Ne.done; ge++, Ne = B.next()) {
        de.index > ge ? (at = de, de = null) : at = de.sibling;
        var so = j(U, de, Ne.value, Y);
        if (so === null) {
          de === null && (de = at);
          break;
        }
        e && de && so.alternate === null && t(U, de), D = s(so, D, ge), Me === null ? ue = so : Me.sibling = so, Me = so, de = at;
      }
      if (Ne.done)
        return i(U, de), we && di(U, ge), ue;
      if (de === null) {
        for (; !Ne.done; ge++, Ne = B.next())
          Ne = X(U, Ne.value, Y), Ne !== null && (D = s(Ne, D, ge), Me === null ? ue = Ne : Me.sibling = Ne, Me = Ne);
        return we && di(U, ge), ue;
      }
      for (de = l(de); !Ne.done; ge++, Ne = B.next())
        Ne = I(de, U, ge, Ne.value, Y), Ne !== null && (e && (at = Ne.alternate, at !== null && de.delete(
          at.key === null ? ge : at.key
        )), D = s(Ne, D, ge), Me === null ? ue = Ne : Me.sibling = Ne, Me = Ne);
      return e && de.forEach(function(V1) {
        return t(U, V1);
      }), we && di(U, ge), ue;
    }
    function _e(U, D, B, Y) {
      if (typeof B == "object" && B !== null && B.type === F && B.key === null && B.props.ref === void 0 && (B = B.props.children), typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case N:
            e: {
              for (var ue = B.key; D !== null; ) {
                if (D.key === ue) {
                  if (ue = B.type, ue === F) {
                    if (D.tag === 7) {
                      i(
                        U,
                        D.sibling
                      ), Y = c(
                        D,
                        B.props.children
                      ), qi(Y, B), Y.return = U, U = Y;
                      break e;
                    }
                  } else if (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === te && Lo(ue) === D.type) {
                    i(
                      U,
                      D.sibling
                    ), Y = c(D, B.props), qi(Y, B), Y.return = U, U = Y;
                    break e;
                  }
                  i(U, D);
                  break;
                } else t(U, D);
                D = D.sibling;
              }
              B.type === F ? (Y = Ao(
                B.props.children,
                U.mode,
                Y,
                B.key
              ), qi(Y, B), Y.return = U, U = Y) : (Y = Ua(
                B.type,
                B.key,
                B.props,
                null,
                U.mode,
                Y
              ), qi(Y, B), Y.return = U, U = Y);
            }
            return m(U);
          case G:
            e: {
              for (ue = B.key; D !== null; ) {
                if (D.key === ue)
                  if (D.tag === 4 && D.stateNode.containerInfo === B.containerInfo && D.stateNode.implementation === B.implementation) {
                    i(
                      U,
                      D.sibling
                    ), Y = c(D, B.children || []), Y.return = U, U = Y;
                    break e;
                  } else {
                    i(U, D);
                    break;
                  }
                else t(U, D);
                D = D.sibling;
              }
              Y = Es(B, U.mode, Y), Y.return = U, U = Y;
            }
            return m(U);
          case te:
            return B = Lo(B), _e(
              U,
              D,
              B,
              Y
            );
        }
        if (q(B))
          return ne(
            U,
            D,
            B,
            Y
          );
        if (re(B)) {
          if (ue = re(B), typeof ue != "function") throw Error(a(150));
          return B = ue.call(B), fe(
            U,
            D,
            B,
            Y
          );
        }
        if (typeof B.then == "function")
          return _e(
            U,
            D,
            Ka(B),
            Y
          );
        if (B.$$typeof === pe)
          return _e(
            U,
            D,
            ka(U, B),
            Y
          );
        Ya(U, B);
      }
      return typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint" ? (B = "" + B, D !== null && D.tag === 6 ? (i(U, D.sibling), Y = c(D, B), Y.return = U, U = Y) : (i(U, D), Y = ws(B, U.mode, Y), Y.return = U, U = Y), m(U)) : i(U, D);
    }
    return function(U, D, B, Y) {
      try {
        wr = 0;
        var ue = _e(
          U,
          D,
          B,
          Y
        );
        return bl = null, ue;
      } catch (de) {
        if (de === Sl || de === qa) throw de;
        var Me = jt(29, de, null, U.mode);
        return Me.lanes = Y, Me.return = U, Me;
      } finally {
      }
    };
  }
  var Vo = Ym(!0), Xm = Ym(!1), Fi = !1;
  function Hs(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Us(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ki(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Yi(e, t, i) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Pe & 2) !== 0) {
      var c = l.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), l.pending = t, t = Ha(e), Nm(e, null, i), t;
    }
    return Pa(e, l, t, i), Ha(e);
  }
  function Er(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, i |= l, t.lanes = i, Hg(e, i);
    }
  }
  function Ls(e, t) {
    var i = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, i === l)) {
      var c = null, s = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var m = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          s === null ? c = s = m : s = s.next = m, i = i.next;
        } while (i !== null);
        s === null ? c = s = t : s = s.next = t;
      } else c = s = t;
      i = {
        baseState: l.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: s,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  var $s = !1;
  function Tr() {
    if ($s) {
      var e = xl;
      if (e !== null) throw e;
    }
  }
  function Or(e, t, i, l) {
    $s = !1;
    var c = e.updateQueue;
    Fi = !1;
    var s = c.firstBaseUpdate, m = c.lastBaseUpdate, C = c.shared.pending;
    if (C !== null) {
      c.shared.pending = null;
      var O = C, L = O.next;
      O.next = null, m === null ? s = L : m.next = L, m = O;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, C = k.lastBaseUpdate, C !== m && (C === null ? k.firstBaseUpdate = L : C.next = L, k.lastBaseUpdate = O));
    }
    if (s !== null) {
      var X = c.baseState;
      m = 0, k = L = O = null, C = s;
      do {
        var j = C.lane & -536870913, I = j !== C.lane;
        if (I ? (De & j) === j : (l & j) === j) {
          j !== 0 && j === Ho && ($s = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          e: {
            var ne = e, fe = C;
            j = t;
            var _e = i;
            switch (fe.tag) {
              case 1:
                if (ne = fe.payload, typeof ne == "function") {
                  X = ne.call(_e, X, j);
                  break e;
                }
                X = ne;
                break e;
              case 3:
                ne.flags = ne.flags & -65537 | 128;
              case 0:
                if (ne = fe.payload, j = typeof ne == "function" ? ne.call(_e, X, j) : ne, j == null) break e;
                X = $({}, X, j);
                break e;
              case 2:
                Fi = !0;
            }
          }
          j = C.callback, j !== null && (e.flags |= 64, I && (e.flags |= 8192), I = c.callbacks, I === null ? c.callbacks = [j] : I.push(j));
        } else
          I = {
            lane: j,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, k === null ? (L = k = I, O = X) : k = k.next = I, m |= j;
        if (C = C.next, C === null) {
          if (C = c.shared.pending, C === null)
            break;
          I = C, C = I.next, I.next = null, c.lastBaseUpdate = I, c.shared.pending = null;
        }
      } while (!0);
      k === null && (O = X), c.baseState = O, c.firstBaseUpdate = L, c.lastBaseUpdate = k, s === null && (c.shared.lanes = 0), to |= m, e.lanes = m, e.memoizedState = X;
    }
  }
  function Zm(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Qm(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        Zm(i[e], t);
  }
  var Xi = dt(null), Xa = dt(0);
  function Jm(e, t) {
    e = xi, ze(Xa, e), ze(Xi, t), xi = e | t.baseLanes;
  }
  function Vs() {
    ze(Xa, xi), ze(Xi, Xi.current);
  }
  function Bs() {
    xi = Xa.current, Ye(Xi), Ye(Xa);
  }
  var St = dt(null), Tt = null;
  function Zi(e) {
    var t = e.alternate;
    ze(bt, bt.current & 1), ze(St, e), Tt === null && (t === null || Xi.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function Is(e) {
    ze(bt, bt.current), ze(St, e), Tt === null && (Tt = e);
  }
  function Wm(e) {
    e.tag === 22 ? (ze(bt, bt.current), ze(St, e), Tt === null && (Tt = e)) : Qi();
  }
  function Qi() {
    ze(bt, bt.current), ze(St, St.current);
  }
  function Yt(e) {
    Ye(St), Tt === e && (Tt = null), Ye(bt);
  }
  var bt = dt(0);
  function Dr(e, t) {
    ze(St, St.current), ze(bt, t);
  }
  function ks(e) {
    Ye(bt), Ye(St), Tt === e && (Tt = null);
  }
  function Za(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || dd(i) || pd(i)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var mi = 0, Ce = null, ke = null, lt = null, Qa = !1, Cl = !1, Bo = !1, Ja = 0, Mr = 0, _l = null, aR = 0;
  function Je() {
    throw Error(a(321));
  }
  function Gs(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!Kt(e[i], t[i])) return !1;
    return !0;
  }
  function qs(e, t, i, l, c, s) {
    return mi = s, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Hv : Uv, Bo = !1, s = i(l, c), Bo = !1, Cl && (s = tv(
      t,
      i,
      l,
      c
    )), ev(e), s;
  }
  function ev(e) {
    W.H = lu;
    var t = ke !== null && ke.next !== null;
    if (mi = 0, lt = ke = Ce = null, Qa = !1, Mr = 0, _l = null, t) throw Error(a(300));
    e === null || rt || (e = e.dependencies, e !== null && Ia(e) && (rt = !0));
  }
  function tv(e, t, i, l) {
    Ce = e;
    var c = 0;
    do {
      if (Cl && (_l = null), Mr = 0, Cl = !1, 25 <= c) throw Error(a(301));
      if (c += 1, lt = ke = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      W.H = mR, s = t(i, l);
    } while (Cl);
    return s;
  }
  function uR() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ar(t) : t, e = e.useState()[0], (ke !== null ? ke.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Fs() {
    var e = Ja !== 0;
    return Ja = 0, e;
  }
  function Ks(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function Ys(e) {
    if (Qa) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Qa = !1;
    }
    mi = 0, lt = ke = Ce = null, Cl = !1, Mr = Ja = 0, _l = null;
  }
  function Mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return lt === null ? Ce.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function tt() {
    if (ke === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = lt === null ? Ce.memoizedState : lt.next;
    if (t !== null)
      lt = t, ke = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(a(467)) : Error(a(310));
      ke = e, e = {
        memoizedState: ke.memoizedState,
        baseState: ke.baseState,
        baseQueue: ke.baseQueue,
        queue: ke.queue,
        next: null
      }, lt === null ? Ce.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function Wa() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ar(e) {
    var t = Mr;
    return Mr += 1, _l === null && (_l = []), e = qm(_l, e, t), t = Ce, (lt === null ? t.memoizedState : lt.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Hv : Uv), e;
  }
  function eu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ar(e);
      if (e.$$typeof === J) return;
      if (e.$$typeof === pe) return xt(e);
    }
    throw Error(a(438, String(e)));
  }
  function Xs(e) {
    var t = null, i = Ce.updateQueue;
    if (i !== null && (t = i.memoCache), t == null) {
      var l = Ce.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = Wa(), Ce.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), l = 0; l < e; l++)
        i[l] = Le;
    return t.index++, i;
  }
  function vi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function tu(e) {
    var t = tt();
    return Zs(t, ke, e);
  }
  function Zs(e, t, i) {
    var l = e.queue;
    if (l === null) throw Error(a(311));
    l.lastRenderedReducer = i;
    var c = e.baseQueue, s = l.pending;
    if (s !== null) {
      if (c !== null) {
        var m = c.next;
        c.next = s.next, s.next = m;
      }
      t.baseQueue = c = s, l.pending = null;
    }
    if (s = e.baseState, c === null) e.memoizedState = s;
    else {
      t = c.next;
      var C = m = null, O = null, L = t, k = !1;
      do {
        var X = L.lane & -536870913;
        if (X !== L.lane ? (De & X) === X : (mi & X) === X) {
          var j = L.revertLane;
          if (j === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), X === Ho && (k = !0);
          else if ((mi & j) === j) {
            L = L.next, j === Ho && (k = !0);
            continue;
          } else
            X = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, O === null ? (C = O = X, m = s) : O = O.next = X, Ce.lanes |= j, to |= j;
          X = L.action, Bo && i(s, X), s = L.hasEagerState ? L.eagerState : i(s, X);
        } else
          j = {
            lane: X,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, O === null ? (C = O = j, m = s) : O = O.next = j, Ce.lanes |= X, to |= X;
        L = L.next;
      } while (L !== null && L !== t);
      if (O === null ? m = s : O.next = C, !Kt(s, e.memoizedState) && (rt = !0, k && (i = xl, i !== null)))
        throw i;
      e.memoizedState = s, e.baseState = m, e.baseQueue = O, l.lastRenderedState = s;
    }
    return c === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Qs(e) {
    var t = tt(), i = t.queue;
    if (i === null) throw Error(a(311));
    i.lastRenderedReducer = e;
    var l = i.dispatch, c = i.pending, s = t.memoizedState;
    if (c !== null) {
      i.pending = null;
      var m = c = c.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== c);
      Kt(s, t.memoizedState) || (rt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), i.lastRenderedState = s;
    }
    return [s, l];
  }
  function nv(e, t, i) {
    var l = Ce, c = tt(), s = we;
    if (s) {
      if (i === void 0) throw Error(a(407));
      i = i();
    } else i = t();
    var m = !Kt(
      (ke || c).memoizedState,
      i
    );
    if (m && (c.memoizedState = i, rt = !0), c = c.queue, ef(lv.bind(null, l, c, e), [
      e
    ]), e = c.getSnapshot !== t || m || lt !== null && (lt.memoizedState.tag & 1) !== 0, Rl(
      e ? 9 : 8,
      { destroy: void 0 },
      ov.bind(null, l, c, i, t),
      null
    ), e) {
      if (l.flags |= 2048, Ge === null) throw Error(a(349));
      s || (mi & 127) !== 0 || iv(l, t, i);
    }
    return i;
  }
  function iv(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ce.updateQueue, t === null ? (t = Wa(), Ce.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function ov(e, t, i, l) {
    t.value = i, t.getSnapshot = l, rv(t) && av(e);
  }
  function lv(e, t, i) {
    return i(function() {
      rv(t) && av(e);
    });
  }
  function rv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Kt(e, i);
    } catch {
      return !0;
    }
  }
  function av(e) {
    var t = Mo(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function Js(e) {
    var t = Mt();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), Bo) {
        Li(!0);
        try {
          i();
        } finally {
          Li(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vi,
      lastRenderedState: e
    }, t;
  }
  function uv(e, t, i, l) {
    return e.baseState = i, Zs(
      e,
      ke,
      typeof l == "function" ? l : vi
    );
  }
  function cR(e, t, i, l, c) {
    if (ou(e)) throw Error(a(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          s.listeners.push(m);
        }
      };
      W.T !== null ? i(!0) : s.isTransition = !1, l(s), i = t.pending, i === null ? (s.next = t.pending = s, cv(t, s)) : (s.next = i.next, t.pending = i.next = s);
    }
  }
  function cv(e, t) {
    var i = t.action, l = t.payload, c = e.state;
    if (t.isTransition) {
      var s = W.T, m = {};
      m.types = s !== null ? s.types : null, W.T = m;
      try {
        var C = i(c, l), O = W.S;
        O !== null && O(m, C), sv(e, t, C);
      } catch (L) {
        Ws(e, t, L);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), W.T = s;
      }
    } else
      try {
        s = i(c, l), sv(e, t, s);
      } catch (L) {
        Ws(e, t, L);
      }
  }
  function sv(e, t, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(l) {
        fv(e, t, l);
      },
      function(l) {
        return Ws(e, t, l);
      }
    ) : fv(e, t, i);
  }
  function fv(e, t, i) {
    t.status = "fulfilled", t.value = i, dv(t), e.state = i, t = e.pending, t !== null && (i = t.next, i === t ? e.pending = null : (i = i.next, t.next = i, cv(e, i)));
  }
  function Ws(e, t, i) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = i, dv(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function dv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function pv(e, t) {
    return t;
  }
  function gv(e, t) {
    if (we) {
      var i = Ge.formState;
      if (i !== null) {
        e: {
          var l = Ce;
          if (we) {
            if (qe) {
              t: {
                for (var c = qe, s = fn; c.nodeType !== 8; ) {
                  if (!s) {
                    c = null;
                    break t;
                  }
                  if (c = pn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                s = c.data, c = s === "F!" || s === "F" ? c : null;
              }
              if (c) {
                qe = pn(
                  c.nextSibling
                ), l = c.data === "F!";
                break e;
              }
            }
            ki(l);
          }
          l = !1;
        }
        l && (t = i[0]);
      }
    }
    return i = Mt(), i.memoizedState = i.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pv,
      lastRenderedState: t
    }, i.queue = l, i = zv.bind(
      null,
      Ce,
      l
    ), l.dispatch = i, l = Js(!1), s = rf.bind(
      null,
      Ce,
      !1,
      l.queue
    ), l = Mt(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = c, i = cR.bind(
      null,
      Ce,
      c,
      s,
      i
    ), c.dispatch = i, l.memoizedState = e, [t, i, !1];
  }
  function mv(e) {
    var t = tt();
    return vv(t, ke, e);
  }
  function vv(e, t, i) {
    if (t = Zs(
      e,
      t,
      pv
    )[0], e = tu(vi)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Ar(t);
      } catch (m) {
        throw m === Sl ? qa : m;
      }
    else l = t;
    t = tt();
    var c = t.queue, s = c.dispatch;
    return i !== t.memoizedState && (Ce.flags |= 2048, Rl(
      9,
      { destroy: void 0 },
      sR.bind(null, c, i),
      null
    )), [l, s, e];
  }
  function sR(e, t) {
    e.action = t;
  }
  function hv(e) {
    var t = tt(), i = ke;
    if (i !== null)
      return vv(t, i, e);
    tt(), t = t.memoizedState, i = tt();
    var l = i.queue.dispatch;
    return i.memoizedState = e, [t, l, !1];
  }
  function Rl(e, t, i, l) {
    return e = { tag: e, create: i, deps: l, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Wa(), Ce.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (l = i.next, i.next = e, e.next = l, t.lastEffect = e), e;
  }
  function yv() {
    return tt().memoizedState;
  }
  function nu(e, t, i, l) {
    var c = Mt();
    Ce.flags |= e, c.memoizedState = Rl(
      1 | t,
      { destroy: void 0 },
      i,
      l === void 0 ? null : l
    );
  }
  function iu(e, t, i, l) {
    var c = tt();
    l = l === void 0 ? null : l;
    var s = c.memoizedState.inst;
    ke !== null && l !== null && Gs(l, ke.memoizedState.deps) ? c.memoizedState = Rl(t, s, i, l) : (Ce.flags |= e, c.memoizedState = Rl(
      1 | t,
      s,
      i,
      l
    ));
  }
  function xv(e, t) {
    nu(8390656, 8, e, t);
  }
  function ef(e, t) {
    iu(2048, 8, e, t);
  }
  function fR(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Wa(), Ce.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function Sv(e) {
    var t = tt().memoizedState;
    return fR({ ref: t, nextImpl: e }), function() {
      if ((Pe & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function bv(e, t) {
    return iu(4, 2, e, t);
  }
  function Cv(e, t) {
    return iu(4, 4, e, t);
  }
  function _v(e, t) {
    if (typeof t == "function") {
      e = e();
      var i = t(e);
      return function() {
        typeof i == "function" ? i() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Rv(e, t, i) {
    i = i != null ? i.concat([e]) : null, iu(4, 4, _v.bind(null, t, e), i);
  }
  function tf() {
  }
  function wv(e, t) {
    var i = tt();
    t = t === void 0 ? null : t;
    var l = i.memoizedState;
    return t !== null && Gs(t, l[1]) ? l[0] : (i.memoizedState = [e, t], e);
  }
  function Ev(e, t) {
    var i = tt();
    t = t === void 0 ? null : t;
    var l = i.memoizedState;
    if (t !== null && Gs(t, l[1]))
      return l[0];
    if (l = e(), Bo) {
      Li(!0);
      try {
        e();
      } finally {
        Li(!1);
      }
    }
    return i.memoizedState = [l, t], l;
  }
  function nf(e, t, i) {
    return i === void 0 || (mi & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = Hh(), Ce.lanes |= e, to |= e, i);
  }
  function Tv(e, t, i, l) {
    return Kt(i, t) ? i : Xi.current !== null ? (e = nf(e, i, l), Kt(e, t) || (rt = !0), e) : (mi & 106) === 0 || (mi & 1073741824) !== 0 && (De & 261930) === 0 ? (rt = !0, e.memoizedState = i) : (e = Hh(), Ce.lanes |= e, to |= e, t);
  }
  function Ov(e, t, i, l, c) {
    var s = le.p;
    le.p = s !== 0 && 8 > s ? s : 8;
    var m = W.T, C = {};
    C.types = m !== null ? m.types : null, W.T = C, rf(e, !1, t, i);
    try {
      var O = c(), L = W.S;
      if (L !== null && L(C, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var k = rR(
          O,
          l
        );
        Nr(
          e,
          t,
          k,
          Jt(e)
        );
      } else
        Nr(
          e,
          t,
          l,
          Jt(e)
        );
    } catch (X) {
      Nr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: X },
        Jt()
      );
    } finally {
      le.p = s, m !== null && C.types !== null && (m.types = C.types), W.T = m;
    }
  }
  function dR() {
  }
  function of(e, t, i, l) {
    if (e.tag !== 5) throw Error(a(476));
    var c = Dv(e).queue;
    Ov(
      e,
      c,
      t,
      me,
      i === null ? dR : function() {
        return Mv(e), i(l);
      }
    );
  }
  function Dv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: me,
      baseState: me,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vi,
        lastRenderedState: me
      },
      next: null
    };
    var i = {};
    return t.next = {
      memoizedState: i,
      baseState: i,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: vi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Mv(e) {
    var t = Dv(e);
    t.next === null && (t = e.alternate.memoizedState), Nr(
      e,
      t.next.queue,
      {},
      Jt()
    );
  }
  function lf() {
    return xt(kl);
  }
  function Av() {
    return tt().memoizedState;
  }
  function Nv() {
    return tt().memoizedState;
  }
  function pR(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = Jt();
          e = Ki(i);
          var l = Yi(t, e, i);
          l !== null && (Lt(l, t, i), Er(l, t, i)), t = { cache: Ns() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function gR(e, t, i) {
    var l = Jt();
    i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ou(e) ? jv(t, i) : (i = _s(e, t, i, l), i !== null && (Lt(i, e, l), Pv(i, t, l)));
  }
  function zv(e, t, i) {
    var l = Jt();
    Nr(e, t, i, l);
  }
  function Nr(e, t, i, l) {
    var c = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ou(e)) jv(t, c);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, C = s(m, i);
          if (c.hasEagerState = !0, c.eagerState = C, Kt(C, m))
            return Pa(e, t, c, 0), Ge === null && ja(), !1;
        } catch {
        } finally {
        }
      if (i = _s(e, t, c, l), i !== null)
        return Lt(i, e, l), Pv(i, t, l), !0;
    }
    return !1;
  }
  function rf(e, t, i, l) {
    if (l = {
      lane: 2,
      revertLane: Zf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ou(e)) {
      if (t) throw Error(a(479));
    } else
      t = _s(
        e,
        i,
        l,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function ou(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function jv(e, t) {
    Cl = Qa = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Pv(e, t, i) {
    if ((i & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, i |= l, t.lanes = i, Hg(e, i);
    }
  }
  var lu = {
    readContext: xt,
    use: eu,
    useCallback: Je,
    useContext: Je,
    useEffect: Je,
    useImperativeHandle: Je,
    useLayoutEffect: Je,
    useInsertionEffect: Je,
    useMemo: Je,
    useReducer: Je,
    useRef: Je,
    useState: Je,
    useDebugValue: Je,
    useDeferredValue: Je,
    useTransition: Je,
    useSyncExternalStore: Je,
    useId: Je,
    useHostTransitionStatus: Je,
    useFormState: Je,
    useActionState: Je,
    useOptimistic: Je,
    useMemoCache: Je,
    useCacheRefresh: Je,
    useEffectEvent: Je
  }, Hv = {
    readContext: xt,
    use: eu,
    useCallback: function(e, t) {
      return Mt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: xt,
    useEffect: xv,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, nu(
        4194308,
        4,
        _v.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return nu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      nu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = Mt();
      t = t === void 0 ? null : t;
      var l = e();
      if (Bo) {
        Li(!0);
        try {
          e();
        } finally {
          Li(!1);
        }
      }
      return i.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, i) {
      var l = Mt();
      if (i !== void 0) {
        var c = i(t);
        if (Bo) {
          Li(!0);
          try {
            i(t);
          } finally {
            Li(!1);
          }
        }
      } else c = t;
      return l.memoizedState = l.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, l.queue = e, e = e.dispatch = gR.bind(
        null,
        Ce,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Mt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Js(e);
      var t = e.queue, i = zv.bind(null, Ce, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = Mt();
      return nf(i, e, t);
    },
    useTransition: function() {
      var e = Js(!1);
      return e = Ov.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Mt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var l = Ce, c = Mt();
      if (we) {
        if (i === void 0)
          throw Error(a(407));
        i = i();
      } else {
        if (i = t(), Ge === null)
          throw Error(a(349));
        (De & 127) !== 0 || iv(l, t, i);
      }
      c.memoizedState = i;
      var s = { value: i, getSnapshot: t };
      return c.queue = s, xv(lv.bind(null, l, s, e), [
        e
      ]), l.flags |= 2048, Rl(
        9,
        { destroy: void 0 },
        ov.bind(
          null,
          l,
          s,
          i,
          t
        ),
        null
      ), i;
    },
    useId: function() {
      var e = Mt(), t = Ge.identifierPrefix;
      if (we) {
        var i = jn, l = zn;
        i = (l & ~(1 << 32 - qt(l) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Ja++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = aR++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: lf,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(e) {
      var t = Mt();
      t.memoizedState = t.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = i, t = rf.bind(
        null,
        Ce,
        !0,
        i
      ), i.dispatch = t, [e, t];
    },
    useMemoCache: Xs,
    useCacheRefresh: function() {
      return Mt().memoizedState = pR.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Mt(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((Pe & 2) !== 0)
          throw Error(a(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Uv = {
    readContext: xt,
    use: eu,
    useCallback: wv,
    useContext: xt,
    useEffect: ef,
    useImperativeHandle: Rv,
    useInsertionEffect: bv,
    useLayoutEffect: Cv,
    useMemo: Ev,
    useReducer: tu,
    useRef: yv,
    useState: function() {
      return tu(vi);
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = tt();
      return Tv(
        i,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = tu(vi)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ar(e),
        t
      ];
    },
    useSyncExternalStore: nv,
    useId: Av,
    useHostTransitionStatus: lf,
    useFormState: mv,
    useActionState: mv,
    useOptimistic: function(e, t) {
      var i = tt();
      return uv(i, ke, e, t);
    },
    useMemoCache: Xs,
    useCacheRefresh: Nv,
    useEffectEvent: Sv
  }, mR = {
    readContext: xt,
    use: eu,
    useCallback: wv,
    useContext: xt,
    useEffect: ef,
    useImperativeHandle: Rv,
    useInsertionEffect: bv,
    useLayoutEffect: Cv,
    useMemo: Ev,
    useReducer: Qs,
    useRef: yv,
    useState: function() {
      return Qs(vi);
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = tt();
      return ke === null ? nf(i, e, t) : Tv(
        i,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Qs(vi)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ar(e),
        t
      ];
    },
    useSyncExternalStore: nv,
    useId: Av,
    useHostTransitionStatus: lf,
    useFormState: hv,
    useActionState: hv,
    useOptimistic: function(e, t) {
      var i = tt();
      return ke !== null ? uv(i, ke, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Xs,
    useCacheRefresh: Nv,
    useEffectEvent: Sv
  };
  function af(e, t, i, l) {
    t = e.memoizedState, i = i(l, t), i = i == null ? t : $({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var uf = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var l = Jt(), c = Ki(l);
      c.payload = t, i != null && (c.callback = i), t = Yi(e, c, l), t !== null && (Lt(t, e, l), Er(t, e, l));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var l = Jt(), c = Ki(l);
      c.tag = 1, c.payload = t, i != null && (c.callback = i), t = Yi(e, c, l), t !== null && (Lt(t, e, l), Er(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = Jt(), l = Ki(i);
      l.tag = 2, t != null && (l.callback = t), t = Yi(e, l, i), t !== null && (Lt(t, e, i), Er(t, e, i));
    }
  };
  function Lv(e, t, i, l, c, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, m) : t.prototype && t.prototype.isPureReactComponent ? !yr(i, l) || !yr(c, s) : !0;
  }
  function $v(e, t, i, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, l), t.state !== e && uf.enqueueReplaceState(t, t.state, null);
  }
  function Io(e, t) {
    var i = t;
    if ("ref" in t) {
      i = {};
      for (var l in t)
        l !== "ref" && (i[l] = t[l]);
    }
    if (e = e.defaultProps) {
      i === t && (i = $({}, i));
      for (var c in e)
        i[c] === void 0 && (i[c] = e[c]);
    }
    return i;
  }
  function Vv(e) {
    za(e);
  }
  function Bv(e) {
    console.error(e);
  }
  function Iv(e) {
    za(e);
  }
  function ru(e, t) {
    try {
      var i = e.onUncaughtError;
      i(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function kv(e, t, i) {
    try {
      var l = e.onCaughtError;
      l(i.value, {
        componentStack: i.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function cf(e, t, i) {
    return i = Ki(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      ru(e, t);
    }, i;
  }
  function Gv(e) {
    return e = Ki(e), e.tag = 3, e;
  }
  function qv(e, t, i, l) {
    var c = i.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var s = l.value;
      e.payload = function() {
        return c(s);
      }, e.callback = function() {
        kv(t, i, l);
      };
    }
    var m = i.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      kv(t, i, l), typeof c != "function" && (no === null ? no = /* @__PURE__ */ new Set([this]) : no.add(this));
      var C = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function vR(e, t, i, l, c) {
    if (i.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = i.alternate, t !== null && jo(
        t,
        i,
        c,
        !0
      ), i = St.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? Tu() : i.alternate === null && We === 0 && (We = 3), i.flags &= -257, i.flags |= 65536, i.lanes = c, l === Fa ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Kf(e, l, c)), !1;
          case 22:
            return i.flags |= 65536, l === Fa ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : i.add(l)), Kf(e, l, c)), !1;
        }
        throw Error(a(435, i.tag));
      }
      return Kf(e, l, c), Tu(), !1;
    }
    if (we)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, l !== Os && (e = Error(a(422), { cause: l }), br(un(e, i)))) : (l !== Os && (t = Error(a(423), {
        cause: l
      }), br(
        un(t, i)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, l = un(l, i), c = cf(
        e.stateNode,
        l,
        c
      ), Ls(e, c), We !== 4 && (We = 2)), !1;
    var s = Error(a(520), { cause: l });
    if (s = un(s, i), Vr === null ? Vr = [s] : Vr.push(s), We !== 4 && (We = 2), t === null) return !0;
    l = un(l, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = c & -c, i.lanes |= e, e = cf(i.stateNode, l, e), Ls(i, e), !1;
        case 1:
          if (t = i.type, s = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (no === null || !no.has(s))))
            return i.flags |= 65536, c &= -c, i.lanes |= c, c = Gv(c), qv(
              c,
              e,
              i,
              l
            ), Ls(i, c), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var sf = Error(a(461)), rt = !1;
  function ct(e, t, i, l) {
    t.child = e === null ? Xm(t, null, i, l) : Vo(
      t,
      e.child,
      i,
      l
    );
  }
  function Fv(e, t, i, l, c) {
    i = i.render;
    var s = t.ref;
    if ("ref" in l) {
      var m = {};
      for (var C in l)
        C !== "ref" && (m[C] = l[C]);
    } else m = l;
    return Po(t), l = qs(
      e,
      t,
      i,
      m,
      s,
      c
    ), C = Fs(), e !== null && !rt ? (Ks(e, t, c), hi(e, t, c)) : (we && C && $a(t), t.flags |= 1, ct(e, t, l, c), t.child);
  }
  function Kv(e, t, i, l, c) {
    if (e === null) {
      var s = i.type;
      return typeof s == "function" && !Rs(s) && s.defaultProps === void 0 && i.compare === null ? (t.tag = 15, t.type = s, Yv(
        e,
        t,
        s,
        l,
        c
      )) : (e = Ua(
        i.type,
        null,
        l,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !yf(e, c)) {
      var m = s.memoizedProps;
      if (i = i.compare, i = i !== null ? i : yr, i(m, l) && e.ref === t.ref)
        return hi(e, t, c);
    }
    return t.flags |= 1, e = fi(s, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yv(e, t, i, l, c) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (yr(s, l) && e.ref === t.ref)
        if (rt = !1, t.pendingProps = l = s, yf(e, c))
          (e.flags & 131072) !== 0 && (rt = !0);
        else
          return t.lanes = e.lanes, hi(e, t, c);
    }
    return ff(
      e,
      t,
      i,
      l,
      c
    );
  }
  function Xv(e, t, i, l) {
    var c = l.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | i : i, e !== null) {
          for (l = t.child = e.child, c = 0; l !== null; )
            c = c | l.lanes | l.childLanes, l = l.sibling;
          l = c & ~s;
        } else l = 0, t.child = null;
        return Zv(
          e,
          t,
          s,
          i,
          l
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ga(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Jm(t, s) : Vs(), Wm(t);
      else
        return l = t.lanes = 536870912, Zv(
          e,
          t,
          s !== null ? s.baseLanes | i : i,
          i,
          l
        );
    } else
      s !== null ? (Ga(t, s.cachePool), Jm(t, s), Qi(), t.memoizedState = null) : (e !== null && Ga(t, null), Vs(), Qi());
    return ct(e, t, c, i), t.child;
  }
  function zr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Zv(e, t, i, l, c) {
    var s = js();
    return s = s === null ? null : { parent: ot._currentValue, pool: s }, t.memoizedState = {
      baseLanes: i,
      cachePool: s
    }, e !== null && Ga(t, null), Vs(), Wm(t), e !== null && jo(e, t, l, !0), t.childLanes = c, null;
  }
  function au(e, t) {
    return t = uu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Qv(e, t, i) {
    return Vo(t, e.child, null, i), e = au(t, t.pendingProps), e.flags |= 2, Yt(t), t.memoizedState = null, e;
  }
  function hR(e, t, i) {
    var l = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = au(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, zr(null, e);
        if (Is(t), (e = qe) ? (e = _y(
          e,
          fn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bi !== null ? { id: zn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = jm(e), i.return = t, t.child = i, gt = t, qe = null)) : e = null, e === null) throw ki(t);
        return t.lanes = 536870912, null;
      }
      return au(t, l);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Is(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Qv(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (rt || jo(e, t, i, !1), c = (i & e.childLanes) !== 0, rt || c) {
        if (Xi.current === null) {
          if (l = Ge, l !== null && (m = Ug(l, i), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Mo(e, m), Lt(l, e, m), sf;
          Tu();
        }
        t = Qv(
          e,
          t,
          i
        );
      } else
        e = s.treeContext, qe = pn(m.nextSibling), gt = t, we = !0, Ii = null, fn = !1, e !== null && Um(t, e), t = au(t, l), t.flags |= 134221824;
      return t;
    }
    return e = fi(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function wl(e, t) {
    var i = t.ref;
    if (i === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(a(284));
      (e === null || e.ref !== i) && (t.flags |= 4194816);
    }
  }
  function ff(e, t, i, l, c) {
    return Po(t), i = qs(
      e,
      t,
      i,
      l,
      void 0,
      c
    ), l = Fs(), e !== null && !rt ? (Ks(e, t, c), hi(e, t, c)) : (we && l && $a(t), t.flags |= 1, ct(e, t, i, c), t.child);
  }
  function Jv(e, t, i, l, c, s) {
    return Po(t), t.updateQueue = null, i = tv(
      t,
      l,
      i,
      c
    ), ev(e), l = Fs(), e !== null && !rt ? (Ks(e, t, s), hi(e, t, s)) : (we && l && $a(t), t.flags |= 1, ct(e, t, i, s), t.child);
  }
  function Wv(e, t, i, l, c) {
    if (Po(t), t.stateNode === null) {
      var s = ml, m = i.contextType;
      typeof m == "object" && m !== null && (s = xt(m)), s = new i(l, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = uf, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = l, s.state = t.memoizedState, s.refs = {}, Hs(t), m = i.contextType, s.context = typeof m == "object" && m !== null ? xt(m) : ml, s.state = t.memoizedState, m = i.getDerivedStateFromProps, typeof m == "function" && (af(
        t,
        i,
        m,
        l
      ), s.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && uf.enqueueReplaceState(s, s.state, null), Or(t, l, s, c), Tr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      s = t.stateNode;
      var C = t.memoizedProps, O = Io(i, C);
      s.props = O;
      var L = s.context, k = i.contextType;
      m = ml, typeof k == "object" && k !== null && (m = xt(k));
      var X = i.getDerivedStateFromProps;
      k = typeof X == "function" || typeof s.getSnapshotBeforeUpdate == "function", C = t.pendingProps !== C, k || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (C || L !== m) && $v(
        t,
        s,
        l,
        m
      ), Fi = !1;
      var j = t.memoizedState;
      s.state = j, Or(t, l, s, c), Tr(), L = t.memoizedState, C || j !== L || Fi ? (typeof X == "function" && (af(
        t,
        i,
        X,
        l
      ), L = t.memoizedState), (O = Fi || Lv(
        t,
        i,
        O,
        l,
        j,
        L,
        m
      )) ? (k || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = L), s.props = l, s.state = L, s.context = m, l = O) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      s = t.stateNode, Us(e, t), m = t.memoizedProps, k = Io(i, m), s.props = k, X = t.pendingProps, j = s.context, L = i.contextType, O = ml, typeof L == "object" && L !== null && (O = xt(L)), C = i.getDerivedStateFromProps, (L = typeof C == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== X || j !== O) && $v(
        t,
        s,
        l,
        O
      ), Fi = !1, j = t.memoizedState, s.state = j, Or(t, l, s, c), Tr();
      var I = t.memoizedState;
      m !== X || j !== I || Fi || e !== null && e.dependencies !== null && Ia(e.dependencies) ? (typeof C == "function" && (af(
        t,
        i,
        C,
        l
      ), I = t.memoizedState), (k = Fi || Lv(
        t,
        i,
        k,
        l,
        j,
        I,
        O
      ) || e !== null && e.dependencies !== null && Ia(e.dependencies)) ? (L || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, I, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        l,
        I,
        O
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = I), s.props = l, s.state = I, s.context = O, l = k) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return s = l, wl(e, t), l = (t.flags & 128) !== 0, s || l ? (s = t.stateNode, i = l && typeof i.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && l ? (t.child = Vo(
      t,
      e.child,
      null,
      c
    ), t.child = Vo(
      t,
      null,
      i,
      c
    )) : ct(e, t, i, c), t.memoizedState = s.state, e = t.child) : e = hi(
      e,
      t,
      c
    ), e;
  }
  function eh(e, t, i, l) {
    return No(), t.flags |= 256, ct(e, t, i, l), t.child;
  }
  var df = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function pf(e) {
    return { baseLanes: e, cachePool: km() };
  }
  function gf(e, t, i) {
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= Qt), e;
  }
  function th(e, t, i) {
    var l = t.pendingProps, c = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (bt.current & 2) !== 0), m && (c = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (c ? Zi(t) : Qi(), (e = qe) ? (e = _y(
          e,
          fn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Bi !== null ? { id: zn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = jm(e), i.return = t, t.child = i, gt = t, qe = null)) : e = null, e === null) throw ki(t);
        return pd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = l.children, l = l.fallback, c ? (Qi(), c = t.mode, s = uu(
        { mode: "hidden", children: s },
        c
      ), l = Ao(
        l,
        c,
        i,
        null
      ), s.return = t, l.return = t, s.sibling = l, t.child = s, l = t.child, l.memoizedState = pf(i), l.childLanes = gf(
        e,
        m,
        i
      ), t.memoizedState = df, zr(null, l)) : (Zi(t), mf(t, s));
    }
    var C = e.memoizedState;
    if (C !== null) {
      var O = C.dehydrated;
      if (O !== null)
        return yR(
          e,
          t,
          s,
          m,
          l,
          O,
          C,
          i
        );
    }
    return c ? (Qi(), c = l.fallback, s = t.mode, C = e.child, O = C.sibling, l = fi(C, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = C.subtreeFlags & 1206910976, O !== null ? c = fi(O, c) : (c = Ao(
      c,
      s,
      i,
      null
    ), c.flags |= 2), c.return = t, l.return = t, l.sibling = c, t.child = l, zr(null, l), l = t.child, c = e.child.memoizedState, c === null ? c = pf(i) : (s = c.cachePool, s !== null ? (C = ot._currentValue, s = s.parent !== C ? { parent: C, pool: C } : s) : s = km(), c = {
      baseLanes: c.baseLanes | i,
      cachePool: s
    }), l.memoizedState = c, l.childLanes = gf(
      e,
      m,
      i
    ), t.memoizedState = df, zr(e.child, l)) : (Zi(t), i = e.child, e = i.sibling, i = fi(i, {
      mode: "visible",
      children: l.children
    }), i.return = t, i.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function mf(e, t) {
    return t = uu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function uu(e, t) {
    return e = jt(22, e, null, t), e.lanes = 0, e;
  }
  function cu(e, t, i) {
    return Vo(t, e.child, null, i), e = mf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function yR(e, t, i, l, c, s, m, C) {
    if (i)
      return t.flags & 256 ? (Zi(t), t.flags &= -257, cu(
        e,
        t,
        C
      )) : t.memoizedState !== null ? (Qi(), t.child = e.child, t.flags |= 128, null) : (Qi(), s = c.fallback, m = t.mode, c = uu(
        { mode: "visible", children: c.children },
        m
      ), s = Ao(
        s,
        m,
        C,
        null
      ), s.flags |= 2, c.return = t, s.return = t, c.sibling = s, t.child = c, Vo(t, e.child, null, C), c = t.child, c.memoizedState = pf(C), c.childLanes = gf(
        e,
        l,
        C
      ), t.memoizedState = df, zr(null, c));
    if (Zi(t), pd(s)) {
      if (l = s.nextSibling && s.nextSibling.dataset, l) var O = l.dgst;
      return l = O, l !== "" && (c = Error(a(419)), c.stack = "", c.digest = l, br({ value: c, source: null, stack: null })), cu(
        e,
        t,
        C
      );
    }
    if (rt || jo(e, t, C, !1), l = (C & e.childLanes) !== 0, rt || l) {
      if (Xi.current !== null)
        return cu(
          e,
          t,
          C
        );
      if (l = Ge, l !== null && (c = Ug(
        l,
        C
      ), c !== 0 && c !== m.retryLane))
        throw m.retryLane = c, Mo(e, c), Lt(l, e, c), sf;
      return dd(s) || Tu(), cu(
        e,
        t,
        C
      );
    }
    return dd(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, qe = pn(s.nextSibling), gt = t, we = !0, Ii = null, fn = !1, e !== null && Um(t, e), t = mf(
      t,
      c.children
    ), t.flags |= 134221824, t);
  }
  function nh(e, t, i) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Ba(e.return, t, i);
  }
  function ih(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && Za(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function su(e, t, i, l, c, s) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: i,
      tailMode: c,
      treeForkCount: s
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = l, m.tail = i, m.tailMode = c, m.treeForkCount = s);
  }
  function vf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var i = t.sibling;
      t.sibling = e.child, e.child = t, t = i;
    }
  }
  function hf(e, t, i) {
    var l = t.pendingProps, c = l.revealOrder, s = l.tail;
    l = l.children;
    var m = bt.current;
    if (t.flags & 128)
      return Dr(t, m), null;
    var C = (m & 2) !== 0;
    if (C ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Dr(t, m), c === "backwards" && e !== null ? (vf(e), ct(e, t, l, i), vf(e)) : ct(e, t, l, i), l = we ? Sr : 0, !C && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && nh(e, i, t);
        else if (e.tag === 19)
          nh(e, i, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (c) {
      case "backwards":
        i = ih(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null, vf(t)), su(
          t,
          !0,
          c,
          null,
          s,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, c = t.child, t.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && Za(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = i, i = c, c = e;
        }
        su(
          t,
          !0,
          i,
          null,
          s,
          l
        );
        break;
      case "together":
        su(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        i = ih(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null), su(
          t,
          !1,
          c,
          i,
          s,
          l
        );
    }
    return t.child;
  }
  function oh(e, t, i) {
    var l = t.pendingProps;
    return Gi(t, t.type, l.value), ct(e, t, l.children, i), t.child;
  }
  function hi(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), to |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (jo(
          e,
          t,
          i,
          !1
        ), (i & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, i = fi(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; )
        e = e.sibling, i = i.sibling = fi(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function yf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ia(e)));
  }
  function xR(e, t, i) {
    switch (t.tag) {
      case 3:
        ma(t, t.stateNode.containerInfo), Gi(t, ot, e.memoizedState.cache), No();
        break;
      case 27:
      case 5:
        Gc(t);
        break;
      case 4:
        ma(t, t.stateNode.containerInfo);
        break;
      case 10:
        Gi(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Is(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Zi(t), t.flags |= 128, null;
          l = jo(
            e,
            t,
            i,
            !1
          );
          var c = t.child.childLanes;
          return l || (i & c) !== 0 ? th(e, t, i) : (Zi(t), e = hi(
            e,
            t,
            i
          ), e !== null ? e.sibling : null);
        }
        Zi(t);
        break;
      case 19:
        if (t.flags & 128)
          return hf(
            e,
            t,
            i
          );
        if (c = (e.flags & 128) !== 0, l = (i & t.childLanes) !== 0, l || (jo(
          e,
          t,
          i,
          !1
        ), l = (i & t.childLanes) !== 0), c) {
          if (l)
            return hf(
              e,
              t,
              i
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Dr(t, bt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Xv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        Gi(t, ot, e.memoizedState.cache);
    }
    return hi(e, t, i);
  }
  function lh(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        rt = !0;
      else {
        if (!yf(e, i) && (t.flags & 128) === 0)
          return rt = !1, xR(
            e,
            t,
            i
          );
        rt = (e.flags & 131072) !== 0;
      }
    else
      rt = !1, we && (t.flags & 1048576) !== 0 && Hm(t, Sr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Lo(t.elementType), t.type = e, typeof e == "function")
            Rs(e) ? (l = Io(e, l), t.tag = 1, t = Wv(
              null,
              t,
              e,
              l,
              i
            )) : (t.tag = 0, t = ff(
              null,
              t,
              e,
              l,
              i
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === Q) {
                t.tag = 11, t = Fv(
                  null,
                  t,
                  e,
                  l,
                  i
                );
                break e;
              } else if (c === ae) {
                t.tag = 14, t = Kv(
                  null,
                  t,
                  e,
                  l,
                  i
                );
                break e;
              } else if (c === pe) {
                t.tag = 10, t.type = e, t = oh(
                  null,
                  t,
                  i
                );
                break e;
              }
            }
            throw t = be(e) || e, Error(a(306, t, ""));
          }
        }
        return t;
      case 0:
        return ff(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 1:
        return l = t.type, c = Io(
          l,
          t.pendingProps
        ), Wv(
          e,
          t,
          l,
          c,
          i
        );
      case 3:
        e: {
          if (ma(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          l = t.pendingProps;
          var s = t.memoizedState;
          c = s.element, Us(e, t), Or(t, l, null, i);
          var m = t.memoizedState;
          if (l = m.cache, Gi(t, ot, l), l !== s.cache && As(
            t,
            [ot],
            i,
            !0
          ), Tr(), l = m.element, s.isDehydrated)
            if (s = {
              element: l,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = eh(
                e,
                t,
                l,
                i
              );
              break e;
            } else if (l !== c) {
              c = un(
                Error(a(424)),
                t
              ), br(c), t = eh(
                e,
                t,
                l,
                i
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (qe = pn(e.firstChild), gt = t, we = !0, Ii = null, fn = !0, i = Xm(
                t,
                null,
                l,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (No(), l === c) {
              t = hi(
                e,
                t,
                i
              );
              break e;
            }
            ct(e, t, l, i);
          }
          t = t.child;
        }
        return t;
      case 26:
        return wl(e, t), e === null ? (i = My(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : we || (t.stateNode = cy(
          t.type,
          t.pendingProps,
          An.current,
          t
        )) : t.memoizedState = My(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Gc(t), e === null && we && (l = t.stateNode = Ey(
          t.type,
          t.pendingProps,
          An.current
        ), gt = t, fn = !0, c = qe, lo(t.type) ? (gd = c, qe = pn(l.firstChild)) : qe = c), ct(
          e,
          t,
          t.pendingProps.children,
          i
        ), wl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((c = l = qe) && (l = p1(
          l,
          t.type,
          t.pendingProps,
          fn
        ), l !== null ? (t.stateNode = l, gt = t, qe = pn(l.firstChild), fn = !1, c = !0) : c = !1), c || ki(t)), Gc(t), c = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, l = s.children, ld(c, s) ? l = null : m !== null && ld(c, m) && (t.flags |= 32), t.memoizedState !== null && (c = qs(
          e,
          t,
          uR,
          null,
          null,
          i
        ), kl._currentValue = c), wl(e, t), ct(e, t, l, i), t.child;
      case 6:
        return e === null && we && ((e = i = qe) && (i = g1(
          i,
          t.pendingProps,
          fn
        ), i !== null ? (t.stateNode = i, gt = t, qe = null, e = !0) : e = !1), e || ki(t)), null;
      case 13:
        return th(e, t, i);
      case 4:
        return ma(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Vo(
          t,
          null,
          l,
          i
        ) : ct(e, t, l, i), t.child;
      case 11:
        return Fv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 7:
        return l = t.pendingProps, wl(e, t), ct(e, t, l, i), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 10:
        return oh(e, t, i);
      case 9:
        return c = t.type._context, l = t.pendingProps.children, Po(t), c = xt(c), l = l(c), t.flags |= 1, ct(e, t, l, i), t.child;
      case 14:
        return Kv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 15:
        return Yv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 19:
        return hf(e, t, i);
      case 31:
        return hR(e, t, i);
      case 22:
        return Xv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return Po(t), l = xt(ot), e === null ? (c = js(), c === null && (c = Ge, s = Ns(), c.pooledCache = s, s.refCount++, s !== null && (c.pooledCacheLanes |= i), c = s), t.memoizedState = { parent: l, cache: c }, Hs(t), Gi(t, ot, c)) : ((e.lanes & i) !== 0 && (Us(e, t), Or(t, null, null, i), Tr()), c = e.memoizedState, s = t.memoizedState, c.parent !== l ? (c = { parent: l, cache: l }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), Gi(t, ot, l)) : (l = s.cache, Gi(t, ot, l), l !== c.cache && As(
          t,
          [ot],
          i,
          !0
        ))), ct(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && $a(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : wl(e, t), ct(e, t, l.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function yi(e) {
    e.flags |= 4;
  }
  function xf(e, t, i, l, c) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = i === null ? jy(t, l) : jy(t, l) && (l.src !== i.src || l.srcSet !== i.srcSet)), s) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vh()) e.flags |= 8192;
        else
          throw $o = Fa, Ps;
    } else e.flags &= -16777217;
  }
  function rh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Py(t))
      if (Vh()) e.flags |= 8192;
      else
        throw $o = Fa, Ps;
  }
  function fu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? jg() : 536870912, e.lanes |= t, Ml |= t);
  }
  function jr(e, t) {
    if (!we)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = e.tail, l = null; i !== null; )
            i.alternate !== null && (l = i), i = i.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, i = null; t !== null; )
            t.alternate !== null && (i = t), t = t.sibling;
          i === null ? e.tail = null : i.sibling = null;
      }
  }
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, l = 0;
    if (t)
      for (var c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, l |= c.subtreeFlags & 1206910976, l |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, l |= c.subtreeFlags, l |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= l, e.childLanes = i, t;
  }
  function SR(e, t, i) {
    var l = t.pendingProps;
    switch (Ts(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Fe(t), null;
      case 1:
        return Fe(t), null;
      case 3:
        return i = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), gi(ot), nl(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (yl(t) ? yi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ds())), Fe(t), null;
      case 26:
        var c = t.type, s = t.memoizedState;
        return e === null ? (yi(t), s !== null ? (Fe(t), rh(t, s)) : (Fe(t), xf(
          t,
          c,
          null,
          l,
          i
        ))) : s ? s !== e.memoizedState ? (yi(t), Fe(t), rh(t, s)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && yi(t), Fe(t), xf(
          t,
          c,
          e,
          l,
          i
        )), null;
      case 27:
        if (va(t), i = An.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && yi(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = ln.current, yl(t) ? Lm(t) : (e = Ey(c, l, i), t.stateNode = e, yi(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (va(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && yi(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = ln.current, yl(t))
            Lm(t);
          else {
            var m = qr(
              An.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof l.is == "string" ? m.createElement("select", {
                      is: l.is
                    }) : m.createElement("select"), l.multiple ? s.multiple = !0 : l.size && (s.size = l.size);
                    break;
                  default:
                    s = typeof l.is == "string" ? m.createElement(c, { is: l.is }) : m.createElement(c);
                }
            }
            s[yt] = t, s[zt] = l;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = s;
            e: switch (_t(s, c, l), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && yi(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, xf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          i
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && yi(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(a(166));
          if (e = An.current, yl(t)) {
            if (e = t.stateNode, i = t.memoizedProps, l = null, c = gt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  l = c.memoizedProps;
              }
            e[yt] = t, e = !!(e.nodeValue === i || l !== null && l.suppressHydrationWarning === !0 || ly(e.nodeValue, i)), e || ki(t, !0);
          } else
            e = qr(e).createTextNode(
              l
            ), e[yt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = yl(t), i !== null) {
            if (e === null) {
              if (!l) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[yt] = t;
            } else
              No(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            i = Ds(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return Fe(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = yl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[yt] = t;
            } else
              No(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), c = !1;
          } else
            c = Ds(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
        }
        return Yt(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = l !== null, e = e !== null && e.memoizedState !== null, i && (l = t.child, c = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (c = l.alternate.memoizedState.cachePool.pool), s = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool), s !== c && (l.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), fu(t, t.updateQueue), Fe(t), null);
      case 4:
        return nl(), e === null && ed(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return gi(t.type), Fe(t), null;
      case 19:
        if (ks(t), l = t.memoizedState, l === null) return Fe(t), null;
        if (c = (t.flags & 128) !== 0, s = l.rendering, s === null)
          if (c) jr(l, !1);
          else {
            if (We !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Za(e), s !== null) {
                  for (t.flags |= 128, jr(l, !1), e = s.updateQueue, t.updateQueue = e, fu(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    zm(i, e), i = i.sibling;
                  return Dr(
                    t,
                    bt.current & 1 | 2
                  ), we && di(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && kt() > _u && (t.flags |= 128, c = !0, jr(l, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Za(s), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, fu(t, e), jr(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !s.alternate && !we)
                return Fe(t), null;
            } else
              2 * kt() - l.renderingStartTime > _u && i !== 536870912 && (t.flags |= 128, c = !0, jr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (s.sibling = t.child, t.child = s) : (e = l.last, e !== null ? e.sibling = s : t.child = s, l.last = s);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (i = e; i !== null; ) {
              if (i.alternate !== null) {
                i = !1;
                break e;
              }
              i = i.sibling;
            }
            i = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = kt(), e.sibling = null, s = bt.current, s = c ? s & 1 | 2 : s & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !i || we ? Dr(t, s) : (i = s, ze(St, t), ze(bt, i), Tt === null && (Tt = t)), we && di(t, l.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return Yt(t), Bs(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), i = t.updateQueue, i !== null && fu(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== i && (t.flags |= 2048), e !== null && Ye(Uo), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), gi(ot), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function bR(e, t) {
    switch (Ts(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return gi(ot), nl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return va(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Yt(t), t.alternate === null)
            throw Error(a(340));
          No();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Yt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(a(340));
          No();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ks(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return nl(), null;
      case 10:
        return gi(t.type), null;
      case 22:
      case 23:
        return Yt(t), Bs(), e !== null && Ye(Uo), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return gi(ot), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ah(e, t) {
    switch (Ts(t), t.tag) {
      case 3:
        gi(ot), nl();
        break;
      case 26:
      case 27:
      case 5:
        va(t);
        break;
      case 4:
        nl();
        break;
      case 31:
        t.memoizedState !== null && Yt(t);
        break;
      case 13:
        Yt(t);
        break;
      case 19:
        ks(t);
        break;
      case 10:
        gi(t.type);
        break;
      case 22:
      case 23:
        Yt(t), Bs(), e !== null && Ye(Uo);
        break;
      case 24:
        gi(ot);
    }
  }
  function Pr(e, t) {
    try {
      var i = t.updateQueue, l = i !== null ? i.lastEffect : null;
      if (l !== null) {
        var c = l.next;
        i = c;
        do {
          if ((i.tag & e) === e) {
            l = void 0;
            var s = i.create, m = i.inst;
            l = s(), m.destroy = l;
          }
          i = i.next;
        } while (i !== c);
      }
    } catch (C) {
      Ve(t, t.return, C);
    }
  }
  function Ji(e, t, i) {
    try {
      var l = t.updateQueue, c = l !== null ? l.lastEffect : null;
      if (c !== null) {
        var s = c.next;
        l = s;
        do {
          if ((l.tag & e) === e) {
            var m = l.inst, C = m.destroy;
            if (C !== void 0) {
              m.destroy = void 0, c = t;
              var O = i, L = C;
              try {
                L();
              } catch (k) {
                Ve(
                  c,
                  O,
                  k
                );
              }
            }
          }
          l = l.next;
        } while (l !== s);
      }
    } catch (k) {
      Ve(t, t.return, k);
    }
  }
  function uh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        Qm(t, i);
      } catch (l) {
        Ve(e, e.return, l);
      }
    }
  }
  function ch(e, t, i) {
    i.props = Io(
      e.type,
      e.memoizedProps
    ), i.state = e.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (l) {
      Ve(e, t, l);
    }
  }
  function Pn(e, t) {
    try {
      var i = e.ref;
      if (i !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var c = e.stateNode, s = ci(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== s) && (c.ref = vy(s)), l = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new Wt(e);
              h(
                e.child,
                !1,
                f1,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof i == "function" ? e.refCleanup = i(l) : i.current = l;
      }
    } catch (C) {
      Ve(e, t, C);
    }
  }
  function Ct(e, t) {
    var i = e.ref, l = e.refCleanup;
    if (i !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (c) {
          Ve(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (c) {
          Ve(e, t, c);
        }
      else i.current = null;
  }
  function du(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        Cy(
          e.stateNode,
          t[i]
        );
  }
  function sh(e) {
    for (var t = e.return; t !== null && (bf(t) && Cy(e.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Hr(e) {
    for (var t = e.return; t !== null && (bf(t) && d1(e.stateNode, t.stateNode), !Sf(t)); )
      t = t.return;
  }
  function Sf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function bf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Cf(e) {
    var t = e.type, i = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && l.focus();
          break e;
        case "img":
          i.src ? l.src = i.src : i.srcSet && (l.srcset = i.srcSet);
      }
    } catch (c) {
      Ve(e, e.return, c);
    }
  }
  function _f(e, t, i) {
    try {
      var l = e.stateNode;
      KR(l, e.type, i, t), l[zt] = t;
    } catch (c) {
      Ve(e, e.return, c);
    }
  }
  function fh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && lo(e.type) || e.tag === 4;
  }
  function Rf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || fh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && lo(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function wf(e, t, i, l) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(c, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(c), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Nn)), du(e, l), je = !0;
    else if (c !== 4 && (c === 27 && (du(e, l), l = null, lo(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
      for (wf(
        e,
        t,
        i,
        l
      ), e = e.sibling; e !== null; )
        wf(
          e,
          t,
          i,
          l
        ), e = e.sibling;
  }
  function pu(e, t, i, l) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? i.insertBefore(c, t) : i.appendChild(c), du(e, l), je = !0;
    else if (c !== 4 && (c === 27 && (du(e, l), l = null, lo(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (pu(
        e,
        t,
        i,
        l
      ), e = e.sibling; e !== null; )
        pu(
          e,
          t,
          i,
          l
        ), e = e.sibling;
  }
  function dh(e) {
    var t = e.stateNode, i = e.memoizedProps;
    try {
      for (var l = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      _t(t, l, i), t[yt] = e, t[zt] = i;
    } catch (s) {
      Ve(e, e.return, s);
    }
  }
  var gu = !1, Xt = null;
  function ph(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (gu = !0);
  }
  var Hn = null;
  function gh() {
    var e = Hn;
    return Hn = null, e;
  }
  var Pt = 0;
  function El(e, t, i, l, c) {
    return Pt = 0, mh(
      e.child,
      t,
      i,
      l,
      c
    );
  }
  function mh(e, t, i, l, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (l !== null) {
          var C = ud(m);
          l.push(C), C.view && (s = !0);
        } else
          s || ud(m).view && (s = !0);
        gu = !0, gy(
          m,
          Pt === 0 ? t : t + "_" + Pt,
          i
        ), Pt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || mh(
        e.child,
        t,
        i,
        l,
        c
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Un(e, t) {
    for (; e !== null; )
      e.tag === 5 ? my(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Un(
        e.child,
        t
      )), e = e.sibling;
  }
  function mu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (mu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(a(544));
          var i = t.name;
          t = si(t.default, t.share), t !== "none" && (El(
            e,
            i,
            t,
            null,
            !1
          ) || Un(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Ef(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, l = e.memoizedProps, c = ci(l, i), s = si(
        l.default,
        i.paired ? l.share : l.enter
      );
      s !== "none" ? El(e, c, s, null, !1) ? (mu(e), i.paired || t || jl(e, l.onEnter)) : Un(e.child, !1) : mu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ef(e, t), e = e.sibling;
    else mu(e);
  }
  function Tf(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, l = i.name;
              if (l != null && l !== "auto") {
                var c = t.get(l);
                if (c !== void 0) {
                  var s = si(
                    i.default,
                    i.share
                  );
                  if (s !== "none" && (El(
                    e,
                    l,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, c.paired = s, s.paired = c, jl(e, i.onShare)) : Un(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Tf(e);
          }
          e = e.sibling;
        }
    }
  }
  function Of(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, i = ci(t, e.stateNode), l = Xt !== null ? Xt.get(i) : void 0, c = si(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      c !== "none" && (El(e, i, c, null, !1) ? l !== void 0 ? (c = e.stateNode, l.paired = c, c.paired = l, Xt.delete(i), jl(e, t.onShare)) : jl(e, t.onExit) : Un(e.child, !1)), Xt !== null && Tf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Of(e), e = e.sibling;
    else
      Xt !== null && Tf(e);
  }
  function vh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, i = ci(t, e.stateNode);
        t = si(t.default, t.update), e.flags &= -5, t !== "none" && El(
          e,
          i,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && vh(e);
      e = e.sibling;
    }
  }
  function Df(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Un(e.child, !1));
          }
          Df(e);
        }
        e = e.sibling;
      }
  }
  function vu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Un(e.child, !1), Df(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vu(e), e = e.sibling;
    else Df(e);
  }
  function hh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Un(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && hh(e), e = e.sibling;
  }
  function Mf(e, t, i, l, c, s, m) {
    for (var C = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (s !== null && Pt < s.length) {
          var L = s[Pt], k = ud(O);
          (L.view || k.view) && (C = !0);
          var X;
          if (X = (e.flags & 4) === 0)
            if (k.clip) X = !0;
            else {
              X = L.rect;
              var j = k.rect;
              X = X.y !== j.y || X.x !== j.x || X.height !== j.height || X.width !== j.width;
            }
          X && (e.flags |= 4), k.abs ? k = !L.abs : (L = L.rect, k = k.rect, k = L.height !== k.height || L.width !== k.width), k && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && gy(
          O,
          Pt === 0 ? i : i + "_" + Pt,
          c
        ), C && (e.flags & 4) !== 0 || (Hn === null && (Hn = []), Hn.push(
          O,
          Pt === 0 ? l : l + "_" + Pt,
          t.memoizedProps
        )), Pt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : Mf(
        e,
        t.child,
        i,
        l,
        c,
        s,
        m
      ) && (C = !0));
      t = t.sibling;
    }
    return C;
  }
  function yh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, l = e.stateNode, c = ci(i, l), s = si(i.default, i.update), m;
        m = e.memoizedState, e.memoizedState = null, l = e;
        var C = e.child;
        Pt = 0, c = Mf(
          l,
          C,
          c,
          c,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && c && jl(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && yh(e);
      e = e.sibling;
    }
  }
  var mt = !1, Ue = !1, Ln = !1, Af = !1, xh = typeof WeakSet == "function" ? WeakSet : Set, vt = null, $n = !1, Ur = !1, hu = !1, Nf = !1;
  function CR(e, t, i) {
    if (e = e.containerInfo, id = Gl, e = _m(e), hs(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var c = l.getSelection && l.getSelection();
          if (c && c.rangeCount !== 0) {
            l = c.anchorNode;
            var s = c.anchorOffset, m = c.focusNode;
            c = c.focusOffset;
            try {
              l.nodeType, m.nodeType;
            } catch {
              l = null;
              break e;
            }
            var C = 0, O = -1, L = -1, k = 0, X = 0, j = e, I = null;
            t: for (; ; ) {
              for (var ne; j !== l || s !== 0 && j.nodeType !== 3 || (O = C + s), j !== m || c !== 0 && j.nodeType !== 3 || (L = C + c), j.nodeType === 3 && (C += j.nodeValue.length), (ne = j.firstChild) !== null; )
                I = j, j = ne;
              for (; ; ) {
                if (j === e) break t;
                if (I === l && ++k === s && (O = C), I === m && ++X === c && (L = C), (ne = j.nextSibling) !== null) break;
                j = I, I = j.parentNode;
              }
              j = ne;
            }
            l = O === -1 || L === -1 ? null : { start: O, end: L };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (od = { focusedElem: e, selectionRange: l }, Gl = !1, i = (i & 335544064) === i, vt = t, t = i ? 9270 : 1024; vt !== null; ) {
      if (e = vt, i && (l = e.deletions, l !== null))
        for (s = 0; s < l.length; s++)
          i && Of(l[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && ph(e), yu(i);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && i && Of(l), yu(i);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            i && ph(e), yu(i);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, vt = l) : (i && vh(e), yu(i));
      }
    }
    Xt = null;
  }
  function yu(e) {
    for (; vt !== null; ) {
      var t = vt, i = e, l = t.alternate, c = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((c & 1024) !== 0 && l !== null) {
            i = void 0, c = l.memoizedProps, l = l.memoizedState;
            var s = t.stateNode;
            try {
              var m = Io(
                t.type,
                c
              );
              i = s.getSnapshotBeforeUpdate(
                m,
                l
              ), s.__reactInternalSnapshotBeforeUpdate = i;
            } catch (C) {
              Ve(t, t.return, C);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, i = l.nodeType, i === 9)
              fd(l);
            else if (i === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fd(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          i && l !== null && (i = ci(
            l.memoizedProps,
            l.stateNode
          ), c = t.memoizedProps, c = si(c.default, c.update), c !== "none" && El(
            l,
            i,
            c,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((c & 1024) !== 0) throw Error(a(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, vt = l;
        break;
      }
      vt = t.return;
    }
  }
  function Sh(e, t, i) {
    var l = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Vn(e, i), l & 4 && Pr(5, i);
        break;
      case 1:
        if (Vn(e, i), l & 4)
          if (e = i.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Ve(i, i.return, m);
            }
          else {
            var c = Io(
              i.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                c,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Ve(
                i,
                i.return,
                m
              );
            }
          }
        l & 64 && uh(i), l & 512 && Pn(i, i.return);
        break;
      case 3:
        if (Vn(e, i), l & 64 && (e = i.updateQueue, e !== null)) {
          if (t = null, i.child !== null)
            switch (i.child.tag) {
              case 27:
              case 5:
                t = i.child.stateNode;
                break;
              case 1:
                t = i.child.stateNode;
            }
          try {
            Qm(e, t);
          } catch (m) {
            Ve(i, i.return, m);
          }
        }
        break;
      case 27:
        t === null && l & 4 && dh(i);
      case 26:
      case 5:
        Vn(e, i), t === null && l & 4 && Cf(i), l & 512 && Pn(i, i.return);
        break;
      case 12:
        Vn(e, i);
        break;
      case 31:
        Vn(e, i), l & 4 && Rh(e, i);
        break;
      case 13:
        Vn(e, i), l & 4 && wh(e, i), l & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = jR.bind(
          null,
          i
        ), m1(e, i))));
        break;
      case 22:
        if (l = i.memoizedState !== null || mt, !l) {
          var s = t !== null && t.memoizedState !== null || Ue;
          t = mt, c = Ue, mt = l, (Ue = s) && !c ? (l = 2, (i.subtreeFlags & 8772) !== 0 && (l |= 1), _n(
            e,
            i,
            l
          )) : Vn(e, i), mt = t, Ue = c;
        }
        break;
      case 30:
        Vn(e, i), l & 512 && Pn(i, i.return);
        break;
      case 7:
        l & 512 && Pn(i, i.return);
      default:
        Vn(e, i);
    }
  }
  function zf(e, t) {
    for (e = e.child; e !== null; )
      bh(e, t), e = e.sibling;
  }
  function bh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var i = e.stateNode;
          if (t) {
            var l = i.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var c = e.stateNode, s = e.memoizedProps.style, m = s != null && s.hasOwnProperty("display") ? s.display : null;
            c.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (O) {
          Ve(e, e.return, O);
        }
        jf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 18:
        try {
          var C = e.stateNode;
          t ? py(C, !0) : py(e.stateNode, !1);
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && zf(e, t);
        break;
      default:
        zf(e, t);
    }
  }
  function jf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, l = t;
          switch (i.tag) {
            case 4:
              bh(i, l);
              break e;
            case 22:
              i.memoizedState === null && jf(i, l);
              break e;
            default:
              jf(i, l);
          }
        }
        e = e.sibling;
      }
  }
  function Ch(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ch(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && _a(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, Ht = !1;
  function bn(e, t, i) {
    for (i = i.child; i !== null; )
      _h(e, t, i), i = i.sibling;
  }
  function _h(e, t, i) {
    if (Gt && typeof Gt.onCommitFiberUnmount == "function")
      try {
        Gt.onCommitFiberUnmount(rr, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Ue || Ct(i, t), bn(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Ue && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Ue || Ct(i, t), Hr(i);
        var l = Xe, c = Ht;
        lo(i.type) && (Xe = i.stateNode, Ht = !1), bn(
          e,
          t,
          i
        ), Ty(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), Xe = l, Ht = c;
        break;
      case 5:
        Ue || Ct(i, t), Hr(i);
      case 6:
        if (i.tag === 6 && Hr(i), l = Xe, c = Ht, Xe = null, bn(
          e,
          t,
          i
        ), Xe = l, Ht = c, Xe !== null)
          if (Ht)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(i.stateNode), je = !0;
            } catch (s) {
              Ve(
                i,
                t,
                s
              );
            }
          else
            try {
              Xe.removeChild(i.stateNode), je = !0;
            } catch (s) {
              Ve(
                i,
                t,
                s
              );
            }
        break;
      case 18:
        Xe !== null && (Ht ? (e = Xe, dy(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), ql(e)) : dy(Xe, i.stateNode));
        break;
      case 4:
        l = Xe, c = Ht, Xe = i.stateNode.containerInfo, Ht = !0, bn(
          e,
          t,
          i
        ), Xe = l, Ht = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ji(2, i, t), Ue || Ji(4, i, t), bn(
          e,
          t,
          i
        );
        break;
      case 1:
        Ue || (Ct(i, t), l = i.stateNode, typeof l.componentWillUnmount == "function" && ch(
          i,
          t,
          l
        )), bn(
          e,
          t,
          i
        );
        break;
      case 21:
        bn(
          e,
          t,
          i
        );
        break;
      case 22:
        Ue = (l = Ue) || i.memoizedState !== null, bn(
          e,
          t,
          i
        ), Ue = l;
        break;
      case 30:
        Ct(i, t), bn(
          e,
          t,
          i
        );
        break;
      case 7:
        Ue || Ct(i, t), bn(
          e,
          t,
          i
        );
        break;
      default:
        bn(
          e,
          t,
          i
        );
    }
  }
  function Rh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ql(e);
      } catch (i) {
        Ve(t, t.return, i);
      }
    }
  }
  function wh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ql(e);
      } catch (i) {
        Ve(t, t.return, i);
      }
  }
  function _R(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new xh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new xh()), t;
      default:
        throw Error(a(435, e.tag));
    }
  }
  function xu(e, t) {
    var i = _R(e);
    t.forEach(function(l) {
      if (!i.has(l)) {
        i.add(l);
        var c = PR.bind(null, e, l);
        l.then(c, c);
      }
    });
  }
  function At(e, t, i) {
    var l = t.deletions;
    if (l !== null)
      for (var c = 0; c < l.length; c++) {
        var s = l[c], m = e, C = t, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (lo(O.type)) {
                Xe = O.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              Xe = O.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              Xe = O.stateNode.containerInfo, Ht = !0;
              break e;
          }
          O = O.return;
        }
        if (Xe === null) throw Error(a(160));
        _h(m, C, s), Xe = null, Ht = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Eh(t, e, i), t = t.sibling;
  }
  var Cn = null;
  function Eh(e, t, i) {
    var l = e.alternate, c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (c & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var s = 0; s < l.length; s++) {
            var m = l[s];
            m.ref.impl = m.nextImpl;
          }
        At(t, e, i), Nt(e), c & 4 && (Ji(3, e, e.return), Pr(3, e), Ji(5, e, e.return));
        break;
      case 1:
        At(t, e, i), Nt(e), c & 512 && (Ue || l === null || Ct(l, l.return)), c & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (s = Cn, At(t, e, i), Nt(e), c & 512 && (Ue || l === null || Ct(l, l.return)), c & 4)
          if (c = l !== null ? l.memoizedState : null, i = e.memoizedState, l === null)
            if (i === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = cy(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, i = e.memoizedProps, c = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        l = c.getElementsByTagName("title")[0], (!l || l[cr] || l[yt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = c.createElement(t), c.head.insertBefore(
                          l,
                          c.querySelector("head > title")
                        )), _t(l, t, i), l[yt] = e, pt(l), t = l;
                        break e;
                      case "link":
                        if (s = zy(
                          "link",
                          "href",
                          c
                        ).get(t + (i.href || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (l = s[m], l.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && l.getAttribute("rel") === (i.rel == null ? null : i.rel) && l.getAttribute("title") === (i.title == null ? null : i.title) && l.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        l = c.createElement(t), _t(l, t, i), c.head.appendChild(l);
                        break;
                      case "meta":
                        if (s = zy(
                          "meta",
                          "content",
                          c
                        ).get(t + (i.content || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (l = s[m], l.getAttribute("content") === (i.content == null ? null : "" + i.content) && l.getAttribute("name") === (i.name == null ? null : i.name) && l.getAttribute("property") === (i.property == null ? null : i.property) && l.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && l.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        l = c.createElement(t), _t(l, t, i), c.head.appendChild(l);
                        break;
                      default:
                        throw Error(a(468, t));
                    }
                    l[yt] = e, pt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                mt || yd(s, e.type, e.stateNode);
            else
              e.stateNode = Ny(
                s,
                i,
                e.memoizedProps
              );
          else
            c !== i ? (c === null ? (t = l.stateNode, t === null || Ue || t.parentNode.removeChild(t)) : c.count--, i === null ? mt || yd(s, e.type, e.stateNode) : Ny(s, i, e.memoizedProps)) : i === null && e.stateNode !== null && _f(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        At(t, e, i), Nt(e), c & 512 && (Ue || l === null || Ct(l, l.return)), l !== null && c & 4 && _f(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (s = Ln, Ln = !1, At(t, e, i), Ln = s, Nt(e), c & 512 && (Ue || l === null || Ct(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ul(t, ""), je = !0;
          } catch (k) {
            Ve(e, e.return, k);
          }
        }
        c & 4 && e.stateNode != null && (t = e.memoizedProps, _f(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), c & 1024 && (Af = !0);
        break;
      case 6:
        if (At(t, e, i), Nt(e), c & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, je = !0;
          } catch (k) {
            Ve(e, e.return, k);
          }
        }
        break;
      case 3:
        if (je = !1, ju = null, s = Cn, Cn = Fr(t.containerInfo), At(t, e, i), Cn = s, Nt(e), c & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            ql(t.containerInfo);
          } catch (k) {
            Ve(e, e.return, k);
          }
        Af && (Af = !1, Th(e)), je = !1;
        break;
      case 4:
        c = Ln, Ln = mt, l = Kg(), s = Cn, Cn = Fr(
          e.stateNode.containerInfo
        ), At(t, e, i), Nt(e), Cn = s, je && Ur && (hu = !0), je = l, Ln = c;
        break;
      case 12:
        At(t, e, i), Nt(e);
        break;
      case 31:
        At(t, e, i), Nt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
        break;
      case 13:
        At(t, e, i), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Cu = kt()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = l !== null && l.memoizedState !== null;
        var C = mt, O = Ue, L = Ln;
        mt = C || s, Ln = L || s, Ue = O || m, At(t, e, i), Ue = O, Ln = L, mt = C, Nt(e), c & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || l === null || m || mt || Ue || (t = m || Ue, i = mt, l = Ue, mt = s || mt, Ue = t, Wi(e, 2), mt = i, Ue = l), !s && Ln || zf(e, s)), c & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, xu(e, i))));
        break;
      case 19:
        At(t, e, i), Nt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xu(e, t)));
        break;
      case 30:
        c & 512 && (Ue || l === null || Ct(l, l.return)), c = Kg(), s = Ur, m = (i & 335544064) === i, C = e.memoizedProps, Ur = m && si(
          C.default,
          C.update
        ) !== "none", At(t, e, i), Nt(e), m && l !== null && je && (e.flags |= 4), Ur = s, je = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (Ue || l === null || Ct(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        At(t, e, i), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var i, l = e.return; l !== null; ) {
          if (fh(l)) {
            i = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var c = e.return; c !== null; ) {
          if (bf(c)) {
            var s = c.stateNode;
            l === null ? l = [s] : l.push(s);
          }
          if (Sf(c)) break;
          c = c.return;
        }
        var m = l;
        if (i == null) throw Error(a(160));
        switch (i.tag) {
          case 27:
            var C = i.stateNode, O = Rf(e);
            pu(
              e,
              O,
              C,
              m
            );
            break;
          case 5:
            var L = i.stateNode;
            i.flags & 32 && (ul(L, ""), i.flags &= -33);
            var k = Rf(e);
            pu(
              e,
              k,
              L,
              m
            );
            break;
          case 3:
          case 4:
            var X = i.stateNode.containerInfo, j = Rf(e);
            wf(
              e,
              j,
              X,
              m
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (I) {
        Ve(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Th(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Th(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Gl = !0, t.reset(), Gl = !1), e = e.sibling;
      }
  }
  function Tl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Oh(t, e), t = t.sibling;
    else yh(t);
  }
  function Oh(e, t) {
    var i = e.alternate;
    if (i === null) Ef(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Nf = $n = !1, gh(), Tl(t, e), !$n && !hu) {
            if (e = Hn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                i = e[l];
                var c = e[l + 1];
                my(i, e[l + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + c + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Nf = !0;
          }
          Hn = null;
          break;
        case 5:
          Tl(t, e);
          break;
        case 4:
          l = $n, $n = !1, Tl(t, e), $n && (hu = !0), $n = l;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? Ef(e, !1) : Tl(t, e));
          break;
        case 30:
          l = $n, c = gh(), $n = !1, Tl(t, e), $n && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = ci(s, m), m = ci(i.memoizedProps, m);
          var C = si(s.default, s.update);
          C === "none" ? t = !1 : (s = i.memoizedState, i.memoizedState = null, i = e.child, Pt = 0, t = Mf(
            e,
            i,
            t,
            m,
            C,
            s,
            !0
          ), Pt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (jl(
            e,
            e.memoizedProps.onUpdate
          ), Hn = c) : c !== null && (c.push.apply(c, Hn), Hn = c), $n = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Tl(t, e);
      }
  }
  function Vn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sh(e, t.alternate, t), t = t.sibling;
  }
  function Wi(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, l = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ji(4, i, i.return), Wi(
            i,
            l
          );
          break;
        case 1:
          Ct(i, i.return);
          var c = i.stateNode;
          typeof c.componentWillUnmount == "function" && ch(
            i,
            i.return,
            c
          ), Wi(
            i,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Ty(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Ct(i, i.return), i.tag !== 5 && i.tag !== 27 || Hr(i), Wi(
            i,
            l
          );
          break;
        case 6:
          Hr(i);
          break;
        case 26:
          Ct(i, i.return), c = i.stateNode, i.memoizedState !== null || c === null || Ue || c.parentNode.removeChild(c), Wi(
            i,
            l
          );
          break;
        case 22:
          i.memoizedState === null && Wi(
            i,
            l
          );
          break;
        case 30:
          Ct(i, i.return), Wi(
            i,
            l
          );
          break;
        case 7:
          Ct(i, i.return);
        default:
          Wi(
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function _n(e, t, i) {
    for (i = (t.subtreeFlags & 8772) !== 0 ? i : i & -2, t = t.child; t !== null; ) {
      var l = t.alternate, c = e, s = t, m = s.flags, C = (i & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          _n(
            c,
            s,
            i
          ), Pr(4, s);
          break;
        case 1:
          if (_n(
            c,
            s,
            i
          ), l = s, c = l.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (k) {
              Ve(l, l.return, k);
            }
          if (l = s, c = l.updateQueue, c !== null) {
            var O = l.stateNode;
            try {
              var L = c.shared.hiddenCallbacks;
              if (L !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < L.length; c++)
                  Zm(L[c], O);
            } catch (k) {
              Ve(l, l.return, k);
            }
          }
          C && m & 64 && uh(s), Pn(s, s.return);
          break;
        case 27:
          (i & 2) !== 0 && dh(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || sh(s), _n(
            c,
            s,
            i
          ), C && l === null && m & 4 && Cf(s), Pn(s, s.return);
          break;
        case 6:
          sh(s);
          break;
        case 26:
          O = s.stateNode, s.memoizedState !== null || O === null || mt || yd(
            Fr(O.ownerDocument),
            s.type,
            O
          ), _n(
            c,
            s,
            i
          ), C && l === null && m & 4 && Cf(s), Pn(s, s.return);
          break;
        case 12:
          _n(
            c,
            s,
            i
          );
          break;
        case 31:
          _n(
            c,
            s,
            i
          ), C && m & 4 && Rh(c, s);
          break;
        case 13:
          _n(
            c,
            s,
            i
          ), C && m & 4 && wh(c, s);
          break;
        case 22:
          s.memoizedState === null && _n(
            c,
            s,
            i
          ), Pn(s, s.return);
          break;
        case 30:
          _n(
            c,
            s,
            i
          ), Pn(s, s.return);
          break;
        case 7:
          Pn(s, s.return);
        default:
          _n(
            c,
            s,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Pf(e, t) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && Cr(i));
  }
  function Hf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Cr(e));
  }
  function dn(e, t, i, l) {
    var c = (i & 335544064) === i;
    if (t.subtreeFlags & (c ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Dh(
          e,
          t,
          i,
          l
        ), t = t.sibling;
    else c && hh(t);
  }
  function Dh(e, t, i, l) {
    var c = (i & 335544064) === i;
    c && t.alternate === null && t.return !== null && t.return.alternate !== null && vu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        dn(
          e,
          t,
          i,
          l
        ), s & 2048 && Pr(9, t);
        break;
      case 1:
        dn(
          e,
          t,
          i,
          l
        );
        break;
      case 3:
        dn(
          e,
          t,
          i,
          l
        ), c && Nf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Cr(s)));
        break;
      case 12:
        if (s & 2048) {
          dn(
            e,
            t,
            i,
            l
          ), s = t.stateNode;
          try {
            var m = t.memoizedProps, C = m.id, O = m.onPostCommit;
            typeof O == "function" && O(
              C,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (L) {
            Ve(t, t.return, L);
          }
        } else
          dn(
            e,
            t,
            i,
            l
          );
        break;
      case 31:
        dn(
          e,
          t,
          i,
          l
        );
        break;
      case 13:
        dn(
          e,
          t,
          i,
          l
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, C = t.alternate, t.memoizedState !== null ? (c && C !== null && C.memoizedState === null && vu(C), m._visibility & 2 ? dn(
          e,
          t,
          i,
          l
        ) : Lr(
          e,
          t
        )) : (c && C !== null && C.memoizedState !== null && vu(t), m._visibility & 2 ? dn(
          e,
          t,
          i,
          l
        ) : (m._visibility |= 2, Ol(
          e,
          t,
          i,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Pf(C, t);
        break;
      case 24:
        dn(
          e,
          t,
          i,
          l
        ), s & 2048 && Hf(t.alternate, t);
        break;
      case 30:
        c && (s = t.alternate, s !== null && (Un(s.child, !0), Un(t.child, !0))), dn(
          e,
          t,
          i,
          l
        );
        break;
      default:
        dn(
          e,
          t,
          i,
          l
        );
    }
  }
  function Ol(e, t, i, l, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, m = t, C = i, O = l, L = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Ol(
            s,
            m,
            C,
            O,
            c
          ), Pr(8, m);
          break;
        case 23:
          break;
        case 22:
          var k = m.stateNode;
          m.memoizedState !== null ? k._visibility & 2 ? Ol(
            s,
            m,
            C,
            O,
            c
          ) : Lr(
            s,
            m
          ) : (k._visibility |= 2, Ol(
            s,
            m,
            C,
            O,
            c
          )), c && L & 2048 && Pf(
            m.alternate,
            m
          );
          break;
        case 24:
          Ol(
            s,
            m,
            C,
            O,
            c
          ), c && L & 2048 && Hf(m.alternate, m);
          break;
        default:
          Ol(
            s,
            m,
            C,
            O,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Lr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var i = e, l = t, c = l.flags;
        switch (l.tag) {
          case 22:
            Lr(i, l), c & 2048 && Pf(
              l.alternate,
              l
            );
            break;
          case 24:
            Lr(i, l), c & 2048 && Hf(l.alternate, l);
            break;
          default:
            Lr(i, l);
        }
        t = t.sibling;
      }
  }
  var ko = 8192;
  function Go(e, t, i) {
    if (e.subtreeFlags & ko)
      for (e = e.child; e !== null; )
        Mh(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function Mh(e, t, i) {
    switch (e.tag) {
      case 26:
        Go(
          e,
          t,
          i
        ), e.flags & ko && (e.memoizedState !== null ? D1(
          i,
          Cn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Uy(i, e)));
        break;
      case 5:
        Go(
          e,
          t,
          i
        ), e.flags & ko && (e = e.stateNode, (t & 335544128) === t && Uy(i, e));
        break;
      case 3:
      case 4:
        var l = Cn;
        Cn = Fr(e.stateNode.containerInfo), Go(
          e,
          t,
          i
        ), Cn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = ko, ko = 16777216, Go(
          e,
          t,
          i
        ), ko = l) : Go(
          e,
          t,
          i
        ));
        break;
      case 30:
        if ((e.flags & ko) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var c = e.stateNode;
          c.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(l, c);
        }
        Go(
          e,
          t,
          i
        );
        break;
      default:
        Go(
          e,
          t,
          i
        );
    }
  }
  function Ah(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function $r(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var l = t[i];
          vt = l, zh(
            l,
            e
          );
        }
      Ah(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Nh(e), e = e.sibling;
  }
  function Nh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        $r(e), e.flags & 2048 && Ji(9, e, e.return);
        break;
      case 3:
        $r(e);
        break;
      case 12:
        $r(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Su(e)) : $r(e);
        break;
      default:
        $r(e);
    }
  }
  function Su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var l = t[i];
          vt = l, zh(
            l,
            e
          );
        }
      Ah(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, t, t.return), Su(t);
          break;
        case 22:
          i = t.stateNode, i._visibility & 2 && (i._visibility &= -3, Su(t));
          break;
        default:
          Su(t);
      }
      e = e.sibling;
    }
  }
  function zh(e, t) {
    for (; vt !== null; ) {
      var i = vt;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, i, t);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var l = i.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Cr(i.memoizedState.cache);
      }
      if (l = i.child, l !== null) l.return = i, vt = l;
      else
        e: for (i = e; vt !== null; ) {
          l = vt;
          var c = l.sibling, s = l.return;
          if (Ch(l), l === i) {
            vt = null;
            break e;
          }
          if (c !== null) {
            c.return = s, vt = c;
            break e;
          }
          vt = s;
        }
    }
  }
  var RR = {
    getCacheForType: function(e) {
      var t = xt(ot), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return xt(ot).controller.signal;
    }
  }, wR = typeof WeakMap == "function" ? WeakMap : Map, Pe = 0, Ge = null, Ee = null, De = 0, $e = 0, Zt = null, eo = !1, Dl = !1, Uf = !1, xi = 0, We = 0, to = 0, qo = 0, bu = 0, Qt = 0, Ml = 0, Vr = null, Ut = null, Lf = !1, Cu = 0, jh = 0, _u = 1 / 0, Ru = null, no = null, Ze = 0, Rn = null, Fo = null, Bn = 0, $f = 0, Vf = null, Ph = null, Al = null, Nl = null, zl = null, Br = 0, wu = null;
  function Jt() {
    return (Pe & 2) !== 0 && De !== 0 ? De & -De : W.T !== null ? Zf() : Lg();
  }
  function Hh() {
    if (Qt === 0)
      if ((De & 536870912) === 0 || we) {
        var e = xa;
        xa <<= 1, (xa & 3932160) === 0 && (xa = 262144), Qt = e;
      } else Qt = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), Qt;
  }
  function jl(e, t) {
    if (t != null) {
      var i = e.stateNode, l = i.ref;
      l === null && (l = i.ref = vy(
        ci(e.memoizedProps, i)
      )), Nl === null && (Nl = []), Nl.push(t.bind(null, l));
    }
  }
  function Lt(e, t, i) {
    (e === Ge && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (Pl(e, 0), io(
      e,
      De,
      Qt,
      !1
    )), ur(e, i), ((Pe & 2) === 0 || e !== Ge) && (e === Ge && ((Pe & 2) === 0 && (qo |= i), We === 4 && io(
      e,
      De,
      Qt,
      !1
    )), In(e));
  }
  function Uh(e, t, i) {
    if ((Pe & 6) !== 0) throw Error(a(327));
    var l = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ar(e, t), c = l ? OR(e, t) : If(e, t, !0), s = l;
    do {
      if (c === 0) {
        Dl && !l && io(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, s && !ER(i)) {
          c = If(e, t, !1), s = !1;
          continue;
        }
        if (c === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var C = e;
              c = Vr;
              var O = C.current.memoizedState.isDehydrated;
              if (O && (Pl(C, m).flags |= 256), m = If(
                C,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Uf && !O) {
                  C.errorRecoveryDisabledLanes |= s, qo |= s, c = 4;
                  break e;
                }
                s = Ut, Ut = c, s !== null && (Ut === null ? Ut = s : Ut.push.apply(
                  Ut,
                  s
                ));
              }
              c = m;
            }
            if (s = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Pl(e, 0), io(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, s = c, s) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              io(
                l,
                t,
                Qt,
                !eo
              );
              break e;
            case 2:
              Ut = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (c = Cu + 300 - kt(), 10 < c)) {
            if (io(
              l,
              t,
              Qt,
              !eo
            ), ba(l, 0, !0) !== 0) break e;
            Bn = t, l.timeoutHandle = ad(
              Lh.bind(
                null,
                l,
                i,
                Ut,
                Ru,
                Lf,
                t,
                Qt,
                qo,
                Ml,
                eo,
                s,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          Lh(
            l,
            i,
            Ut,
            Ru,
            Lf,
            t,
            Qt,
            qo,
            Ml,
            eo,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    In(e);
  }
  function Lh(e, t, i, l, c, s, m, C, O, L, k, X, j, I) {
    e.timeoutHandle = -1;
    var ne = t.subtreeFlags, fe = (s & 335544064) === s;
    if (X = null, (fe || ne & 8192 || (ne & 16785408) === 16785408) && (X = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Nn
    }, Xt = null, Mh(
      t,
      s,
      X
    ), fe && (ne = X, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (ne.count++, ne.waitingForViewTransition = !0, ne = Xr.bind(ne), fe.finished.then(ne, ne))), ne = (s & 62914560) === s ? Cu - kt() : (s & 4194048) === s ? jh - kt() : 0, ne = M1(
      X,
      ne
    ), ne !== null)) {
      Bn = s, e.cancelPendingCommit = ne(
        Fh.bind(
          null,
          e,
          t,
          s,
          i,
          l,
          c,
          m,
          C,
          O,
          L,
          k,
          X,
          null,
          j,
          I
        )
      ), io(e, s, m, !L);
      return;
    }
    Fh(
      e,
      t,
      s,
      i,
      l,
      c,
      m,
      C,
      O,
      L,
      k,
      X
    );
  }
  function ER(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var l = 0; l < i.length; l++) {
          var c = i[l], s = c.getSnapshot;
          c = c.value;
          try {
            if (!Kt(s(), c)) return !1;
          } catch {
            return !1;
          }
        }
      if (i = t.child, t.subtreeFlags & 16384 && i !== null)
        i.return = t, t = i;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function io(e, t, i, l) {
    t = zg(e, t), t &= ~bu, t &= ~qo, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var s = 31 - qt(c), m = 1 << s;
      l[s] = -1, c &= ~m;
    }
    i !== 0 && Pg(e, i, t);
  }
  function Eu() {
    return (Pe & 6) === 0 ? (Ir(0), !1) : !0;
  }
  function Bf() {
    if (Ee !== null) {
      if ($e === 0)
        var e = Ee.return;
      else
        e = Ee, pi = zo = null, Ys(e), bl = null, wr = 0, e = Ee;
      for (; e !== null; )
        ah(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function Pl(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, ZR(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), Bn = 0, Bf(), Ge = e, Ee = i = fi(e.current, null), De = t, $e = 0, Zt = null, eo = !1, Dl = ar(e, t), Uf = !1, Ml = Qt = bu = qo = to = We = 0, Ut = Vr = null, Lf = !1, xi = zg(e, t), ja(), i;
  }
  function $h(e, t) {
    Ce = null, W.H = lu, t === Sl || t === qa ? (t = Fm(), $e = 3) : t === Ps ? (t = Fm(), $e = 4) : $e = t === sf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Zt = t, Ee === null && (We = 1, ru(
      e,
      un(t, e.current)
    ));
  }
  function Vh() {
    var e = St.current;
    return e === null ? !0 : (De & 4194048) === De ? Tt === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === Tt : !1;
  }
  function Bh() {
    var e = W.H;
    return W.H = lu, e === null ? lu : e;
  }
  function Ih() {
    var e = W.A;
    return W.A = RR, e;
  }
  function Tu() {
    We = 4, eo || (De & 4194048) !== De && St.current !== null || (Dl = !0), (to & 134217727) === 0 && (qo & 134217727) === 0 || Ge === null || io(
      Ge,
      De,
      Qt,
      !1
    );
  }
  function If(e, t, i) {
    var l = Pe;
    Pe |= 2;
    var c = Bh(), s = Ih();
    (Ge !== e || De !== t) && (Ru = null, Pl(e, t)), t = !1;
    var m = We;
    e: do
      try {
        if ($e !== 0 && Ee !== null) {
          var C = Ee, O = Zt;
          switch ($e) {
            case 8:
              Bf(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var L = $e;
              if ($e = 0, Zt = null, Hl(e, C, O, L), i && Dl) {
                m = 0;
                break e;
              }
              break;
            default:
              L = $e, $e = 0, Zt = null, Hl(e, C, O, L);
          }
        }
        TR(), m = We;
        break;
      } catch (k) {
        $h(e, k);
      }
    while (!0);
    return t && e.shellSuspendCounter++, pi = zo = null, Pe = l, W.H = c, W.A = s, Ee === null && (Ge = null, De = 0, ja()), m;
  }
  function TR() {
    for (; Ee !== null; ) kh(Ee);
  }
  function OR(e, t) {
    var i = Pe;
    Pe |= 2;
    var l = Bh(), c = Ih();
    Ge !== e || De !== t ? (Ru = null, _u = kt() + 500, Pl(e, t)) : Dl = ar(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Ee !== null) {
          t = Ee;
          var s = Zt;
          t: switch ($e) {
            case 1:
              $e = 0, Zt = null, Hl(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Gm(s)) {
                $e = 0, Zt = null, Gh(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || Ge !== e || ($e = 7), In(e);
              }, s.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              Gm(s) ? ($e = 0, Zt = null, Gh(t)) : ($e = 0, Zt = null, Hl(e, t, s, 7));
              break;
            case 5:
              var m = null;
              switch (Ee.tag) {
                case 26:
                  m = Ee.memoizedState;
                case 5:
                case 27:
                  var C = Ee;
                  if (m ? Py(m) : C.stateNode.complete) {
                    $e = 0, Zt = null;
                    var O = C.sibling;
                    if (O !== null) Ee = O;
                    else {
                      var L = C.return;
                      L !== null ? (Ee = L, Ou(L)) : Ee = null;
                    }
                    break t;
                  }
              }
              $e = 0, Zt = null, Hl(e, t, s, 5);
              break;
            case 6:
              $e = 0, Zt = null, Hl(e, t, s, 6);
              break;
            case 8:
              Bf(), We = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        DR();
        break;
      } catch (k) {
        $h(e, k);
      }
    while (!0);
    return pi = zo = null, W.H = l, W.A = c, Pe = i, Ee !== null ? 0 : (Ge = null, De = 0, ja(), We);
  }
  function DR() {
    for (; Ee !== null && !FC(); )
      kh(Ee);
  }
  function kh(e) {
    var t = lh(e.alternate, e, xi);
    e.memoizedProps = e.pendingProps, t === null ? Ou(e) : Ee = t;
  }
  function Gh(e) {
    var t = e, i = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Jv(
          i,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = Jv(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Ys(t);
        var l = t;
        l === gt && (we ? (Va(l), l.tag === 5 && l.stateNode != null && (qe = l.stateNode)) : (Va(l), we = !0));
      default:
        ah(i, t), t = Ee = zm(t, xi), t = lh(i, t, xi);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ou(e) : Ee = t;
  }
  function Hl(e, t, i, l) {
    pi = zo = null, Ys(t), bl = null, wr = 0;
    var c = t.return;
    try {
      if (vR(
        e,
        c,
        t,
        i,
        De
      )) {
        We = 1, ru(
          e,
          un(i, e.current)
        ), Ee = null;
        return;
      }
    } catch (s) {
      if (c !== null) throw Ee = c, s;
      We = 1, ru(
        e,
        un(i, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : Dl || (De & 536870912) !== 0 ? e = !1 : (eo = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = St.current, l !== null && l.tag === 13 && (l.flags |= 16384))), qh(t, e)) : Ou(t);
  }
  function Ou(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        qh(
          t,
          eo
        );
        return;
      }
      e = t.return;
      var i = SR(
        t.alternate,
        t,
        xi
      );
      if (i !== null) {
        Ee = i;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    We === 0 && (We = 5);
  }
  function qh(e, t) {
    do {
      var i = bR(e.alternate, e);
      if (i !== null) {
        i.flags &= 32767, Ee = i;
        return;
      }
      if (i = e.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = i;
    } while (e !== null);
    We = 6, Ee = null;
  }
  function Fh(e, t, i, l, c, s, m, C, O, L, k, X) {
    e.cancelPendingCommit = null;
    do
      Du();
    while (Ze !== 0);
    if ((Pe & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === Ge && (Ee = Ge = null, De = 0), Fo = t, Rn = e, Bn = i, Vf = c, Ph = l, MR(
        e,
        t,
        i,
        m,
        C,
        O,
        X
      );
    }
  }
  function MR(e, t, i, l, c, s, m) {
    var C = t.lanes | t.childLanes;
    if ($f = C, C |= Cs, n_(
      e,
      i,
      C,
      l,
      c,
      s
    ), Nl = null, (i & 335544064) === i ? (zl = oR(e), l = 10262) : (zl = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, HR(ha, function() {
      return Ff(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), gu = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = W.T, W.T = null, c = le.p, le.p = 2, s = Pe, Pe |= 4;
      try {
        CR(e, t, i);
      } finally {
        Pe = s, le.p = c, W.T = l;
      }
    }
    Ze = 1, gu ? Al = n1(
      m,
      e.containerInfo,
      zl,
      kf,
      Gf,
      NR,
      qf,
      Ff,
      AR
    ) : (kf(), Gf(), qf());
  }
  function AR(e) {
    if (Ze !== 0) {
      var t = Rn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function NR() {
    Ze === 3 && (Ze = 0, Oh(Fo, Rn), Ze = 4);
  }
  function kf() {
    if (Ze === 1) {
      Ze = 0;
      var e = Rn, t = Fo, i = Bn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = W.T, W.T = null;
        var c = le.p;
        le.p = 2;
        var s = Pe;
        Pe |= 4;
        try {
          Ur = hu = !1, Eh(t, e, i), i = od;
          var m = _m(e.containerInfo), C = i.focusedElem, O = i.selectionRange;
          if (m !== C && C && C.ownerDocument && Cm(
            C.ownerDocument.documentElement,
            C
          )) {
            if (O !== null && hs(C)) {
              var L = O.start, k = O.end;
              if (k === void 0 && (k = L), "selectionStart" in C)
                C.selectionStart = L, C.selectionEnd = Math.min(
                  k,
                  C.value.length
                );
              else {
                var X = C.ownerDocument || document, j = X && X.defaultView || window;
                if (j.getSelection) {
                  var I = j.getSelection(), ne = C.textContent.length, fe = Math.min(O.start, ne), _e = O.end === void 0 ? fe : Math.min(O.end, ne);
                  !I.extend && fe > _e && (m = _e, _e = fe, fe = m);
                  var U = bm(
                    C,
                    fe
                  ), D = bm(
                    C,
                    _e
                  );
                  if (U && D && (I.rangeCount !== 1 || I.anchorNode !== U.node || I.anchorOffset !== U.offset || I.focusNode !== D.node || I.focusOffset !== D.offset)) {
                    var B = X.createRange();
                    B.setStart(U.node, U.offset), I.removeAllRanges(), fe > _e ? (I.addRange(B), I.extend(D.node, D.offset)) : (B.setEnd(D.node, D.offset), I.addRange(B));
                  }
                }
              }
            }
            for (X = [], I = C; I = I.parentNode; )
              I.nodeType === 1 && X.push({
                element: I,
                left: I.scrollLeft,
                top: I.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < X.length; C++) {
              var Y = X[C];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          Gl = !!id, od = id = null;
        } finally {
          Pe = s, le.p = c, W.T = l;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function Gf() {
    if (Ze === 2) {
      Ze = 0;
      var e = Rn, t = Fo, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = W.T, W.T = null;
        var l = le.p;
        le.p = 2;
        var c = Pe;
        Pe |= 4;
        try {
          Sh(e, t.alternate, t);
        } finally {
          Pe = c, le.p = l, W.T = i;
        }
      }
      Ze = 3;
    }
  }
  function qf() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = Al;
      Al = null, KC();
      var t = Rn, i = Fo, l = Bn, c = Ph, s = (l & 335544064) === l ? 10262 : 10256;
      if ((i.subtreeFlags & s) !== 0 || (i.flags & s) !== 0 ? Ze = 5 : (Ze = 0, Fo = Rn = null, Kh(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (no = null), Wc(l), i = i.stateNode, Gt && typeof Gt.onCommitFiberRoot == "function")
        try {
          Gt.onCommitFiberRoot(
            rr,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        i = W.T, s = le.p, le.p = 2, W.T = null;
        try {
          for (var m = t.onRecoverableError, C = 0; C < c.length; C++) {
            var O = c[C];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          W.T = i, le.p = s;
        }
      }
      if (c = Nl, m = zl, zl = null, c !== null && (Nl = null, m === null && (m = []), e !== null))
        for (O = 0; O < c.length; O++)
          i = (0, c[O])(
            m
          ), i !== void 0 && e.finished.finally(i);
      (Bn & 3) !== 0 && Du(), In(t), s = t.pendingLanes, (l & 261930) !== 0 && (s & 42) !== 0 ? t === wu ? Br++ : (Br = 0, wu = t) : (Br = 0, wu = null), Ir(0);
    }
  }
  function Kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Cr(t)));
  }
  function Du() {
    return Al !== null && (Al.skipTransition(), Al = null), kf(), Gf(), qf(), Ff();
  }
  function Ff() {
    if (Ze !== 5) return !1;
    var e = Rn, t = $f;
    $f = 0;
    var i = Wc(Bn), l = W.T, c = le.p;
    try {
      le.p = 32 > i ? 32 : i, W.T = null, i = Vf, Vf = null;
      var s = Rn, m = Bn;
      if (Ze = 0, Fo = Rn = null, Bn = 0, (Pe & 6) !== 0) throw Error(a(331));
      var C = Pe;
      if (Pe |= 4, Nh(s.current), Dh(
        s,
        s.current,
        m,
        i
      ), Pe = C, Ir(0, !1), Gt && typeof Gt.onPostCommitFiberRoot == "function")
        try {
          Gt.onPostCommitFiberRoot(rr, s);
        } catch {
        }
      return !0;
    } finally {
      le.p = c, W.T = l, Kh(e, t);
    }
  }
  function Yh(e, t, i) {
    t = un(i, t), t = cf(e.stateNode, t, 2), e = Yi(e, t, 2), e !== null && (ur(e, 2), In(e));
  }
  function Ve(e, t, i) {
    if (e.tag === 3)
      Yh(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Yh(
            t,
            e,
            i
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (no === null || !no.has(l))) {
            e = un(i, e), i = Gv(2), l = Yi(t, i, 2), l !== null && (qv(
              i,
              l,
              t,
              e
            ), ur(l, 2), In(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kf(e, t, i) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new wR();
      var c = /* @__PURE__ */ new Set();
      l.set(t, c);
    } else
      c = l.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), l.set(t, c));
    c.has(i) || (Uf = !0, c.add(i), e = zR.bind(null, e, t, i), t.then(e, e));
  }
  function zR(e, t, i) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, Ge === e && (De & i) === i && ((We === 4 || We === 3 && (De & 62914560) === De && 300 > kt() - Cu) && (Pe & 2) === 0 ? Pl(e, 0) : bu |= i, Ml === De && (Ml = 0)), In(e);
  }
  function Xh(e, t) {
    t === 0 && (t = jg()), e = Mo(e, t), e !== null && (ur(e, t), In(e));
  }
  function jR(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Xh(e, i);
  }
  function PR(e, t) {
    var i = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, c = e.memoizedState;
        c !== null && (i = c.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(a(314));
    }
    l !== null && l.delete(t), Xh(e, i);
  }
  function HR(e, t) {
    return Xc(e, t);
  }
  var Ul = null, Ll = null, Yf = !1, Mu = !1, Xf = !1, oo = 0;
  function In(e) {
    e !== Ll && e.next === null && (Ll === null ? Ul = Ll = e : Ll = Ll.next = e), Mu = !0, Yf || (Yf = !0, LR());
  }
  function Ir(e, t) {
    if (!Xf && Mu) {
      Xf = !0;
      do
        for (var i = !1, l = Ul; l !== null; ) {
          if (e !== 0) {
            var c = l.pendingLanes;
            if (c === 0) var s = 0;
            else {
              var m = l.suspendedLanes, C = l.pingedLanes;
              s = (1 << 31 - qt(42 | e) + 1) - 1, s &= c & ~(m & ~C), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (i = !0, Wh(l, s));
          } else
            s = De, s = ba(
              l,
              l === Ge ? s : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (s & 3) === 0 || ar(l, s) || (i = !0, Wh(l, s));
          l = l.next;
        }
      while (i);
      Xf = !1;
    }
  }
  function UR() {
    Zh();
  }
  function Zh() {
    Mu = Yf = !1;
    var e = 0;
    oo !== 0 && XR() && (e = oo);
    for (var t = kt(), i = null, l = Ul; l !== null; ) {
      var c = l.next, s = Qh(l, t);
      s === 0 ? (l.next = null, i === null ? Ul = c : i.next = c, c === null && (Ll = i)) : (i = l, (e !== 0 || (s & 3) !== 0) && (Mu = !0)), l = c;
    }
    Ze !== 0 && Ze !== 5 || Ir(e), oo !== 0 && (oo = 0);
  }
  function Qh(e, t) {
    for (var i = e.suspendedLanes, l = e.pingedLanes, c = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - qt(s), C = 1 << m, O = c[m];
      O === -1 ? ((C & i) === 0 || (C & l) !== 0) && (c[m] = t_(C, t)) : O <= t && (e.expiredLanes |= C), s &= ~C;
    }
    if (t = Ge, i = De, i = ba(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, i === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Zc(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || ar(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (l !== null && Zc(l), Wc(i)) {
        case 2:
        case 8:
          i = Ag;
          break;
        case 32:
          i = ha;
          break;
        case 268435456:
          i = Ng;
          break;
        default:
          i = ha;
      }
      return l = Jh.bind(null, e), i = Xc(i, l), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return l !== null && l !== null && Zc(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Jh(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (Du() && e.callbackNode !== i)
      return null;
    var l = De;
    return l = ba(
      e,
      e === Ge ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Uh(e, l, t), Qh(e, kt()), e.callbackNode != null && e.callbackNode === i ? Jh.bind(null, e) : null);
  }
  function Wh(e, t) {
    if (Du()) return null;
    Uh(e, t, !0);
  }
  function LR() {
    QR(function() {
      (Pe & 6) !== 0 ? Xc(
        Mg,
        UR
      ) : Zh();
    });
  }
  function Zf() {
    if (oo === 0) {
      var e = Ho;
      e === 0 && (e = ya, ya <<= 1, (ya & 261888) === 0 && (ya = 256)), oo = e;
    }
    return oo;
  }
  function ey(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ea(e);
  }
  function $R(e, t, i, l, c) {
    if (t === "submit" && i && i.stateNode === c) {
      var s = ey(
        (c[zt] || null).action
      ), m = l.submitter;
      m && (t = (t = m[zt] || null) ? ey(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var C = new Ma(
        "action",
        "action",
        null,
        l,
        c
      );
      e.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (oo !== 0) {
                  var O = new FormData(c, m);
                  of(
                    i,
                    {
                      pending: !0,
                      data: O,
                      method: c.method,
                      action: s
                    },
                    null,
                    O
                  );
                }
              } else
                typeof s == "function" && (C.preventDefault(), O = new FormData(c, m), of(
                  i,
                  {
                    pending: !0,
                    data: O,
                    method: c.method,
                    action: s
                  },
                  s,
                  O
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var Qf = 0; Qf < bs.length; Qf++) {
    var Jf = bs[Qf], VR = Jf.toLowerCase(), BR = Jf[0].toUpperCase() + Jf.slice(1);
    Sn(
      VR,
      "on" + BR
    );
  }
  Sn(Em, "onAnimationEnd"), Sn(Tm, "onAnimationIteration"), Sn(Om, "onAnimationStart"), Sn("dblclick", "onDoubleClick"), Sn("focusin", "onFocus"), Sn("focusout", "onBlur"), Sn(Z_, "onTransitionRun"), Sn(Q_, "onTransitionStart"), Sn(J_, "onTransitionCancel"), Sn(Dm, "onTransitionEnd"), rl("onMouseEnter", ["mouseout", "mouseover"]), rl("onMouseLeave", ["mouseout", "mouseover"]), rl("onPointerEnter", ["pointerout", "pointerover"]), rl("onPointerLeave", ["pointerout", "pointerover"]), To(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), To(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), To("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), To(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), To(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), To(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), IR = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kr)
  );
  function ty(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var l = e[i], c = l.event;
      l = l.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var m = l.length - 1; 0 <= m; m--) {
            var C = l[m], O = C.instance, L = C.currentTarget;
            if (C = C.listener, O !== s && c.isPropagationStopped())
              break e;
            s = C, c.currentTarget = L;
            try {
              s(c);
            } catch (k) {
              za(k);
            }
            c.currentTarget = null, s = O;
          }
        else
          for (m = 0; m < l.length; m++) {
            if (C = l[m], O = C.instance, L = C.currentTarget, C = C.listener, O !== s && c.isPropagationStopped())
              break e;
            s = C, c.currentTarget = L;
            try {
              s(c);
            } catch (k) {
              za(k);
            }
            c.currentTarget = null, s = O;
          }
      }
    }
  }
  function Te(e, t) {
    var i = t[Vg];
    i === void 0 && (i = t[Vg] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    i.has(l) || (ny(t, e, 2, !1), i.add(l));
  }
  function Wf(e, t, i) {
    var l = 0;
    t && (l |= 4), ny(
      i,
      e,
      l,
      t
    );
  }
  var Au = "_reactListening" + Math.random().toString(36).slice(2);
  function ed(e) {
    if (!e[Au]) {
      e[Au] = !0, kg.forEach(function(i) {
        i !== "selectionchange" && (IR.has(i) || Wf(i, !1, e), Wf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Au] || (t[Au] = !0, Wf("selectionchange", !1, t));
    }
  }
  function ny(e, t, i, l) {
    switch (qy(t)) {
      case 2:
        var c = j1;
        break;
      case 8:
        c = P1;
        break;
      default:
        c = Sd;
    }
    i = c.bind(
      null,
      t,
      i,
      e
    ), c = void 0, !as || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), l ? c !== void 0 ? e.addEventListener(t, i, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, i, !0) : c !== void 0 ? e.addEventListener(t, i, {
      passive: c
    }) : e.addEventListener(t, i, !1);
  }
  function td(e, t, i, l, c) {
    var s = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var m = l.tag;
        if (m === 3 || m === 4) {
          var C = l.stateNode.containerInfo;
          if (C === c) break;
          if (m === 4)
            for (m = l.return; m !== null; ) {
              var O = m.tag;
              if ((O === 3 || O === 4) && m.stateNode.containerInfo === c)
                return;
              m = m.return;
            }
          for (; C !== null; ) {
            if (m = Eo(C), m === null) return;
            if (O = m.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              l = s = m;
              continue e;
            }
            C = C.parentNode;
          }
        }
        l = l.return;
      }
    nm(function() {
      var L = s, k = ls(i), X = [];
      e: {
        var j = Mm.get(e);
        if (j !== void 0) {
          var I = Ma, ne = e;
          switch (e) {
            case "keypress":
              if (Oa(i) === 0) break e;
            case "keydown":
            case "keyup":
              I = E_;
              break;
            case "focusin":
              ne = "focus", I = fs;
              break;
            case "focusout":
              ne = "blur", I = fs;
              break;
            case "beforeblur":
            case "afterblur":
              I = fs;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              I = lm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = g_;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = A_;
              break;
            case Em:
            case Tm:
            case Om:
              I = h_;
              break;
            case Dm:
              I = z_;
              break;
            case "scroll":
            case "scrollend":
              I = d_;
              break;
            case "wheel":
              I = P_;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = x_;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = am;
              break;
            case "submit":
              I = D_;
              break;
            case "toggle":
            case "beforetoggle":
              I = U_;
          }
          var fe = (t & 4) !== 0, _e = !fe && (e === "scroll" || e === "scrollend"), U = fe ? j !== null ? j + "Capture" : null : j;
          fe = [];
          for (var D = L, B; D !== null; ) {
            var Y = D;
            if (B = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || B === null || U === null || (Y = fr(D, U), Y != null && fe.push(
              Gr(D, Y, B)
            )), _e) break;
            D = D.return;
          }
          0 < fe.length && (j = new I(
            j,
            ne,
            null,
            i,
            k
          ), X.push({ event: j, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", I && i !== os && (ne = i.relatedTarget || i.fromElement) && (Eo(ne) || ne[il]))
            break e;
          (j || I) && (ne = k.window === k ? k : (I = k.ownerDocument) ? I.defaultView || I.parentWindow : window, j ? (I = i.relatedTarget || i.toElement, j = L, I = I ? Eo(I) : null, I !== null && (_e = f(I), fe = I.tag, I !== _e || fe !== 5 && fe !== 27 && fe !== 6) && (I = null)) : (j = null, I = L), j !== I && (fe = lm, Y = "onMouseLeave", U = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (fe = am, Y = "onPointerLeave", U = "onPointerEnter", D = "pointer"), _e = j == null ? ne : sr(j), B = I == null ? ne : sr(I), ne = new fe(
            Y,
            D + "leave",
            j,
            i,
            k
          ), ne.target = _e, ne.relatedTarget = B, Y = null, Eo(k) === L && (fe = new fe(
            U,
            D + "enter",
            I,
            i,
            k
          ), fe.target = B, fe.relatedTarget = _e, Y = fe), _e = Y, fe = j && I ? V(
            j,
            I,
            kR
          ) : null, j !== null && iy(
            X,
            ne,
            j,
            fe,
            !1
          ), I !== null && _e !== null && iy(
            X,
            _e,
            I,
            fe,
            !0
          )));
        }
        e: {
          if (j = L ? sr(L) : window, I = j.nodeName && j.nodeName.toLowerCase(), I === "select" || I === "input" && j.type === "file")
            var ue = mm;
          else if (pm(j))
            if (vm)
              ue = K_;
            else {
              ue = q_;
              var Me = G_;
            }
          else
            I = j.nodeName, !I || I.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? L && is(L.elementType) && (ue = mm) : ue = F_;
          if (ue && (ue = ue(e, L))) {
            gm(
              X,
              ue,
              i,
              k
            );
            break e;
          }
          Me && Me(e, j, L);
        }
        switch (Me = L ? sr(L) : window, e) {
          case "focusin":
            (pm(Me) || Me.contentEditable === "true") && (dl = Me, ys = L, xr = null);
            break;
          case "focusout":
            xr = ys = dl = null;
            break;
          case "mousedown":
            xs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xs = !1, Rm(X, i, k);
            break;
          case "selectionchange":
            if (X_) break;
          case "keydown":
          case "keyup":
            Rm(X, i, k);
        }
        var de;
        if (ps)
          e: {
            switch (e) {
              case "compositionstart":
                var ge = "onCompositionStart";
                break e;
              case "compositionend":
                ge = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ge = "onCompositionUpdate";
                break e;
            }
            ge = void 0;
          }
        else
          fl ? fm(e, i) && (ge = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (ge = "onCompositionStart");
        ge && (um && i.locale !== "ko" && (fl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && fl && (de = im()) : ($i = k, us = "value" in $i ? $i.value : $i.textContent, fl = !0)), Me = Nu(L, ge), 0 < Me.length && (ge = new rm(
          ge,
          e,
          null,
          i,
          k
        ), X.push({ event: ge, listeners: Me }), de ? ge.data = de : (de = dm(i), de !== null && (ge.data = de)))), (de = $_ ? V_(e, i) : B_(e, i)) && (ge = Nu(L, "onBeforeInput"), 0 < ge.length && (Me = new rm(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          k
        ), X.push({
          event: Me,
          listeners: ge
        }), Me.data = de)), $R(
          X,
          e,
          L,
          i,
          k
        );
      }
      ty(X, t);
    });
  }
  function Gr(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function Nu(e, t) {
    for (var i = t + "Capture", l = []; e !== null; ) {
      var c = e, s = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || s === null || (c = fr(e, i), c != null && l.unshift(
        Gr(e, c, s)
      ), c = fr(e, t), c != null && l.push(
        Gr(e, c, s)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function kR(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function iy(e, t, i, l, c) {
    for (var s = t._reactName, m = []; i !== null && i !== l; ) {
      var C = i, O = C.alternate, L = C.stateNode;
      if (C = C.tag, O !== null && O === l) break;
      C !== 5 && C !== 26 && C !== 27 || L === null || (O = L, c ? (L = fr(i, s), L != null && m.unshift(
        Gr(i, L, O)
      )) : c || (L = fr(i, s), L != null && m.push(
        Gr(i, L, O)
      ))), i = i.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var GR = /\r\n?/g, qR = /\u0000|\uFFFD/g;
  function oy(e) {
    return (typeof e == "string" ? e : "" + e).replace(GR, `
`).replace(qR, "");
  }
  function ly(e, t) {
    return t = oy(t), oy(e) === t;
  }
  function Be(e, t, i, l, c, s) {
    switch (i) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || ul(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && ul(e, "" + l);
        else return;
        break;
      case "className":
        wa(e, "class", l);
        break;
      case "tabIndex":
        wa(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wa(e, i, l);
        break;
      case "style":
        em(e, l, s);
        return;
      case "data":
        if (t !== "object") {
          wa(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || i !== "href")) {
          e.removeAttribute(i);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(i);
          break;
        }
        l = Ea(l), e.setAttribute(i, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (i === "formAction" ? (t !== "input" && Be(e, t, "name", c.name, c, null), Be(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), Be(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), Be(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : (Be(e, t, "encType", c.encType, c, null), Be(e, t, "method", c.method, c, null), Be(e, t, "target", c.target, c, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(i);
          break;
        }
        l = Ea(l), e.setAttribute(i, l);
        break;
      case "onClick":
        l != null && (e.onclick = Nn);
        return;
      case "onScroll":
        l != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(a(61));
          if (i = l.__html, i != null) {
            if (c.children != null) throw Error(a(60));
            (s != null ? s.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        i = Ea(l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          i
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(i, l) : e.removeAttribute(i);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(i, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(i, l) : e.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(i, l) : e.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(i) : e.setAttribute(i, l);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), Ra(e, "popover", l);
        break;
      case "xlinkActuate":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Ra(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = s_.get(i) || i, Ra(e, i, l);
        else return;
    }
    je = !0;
  }
  function nd(e, t, i, l, c, s) {
    switch (i) {
      case "style":
        em(e, l, s);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(a(61));
          if (i = l.__html, i != null) {
            if (c.children != null) throw Error(a(60));
            (s != null ? s.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof l == "string") ul(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          ul(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        l != null && Te("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Nn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Gg.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (c = i.endsWith("Capture"), s = i.slice(2, c ? i.length - 7 : void 0), t = e[zt] || null, t = t != null ? t[i] : null, typeof t == "function" && e.removeEventListener(s, t, c), typeof l == "function")) {
              typeof t != "function" && t !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(s, l, c);
              break e;
            }
            je = !0, i in e ? e[i] = l : l === !0 ? e.setAttribute(i, "") : Ra(e, i, l);
          }
        return;
    }
    je = !0;
  }
  function _t(e, t, i) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var l = !1, c = !1, s;
        for (s in i)
          if (i.hasOwnProperty(s)) {
            var m = i[s];
            if (m != null)
              switch (s) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(a(137, t));
                default:
                  Be(e, t, s, m, i, null);
              }
          }
        c && Be(e, t, "srcSet", i.srcSet, i, null), l && Be(e, t, "src", i.src, i, null);
        return;
      case "input":
        Te("invalid", e);
        var C = s = m = c = null, O = null, L = null;
        for (l in i)
          if (i.hasOwnProperty(l)) {
            var k = i[l];
            if (k != null)
              switch (l) {
                case "name":
                  c = k;
                  break;
                case "type":
                  m = k;
                  break;
                case "checked":
                  O = k;
                  break;
                case "defaultChecked":
                  L = k;
                  break;
                case "value":
                  s = k;
                  break;
                case "defaultValue":
                  C = k;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (k != null)
                    throw Error(a(137, t));
                  break;
                default:
                  Be(e, t, l, k, i, null);
              }
          }
        Zg(
          e,
          s,
          C,
          O,
          L,
          m,
          c,
          !1
        );
        return;
      case "select":
        Te("invalid", e), l = m = s = null;
        for (c in i)
          if (i.hasOwnProperty(c) && (C = i[c], C != null))
            switch (c) {
              case "value":
                s = C;
                break;
              case "defaultValue":
                m = C;
                break;
              case "multiple":
                l = C;
              default:
                Be(e, t, c, C, i, null);
            }
        t = s, i = m, e.multiple = !!l, t != null ? al(e, !!l, t, !1) : i != null && al(e, !!l, i, !0);
        return;
      case "textarea":
        Te("invalid", e), s = c = l = null;
        for (m in i)
          if (i.hasOwnProperty(m) && (C = i[m], C != null))
            switch (m) {
              case "value":
                l = C;
                break;
              case "defaultValue":
                c = C;
                break;
              case "children":
                s = C;
                break;
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(a(91));
                break;
              default:
                Be(e, t, m, C, i, null);
            }
        Jg(e, l, c, s);
        return;
      case "option":
        for (O in i)
          if (i.hasOwnProperty(O) && (l = i[O], l != null))
            switch (O) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Be(e, t, O, l, i, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < kr.length; l++)
          Te(kr[l], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (L in i)
          if (i.hasOwnProperty(L) && (l = i[L], l != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, t));
              default:
                Be(e, t, L, l, i, null);
            }
        return;
      default:
        if (is(t)) {
          for (k in i)
            i.hasOwnProperty(k) && (l = i[k], l !== void 0 && nd(
              e,
              t,
              k,
              l,
              i,
              void 0
            ));
          return;
        }
    }
    for (C in i)
      i.hasOwnProperty(C) && (l = i[C], l != null && Be(e, t, C, l, i, null));
  }
  var FR = {};
  function KR(e, t, i, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var c = null, s = null, m = null, C = null, O = null, L = null, k = null;
        for (I in i) {
          var X = i[I];
          if (i.hasOwnProperty(I) && X != null)
            switch (I) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = X;
              default:
                l.hasOwnProperty(I) || Be(e, t, I, null, l, X);
            }
        }
        for (var j in l) {
          var I = l[j];
          if (X = i[j], l.hasOwnProperty(j) && (I != null || X != null))
            switch (j) {
              case "type":
                I !== X && (je = !0), s = I;
                break;
              case "name":
                I !== X && (je = !0), c = I;
                break;
              case "checked":
                I !== X && (je = !0), L = I;
                break;
              case "defaultChecked":
                I !== X && (je = !0), k = I;
                break;
              case "value":
                I !== X && (je = !0), m = I;
                break;
              case "defaultValue":
                I !== X && (je = !0), C = I;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(a(137, t));
                break;
              default:
                I !== X && Be(
                  e,
                  t,
                  j,
                  I,
                  l,
                  X
                );
            }
        }
        ts(
          e,
          m,
          C,
          O,
          L,
          k,
          s,
          c
        );
        return;
      case "select":
        I = m = C = j = null;
        for (s in i)
          if (O = i[s], i.hasOwnProperty(s) && O != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                I = O;
              default:
                l.hasOwnProperty(s) || Be(
                  e,
                  t,
                  s,
                  null,
                  l,
                  O
                );
            }
        for (c in l)
          if (s = l[c], O = i[c], l.hasOwnProperty(c) && (s != null || O != null))
            switch (c) {
              case "value":
                s !== O && (je = !0), j = s;
                break;
              case "defaultValue":
                s !== O && (je = !0), C = s;
                break;
              case "multiple":
                s !== O && (je = !0), m = s;
              default:
                s !== O && Be(
                  e,
                  t,
                  c,
                  s,
                  l,
                  O
                );
            }
        t = C, i = m, l = I, j != null ? al(e, !!i, j, !1) : !!l != !!i && (t != null ? al(e, !!i, t, !0) : al(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        I = j = null;
        for (C in i)
          if (c = i[C], i.hasOwnProperty(C) && c != null && !l.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                Be(e, t, C, null, l, c);
            }
        for (m in l)
          if (c = l[m], s = i[m], l.hasOwnProperty(m) && (c != null || s != null))
            switch (m) {
              case "value":
                c !== s && (je = !0), j = c;
                break;
              case "defaultValue":
                c !== s && (je = !0), I = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(a(91));
                break;
              default:
                c !== s && Be(e, t, m, c, l, s);
            }
        Qg(e, j, I);
        return;
      case "option":
        for (var ne in i)
          if (j = i[ne], i.hasOwnProperty(ne) && j != null && !l.hasOwnProperty(ne))
            switch (ne) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  ne,
                  null,
                  l,
                  j
                );
            }
        for (O in l)
          if (j = l[O], I = i[O], l.hasOwnProperty(O) && j !== I && (j != null || I != null))
            switch (O) {
              case "selected":
                j !== I && (je = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  O,
                  j,
                  l,
                  I
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var fe in i)
          j = i[fe], i.hasOwnProperty(fe) && j != null && !l.hasOwnProperty(fe) && Be(e, t, fe, null, l, j);
        for (L in l)
          if (j = l[L], I = i[L], l.hasOwnProperty(L) && j !== I && (j != null || I != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(a(137, t));
                break;
              default:
                Be(
                  e,
                  t,
                  L,
                  j,
                  l,
                  I
                );
            }
        return;
      default:
        if (is(t)) {
          for (var _e in i)
            j = i[_e], i.hasOwnProperty(_e) && j !== void 0 && !l.hasOwnProperty(_e) && nd(
              e,
              t,
              _e,
              void 0,
              l,
              j
            );
          for (k in l)
            j = l[k], I = i[k], !l.hasOwnProperty(k) || j === I || j === void 0 && I === void 0 || nd(
              e,
              t,
              k,
              j,
              l,
              I
            );
          return;
        }
    }
    for (var U in i)
      j = i[U], i.hasOwnProperty(U) && j != null && !l.hasOwnProperty(U) && Be(e, t, U, null, l, j);
    for (X in l)
      j = l[X], I = i[X], !l.hasOwnProperty(X) || j === I || j == null && I == null || Be(e, t, X, j, l, I);
  }
  function ry(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function YR() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), l = 0; l < i.length; l++) {
        var c = i[l], s = c.transferSize, m = c.initiatorType, C = c.duration;
        if (s && C && ry(m)) {
          for (m = 0, C = c.responseEnd, l += 1; l < i.length; l++) {
            var O = i[l], L = O.startTime;
            if (L > C) break;
            var k = O.transferSize, X = O.initiatorType;
            k && ry(X) && (O = O.responseEnd, m += k * (O < C ? 1 : (C - L) / (O - L)));
          }
          if (--l, t += 8 * (s + m) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var id = null, od = null;
  function qr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ay(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function uy(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function cy(e, t, i, l) {
    return i = qr(
      i
    ).createElement(e), i[yt] = l, i[zt] = t, _t(i, e, t), pt(i), i;
  }
  function ld(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rd = null;
  function XR() {
    var e = window.event;
    return e && e.type === "popstate" ? e === rd ? !1 : (rd = e, !0) : (rd = null, !1);
  }
  var ad = typeof setTimeout == "function" ? setTimeout : void 0, ZR = typeof clearTimeout == "function" ? clearTimeout : void 0, sy = typeof Promise == "function" ? Promise : void 0, fy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ad, QR = typeof queueMicrotask == "function" ? queueMicrotask : typeof sy < "u" ? function(e) {
    return sy.resolve(null).then(e).catch(JR);
  } : ad;
  function JR(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function lo(e) {
    return e === "head";
  }
  function dy(e, t) {
    var i = t, l = 0;
    do {
      var c = i.nextSibling;
      if (e.removeChild(i), c && c.nodeType === 8)
        if (i = c.data, i === "/$" || i === "/&") {
          if (l === 0) {
            e.removeChild(c), ql(t);
            return;
          }
          l--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          l++;
        else if (i === "html")
          md(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, md(i);
          for (var s = i.firstChild; s; ) {
            var m = s.nextSibling, C = s.nodeName;
            s[cr] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && s.rel.toLowerCase() === "stylesheet" || i.removeChild(s), s = m;
          }
        } else
          i === "body" && md(e.ownerDocument.body);
      i = c;
    } while (i);
    ql(t);
  }
  function py(e, t) {
    var i = e;
    e = 0;
    do {
      var l = i.nextSibling;
      if (i.nodeType === 1 ? t ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (t ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), l && l.nodeType === 8)
        if (i = l.data, i === "/$") {
          if (e === 0) break;
          e--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || e++;
      i = l;
    } while (i);
  }
  function gy(e, t, i) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, i != null && (e.style.viewTransitionClass = i), i = getComputedStyle(e), i.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var c = l = 0; c < t.length; c++) {
          var s = t[c];
          0 < s.width && 0 < s.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + i.paddingTop, e.marginBottom = "-" + i.paddingBottom);
    }
  }
  function my(e, t) {
    e = e.style, t = t.style;
    var i = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (i = t.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = t.margin, i != null ? e.margin = i : (i = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function WR(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function ud(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return WR(t, i, e);
  }
  function e1(e) {
    return e.documentElement.clientHeight;
  }
  function t1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function n1(e, t, i, l, c, s, m, C, O) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var k = L.startViewTransition({
        update: function() {
          var j = L.defaultView, I = j.navigation && j.navigation.transition, ne = L.fonts.status;
          l();
          var fe = [];
          if (ne === "loaded" && (e1(L), L.fonts.status === "loading" && fe.push(L.fonts.ready)), ne = fe.length, e !== null)
            for (var _e = e.suspenseyImages, U = 0, D = 0; D < _e.length; D++) {
              var B = _e[D];
              if (!B.complete) {
                var Y = B.getBoundingClientRect();
                if (0 < Y.bottom && 0 < Y.right && Y.top < j.innerHeight && Y.left < j.innerWidth) {
                  if (U += Hy(B), U > Pu) {
                    fe.length = ne;
                    break;
                  }
                  B = new Promise(
                    t1.bind(B)
                  ), fe.push(B);
                }
              }
            }
          if (0 < fe.length)
            return j = Promise.race([
              Promise.all(fe),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(c, c), (I ? Promise.allSettled([I.finished, j]) : j).then(s, s);
          if (c(), I)
            return I.finished.then(
              s,
              s
            );
          s();
        },
        types: i
      });
      L.__reactViewTransition = k;
      var X = [];
      return k.ready.then(
        function() {
          for (var j = L.documentElement.getAnimations({
            subtree: !0
          }), I = 0; I < j.length; I++) {
            var ne = j[I], fe = ne.effect, _e = fe.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              X.push(ne), ne = fe.getKeyframes();
              for (var U = _e = void 0, D = !0, B = 0; B < ne.length; B++) {
                var Y = ne[B], ue = Y.width;
                if (_e === void 0) _e = ue;
                else if (_e !== ue) {
                  D = !1;
                  break;
                }
                if (ue = Y.height, U === void 0) U = ue;
                else if (U !== ue) {
                  D = !1;
                  break;
                }
                delete Y.width, delete Y.height, Y.transform === "none" && delete Y.transform;
              }
              D && _e !== void 0 && U !== void 0 && (fe.setKeyframes(ne), D = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), D.width !== _e || D.height !== U) && (D = ne[0], D.width = _e, D.height = U, D = ne[ne.length - 1], D.width = _e, D.height = U, fe.setKeyframes(ne));
            }
          }
          m();
        },
        function(j) {
          L.__reactViewTransition === k && (L.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && O(j);
          } finally {
            l(), c(), m();
          }
        }
      ), k.finished.finally(function() {
        for (var j = 0; j < X.length; j++)
          X[j].cancel();
        L.__reactViewTransition === k && (L.__reactViewTransition = null), C();
      }), k;
    } catch {
      return l(), c(), m(), null;
    }
  }
  function Ko(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ko.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ko.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, i = e.getAnimations({ subtree: !0 }), l = [], c = 0; c < i.length; c++) {
      var s = i[c].effect;
      s !== null && s.target === e && s.pseudoElement === t && l.push(i[c]);
    }
    return l;
  }, Ko.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function vy(e) {
    return {
      name: e,
      group: new Ko("group", e),
      imagePair: new Ko("image-pair", e),
      old: new Ko("old", e),
      new: new Ko("new", e)
    };
  }
  function Wt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Wt.prototype.addEventListener = function(e, t, i) {
    var l = null, c = null;
    if (!(i != null && typeof i != "boolean" && (l = i.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (yy(s, e, t, i) === -1) {
        var m = this, C = t;
        i != null && typeof i != "boolean" && i.once === !0 && (C = function(O) {
          m.removeEventListener(
            e,
            t,
            i
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), l !== null && (c = m.removeEventListener.bind(
          m,
          e,
          t,
          i
        ), l.addEventListener("abort", c, { once: !0 }), c = l.removeEventListener.bind(l, "abort", c)), l = $l(i), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: i,
          attachedListener: C,
          cleanup: c
        }), h(
          this._fragmentFiber.child,
          !1,
          i1,
          e,
          C,
          l
        );
      }
      this._eventListeners = s;
    }
  };
  function i1(e, t, i, l) {
    return T(e).addEventListener(
      t,
      i,
      l
    ), !1;
  }
  Wt.prototype.removeEventListener = function(e, t, i) {
    var l = this._eventListeners;
    if (l !== null && (t = yy(
      l,
      e,
      t,
      i
    ), t !== -1)) {
      var c = l[t];
      i = c.attachedListener;
      var s = c.cleanup;
      c = $l(c.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        o1,
        e,
        i,
        c
      ), l.splice(t, 1), s !== null && s();
    }
  };
  function o1(e, t, i, l) {
    return T(e).removeEventListener(
      t,
      i,
      l
    ), !1;
  }
  function $l(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function hy(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function yy(e, t, i, l) {
    if (e.length === 0) return -1;
    l = hy(l);
    for (var c = 0; c < e.length; c++) {
      var s = e[c];
      if (s.type === t && s.listener === i && hy(s.optionsOrUseCapture) === l)
        return c;
    }
    return -1;
  }
  Wt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = T(t);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (i)
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          l.addEventListener(
            s.type,
            s.attachedListener,
            $l(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), i)
        for (c = 0; c < i.length; c++)
          s = i[c], l.removeEventListener(
            s.type,
            s.attachedListener,
            $l(s.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, Wt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      xy,
      e,
      void 0,
      void 0
    );
  };
  function xy(e, t) {
    return e.tag === 6 ? !1 : (e = T(e), v1(e, t));
  }
  Wt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      cd,
      t,
      void 0,
      void 0
    );
    for (var i = t.length - 1; 0 <= i && !xy(t[i], e); i--) ;
  };
  function cd(e, t) {
    return t.push(e), !1;
  }
  Wt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = T(e), e = qr(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      l1,
      e,
      void 0,
      void 0
    ));
  };
  function l1(e, t) {
    return e.tag === 6 ? !1 : (e = T(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Wt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      r1,
      e,
      void 0,
      void 0
    );
  };
  function r1(e, t) {
    return e.tag === 6 || (e = T(e), t.observe(e)), !1;
  }
  Wt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        a1,
        e,
        void 0,
        void 0
      );
      for (var i = t = 0; i < wn.length; i++) {
        var l = wn[i];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : wn[t++] = l;
      }
      wn.length = t;
    }
  };
  function a1(e, t) {
    return e.tag === 6 || (e = T(e), t.unobserve(e)), !1;
  }
  var wn = [], sd = !1;
  function u1(e, t, i) {
    wn.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), sd || (sd = !0, h1(function() {
      sd = !1;
      var l = wn;
      wn = [];
      for (var c = 0; c < l.length; c++) {
        var s = l[c];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Wt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      c1,
      e,
      void 0,
      void 0
    ), e;
  };
  function c1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = T(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Wt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : T(t).getRootNode(e);
  }, Wt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    h(
      this._fragmentFiber.child,
      !1,
      cd,
      i,
      void 0,
      void 0
    );
    var l = T(t);
    if (i.length === 0) {
      if (i = l, _(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (i = t);
      }
      t = this._fragmentFiber;
      var c = l = i.compareDocumentPosition(e);
      return i === e ? c = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = w(t)[1], i === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = T(i).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = T(i[0]), c = T(i[i.length - 1]);
    var s = _(this._fragmentFiber) ? t.parentElement : l;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), C = c.compareDocumentPosition(e), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = l && s && m & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || s && c === e || O || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !s && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || s1(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function s1(e, t, i, l, c) {
    var s = Eo(c);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (i = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              i = !0;
              break e;
            }
            s = s.return;
          }
          i = !1;
        }
      return i;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = c.ownerDocument, c === s || c === s.documentElement || c === s.body;
      e: {
        for (s = t, t = S(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === i) && (t = V(
      i,
      s,
      A
    ), t === null ? t = !1 : (h(
      t,
      !0,
      z,
      s,
      i
    ), s = E, E = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === l) && (t = V(
      l,
      s,
      A
    ), t === null ? t = !1 : (h(
      t,
      !0,
      P,
      s,
      l
    ), s = E, H = E = null, t = s !== null)), t) : !1;
  }
  function Sy(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Wt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(a(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      cd,
      t,
      void 0,
      void 0
    );
    var i = e !== !1;
    if (t.length === 0) {
      var l = w(
        this._fragmentFiber
      );
      if (l = i ? l[1] || l[0] || S(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = T(l), Sy(e, i);
        return;
      }
      if (l = T(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          i = "host" in l ? l.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = i ? t.length - 1 : 0; l !== (i ? -1 : t.length); ) {
      var c = t[l];
      c.tag === 6 ? (c = T(c), Sy(c, i)) : T(c).scrollIntoView(e), l += i ? -1 : 1;
    }
  };
  function f1(e, t) {
    return e = T(e), by(e, t), !1;
  }
  function by(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Cy(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var l = 0; l < i.length; l++) {
        var c = i[l];
        e.addEventListener(
          c.type,
          c.attachedListener,
          $l(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      for (var m = 0, C = 0; C < wn.length; C++) {
        var O = wn[C];
        (O.fragmentInstance !== t || O.observer !== s || O.instance !== e) && (wn[m++] = O);
      }
      wn.length = m, s.observe(e);
    }), by(e, t));
  }
  function d1(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var l = 0; l < i.length; l++) {
        var c = i[l];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          $l(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      typeof s.rootMargin == "string" ? u1(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function fd(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var i = t;
      switch (t = t.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fd(i), _a(i);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (i.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(i);
    }
  }
  function p1(e, t, i, l) {
    for (; e.nodeType === 1; ) {
      var c = i;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[cr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = pn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function g1(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = pn(e.nextSibling), e === null)) return null;
    return e;
  }
  function _y(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = pn(e.nextSibling), e === null)) return null;
    return e;
  }
  function dd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function m1(e, t) {
    var i = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || i.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), i.removeEventListener("DOMContentLoaded", l);
      };
      i.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function pn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var gd = null;
  function Ry(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "/$" || i === "/&") {
          if (t === 0)
            return pn(e.nextSibling);
          t--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function wy(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&") {
          if (t === 0) return e;
          t--;
        } else i !== "/$" && i !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function v1(e, t) {
    function i() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", i, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", i, !0);
    }
    return l;
  }
  function h1(e) {
    fy(function() {
      fy(function(t) {
        return e(t);
      });
    });
  }
  function Ey(e, t, i) {
    switch (t = qr(i), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(a(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(a(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(a(454));
        return e;
      default:
        throw Error(a(451));
    }
  }
  function Ty(e, t, i) {
    for (var l in i) {
      var c = i[l];
      i.hasOwnProperty(l) && c != null && Be(e, t, l, null, FR, c);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Nn && (e.onclick = null), _a(e);
  }
  function md(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    _a(e);
  }
  var gn = /* @__PURE__ */ new Map(), Oy = /* @__PURE__ */ new Set();
  function Fr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Si = le.d;
  le.d = {
    f: y1,
    r: x1,
    D: S1,
    C: b1,
    L: C1,
    m: _1,
    X: w1,
    S: R1,
    M: E1
  };
  function y1() {
    var e = Si.f(), t = Eu();
    return e || t;
  }
  function x1(e) {
    var t = ol(e);
    t !== null && t.tag === 5 && t.type === "form" ? Mv(t) : Si.r(e);
  }
  var Vl = typeof document > "u" ? null : document;
  function Dy(e, t, i) {
    var l = Vl;
    if (l && typeof t == "string" && t) {
      var c = rn(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof i == "string" && (c += '[crossorigin="' + i + '"]'), Oy.has(c) || (Oy.add(c), e = { rel: e, crossOrigin: i, href: t }, l.querySelector(c) === null && (t = l.createElement("link"), _t(t, "link", e), pt(t), l.head.appendChild(t)));
    }
  }
  function S1(e) {
    Si.D(e), Dy("dns-prefetch", e, null);
  }
  function b1(e, t) {
    Si.C(e, t), Dy("preconnect", e, t);
  }
  function C1(e, t, i) {
    Si.L(e, t, i);
    var l = Vl;
    if (l && e && t) {
      var c = 'link[rel="preload"][as="' + rn(t) + '"]';
      t === "image" && i && i.imageSrcSet ? (c += '[imagesrcset="' + rn(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (c += '[imagesizes="' + rn(
        i.imageSizes
      ) + '"]')) : c += '[href="' + rn(e) + '"]';
      var s = c;
      switch (t) {
        case "style":
          s = Bl(e);
          break;
        case "script":
          s = Il(e);
      }
      if (!(gn.has(s) || (e = $(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), gn.set(s, e), l.querySelector(c) !== null || t === "style" && l.querySelector(Kr(s)) || t === "script" && l.querySelector(Yr(s))))) {
        var m = l.createElement("link");
        _t(m, "link", e), t === "style" && (m[Ca] = !0, m.onload = m.onerror = function() {
          Ig(m);
        }), pt(m), l.head.appendChild(m);
      }
    }
  }
  function _1(e, t) {
    Si.m(e, t);
    var i = Vl;
    if (i && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + rn(l) + '"][href="' + rn(e) + '"]', s = c;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Il(e);
      }
      if (!gn.has(s) && (e = $({ rel: "modulepreload", href: e }, t), gn.set(s, e), i.querySelector(c) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(Yr(s)))
              return;
        }
        l = i.createElement("link"), _t(l, "link", e), pt(l), i.head.appendChild(l);
      }
    }
  }
  function R1(e, t, i) {
    Si.S(e, t, i);
    var l = Vl;
    if (l && e) {
      var c = ll(l).hoistableStyles, s = Bl(e);
      t = t || "default";
      var m = c.get(s);
      if (!m) {
        var C = { loading: 0, preload: null };
        if (m = l.querySelector(
          Kr(s)
        ))
          C.loading = 5;
        else {
          e = $(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = gn.get(s)) && vd(e, i);
          var O = m = l.createElement("link");
          pt(O), _t(O, "link", e), O._p = new Promise(function(L, k) {
            O.onload = L, O.onerror = k;
          }), O.addEventListener("load", function() {
            C.loading |= 1;
          }), O.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, zu(m, t, l);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: C
        }, c.set(s, m);
      }
    }
  }
  function w1(e, t) {
    Si.X(e, t);
    var i = Vl;
    if (i && e) {
      var l = ll(i).hoistableScripts, c = Il(e), s = l.get(c);
      s || (s = i.querySelector(Yr(c)), s || (e = $({ src: e, async: !0 }, t), (t = gn.get(c)) && hd(e, t), s = i.createElement("script"), pt(s), _t(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(c, s));
    }
  }
  function E1(e, t) {
    Si.M(e, t);
    var i = Vl;
    if (i && e) {
      var l = ll(i).hoistableScripts, c = Il(e), s = l.get(c);
      s || (s = i.querySelector(Yr(c)), s || (e = $({ src: e, async: !0, type: "module" }, t), (t = gn.get(c)) && hd(e, t), s = i.createElement("script"), pt(s), _t(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(c, s));
    }
  }
  function My(e, t, i, l) {
    var c = (c = An.current) ? Fr(c) : null;
    if (!c) throw Error(a(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Bl(i.href), t = ll(
          c
        ).hoistableStyles, l = t.get(i), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          e = Bl(i.href);
          var s = ll(
            c
          ).hoistableStyles, m = s.get(e);
          if (m || (c = c.ownerDocument || c, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, m), (s = c.querySelector(
            Kr(e)
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = gn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, gn.set(e, s)), T1(
            c,
            e,
            s,
            m.state
          ))), t && l === null)
            throw Error(a(528, ""));
          return m;
        }
        if (t && l !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return t = i.async, i = i.src, typeof i == "string" && t && typeof t != "function" && typeof t != "symbol" ? (i = Il(i), t = ll(
          c
        ).hoistableScripts, l = t.get(i), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(a(444, e));
    }
  }
  function Bl(e) {
    return 'href="' + rn(e) + '"';
  }
  function Kr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ay(e) {
    return $({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function T1(e, t, i, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ca] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ca] = !0, t.onload = t.onerror = Ig.bind(null, t), _t(t, "link", i), pt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Il(e) {
    return '[src="' + rn(e) + '"]';
  }
  function Yr(e) {
    return "script[async]" + e;
  }
  function Ny(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + rn(i.href) + '"]'
          );
          if (l)
            return t.instance = l, pt(l), l;
          var c = $({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), pt(l), _t(l, "style", c), zu(l, i.precedence, e), t.instance = l;
        case "stylesheet":
          c = Bl(i.href);
          var s = e.querySelector(
            Kr(c)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, pt(s), s;
          l = Ay(i), (c = gn.get(c)) && vd(l, c), s = (e.ownerDocument || e).createElement("link"), pt(s);
          var m = s;
          return m._p = new Promise(function(C, O) {
            m.onload = C, m.onerror = O;
          }), _t(s, "link", l), t.state.loading |= 4, zu(s, i.precedence, e), t.instance = s;
        case "script":
          return s = Il(i.src), (c = e.querySelector(
            Yr(s)
          )) ? (t.instance = c, pt(c), c) : (l = i, (c = gn.get(s)) && (l = $({}, i), hd(l, c)), e = e.ownerDocument || e, c = e.createElement("script"), pt(c), _t(c, "link", l), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(a(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, zu(l, i.precedence, e));
    return t.instance;
  }
  function zu(e, t, i) {
    for (var l = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = l.length ? l[l.length - 1] : null, s = c, m = 0; m < l.length; m++) {
      var C = l[m];
      if (C.dataset.precedence === t) s = C;
      else if (s !== c) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = i.nodeType === 9 ? i.head : i, t.insertBefore(e, t.firstChild));
  }
  function vd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function hd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var ju = null;
  function zy(e, t, i) {
    if (ju === null) {
      var l = /* @__PURE__ */ new Map(), c = ju = /* @__PURE__ */ new Map();
      c.set(i, l);
    } else
      c = ju, l = c.get(i), l || (l = /* @__PURE__ */ new Map(), c.set(i, l));
    if (l.has(e)) return l;
    for (l.set(e, null), i = i.getElementsByTagName(e), c = 0; c < i.length; c++) {
      var s = i[c];
      if (!(s[cr] || s[yt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(t) || "";
        m = e + m;
        var C = l.get(m);
        C ? C.push(s) : l.set(m, [s]);
      }
    }
    return l;
  }
  function yd(e, t, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function O1(e, t, i) {
    if (i === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function jy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Py(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Hy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Uy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Hy(t), e.suspenseyImages.push(t)), e = A1.bind(e), t.decode().then(e, e));
  }
  function D1(e, t, i, l) {
    if (i.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var c = Bl(l.href), s = t.querySelector(
          Kr(c)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Xr.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = s, pt(s);
          return;
        }
        s = t.ownerDocument || t, l = Ay(l), (c = gn.get(c)) && vd(l, c), s = s.createElement("link"), pt(s);
        var m = s;
        m._p = new Promise(function(C, O) {
          m.onload = C, m.onerror = O;
        }), _t(s, "link", l), i.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = Xr.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var Pu = 0;
  function M1(e, t) {
    return e.stylesheets && e.count === 0 && Uu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var l = setTimeout(function() {
        if (e.stylesheets && Uu(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Pu === 0 && (Pu = 62500 * YR());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Uu(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Pu ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(c);
      };
    } : null;
  }
  function Ly(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Uu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Xr() {
    this.count--, Ly(this);
  }
  function A1() {
    this.imgCount--, Ly(this);
  }
  var Hu = null;
  function Uu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Hu = /* @__PURE__ */ new Map(), t.forEach(N1, e), Hu = null, Xr.call(e));
  }
  function N1(e, t) {
    if (!(t.state.loading & 4)) {
      var i = Hu.get(e);
      if (i) var l = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Hu.set(e, i);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < c.length; s++) {
          var m = c[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (i.set(m.dataset.precedence, m), l = m);
        }
        l && i.set(null, l);
      }
      c = t.instance, m = c.getAttribute("data-precedence"), s = i.get(m) || l, s === l && i.set(null, c), i.set(m, c), this.count++, l = Xr.bind(this), c.addEventListener("load", l), c.addEventListener("error", l), s ? s.parentNode.insertBefore(c, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var kl = {
    $$typeof: pe,
    Provider: null,
    Consumer: null,
    _currentValue: me,
    _currentValue2: me,
    _threadCount: 0
  };
  function z1(e, t, i, l, c, s, m, C, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Qc(0), this.hiddenUpdates = Qc(null), this.identifierPrefix = l, this.onUncaughtError = c, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $y(e, t, i, l, c, s, m, C, O, L, k, X) {
    return e = new z1(
      e,
      t,
      i,
      m,
      O,
      L,
      k,
      X,
      C
    ), t = 1, s === !0 && (t |= 24), s = jt(3, null, null, t), e.current = s, s.stateNode = e, t = Ns(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: l,
      isDehydrated: i,
      cache: t
    }, Hs(s), e;
  }
  function Vy(e) {
    return e ? (e = ml, e) : ml;
  }
  function By(e, t, i, l, c, s) {
    c = Vy(c), l.context === null ? l.context = c : l.pendingContext = c, l = Ki(t), l.payload = { element: i }, s = s === void 0 ? null : s, s !== null && (l.callback = s), i = Yi(e, l, t), i !== null && (Lt(i, e, t), Er(i, e, t));
  }
  function Iy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function xd(e, t) {
    Iy(e, t), (e = e.alternate) && Iy(e, t);
  }
  function ky(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mo(e, 67108864);
      t !== null && Lt(t, e, 67108864), xd(e, 67108864);
    }
  }
  function Gy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Jt();
      t = Jc(t);
      var i = Mo(e, t);
      i !== null && Lt(i, e, t), xd(e, t);
    }
  }
  var Gl = !0;
  function j1(e, t, i, l) {
    var c = W.T;
    W.T = null;
    var s = le.p;
    try {
      le.p = 2, Sd(e, t, i, l);
    } finally {
      le.p = s, W.T = c;
    }
  }
  function P1(e, t, i, l) {
    var c = W.T;
    W.T = null;
    var s = le.p;
    try {
      le.p = 8, Sd(e, t, i, l);
    } finally {
      le.p = s, W.T = c;
    }
  }
  function Sd(e, t, i, l) {
    if (Gl) {
      var c = bd(l);
      if (c === null)
        td(
          e,
          t,
          l,
          Lu,
          i
        ), Fy(e, l);
      else if (U1(
        c,
        e,
        t,
        i,
        l
      ))
        l.stopPropagation();
      else if (Fy(e, l), t & 4 && -1 < H1.indexOf(e)) {
        for (; c !== null; ) {
          var s = ol(c);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = wo(s.pendingLanes);
                  if (m !== 0) {
                    var C = s;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; m; ) {
                      var O = 1 << 31 - qt(m);
                      C.entanglements[1] |= O, m &= ~O;
                    }
                    In(s), (Pe & 6) === 0 && (_u = kt() + 500, Ir(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Mo(s, 2), C !== null && Lt(C, s, 2), Eu(), xd(s, 2);
            }
          if (s = bd(l), s === null && td(
            e,
            t,
            l,
            Lu,
            i
          ), s === c) break;
          c = s;
        }
        c !== null && l.stopPropagation();
      } else
        td(
          e,
          t,
          l,
          null,
          i
        );
    }
  }
  function bd(e) {
    return e = ls(e), Cd(e);
  }
  var Lu = null;
  function Cd(e) {
    if (Lu = null, e = Eo(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var i = t.tag;
        if (i === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (i === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (i === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Lu = e, null;
  }
  function qy(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (YC()) {
          case Mg:
            return 2;
          case Ag:
            return 8;
          case ha:
          case XC:
            return 32;
          case Ng:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _d = !1, ro = null, ao = null, uo = null, Zr = /* @__PURE__ */ new Map(), Qr = /* @__PURE__ */ new Map(), co = [], H1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ro = null;
        break;
      case "dragenter":
      case "dragleave":
        ao = null;
        break;
      case "mouseover":
      case "mouseout":
        uo = null;
        break;
      case "pointerover":
      case "pointerout":
        Zr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Qr.delete(t.pointerId);
    }
  }
  function Jr(e, t, i, l, c, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: i,
      eventSystemFlags: l,
      nativeEvent: s,
      targetContainers: [c]
    }, t !== null && (t = ol(t), t !== null && ky(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function U1(e, t, i, l, c) {
    switch (t) {
      case "focusin":
        return ro = Jr(
          ro,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "dragenter":
        return ao = Jr(
          ao,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "mouseover":
        return uo = Jr(
          uo,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "pointerover":
        var s = c.pointerId;
        return Zr.set(
          s,
          Jr(
            Zr.get(s) || null,
            e,
            t,
            i,
            l,
            c
          )
        ), !0;
      case "gotpointercapture":
        return s = c.pointerId, Qr.set(
          s,
          Jr(
            Qr.get(s) || null,
            e,
            t,
            i,
            l,
            c
          )
        ), !0;
    }
    return !1;
  }
  function Ky(e) {
    var t = Eo(e.target);
    if (t !== null) {
      var i = f(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = d(i), t !== null) {
            e.blockedOn = t, $g(e.priority, function() {
              Gy(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(i), t !== null) {
            e.blockedOn = t, $g(e.priority, function() {
              Gy(i);
            });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function $u(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = bd(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var l = new i.constructor(
          i.type,
          i
        );
        os = l, i.target.dispatchEvent(l), os = null;
      } else
        return t = ol(i), t !== null && ky(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Yy(e, t, i) {
    $u(e) && i.delete(t);
  }
  function L1() {
    _d = !1, ro !== null && $u(ro) && (ro = null), ao !== null && $u(ao) && (ao = null), uo !== null && $u(uo) && (uo = null), Zr.forEach(Yy), Qr.forEach(Yy);
  }
  function Vu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, _d || (_d = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      L1
    )));
  }
  var Bu = null;
  function Xy(e) {
    Bu !== e && (Bu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Bu === e && (Bu = null);
        for (var t = 0; t < e.length; t += 3) {
          var i = e[t], l = e[t + 1], c = e[t + 2];
          if (typeof l != "function") {
            if (Cd(l || i) === null)
              continue;
            break;
          }
          var s = ol(i);
          s !== null && (e.splice(t, 3), t -= 3, of(
            s,
            {
              pending: !0,
              data: c,
              method: i.method,
              action: l
            },
            l,
            c
          ));
        }
      }
    ));
  }
  function ql(e) {
    function t(O) {
      return Vu(O, e);
    }
    ro !== null && Vu(ro, e), ao !== null && Vu(ao, e), uo !== null && Vu(uo, e), Zr.forEach(t), Qr.forEach(t);
    for (var i = 0; i < co.length; i++) {
      var l = co[i];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < co.length && (i = co[0], i.blockedOn === null); )
      Ky(i), i.blockedOn === null && co.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (l = 0; l < i.length; l += 3) {
        var c = i[l], s = i[l + 1], m = c[zt] || null;
        if (typeof s == "function")
          m || Xy(i);
        else if (m) {
          var C = null;
          if (s && s.hasAttribute("formAction")) {
            if (c = s, m = s[zt] || null)
              C = m.formAction;
            else if (Cd(c) !== null) continue;
          } else C = m.action;
          typeof C == "function" ? i[l + 1] = C : (i.splice(l, 3), l -= 3), Xy(i);
        }
      }
  }
  function Zy() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return c = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      c !== null && (c(), c = null), l || setTimeout(i, 20);
    }
    function i() {
      if (!l && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(i, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), c !== null && (c(), c = null);
      };
    }
  }
  function Rd(e) {
    this._internalRoot = e;
  }
  Iu.prototype.render = Rd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var i = t.current, l = Jt();
    By(i, l, e, t, null, null);
  }, Iu.prototype.unmount = Rd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      By(e.current, 2, null, e, null, null), Eu(), t[il] = null;
    }
  };
  function Iu(e) {
    this._internalRoot = e;
  }
  Iu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Lg();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < co.length && t !== 0 && t < co[i].priority; i++) ;
      co.splice(i, 0, e), i === 0 && Ky(e);
    }
  };
  var Qy = o.version;
  if (Qy !== "19.3.1")
    throw Error(
      a(
        527,
        Qy,
        "19.3.1"
      )
    );
  le.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = y(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var $1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ku = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ku.isDisabled && ku.supportsFiber)
      try {
        rr = ku.inject(
          $1
        ), Gt = ku;
      } catch {
      }
  }
  return ea.createRoot = function(e, t) {
    if (!u(e)) throw Error(a(299));
    var i = !1, l = "", c = Vv, s = Bv, m = Iv;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = $y(
      e,
      1,
      !1,
      null,
      null,
      i,
      l,
      null,
      c,
      s,
      m,
      Zy
    ), e[il] = t.current, ed(e), new Rd(t);
  }, ea.hydrateRoot = function(e, t, i) {
    if (!u(e)) throw Error(a(299));
    var l = !1, c = "", s = Vv, m = Bv, C = Iv, O = null;
    return i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onUncaughtError !== void 0 && (s = i.onUncaughtError), i.onCaughtError !== void 0 && (m = i.onCaughtError), i.onRecoverableError !== void 0 && (C = i.onRecoverableError), i.formState !== void 0 && (O = i.formState)), t = $y(
      e,
      1,
      !0,
      t,
      i ?? null,
      l,
      c,
      O,
      s,
      m,
      C,
      Zy
    ), t.context = Vy(null), i = t.current, l = Jt(), l = Jc(l), c = Ki(l), c.callback = null, Yi(i, c, l), i = l, t.current.lanes = i, ur(t, i), In(t), e[il] = t.current, ed(e), new Iu(t);
  }, ea.version = "19.3.1", ea;
}
var s0;
function X1() {
  if (s0) return Td.exports;
  s0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (o) {
        console.error(o);
      }
  }
  return n(), Td.exports = Y1(), Td.exports;
}
var Z1 = X1();
const Q1 = "praxis-llm-gateway", Gn = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage"
};
function J1(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Model host contract is invalid");
}
class On extends Error {
  constructor(o, r) {
    super(r), this.status = o, this.code = r, this.name = "ApiFailure";
  }
}
const Dn = "/api/model-management/v1", W1 = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, ew = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, f0 = /^[A-Za-z0-9_-]{1,1024}$/, tw = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, nw = /* @__PURE__ */ new Set([
  "authorization",
  "x-api-key",
  "x-goog-api-key",
  "host",
  "cookie",
  "set-cookie",
  "connection",
  "proxy-authorization",
  "proxy-authenticate",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-for",
  "x-forwarded-host",
  "x-forwarded-proto"
]), iw = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages", "google_generate_content"]), ow = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function dx(n, o, r, a = 20) {
  return bc(n, `${Dn}/catalog`, o, dw, r, a);
}
function px(n, o, r, a = 20) {
  return bc(n, `${Dn}/connections`, o, mx, r, a);
}
function gx(n, o, r, a = 20) {
  return bc(n, `${Dn}/pricing-revisions`, o, vx, r, a);
}
function Up(n, o, r, a = 20) {
  return bc(n, `${Dn}/routes`, o, hx, r, a);
}
async function lw(n, o, r) {
  const a = await nr(n, `${Dn}/connections`, {
    connection_key: o.connectionKey,
    connection_revision: o.connectionRevision,
    provider: o.provider,
    upstream: o.upstream,
    credential_secret_id: o.credentialSecretId,
    credential_grant_id: o.credentialGrantId,
    credential_purpose: o.credentialPurpose,
    auth_scheme: o.authScheme,
    ...o.authHeaderName ? { auth_header_name: o.authHeaderName } : {}
  }, void 0, r), u = mx(a.body);
  return u.revision !== a.revision && ht(), u;
}
async function rw(n, o, r) {
  aa(o.connectionKey), aa(o.connectionRevision);
  const a = await nr(
    n,
    `${Dn}/connections/${encodeURIComponent(o.connectionKey)}/revisions/${encodeURIComponent(o.connectionRevision)}/revoke`,
    void 0,
    o.revision,
    r
  );
  $p(a, "revoked");
}
async function aw(n, o, r) {
  const a = await nr(n, `${Dn}/pricing-revisions`, mw(o), void 0, r), u = vx(a.body);
  return u.revision !== a.revision && ht(), u;
}
async function uw(n, o, r) {
  yw(o.pricingRevision);
  const a = await nr(n, `${Dn}/pricing-revisions/${encodeURIComponent(o.pricingRevision)}/retire`, void 0, o.revision, r);
  $p(a, "retired");
}
async function cw(n, o, r) {
  const a = o.routingPolicy ? gw(o.routingPolicy, o.protocol) : void 0, u = await nr(n, `${Dn}/routes`, {
    route_key: o.routeKey,
    route_revision: o.routeRevision,
    connection_key: o.connectionKey,
    connection_revision: o.connectionRevision,
    pricing_revision: o.pricingRevision,
    protocol: o.protocol,
    upstream_model: o.upstreamModel,
    max_request_bytes: o.maxRequestBytes,
    max_output_tokens: o.maxOutputTokens,
    max_requests_per_minute: o.maxRequestsPerMinute,
    max_concurrent_invocations: o.maxConcurrentInvocations,
    max_invocation_duration_ms: o.maxInvocationDurationMillis,
    ...a ? { routing_policy: a } : {}
  }, o.expectedRevision, r, !0), f = hx(u.body);
  return f.revision !== u.revision && ht(), f;
}
async function sw(n, o, r) {
  aa(o);
  const a = await Lp(n, `${Dn}/routes/${encodeURIComponent(o)}/probe`, { method: "GET", signal: r }), u = await Vp(a);
  return (!tn(u) || typeof u.route_key != "string" || typeof u.route_revision != "string" || !Array.isArray(u.targets)) && ht(), {
    routeKey: u.route_key,
    routeRevision: u.route_revision,
    checkedAt: typeof u.checked_at == "string" ? u.checked_at : "",
    targets: u.targets.map((f) => (tn(f) || ht(), {
      role: String(f.role ?? "primary"),
      connectionKey: String(f.connection_key ?? ""),
      connectionRevision: String(f.connection_revision ?? ""),
      provider: String(f.provider ?? ""),
      upstream: String(f.upstream ?? ""),
      upstreamModel: String(f.upstream_model ?? ""),
      reachable: !!f.reachable,
      httpStatus: typeof f.http_status == "number" ? f.http_status : 0,
      latencyMs: typeof f.latency_ms == "number" ? f.latency_ms : 0,
      ...typeof f.error_class == "string" && f.error_class ? { errorClass: f.error_class } : {}
    }))
  };
}
async function fw(n, o, r, a) {
  aa(o.routeKey), aa(r);
  const u = await nr(n, `${Dn}/routes/${encodeURIComponent(o.routeKey)}/disable`, {
    disabled_route_revision: r
  }, o.revision, a);
  $p(u, "disabled");
}
async function bc(n, o, r, a, u, f = 20) {
  if (!ho(f) || f > 100) throw new On(400, "invalid_request");
  const d = new URLSearchParams({ limit: String(f) });
  if (r !== void 0) {
    if (!f0.test(r)) throw new On(400, "invalid_request");
    d.set("cursor", r);
  }
  const p = await Lp(n, `${o}?${d.toString()}`, { method: "GET", signal: u }), g = await Vp(p);
  return (!tn(g) || !(Zo(g, ["items"]) || Zo(g, ["items", "next_cursor"])) || !Array.isArray(g.items) || g.items.length > 100 || "next_cursor" in g && (typeof g.next_cursor != "string" || !f0.test(g.next_cursor))) && ht(), {
    items: g.items.map(a),
    ...typeof g.next_cursor == "string" ? { nextCursor: g.next_cursor } : {}
  };
}
async function nr(n, o, r, a, u, f = !1) {
  if (a !== void 0 && !(f ? bx(a) : ho(a)))
    throw new On(400, "invalid_request");
  const d = await Lp(n, o, {
    method: "POST",
    headers: {
      "Idempotency-Key": crypto.randomUUID(),
      ...r === void 0 ? {} : { "Content-Type": "application/json" },
      ...a === void 0 ? {} : { "If-Match": `"${a}"` }
    },
    ...r === void 0 ? {} : { body: JSON.stringify(r) },
    signal: u
  });
  return { body: await Vp(d), revision: vw(d) };
}
function Lp(n, o, r) {
  return n.request({
    audience: Q1,
    path: o,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function dw(n) {
  return (!tn(n) || !Zo(n, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !mn(n.route_key) || !mn(n.route_revision) || !oa(n.protocol) || !dc(n.model, 256) || !ho(n.max_output_tokens)) && ht(), {
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    protocol: n.protocol,
    model: n.model,
    maxOutputTokens: n.max_output_tokens
  };
}
function mx(n) {
  tn(n) || ht();
  const o = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in n ? [...o, "auth_header_name"] : o;
  return (!Zo(n, r) || !mn(n.connection_key) || !mn(n.connection_revision) || !mn(n.provider) || !Sx(n.upstream) || !mn(n.credential_secret_id) || !mn(n.credential_grant_id) || n.credential_purpose !== "native_model_provider" || !Sw(n.auth_scheme) || n.status !== "active" && n.status !== "revoked" || !ho(n.revision) || "auth_header_name" in n && !xx(n.auth_header_name)) && ht(), (n.auth_scheme === "custom_header" && !("auth_header_name" in n) || n.auth_scheme !== "custom_header" && "auth_header_name" in n) && ht(), {
    connectionKey: n.connection_key,
    connectionRevision: n.connection_revision,
    provider: n.provider,
    upstream: n.upstream,
    credentialSecretId: n.credential_secret_id,
    credentialGrantId: n.credential_grant_id,
    credentialPurpose: "native_model_provider",
    authScheme: n.auth_scheme,
    ...typeof n.auth_header_name == "string" ? { authHeaderName: n.auth_header_name } : {},
    status: n.status,
    revision: n.revision
  };
}
function vx(n) {
  const o = [
    "pricing_revision",
    "currency",
    "input_provider_micros_per_million",
    "output_provider_micros_per_million",
    "cache_read_provider_micros_per_million",
    "cache_write_provider_micros_per_million",
    "input_credit_units_per_million",
    "output_credit_units_per_million",
    "cache_read_credit_units_per_million",
    "cache_write_credit_units_per_million",
    "status",
    "revision"
  ];
  return (!tn(n) || !Zo(n, o) || !da(n.pricing_revision) || n.currency !== "USD" && n.currency !== "CNY" || !o.slice(2, 10).every((r) => bx(n[r])) || n.status !== "published" && n.status !== "retired" || !ho(n.revision)) && ht(), {
    pricingRevision: n.pricing_revision,
    currency: n.currency,
    inputProviderMicrosPerMillion: n.input_provider_micros_per_million,
    outputProviderMicrosPerMillion: n.output_provider_micros_per_million,
    cacheReadProviderMicrosPerMillion: n.cache_read_provider_micros_per_million,
    cacheWriteProviderMicrosPerMillion: n.cache_write_provider_micros_per_million,
    inputCreditUnitsPerMillion: n.input_credit_units_per_million,
    outputCreditUnitsPerMillion: n.output_credit_units_per_million,
    cacheReadCreditUnitsPerMillion: n.cache_read_credit_units_per_million,
    cacheWriteCreditUnitsPerMillion: n.cache_write_credit_units_per_million,
    status: n.status,
    revision: n.revision
  };
}
function hx(n) {
  const o = [
    "route_key",
    "route_revision",
    "connection_key",
    "connection_revision",
    "pricing_revision",
    "protocol",
    "upstream_model",
    "max_request_bytes",
    "max_output_tokens",
    "max_requests_per_minute",
    "max_concurrent_invocations",
    "max_invocation_duration_ms",
    "status",
    "revision"
  ];
  tn(n) || ht();
  const r = "routing_policy" in n ? [...o, "routing_policy"] : o;
  (!Zo(n, r) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision].every(mn) || !da(n.pricing_revision) || !oa(n.protocol) || !dc(n.upstream_model, 256) || !o.slice(7, 12).every((u) => ho(n[u])) || n.status !== "published" && n.status !== "disabled" || !ho(n.revision)) && ht();
  const a = "routing_policy" in n ? pw(n.routing_policy) : void 0;
  return {
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    connectionKey: n.connection_key,
    connectionRevision: n.connection_revision,
    pricingRevision: n.pricing_revision,
    protocol: n.protocol,
    upstreamModel: n.upstream_model,
    maxRequestBytes: n.max_request_bytes,
    maxOutputTokens: n.max_output_tokens,
    maxRequestsPerMinute: n.max_requests_per_minute,
    maxConcurrentInvocations: n.max_concurrent_invocations,
    maxInvocationDurationMillis: n.max_invocation_duration_ms,
    ...a ? { routingPolicy: a } : {},
    status: n.status,
    revision: n.revision
  };
}
function pw(n) {
  var r, a, u;
  if (!tn(n)) return;
  const o = {};
  if ((n.strategy === "primary" || n.strategy === "weighted") && (o.strategy = n.strategy), Array.isArray(n.targets) && n.targets.length > 0 && (o.targets = n.targets.filter(tn).map((f) => ({
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: oa(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? ""),
    weight: typeof f.weight == "number" ? f.weight : 50
  }))), Array.isArray(n.fallbacks) && n.fallbacks.length > 0 && (o.fallbacks = n.fallbacks.filter(tn).map((f) => ({
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: oa(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? ""),
    ...Array.isArray(f.on_statuses) ? { onStatuses: f.on_statuses.filter((d) => typeof d == "number") } : {},
    ...typeof f.on_timeout == "boolean" ? { onTimeout: f.on_timeout } : {}
  }))), Array.isArray(n.overrides) && n.overrides.length > 0 && (o.overrides = n.overrides.filter(tn).map((f) => ({
    scopeType: f.scope_type === "organization" || f.scope_type === "role" || f.scope_type === "user" ? f.scope_type : "organization",
    scopeId: String(f.scope_id ?? ""),
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: oa(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? "")
  }))), !(!o.strategy && !((r = o.targets) != null && r.length) && !((a = o.fallbacks) != null && a.length) && !((u = o.overrides) != null && u.length)))
    return o;
}
function gw(n, o) {
  const r = n.strategy ?? "primary", a = (n.targets ?? []).filter((d) => d.connectionKey && d.connectionRevision && d.upstreamModel), u = (n.fallbacks ?? []).filter((d) => d.connectionKey && d.connectionRevision && d.upstreamModel), f = (n.overrides ?? []).filter((d) => d.scopeId && d.connectionKey && d.connectionRevision && d.upstreamModel);
  if (!(r === "primary" && a.length === 0 && u.length === 0 && f.length === 0))
    return {
      strategy: r,
      ...a.length > 0 ? {
        targets: a.map((d) => ({
          connection_key: d.connectionKey,
          connection_revision: d.connectionRevision,
          pricing_revision: d.pricingRevision,
          protocol: d.protocol || o,
          upstream_model: d.upstreamModel,
          weight: d.weight
        }))
      } : {},
      ...u.length > 0 ? {
        fallbacks: u.map((d) => {
          var p;
          return {
            connection_key: d.connectionKey,
            connection_revision: d.connectionRevision,
            pricing_revision: d.pricingRevision,
            protocol: d.protocol || o,
            upstream_model: d.upstreamModel,
            ...(p = d.onStatuses) != null && p.length ? { on_statuses: d.onStatuses } : {},
            ...typeof d.onTimeout == "boolean" ? { on_timeout: d.onTimeout } : {}
          };
        })
      } : {},
      ...f.length > 0 ? {
        overrides: f.map((d) => ({
          scope_type: d.scopeType,
          scope_id: d.scopeId,
          connection_key: d.connectionKey,
          connection_revision: d.connectionRevision,
          pricing_revision: d.pricingRevision,
          protocol: d.protocol || o,
          upstream_model: d.upstreamModel
        }))
      } : {}
    };
}
function mw(n) {
  return {
    pricing_revision: n.pricingRevision,
    currency: n.currency,
    input_provider_micros_per_million: n.inputProviderMicrosPerMillion,
    output_provider_micros_per_million: n.outputProviderMicrosPerMillion,
    cache_read_provider_micros_per_million: n.cacheReadProviderMicrosPerMillion,
    cache_write_provider_micros_per_million: n.cacheWriteProviderMicrosPerMillion,
    input_credit_units_per_million: n.inputCreditUnitsPerMillion,
    output_credit_units_per_million: n.outputCreditUnitsPerMillion,
    cache_read_credit_units_per_million: n.cacheReadCreditUnitsPerMillion,
    cache_write_credit_units_per_million: n.cacheWriteCreditUnitsPerMillion
  };
}
function $p(n, o) {
  (!tn(n.body) || !Zo(n.body, ["status", "revision"]) || n.body.status !== o || n.body.revision !== n.revision) && ht();
}
function vw(n) {
  const o = n.headers.get("ETag");
  (o === null || !/^"[1-9][0-9]*"$/.test(o)) && ht();
  const r = o.slice(1, -1), a = Number(r);
  return (!ho(a) || String(a) !== r) && ht(), a;
}
async function Vp(n) {
  var a, u;
  if (!n.ok) throw await hw(n);
  ((u = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : u.trim().toLowerCase()) !== "application/json" && ht();
  const r = await yx(n, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    ht();
  }
}
async function hw(n) {
  let o = "request_failed";
  try {
    const r = JSON.parse(await yx(n, 8192));
    tn(r) && (dc(r.error, 128) || dc(r.code, 128)) && (o = String(r.error ?? r.code));
  } catch {
  }
  return new On(n.status, o);
}
async function yx(n, o) {
  const r = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > o) throw new On(502, "response_too_large");
  if (!n.body) return "";
  const a = n.body.getReader(), u = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: g } = await a.read();
    if (p) break;
    if (f += g.byteLength, f > o)
      throw await a.cancel(), new On(502, "response_too_large");
    d += u.decode(g, { stream: !0 });
  }
  return d + u.decode();
}
function aa(n) {
  if (!mn(n)) throw new On(400, "invalid_request");
}
function yw(n) {
  if (!da(n)) throw new On(400, "invalid_request");
}
function mn(n) {
  return typeof n == "string" && W1.test(n);
}
function da(n) {
  return typeof n == "string" && ew.test(n);
}
function xx(n) {
  return typeof n == "string" && tw.test(n) && !nw.has(n.toLowerCase());
}
function Sx(n) {
  if (typeof n != "string" || n.length > 2048) return !1;
  try {
    const o = new URL(n);
    return o.protocol === "https:" && o.username === "" && o.password === "" && o.port === "" && o.search === "" && o.hash === "" && o.pathname === "/" && xw(o.hostname);
  } catch {
    return !1;
  }
}
function xw(n) {
  const o = n.endsWith(".") ? n.slice(0, -1) : n;
  return o === "" || o.length > 253 || o.toLowerCase() === "localhost" ? !1 : o.startsWith("[") && o.endsWith("]") ? /^[0-9a-f:]+$/i.test(o.slice(1, -1)) : o.split(".").every((r) => r.length > 0 && r.length <= 63 && !r.startsWith("-") && !r.endsWith("-") && /^[a-z0-9-]+$/i.test(r));
}
function oa(n) {
  return typeof n == "string" && iw.has(n);
}
function Sw(n) {
  return typeof n == "string" && ow.has(n);
}
function dc(n, o) {
  return typeof n == "string" && n.length > 0 && n.length <= o && !/[\u0000\r\n<>]/.test(n);
}
function ho(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function bx(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n >= 0;
}
function tn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Zo(n, o) {
  const r = Object.keys(n).sort(), a = [...o].sort();
  return r.length === a.length && r.every((u, f) => u === a[f]);
}
function ht() {
  throw new On(502, "invalid_response");
}
async function ia(n, o) {
  const r = [], a = /* @__PURE__ */ new Set();
  let u;
  do {
    o.throwIfAborted();
    const f = await n(u);
    if (r.push(...f.items), u = f.nextCursor, u && a.has(u)) throw new Error("invalid_cursor");
    u && a.add(u);
  } while (u);
  return r;
}
async function bi(n, o, r) {
  if (o === "models") {
    const a = await ia((u) => dx(n, u, r), r);
    return [...new Set(a.map((u) => u.model))].map((u) => ({ value: u, label: u }));
  }
  if (o === "routes")
    return (await ia((u) => Up(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.routeKey,
      label: u.routeKey,
      detail: u.upstreamModel + " · " + u.routeRevision,
      meta: { routeRevision: u.routeRevision, connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  if (o === "connections" || o === "providers") {
    const a = (await ia((u) => px(n, u, r), r)).filter((u) => u.status === "active");
    return o === "providers" ? [...new Set(a.map((u) => u.provider))].map((u) => ({ value: u, label: u })) : a.map((u) => ({
      value: u.connectionKey + "@" + u.connectionRevision,
      label: u.connectionKey,
      detail: u.provider + " · " + u.connectionRevision + " · " + new URL(u.upstream).hostname,
      meta: { connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  }
  if (o === "pricing")
    return (await ia((u) => gx(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.pricingRevision,
      label: u.pricingRevision,
      detail: u.currency + " · " + u.inputProviderMicrosPerMillion / 1e6 + " / " + u.outputProviderMicrosPerMillion / 1e6
    }));
  throw new Error("unknown_choice");
}
async function bw(n, o, r) {
  const a = await ia((u) => Up(n, u, r), r);
  r.throwIfAborted(), o.clear();
  for (const u of a) o.set(u.routeKey, u);
  return a.map((u) => ({ value: u.routeKey, label: u.routeKey, detail: u.upstreamModel + " · " + u.routeRevision }));
}
var v = Hp();
const la = /* @__PURE__ */ sx(v), Bt = /* @__PURE__ */ B1({
  __proto__: null,
  default: la
}, [v]);
/**
   * table-core
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function po(n, o) {
  return typeof n == "function" ? n(o) : n;
}
function nn(n, o) {
  return (r) => {
    o.setState((a) => ({
      ...a,
      [n]: po(r, a[n])
    }));
  };
}
function Cc(n) {
  return n instanceof Function;
}
function Cw(n) {
  return Array.isArray(n) && n.every((o) => typeof o == "number");
}
function _w(n, o) {
  const r = [], a = (u) => {
    u.forEach((f) => {
      r.push(f);
      const d = o(f);
      d != null && d.length && a(d);
    });
  };
  return a(n), r;
}
function ve(n, o, r) {
  let a = [], u;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== a.length || p.some((b, h) => a[h] !== b)))
      return u;
    a = p;
    let y;
    if (r.key && r.debug && (y = Date.now()), u = o(...p), r == null || r.onChange == null || r.onChange(u), r.key && r.debug && r != null && r.debug()) {
      const b = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - y) * 100) / 100, S = h / 16, _ = (w, R) => {
        for (w = String(w); w.length < R; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${_(h, 5)} /${_(b, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return u;
  };
}
function he(n, o, r, a) {
  return {
    debug: () => {
      var u;
      return (u = n == null ? void 0 : n.debugAll) != null ? u : n[o];
    },
    key: !1,
    onChange: a
  };
}
function Rw(n, o, r, a) {
  const u = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${o.id}_${r.id}`,
    row: o,
    column: r,
    getValue: () => o.getValue(a),
    renderValue: u,
    getContext: ve(() => [n, r, o, f], (d, p, g, y) => ({
      table: d,
      column: p,
      row: g,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), he(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, r, o, n);
  }, {}), f;
}
function ww(n, o, r, a) {
  var u, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...o
  }, g = p.accessorKey;
  let y = (u = (f = p.id) != null ? f : g ? typeof String.prototype.replaceAll == "function" ? g.replaceAll(".", "_") : g.replace(/\./g, "_") : void 0) != null ? u : typeof p.header == "string" ? p.header : void 0, b;
  if (p.accessorFn ? b = p.accessorFn : g && (g.includes(".") ? b = (S) => {
    let _ = S;
    for (const R of g.split(".")) {
      var w;
      _ = (w = _) == null ? void 0 : w[R];
    }
    return _;
  } : b = (S) => S[p.accessorKey]), !y)
    throw new Error();
  let h = {
    id: `${String(y)}`,
    accessorFn: b,
    parent: a,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: ve(() => [!0], () => {
      var S;
      return [h, ...(S = h.columns) == null ? void 0 : S.flatMap((_) => _.getFlatColumns())];
    }, he(n.options, "debugColumns")),
    getLeafColumns: ve(() => [n._getOrderColumnsFn()], (S) => {
      var _;
      if ((_ = h.columns) != null && _.length) {
        let w = h.columns.flatMap((R) => R.getLeafColumns());
        return S(w);
      }
      return [h];
    }, he(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(h, n);
  return h;
}
const Ot = "debugHeaders";
function d0(n, o, r) {
  var a;
  let f = {
    id: (a = r.id) != null ? a : o.id,
    column: o,
    index: r.index,
    isPlaceholder: !!r.isPlaceholder,
    placeholderId: r.placeholderId,
    depth: r.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], p = (g) => {
        g.subHeaders && g.subHeaders.length && g.subHeaders.map(p), d.push(g);
      };
      return p(f), d;
    },
    getContext: () => ({
      table: n,
      header: f,
      column: o
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const Ew = {
  createTable: (n) => {
    n.getHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a, u) => {
      var f, d;
      const p = (f = a == null ? void 0 : a.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? f : [], g = (d = u == null ? void 0 : u.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? d : [], y = r.filter((h) => !(a != null && a.includes(h.id)) && !(u != null && u.includes(h.id)));
      return Gu(o, [...p, ...y, ...g], n);
    }, he(n.options, Ot)), n.getCenterHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a, u) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(u != null && u.includes(f.id))), Gu(o, r, n, "center")), he(n.options, Ot)), n.getLeftHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (o, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Gu(o, f, n, "left");
    }, he(n.options, Ot)), n.getRightHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (o, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Gu(o, f, n, "right");
    }, he(n.options, Ot)), n.getFooterGroups = ve(() => [n.getHeaderGroups()], (o) => [...o].reverse(), he(n.options, Ot)), n.getLeftFooterGroups = ve(() => [n.getLeftHeaderGroups()], (o) => [...o].reverse(), he(n.options, Ot)), n.getCenterFooterGroups = ve(() => [n.getCenterHeaderGroups()], (o) => [...o].reverse(), he(n.options, Ot)), n.getRightFooterGroups = ve(() => [n.getRightHeaderGroups()], (o) => [...o].reverse(), he(n.options, Ot)), n.getFlatHeaders = ve(() => [n.getHeaderGroups()], (o) => o.map((r) => r.headers).flat(), he(n.options, Ot)), n.getLeftFlatHeaders = ve(() => [n.getLeftHeaderGroups()], (o) => o.map((r) => r.headers).flat(), he(n.options, Ot)), n.getCenterFlatHeaders = ve(() => [n.getCenterHeaderGroups()], (o) => o.map((r) => r.headers).flat(), he(n.options, Ot)), n.getRightFlatHeaders = ve(() => [n.getRightHeaderGroups()], (o) => o.map((r) => r.headers).flat(), he(n.options, Ot)), n.getCenterLeafHeaders = ve(() => [n.getCenterFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), he(n.options, Ot)), n.getLeftLeafHeaders = ve(() => [n.getLeftFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), he(n.options, Ot)), n.getRightLeafHeaders = ve(() => [n.getRightFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), he(n.options, Ot)), n.getLeafHeaders = ve(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (o, r, a) => {
      var u, f, d, p, g, y;
      return [...(u = (f = o[0]) == null ? void 0 : f.headers) != null ? u : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(g = (y = a[0]) == null ? void 0 : y.headers) != null ? g : []].map((b) => b.getLeafHeaders()).flat();
    }, he(n.options, Ot));
  }
};
function Gu(n, o, r, a) {
  var u, f;
  let d = 0;
  const p = function(S, _) {
    _ === void 0 && (_ = 1), d = Math.max(d, _), S.filter((w) => w.getIsVisible()).forEach((w) => {
      var R;
      (R = w.columns) != null && R.length && p(w.columns, _ + 1);
    }, 0);
  };
  p(n);
  let g = [];
  const y = (S, _) => {
    const w = {
      depth: _,
      id: [a, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, R = [];
    S.forEach((T) => {
      const E = [...R].reverse()[0], H = T.column.depth === w.depth;
      let z, P = !1;
      if (H && T.column.parent ? z = T.column.parent : (z = T.column, P = !0), E && (E == null ? void 0 : E.column) === z)
        E.subHeaders.push(T);
      else {
        const A = d0(r, z, {
          id: [a, _, z.id, T == null ? void 0 : T.id].filter(Boolean).join("_"),
          isPlaceholder: P,
          placeholderId: P ? `${R.filter((V) => V.column === z).length}` : void 0,
          depth: _,
          index: R.length
        });
        A.subHeaders.push(T), R.push(A);
      }
      w.headers.push(T), T.headerGroup = w;
    }), g.push(w), _ > 0 && y(R, _ - 1);
  }, b = o.map((S, _) => d0(r, S, {
    depth: d,
    index: _
  }));
  y(b, d - 1), g.reverse();
  const h = (S) => S.filter((w) => w.column.getIsVisible()).map((w) => {
    let R = 0, T = 0, E = [0];
    w.subHeaders && w.subHeaders.length ? (E = [], h(w.subHeaders).forEach((z) => {
      let {
        colSpan: P,
        rowSpan: A
      } = z;
      R += P, E.push(A);
    })) : R = 1;
    const H = Math.min(...E);
    return T = T + H, w.colSpan = R, w.rowSpan = T, {
      colSpan: R,
      rowSpan: T
    };
  });
  return h((u = (f = g[0]) == null ? void 0 : f.headers) != null ? u : []), g;
}
const Tw = (n, o, r, a, u, f, d) => {
  let p = {
    id: o,
    index: a,
    original: r,
    depth: u,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (g) => {
      if (p._valuesCache.hasOwnProperty(g))
        return p._valuesCache[g];
      const y = n.getColumn(g);
      if (y != null && y.accessorFn)
        return p._valuesCache[g] = y.accessorFn(p.original, a), p._valuesCache[g];
    },
    getUniqueValues: (g) => {
      if (p._uniqueValuesCache.hasOwnProperty(g))
        return p._uniqueValuesCache[g];
      const y = n.getColumn(g);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (p._uniqueValuesCache[g] = y.columnDef.getUniqueValues(p.original, a), p._uniqueValuesCache[g]) : (p._uniqueValuesCache[g] = [p.getValue(g)], p._uniqueValuesCache[g]);
    },
    renderValue: (g) => {
      var y;
      return (y = p.getValue(g)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => _w(p.subRows, (g) => g.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let g = [], y = p;
      for (; ; ) {
        const b = y.getParentRow();
        if (!b) break;
        g.push(b), y = b;
      }
      return g.reverse();
    },
    getAllCells: ve(() => [n.getAllLeafColumns()], (g) => g.map((y) => Rw(n, p, y, y.id)), he(n.options, "debugRows")),
    _getAllCellsByColumnId: ve(() => [p.getAllCells()], (g) => g.reduce((y, b) => (y[b.column.id] = b, y), {}), he(n.options, "debugRows"))
  };
  for (let g = 0; g < n._features.length; g++) {
    const y = n._features[g];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, Ow = {
  createColumn: (n, o) => {
    n._getFacetedRowModel = o.options.getFacetedRowModel && o.options.getFacetedRowModel(o, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : o.getPreFilteredRowModel(), n._getFacetedUniqueValues = o.options.getFacetedUniqueValues && o.options.getFacetedUniqueValues(o, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = o.options.getFacetedMinMaxValues && o.options.getFacetedMinMaxValues(o, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, Cx = (n, o, r) => {
  var a, u;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((u = n.getValue(o)) == null || (u = u.toString()) == null || (u = u.toLowerCase()) == null) && u.includes(f));
};
Cx.autoRemove = (n) => Tn(n);
const _x = (n, o, r) => {
  var a;
  return !!(!((a = n.getValue(o)) == null || (a = a.toString()) == null) && a.includes(r));
};
_x.autoRemove = (n) => Tn(n);
const Rx = (n, o, r) => {
  var a;
  return ((a = n.getValue(o)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
Rx.autoRemove = (n) => Tn(n);
const wx = (n, o, r) => {
  var a;
  return (a = n.getValue(o)) == null ? void 0 : a.includes(r);
};
wx.autoRemove = (n) => Tn(n);
const Ex = (n, o, r) => !r.some((a) => {
  var u;
  return !((u = n.getValue(o)) != null && u.includes(a));
});
Ex.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const Tx = (n, o, r) => r.some((a) => {
  var u;
  return (u = n.getValue(o)) == null ? void 0 : u.includes(a);
});
Tx.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const Ox = (n, o, r) => n.getValue(o) === r;
Ox.autoRemove = (n) => Tn(n);
const Dx = (n, o, r) => n.getValue(o) == r;
Dx.autoRemove = (n) => Tn(n);
const Bp = (n, o, r) => {
  let [a, u] = r;
  const f = n.getValue(o);
  return f >= a && f <= u;
};
Bp.resolveFilterValue = (n) => {
  let [o, r] = n, a = typeof o != "number" ? parseFloat(o) : o, u = typeof r != "number" ? parseFloat(r) : r, f = o === null || Number.isNaN(a) ? -1 / 0 : a, d = r === null || Number.isNaN(u) ? 1 / 0 : u;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Bp.autoRemove = (n) => Tn(n) || Tn(n[0]) && Tn(n[1]);
const Ci = {
  includesString: Cx,
  includesStringSensitive: _x,
  equalsString: Rx,
  arrIncludes: wx,
  arrIncludesAll: Ex,
  arrIncludesSome: Tx,
  equals: Ox,
  weakEquals: Dx,
  inNumberRange: Bp
};
function Tn(n) {
  return n == null || n === "";
}
const Dw = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: nn("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, o) => {
    n.getAutoFilterFn = () => {
      const r = o.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? Ci.includesString : typeof a == "number" ? Ci.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? Ci.equals : Array.isArray(a) ? Ci.arrIncludes : Ci.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return Cc(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (r = (a = o.options.filterFns) == null ? void 0 : a[n.columnDef.filterFn]) != null ? r : Ci[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var r, a, u;
      return ((r = n.columnDef.enableColumnFilter) != null ? r : !0) && ((a = o.options.enableColumnFilters) != null ? a : !0) && ((u = o.options.enableFilters) != null ? u : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var r;
      return (r = o.getState().columnFilters) == null || (r = r.find((a) => a.id === n.id)) == null ? void 0 : r.value;
    }, n.getFilterIndex = () => {
      var r, a;
      return (r = (a = o.getState().columnFilters) == null ? void 0 : a.findIndex((u) => u.id === n.id)) != null ? r : -1;
    }, n.setFilterValue = (r) => {
      o.setColumnFilters((a) => {
        const u = n.getFilterFn(), f = a == null ? void 0 : a.find((b) => b.id === n.id), d = po(r, f ? f.value : void 0);
        if (p0(u, d, n)) {
          var p;
          return (p = a == null ? void 0 : a.filter((b) => b.id !== n.id)) != null ? p : [];
        }
        const g = {
          id: n.id,
          value: d
        };
        if (f) {
          var y;
          return (y = a == null ? void 0 : a.map((b) => b.id === n.id ? g : b)) != null ? y : [];
        }
        return a != null && a.length ? [...a, g] : [g];
      });
    };
  },
  createRow: (n, o) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (o) => {
      const r = n.getAllLeafColumns(), a = (u) => {
        var f;
        return (f = po(o, u)) == null ? void 0 : f.filter((d) => {
          const p = r.find((g) => g.id === d.id);
          if (p) {
            const g = p.getFilterFn();
            if (p0(g, d.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(a);
    }, n.resetColumnFilters = (o) => {
      var r, a;
      n.setColumnFilters(o ? [] : (r = (a = n.initialState) == null ? void 0 : a.columnFilters) != null ? r : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function p0(n, o, r) {
  return (n && n.autoRemove ? n.autoRemove(o, r) : !1) || typeof o > "u" || typeof o == "string" && !o;
}
const Mw = (n, o, r) => r.reduce((a, u) => {
  const f = u.getValue(n);
  return a + (typeof f == "number" ? f : 0);
}, 0), Aw = (n, o, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a > f || a === void 0 && f >= f) && (a = f);
  }), a;
}, Nw = (n, o, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a < f || a === void 0 && f >= f) && (a = f);
  }), a;
}, zw = (n, o, r) => {
  let a, u;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = u = d) : (a > d && (a = d), u < d && (u = d)));
  }), [a, u];
}, jw = (n, o) => {
  let r = 0, a = 0;
  if (o.forEach((u) => {
    let f = u.getValue(n);
    f != null && (f = +f) >= f && (++r, a += f);
  }), r) return a / r;
}, Pw = (n, o) => {
  if (!o.length)
    return;
  const r = o.map((f) => f.getValue(n));
  if (!Cw(r))
    return;
  if (r.length === 1)
    return r[0];
  const a = Math.floor(r.length / 2), u = r.sort((f, d) => f - d);
  return r.length % 2 !== 0 ? u[a] : (u[a - 1] + u[a]) / 2;
}, Hw = (n, o) => Array.from(new Set(o.map((r) => r.getValue(n))).values()), Uw = (n, o) => new Set(o.map((r) => r.getValue(n))).size, Lw = (n, o) => o.length, Nd = {
  sum: Mw,
  min: Aw,
  max: Nw,
  extent: zw,
  mean: jw,
  median: Pw,
  unique: Hw,
  uniqueCount: Uw,
  count: Lw
}, $w = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var o, r;
      return (o = (r = n.getValue()) == null || r.toString == null ? void 0 : r.toString()) != null ? o : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: nn("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, o) => {
    n.toggleGrouping = () => {
      o.setGrouping((r) => r != null && r.includes(n.id) ? r.filter((a) => a !== n.id) : [...r ?? [], n.id]);
    }, n.getCanGroup = () => {
      var r, a;
      return ((r = n.columnDef.enableGrouping) != null ? r : !0) && ((a = o.options.enableGrouping) != null ? a : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var r;
      return (r = o.getState().grouping) == null ? void 0 : r.includes(n.id);
    }, n.getGroupedIndex = () => {
      var r;
      return (r = o.getState().grouping) == null ? void 0 : r.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const r = n.getCanGroup();
      return () => {
        r && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const r = o.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      if (typeof a == "number")
        return Nd.sum;
      if (Object.prototype.toString.call(a) === "[object Date]")
        return Nd.extent;
    }, n.getAggregationFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return Cc(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (r = (a = o.options.aggregationFns) == null ? void 0 : a[n.columnDef.aggregationFn]) != null ? r : Nd[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (o) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(o), n.resetGrouping = (o) => {
      var r, a;
      n.setGrouping(o ? [] : (r = (a = n.initialState) == null ? void 0 : a.grouping) != null ? r : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, o) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (r) => {
      if (n._groupingValuesCache.hasOwnProperty(r))
        return n._groupingValuesCache[r];
      const a = o.getColumn(r);
      return a != null && a.columnDef.getGroupingValue ? (n._groupingValuesCache[r] = a.columnDef.getGroupingValue(n.original), n._groupingValuesCache[r]) : n.getValue(r);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, o, r, a) => {
    n.getIsGrouped = () => o.getIsGrouped() && o.id === r.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && o.getIsGrouped(), n.getIsAggregated = () => {
      var u;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((u = r.subRows) != null && u.length);
    };
  }
};
function Vw(n, o, r) {
  if (!(o != null && o.length) || !r)
    return n;
  const a = n.filter((f) => !o.includes(f.id));
  return r === "remove" ? a : [...o.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...a];
}
const Bw = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: nn("columnOrder", n)
  }),
  createColumn: (n, o) => {
    n.getIndex = ve((r) => [ra(o, r)], (r) => r.findIndex((a) => a.id === n.id), he(o.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = ra(o, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const u = ra(o, r);
      return ((a = u[u.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (o) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(o), n.resetColumnOrder = (o) => {
      var r;
      n.setColumnOrder(o ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = ve(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (o, r, a) => (u) => {
      let f = [];
      if (!(o != null && o.length))
        f = u;
      else {
        const d = [...o], p = [...u];
        for (; p.length && d.length; ) {
          const g = d.shift(), y = p.findIndex((b) => b.id === g);
          y > -1 && f.push(p.splice(y, 1)[0]);
        }
        f = [...f, ...p];
      }
      return Vw(f, r, a);
    }, he(n.options, "debugTable"));
  }
}, zd = () => ({
  left: [],
  right: []
}), Iw = {
  getInitialState: (n) => ({
    columnPinning: zd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: nn("columnPinning", n)
  }),
  createColumn: (n, o) => {
    n.pin = (r) => {
      const a = n.getLeafColumns().map((u) => u.id).filter(Boolean);
      o.setColumnPinning((u) => {
        var f, d;
        if (r === "right") {
          var p, g;
          return {
            left: ((p = u == null ? void 0 : u.left) != null ? p : []).filter((h) => !(a != null && a.includes(h))),
            right: [...((g = u == null ? void 0 : u.right) != null ? g : []).filter((h) => !(a != null && a.includes(h))), ...a]
          };
        }
        if (r === "left") {
          var y, b;
          return {
            left: [...((y = u == null ? void 0 : u.left) != null ? y : []).filter((h) => !(a != null && a.includes(h))), ...a],
            right: ((b = u == null ? void 0 : u.right) != null ? b : []).filter((h) => !(a != null && a.includes(h)))
          };
        }
        return {
          left: ((f = u == null ? void 0 : u.left) != null ? f : []).filter((h) => !(a != null && a.includes(h))),
          right: ((d = u == null ? void 0 : u.right) != null ? d : []).filter((h) => !(a != null && a.includes(h)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((a) => {
      var u, f, d;
      return ((u = a.columnDef.enablePinning) != null ? u : !0) && ((f = (d = o.options.enableColumnPinning) != null ? d : o.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const r = n.getLeafColumns().map((p) => p.id), {
        left: a,
        right: u
      } = o.getState().columnPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => u == null ? void 0 : u.includes(p));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const u = n.getIsPinned();
      return u ? (r = (a = o.getState().columnPinning) == null || (a = a[u]) == null ? void 0 : a.indexOf(n.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (n, o) => {
    n.getCenterVisibleCells = ve(() => [n._getAllVisibleCells(), o.getState().columnPinning.left, o.getState().columnPinning.right], (r, a, u) => {
      const f = [...a ?? [], ...u ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, he(o.options, "debugRows")), n.getLeftVisibleCells = ve(() => [n._getAllVisibleCells(), o.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), he(o.options, "debugRows")), n.getRightVisibleCells = ve(() => [n._getAllVisibleCells(), o.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), he(o.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (o) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(o), n.resetColumnPinning = (o) => {
      var r, a;
      return n.setColumnPinning(o ? zd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : zd());
    }, n.getIsSomeColumnsPinned = (o) => {
      var r;
      const a = n.getState().columnPinning;
      if (!o) {
        var u, f;
        return !!((u = a.left) != null && u.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[o]) != null && r.length);
    }, n.getLeftLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (o, r) => (r ?? []).map((a) => o.find((u) => u.id === a)).filter(Boolean), he(n.options, "debugColumns")), n.getRightLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (o, r) => (r ?? []).map((a) => o.find((u) => u.id === a)).filter(Boolean), he(n.options, "debugColumns")), n.getCenterLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a) => {
      const u = [...r ?? [], ...a ?? []];
      return o.filter((f) => !u.includes(f.id));
    }, he(n.options, "debugColumns"));
  }
};
function kw(n) {
  return n || (typeof document < "u" ? document : null);
}
const qu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, jd = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), Gw = {
  getDefaultColumnDef: () => qu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: jd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: nn("columnSizing", n),
    onColumnSizingInfoChange: nn("columnSizingInfo", n)
  }),
  createColumn: (n, o) => {
    n.getSize = () => {
      var r, a, u;
      const f = o.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : qu.minSize, (a = f ?? n.columnDef.size) != null ? a : qu.size), (u = n.columnDef.maxSize) != null ? u : qu.maxSize);
    }, n.getStart = ve((r) => [r, ra(o, r), o.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((u, f) => u + f.getSize(), 0), he(o.options, "debugColumns")), n.getAfter = ve((r) => [r, ra(o, r), o.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((u, f) => u + f.getSize(), 0), he(o.options, "debugColumns")), n.resetSize = () => {
      o.setColumnSizing((r) => {
        let {
          [n.id]: a,
          ...u
        } = r;
        return u;
      });
    }, n.getCanResize = () => {
      var r, a;
      return ((r = n.columnDef.enableResizing) != null ? r : !0) && ((a = o.options.enableColumnResizing) != null ? a : !0);
    }, n.getIsResizing = () => o.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, o) => {
    n.getSize = () => {
      let r = 0;
      const a = (u) => {
        if (u.subHeaders.length)
          u.subHeaders.forEach(a);
        else {
          var f;
          r += (f = u.column.getSize()) != null ? f : 0;
        }
      };
      return a(n), r;
    }, n.getStart = () => {
      if (n.index > 0) {
        const r = n.headerGroup.headers[n.index - 1];
        return r.getStart() + r.getSize();
      }
      return 0;
    }, n.getResizeHandler = (r) => {
      const a = o.getColumn(n.column.id), u = a == null ? void 0 : a.getCanResize();
      return (f) => {
        if (!a || !u || (f.persist == null || f.persist(), Pd(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((E) => [E.column.id, E.column.getSize()]) : [[a.id, a.getSize()]], g = Pd(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, b = (E, H) => {
          typeof H == "number" && (o.setColumnSizingInfo((z) => {
            var P, A;
            const V = o.options.columnResizeDirection === "rtl" ? -1 : 1, $ = (H - ((P = z == null ? void 0 : z.startOffset) != null ? P : 0)) * V, K = Math.max($ / ((A = z == null ? void 0 : z.startSize) != null ? A : 0), -0.999999);
            return z.columnSizingStart.forEach((N) => {
              let [G, F] = N;
              y[G] = Math.round(Math.max(F + F * K, 0) * 100) / 100;
            }), {
              ...z,
              deltaOffset: $,
              deltaPercentage: K
            };
          }), (o.options.columnResizeMode === "onChange" || E === "end") && o.setColumnSizing((z) => ({
            ...z,
            ...y
          })));
        }, h = (E) => b("move", E), S = (E) => {
          b("end", E), o.setColumnSizingInfo((H) => ({
            ...H,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = kw(r), w = {
          moveHandler: (E) => h(E.clientX),
          upHandler: (E) => {
            _ == null || _.removeEventListener("mousemove", w.moveHandler), _ == null || _.removeEventListener("mouseup", w.upHandler), S(E.clientX);
          }
        }, R = {
          moveHandler: (E) => (E.cancelable && (E.preventDefault(), E.stopPropagation()), h(E.touches[0].clientX), !1),
          upHandler: (E) => {
            var H;
            _ == null || _.removeEventListener("touchmove", R.moveHandler), _ == null || _.removeEventListener("touchend", R.upHandler), E.cancelable && (E.preventDefault(), E.stopPropagation()), S((H = E.touches[0]) == null ? void 0 : H.clientX);
          }
        }, T = qw() ? {
          passive: !1
        } : !1;
        Pd(f) ? (_ == null || _.addEventListener("touchmove", R.moveHandler, T), _ == null || _.addEventListener("touchend", R.upHandler, T)) : (_ == null || _.addEventListener("mousemove", w.moveHandler, T), _ == null || _.addEventListener("mouseup", w.upHandler, T)), o.setColumnSizingInfo((E) => ({
          ...E,
          startOffset: g,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: a.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (o) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(o), n.setColumnSizingInfo = (o) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(o), n.resetColumnSizing = (o) => {
      var r;
      n.setColumnSizing(o ? {} : (r = n.initialState.columnSizing) != null ? r : {});
    }, n.resetHeaderSizeInfo = (o) => {
      var r;
      n.setColumnSizingInfo(o ? jd() : (r = n.initialState.columnSizingInfo) != null ? r : jd());
    }, n.getTotalSize = () => {
      var o, r;
      return (o = (r = n.getHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? o : 0;
    }, n.getLeftTotalSize = () => {
      var o, r;
      return (o = (r = n.getLeftHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? o : 0;
    }, n.getCenterTotalSize = () => {
      var o, r;
      return (o = (r = n.getCenterHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? o : 0;
    }, n.getRightTotalSize = () => {
      var o, r;
      return (o = (r = n.getRightHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? o : 0;
    };
  }
};
let Fu = null;
function qw() {
  if (typeof Fu == "boolean") return Fu;
  let n = !1;
  try {
    const o = {
      get passive() {
        return n = !0, !1;
      }
    }, r = () => {
    };
    window.addEventListener("test", r, o), window.removeEventListener("test", r);
  } catch {
    n = !1;
  }
  return Fu = n, Fu;
}
function Pd(n) {
  return n.type === "touchstart";
}
const Fw = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: nn("columnVisibility", n)
  }),
  createColumn: (n, o) => {
    n.toggleVisibility = (r) => {
      n.getCanHide() && o.setColumnVisibility((a) => ({
        ...a,
        [n.id]: r ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var r, a;
      const u = n.columns;
      return (r = u.length ? u.some((f) => f.getIsVisible()) : (a = o.getState().columnVisibility) == null ? void 0 : a[n.id]) != null ? r : !0;
    }, n.getCanHide = () => {
      var r, a;
      return ((r = n.columnDef.enableHiding) != null ? r : !0) && ((a = o.options.enableHiding) != null ? a : !0);
    }, n.getToggleVisibilityHandler = () => (r) => {
      n.toggleVisibility == null || n.toggleVisibility(r.target.checked);
    };
  },
  createRow: (n, o) => {
    n._getAllVisibleCells = ve(() => [n.getAllCells(), o.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), he(o.options, "debugRows")), n.getVisibleCells = ve(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, u) => [...r, ...a, ...u], he(o.options, "debugRows"));
  },
  createTable: (n) => {
    const o = (r, a) => ve(() => [a(), a().filter((u) => u.getIsVisible()).map((u) => u.id).join("_")], (u) => u.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), he(n.options, "debugColumns"));
    n.getVisibleFlatColumns = o("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = o("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = o("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = o("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = o("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (r) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(r), n.resetColumnVisibility = (r) => {
      var a;
      n.setColumnVisibility(r ? {} : (a = n.initialState.columnVisibility) != null ? a : {});
    }, n.toggleAllColumnsVisible = (r) => {
      var a;
      r = (a = r) != null ? a : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((u, f) => ({
        ...u,
        [f.id]: r || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((r) => !(r.getIsVisible != null && r.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((r) => r.getIsVisible == null ? void 0 : r.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (r) => {
      var a;
      n.toggleAllColumnsVisible((a = r.target) == null ? void 0 : a.checked);
    };
  }
};
function ra(n, o) {
  return o ? o === "center" ? n.getCenterVisibleLeafColumns() : o === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const Kw = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, Yw = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: nn("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (o) => {
      var r;
      const a = (r = n.getCoreRowModel().flatRows[0]) == null || (r = r._getAllCellsByColumnId()[o.id]) == null ? void 0 : r.getValue();
      return typeof a == "string" || typeof a == "number";
    }
  }),
  createColumn: (n, o) => {
    n.getCanGlobalFilter = () => {
      var r, a, u, f;
      return ((r = n.columnDef.enableGlobalFilter) != null ? r : !0) && ((a = o.options.enableGlobalFilter) != null ? a : !0) && ((u = o.options.enableFilters) != null ? u : !0) && ((f = o.options.getColumnCanGlobalFilter == null ? void 0 : o.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => Ci.includesString, n.getGlobalFilterFn = () => {
      var o, r;
      const {
        globalFilterFn: a
      } = n.options;
      return Cc(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (o = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? o : Ci[a];
    }, n.setGlobalFilter = (o) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(o);
    }, n.resetGlobalFilter = (o) => {
      n.setGlobalFilter(o ? void 0 : n.initialState.globalFilter);
    };
  }
}, Xw = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: nn("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let o = !1, r = !1;
    n._autoResetExpanded = () => {
      var a, u;
      if (!o) {
        n._queue(() => {
          o = !0;
        });
        return;
      }
      if ((a = (u = n.options.autoResetAll) != null ? u : n.options.autoResetExpanded) != null ? a : !n.options.manualExpanding) {
        if (r) return;
        r = !0, n._queue(() => {
          n.resetExpanded(), r = !1;
        });
      }
    }, n.setExpanded = (a) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(a), n.toggleAllRowsExpanded = (a) => {
      a ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (a) => {
      var u, f;
      n.setExpanded(a ? {} : (u = (f = n.initialState) == null ? void 0 : f.expanded) != null ? u : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((a) => a.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (a) => {
      a.persist == null || a.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const a = n.getState().expanded;
      return a === !0 || Object.values(a).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const a = n.getState().expanded;
      return typeof a == "boolean" ? a === !0 : !(!Object.keys(a).length || n.getRowModel().flatRows.some((u) => !u.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let a = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((f) => {
        const d = f.split(".");
        a = Math.max(a, d.length);
      }), a;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, o) => {
    n.toggleExpanded = (r) => {
      o.setExpanded((a) => {
        var u;
        const f = a === !0 ? !0 : !!(a != null && a[n.id]);
        let d = {};
        if (a === !0 ? Object.keys(o.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = a, r = (u = r) != null ? u : !f, !f && r)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !r) {
          const {
            [n.id]: p,
            ...g
          } = d;
          return g;
        }
        return a;
      });
    }, n.getIsExpanded = () => {
      var r;
      const a = o.getState().expanded;
      return !!((r = o.options.getIsRowExpanded == null ? void 0 : o.options.getIsRowExpanded(n)) != null ? r : a === !0 || a != null && a[n.id]);
    }, n.getCanExpand = () => {
      var r, a, u;
      return (r = o.options.getRowCanExpand == null ? void 0 : o.options.getRowCanExpand(n)) != null ? r : ((a = o.options.enableExpanding) != null ? a : !0) && !!((u = n.subRows) != null && u.length);
    }, n.getIsAllParentsExpanded = () => {
      let r = !0, a = n;
      for (; r && a.parentId; )
        a = o.getRow(a.parentId, !0), r = a.getIsExpanded();
      return r;
    }, n.getToggleExpandedHandler = () => {
      const r = n.getCanExpand();
      return () => {
        r && n.toggleExpanded();
      };
    };
  }
}, op = 0, lp = 10, Hd = () => ({
  pageIndex: op,
  pageSize: lp
}), Zw = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Hd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: nn("pagination", n)
  }),
  createTable: (n) => {
    let o = !1, r = !1;
    n._autoResetPageIndex = () => {
      var a, u;
      if (!o) {
        n._queue(() => {
          o = !0;
        });
        return;
      }
      if ((a = (u = n.options.autoResetAll) != null ? u : n.options.autoResetPageIndex) != null ? a : !n.options.manualPagination) {
        if (r) return;
        r = !0, n._queue(() => {
          n.resetPageIndex(), r = !1;
        });
      }
    }, n.setPagination = (a) => {
      const u = (f) => po(a, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(u);
    }, n.resetPagination = (a) => {
      var u;
      n.setPagination(a ? Hd() : (u = n.initialState.pagination) != null ? u : Hd());
    }, n.setPageIndex = (a) => {
      n.setPagination((u) => {
        let f = po(a, u.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...u,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (a) => {
      var u, f;
      n.setPageIndex(a ? op : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? u : op);
    }, n.resetPageSize = (a) => {
      var u, f;
      n.setPageSize(a ? lp : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? u : lp);
    }, n.setPageSize = (a) => {
      n.setPagination((u) => {
        const f = Math.max(1, po(a, u.pageSize)), d = u.pageSize * u.pageIndex, p = Math.floor(d / f);
        return {
          ...u,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (a) => n.setPagination((u) => {
      var f;
      let d = po(a, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...u,
        pageCount: d
      };
    }), n.getPageOptions = ve(() => [n.getPageCount()], (a) => {
      let u = [];
      return a && a > 0 && (u = [...new Array(a)].fill(null).map((f, d) => d)), u;
    }, he(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: a
      } = n.getState().pagination, u = n.getPageCount();
      return u === -1 ? !0 : u === 0 ? !1 : a < u - 1;
    }, n.previousPage = () => n.setPageIndex((a) => a - 1), n.nextPage = () => n.setPageIndex((a) => a + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var a;
      return (a = n.options.pageCount) != null ? a : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var a;
      return (a = n.options.rowCount) != null ? a : n.getPrePaginationRowModel().rows.length;
    };
  }
}, Ud = () => ({
  top: [],
  bottom: []
}), Qw = {
  getInitialState: (n) => ({
    rowPinning: Ud(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: nn("rowPinning", n)
  }),
  createRow: (n, o) => {
    n.pin = (r, a, u) => {
      const f = a ? n.getLeafRows().map((g) => {
        let {
          id: y
        } = g;
        return y;
      }) : [], d = u ? n.getParentRows().map((g) => {
        let {
          id: y
        } = g;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      o.setRowPinning((g) => {
        var y, b;
        if (r === "bottom") {
          var h, S;
          return {
            top: ((h = g == null ? void 0 : g.top) != null ? h : []).filter((R) => !(p != null && p.has(R))),
            bottom: [...((S = g == null ? void 0 : g.bottom) != null ? S : []).filter((R) => !(p != null && p.has(R))), ...Array.from(p)]
          };
        }
        if (r === "top") {
          var _, w;
          return {
            top: [...((_ = g == null ? void 0 : g.top) != null ? _ : []).filter((R) => !(p != null && p.has(R))), ...Array.from(p)],
            bottom: ((w = g == null ? void 0 : g.bottom) != null ? w : []).filter((R) => !(p != null && p.has(R)))
          };
        }
        return {
          top: ((y = g == null ? void 0 : g.top) != null ? y : []).filter((R) => !(p != null && p.has(R))),
          bottom: ((b = g == null ? void 0 : g.bottom) != null ? b : []).filter((R) => !(p != null && p.has(R)))
        };
      });
    }, n.getCanPin = () => {
      var r;
      const {
        enableRowPinning: a,
        enablePinning: u
      } = o.options;
      return typeof a == "function" ? a(n) : (r = a ?? u) != null ? r : !0;
    }, n.getIsPinned = () => {
      const r = [n.id], {
        top: a,
        bottom: u
      } = o.getState().rowPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => u == null ? void 0 : u.includes(p));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const u = n.getIsPinned();
      if (!u) return -1;
      const f = (r = u === "top" ? o.getTopRows() : o.getBottomRows()) == null ? void 0 : r.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (a = f == null ? void 0 : f.indexOf(n.id)) != null ? a : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (o) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(o), n.resetRowPinning = (o) => {
      var r, a;
      return n.setRowPinning(o ? Ud() : (r = (a = n.initialState) == null ? void 0 : a.rowPinning) != null ? r : Ud());
    }, n.getIsSomeRowsPinned = (o) => {
      var r;
      const a = n.getState().rowPinning;
      if (!o) {
        var u, f;
        return !!((u = a.top) != null && u.length || (f = a.bottom) != null && f.length);
      }
      return !!((r = a[o]) != null && r.length);
    }, n._getPinnedRows = (o, r, a) => {
      var u;
      return ((u = n.options.keepPinnedRows) == null || u ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (r ?? []).map((d) => {
          const p = n.getRow(d, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (r ?? []).map((d) => o.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: a
      }));
    }, n.getTopRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top], (o, r) => n._getPinnedRows(o, r, "top"), he(n.options, "debugRows")), n.getBottomRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (o, r) => n._getPinnedRows(o, r, "bottom"), he(n.options, "debugRows")), n.getCenterRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (o, r, a) => {
      const u = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return o.filter((f) => !u.has(f.id));
    }, he(n.options, "debugRows"));
  }
}, Jw = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: nn("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (o) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(o), n.resetRowSelection = (o) => {
      var r;
      return n.setRowSelection(o ? {} : (r = n.initialState.rowSelection) != null ? r : {});
    }, n.toggleAllRowsSelected = (o) => {
      n.setRowSelection((r) => {
        o = typeof o < "u" ? o : !n.getIsAllRowsSelected();
        const a = {
          ...r
        }, u = n.getPreGroupedRowModel().flatRows;
        return o ? u.forEach((f) => {
          f.getCanSelect() && (a[f.id] = !0);
        }) : u.forEach((f) => {
          delete a[f.id];
        }), a;
      });
    }, n.toggleAllPageRowsSelected = (o) => n.setRowSelection((r) => {
      const a = typeof o < "u" ? o : !n.getIsAllPageRowsSelected(), u = {
        ...r
      };
      return n.getRowModel().rows.forEach((f) => {
        rp(u, f.id, a, !0, n);
      }), u;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = ve(() => [n.getState().rowSelection, n.getCoreRowModel()], (o, r) => Object.keys(o).length ? Ld(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getFilteredSelectedRowModel = ve(() => [n.getState().rowSelection, n.getFilteredRowModel()], (o, r) => Object.keys(o).length ? Ld(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getGroupedSelectedRowModel = ve(() => [n.getState().rowSelection, n.getSortedRowModel()], (o, r) => Object.keys(o).length ? Ld(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const o = n.getFilteredRowModel().flatRows, {
        rowSelection: r
      } = n.getState();
      let a = !!(o.length && Object.keys(r).length);
      return a && o.some((u) => u.getCanSelect() && !r[u.id]) && (a = !1), a;
    }, n.getIsAllPageRowsSelected = () => {
      const o = n.getPaginationRowModel().flatRows.filter((u) => u.getCanSelect()), {
        rowSelection: r
      } = n.getState();
      let a = !!o.length;
      return a && o.some((u) => !r[u.id]) && (a = !1), a;
    }, n.getIsSomeRowsSelected = () => {
      var o;
      const r = Object.keys((o = n.getState().rowSelection) != null ? o : {}).length;
      return r > 0 && r < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const o = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : o.filter((r) => r.getCanSelect()).some((r) => r.getIsSelected() || r.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (o) => {
      n.toggleAllRowsSelected(o.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (o) => {
      n.toggleAllPageRowsSelected(o.target.checked);
    };
  },
  createRow: (n, o) => {
    n.toggleSelected = (r, a) => {
      const u = n.getIsSelected();
      o.setRowSelection((f) => {
        var d;
        if (r = typeof r < "u" ? r : !u, n.getCanSelect() && u === r)
          return f;
        const p = {
          ...f
        };
        return rp(p, n.id, r, (d = a == null ? void 0 : a.selectChildren) != null ? d : !0, o), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: r
      } = o.getState();
      return Ip(n, r);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = o.getState();
      return ap(n, r) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = o.getState();
      return ap(n, r) === "all";
    }, n.getCanSelect = () => {
      var r;
      return typeof o.options.enableRowSelection == "function" ? o.options.enableRowSelection(n) : (r = o.options.enableRowSelection) != null ? r : !0;
    }, n.getCanSelectSubRows = () => {
      var r;
      return typeof o.options.enableSubRowSelection == "function" ? o.options.enableSubRowSelection(n) : (r = o.options.enableSubRowSelection) != null ? r : !0;
    }, n.getCanMultiSelect = () => {
      var r;
      return typeof o.options.enableMultiRowSelection == "function" ? o.options.enableMultiRowSelection(n) : (r = o.options.enableMultiRowSelection) != null ? r : !0;
    }, n.getToggleSelectedHandler = () => {
      const r = n.getCanSelect();
      return (a) => {
        var u;
        r && n.toggleSelected((u = a.target) == null ? void 0 : u.checked);
      };
    };
  }
}, rp = (n, o, r, a, u) => {
  var f;
  const d = u.getRow(o, !0);
  r ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[o] = !0)) : delete n[o], a && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => rp(n, p.id, r, a, u));
};
function Ld(n, o) {
  const r = n.getState().rowSelection, a = [], u = {}, f = function(d, p) {
    return d.map((g) => {
      var y;
      const b = Ip(g, r);
      if (b && (a.push(g), u[g.id] = g), (y = g.subRows) != null && y.length && (g = {
        ...g,
        subRows: f(g.subRows)
      }), b)
        return g;
    }).filter(Boolean);
  };
  return {
    rows: f(o.rows),
    flatRows: a,
    rowsById: u
  };
}
function Ip(n, o) {
  var r;
  return (r = o[n.id]) != null ? r : !1;
}
function ap(n, o, r) {
  var a;
  if (!((a = n.subRows) != null && a.length)) return !1;
  let u = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !u) && (d.getCanSelect() && (Ip(d, o) ? f = !0 : u = !1), d.subRows && d.subRows.length)) {
      const p = ap(d, o);
      p === "all" ? f = !0 : (p === "some" && (f = !0), u = !1);
    }
  }), u ? "all" : f ? "some" : !1;
}
const up = /([0-9]+)/gm, Ww = (n, o, r) => Mx(yo(n.getValue(r)).toLowerCase(), yo(o.getValue(r)).toLowerCase()), eE = (n, o, r) => Mx(yo(n.getValue(r)), yo(o.getValue(r))), tE = (n, o, r) => kp(yo(n.getValue(r)).toLowerCase(), yo(o.getValue(r)).toLowerCase()), nE = (n, o, r) => kp(yo(n.getValue(r)), yo(o.getValue(r))), iE = (n, o, r) => {
  const a = n.getValue(r), u = o.getValue(r);
  return a > u ? 1 : a < u ? -1 : 0;
}, oE = (n, o, r) => kp(n.getValue(r), o.getValue(r));
function kp(n, o) {
  return n === o ? 0 : n > o ? 1 : -1;
}
function yo(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function Mx(n, o) {
  const r = n.split(up).filter(Boolean), a = o.split(up).filter(Boolean);
  for (; r.length && a.length; ) {
    const u = r.shift(), f = a.shift(), d = parseInt(u, 10), p = parseInt(f, 10), g = [d, p].sort();
    if (isNaN(g[0])) {
      if (u > f)
        return 1;
      if (f > u)
        return -1;
      continue;
    }
    if (isNaN(g[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return r.length - a.length;
}
const ta = {
  alphanumeric: Ww,
  alphanumericCaseSensitive: eE,
  text: tE,
  textCaseSensitive: nE,
  datetime: iE,
  basic: oE
}, lE = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: nn("sorting", n),
    isMultiSortEvent: (o) => o.shiftKey
  }),
  createColumn: (n, o) => {
    n.getAutoSortingFn = () => {
      const r = o.getFilteredRowModel().flatRows.slice(10);
      let a = !1;
      for (const u of r) {
        const f = u == null ? void 0 : u.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return ta.datetime;
        if (typeof f == "string" && (a = !0, f.split(up).length > 1))
          return ta.alphanumeric;
      }
      return a ? ta.text : ta.basic;
    }, n.getAutoSortDir = () => {
      const r = o.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return Cc(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (r = (a = o.options.sortingFns) == null ? void 0 : a[n.columnDef.sortingFn]) != null ? r : ta[n.columnDef.sortingFn];
    }, n.toggleSorting = (r, a) => {
      const u = n.getNextSortingOrder(), f = typeof r < "u" && r !== null;
      o.setSorting((d) => {
        const p = d == null ? void 0 : d.find((_) => _.id === n.id), g = d == null ? void 0 : d.findIndex((_) => _.id === n.id);
        let y = [], b, h = f ? r : u === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? p ? b = "toggle" : b = "add" : d != null && d.length && g !== d.length - 1 ? b = "replace" : p ? b = "toggle" : b = "replace", b === "toggle" && (f || u || (b = "remove")), b === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: h
          }], y.splice(0, y.length - ((S = o.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else b === "toggle" ? y = d.map((_) => _.id === n.id ? {
          ..._,
          desc: h
        } : _) : b === "remove" ? y = d.filter((_) => _.id !== n.id) : y = [{
          id: n.id,
          desc: h
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var r, a;
      return ((r = (a = n.columnDef.sortDescFirst) != null ? a : o.options.sortDescFirst) != null ? r : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (r) => {
      var a, u;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((a = o.options.enableSortingRemoval) == null || a) && // If enableSortRemove, enable in general
      (!(r && (u = o.options.enableMultiRemove) != null) || u) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var r, a;
      return ((r = n.columnDef.enableSorting) != null ? r : !0) && ((a = o.options.enableSorting) != null ? a : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var r, a;
      return (r = (a = n.columnDef.enableMultiSort) != null ? a : o.options.enableMultiSort) != null ? r : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var r;
      const a = (r = o.getState().sorting) == null ? void 0 : r.find((u) => u.id === n.id);
      return a ? a.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var r, a;
      return (r = (a = o.getState().sorting) == null ? void 0 : a.findIndex((u) => u.id === n.id)) != null ? r : -1;
    }, n.clearSorting = () => {
      o.setSorting((r) => r != null && r.length ? r.filter((a) => a.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const r = n.getCanSort();
      return (a) => {
        r && (a.persist == null || a.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? o.options.isMultiSortEvent == null ? void 0 : o.options.isMultiSortEvent(a) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (o) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(o), n.resetSorting = (o) => {
      var r, a;
      n.setSorting(o ? [] : (r = (a = n.initialState) == null ? void 0 : a.sorting) != null ? r : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, rE = [
  Ew,
  Fw,
  Bw,
  Iw,
  Ow,
  Dw,
  Kw,
  //depends on ColumnFaceting
  Yw,
  //depends on ColumnFiltering
  lE,
  $w,
  //depends on RowSorting
  Xw,
  Zw,
  Qw,
  Jw,
  Gw
];
function aE(n) {
  var o, r;
  const a = [...rE, ...(o = n._features) != null ? o : []];
  let u = {
    _features: a
  };
  const f = u._features.reduce((S, _) => Object.assign(S, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(u)), {}), d = (S) => u.options.mergeOptions ? u.options.mergeOptions(f, S) : {
    ...f,
    ...S
  };
  let g = {
    ...{},
    ...(r = n.initialState) != null ? r : {}
  };
  u._features.forEach((S) => {
    var _;
    g = (_ = S.getInitialState == null ? void 0 : S.getInitialState(g)) != null ? _ : g;
  });
  const y = [];
  let b = !1;
  const h = {
    _features: a,
    options: {
      ...f,
      ...n
    },
    initialState: g,
    _queue: (S) => {
      y.push(S), b || (b = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        b = !1;
      }).catch((_) => setTimeout(() => {
        throw _;
      })));
    },
    reset: () => {
      u.setState(u.initialState);
    },
    setOptions: (S) => {
      const _ = po(S, u.options);
      u.options = d(_);
    },
    getState: () => u.options.state,
    setState: (S) => {
      u.options.onStateChange == null || u.options.onStateChange(S);
    },
    _getRowId: (S, _, w) => {
      var R;
      return (R = u.options.getRowId == null ? void 0 : u.options.getRowId(S, _, w)) != null ? R : `${w ? [w.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (u._getCoreRowModel || (u._getCoreRowModel = u.options.getCoreRowModel(u)), u._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => u.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, _) => {
      let w = (_ ? u.getPrePaginationRowModel() : u.getRowModel()).rowsById[S];
      if (!w && (w = u.getCoreRowModel().rowsById[S], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: ve(() => [u.options.defaultColumn], (S) => {
      var _;
      return S = (_ = S) != null ? _ : {}, {
        header: (w) => {
          const R = w.header.column.columnDef;
          return R.accessorKey ? R.accessorKey : R.accessorFn ? R.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var R, T;
          return (R = (T = w.renderValue()) == null || T.toString == null ? void 0 : T.toString()) != null ? R : null;
        },
        ...u._features.reduce((w, R) => Object.assign(w, R.getDefaultColumnDef == null ? void 0 : R.getDefaultColumnDef()), {}),
        ...S
      };
    }, he(n, "debugColumns")),
    _getColumnDefs: () => u.options.columns,
    getAllColumns: ve(() => [u._getColumnDefs()], (S) => {
      const _ = function(w, R, T) {
        return T === void 0 && (T = 0), w.map((E) => {
          const H = ww(u, E, T, R), z = E;
          return H.columns = z.columns ? _(z.columns, H, T + 1) : [], H;
        });
      };
      return _(S);
    }, he(n, "debugColumns")),
    getAllFlatColumns: ve(() => [u.getAllColumns()], (S) => S.flatMap((_) => _.getFlatColumns()), he(n, "debugColumns")),
    _getAllFlatColumnsById: ve(() => [u.getAllFlatColumns()], (S) => S.reduce((_, w) => (_[w.id] = w, _), {}), he(n, "debugColumns")),
    getAllLeafColumns: ve(() => [u.getAllColumns(), u._getOrderColumnsFn()], (S, _) => {
      let w = S.flatMap((R) => R.getLeafColumns());
      return _(w);
    }, he(n, "debugColumns")),
    getColumn: (S) => u._getAllFlatColumnsById()[S]
  };
  Object.assign(u, h);
  for (let S = 0; S < u._features.length; S++) {
    const _ = u._features[S];
    _ == null || _.createTable == null || _.createTable(u);
  }
  return u;
}
function uE() {
  return (n) => ve(() => [n.options.data], (o) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(u, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let y = 0; y < u.length; y++) {
        const b = Tw(n, n._getRowId(u[y], y, d), u[y], y, f, void 0, d == null ? void 0 : d.id);
        if (r.flatRows.push(b), r.rowsById[b.id] = b, p.push(b), n.options.getSubRows) {
          var g;
          b.originalSubRows = n.options.getSubRows(u[y], y), (g = b.originalSubRows) != null && g.length && (b.subRows = a(b.originalSubRows, f + 1, b));
        }
      }
      return p;
    };
    return r.rows = a(o), r;
  }, he(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function g0(n, o) {
  return n ? cE(n) ? /* @__PURE__ */ v.createElement(n, o) : n : null;
}
function cE(n) {
  return sE(n) || typeof n == "function" || fE(n);
}
function sE(n) {
  return typeof n == "function" && (() => {
    const o = Object.getPrototypeOf(n);
    return o.prototype && o.prototype.isReactComponent;
  })();
}
function fE(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function dE(n) {
  const o = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [r] = v.useState(() => ({
    current: aE(o)
  })), [a, u] = v.useState(() => r.current.initialState);
  return r.current.setOptions((f) => ({
    ...f,
    ...n,
    state: {
      ...a,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (d) => {
      u(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), r.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pE = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ax = (...n) => n.filter((o, r, a) => !!o && o.trim() !== "" && a.indexOf(o) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var gE = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mE = v.forwardRef(
  ({
    color: n = "currentColor",
    size: o = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, g) => v.createElement(
    "svg",
    {
      ref: g,
      ...gE,
      width: o,
      height: o,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(o) : r,
      className: Ax("lucide", u),
      ...p
    },
    [
      ...d.map(([y, b]) => v.createElement(y, b)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Di = (n, o) => {
  const r = v.forwardRef(
    ({ className: a, ...u }, f) => v.createElement(mE, {
      ref: f,
      iconNode: o,
      className: Ax(`lucide-${pE(n)}`, a),
      ...u
    })
  );
  return r.displayName = `${n}`, r;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vE = Di("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hE = Di("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yE = Di("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xE = Di("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SE = Di("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bE = Di("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lc = Di("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CE = Di("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _E = Di("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), RE = {
  noModelGrants: "No valid model grants. Issue a grant from Organization secrets.",
  noSecrets: "No active secrets. Add one in Organization secrets.",
  inputPrice: "Input per 1M tokens",
  outputPrice: "Output per 1M tokens",
  matching: "{count} matches",
  emptyCatalog: "No models are available. Ask an administrator to check published routes.",
  emptyConnections: "No provider connections yet. Prepare a secret grant first.",
  emptyPricing: "No rates published yet. Check the provider currency and rates.",
  emptyRoutes: "No routes yet. Publish a connection and pricing first.",
  noMatch: "No matches on this page.",
  filterReset: "Clear filters",
  providerRates: "Provider costs per million tokens",
  creditRates: "Credits per million tokens",
  credentialGroup: "Credentials and authentication",
  targetGroup: "Upstream connection and pricing",
  limitsGroup: "Invocation limits",
  allProtocols: "All protocols",
  eyebrow: "Model gateway",
  catalogTitle: "Model catalog",
  catalogDescription: "Check available models, protocols and output limits.",
  connectionsTitle: "Provider connections",
  connectionsDescription: "Manage provider endpoints, connection versions and credential references.",
  pricingTitle: "Pricing revisions",
  pricingDescription: "Check the currency and rates before publishing a new pricing version.",
  routesTitle: "Model routes",
  routesDescription: "Manage the connection, pricing version and limits for each route.",
  catalogBoundaryTitle: "Runtime-ready models",
  catalogBoundaryDescription: "Only published routes appear here; provider credentials never reach the browser or runtime.",
  connectionsBoundaryTitle: "References, never plaintext keys",
  connectionsBoundaryDescription: "Connections store Secret and grant identifiers. API keys are resolved only at invocation time.",
  pricingBoundaryTitle: "Immutable financial evidence",
  pricingBoundaryDescription: "New rates create revisions; retired revisions remain attributable to historical usage.",
  routesBoundaryTitle: "Exact revision binding",
  routesBoundaryDescription: "Every route pins a protocol, connection revision, pricing revision, and bounded runtime limits.",
  publishConnection: "Publish connection",
  publishPricing: "Publish pricing",
  publishRoute: "Publish route",
  total: "On this page",
  published: "Published",
  inactive: "Inactive",
  search: "Search",
  searchCatalogPlaceholder: "Search model or route",
  searchConnectionsPlaceholder: "Search provider or connection",
  searchPricingPlaceholder: "Search pricing revision",
  searchRoutesPlaceholder: "Search route or upstream model",
  allStatuses: "All statuses",
  active: "Active",
  revoked: "Revoked",
  retired: "Retired",
  disabled: "Disabled",
  routeKey: "Route key",
  routeRevision: "Route revision",
  model: "Model",
  protocol: "Protocol",
  maxOutputTokens: "Max output",
  connectionKey: "Connection key",
  connectionRevision: "Connection revision",
  provider: "Provider",
  upstream: "Upstream",
  authScheme: "Authentication",
  pricingRevision: "Pricing revision",
  currency: "Currency",
  inputProviderRate: "Input provider µ / 1M",
  outputProviderRate: "Output provider µ / 1M",
  inputCreditRate: "Input credits / 1M",
  outputCreditRate: "Output credits / 1M",
  status: "Status",
  revision: "State revision",
  empty: "No records match this view.",
  loading: "Loading configuration…",
  loadFailed: "Configuration could not be loaded.",
  retry: "Retry",
  previous: "Previous",
  next: "Next",
  page: "Page {page}",
  rowsPerPage: "Rows per page",
  details: "Configuration details",
  detailsDescription: "The immutable identifiers and limits used for this revision.",
  close: "Close",
  collapse: "Collapse",
  actions: "Actions",
  moreActions: "More actions",
  viewDetails: "Details",
  revoke: "Revoke",
  retire: "Retire",
  disable: "Disable",
  connectionDialogTitle: "Publish provider connection",
  connectionDialogDescription: "Reference a pre-authorized Secret grant. Never paste a provider API key here.",
  pricingDialogTitle: "Publish pricing revision",
  pricingDialogDescription: "Rates are integer micro-units or credit units per one million tokens.",
  routeDialogTitle: "Publish model route",
  routeDialogDescription: "Pin exact published connection and pricing revisions before exposing the model.",
  revokeTitle: "Revoke this connection?",
  revokeDescription: "New invocations cannot use this connection revision after revocation.",
  retireTitle: "Retire this pricing revision?",
  retireDescription: "New routes cannot use this pricing revision; historical evidence remains intact.",
  disableTitle: "Disable this route?",
  disableDescription: "Coding runtimes can no longer invoke this route after the new disabled revision is recorded.",
  credentialSecretId: "Secret ID",
  credentialGrantId: "Use grant ID",
  credentialPurpose: "Credential purpose",
  authHeaderName: "Custom header name",
  noCredentialHint: "Only identifiers are submitted. Secret values and LLM tokens are never accepted by this form.",
  bearer: "Bearer token",
  xApiKey: "X-API-Key",
  customHeader: "Custom header",
  usd: "USD",
  cny: "CNY",
  cacheReadProviderRate: "Cache read provider µ / 1M",
  cacheWriteProviderRate: "Cache write provider µ / 1M",
  cacheReadCreditRate: "Cache read credits / 1M",
  cacheWriteCreditRate: "Cache write credits / 1M",
  upstreamModel: "Upstream model",
  maxRequestBytes: "Max request bytes",
  maxRequestsPerMinute: "Requests / minute",
  maxConcurrentInvocations: "Concurrent invocations",
  maxInvocationDuration: "Invocation timeout (ms)",
  disabledRouteRevision: "Disabled route revision",
  expectedRevision: "Expected state revision",
  cancel: "Cancel",
  confirmPublish: "Publish",
  confirmRevoke: "Revoke connection",
  confirmRetire: "Retire pricing",
  confirmDisable: "Disable route",
  working: "Working…",
  invalidForm: "Review the fields and use valid identifiers and positive whole numbers.",
  mutationFailed: "The operation failed. Refresh and try again.",
  forbidden: "You no longer have permission for this operation.",
  conflict: "The resource changed. Refresh before trying again.",
  rateLimited: "Too many requests. Wait briefly and try again.",
  responseInvalid: "The service returned an invalid response.",
  editRoute: "Edit",
  probeRoute: "Probe",
  routingStrategy: "Routing strategy",
  strategyPrimary: "Primary direct",
  strategyWeighted: "Weighted traffic split",
  routingPolicyColumn: "Routing policy",
  routingDirectBadge: "Direct",
  routingWeightedBadge: "Weighted ×{count}",
  routingFallbackBadge: "Fallback ×{count}",
  routingOverrideBadge: "Override ×{count}",
  weightedTargetsGroup: "Weighted target pool",
  addWeightedTarget: "Add target",
  weightPercent: "Weight",
  fallbackChainGroup: "Failover fallback chain",
  addFallbackTarget: "Add fallback",
  fallbackHint: "Automatically fails over in order when upstream returns 429/5xx or times out before streaming starts.",
  retryStatuses: "Retry statuses",
  retryOnTimeout: "Fail over on timeout / network error",
  overridesGroup: "Scoped route overrides",
  addOverrideTarget: "Add override",
  overrideHint: "Route specific organizations, roles, or members to a dedicated connection and model.",
  scopeType: "Scope type",
  scopeId: "Scope ID",
  scopeOrganization: "Organization",
  scopeRole: "Role",
  scopeUser: "Member",
  removeItem: "Remove",
  probeResultTitle: "Connectivity probe",
  probeRunning: "Probing upstream…",
  probeReachable: "Reachable",
  probeUnreachable: "Unreachable",
  probeFailed: "Connectivity probe failed.",
  probeRetest: "Re-test",
  routeEditDialogTitle: "Publish new route revision"
}, wE = {
  noModelGrants: "有効なモデル権限がありません。「組織のシークレット」から権限を発行してください。",
  noSecrets: "有効なシークレットがありません。組織のシークレットを追加してください。",
  inputPrice: "入力料金 / 100万トークン",
  outputPrice: "出力料金 / 100万トークン",
  matching: "一致 {count} 件",
  emptyCatalog: "利用可能なモデルがありません。ルートの公開状況を管理者に確認してください。",
  emptyConnections: "接続先が未設定です。先に認証情報の利用を許可してください。",
  emptyPricing: "公開された料金がありません。通貨と料金を確認してください。",
  emptyRoutes: "ルートがありません。先に接続と料金を公開してください。",
  noMatch: "このページに一致する項目はありません。",
  filterReset: "絞り込みを解除",
  providerRates: "プロバイダー費用（100万トークンあたり）",
  creditRates: "消費クレジット（100万トークンあたり）",
  credentialGroup: "認証情報と認証方式",
  targetGroup: "上流接続と料金",
  limitsGroup: "呼び出し制限",
  allProtocols: "すべてのプロトコル",
  eyebrow: "モデルゲートウェイ",
  catalogTitle: "モデルカタログ",
  catalogDescription: "利用可能なモデル、プロトコル、出力上限を確認します。",
  connectionsTitle: "プロバイダー接続",
  connectionsDescription: "プロバイダーの接続先、バージョン、認証情報の参照を管理します。",
  pricingTitle: "料金リビジョン",
  pricingDescription: "通貨と単価を確認し、新しい料金バージョンを公開します。",
  routesTitle: "モデルルート",
  routesDescription: "ルートごとの接続、料金バージョン、呼び出し上限を管理します。",
  catalogBoundaryTitle: "Runtime 対応モデル",
  catalogBoundaryDescription: "公開済みルートだけを表示し、認証情報はブラウザーや Runtime に渡しません。",
  connectionsBoundaryTitle: "平文キーではなく参照",
  connectionsBoundaryDescription: "Secret と許可 ID のみ保存し、API Key は呼び出し時だけ解決します。",
  pricingBoundaryTitle: "不変の会計根拠",
  pricingBoundaryDescription: "料金変更は新リビジョンになり、過去の利用は旧版へ追跡できます。",
  routesBoundaryTitle: "正確なリビジョン固定",
  routesBoundaryDescription: "プロトコル、接続、料金、Runtime 制限をルートごとに固定します。",
  publishConnection: "接続を公開",
  publishPricing: "料金を公開",
  publishRoute: "ルートを公開",
  total: "このページ",
  published: "公開済み",
  inactive: "無効",
  search: "検索",
  searchCatalogPlaceholder: "モデルまたはルートを検索",
  searchConnectionsPlaceholder: "プロバイダーまたは接続を検索",
  searchPricingPlaceholder: "料金リビジョンを検索",
  searchRoutesPlaceholder: "ルートまたは上流モデルを検索",
  allStatuses: "すべての状態",
  active: "有効",
  revoked: "失効済み",
  retired: "廃止済み",
  disabled: "無効化済み",
  routeKey: "ルートキー",
  routeRevision: "ルートリビジョン",
  model: "モデル",
  protocol: "プロトコル",
  maxOutputTokens: "最大出力",
  connectionKey: "接続キー",
  connectionRevision: "接続リビジョン",
  provider: "プロバイダー",
  upstream: "上流 URL",
  authScheme: "認証方式",
  pricingRevision: "料金リビジョン",
  currency: "通貨",
  inputProviderRate: "入力コスト µ / 100万",
  outputProviderRate: "出力コスト µ / 100万",
  inputCreditRate: "入力クレジット / 100万",
  outputCreditRate: "出力クレジット / 100万",
  status: "状態",
  revision: "状態リビジョン",
  empty: "条件に一致するレコードはありません。",
  loading: "設定を読み込んでいます…",
  loadFailed: "設定を読み込めませんでした。",
  retry: "再試行",
  previous: "前へ",
  next: "次へ",
  page: "{page} ページ",
  rowsPerPage: "1 ページの行数",
  details: "設定の詳細",
  detailsDescription: "このリビジョンで使用する不変 ID と制限です。",
  close: "閉じる",
  collapse: "折りたたむ",
  actions: "操作",
  moreActions: "その他の操作",
  viewDetails: "詳細",
  revoke: "失効",
  retire: "廃止",
  disable: "無効化",
  connectionDialogTitle: "プロバイダー接続を公開",
  connectionDialogDescription: "許可済み Secret を参照します。API Key を貼り付けないでください。",
  pricingDialogTitle: "料金リビジョンを公開",
  pricingDialogDescription: "料金は100万トークンあたりの整数マイクロ単位またはクレジットです。",
  routeDialogTitle: "モデルルートを公開",
  routeDialogDescription: "モデル公開前に接続と料金の正確なリビジョンを固定します。",
  revokeTitle: "この接続を失効しますか？",
  revokeDescription: "失効後、新しい呼び出しはこの接続を利用できません。",
  retireTitle: "この料金を廃止しますか？",
  retireDescription: "新しいルートでは使えなくなりますが、過去の根拠は保持されます。",
  disableTitle: "このルートを無効化しますか？",
  disableDescription: "無効版の記録後、Coding Runtime はこのルートを呼び出せません。",
  credentialSecretId: "Secret ID",
  credentialGrantId: "利用許可 ID",
  credentialPurpose: "認証情報の用途",
  authHeaderName: "カスタム Header 名",
  noCredentialHint: "ID のみ送信します。Secret 値や LLM Token は入力できません。",
  bearer: "Bearer Token",
  xApiKey: "X-API-Key",
  customHeader: "カスタム Header",
  usd: "USD",
  cny: "CNY",
  cacheReadProviderRate: "キャッシュ読取コスト µ / 100万",
  cacheWriteProviderRate: "キャッシュ書込コスト µ / 100万",
  cacheReadCreditRate: "キャッシュ読取クレジット / 100万",
  cacheWriteCreditRate: "キャッシュ書込クレジット / 100万",
  upstreamModel: "上流モデル",
  maxRequestBytes: "最大リクエストバイト",
  maxRequestsPerMinute: "毎分リクエスト",
  maxConcurrentInvocations: "同時呼び出し数",
  maxInvocationDuration: "呼び出しタイムアウト（ms）",
  disabledRouteRevision: "無効ルートリビジョン",
  expectedRevision: "期待状態リビジョン",
  cancel: "キャンセル",
  confirmPublish: "公開",
  confirmRevoke: "接続を失効",
  confirmRetire: "料金を廃止",
  confirmDisable: "ルートを無効化",
  working: "処理中…",
  invalidForm: "各項目を確認し、有効な ID と正の整数を入力してください。",
  mutationFailed: "操作に失敗しました。更新して再試行してください。",
  forbidden: "この操作を行う権限がありません。",
  conflict: "リソースが変更されました。更新して再試行してください。",
  rateLimited: "リクエストが多すぎます。しばらく待ってください。",
  responseInvalid: "サービスから不正な応答が返されました。",
  editRoute: "編集",
  probeRoute: "疎通確認",
  routingStrategy: "ルーティング戦略",
  strategyPrimary: "プライマリ直結",
  strategyWeighted: "重み付け分散",
  routingPolicyColumn: "ルーティング戦略",
  routingDirectBadge: "直結",
  routingWeightedBadge: "分散 ×{count}",
  routingFallbackBadge: "フェイルオーバー ×{count}",
  routingOverrideBadge: "上書き ×{count}",
  weightedTargetsGroup: "重み付けターゲットプール",
  addWeightedTarget: "ターゲット追加",
  weightPercent: "重み",
  fallbackChainGroup: "フェイルオーバーチェーン",
  addFallbackTarget: "予備ターゲット追加",
  fallbackHint: "ストリーミング開始前に 429/5xx またはタイムアウトが発生した場合、順に自動切替します。",
  retryStatuses: "対象ステータス",
  retryOnTimeout: "タイムアウト・通信障害時に切替",
  overridesGroup: "スコープ別上書きルール",
  addOverrideTarget: "上書きルール追加",
  overrideHint: "特定の組織・ロール・メンバーを専用接続とモデルへ振り分けます。",
  scopeType: "スコープ種別",
  scopeId: "スコープ ID",
  scopeOrganization: "組織",
  scopeRole: "ロール",
  scopeUser: "メンバー",
  removeItem: "削除",
  probeResultTitle: "疎通確認結果",
  probeRunning: "疎通確認中…",
  probeReachable: "疎通可",
  probeUnreachable: "到達不可",
  probeFailed: "疎通確認に失敗しました。",
  probeRetest: "再確認",
  routeEditDialogTitle: "新しいルート版を公開"
}, EE = {
  noModelGrants: "该密钥暂无有效的模型授权。请到「组织密钥」为它发放授权。",
  noSecrets: "没有可用的密钥。请先在「组织密钥」添加密钥。",
  inputPrice: "输入成本 / 百万 Token",
  outputPrice: "输出成本 / 百万 Token",
  matching: "匹配 {count} 条",
  emptyCatalog: "当前没有可调用的模型，请联系管理员确认模型路由是否已发布。",
  emptyConnections: "尚未配置供应商连接。请先准备可用的密钥授权。",
  emptyPricing: "尚未发布定价版本。请先核对供应商的币种与费率。",
  emptyRoutes: "尚未发布模型路由。发布前请准备连接和定价版本。",
  noMatch: "本页没有匹配的记录。",
  filterReset: "清除筛选",
  providerRates: "供应商成本（每百万 Token）",
  creditRates: "额度扣减（每百万 Token）",
  credentialGroup: "凭据授权与认证",
  targetGroup: "上游连接与定价",
  limitsGroup: "调用限制",
  allProtocols: "全部协议",
  eyebrow: "模型网关",
  catalogTitle: "模型目录",
  catalogDescription: "查找可调用的模型，确认协议和单次输出上限。点击路由名称查看详情。",
  connectionsTitle: "供应商连接",
  connectionsDescription: "为模型供应商配置服务地址和认证方式。每次发布都会创建连接版本。",
  pricingTitle: "模型定价",
  pricingDescription: "对比每百万 Token 的输入和输出成本。点击定价版本，查看原始费率与额度扣减标准。",
  routesTitle: "模型路由",
  routesDescription: "将模型请求发送到指定的供应商连接，并设置计费版本和调用限制。",
  catalogBoundaryTitle: "模型可用范围",
  catalogBoundaryDescription: "这里只列出已发布的模型路由，不展示供应商密钥。",
  connectionsBoundaryTitle: "如何使用密钥",
  connectionsBoundaryDescription: "连接只保存密钥和授权的编号。实际发起请求时才读取密钥。",
  pricingBoundaryTitle: "计费版本说明",
  pricingBoundaryDescription: "修改费率需要发布新版本，历史调用仍按当时的版本计费。100 万微单位等于 1 个货币单位。",
  routesBoundaryTitle: "路由版本说明",
  routesBoundaryDescription: "每个版本都指定了调用协议、连接版本、定价版本和用量限制。",
  publishConnection: "发布连接",
  publishPricing: "发布定价",
  publishRoute: "发布路由",
  total: "本页记录",
  published: "已发布",
  inactive: "不可用",
  search: "搜索",
  searchCatalogPlaceholder: "搜索本页的模型或路由",
  searchConnectionsPlaceholder: "搜索本页的供应商或连接",
  searchPricingPlaceholder: "搜索本页的定价版本或币种",
  searchRoutesPlaceholder: "搜索本页的路由或上游模型",
  allStatuses: "全部状态",
  active: "可用",
  revoked: "已撤销",
  retired: "已停用",
  disabled: "已禁用",
  routeKey: "路由标识",
  routeRevision: "路由版本",
  model: "模型",
  protocol: "协议",
  maxOutputTokens: "最大输出（Token）",
  connectionKey: "连接标识",
  connectionRevision: "连接版本",
  provider: "供应商",
  upstream: "上游地址",
  authScheme: "认证方式",
  pricingRevision: "定价版本",
  currency: "币种",
  inputProviderRate: "输入成本（微单位）",
  outputProviderRate: "输出成本（微单位）",
  inputCreditRate: "输入额度 / 百万",
  outputCreditRate: "输出额度 / 百万",
  status: "状态",
  revision: "状态版本",
  empty: "当前视图没有匹配记录。",
  loading: "正在加载配置…",
  loadFailed: "无法加载配置。",
  retry: "重试",
  previous: "上一页",
  next: "下一页",
  page: "第 {page} 页",
  rowsPerPage: "每页行数",
  details: "配置详情",
  detailsDescription: "查看此版本的配置与生效范围。",
  close: "关闭",
  collapse: "收起",
  actions: "操作",
  moreActions: "更多操作",
  viewDetails: "详情",
  revoke: "撤销",
  retire: "停用",
  disable: "禁用",
  connectionDialogTitle: "发布供应商连接",
  connectionDialogDescription: "先选组织密钥，再选择对应的使用授权。请勿粘贴密钥原文。",
  pricingDialogTitle: "发布定价版本",
  pricingDialogDescription: "按每百万 Token 填写整数费率。100 万微单位等于 1 个货币单位。",
  routeDialogTitle: "发布模型路由",
  routeDialogDescription: "可选择已有路由带入配置，或输入新路由标识。发布前请核对版本和限额。",
  revokeTitle: "确定撤销此连接？",
  revokeDescription: "撤销后，新调用不能再使用此连接版本。",
  retireTitle: "确定停用此定价？",
  retireDescription: "新路由不能再使用此定价版本，历史依据仍会保留。",
  disableTitle: "确定禁用此路由？",
  disableDescription: "禁用后，开发环境将无法继续通过此路由调用模型。",
  credentialSecretId: "组织密钥",
  credentialGrantId: "密钥使用授权",
  credentialPurpose: "凭据用途",
  authHeaderName: "自定义 Header 名称",
  noCredentialHint: "选择密钥后，只列出仍在有效期内的模型授权。选中授权会带入匹配的连接标识与版本。",
  bearer: "Bearer Token",
  xApiKey: "X-API-Key",
  customHeader: "自定义 Header",
  usd: "美元 USD",
  cny: "人民币 CNY",
  cacheReadProviderRate: "缓存读取成本（微单位）",
  cacheWriteProviderRate: "缓存写入成本（微单位）",
  cacheReadCreditRate: "缓存读取额度 / 百万",
  cacheWriteCreditRate: "缓存写入额度 / 百万",
  upstreamModel: "上游模型",
  maxRequestBytes: "最大请求字节",
  maxRequestsPerMinute: "每分钟请求数",
  maxConcurrentInvocations: "并发调用数",
  maxInvocationDuration: "调用超时（毫秒）",
  disabledRouteRevision: "禁用路由版本",
  expectedRevision: "预期状态版本",
  cancel: "取消",
  confirmPublish: "确认发布",
  confirmRevoke: "确认撤销连接",
  confirmRetire: "确认停用定价",
  confirmDisable: "确认禁用路由",
  working: "处理中…",
  invalidForm: "请检查字段，并使用合法标识符和正整数。",
  mutationFailed: "操作失败，请刷新后重试。",
  forbidden: "你已无权执行此操作。",
  conflict: "资源已发生变化，请刷新后重试。",
  rateLimited: "请求过于频繁，请稍后重试。",
  responseInvalid: "服务返回了不合法的响应。",
  editRoute: "编辑",
  probeRoute: "测连通",
  routingStrategy: "路由策略",
  strategyPrimary: "主连接直连",
  strategyWeighted: "多目标权重分流",
  routingPolicyColumn: "路由策略",
  routingDirectBadge: "直连",
  routingWeightedBadge: "权重 ×{count}",
  routingFallbackBadge: "容灾 ×{count}",
  routingOverrideBadge: "覆盖 ×{count}",
  weightedTargetsGroup: "权重分流目标池",
  addWeightedTarget: "添加分流目标",
  weightPercent: "权重",
  fallbackChainGroup: "主备容灾降级链",
  addFallbackTarget: "添加备用目标",
  fallbackHint: "当主目标返回 429 限流、5xx 故障或连接超时且尚未开始流式输出时，按顺序自动降级。",
  retryStatuses: "触发状态码",
  retryOnTimeout: "超时/网络异常自动降级",
  overridesGroup: "按组织/角色/成员定向覆盖",
  addOverrideTarget: "添加覆盖规则",
  overrideHint: "为特定组织、角色或成员指定专属上游连接与模型。",
  scopeType: "范围类型",
  scopeId: "范围 ID",
  scopeOrganization: "组织",
  scopeRole: "角色",
  scopeUser: "成员",
  removeItem: "移除",
  probeResultTitle: "上游连通性检测",
  probeRunning: "正在检测连通性…",
  probeReachable: "连通",
  probeUnreachable: "不可达",
  probeFailed: "连通性检测失败，请稍后重试。",
  probeRetest: "重新检测",
  routeEditDialogTitle: "发布路由新版本"
}, TE = { "en-US": RE, "zh-CN": EE, "ja-JP": wE };
function OE(n) {
  const o = n.trim().toLowerCase();
  return o === "zh" || o.startsWith("zh-") ? "zh-CN" : o === "ja" || o.startsWith("ja-") ? "ja-JP" : "en-US";
}
function DE(n) {
  const o = OE(n), r = TE[o], a = new Intl.NumberFormat(o);
  return {
    locale: o,
    text(u, f = {}) {
      return Object.entries(f).reduce((d, [p, g]) => d.replaceAll(`{${p}}`, String(g)), r[u]);
    },
    number(u) {
      return a.format(u);
    }
  };
}
function ME(n, o) {
  const r = v.createContext(o), a = (f) => {
    const { children: d, ...p } = f, g = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(r.Provider, { value: g, children: d });
  };
  a.displayName = n + "Provider";
  function u(f) {
    const d = v.useContext(r);
    if (d) return d;
    if (o !== void 0) return o;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [a, u];
}
function Nx(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d), g = r.length;
    r = [...r, d];
    const y = (h) => {
      var E;
      const { scope: S, children: _, ...w } = h, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(R.Provider, { value: T, children: _ });
    };
    y.displayName = f + "Provider";
    function b(h, S) {
      var R;
      const _ = ((R = S == null ? void 0 : S[n]) == null ? void 0 : R[g]) || p, w = v.useContext(_);
      if (w) return w;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [y, b];
  }
  const u = () => {
    const f = r.map((d) => v.createContext(d));
    return function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    };
  };
  return u.scopeName = n, [a, AE(u, ...o)];
}
function AE(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = () => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: y }) => {
        const h = g(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = o.scopeName, r;
}
function m0(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
function zx(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = m0(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : m0(n[u], null);
        }
      };
  };
}
function Mi(...n) {
  return v.useCallback(zx(...n), n);
}
function Ri(n, o, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(u) {
    if (n == null || n(u), r === !1 || !u.defaultPrevented)
      return o == null ? void 0 : o(u);
  };
}
var pc = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, NE = Bt[" useId ".trim().toString()] || (() => {
}), zE = 0;
function $d(n) {
  const [o, r] = v.useState(NE());
  return pc(() => {
    r((a) => a ?? String(zE++));
  }, [n]), n || (o ? `radix-${o}` : "");
}
function Wl(n) {
  const o = v.useRef(n);
  return v.useEffect(() => {
    o.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }, []);
}
function jE({
  prop: n,
  defaultProp: o,
  onChange: r = () => {
  }
}) {
  const [a, u] = PE({ defaultProp: o, onChange: r }), f = n !== void 0, d = f ? n : a, p = Wl(r), g = v.useCallback(
    (y) => {
      if (f) {
        const h = typeof y == "function" ? y(n) : y;
        h !== n && p(h);
      } else
        u(y);
    },
    [f, n, u, p]
  );
  return [d, g];
}
function PE({
  defaultProp: n,
  onChange: o
}) {
  const r = v.useState(n), [a] = r, u = v.useRef(a), f = Wl(o);
  return v.useEffect(() => {
    u.current !== a && (f(a), u.current = a);
  }, [a, u, f]), r;
}
var on = fx();
const HE = /* @__PURE__ */ sx(on);
// @__NO_SIDE_EFFECTS__
function jx(n) {
  const o = /* @__PURE__ */ UE(n), r = v.forwardRef((a, u) => {
    const { children: f, ...d } = a, p = v.Children.toArray(f), g = p.find($E);
    if (g) {
      const y = g.props.children, b = p.map((h) => h === g ? v.Children.count(y) > 1 ? v.Children.only(null) : v.isValidElement(y) ? y.props.children : null : h);
      return /* @__PURE__ */ x.jsx(o, { ...d, ref: u, children: v.isValidElement(y) ? v.cloneElement(y, void 0, b) : null });
    }
    return /* @__PURE__ */ x.jsx(o, { ...d, ref: u, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function UE(n) {
  const o = v.forwardRef((r, a) => {
    const { children: u, ...f } = r;
    if (v.isValidElement(u)) {
      const d = BE(u), p = VE(f, u.props);
      return u.type !== v.Fragment && (p.ref = a ? zx(a, d) : d), v.cloneElement(u, p);
    }
    return v.Children.count(u) > 1 ? v.Children.only(null) : null;
  });
  return o.displayName = `${n}.SlotClone`, o;
}
var Px = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function LE(n) {
  const o = ({ children: r }) => /* @__PURE__ */ x.jsx(x.Fragment, { children: r });
  return o.displayName = `${n}.Slottable`, o.__radixId = Px, o;
}
function $E(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Px;
}
function VE(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      f(...p), u(...p);
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" && (r[a] = [u, f].filter(Boolean).join(" "));
  }
  return { ...n, ...r };
}
function BE(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var IE = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "span",
  "svg",
  "ul"
], Ai = IE.reduce((n, o) => {
  const r = /* @__PURE__ */ jx(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function kE(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
function GE(n) {
  const o = v.useRef(n);
  return v.useEffect(() => {
    o.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }, []);
}
function qE(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = GE(n);
  v.useEffect(() => {
    const a = (u) => {
      u.key === "Escape" && r(u);
    };
    return o.addEventListener("keydown", a, { capture: !0 }), () => o.removeEventListener("keydown", a, { capture: !0 });
  }, [r, o]);
}
var FE = "DismissableLayer", cp = "dismissableLayer.update", KE = "dismissableLayer.pointerDownOutside", YE = "dismissableLayer.focusOutside", v0, Hx = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Ux = v.forwardRef(
  (n, o) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: u,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: p,
      ...g
    } = n, y = v.useContext(Hx), [b, h] = v.useState(null), S = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = v.useState({}), w = Mi(o, ($) => h($)), R = Array.from(y.layers), [T] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), E = R.indexOf(T), H = b ? R.indexOf(b) : -1, z = y.layersWithOutsidePointerEventsDisabled.size > 0, P = H >= E, A = QE(($) => {
      const K = $.target, N = [...y.branches].some((G) => G.contains(K));
      !P || N || (u == null || u($), d == null || d($), $.defaultPrevented || p == null || p());
    }, S), V = JE(($) => {
      const K = $.target;
      [...y.branches].some((G) => G.contains(K)) || (f == null || f($), d == null || d($), $.defaultPrevented || p == null || p());
    }, S);
    return qE(($) => {
      H === y.layers.size - 1 && (a == null || a($), !$.defaultPrevented && p && ($.preventDefault(), p()));
    }, S), v.useEffect(() => {
      if (b)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (v0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(b)), y.layers.add(b), h0(), () => {
          r && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = v0);
        };
    }, [b, S, r, y]), v.useEffect(() => () => {
      b && (y.layers.delete(b), y.layersWithOutsidePointerEventsDisabled.delete(b), h0());
    }, [b, y]), v.useEffect(() => {
      const $ = () => _({});
      return document.addEventListener(cp, $), () => document.removeEventListener(cp, $);
    }, []), /* @__PURE__ */ x.jsx(
      Ai.div,
      {
        ...g,
        ref: w,
        style: {
          pointerEvents: z ? P ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: Ri(n.onFocusCapture, V.onFocusCapture),
        onBlurCapture: Ri(n.onBlurCapture, V.onBlurCapture),
        onPointerDownCapture: Ri(
          n.onPointerDownCapture,
          A.onPointerDownCapture
        )
      }
    );
  }
);
Ux.displayName = FE;
var XE = "DismissableLayerBranch", ZE = v.forwardRef((n, o) => {
  const r = v.useContext(Hx), a = v.useRef(null), u = Mi(o, a);
  return v.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ x.jsx(Ai.div, { ...n, ref: u });
});
ZE.displayName = XE;
function QE(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = Wl(n), a = v.useRef(!1), u = v.useRef(() => {
  });
  return v.useEffect(() => {
    const f = (p) => {
      if (p.target && !a.current) {
        let g = function() {
          Lx(
            KE,
            r,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: p };
        p.pointerType === "touch" ? (o.removeEventListener("click", u.current), u.current = g, o.addEventListener("click", u.current, { once: !0 })) : g();
      } else
        o.removeEventListener("click", u.current);
      a.current = !1;
    }, d = window.setTimeout(() => {
      o.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(d), o.removeEventListener("pointerdown", f), o.removeEventListener("click", u.current);
    };
  }, [o, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => a.current = !0
  };
}
function JE(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = Wl(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const u = (f) => {
      f.target && !a.current && Lx(YE, r, { originalEvent: f }, {
        discrete: !1
      });
    };
    return o.addEventListener("focusin", u), () => o.removeEventListener("focusin", u);
  }, [o, r]), {
    onFocusCapture: () => a.current = !0,
    onBlurCapture: () => a.current = !1
  };
}
function h0() {
  const n = new CustomEvent(cp);
  document.dispatchEvent(n);
}
function Lx(n, o, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  o && u.addEventListener(n, o, { once: !0 }), a ? kE(u, f) : u.dispatchEvent(f);
}
var Vd = "focusScope.autoFocusOnMount", Bd = "focusScope.autoFocusOnUnmount", y0 = { bubbles: !1, cancelable: !0 }, WE = "FocusScope", $x = v.forwardRef((n, o) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: u,
    onUnmountAutoFocus: f,
    ...d
  } = n, [p, g] = v.useState(null), y = Wl(u), b = Wl(f), h = v.useRef(null), S = Mi(o, (R) => g(R)), _ = v.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  v.useEffect(() => {
    if (a) {
      let R = function(z) {
        if (_.paused || !p) return;
        const P = z.target;
        p.contains(P) ? h.current = P : fo(h.current, { select: !0 });
      }, T = function(z) {
        if (_.paused || !p) return;
        const P = z.relatedTarget;
        P !== null && (p.contains(P) || fo(h.current, { select: !0 }));
      }, E = function(z) {
        if (document.activeElement === document.body)
          for (const A of z)
            A.removedNodes.length > 0 && fo(p);
      };
      document.addEventListener("focusin", R), document.addEventListener("focusout", T);
      const H = new MutationObserver(E);
      return p && H.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", R), document.removeEventListener("focusout", T), H.disconnect();
      };
    }
  }, [a, p, _.paused]), v.useEffect(() => {
    if (p) {
      S0.add(_);
      const R = document.activeElement;
      if (!p.contains(R)) {
        const E = new CustomEvent(Vd, y0);
        p.addEventListener(Vd, y), p.dispatchEvent(E), E.defaultPrevented || (eT(lT(Vx(p)), { select: !0 }), document.activeElement === R && fo(p));
      }
      return () => {
        p.removeEventListener(Vd, y), setTimeout(() => {
          const E = new CustomEvent(Bd, y0);
          p.addEventListener(Bd, b), p.dispatchEvent(E), E.defaultPrevented || fo(R ?? document.body, { select: !0 }), p.removeEventListener(Bd, b), S0.remove(_);
        }, 0);
      };
    }
  }, [p, y, b, _]);
  const w = v.useCallback(
    (R) => {
      if (!r && !a || _.paused) return;
      const T = R.key === "Tab" && !R.altKey && !R.ctrlKey && !R.metaKey, E = document.activeElement;
      if (T && E) {
        const H = R.currentTarget, [z, P] = tT(H);
        z && P ? !R.shiftKey && E === P ? (R.preventDefault(), r && fo(z, { select: !0 })) : R.shiftKey && E === z && (R.preventDefault(), r && fo(P, { select: !0 })) : E === H && R.preventDefault();
      }
    },
    [r, a, _.paused]
  );
  return /* @__PURE__ */ x.jsx(Ai.div, { tabIndex: -1, ...d, ref: S, onKeyDown: w });
});
$x.displayName = WE;
function eT(n, { select: o = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (fo(a, { select: o }), document.activeElement !== r) return;
}
function tT(n) {
  const o = Vx(n), r = x0(o, n), a = x0(o.reverse(), n);
  return [r, a];
}
function Vx(n) {
  const o = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const u = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || u ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) o.push(r.currentNode);
  return o;
}
function x0(n, o) {
  for (const r of n)
    if (!nT(r, { upTo: o })) return r;
}
function nT(n, { upTo: o }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (o !== void 0 && n === o) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function iT(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function fo(n, { select: o = !1 } = {}) {
  if (n && n.focus) {
    const r = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== r && iT(n) && o && n.select();
  }
}
var S0 = oT();
function oT() {
  let n = [];
  return {
    add(o) {
      const r = n[0];
      o !== r && (r == null || r.pause()), n = b0(n, o), n.unshift(o);
    },
    remove(o) {
      var r;
      n = b0(n, o), (r = n[0]) == null || r.resume();
    }
  };
}
function b0(n, o) {
  const r = [...n], a = r.indexOf(o);
  return a !== -1 && r.splice(a, 1), r;
}
function lT(n) {
  return n.filter((o) => o.tagName !== "A");
}
var rT = "Portal", Bx = v.forwardRef((n, o) => {
  var p;
  const { container: r, ...a } = n, [u, f] = v.useState(!1);
  pc(() => f(!0), []);
  const d = r || u && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? HE.createPortal(/* @__PURE__ */ x.jsx(Ai.div, { ...a, ref: o }), d) : null;
});
Bx.displayName = rT;
function aT(n, o) {
  return v.useReducer((r, a) => o[r][a] ?? r, n);
}
var _c = (n) => {
  const { present: o, children: r } = n, a = uT(o), u = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = Mi(a.ref, cT(u));
  return typeof r == "function" || a.isPresent ? v.cloneElement(u, { ref: f }) : null;
};
_c.displayName = "Presence";
function uT(n) {
  const [o, r] = v.useState(), a = v.useRef({}), u = v.useRef(n), f = v.useRef("none"), d = n ? "mounted" : "unmounted", [p, g] = aT(d, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return v.useEffect(() => {
    const y = Ku(a.current);
    f.current = p === "mounted" ? y : "none";
  }, [p]), pc(() => {
    const y = a.current, b = u.current;
    if (b !== n) {
      const S = f.current, _ = Ku(y);
      n ? g("MOUNT") : _ === "none" || (y == null ? void 0 : y.display) === "none" ? g("UNMOUNT") : g(b && S !== _ ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, g]), pc(() => {
    if (o) {
      let y;
      const b = o.ownerDocument.defaultView ?? window, h = (_) => {
        const R = Ku(a.current).includes(_.animationName);
        if (_.target === o && R && (g("ANIMATION_END"), !u.current)) {
          const T = o.style.animationFillMode;
          o.style.animationFillMode = "forwards", y = b.setTimeout(() => {
            o.style.animationFillMode === "forwards" && (o.style.animationFillMode = T);
          });
        }
      }, S = (_) => {
        _.target === o && (f.current = Ku(a.current));
      };
      return o.addEventListener("animationstart", S), o.addEventListener("animationcancel", h), o.addEventListener("animationend", h), () => {
        b.clearTimeout(y), o.removeEventListener("animationstart", S), o.removeEventListener("animationcancel", h), o.removeEventListener("animationend", h);
      };
    } else
      g("ANIMATION_END");
  }, [o, g]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: v.useCallback((y) => {
      y && (a.current = getComputedStyle(y)), r(y);
    }, [])
  };
}
function Ku(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function cT(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Id = 0;
function sT() {
  v.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? C0()), document.body.insertAdjacentElement("beforeend", n[1] ?? C0()), Id++, () => {
      Id === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((o) => o.remove()), Id--;
    };
  }, []);
}
function C0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var qn = function() {
  return qn = Object.assign || function(o) {
    for (var r, a = 1, u = arguments.length; a < u; a++) {
      r = arguments[a];
      for (var f in r) Object.prototype.hasOwnProperty.call(r, f) && (o[f] = r[f]);
    }
    return o;
  }, qn.apply(this, arguments);
};
function Ix(n, o) {
  var r = {};
  for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && o.indexOf(a) < 0 && (r[a] = n[a]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, a = Object.getOwnPropertySymbols(n); u < a.length; u++)
      o.indexOf(a[u]) < 0 && Object.prototype.propertyIsEnumerable.call(n, a[u]) && (r[a[u]] = n[a[u]]);
  return r;
}
function fT(n, o, r) {
  if (r || arguments.length === 2) for (var a = 0, u = o.length, f; a < u; a++)
    (f || !(a in o)) && (f || (f = Array.prototype.slice.call(o, 0, a)), f[a] = o[a]);
  return n.concat(f || Array.prototype.slice.call(o));
}
var rc = "right-scroll-bar-position", ac = "width-before-scroll-bar", dT = "with-scroll-bars-hidden", pT = "--removed-body-scroll-bar-size";
function kd(n, o) {
  return typeof n == "function" ? n(o) : n && (n.current = o), n;
}
function gT(n, o) {
  var r = v.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: o,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(a) {
          var u = r.value;
          u !== a && (r.value = a, r.callback(a, u));
        }
      }
    };
  })[0];
  return r.callback = o, r.facade;
}
var mT = typeof window < "u" ? v.useLayoutEffect : v.useEffect, _0 = /* @__PURE__ */ new WeakMap();
function vT(n, o) {
  var r = gT(null, function(a) {
    return n.forEach(function(u) {
      return kd(u, a);
    });
  });
  return mT(function() {
    var a = _0.get(r);
    if (a) {
      var u = new Set(a), f = new Set(n), d = r.current;
      u.forEach(function(p) {
        f.has(p) || kd(p, null);
      }), f.forEach(function(p) {
        u.has(p) || kd(p, d);
      });
    }
    _0.set(r, n);
  }, [n]), r;
}
function hT(n) {
  return n;
}
function yT(n, o) {
  o === void 0 && (o = hT);
  var r = [], a = !1, u = {
    read: function() {
      if (a)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : n;
    },
    useMedium: function(f) {
      var d = o(f, a);
      return r.push(d), function() {
        r = r.filter(function(p) {
          return p !== d;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (a = !0; r.length; ) {
        var d = r;
        r = [], d.forEach(f);
      }
      r = {
        push: function(p) {
          return f(p);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(f) {
      a = !0;
      var d = [];
      if (r.length) {
        var p = r;
        r = [], p.forEach(f), d = r;
      }
      var g = function() {
        var b = d;
        d = [], b.forEach(f);
      }, y = function() {
        return Promise.resolve().then(g);
      };
      y(), r = {
        push: function(b) {
          d.push(b), y();
        },
        filter: function(b) {
          return d = d.filter(b), r;
        }
      };
    }
  };
  return u;
}
function xT(n) {
  n === void 0 && (n = {});
  var o = yT(null);
  return o.options = qn({ async: !0, ssr: !1 }, n), o;
}
var kx = function(n) {
  var o = n.sideCar, r = Ix(n, ["sideCar"]);
  if (!o)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = o.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return v.createElement(a, qn({}, r));
};
kx.isSideCarExport = !0;
function ST(n, o) {
  return n.useMedium(o), kx;
}
var Gx = xT(), Gd = function() {
}, Rc = v.forwardRef(function(n, o) {
  var r = v.useRef(null), a = v.useState({
    onScrollCapture: Gd,
    onWheelCapture: Gd,
    onTouchMoveCapture: Gd
  }), u = a[0], f = a[1], d = n.forwardProps, p = n.children, g = n.className, y = n.removeScrollBar, b = n.enabled, h = n.shards, S = n.sideCar, _ = n.noRelative, w = n.noIsolation, R = n.inert, T = n.allowPinchZoom, E = n.as, H = E === void 0 ? "div" : E, z = n.gapMode, P = Ix(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = S, V = vT([r, o]), $ = qn(qn({}, P), u);
  return v.createElement(
    v.Fragment,
    null,
    b && v.createElement(A, { sideCar: Gx, removeScrollBar: y, shards: h, noRelative: _, noIsolation: w, inert: R, setCallbacks: f, allowPinchZoom: !!T, lockRef: r, gapMode: z }),
    d ? v.cloneElement(v.Children.only(p), qn(qn({}, $), { ref: V })) : v.createElement(H, qn({}, $, { className: g, ref: V }), p)
  );
});
Rc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Rc.classNames = {
  fullWidth: ac,
  zeroRight: rc
};
var bT = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function CT() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var o = bT();
  return o && n.setAttribute("nonce", o), n;
}
function _T(n, o) {
  n.styleSheet ? n.styleSheet.cssText = o : n.appendChild(document.createTextNode(o));
}
function RT(n) {
  var o = document.head || document.getElementsByTagName("head")[0];
  o.appendChild(n);
}
var wT = function() {
  var n = 0, o = null;
  return {
    add: function(r) {
      n == 0 && (o = CT()) && (_T(o, r), RT(o)), n++;
    },
    remove: function() {
      n--, !n && o && (o.parentNode && o.parentNode.removeChild(o), o = null);
    }
  };
}, ET = function() {
  var n = wT();
  return function(o, r) {
    v.useEffect(function() {
      return n.add(o), function() {
        n.remove();
      };
    }, [o && r]);
  };
}, qx = function() {
  var n = ET(), o = function(r) {
    var a = r.styles, u = r.dynamic;
    return n(a, u), null;
  };
  return o;
}, TT = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, qd = function(n) {
  return parseInt(n || "", 10) || 0;
}, OT = function(n) {
  var o = window.getComputedStyle(document.body), r = o[n === "padding" ? "paddingLeft" : "marginLeft"], a = o[n === "padding" ? "paddingTop" : "marginTop"], u = o[n === "padding" ? "paddingRight" : "marginRight"];
  return [qd(r), qd(a), qd(u)];
}, DT = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return TT;
  var o = OT(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: o[0],
    top: o[1],
    right: o[2],
    gap: Math.max(0, a - r + o[2] - o[0])
  };
}, MT = qx(), Zl = "data-scroll-locked", AT = function(n, o, r, a) {
  var u = n.left, f = n.top, d = n.right, p = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(dT, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(p, "px ").concat(a, `;
  }
  body[`).concat(Zl, `] {
    overflow: hidden `).concat(a, `;
    overscroll-behavior: contain;
    `).concat([
    o && "position: relative ".concat(a, ";"),
    r === "margin" && `
    padding-left: `.concat(u, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(a, `;
    `),
    r === "padding" && "padding-right: ".concat(p, "px ").concat(a, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(rc, ` {
    right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(ac, ` {
    margin-right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(rc, " .").concat(rc, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat(ac, " .").concat(ac, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(Zl, `] {
    `).concat(pT, ": ").concat(p, `px;
  }
`);
}, R0 = function() {
  var n = parseInt(document.body.getAttribute(Zl) || "0", 10);
  return isFinite(n) ? n : 0;
}, NT = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Zl, (R0() + 1).toString()), function() {
      var n = R0() - 1;
      n <= 0 ? document.body.removeAttribute(Zl) : document.body.setAttribute(Zl, n.toString());
    };
  }, []);
}, zT = function(n) {
  var o = n.noRelative, r = n.noImportant, a = n.gapMode, u = a === void 0 ? "margin" : a;
  NT();
  var f = v.useMemo(function() {
    return DT(u);
  }, [u]);
  return v.createElement(MT, { styles: AT(f, !o, u, r ? "" : "!important") });
}, sp = !1;
if (typeof window < "u")
  try {
    var Yu = Object.defineProperty({}, "passive", {
      get: function() {
        return sp = !0, !0;
      }
    });
    window.addEventListener("test", Yu, Yu), window.removeEventListener("test", Yu, Yu);
  } catch {
    sp = !1;
  }
var Fl = sp ? { passive: !1 } : !1, jT = function(n) {
  return n.tagName === "TEXTAREA";
}, Fx = function(n, o) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[o] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !jT(n) && r[o] === "visible")
  );
}, PT = function(n) {
  return Fx(n, "overflowY");
}, HT = function(n) {
  return Fx(n, "overflowX");
}, w0 = function(n, o) {
  var r = o.ownerDocument, a = o;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var u = Kx(n, a);
    if (u) {
      var f = Yx(n, a), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, UT = function(n) {
  var o = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    o,
    r,
    a
  ];
}, LT = function(n) {
  var o = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    o,
    r,
    a
  ];
}, Kx = function(n, o) {
  return n === "v" ? PT(o) : HT(o);
}, Yx = function(n, o) {
  return n === "v" ? UT(o) : LT(o);
}, $T = function(n, o) {
  return n === "h" && o === "rtl" ? -1 : 1;
}, VT = function(n, o, r, a, u) {
  var f = $T(n, window.getComputedStyle(o).direction), d = f * a, p = r.target, g = o.contains(p), y = !1, b = d > 0, h = 0, S = 0;
  do {
    if (!p)
      break;
    var _ = Yx(n, p), w = _[0], R = _[1], T = _[2], E = R - T - f * w;
    (w || E) && Kx(n, p) && (h += E, S += w);
    var H = p.parentNode;
    p = H && H.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? H.host : H;
  } while (
    // portaled content
    !g && p !== document.body || // self content
    g && (o.contains(p) || o === p)
  );
  return (b && Math.abs(h) < 1 || !b && Math.abs(S) < 1) && (y = !0), y;
}, Xu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, E0 = function(n) {
  return [n.deltaX, n.deltaY];
}, T0 = function(n) {
  return n && "current" in n ? n.current : n;
}, BT = function(n, o) {
  return n[0] === o[0] && n[1] === o[1];
}, IT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, kT = 0, Kl = [];
function GT(n) {
  var o = v.useRef([]), r = v.useRef([0, 0]), a = v.useRef(), u = v.useState(kT++)[0], f = v.useState(qx)[0], d = v.useRef(n);
  v.useEffect(function() {
    d.current = n;
  }, [n]), v.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var R = fT([n.lockRef.current], (n.shards || []).map(T0), !0).filter(Boolean);
      return R.forEach(function(T) {
        return T.classList.add("allow-interactivity-".concat(u));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(u)), R.forEach(function(T) {
          return T.classList.remove("allow-interactivity-".concat(u));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = v.useCallback(function(R, T) {
    if ("touches" in R && R.touches.length === 2 || R.type === "wheel" && R.ctrlKey)
      return !d.current.allowPinchZoom;
    var E = Xu(R), H = r.current, z = "deltaX" in R ? R.deltaX : H[0] - E[0], P = "deltaY" in R ? R.deltaY : H[1] - E[1], A, V = R.target, $ = Math.abs(z) > Math.abs(P) ? "h" : "v";
    if ("touches" in R && $ === "h" && V.type === "range")
      return !1;
    var K = window.getSelection(), N = K && K.anchorNode, G = N ? N === V || N.contains(V) : !1;
    if (G)
      return !1;
    var F = w0($, V);
    if (!F)
      return !0;
    if (F ? A = $ : (A = $ === "v" ? "h" : "v", F = w0($, V)), !F)
      return !1;
    if (!a.current && "changedTouches" in R && (z || P) && (a.current = A), !A)
      return !0;
    var Z = a.current || A;
    return VT(Z, T, R, Z === "h" ? z : P);
  }, []), g = v.useCallback(function(R) {
    var T = R;
    if (!(!Kl.length || Kl[Kl.length - 1] !== f)) {
      var E = "deltaY" in T ? E0(T) : Xu(T), H = o.current.filter(function(A) {
        return A.name === T.type && (A.target === T.target || T.target === A.shadowParent) && BT(A.delta, E);
      })[0];
      if (H && H.should) {
        T.cancelable && T.preventDefault();
        return;
      }
      if (!H) {
        var z = (d.current.shards || []).map(T0).filter(Boolean).filter(function(A) {
          return A.contains(T.target);
        }), P = z.length > 0 ? p(T, z[0]) : !d.current.noIsolation;
        P && T.cancelable && T.preventDefault();
      }
    }
  }, []), y = v.useCallback(function(R, T, E, H) {
    var z = { name: R, delta: T, target: E, should: H, shadowParent: qT(E) };
    o.current.push(z), setTimeout(function() {
      o.current = o.current.filter(function(P) {
        return P !== z;
      });
    }, 1);
  }, []), b = v.useCallback(function(R) {
    r.current = Xu(R), a.current = void 0;
  }, []), h = v.useCallback(function(R) {
    y(R.type, E0(R), R.target, p(R, n.lockRef.current));
  }, []), S = v.useCallback(function(R) {
    y(R.type, Xu(R), R.target, p(R, n.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Kl.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", g, Fl), document.addEventListener("touchmove", g, Fl), document.addEventListener("touchstart", b, Fl), function() {
      Kl = Kl.filter(function(R) {
        return R !== f;
      }), document.removeEventListener("wheel", g, Fl), document.removeEventListener("touchmove", g, Fl), document.removeEventListener("touchstart", b, Fl);
    };
  }, []);
  var _ = n.removeScrollBar, w = n.inert;
  return v.createElement(
    v.Fragment,
    null,
    w ? v.createElement(f, { styles: IT(u) }) : null,
    _ ? v.createElement(zT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function qT(n) {
  for (var o = null; n !== null; )
    n instanceof ShadowRoot && (o = n.host, n = n.host), n = n.parentNode;
  return o;
}
const FT = ST(Gx, GT);
var wc = v.forwardRef(function(n, o) {
  return v.createElement(Rc, qn({}, n, { ref: o, sideCar: FT }));
});
wc.classNames = Rc.classNames;
var KT = function(n) {
  if (typeof document > "u")
    return null;
  var o = Array.isArray(n) ? n[0] : n;
  return o.ownerDocument.body;
}, Yl = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Qu = {}, Fd = 0, Xx = function(n) {
  return n && (n.host || Xx(n.parentNode));
}, YT = function(n, o) {
  return o.map(function(r) {
    if (n.contains(r))
      return r;
    var a = Xx(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, XT = function(n, o, r, a) {
  var u = YT(o, Array.isArray(n) ? n : [n]);
  Qu[r] || (Qu[r] = /* @__PURE__ */ new WeakMap());
  var f = Qu[r], d = [], p = /* @__PURE__ */ new Set(), g = new Set(u), y = function(h) {
    !h || p.has(h) || (p.add(h), y(h.parentNode));
  };
  u.forEach(y);
  var b = function(h) {
    !h || g.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (p.has(S))
        b(S);
      else
        try {
          var _ = S.getAttribute(a), w = _ !== null && _ !== "false", R = (Yl.get(S) || 0) + 1, T = (f.get(S) || 0) + 1;
          Yl.set(S, R), f.set(S, T), d.push(S), R === 1 && w && Zu.set(S, !0), T === 1 && S.setAttribute(r, "true"), w || S.setAttribute(a, "true");
        } catch (E) {
          console.error("aria-hidden: cannot operate on ", S, E);
        }
    });
  };
  return b(o), p.clear(), Fd++, function() {
    d.forEach(function(h) {
      var S = Yl.get(h) - 1, _ = f.get(h) - 1;
      Yl.set(h, S), f.set(h, _), S || (Zu.has(h) || h.removeAttribute(a), Zu.delete(h)), _ || h.removeAttribute(r);
    }), Fd--, Fd || (Yl = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Qu = {});
  };
}, ZT = function(n, o, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), u = KT(n);
  return u ? (a.push.apply(a, Array.from(u.querySelectorAll("[aria-live], script"))), XT(a, u, r, "aria-hidden")) : function() {
    return null;
  };
}, Gp = "Dialog", [Zx, Qx] = Nx(Gp), [QT, Mn] = Zx(Gp), Jx = (n) => {
  const {
    __scopeDialog: o,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), g = v.useRef(null), [y = !1, b] = jE({
    prop: a,
    defaultProp: u,
    onChange: f
  });
  return /* @__PURE__ */ x.jsx(
    QT,
    {
      scope: o,
      triggerRef: p,
      contentRef: g,
      contentId: $d(),
      titleId: $d(),
      descriptionId: $d(),
      open: y,
      onOpenChange: b,
      onOpenToggle: v.useCallback(() => b((h) => !h), [b]),
      modal: d,
      children: r
    }
  );
};
Jx.displayName = Gp;
var Wx = "DialogTrigger", eS = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Mn(Wx, r), f = Mi(o, u.triggerRef);
    return /* @__PURE__ */ x.jsx(
      Ai.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": u.open,
        "aria-controls": u.contentId,
        "data-state": Kp(u.open),
        ...a,
        ref: f,
        onClick: Ri(n.onClick, u.onOpenToggle)
      }
    );
  }
);
eS.displayName = Wx;
var qp = "DialogPortal", [JT, tS] = Zx(qp, {
  forceMount: void 0
}), nS = (n) => {
  const { __scopeDialog: o, forceMount: r, children: a, container: u } = n, f = Mn(qp, o);
  return /* @__PURE__ */ x.jsx(JT, { scope: o, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ x.jsx(_c, { present: r || f.open, children: /* @__PURE__ */ x.jsx(Bx, { asChild: !0, container: u, children: d }) })) });
};
nS.displayName = qp;
var gc = "DialogOverlay", iS = v.forwardRef(
  (n, o) => {
    const r = tS(gc, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Mn(gc, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ x.jsx(_c, { present: a || f.open, children: /* @__PURE__ */ x.jsx(eO, { ...u, ref: o }) }) : null;
  }
);
iS.displayName = gc;
var WT = /* @__PURE__ */ jx("DialogOverlay.RemoveScroll"), eO = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Mn(gc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ x.jsx(wc, { as: WT, allowPinchZoom: !0, shards: [u.contentRef], children: /* @__PURE__ */ x.jsx(
        Ai.div,
        {
          "data-state": Kp(u.open),
          ...a,
          ref: o,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), Qo = "DialogContent", oS = v.forwardRef(
  (n, o) => {
    const r = tS(Qo, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Mn(Qo, n.__scopeDialog);
    return /* @__PURE__ */ x.jsx(_c, { present: a || f.open, children: f.modal ? /* @__PURE__ */ x.jsx(tO, { ...u, ref: o }) : /* @__PURE__ */ x.jsx(nO, { ...u, ref: o }) });
  }
);
oS.displayName = Qo;
var tO = v.forwardRef(
  (n, o) => {
    const r = Mn(Qo, n.__scopeDialog), a = v.useRef(null), u = Mi(o, r.contentRef, a);
    return v.useEffect(() => {
      const f = a.current;
      if (f) return ZT(f);
    }, []), /* @__PURE__ */ x.jsx(
      lS,
      {
        ...n,
        ref: u,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: Ri(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: Ri(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && f.preventDefault();
        }),
        onFocusOutside: Ri(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), nO = v.forwardRef(
  (n, o) => {
    const r = Mn(Qo, n.__scopeDialog), a = v.useRef(!1), u = v.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      lS,
      {
        ...n,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, p;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (a.current || (p = r.triggerRef.current) == null || p.focus(), f.preventDefault()), a.current = !1, u.current = !1;
        },
        onInteractOutside: (f) => {
          var g, y;
          (g = n.onInteractOutside) == null || g.call(n, f), f.defaultPrevented || (a.current = !0, f.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const d = f.target;
          ((y = r.triggerRef.current) == null ? void 0 : y.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && u.current && f.preventDefault();
        }
      }
    );
  }
), lS = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: u, onCloseAutoFocus: f, ...d } = n, p = Mn(Qo, r), g = v.useRef(null), y = Mi(o, g);
    return sT(), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        $x,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: u,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ x.jsx(
            Ux,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Kp(p.open),
              ...d,
              ref: y,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx(oO, { titleId: p.titleId }),
        /* @__PURE__ */ x.jsx(rO, { contentRef: g, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Fp = "DialogTitle", rS = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Mn(Fp, r);
    return /* @__PURE__ */ x.jsx(Ai.h2, { id: u.titleId, ...a, ref: o });
  }
);
rS.displayName = Fp;
var aS = "DialogDescription", uS = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Mn(aS, r);
    return /* @__PURE__ */ x.jsx(Ai.p, { id: u.descriptionId, ...a, ref: o });
  }
);
uS.displayName = aS;
var cS = "DialogClose", sS = v.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Mn(cS, r);
    return /* @__PURE__ */ x.jsx(
      Ai.button,
      {
        type: "button",
        ...a,
        ref: o,
        onClick: Ri(n.onClick, () => u.onOpenChange(!1))
      }
    );
  }
);
sS.displayName = cS;
function Kp(n) {
  return n ? "open" : "closed";
}
var fS = "DialogTitleWarning", [iO, dS] = ME(fS, {
  contentName: Qo,
  titleName: Fp,
  docsSlug: "dialog"
}), oO = ({ titleId: n }) => {
  const o = dS(fS), r = `\`${o.contentName}\` requires a \`${o.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${o.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${o.docsSlug}`;
  return v.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, lO = "DialogDescriptionWarning", rO = ({ contentRef: n, descriptionId: o }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${dS(lO).contentName}}.`;
  return v.useEffect(() => {
    var f;
    const u = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    o && u && (document.getElementById(o) || console.warn(a));
  }, [a, n, o]), null;
}, aO = Jx, uO = eS, cO = nS, sO = iS, fO = oS, dO = rS, pO = uS, pS = sS, gS = "AlertDialog", [gO] = Nx(gS, [
  Qx
]), Ni = Qx(), mS = (n) => {
  const { __scopeAlertDialog: o, ...r } = n, a = Ni(o);
  return /* @__PURE__ */ x.jsx(aO, { ...a, ...r, modal: !0 });
};
mS.displayName = gS;
var mO = "AlertDialogTrigger", vO = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Ni(r);
    return /* @__PURE__ */ x.jsx(uO, { ...u, ...a, ref: o });
  }
);
vO.displayName = mO;
var hO = "AlertDialogPortal", vS = (n) => {
  const { __scopeAlertDialog: o, ...r } = n, a = Ni(o);
  return /* @__PURE__ */ x.jsx(cO, { ...a, ...r });
};
vS.displayName = hO;
var yO = "AlertDialogOverlay", hS = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Ni(r);
    return /* @__PURE__ */ x.jsx(sO, { ...u, ...a, ref: o });
  }
);
hS.displayName = yO;
var Ql = "AlertDialogContent", [xO, SO] = gO(Ql), bO = /* @__PURE__ */ LE("AlertDialogContent"), yS = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, children: a, ...u } = n, f = Ni(r), d = v.useRef(null), p = Mi(o, d), g = v.useRef(null);
    return /* @__PURE__ */ x.jsx(
      iO,
      {
        contentName: Ql,
        titleName: xS,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ x.jsx(xO, { scope: r, cancelRef: g, children: /* @__PURE__ */ x.jsxs(
          fO,
          {
            role: "alertdialog",
            ...f,
            ...u,
            ref: p,
            onOpenAutoFocus: Ri(u.onOpenAutoFocus, (y) => {
              var b;
              y.preventDefault(), (b = g.current) == null || b.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ x.jsx(bO, { children: a }),
              /* @__PURE__ */ x.jsx(RO, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
yS.displayName = Ql;
var xS = "AlertDialogTitle", SS = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Ni(r);
    return /* @__PURE__ */ x.jsx(dO, { ...u, ...a, ref: o });
  }
);
SS.displayName = xS;
var bS = "AlertDialogDescription", CS = v.forwardRef((n, o) => {
  const { __scopeAlertDialog: r, ...a } = n, u = Ni(r);
  return /* @__PURE__ */ x.jsx(pO, { ...u, ...a, ref: o });
});
CS.displayName = bS;
var CO = "AlertDialogAction", _O = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Ni(r);
    return /* @__PURE__ */ x.jsx(pS, { ...u, ...a, ref: o });
  }
);
_O.displayName = CO;
var _S = "AlertDialogCancel", RS = v.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: u } = SO(_S, r), f = Ni(r), d = Mi(o, u);
    return /* @__PURE__ */ x.jsx(pS, { ...f, ...a, ref: d });
  }
);
RS.displayName = _S;
var RO = ({ contentRef: n }) => {
  const o = `\`${Ql}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Ql}\` by passing a \`${bS}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Ql}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return v.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(o);
  }, [o, n]), null;
}, wO = mS, EO = vS, TO = hS, OO = yS, DO = RS, MO = SS, AO = CS, wS = !!(typeof window < "u" && window.document && window.document.createElement), NO = Object.defineProperty, ir = (n, o) => NO(n, "name", { value: o, configurable: !0 });
function et(n, o, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ ir(function(u) {
    if (n == null || n(u), r === !1 || !u || !u.defaultPrevented)
      return o == null ? void 0 : o(u);
  }, "handleEvent");
}
ir(et, "composeEventHandlers");
function zO(n) {
  var o;
  if (!wS)
    throw new Error("Cannot access window outside of the DOM");
  return ((o = n == null ? void 0 : n.ownerDocument) == null ? void 0 : o.defaultView) ?? window;
}
ir(zO, "getOwnerWindow");
function fp(n) {
  if (!wS)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
ir(fp, "getOwnerDocument");
function ES(n, o = !1) {
  const { activeElement: r } = fp(n);
  if (!(r != null && r.nodeName))
    return null;
  if (TS(r) && r.contentDocument)
    return ES(r.contentDocument.body, o);
  if (o) {
    const a = r.getAttribute("aria-activedescendant");
    if (a) {
      const u = fp(r).getElementById(a);
      if (u)
        return u;
    }
  }
  return r;
}
ir(ES, "getActiveElement");
function TS(n) {
  return n.tagName === "IFRAME";
}
ir(TS, "isFrame");
var jO = Object.defineProperty, Yp = (n, o) => jO(n, "name", { value: o, configurable: !0 });
function dp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Yp(dp, "setRef");
function OS(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = dp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : dp(n[u], null);
        }
      };
  };
}
Yp(OS, "composeRefs");
function Ec(...n) {
  return v.useCallback(OS(...n), n);
}
Yp(Ec, "useComposedRefs");
var PO = Object.defineProperty, vn = (n, o) => PO(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function HO(n, o) {
  const r = v.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ vn((f) => {
    const { children: d, ...p } = f, g = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = v.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return vn(u, "useContext"), [a, u];
}
vn(HO, "createContext");
// @__NO_SIDE_EFFECTS__
function DS(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ vn((h) => {
      var E;
      const { scope: S, children: _, ...w } = h, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(h, S, _ = {}) {
      var E;
      const { optional: w = !1 } = _, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return vn(b, "useContext"), [y, b];
  }
  vn(a, "createContext");
  const u = /* @__PURE__ */ vn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ vn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, MS(u, ...o)];
}
vn(DS, "createContextScope");
function MS(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ vn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ vn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: y }) => {
        const h = g(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
vn(MS, "composeContextScopes");
var it = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, UO = Object.defineProperty, LO = (n, o) => UO(n, "name", { value: o, configurable: !0 }), $O = Bt[" useId ".trim().toString()] || (() => {
}), VO = 0;
function er(n) {
  const [o, r] = v.useState($O());
  return it(() => {
    n || r((a) => a ?? String(VO++));
  }, [n]), n || (o ? `radix-${o}` : "");
}
LO(er, "useId");
var BO = Object.defineProperty, IO = (n, o) => BO(n, "name", { value: o, configurable: !0 }), O0 = Bt[" useEffectEvent ".trim().toString()], D0 = Bt[" useInsertionEffect ".trim().toString()];
function AS(n) {
  if (typeof O0 == "function")
    return O0(n);
  const o = v.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof D0 == "function" ? D0(() => {
    o.current = n;
  }) : it(() => {
    o.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }), []);
}
IO(AS, "useEffectEvent");
var kO = Object.defineProperty, pa = (n, o) => kO(n, "name", { value: o, configurable: !0 }), GO = Bt[" useInsertionEffect ".trim().toString()] || it;
function mc({
  prop: n,
  defaultProp: o,
  onChange: r = /* @__PURE__ */ pa(() => {
  }, "onChange"),
  caller: a
}) {
  const [u, f, d] = NS({
    defaultProp: o,
    onChange: r
  }), p = n !== void 0, g = p ? n : u, y = v.useCallback(
    (b) => {
      var h;
      if (p) {
        const S = zS(b) ? b(n) : b;
        S !== n && ((h = d.current) == null || h.call(d, S));
      } else
        f(b);
    },
    [p, n, f, d]
  );
  return [g, y];
}
pa(mc, "useControllableState");
function NS({
  defaultProp: n,
  onChange: o
}) {
  const [r, a] = v.useState(n), u = v.useRef(r), f = v.useRef(o);
  return GO(() => {
    f.current = o;
  }, [o]), v.useEffect(() => {
    var d;
    u.current !== r && ((d = f.current) == null || d.call(f, r), u.current = r);
  }, [r, u]), [r, a, f];
}
pa(NS, "useUncontrolledState");
function zS(n) {
  return typeof n == "function";
}
pa(zS, "isFunction");
var M0 = Symbol("RADIX:SYNC_STATE");
function qO(n, o, r, a) {
  const { prop: u, defaultProp: f, onChange: d, caller: p } = o, g = u !== void 0, y = AS(d), b = [{ ...r, state: f }];
  a && b.push(a);
  const [h, S] = v.useReducer(
    (T, E) => {
      if (E.type === M0)
        return { ...T, state: E.state };
      const H = n(T, E);
      return g && !Object.is(H.state, T.state) && y(H.state), H;
    },
    ...b
  ), _ = h.state, w = v.useRef(_);
  v.useEffect(() => {
    w.current !== _ && (w.current = _, g || y(_));
  }, [_, w, g]);
  const R = v.useMemo(() => u !== void 0 ? { ...h, state: u } : h, [h, u]);
  return v.useEffect(() => {
    g && !Object.is(u, h.state) && S({ type: M0, state: u });
  }, [u, h.state, g]), [R, S];
}
pa(qO, "useControllableStateReducer");
var FO = Object.defineProperty, Xp = (n, o) => FO(n, "name", { value: o, configurable: !0 });
function pp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Xp(pp, "setRef");
function jS(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = pp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : pp(n[u], null);
        }
      };
  };
}
Xp(jS, "composeRefs");
function Zp(...n) {
  return v.useCallback(jS(...n), n);
}
Xp(Zp, "useComposedRefs");
var KO = Object.defineProperty, PS = (n, o) => KO(n, "name", { value: o, configurable: !0 });
function YO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
PS(YO, "isFunction");
function HS(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
PS(HS, "isPromiseLike");
var XO = Object.defineProperty, US = (n, o) => XO(n, "name", { value: o, configurable: !0 }), A0 = Bt[" use ".trim().toString()], ZO = Symbol.for("react.lazy");
function zi(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === ZO && "_payload" in n && HS(n._payload);
}
US(zi, "isLazyComponent");
function bo(n) {
  let o = n;
  for (; zi(o) && typeof A0 == "function"; )
    o = A0(o._payload);
  return o;
}
US(bo, "useUnwrappedLazy");
var QO = Object.defineProperty, Zn = (n, o) => QO(n, "name", { value: o, configurable: !0 }), N0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function LS(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (IS(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof N0 == "function"; )
          R = N0(R._payload);
        d = WO(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? BS(d) : void 0, b = Zp(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? tD(n) : eD(n)
        );
      return u;
    }
    const h = VS(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Zn(LS, "createSlot");
var $S = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function JO(n) {
  const o = /* @__PURE__ */ Zn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = $S, o;
}
Zn(JO, "createSlottable");
var WO = /* @__PURE__ */ Zn((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function VS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = kS(f, u));
  }
  return { ...n, ...r };
}
Zn(VS, "mergeProps");
function BS(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Zn(BS, "getElementRef");
function IS(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === $S;
}
Zn(IS, "isSlottable");
function kS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Zn(kS, "concatAriaDescribedby");
var eD = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), tD = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), nD = Object.defineProperty, iD = (n, o) => nD(n, "name", { value: o, configurable: !0 }), oD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], lD = oD.reduce((n, o) => {
  const r = /* @__PURE__ */ LS(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function GS(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
iD(GS, "dispatchDiscreteCustomEvent");
var rD = Object.defineProperty, aD = (n, o) => rD(n, "name", { value: o, configurable: !0 }), z0 = Bt[" useInsertionEffect ".trim().toString()];
function Kn(n) {
  const o = v.useRef(n);
  return typeof z0 == "function" ? z0(() => {
    o.current = n;
  }) : it(() => {
    o.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }), []);
}
aD(Kn, "useCallbackRef");
var uD = Object.defineProperty, st = (n, o) => uD(n, "name", { value: o, configurable: !0 }), gp = "dismissableLayer.update", cD = "dismissableLayer.pointerDownOutside", sD = "dismissableLayer.focusOutside", j0, qS = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), FS = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(o, r) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: g,
      onDismiss: y,
      ...b
    } = o, h = v.useContext(qS), [S, _] = v.useState(null), w = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, R] = v.useState({}), T = Zp(r, _), E = Array.from(h.layers), [H] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), z = H ? E.indexOf(H) : -1, P = S ? E.indexOf(S) : -1, A = h.layersWithOutsidePointerEventsDisabled.size > 0 || a, V = P >= z, $ = v.useRef(!1), K = YS(
      (Z) => {
        d == null || d(Z), g == null || g(Z), Z.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: $,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: v.useCallback(
          (Z) => {
            if (!(Z instanceof Node))
              return !1;
            const ce = [...h.branches].some(
              (se) => se.contains(Z)
            );
            return V && !ce;
          },
          [h.branches, V]
        )
      }
    ), N = XS((Z) => {
      if (u && $.current)
        return;
      const ce = Z.target;
      [...h.branches].some((pe) => pe.contains(ce)) || (p == null || p(Z), g == null || g(Z), Z.defaultPrevented || y == null || y());
    }, w), G = S ? P === E.length - 1 : !1, F = Kn((Z) => {
      Z.key === "Escape" && (Z.isComposing || Z.keyCode === 229 || (f == null || f(Z), !Z.defaultPrevented && y && (Z.preventDefault(), y())));
    });
    return v.useEffect(() => {
      if (G)
        return w.addEventListener("keydown", F, { capture: !0 }), () => w.removeEventListener("keydown", F, { capture: !0 });
    }, [w, G, F]), v.useEffect(() => {
      if (S)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (j0 = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), mp(), () => {
          a && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = j0));
        };
    }, [S, w, a, h]), v.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), mp());
    }, [S, h]), v.useEffect(() => {
      const Z = /* @__PURE__ */ st(() => R({}), "handleUpdate");
      return document.addEventListener(gp, Z), () => document.removeEventListener(gp, Z);
    }, []), /* @__PURE__ */ x.jsx(
      lD.div,
      {
        ...b,
        ref: T,
        style: {
          pointerEvents: A ? V ? "auto" : "none" : void 0,
          ...o.style
        },
        onFocusCapture: et(o.onFocusCapture, N.onFocusCapture),
        onBlurCapture: et(o.onBlurCapture, N.onBlurCapture),
        onPointerDownCapture: et(
          o.onPointerDownCapture,
          K.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), P0 = /* @__PURE__ */ st(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function KS() {
  const n = v.useContext(qS), [o, r] = v.useState(null);
  return v.useEffect(() => {
    if (o)
      return n.dismissableSurfaces.add(o), o.addEventListener("click", P0), () => {
        n.dismissableSurfaces.delete(o), o.removeEventListener("click", P0);
      };
  }, [o, n.dismissableSurfaces]), r;
}
st(KS, "useDismissableLayerSurface");
var fD = /* @__PURE__ */ st(() => !0, "IS_TRUE");
function YS(n, o) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = fD
  } = o, p = Kn(n), g = v.useRef(!1), y = v.useRef(!1), b = v.useRef(/* @__PURE__ */ new Map()), h = v.useRef((S) => {
  });
  return v.useEffect(() => {
    let S = !0;
    const _ = /* @__PURE__ */ new Set();
    function w() {
      y.current = !1, u.current = !1, b.current.clear();
    }
    st(w, "resetOutsideInteraction");
    function R() {
      return Array.from(b.current.values()).some(Boolean);
    }
    st(R, "isOutsideInteractionIntercepted");
    function T(A) {
      if (!y.current)
        return;
      const V = A.target;
      if (V instanceof Node && [...f].some((K) => K.contains(V)) || b.current.set(A.type, !0), A.type === "click") {
        const K = window.setTimeout(() => {
          _.delete(K), y.current && h.current(A);
        }, 0);
        _.add(K);
      }
    }
    st(T, "handleInteractionCapture");
    function E(A) {
      y.current && b.current.set(A.type, !1);
    }
    st(E, "handleInteractionBubble");
    const H = /* @__PURE__ */ st((A) => {
      if (A.target && !g.current) {
        let V = function() {
          r.removeEventListener("click", h.current);
          const K = R();
          w(), K || Qp(
            cD,
            p,
            $,
            { discrete: !0 }
          );
        };
        if (st(V, "handleAndDispatchPointerDownOutsideEvent"), !d(A.target)) {
          r.removeEventListener("click", h.current), w(), g.current = !1;
          return;
        }
        const $ = { originalEvent: A };
        y.current = !0, u.current = a && A.button === 0, b.current.clear(), !a || A.button !== 0 ? V() : (r.removeEventListener("click", h.current), h.current = (K) => {
          if (K.isTrusted) {
            V();
            return;
          }
          queueMicrotask(() => {
            S && y.current && V();
          });
        }, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), w();
      g.current = !1;
    }, "handlePointerDown"), z = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const A of z)
      r.addEventListener(A, T, !0), r.addEventListener(A, E);
    const P = window.setTimeout(() => {
      _.delete(P), r.addEventListener("pointerdown", H);
    }, 0);
    return _.add(P), () => {
      S = !1, w();
      for (const A of _)
        window.clearTimeout(A);
      r.removeEventListener("pointerdown", H), r.removeEventListener("click", h.current);
      for (const A of z)
        r.removeEventListener(A, T, !0), r.removeEventListener(A, E);
    };
  }, [
    r,
    p,
    a,
    u,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ st(() => g.current = !0, "onPointerDownCapture")
  };
}
st(YS, "usePointerDownOutside");
function XS(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = Kn(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const u = /* @__PURE__ */ st((f) => {
      f.target && !a.current && Qp(sD, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return o.addEventListener("focusin", u), () => o.removeEventListener("focusin", u);
  }, [o, r]), {
    onFocusCapture: /* @__PURE__ */ st(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ st(() => a.current = !1, "onBlurCapture")
  };
}
st(XS, "useFocusOutside");
function mp() {
  const n = new CustomEvent(gp);
  document.dispatchEvent(n);
}
st(mp, "dispatchUpdate");
function Qp(n, o, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  o && u.addEventListener(n, o, { once: !0 }), a ? GS(u, f) : u.dispatchEvent(f);
}
st(Qp, "handleAndDispatchCustomEvent");
var dD = Object.defineProperty, Jp = (n, o) => dD(n, "name", { value: o, configurable: !0 });
function vp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Jp(vp, "setRef");
function ZS(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = vp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : vp(n[u], null);
        }
      };
  };
}
Jp(ZS, "composeRefs");
function Wp(...n) {
  return v.useCallback(ZS(...n), n);
}
Jp(Wp, "useComposedRefs");
var pD = Object.defineProperty, Qn = (n, o) => pD(n, "name", { value: o, configurable: !0 }), H0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function QS(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (tb(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof H0 == "function"; )
          R = H0(R._payload);
        d = mD(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? eb(d) : void 0, b = Wp(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? hD(n) : vD(n)
        );
      return u;
    }
    const h = WS(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Qn(QS, "createSlot");
var JS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function gD(n) {
  const o = /* @__PURE__ */ Qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = JS, o;
}
Qn(gD, "createSlottable");
var mD = /* @__PURE__ */ Qn((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function WS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = nb(f, u));
  }
  return { ...n, ...r };
}
Qn(WS, "mergeProps");
function eb(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Qn(eb, "getElementRef");
function tb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === JS;
}
Qn(tb, "isSlottable");
function nb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Qn(nb, "concatAriaDescribedby");
var vD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), hD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), yD = Object.defineProperty, xD = (n, o) => yD(n, "name", { value: o, configurable: !0 }), SD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], bD = SD.reduce((n, o) => {
  const r = /* @__PURE__ */ QS(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function CD(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
xD(CD, "dispatchDiscreteCustomEvent");
var _D = Object.defineProperty, ut = (n, o) => _D(n, "name", { value: o, configurable: !0 }), Kd = "focusScope.autoFocusOnMount", Yd = "focusScope.autoFocusOnUnmount", U0 = { bubbles: !1, cancelable: !0 }, ib = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ut(function(o, r) {
    const {
      loop: a = !1,
      trapped: u = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...g
    } = o, [y, b] = v.useState(null), h = Kn(d), S = Kn(p), _ = v.useRef(null), w = Wp(r, b), R = v.useRef(f);
    v.useEffect(() => {
      R.current = f;
    });
    const T = v.useCallback(
      (z) => {
        if (!z)
          return !1;
        if (y != null && y.contains(z))
          return !0;
        const P = R.current;
        return P ? P.some((A) => A.contains(z)) : !1;
      },
      [y]
    ), E = v.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    v.useEffect(() => {
      if (!u)
        return;
      function z($) {
        if (E.paused || !y)
          return;
        const K = $.target;
        T(K) ? _.current = K : _i(_.current, { select: !0 });
      }
      ut(z, "handleFocusIn");
      function P($) {
        if (E.paused || !y)
          return;
        const K = $.relatedTarget;
        K !== null && (T(K) || _i(_.current, { select: !0 }));
      }
      ut(P, "handleFocusOut");
      function A($) {
        if (document.activeElement === document.body && !T(_.current)) {
          for (const N of $)
            if (N.removedNodes.length > 0) {
              _i(y);
              return;
            }
        }
      }
      ut(A, "handleMutations"), document.addEventListener("focusin", z), document.addEventListener("focusout", P);
      const V = new MutationObserver(A);
      return y && V.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", z), document.removeEventListener("focusout", P), V.disconnect();
      };
    }, [u, y, E.paused, T]), v.useEffect(() => {
      if (y) {
        L0.add(E);
        const z = document.activeElement;
        if (!y.contains(z)) {
          const A = new CustomEvent(Kd, U0);
          y.addEventListener(Kd, h), y.dispatchEvent(A), A.defaultPrevented || (ab(db(eg(y)), { select: !0 }), document.activeElement === z && _i(y));
        }
        return () => {
          y.removeEventListener(Kd, h);
          const A = y.ownerDocument, V = CustomEvent;
          setTimeout(() => {
            const $ = new V(Yd, U0);
            y.addEventListener(Yd, S), y.dispatchEvent($), $.defaultPrevented || _i(z ?? A.body, { select: !0 }), y.removeEventListener(Yd, S), L0.remove(E);
          }, 0);
        };
      }
    }, [y, h, S, E]);
    const H = v.useCallback(
      (z) => {
        if (!a && !u || E.paused || z.nativeEvent.isComposing || z.keyCode === 229)
          return;
        const P = z.key === "Tab" && !z.altKey && !z.ctrlKey && !z.metaKey, A = document.activeElement;
        if (P && A) {
          const V = z.currentTarget, [$, K] = ub(V);
          $ && K ? !z.shiftKey && A === K ? (z.preventDefault(), a && _i($, { select: !0 })) : z.shiftKey && A === $ && (z.preventDefault(), a && _i(K, { select: !0 })) : A === V && z.preventDefault();
        }
      },
      [a, u, E.paused]
    );
    return /* @__PURE__ */ x.jsx(bD.div, { tabIndex: -1, ...g, ref: w, onKeyDown: H });
  }, "FocusScope")
), ob = v.createContext(null);
function lb({ registry: n, children: o }) {
  return n ? /* @__PURE__ */ x.jsx(ob.Provider, { value: n, children: o }) : o;
}
ut(lb, "FocusScopeBranchProvider");
function rb() {
  const [n, o] = v.useState([]), r = v.useMemo(
    () => ({
      add: /* @__PURE__ */ ut((a) => o((u) => u.includes(a) ? u : [...u, a]), "add"),
      remove: /* @__PURE__ */ ut((a) => o((u) => u.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ut(rb, "useFocusScopeBranchRegistry");
function RD(n) {
  const o = v.useContext(ob);
  v.useEffect(() => {
    if (!(!n || !o))
      return o.add(n), () => o.remove(n);
  }, [n, o]);
}
ut(RD, "useFocusScopeBranch");
function ab(n, { select: o = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (_i(a, { select: o }), document.activeElement !== r) return;
}
ut(ab, "focusFirst");
function ub(n) {
  const o = eg(n), r = hp(o, n), a = hp(o.reverse(), n);
  return [r, a];
}
ut(ub, "getTabbableEdges");
function eg(n) {
  const o = [], a = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ut((u) => {
      const f = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || f ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; a.nextNode(); )
    o.push(a.currentNode);
  return o;
}
ut(eg, "getTabbableCandidates");
function hp(n, o) {
  const r = typeof o.checkVisibility == "function" && o.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : cb(a, { upTo: o })))
      return a;
}
ut(hp, "findVisible");
function cb(n, { upTo: o }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (o !== void 0 && n === o) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ut(cb, "isHidden");
function sb(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ut(sb, "isSelectableInput");
function _i(n, { select: o = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && sb(n) && o && n.select();
  }
}
ut(_i, "focus");
var L0 = fb();
function fb() {
  let n = [];
  return {
    add(o) {
      const r = n[0];
      o !== r && (r == null || r.pause()), n = yp(n, o), n.unshift(o);
    },
    remove(o) {
      var r;
      n = yp(n, o), (r = n[0]) == null || r.resume();
    }
  };
}
ut(fb, "createFocusScopesStack");
function yp(n, o) {
  const r = [...n], a = r.indexOf(o);
  return a !== -1 && r.splice(a, 1), r;
}
ut(yp, "arrayRemove");
function db(n) {
  return n.filter((o) => o.tagName !== "A");
}
ut(db, "removeLinks");
var wD = Object.defineProperty, tg = (n, o) => wD(n, "name", { value: o, configurable: !0 });
function xp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
tg(xp, "setRef");
function pb(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = xp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : xp(n[u], null);
        }
      };
  };
}
tg(pb, "composeRefs");
function gb(...n) {
  return v.useCallback(pb(...n), n);
}
tg(gb, "useComposedRefs");
var ED = Object.defineProperty, Jn = (n, o) => ED(n, "name", { value: o, configurable: !0 }), $0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function mb(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (xb(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof $0 == "function"; )
          R = $0(R._payload);
        d = OD(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? yb(d) : void 0, b = gb(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? MD(n) : DD(n)
        );
      return u;
    }
    const h = hb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Jn(mb, "createSlot");
var vb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function TD(n) {
  const o = /* @__PURE__ */ Jn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = vb, o;
}
Jn(TD, "createSlottable");
var OD = /* @__PURE__ */ Jn((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function hb(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Sb(f, u));
  }
  return { ...n, ...r };
}
Jn(hb, "mergeProps");
function yb(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Jn(yb, "getElementRef");
function xb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === vb;
}
Jn(xb, "isSlottable");
function Sb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Jn(Sb, "concatAriaDescribedby");
var DD = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), MD = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), AD = Object.defineProperty, ND = (n, o) => AD(n, "name", { value: o, configurable: !0 }), zD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], jD = zD.reduce((n, o) => {
  const r = /* @__PURE__ */ mb(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function PD(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
ND(PD, "dispatchDiscreteCustomEvent");
var HD = Object.defineProperty, UD = (n, o) => HD(n, "name", { value: o, configurable: !0 }), bb = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ UD(function(o, r) {
    var g;
    const { container: a, ...u } = o, [f, d] = v.useState(!1);
    it(() => d(!0), []);
    const p = a || f && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
    return p ? on.createPortal(/* @__PURE__ */ x.jsx(jD.div, { ...u, ref: r }), p) : null;
  }, "Portal")
), LD = Object.defineProperty, Ti = (n, o) => LD(n, "name", { value: o, configurable: !0 });
function Cb(n, o) {
  return v.useReducer((r, a) => o[r][a] ?? r, n);
}
Ti(Cb, "useStateMachine");
var Tc = /* @__PURE__ */ Ti((n) => {
  const { present: o, children: r } = n, a = _b(o), u = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = Rb(a.ref, wb(u));
  return typeof r == "function" || a.isPresent ? v.cloneElement(u, { ref: f }) : null;
}, "Presence");
function _b(n) {
  const [o, r] = v.useState(), a = v.useRef(null), u = v.useRef(n), f = v.useRef("none"), d = v.useRef(void 0), p = n ? "mounted" : "unmounted", [g, y] = Cb(p, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return v.useEffect(() => {
    g === "mounted" ? (f.current = d.current ?? Xl(a.current), d.current = void 0) : f.current = "none";
  }, [g]), it(() => {
    const b = a.current, h = u.current;
    if (h !== n) {
      const _ = f.current, w = Xl(b);
      n ? (d.current = w, y("MOUNT")) : w === "none" || (b == null ? void 0 : b.display) === "none" ? y("UNMOUNT") : y(h && _ !== w ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, y]), it(() => {
    if (o) {
      let b;
      const h = o.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Ti((w) => {
        const T = Xl(a.current).includes(CSS.escape(w.animationName));
        if (w.target === o && T && (y("ANIMATION_END"), !u.current)) {
          const E = o.style.animationFillMode;
          o.style.animationFillMode = "forwards", b = h.setTimeout(() => {
            o.style.animationFillMode === "forwards" && (o.style.animationFillMode = E);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Ti((w) => {
        w.target === o && (f.current = Xl(a.current));
      }, "handleAnimationStart");
      return o.addEventListener("animationstart", _), o.addEventListener("animationcancel", S), o.addEventListener("animationend", S), () => {
        h.clearTimeout(b), o.removeEventListener("animationstart", _), o.removeEventListener("animationcancel", S), o.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [o, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: v.useCallback((b) => {
      if (b) {
        const h = getComputedStyle(b);
        a.current = h, d.current = Xl(h);
      } else
        a.current = null;
      r(b);
    }, [])
  };
}
Ti(_b, "usePresence");
function Sp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Ti(Sp, "setRef");
function Rb(...n) {
  const o = v.useRef(n);
  return o.current = n, v.useCallback((r) => {
    const a = o.current;
    let u = !1;
    const f = a.map((d) => {
      const p = Sp(d, r);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : Sp(a[d], null);
        }
      };
  }, []);
}
Ti(Rb, "useStableComposedRefs");
function Xl(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Ti(Xl, "getAnimationName");
function wb(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Ti(wb, "getElementRef");
var $D = Object.defineProperty, Wn = (n, o) => $D(n, "name", { value: o, configurable: !0 }), V0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ng(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (Db(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof V0 == "function"; )
          R = V0(R._payload);
        d = BD(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? Ob(d) : void 0, b = Ec(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? kD(n) : ID(n)
        );
      return u;
    }
    const h = Tb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Wn(ng, "createSlot");
var Eb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function VD(n) {
  const o = /* @__PURE__ */ Wn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = Eb, o;
}
Wn(VD, "createSlottable");
var BD = /* @__PURE__ */ Wn((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function Tb(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Mb(f, u));
  }
  return { ...n, ...r };
}
Wn(Tb, "mergeProps");
function Ob(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Wn(Ob, "getElementRef");
function Db(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Eb;
}
Wn(Db, "isSlottable");
function Mb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Wn(Mb, "concatAriaDescribedby");
var ID = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), kD = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), GD = Object.defineProperty, qD = (n, o) => GD(n, "name", { value: o, configurable: !0 }), FD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Oc = FD.reduce((n, o) => {
  const r = /* @__PURE__ */ ng(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function KD(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
qD(KD, "dispatchDiscreteCustomEvent");
var YD = Object.defineProperty, ig = (n, o) => YD(n, "name", { value: o, configurable: !0 }), Ju = 0, kn = null;
function XD(n) {
  return Dc(), n.children;
}
ig(XD, "FocusGuards");
function Dc() {
  v.useEffect(() => {
    kn || (kn = { start: bp(), end: bp() });
    const { start: n, end: o } = kn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== o && document.body.insertAdjacentElement("beforeend", o), Ju++, () => {
      Ju === 1 && (kn == null || kn.start.remove(), kn == null || kn.end.remove(), kn = null), Ju = Math.max(0, Ju - 1);
    };
  }, []);
}
ig(Dc, "useFocusGuards");
function bp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
ig(bp, "createFocusGuard");
var ZD = Object.defineProperty, ji = (n, o) => ZD(n, "name", { value: o, configurable: !0 }), na = /* @__PURE__ */ new WeakMap(), Wu = /* @__PURE__ */ new WeakMap(), Xd = 0, Zd = /* @__PURE__ */ new Map(), QD = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), JD = "[aria-live], [data-radix-aria-hidden-exclude]", Cp = "radix-aria-hidden-exclude-mount", _p = "radix-aria-hidden-exclude-unmount";
function WD(n) {
  n.dispatchEvent(new Event(Cp, { bubbles: !0, composed: !0 }));
}
ji(WD, "notifyExcludedElementMounted");
function eM(n) {
  n.dispatchEvent(
    new Event(_p, { bubbles: !0, composed: !0 })
  );
}
ji(eM, "notifyExcludedElementUnmounting");
function og(n) {
  return n && (n.host || og(n.parentNode));
}
ji(og, "unwrapHost");
function Ab(n, o) {
  const r = /* @__PURE__ */ new Set();
  for (const a of o)
    if (n.contains(a))
      r.add(a);
    else {
      const u = og(a);
      u && n.contains(u) && r.add(u);
    }
  return r;
}
ji(Ab, "correctTargets");
function lg(n, o, r, a) {
  const u = Ab(o, n), f = Zd.get(r) ?? /* @__PURE__ */ new WeakMap();
  Zd.set(r, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), g = new Set(u);
  for (const A of o.querySelectorAll(JD))
    g.add(A);
  let y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), h = !1;
  return S(o, g), Xd++, o.addEventListener(Cp, E), o.addEventListener(_p, H), () => {
    h = !0, o.removeEventListener(Cp, E), o.removeEventListener(_p, H);
    for (const A of d)
      w(A);
    Xd--, Xd || (na = /* @__PURE__ */ new WeakMap(), Wu = /* @__PURE__ */ new WeakMap(), Zd.clear());
  };
  function S(A, V) {
    y = /* @__PURE__ */ new Set(), b = new Set(g);
    for (const $ of V)
      z($);
    P(A), y.clear(), b.clear();
  }
  function _(A) {
    const V = A.getAttribute(a), $ = a === "inert" ? V !== null : V !== null && V !== "false", K = (na.get(A) || 0) + 1, N = (f.get(A) || 0) + 1;
    na.set(A, K), f.set(A, N), d.add(A), K === 1 && $ && Wu.set(A, !0), N === 1 && A.setAttribute(r, "true"), $ || A.setAttribute(a, "true");
  }
  function w(A) {
    const V = na.get(A) - 1, $ = f.get(A) - 1;
    na.set(A, V), f.set(A, $), d.delete(A), V || (Wu.has(A) || A.removeAttribute(a), Wu.delete(A)), $ || A.removeAttribute(r);
  }
  function R(A) {
    for (const V of g)
      if (A.contains(V))
        return !0;
    return !1;
  }
  function T(A) {
    for (const V of g)
      if (V.contains(A))
        return !0;
    return !1;
  }
  function E(A) {
    const V = A.target;
    let $ = null, K = !1, N = V;
    for (; N && N !== o; ) {
      if (d.has(N)) {
        $ = N;
        break;
      }
      p.has(N) && (K = !0), N = N.parentElement;
    }
    $ ? (g.add(V), w($), S($, [V])) : K && g.add(V);
  }
  function H(A) {
    const V = A.target;
    if (!g.has(V))
      return;
    const $ = [];
    let K = V.parentElement;
    for (; K && K !== o; )
      $.push(K), K = K.parentElement;
    queueMicrotask(() => {
      if (h || V.isConnected)
        return;
      g.delete(V);
      let N = null;
      for (const G of $)
        if (G.isConnected) {
          if (R(G) || T(G))
            break;
          p.has(G) && (N = G);
        }
      if (N) {
        for (const G of d)
          N.contains(G) && w(G);
        _(N);
      }
    });
  }
  function z(A) {
    !A || y.has(A) || (y.add(A), z(A.parentNode));
  }
  function P(A) {
    if (!(!A || b.has(A))) {
      p.add(A);
      for (const V of A.children)
        if (!QD.has(V.localName))
          if (y.has(V))
            P(V);
          else
            try {
              _(V);
            } catch {
            }
    }
  }
}
ji(lg, "applyAttributeToOthers");
function Mc(n, o, r = "data-aria-hidden") {
  return lg(n, o, r, "aria-hidden");
}
ji(Mc, "hideOthers");
function Nb(n, o, r = "data-inert-ed") {
  return lg(n, o, r, "inert");
}
ji(Nb, "inertOthers");
function zb() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
ji(zb, "supportsInert");
function tM(n, o, r = "data-suppressed") {
  return (zb() ? Nb : Mc)(n, o, r);
}
ji(tM, "suppressOthers");
var nM = Object.defineProperty, It = (n, o) => nM(n, "name", { value: o, configurable: !0 }), rg = "Dialog", [jb, jN] = /* @__PURE__ */ DS(rg), [iM, ei] = jb(rg), oM = /* @__PURE__ */ It((n) => {
  const {
    __scopeDialog: o,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), g = v.useRef(null), { nodes: y, registry: b } = rb(), [h, S] = mc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: rg
  }), _ = er(), w = er(), [R, T] = v.useState(_), [E, H] = v.useState(w), [z, P] = v.useState(() => /* @__PURE__ */ new Set()), [A, V] = v.useState(0);
  return /* @__PURE__ */ x.jsx(
    iM,
    {
      scope: o,
      triggerRef: p,
      contentRef: g,
      contentId: E || w,
      setContentId: H,
      titleId: R || _,
      setTitleId: T,
      descriptionIds: z,
      setDescriptionIds: P,
      titlePresent: A > 0,
      descriptionPresent: z.size > 0,
      setTitleCount: V,
      open: h,
      onOpenChange: S,
      onOpenToggle: v.useCallback(() => S(($) => !$), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: b,
      children: r
    }
  );
}, "Dialog"), Pb = "DialogPortal", [lM, Hb] = jb(Pb, {
  forceMount: void 0
}), rM = /* @__PURE__ */ It((n) => {
  const { __scopeDialog: o, forceMount: r, children: a, container: u } = n, f = ei(Pb, o);
  return /* @__PURE__ */ x.jsx(lM, { scope: o, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ x.jsx(Tc, { present: r || f.open, children: /* @__PURE__ */ x.jsx(bb, { asChild: !0, container: u, children: d }) })) });
}, "DialogPortal"), Rp = "DialogOverlay", aM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ It(function(o, r) {
    const a = Hb(Rp, o.__scopeDialog), { forceMount: u = a.forceMount, ...f } = o, d = ei(Rp, o.__scopeDialog);
    return d.modal ? /* @__PURE__ */ x.jsx(Tc, { present: u || d.open, children: /* @__PURE__ */ x.jsx(cM, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), uM = /* @__PURE__ */ ng("DialogOverlay.RemoveScroll"), cM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(o, r) {
    const { __scopeDialog: a, ...u } = o, f = ei(Rp, a), d = KS(), p = Ec(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ x.jsx(
        wc,
        {
          as: uM,
          allowPinchZoom: !0,
          shards: v.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((g) => ({ current: g }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ x.jsx(
            Oc.div,
            {
              "data-state": ag(f.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ua = "DialogContent", sM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ It(function(o, r) {
    const a = Hb(ua, o.__scopeDialog), { forceMount: u = a.forceMount, ...f } = o, d = ei(ua, o.__scopeDialog);
    return /* @__PURE__ */ x.jsx(Tc, { present: u || d.open, children: d.modal ? /* @__PURE__ */ x.jsx(fM, { ...f, ref: r }) : /* @__PURE__ */ x.jsx(dM, { ...f, ref: r }) });
  }, "DialogContent")
), fM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(o, r) {
    const a = ei(ua, o.__scopeDialog), u = v.useRef(null), f = Ec(r, a.contentRef, u);
    return v.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return Mc(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ x.jsx(
      Ub,
      {
        ...o,
        ref: f,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: et(o.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = a.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: et(o.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, g = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || g) && d.preventDefault();
        }),
        onFocusOutside: et(
          o.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), dM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(o, r) {
    const a = ei(ua, o.__scopeDialog), u = v.useRef(!1), f = v.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      Ub,
      {
        ...o,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, g;
          (p = o.onCloseAutoFocus) == null || p.call(o, d), d.defaultPrevented || (u.current || (g = a.triggerRef.current) == null || g.focus(), d.preventDefault()), u.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, b;
          (y = o.onInteractOutside) == null || y.call(o, d), d.defaultPrevented || (u.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((b = a.triggerRef.current) == null ? void 0 : b.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Ub = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(o, r) {
    const {
      __scopeDialog: a,
      trapFocus: u,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: g,
      id: y,
      ...b
    } = o, h = ei(ua, a);
    Dc();
    const { setContentId: S } = h;
    return it(() => (S(Ac(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ x.jsx(lb, { registry: h.branchRegistry, children: /* @__PURE__ */ x.jsx(
      ib,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ x.jsx(
          FS,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? Lb(p, ...h.descriptionIds) : p,
            "data-state": ag(h.open),
            ...b,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: g
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), pM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ It(function(o, r) {
    const { __scopeDialog: a, id: u, ...f } = o, d = ei("DialogTitle", a), { setTitleCount: p, setTitleId: g } = d;
    return it(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), it(() => (g(Ac(u) || void 0), () => g(void 0)), [u, g]), /* @__PURE__ */ x.jsx(Oc.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), gM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(o, r) {
    const { __scopeDialog: a, id: u, ...f } = o, d = ei("DialogDescription", a), { setDescriptionIds: p } = d, g = er(), y = Ac(u) || g;
    return it(() => (p((b) => {
      if (b.has(y))
        return b;
      const h = new Set(b);
      return h.add(y), h;
    }), () => {
      p((b) => {
        const h = new Set(b);
        return h.delete(y), h.size === b.size ? b : h;
      });
    }), [p, y]), /* @__PURE__ */ x.jsx(Oc.p, { id: y, ...f, ref: r });
  }, "DialogDescription")
), mM = "DialogClose", vM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ It(function(o, r) {
    const { __scopeDialog: a, ...u } = o, f = ei(mM, a);
    return /* @__PURE__ */ x.jsx(
      Oc.button,
      {
        type: "button",
        ...u,
        ref: r,
        onClick: et(o.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Lb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
It(Lb, "concatAriaDescribedby");
function ag(n) {
  return n ? "open" : "closed";
}
It(ag, "getState");
function Ac(n) {
  return typeof n == "number" ? String(n) : n;
}
It(Ac, "toValidId");
var hM = Object.defineProperty, hn = (n, o) => hM(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function yM(n, o) {
  const r = v.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ hn((f) => {
    const { children: d, ...p } = f, g = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = v.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return hn(u, "useContext"), [a, u];
}
hn(yM, "createContext");
// @__NO_SIDE_EFFECTS__
function ug(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ hn((h) => {
      var E;
      const { scope: S, children: _, ...w } = h, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(h, S, _ = {}) {
      var E;
      const { optional: w = !1 } = _, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return hn(b, "useContext"), [y, b];
  }
  hn(a, "createContext");
  const u = /* @__PURE__ */ hn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ hn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, $b(u, ...o)];
}
hn(ug, "createContextScope");
function $b(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ hn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ hn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: y }) => {
        const h = g(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
hn($b, "composeContextScopes");
var xM = Object.defineProperty, cg = (n, o) => xM(n, "name", { value: o, configurable: !0 });
function wp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
cg(wp, "setRef");
function Vb(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = wp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : wp(n[u], null);
        }
      };
  };
}
cg(Vb, "composeRefs");
function Xo(...n) {
  return v.useCallback(Vb(...n), n);
}
cg(Xo, "useComposedRefs");
var SM = Object.defineProperty, ti = (n, o) => SM(n, "name", { value: o, configurable: !0 }), B0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ca(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (Gb(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof B0 == "function"; )
          R = B0(R._payload);
        d = CM(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? kb(d) : void 0, b = Xo(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? RM(n) : _M(n)
        );
      return u;
    }
    const h = Ib(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
ti(ca, "createSlot");
var Bb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function bM(n) {
  const o = /* @__PURE__ */ ti((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = Bb, o;
}
ti(bM, "createSlottable");
var CM = /* @__PURE__ */ ti((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function Ib(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = qb(f, u));
  }
  return { ...n, ...r };
}
ti(Ib, "mergeProps");
function kb(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ti(kb, "getElementRef");
function Gb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Bb;
}
ti(Gb, "isSlottable");
function qb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
ti(qb, "concatAriaDescribedby");
var _M = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), RM = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), wM = Object.defineProperty, ft = (n, o) => wM(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Fb(n) {
  const o = n + "CollectionProvider", [r, a] = /* @__PURE__ */ ug(o), [u, f] = r(
    o,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ft((R) => {
    const { scope: T, children: E } = R, H = v.useRef(null), z = v.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ x.jsx(u, { scope: T, itemMap: z, collectionRef: H, children: E });
  }, "CollectionProvider");
  d.displayName = o;
  const p = n + "CollectionSlot", g = /* @__PURE__ */ ca(p), y = v.forwardRef(
    (R, T) => {
      const { scope: E, children: H } = R, z = f(p, E), P = Xo(T, z.collectionRef);
      return /* @__PURE__ */ x.jsx(g, { ref: P, children: H });
    }
  );
  y.displayName = p;
  const b = n + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ ca(b), _ = v.forwardRef(
    (R, T) => {
      const { scope: E, children: H, ...z } = R, P = v.useRef(null), A = Xo(T, P), V = f(b, E);
      return v.useEffect(() => (V.itemMap.set(P, { ref: P, ...z }), () => void V.itemMap.delete(P))), /* @__PURE__ */ x.jsx(S, { [h]: "", ref: A, children: H });
    }
  );
  _.displayName = b;
  function w(R) {
    const T = f(n + "CollectionConsumer", R);
    return v.useCallback(() => {
      const H = T.collectionRef.current;
      if (!H) return [];
      const z = Array.from(H.querySelectorAll(`[${h}]`));
      return Array.from(T.itemMap.values()).sort(
        (V, $) => z.indexOf(V.ref.current) - z.indexOf($.ref.current)
      );
    }, [T.collectionRef, T.itemMap]);
  }
  return ft(w, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: _ },
    w,
    a
  ];
}
ft(Fb, "createCollection");
var I0 = /* @__PURE__ */ new WeakMap(), nt, en, ec = (en = class extends Map {
  constructor(r) {
    super(r);
    e0(this, nt);
    wd(this, nt, [...super.keys()]), I0.set(this, !0);
  }
  set(r, a) {
    return I0.get(this) && !this.has(r) && Rt(this, nt).push(r), super.set(r, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, a, u) {
    const f = this.has(a), d = f ? this.size : this.size + 1, p = sg(r), g = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? Rt(this, nt).indexOf(a) === g : g === this.size)
      return this.set(a, u), this;
    const y = Rt(this, nt).filter((h) => h !== a);
    y.splice(g, 0, a);
    const b = y.map((h) => [
      h,
      h === a ? u : this.get(h)
    ]);
    this.clear();
    for (const [h, S] of b)
      this.set(h, S);
    return this;
  }
  with(r, a, u) {
    const f = new en(this);
    return f.insert(r, a, u), f;
  }
  before(r) {
    const a = Rt(this, nt).indexOf(r) - 1;
    if (!(a < 0))
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, a, u) {
    const f = Rt(this, nt).indexOf(r);
    if (f === -1)
      return this;
    const d = Rt(this, nt).indexOf(a), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, a, u);
  }
  after(r) {
    let a = Rt(this, nt).indexOf(r);
    if (a = a === -1 || a === this.size - 1 ? -1 : a + 1, a !== -1)
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, a, u) {
    const f = Rt(this, nt).indexOf(r);
    if (f === -1)
      return this;
    const d = Rt(this, nt).indexOf(a), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, a, u);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return wd(this, nt, []), super.clear();
  }
  delete(r) {
    const a = super.delete(r);
    return a && Rt(this, nt).splice(Rt(this, nt).indexOf(r), 1), a;
  }
  deleteAt(r) {
    const a = this.keyAt(r);
    return a !== void 0 ? this.delete(a) : !1;
  }
  at(r) {
    const a = uc(Rt(this, nt), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = uc(Rt(this, nt), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return Rt(this, nt).indexOf(r);
  }
  keyAt(r) {
    return uc(Rt(this, nt), r);
  }
  from(r, a) {
    const u = this.indexOf(r);
    if (u === -1)
      return;
    let f = u + a;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(r, a) {
    const u = this.indexOf(r);
    if (u === -1)
      return;
    let f = u + a;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(r, a) {
    let u = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, u, this]))
        return f;
      u++;
    }
  }
  findIndex(r, a) {
    let u = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, u, this]))
        return u;
      u++;
    }
    return -1;
  }
  filter(r, a) {
    const u = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(r, a, [d, f, this]) && u.push(d), f++;
    return new en(u);
  }
  map(r, a) {
    const u = [];
    let f = 0;
    for (const d of this)
      u.push([d[0], Reflect.apply(r, a, [d, f, this])]), f++;
    return new en(u);
  }
  reduce(...r) {
    const [a, u] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = u;
    for (const g of this)
      d === 0 && !f ? p = g : p = Reflect.apply(a, this, [p, g, d, this]), d++;
    return p;
  }
  reduceRight(...r) {
    const [a, u] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = u;
    for (let p = this.size - 1; p >= 0; p--) {
      const g = this.entryAt(p);
      p === this.size - 1 && !f ? d = g : d = Reflect.apply(a, this, [d, g, p, this]);
    }
    return d;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const a = [...this.entries()].sort(r);
    this.clear();
    for (const [u, f] of a)
      this.set(u, f);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const a = [...this.entries()].sort(r);
    return new en(a);
  }
  toReversed() {
    const r = new en();
    for (let a = this.size - 1; a >= 0; a--) {
      const u = this.keyAt(a), f = this.get(u);
      r.set(u, f);
    }
    return r;
  }
  toSpliced(...r) {
    const a = [...this.entries()];
    return a.splice(...r), new en(a);
  }
  slice(r, a) {
    const u = new en();
    for (const f of Rt(this, nt).slice(r, a))
      u.set(f, this.get(f));
    return u;
  }
  every(r, a) {
    let u = 0;
    for (const f of this) {
      if (!Reflect.apply(r, a, [f, u, this]))
        return !1;
      u++;
    }
    return !0;
  }
  some(r, a) {
    let u = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, u, this]))
        return !0;
      u++;
    }
    return !1;
  }
}, nt = new WeakMap(), ft(en, "OrderedDict"), en);
function uc(n, o) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, o);
  const r = Kb(n, o);
  return r === -1 ? void 0 : n[r];
}
ft(uc, "at");
function Kb(n, o) {
  const r = n.length, a = sg(o), u = a >= 0 ? a : r + a;
  return u < 0 || u >= r ? -1 : u;
}
ft(Kb, "toSafeIndex");
function sg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ft(sg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function EM(n) {
  const o = n + "CollectionProvider", [r, a] = /* @__PURE__ */ ug(o), [u, f] = r(o);
  u.displayName = n + "CollectionStableContextProvider";
  const [d, p] = r(o);
  d.displayName = n + "CollectionStatefulContextProvider";
  const g = /* @__PURE__ */ ft(({ state: V, ...$ }) => V ? /* @__PURE__ */ x.jsx(b, { ...$, state: V }) : /* @__PURE__ */ x.jsx(y, { ...$ }), "CollectionProvider");
  g.displayName = o;
  const y = /* @__PURE__ */ ft((V) => {
    const $ = H();
    return /* @__PURE__ */ x.jsx(b, { ...V, state: $ });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const b = /* @__PURE__ */ ft((V) => {
    const { scope: $, children: K, state: N } = V, G = v.useRef(null), [F, Z] = v.useState(
      null
    ), ce = Xo(G, Z), [se, pe] = N, Q = v.useRef(
      new ec()
    ), ie = v.useCallback(() => {
      const ee = Q.current;
      return Zb(ee) || ee.sort(cc), ee;
    }, []);
    return v.useEffect(() => {
      if (!F)
        return;
      const ee = Qb(() => {
        pe((ae) => {
          const te = ae.toSorted(cc);
          return te.some(([Ae], Le) => ae.keyAt(Le) !== Ae) ? te : ae;
        });
      });
      return ee.observe(F, {
        childList: !0,
        subtree: !0
      }), () => {
        ee.disconnect();
      };
    }, [F, pe]), /* @__PURE__ */ x.jsx(
      u,
      {
        scope: $,
        collectionElementRef: ce,
        collectionElementRefObject: G,
        getCollection: ie,
        setCollection: pe,
        registryRef: Q,
        children: /* @__PURE__ */ x.jsx(
          d,
          {
            scope: $,
            collectionElement: F,
            collection: se,
            children: K
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", S = /* @__PURE__ */ ca(h), _ = v.forwardRef(
    (V, $) => {
      const { scope: K, children: N } = V, G = f(h, K), F = Xo($, G.collectionElementRef);
      return /* @__PURE__ */ x.jsx(S, { ref: F, children: N });
    }
  );
  _.displayName = h;
  const w = n + "CollectionItemSlot", R = "data-radix-collection-item", T = /* @__PURE__ */ ca(w), E = v.forwardRef(
    (V, $) => {
      const { scope: K, children: N, ...G } = V, F = v.useRef(null), Z = f(w, K), { setCollection: ce, registryRef: se } = Z, pe = v.useRef(G);
      Yb(pe.current, G) || (pe.current = G);
      const Q = pe.current, ie = v.useCallback(
        (te) => {
          const ye = se.current;
          te ? ye.set(te, {
            ...pe.current,
            element: te
          }) : F.current && ye.delete(F.current);
        },
        [se]
      ), ee = Xo($, ie, F);
      it(() => {
        const te = F.current, ye = se.current;
        te && ye.has(te) && ye.set(te, { ...Q, element: te });
      }, [Q, se]);
      const ae = v.useRef(null);
      return v.useEffect(() => {
        const te = F.current, ye = ae.current;
        ((ye == null ? void 0 : ye.element) ?? null) === te && (!te || (ye == null ? void 0 : ye.itemData) === Q) || (ae.current = te ? { element: te, itemData: Q } : null, ce((Ae) => {
          const Le = new ec(Ae);
          return ye && ye.element !== te && Le.delete(ye.element), te && Le.set(te, { ...Q, element: te }), Le.sort(cc);
        }));
      }), v.useEffect(() => () => {
        const te = ae.current;
        ae.current = null, te && ce((ye) => {
          if (!ye.has(te.element))
            return ye;
          const Ae = new ec(ye);
          return Ae.delete(te.element), Ae;
        });
      }, [ce]), /* @__PURE__ */ x.jsx(T, { [R]: "", ref: ee, children: N });
    }
  );
  E.displayName = w;
  function H() {
    return v.useState(new ec());
  }
  ft(H, "useInitCollection");
  function z(V) {
    const { collection: $ } = p(n + "CollectionConsumer", V);
    return $;
  }
  ft(z, "useCollection");
  function P(V) {
    const { getCollection: $ } = f(n + "CollectionConsumer", V);
    return $;
  }
  return ft(P, "useGetCollection"), [
    { Provider: g, Slot: _, ItemSlot: E },
    {
      createCollectionScope: a,
      useCollection: z,
      useGetCollection: P,
      useInitCollection: H
    }
  ];
}
ft(EM, "createCollection");
function Yb(n, o) {
  if (n === o) return !0;
  if (typeof n != "object" || typeof o != "object" || n == null || o == null) return !1;
  const r = Object.keys(n), a = Object.keys(o);
  if (r.length !== a.length) return !1;
  for (const u of r)
    if (!Object.prototype.hasOwnProperty.call(o, u) || n[u] !== o[u]) return !1;
  return !0;
}
ft(Yb, "shallowEqual");
function Xb(n, o) {
  return !!(o.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Xb, "isElementPreceding");
function Zb(n) {
  let o;
  for (const r of n.keys()) {
    if (o) {
      const a = o.compareDocumentPosition(r);
      if (!(a & Node.DOCUMENT_POSITION_DISCONNECTED) && a & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    o = r;
  }
  return !0;
}
ft(Zb, "isInDocumentOrder");
function cc(n, o) {
  return !n[1].element || !o[1].element ? 0 : Xb(n[1].element, o[1].element) ? -1 : 1;
}
ft(cc, "sortByDocumentPosition");
function Qb(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
ft(Qb, "getChildListObserver");
var TM = Object.defineProperty, fg = (n, o) => TM(n, "name", { value: o, configurable: !0 });
function Ep(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
fg(Ep, "setRef");
function Jb(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Ep(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Ep(n[u], null);
        }
      };
  };
}
fg(Jb, "composeRefs");
function ni(...n) {
  return v.useCallback(Jb(...n), n);
}
fg(ni, "useComposedRefs");
var OM = Object.defineProperty, yn = (n, o) => OM(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function DM(n, o) {
  const r = v.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ yn((f) => {
    const { children: d, ...p } = f, g = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = v.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return yn(u, "useContext"), [a, u];
}
yn(DM, "createContext");
// @__NO_SIDE_EFFECTS__
function Wb(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ yn((h) => {
      var E;
      const { scope: S, children: _, ...w } = h, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(h, S, _ = {}) {
      var E;
      const { optional: w = !1 } = _, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return yn(b, "useContext"), [y, b];
  }
  yn(a, "createContext");
  const u = /* @__PURE__ */ yn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ yn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, eC(u, ...o)];
}
yn(Wb, "createContextScope");
function eC(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ yn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ yn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: y }) => {
        const h = g(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
yn(eC, "composeContextScopes");
var MM = Object.defineProperty, AM = (n, o) => MM(n, "name", { value: o, configurable: !0 }), NM = {
  LTR: "ltr"
}, zM = v.createContext(void 0);
function tC(n) {
  const o = v.useContext(zM);
  return n || o || NM.LTR;
}
AM(tC, "useDirection");
const jM = ["top", "right", "bottom", "left"], xo = Math.min, wi = Math.max, vc = Math.round, tc = Math.floor, Ei = (n) => ({
  x: n,
  y: n
}), PM = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function nC(n, o, r) {
  return wi(n, xo(o, r));
}
function Oi(n, o) {
  return typeof n == "function" ? n(o) : n;
}
function So(n) {
  return n.split("-")[0];
}
function or(n) {
  return n.split("-")[1];
}
function dg(n) {
  return n === "x" ? "y" : "x";
}
function pg(n) {
  return n === "y" ? "height" : "width";
}
function Fn(n) {
  const o = n[0];
  return o === "t" || o === "b" ? "y" : "x";
}
function gg(n) {
  return dg(Fn(n));
}
function HM(n, o, r) {
  r === void 0 && (r = !1);
  const a = or(n), u = gg(n), f = pg(u);
  let d = u === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return o.reference[f] > o.floating[f] && (d = hc(d)), [d, hc(d)];
}
function UM(n) {
  const o = hc(n);
  return [Tp(n), o, Tp(o)];
}
function Tp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const k0 = ["left", "right"], G0 = ["right", "left"], LM = ["top", "bottom"], $M = ["bottom", "top"];
function VM(n, o, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? o ? G0 : k0 : o ? k0 : G0;
    case "left":
    case "right":
      return o ? LM : $M;
    default:
      return [];
  }
}
function BM(n, o, r, a) {
  const u = or(n);
  let f = VM(So(n), r === "start", a);
  return u && (f = f.map((d) => d + "-" + u), o && (f = f.concat(f.map(Tp)))), f;
}
function hc(n) {
  const o = So(n);
  return PM[o] + n.slice(o.length);
}
function IM(n) {
  var o, r, a, u;
  return {
    top: (o = n.top) != null ? o : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (u = n.left) != null ? u : 0
  };
}
function iC(n) {
  return typeof n != "number" ? IM(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function yc(n) {
  const {
    x: o,
    y: r,
    width: a,
    height: u
  } = n;
  return {
    width: a,
    height: u,
    top: r,
    left: o,
    right: o + a,
    bottom: r + u,
    x: o,
    y: r
  };
}
function q0(n, o, r) {
  let {
    reference: a,
    floating: u
  } = n;
  const f = Fn(o), d = gg(o), p = pg(d), g = So(o), y = f === "y", b = a.x + a.width / 2 - u.width / 2, h = a.y + a.height / 2 - u.height / 2, S = a[p] / 2 - u[p] / 2;
  let _;
  switch (g) {
    case "top":
      _ = {
        x: b,
        y: a.y - u.height
      };
      break;
    case "bottom":
      _ = {
        x: b,
        y: a.y + a.height
      };
      break;
    case "right":
      _ = {
        x: a.x + a.width,
        y: h
      };
      break;
    case "left":
      _ = {
        x: a.x - u.width,
        y: h
      };
      break;
    default:
      _ = {
        x: a.x,
        y: a.y
      };
  }
  const w = or(o);
  return w && (_[d] += S * (w === "end" ? 1 : -1) * (r && y ? -1 : 1)), _;
}
async function kM(n, o) {
  var r;
  o === void 0 && (o = {});
  const {
    x: a,
    y: u,
    platform: f,
    rects: d,
    elements: p,
    strategy: g
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: _ = 0
  } = Oi(o, n), w = iC(_), T = p[S ? h === "floating" ? "reference" : "floating" : h], E = yc(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(T))) == null || r ? T : T.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: b,
    strategy: g
  })), H = h === "floating" ? {
    x: a,
    y: u,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, z = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), P = await (f.isElement == null ? void 0 : f.isElement(z)) && await (f.getScale == null ? void 0 : f.getScale(z)) || {
    x: 1,
    y: 1
  }, A = yc(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: H,
    offsetParent: z,
    strategy: g
  }) : H);
  return {
    top: (E.top - A.top + w.top) / P.y,
    bottom: (A.bottom - E.bottom + w.bottom) / P.y,
    left: (E.left - A.left + w.left) / P.x,
    right: (A.right - E.right + w.right) / P.x
  };
}
const GM = 50, qM = async (n, o, r) => {
  const {
    placement: a = "bottom",
    strategy: u = "absolute",
    middleware: f = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: kM
  }, g = await (d.isRTL == null ? void 0 : d.isRTL(o));
  let y = await d.getElementRects({
    reference: n,
    floating: o,
    strategy: u
  }), {
    x: b,
    y: h
  } = q0(y, a, g), S = a, _ = 0;
  const w = {};
  for (let R = 0; R < f.length; R++) {
    const T = f[R];
    if (!T)
      continue;
    const {
      name: E,
      fn: H
    } = T, {
      x: z,
      y: P,
      data: A,
      reset: V
    } = await H({
      x: b,
      y: h,
      initialPlacement: a,
      placement: S,
      strategy: u,
      middlewareData: w,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: o
      }
    });
    b = z ?? b, h = P ?? h, w[E] = {
      ...w[E],
      ...A
    }, V && _ < GM && (_++, typeof V == "object" && (V.placement && (S = V.placement), V.rects && (y = V.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: o,
      strategy: u
    }) : V.rects), {
      x: b,
      y: h
    } = q0(y, S, g)), R = -1);
  }
  return {
    x: b,
    y: h,
    placement: S,
    strategy: u,
    middlewareData: w
  };
}, FM = (n) => ({
  name: "arrow",
  options: n,
  async fn(o) {
    const {
      x: r,
      y: a,
      placement: u,
      rects: f,
      platform: d,
      elements: p,
      middlewareData: g
    } = o, {
      element: y,
      padding: b = 0
    } = Oi(n, o) || {};
    if (y == null)
      return {};
    const h = iC(b), S = {
      x: r,
      y: a
    }, _ = gg(u), w = pg(_), R = await d.getDimensions(y), T = _ === "y", E = T ? "top" : "left", H = T ? "bottom" : "right", z = T ? "clientHeight" : "clientWidth", P = f.reference[w] + f.reference[_] - S[_] - f.floating[w], A = S[_] - f.reference[_], V = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let $ = V ? V[z] : 0;
    (!$ || !await (d.isElement == null ? void 0 : d.isElement(V))) && ($ = p.floating[z] || f.floating[w]);
    const K = P / 2 - A / 2, N = $ / 2 - R[w] / 2 - 1, G = xo(h[E], N), F = xo(h[H], N), Z = $ - R[w] - F, ce = $ / 2 - R[w] / 2 + K, se = nC(G, ce, Z), pe = !g.arrow && or(u) != null && ce !== se && f.reference[w] / 2 - (ce < G ? G : F) - R[w] / 2 < 0, Q = pe ? ce < G ? ce - G : ce - Z : 0;
    return {
      [_]: S[_] + Q,
      data: {
        [_]: se,
        centerOffset: ce - se - Q,
        ...pe && {
          alignmentOffset: Q
        }
      },
      reset: pe
    };
  }
}), KM = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(o) {
      var r, a;
      const {
        placement: u,
        middlewareData: f,
        rects: d,
        initialPlacement: p,
        platform: g,
        elements: y
      } = o, {
        mainAxis: b = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: R = !0,
        ...T
      } = Oi(n, o);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const E = So(u), H = Fn(p), z = So(p) === p, P = await (g.isRTL == null ? void 0 : g.isRTL(y.floating)), A = S || (z || !R ? [hc(p)] : UM(p)), V = w !== "none";
      !S && V && A.push(...BM(p, R, w, P));
      const $ = [p, ...A], K = await g.detectOverflow(o, T), N = [];
      let G = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (b && N.push(K[E]), h) {
        const se = HM(u, d, P);
        N.push(K[se[0]], K[se[1]]);
      }
      if (G = [...G, {
        placement: u,
        overflows: N
      }], !N.every((se) => se <= 0)) {
        var F, Z;
        const se = (((F = f.flip) == null ? void 0 : F.index) || 0) + 1, pe = $[se];
        if (pe && (!(h === "alignment" ? H !== Fn(pe) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        G.every((ee) => Fn(ee.placement) === H ? ee.overflows[0] > 0 : !0)))
          return {
            data: {
              index: se,
              overflows: G
            },
            reset: {
              placement: pe
            }
          };
        let Q = (Z = G.filter((ie) => ie.overflows[0] <= 0).sort((ie, ee) => ie.overflows[1] - ee.overflows[1])[0]) == null ? void 0 : Z.placement;
        if (!Q)
          switch (_) {
            case "bestFit": {
              var ce;
              const ie = (ce = G.filter((ee) => {
                if (V) {
                  const ae = Fn(ee.placement);
                  return ae === H || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ae === "y";
                }
                return !0;
              }).map((ee) => [ee.placement, ee.overflows.filter((ae) => ae > 0).reduce((ae, te) => ae + te, 0)]).sort((ee, ae) => ee[1] - ae[1])[0]) == null ? void 0 : ce[0];
              ie && (Q = ie);
              break;
            }
            case "initialPlacement":
              Q = p;
              break;
          }
        if (u !== Q)
          return {
            reset: {
              placement: Q
            }
          };
      }
      return {};
    }
  };
};
function F0(n, o) {
  return {
    top: n.top - o.height,
    right: n.right - o.width,
    bottom: n.bottom - o.height,
    left: n.left - o.width
  };
}
function K0(n) {
  return jM.some((o) => n[o] >= 0);
}
const YM = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(o) {
      const {
        rects: r,
        platform: a
      } = o, {
        strategy: u = "referenceHidden",
        ...f
      } = Oi(n, o);
      switch (u) {
        case "referenceHidden": {
          const d = await a.detectOverflow(o, {
            ...f,
            elementContext: "reference"
          }), p = F0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: K0(p)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(o, {
            ...f,
            altBoundary: !0
          }), p = F0(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: K0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, oC = /* @__PURE__ */ new Set(["left", "top"]);
async function XM(n, o) {
  const {
    placement: r,
    platform: a,
    elements: u
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)), d = So(r), p = or(r), g = Fn(r) === "y", y = oC.has(d) ? -1 : 1, b = f && g ? -1 : 1, h = Oi(o, n);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: w
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return p && typeof w == "number" && (_ = p === "end" ? w * -1 : w), g ? {
    x: _ * b,
    y: S * y
  } : {
    x: S * y,
    y: _ * b
  };
}
const ZM = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(o) {
      var r, a;
      const {
        x: u,
        y: f,
        placement: d,
        middlewareData: p
      } = o, g = await XM(o, n);
      return d === ((r = p.offset) == null ? void 0 : r.placement) && (a = p.arrow) != null && a.alignmentOffset ? {} : {
        x: u + g.x,
        y: f + g.y,
        data: {
          ...g,
          placement: d
        }
      };
    }
  };
}, QM = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(o) {
      const {
        x: r,
        y: a,
        placement: u,
        platform: f
      } = o, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: g = {
          fn: (H) => {
            let {
              x: z,
              y: P
            } = H;
            return {
              x: z,
              y: P
            };
          }
        },
        ...y
      } = Oi(n, o), b = {
        x: r,
        y: a
      }, h = await f.detectOverflow(o, y), S = Fn(u), _ = dg(S);
      let w = b[_], R = b[S];
      const T = (H, z) => nC(z + h[H === "y" ? "top" : "left"], z, z - h[H === "y" ? "bottom" : "right"]);
      d && (w = T(_, w)), p && (R = T(S, R));
      const E = g.fn({
        ...o,
        [_]: w,
        [S]: R
      });
      return {
        ...E,
        data: {
          x: E.x - r,
          y: E.y - a,
          enabled: {
            [_]: d,
            [S]: p
          }
        }
      };
    }
  };
}, JM = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(o) {
      var r, a;
      const {
        x: u,
        y: f,
        placement: d,
        rects: p,
        middlewareData: g
      } = o, {
        offset: y = 0,
        mainAxis: b = !0,
        crossAxis: h = !0
      } = Oi(n, o), S = {
        x: u,
        y: f
      }, _ = Fn(d), w = dg(_);
      let R = S[w], T = S[_];
      const E = Oi(y, o), H = typeof E == "number" ? {
        mainAxis: E,
        crossAxis: 0
      } : {
        mainAxis: (r = E.mainAxis) != null ? r : 0,
        crossAxis: (a = E.crossAxis) != null ? a : 0
      };
      if (b) {
        const A = w === "y" ? "height" : "width", V = p.reference[w] - p.floating[A] + H.mainAxis, $ = p.reference[w] + p.reference[A] - H.mainAxis;
        R < V ? R = V : R > $ && (R = $);
      }
      if (h) {
        var z, P;
        const A = w === "y" ? "width" : "height", V = oC.has(So(d)), $ = p.reference[_] - p.floating[A] + (V && ((z = g.offset) == null ? void 0 : z[_]) || 0) + (V ? 0 : H.crossAxis), K = p.reference[_] + p.reference[A] + (V ? 0 : ((P = g.offset) == null ? void 0 : P[_]) || 0) - (V ? H.crossAxis : 0);
        T < $ ? T = $ : T > K && (T = K);
      }
      return {
        [w]: R,
        [_]: T
      };
    }
  };
}, WM = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(o) {
      const {
        placement: r,
        rects: a,
        platform: u,
        elements: f
      } = o, {
        apply: d = () => {
        },
        ...p
      } = Oi(n, o), g = await u.detectOverflow(o, p), y = So(r), b = or(r), h = Fn(r) === "y", {
        width: S,
        height: _
      } = a.floating;
      let w, R;
      y === "top" || y === "bottom" ? (w = y, R = b === (await (u.isRTL == null ? void 0 : u.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (R = y, w = b === "end" ? "top" : "bottom");
      const T = _ - g.top - g.bottom, E = S - g.left - g.right, H = xo(_ - g[w], T), z = xo(S - g[R], E), P = o.middlewareData.shift, A = !P;
      let V = H, $ = z;
      P != null && P.enabled.x && ($ = E), P != null && P.enabled.y && (V = T), A && !b && (h ? $ = S - 2 * wi(g.left, g.right) : V = _ - 2 * wi(g.top, g.bottom)), await d({
        ...o,
        availableWidth: $,
        availableHeight: V
      });
      const K = await u.getDimensions(f.floating);
      return S !== K.width || _ !== K.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Nc() {
  return typeof window < "u";
}
function lr(n) {
  return lC(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Vt(n) {
  var o;
  return (n == null || (o = n.ownerDocument) == null ? void 0 : o.defaultView) || window;
}
function Pi(n) {
  var o;
  return (o = (lC(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : o.documentElement;
}
function lC(n) {
  return Nc() ? n instanceof Node || n instanceof Vt(n).Node : !1;
}
function Yn(n) {
  return Nc() ? n instanceof Element || n instanceof Vt(n).Element : !1;
}
function Co(n) {
  return Nc() ? n instanceof HTMLElement || n instanceof Vt(n).HTMLElement : !1;
}
function Y0(n) {
  return !Nc() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Vt(n).ShadowRoot;
}
function zc(n) {
  const {
    overflow: o,
    overflowX: r,
    overflowY: a,
    display: u
  } = Xn(n);
  return /auto|scroll|overlay|hidden|clip/.test(o + a + r) && u !== "inline" && u !== "contents";
}
function eA(n) {
  return /^(table|td|th)$/.test(lr(n));
}
function jc(n) {
  try {
    if (n.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return n.matches(":modal");
  } catch {
    return !1;
  }
}
const tA = /transform|translate|scale|rotate|perspective|filter/, nA = /paint|layout|strict|content/, Yo = (n) => !!n && n !== "none";
let Qd;
function mg(n) {
  const o = Yn(n) ? Xn(n) : n;
  return Yo(o.transform) || Yo(o.translate) || Yo(o.scale) || Yo(o.rotate) || Yo(o.perspective) || !vg() && (Yo(o.backdropFilter) || Yo(o.filter)) || tA.test(o.willChange || "") || nA.test(o.contain || "");
}
function iA(n) {
  let o = Jo(n);
  for (; Co(o) && !sa(o); ) {
    if (mg(o))
      return o;
    if (jc(o))
      return null;
    o = Jo(o);
  }
  return null;
}
function vg() {
  return Qd == null && (Qd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Qd;
}
function sa(n) {
  return /^(html|body|#document)$/.test(lr(n));
}
function Xn(n) {
  return Vt(n).getComputedStyle(n);
}
function Pc(n) {
  return Yn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Jo(n) {
  if (lr(n) === "html")
    return n;
  const o = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    Y0(n) && n.host || // Fallback.
    Pi(n)
  );
  return Y0(o) ? o.host : o;
}
function rC(n) {
  const o = Jo(n);
  return sa(o) ? (n.ownerDocument || n).body : Co(o) && zc(o) ? o : rC(o);
}
function fa(n, o, r) {
  var a;
  o === void 0 && (o = []), r === void 0 && (r = !0);
  const u = rC(n), f = u === ((a = n.ownerDocument) == null ? void 0 : a.body), d = Vt(u);
  if (f) {
    const p = Op(d);
    return o.concat(d, d.visualViewport || [], zc(u) ? u : [], p && r ? fa(p) : []);
  } else
    return o.concat(u, fa(u, [], r));
}
function Op(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function aC(n) {
  const o = Xn(n);
  let r = parseFloat(o.width) || 0, a = parseFloat(o.height) || 0;
  const u = Co(n), f = u ? n.offsetWidth : r, d = u ? n.offsetHeight : a, p = vc(r) !== f || vc(a) !== d;
  return p && (r = f, a = d), {
    width: r,
    height: a,
    $: p
  };
}
function hg(n) {
  return Yn(n) ? n : n.contextElement;
}
function Jl(n) {
  const o = hg(n);
  if (!Co(o))
    return Ei(1);
  const r = o.getBoundingClientRect(), {
    width: a,
    height: u,
    $: f
  } = aC(o);
  let d = (f ? vc(r.width) : r.width) / a, p = (f ? vc(r.height) : r.height) / u;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const oA = /* @__PURE__ */ Ei(0);
function uC(n) {
  const o = Vt(n);
  return !vg() || !o.visualViewport ? oA : {
    x: o.visualViewport.offsetLeft,
    y: o.visualViewport.offsetTop
  };
}
function lA(n, o, r) {
  return o === void 0 && (o = !1), !!r && o && r === Vt(n);
}
function Wo(n, o, r, a) {
  o === void 0 && (o = !1), r === void 0 && (r = !1);
  const u = n.getBoundingClientRect(), f = hg(n);
  let d = Ei(1);
  o && (a ? Yn(a) && (d = Jl(a)) : d = Jl(n));
  const p = lA(f, r, a) ? uC(f) : Ei(0);
  let g = (u.left + p.x) / d.x, y = (u.top + p.y) / d.y, b = u.width / d.x, h = u.height / d.y;
  if (f && a) {
    const S = Vt(f), _ = Yn(a) ? Vt(a) : a;
    let w = S, R = Op(w);
    for (; R && _ !== w; ) {
      const T = Jl(R), E = R.getBoundingClientRect(), H = Xn(R), z = E.left + (R.clientLeft + parseFloat(H.paddingLeft)) * T.x, P = E.top + (R.clientTop + parseFloat(H.paddingTop)) * T.y;
      g *= T.x, y *= T.y, b *= T.x, h *= T.y, g += z, y += P, w = Vt(R), R = Op(w);
    }
  }
  return yc({
    width: b,
    height: h,
    x: g,
    y
  });
}
function Hc(n, o) {
  const r = Pc(n).scrollLeft;
  return o ? o.left + r : Wo(Pi(n)).left + r;
}
function cC(n, o) {
  const r = n.getBoundingClientRect(), a = r.left + o.scrollLeft - Hc(n, r), u = r.top + o.scrollTop;
  return {
    x: a,
    y: u
  };
}
function rA(n) {
  let {
    elements: o,
    rect: r,
    offsetParent: a,
    strategy: u
  } = n;
  const f = u === "fixed", d = Pi(a), p = o ? jc(o.floating) : !1;
  if (a === d || p && f)
    return r;
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = Ei(1);
  const b = Ei(0), h = Co(a);
  if ((h || !f) && ((lr(a) !== "body" || zc(d)) && (g = Pc(a)), h)) {
    const _ = Wo(a);
    y = Jl(a), b.x = _.x + a.clientLeft, b.y = _.y + a.clientTop;
  }
  const S = d && !h && !f ? cC(d, g) : Ei(0);
  return {
    width: r.width * y.x,
    height: r.height * y.y,
    x: r.x * y.x - g.scrollLeft * y.x + b.x + S.x,
    y: r.y * y.y - g.scrollTop * y.y + b.y + S.y
  };
}
function aA(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function uA(n) {
  const o = Pc(n), r = n.ownerDocument.body, a = wi(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), u = wi(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -o.scrollLeft + Hc(n);
  const d = -o.scrollTop;
  return Xn(r).direction === "rtl" && (f += wi(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: u,
    x: f,
    y: d
  };
}
const cA = 25;
function sA(n, o, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", u = Vt(n), f = Pi(n), d = u.visualViewport;
  let p = f.clientWidth, g = f.clientHeight, y = 0, b = 0;
  if (d) {
    const S = !vg() || o === "fixed";
    a ? S || (y = -d.offsetLeft, b = -d.offsetTop) : (p = d.width, g = d.height, S && (y = d.offsetLeft, b = d.offsetTop));
  }
  if (Hc(f) <= 0) {
    const S = f.ownerDocument, _ = S.body, w = getComputedStyle(_), R = S.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, T = Math.abs(f.clientWidth - _.clientWidth - R), E = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? T / 2 : T;
    E <= cA && (p -= E);
  }
  return {
    width: p,
    height: g,
    x: y,
    y: b
  };
}
function fA(n, o) {
  const r = Wo(n, !0, o === "fixed"), a = r.top + n.clientTop, u = r.left + n.clientLeft, f = Jl(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, g = u * f.x, y = a * f.y;
  return {
    width: d,
    height: p,
    x: g,
    y
  };
}
function X0(n, o, r) {
  let a;
  if (o === "viewport" || o === "layoutViewport")
    a = sA(n, r, o);
  else if (o === "document")
    a = uA(Pi(n));
  else if (Yn(o))
    a = fA(o, r);
  else {
    const u = uC(n);
    a = {
      x: o.x - u.x,
      y: o.y - u.y,
      width: o.width,
      height: o.height
    };
  }
  return yc(a);
}
function dA(n, o) {
  const r = o.get(n);
  if (r)
    return r;
  let a = fa(n, [], !1).filter((p) => Yn(p) && lr(p) !== "body"), u = null;
  const f = Xn(n).position === "fixed";
  let d = f ? Jo(n) : n;
  for (; Yn(d) && !sa(d); ) {
    const p = Xn(d), g = mg(d), y = u ? u.position : f ? "fixed" : "";
    !g && (y === "fixed" || y === "absolute" && p.position === "static") ? a = a.filter((h) => h !== d) : u = p, d = Jo(d);
  }
  return o.set(n, a), a;
}
function pA(n) {
  let {
    element: o,
    boundary: r,
    rootBoundary: a,
    strategy: u
  } = n;
  const d = [...r === "clippingAncestors" ? jc(o) ? [] : dA(o, this._c) : [].concat(r), a], p = X0(o, d[0], u);
  let g = p.top, y = p.right, b = p.bottom, h = p.left;
  for (let S = 1; S < d.length; S++) {
    const _ = X0(o, d[S], u);
    g = wi(_.top, g), y = xo(_.right, y), b = xo(_.bottom, b), h = wi(_.left, h);
  }
  return {
    width: y - h,
    height: b - g,
    x: h,
    y: g
  };
}
function gA(n) {
  const {
    width: o,
    height: r
  } = aC(n);
  return {
    width: o,
    height: r
  };
}
function mA(n, o, r) {
  const a = Co(o), u = Pi(o), f = r === "fixed", d = Wo(n, !0, f, o);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const g = Ei(0);
  if ((a || !f) && ((lr(o) !== "body" || zc(u)) && (p = Pc(o)), a)) {
    const S = Wo(o, !0, f, o);
    g.x = S.x + o.clientLeft, g.y = S.y + o.clientTop;
  }
  !a && u && (g.x = Hc(u));
  const y = u && !a && !f ? cC(u, p) : Ei(0), b = d.left + p.scrollLeft - g.x - y.x, h = d.top + p.scrollTop - g.y - y.y;
  return {
    x: b,
    y: h,
    width: d.width,
    height: d.height
  };
}
function Jd(n) {
  return Xn(n).position === "static";
}
function Z0(n, o) {
  if (!Co(n) || Xn(n).position === "fixed")
    return null;
  if (o)
    return o(n);
  let r = n.offsetParent;
  return Pi(n) === r && (r = r.ownerDocument.body), r;
}
function sC(n, o) {
  const r = Vt(n);
  if (jc(n))
    return r;
  if (!Co(n)) {
    let u = Jo(n);
    for (; u && !sa(u); ) {
      if (Yn(u) && !Jd(u))
        return u;
      u = Jo(u);
    }
    return r;
  }
  let a = Z0(n, o);
  for (; a && eA(a) && Jd(a); )
    a = Z0(a, o);
  return a && sa(a) && Jd(a) && !mg(a) ? r : a || iA(n) || r;
}
const vA = async function(n) {
  const o = this.getOffsetParent || sC, r = this.getDimensions, a = await r(n.floating);
  return {
    reference: mA(n.reference, await o(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function hA(n) {
  return Xn(n).direction === "rtl";
}
const yA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: rA,
  getDocumentElement: Pi,
  getClippingRect: pA,
  getOffsetParent: sC,
  getElementRects: vA,
  getClientRects: aA,
  getDimensions: gA,
  getScale: Jl,
  isElement: Yn,
  isRTL: hA
};
function fC(n, o) {
  return n.x === o.x && n.y === o.y && n.width === o.width && n.height === o.height;
}
function xA(n, o, r) {
  let a = null, u;
  const f = Pi(n);
  function d() {
    var b;
    clearTimeout(u), (b = a) == null || b.disconnect(), a = null;
  }
  function p(b, h) {
    b === void 0 && (b = !1), h === void 0 && (h = 1), d();
    const S = n.getBoundingClientRect(), {
      left: _,
      top: w,
      width: R,
      height: T
    } = S;
    if (b || o(), !R || !T)
      return;
    const E = tc(w), H = tc(f.clientWidth - (_ + R)), z = tc(f.clientHeight - (w + T)), P = tc(_), V = {
      rootMargin: -E + "px " + -H + "px " + -z + "px " + -P + "px",
      threshold: wi(0, xo(1, h)) || 1
    };
    let $ = !0;
    function K(N) {
      const G = N[0].intersectionRatio;
      if (!fC(S, n.getBoundingClientRect()))
        return p();
      if (G !== h) {
        if (!$)
          return p();
        G ? p(!1, G) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      $ = !1;
    }
    try {
      a = new IntersectionObserver(K, {
        ...V,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(K, V);
    }
    a.observe(n);
  }
  const g = Vt(n), y = () => p(r);
  return g.addEventListener("resize", y), p(!0), () => {
    g.removeEventListener("resize", y), d();
  };
}
function SA(n, o, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: g = !1
  } = a, y = hg(n), b = u || f ? [...y ? fa(y) : [], ...o ? fa(o) : []] : [];
  b.forEach((E) => {
    u && E.addEventListener("scroll", r), f && E.addEventListener("resize", r);
  });
  const h = y && p ? xA(y, r, f) : null;
  let S = -1, _ = null;
  d && (_ = new ResizeObserver((E) => {
    let [H] = E;
    H && H.target === y && _ && o && (_.unobserve(o), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var z;
      (z = _) == null || z.observe(o);
    })), r();
  }), y && !g && _.observe(y), o && _.observe(o));
  let w, R = g ? Wo(n) : null;
  g && T();
  function T() {
    const E = Wo(n);
    R && !fC(R, E) && r(), R = E, w = requestAnimationFrame(T);
  }
  return r(), () => {
    var E;
    b.forEach((H) => {
      u && H.removeEventListener("scroll", r), f && H.removeEventListener("resize", r);
    }), h == null || h(), (E = _) == null || E.disconnect(), _ = null, g && cancelAnimationFrame(w);
  };
}
const bA = ZM, CA = QM, _A = KM, RA = WM, wA = YM, Q0 = FM, EA = JM, TA = (n, o, r) => {
  const a = /* @__PURE__ */ new Map(), u = r ?? {}, f = {
    ...yA,
    ...u.platform,
    _c: a
  };
  return qM(n, o, {
    ...u,
    platform: f
  });
};
var OA = typeof document < "u", DA = function() {
}, sc = OA ? v.useLayoutEffect : DA;
function xc(n, o) {
  if (n === o)
    return !0;
  if (typeof n != typeof o)
    return !1;
  if (typeof n == "function" && n.toString() === o.toString())
    return !0;
  let r, a, u;
  if (n && o && typeof n == "object") {
    if (Array.isArray(n)) {
      if (r = n.length, r !== o.length) return !1;
      for (a = r; a-- !== 0; )
        if (!xc(n[a], o[a]))
          return !1;
      return !0;
    }
    if (u = Object.keys(n), r = u.length, r !== Object.keys(o).length)
      return !1;
    for (a = r; a-- !== 0; )
      if (!{}.hasOwnProperty.call(o, u[a]))
        return !1;
    for (a = r; a-- !== 0; ) {
      const f = u[a];
      if (!(f === "_owner" && n.$$typeof) && !xc(n[f], o[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && o !== o;
}
function dC(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function J0(n, o) {
  const r = dC(n);
  return Math.round(o * r) / r;
}
function Wd(n) {
  const o = v.useRef(n);
  return sc(() => {
    o.current = n;
  }), o;
}
function MA(n) {
  n === void 0 && (n = {});
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: a = [],
    platform: u,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: g,
    open: y
  } = n, [b, h] = v.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: o,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = v.useState(a);
  xc(S, a) || _(a);
  const [w, R] = v.useState(null), [T, E] = v.useState(null), H = v.useCallback((ee) => {
    ee !== V.current && (V.current = ee, R(ee));
  }, []), z = v.useCallback((ee) => {
    ee !== $.current && ($.current = ee, E(ee));
  }, []), P = f || w, A = d || T, V = v.useRef(null), $ = v.useRef(null), K = v.useRef(b), N = g != null, G = Wd(g), F = Wd(u), Z = Wd(y), ce = v.useCallback(() => {
    if (!V.current || !$.current)
      return;
    const ee = {
      placement: o,
      strategy: r,
      middleware: S
    };
    F.current && (ee.platform = F.current), TA(V.current, $.current, ee).then((ae) => {
      const te = {
        ...ae,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: Z.current !== !1
      };
      se.current && !xc(K.current, te) && (K.current = te, on.flushSync(() => {
        h(te);
      }));
    });
  }, [S, o, r, F, Z]);
  sc(() => {
    y === !1 && K.current.isPositioned && (K.current.isPositioned = !1, h((ee) => ({
      ...ee,
      isPositioned: !1
    })));
  }, [y]);
  const se = v.useRef(!1);
  sc(() => (se.current = !0, () => {
    se.current = !1;
  }), []), sc(() => {
    if (P && (V.current = P), A && ($.current = A), P && A) {
      if (G.current)
        return G.current(P, A, ce);
      ce();
    }
  }, [P, A, ce, G, N]);
  const pe = v.useMemo(() => ({
    reference: V,
    floating: $,
    setReference: H,
    setFloating: z
  }), [H, z]), Q = v.useMemo(() => ({
    reference: P,
    floating: A
  }), [P, A]), ie = v.useMemo(() => {
    const ee = {
      position: r,
      left: 0,
      top: 0
    };
    if (!Q.floating)
      return ee;
    const ae = J0(Q.floating, b.x), te = J0(Q.floating, b.y);
    return p ? {
      ...ee,
      transform: "translate(" + ae + "px, " + te + "px)",
      ...dC(Q.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: ae,
      top: te
    };
  }, [r, p, Q.floating, b.x, b.y]);
  return v.useMemo(() => ({
    ...b,
    update: ce,
    refs: pe,
    elements: Q,
    floatingStyles: ie
  }), [b, ce, pe, Q, ie]);
}
const AA = (n) => {
  function o(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(r) {
      const {
        element: a,
        padding: u
      } = typeof n == "function" ? n(r) : n;
      return a && o(a) ? a.current != null ? Q0({
        element: a.current,
        padding: u
      }).fn(r) : {} : a ? Q0({
        element: a,
        padding: u
      }).fn(r) : {};
    }
  };
}, NA = (n, o) => {
  const r = bA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, zA = (n, o) => {
  const r = CA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, jA = (n, o) => ({
  fn: EA(n).fn,
  options: [n, o]
}), PA = (n, o) => {
  const r = _A(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, HA = (n, o) => {
  const r = RA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, UA = (n, o) => {
  const r = wA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, LA = (n, o) => {
  const r = AA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
};
var $A = Object.defineProperty, yg = (n, o) => $A(n, "name", { value: o, configurable: !0 });
function Dp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
yg(Dp, "setRef");
function pC(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Dp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Dp(n[u], null);
        }
      };
  };
}
yg(pC, "composeRefs");
function Uc(...n) {
  return v.useCallback(pC(...n), n);
}
yg(Uc, "useComposedRefs");
var VA = Object.defineProperty, xn = (n, o) => VA(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function BA(n, o) {
  const r = v.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ xn((f) => {
    const { children: d, ...p } = f, g = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = v.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return xn(u, "useContext"), [a, u];
}
xn(BA, "createContext");
// @__NO_SIDE_EFFECTS__
function gC(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ xn((h) => {
      var E;
      const { scope: S, children: _, ...w } = h, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(h, S, _ = {}) {
      var E;
      const { optional: w = !1 } = _, R = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[g]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return xn(b, "useContext"), [y, b];
  }
  xn(a, "createContext");
  const u = /* @__PURE__ */ xn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ xn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, mC(u, ...o)];
}
xn(gC, "createContextScope");
function mC(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ xn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ xn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: y }) => {
        const h = g(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
xn(mC, "composeContextScopes");
var IA = Object.defineProperty, ii = (n, o) => IA(n, "name", { value: o, configurable: !0 }), W0 = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function vC(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (SC(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof W0 == "function"; )
          R = W0(R._payload);
        d = GA(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? xC(d) : void 0, b = Uc(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? FA(n) : qA(n)
        );
      return u;
    }
    const h = yC(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
ii(vC, "createSlot");
var hC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kA(n) {
  const o = /* @__PURE__ */ ii((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = hC, o;
}
ii(kA, "createSlottable");
var GA = /* @__PURE__ */ ii((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function yC(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = bC(f, u));
  }
  return { ...n, ...r };
}
ii(yC, "mergeProps");
function xC(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ii(xC, "getElementRef");
function SC(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === hC;
}
ii(SC, "isSlottable");
function bC(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
ii(bC, "concatAriaDescribedby");
var qA = /* @__PURE__ */ ii((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), FA = /* @__PURE__ */ ii((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), KA = Object.defineProperty, YA = (n, o) => KA(n, "name", { value: o, configurable: !0 }), XA = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], CC = XA.reduce((n, o) => {
  const r = /* @__PURE__ */ vC(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function ZA(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
YA(ZA, "dispatchDiscreteCustomEvent");
var QA = Object.defineProperty, JA = (n, o) => QA(n, "name", { value: o, configurable: !0 });
function _C(n) {
  const [o, r] = v.useState(void 0);
  return it(() => {
    if (n) {
      r({ width: n.offsetWidth, height: n.offsetHeight });
      let a = 0;
      const u = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(a), a = window.requestAnimationFrame(() => {
          let p, g;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, b = Array.isArray(y) ? y[0] : y;
            p = b.inlineSize, g = b.blockSize;
          } else
            p = n.offsetWidth, g = n.offsetHeight;
          r({ width: p, height: g });
        });
      });
      return u.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(a), u.unobserve(n);
      };
    } else
      r(void 0);
  }, [n]), o;
}
JA(_C, "useSize");
var WA = Object.defineProperty, mo = (n, o) => WA(n, "name", { value: o, configurable: !0 }), ex = {
  Partial: "partial"
}, tx = {
  Optimized: "optimized",
  Always: "always"
}, RC = "Popper", [wC, EC] = /* @__PURE__ */ gC(RC), [e2, TC] = wC(RC), t2 = /* @__PURE__ */ mo((n) => {
  const { __scopePopper: o, children: r } = n, [a, u] = v.useState(null), [f, d] = v.useState(void 0);
  return /* @__PURE__ */ x.jsx(
    e2,
    {
      scope: o,
      anchor: a,
      onAnchorChange: u,
      placementState: f,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), n2 = "PopperAnchor", i2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ mo(function(o, r) {
    const { __scopePopper: a, virtualRef: u, ...f } = o, d = TC(n2, a), p = v.useRef(null), g = d.onAnchorChange, y = v.useCallback(
      (R) => {
        p.current = R, R && g(R);
      },
      [g]
    ), b = Uc(r, y), h = v.useRef(null);
    v.useEffect(() => {
      if (!u)
        return;
      const R = h.current;
      h.current = u.current, R !== h.current && g(h.current);
    });
    const S = d.placementState && Lc(d.placementState), _ = S == null ? void 0 : S[0], w = S == null ? void 0 : S[1];
    return u ? null : /* @__PURE__ */ x.jsx(
      CC.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": w,
        ...f,
        ref: b
      }
    );
  }, "PopperAnchor")
), OC = "PopperContent", [o2, PN] = wC(OC), l2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ mo(function(o, r) {
    var be, q, W, le, me, Re, Oe;
    const {
      __scopePopper: a,
      side: u = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: g = 0,
      avoidCollisions: y = !0,
      collisionBoundary: b = [],
      collisionPadding: h = 0,
      sticky: S = ex.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: w = tx.Optimized,
      onPlaced: R,
      ...T
    } = o, E = TC(OC, a), [H, z] = v.useState(null), P = Uc(r, z), [A, V] = v.useState(null), $ = _C(A), K = ($ == null ? void 0 : $.width) ?? 0, N = ($ == null ? void 0 : $.height) ?? 0, G = u + (d !== "center" ? "-" + d : ""), F = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, Z = Array.isArray(b) ? b : [b], ce = Z.length > 0, se = {
      padding: F,
      boundary: Z.filter(DC),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ce
    }, { refs: pe, floatingStyles: Q, placement: ie, isPositioned: ee, middlewareData: ae } = MA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: G,
      whileElementsMounted: /* @__PURE__ */ mo((...dt) => SA(...dt, {
        animationFrame: w === tx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: E.anchor
      },
      middleware: [
        NA({ mainAxis: f + N, alignmentAxis: p }),
        y && zA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === ex.Partial ? { limiter: jA() } : {},
          ...se
        }),
        y && PA({ ...se }),
        HA({
          ...se,
          apply: /* @__PURE__ */ mo(({ elements: dt, rects: Ye, availableWidth: ze, availableHeight: ln }) => {
            const { width: Ro, height: An } = Ye.reference, li = dt.floating.style;
            li.setProperty("--radix-popper-available-width", `${ze}px`), li.setProperty("--radix-popper-available-height", `${ln}px`), li.setProperty("--radix-popper-anchor-width", `${Ro}px`), li.setProperty("--radix-popper-anchor-height", `${An}px`);
          }, "apply")
        }),
        A && LA({ element: A, padding: g }),
        r2({ arrowWidth: K, arrowHeight: N }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        UA(
          ce ? { strategy: "referenceHidden", ...se } : {
            strategy: "referenceHidden",
            padding: se.padding,
            altBoundary: se.altBoundary
          }
        )
      ]
    }), te = E.setPlacementState;
    it(() => (te(ie), () => {
      te(void 0);
    }), [ie, te]);
    const [ye, Ae] = Lc(ie), Le = Kn(R);
    it(() => {
      ee && (Le == null || Le());
    }, [ee, Le]);
    const M = (be = ae.arrow) == null ? void 0 : be.x, J = (q = ae.arrow) == null ? void 0 : q.y, oe = ((W = ae.arrow) == null ? void 0 : W.centerOffset) !== 0, [re, Se] = v.useState();
    return it(() => {
      H && Se(window.getComputedStyle(H).zIndex);
    }, [H]), /* @__PURE__ */ x.jsx(
      "div",
      {
        ref: pe.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Q,
          transform: ee ? Q.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: re,
          "--radix-popper-transform-origin": [
            (le = ae.transformOrigin) == null ? void 0 : le.x,
            (me = ae.transformOrigin) == null ? void 0 : me.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = ae.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: o.dir,
        children: /* @__PURE__ */ x.jsx(
          o2,
          {
            scope: a,
            placedSide: ye,
            placedAlign: Ae,
            onArrowChange: V,
            arrowX: M,
            arrowY: J,
            shouldHideArrow: oe,
            children: /* @__PURE__ */ x.jsx(
              CC.div,
              {
                "data-side": ye,
                "data-align": Ae,
                ...T,
                ref: P,
                style: {
                  ...T.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: ee ? (Oe = T.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function DC(n) {
  return n !== null;
}
mo(DC, "isNotNull");
var r2 = /* @__PURE__ */ mo((n) => ({
  name: "transformOrigin",
  options: n,
  fn(o) {
    var T, E, H;
    const { placement: r, rects: a, middlewareData: u } = o, d = ((T = u.arrow) == null ? void 0 : T.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, g = d ? 0 : n.arrowHeight, [y, b] = Lc(r), h = { start: "0%", center: "50%", end: "100%" }[b], S = (((E = u.arrow) == null ? void 0 : E.x) ?? 0) + p / 2, _ = (((H = u.arrow) == null ? void 0 : H.y) ?? 0) + g / 2;
    let w = "", R = "";
    return y === "bottom" ? (w = d ? h : `${S}px`, R = `${-g}px`) : y === "top" ? (w = d ? h : `${S}px`, R = `${a.floating.height + g}px`) : y === "right" ? (w = `${-g}px`, R = d ? h : `${_}px`) : y === "left" && (w = `${a.floating.width + g}px`, R = d ? h : `${_}px`), { data: { x: w, y: R } };
  }
}), "transformOrigin");
function Lc(n) {
  const [o, r = "center"] = n.split("-");
  return [o, r];
}
mo(Lc, "getSideAndAlignFromPlacement");
var a2 = Object.defineProperty, oi = (n, o) => a2(n, "name", { value: o, configurable: !0 }), nx = Bt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function xg(n) {
  const o = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = bo(u), v.Children.forEach(u, (S) => {
      var _;
      if (zC(S)) {
        p = !0;
        const w = S;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof nx == "function"; )
          R = nx(R._payload);
        d = c2(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(S);
    }), d ? d = v.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? NC(d) : void 0, b = ni(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? f2(n) : s2(n)
        );
      return u;
    }
    const h = AC(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? b : y), v.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
oi(xg, "createSlot");
var MC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function u2(n) {
  const o = /* @__PURE__ */ oi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = MC, o;
}
oi(u2, "createSlottable");
var c2 = /* @__PURE__ */ oi((n, o) => "child" in n.props ? v.isValidElement(o) ? v.cloneElement(o, void 0, n.props.children(o.props.children)) : null : v.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function AC(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = jC(f, u));
  }
  return { ...n, ...r };
}
oi(AC, "mergeProps");
function NC(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
oi(NC, "getElementRef");
function zC(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === MC;
}
oi(zC, "isSlottable");
function jC(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
oi(jC, "concatAriaDescribedby");
var s2 = /* @__PURE__ */ oi((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), f2 = /* @__PURE__ */ oi((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), d2 = Object.defineProperty, p2 = (n, o) => d2(n, "name", { value: o, configurable: !0 }), g2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Hi = g2.reduce((n, o) => {
  const r = /* @__PURE__ */ xg(`Primitive.${o}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function m2(n, o) {
  n && on.flushSync(() => n.dispatchEvent(o));
}
p2(m2, "dispatchDiscreteCustomEvent");
var v2 = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), h2 = Object.defineProperty, PC = (n, o) => h2(n, "name", { value: o, configurable: !0 });
function y2(n, o) {
  return n.width === o.width && n.height === o.height && n.top === o.top && n.right === o.right && n.bottom === o.bottom && n.left === o.left;
}
PC(y2, "rectEquals");
function Mp(n, [o, r]) {
  return Math.min(r, Math.max(o, n));
}
PC(Mp, "clamp");
var x2 = Object.defineProperty, Ie = (n, o) => x2(n, "name", { value: o, configurable: !0 }), ix = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, S2 = {
  RTL: "rtl"
}, b2 = [" ", "Enter", "ArrowUp", "ArrowDown"], C2 = [" ", "Enter"], tr = "Select", [$c, Sg, _2] = /* @__PURE__ */ Fb(tr), [tl, HN] = /* @__PURE__ */ Wb(tr, [
  _2,
  EC
]), bg = EC(), [R2, _o] = tl(tr), [w2, E2] = tl(tr);
function HC(n) {
  const {
    __scopeSelect: o,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    value: d,
    defaultValue: p,
    onValueChange: g,
    dir: y,
    name: b,
    autoComplete: h,
    disabled: S,
    required: _,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: R
  } = n, T = bg(o), [E, H] = v.useState(null), [z, P] = v.useState(null), [A, V] = v.useState(!1), $ = tC(y), [K, N] = mc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: tr
  }), [G, F] = mc({
    prop: d,
    defaultProp: p,
    onChange: g,
    caller: tr
  }), Z = v.useRef(null), ce = v.useRef(!1), [se, pe] = v.useState(null), Q = /* @__PURE__ */ Ie((oe) => {
    pe({
      value: oe,
      hasConsumerStoppedPropagation: ce.current
    }), F(oe);
  }, "handleUserSelect"), ie = v.useRef(G);
  v.useEffect(() => {
    const oe = w ? E == null ? void 0 : E.ownerDocument.getElementById(w) : E == null ? void 0 : E.form;
    if (oe instanceof HTMLFormElement) {
      const re = /* @__PURE__ */ Ie(() => F(ie.current), "reset");
      return oe.addEventListener("reset", re), () => oe.removeEventListener("reset", re);
    }
  }, [w, E, F]);
  const ee = E ? !!w || !!E.closest("form") : !0, [ae, te] = v.useState(/* @__PURE__ */ new Set()), ye = er(), Ae = Array.from(ae).map((oe) => oe.props.value).join(";"), Le = v.useCallback((oe) => {
    te((re) => new Set(re).add(oe));
  }, []), M = v.useCallback((oe) => {
    te((re) => {
      const Se = new Set(re);
      return Se.delete(oe), Se;
    });
  }, []), J = {
    required: _,
    trigger: E,
    onTriggerChange: H,
    valueNode: z,
    onValueNodeChange: P,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: V,
    contentId: ye,
    value: G,
    onValueChange: F,
    hasConsumerStoppedPropagationRef: ce,
    userSelection: se,
    onUserSelect: Q,
    open: K,
    onOpenChange: N,
    dir: $,
    triggerPointerDownPosRef: Z,
    disabled: S,
    name: b,
    autoComplete: h,
    form: w,
    nativeOptions: ae,
    nativeSelectKey: Ae,
    isFormControl: ee
  };
  return /* @__PURE__ */ x.jsx(t2, { ...T, children: /* @__PURE__ */ x.jsx(R2, { scope: o, ...J, children: /* @__PURE__ */ x.jsx($c.Provider, { scope: o, children: /* @__PURE__ */ x.jsx(
    w2,
    {
      scope: o,
      onNativeOptionAdd: Le,
      onNativeOptionRemove: M,
      children: $C(R) ? R(J) : r
    }
  ) }) }) });
}
Ie(HC, "SelectProvider");
var T2 = /* @__PURE__ */ Ie((n) => {
  const { __scopeSelect: o, children: r, ...a } = n;
  return /* @__PURE__ */ x.jsx(
    HC,
    {
      __scopeSelect: o,
      ...a,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        r,
        u ? /* @__PURE__ */ x.jsx(
          J2,
          {
            __scopeSelect: o
          }
        ) : null
      ] })
    }
  );
}, "Select"), O2 = "SelectTrigger", D2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, disabled: u = !1, ...f } = o, d = bg(a), p = _o(O2, a), g = p.disabled || u, y = ni(r, p.onTriggerChange), b = Sg(a), h = v.useRef("touch"), [S, _, w] = Cg((T) => {
      const E = b().filter((P) => !P.disabled), H = E.find((P) => P.value === p.value), z = _g(E, T, H);
      z !== void 0 && p.onUserSelect(z.value);
    }), R = /* @__PURE__ */ Ie((T) => {
      g || (p.onOpenChange(!0), w()), T && (p.triggerPointerDownPosRef.current = {
        x: Math.round(T.pageX),
        y: Math.round(T.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ x.jsx(i2, { asChild: !0, ...d, children: /* @__PURE__ */ x.jsx(
      Hi.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: g,
        "data-disabled": g ? "" : void 0,
        "data-placeholder": ga(p.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: et(f.onClick, (T) => {
          T.currentTarget.focus(), h.current !== "mouse" && R(T);
        }),
        onPointerDown: et(f.onPointerDown, (T) => {
          h.current = T.pointerType;
          const E = T.target;
          E.hasPointerCapture(T.pointerId) && E.releasePointerCapture(T.pointerId), T.button === 0 && T.ctrlKey === !1 && T.pointerType === "mouse" && (R(T), T.preventDefault());
        }),
        onKeyDown: et(f.onKeyDown, (T) => {
          const E = S.current !== "";
          !(T.ctrlKey || T.altKey || T.metaKey) && T.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = T.isPropagationStopped(), _(T.key)), !(E && T.key === " ") && b2.includes(T.key) && (R(), T.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), M2 = "SelectValue", A2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, className: u, style: f, children: d, placeholder: p = "", ...g } = o, y = _o(M2, a), { onValueNodeHasChildrenChange: b } = y, h = d !== void 0, S = ni(r, y.onValueNodeChange);
    it(() => {
      b(h);
    }, [b, h]);
    const _ = ga(y.value);
    return /* @__PURE__ */ x.jsx(
      Hi.span,
      {
        ...g,
        asChild: _ ? !1 : g.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ x.jsx(v.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), N2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, children: u, ...f } = o;
    return /* @__PURE__ */ x.jsx(Hi.span, { "aria-hidden": !0, ...f, ref: r, children: u || "▼" });
  }, "SelectIcon")
), z2 = "SelectPortal", [j2, P2] = tl(z2, {
  forceMount: void 0
}), H2 = /* @__PURE__ */ Ie((n) => {
  const { __scopeSelect: o, forceMount: r, ...a } = n;
  return /* @__PURE__ */ x.jsx(j2, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ x.jsx(bb, { asChild: !0, ...a }) });
}, "SelectPortal"), el = "SelectContent", U2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const a = P2(el, o.__scopeSelect), { forceMount: u = a.forceMount, ...f } = o, d = _o(el, o.__scopeSelect), [p, g] = v.useState();
    return it(() => {
      g(new DocumentFragment());
    }, []), /* @__PURE__ */ x.jsx(Tc, { present: u || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ x.jsx(V2, { ...f, ref: r }) : /* @__PURE__ */ x.jsx(L2, { ...f, fragment: p }) });
  }, "SelectContent")
), L2 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ie(function(o, r) {
  const { __scopeSelect: a, children: u, fragment: f } = o;
  return f ? on.createPortal(
    /* @__PURE__ */ x.jsx(UC, { scope: a, children: /* @__PURE__ */ x.jsx($c.Slot, { scope: a, children: /* @__PURE__ */ x.jsx("div", { ref: r, children: u }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), En = 10, [UC, Vc] = tl(el), $2 = /* @__PURE__ */ xg("SelectContent.RemoveScroll"), V2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a } = o, {
      position: u = ix.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: g,
      sideOffset: y,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: R,
      hideWhenDetached: T,
      avoidCollisions: E,
      //
      ...H
    } = o, z = _o(el, a), [P, A] = v.useState(null), [V, $] = v.useState(null), K = ni(r, A), [N, G] = v.useState(null), [F, Z] = v.useState(
      null
    ), ce = Sg(a), [se, pe] = v.useState(!1), Q = v.useRef(!1), ie = v.useRef(!1), ee = v.useRef(!1);
    v.useEffect(() => {
      if (P) {
        const q = P.ownerDocument;
        return Mc(/* @__PURE__ */ new Set([P]), q.body);
      }
    }, [P]), Dc();
    const ae = v.useCallback(
      (q) => {
        const [W, ...le] = ce().map((Oe) => Oe.ref.current), [me] = le.slice(-1), Re = document.activeElement;
        for (const Oe of q)
          if (Oe === Re || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === W && V && (V.scrollTop = 0), Oe === me && V && (V.scrollTop = V.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Re)) return;
      },
      [ce, V]
    ), te = v.useCallback(
      () => ae([N, P]),
      [ae, N, P]
    );
    v.useEffect(() => {
      se && te();
    }, [se, te]);
    const { onOpenChange: ye, triggerPointerDownPosRef: Ae } = z;
    v.useEffect(() => {
      if (P) {
        let q = { x: 0, y: 0 };
        const W = /* @__PURE__ */ Ie((me) => {
          var Re, Oe;
          q = {
            x: Math.abs(Math.round(me.pageX) - (((Re = Ae.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(me.pageY) - (((Oe = Ae.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), le = /* @__PURE__ */ Ie((me) => {
          q.x <= 10 && q.y <= 10 ? me.preventDefault() : me.composedPath().includes(P) || ye(!1), document.removeEventListener("pointermove", W), Ae.current = null;
        }, "handlePointerUp");
        return Ae.current !== null && (document.addEventListener("pointermove", W), document.addEventListener("pointerup", le, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", W), document.removeEventListener("pointerup", le, { capture: !0 });
        };
      }
    }, [P, ye, Ae]), v.useEffect(() => {
      const q = /* @__PURE__ */ Ie(() => ye(!1), "close");
      return window.addEventListener("blur", q), window.addEventListener("resize", q), () => {
        window.removeEventListener("blur", q), window.removeEventListener("resize", q);
      };
    }, [ye]);
    const [Le, M] = Cg((q) => {
      const W = ce().filter((Re) => !Re.disabled), le = W.find((Re) => Re.ref.current === document.activeElement), me = _g(W, q, le);
      me && setTimeout(() => {
        var Re;
        return (Re = me.ref.current) == null ? void 0 : Re.focus();
      });
    }), J = v.useCallback(
      (q, W, le) => {
        const me = !ie.current;
        me && (ie.current = !0);
        const Re = !Q.current && !le;
        z.value !== void 0 && z.value === W || Re ? (G(q), Re && (Q.current = !0)) : me && G(q);
      },
      [z.value]
    ), oe = v.useCallback(() => P == null ? void 0 : P.focus(), [P]), re = v.useCallback(
      (q, W, le) => {
        if (!q) return;
        const me = !ee.current;
        me && (ee.current = !0);
        const Re = !Q.current && !le;
        (z.value !== void 0 && z.value === W || Re || me) && Z(q);
      },
      [z.value]
    ), Se = u === ix.Popper ? ox : B2, be = Se === ox ? {
      side: g,
      sideOffset: y,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: R,
      hideWhenDetached: T,
      avoidCollisions: E
    } : {};
    return /* @__PURE__ */ x.jsx(
      UC,
      {
        scope: a,
        content: P,
        viewport: V,
        onViewportChange: $,
        itemRefCallback: J,
        selectedItem: N,
        onItemLeave: oe,
        itemTextRefCallback: re,
        focusSelectedItem: te,
        selectedItemText: F,
        position: u,
        isPositioned: se,
        searchRef: Le,
        children: /* @__PURE__ */ x.jsx(wc, { as: $2, allowPinchZoom: !0, children: /* @__PURE__ */ x.jsx(
          ib,
          {
            asChild: !0,
            trapped: z.open,
            onMountAutoFocus: (q) => {
              q.preventDefault();
            },
            onUnmountAutoFocus: et(f, (q) => {
              var W;
              (W = z.trigger) == null || W.focus({ preventScroll: !0 }), q.preventDefault();
            }),
            children: /* @__PURE__ */ x.jsx(
              FS,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (q) => q.preventDefault(),
                onDismiss: () => z.onOpenChange(!1),
                children: /* @__PURE__ */ x.jsx(
                  Se,
                  {
                    role: "listbox",
                    id: z.contentId,
                    "data-state": z.open ? "open" : "closed",
                    dir: z.dir,
                    onContextMenu: (q) => q.preventDefault(),
                    ...H,
                    ...be,
                    onPlaced: () => pe(!0),
                    ref: K,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...H.style
                    },
                    onKeyDown: et(H.onKeyDown, (q) => {
                      const W = q.ctrlKey || q.altKey || q.metaKey;
                      if (q.key === "Tab" && q.preventDefault(), !W && q.key.length === 1 && M(q.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(q.key)) {
                        let me = ce().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(q.key) && (me = me.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(q.key)) {
                          const Re = q.target, Oe = me.indexOf(Re);
                          me = me.slice(Oe + 1);
                        }
                        setTimeout(() => ae(me)), q.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), B2 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ie(function(o, r) {
  const { __scopeSelect: a, onPlaced: u, ...f } = o, d = _o(el, a), p = Vc(el, a), [g, y] = v.useState(null), [b, h] = v.useState(null), S = ni(r, h), _ = Sg(a), w = v.useRef(!1), R = v.useRef(!0), { viewport: T, selectedItem: E, selectedItemText: H, focusSelectedItem: z } = p, P = v.useCallback(() => {
    if (d.trigger && d.valueNode && g && b && T && E && H) {
      const K = d.trigger.getBoundingClientRect(), N = b.getBoundingClientRect(), G = d.valueNode.getBoundingClientRect(), F = H.getBoundingClientRect();
      if (d.dir !== S2.RTL) {
        const le = F.left - N.left, me = G.left - le, Re = K.left - me, Oe = K.width + Re, dt = Math.max(Oe, N.width), Ye = window.innerWidth - En, ze = Mp(me, [
          En,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(En, Ye - dt)
        ]);
        g.style.minWidth = Oe + "px", g.style.left = ze + "px";
      } else {
        const le = N.right - F.right, me = window.innerWidth - G.right - le, Re = window.innerWidth - K.right - me, Oe = K.width + Re, dt = Math.max(Oe, N.width), Ye = window.innerWidth - En, ze = Mp(me, [
          En,
          Math.max(En, Ye - dt)
        ]);
        g.style.minWidth = Oe + "px", g.style.right = ze + "px";
      }
      const Z = _(), ce = window.innerHeight - En * 2, se = T.scrollHeight, pe = window.getComputedStyle(b), Q = parseInt(pe.borderTopWidth, 10), ie = parseInt(pe.paddingTop, 10), ee = parseInt(pe.borderBottomWidth, 10), ae = parseInt(pe.paddingBottom, 10), te = Q + ie + se + ae + ee, ye = Math.min(E.offsetHeight * 5, te), Ae = window.getComputedStyle(T), Le = parseInt(Ae.paddingTop, 10), M = parseInt(Ae.paddingBottom, 10), J = K.top + K.height / 2 - En, oe = ce - J, re = E.offsetHeight / 2, Se = E.offsetTop + re, be = Q + ie + Se, q = te - be;
      if (be <= J) {
        const le = Z.length > 0 && E === Z[Z.length - 1].ref.current;
        g.style.bottom = "0px";
        const me = b.clientHeight - T.offsetTop - T.offsetHeight, Re = Math.max(
          oe,
          re + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (le ? M : 0) + me + ee
        ), Oe = be + Re;
        g.style.height = Oe + "px";
      } else {
        const le = Z.length > 0 && E === Z[0].ref.current;
        g.style.top = "0px";
        const Re = Math.max(
          J,
          Q + T.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (le ? Le : 0) + re
        ) + q;
        g.style.height = Re + "px", T.scrollTop = be - J + T.offsetTop;
      }
      g.style.margin = `${En}px 0`, g.style.minHeight = ye + "px", g.style.maxHeight = ce + "px", u == null || u(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    g,
    b,
    T,
    E,
    H,
    d.dir,
    u
  ]);
  it(() => P(), [P]);
  const [A, V] = v.useState();
  it(() => {
    b && V(window.getComputedStyle(b).zIndex);
  }, [b]);
  const $ = v.useCallback(
    (K) => {
      K && R.current === !0 && (P(), z == null || z(), R.current = !1);
    },
    [P, z]
  );
  return /* @__PURE__ */ x.jsx(
    I2,
    {
      scope: a,
      contentWrapper: g,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: $,
      children: /* @__PURE__ */ x.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ x.jsx(
            Hi.div,
            {
              ...f,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...f.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), ox = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ie(function(o, r) {
  const {
    __scopeSelect: a,
    align: u = "start",
    collisionPadding: f = En,
    ...d
  } = o, p = bg(a);
  return /* @__PURE__ */ x.jsx(
    l2,
    {
      ...p,
      ...d,
      ref: r,
      align: u,
      collisionPadding: f,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...d.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [I2, k2] = tl(el, {}), lx = "SelectViewport", G2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, nonce: u, ...f } = o, d = Vc(lx, a), p = k2(lx, a), g = ni(r, d.onViewportChange), y = v.useRef(0);
    return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ x.jsx($c.Slot, { scope: a, children: /* @__PURE__ */ x.jsx(
        Hi.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: g,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...f.style
          },
          onScroll: et(f.onScroll, (b) => {
            const h = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && S) {
              const w = Math.abs(y.current - h.scrollTop);
              if (w > 0) {
                const R = window.innerHeight - En * 2, T = parseFloat(S.style.minHeight), E = parseFloat(S.style.height), H = Math.max(T, E);
                if (H < R) {
                  const z = H + w, P = Math.min(R, z), A = z - P;
                  S.style.height = P + "px", S.style.bottom === "0px" && (h.scrollTop = A > 0 ? A : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), q2 = "SelectGroup", [UN, LN] = tl(q2), Ap = "SelectItem", [F2, LC] = tl(Ap), K2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const {
      __scopeSelect: a,
      value: u,
      disabled: f = !1,
      textValue: d,
      ...p
    } = o, g = _o(Ap, a), y = Vc(Ap, a), b = g.value === u, [h, S] = v.useState(d ?? ""), [_, w] = v.useState(!1), R = Kn(
      (P) => {
        var A;
        return (A = y.itemRefCallback) == null ? void 0 : A.call(y, P, u, f);
      }
    ), T = ni(r, R), E = er(), H = v.useRef("touch");
    function z(P) {
      g.hasConsumerStoppedPropagationRef.current = P.isPropagationStopped(), g.onUserSelect(u), g.onOpenChange(!1);
    }
    return Ie(z, "handleSelect"), /* @__PURE__ */ x.jsx(
      F2,
      {
        scope: a,
        value: u,
        disabled: f,
        textId: E,
        isSelected: b,
        onItemTextChange: v.useCallback((P) => {
          S((A) => A || ((P == null ? void 0 : P.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ x.jsx(
          $c.ItemSlot,
          {
            scope: a,
            value: u,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ x.jsx(
              Hi.div,
              {
                role: "option",
                "aria-labelledby": E,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": b && _,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: T,
                onFocus: et(p.onFocus, () => w(!0)),
                onBlur: et(p.onBlur, () => w(!1)),
                onClick: et(p.onClick, (P) => {
                  f || H.current !== "mouse" && z(P);
                }),
                onPointerUp: et(p.onPointerUp, (P) => {
                  f || H.current === "mouse" && z(P);
                }),
                onPointerDown: et(p.onPointerDown, (P) => {
                  H.current = P.pointerType;
                }),
                onPointerMove: et(p.onPointerMove, (P) => {
                  var A;
                  H.current = P.pointerType, f ? (A = y.onItemLeave) == null || A.call(y) : H.current === "mouse" && P.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: et(p.onPointerLeave, (P) => {
                  var A;
                  P.currentTarget === document.activeElement && ((A = y.onItemLeave) == null || A.call(y));
                }),
                onKeyDown: et(p.onKeyDown, (P) => {
                  var V;
                  f || P.target !== P.currentTarget || ((V = y.searchRef) == null ? void 0 : V.current) !== "" && P.key === " " || (C2.includes(P.key) && z(P), P.key === " " && P.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), nc = "SelectItemText", Y2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, className: u, style: f, ...d } = o, p = _o(nc, a), g = Vc(nc, a), y = LC(nc, a), b = E2(nc, a), [h, S] = v.useState(null), _ = Kn(
      (z) => {
        var P;
        return (P = g.itemTextRefCallback) == null ? void 0 : P.call(g, z, y.value, y.disabled);
      }
    ), w = ni(
      r,
      S,
      y.onItemTextChange,
      _
    ), R = h == null ? void 0 : h.textContent, T = v.useMemo(
      () => /* @__PURE__ */ x.jsx("option", { value: y.value, disabled: y.disabled, children: R }, y.value),
      [y.disabled, y.value, R]
    ), { onNativeOptionAdd: E, onNativeOptionRemove: H } = b;
    return it(() => (E(T), () => H(T)), [E, H, T]), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(Hi.span, { id: y.textId, ...d, ref: w }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !ga(p.value) ? on.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), X2 = "SelectItemIndicator", Z2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ie(function(o, r) {
    const { __scopeSelect: a, ...u } = o;
    return LC(X2, a).isSelected ? /* @__PURE__ */ x.jsx(Hi.span, { "aria-hidden": !0, ...u, ref: r }) : null;
  }, "SelectItemIndicator")
), Q2 = "SelectBubbleInput", J2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ie(function({ __scopeSelect: o, ...r }, a) {
    const u = _o(Q2, o), { value: f, onValueChange: d, required: p, disabled: g, name: y, autoComplete: b, form: h, userSelection: S } = u, { nativeOptions: _, nativeSelectKey: w } = u, R = v.useRef(null), T = ni(a, R), E = f ?? "", H = v.useRef(E), z = v.useRef(S), P = v.useRef(!1), A = Array.from(_).some(
      (V) => (V.props.value ?? "") === ""
    );
    return v.useEffect(() => {
      const V = R.current;
      if (!V) return;
      const $ = window.HTMLSelectElement.prototype, N = Object.getOwnPropertyDescriptor(
        $,
        "value"
      ).set, G = S !== null && S !== z.current;
      z.current = S;
      const F = H.current !== E;
      H.current = E;
      const Z = G && F;
      if (G && !F && S.value !== E && !S.hasConsumerStoppedPropagation && N) {
        P.current = !0;
        try {
          N.call(V, S.value), V.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          P.current = !1, N.call(V, E);
        }
        return;
      }
      const ce = Z && !S.hasConsumerStoppedPropagation;
      if (F && N) {
        const se = new Event("change", { bubbles: ce });
        N.call(V, E), V.dispatchEvent(se);
      }
    }, [E, S]), /* @__PURE__ */ x.jsxs(
      Hi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: b,
        disabled: g,
        form: h,
        onChange: (V) => {
          P.current || d(V.target.value);
        },
        ...r,
        style: { ...v2, ...r.style },
        ref: T,
        defaultValue: E,
        children: [
          ga(f) && !A ? /* @__PURE__ */ x.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function $C(n) {
  return typeof n == "function";
}
Ie($C, "isFunction");
function ga(n) {
  return n === "" || n === void 0;
}
Ie(ga, "shouldShowPlaceholder");
function Cg(n) {
  const o = Kn(n), r = v.useRef(""), a = v.useRef(0), u = v.useCallback(
    (d) => {
      const p = r.current + d;
      o(p);
      function g(y) {
        r.current = y, window.clearTimeout(a.current), y !== "" && (a.current = window.setTimeout(() => g(""), 1e3));
      }
      Ie(g, "updateSearch"), g(p);
    },
    [o]
  ), f = v.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return v.useEffect(() => () => window.clearTimeout(a.current), []), [r, u, f];
}
Ie(Cg, "useTypeaheadSearch");
function _g(n, o, r) {
  const u = o.length > 1 && Array.from(o).every((y) => y === o[0]) ? o[0] : o, f = r ? n.indexOf(r) : -1;
  let d = VC(n, Math.max(f, 0));
  u.length === 1 && (d = d.filter((y) => y !== r));
  const g = d.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return g !== r ? g : void 0;
}
Ie(_g, "findNextItem");
function VC(n, o) {
  return n.map((r, a) => n[(o + a) % n.length]);
}
Ie(VC, "wrapArray");
const Rg = "__praxis_empty__";
function W2(n) {
  return null;
}
function ep(n) {
  if (n === void 0) return;
  const o = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return o === "" ? Rg : o;
}
function eN(n) {
  return n === Rg ? "" : n;
}
function BC(n, o) {
  if (n && n.length > 0)
    return n.map((a) => ({
      value: String(a.value),
      label: a.label,
      disabled: a.disabled
    }));
  const r = [];
  return la.Children.forEach(o, (a) => {
    if (la.isValidElement(a)) {
      if (a.type === la.Fragment) {
        const u = a.props;
        r.push(...BC(void 0, u.children));
        return;
      }
      if (a.type === "option" || a.type === W2) {
        const u = a.props, f = u.value !== void 0 ? String(u.value) : typeof u.children == "string" || typeof u.children == "number" ? String(u.children) : "";
        r.push({
          value: f,
          label: u.children ?? f,
          disabled: u.disabled
        });
      }
    }
  }), r;
}
const Et = la.forwardRef(
  function({ className: o = "", variant: r = "secondary", ...a }, u) {
    return /* @__PURE__ */ x.jsx("button", { ref: u, className: `pm-button pm-button--${r} ${o}`.trim(), ...a });
  }
);
function Qe({ className: n = "", ...o }) {
  return /* @__PURE__ */ x.jsx("input", { className: `pm-input ${n}`.trim(), ...o });
}
function vo({
  className: n = "",
  value: o,
  defaultValue: r,
  onChange: a,
  onValueChange: u,
  disabled: f,
  required: d,
  name: p,
  id: g,
  placeholder: y,
  options: b,
  children: h,
  "aria-label": S,
  "aria-labelledby": _,
  "aria-describedby": w,
  "aria-invalid": R,
  title: T,
  tabIndex: E,
  autoFocus: H
}) {
  const z = BC(b, h), P = ep(o), A = ep(r);
  function V($) {
    const K = eN($);
    u == null || u(K), a && a({
      target: { value: K, name: p ?? "" },
      currentTarget: { value: K, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ x.jsxs(
    T2,
    {
      value: P,
      defaultValue: A,
      onValueChange: V,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ x.jsxs(
          D2,
          {
            id: g,
            className: `pm-input pm-select ${n}`.trim(),
            "aria-label": S,
            "aria-labelledby": _,
            "aria-describedby": w,
            "aria-invalid": R,
            title: T,
            tabIndex: E,
            autoFocus: H,
            children: [
              /* @__PURE__ */ x.jsx(A2, { placeholder: y }),
              /* @__PURE__ */ x.jsx(N2, { className: "pm-select-icon", children: /* @__PURE__ */ x.jsx(xE, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ x.jsx(H2, { children: /* @__PURE__ */ x.jsx(U2, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ x.jsx(G2, { className: "pm-select-viewport", children: z.map(($, K) => {
          const N = ep($.value) ?? Rg;
          return /* @__PURE__ */ x.jsxs(
            K2,
            {
              value: N,
              disabled: $.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ x.jsx(Z2, { className: "pm-select-indicator", children: /* @__PURE__ */ x.jsx(yE, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ x.jsx(Y2, { children: $.label })
              ]
            },
            `${N}-${K}`
          );
        }) }) }) })
      ]
    }
  );
}
function go({ tone: n, children: o }) {
  return /* @__PURE__ */ x.jsx("span", { className: `pm-badge pm-badge--${n}`, children: o });
}
function tN({ children: n, onClick: o }) {
  return /* @__PURE__ */ x.jsx("button", { type: "button", className: "pm-table-link", onClick: o, children: n });
}
const wg = oM, nN = wO, iN = DO;
function Eg({ title: n, description: o, closeLabel: r, kind: a = "modal", children: u }) {
  return /* @__PURE__ */ x.jsxs(rM, { children: [
    /* @__PURE__ */ x.jsx(aM, { className: "pm-overlay" }),
    /* @__PURE__ */ x.jsxs(sM, { className: a === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx(pM, { children: n }),
          /* @__PURE__ */ x.jsx(gM, { children: o })
        ] }),
        /* @__PURE__ */ x.jsx(vM, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ x.jsx(_E, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pm-dialog-body", children: u })
    ] })
  ] });
}
function oN({ title: n, description: o, children: r }) {
  return /* @__PURE__ */ x.jsxs(EO, { children: [
    /* @__PURE__ */ x.jsx(TO, { className: "pm-overlay" }),
    /* @__PURE__ */ x.jsxs(OO, { className: "pm-alert", children: [
      /* @__PURE__ */ x.jsx(MO, { children: n }),
      /* @__PURE__ */ x.jsx(AO, { children: o }),
      r
    ] })
  ] });
}
let ic = 0;
const IC = "praxis.console.inspectorWidth";
function rx() {
  try {
    const n = window.localStorage.getItem(IC);
    if (!n) return;
    const o = Number(n);
    if (Number.isFinite(o)) return Math.min(720, Math.max(340, Math.round(o)));
  } catch {
  }
}
function ax(n) {
  try {
    window.localStorage.setItem(IC, String(n));
  } catch {
  }
}
function lN({ open: n, title: o, description: r, collapseLabel: a, onClose: u, children: f }) {
  const d = v.useRef(null), [p, g] = v.useState(!1);
  v.useEffect(() => {
    if (!n) return;
    ic += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const h = rx();
    h && document.documentElement.style.setProperty("--praxis-inspector-width", `${h}px`);
    function S(_) {
      _.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || u());
    }
    return window.addEventListener("keydown", S), () => {
      window.removeEventListener("keydown", S), ic = Math.max(0, ic - 1), ic === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, u]);
  function y(h) {
    var E;
    h.preventDefault();
    const S = h.clientX, _ = ((E = d.current) == null ? void 0 : E.getBoundingClientRect().width) || rx() || 460;
    let w = _;
    g(!0);
    function R(H) {
      w = Math.min(720, Math.max(340, Math.round(_ + (S - H.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${w}px`);
    }
    function T() {
      g(!1), ax(w), window.removeEventListener("mousemove", R), window.removeEventListener("mouseup", T);
    }
    window.addEventListener("mousemove", R), window.addEventListener("mouseup", T);
  }
  function b() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), ax(460);
  }
  return !n || typeof document > "u" ? null : on.createPortal(
    /* @__PURE__ */ x.jsxs("aside", { ref: d, className: "praxis-inspector-pane pm-inspector", role: "complementary", "aria-label": o, children: [
      /* @__PURE__ */ x.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: y,
          onDoubleClick: b
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx("h2", { children: o }),
          r ? /* @__PURE__ */ x.jsx("p", { children: r }) : null
        ] }),
        /* @__PURE__ */ x.jsxs("button", { type: "button", className: "pm-collapse-btn", onClick: u, "aria-label": a, children: [
          /* @__PURE__ */ x.jsx(bE, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ x.jsx("span", { children: a })
        ] })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pm-dialog-body", children: f })
    ] }),
    document.body
  );
}
function rN({ actions: n, moreLabel: o, maxInline: r = 3 }) {
  const [a, u] = v.useState(!1), [f, d] = v.useState(), p = v.useRef(null), g = v.useRef(null), y = n.slice(0, r), b = n.slice(r);
  v.useEffect(() => {
    if (!a) return;
    function S(R) {
      p.current && !p.current.contains(R.target) && u(!1);
    }
    function _(R) {
      R.key === "Escape" && u(!1);
    }
    function w() {
      u(!1);
    }
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", _), window.addEventListener("scroll", w, !0), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", _), window.removeEventListener("scroll", w, !0);
    };
  }, [a]);
  function h(S) {
    var w;
    if (S.stopPropagation(), a) {
      u(!1);
      return;
    }
    const _ = (w = g.current) == null ? void 0 : w.getBoundingClientRect();
    _ && (_.width > 0 || _.height > 0) ? d({ position: "fixed", top: _.bottom + 4, right: Math.max(8, window.innerWidth - _.right) }) : d(void 0), u(!0);
  }
  return /* @__PURE__ */ x.jsxs(
    "div",
    {
      ref: p,
      className: "pm-row-actions",
      onClick: (S) => S.stopPropagation(),
      onKeyDown: (S) => {
        (S.key === "Enter" || S.key === " ") && S.stopPropagation();
      },
      children: [
        y.map((S) => /* @__PURE__ */ x.jsx(
          "button",
          {
            type: "button",
            disabled: S.disabled,
            className: `pm-row-action-btn${S.variant && S.variant !== "default" ? ` pm-row-action-btn--${S.variant}` : ""}`,
            onClick: (_) => {
              _.stopPropagation(), S.onClick();
            },
            children: S.label
          },
          S.key
        )),
        b.length > 0 && /* @__PURE__ */ x.jsxs("div", { className: "pm-row-actions-more", children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              ref: g,
              type: "button",
              className: "pm-row-action-btn pm-row-action-btn--icon",
              "aria-label": o,
              "aria-haspopup": "menu",
              "aria-expanded": a,
              onClick: h,
              children: /* @__PURE__ */ x.jsx(SE, { "aria-hidden": "true", size: 15 })
            }
          ),
          a && /* @__PURE__ */ x.jsx("div", { className: "pm-row-actions-menu", role: "menu", style: f, children: b.map((S) => /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: S.disabled,
              className: `pm-row-actions-item${S.variant === "danger" ? " pm-row-actions-item--danger" : ""}`,
              onClick: (_) => {
                _.stopPropagation(), u(!1), S.onClick();
              },
              children: S.label
            },
            S.key
          )) })
        ] })
      ]
    }
  );
}
function aN({ host: n, area: o }) {
  const r = v.useMemo(() => DE(n.locale), [n.locale]), [a, u] = v.useState({ items: [] }), [f, d] = v.useState(!0), [p, g] = v.useState(!1), [y, b] = v.useState(0), [h, S] = v.useState(0), [_, w] = v.useState([""]), [R, T] = v.useState(20), [E, H] = v.useState(""), [z, P] = v.useState(""), [A, V] = v.useState(""), $ = !!(E.trim() || z || A);
  function K() {
    H(""), P(""), V("");
  }
  const [N, G] = v.useState(), [F, Z] = v.useState(!1), [ce, se] = v.useState(), [pe, Q] = v.useState(), [ie, ee] = v.useState({});
  async function ae(q) {
    G({ kind: "routes", value: q }), ee((W) => {
      var le;
      return { ...W, [q.routeKey]: { loading: !0, result: (le = W[q.routeKey]) == null ? void 0 : le.result } };
    });
    try {
      const W = await sw(n, q.routeKey);
      ee((le) => ({ ...le, [q.routeKey]: { loading: !1, result: W } }));
    } catch {
      ee((W) => ({ ...W, [q.routeKey]: { loading: !1, error: !0 } }));
    }
  }
  v.useEffect(() => {
    const q = new AbortController();
    return d(!0), g(!1), uN(n, o, _[h] || void 0, q.signal, R).then((W) => {
      q.signal.aborted || u(W);
    }).catch(() => {
      q.signal.aborted || g(!0);
    }).finally(() => {
      q.signal.aborted || d(!1);
    }), () => q.abort();
  }, [n, o, h, _, R, y]);
  const te = v.useMemo(() => {
    const q = E.trim().toLowerCase();
    return a.items.filter((W) => {
      const le = q === "" || xN(W).includes(q), me = z === "" || Np(W) === z, Re = !A || W.kind === "catalog" && W.value.protocol === A;
      return le && me && Re;
    });
  }, [E, a.items, z, A]), ye = Array.from(new Set(a.items.flatMap((q) => q.kind === "catalog" ? [q.value.protocol] : []))), Ae = a.items.filter((q) => ["revoked", "retired", "disabled"].includes(Np(q))).length, Le = v.useMemo(
    () => sN(o, r, G, Q, (q) => {
      se(q), Z(!0);
    }, ae),
    [o, r]
  ), M = dE({ data: te, columns: Le, getCoreRowModel: uE() }), J = cN(o, r), oe = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" };
  function re() {
    Z(!1), se(void 0), Q(void 0), G(void 0), b((q) => q + 1);
  }
  function Se(q) {
    T(q), S(0), w([""]);
  }
  function be() {
    a.nextCursor && (w((q) => [...q.slice(0, h + 1), a.nextCursor ?? ""]), S((q) => q + 1));
  }
  return /* @__PURE__ */ x.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ x.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "pm-title-block", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "praxis-title", children: [
          /* @__PURE__ */ x.jsx("h1", { children: J.title }),
          /* @__PURE__ */ x.jsx("praxis-tip", { label: J.boundaryTitle, text: J.boundaryDescription })
        ] }),
        /* @__PURE__ */ x.jsx("p", { children: J.description })
      ] }),
      J.action ? /* @__PURE__ */ x.jsxs(Et, { variant: "primary", onClick: () => {
        se(void 0), Z(!0);
      }, children: [
        /* @__PURE__ */ x.jsx(lc, { size: 16, "aria-hidden": "true" }),
        J.action
      ] }) : null
    ] }),
    /* @__PURE__ */ x.jsxs("section", { className: "pm-workspace", "data-area": o, "aria-busy": f, children: [
      !p && !f && o !== "catalog" && /* @__PURE__ */ x.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ x.jsx(tp, { label: r.text("total"), value: a.items.length }),
        /* @__PURE__ */ x.jsx(tp, { label: r.text(o === "connections" ? "active" : "published"), value: a.items.length - Ae, tone: "success" }),
        /* @__PURE__ */ x.jsx(tp, { label: r.text(o === "connections" ? "revoked" : o === "pricing" ? "retired" : "disabled"), value: Ae, tone: Ae > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ x.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ x.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ x.jsx(CE, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ x.jsx(Qe, { type: "search", value: E, onChange: (q) => H(q.target.value), placeholder: J.searchPlaceholder })
        ] }),
        o === "catalog" && /* @__PURE__ */ x.jsx(
          vo,
          {
            "aria-label": r.text("protocol"),
            value: A,
            onChange: (q) => V(q.target.value),
            options: [{ value: "", label: r.text("allProtocols") }, ...ye.map((q) => ({ value: q, label: Sc(q) }))]
          }
        ),
        o !== "catalog" ? /* @__PURE__ */ x.jsx(
          vo,
          {
            "aria-label": r.text("status"),
            value: z,
            onChange: (q) => P(q.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...yN(o).map((q) => ({ value: q, label: r.text(q) }))
            ]
          }
        ) : null,
        $ && te.length > 0 && /* @__PURE__ */ x.jsx(Et, { variant: "ghost", onClick: K, children: r.text("filterReset") }),
        $ && !f && !p && /* @__PURE__ */ x.jsx("span", { role: "status", className: "pm-count", children: r.text("matching", { count: te.length }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ x.jsxs("table", { children: [
        /* @__PURE__ */ x.jsx("thead", { children: M.getHeaderGroups().map((q) => /* @__PURE__ */ x.jsx("tr", { children: q.headers.map((W) => /* @__PURE__ */ x.jsx("th", { "data-column": W.column.id, children: g0(W.column.columnDef.header, W.getContext()) }, W.id)) }, q.id)) }),
        /* @__PURE__ */ x.jsxs("tbody", { children: [
          f ? /* @__PURE__ */ x.jsx(np, { columns: Le.length, text: r.text("loading") }) : null,
          !f && p ? /* @__PURE__ */ x.jsx(np, { columns: Le.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => b((q) => q + 1) }) : null,
          !f && !p && M.getRowModel().rows.length === 0 ? /* @__PURE__ */ x.jsx(np, { columns: Le.length, text: r.text($ ? "noMatch" : oe[o]), action: $ ? r.text("filterReset") : void 0, onAction: K }) : null,
          !f && !p ? M.getRowModel().rows.map((q) => /* @__PURE__ */ x.jsx("tr", { onClick: () => G((W) => W && jp(W) === jp(q.original) && zp(W) === zp(q.original) ? void 0 : q.original), children: q.getVisibleCells().map((W) => /* @__PURE__ */ x.jsx("td", { "data-column": W.column.id, "data-label": typeof W.column.columnDef.header == "string" ? W.column.columnDef.header : void 0, children: g0(W.column.columnDef.cell, W.getContext()) }, W.id)) }, q.id)) : null
        ] })
      ] }) }),
      (a.items.length > 0 || h > 0) && /* @__PURE__ */ x.jsxs("footer", { className: "pm-pagination", children: [
        /* @__PURE__ */ x.jsx("span", { children: r.text("page", { page: h + 1 }) }),
        /* @__PURE__ */ x.jsxs("div", { className: "pm-pagination__controls", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            /* @__PURE__ */ x.jsx("span", { children: r.text("rowsPerPage") }),
            /* @__PURE__ */ x.jsx(
              vo,
              {
                "aria-label": r.text("rowsPerPage"),
                value: String(R),
                onChange: (q) => Se(Number(q.target.value)),
                options: [
                  { value: "10", label: "10" },
                  { value: "20", label: "20" },
                  { value: "50", label: "50" },
                  { value: "100", label: "100" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ x.jsxs(Et, { variant: "ghost", disabled: h === 0 || f, onClick: () => S((q) => q - 1), children: [
            /* @__PURE__ */ x.jsx(vE, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ x.jsxs(Et, { variant: "ghost", disabled: !a.nextCursor || f, onClick: be, children: [
            r.text("next"),
            /* @__PURE__ */ x.jsx(hE, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsx(
      dN,
      {
        item: N,
        t: r,
        probeState: (N == null ? void 0 : N.kind) === "routes" ? ie[N.value.routeKey] : void 0,
        onProbe: (N == null ? void 0 : N.kind) === "routes" ? () => void ae(N.value) : void 0,
        onOpenChange: (q) => {
          q || G(void 0);
        },
        onDanger: Q
      }
    ),
    /* @__PURE__ */ x.jsx(
      pN,
      {
        area: o,
        open: F,
        initialRoute: ce,
        host: n,
        t: r,
        onOpenChange: (q) => {
          Z(q), q || se(void 0);
        },
        onComplete: re
      }
    ),
    /* @__PURE__ */ x.jsx(hN, { target: pe, host: n, t: r, onOpenChange: (q) => {
      q || Q(void 0);
    }, onComplete: re })
  ] });
}
async function uN(n, o, r, a, u) {
  let f;
  switch (o) {
    case "catalog":
      f = await dx(n, r, a, u);
      break;
    case "connections":
      f = await px(n, r, a, u);
      break;
    case "pricing":
      f = await gx(n, r, a, u);
      break;
    case "routes":
      f = await Up(n, r, a, u);
      break;
  }
  return { items: f.items.map((d) => ({ kind: o, value: d })), ...f.nextCursor ? { nextCursor: f.nextCursor } : {} };
}
function cN(n, o) {
  switch (n) {
    case "catalog":
      return {
        title: o.text("catalogTitle"),
        description: o.text("catalogDescription"),
        boundaryTitle: o.text("catalogBoundaryTitle"),
        boundaryDescription: o.text("catalogBoundaryDescription"),
        searchPlaceholder: o.text("searchCatalogPlaceholder")
      };
    case "connections":
      return {
        title: o.text("connectionsTitle"),
        description: o.text("connectionsDescription"),
        boundaryTitle: o.text("connectionsBoundaryTitle"),
        boundaryDescription: o.text("connectionsBoundaryDescription"),
        searchPlaceholder: o.text("searchConnectionsPlaceholder"),
        action: o.text("publishConnection")
      };
    case "pricing":
      return {
        title: o.text("pricingTitle"),
        description: o.text("pricingDescription"),
        boundaryTitle: o.text("pricingBoundaryTitle"),
        boundaryDescription: o.text("pricingBoundaryDescription"),
        searchPlaceholder: o.text("searchPricingPlaceholder"),
        action: o.text("publishPricing")
      };
    case "routes":
      return {
        title: o.text("routesTitle"),
        description: o.text("routesDescription"),
        boundaryTitle: o.text("routesBoundaryTitle"),
        boundaryDescription: o.text("routesBoundaryDescription"),
        searchPlaceholder: o.text("searchRoutesPlaceholder"),
        action: o.text("publishRoute")
      };
  }
}
function ux(n, o) {
  const r = Math.trunc(n / 1e6), a = String(n % 1e6).padStart(6, "0").replace(/0+$/, "");
  return o.number(r) + "." + a.padEnd(2, "0");
}
function sN(n, o, r, a, u, f) {
  const d = (g, y) => {
    const b = g.kind === "pricing" ? void 0 : g.kind === "connections" ? g.value.connectionRevision : g.value.routeRevision;
    return /* @__PURE__ */ x.jsxs(tN, { onClick: () => r(g), children: [
      /* @__PURE__ */ x.jsx("strong", { children: y }),
      b && /* @__PURE__ */ x.jsx("small", { children: b })
    ] });
  }, p = {
    id: "actions",
    header: o.text("actions"),
    cell: ({ row: g }) => {
      const y = g.original, b = [];
      return y.kind === "connections" ? b.push({ key: "revoke", label: o.text("revoke"), variant: "danger", disabled: y.value.status !== "active", onClick: () => a(y) }) : y.kind === "pricing" ? b.push({ key: "retire", label: o.text("retire"), variant: "danger", disabled: y.value.status !== "published", onClick: () => a(y) }) : y.kind === "routes" && b.push(
        { key: "probe", label: o.text("probeRoute"), disabled: y.value.status !== "published", onClick: () => f(y.value) },
        { key: "edit", label: o.text("editRoute"), onClick: () => u(y.value) },
        { key: "disable", label: o.text("disable"), variant: "danger", disabled: y.value.status !== "published", onClick: () => a(y) }
      ), /* @__PURE__ */ x.jsx(rN, { moreLabel: o.text("moreActions"), actions: b });
    }
  };
  return n === "catalog" ? [
    { id: "route", header: o.text("routeKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "catalog" ? g.original.value.routeKey : "") },
    { id: "model", header: o.text("model"), cell: ({ row: g }) => g.original.kind === "catalog" ? /* @__PURE__ */ x.jsx(Ke, { children: g.original.value.model }) : null },
    { id: "protocol", header: o.text("protocol"), cell: ({ row: g }) => g.original.kind === "catalog" ? Sc(g.original.value.protocol) : null },
    { id: "limit", header: o.text("maxOutputTokens"), cell: ({ row: g }) => g.original.kind === "catalog" ? o.number(g.original.value.maxOutputTokens) : null }
  ] : n === "connections" ? [
    { id: "connection", header: o.text("connectionKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "connections" ? g.original.value.connectionKey : "") },
    { id: "provider", header: o.text("provider"), cell: ({ row: g }) => g.original.kind === "connections" ? g.original.value.provider : null },
    { id: "upstream", header: o.text("upstream"), cell: ({ row: g }) => g.original.kind === "connections" ? /* @__PURE__ */ x.jsx(Ke, { children: _N(g.original.value.upstream) }) : null },
    { id: "auth", header: o.text("authScheme"), cell: ({ row: g }) => g.original.kind === "connections" ? kC(g.original.value.authScheme, o) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "connections" ? /* @__PURE__ */ x.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ] : n === "pricing" ? [
    { id: "pricing", header: o.text("pricingRevision"), cell: ({ row: g }) => d(g.original, g.original.kind === "pricing" ? g.original.value.pricingRevision : "") },
    { id: "currency", header: o.text("currency"), cell: ({ row: g }) => g.original.kind === "pricing" ? g.original.value.currency : null },
    { id: "input", header: o.text("inputPrice"), cell: ({ row: g }) => g.original.kind === "pricing" ? ux(g.original.value.inputProviderMicrosPerMillion, o) : null },
    { id: "output", header: o.text("outputPrice"), cell: ({ row: g }) => g.original.kind === "pricing" ? ux(g.original.value.outputProviderMicrosPerMillion, o) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "pricing" ? /* @__PURE__ */ x.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ] : [
    { id: "route", header: o.text("routeKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "routes" ? g.original.value.routeKey : "") },
    { id: "model", header: o.text("upstreamModel"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ x.jsx(Ke, { children: g.original.value.upstreamModel }) : null },
    { id: "connection", header: o.text("connectionKey"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ x.jsxs("span", { className: "pm-versioned", children: [
      g.original.value.connectionKey,
      /* @__PURE__ */ x.jsx("small", { children: g.original.value.connectionRevision })
    ] }) : null },
    { id: "policy", header: o.text("routingPolicyColumn"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ x.jsx(fN, { policy: g.original.value.routingPolicy, t: o }) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ x.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ];
}
function fN({ policy: n, t: o }) {
  var f, d, p;
  const r = (n == null ? void 0 : n.strategy) === "weighted" ? ((f = n.targets) == null ? void 0 : f.length) ?? 0 : 0, a = ((d = n == null ? void 0 : n.fallbacks) == null ? void 0 : d.length) ?? 0, u = ((p = n == null ? void 0 : n.overrides) == null ? void 0 : p.length) ?? 0;
  return r === 0 && a === 0 && u === 0 ? /* @__PURE__ */ x.jsx(go, { tone: "neutral", children: o.text("routingDirectBadge") }) : /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-badges", children: [
    r > 0 ? /* @__PURE__ */ x.jsx(go, { tone: "success", children: o.text("routingWeightedBadge", { count: r }) }) : null,
    a > 0 ? /* @__PURE__ */ x.jsx(go, { tone: "warning", children: o.text("routingFallbackBadge", { count: a }) }) : null,
    u > 0 ? /* @__PURE__ */ x.jsx(go, { tone: "neutral", children: o.text("routingOverrideBadge", { count: u }) }) : null
  ] });
}
function dN({
  item: n,
  t: o,
  probeState: r,
  onProbe: a,
  onOpenChange: u,
  onDanger: f
}) {
  var y, b, h, S, _, w;
  if (!n) return null;
  const d = SN(n, o), p = n.kind === "connections" ? n.value.status === "active" : n.kind === "pricing" || n.kind === "routes" ? n.value.status === "published" : !1, g = n.kind === "routes" ? n.value.routingPolicy : void 0;
  return /* @__PURE__ */ x.jsxs(lN, { open: !0, title: jp(n), description: o.text("detailsDescription"), collapseLabel: o.text("collapse"), onClose: () => u(!1), children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ x.jsx(fc, { status: Np(n), t: o }),
      /* @__PURE__ */ x.jsxs("span", { children: [
        o.text("revision"),
        ": ",
        zp(n)
      ] })
    ] }),
    n.kind === "routes" && (r || a) ? /* @__PURE__ */ x.jsxs("section", { className: "pm-probe-card", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "pm-probe-card__head", children: [
        /* @__PURE__ */ x.jsx("strong", { children: o.text("probeResultTitle") }),
        a && n.value.status === "published" ? /* @__PURE__ */ x.jsx(Et, { variant: "ghost", disabled: r == null ? void 0 : r.loading, onClick: a, children: r != null && r.loading ? o.text("probeRunning") : o.text("probeRetest") }) : null
      ] }),
      r != null && r.loading ? /* @__PURE__ */ x.jsx("p", { className: "pm-probe-card__note", children: o.text("probeRunning") }) : null,
      r != null && r.error ? /* @__PURE__ */ x.jsx("p", { className: "pm-probe-card__error", children: o.text("probeFailed") }) : null,
      r != null && r.result ? /* @__PURE__ */ x.jsx("ul", { className: "pm-probe-list", children: r.result.targets.map((R, T) => /* @__PURE__ */ x.jsxs("li", { className: "pm-probe-row", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "pm-probe-row__main", children: [
          /* @__PURE__ */ x.jsx(go, { tone: R.reachable ? "success" : "danger", children: R.reachable ? o.text("probeReachable") : o.text("probeUnreachable") }),
          /* @__PURE__ */ x.jsxs(Ke, { children: [
            R.connectionKey,
            "@",
            R.connectionRevision
          ] }),
          /* @__PURE__ */ x.jsx("span", { className: "pm-probe-row__model", children: R.upstreamModel })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "pm-probe-row__meta", children: [
          /* @__PURE__ */ x.jsxs("span", { children: [
            R.latencyMs,
            " ms"
          ] }),
          R.httpStatus > 0 ? /* @__PURE__ */ x.jsxs("span", { children: [
            "HTTP ",
            R.httpStatus
          ] }) : null,
          R.errorClass ? /* @__PURE__ */ x.jsx("span", { children: R.errorClass }) : null
        ] })
      ] }, `${R.role}-${R.connectionKey}-${T}`)) }) : null
    ] }) : null,
    g && ((y = g.targets) != null && y.length || (b = g.fallbacks) != null && b.length || (h = g.overrides) != null && h.length) ? /* @__PURE__ */ x.jsxs("section", { className: "pm-policy-detail", children: [
      /* @__PURE__ */ x.jsx("strong", { children: o.text("routingPolicyColumn") }),
      g.strategy === "weighted" && ((S = g.targets) != null && S.length) ? /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ x.jsx("span", { className: "pm-policy-detail__label", children: o.text("weightedTargetsGroup") }),
        /* @__PURE__ */ x.jsx("ul", { children: g.targets.map((R, T) => /* @__PURE__ */ x.jsxs("li", { children: [
          /* @__PURE__ */ x.jsxs(Ke, { children: [
            R.connectionKey,
            "@",
            R.connectionRevision
          ] }),
          " → ",
          /* @__PURE__ */ x.jsx(Ke, { children: R.upstreamModel }),
          " (",
          R.weight,
          "%)"
        ] }, T)) })
      ] }) : null,
      (_ = g.fallbacks) != null && _.length ? /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ x.jsx("span", { className: "pm-policy-detail__label", children: o.text("fallbackChainGroup") }),
        /* @__PURE__ */ x.jsx("ol", { children: g.fallbacks.map((R, T) => /* @__PURE__ */ x.jsxs("li", { children: [
          /* @__PURE__ */ x.jsxs(Ke, { children: [
            R.connectionKey,
            "@",
            R.connectionRevision
          ] }),
          " → ",
          /* @__PURE__ */ x.jsx(Ke, { children: R.upstreamModel })
        ] }, T)) })
      ] }) : null,
      (w = g.overrides) != null && w.length ? /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ x.jsx("span", { className: "pm-policy-detail__label", children: o.text("overridesGroup") }),
        /* @__PURE__ */ x.jsx("ul", { children: g.overrides.map((R, T) => /* @__PURE__ */ x.jsxs("li", { children: [
          /* @__PURE__ */ x.jsxs(go, { tone: "neutral", children: [
            R.scopeType,
            ":",
            R.scopeId
          ] }),
          " → ",
          /* @__PURE__ */ x.jsxs(Ke, { children: [
            R.connectionKey,
            "@",
            R.connectionRevision
          ] }),
          " / ",
          /* @__PURE__ */ x.jsx(Ke, { children: R.upstreamModel })
        ] }, T)) })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ x.jsx("dl", { className: "pm-detail-grid", children: d.map(([R, T]) => /* @__PURE__ */ x.jsxs("div", { children: [
      /* @__PURE__ */ x.jsx("dt", { children: R }),
      /* @__PURE__ */ x.jsx("dd", { children: T })
    ] }, R)) }),
    p ? /* @__PURE__ */ x.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ x.jsx(Et, { variant: "danger", onClick: () => f(n), children: bN(n, o) }) }) : null
  ] });
}
function pN({ area: n, open: o, initialRoute: r, host: a, t: u, onOpenChange: f, onComplete: d }) {
  return n === "catalog" ? null : n === "connections" ? /* @__PURE__ */ x.jsx(gN, { open: o, host: a, t: u, onOpenChange: f, onComplete: d }) : n === "pricing" ? /* @__PURE__ */ x.jsx(mN, { open: o, host: a, t: u, onOpenChange: f, onComplete: d }) : /* @__PURE__ */ x.jsx(vN, { open: o, initialRoute: r, host: a, t: u, onOpenChange: f, onComplete: d });
}
function gN({ open: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
  var h, S, _, w, R, T;
  const f = { connectionKey: "", connectionRevision: "", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, [d, p] = v.useState(f), g = Bc();
  v.useEffect(() => {
    n || (p(f), g.reset());
  }, [n]);
  const y = (E, H) => p((z) => ({ ...z, [E]: H }));
  async function b(E) {
    E.preventDefault();
    const H = [d.connectionKey, d.connectionRevision, d.provider, d.credentialSecretId, d.credentialGrantId], z = d.authScheme !== "custom_header" ? !d.authHeaderName : xx(d.authHeaderName);
    if (!H.every(mn) || !Sx(d.upstream) || !z) {
      g.markInvalid();
      return;
    }
    const P = { ...d, ...d.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await g.run(() => lw(o, P), u);
  }
  return /* @__PURE__ */ x.jsx(wg, { open: n, onOpenChange: (E) => {
    g.loading || a(E);
  }, children: /* @__PURE__ */ x.jsx(Eg, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pm-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ x.jsx(He, { label: r.text("connectionKey"), children: /* @__PURE__ */ x.jsx(Qe, { value: d.connectionKey, onChange: (E) => p({ ...d, connectionKey: E.target.value, credentialGrantId: "" }), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("connectionRevision"), children: /* @__PURE__ */ x.jsx(Qe, { value: d.connectionRevision, onChange: (E) => p({ ...d, connectionRevision: E.target.value, credentialGrantId: "" }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("provider"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: r.text("provider"),
        value: d.provider,
        custom: !0,
        required: !0,
        load: (E) => bi(o, "providers", E),
        onPick: (E) => y("provider", E)
      } }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("upstream"), children: /* @__PURE__ */ x.jsx(Qe, { type: "url", value: d.upstream, onChange: (E) => y("upstream", E.target.value), placeholder: "https://", required: !0 }) }),
      /* @__PURE__ */ x.jsxs("h3", { className: "praxis-title", children: [
        r.text("credentialGroup"),
        /* @__PURE__ */ x.jsx("praxis-tip", { label: r.text("credentialGroup"), text: r.text("noCredentialHint") })
      ] }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: r.text("credentialSecretId"),
        value: d.credentialSecretId,
        required: !0,
        emptyText: (h = o.choices) != null && h.modelSecrets ? r.text("noSecrets") : void 0,
        load: (S = o.choices) == null ? void 0 : S.modelSecrets,
        custom: !((_ = o.choices) != null && _.modelSecrets),
        onPick: (E) => p((H) => ({ ...H, credentialSecretId: E, credentialGrantId: "" }))
      } }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: r.text("credentialGrantId"),
        value: d.credentialGrantId,
        required: !0,
        disabled: !d.credentialSecretId,
        parent: d.credentialSecretId,
        emptyText: (w = o.choices) != null && w.modelGrants ? r.text("noModelGrants") : void 0,
        load: (R = o.choices) == null ? void 0 : R.modelGrants,
        custom: !((T = o.choices) != null && T.modelGrants),
        onPick: (E, H) => p((z) => {
          var P, A;
          return {
            ...z,
            credentialGrantId: E,
            connectionKey: ((P = H == null ? void 0 : H.meta) == null ? void 0 : P.connectionKey) ?? z.connectionKey,
            connectionRevision: ((A = H == null ? void 0 : H.meta) == null ? void 0 : A.connectionRevision) ?? z.connectionRevision
          };
        })
      } }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("authScheme"), children: /* @__PURE__ */ x.jsx(vo, { value: d.authScheme, onChange: (E) => p({ ...d, authScheme: E.target.value, authHeaderName: void 0 }), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
      d.authScheme === "custom_header" ? /* @__PURE__ */ x.jsx(He, { label: r.text("authHeaderName"), children: /* @__PURE__ */ x.jsx(Qe, { value: d.authHeaderName ?? "", onChange: (E) => y("authHeaderName", E.target.value), required: !0 }) }) : null
    ] }),
    /* @__PURE__ */ x.jsx(Ic, { mutation: g, t: r }),
    /* @__PURE__ */ x.jsx(Tg, { mutation: g, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function mN({ open: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
  const f = {
    pricingRevision: "",
    currency: "USD",
    inputProviderMicrosPerMillion: 0,
    outputProviderMicrosPerMillion: 0,
    cacheReadProviderMicrosPerMillion: 0,
    cacheWriteProviderMicrosPerMillion: 0,
    inputCreditUnitsPerMillion: 0,
    outputCreditUnitsPerMillion: 1,
    cacheReadCreditUnitsPerMillion: 0,
    cacheWriteCreditUnitsPerMillion: 0
  }, [d, p] = v.useState(f), g = Bc();
  v.useEffect(() => {
    n || (p(f), g.reset());
  }, [n]);
  const y = (h, S) => p((_) => ({ ..._, [h]: S }));
  async function b(h) {
    h.preventDefault();
    const S = [
      d.inputProviderMicrosPerMillion,
      d.outputProviderMicrosPerMillion,
      d.cacheReadProviderMicrosPerMillion,
      d.cacheWriteProviderMicrosPerMillion,
      d.inputCreditUnitsPerMillion,
      d.outputCreditUnitsPerMillion,
      d.cacheReadCreditUnitsPerMillion,
      d.cacheWriteCreditUnitsPerMillion
    ];
    if (!da(d.pricingRevision) || !S.every(GC) || d.outputCreditUnitsPerMillion < 1) {
      g.markInvalid();
      return;
    }
    await g.run(() => aw(o, d), u);
  }
  return /* @__PURE__ */ x.jsx(wg, { open: n, onOpenChange: (h) => {
    g.loading || a(h);
  }, children: /* @__PURE__ */ x.jsx(Eg, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pm-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ x.jsx(He, { label: r.text("pricingRevision"), children: /* @__PURE__ */ x.jsx(Qe, { value: d.pricingRevision, onChange: (h) => y("pricingRevision", h.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: r.text("currency"), children: /* @__PURE__ */ x.jsx(vo, { value: d.currency, onChange: (h) => y("currency", h.target.value), options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ x.jsx("h3", { children: r.text("providerRates") }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("inputProviderRate"), value: d.inputProviderMicrosPerMillion, onChange: (h) => y("inputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("outputProviderRate"), value: d.outputProviderMicrosPerMillion, onChange: (h) => y("outputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("cacheReadProviderRate"), value: d.cacheReadProviderMicrosPerMillion, onChange: (h) => y("cacheReadProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("cacheWriteProviderRate"), value: d.cacheWriteProviderMicrosPerMillion, onChange: (h) => y("cacheWriteProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ x.jsx("h3", { children: r.text("creditRates") }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("inputCreditRate"), value: d.inputCreditUnitsPerMillion, onChange: (h) => y("inputCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("outputCreditRate"), value: d.outputCreditUnitsPerMillion, onChange: (h) => y("outputCreditUnitsPerMillion", h), min: 1 }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("cacheReadCreditRate"), value: d.cacheReadCreditUnitsPerMillion, onChange: (h) => y("cacheReadCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ x.jsx($t, { label: r.text("cacheWriteCreditRate"), value: d.cacheWriteCreditUnitsPerMillion, onChange: (h) => y("cacheWriteCreditUnitsPerMillion", h) })
    ] }),
    /* @__PURE__ */ x.jsx(Ic, { mutation: g, t: r }),
    /* @__PURE__ */ x.jsx(Tg, { mutation: g, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function oc(n) {
  return `rev-v${n}-${Date.now().toString(36).slice(-4)}`;
}
function vN({ open: n, initialRoute: o, host: r, t: a, onOpenChange: u, onComplete: f }) {
  const d = (N) => {
    if (N) {
      const { status: G, revision: F, routingPolicy: Z, ...ce } = N;
      return {
        ...ce,
        routeRevision: oc(F + 1),
        expectedRevision: F,
        routingPolicy: Z ? {
          strategy: Z.strategy ?? "primary",
          targets: Z.targets ? [...Z.targets] : [],
          fallbacks: Z.fallbacks ? [...Z.fallbacks] : [],
          overrides: Z.overrides ? [...Z.overrides] : []
        } : { strategy: "primary", targets: [], fallbacks: [], overrides: [] }
      };
    }
    return {
      routeKey: "",
      routeRevision: oc(1),
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: "openai_responses",
      upstreamModel: "",
      maxRequestBytes: 1048576,
      maxOutputTokens: 4096,
      maxRequestsPerMinute: 60,
      maxConcurrentInvocations: 4,
      maxInvocationDurationMillis: 6e4,
      expectedRevision: 0,
      routingPolicy: { strategy: "primary", targets: [], fallbacks: [], overrides: [] }
    };
  }, [p, g] = v.useState(() => d(o)), y = v.useRef(/* @__PURE__ */ new Map()), b = Bc();
  v.useEffect(() => {
    n && g(d(o)), b.reset();
  }, [n, o]);
  const h = (N, G) => g((F) => ({ ...F, [N]: G })), S = p.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] }, _ = (N) => g((G) => ({ ...G, routingPolicy: { ...G.routingPolicy ?? { strategy: "primary" }, ...N } }));
  function w() {
    var G;
    const N = {
      connectionKey: p.connectionKey,
      connectionRevision: p.connectionRevision,
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel,
      weight: (((G = S.targets) == null ? void 0 : G.length) ?? 0) === 0 ? 80 : 20
    };
    _({ strategy: "weighted", targets: [...S.targets ?? [], N] });
  }
  function R(N, G) {
    _({ targets: (S.targets ?? []).map((F, Z) => Z === N ? { ...F, ...G } : F) });
  }
  function T(N) {
    const G = (S.targets ?? []).filter((F, Z) => Z !== N);
    _({ targets: G });
  }
  function E() {
    const N = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel,
      onStatuses: [429, 500, 502, 503, 504],
      onTimeout: !0
    };
    _({ fallbacks: [...S.fallbacks ?? [], N] });
  }
  function H(N, G) {
    _({ fallbacks: (S.fallbacks ?? []).map((F, Z) => Z === N ? { ...F, ...G } : F) });
  }
  function z(N) {
    _({ fallbacks: (S.fallbacks ?? []).filter((G, F) => F !== N) });
  }
  function P() {
    const N = {
      scopeType: "organization",
      scopeId: "",
      connectionKey: p.connectionKey,
      connectionRevision: p.connectionRevision,
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel
    };
    _({ overrides: [...S.overrides ?? [], N] });
  }
  function A(N, G) {
    _({ overrides: (S.overrides ?? []).map((F, Z) => Z === N ? { ...F, ...G } : F) });
  }
  function V(N) {
    _({ overrides: (S.overrides ?? []).filter((G, F) => F !== N) });
  }
  async function $(N) {
    N.preventDefault();
    const G = p.routeRevision.trim() || oc(p.expectedRevision + 1);
    if (!([p.routeKey, G, p.connectionKey, p.connectionRevision].every(mn) && da(p.pricingRevision) && RN(p.upstreamModel) && p.maxRequestBytes > 0 && p.maxRequestBytes <= 16 * 1024 * 1024 && p.maxOutputTokens > 0 && p.maxRequestsPerMinute > 0 && p.maxRequestsPerMinute <= 1e5 && p.maxConcurrentInvocations > 0 && p.maxConcurrentInvocations <= 1e3 && p.maxInvocationDurationMillis >= 1e3 && p.maxInvocationDurationMillis <= 3e5 && GC(p.expectedRevision))) {
      b.markInvalid();
      return;
    }
    await b.run(() => cw(r, { ...p, routeRevision: G }), f);
  }
  const K = (S.targets ?? []).reduce((N, G) => N + (Number.isFinite(G.weight) ? G.weight : 0), 0);
  return /* @__PURE__ */ x.jsx(wg, { open: n, onOpenChange: (N) => {
    b.loading || u(N);
  }, children: /* @__PURE__ */ x.jsx(Eg, { title: o ? a.text("routeEditDialogTitle") : a.text("routeDialogTitle"), description: a.text("routeDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pm-form", onSubmit: $, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ x.jsx(He, { label: a.text("routeKey"), children: o ? /* @__PURE__ */ x.jsx(Qe, { value: p.routeKey, readOnly: !0 }) : /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: a.text("routeKey"),
        value: p.routeKey,
        required: !0,
        custom: !0,
        load: (N) => bw(r, y.current, N),
        onPick: (N, G) => {
          const F = G && y.current.get(G.value);
          if (!F) {
            g((Z) => ({ ...Z, routeKey: N, expectedRevision: 0, routeRevision: oc(1) }));
            return;
          }
          g(d(F));
        }
      } }) }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("protocol"), children: /* @__PURE__ */ x.jsx(vo, { value: p.protocol, onChange: (N) => h("protocol", N.target.value), options: [{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }, { value: "google_generate_content", label: "Google Generate Content" }] }) }),
      /* @__PURE__ */ x.jsx("h3", { children: a.text("targetGroup") }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: a.text("connectionKey"),
        displayValue: p.connectionKey,
        value: p.connectionKey ? p.connectionKey + "@" + p.connectionRevision : "",
        required: !0,
        load: (N) => bi(r, "connections", N),
        onPick: (N, G) => g((F) => {
          var Z, ce;
          return {
            ...F,
            connectionKey: ((Z = G == null ? void 0 : G.meta) == null ? void 0 : Z.connectionKey) ?? "",
            connectionRevision: ((ce = G == null ? void 0 : G.meta) == null ? void 0 : ce.connectionRevision) ?? ""
          };
        })
      } }) : /* @__PURE__ */ x.jsx(Qe, { value: p.connectionKey, onChange: (N) => g({ ...p, connectionKey: N.target.value, connectionRevision: "" }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("connectionRevision"), children: /* @__PURE__ */ x.jsx(Qe, { value: p.connectionRevision, readOnly: r.hasCapability(Gn.connections), onChange: (N) => h("connectionRevision", N.target.value), required: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: a.text("pricingRevision"),
        value: p.pricingRevision,
        required: !0,
        load: (N) => bi(r, "pricing", N),
        onPick: (N) => h("pricingRevision", N)
      } }) : /* @__PURE__ */ x.jsx(Qe, { value: p.pricingRevision, onChange: (N) => h("pricingRevision", N.target.value), required: !0 }) }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("upstreamModel"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: {
        label: a.text("upstreamModel"),
        value: p.upstreamModel,
        required: !0,
        custom: !0,
        load: r.hasCapability(Gn.catalog) ? (N) => bi(r, "models", N) : void 0,
        onPick: (N) => h("upstreamModel", N)
      } }) }),
      /* @__PURE__ */ x.jsx("h3", { children: a.text("routingPolicyColumn") }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("routingStrategy"), children: /* @__PURE__ */ x.jsx(
        vo,
        {
          value: S.strategy ?? "primary",
          onChange: (N) => {
            var F;
            const G = N.target.value;
            G === "weighted" && (((F = S.targets) == null ? void 0 : F.length) ?? 0) === 0 && p.connectionKey ? _({
              strategy: "weighted",
              targets: [{
                connectionKey: p.connectionKey,
                connectionRevision: p.connectionRevision,
                pricingRevision: p.pricingRevision,
                protocol: p.protocol,
                upstreamModel: p.upstreamModel,
                weight: 100
              }]
            }) : _({ strategy: G });
          },
          options: [
            { value: "primary", label: a.text("strategyPrimary") },
            { value: "weighted", label: a.text("strategyWeighted") }
          ]
        }
      ) }),
      /* @__PURE__ */ x.jsx(He, { label: a.text("routeRevision"), children: /* @__PURE__ */ x.jsx(Qe, { value: p.routeRevision, onChange: (N) => h("routeRevision", N.target.value), required: !0 }) }),
      S.strategy === "weighted" ? /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ x.jsxs("strong", { children: [
            a.text("weightedTargetsGroup"),
            " (",
            K,
            "%)"
          ] }),
          /* @__PURE__ */ x.jsxs(Et, { type: "button", variant: "ghost", onClick: w, children: [
            /* @__PURE__ */ x.jsx(lc, { size: 14, "aria-hidden": "true" }),
            a.text("addWeightedTarget")
          ] })
        ] }),
        (S.targets ?? []).map((N, G) => /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ x.jsx(He, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: N.connectionKey,
              value: N.connectionKey ? `${N.connectionKey}@${N.connectionRevision}` : "",
              load: (F) => bi(r, "connections", F),
              onPick: (F, Z) => {
                var ce, se;
                return R(G, { connectionKey: ((ce = Z == null ? void 0 : Z.meta) == null ? void 0 : ce.connectionKey) ?? "", connectionRevision: ((se = Z == null ? void 0 : Z.meta) == null ? void 0 : se.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ x.jsx(Qe, { value: N.connectionKey, onChange: (F) => R(G, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
              label: a.text("pricingRevision"),
              value: N.pricingRevision,
              load: (F) => bi(r, "pricing", F),
              onPick: (F) => R(G, { pricingRevision: F })
            } }) : /* @__PURE__ */ x.jsx(Qe, { value: N.pricingRevision, onChange: (F) => R(G, { pricingRevision: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("upstreamModel"), children: /* @__PURE__ */ x.jsx(Qe, { value: N.upstreamModel, onChange: (F) => R(G, { upstreamModel: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx($t, { label: a.text("weightPercent"), value: N.weight, onChange: (F) => R(G, { weight: F }), min: 1 })
          ] }),
          /* @__PURE__ */ x.jsx(Et, { type: "button", variant: "ghost", onClick: () => T(G), children: a.text("removeItem") })
        ] }, G))
      ] }) : null,
      /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ x.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ x.jsx("strong", { children: a.text("fallbackChainGroup") }),
            /* @__PURE__ */ x.jsx("praxis-tip", { label: a.text("fallbackChainGroup"), text: a.text("fallbackHint") })
          ] }),
          /* @__PURE__ */ x.jsxs(Et, { type: "button", variant: "ghost", onClick: E, children: [
            /* @__PURE__ */ x.jsx(lc, { size: 14, "aria-hidden": "true" }),
            a.text("addFallbackTarget")
          ] })
        ] }),
        (S.fallbacks ?? []).map((N, G) => /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ x.jsx(He, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: N.connectionKey,
              value: N.connectionKey ? `${N.connectionKey}@${N.connectionRevision}` : "",
              load: (F) => bi(r, "connections", F),
              onPick: (F, Z) => {
                var ce, se;
                return H(G, { connectionKey: ((ce = Z == null ? void 0 : Z.meta) == null ? void 0 : ce.connectionKey) ?? "", connectionRevision: ((se = Z == null ? void 0 : Z.meta) == null ? void 0 : se.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ x.jsx(Qe, { value: N.connectionKey, onChange: (F) => H(G, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
              label: a.text("pricingRevision"),
              value: N.pricingRevision,
              load: (F) => bi(r, "pricing", F),
              onPick: (F) => H(G, { pricingRevision: F })
            } }) : /* @__PURE__ */ x.jsx(Qe, { value: N.pricingRevision, onChange: (F) => H(G, { pricingRevision: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("upstreamModel"), children: /* @__PURE__ */ x.jsx(Qe, { value: N.upstreamModel, onChange: (F) => H(G, { upstreamModel: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("retryStatuses"), children: /* @__PURE__ */ x.jsx(Qe, { value: (N.onStatuses ?? [429, 500, 502, 503, 504]).join(","), onChange: (F) => H(G, { onStatuses: F.target.value.split(",").map((Z) => Number(Z.trim())).filter((Z) => Number.isInteger(Z) && Z >= 400 && Z <= 599) }) }) })
          ] }),
          /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item__foot", children: [
            /* @__PURE__ */ x.jsxs("label", { className: "pm-checkbox", children: [
              /* @__PURE__ */ x.jsx("input", { type: "checkbox", checked: N.onTimeout !== !1, onChange: (F) => H(G, { onTimeout: F.target.checked }) }),
              /* @__PURE__ */ x.jsx("span", { children: a.text("retryOnTimeout") })
            ] }),
            /* @__PURE__ */ x.jsx(Et, { type: "button", variant: "ghost", onClick: () => z(G), children: a.text("removeItem") })
          ] })
        ] }, G))
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ x.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ x.jsx("strong", { children: a.text("overridesGroup") }),
            /* @__PURE__ */ x.jsx("praxis-tip", { label: a.text("overridesGroup"), text: a.text("overrideHint") })
          ] }),
          /* @__PURE__ */ x.jsxs(Et, { type: "button", variant: "ghost", onClick: P, children: [
            /* @__PURE__ */ x.jsx(lc, { size: 14, "aria-hidden": "true" }),
            a.text("addOverrideTarget")
          ] })
        ] }),
        (S.overrides ?? []).map((N, G) => /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ x.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ x.jsx(He, { label: a.text("scopeType"), children: /* @__PURE__ */ x.jsx(vo, { value: N.scopeType, onChange: (F) => A(G, { scopeType: F.target.value }), options: [{ value: "organization", label: a.text("scopeOrganization") }, { value: "role", label: a.text("scopeRole") }, { value: "user", label: a.text("scopeUser") }] }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("scopeId"), children: /* @__PURE__ */ x.jsx(Qe, { value: N.scopeId, onChange: (F) => A(G, { scopeId: F.target.value }), placeholder: "org-rd / role-admin / user-1" }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ x.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: N.connectionKey,
              value: N.connectionKey ? `${N.connectionKey}@${N.connectionRevision}` : "",
              load: (F) => bi(r, "connections", F),
              onPick: (F, Z) => {
                var ce, se;
                return A(G, { connectionKey: ((ce = Z == null ? void 0 : Z.meta) == null ? void 0 : ce.connectionKey) ?? "", connectionRevision: ((se = Z == null ? void 0 : Z.meta) == null ? void 0 : se.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ x.jsx(Qe, { value: N.connectionKey, onChange: (F) => A(G, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ x.jsx(He, { label: a.text("upstreamModel"), children: /* @__PURE__ */ x.jsx(Qe, { value: N.upstreamModel, onChange: (F) => A(G, { upstreamModel: F.target.value }) }) })
          ] }),
          /* @__PURE__ */ x.jsx(Et, { type: "button", variant: "ghost", onClick: () => V(G), children: a.text("removeItem") })
        ] }, G))
      ] }),
      /* @__PURE__ */ x.jsx("h3", { children: a.text("limitsGroup") }),
      /* @__PURE__ */ x.jsx($t, { label: a.text("maxRequestBytes"), value: p.maxRequestBytes, onChange: (N) => h("maxRequestBytes", N), min: 1 }),
      /* @__PURE__ */ x.jsx($t, { label: a.text("maxOutputTokens"), value: p.maxOutputTokens, onChange: (N) => h("maxOutputTokens", N), min: 1 }),
      /* @__PURE__ */ x.jsx($t, { label: a.text("maxRequestsPerMinute"), value: p.maxRequestsPerMinute, onChange: (N) => h("maxRequestsPerMinute", N), min: 1 }),
      /* @__PURE__ */ x.jsx($t, { label: a.text("maxConcurrentInvocations"), value: p.maxConcurrentInvocations, onChange: (N) => h("maxConcurrentInvocations", N), min: 1 }),
      /* @__PURE__ */ x.jsx($t, { label: a.text("maxInvocationDuration"), value: p.maxInvocationDurationMillis, onChange: (N) => h("maxInvocationDurationMillis", N), min: 1e3 })
    ] }),
    /* @__PURE__ */ x.jsx(Ic, { mutation: b, t: a }),
    /* @__PURE__ */ x.jsx(Tg, { mutation: b, t: a, onCancel: () => u(!1) })
  ] }) }) });
}
function hN({ target: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
  const f = Bc(), [d, p] = v.useState("");
  if (v.useEffect(() => {
    if (!n) {
      p(""), f.reset();
      return;
    }
    n.kind === "routes" && p(`${n.value.routeRevision}-off-${Date.now().toString(36).slice(-4)}`);
  }, [n]), !n || n.kind === "catalog") return null;
  const g = n, y = CN(g, r);
  async function b(h) {
    if (h.preventDefault(), g.kind === "routes" && !mn(d)) {
      f.markInvalid();
      return;
    }
    const S = g.kind === "connections" ? rw(o, g.value) : g.kind === "pricing" ? uw(o, g.value) : fw(o, g.value, d);
    await f.run(() => S, u);
  }
  return /* @__PURE__ */ x.jsx(nN, { open: !0, onOpenChange: (h) => {
    f.loading || a(h);
  }, children: /* @__PURE__ */ x.jsx(oN, { title: y.title, description: y.description, children: /* @__PURE__ */ x.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: b, children: [
    g.kind === "routes" ? /* @__PURE__ */ x.jsx(He, { label: r.text("disabledRouteRevision"), children: /* @__PURE__ */ x.jsx(Qe, { value: d, onChange: (h) => p(h.target.value), required: !0, autoFocus: !0 }) }) : null,
    /* @__PURE__ */ x.jsx(Ic, { mutation: f, t: r }),
    /* @__PURE__ */ x.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ x.jsx(iN, { asChild: !0, children: /* @__PURE__ */ x.jsx(Et, { type: "button", disabled: f.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ x.jsx(Et, { variant: "danger", disabled: f.loading, children: f.loading ? r.text("working") : y.confirm })
    ] })
  ] }) }) });
}
function Bc() {
  const [n, o] = v.useState({ loading: !1 }), r = v.useRef(!0);
  return v.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...n,
    async run(a, u) {
      o({ loading: !0 });
      try {
        await a(), r.current && (o({ loading: !1 }), u());
      } catch (f) {
        r.current && o({ loading: !1, error: wN(f) });
      }
    },
    markInvalid() {
      o({ loading: !1, invalid: !0 });
    },
    reset() {
      o({ loading: !1 });
    }
  };
}
function Ic({ mutation: n, t: o }) {
  return n.invalid ? /* @__PURE__ */ x.jsx("p", { className: "pm-form-error", role: "alert", children: o.text("invalidForm") }) : n.error ? /* @__PURE__ */ x.jsx("p", { className: "pm-form-error", role: "alert", children: EN(n.error, o) }) : null;
}
function Tg({ mutation: n, t: o, onCancel: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pm-form-actions", children: [
    /* @__PURE__ */ x.jsx(Et, { type: "button", onClick: r, disabled: n.loading, children: o.text("cancel") }),
    /* @__PURE__ */ x.jsx(Et, { variant: "primary", disabled: n.loading, children: n.loading ? o.text("working") : o.text("confirmPublish") })
  ] });
}
function He({ label: n, hint: o, children: r }) {
  return /* @__PURE__ */ x.jsxs("label", { className: "pm-field", children: [
    /* @__PURE__ */ x.jsxs("span", { className: o ? "praxis-title" : void 0, children: [
      n,
      o ? /* @__PURE__ */ x.jsx("praxis-tip", { label: n, text: o }) : null
    ] }),
    r
  ] });
}
function $t({ label: n, value: o, onChange: r, min: a = 0 }) {
  return /* @__PURE__ */ x.jsx(He, { label: n, children: /* @__PURE__ */ x.jsx(Qe, { type: "number", inputMode: "numeric", min: a, step: 1, value: o, onChange: (u) => r(Number(u.target.value)), required: !0 }) });
}
function tp({ label: n, value: o, tone: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ x.jsx("span", { children: n }),
    /* @__PURE__ */ x.jsx("strong", { children: o })
  ] });
}
function np({ columns: n, text: o, action: r, onAction: a }) {
  return /* @__PURE__ */ x.jsx("tr", { children: /* @__PURE__ */ x.jsx("td", { colSpan: n, children: /* @__PURE__ */ x.jsxs("div", { className: "pm-state", children: [
    o,
    r && a ? /* @__PURE__ */ x.jsx(Et, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function Ke({ children: n }) {
  return /* @__PURE__ */ x.jsx("span", { className: "pm-code", children: n });
}
function fc({ status: n, t: o }) {
  if (n === "catalog") return /* @__PURE__ */ x.jsx(go, { tone: "neutral", children: o.text("published") });
  const r = n, a = n === "active" || n === "published" ? "success" : n === "retired" || n === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ x.jsx(go, { tone: a, children: o.text(r) });
}
function yN(n) {
  return n === "connections" ? ["active", "revoked"] : n === "pricing" ? ["published", "retired"] : n === "routes" ? ["published", "disabled"] : [];
}
function Np(n) {
  return n.kind === "catalog" ? "catalog" : n.value.status;
}
function zp(n) {
  return n.kind === "catalog" ? n.value.routeRevision : String(n.value.revision);
}
function jp(n) {
  return n.kind === "catalog" || n.kind === "routes" ? n.value.routeKey : n.kind === "connections" ? n.value.connectionKey : n.value.pricingRevision;
}
function xN(n) {
  return (n.kind === "catalog" ? [n.value.routeKey, n.value.routeRevision, n.value.model, n.value.protocol] : n.kind === "connections" ? [n.value.connectionKey, n.value.connectionRevision, n.value.provider, n.value.upstream, n.value.status] : n.kind === "pricing" ? [n.value.pricingRevision, n.value.currency, n.value.status] : [n.value.routeKey, n.value.routeRevision, n.value.upstreamModel, n.value.connectionKey, n.value.pricingRevision, n.value.status]).join(" ").toLowerCase();
}
function SN(n, o) {
  return n.kind === "catalog" ? [[o.text("routeKey"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.routeKey })], [o.text("routeRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.routeRevision })], [o.text("model"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.model })], [o.text("protocol"), Sc(n.value.protocol)], [o.text("maxOutputTokens"), o.number(n.value.maxOutputTokens)]] : n.kind === "connections" ? [[o.text("connectionKey"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.connectionKey })], [o.text("connectionRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.connectionRevision })], [o.text("provider"), n.value.provider], [o.text("upstream"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.upstream })], [o.text("credentialSecretId"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.credentialSecretId })], [o.text("credentialGrantId"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.credentialGrantId })], [o.text("authScheme"), kC(n.value.authScheme, o)], ...n.value.authHeaderName ? [[o.text("authHeaderName"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.authHeaderName })]] : []] : n.kind === "pricing" ? [[o.text("pricingRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.pricingRevision })], [o.text("currency"), n.value.currency], [o.text("inputProviderRate"), o.number(n.value.inputProviderMicrosPerMillion)], [o.text("outputProviderRate"), o.number(n.value.outputProviderMicrosPerMillion)], [o.text("cacheReadProviderRate"), o.number(n.value.cacheReadProviderMicrosPerMillion)], [o.text("cacheWriteProviderRate"), o.number(n.value.cacheWriteProviderMicrosPerMillion)], [o.text("inputCreditRate"), o.number(n.value.inputCreditUnitsPerMillion)], [o.text("outputCreditRate"), o.number(n.value.outputCreditUnitsPerMillion)], [o.text("cacheReadCreditRate"), o.number(n.value.cacheReadCreditUnitsPerMillion)], [o.text("cacheWriteCreditRate"), o.number(n.value.cacheWriteCreditUnitsPerMillion)]] : [[o.text("routeKey"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.routeKey })], [o.text("routeRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.routeRevision })], [o.text("connectionKey"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.connectionKey })], [o.text("connectionRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.connectionRevision })], [o.text("pricingRevision"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.pricingRevision })], [o.text("protocol"), Sc(n.value.protocol)], [o.text("upstreamModel"), /* @__PURE__ */ x.jsx(Ke, { children: n.value.upstreamModel })], [o.text("maxRequestBytes"), o.number(n.value.maxRequestBytes)], [o.text("maxOutputTokens"), o.number(n.value.maxOutputTokens)], [o.text("maxRequestsPerMinute"), o.number(n.value.maxRequestsPerMinute)], [o.text("maxConcurrentInvocations"), o.number(n.value.maxConcurrentInvocations)], [o.text("maxInvocationDuration"), o.number(n.value.maxInvocationDurationMillis)]];
}
function bN(n, o) {
  return n.kind === "connections" ? o.text("revoke") : n.kind === "pricing" ? o.text("retire") : o.text("disable");
}
function CN(n, o) {
  return n.kind === "connections" ? { title: o.text("revokeTitle"), description: o.text("revokeDescription"), confirm: o.text("confirmRevoke") } : n.kind === "pricing" ? { title: o.text("retireTitle"), description: o.text("retireDescription"), confirm: o.text("confirmRetire") } : { title: o.text("disableTitle"), description: o.text("disableDescription"), confirm: o.text("confirmDisable") };
}
function Sc(n) {
  return n === "openai_responses" ? "OpenAI Responses" : n === "openai_chat" ? "OpenAI Chat" : n === "google_generate_content" ? "Google Generate Content" : "Anthropic Messages";
}
function kC(n, o) {
  return n === "bearer" ? o.text("bearer") : n === "x_api_key" ? o.text("xApiKey") : o.text("customHeader");
}
function _N(n) {
  try {
    return new URL(n).host;
  } catch {
    return n;
  }
}
function RN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(n);
}
function GC(n) {
  return Number.isSafeInteger(n) && n >= 0;
}
function wN(n) {
  return n instanceof On ? n : new On(503, "request_failed");
}
function EN(n, o) {
  return n.status === 403 ? o.text("forbidden") : n.status === 409 || n.status === 412 ? o.text("conflict") : n.status === 429 ? o.text("rateLimited") : n.code === "invalid_response" ? o.text("responseInvalid") : o.text("mutationFailed");
}
const TN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.inline{display:inline}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:var(--praxis-ink,#17243b);--pm-muted:var(--praxis-secondary,#50617a);--pm-line:var(--praxis-line,#dce3ed);--pm-soft:var(--praxis-subtle,#f7f9fc);--pm-panel:#fff;--pm-brand:var(--praxis-action,#2554ce);--pm-brand-hover:var(--praxis-hover,#1b40a6);--pm-brand-soft:var(--praxis-selection,#e9efff);--pm-focus:var(--praxis-focus,#3565df);--pm-success:var(--praxis-success,#087451);--pm-success-soft:#137a5014;--pm-warning:var(--praxis-warning,#935407);--pm-warning-soft:#f59e0b1a;--pm-danger:var(--praxis-danger,#b52c36);--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pm-page :is(button,input){font-family:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-title-block>div{align-items:center;gap:6px;display:flex}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px;line-height:22px}.pm-workspace{background:var(--pm-panel);border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:68px;padding:12px 16px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fff;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%}.pm-table-shell th{background:var(--praxis-subtle,#f7f9fc);color:var(--pm-muted);letter-spacing:normal;text-align:left;white-space:nowrap;padding:10px 16px;font-size:13px;font-weight:600}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px;font-size:13px;line-height:20px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link,.pm-versioned{overflow-wrap:anywhere;gap:2px;display:grid}.pm-table-link small,.pm-versioned small{color:var(--pm-muted);font-size:12px;font-weight:450}.pm-table-link strong{color:var(--pm-brand);font-weight:550}.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:right;font-variant-numeric:tabular-nums}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;min-height:55px;padding:8px 14px;font-size:12px;display:flex}.pm-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pm-pagination label{align-items:center;gap:7px;display:flex}.pm-pagination .pm-select{width:74px;min-height:34px}.pm-button{border-radius:var(--praxis-control-radius,8px);cursor:pointer;border:1px solid #0000;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{border-radius:var(--praxis-control-radius,8px);color:var(--pm-ink);background:#fff;border:1px solid #b9c5d6;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);font:14px/1.5 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px;overflow-y:auto}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;flex-direction:column;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;display:flex;position:fixed;top:0;bottom:0;right:0;overflow:hidden;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{border-radius:var(--praxis-control-radius,8px);color:var(--pm-muted);cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 22px 22px;scroll-padding-bottom:84px;overflow-y:auto}.pm-form{grid-template-columns:minmax(0,1fr);gap:17px;display:grid}.pm-modal .pm-dialog-body{padding-bottom:0}.pm-alert .pm-form-actions{margin-top:16px;padding-bottom:0;position:static}.pm-form-grid h3{border-top:1px solid var(--pm-line);color:var(--pm-ink);grid-column:1/-1;padding-top:14px;font-size:14px;font-weight:600}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding:16px 0;display:flex;position:sticky;bottom:0}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{z-index:2;border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:22px -22px -22px;padding:14px 22px;display:flex;position:sticky;bottom:-22px}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@container not (min-width:640px){.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:left}}.pm-modal,.pm-drawer,.pm-alert{overflow-wrap:anywhere;overscroll-behavior:contain;scroll-padding-bottom:84px}.pm-pagination,.pm-pagination>div{flex-wrap:wrap}@media(max-width:899px){.pm-page{padding:18px 14px}.pm-title-block{flex:208px;min-width:0}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pm-title-block p{font-size:14px;line-height:22px}.pm-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pm-page .pm-button,.pm-input,.pm-select{min-height:44px}.pm-summary-item{overflow-wrap:anywhere}.pm-detail-status{flex-wrap:wrap}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{flex:none;min-width:0;max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}.pm-toolbar{flex-wrap:wrap;justify-content:flex-start}.pm-count{color:var(--pm-muted);margin-left:auto;font-size:13px}.pm-summary-item>span{font-size:13px;font-weight:500}.pm-summary-item strong{font-size:25px;font-weight:650;line-height:1.25}.pm-table-link{align-content:center;min-height:32px}.pm-table-link strong{font-size:14px}.pm-table-shell tr:focus-within{background:var(--pm-soft)}.pm-table-shell td code{font-size:12px;line-height:19px}@container (min-width:640px){.pm-table-shell :is([data-column=input],[data-column=output],[data-column=limit]){text-align:right;font-variant-numeric:tabular-nums}}@media(max-width:700px){.pm-count{margin:0}.pm-table-link{min-height:44px}}.pm-table-shell tbody tr{cursor:pointer}.pm-table-shell th[data-column=actions],.pm-table-shell td[data-column=actions]{text-align:right;white-space:nowrap}.pm-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pm-row-action-btn{border:1px solid var(--pm-line);min-width:0;min-height:28px;color:var(--pm-ink);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-row-action-btn:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-row-action-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pm-row-action-btn--primary{color:var(--pm-brand);background:var(--pm-brand-soft);border-color:#2554ce4d}.pm-row-action-btn--danger{color:var(--pm-danger);background:var(--pm-danger-soft);border-color:#b6362e3d}.pm-row-action-btn--danger:hover:not(:disabled){color:var(--pm-danger);background:#b6362e24;border-color:#b6362e73}.pm-row-action-btn--icon{min-width:28px;padding:0 6px}.pm-row-actions-more{display:inline-flex;position:relative}.pm-row-actions-menu{z-index:160;background:var(--pm-panel);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pm-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pm-ink);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pm-row-actions-item:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand)}.pm-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pm-row-actions-item--danger{color:var(--pm-danger)}.pm-row-actions-item--danger:hover:not(:disabled){background:var(--pm-danger-soft);color:var(--pm-danger)}.praxis-inspector-pane.pm-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pm-line);background:var(--pm-panel);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);color:var(--pm-ink);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pm-inspector,.praxis-inspector-pane.pm-inspector *{box-sizing:border-box}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pm-collapse-btn{border:1px solid var(--pm-line);min-height:30px;color:var(--pm-muted);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-collapse-btn:hover{background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-collapse-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-policy-badges{flex-wrap:wrap;align-items:center;gap:4px;display:inline-flex}.pm-probe-card,.pm-policy-detail{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;margin:12px 0 16px;padding:12px}.pm-probe-card__head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;display:flex}.pm-probe-card__note{color:var(--pm-muted,#64748b);margin:6px 0 0;font-size:13px}.pm-probe-card__error{color:#dc2626;margin:6px 0 0;font-size:13px}.pm-probe-list{flex-direction:column;gap:8px;margin:8px 0 0;padding:0;list-style:none;display:flex}.pm-probe-row{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:4px;padding:8px 10px;display:flex}.pm-probe-row__main{flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;display:flex}.pm-probe-row__model{color:var(--pm-muted,#64748b);font-size:12px}.pm-probe-row__meta{color:var(--pm-muted,#64748b);gap:10px;font-size:12px;display:flex}.pm-policy-detail__group{margin-top:8px}.pm-policy-detail__label{color:var(--pm-muted,#64748b);margin-bottom:4px;font-size:12px;font-weight:600;display:block}.pm-policy-detail ul,.pm-policy-detail ol{flex-direction:column;gap:4px;margin:0;padding-left:18px;font-size:13px;display:flex}.pm-policy-section{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;flex-direction:column;grid-column:1/-1;gap:10px;padding:12px;display:flex}.pm-policy-section__head{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-policy-item{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:8px;padding:10px;display:flex}.pm-policy-item__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.pm-policy-item__foot{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-checkbox{color:var(--pm-text,#0f172a);cursor:pointer;align-items:center;gap:6px;font-size:13px;display:inline-flex}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Pp = "praxis-llm-gateway-module-v0.2.8";
let ip = 0;
function kc(n, o, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (J1(o), !o.hasCapability(Gn[r])) throw new TypeError("Praxis Model capability is missing");
  NN(), ip += 1;
  const a = Z1.createRoot(n);
  a.render(/* @__PURE__ */ x.jsx(aN, { host: o, area: r }));
  let u = !0;
  return {
    unmount() {
      var f;
      u && (u = !1, a.unmount(), ip -= 1, ip === 0 && ((f = document.querySelector(`style[data-praxis-module="${Pp}"]`)) == null || f.remove()));
    }
  };
}
function ON(n, o) {
  return kc(n, o, "catalog");
}
function DN(n, o) {
  return kc(n, o, "connections");
}
function MN(n, o) {
  return kc(n, o, "pricing");
}
function AN(n, o) {
  return kc(n, o, "routes");
}
function NN() {
  if (document.querySelector(`style[data-praxis-module="${Pp}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Pp, n.textContent = TN, document.head.append(n);
}
var cx;
(cx = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || cx.register({
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.8",
  exports: {
    mountPraxisModelCatalogModule: ON,
    mountPraxisModelConnectionsModule: DN,
    mountPraxisModelPricingModule: MN,
    mountPraxisModelRoutesModule: AN
  }
});
export {
  ON as mountPraxisModelCatalogModule,
  DN as mountPraxisModelConnectionsModule,
  MN as mountPraxisModelPricingModule,
  AN as mountPraxisModelRoutesModule
};
