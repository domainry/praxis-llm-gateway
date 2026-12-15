var Jy = (n) => {
  throw TypeError(n);
};
var Wy = (n, o, r) => o.has(n) || Jy("Cannot " + r);
var wt = (n, o, r) => (Wy(n, o, "read from private field"), r ? r.call(n) : o.get(n)), e0 = (n, o, r) => o.has(n) ? Jy("Cannot add the same private member more than once") : o instanceof WeakSet ? o.add(n) : o.set(n, r), wd = (n, o, r, a) => (Wy(n, o, "write to private field"), a ? a.call(n, r) : o.set(n, r), r);
function I1(n, o) {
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
function fx(n) {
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
function k1() {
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
function G1() {
  return n0 || (n0 = 1, Ed.exports = k1()), Ed.exports;
}
var v = G1(), Td = { exports: {} }, ea = {}, Od = { exports: {} }, Md = {};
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
function q1() {
  return i0 || (i0 = 1, (function(n) {
    function o(V, ne) {
      var J = V.length;
      V.push(ne);
      e: for (; 0 < J; ) {
        var ce = J - 1 >>> 1, oe = V[ce];
        if (0 < u(oe, ne))
          V[ce] = ne, V[J] = oe, J = ce;
        else break e;
      }
    }
    function r(V) {
      return V.length === 0 ? null : V[0];
    }
    function a(V) {
      if (V.length === 0) return null;
      var ne = V[0], J = V.pop();
      if (J !== ne) {
        V[0] = J;
        e: for (var ce = 0, oe = V.length, ge = oe >>> 1; ce < ge; ) {
          var Ne = 2 * (ce + 1) - 1, $e = V[Ne], D = Ne + 1, Z = V[D];
          if (0 > u($e, J))
            D < oe && 0 > u(Z, $e) ? (V[ce] = Z, V[D] = J, ce = D) : (V[ce] = $e, V[Ne] = J, ce = Ne);
          else if (D < oe && 0 > u(Z, J))
            V[ce] = Z, V[D] = J, ce = D;
          else break e;
        }
      }
      return ne;
    }
    function u(V, ne) {
      var J = V.sortIndex - ne.sortIndex;
      return J !== 0 ? J : V.id - ne.id;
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
    var g = [], x = [], S = 1, h = null, b = 3, _ = !1, w = !1, R = !1, E = !1, T = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function U(V) {
      for (var ne = r(x); ne !== null; ) {
        if (ne.callback === null) a(x);
        else if (ne.startTime <= V)
          a(x), ne.sortIndex = ne.expirationTime, o(g, ne);
        else break;
        ne = r(x);
      }
    }
    function N(V) {
      if (R = !1, U(V), !w)
        if (r(g) !== null)
          w = !0, B || (B = !0, W());
        else {
          var ne = r(x);
          ne !== null && F(N, ne.startTime - V);
        }
    }
    var B = !1, H = -1, Y = 5, te = -1;
    function ie() {
      return E ? !0 : !(n.unstable_now() - te < Y);
    }
    function se() {
      if (E = !1, B) {
        var V = n.unstable_now();
        te = V;
        var ne = !0;
        try {
          e: {
            w = !1, R && (R = !1, A(H), H = -1), _ = !0;
            var J = b;
            try {
              t: {
                for (U(V), h = r(g); h !== null && !(h.expirationTime > V && ie()); ) {
                  var ce = h.callback;
                  if (typeof ce == "function") {
                    h.callback = null, b = h.priorityLevel;
                    var oe = ce(
                      h.expirationTime <= V
                    );
                    if (V = n.unstable_now(), typeof oe == "function") {
                      h.callback = oe, U(V), ne = !0;
                      break t;
                    }
                    h === r(g) && a(g), U(V);
                  } else a(g);
                  h = r(g);
                }
                if (h !== null) ne = !0;
                else {
                  var ge = r(x);
                  ge !== null && F(
                    N,
                    ge.startTime - V
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              h = null, b = J, _ = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? W() : B = !1;
        }
      }
    }
    var W;
    if (typeof j == "function")
      W = function() {
        j(se);
      };
    else if (typeof MessageChannel < "u") {
      var z = new MessageChannel(), q = z.port2;
      z.port1.onmessage = se, W = function() {
        q.postMessage(null);
      };
    } else
      W = function() {
        T(se, 0);
      };
    function F(V, ne) {
      H = T(function() {
        V(n.unstable_now());
      }, ne);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, n.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < V ? Math.floor(1e3 / V) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(V) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = b;
      }
      var J = b;
      b = ne;
      try {
        return V();
      } finally {
        b = J;
      }
    }, n.unstable_requestPaint = function() {
      E = !0;
    }, n.unstable_runWithPriority = function(V, ne) {
      switch (V) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          V = 3;
      }
      var J = b;
      b = V;
      try {
        return ne();
      } finally {
        b = J;
      }
    }, n.unstable_scheduleCallback = function(V, ne, J) {
      var ce = n.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? ce + J : ce) : J = ce, V) {
        case 1:
          var oe = -1;
          break;
        case 2:
          oe = 250;
          break;
        case 5:
          oe = 1073741823;
          break;
        case 4:
          oe = 1e4;
          break;
        default:
          oe = 5e3;
      }
      return oe = J + oe, V = {
        id: S++,
        callback: ne,
        priorityLevel: V,
        startTime: J,
        expirationTime: oe,
        sortIndex: -1
      }, J > ce ? (V.sortIndex = J, o(x, V), r(g) === null && V === r(x) && (R ? (A(H), H = -1) : R = !0, F(N, J - ce))) : (V.sortIndex = oe, o(g, V), w || _ || (w = !0, B || (B = !0, W()))), V;
    }, n.unstable_shouldYield = ie, n.unstable_wrapCallback = function(V) {
      var ne = b;
      return function() {
        var J = b;
        b = ne;
        try {
          return V.apply(this, arguments);
        } finally {
          b = J;
        }
      };
    };
  })(Md)), Md;
}
var o0;
function F1() {
  return o0 || (o0 = 1, Od.exports = q1()), Od.exports;
}
var Dd = { exports: {} }, xe = {};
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
function K1() {
  if (l0) return xe;
  l0 = 1;
  var n = Symbol.for("react.transitional.element"), o = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function w(D) {
    return D === null || typeof D != "object" ? null : (D = _ && D[_] || D["@@iterator"], typeof D == "function" ? D : null);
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
  }, E = Object.assign, T = {};
  function A(D, Z, re) {
    this.props = D, this.context = Z, this.refs = T, this.updater = re || R;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(D, Z) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, Z, "setState");
  }, A.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function j() {
  }
  j.prototype = A.prototype;
  function U(D, Z, re) {
    this.props = D, this.context = Z, this.refs = T, this.updater = re || R;
  }
  var N = U.prototype = new j();
  N.constructor = U, E(N, A.prototype), N.isPureReactComponent = !0;
  var B = Array.isArray;
  function H() {
  }
  var Y = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function ie(D, Z, re) {
    var ue = re.ref;
    return {
      $$typeof: n,
      type: D,
      key: Z,
      ref: ue !== void 0 ? ue : null,
      props: re
    };
  }
  function se(D, Z) {
    return ie(D.type, Z, D.props);
  }
  function W(D) {
    return typeof D == "object" && D !== null && D.$$typeof === n;
  }
  function z(D) {
    var Z = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(re) {
      return Z[re];
    });
  }
  var q = /\/+/g;
  function F(D, Z) {
    return typeof D == "object" && D !== null && D.key != null ? z("" + D.key) : Z.toString(36);
  }
  function V(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(H, H) : (D.status = "pending", D.then(
          function(Z) {
            D.status === "pending" && (D.status = "fulfilled", D.value = Z);
          },
          function(Z) {
            D.status === "pending" && (D.status = "rejected", D.reason = Z);
          }
        )), D.status) {
          case "fulfilled":
            return D.value;
          case "rejected":
            throw D.reason;
        }
    }
    throw D;
  }
  function ne(D, Z, re, ue, be) {
    var Se = typeof D;
    (Se === "undefined" || Se === "boolean") && (D = null);
    var K = !1;
    if (D === null) K = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          K = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case n:
            case o:
              K = !0;
              break;
            case S:
              return K = D._init, ne(
                K(D._payload),
                Z,
                re,
                ue,
                be
              );
          }
      }
    if (K)
      return be = be(D), K = ue === "" ? "." + F(D, 0) : ue, B(be) ? (re = "", K != null && (re = K.replace(q, "$&/") + "/"), ne(be, Z, re, "", function(ve) {
        return ve;
      })) : be != null && (W(be) && (be = se(
        be,
        re + (be.key == null || D && D.key === be.key ? "" : ("" + be.key).replace(
          q,
          "$&/"
        ) + "/") + K
      )), Z.push(be)), 1;
    K = 0;
    var ee = ue === "" ? "." : ue + ":";
    if (B(D))
      for (var ae = 0; ae < D.length; ae++)
        ue = D[ae], Se = ee + F(ue, ae), K += ne(
          ue,
          Z,
          re,
          Se,
          be
        );
    else if (ae = w(D), typeof ae == "function")
      for (D = ae.call(D), ae = 0; !(ue = D.next()).done; )
        ue = ue.value, Se = ee + F(ue, ae++), K += ne(
          ue,
          Z,
          re,
          Se,
          be
        );
    else if (Se === "object") {
      if (typeof D.then == "function")
        return ne(
          V(D),
          Z,
          re,
          ue,
          be
        );
      throw Z = String(D), Error(
        "Objects are not valid as a React child (found: " + (Z === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : Z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return K;
  }
  function J(D, Z, re) {
    if (D == null) return D;
    var ue = [], be = 0;
    return ne(D, ue, "", "", function(Se) {
      return Z.call(re, Se, be++);
    }), ue;
  }
  function ce(D) {
    if (D._status === -1) {
      var Z = D._result, re = Z();
      re.then(
        function(ue) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = ue, re.status === void 0 && (re.status = "fulfilled", re.value = ue));
        },
        function(ue) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = ue, re.status === void 0 && (re.status = "rejected", re.reason = ue));
        }
      ), D._status === -1 && (D._status = 0, D._result = re);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var oe = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(Z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  };
  function ge(D) {
    var Z = Y.T, re = {};
    re.types = Z !== null ? Z.types : null, Y.T = re;
    try {
      var ue = D(), be = Y.S;
      be !== null && be(re, ue), typeof ue == "object" && ue !== null && typeof ue.then == "function" && ue.then(H, oe);
    } catch (Se) {
      oe(Se);
    } finally {
      Z !== null && re.types !== null && (Z.types = re.types), Y.T = Z;
    }
  }
  function Ne(D) {
    var Z = Y.T;
    if (Z !== null) {
      var re = Z.types;
      re === null ? Z.types = [D] : re.indexOf(D) === -1 && re.push(D);
    } else ge(Ne.bind(null, D));
  }
  var $e = {
    map: J,
    forEach: function(D, Z, re) {
      J(
        D,
        function() {
          Z.apply(this, arguments);
        },
        re
      );
    },
    count: function(D) {
      var Z = 0;
      return J(D, function() {
        Z++;
      }), Z;
    },
    toArray: function(D) {
      return J(D, function(Z) {
        return Z;
      }) || [];
    },
    only: function(D) {
      if (!W(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return xe.Activity = h, xe.Children = $e, xe.Component = A, xe.Fragment = r, xe.Profiler = u, xe.PureComponent = U, xe.StrictMode = a, xe.Suspense = g, xe.ViewTransition = b, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return Y.H.useMemoCache(D);
    }
  }, xe.addTransitionType = Ne, xe.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(D, Z, re) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var ue = E({}, D.props), be = D.key;
    if (Z != null)
      for (Se in Z.key !== void 0 && (be = "" + Z.key), Z)
        !te.call(Z, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && Z.ref === void 0 || (ue[Se] = Z[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) ue.children = re;
    else if (1 < Se) {
      for (var K = Array(Se), ee = 0; ee < Se; ee++)
        K[ee] = arguments[ee + 2];
      ue.children = K;
    }
    return ie(D.type, be, ue);
  }, xe.createContext = function(D) {
    return D = {
      $$typeof: d,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: f,
      _context: D
    }, D;
  }, xe.createElement = function(D, Z, re) {
    var ue, be = {}, Se = null;
    if (Z != null)
      for (ue in Z.key !== void 0 && (Se = "" + Z.key), Z)
        te.call(Z, ue) && ue !== "key" && ue !== "__self" && ue !== "__source" && (be[ue] = Z[ue]);
    var K = arguments.length - 2;
    if (K === 1) be.children = re;
    else if (1 < K) {
      for (var ee = Array(K), ae = 0; ae < K; ae++)
        ee[ae] = arguments[ae + 2];
      be.children = ee;
    }
    if (D && D.defaultProps)
      for (ue in K = D.defaultProps, K)
        be[ue] === void 0 && (be[ue] = K[ue]);
    return ie(D, Se, be);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(D) {
    return { $$typeof: p, render: D };
  }, xe.isValidElement = W, xe.lazy = function(D) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: D },
      _init: ce
    };
  }, xe.memo = function(D, Z) {
    return {
      $$typeof: x,
      type: D,
      compare: Z === void 0 ? null : Z
    };
  }, xe.startTransition = ge, xe.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, xe.use = function(D) {
    return Y.H.use(D);
  }, xe.useActionState = function(D, Z, re) {
    return Y.H.useActionState(D, Z, re);
  }, xe.useCallback = function(D, Z) {
    return Y.H.useCallback(D, Z);
  }, xe.useContext = function(D) {
    return Y.H.useContext(D);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(D, Z) {
    return Y.H.useDeferredValue(D, Z);
  }, xe.useEffect = function(D, Z) {
    return Y.H.useEffect(D, Z);
  }, xe.useEffectEvent = function(D) {
    return Y.H.useEffectEvent(D);
  }, xe.useId = function() {
    return Y.H.useId();
  }, xe.useImperativeHandle = function(D, Z, re) {
    return Y.H.useImperativeHandle(D, Z, re);
  }, xe.useInsertionEffect = function(D, Z) {
    return Y.H.useInsertionEffect(D, Z);
  }, xe.useLayoutEffect = function(D, Z) {
    return Y.H.useLayoutEffect(D, Z);
  }, xe.useMemo = function(D, Z) {
    return Y.H.useMemo(D, Z);
  }, xe.useOptimistic = function(D, Z) {
    return Y.H.useOptimistic(D, Z);
  }, xe.useReducer = function(D, Z, re) {
    return Y.H.useReducer(D, Z, re);
  }, xe.useRef = function(D) {
    return Y.H.useRef(D);
  }, xe.useState = function(D) {
    return Y.H.useState(D);
  }, xe.useSyncExternalStore = function(D, Z, re) {
    return Y.H.useSyncExternalStore(
      D,
      Z,
      re
    );
  }, xe.useTransition = function() {
    return Y.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var r0;
function Up() {
  return r0 || (r0 = 1, Dd.exports = K1()), Dd.exports;
}
var Ad = { exports: {} }, Et = {};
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
function Y1() {
  if (a0) return Et;
  a0 = 1;
  var n = Up();
  function o(S) {
    var h = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        h += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + S + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function p(S, h, b) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: S,
      containerInfo: h,
      implementation: b
    };
  }
  var g = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function x(S, h) {
    if (S === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, Et.browser = function(S) {
    return { $$typeof: f, _reason: S };
  }, Et.createPortal = function(S, h) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(o(299));
    return p(S, h, null, b);
  }, Et.flushSync = function(S) {
    var h = g.T, b = a.p;
    try {
      if (g.T = null, a.p = 2, S) return S();
    } finally {
      g.T = h, a.p = b, a.d.f();
    }
  }, Et.preconnect = function(S, h) {
    typeof S == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, a.d.C(S, h));
  }, Et.prefetchDNS = function(S) {
    typeof S == "string" && a.d.D(S);
  }, Et.preinit = function(S, h) {
    if (typeof S == "string" && h && typeof h.as == "string") {
      var b = h.as, _ = x(b, h.crossOrigin), w = typeof h.integrity == "string" ? h.integrity : void 0, R = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      b === "style" ? a.d.S(
        S,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: _,
          integrity: w,
          fetchPriority: R
        }
      ) : b === "script" && a.d.X(S, {
        crossOrigin: _,
        integrity: w,
        fetchPriority: R,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, Et.preinitModule = function(S, h) {
    if (typeof S == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var b = x(
            h.as,
            h.crossOrigin
          );
          a.d.M(S, {
            crossOrigin: b,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && a.d.M(S);
  }, Et.preload = function(S, h) {
    if (typeof S == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var b = h.as, _ = x(b, h.crossOrigin);
      a.d.L(S, b, {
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
  }, Et.preloadModule = function(S, h) {
    if (typeof S == "string")
      if (h) {
        var b = x(h.as, h.crossOrigin);
        a.d.m(S, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: b,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else a.d.m(S);
  }, Et.requestFormReset = function(S) {
    a.d.r(S);
  }, Et.unstable_batchedUpdates = function(S, h) {
    return S(h);
  }, Et.useFormState = function(S, h, b) {
    return g.H.useFormState(S, h, b);
  }, Et.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Et.version = "19.3.1", Et;
}
var u0;
function dx() {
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
  return n(), Ad.exports = Y1(), Ad.exports;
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
function X1() {
  if (c0) return ea;
  c0 = 1;
  var n = F1(), o = Up(), r = dx();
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
  function x(e) {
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
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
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
  function b(e) {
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
    var t = [null, null], i = b(e);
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
  function E(e) {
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
  var T = null, A = null;
  function j(e, t, i) {
    return e === i ? !0 : e === t ? (T = e, !0) : !1;
  }
  function U(e, t, i) {
    return e === i ? (A = e, !1) : e === t ? (A !== null && (T = e), !0) : !1;
  }
  function N(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function B(e, t, i) {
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
  var H = Object.assign, Y = Symbol.for("react.element"), te = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), W = Symbol.for("react.strict_mode"), z = Symbol.for("react.profiler"), q = Symbol.for("react.consumer"), F = Symbol.for("react.context"), V = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), ge = Symbol.for("react.activity"), Ne = Symbol.for("react.legacy_hidden"), $e = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), Z = Symbol.for("react.recoverable"), re = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case z:
        return "Profiler";
      case W:
        return "StrictMode";
      case ne:
        return "Suspense";
      case J:
        return "SuspenseList";
      case ge:
        return "Activity";
      case D:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ie:
          return "Portal";
        case F:
          return e.displayName || "Context";
        case q:
          return (e._context.displayName || "Context") + ".Consumer";
        case V:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ce:
          return t = e.displayName || null, t !== null ? t : Se(e.type) || "Memo";
        case oe:
          t = e._payload, e = e._init;
          try {
            return Se(e(t));
          } catch {
          }
      }
    return null;
  }
  var K = Array.isArray, ee = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Oe = -1;
  function pt(e) {
    return { current: e };
  }
  function Qe(e) {
    0 > Oe || (e.current = Re[Oe], Re[Oe] = null, Oe--);
  }
  function ze(e, t) {
    Oe++, Re[Oe] = e.current, e.current = t;
  }
  var rn = pt(null), Ro = pt(null), An = pt(null), ri = pt(null);
  function va(e, t) {
    switch (ze(An, t), ze(Ro, e), ze(rn, null), t.nodeType) {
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
    Qe(rn), ze(rn, e);
  }
  function nl() {
    Qe(rn), Qe(Ro), Qe(An);
  }
  function Gc(e) {
    var t = e.memoizedState;
    t !== null && (kl._currentValue = t.memoizedState, ze(ri, e)), t = rn.current;
    var i = uy(t, e.type);
    t !== i && (ze(Ro, e), ze(rn, i));
  }
  function ha(e) {
    Ro.current === e && (Qe(rn), Qe(Ro)), ri.current === e && (Qe(ri), kl._currentValue = ve);
  }
  var qc, Og;
  function $i(e) {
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
              var Q = function() {
                throw Error();
              };
              if (Object.defineProperty(Q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Q, []);
                } catch (le) {
                  var P = le;
                }
                Reflect.construct(e, [], Q);
              } else {
                try {
                  Q.call();
                } catch (le) {
                  P = le;
                }
                Q = !1;
                try {
                  var k = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Q = !0, new e();
                } finally {
                  Q && (k !== void 0 ? Object.defineProperty(e.prototype, "props", k) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (le) {
                P = le;
              }
              (Q = e()) && typeof Q.catch == "function" && Q.catch(function() {
              });
            }
          } catch (le) {
            if (le && P && typeof le.stack == "string")
              return [le.stack, P.stack];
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
                  var G = `
` + O[l].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= l && 0 <= c);
            break;
          }
      }
    } finally {
      Fc = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? $i(i) : "";
  }
  function FC(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return $i(e.type);
      case 16:
        return $i("Lazy");
      case 13:
        return e.child !== t && t !== null ? $i("Suspense Fallback") : $i("Suspense");
      case 19:
        return $i("SuspenseList");
      case 0:
      case 15:
        return Kc(e.type, !1);
      case 11:
        return Kc(e.type.render, !1);
      case 1:
        return Kc(e.type, !0);
      case 31:
        return $i("Activity");
      case 30:
        return $i("ViewTransition");
      default:
        return "";
    }
  }
  function Mg(e) {
    try {
      var t = "", i = null;
      do
        t += FC(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Yc = Object.prototype.hasOwnProperty, Xc = n.unstable_scheduleCallback, Qc = n.unstable_cancelCallback, KC = n.unstable_shouldYield, YC = n.unstable_requestPaint, qt = n.unstable_now, XC = n.unstable_getCurrentPriorityLevel, Dg = n.unstable_ImmediatePriority, Ag = n.unstable_UserBlockingPriority, ya = n.unstable_NormalPriority, QC = n.unstable_LowPriority, Ng = n.unstable_IdlePriority, ZC = n.log, JC = n.unstable_setDisableYieldValue, rr = null, Ft = null;
  function Li(e) {
    if (typeof ZC == "function" && JC(e), Ft && typeof Ft.setStrictMode == "function")
      try {
        Ft.setStrictMode(rr, e);
      } catch {
      }
  }
  var Kt = Math.clz32 ? Math.clz32 : t_, WC = Math.log, e_ = Math.LN2;
  function t_(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (WC(e) / e_ | 0) | 0;
  }
  var xa = 256, ba = 262144, Sa = 4194304;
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
  function Ca(e, t, i) {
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
  function jg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var l = 31 - Kt(i), c = 1 << l;
        t |= e[l], i &= ~c;
      }
    return t;
  }
  function n_(e, t) {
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
  function zg() {
    var e = Sa;
    return Sa <<= 1, (Sa & 62914560) === 0 && (Sa = 4194304), e;
  }
  function Zc(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function ur(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function i_(e, t, i, l, c, s) {
    var m = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var C = e.entanglements, O = e.expirationTimes, L = e.hiddenUpdates;
    for (i = m & ~i; 0 < i; ) {
      var G = 31 - Kt(i), Q = 1 << G;
      C[G] = 0, O[G] = -1;
      var P = L[G];
      if (P !== null)
        for (L[G] = null, G = 0; G < P.length; G++) {
          var k = P[G];
          k !== null && (k.lane &= -536870913);
        }
      i &= ~Q;
    }
    l !== 0 && Pg(e, l, 0), s !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function Pg(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Kt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | i & 261930;
  }
  function Ug(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var l = 31 - Kt(i), c = 1 << l;
      c & t | e[l] & t && (e[l] |= t), i &= ~c;
    }
  }
  function Hg(e, t) {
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
  function $g() {
    var e = ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : qy(e.type));
  }
  function Lg(e, t) {
    var i = ae.p;
    try {
      return ae.p = e, t();
    } finally {
      ae.p = i;
    }
  }
  var ai = Math.random().toString(36).slice(2), xt = "__reactFiber$" + ai, zt = "__reactProps$" + ai, il = "__reactContainer$" + ai, Vg = "__reactEvents$" + ai, o_ = "__reactListeners$" + ai, l_ = "__reactHandles$" + ai, Bg = "__reactResources$" + ai, cr = "__reactMarker$" + ai, _a = "__reactLoad$" + ai;
  function Ra(e) {
    delete e[xt], delete e[zt], delete e[o_], delete e[l_];
  }
  function Eo(e) {
    var t;
    if (t = e[xt]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[il] || i[xt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = wy(e); e !== null; ) {
            if (i = e[xt]) return i;
            e = wy(e);
          }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function ol(e) {
    if (e = e[xt] || e[il]) {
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
  function gt(e) {
    e[cr] = !0;
  }
  function Ig(e) {
    e[_a] = void 0;
  }
  var kg = /* @__PURE__ */ new Set(), Gg = {};
  function To(e, t) {
    rl(e, t), rl(e + "Capture", t);
  }
  function rl(e, t) {
    for (Gg[e] = t, e = 0; e < t.length; e++)
      kg.add(t[e]);
  }
  var r_ = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qg = {}, Fg = {};
  function a_(e) {
    return Yc.call(Fg, e) ? !0 : Yc.call(qg, e) ? !1 : r_.test(e) ? Fg[e] = !0 : (qg[e] = !0, !1);
  }
  var Pe = !1;
  function Kg() {
    var e = Pe;
    return Pe = !1, e;
  }
  function wa(e, t, i) {
    if (a_(t))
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
  function Ea(e, t, i) {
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
  function ui(e, t, i, l) {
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
  function Yt(e) {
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
  function u_(e, t, i) {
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
      e._valueTracker = u_(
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
  var c_ = /[\n"\\]/g;
  function an(e) {
    return e.replace(
      c_,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ts(e, t, i, l, c, s, m, C) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Yt(t)) : e.value !== "" + Yt(t) && (e.value = "" + Yt(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? ns(e, Yt(e.value)) : ns(e, Yt(t)) : i != null ? ns(e, Yt(i)) : l != null && e.removeAttribute("value"), c == null && s != null && (e.defaultChecked = !!s), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? e.name = "" + Yt(C) : e.removeAttribute("name");
  }
  function Qg(e, t, i, l, c, s, m, C) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || i != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        es(e);
        return;
      }
      i = i != null ? "" + Yt(i) : "", t = t != null ? "" + Yt(t) : i, C || t === e.value || (e.value = t), e.defaultValue = t;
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
      for (i = "" + Yt(i), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === i) {
          e[c].selected = !0, l && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Zg(e, t, i) {
    if (t != null && (t = "" + Yt(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + Yt(i) : "";
  }
  function Jg(e, t, i, l) {
    if (t == null) {
      if (l != null) {
        if (i != null) throw Error(a(92));
        if (K(l)) {
          if (1 < l.length) throw Error(a(93));
          l = l[0];
        }
        i = l;
      }
      i == null && (i = ""), t = i;
    }
    i = Yt(t), e.defaultValue = i, l = e.textContent, l === i && l !== "" && l !== null && (e.value = l), es(e);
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
  var s_ = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Wg(e, t, i) {
    var l = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, i) : typeof i != "number" || i === 0 || s_.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function em(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, i != null) {
      for (var l in i)
        !i.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", Pe = !0);
      for (var c in t)
        l = t[c], t.hasOwnProperty(c) && i[c] !== l && (Wg(e, c, l), Pe = !0);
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
  var f_ = /* @__PURE__ */ new Map([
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
  ]), d_ = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ta(e) {
    return d_.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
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
              'input[name="' + an(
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
          Zg(e, i.value, i.defaultValue);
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
      if (rs = !1, (cl !== null || sl !== null) && (Tu(), cl && (t = cl, e = sl, sl = cl = null, tm(t), e)))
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
  var ci = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), as = !1;
  if (ci)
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
  var Vi = null, us = null, Oa = null;
  function im() {
    if (Oa) return Oa;
    var e, t = us, i = t.length, l, c = "value" in Vi ? Vi.value : Vi.textContent, s = c.length;
    for (e = 0; e < i && t[e] === c[e]; e++) ;
    var m = i - e;
    for (l = 1; l <= m && t[i - l] === c[s - l]; l++) ;
    return Oa = c.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Ma(e) {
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
    return H(t.prototype, {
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
  var Bi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Aa = Dt(Bi), pr = H({}, Bi, { view: 0, detail: 0 }), p_ = Dt(pr), cs, ss, gr, Na = H({}, pr, {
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
  }), lm = Dt(Na), g_ = H({}, Na, { dataTransfer: 0 }), m_ = Dt(g_), v_ = H({}, pr, { relatedTarget: 0 }), fs = Dt(v_), h_ = H({}, Bi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), y_ = Dt(h_), x_ = H({}, Bi, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), b_ = Dt(x_), S_ = H({}, Bi, { data: 0 }), rm = Dt(S_), C_ = {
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
  }, __ = {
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
  }, R_ = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function w_(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = R_[e]) ? !!t[e] : !1;
  }
  function ds() {
    return w_;
  }
  var E_ = H({}, pr, {
    key: function(e) {
      if (e.key) {
        var t = C_[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ma(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? __[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? Ma(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ma(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), T_ = Dt(E_), O_ = H({}, Na, {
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
  }), am = Dt(O_), M_ = H({}, Bi, { submitter: 0 }), D_ = Dt(M_), A_ = H({}, pr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ds
  }), N_ = Dt(A_), j_ = H({}, Bi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z_ = Dt(j_), P_ = H({}, Na, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), U_ = Dt(P_), H_ = H({}, Bi, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $_ = Dt(H_), L_ = [9, 13, 27, 32], ps = ci && "CompositionEvent" in window, mr = null;
  ci && "documentMode" in document && (mr = document.documentMode);
  var V_ = ci && "TextEvent" in window && !mr, um = ci && (!ps || mr && 8 < mr && 11 >= mr), cm = " ", sm = !1;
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
  function B_(e, t) {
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
  function I_(e, t) {
    if (fl)
      return e === "compositionend" || !ps && fm(e, t) ? (e = im(), Oa = us = Vi = null, fl = !1, e) : null;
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
  var k_ = {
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
    return t === "input" ? !!k_[e.type] : t === "textarea";
  }
  function gm(e, t, i, l) {
    cl ? sl ? sl.push(l) : sl = [l] : cl = l, t = ju(t, "onChange"), 0 < t.length && (i = new Aa(
      "onChange",
      "change",
      null,
      i,
      l
    ), e.push({ event: i, listeners: t }));
  }
  var vr = null, hr = null;
  function G_(e) {
    ty(e, 0);
  }
  function ja(e) {
    var t = sr(e);
    if (Xg(t)) return e;
  }
  function mm(e, t) {
    if (e === "change") return t;
  }
  var vm = !1;
  if (ci) {
    var gs;
    if (ci) {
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
    if (e.propertyName === "value" && ja(hr)) {
      var t = [];
      gm(
        t,
        hr,
        e,
        ls(e)
      ), nm(G_, t);
    }
  }
  function q_(e, t, i) {
    e === "focusin" ? (ym(), vr = t, hr = i, vr.attachEvent("onpropertychange", xm)) : e === "focusout" && ym();
  }
  function F_(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ja(hr);
  }
  function K_(e, t) {
    if (e === "click") return ja(t);
  }
  function Y_(e, t) {
    if (e === "input" || e === "change")
      return ja(t);
  }
  function X_(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Xt = typeof Object.is == "function" ? Object.is : X_;
  function yr(e, t) {
    if (Xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), l = Object.keys(t);
    if (i.length !== l.length) return !1;
    for (l = 0; l < i.length; l++) {
      var c = i[l];
      if (!Yc.call(t, c) || !Xt(e[c], t[c]))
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
  function bm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Sm(e, t) {
    var i = bm(e);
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
      i = bm(i);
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
  var Q_ = ci && "documentMode" in document && 11 >= document.documentMode, dl = null, ys = null, xr = null, xs = !1;
  function Rm(e, t, i) {
    var l = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    xs || dl == null || dl !== vs(l) || (l = dl, "selectionStart" in l && hs(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), xr && yr(xr, l) || (xr = l, l = ju(ys, "onSelect"), 0 < l.length && (t = new Aa(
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
  }, bs = {}, wm = {};
  ci && (wm = document.createElement("div").style, "AnimationEvent" in window || (delete pl.animationend.animation, delete pl.animationiteration.animation, delete pl.animationstart.animation), "TransitionEvent" in window || delete pl.transitionend.transition);
  function Mo(e) {
    if (bs[e]) return bs[e];
    if (!pl[e]) return e;
    var t = pl[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in wm)
        return bs[e] = t[i];
    return e;
  }
  var Em = Mo("animationend"), Tm = Mo("animationiteration"), Om = Mo("animationstart"), Z_ = Mo("transitionrun"), J_ = Mo("transitionstart"), W_ = Mo("transitioncancel"), Mm = Mo("transitionend"), Dm = /* @__PURE__ */ new Map(), Ss = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ss.push("scrollEnd");
  function bn(e, t) {
    Dm.set(e, t), To(t, [e]);
  }
  var eR = 0;
  function si(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Rn.identifierPrefix;
    var i = eR++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function Am(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, i = jl;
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
  function fi(e, t) {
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
  }, un = [], gl = 0, Cs = 0;
  function Pa() {
    for (var e = gl, t = Cs = gl = 0; t < e; ) {
      var i = un[t];
      un[t++] = null;
      var l = un[t];
      un[t++] = null;
      var c = un[t];
      un[t++] = null;
      var s = un[t];
      if (un[t++] = null, l !== null && c !== null) {
        var m = l.pending;
        m === null ? c.next = c : (c.next = m.next, m.next = c), l.pending = c;
      }
      s !== 0 && Nm(i, c, s);
    }
  }
  function Ua(e, t, i, l) {
    un[gl++] = e, un[gl++] = t, un[gl++] = i, un[gl++] = l, Cs |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function _s(e, t, i, l) {
    return Ua(e, t, i, l), Ha(e);
  }
  function Do(e, t) {
    return Ua(e, null, null, t), Ha(e);
  }
  function Nm(e, t, i) {
    e.lanes |= i;
    var l = e.alternate;
    l !== null && (l.lanes |= i);
    for (var c = !1, s = e.return; s !== null; )
      s.childLanes |= i, l = s.alternate, l !== null && (l.childLanes |= i), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (c = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, c && t !== null && (c = 31 - Kt(i), e = s.hiddenUpdates, l = e[c], l === null ? e[c] = [t] : l.push(t), t.lane = i | 536870912), s) : null;
  }
  function Ha(e) {
    if (50 < Br)
      throw Br = 0, Eu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ml = {};
  function tR(e, t, i, l) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, i, l) {
    return new tR(e, t, i, l);
  }
  function Rs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function di(e, t) {
    var i = e.alternate;
    return i === null ? (i = Pt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function jm(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function $a(e, t, i, l, c, s) {
    var m = 0;
    if (l = e, typeof l == "function") Rs(l) && (m = 1);
    else if (typeof l == "string")
      m = M1(
        e,
        i,
        rn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case ge:
          return e = Pt(31, i, t, c), e.elementType = ge, e.lanes = s, e;
        case se:
          return Ao(i.children, c, s, t);
        case W:
          m = 8, c |= 24;
          break;
        case z:
          return e = Pt(12, i, t, c | 2), e.elementType = z, e.lanes = s, e;
        case ne:
          return e = Pt(13, i, t, c), e.elementType = ne, e.lanes = s, e;
        case J:
          return e = Pt(19, i, t, c), e.elementType = J, e.lanes = s, e;
        case Ne:
        case D:
          return e = c | 32, e = Pt(30, i, t, e), e.elementType = D, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case F:
                m = 10;
                break e;
              case q:
                m = 9;
                break e;
              case V:
                m = 11;
                break e;
              case ce:
                m = 14;
                break e;
              case oe:
                m = 16, l = null;
                break e;
            }
          m = 29, i = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Pt(m, i, t, c), t.elementType = e, t.type = l, t.lanes = s, t;
  }
  function Ao(e, t, i, l) {
    return e = Pt(7, e, l, t), e.lanes = i, e;
  }
  function ws(e, t, i) {
    return e = Pt(6, e, null, t), e.lanes = i, e;
  }
  function zm(e) {
    var t = Pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Es(e, t, i) {
    return t = Pt(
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
  function cn(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = Pm.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: Mg(t)
      }, Pm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Mg(t)
    };
  }
  var vl = [], hl = 0, La = null, br = 0, sn = [], fn = 0, Ii = null, jn = 1, zn = "";
  function pi(e, t) {
    vl[hl++] = br, vl[hl++] = La, La = e, br = t;
  }
  function Um(e, t, i) {
    sn[fn++] = jn, sn[fn++] = zn, sn[fn++] = Ii, Ii = e;
    var l = jn;
    e = zn;
    var c = 32 - Kt(l) - 1;
    l &= ~(1 << c), i += 1;
    var s = 32 - Kt(t) + c;
    if (30 < s) {
      var m = c - c % 5;
      s = (l & (1 << m) - 1).toString(32), l >>= m, c -= m, jn = 1 << 32 - Kt(t) + c | i << c | l, zn = s + e;
    } else
      jn = 1 << s | i << c | l, zn = e;
  }
  function Va(e) {
    e.return !== null && (pi(e, 1), Um(e, 1, 0));
  }
  function Ts(e) {
    for (; e === La; )
      La = vl[--hl], vl[hl] = null, br = vl[--hl], vl[hl] = null;
    for (; e === Ii; )
      Ii = sn[--fn], sn[fn] = null, zn = sn[--fn], sn[fn] = null, jn = sn[--fn], sn[fn] = null;
  }
  function Hm(e, t) {
    sn[fn++] = jn, sn[fn++] = zn, sn[fn++] = Ii, jn = t.id, zn = t.overflow, Ii = e;
  }
  var mt = null, Ke = null, we = !1, ki = null, dn = !1, Os = Error(a(519));
  function Gi(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Sr(cn(t, e)), Os;
  }
  function $m(e) {
    var t = e.stateNode, i = e.type, l = e.memoizedProps;
    switch (t[xt] = e, t[zt] = l, i) {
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
        Te("invalid", t), Qg(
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
    i = l.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || l.suppressHydrationWarning === !0 || ly(t.textContent, i) ? (l.popover != null && (Te("beforetoggle", t), Te("toggle", t)), l.onScroll != null && Te("scroll", t), l.onScrollEnd != null && Te("scrollend", t), l.onClick != null && (t.onclick = Nn), t = !0) : t = !1, t || Gi(e, !0);
  }
  function Ba(e) {
    for (mt = e.return; mt; )
      switch (mt.tag) {
        case 5:
        case 31:
        case 13:
          dn = !1;
          return;
        case 27:
        case 3:
          dn = !0;
          return;
        default:
          mt = mt.return;
      }
  }
  function yl(e) {
    if (e !== mt) return !1;
    if (!we) return Ba(e), we = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || ld(e.type, e.memoizedProps)), i = !i), i && Ke && Gi(e), Ba(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      Ke = Ry(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      Ke = Ry(e);
    } else
      t === 27 ? (t = Ke, ro(e.type) ? (e = gd, gd = null, Ke = e) : Ke = t) : Ke = mt ? gn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function No() {
    Ke = mt = null, we = !1;
  }
  function Ms() {
    var e = ki;
    return e !== null && ($t === null ? $t = e : $t.push.apply(
      $t,
      e
    ), ki = null), e;
  }
  function Sr(e) {
    ki === null ? ki = [e] : ki.push(e);
  }
  var Ds = pt(null), jo = null, gi = null;
  function qi(e, t, i) {
    ze(Ds, t._currentValue), t._currentValue = i;
  }
  function mi(e) {
    e._currentValue = Ds.current, Qe(Ds);
  }
  function Ia(e, t, i) {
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
              s.lanes |= i, C = s.alternate, C !== null && (C.lanes |= i), Ia(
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
        m.lanes |= i, s = m.alternate, s !== null && (s.lanes |= i), Ia(m, i, e), m = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= i, m = c.alternate, m !== null && (m.lanes |= i), Ia(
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
  function zo(e, t, i, l) {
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
          Xt(c.pendingProps.value, m.value) || (e !== null ? e.push(C) : e = [C]);
        }
      } else if (c === ri.current) {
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
  function ka(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Xt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Po(e) {
    jo = e, gi = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function bt(e) {
    return Lm(jo, e);
  }
  function Ga(e, t) {
    return jo === null && Po(e), Lm(e, t);
  }
  function Lm(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, gi === null) {
      if (e === null) throw Error(a(308));
      gi = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else gi = gi.next = t;
    return i;
  }
  var nR = typeof AbortController < "u" ? AbortController : function() {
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
  }, iR = n.unstable_scheduleCallback, oR = n.unstable_NormalPriority, lt = {
    $$typeof: F,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ns() {
    return {
      controller: new nR(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Cr(e) {
    e.refCount--, e.refCount === 0 && iR(oR, function() {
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
  function lR(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Rr = null, js = 0, Uo = 0, xl = null;
  function rR(e, t) {
    if (Rr === null) {
      var i = Rr = [];
      js = 0, Uo = Qf(), xl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          i.push(l);
        }
      };
    }
    return js++, t.then(Bm, Bm), t;
  }
  function Bm() {
    if (--js === 0 && (_r = null, Rr !== null)) {
      xl !== null && (xl.status = "fulfilled");
      var e = Rr;
      Rr = null, Uo = 0, xl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function aR(e, t) {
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
  var Im = ee.S;
  ee.S = function(e, t) {
    if (zh = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && rR(e, t), _r !== null)
      for (var i = Hl; i !== null; )
        Vm(i, _r), i = i.next;
    if (i = e.types, i !== null) {
      for (var l = Hl; l !== null; )
        Vm(l, i), l = l.next;
      if (Uo !== 0) {
        l = _r, l === null && (l = _r = []);
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          l.indexOf(s) === -1 && l.push(s);
        }
      }
    }
    Im !== null && Im(e, t);
  };
  var Ho = pt(null);
  function zs() {
    var e = Ho.current;
    return e !== null ? e : qe.pooledCache;
  }
  function qa(e, t) {
    t === null ? ze(Ho, Ho.current) : ze(Ho, t.pool);
  }
  function km() {
    var e = zs();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var bl = Error(a(460)), Ps = Error(a(474)), Fa = Error(a(542)), Ka = { then: function() {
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
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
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
        throw Lo = t, bl;
    }
  }
  function $o(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (Lo = i, bl) : i;
    }
  }
  var Lo = null;
  function Fm() {
    if (Lo === null) throw Error(a(459));
    var e = Lo;
    return Lo = null, e;
  }
  function Km(e) {
    if (e === bl || e === Fa)
      throw Error(a(483));
  }
  var Sl = null, wr = 0;
  function Ya(e) {
    var t = wr;
    return wr += 1, Sl === null && (Sl = []), qm(Sl, e, t);
  }
  function Fi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Xa(e, t) {
    throw t.$$typeof === Y ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(
      a(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ym(e) {
    function t($, M) {
      if (e) {
        var I = $.deletions;
        I === null ? ($.deletions = [M], $.flags |= 16) : I.push(M);
      }
    }
    function i($, M) {
      if (!e) return null;
      for (; M !== null; )
        t($, M), M = M.sibling;
      return null;
    }
    function l($) {
      for (var M = /* @__PURE__ */ new Map(); $ !== null; )
        $.key === null ? M.set($.index, $) : M.set($.key, $), $ = $.sibling;
      return M;
    }
    function c($, M) {
      return $ = di($, M), $.index = 0, $.sibling = null, $;
    }
    function s($, M, I) {
      return $.index = I, e ? (I = $.alternate, I !== null ? (I = I.index, I < M ? ($.flags |= 2, M) : I) : ($.flags |= 134217730, M)) : ($.flags |= 1048576, M);
    }
    function m($) {
      return e && $.alternate === null && ($.flags |= 134217730), $;
    }
    function C($, M, I, X) {
      return M === null || M.tag !== 6 ? (M = ws(I, $.mode, X), M.return = $, M) : (M = c(M, I), M.return = $, M);
    }
    function O($, M, I, X) {
      var fe = I.type;
      return fe === se ? ($ = G(
        $,
        M,
        I.props.children,
        X,
        I.key
      ), Fi($, I), $) : M !== null && (M.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === oe && $o(fe) === M.type) ? (M = c(M, I.props), Fi(M, I), M.return = $, M) : (M = $a(
        I.type,
        I.key,
        I.props,
        null,
        $.mode,
        X
      ), Fi(M, I), M.return = $, M);
    }
    function L($, M, I, X) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== I.containerInfo || M.stateNode.implementation !== I.implementation ? (M = Es(I, $.mode, X), M.return = $, M) : (M = c(M, I.children || []), M.return = $, M);
    }
    function G($, M, I, X, fe) {
      return M === null || M.tag !== 7 ? (M = Ao(
        I,
        $.mode,
        X,
        fe
      ), M.return = $, M) : (M = c(M, I), M.return = $, M);
    }
    function Q($, M, I) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return M = ws(
          "" + M,
          $.mode,
          I
        ), M.return = $, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case te:
            return I = $a(
              M.type,
              M.key,
              M.props,
              null,
              $.mode,
              I
            ), Fi(I, M), I.return = $, I;
          case ie:
            return M = Es(
              M,
              $.mode,
              I
            ), M.return = $, M;
          case oe:
            return M = $o(M), Q($, M, I);
        }
        if (K(M) || ue(M))
          return M = Ao(
            M,
            $.mode,
            I,
            null
          ), M.return = $, M;
        if (typeof M.then == "function")
          return Q($, Ya(M), I);
        if (M.$$typeof === F)
          return Q(
            $,
            Ga($, M),
            I
          );
        Xa($, M);
      }
      return null;
    }
    function P($, M, I, X) {
      var fe = M !== null ? M.key : null;
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return fe !== null ? null : C($, M, "" + I, X);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case te:
            return I.key === fe ? O($, M, I, X) : null;
          case ie:
            return I.key === fe ? L($, M, I, X) : null;
          case oe:
            return I = $o(I), P($, M, I, X);
        }
        if (K(I) || ue(I))
          return fe !== null ? null : G($, M, I, X, null);
        if (typeof I.then == "function")
          return P(
            $,
            M,
            Ya(I),
            X
          );
        if (I.$$typeof === F)
          return P(
            $,
            M,
            Ga($, I),
            X
          );
        Xa($, I);
      }
      return null;
    }
    function k($, M, I, X, fe) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return $ = $.get(I) || null, C(M, $, "" + X, fe);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case te:
            return $ = $.get(
              X.key === null ? I : X.key
            ) || null, O(M, $, X, fe);
          case ie:
            return $ = $.get(
              X.key === null ? I : X.key
            ) || null, L(M, $, X, fe);
          case oe:
            return X = $o(X), k(
              $,
              M,
              I,
              X,
              fe
            );
        }
        if (K(X) || ue(X))
          return $ = $.get(I) || null, G(M, $, X, fe, null);
        if (typeof X.then == "function")
          return k(
            $,
            M,
            I,
            Ya(X),
            fe
          );
        if (X.$$typeof === F)
          return k(
            $,
            M,
            I,
            Ga(M, X),
            fe
          );
        Xa(M, X);
      }
      return null;
    }
    function le($, M, I, X) {
      for (var fe = null, De = null, pe = M, me = M = 0, ut = null; pe !== null && me < I.length; me++) {
        pe.index > me ? (ut = pe, pe = null) : ut = pe.sibling;
        var je = P(
          $,
          pe,
          I[me],
          X
        );
        if (je === null) {
          pe === null && (pe = ut);
          break;
        }
        e && pe && je.alternate === null && t($, pe), M = s(je, M, me), De === null ? fe = je : De.sibling = je, De = je, pe = ut;
      }
      if (me === I.length)
        return i($, pe), we && pi($, me), fe;
      if (pe === null) {
        for (; me < I.length; me++)
          pe = Q($, I[me], X), pe !== null && (M = s(
            pe,
            M,
            me
          ), De === null ? fe = pe : De.sibling = pe, De = pe);
        return we && pi($, me), fe;
      }
      for (pe = l(pe); me < I.length; me++)
        ut = k(
          pe,
          $,
          me,
          I[me],
          X
        ), ut !== null && (e && (je = ut.alternate, je !== null && pe.delete(je.key === null ? me : je.key)), M = s(
          ut,
          M,
          me
        ), De === null ? fe = ut : De.sibling = ut, De = ut);
      return e && pe.forEach(function(fo) {
        return t($, fo);
      }), we && pi($, me), fe;
    }
    function de($, M, I, X) {
      if (I == null) throw Error(a(151));
      for (var fe = null, De = null, pe = M, me = M = 0, ut = null, je = I.next(); pe !== null && !je.done; me++, je = I.next()) {
        pe.index > me ? (ut = pe, pe = null) : ut = pe.sibling;
        var fo = P($, pe, je.value, X);
        if (fo === null) {
          pe === null && (pe = ut);
          break;
        }
        e && pe && fo.alternate === null && t($, pe), M = s(fo, M, me), De === null ? fe = fo : De.sibling = fo, De = fo, pe = ut;
      }
      if (je.done)
        return i($, pe), we && pi($, me), fe;
      if (pe === null) {
        for (; !je.done; me++, je = I.next())
          je = Q($, je.value, X), je !== null && (M = s(je, M, me), De === null ? fe = je : De.sibling = je, De = je);
        return we && pi($, me), fe;
      }
      for (pe = l(pe); !je.done; me++, je = I.next())
        je = k(pe, $, me, je.value, X), je !== null && (e && (ut = je.alternate, ut !== null && pe.delete(
          ut.key === null ? me : ut.key
        )), M = s(je, M, me), De === null ? fe = je : De.sibling = je, De = je);
      return e && pe.forEach(function(B1) {
        return t($, B1);
      }), we && pi($, me), fe;
    }
    function _e($, M, I, X) {
      if (typeof I == "object" && I !== null && I.type === se && I.key === null && I.props.ref === void 0 && (I = I.props.children), typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case te:
            e: {
              for (var fe = I.key; M !== null; ) {
                if (M.key === fe) {
                  if (fe = I.type, fe === se) {
                    if (M.tag === 7) {
                      i(
                        $,
                        M.sibling
                      ), X = c(
                        M,
                        I.props.children
                      ), Fi(X, I), X.return = $, $ = X;
                      break e;
                    }
                  } else if (M.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === oe && $o(fe) === M.type) {
                    i(
                      $,
                      M.sibling
                    ), X = c(M, I.props), Fi(X, I), X.return = $, $ = X;
                    break e;
                  }
                  i($, M);
                  break;
                } else t($, M);
                M = M.sibling;
              }
              I.type === se ? (X = Ao(
                I.props.children,
                $.mode,
                X,
                I.key
              ), Fi(X, I), X.return = $, $ = X) : (X = $a(
                I.type,
                I.key,
                I.props,
                null,
                $.mode,
                X
              ), Fi(X, I), X.return = $, $ = X);
            }
            return m($);
          case ie:
            e: {
              for (fe = I.key; M !== null; ) {
                if (M.key === fe)
                  if (M.tag === 4 && M.stateNode.containerInfo === I.containerInfo && M.stateNode.implementation === I.implementation) {
                    i(
                      $,
                      M.sibling
                    ), X = c(M, I.children || []), X.return = $, $ = X;
                    break e;
                  } else {
                    i($, M);
                    break;
                  }
                else t($, M);
                M = M.sibling;
              }
              X = Es(I, $.mode, X), X.return = $, $ = X;
            }
            return m($);
          case oe:
            return I = $o(I), _e(
              $,
              M,
              I,
              X
            );
        }
        if (K(I))
          return le(
            $,
            M,
            I,
            X
          );
        if (ue(I)) {
          if (fe = ue(I), typeof fe != "function") throw Error(a(150));
          return I = fe.call(I), de(
            $,
            M,
            I,
            X
          );
        }
        if (typeof I.then == "function")
          return _e(
            $,
            M,
            Ya(I),
            X
          );
        if (I.$$typeof === F)
          return _e(
            $,
            M,
            Ga($, I),
            X
          );
        Xa($, I);
      }
      return typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint" ? (I = "" + I, M !== null && M.tag === 6 ? (i($, M.sibling), X = c(M, I), X.return = $, $ = X) : (i($, M), X = ws(I, $.mode, X), X.return = $, $ = X), m($)) : i($, M);
    }
    return function($, M, I, X) {
      try {
        wr = 0;
        var fe = _e(
          $,
          M,
          I,
          X
        );
        return Sl = null, fe;
      } catch (pe) {
        if (pe === bl || pe === Fa) throw pe;
        var De = Pt(29, pe, null, $.mode);
        return De.lanes = X, De.return = $, De;
      } finally {
      }
    };
  }
  var Vo = Ym(!0), Xm = Ym(!1), Ki = !1;
  function Us(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Yi(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Xi(e, t, i) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ue & 2) !== 0) {
      var c = l.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), l.pending = t, t = Ha(e), Nm(e, null, i), t;
    }
    return Ua(e, l, t, i), Ha(e);
  }
  function Er(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, i |= l, t.lanes = i, Ug(e, i);
    }
  }
  function $s(e, t) {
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
  var Ls = !1;
  function Tr() {
    if (Ls) {
      var e = xl;
      if (e !== null) throw e;
    }
  }
  function Or(e, t, i, l) {
    Ls = !1;
    var c = e.updateQueue;
    Ki = !1;
    var s = c.firstBaseUpdate, m = c.lastBaseUpdate, C = c.shared.pending;
    if (C !== null) {
      c.shared.pending = null;
      var O = C, L = O.next;
      O.next = null, m === null ? s = L : m.next = L, m = O;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, C = G.lastBaseUpdate, C !== m && (C === null ? G.firstBaseUpdate = L : C.next = L, G.lastBaseUpdate = O));
    }
    if (s !== null) {
      var Q = c.baseState;
      m = 0, G = L = O = null, C = s;
      do {
        var P = C.lane & -536870913, k = P !== C.lane;
        if (k ? (Me & P) === P : (l & P) === P) {
          P !== 0 && P === Uo && (Ls = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          e: {
            var le = e, de = C;
            P = t;
            var _e = i;
            switch (de.tag) {
              case 1:
                if (le = de.payload, typeof le == "function") {
                  Q = le.call(_e, Q, P);
                  break e;
                }
                Q = le;
                break e;
              case 3:
                le.flags = le.flags & -65537 | 128;
              case 0:
                if (le = de.payload, P = typeof le == "function" ? le.call(_e, Q, P) : le, P == null) break e;
                Q = H({}, Q, P);
                break e;
              case 2:
                Ki = !0;
            }
          }
          P = C.callback, P !== null && (e.flags |= 64, k && (e.flags |= 8192), k = c.callbacks, k === null ? c.callbacks = [P] : k.push(P));
        } else
          k = {
            lane: P,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, G === null ? (L = G = k, O = Q) : G = G.next = k, m |= P;
        if (C = C.next, C === null) {
          if (C = c.shared.pending, C === null)
            break;
          k = C, C = k.next, k.next = null, c.lastBaseUpdate = k, c.shared.pending = null;
        }
      } while (!0);
      G === null && (O = Q), c.baseState = O, c.firstBaseUpdate = L, c.lastBaseUpdate = G, s === null && (c.shared.lanes = 0), no |= m, e.lanes = m, e.memoizedState = Q;
    }
  }
  function Qm(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Zm(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        Qm(i[e], t);
  }
  var Qi = pt(null), Qa = pt(0);
  function Jm(e, t) {
    e = bi, ze(Qa, e), ze(Qi, t), bi = e | t.baseLanes;
  }
  function Vs() {
    ze(Qa, bi), ze(Qi, Qi.current);
  }
  function Bs() {
    bi = Qa.current, Qe(Qi), Qe(Qa);
  }
  var St = pt(null), Tt = null;
  function Zi(e) {
    var t = e.alternate;
    ze(Ct, Ct.current & 1), ze(St, e), Tt === null && (t === null || Qi.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function Is(e) {
    ze(Ct, Ct.current), ze(St, e), Tt === null && (Tt = e);
  }
  function Wm(e) {
    e.tag === 22 ? (ze(Ct, Ct.current), ze(St, e), Tt === null && (Tt = e)) : Ji();
  }
  function Ji() {
    ze(Ct, Ct.current), ze(St, St.current);
  }
  function Qt(e) {
    Qe(St), Tt === e && (Tt = null), Qe(Ct);
  }
  var Ct = pt(0);
  function Mr(e, t) {
    ze(St, St.current), ze(Ct, t);
  }
  function ks(e) {
    Qe(Ct), Qe(St), Tt === e && (Tt = null);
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
  var vi = 0, Ce = null, Ge = null, rt = null, Ja = !1, Cl = !1, Bo = !1, Wa = 0, Dr = 0, _l = null, uR = 0;
  function We() {
    throw Error(a(321));
  }
  function Gs(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!Xt(e[i], t[i])) return !1;
    return !0;
  }
  function qs(e, t, i, l, c, s) {
    return vi = s, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ee.H = e === null || e.memoizedState === null ? Uv : Hv, Bo = !1, s = i(l, c), Bo = !1, Cl && (s = tv(
      t,
      i,
      l,
      c
    )), ev(e), s;
  }
  function ev(e) {
    ee.H = ru;
    var t = Ge !== null && Ge.next !== null;
    if (vi = 0, rt = Ge = Ce = null, Ja = !1, Dr = 0, _l = null, t) throw Error(a(300));
    e === null || at || (e = e.dependencies, e !== null && ka(e) && (at = !0));
  }
  function tv(e, t, i, l) {
    Ce = e;
    var c = 0;
    do {
      if (Cl && (_l = null), Dr = 0, Cl = !1, 25 <= c) throw Error(a(301));
      if (c += 1, rt = Ge = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      ee.H = vR, s = t(i, l);
    } while (Cl);
    return s;
  }
  function cR() {
    var e = ee.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ar(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Fs() {
    var e = Wa !== 0;
    return Wa = 0, e;
  }
  function Ks(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function Ys(e) {
    if (Ja) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ja = !1;
    }
    vi = 0, rt = Ge = Ce = null, Cl = !1, Dr = Wa = 0, _l = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? Ce.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function nt() {
    if (Ge === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = rt === null ? Ce.memoizedState : rt.next;
    if (t !== null)
      rt = t, Ge = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(a(467)) : Error(a(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, rt === null ? Ce.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function eu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ar(e) {
    var t = Dr;
    return Dr += 1, _l === null && (_l = []), e = qm(_l, e, t), t = Ce, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, ee.H = t === null || t.memoizedState === null ? Uv : Hv), e;
  }
  function tu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ar(e);
      if (e.$$typeof === Z) return;
      if (e.$$typeof === F) return bt(e);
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
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = eu(), Ce.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), l = 0; l < e; l++)
        i[l] = $e;
    return t.index++, i;
  }
  function hi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function nu(e) {
    var t = nt();
    return Qs(t, Ge, e);
  }
  function Qs(e, t, i) {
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
      var C = m = null, O = null, L = t, G = !1;
      do {
        var Q = L.lane & -536870913;
        if (Q !== L.lane ? (Me & Q) === Q : (vi & Q) === Q) {
          var P = L.revertLane;
          if (P === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), Q === Uo && (G = !0);
          else if ((vi & P) === P) {
            L = L.next, P === Uo && (G = !0);
            continue;
          } else
            Q = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, O === null ? (C = O = Q, m = s) : O = O.next = Q, Ce.lanes |= P, no |= P;
          Q = L.action, Bo && i(s, Q), s = L.hasEagerState ? L.eagerState : i(s, Q);
        } else
          P = {
            lane: Q,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, O === null ? (C = O = P, m = s) : O = O.next = P, Ce.lanes |= Q, no |= Q;
        L = L.next;
      } while (L !== null && L !== t);
      if (O === null ? m = s : O.next = C, !Xt(s, e.memoizedState) && (at = !0, G && (i = xl, i !== null)))
        throw i;
      e.memoizedState = s, e.baseState = m, e.baseQueue = O, l.lastRenderedState = s;
    }
    return c === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Zs(e) {
    var t = nt(), i = t.queue;
    if (i === null) throw Error(a(311));
    i.lastRenderedReducer = e;
    var l = i.dispatch, c = i.pending, s = t.memoizedState;
    if (c !== null) {
      i.pending = null;
      var m = c = c.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== c);
      Xt(s, t.memoizedState) || (at = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), i.lastRenderedState = s;
    }
    return [s, l];
  }
  function nv(e, t, i) {
    var l = Ce, c = nt(), s = we;
    if (s) {
      if (i === void 0) throw Error(a(407));
      i = i();
    } else i = t();
    var m = !Xt(
      (Ge || c).memoizedState,
      i
    );
    if (m && (c.memoizedState = i, at = !0), c = c.queue, ef(lv.bind(null, l, c, e), [
      e
    ]), e = c.getSnapshot !== t || m || rt !== null && (rt.memoizedState.tag & 1) !== 0, Rl(
      e ? 9 : 8,
      { destroy: void 0 },
      ov.bind(null, l, c, i, t),
      null
    ), e) {
      if (l.flags |= 2048, qe === null) throw Error(a(349));
      s || (vi & 127) !== 0 || iv(l, t, i);
    }
    return i;
  }
  function iv(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ce.updateQueue, t === null ? (t = eu(), Ce.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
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
      return !Xt(e, i);
    } catch {
      return !0;
    }
  }
  function av(e) {
    var t = Do(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function Js(e) {
    var t = At();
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
      lastRenderedReducer: hi,
      lastRenderedState: e
    }, t;
  }
  function uv(e, t, i, l) {
    return e.baseState = i, Qs(
      e,
      Ge,
      typeof l == "function" ? l : hi
    );
  }
  function sR(e, t, i, l, c) {
    if (lu(e)) throw Error(a(485));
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
      ee.T !== null ? i(!0) : s.isTransition = !1, l(s), i = t.pending, i === null ? (s.next = t.pending = s, cv(t, s)) : (s.next = i.next, t.pending = i.next = s);
    }
  }
  function cv(e, t) {
    var i = t.action, l = t.payload, c = e.state;
    if (t.isTransition) {
      var s = ee.T, m = {};
      m.types = s !== null ? s.types : null, ee.T = m;
      try {
        var C = i(c, l), O = ee.S;
        O !== null && O(m, C), sv(e, t, C);
      } catch (L) {
        Ws(e, t, L);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), ee.T = s;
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
      var i = qe.formState;
      if (i !== null) {
        e: {
          var l = Ce;
          if (we) {
            if (Ke) {
              t: {
                for (var c = Ke, s = dn; c.nodeType !== 8; ) {
                  if (!s) {
                    c = null;
                    break t;
                  }
                  if (c = gn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                s = c.data, c = s === "F!" || s === "F" ? c : null;
              }
              if (c) {
                Ke = gn(
                  c.nextSibling
                ), l = c.data === "F!";
                break e;
              }
            }
            Gi(l);
          }
          l = !1;
        }
        l && (t = i[0]);
      }
    }
    return i = At(), i.memoizedState = i.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pv,
      lastRenderedState: t
    }, i.queue = l, i = jv.bind(
      null,
      Ce,
      l
    ), l.dispatch = i, l = Js(!1), s = rf.bind(
      null,
      Ce,
      !1,
      l.queue
    ), l = At(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = c, i = sR.bind(
      null,
      Ce,
      c,
      s,
      i
    ), c.dispatch = i, l.memoizedState = e, [t, i, !1];
  }
  function mv(e) {
    var t = nt();
    return vv(t, Ge, e);
  }
  function vv(e, t, i) {
    if (t = Qs(
      e,
      t,
      pv
    )[0], e = nu(hi)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Ar(t);
      } catch (m) {
        throw m === bl ? Fa : m;
      }
    else l = t;
    t = nt();
    var c = t.queue, s = c.dispatch;
    return i !== t.memoizedState && (Ce.flags |= 2048, Rl(
      9,
      { destroy: void 0 },
      fR.bind(null, c, i),
      null
    )), [l, s, e];
  }
  function fR(e, t) {
    e.action = t;
  }
  function hv(e) {
    var t = nt(), i = Ge;
    if (i !== null)
      return vv(t, i, e);
    nt(), t = t.memoizedState, i = nt();
    var l = i.queue.dispatch;
    return i.memoizedState = e, [t, l, !1];
  }
  function Rl(e, t, i, l) {
    return e = { tag: e, create: i, deps: l, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = eu(), Ce.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (l = i.next, i.next = e, e.next = l, t.lastEffect = e), e;
  }
  function yv() {
    return nt().memoizedState;
  }
  function iu(e, t, i, l) {
    var c = At();
    Ce.flags |= e, c.memoizedState = Rl(
      1 | t,
      { destroy: void 0 },
      i,
      l === void 0 ? null : l
    );
  }
  function ou(e, t, i, l) {
    var c = nt();
    l = l === void 0 ? null : l;
    var s = c.memoizedState.inst;
    Ge !== null && l !== null && Gs(l, Ge.memoizedState.deps) ? c.memoizedState = Rl(t, s, i, l) : (Ce.flags |= e, c.memoizedState = Rl(
      1 | t,
      s,
      i,
      l
    ));
  }
  function xv(e, t) {
    iu(8390656, 8, e, t);
  }
  function ef(e, t) {
    ou(2048, 8, e, t);
  }
  function dR(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = eu(), Ce.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function bv(e) {
    var t = nt().memoizedState;
    return dR({ ref: t, nextImpl: e }), function() {
      if ((Ue & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sv(e, t) {
    return ou(4, 2, e, t);
  }
  function Cv(e, t) {
    return ou(4, 4, e, t);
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
    i = i != null ? i.concat([e]) : null, ou(4, 4, _v.bind(null, t, e), i);
  }
  function tf() {
  }
  function wv(e, t) {
    var i = nt();
    t = t === void 0 ? null : t;
    var l = i.memoizedState;
    return t !== null && Gs(t, l[1]) ? l[0] : (i.memoizedState = [e, t], e);
  }
  function Ev(e, t) {
    var i = nt();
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
    return i === void 0 || (vi & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = Uh(), Ce.lanes |= e, no |= e, i);
  }
  function Tv(e, t, i, l) {
    return Xt(i, t) ? i : Qi.current !== null ? (e = nf(e, i, l), Xt(e, t) || (at = !0), e) : (vi & 106) === 0 || (vi & 1073741824) !== 0 && (Me & 261930) === 0 ? (at = !0, e.memoizedState = i) : (e = Uh(), Ce.lanes |= e, no |= e, t);
  }
  function Ov(e, t, i, l, c) {
    var s = ae.p;
    ae.p = s !== 0 && 8 > s ? s : 8;
    var m = ee.T, C = {};
    C.types = m !== null ? m.types : null, ee.T = C, rf(e, !1, t, i);
    try {
      var O = c(), L = ee.S;
      if (L !== null && L(C, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var G = aR(
          O,
          l
        );
        Nr(
          e,
          t,
          G,
          en(e)
        );
      } else
        Nr(
          e,
          t,
          l,
          en(e)
        );
    } catch (Q) {
      Nr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Q },
        en()
      );
    } finally {
      ae.p = s, m !== null && C.types !== null && (m.types = C.types), ee.T = m;
    }
  }
  function pR() {
  }
  function of(e, t, i, l) {
    if (e.tag !== 5) throw Error(a(476));
    var c = Mv(e).queue;
    Ov(
      e,
      c,
      t,
      ve,
      i === null ? pR : function() {
        return Dv(e), i(l);
      }
    );
  }
  function Mv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ve,
      baseState: ve,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: hi,
        lastRenderedState: ve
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
        lastRenderedReducer: hi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Dv(e) {
    var t = Mv(e);
    t.next === null && (t = e.alternate.memoizedState), Nr(
      e,
      t.next.queue,
      {},
      en()
    );
  }
  function lf() {
    return bt(kl);
  }
  function Av() {
    return nt().memoizedState;
  }
  function Nv() {
    return nt().memoizedState;
  }
  function gR(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = en();
          e = Yi(i);
          var l = Xi(t, e, i);
          l !== null && (Lt(l, t, i), Er(l, t, i)), t = { cache: Ns() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function mR(e, t, i) {
    var l = en();
    i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(e) ? zv(t, i) : (i = _s(e, t, i, l), i !== null && (Lt(i, e, l), Pv(i, t, l)));
  }
  function jv(e, t, i) {
    var l = en();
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
    if (lu(e)) zv(t, c);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, C = s(m, i);
          if (c.hasEagerState = !0, c.eagerState = C, Xt(C, m))
            return Ua(e, t, c, 0), qe === null && Pa(), !1;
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
      revertLane: Qf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(e)) {
      if (t) throw Error(a(479));
    } else
      t = _s(
        e,
        i,
        l,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function lu(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function zv(e, t) {
    Cl = Ja = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Pv(e, t, i) {
    if ((i & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, i |= l, t.lanes = i, Ug(e, i);
    }
  }
  var ru = {
    readContext: bt,
    use: tu,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useLayoutEffect: We,
    useInsertionEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useSyncExternalStore: We,
    useId: We,
    useHostTransitionStatus: We,
    useFormState: We,
    useActionState: We,
    useOptimistic: We,
    useMemoCache: We,
    useCacheRefresh: We,
    useEffectEvent: We
  }, Uv = {
    readContext: bt,
    use: tu,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: bt,
    useEffect: xv,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, iu(
        4194308,
        4,
        _v.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return iu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      iu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = At();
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
      var l = At();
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
      }, l.queue = e, e = e.dispatch = mR.bind(
        null,
        Ce,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Js(e);
      var t = e.queue, i = jv.bind(null, Ce, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = At();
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
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var l = Ce, c = At();
      if (we) {
        if (i === void 0)
          throw Error(a(407));
        i = i();
      } else {
        if (i = t(), qe === null)
          throw Error(a(349));
        (Me & 127) !== 0 || iv(l, t, i);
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
      var e = At(), t = qe.identifierPrefix;
      if (we) {
        var i = zn, l = jn;
        i = (l & ~(1 << 32 - Kt(l) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Wa++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = uR++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: lf,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(e) {
      var t = At();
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
      return At().memoizedState = gR.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = At(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((Ue & 2) !== 0)
          throw Error(a(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Hv = {
    readContext: bt,
    use: tu,
    useCallback: wv,
    useContext: bt,
    useEffect: ef,
    useImperativeHandle: Rv,
    useInsertionEffect: Sv,
    useLayoutEffect: Cv,
    useMemo: Ev,
    useReducer: nu,
    useRef: yv,
    useState: function() {
      return nu(hi);
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = nt();
      return Tv(
        i,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = nu(hi)[0], t = nt().memoizedState;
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
      var i = nt();
      return uv(i, Ge, e, t);
    },
    useMemoCache: Xs,
    useCacheRefresh: Nv,
    useEffectEvent: bv
  }, vR = {
    readContext: bt,
    use: tu,
    useCallback: wv,
    useContext: bt,
    useEffect: ef,
    useImperativeHandle: Rv,
    useInsertionEffect: Sv,
    useLayoutEffect: Cv,
    useMemo: Ev,
    useReducer: Zs,
    useRef: yv,
    useState: function() {
      return Zs(hi);
    },
    useDebugValue: tf,
    useDeferredValue: function(e, t) {
      var i = nt();
      return Ge === null ? nf(i, e, t) : Tv(
        i,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Zs(hi)[0], t = nt().memoizedState;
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
      var i = nt();
      return Ge !== null ? uv(i, Ge, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Xs,
    useCacheRefresh: Nv,
    useEffectEvent: bv
  };
  function af(e, t, i, l) {
    t = e.memoizedState, i = i(l, t), i = i == null ? t : H({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var uf = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var l = en(), c = Yi(l);
      c.payload = t, i != null && (c.callback = i), t = Xi(e, c, l), t !== null && (Lt(t, e, l), Er(t, e, l));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var l = en(), c = Yi(l);
      c.tag = 1, c.payload = t, i != null && (c.callback = i), t = Xi(e, c, l), t !== null && (Lt(t, e, l), Er(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = en(), l = Yi(i);
      l.tag = 2, t != null && (l.callback = t), t = Xi(e, l, i), t !== null && (Lt(t, e, i), Er(t, e, i));
    }
  };
  function $v(e, t, i, l, c, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, s, m) : t.prototype && t.prototype.isPureReactComponent ? !yr(i, l) || !yr(c, s) : !0;
  }
  function Lv(e, t, i, l) {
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
      i === t && (i = H({}, i));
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
  function au(e, t) {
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
    return i = Yi(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      au(e, t);
    }, i;
  }
  function Gv(e) {
    return e = Yi(e), e.tag = 3, e;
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
      kv(t, i, l), typeof c != "function" && (io === null ? io = /* @__PURE__ */ new Set([this]) : io.add(this));
      var C = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function hR(e, t, i, l, c) {
    if (i.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = i.alternate, t !== null && zo(
        t,
        i,
        c,
        !0
      ), i = St.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? Ou() : i.alternate === null && et === 0 && (et = 3), i.flags &= -257, i.flags |= 65536, i.lanes = c, l === Ka ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Kf(e, l, c)), !1;
          case 22:
            return i.flags |= 65536, l === Ka ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : i.add(l)), Kf(e, l, c)), !1;
        }
        throw Error(a(435, i.tag));
      }
      return Kf(e, l, c), Ou(), !1;
    }
    if (we)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, l !== Os && (e = Error(a(422), { cause: l }), Sr(cn(e, i)))) : (l !== Os && (t = Error(a(423), {
        cause: l
      }), Sr(
        cn(t, i)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, l = cn(l, i), c = cf(
        e.stateNode,
        l,
        c
      ), $s(e, c), et !== 4 && (et = 2)), !1;
    var s = Error(a(520), { cause: l });
    if (s = cn(s, i), Vr === null ? Vr = [s] : Vr.push(s), et !== 4 && (et = 2), t === null) return !0;
    l = cn(l, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = c & -c, i.lanes |= e, e = cf(i.stateNode, l, e), $s(i, e), !1;
        case 1:
          if (t = i.type, s = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (io === null || !io.has(s))))
            return i.flags |= 65536, c &= -c, i.lanes |= c, c = Gv(c), qv(
              c,
              e,
              i,
              l
            ), $s(i, c), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var sf = Error(a(461)), at = !1;
  function st(e, t, i, l) {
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
    ), C = Fs(), e !== null && !at ? (Ks(e, t, c), yi(e, t, c)) : (we && C && Va(t), t.flags |= 1, st(e, t, l, c), t.child);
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
      )) : (e = $a(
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
        return yi(e, t, c);
    }
    return t.flags |= 1, e = di(s, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yv(e, t, i, l, c) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (yr(s, l) && e.ref === t.ref)
        if (at = !1, t.pendingProps = l = s, yf(e, c))
          (e.flags & 131072) !== 0 && (at = !0);
        else
          return t.lanes = e.lanes, yi(e, t, c);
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
        return Qv(
          e,
          t,
          s,
          i,
          l
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && qa(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Jm(t, s) : Vs(), Wm(t);
      else
        return l = t.lanes = 536870912, Qv(
          e,
          t,
          s !== null ? s.baseLanes | i : i,
          i,
          l
        );
    } else
      s !== null ? (qa(t, s.cachePool), Jm(t, s), Ji(), t.memoizedState = null) : (e !== null && qa(t, null), Vs(), Ji());
    return st(e, t, c, i), t.child;
  }
  function jr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Qv(e, t, i, l, c) {
    var s = zs();
    return s = s === null ? null : { parent: lt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: i,
      cachePool: s
    }, e !== null && qa(t, null), Vs(), Wm(t), e !== null && zo(e, t, l, !0), t.childLanes = c, null;
  }
  function uu(e, t) {
    return t = cu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Zv(e, t, i) {
    return Vo(t, e.child, null, i), e = uu(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function yR(e, t, i) {
    var l = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = uu(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, jr(null, e);
        if (Is(t), (e = Ke) ? (e = _y(
          e,
          dn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ii !== null ? { id: jn, overflow: zn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = zm(e), i.return = t, t.child = i, mt = t, Ke = null)) : e = null, e === null) throw Gi(t);
        return t.lanes = 536870912, null;
      }
      return uu(t, l);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Is(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Zv(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (at || zo(e, t, i, !1), c = (i & e.childLanes) !== 0, at || c) {
        if (Qi.current === null) {
          if (l = qe, l !== null && (m = Hg(l, i), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Do(e, m), Lt(l, e, m), sf;
          Ou();
        }
        t = Zv(
          e,
          t,
          i
        );
      } else
        e = s.treeContext, Ke = gn(m.nextSibling), mt = t, we = !0, ki = null, dn = !1, e !== null && Hm(t, e), t = uu(t, l), t.flags |= 134221824;
      return t;
    }
    return e = di(e.child, {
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
    ), l = Fs(), e !== null && !at ? (Ks(e, t, c), yi(e, t, c)) : (we && l && Va(t), t.flags |= 1, st(e, t, i, c), t.child);
  }
  function Jv(e, t, i, l, c, s) {
    return Po(t), t.updateQueue = null, i = tv(
      t,
      l,
      i,
      c
    ), ev(e), l = Fs(), e !== null && !at ? (Ks(e, t, s), yi(e, t, s)) : (we && l && Va(t), t.flags |= 1, st(e, t, i, s), t.child);
  }
  function Wv(e, t, i, l, c) {
    if (Po(t), t.stateNode === null) {
      var s = ml, m = i.contextType;
      typeof m == "object" && m !== null && (s = bt(m)), s = new i(l, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = uf, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = l, s.state = t.memoizedState, s.refs = {}, Us(t), m = i.contextType, s.context = typeof m == "object" && m !== null ? bt(m) : ml, s.state = t.memoizedState, m = i.getDerivedStateFromProps, typeof m == "function" && (af(
        t,
        i,
        m,
        l
      ), s.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && uf.enqueueReplaceState(s, s.state, null), Or(t, l, s, c), Tr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      s = t.stateNode;
      var C = t.memoizedProps, O = Io(i, C);
      s.props = O;
      var L = s.context, G = i.contextType;
      m = ml, typeof G == "object" && G !== null && (m = bt(G));
      var Q = i.getDerivedStateFromProps;
      G = typeof Q == "function" || typeof s.getSnapshotBeforeUpdate == "function", C = t.pendingProps !== C, G || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (C || L !== m) && Lv(
        t,
        s,
        l,
        m
      ), Ki = !1;
      var P = t.memoizedState;
      s.state = P, Or(t, l, s, c), Tr(), L = t.memoizedState, C || P !== L || Ki ? (typeof Q == "function" && (af(
        t,
        i,
        Q,
        l
      ), L = t.memoizedState), (O = Ki || $v(
        t,
        i,
        O,
        l,
        P,
        L,
        m
      )) ? (G || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = L), s.props = l, s.state = L, s.context = m, l = O) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      s = t.stateNode, Hs(e, t), m = t.memoizedProps, G = Io(i, m), s.props = G, Q = t.pendingProps, P = s.context, L = i.contextType, O = ml, typeof L == "object" && L !== null && (O = bt(L)), C = i.getDerivedStateFromProps, (L = typeof C == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== Q || P !== O) && Lv(
        t,
        s,
        l,
        O
      ), Ki = !1, P = t.memoizedState, s.state = P, Or(t, l, s, c), Tr();
      var k = t.memoizedState;
      m !== Q || P !== k || Ki || e !== null && e.dependencies !== null && ka(e.dependencies) ? (typeof C == "function" && (af(
        t,
        i,
        C,
        l
      ), k = t.memoizedState), (G = Ki || $v(
        t,
        i,
        G,
        l,
        P,
        k,
        O
      ) || e !== null && e.dependencies !== null && ka(e.dependencies)) ? (L || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(l, k, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        l,
        k,
        O
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = k), s.props = l, s.state = k, s.context = O, l = G) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), l = !1);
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
    )) : st(e, t, i, c), t.memoizedState = s.state, e = t.child) : e = yi(
      e,
      t,
      c
    ), e;
  }
  function eh(e, t, i, l) {
    return No(), t.flags |= 256, st(e, t, i, l), t.child;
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
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= Wt), e;
  }
  function th(e, t, i) {
    var l = t.pendingProps, c = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (Ct.current & 2) !== 0), m && (c = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (c ? Zi(t) : Ji(), (e = Ke) ? (e = _y(
          e,
          dn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ii !== null ? { id: jn, overflow: zn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = zm(e), i.return = t, t.child = i, mt = t, Ke = null)) : e = null, e === null) throw Gi(t);
        return pd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = l.children, l = l.fallback, c ? (Ji(), c = t.mode, s = cu(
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
      ), t.memoizedState = df, jr(null, l)) : (Zi(t), mf(t, s));
    }
    var C = e.memoizedState;
    if (C !== null) {
      var O = C.dehydrated;
      if (O !== null)
        return xR(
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
    return c ? (Ji(), c = l.fallback, s = t.mode, C = e.child, O = C.sibling, l = di(C, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = C.subtreeFlags & 1206910976, O !== null ? c = di(O, c) : (c = Ao(
      c,
      s,
      i,
      null
    ), c.flags |= 2), c.return = t, l.return = t, l.sibling = c, t.child = l, jr(null, l), l = t.child, c = e.child.memoizedState, c === null ? c = pf(i) : (s = c.cachePool, s !== null ? (C = lt._currentValue, s = s.parent !== C ? { parent: C, pool: C } : s) : s = km(), c = {
      baseLanes: c.baseLanes | i,
      cachePool: s
    }), l.memoizedState = c, l.childLanes = gf(
      e,
      m,
      i
    ), t.memoizedState = df, jr(e.child, l)) : (Zi(t), i = e.child, e = i.sibling, i = di(i, {
      mode: "visible",
      children: l.children
    }), i.return = t, i.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function mf(e, t) {
    return t = cu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function cu(e, t) {
    return e = Pt(22, e, null, t), e.lanes = 0, e;
  }
  function su(e, t, i) {
    return Vo(t, e.child, null, i), e = mf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function xR(e, t, i, l, c, s, m, C) {
    if (i)
      return t.flags & 256 ? (Zi(t), t.flags &= -257, su(
        e,
        t,
        C
      )) : t.memoizedState !== null ? (Ji(), t.child = e.child, t.flags |= 128, null) : (Ji(), s = c.fallback, m = t.mode, c = cu(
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
      ), t.memoizedState = df, jr(null, c));
    if (Zi(t), pd(s)) {
      if (l = s.nextSibling && s.nextSibling.dataset, l) var O = l.dgst;
      return l = O, l !== "" && (c = Error(a(419)), c.stack = "", c.digest = l, Sr({ value: c, source: null, stack: null })), su(
        e,
        t,
        C
      );
    }
    if (at || zo(e, t, C, !1), l = (C & e.childLanes) !== 0, at || l) {
      if (Qi.current !== null)
        return su(
          e,
          t,
          C
        );
      if (l = qe, l !== null && (c = Hg(
        l,
        C
      ), c !== 0 && c !== m.retryLane))
        throw m.retryLane = c, Do(e, c), Lt(l, e, c), sf;
      return dd(s) || Ou(), su(
        e,
        t,
        C
      );
    }
    return dd(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, Ke = gn(s.nextSibling), mt = t, we = !0, ki = null, dn = !1, e !== null && Hm(t, e), t = mf(
      t,
      c.children
    ), t.flags |= 134221824, t);
  }
  function nh(e, t, i) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Ia(e.return, t, i);
  }
  function ih(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && Za(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function fu(e, t, i, l, c, s) {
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
    var m = Ct.current;
    if (t.flags & 128)
      return Mr(t, m), null;
    var C = (m & 2) !== 0;
    if (C ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Mr(t, m), c === "backwards" && e !== null ? (vf(e), st(e, t, l, i), vf(e)) : st(e, t, l, i), l = we ? br : 0, !C && e !== null && (e.flags & 128) !== 0)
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
        i = ih(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null, vf(t)), fu(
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
        fu(
          t,
          !0,
          i,
          null,
          s,
          l
        );
        break;
      case "together":
        fu(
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
        i = ih(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null), fu(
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
    return qi(t, t.type, l.value), st(e, t, l.children, i), t.child;
  }
  function yi(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), no |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (zo(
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
      for (e = t.child, i = di(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; )
        e = e.sibling, i = i.sibling = di(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function yf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ka(e)));
  }
  function bR(e, t, i) {
    switch (t.tag) {
      case 3:
        va(t, t.stateNode.containerInfo), qi(t, lt, e.memoizedState.cache), No();
        break;
      case 27:
      case 5:
        Gc(t);
        break;
      case 4:
        va(t, t.stateNode.containerInfo);
        break;
      case 10:
        qi(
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
          l = zo(
            e,
            t,
            i,
            !1
          );
          var c = t.child.childLanes;
          return l || (i & c) !== 0 ? th(e, t, i) : (Zi(t), e = yi(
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
        if (c = (e.flags & 128) !== 0, l = (i & t.childLanes) !== 0, l || (zo(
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
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Mr(t, Ct.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Xv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        qi(t, lt, e.memoizedState.cache);
    }
    return yi(e, t, i);
  }
  function lh(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        at = !0;
      else {
        if (!yf(e, i) && (t.flags & 128) === 0)
          return at = !1, bR(
            e,
            t,
            i
          );
        at = (e.flags & 131072) !== 0;
      }
    else
      at = !1, we && (t.flags & 1048576) !== 0 && Um(t, br, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = $o(t.elementType), t.type = e, typeof e == "function")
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
              if (c === V) {
                t.tag = 11, t = Fv(
                  null,
                  t,
                  e,
                  l,
                  i
                );
                break e;
              } else if (c === ce) {
                t.tag = 14, t = Kv(
                  null,
                  t,
                  e,
                  l,
                  i
                );
                break e;
              } else if (c === F) {
                t.tag = 10, t.type = e, t = oh(
                  null,
                  t,
                  i
                );
                break e;
              }
            }
            throw t = Se(e) || e, Error(a(306, t, ""));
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
          if (va(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          l = t.pendingProps;
          var s = t.memoizedState;
          c = s.element, Hs(e, t), Or(t, l, null, i);
          var m = t.memoizedState;
          if (l = m.cache, qi(t, lt, l), l !== s.cache && As(
            t,
            [lt],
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
              c = cn(
                Error(a(424)),
                t
              ), Sr(c), t = eh(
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
              for (Ke = gn(e.firstChild), mt = t, we = !0, ki = null, dn = !0, i = Xm(
                t,
                null,
                l,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (No(), l === c) {
              t = yi(
                e,
                t,
                i
              );
              break e;
            }
            st(e, t, l, i);
          }
          t = t.child;
        }
        return t;
      case 26:
        return wl(e, t), e === null ? (i = Dy(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : we || (t.stateNode = cy(
          t.type,
          t.pendingProps,
          An.current,
          t
        )) : t.memoizedState = Dy(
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
        ), mt = t, dn = !0, c = Ke, ro(t.type) ? (gd = c, Ke = gn(l.firstChild)) : Ke = c), st(
          e,
          t,
          t.pendingProps.children,
          i
        ), wl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((c = l = Ke) && (l = g1(
          l,
          t.type,
          t.pendingProps,
          dn
        ), l !== null ? (t.stateNode = l, mt = t, Ke = gn(l.firstChild), dn = !1, c = !0) : c = !1), c || Gi(t)), Gc(t), c = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, l = s.children, ld(c, s) ? l = null : m !== null && ld(c, m) && (t.flags |= 32), t.memoizedState !== null && (c = qs(
          e,
          t,
          cR,
          null,
          null,
          i
        ), kl._currentValue = c), wl(e, t), st(e, t, l, i), t.child;
      case 6:
        return e === null && we && ((e = i = Ke) && (i = m1(
          i,
          t.pendingProps,
          dn
        ), i !== null ? (t.stateNode = i, mt = t, Ke = null, e = !0) : e = !1), e || Gi(t)), null;
      case 13:
        return th(e, t, i);
      case 4:
        return va(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Vo(
          t,
          null,
          l,
          i
        ) : st(e, t, l, i), t.child;
      case 11:
        return Fv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 7:
        return l = t.pendingProps, wl(e, t), st(e, t, l, i), t.child;
      case 8:
        return st(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 12:
        return st(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 10:
        return oh(e, t, i);
      case 9:
        return c = t.type._context, l = t.pendingProps.children, Po(t), c = bt(c), l = l(c), t.flags |= 1, st(e, t, l, i), t.child;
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
        return yR(e, t, i);
      case 22:
        return Xv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return Po(t), l = bt(lt), e === null ? (c = zs(), c === null && (c = qe, s = Ns(), c.pooledCache = s, s.refCount++, s !== null && (c.pooledCacheLanes |= i), c = s), t.memoizedState = { parent: l, cache: c }, Us(t), qi(t, lt, c)) : ((e.lanes & i) !== 0 && (Hs(e, t), Or(t, null, null, i), Tr()), c = e.memoizedState, s = t.memoizedState, c.parent !== l ? (c = { parent: l, cache: l }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), qi(t, lt, l)) : (l = s.cache, qi(t, lt, l), l !== c.cache && As(
          t,
          [lt],
          i,
          !0
        ))), st(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && Va(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : wl(e, t), st(e, t, l.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function xi(e) {
    e.flags |= 4;
  }
  function xf(e, t, i, l, c) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = i === null ? zy(t, l) : zy(t, l) && (l.src !== i.src || l.srcSet !== i.srcSet)), s) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vh()) e.flags |= 8192;
        else
          throw Lo = Ka, Ps;
    } else e.flags &= -16777217;
  }
  function rh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Py(t))
      if (Vh()) e.flags |= 8192;
      else
        throw Lo = Ka, Ps;
  }
  function du(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? zg() : 536870912, e.lanes |= t, Dl |= t);
  }
  function zr(e, t) {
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
  function Ye(e) {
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
        return Ye(t), null;
      case 1:
        return Ye(t), null;
      case 3:
        return i = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), mi(lt), nl(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (yl(t) ? xi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ms())), Ye(t), null;
      case 26:
        var c = t.type, s = t.memoizedState;
        return e === null ? (xi(t), s !== null ? (Ye(t), rh(t, s)) : (Ye(t), xf(
          t,
          c,
          null,
          l,
          i
        ))) : s ? s !== e.memoizedState ? (xi(t), Ye(t), rh(t, s)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && xi(t), Ye(t), xf(
          t,
          c,
          e,
          l,
          i
        )), null;
      case 27:
        if (ha(t), i = An.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && xi(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          e = rn.current, yl(t) ? $m(t) : (e = Ey(c, l, i), t.stateNode = e, xi(t));
        }
        return Ye(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ha(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && xi(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = rn.current, yl(t))
            $m(t);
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
            s[xt] = t, s[zt] = l;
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
            e: switch (Rt(s, c, l), c) {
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
            l && xi(t);
          }
        }
        return Ye(t), t.subtreeFlags &= -33554433, xf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          i
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && xi(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(a(166));
          if (e = An.current, yl(t)) {
            if (e = t.stateNode, i = t.memoizedProps, l = null, c = mt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  l = c.memoizedProps;
              }
            e[xt] = t, e = !!(e.nodeValue === i || l !== null && l.suppressHydrationWarning === !0 || ly(e.nodeValue, i)), e || Gi(t, !0);
          } else
            e = qr(e).createTextNode(
              l
            ), e[xt] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = yl(t), i !== null) {
            if (e === null) {
              if (!l) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[xt] = t;
            } else
              No(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            i = Ms(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return Ye(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = yl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[xt] = t;
            } else
              No(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), c = !1;
          } else
            c = Ms(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = l !== null, e = e !== null && e.memoizedState !== null, i && (l = t.child, c = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (c = l.alternate.memoizedState.cachePool.pool), s = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (s = l.memoizedState.cachePool.pool), s !== c && (l.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), du(t, t.updateQueue), Ye(t), null);
      case 4:
        return nl(), e === null && ed(t.stateNode.containerInfo), t.flags |= 67108864, Ye(t), null;
      case 10:
        return mi(t.type), Ye(t), null;
      case 19:
        if (ks(t), l = t.memoizedState, l === null) return Ye(t), null;
        if (c = (t.flags & 128) !== 0, s = l.rendering, s === null)
          if (c) zr(l, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Za(e), s !== null) {
                  for (t.flags |= 128, zr(l, !1), e = s.updateQueue, t.updateQueue = e, du(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    jm(i, e), i = i.sibling;
                  return Mr(
                    t,
                    Ct.current & 1 | 2
                  ), we && pi(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && qt() > Ru && (t.flags |= 128, c = !0, zr(l, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Za(s), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, du(t, e), zr(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !s.alternate && !we)
                return Ye(t), null;
            } else
              2 * qt() - l.renderingStartTime > Ru && i !== 536870912 && (t.flags |= 128, c = !0, zr(l, !1), t.lanes = 4194304);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = qt(), e.sibling = null, s = Ct.current, s = c ? s & 1 | 2 : s & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !i || we ? Mr(t, s) : (i = s, ze(St, t), ze(Ct, i), Tt === null && (Tt = t)), we && pi(t, l.treeForkCount), e;
        }
        return Ye(t), null;
      case 22:
      case 23:
        return Qt(t), Bs(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), i = t.updateQueue, i !== null && du(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== i && (t.flags |= 2048), e !== null && Qe(Ho), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), mi(lt), Ye(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ye(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function CR(e, t) {
    switch (Ts(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return mi(lt), nl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ha(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(a(340));
          No();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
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
        return mi(t.type), null;
      case 22:
      case 23:
        return Qt(t), Bs(), e !== null && Qe(Ho), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return mi(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ah(e, t) {
    switch (Ts(t), t.tag) {
      case 3:
        mi(lt), nl();
        break;
      case 26:
      case 27:
      case 5:
        ha(t);
        break;
      case 4:
        nl();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        ks(t);
        break;
      case 10:
        mi(t.type);
        break;
      case 22:
      case 23:
        Qt(t), Bs(), e !== null && Qe(Ho);
        break;
      case 24:
        mi(lt);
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
  function Wi(e, t, i) {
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
              } catch (G) {
                Ve(
                  c,
                  O,
                  G
                );
              }
            }
          }
          l = l.next;
        } while (l !== s);
      }
    } catch (G) {
      Ve(t, t.return, G);
    }
  }
  function uh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        Zm(t, i);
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
            var c = e.stateNode, s = si(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== s) && (c.ref = vy(s)), l = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new tn(e);
              h(
                e.child,
                !1,
                d1,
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
  function _t(e, t) {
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
  function pu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        Cy(
          e.stateNode,
          t[i]
        );
  }
  function sh(e) {
    for (var t = e.return; t !== null && (Sf(t) && Cy(e.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function Ur(e) {
    for (var t = e.return; t !== null && (Sf(t) && p1(e.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function bf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Sf(e) {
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
      YR(l, e.type, i, t), l[zt] = t;
    } catch (c) {
      Ve(e, e.return, c);
    }
  }
  function fh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ro(e.type) || e.tag === 4;
  }
  function Rf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || fh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ro(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function wf(e, t, i, l) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(c, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(c), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Nn)), pu(e, l), Pe = !0;
    else if (c !== 4 && (c === 27 && (pu(e, l), l = null, ro(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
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
  function gu(e, t, i, l) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? i.insertBefore(c, t) : i.appendChild(c), pu(e, l), Pe = !0;
    else if (c !== 4 && (c === 27 && (pu(e, l), l = null, ro(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (gu(
        e,
        t,
        i,
        l
      ), e = e.sibling; e !== null; )
        gu(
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
      Rt(t, l, i), t[xt] = e, t[zt] = i;
    } catch (s) {
      Ve(e, e.return, s);
    }
  }
  var mu = !1, Zt = null;
  function ph(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (mu = !0);
  }
  var Un = null;
  function gh() {
    var e = Un;
    return Un = null, e;
  }
  var Ut = 0;
  function El(e, t, i, l, c) {
    return Ut = 0, mh(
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
        mu = !0, gy(
          m,
          Ut === 0 ? t : t + "_" + Ut,
          i
        ), Ut++;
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
  function Hn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? my(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Hn(
        e.child,
        t
      )), e = e.sibling;
  }
  function vu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (vu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(a(544));
          var i = t.name;
          t = fi(t.default, t.share), t !== "none" && (El(
            e,
            i,
            t,
            null,
            !1
          ) || Hn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Ef(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, l = e.memoizedProps, c = si(l, i), s = fi(
        l.default,
        i.paired ? l.share : l.enter
      );
      s !== "none" ? El(e, c, s, null, !1) ? (vu(e), i.paired || t || zl(e, l.onEnter)) : Hn(e.child, !1) : vu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ef(e, t), e = e.sibling;
    else vu(e);
  }
  function Tf(e) {
    if (Zt !== null && Zt.size !== 0) {
      var t = Zt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, l = i.name;
              if (l != null && l !== "auto") {
                var c = t.get(l);
                if (c !== void 0) {
                  var s = fi(
                    i.default,
                    i.share
                  );
                  if (s !== "none" && (El(
                    e,
                    l,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, c.paired = s, s.paired = c, zl(e, i.onShare)) : Hn(e.child, !1)), t.delete(l), t.size === 0) break;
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
      var t = e.memoizedProps, i = si(t, e.stateNode), l = Zt !== null ? Zt.get(i) : void 0, c = fi(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      c !== "none" && (El(e, i, c, null, !1) ? l !== void 0 ? (c = e.stateNode, l.paired = c, c.paired = l, Zt.delete(i), zl(e, t.onShare)) : zl(e, t.onExit) : Hn(e.child, !1)), Zt !== null && Tf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Of(e), e = e.sibling;
    else
      Zt !== null && Tf(e);
  }
  function vh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, i = si(t, e.stateNode);
        t = fi(t.default, t.update), e.flags &= -5, t !== "none" && El(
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
  function Mf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Hn(e.child, !1));
          }
          Mf(e);
        }
        e = e.sibling;
      }
  }
  function hu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Hn(e.child, !1), Mf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        hu(e), e = e.sibling;
    else Mf(e);
  }
  function hh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Hn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && hh(e), e = e.sibling;
  }
  function Df(e, t, i, l, c, s, m) {
    for (var C = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (s !== null && Ut < s.length) {
          var L = s[Ut], G = ud(O);
          (L.view || G.view) && (C = !0);
          var Q;
          if (Q = (e.flags & 4) === 0)
            if (G.clip) Q = !0;
            else {
              Q = L.rect;
              var P = G.rect;
              Q = Q.y !== P.y || Q.x !== P.x || Q.height !== P.height || Q.width !== P.width;
            }
          Q && (e.flags |= 4), G.abs ? G = !L.abs : (L = L.rect, G = G.rect, G = L.height !== G.height || L.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && gy(
          O,
          Ut === 0 ? i : i + "_" + Ut,
          c
        ), C && (e.flags & 4) !== 0 || (Un === null && (Un = []), Un.push(
          O,
          Ut === 0 ? l : l + "_" + Ut,
          t.memoizedProps
        )), Ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : Df(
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
        var i = e.memoizedProps, l = e.stateNode, c = si(i, l), s = fi(i.default, i.update), m;
        m = e.memoizedState, e.memoizedState = null, l = e;
        var C = e.child;
        Ut = 0, c = Df(
          l,
          C,
          c,
          c,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && c && zl(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && yh(e);
      e = e.sibling;
    }
  }
  var vt = !1, He = !1, $n = !1, Af = !1, xh = typeof WeakSet == "function" ? WeakSet : Set, ht = null, Ln = !1, Hr = !1, yu = !1, Nf = !1;
  function _R(e, t, i) {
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
            var C = 0, O = -1, L = -1, G = 0, Q = 0, P = e, k = null;
            t: for (; ; ) {
              for (var le; P !== l || s !== 0 && P.nodeType !== 3 || (O = C + s), P !== m || c !== 0 && P.nodeType !== 3 || (L = C + c), P.nodeType === 3 && (C += P.nodeValue.length), (le = P.firstChild) !== null; )
                k = P, P = le;
              for (; ; ) {
                if (P === e) break t;
                if (k === l && ++G === s && (O = C), k === m && ++Q === c && (L = C), (le = P.nextSibling) !== null) break;
                P = k, k = P.parentNode;
              }
              P = le;
            }
            l = O === -1 || L === -1 ? null : { start: O, end: L };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (od = { focusedElem: e, selectionRange: l }, Gl = !1, i = (i & 335544064) === i, ht = t, t = i ? 9270 : 1024; ht !== null; ) {
      if (e = ht, i && (l = e.deletions, l !== null))
        for (s = 0; s < l.length; s++)
          i && Of(l[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && ph(e), xu(i);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && i && Of(l), xu(i);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            i && ph(e), xu(i);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, ht = l) : (i && vh(e), xu(i));
      }
    }
    Zt = null;
  }
  function xu(e) {
    for (; ht !== null; ) {
      var t = ht, i = e, l = t.alternate, c = t.flags;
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
          i && l !== null && (i = si(
            l.memoizedProps,
            l.stateNode
          ), c = t.memoizedProps, c = fi(c.default, c.update), c !== "none" && El(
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
        l.return = t.return, ht = l;
        break;
      }
      ht = t.return;
    }
  }
  function bh(e, t, i) {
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
            Zm(e, t);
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
        Vn(e, i), l & 4 && wh(e, i), l & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = PR.bind(
          null,
          i
        ), v1(e, i))));
        break;
      case 22:
        if (l = i.memoizedState !== null || vt, !l) {
          var s = t !== null && t.memoizedState !== null || He;
          t = vt, c = He, vt = l, (He = s) && !c ? (l = 2, (i.subtreeFlags & 8772) !== 0 && (l |= 1), _n(
            e,
            i,
            l
          )) : Vn(e, i), vt = t, He = c;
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
  function jf(e, t) {
    for (e = e.child; e !== null; )
      Sh(e, t), e = e.sibling;
  }
  function Sh(e, t) {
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
        zf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Pe = !0;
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
        e.memoizedState === null && jf(e, t);
        break;
      default:
        jf(e, t);
    }
  }
  function zf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, l = t;
          switch (i.tag) {
            case 4:
              Sh(i, l);
              break e;
            case 22:
              i.memoizedState === null && zf(i, l);
              break e;
            default:
              zf(i, l);
          }
        }
        e = e.sibling;
      }
  }
  function Ch(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ch(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ra(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ze = null, Ht = !1;
  function Sn(e, t, i) {
    for (i = i.child; i !== null; )
      _h(e, t, i), i = i.sibling;
  }
  function _h(e, t, i) {
    if (Ft && typeof Ft.onCommitFiberUnmount == "function")
      try {
        Ft.onCommitFiberUnmount(rr, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        He || _t(i, t), Sn(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !He && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        He || _t(i, t), Ur(i);
        var l = Ze, c = Ht;
        ro(i.type) && (Ze = i.stateNode, Ht = !1), Sn(
          e,
          t,
          i
        ), Ty(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), Ze = l, Ht = c;
        break;
      case 5:
        He || _t(i, t), Ur(i);
      case 6:
        if (i.tag === 6 && Ur(i), l = Ze, c = Ht, Ze = null, Sn(
          e,
          t,
          i
        ), Ze = l, Ht = c, Ze !== null)
          if (Ht)
            try {
              (Ze.nodeType === 9 ? Ze.body : Ze.nodeName === "HTML" ? Ze.ownerDocument.body : Ze).removeChild(i.stateNode), Pe = !0;
            } catch (s) {
              Ve(
                i,
                t,
                s
              );
            }
          else
            try {
              Ze.removeChild(i.stateNode), Pe = !0;
            } catch (s) {
              Ve(
                i,
                t,
                s
              );
            }
        break;
      case 18:
        Ze !== null && (Ht ? (e = Ze, dy(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), ql(e)) : dy(Ze, i.stateNode));
        break;
      case 4:
        l = Ze, c = Ht, Ze = i.stateNode.containerInfo, Ht = !0, Sn(
          e,
          t,
          i
        ), Ze = l, Ht = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Wi(2, i, t), He || Wi(4, i, t), Sn(
          e,
          t,
          i
        );
        break;
      case 1:
        He || (_t(i, t), l = i.stateNode, typeof l.componentWillUnmount == "function" && ch(
          i,
          t,
          l
        )), Sn(
          e,
          t,
          i
        );
        break;
      case 21:
        Sn(
          e,
          t,
          i
        );
        break;
      case 22:
        He = (l = He) || i.memoizedState !== null, Sn(
          e,
          t,
          i
        ), He = l;
        break;
      case 30:
        _t(i, t), Sn(
          e,
          t,
          i
        );
        break;
      case 7:
        He || _t(i, t), Sn(
          e,
          t,
          i
        );
        break;
      default:
        Sn(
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
  function RR(e) {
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
  function bu(e, t) {
    var i = RR(e);
    t.forEach(function(l) {
      if (!i.has(l)) {
        i.add(l);
        var c = UR.bind(null, e, l);
        l.then(c, c);
      }
    });
  }
  function Nt(e, t, i) {
    var l = t.deletions;
    if (l !== null)
      for (var c = 0; c < l.length; c++) {
        var s = l[c], m = e, C = t, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (ro(O.type)) {
                Ze = O.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              Ze = O.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              Ze = O.stateNode.containerInfo, Ht = !0;
              break e;
          }
          O = O.return;
        }
        if (Ze === null) throw Error(a(160));
        _h(m, C, s), Ze = null, Ht = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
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
        Nt(t, e, i), jt(e), c & 4 && (Wi(3, e, e.return), Pr(3, e), Wi(5, e, e.return));
        break;
      case 1:
        Nt(t, e, i), jt(e), c & 512 && (He || l === null || _t(l, l.return)), c & 64 && vt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (s = Cn, Nt(t, e, i), jt(e), c & 512 && (He || l === null || _t(l, l.return)), c & 4)
          if (c = l !== null ? l.memoizedState : null, i = e.memoizedState, l === null)
            if (i === null)
              if (e.stateNode === null)
                if (vt)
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
                        l = c.getElementsByTagName("title")[0], (!l || l[cr] || l[xt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = c.createElement(t), c.head.insertBefore(
                          l,
                          c.querySelector("head > title")
                        )), Rt(l, t, i), l[xt] = e, gt(l), t = l;
                        break e;
                      case "link":
                        if (s = jy(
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
                        l = c.createElement(t), Rt(l, t, i), c.head.appendChild(l);
                        break;
                      case "meta":
                        if (s = jy(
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
                        l = c.createElement(t), Rt(l, t, i), c.head.appendChild(l);
                        break;
                      default:
                        throw Error(a(468, t));
                    }
                    l[xt] = e, gt(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                vt || yd(s, e.type, e.stateNode);
            else
              e.stateNode = Ny(
                s,
                i,
                e.memoizedProps
              );
          else
            c !== i ? (c === null ? (t = l.stateNode, t === null || He || t.parentNode.removeChild(t)) : c.count--, i === null ? vt || yd(s, e.type, e.stateNode) : Ny(s, i, e.memoizedProps)) : i === null && e.stateNode !== null && _f(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Nt(t, e, i), jt(e), c & 512 && (He || l === null || _t(l, l.return)), l !== null && c & 4 && _f(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (s = $n, $n = !1, Nt(t, e, i), $n = s, jt(e), c & 512 && (He || l === null || _t(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ul(t, ""), Pe = !0;
          } catch (G) {
            Ve(e, e.return, G);
          }
        }
        c & 4 && e.stateNode != null && (t = e.memoizedProps, _f(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), c & 1024 && (Af = !0);
        break;
      case 6:
        if (Nt(t, e, i), jt(e), c & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, Pe = !0;
          } catch (G) {
            Ve(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Pe = !1, Pu = null, s = Cn, Cn = Fr(t.containerInfo), Nt(t, e, i), Cn = s, jt(e), c & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            ql(t.containerInfo);
          } catch (G) {
            Ve(e, e.return, G);
          }
        Af && (Af = !1, Th(e)), Pe = !1;
        break;
      case 4:
        c = $n, $n = vt, l = Kg(), s = Cn, Cn = Fr(
          e.stateNode.containerInfo
        ), Nt(t, e, i), jt(e), Cn = s, Pe && Hr && (yu = !0), Pe = l, $n = c;
        break;
      case 12:
        Nt(t, e, i), jt(e);
        break;
      case 31:
        Nt(t, e, i), jt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
        break;
      case 13:
        Nt(t, e, i), jt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (_u = qt()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = l !== null && l.memoizedState !== null;
        var C = vt, O = He, L = $n;
        vt = C || s, $n = L || s, He = O || m, Nt(t, e, i), He = O, $n = L, vt = C, jt(e), c & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || l === null || m || vt || He || (t = m || He, i = vt, l = He, vt = s || vt, He = t, eo(e, 2), vt = i, He = l), !s && $n || jf(e, s)), c & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, bu(e, i))));
        break;
      case 19:
        Nt(t, e, i), jt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
        break;
      case 30:
        c & 512 && (He || l === null || _t(l, l.return)), c = Kg(), s = Hr, m = (i & 335544064) === i, C = e.memoizedProps, Hr = m && fi(
          C.default,
          C.update
        ) !== "none", Nt(t, e, i), jt(e), m && l !== null && Pe && (e.flags |= 4), Hr = s, Pe = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (He || l === null || _t(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Nt(t, e, i), jt(e);
    }
  }
  function jt(e) {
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
          if (Sf(c)) {
            var s = c.stateNode;
            l === null ? l = [s] : l.push(s);
          }
          if (bf(c)) break;
          c = c.return;
        }
        var m = l;
        if (i == null) throw Error(a(160));
        switch (i.tag) {
          case 27:
            var C = i.stateNode, O = Rf(e);
            gu(
              e,
              O,
              C,
              m
            );
            break;
          case 5:
            var L = i.stateNode;
            i.flags & 32 && (ul(L, ""), i.flags &= -33);
            var G = Rf(e);
            gu(
              e,
              G,
              L,
              m
            );
            break;
          case 3:
          case 4:
            var Q = i.stateNode.containerInfo, P = Rf(e);
            wf(
              e,
              P,
              Q,
              m
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (k) {
        Ve(e, e.return, k);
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
          if (Nf = Ln = !1, gh(), Tl(t, e), !Ln && !yu) {
            if (e = Un, e !== null)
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
          Un = null;
          break;
        case 5:
          Tl(t, e);
          break;
        case 4:
          l = Ln, Ln = !1, Tl(t, e), Ln && (yu = !0), Ln = l;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? Ef(e, !1) : Tl(t, e));
          break;
        case 30:
          l = Ln, c = gh(), Ln = !1, Tl(t, e), Ln && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = si(s, m), m = si(i.memoizedProps, m);
          var C = fi(s.default, s.update);
          C === "none" ? t = !1 : (s = i.memoizedState, i.memoizedState = null, i = e.child, Ut = 0, t = Df(
            e,
            i,
            t,
            m,
            C,
            s,
            !0
          ), Ut !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (zl(
            e,
            e.memoizedProps.onUpdate
          ), Un = c) : c !== null && (c.push.apply(c, Un), Un = c), Ln = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Tl(t, e);
      }
  }
  function Vn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        bh(e, t.alternate, t), t = t.sibling;
  }
  function eo(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, l = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Wi(4, i, i.return), eo(
            i,
            l
          );
          break;
        case 1:
          _t(i, i.return);
          var c = i.stateNode;
          typeof c.componentWillUnmount == "function" && ch(
            i,
            i.return,
            c
          ), eo(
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
          _t(i, i.return), i.tag !== 5 && i.tag !== 27 || Ur(i), eo(
            i,
            l
          );
          break;
        case 6:
          Ur(i);
          break;
        case 26:
          _t(i, i.return), c = i.stateNode, i.memoizedState !== null || c === null || He || c.parentNode.removeChild(c), eo(
            i,
            l
          );
          break;
        case 22:
          i.memoizedState === null && eo(
            i,
            l
          );
          break;
        case 30:
          _t(i, i.return), eo(
            i,
            l
          );
          break;
        case 7:
          _t(i, i.return);
        default:
          eo(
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
            } catch (G) {
              Ve(l, l.return, G);
            }
          if (l = s, c = l.updateQueue, c !== null) {
            var O = l.stateNode;
            try {
              var L = c.shared.hiddenCallbacks;
              if (L !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < L.length; c++)
                  Qm(L[c], O);
            } catch (G) {
              Ve(l, l.return, G);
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
          O = s.stateNode, s.memoizedState !== null || O === null || vt || yd(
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
  function Uf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Cr(e));
  }
  function pn(e, t, i, l) {
    var c = (i & 335544064) === i;
    if (t.subtreeFlags & (c ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Mh(
          e,
          t,
          i,
          l
        ), t = t.sibling;
    else c && hh(t);
  }
  function Mh(e, t, i, l) {
    var c = (i & 335544064) === i;
    c && t.alternate === null && t.return !== null && t.return.alternate !== null && hu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        pn(
          e,
          t,
          i,
          l
        ), s & 2048 && Pr(9, t);
        break;
      case 1:
        pn(
          e,
          t,
          i,
          l
        );
        break;
      case 3:
        pn(
          e,
          t,
          i,
          l
        ), c && Nf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Cr(s)));
        break;
      case 12:
        if (s & 2048) {
          pn(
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
          pn(
            e,
            t,
            i,
            l
          );
        break;
      case 31:
        pn(
          e,
          t,
          i,
          l
        );
        break;
      case 13:
        pn(
          e,
          t,
          i,
          l
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, C = t.alternate, t.memoizedState !== null ? (c && C !== null && C.memoizedState === null && hu(C), m._visibility & 2 ? pn(
          e,
          t,
          i,
          l
        ) : $r(
          e,
          t
        )) : (c && C !== null && C.memoizedState !== null && hu(t), m._visibility & 2 ? pn(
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
        pn(
          e,
          t,
          i,
          l
        ), s & 2048 && Uf(t.alternate, t);
        break;
      case 30:
        c && (s = t.alternate, s !== null && (Hn(s.child, !0), Hn(t.child, !0))), pn(
          e,
          t,
          i,
          l
        );
        break;
      default:
        pn(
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
          var G = m.stateNode;
          m.memoizedState !== null ? G._visibility & 2 ? Ol(
            s,
            m,
            C,
            O,
            c
          ) : $r(
            s,
            m
          ) : (G._visibility |= 2, Ol(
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
          ), c && L & 2048 && Uf(m.alternate, m);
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
  function $r(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var i = e, l = t, c = l.flags;
        switch (l.tag) {
          case 22:
            $r(i, l), c & 2048 && Pf(
              l.alternate,
              l
            );
            break;
          case 24:
            $r(i, l), c & 2048 && Uf(l.alternate, l);
            break;
          default:
            $r(i, l);
        }
        t = t.sibling;
      }
  }
  var ko = 8192;
  function Go(e, t, i) {
    if (e.subtreeFlags & ko)
      for (e = e.child; e !== null; )
        Dh(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function Dh(e, t, i) {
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
        ) : (e = e.stateNode, (t & 335544128) === t && Hy(i, e)));
        break;
      case 5:
        Go(
          e,
          t,
          i
        ), e.flags & ko && (e = e.stateNode, (t & 335544128) === t && Hy(i, e));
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
          c.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(l, c);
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
  function Lr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var l = t[i];
          ht = l, jh(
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
        Lr(e), e.flags & 2048 && Wi(9, e, e.return);
        break;
      case 3:
        Lr(e);
        break;
      case 12:
        Lr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Su(e)) : Lr(e);
        break;
      default:
        Lr(e);
    }
  }
  function Su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var l = t[i];
          ht = l, jh(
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
          Wi(8, t, t.return), Su(t);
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
  function jh(e, t) {
    for (; ht !== null; ) {
      var i = ht;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Wi(8, i, t);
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
      if (l = i.child, l !== null) l.return = i, ht = l;
      else
        e: for (i = e; ht !== null; ) {
          l = ht;
          var c = l.sibling, s = l.return;
          if (Ch(l), l === i) {
            ht = null;
            break e;
          }
          if (c !== null) {
            c.return = s, ht = c;
            break e;
          }
          ht = s;
        }
    }
  }
  var wR = {
    getCacheForType: function(e) {
      var t = bt(lt), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return bt(lt).controller.signal;
    }
  }, ER = typeof WeakMap == "function" ? WeakMap : Map, Ue = 0, qe = null, Ee = null, Me = 0, Le = 0, Jt = null, to = !1, Ml = !1, Hf = !1, bi = 0, et = 0, no = 0, qo = 0, Cu = 0, Wt = 0, Dl = 0, Vr = null, $t = null, $f = !1, _u = 0, zh = 0, Ru = 1 / 0, wu = null, io = null, Je = 0, Rn = null, Fo = null, Bn = 0, Lf = 0, Vf = null, Ph = null, Al = null, Nl = null, jl = null, Br = 0, Eu = null;
  function en() {
    return (Ue & 2) !== 0 && Me !== 0 ? Me & -Me : ee.T !== null ? Qf() : $g();
  }
  function Uh() {
    if (Wt === 0)
      if ((Me & 536870912) === 0 || we) {
        var e = ba;
        ba <<= 1, (ba & 3932160) === 0 && (ba = 262144), Wt = e;
      } else Wt = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), Wt;
  }
  function zl(e, t) {
    if (t != null) {
      var i = e.stateNode, l = i.ref;
      l === null && (l = i.ref = vy(
        si(e.memoizedProps, i)
      )), Nl === null && (Nl = []), Nl.push(t.bind(null, l));
    }
  }
  function Lt(e, t, i) {
    (e === qe && (Le === 2 || Le === 9) || e.cancelPendingCommit !== null) && (Pl(e, 0), oo(
      e,
      Me,
      Wt,
      !1
    )), ur(e, i), ((Ue & 2) === 0 || e !== qe) && (e === qe && ((Ue & 2) === 0 && (qo |= i), et === 4 && oo(
      e,
      Me,
      Wt,
      !1
    )), In(e));
  }
  function Hh(e, t, i) {
    if ((Ue & 6) !== 0) throw Error(a(327));
    var l = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ar(e, t), c = l ? MR(e, t) : If(e, t, !0), s = l;
    do {
      if (c === 0) {
        Ml && !l && oo(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, s && !TR(i)) {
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
                if (Hf && !O) {
                  C.errorRecoveryDisabledLanes |= s, qo |= s, c = 4;
                  break e;
                }
                s = $t, $t = c, s !== null && ($t === null ? $t = s : $t.push.apply(
                  $t,
                  s
                ));
              }
              c = m;
            }
            if (s = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Pl(e, 0), oo(e, t, 0, !0);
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
              oo(
                l,
                t,
                Wt,
                !to
              );
              break e;
            case 2:
              $t = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (c = _u + 300 - qt(), 10 < c)) {
            if (oo(
              l,
              t,
              Wt,
              !to
            ), Ca(l, 0, !0) !== 0) break e;
            Bn = t, l.timeoutHandle = ad(
              $h.bind(
                null,
                l,
                i,
                $t,
                wu,
                $f,
                t,
                Wt,
                qo,
                Dl,
                to,
                s,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          $h(
            l,
            i,
            $t,
            wu,
            $f,
            t,
            Wt,
            qo,
            Dl,
            to,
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
  function $h(e, t, i, l, c, s, m, C, O, L, G, Q, P, k) {
    e.timeoutHandle = -1;
    var le = t.subtreeFlags, de = (s & 335544064) === s;
    if (Q = null, (de || le & 8192 || (le & 16785408) === 16785408) && (Q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Nn
    }, Zt = null, Dh(
      t,
      s,
      Q
    ), de && (le = Q, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (le.count++, le.waitingForViewTransition = !0, le = Xr.bind(le), de.finished.then(le, le))), le = (s & 62914560) === s ? _u - qt() : (s & 4194048) === s ? zh - qt() : 0, le = A1(
      Q,
      le
    ), le !== null)) {
      Bn = s, e.cancelPendingCommit = le(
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
          G,
          Q,
          null,
          P,
          k
        )
      ), oo(e, s, m, !L);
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
      G,
      Q
    );
  }
  function TR(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var l = 0; l < i.length; l++) {
          var c = i[l], s = c.getSnapshot;
          c = c.value;
          try {
            if (!Xt(s(), c)) return !1;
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
  function oo(e, t, i, l) {
    t = jg(e, t), t &= ~Cu, t &= ~qo, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var s = 31 - Kt(c), m = 1 << s;
      l[s] = -1, c &= ~m;
    }
    i !== 0 && Pg(e, i, t);
  }
  function Tu() {
    return (Ue & 6) === 0 ? (Ir(0), !1) : !0;
  }
  function Bf() {
    if (Ee !== null) {
      if (Le === 0)
        var e = Ee.return;
      else
        e = Ee, gi = jo = null, Ys(e), Sl = null, wr = 0, e = Ee;
      for (; e !== null; )
        ah(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function Pl(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, ZR(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), Bn = 0, Bf(), qe = e, Ee = i = di(e.current, null), Me = t, Le = 0, Jt = null, to = !1, Ml = ar(e, t), Hf = !1, Dl = Wt = Cu = qo = no = et = 0, $t = Vr = null, $f = !1, bi = jg(e, t), Pa(), i;
  }
  function Lh(e, t) {
    Ce = null, ee.H = ru, t === bl || t === Fa ? (t = Fm(), Le = 3) : t === Ps ? (t = Fm(), Le = 4) : Le = t === sf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Jt = t, Ee === null && (et = 1, au(
      e,
      cn(t, e.current)
    ));
  }
  function Vh() {
    var e = St.current;
    return e === null ? !0 : (Me & 4194048) === Me ? Tt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === Tt : !1;
  }
  function Bh() {
    var e = ee.H;
    return ee.H = ru, e === null ? ru : e;
  }
  function Ih() {
    var e = ee.A;
    return ee.A = wR, e;
  }
  function Ou() {
    et = 4, to || (Me & 4194048) !== Me && St.current !== null || (Ml = !0), (no & 134217727) === 0 && (qo & 134217727) === 0 || qe === null || oo(
      qe,
      Me,
      Wt,
      !1
    );
  }
  function If(e, t, i) {
    var l = Ue;
    Ue |= 2;
    var c = Bh(), s = Ih();
    (qe !== e || Me !== t) && (wu = null, Pl(e, t)), t = !1;
    var m = et;
    e: do
      try {
        if (Le !== 0 && Ee !== null) {
          var C = Ee, O = Jt;
          switch (Le) {
            case 8:
              Bf(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var L = Le;
              if (Le = 0, Jt = null, Ul(e, C, O, L), i && Ml) {
                m = 0;
                break e;
              }
              break;
            default:
              L = Le, Le = 0, Jt = null, Ul(e, C, O, L);
          }
        }
        OR(), m = et;
        break;
      } catch (G) {
        Lh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, gi = jo = null, Ue = l, ee.H = c, ee.A = s, Ee === null && (qe = null, Me = 0, Pa()), m;
  }
  function OR() {
    for (; Ee !== null; ) kh(Ee);
  }
  function MR(e, t) {
    var i = Ue;
    Ue |= 2;
    var l = Bh(), c = Ih();
    qe !== e || Me !== t ? (wu = null, Ru = qt() + 500, Pl(e, t)) : Ml = ar(
      e,
      t
    );
    e: do
      try {
        if (Le !== 0 && Ee !== null) {
          t = Ee;
          var s = Jt;
          t: switch (Le) {
            case 1:
              Le = 0, Jt = null, Ul(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Gm(s)) {
                Le = 0, Jt = null, Gh(t);
                break;
              }
              t = function() {
                Le !== 2 && Le !== 9 || qe !== e || (Le = 7), In(e);
              }, s.then(t, t);
              break e;
            case 3:
              Le = 7;
              break e;
            case 4:
              Le = 5;
              break e;
            case 7:
              Gm(s) ? (Le = 0, Jt = null, Gh(t)) : (Le = 0, Jt = null, Ul(e, t, s, 7));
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
                    Le = 0, Jt = null;
                    var O = C.sibling;
                    if (O !== null) Ee = O;
                    else {
                      var L = C.return;
                      L !== null ? (Ee = L, Mu(L)) : Ee = null;
                    }
                    break t;
                  }
              }
              Le = 0, Jt = null, Ul(e, t, s, 5);
              break;
            case 6:
              Le = 0, Jt = null, Ul(e, t, s, 6);
              break;
            case 8:
              Bf(), et = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        DR();
        break;
      } catch (G) {
        Lh(e, G);
      }
    while (!0);
    return gi = jo = null, ee.H = l, ee.A = c, Ue = i, Ee !== null ? 0 : (qe = null, Me = 0, Pa(), et);
  }
  function DR() {
    for (; Ee !== null && !KC(); )
      kh(Ee);
  }
  function kh(e) {
    var t = lh(e.alternate, e, bi);
    e.memoizedProps = e.pendingProps, t === null ? Mu(e) : Ee = t;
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
          Me
        );
        break;
      case 11:
        t = Jv(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        Ys(t);
        var l = t;
        l === mt && (we ? (Ba(l), l.tag === 5 && l.stateNode != null && (Ke = l.stateNode)) : (Ba(l), we = !0));
      default:
        ah(i, t), t = Ee = jm(t, bi), t = lh(i, t, bi);
    }
    e.memoizedProps = e.pendingProps, t === null ? Mu(e) : Ee = t;
  }
  function Ul(e, t, i, l) {
    gi = jo = null, Ys(t), Sl = null, wr = 0;
    var c = t.return;
    try {
      if (hR(
        e,
        c,
        t,
        i,
        Me
      )) {
        et = 1, au(
          e,
          cn(i, e.current)
        ), Ee = null;
        return;
      }
    } catch (s) {
      if (c !== null) throw Ee = c, s;
      et = 1, au(
        e,
        cn(i, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : Ml || (Me & 536870912) !== 0 ? e = !1 : (to = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = St.current, l !== null && l.tag === 13 && (l.flags |= 16384))), qh(t, e)) : Mu(t);
  }
  function Mu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        qh(
          t,
          to
        );
        return;
      }
      e = t.return;
      var i = SR(
        t.alternate,
        t,
        bi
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
    et === 0 && (et = 5);
  }
  function qh(e, t) {
    do {
      var i = CR(e.alternate, e);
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
    et = 6, Ee = null;
  }
  function Fh(e, t, i, l, c, s, m, C, O, L, G, Q) {
    e.cancelPendingCommit = null;
    do
      Du();
    while (Je !== 0);
    if ((Ue & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === qe && (Ee = qe = null, Me = 0), Fo = t, Rn = e, Bn = i, Vf = c, Ph = l, AR(
        e,
        t,
        i,
        m,
        C,
        O,
        Q
      );
    }
  }
  function AR(e, t, i, l, c, s, m) {
    var C = t.lanes | t.childLanes;
    if (Lf = C, C |= Cs, i_(
      e,
      i,
      C,
      l,
      c,
      s
    ), Nl = null, (i & 335544064) === i ? (jl = lR(e), l = 10262) : (jl = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, HR(ya, function() {
      return Ff(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), mu = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = ee.T, ee.T = null, c = ae.p, ae.p = 2, s = Ue, Ue |= 4;
      try {
        _R(e, t, i);
      } finally {
        Ue = s, ae.p = c, ee.T = l;
      }
    }
    Je = 1, mu ? Al = i1(
      m,
      e.containerInfo,
      jl,
      kf,
      Gf,
      jR,
      qf,
      Ff,
      NR
    ) : (kf(), Gf(), qf());
  }
  function NR(e) {
    if (Je !== 0) {
      var t = Rn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function jR() {
    Je === 3 && (Je = 0, Oh(Fo, Rn), Je = 4);
  }
  function kf() {
    if (Je === 1) {
      Je = 0;
      var e = Rn, t = Fo, i = Bn, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = ee.T, ee.T = null;
        var c = ae.p;
        ae.p = 2;
        var s = Ue;
        Ue |= 4;
        try {
          Hr = yu = !1, Eh(t, e, i), i = od;
          var m = _m(e.containerInfo), C = i.focusedElem, O = i.selectionRange;
          if (m !== C && C && C.ownerDocument && Cm(
            C.ownerDocument.documentElement,
            C
          )) {
            if (O !== null && hs(C)) {
              var L = O.start, G = O.end;
              if (G === void 0 && (G = L), "selectionStart" in C)
                C.selectionStart = L, C.selectionEnd = Math.min(
                  G,
                  C.value.length
                );
              else {
                var Q = C.ownerDocument || document, P = Q && Q.defaultView || window;
                if (P.getSelection) {
                  var k = P.getSelection(), le = C.textContent.length, de = Math.min(O.start, le), _e = O.end === void 0 ? de : Math.min(O.end, le);
                  !k.extend && de > _e && (m = _e, _e = de, de = m);
                  var $ = Sm(
                    C,
                    de
                  ), M = Sm(
                    C,
                    _e
                  );
                  if ($ && M && (k.rangeCount !== 1 || k.anchorNode !== $.node || k.anchorOffset !== $.offset || k.focusNode !== M.node || k.focusOffset !== M.offset)) {
                    var I = Q.createRange();
                    I.setStart($.node, $.offset), k.removeAllRanges(), de > _e ? (k.addRange(I), k.extend(M.node, M.offset)) : (I.setEnd(M.node, M.offset), k.addRange(I));
                  }
                }
              }
            }
            for (Q = [], k = C; k = k.parentNode; )
              k.nodeType === 1 && Q.push({
                element: k,
                left: k.scrollLeft,
                top: k.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < Q.length; C++) {
              var X = Q[C];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          Gl = !!id, od = id = null;
        } finally {
          Ue = s, ae.p = c, ee.T = l;
        }
      }
      e.current = t, Je = 2;
    }
  }
  function Gf() {
    if (Je === 2) {
      Je = 0;
      var e = Rn, t = Fo, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = ee.T, ee.T = null;
        var l = ae.p;
        ae.p = 2;
        var c = Ue;
        Ue |= 4;
        try {
          bh(e, t.alternate, t);
        } finally {
          Ue = c, ae.p = l, ee.T = i;
        }
      }
      Je = 3;
    }
  }
  function qf() {
    if (Je === 4 || Je === 3) {
      Je = 0;
      var e = Al;
      Al = null, YC();
      var t = Rn, i = Fo, l = Bn, c = Ph, s = (l & 335544064) === l ? 10262 : 10256;
      if ((i.subtreeFlags & s) !== 0 || (i.flags & s) !== 0 ? Je = 5 : (Je = 0, Fo = Rn = null, Kh(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (io = null), Wc(l), i = i.stateNode, Ft && typeof Ft.onCommitFiberRoot == "function")
        try {
          Ft.onCommitFiberRoot(
            rr,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        i = ee.T, s = ae.p, ae.p = 2, ee.T = null;
        try {
          for (var m = t.onRecoverableError, C = 0; C < c.length; C++) {
            var O = c[C];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          ee.T = i, ae.p = s;
        }
      }
      if (c = Nl, m = jl, jl = null, c !== null && (Nl = null, m === null && (m = []), e !== null))
        for (O = 0; O < c.length; O++)
          i = (0, c[O])(
            m
          ), i !== void 0 && e.finished.finally(i);
      (Bn & 3) !== 0 && Du(), In(t), s = t.pendingLanes, (l & 261930) !== 0 && (s & 42) !== 0 ? t === Eu ? Br++ : (Br = 0, Eu = t) : (Br = 0, Eu = null), Ir(0);
    }
  }
  function Kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Cr(t)));
  }
  function Du() {
    return Al !== null && (Al.skipTransition(), Al = null), kf(), Gf(), qf(), Ff();
  }
  function Ff() {
    if (Je !== 5) return !1;
    var e = Rn, t = Lf;
    Lf = 0;
    var i = Wc(Bn), l = ee.T, c = ae.p;
    try {
      ae.p = 32 > i ? 32 : i, ee.T = null, i = Vf, Vf = null;
      var s = Rn, m = Bn;
      if (Je = 0, Fo = Rn = null, Bn = 0, (Ue & 6) !== 0) throw Error(a(331));
      var C = Ue;
      if (Ue |= 4, Nh(s.current), Mh(
        s,
        s.current,
        m,
        i
      ), Ue = C, Ir(0, !1), Ft && typeof Ft.onPostCommitFiberRoot == "function")
        try {
          Ft.onPostCommitFiberRoot(rr, s);
        } catch {
        }
      return !0;
    } finally {
      ae.p = c, ee.T = l, Kh(e, t);
    }
  }
  function Yh(e, t, i) {
    t = cn(i, t), t = cf(e.stateNode, t, 2), e = Xi(e, t, 2), e !== null && (ur(e, 2), In(e));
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (io === null || !io.has(l))) {
            e = cn(i, e), i = Gv(2), l = Xi(t, i, 2), l !== null && (qv(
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
      l = e.pingCache = new ER();
      var c = /* @__PURE__ */ new Set();
      l.set(t, c);
    } else
      c = l.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), l.set(t, c));
    c.has(i) || (Hf = !0, c.add(i), e = zR.bind(null, e, t, i), t.then(e, e));
  }
  function zR(e, t, i) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, qe === e && (Me & i) === i && ((et === 4 || et === 3 && (Me & 62914560) === Me && 300 > qt() - _u) && (Ue & 2) === 0 ? Pl(e, 0) : Cu |= i, Dl === Me && (Dl = 0)), In(e);
  }
  function Xh(e, t) {
    t === 0 && (t = zg()), e = Do(e, t), e !== null && (ur(e, t), In(e));
  }
  function PR(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Xh(e, i);
  }
  function UR(e, t) {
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
  var Hl = null, $l = null, Yf = !1, Au = !1, Xf = !1, lo = 0;
  function In(e) {
    e !== $l && e.next === null && ($l === null ? Hl = $l = e : $l = $l.next = e), Au = !0, Yf || (Yf = !0, LR());
  }
  function Ir(e, t) {
    if (!Xf && Au) {
      Xf = !0;
      do
        for (var i = !1, l = Hl; l !== null; ) {
          if (e !== 0) {
            var c = l.pendingLanes;
            if (c === 0) var s = 0;
            else {
              var m = l.suspendedLanes, C = l.pingedLanes;
              s = (1 << 31 - Kt(42 | e) + 1) - 1, s &= c & ~(m & ~C), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (i = !0, Wh(l, s));
          } else
            s = Me, s = Ca(
              l,
              l === qe ? s : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (s & 3) === 0 || ar(l, s) || (i = !0, Wh(l, s));
          l = l.next;
        }
      while (i);
      Xf = !1;
    }
  }
  function $R() {
    Qh();
  }
  function Qh() {
    Au = Yf = !1;
    var e = 0;
    lo !== 0 && QR() && (e = lo);
    for (var t = qt(), i = null, l = Hl; l !== null; ) {
      var c = l.next, s = Zh(l, t);
      s === 0 ? (l.next = null, i === null ? Hl = c : i.next = c, c === null && ($l = i)) : (i = l, (e !== 0 || (s & 3) !== 0) && (Au = !0)), l = c;
    }
    Je !== 0 && Je !== 5 || Ir(e), lo !== 0 && (lo = 0);
  }
  function Zh(e, t) {
    for (var i = e.suspendedLanes, l = e.pingedLanes, c = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - Kt(s), C = 1 << m, O = c[m];
      O === -1 ? ((C & i) === 0 || (C & l) !== 0) && (c[m] = n_(C, t)) : O <= t && (e.expiredLanes |= C), s &= ~C;
    }
    if (t = qe, i = Me, i = Ca(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, i === 0 || e === t && (Le === 2 || Le === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Qc(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || ar(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (l !== null && Qc(l), Wc(i)) {
        case 2:
        case 8:
          i = Ag;
          break;
        case 32:
          i = ya;
          break;
        case 268435456:
          i = Ng;
          break;
        default:
          i = ya;
      }
      return l = Jh.bind(null, e), i = Xc(i, l), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return l !== null && l !== null && Qc(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Jh(e, t) {
    if (Je !== 0 && Je !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (Du() && e.callbackNode !== i)
      return null;
    var l = Me;
    return l = Ca(
      e,
      e === qe ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Hh(e, l, t), Zh(e, qt()), e.callbackNode != null && e.callbackNode === i ? Jh.bind(null, e) : null);
  }
  function Wh(e, t) {
    if (Du()) return null;
    Hh(e, t, !0);
  }
  function LR() {
    JR(function() {
      (Ue & 6) !== 0 ? Xc(
        Dg,
        $R
      ) : Qh();
    });
  }
  function Qf() {
    if (lo === 0) {
      var e = Uo;
      e === 0 && (e = xa, xa <<= 1, (xa & 261888) === 0 && (xa = 256)), lo = e;
    }
    return lo;
  }
  function ey(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ta(e);
  }
  function VR(e, t, i, l, c) {
    if (t === "submit" && i && i.stateNode === c) {
      var s = ey(
        (c[zt] || null).action
      ), m = l.submitter;
      m && (t = (t = m[zt] || null) ? ey(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var C = new Aa(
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
                if (lo !== 0) {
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
  for (var Zf = 0; Zf < Ss.length; Zf++) {
    var Jf = Ss[Zf], BR = Jf.toLowerCase(), IR = Jf[0].toUpperCase() + Jf.slice(1);
    bn(
      BR,
      "on" + IR
    );
  }
  bn(Em, "onAnimationEnd"), bn(Tm, "onAnimationIteration"), bn(Om, "onAnimationStart"), bn("dblclick", "onDoubleClick"), bn("focusin", "onFocus"), bn("focusout", "onBlur"), bn(Z_, "onTransitionRun"), bn(J_, "onTransitionStart"), bn(W_, "onTransitionCancel"), bn(Mm, "onTransitionEnd"), rl("onMouseEnter", ["mouseout", "mouseover"]), rl("onMouseLeave", ["mouseout", "mouseover"]), rl("onPointerEnter", ["pointerout", "pointerover"]), rl("onPointerLeave", ["pointerout", "pointerover"]), To(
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
  ), kR = new Set(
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
            } catch (G) {
              za(G);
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
            } catch (G) {
              za(G);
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
  var Nu = "_reactListening" + Math.random().toString(36).slice(2);
  function ed(e) {
    if (!e[Nu]) {
      e[Nu] = !0, kg.forEach(function(i) {
        i !== "selectionchange" && (kR.has(i) || Wf(i, !1, e), Wf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Nu] || (t[Nu] = !0, Wf("selectionchange", !1, t));
    }
  }
  function ny(e, t, i, l) {
    switch (qy(t)) {
      case 2:
        var c = P1;
        break;
      case 8:
        c = U1;
        break;
      default:
        c = bd;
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
      var L = s, G = ls(i), Q = [];
      e: {
        var P = Dm.get(e);
        if (P !== void 0) {
          var k = Aa, le = e;
          switch (e) {
            case "keypress":
              if (Ma(i) === 0) break e;
            case "keydown":
            case "keyup":
              k = T_;
              break;
            case "focusin":
              le = "focus", k = fs;
              break;
            case "focusout":
              le = "blur", k = fs;
              break;
            case "beforeblur":
            case "afterblur":
              k = fs;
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
              k = lm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k = m_;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = N_;
              break;
            case Em:
            case Tm:
            case Om:
              k = y_;
              break;
            case Mm:
              k = z_;
              break;
            case "scroll":
            case "scrollend":
              k = p_;
              break;
            case "wheel":
              k = U_;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = b_;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k = am;
              break;
            case "submit":
              k = D_;
              break;
            case "toggle":
            case "beforetoggle":
              k = $_;
          }
          var de = (t & 4) !== 0, _e = !de && (e === "scroll" || e === "scrollend"), $ = de ? P !== null ? P + "Capture" : null : P;
          de = [];
          for (var M = L, I; M !== null; ) {
            var X = M;
            if (I = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || I === null || $ === null || (X = fr(M, $), X != null && de.push(
              Gr(M, X, I)
            )), _e) break;
            M = M.return;
          }
          0 < de.length && (P = new k(
            P,
            le,
            null,
            i,
            G
          ), Q.push({ event: P, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (k = e === "mouseover" || e === "pointerover", P = e === "mouseout" || e === "pointerout", k && i !== os && (le = i.relatedTarget || i.fromElement) && (Eo(le) || le[il]))
            break e;
          (P || k) && (le = G.window === G ? G : (k = G.ownerDocument) ? k.defaultView || k.parentWindow : window, P ? (k = i.relatedTarget || i.toElement, P = L, k = k ? Eo(k) : null, k !== null && (_e = f(k), de = k.tag, k !== _e || de !== 5 && de !== 27 && de !== 6) && (k = null)) : (P = null, k = L), P !== k && (de = lm, X = "onMouseLeave", $ = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (de = am, X = "onPointerLeave", $ = "onPointerEnter", M = "pointer"), _e = P == null ? le : sr(P), I = k == null ? le : sr(k), le = new de(
            X,
            M + "leave",
            P,
            i,
            G
          ), le.target = _e, le.relatedTarget = I, X = null, Eo(G) === L && (de = new de(
            $,
            M + "enter",
            k,
            i,
            G
          ), de.target = I, de.relatedTarget = _e, X = de), _e = X, de = P && k ? B(
            P,
            k,
            GR
          ) : null, P !== null && iy(
            Q,
            le,
            P,
            de,
            !1
          ), k !== null && _e !== null && iy(
            Q,
            _e,
            k,
            de,
            !0
          )));
        }
        e: {
          if (P = L ? sr(L) : window, k = P.nodeName && P.nodeName.toLowerCase(), k === "select" || k === "input" && P.type === "file")
            var fe = mm;
          else if (pm(P))
            if (vm)
              fe = Y_;
            else {
              fe = F_;
              var De = q_;
            }
          else
            k = P.nodeName, !k || k.toLowerCase() !== "input" || P.type !== "checkbox" && P.type !== "radio" ? L && is(L.elementType) && (fe = mm) : fe = K_;
          if (fe && (fe = fe(e, L))) {
            gm(
              Q,
              fe,
              i,
              G
            );
            break e;
          }
          De && De(e, P, L);
        }
        switch (De = L ? sr(L) : window, e) {
          case "focusin":
            (pm(De) || De.contentEditable === "true") && (dl = De, ys = L, xr = null);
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
            xs = !1, Rm(Q, i, G);
            break;
          case "selectionchange":
            if (Q_) break;
          case "keydown":
          case "keyup":
            Rm(Q, i, G);
        }
        var pe;
        if (ps)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          fl ? fm(e, i) && (me = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (me = "onCompositionStart");
        me && (um && i.locale !== "ko" && (fl || me !== "onCompositionStart" ? me === "onCompositionEnd" && fl && (pe = im()) : (Vi = G, us = "value" in Vi ? Vi.value : Vi.textContent, fl = !0)), De = ju(L, me), 0 < De.length && (me = new rm(
          me,
          e,
          null,
          i,
          G
        ), Q.push({ event: me, listeners: De }), pe ? me.data = pe : (pe = dm(i), pe !== null && (me.data = pe)))), (pe = V_ ? B_(e, i) : I_(e, i)) && (me = ju(L, "onBeforeInput"), 0 < me.length && (De = new rm(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          G
        ), Q.push({
          event: De,
          listeners: me
        }), De.data = pe)), VR(
          Q,
          e,
          L,
          i,
          G
        );
      }
      ty(Q, t);
    });
  }
  function Gr(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function ju(e, t) {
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
  function GR(e) {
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
  var qR = /\r\n?/g, FR = /\u0000|\uFFFD/g;
  function oy(e) {
    return (typeof e == "string" ? e : "" + e).replace(qR, `
`).replace(FR, "");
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
        Ea(e, "class", l);
        break;
      case "tabIndex":
        Ea(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ea(e, i, l);
        break;
      case "style":
        em(e, l, s);
        return;
      case "data":
        if (t !== "object") {
          Ea(e, "data", l);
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
        l = Ta(l), e.setAttribute(i, l);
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
        l = Ta(l), e.setAttribute(i, l);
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
        i = Ta(l), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), wa(e, "popover", l);
        break;
      case "xlinkActuate":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ui(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ui(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ui(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ui(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        wa(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = f_.get(i) || i, wa(e, i, l);
        else return;
    }
    Pe = !0;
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
            Pe = !0, i in e ? e[i] = l : l === !0 ? e.setAttribute(i, "") : wa(e, i, l);
          }
        return;
    }
    Pe = !0;
  }
  function Rt(e, t, i) {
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
            var G = i[l];
            if (G != null)
              switch (l) {
                case "name":
                  c = G;
                  break;
                case "type":
                  m = G;
                  break;
                case "checked":
                  O = G;
                  break;
                case "defaultChecked":
                  L = G;
                  break;
                case "value":
                  s = G;
                  break;
                case "defaultValue":
                  C = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(a(137, t));
                  break;
                default:
                  Be(e, t, l, G, i, null);
              }
          }
        Qg(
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
          for (G in i)
            i.hasOwnProperty(G) && (l = i[G], l !== void 0 && nd(
              e,
              t,
              G,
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
  var KR = {};
  function YR(e, t, i, l) {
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
        var c = null, s = null, m = null, C = null, O = null, L = null, G = null;
        for (k in i) {
          var Q = i[k];
          if (i.hasOwnProperty(k) && Q != null)
            switch (k) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = Q;
              default:
                l.hasOwnProperty(k) || Be(e, t, k, null, l, Q);
            }
        }
        for (var P in l) {
          var k = l[P];
          if (Q = i[P], l.hasOwnProperty(P) && (k != null || Q != null))
            switch (P) {
              case "type":
                k !== Q && (Pe = !0), s = k;
                break;
              case "name":
                k !== Q && (Pe = !0), c = k;
                break;
              case "checked":
                k !== Q && (Pe = !0), L = k;
                break;
              case "defaultChecked":
                k !== Q && (Pe = !0), G = k;
                break;
              case "value":
                k !== Q && (Pe = !0), m = k;
                break;
              case "defaultValue":
                k !== Q && (Pe = !0), C = k;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(a(137, t));
                break;
              default:
                k !== Q && Be(
                  e,
                  t,
                  P,
                  k,
                  l,
                  Q
                );
            }
        }
        ts(
          e,
          m,
          C,
          O,
          L,
          G,
          s,
          c
        );
        return;
      case "select":
        k = m = C = P = null;
        for (s in i)
          if (O = i[s], i.hasOwnProperty(s) && O != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                k = O;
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
                s !== O && (Pe = !0), P = s;
                break;
              case "defaultValue":
                s !== O && (Pe = !0), C = s;
                break;
              case "multiple":
                s !== O && (Pe = !0), m = s;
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
        t = C, i = m, l = k, P != null ? al(e, !!i, P, !1) : !!l != !!i && (t != null ? al(e, !!i, t, !0) : al(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        k = P = null;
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
                c !== s && (Pe = !0), P = c;
                break;
              case "defaultValue":
                c !== s && (Pe = !0), k = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(a(91));
                break;
              default:
                c !== s && Be(e, t, m, c, l, s);
            }
        Zg(e, P, k);
        return;
      case "option":
        for (var le in i)
          if (P = i[le], i.hasOwnProperty(le) && P != null && !l.hasOwnProperty(le))
            switch (le) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  le,
                  null,
                  l,
                  P
                );
            }
        for (O in l)
          if (P = l[O], k = i[O], l.hasOwnProperty(O) && P !== k && (P != null || k != null))
            switch (O) {
              case "selected":
                P !== k && (Pe = !0), e.selected = P && typeof P != "function" && typeof P != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  O,
                  P,
                  l,
                  k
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
        for (var de in i)
          P = i[de], i.hasOwnProperty(de) && P != null && !l.hasOwnProperty(de) && Be(e, t, de, null, l, P);
        for (L in l)
          if (P = l[L], k = i[L], l.hasOwnProperty(L) && P !== k && (P != null || k != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(a(137, t));
                break;
              default:
                Be(
                  e,
                  t,
                  L,
                  P,
                  l,
                  k
                );
            }
        return;
      default:
        if (is(t)) {
          for (var _e in i)
            P = i[_e], i.hasOwnProperty(_e) && P !== void 0 && !l.hasOwnProperty(_e) && nd(
              e,
              t,
              _e,
              void 0,
              l,
              P
            );
          for (G in l)
            P = l[G], k = i[G], !l.hasOwnProperty(G) || P === k || P === void 0 && k === void 0 || nd(
              e,
              t,
              G,
              P,
              l,
              k
            );
          return;
        }
    }
    for (var $ in i)
      P = i[$], i.hasOwnProperty($) && P != null && !l.hasOwnProperty($) && Be(e, t, $, null, l, P);
    for (Q in l)
      P = l[Q], k = i[Q], !l.hasOwnProperty(Q) || P === k || P == null && k == null || Be(e, t, Q, P, l, k);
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
  function XR() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), l = 0; l < i.length; l++) {
        var c = i[l], s = c.transferSize, m = c.initiatorType, C = c.duration;
        if (s && C && ry(m)) {
          for (m = 0, C = c.responseEnd, l += 1; l < i.length; l++) {
            var O = i[l], L = O.startTime;
            if (L > C) break;
            var G = O.transferSize, Q = O.initiatorType;
            G && ry(Q) && (O = O.responseEnd, m += G * (O < C ? 1 : (C - L) / (O - L)));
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
    ).createElement(e), i[xt] = l, i[zt] = t, Rt(i, e, t), gt(i), i;
  }
  function ld(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rd = null;
  function QR() {
    var e = window.event;
    return e && e.type === "popstate" ? e === rd ? !1 : (rd = e, !0) : (rd = null, !1);
  }
  var ad = typeof setTimeout == "function" ? setTimeout : void 0, ZR = typeof clearTimeout == "function" ? clearTimeout : void 0, sy = typeof Promise == "function" ? Promise : void 0, fy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ad, JR = typeof queueMicrotask == "function" ? queueMicrotask : typeof sy < "u" ? function(e) {
    return sy.resolve(null).then(e).catch(WR);
  } : ad;
  function WR(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ro(e) {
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
  function e1(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function ud(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return e1(t, i, e);
  }
  function t1(e) {
    return e.documentElement.clientHeight;
  }
  function n1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function i1(e, t, i, l, c, s, m, C, O) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = L.startViewTransition({
        update: function() {
          var P = L.defaultView, k = P.navigation && P.navigation.transition, le = L.fonts.status;
          l();
          var de = [];
          if (le === "loaded" && (t1(L), L.fonts.status === "loading" && de.push(L.fonts.ready)), le = de.length, e !== null)
            for (var _e = e.suspenseyImages, $ = 0, M = 0; M < _e.length; M++) {
              var I = _e[M];
              if (!I.complete) {
                var X = I.getBoundingClientRect();
                if (0 < X.bottom && 0 < X.right && X.top < P.innerHeight && X.left < P.innerWidth) {
                  if ($ += Uy(I), $ > Uu) {
                    de.length = le;
                    break;
                  }
                  I = new Promise(
                    n1.bind(I)
                  ), de.push(I);
                }
              }
            }
          if (0 < de.length)
            return P = Promise.race([
              Promise.all(de),
              new Promise(function(fe) {
                return setTimeout(fe, 500);
              })
            ]).then(c, c), (k ? Promise.allSettled([k.finished, P]) : P).then(s, s);
          if (c(), k)
            return k.finished.then(
              s,
              s
            );
          s();
        },
        types: i
      });
      L.__reactViewTransition = G;
      var Q = [];
      return G.ready.then(
        function() {
          for (var P = L.documentElement.getAnimations({
            subtree: !0
          }), k = 0; k < P.length; k++) {
            var le = P[k], de = le.effect, _e = de.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              Q.push(le), le = de.getKeyframes();
              for (var $ = _e = void 0, M = !0, I = 0; I < le.length; I++) {
                var X = le[I], fe = X.width;
                if (_e === void 0) _e = fe;
                else if (_e !== fe) {
                  M = !1;
                  break;
                }
                if (fe = X.height, $ === void 0) $ = fe;
                else if ($ !== fe) {
                  M = !1;
                  break;
                }
                delete X.width, delete X.height, X.transform === "none" && delete X.transform;
              }
              M && _e !== void 0 && $ !== void 0 && (de.setKeyframes(le), M = getComputedStyle(
                de.target,
                de.pseudoElement
              ), M.width !== _e || M.height !== $) && (M = le[0], M.width = _e, M.height = $, M = le[le.length - 1], M.width = _e, M.height = $, de.setKeyframes(le));
            }
          }
          m();
        },
        function(P) {
          L.__reactViewTransition === G && (L.__reactViewTransition = null);
          try {
            if (typeof P == "object" && P !== null)
              switch (P.name) {
                case "InvalidStateError":
                  (P.message === "View transition was skipped because document visibility state is hidden." || P.message === "Skipping view transition because document visibility state has become hidden." || P.message === "Skipping view transition because viewport size changed." || P.message === "Transition was aborted because of invalid state") && (P = null);
              }
            P !== null && O(P);
          } finally {
            l(), c(), m();
          }
        }
      ), G.finished.finally(function() {
        for (var P = 0; P < Q.length; P++)
          Q[P].cancel();
        L.__reactViewTransition === G && (L.__reactViewTransition = null), C();
      }), G;
    } catch {
      return l(), c(), m(), null;
    }
  }
  function Ko(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ko.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : H({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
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
  function tn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  tn.prototype.addEventListener = function(e, t, i) {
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
        ), l.addEventListener("abort", c, { once: !0 }), c = l.removeEventListener.bind(l, "abort", c)), l = Ll(i), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: i,
          attachedListener: C,
          cleanup: c
        }), h(
          this._fragmentFiber.child,
          !1,
          o1,
          e,
          C,
          l
        );
      }
      this._eventListeners = s;
    }
  };
  function o1(e, t, i, l) {
    return E(e).addEventListener(
      t,
      i,
      l
    ), !1;
  }
  tn.prototype.removeEventListener = function(e, t, i) {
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
      c = Ll(c.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        l1,
        e,
        i,
        c
      ), l.splice(t, 1), s !== null && s();
    }
  };
  function l1(e, t, i, l) {
    return E(e).removeEventListener(
      t,
      i,
      l
    ), !1;
  }
  function Ll(e) {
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
  tn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = E(t);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (i)
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          l.addEventListener(
            s.type,
            s.attachedListener,
            Ll(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), i)
        for (c = 0; c < i.length; c++)
          s = i[c], l.removeEventListener(
            s.type,
            s.attachedListener,
            Ll(s.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, tn.prototype.focus = function(e) {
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
    return e.tag === 6 ? !1 : (e = E(e), h1(e, t));
  }
  tn.prototype.focusLast = function(e) {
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
  tn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = E(e), e = qr(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      r1,
      e,
      void 0,
      void 0
    ));
  };
  function r1(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  tn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      a1,
      e,
      void 0,
      void 0
    );
  };
  function a1(e, t) {
    return e.tag === 6 || (e = E(e), t.observe(e)), !1;
  }
  tn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        u1,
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
  function u1(e, t) {
    return e.tag === 6 || (e = E(e), t.unobserve(e)), !1;
  }
  var wn = [], sd = !1;
  function c1(e, t, i) {
    wn.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), sd || (sd = !0, y1(function() {
      sd = !1;
      var l = wn;
      wn = [];
      for (var c = 0; c < l.length; c++) {
        var s = l[c];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  tn.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      s1,
      e,
      void 0,
      void 0
    ), e;
  };
  function s1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = E(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  tn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : E(t).getRootNode(e);
  }, tn.prototype.compareDocumentPosition = function(e) {
    var t = b(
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
    var l = E(t);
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
      return i === e ? c = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = w(t)[1], i === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = E(i).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = E(i[0]), c = E(i[i.length - 1]);
    var s = _(this._fragmentFiber) ? t.parentElement : l;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), C = c.compareDocumentPosition(e), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = l && s && m & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || s && c === e || O || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !s && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || f1(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function f1(e, t, i, l, c) {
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
        for (s = t, t = b(t); s !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === i) && (t = B(
      i,
      s,
      N
    ), t === null ? t = !1 : (h(
      t,
      !0,
      j,
      s,
      i
    ), s = T, T = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === l) && (t = B(
      l,
      s,
      N
    ), t === null ? t = !1 : (h(
      t,
      !0,
      U,
      s,
      l
    ), s = T, A = T = null, t = s !== null)), t) : !1;
  }
  function by(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  tn.prototype.scrollIntoView = function(e) {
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
      if (l = i ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = E(l), by(e, i);
        return;
      }
      if (l = E(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          i = "host" in l ? l.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = i ? t.length - 1 : 0; l !== (i ? -1 : t.length); ) {
      var c = t[l];
      c.tag === 6 ? (c = E(c), by(c, i)) : E(c).scrollIntoView(e), l += i ? -1 : 1;
    }
  };
  function d1(e, t) {
    return e = E(e), Sy(e, t), !1;
  }
  function Sy(e, t) {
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
          Ll(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      for (var m = 0, C = 0; C < wn.length; C++) {
        var O = wn[C];
        (O.fragmentInstance !== t || O.observer !== s || O.instance !== e) && (wn[m++] = O);
      }
      wn.length = m, s.observe(e);
    }), Sy(e, t));
  }
  function p1(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var l = 0; l < i.length; l++) {
        var c = i[l];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          Ll(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      typeof s.rootMargin == "string" ? c1(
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
          fd(i), Ra(i);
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
  function g1(e, t, i, l) {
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
      if (e = gn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function m1(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function _y(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function dd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function v1(e, t) {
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
  function gn(e) {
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
            return gn(e.nextSibling);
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
  function h1(e, t) {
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
  function y1(e) {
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
      i.hasOwnProperty(l) && c != null && Be(e, t, l, null, KR, c);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Nn && (e.onclick = null), Ra(e);
  }
  function md(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ra(e);
  }
  var mn = /* @__PURE__ */ new Map(), Oy = /* @__PURE__ */ new Set();
  function Fr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Si = ae.d;
  ae.d = {
    f: x1,
    r: b1,
    D: S1,
    C: C1,
    L: _1,
    m: R1,
    X: E1,
    S: w1,
    M: T1
  };
  function x1() {
    var e = Si.f(), t = Tu();
    return e || t;
  }
  function b1(e) {
    var t = ol(e);
    t !== null && t.tag === 5 && t.type === "form" ? Dv(t) : Si.r(e);
  }
  var Vl = typeof document > "u" ? null : document;
  function My(e, t, i) {
    var l = Vl;
    if (l && typeof t == "string" && t) {
      var c = an(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof i == "string" && (c += '[crossorigin="' + i + '"]'), Oy.has(c) || (Oy.add(c), e = { rel: e, crossOrigin: i, href: t }, l.querySelector(c) === null && (t = l.createElement("link"), Rt(t, "link", e), gt(t), l.head.appendChild(t)));
    }
  }
  function S1(e) {
    Si.D(e), My("dns-prefetch", e, null);
  }
  function C1(e, t) {
    Si.C(e, t), My("preconnect", e, t);
  }
  function _1(e, t, i) {
    Si.L(e, t, i);
    var l = Vl;
    if (l && e && t) {
      var c = 'link[rel="preload"][as="' + an(t) + '"]';
      t === "image" && i && i.imageSrcSet ? (c += '[imagesrcset="' + an(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (c += '[imagesizes="' + an(
        i.imageSizes
      ) + '"]')) : c += '[href="' + an(e) + '"]';
      var s = c;
      switch (t) {
        case "style":
          s = Bl(e);
          break;
        case "script":
          s = Il(e);
      }
      if (!(mn.has(s) || (e = H(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), mn.set(s, e), l.querySelector(c) !== null || t === "style" && l.querySelector(Kr(s)) || t === "script" && l.querySelector(Yr(s))))) {
        var m = l.createElement("link");
        Rt(m, "link", e), t === "style" && (m[_a] = !0, m.onload = m.onerror = function() {
          Ig(m);
        }), gt(m), l.head.appendChild(m);
      }
    }
  }
  function R1(e, t) {
    Si.m(e, t);
    var i = Vl;
    if (i && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + an(l) + '"][href="' + an(e) + '"]', s = c;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Il(e);
      }
      if (!mn.has(s) && (e = H({ rel: "modulepreload", href: e }, t), mn.set(s, e), i.querySelector(c) === null)) {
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
        l = i.createElement("link"), Rt(l, "link", e), gt(l), i.head.appendChild(l);
      }
    }
  }
  function w1(e, t, i) {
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
          e = H(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = mn.get(s)) && vd(e, i);
          var O = m = l.createElement("link");
          gt(O), Rt(O, "link", e), O._p = new Promise(function(L, G) {
            O.onload = L, O.onerror = G;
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
  function E1(e, t) {
    Si.X(e, t);
    var i = Vl;
    if (i && e) {
      var l = ll(i).hoistableScripts, c = Il(e), s = l.get(c);
      s || (s = i.querySelector(Yr(c)), s || (e = H({ src: e, async: !0 }, t), (t = mn.get(c)) && hd(e, t), s = i.createElement("script"), gt(s), Rt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(c, s));
    }
  }
  function T1(e, t) {
    Si.M(e, t);
    var i = Vl;
    if (i && e) {
      var l = ll(i).hoistableScripts, c = Il(e), s = l.get(c);
      s || (s = i.querySelector(Yr(c)), s || (e = H({ src: e, async: !0, type: "module" }, t), (t = mn.get(c)) && hd(e, t), s = i.createElement("script"), gt(s), Rt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, l.set(c, s));
    }
  }
  function Dy(e, t, i, l) {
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
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = mn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, mn.set(e, s)), O1(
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
    return 'href="' + an(e) + '"';
  }
  function Kr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ay(e) {
    return H({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function O1(e, t, i, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[_a] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[_a] = !0, t.onload = t.onerror = Ig.bind(null, t), Rt(t, "link", i), gt(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Il(e) {
    return '[src="' + an(e) + '"]';
  }
  function Yr(e) {
    return "script[async]" + e;
  }
  function Ny(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + an(i.href) + '"]'
          );
          if (l)
            return t.instance = l, gt(l), l;
          var c = H({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), gt(l), Rt(l, "style", c), zu(l, i.precedence, e), t.instance = l;
        case "stylesheet":
          c = Bl(i.href);
          var s = e.querySelector(
            Kr(c)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, gt(s), s;
          l = Ay(i), (c = mn.get(c)) && vd(l, c), s = (e.ownerDocument || e).createElement("link"), gt(s);
          var m = s;
          return m._p = new Promise(function(C, O) {
            m.onload = C, m.onerror = O;
          }), Rt(s, "link", l), t.state.loading |= 4, zu(s, i.precedence, e), t.instance = s;
        case "script":
          return s = Il(i.src), (c = e.querySelector(
            Yr(s)
          )) ? (t.instance = c, gt(c), c) : (l = i, (c = mn.get(s)) && (l = H({}, i), hd(l, c)), e = e.ownerDocument || e, c = e.createElement("script"), gt(c), Rt(c, "link", l), e.head.appendChild(c), t.instance = c);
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
  var Pu = null;
  function jy(e, t, i) {
    if (Pu === null) {
      var l = /* @__PURE__ */ new Map(), c = Pu = /* @__PURE__ */ new Map();
      c.set(i, l);
    } else
      c = Pu, l = c.get(i), l || (l = /* @__PURE__ */ new Map(), c.set(i, l));
    if (l.has(e)) return l;
    for (l.set(e, null), i = i.getElementsByTagName(e), c = 0; c < i.length; c++) {
      var s = i[c];
      if (!(s[cr] || s[xt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function M1(e, t, i) {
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
  function zy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Py(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Uy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Hy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Uy(t), e.suspenseyImages.push(t)), e = N1.bind(e), t.decode().then(e, e));
  }
  function D1(e, t, i, l) {
    if (i.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var c = Bl(l.href), s = t.querySelector(
          Kr(c)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Xr.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = s, gt(s);
          return;
        }
        s = t.ownerDocument || t, l = Ay(l), (c = mn.get(c)) && vd(l, c), s = s.createElement("link"), gt(s);
        var m = s;
        m._p = new Promise(function(C, O) {
          m.onload = C, m.onerror = O;
        }), Rt(s, "link", l), i.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = Xr.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var Uu = 0;
  function A1(e, t) {
    return e.stylesheets && e.count === 0 && $u(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var l = setTimeout(function() {
        if (e.stylesheets && $u(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Uu === 0 && (Uu = 62500 * XR());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $u(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Uu ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(c);
      };
    } : null;
  }
  function $y(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) $u(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Xr() {
    this.count--, $y(this);
  }
  function N1() {
    this.imgCount--, $y(this);
  }
  var Hu = null;
  function $u(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Hu = /* @__PURE__ */ new Map(), t.forEach(j1, e), Hu = null, Xr.call(e));
  }
  function j1(e, t) {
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
    $$typeof: F,
    Provider: null,
    Consumer: null,
    _currentValue: ve,
    _currentValue2: ve,
    _threadCount: 0
  };
  function z1(e, t, i, l, c, s, m, C, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Zc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Zc(0), this.hiddenUpdates = Zc(null), this.identifierPrefix = l, this.onUncaughtError = c, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ly(e, t, i, l, c, s, m, C, O, L, G, Q) {
    return e = new z1(
      e,
      t,
      i,
      m,
      O,
      L,
      G,
      Q,
      C
    ), t = 1, s === !0 && (t |= 24), s = Pt(3, null, null, t), e.current = s, s.stateNode = e, t = Ns(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: l,
      isDehydrated: i,
      cache: t
    }, Us(s), e;
  }
  function Vy(e) {
    return e ? (e = ml, e) : ml;
  }
  function By(e, t, i, l, c, s) {
    c = Vy(c), l.context === null ? l.context = c : l.pendingContext = c, l = Yi(t), l.payload = { element: i }, s = s === void 0 ? null : s, s !== null && (l.callback = s), i = Xi(e, l, t), i !== null && (Lt(i, e, t), Er(i, e, t));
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
      var t = Do(e, 67108864);
      t !== null && Lt(t, e, 67108864), xd(e, 67108864);
    }
  }
  function Gy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = en();
      t = Jc(t);
      var i = Do(e, t);
      i !== null && Lt(i, e, t), xd(e, t);
    }
  }
  var Gl = !0;
  function P1(e, t, i, l) {
    var c = ee.T;
    ee.T = null;
    var s = ae.p;
    try {
      ae.p = 2, bd(e, t, i, l);
    } finally {
      ae.p = s, ee.T = c;
    }
  }
  function U1(e, t, i, l) {
    var c = ee.T;
    ee.T = null;
    var s = ae.p;
    try {
      ae.p = 8, bd(e, t, i, l);
    } finally {
      ae.p = s, ee.T = c;
    }
  }
  function bd(e, t, i, l) {
    if (Gl) {
      var c = Sd(l);
      if (c === null)
        td(
          e,
          t,
          l,
          Lu,
          i
        ), Fy(e, l);
      else if ($1(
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
                      var O = 1 << 31 - Kt(m);
                      C.entanglements[1] |= O, m &= ~O;
                    }
                    In(s), (Ue & 6) === 0 && (Ru = qt() + 500, Ir(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Do(s, 2), C !== null && Lt(C, s, 2), Tu(), xd(s, 2);
            }
          if (s = Sd(l), s === null && td(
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
  function Sd(e) {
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
        switch (XC()) {
          case Dg:
            return 2;
          case Ag:
            return 8;
          case ya:
          case QC:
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
  var _d = !1, ao = null, uo = null, co = null, Qr = /* @__PURE__ */ new Map(), Zr = /* @__PURE__ */ new Map(), so = [], H1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ao = null;
        break;
      case "dragenter":
      case "dragleave":
        uo = null;
        break;
      case "mouseover":
      case "mouseout":
        co = null;
        break;
      case "pointerover":
      case "pointerout":
        Qr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Zr.delete(t.pointerId);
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
  function $1(e, t, i, l, c) {
    switch (t) {
      case "focusin":
        return ao = Jr(
          ao,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "dragenter":
        return uo = Jr(
          uo,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "mouseover":
        return co = Jr(
          co,
          e,
          t,
          i,
          l,
          c
        ), !0;
      case "pointerover":
        var s = c.pointerId;
        return Qr.set(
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
      case "gotpointercapture":
        return s = c.pointerId, Zr.set(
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
            e.blockedOn = t, Lg(e.priority, function() {
              Gy(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(i), t !== null) {
            e.blockedOn = t, Lg(e.priority, function() {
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
  function Vu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = Sd(e.nativeEvent);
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
    Vu(e) && i.delete(t);
  }
  function L1() {
    _d = !1, ao !== null && Vu(ao) && (ao = null), uo !== null && Vu(uo) && (uo = null), co !== null && Vu(co) && (co = null), Qr.forEach(Yy), Zr.forEach(Yy);
  }
  function Bu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, _d || (_d = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      L1
    )));
  }
  var Iu = null;
  function Xy(e) {
    Iu !== e && (Iu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Iu === e && (Iu = null);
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
      return Bu(O, e);
    }
    ao !== null && Bu(ao, e), uo !== null && Bu(uo, e), co !== null && Bu(co, e), Qr.forEach(t), Zr.forEach(t);
    for (var i = 0; i < so.length; i++) {
      var l = so[i];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < so.length && (i = so[0], i.blockedOn === null); )
      Ky(i), i.blockedOn === null && so.shift();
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
  function Qy() {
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
  ku.prototype.render = Rd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var i = t.current, l = en();
    By(i, l, e, t, null, null);
  }, ku.prototype.unmount = Rd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      By(e.current, 2, null, e, null, null), Tu(), t[il] = null;
    }
  };
  function ku(e) {
    this._internalRoot = e;
  }
  ku.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = $g();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < so.length && t !== 0 && t < so[i].priority; i++) ;
      so.splice(i, 0, e), i === 0 && Ky(e);
    }
  };
  var Zy = o.version;
  if (Zy !== "19.3.1")
    throw Error(
      a(
        527,
        Zy,
        "19.3.1"
      )
    );
  ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = x(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var V1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ee,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gu.isDisabled && Gu.supportsFiber)
      try {
        rr = Gu.inject(
          V1
        ), Ft = Gu;
      } catch {
      }
  }
  return ea.createRoot = function(e, t) {
    if (!u(e)) throw Error(a(299));
    var i = !1, l = "", c = Vv, s = Bv, m = Iv;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Ly(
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
      Qy
    ), e[il] = t.current, ed(e), new Rd(t);
  }, ea.hydrateRoot = function(e, t, i) {
    if (!u(e)) throw Error(a(299));
    var l = !1, c = "", s = Vv, m = Bv, C = Iv, O = null;
    return i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onUncaughtError !== void 0 && (s = i.onUncaughtError), i.onCaughtError !== void 0 && (m = i.onCaughtError), i.onRecoverableError !== void 0 && (C = i.onRecoverableError), i.formState !== void 0 && (O = i.formState)), t = Ly(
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
      Qy
    ), t.context = Vy(null), i = t.current, l = en(), l = Jc(l), c = Yi(l), c.callback = null, Xi(i, c, l), i = l, t.current.lanes = i, ur(t, i), In(t), e[il] = t.current, ed(e), new ku(t);
  }, ea.version = "19.3.1", ea;
}
var s0;
function Q1() {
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
  return n(), Td.exports = X1(), Td.exports;
}
var Z1 = Q1();
const J1 = "praxis-llm-gateway", Gn = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage"
};
function W1(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Model host contract is invalid");
}
class On extends Error {
  constructor(o, r) {
    super(r), this.status = o, this.code = r, this.name = "ApiFailure";
  }
}
const Mn = "/api/model-management/v1", ew = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, tw = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, f0 = /^[A-Za-z0-9_-]{1,1024}$/, nw = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, iw = /* @__PURE__ */ new Set([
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
]), ow = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages", "google_generate_content"]), lw = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function px(n, o, r, a = 20) {
  return Sc(n, `${Mn}/catalog`, o, dw, r, a);
}
function gx(n, o, r, a = 20) {
  return Sc(n, `${Mn}/connections`, o, vx, r, a);
}
function mx(n, o, r, a = 20) {
  return Sc(n, `${Mn}/pricing-revisions`, o, hx, r, a);
}
function Hp(n, o, r, a = 20) {
  return Sc(n, `${Mn}/routes`, o, yx, r, a);
}
async function d0(n, o, r) {
  const a = await nr(n, `${Mn}/connections`, {
    connection_key: o.connectionKey,
    connection_revision: o.connectionRevision,
    provider: o.provider,
    upstream: o.upstream,
    credential_secret_id: o.credentialSecretId,
    credential_grant_id: o.credentialGrantId,
    credential_purpose: o.credentialPurpose,
    auth_scheme: o.authScheme,
    ...o.authHeaderName ? { auth_header_name: o.authHeaderName } : {}
  }, void 0, r), u = vx(a.body);
  return u.revision !== a.revision && yt(), u;
}
async function rw(n, o, r) {
  ua(o.connectionKey), ua(o.connectionRevision);
  const a = await nr(
    n,
    `${Mn}/connections/${encodeURIComponent(o.connectionKey)}/revisions/${encodeURIComponent(o.connectionRevision)}/revoke`,
    void 0,
    o.revision,
    r
  );
  Lp(a, "revoked");
}
async function aw(n, o, r) {
  const a = await nr(n, `${Mn}/pricing-revisions`, mw(o), void 0, r), u = hx(a.body);
  return u.revision !== a.revision && yt(), u;
}
async function uw(n, o, r) {
  yw(o.pricingRevision);
  const a = await nr(n, `${Mn}/pricing-revisions/${encodeURIComponent(o.pricingRevision)}/retire`, void 0, o.revision, r);
  Lp(a, "retired");
}
async function cw(n, o, r) {
  const a = o.routingPolicy ? gw(o.routingPolicy, o.protocol) : void 0, u = await nr(n, `${Mn}/routes`, {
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
  }, o.expectedRevision, r, !0), f = yx(u.body);
  return f.revision !== u.revision && yt(), f;
}
async function sw(n, o, r) {
  ua(o);
  const a = await $p(n, `${Mn}/routes/${encodeURIComponent(o)}/probe`, { method: "GET", signal: r }), u = await Vp(a);
  return (!Bt(u) || typeof u.route_key != "string" || typeof u.route_revision != "string" || !Array.isArray(u.targets)) && yt(), {
    routeKey: u.route_key,
    routeRevision: u.route_revision,
    checkedAt: typeof u.checked_at == "string" ? u.checked_at : "",
    targets: u.targets.map((f) => (Bt(f) || yt(), {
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
  ua(o.routeKey), ua(r);
  const u = await nr(n, `${Mn}/routes/${encodeURIComponent(o.routeKey)}/disable`, {
    disabled_route_revision: r
  }, o.revision, a);
  Lp(u, "disabled");
}
async function Sc(n, o, r, a, u, f = 20) {
  if (!ho(f) || f > 100) throw new On(400, "invalid_request");
  const d = new URLSearchParams({ limit: String(f) });
  if (r !== void 0) {
    if (!f0.test(r)) throw new On(400, "invalid_request");
    d.set("cursor", r);
  }
  const p = await $p(n, `${o}?${d.toString()}`, { method: "GET", signal: u }), g = await Vp(p);
  return (!Bt(g) || !(Qo(g, ["items"]) || Qo(g, ["items", "next_cursor"])) || !Array.isArray(g.items) || g.items.length > 100 || "next_cursor" in g && (typeof g.next_cursor != "string" || !f0.test(g.next_cursor))) && yt(), {
    items: g.items.map(a),
    ...typeof g.next_cursor == "string" ? { nextCursor: g.next_cursor } : {}
  };
}
async function nr(n, o, r, a, u, f = !1) {
  if (a !== void 0 && !(f ? Cx(a) : ho(a)))
    throw new On(400, "invalid_request");
  const d = await $p(n, o, {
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
function $p(n, o, r) {
  return n.request({
    audience: J1,
    path: o,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function dw(n) {
  return (!Bt(n) || !Qo(n, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !Mt(n.route_key) || !Mt(n.route_revision) || !la(n.protocol) || !dc(n.model, 256) || !ho(n.max_output_tokens)) && yt(), {
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    protocol: n.protocol,
    model: n.model,
    maxOutputTokens: n.max_output_tokens
  };
}
function vx(n) {
  Bt(n) || yt();
  const o = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in n ? [...o, "auth_header_name"] : o;
  return (!Qo(n, r) || !Mt(n.connection_key) || !Mt(n.connection_revision) || !Mt(n.provider) || !Sx(n.upstream) || !Mt(n.credential_secret_id) || !Mt(n.credential_grant_id) || n.credential_purpose !== "native_model_provider" || !bw(n.auth_scheme) || n.status !== "active" && n.status !== "revoked" || !ho(n.revision) || "auth_header_name" in n && !bx(n.auth_header_name)) && yt(), (n.auth_scheme === "custom_header" && !("auth_header_name" in n) || n.auth_scheme !== "custom_header" && "auth_header_name" in n) && yt(), {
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
function hx(n) {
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
  return (!Bt(n) || !Qo(n, o) || !pa(n.pricing_revision) || n.currency !== "USD" && n.currency !== "CNY" || !o.slice(2, 10).every((r) => Cx(n[r])) || n.status !== "published" && n.status !== "retired" || !ho(n.revision)) && yt(), {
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
function yx(n) {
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
  Bt(n) || yt();
  const r = "routing_policy" in n ? [...o, "routing_policy"] : o;
  (!Qo(n, r) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision].every(Mt) || !pa(n.pricing_revision) || !la(n.protocol) || !dc(n.upstream_model, 256) || !o.slice(7, 12).every((u) => ho(n[u])) || n.status !== "published" && n.status !== "disabled" || !ho(n.revision)) && yt();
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
  var r, a, u, f;
  if (!Bt(n)) return;
  const o = {};
  if ((n.strategy === "primary" || n.strategy === "weighted") && (o.strategy = n.strategy), Array.isArray(n.targets) && n.targets.length > 0 && (o.targets = n.targets.filter(Bt).map((d) => ({
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: la(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? ""),
    weight: typeof d.weight == "number" ? d.weight : 50
  }))), Array.isArray(n.fallbacks) && n.fallbacks.length > 0 && (o.fallbacks = n.fallbacks.filter(Bt).map((d) => ({
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: la(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? ""),
    ...Array.isArray(d.on_statuses) ? { onStatuses: d.on_statuses.filter((p) => typeof p == "number") } : {},
    ...typeof d.on_timeout == "boolean" ? { onTimeout: d.on_timeout } : {}
  }))), Array.isArray(n.overrides) && n.overrides.length > 0 && (o.overrides = n.overrides.filter(Bt).map((d) => ({
    scopeType: d.scope_type === "organization" || d.scope_type === "role" || d.scope_type === "user" ? d.scope_type : "organization",
    scopeId: String(d.scope_id ?? ""),
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: la(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? "")
  }))), Array.isArray(n.access_rules) && n.access_rules.length > 0 && (o.accessRules = n.access_rules.filter(Bt).map((d) => ({
    effect: d.effect === "deny" ? "deny" : "allow",
    scopeType: d.scope_type === "all" || d.scope_type === "organization" || d.scope_type === "role" || d.scope_type === "user" ? d.scope_type : "all",
    ...typeof d.scope_id == "string" && d.scope_id ? { scopeId: d.scope_id } : {},
    ...typeof d.include_sub_orgs == "boolean" ? { includeSubOrgs: d.include_sub_orgs } : {},
    ...d.status === "disabled" ? { status: "disabled" } : { status: "active" }
  }))), !(!o.strategy && !((r = o.targets) != null && r.length) && !((a = o.fallbacks) != null && a.length) && !((u = o.overrides) != null && u.length) && !((f = o.accessRules) != null && f.length)))
    return o;
}
function gw(n, o) {
  const r = n.strategy ?? "primary", a = (n.targets ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), u = (n.fallbacks ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), f = (n.overrides ?? []).filter((p) => p.scopeId && p.connectionKey && p.connectionRevision && p.upstreamModel), d = (n.accessRules ?? []).filter((p) => p.scopeType === "all" || !!p.scopeId);
  if (!(r === "primary" && a.length === 0 && u.length === 0 && f.length === 0 && d.length === 0))
    return {
      strategy: r,
      ...a.length > 0 ? {
        targets: a.map((p) => ({
          connection_key: p.connectionKey,
          connection_revision: p.connectionRevision,
          pricing_revision: p.pricingRevision,
          protocol: p.protocol || o,
          upstream_model: p.upstreamModel,
          weight: p.weight
        }))
      } : {},
      ...u.length > 0 ? {
        fallbacks: u.map((p) => {
          var g;
          return {
            connection_key: p.connectionKey,
            connection_revision: p.connectionRevision,
            pricing_revision: p.pricingRevision,
            protocol: p.protocol || o,
            upstream_model: p.upstreamModel,
            ...(g = p.onStatuses) != null && g.length ? { on_statuses: p.onStatuses } : {},
            ...typeof p.onTimeout == "boolean" ? { on_timeout: p.onTimeout } : {}
          };
        })
      } : {},
      ...f.length > 0 ? {
        overrides: f.map((p) => ({
          scope_type: p.scopeType,
          scope_id: p.scopeId,
          connection_key: p.connectionKey,
          connection_revision: p.connectionRevision,
          pricing_revision: p.pricingRevision,
          protocol: p.protocol || o,
          upstream_model: p.upstreamModel
        }))
      } : {},
      ...d.length > 0 ? {
        access_rules: d.map((p) => ({
          effect: p.effect,
          scope_type: p.scopeType,
          ...p.scopeType !== "all" && p.scopeId ? { scope_id: p.scopeId } : {},
          ...p.includeSubOrgs ? { include_sub_orgs: !0 } : {},
          status: p.status ?? "active"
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
function Lp(n, o) {
  (!Bt(n.body) || !Qo(n.body, ["status", "revision"]) || n.body.status !== o || n.body.revision !== n.revision) && yt();
}
function vw(n) {
  const o = n.headers.get("ETag");
  (o === null || !/^"[1-9][0-9]*"$/.test(o)) && yt();
  const r = o.slice(1, -1), a = Number(r);
  return (!ho(a) || String(a) !== r) && yt(), a;
}
async function Vp(n) {
  var a, u;
  if (!n.ok) throw await hw(n);
  ((u = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : u.trim().toLowerCase()) !== "application/json" && yt();
  const r = await xx(n, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    yt();
  }
}
async function hw(n) {
  let o = "request_failed";
  try {
    const r = JSON.parse(await xx(n, 8192));
    Bt(r) && (dc(r.error, 128) || dc(r.code, 128)) && (o = String(r.error ?? r.code));
  } catch {
  }
  return new On(n.status, o);
}
async function xx(n, o) {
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
function ua(n) {
  if (!Mt(n)) throw new On(400, "invalid_request");
}
function yw(n) {
  if (!pa(n)) throw new On(400, "invalid_request");
}
function Mt(n) {
  return typeof n == "string" && ew.test(n);
}
function pa(n) {
  return typeof n == "string" && tw.test(n);
}
function bx(n) {
  return typeof n == "string" && nw.test(n) && !iw.has(n.toLowerCase());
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
function la(n) {
  return typeof n == "string" && ow.has(n);
}
function bw(n) {
  return typeof n == "string" && lw.has(n);
}
function dc(n, o) {
  return typeof n == "string" && n.length > 0 && n.length <= o && !/[\u0000\r\n<>]/.test(n);
}
function ho(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function Cx(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n >= 0;
}
function Bt(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Qo(n, o) {
  const r = Object.keys(n).sort(), a = [...o].sort();
  return r.length === a.length && r.every((u, f) => u === a[f]);
}
function yt() {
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
async function Ci(n, o, r) {
  if (o === "models") {
    const a = await ia((u) => px(n, u, r), r);
    return [...new Set(a.map((u) => u.model))].map((u) => ({ value: u, label: u }));
  }
  if (o === "routes")
    return (await ia((u) => Hp(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.routeKey,
      label: u.routeKey,
      detail: u.upstreamModel + " · " + u.routeRevision,
      meta: { routeRevision: u.routeRevision, connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  if (o === "connections" || o === "providers") {
    const a = (await ia((u) => gx(n, u, r), r)).filter((u) => u.status === "active");
    return o === "providers" ? [...new Set(a.map((u) => u.provider))].map((u) => ({ value: u, label: u })) : a.map((u) => ({
      value: u.connectionKey + "@" + u.connectionRevision,
      label: u.connectionKey,
      detail: u.provider + " · " + u.connectionRevision + " · " + new URL(u.upstream).hostname,
      meta: { connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  }
  if (o === "pricing")
    return (await ia((u) => mx(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.pricingRevision,
      label: u.pricingRevision,
      detail: u.currency + " · " + u.inputProviderMicrosPerMillion / 1e6 + " / " + u.outputProviderMicrosPerMillion / 1e6
    }));
  throw new Error("unknown_choice");
}
async function Sw(n, o, r) {
  const a = await ia((u) => Hp(n, u, r), r);
  r.throwIfAborted(), o.clear();
  for (const u of a) o.set(u.routeKey, u);
  return a.map((u) => ({ value: u.routeKey, label: u.routeKey, detail: u.upstreamModel + " · " + u.routeRevision }));
}
var y = Up();
const ra = /* @__PURE__ */ fx(y), kt = /* @__PURE__ */ I1({
  __proto__: null,
  default: ra
}, [y]);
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
function go(n, o) {
  return typeof n == "function" ? n(o) : n;
}
function on(n, o) {
  return (r) => {
    o.setState((a) => ({
      ...a,
      [n]: go(r, a[n])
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
function he(n, o, r) {
  let a = [], u;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== a.length || p.some((S, h) => a[h] !== S)))
      return u;
    a = p;
    let x;
    if (r.key && r.debug && (x = Date.now()), u = o(...p), r == null || r.onChange == null || r.onChange(u), r.key && r.debug && r != null && r.debug()) {
      const S = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - x) * 100) / 100, b = h / 16, _ = (w, R) => {
        for (w = String(w); w.length < R; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${_(h, 5)} /${_(S, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * b, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return u;
  };
}
function ye(n, o, r, a) {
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
    getContext: he(() => [n, r, o, f], (d, p, g, x) => ({
      table: d,
      column: p,
      row: g,
      cell: x,
      getValue: x.getValue,
      renderValue: x.renderValue
    }), ye(n.options, "debugCells"))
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
  let x = (u = (f = p.id) != null ? f : g ? typeof String.prototype.replaceAll == "function" ? g.replaceAll(".", "_") : g.replace(/\./g, "_") : void 0) != null ? u : typeof p.header == "string" ? p.header : void 0, S;
  if (p.accessorFn ? S = p.accessorFn : g && (g.includes(".") ? S = (b) => {
    let _ = b;
    for (const R of g.split(".")) {
      var w;
      _ = (w = _) == null ? void 0 : w[R];
    }
    return _;
  } : S = (b) => b[p.accessorKey]), !x)
    throw new Error();
  let h = {
    id: `${String(x)}`,
    accessorFn: S,
    parent: a,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: he(() => [!0], () => {
      var b;
      return [h, ...(b = h.columns) == null ? void 0 : b.flatMap((_) => _.getFlatColumns())];
    }, ye(n.options, "debugColumns")),
    getLeafColumns: he(() => [n._getOrderColumnsFn()], (b) => {
      var _;
      if ((_ = h.columns) != null && _.length) {
        let w = h.columns.flatMap((R) => R.getLeafColumns());
        return b(w);
      }
      return [h];
    }, ye(n.options, "debugColumns"))
  };
  for (const b of n._features)
    b.createColumn == null || b.createColumn(h, n);
  return h;
}
const Ot = "debugHeaders";
function p0(n, o, r) {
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
    n.getHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a, u) => {
      var f, d;
      const p = (f = a == null ? void 0 : a.map((h) => r.find((b) => b.id === h)).filter(Boolean)) != null ? f : [], g = (d = u == null ? void 0 : u.map((h) => r.find((b) => b.id === h)).filter(Boolean)) != null ? d : [], x = r.filter((h) => !(a != null && a.includes(h.id)) && !(u != null && u.includes(h.id)));
      return qu(o, [...p, ...x, ...g], n);
    }, ye(n.options, Ot)), n.getCenterHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a, u) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(u != null && u.includes(f.id))), qu(o, r, n, "center")), ye(n.options, Ot)), n.getLeftHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (o, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return qu(o, f, n, "left");
    }, ye(n.options, Ot)), n.getRightHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (o, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return qu(o, f, n, "right");
    }, ye(n.options, Ot)), n.getFooterGroups = he(() => [n.getHeaderGroups()], (o) => [...o].reverse(), ye(n.options, Ot)), n.getLeftFooterGroups = he(() => [n.getLeftHeaderGroups()], (o) => [...o].reverse(), ye(n.options, Ot)), n.getCenterFooterGroups = he(() => [n.getCenterHeaderGroups()], (o) => [...o].reverse(), ye(n.options, Ot)), n.getRightFooterGroups = he(() => [n.getRightHeaderGroups()], (o) => [...o].reverse(), ye(n.options, Ot)), n.getFlatHeaders = he(() => [n.getHeaderGroups()], (o) => o.map((r) => r.headers).flat(), ye(n.options, Ot)), n.getLeftFlatHeaders = he(() => [n.getLeftHeaderGroups()], (o) => o.map((r) => r.headers).flat(), ye(n.options, Ot)), n.getCenterFlatHeaders = he(() => [n.getCenterHeaderGroups()], (o) => o.map((r) => r.headers).flat(), ye(n.options, Ot)), n.getRightFlatHeaders = he(() => [n.getRightHeaderGroups()], (o) => o.map((r) => r.headers).flat(), ye(n.options, Ot)), n.getCenterLeafHeaders = he(() => [n.getCenterFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Ot)), n.getLeftLeafHeaders = he(() => [n.getLeftFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Ot)), n.getRightLeafHeaders = he(() => [n.getRightFlatHeaders()], (o) => o.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Ot)), n.getLeafHeaders = he(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (o, r, a) => {
      var u, f, d, p, g, x;
      return [...(u = (f = o[0]) == null ? void 0 : f.headers) != null ? u : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(g = (x = a[0]) == null ? void 0 : x.headers) != null ? g : []].map((S) => S.getLeafHeaders()).flat();
    }, ye(n.options, Ot));
  }
};
function qu(n, o, r, a) {
  var u, f;
  let d = 0;
  const p = function(b, _) {
    _ === void 0 && (_ = 1), d = Math.max(d, _), b.filter((w) => w.getIsVisible()).forEach((w) => {
      var R;
      (R = w.columns) != null && R.length && p(w.columns, _ + 1);
    }, 0);
  };
  p(n);
  let g = [];
  const x = (b, _) => {
    const w = {
      depth: _,
      id: [a, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, R = [];
    b.forEach((E) => {
      const T = [...R].reverse()[0], A = E.column.depth === w.depth;
      let j, U = !1;
      if (A && E.column.parent ? j = E.column.parent : (j = E.column, U = !0), T && (T == null ? void 0 : T.column) === j)
        T.subHeaders.push(E);
      else {
        const N = p0(r, j, {
          id: [a, _, j.id, E == null ? void 0 : E.id].filter(Boolean).join("_"),
          isPlaceholder: U,
          placeholderId: U ? `${R.filter((B) => B.column === j).length}` : void 0,
          depth: _,
          index: R.length
        });
        N.subHeaders.push(E), R.push(N);
      }
      w.headers.push(E), E.headerGroup = w;
    }), g.push(w), _ > 0 && x(R, _ - 1);
  }, S = o.map((b, _) => p0(r, b, {
    depth: d,
    index: _
  }));
  x(S, d - 1), g.reverse();
  const h = (b) => b.filter((w) => w.column.getIsVisible()).map((w) => {
    let R = 0, E = 0, T = [0];
    w.subHeaders && w.subHeaders.length ? (T = [], h(w.subHeaders).forEach((j) => {
      let {
        colSpan: U,
        rowSpan: N
      } = j;
      R += U, T.push(N);
    })) : R = 1;
    const A = Math.min(...T);
    return E = E + A, w.colSpan = R, w.rowSpan = E, {
      colSpan: R,
      rowSpan: E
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
      const x = n.getColumn(g);
      if (x != null && x.accessorFn)
        return p._valuesCache[g] = x.accessorFn(p.original, a), p._valuesCache[g];
    },
    getUniqueValues: (g) => {
      if (p._uniqueValuesCache.hasOwnProperty(g))
        return p._uniqueValuesCache[g];
      const x = n.getColumn(g);
      if (x != null && x.accessorFn)
        return x.columnDef.getUniqueValues ? (p._uniqueValuesCache[g] = x.columnDef.getUniqueValues(p.original, a), p._uniqueValuesCache[g]) : (p._uniqueValuesCache[g] = [p.getValue(g)], p._uniqueValuesCache[g]);
    },
    renderValue: (g) => {
      var x;
      return (x = p.getValue(g)) != null ? x : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => _w(p.subRows, (g) => g.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let g = [], x = p;
      for (; ; ) {
        const S = x.getParentRow();
        if (!S) break;
        g.push(S), x = S;
      }
      return g.reverse();
    },
    getAllCells: he(() => [n.getAllLeafColumns()], (g) => g.map((x) => Rw(n, p, x, x.id)), ye(n.options, "debugRows")),
    _getAllCellsByColumnId: he(() => [p.getAllCells()], (g) => g.reduce((x, S) => (x[S.column.id] = S, x), {}), ye(n.options, "debugRows"))
  };
  for (let g = 0; g < n._features.length; g++) {
    const x = n._features[g];
    x == null || x.createRow == null || x.createRow(p, n);
  }
  return p;
}, Ow = {
  createColumn: (n, o) => {
    n._getFacetedRowModel = o.options.getFacetedRowModel && o.options.getFacetedRowModel(o, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : o.getPreFilteredRowModel(), n._getFacetedUniqueValues = o.options.getFacetedUniqueValues && o.options.getFacetedUniqueValues(o, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = o.options.getFacetedMinMaxValues && o.options.getFacetedMinMaxValues(o, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, _x = (n, o, r) => {
  var a, u;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((u = n.getValue(o)) == null || (u = u.toString()) == null || (u = u.toLowerCase()) == null) && u.includes(f));
};
_x.autoRemove = (n) => Tn(n);
const Rx = (n, o, r) => {
  var a;
  return !!(!((a = n.getValue(o)) == null || (a = a.toString()) == null) && a.includes(r));
};
Rx.autoRemove = (n) => Tn(n);
const wx = (n, o, r) => {
  var a;
  return ((a = n.getValue(o)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
wx.autoRemove = (n) => Tn(n);
const Ex = (n, o, r) => {
  var a;
  return (a = n.getValue(o)) == null ? void 0 : a.includes(r);
};
Ex.autoRemove = (n) => Tn(n);
const Tx = (n, o, r) => !r.some((a) => {
  var u;
  return !((u = n.getValue(o)) != null && u.includes(a));
});
Tx.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const Ox = (n, o, r) => r.some((a) => {
  var u;
  return (u = n.getValue(o)) == null ? void 0 : u.includes(a);
});
Ox.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const Mx = (n, o, r) => n.getValue(o) === r;
Mx.autoRemove = (n) => Tn(n);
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
const _i = {
  includesString: _x,
  includesStringSensitive: Rx,
  equalsString: wx,
  arrIncludes: Ex,
  arrIncludesAll: Tx,
  arrIncludesSome: Ox,
  equals: Mx,
  weakEquals: Dx,
  inNumberRange: Bp
};
function Tn(n) {
  return n == null || n === "";
}
const Mw = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: on("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, o) => {
    n.getAutoFilterFn = () => {
      const r = o.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? _i.includesString : typeof a == "number" ? _i.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? _i.equals : Array.isArray(a) ? _i.arrIncludes : _i.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return Cc(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (r = (a = o.options.filterFns) == null ? void 0 : a[n.columnDef.filterFn]) != null ? r : _i[n.columnDef.filterFn]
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
        const u = n.getFilterFn(), f = a == null ? void 0 : a.find((S) => S.id === n.id), d = go(r, f ? f.value : void 0);
        if (g0(u, d, n)) {
          var p;
          return (p = a == null ? void 0 : a.filter((S) => S.id !== n.id)) != null ? p : [];
        }
        const g = {
          id: n.id,
          value: d
        };
        if (f) {
          var x;
          return (x = a == null ? void 0 : a.map((S) => S.id === n.id ? g : S)) != null ? x : [];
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
        return (f = go(o, u)) == null ? void 0 : f.filter((d) => {
          const p = r.find((g) => g.id === d.id);
          if (p) {
            const g = p.getFilterFn();
            if (g0(g, d.value, p))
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
function g0(n, o, r) {
  return (n && n.autoRemove ? n.autoRemove(o, r) : !1) || typeof o > "u" || typeof o == "string" && !o;
}
const Dw = (n, o, r) => r.reduce((a, u) => {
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
}, jw = (n, o, r) => {
  let a, u;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = u = d) : (a > d && (a = d), u < d && (u = d)));
  }), [a, u];
}, zw = (n, o) => {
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
}, Uw = (n, o) => Array.from(new Set(o.map((r) => r.getValue(n))).values()), Hw = (n, o) => new Set(o.map((r) => r.getValue(n))).size, $w = (n, o) => o.length, Nd = {
  sum: Dw,
  min: Aw,
  max: Nw,
  extent: jw,
  mean: zw,
  median: Pw,
  unique: Uw,
  uniqueCount: Hw,
  count: $w
}, Lw = {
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
    onGroupingChange: on("grouping", n),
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
    onColumnOrderChange: on("columnOrder", n)
  }),
  createColumn: (n, o) => {
    n.getIndex = he((r) => [aa(o, r)], (r) => r.findIndex((a) => a.id === n.id), ye(o.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = aa(o, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const u = aa(o, r);
      return ((a = u[u.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (o) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(o), n.resetColumnOrder = (o) => {
      var r;
      n.setColumnOrder(o ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = he(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (o, r, a) => (u) => {
      let f = [];
      if (!(o != null && o.length))
        f = u;
      else {
        const d = [...o], p = [...u];
        for (; p.length && d.length; ) {
          const g = d.shift(), x = p.findIndex((S) => S.id === g);
          x > -1 && f.push(p.splice(x, 1)[0]);
        }
        f = [...f, ...p];
      }
      return Vw(f, r, a);
    }, ye(n.options, "debugTable"));
  }
}, jd = () => ({
  left: [],
  right: []
}), Iw = {
  getInitialState: (n) => ({
    columnPinning: jd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: on("columnPinning", n)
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
          var x, S;
          return {
            left: [...((x = u == null ? void 0 : u.left) != null ? x : []).filter((h) => !(a != null && a.includes(h))), ...a],
            right: ((S = u == null ? void 0 : u.right) != null ? S : []).filter((h) => !(a != null && a.includes(h)))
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
    n.getCenterVisibleCells = he(() => [n._getAllVisibleCells(), o.getState().columnPinning.left, o.getState().columnPinning.right], (r, a, u) => {
      const f = [...a ?? [], ...u ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, ye(o.options, "debugRows")), n.getLeftVisibleCells = he(() => [n._getAllVisibleCells(), o.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ye(o.options, "debugRows")), n.getRightVisibleCells = he(() => [n._getAllVisibleCells(), o.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ye(o.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (o) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(o), n.resetColumnPinning = (o) => {
      var r, a;
      return n.setColumnPinning(o ? jd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : jd());
    }, n.getIsSomeColumnsPinned = (o) => {
      var r;
      const a = n.getState().columnPinning;
      if (!o) {
        var u, f;
        return !!((u = a.left) != null && u.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[o]) != null && r.length);
    }, n.getLeftLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (o, r) => (r ?? []).map((a) => o.find((u) => u.id === a)).filter(Boolean), ye(n.options, "debugColumns")), n.getRightLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (o, r) => (r ?? []).map((a) => o.find((u) => u.id === a)).filter(Boolean), ye(n.options, "debugColumns")), n.getCenterLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (o, r, a) => {
      const u = [...r ?? [], ...a ?? []];
      return o.filter((f) => !u.includes(f.id));
    }, ye(n.options, "debugColumns"));
  }
};
function kw(n) {
  return n || (typeof document < "u" ? document : null);
}
const Fu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, zd = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), Gw = {
  getDefaultColumnDef: () => Fu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: zd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: on("columnSizing", n),
    onColumnSizingInfoChange: on("columnSizingInfo", n)
  }),
  createColumn: (n, o) => {
    n.getSize = () => {
      var r, a, u;
      const f = o.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : Fu.minSize, (a = f ?? n.columnDef.size) != null ? a : Fu.size), (u = n.columnDef.maxSize) != null ? u : Fu.maxSize);
    }, n.getStart = he((r) => [r, aa(o, r), o.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((u, f) => u + f.getSize(), 0), ye(o.options, "debugColumns")), n.getAfter = he((r) => [r, aa(o, r), o.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((u, f) => u + f.getSize(), 0), ye(o.options, "debugColumns")), n.resetSize = () => {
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
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[a.id, a.getSize()]], g = Pd(f) ? Math.round(f.touches[0].clientX) : f.clientX, x = {}, S = (T, A) => {
          typeof A == "number" && (o.setColumnSizingInfo((j) => {
            var U, N;
            const B = o.options.columnResizeDirection === "rtl" ? -1 : 1, H = (A - ((U = j == null ? void 0 : j.startOffset) != null ? U : 0)) * B, Y = Math.max(H / ((N = j == null ? void 0 : j.startSize) != null ? N : 0), -0.999999);
            return j.columnSizingStart.forEach((te) => {
              let [ie, se] = te;
              x[ie] = Math.round(Math.max(se + se * Y, 0) * 100) / 100;
            }), {
              ...j,
              deltaOffset: H,
              deltaPercentage: Y
            };
          }), (o.options.columnResizeMode === "onChange" || T === "end") && o.setColumnSizing((j) => ({
            ...j,
            ...x
          })));
        }, h = (T) => S("move", T), b = (T) => {
          S("end", T), o.setColumnSizingInfo((A) => ({
            ...A,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = kw(r), w = {
          moveHandler: (T) => h(T.clientX),
          upHandler: (T) => {
            _ == null || _.removeEventListener("mousemove", w.moveHandler), _ == null || _.removeEventListener("mouseup", w.upHandler), b(T.clientX);
          }
        }, R = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), h(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var A;
            _ == null || _.removeEventListener("touchmove", R.moveHandler), _ == null || _.removeEventListener("touchend", R.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), b((A = T.touches[0]) == null ? void 0 : A.clientX);
          }
        }, E = qw() ? {
          passive: !1
        } : !1;
        Pd(f) ? (_ == null || _.addEventListener("touchmove", R.moveHandler, E), _ == null || _.addEventListener("touchend", R.upHandler, E)) : (_ == null || _.addEventListener("mousemove", w.moveHandler, E), _ == null || _.addEventListener("mouseup", w.upHandler, E)), o.setColumnSizingInfo((T) => ({
          ...T,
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
      n.setColumnSizingInfo(o ? zd() : (r = n.initialState.columnSizingInfo) != null ? r : zd());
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
let Ku = null;
function qw() {
  if (typeof Ku == "boolean") return Ku;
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
  return Ku = n, Ku;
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
    onColumnVisibilityChange: on("columnVisibility", n)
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
    n._getAllVisibleCells = he(() => [n.getAllCells(), o.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), ye(o.options, "debugRows")), n.getVisibleCells = he(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, u) => [...r, ...a, ...u], ye(o.options, "debugRows"));
  },
  createTable: (n) => {
    const o = (r, a) => he(() => [a(), a().filter((u) => u.getIsVisible()).map((u) => u.id).join("_")], (u) => u.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ye(n.options, "debugColumns"));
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
function aa(n, o) {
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
    onGlobalFilterChange: on("globalFilter", n),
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
    n.getGlobalAutoFilterFn = () => _i.includesString, n.getGlobalFilterFn = () => {
      var o, r;
      const {
        globalFilterFn: a
      } = n.options;
      return Cc(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (o = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? o : _i[a];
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
    onExpandedChange: on("expanded", n),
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
}, op = 0, lp = 10, Ud = () => ({
  pageIndex: op,
  pageSize: lp
}), Qw = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Ud(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: on("pagination", n)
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
      const u = (f) => go(a, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(u);
    }, n.resetPagination = (a) => {
      var u;
      n.setPagination(a ? Ud() : (u = n.initialState.pagination) != null ? u : Ud());
    }, n.setPageIndex = (a) => {
      n.setPagination((u) => {
        let f = go(a, u.pageIndex);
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
        const f = Math.max(1, go(a, u.pageSize)), d = u.pageSize * u.pageIndex, p = Math.floor(d / f);
        return {
          ...u,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (a) => n.setPagination((u) => {
      var f;
      let d = go(a, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...u,
        pageCount: d
      };
    }), n.getPageOptions = he(() => [n.getPageCount()], (a) => {
      let u = [];
      return a && a > 0 && (u = [...new Array(a)].fill(null).map((f, d) => d)), u;
    }, ye(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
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
}, Hd = () => ({
  top: [],
  bottom: []
}), Zw = {
  getInitialState: (n) => ({
    rowPinning: Hd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: on("rowPinning", n)
  }),
  createRow: (n, o) => {
    n.pin = (r, a, u) => {
      const f = a ? n.getLeafRows().map((g) => {
        let {
          id: x
        } = g;
        return x;
      }) : [], d = u ? n.getParentRows().map((g) => {
        let {
          id: x
        } = g;
        return x;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      o.setRowPinning((g) => {
        var x, S;
        if (r === "bottom") {
          var h, b;
          return {
            top: ((h = g == null ? void 0 : g.top) != null ? h : []).filter((R) => !(p != null && p.has(R))),
            bottom: [...((b = g == null ? void 0 : g.bottom) != null ? b : []).filter((R) => !(p != null && p.has(R))), ...Array.from(p)]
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
          top: ((x = g == null ? void 0 : g.top) != null ? x : []).filter((R) => !(p != null && p.has(R))),
          bottom: ((S = g == null ? void 0 : g.bottom) != null ? S : []).filter((R) => !(p != null && p.has(R)))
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
      return n.setRowPinning(o ? Hd() : (r = (a = n.initialState) == null ? void 0 : a.rowPinning) != null ? r : Hd());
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
    }, n.getTopRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.top], (o, r) => n._getPinnedRows(o, r, "top"), ye(n.options, "debugRows")), n.getBottomRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (o, r) => n._getPinnedRows(o, r, "bottom"), ye(n.options, "debugRows")), n.getCenterRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (o, r, a) => {
      const u = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return o.filter((f) => !u.has(f.id));
    }, ye(n.options, "debugRows"));
  }
}, Jw = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: on("rowSelection", n),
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
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = he(() => [n.getState().rowSelection, n.getCoreRowModel()], (o, r) => Object.keys(o).length ? $d(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getFilteredSelectedRowModel = he(() => [n.getState().rowSelection, n.getFilteredRowModel()], (o, r) => Object.keys(o).length ? $d(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getGroupedSelectedRowModel = he(() => [n.getState().rowSelection, n.getSortedRowModel()], (o, r) => Object.keys(o).length ? $d(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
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
function $d(n, o) {
  const r = n.getState().rowSelection, a = [], u = {}, f = function(d, p) {
    return d.map((g) => {
      var x;
      const S = Ip(g, r);
      if (S && (a.push(g), u[g.id] = g), (x = g.subRows) != null && x.length && (g = {
        ...g,
        subRows: f(g.subRows)
      }), S)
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
const up = /([0-9]+)/gm, Ww = (n, o, r) => Ax(yo(n.getValue(r)).toLowerCase(), yo(o.getValue(r)).toLowerCase()), eE = (n, o, r) => Ax(yo(n.getValue(r)), yo(o.getValue(r))), tE = (n, o, r) => kp(yo(n.getValue(r)).toLowerCase(), yo(o.getValue(r)).toLowerCase()), nE = (n, o, r) => kp(yo(n.getValue(r)), yo(o.getValue(r))), iE = (n, o, r) => {
  const a = n.getValue(r), u = o.getValue(r);
  return a > u ? 1 : a < u ? -1 : 0;
}, oE = (n, o, r) => kp(n.getValue(r), o.getValue(r));
function kp(n, o) {
  return n === o ? 0 : n > o ? 1 : -1;
}
function yo(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function Ax(n, o) {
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
    onSortingChange: on("sorting", n),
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
        let x = [], S, h = f ? r : u === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? p ? S = "toggle" : S = "add" : d != null && d.length && g !== d.length - 1 ? S = "replace" : p ? S = "toggle" : S = "replace", S === "toggle" && (f || u || (S = "remove")), S === "add") {
          var b;
          x = [...d, {
            id: n.id,
            desc: h
          }], x.splice(0, x.length - ((b = o.options.maxMultiSortColCount) != null ? b : Number.MAX_SAFE_INTEGER));
        } else S === "toggle" ? x = d.map((_) => _.id === n.id ? {
          ..._,
          desc: h
        } : _) : S === "remove" ? x = d.filter((_) => _.id !== n.id) : x = [{
          id: n.id,
          desc: h
        }];
        return x;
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
  Mw,
  Kw,
  //depends on ColumnFaceting
  Yw,
  //depends on ColumnFiltering
  lE,
  Lw,
  //depends on RowSorting
  Xw,
  Qw,
  Zw,
  Jw,
  Gw
];
function aE(n) {
  var o, r;
  const a = [...rE, ...(o = n._features) != null ? o : []];
  let u = {
    _features: a
  };
  const f = u._features.reduce((b, _) => Object.assign(b, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(u)), {}), d = (b) => u.options.mergeOptions ? u.options.mergeOptions(f, b) : {
    ...f,
    ...b
  };
  let g = {
    ...{},
    ...(r = n.initialState) != null ? r : {}
  };
  u._features.forEach((b) => {
    var _;
    g = (_ = b.getInitialState == null ? void 0 : b.getInitialState(g)) != null ? _ : g;
  });
  const x = [];
  let S = !1;
  const h = {
    _features: a,
    options: {
      ...f,
      ...n
    },
    initialState: g,
    _queue: (b) => {
      x.push(b), S || (S = !0, Promise.resolve().then(() => {
        for (; x.length; )
          x.shift()();
        S = !1;
      }).catch((_) => setTimeout(() => {
        throw _;
      })));
    },
    reset: () => {
      u.setState(u.initialState);
    },
    setOptions: (b) => {
      const _ = go(b, u.options);
      u.options = d(_);
    },
    getState: () => u.options.state,
    setState: (b) => {
      u.options.onStateChange == null || u.options.onStateChange(b);
    },
    _getRowId: (b, _, w) => {
      var R;
      return (R = u.options.getRowId == null ? void 0 : u.options.getRowId(b, _, w)) != null ? R : `${w ? [w.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (u._getCoreRowModel || (u._getCoreRowModel = u.options.getCoreRowModel(u)), u._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => u.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (b, _) => {
      let w = (_ ? u.getPrePaginationRowModel() : u.getRowModel()).rowsById[b];
      if (!w && (w = u.getCoreRowModel().rowsById[b], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: he(() => [u.options.defaultColumn], (b) => {
      var _;
      return b = (_ = b) != null ? _ : {}, {
        header: (w) => {
          const R = w.header.column.columnDef;
          return R.accessorKey ? R.accessorKey : R.accessorFn ? R.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var R, E;
          return (R = (E = w.renderValue()) == null || E.toString == null ? void 0 : E.toString()) != null ? R : null;
        },
        ...u._features.reduce((w, R) => Object.assign(w, R.getDefaultColumnDef == null ? void 0 : R.getDefaultColumnDef()), {}),
        ...b
      };
    }, ye(n, "debugColumns")),
    _getColumnDefs: () => u.options.columns,
    getAllColumns: he(() => [u._getColumnDefs()], (b) => {
      const _ = function(w, R, E) {
        return E === void 0 && (E = 0), w.map((T) => {
          const A = ww(u, T, E, R), j = T;
          return A.columns = j.columns ? _(j.columns, A, E + 1) : [], A;
        });
      };
      return _(b);
    }, ye(n, "debugColumns")),
    getAllFlatColumns: he(() => [u.getAllColumns()], (b) => b.flatMap((_) => _.getFlatColumns()), ye(n, "debugColumns")),
    _getAllFlatColumnsById: he(() => [u.getAllFlatColumns()], (b) => b.reduce((_, w) => (_[w.id] = w, _), {}), ye(n, "debugColumns")),
    getAllLeafColumns: he(() => [u.getAllColumns(), u._getOrderColumnsFn()], (b, _) => {
      let w = b.flatMap((R) => R.getLeafColumns());
      return _(w);
    }, ye(n, "debugColumns")),
    getColumn: (b) => u._getAllFlatColumnsById()[b]
  };
  Object.assign(u, h);
  for (let b = 0; b < u._features.length; b++) {
    const _ = u._features[b];
    _ == null || _.createTable == null || _.createTable(u);
  }
  return u;
}
function uE() {
  return (n) => he(() => [n.options.data], (o) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(u, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let x = 0; x < u.length; x++) {
        const S = Tw(n, n._getRowId(u[x], x, d), u[x], x, f, void 0, d == null ? void 0 : d.id);
        if (r.flatRows.push(S), r.rowsById[S.id] = S, p.push(S), n.options.getSubRows) {
          var g;
          S.originalSubRows = n.options.getSubRows(u[x], x), (g = S.originalSubRows) != null && g.length && (S.subRows = a(S.originalSubRows, f + 1, S));
        }
      }
      return p;
    };
    return r.rows = a(o), r;
  }, ye(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function m0(n, o) {
  return n ? cE(n) ? /* @__PURE__ */ y.createElement(n, o) : n : null;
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
  }, [r] = y.useState(() => ({
    current: aE(o)
  })), [a, u] = y.useState(() => r.current.initialState);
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
const pE = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Nx = (...n) => n.filter((o, r, a) => !!o && o.trim() !== "" && a.indexOf(o) === r).join(" ").trim();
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
const mE = y.forwardRef(
  ({
    color: n = "currentColor",
    size: o = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, g) => y.createElement(
    "svg",
    {
      ref: g,
      ...gE,
      width: o,
      height: o,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(o) : r,
      className: Nx("lucide", u),
      ...p
    },
    [
      ...d.map(([x, S]) => y.createElement(x, S)),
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
  const r = y.forwardRef(
    ({ className: a, ...u }, f) => y.createElement(mE, {
      ref: f,
      iconNode: o,
      className: Nx(`lucide-${pE(n)}`, a),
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
const bE = Di("Ellipsis", [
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
const SE = Di("PanelRightClose", [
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
const oa = Di("Plus", [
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
function ME(n) {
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
function DE(n, o) {
  const r = y.createContext(o), a = (f) => {
    const { children: d, ...p } = f, g = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: g, children: d });
  };
  a.displayName = n + "Provider";
  function u(f) {
    const d = y.useContext(r);
    if (d) return d;
    if (o !== void 0) return o;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [a, u];
}
function jx(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = y.createContext(d), g = r.length;
    r = [...r, d];
    const x = (h) => {
      var T;
      const { scope: b, children: _, ...w } = h, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ v.jsx(R.Provider, { value: E, children: _ });
    };
    x.displayName = f + "Provider";
    function S(h, b) {
      var R;
      const _ = ((R = b == null ? void 0 : b[n]) == null ? void 0 : R[g]) || p, w = y.useContext(_);
      if (w) return w;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [x, S];
  }
  const u = () => {
    const f = r.map((d) => y.createContext(d));
    return function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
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
      const d = a.reduce((p, { useScope: g, scopeName: x }) => {
        const h = g(f)[`__scope${x}`];
        return { ...p, ...h };
      }, {});
      return y.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = o.scopeName, r;
}
function v0(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
function zx(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = v0(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : v0(n[u], null);
        }
      };
  };
}
function Ai(...n) {
  return y.useCallback(zx(...n), n);
}
function wi(n, o, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(u) {
    if (n == null || n(u), r === !1 || !u.defaultPrevented)
      return o == null ? void 0 : o(u);
  };
}
var pc = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {
}, NE = kt[" useId ".trim().toString()] || (() => {
}), jE = 0;
function Ld(n) {
  const [o, r] = y.useState(NE());
  return pc(() => {
    r((a) => a ?? String(jE++));
  }, [n]), n || (o ? `radix-${o}` : "");
}
function Wl(n) {
  const o = y.useRef(n);
  return y.useEffect(() => {
    o.current = n;
  }), y.useMemo(() => (...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }, []);
}
function zE({
  prop: n,
  defaultProp: o,
  onChange: r = () => {
  }
}) {
  const [a, u] = PE({ defaultProp: o, onChange: r }), f = n !== void 0, d = f ? n : a, p = Wl(r), g = y.useCallback(
    (x) => {
      if (f) {
        const h = typeof x == "function" ? x(n) : x;
        h !== n && p(h);
      } else
        u(x);
    },
    [f, n, u, p]
  );
  return [d, g];
}
function PE({
  defaultProp: n,
  onChange: o
}) {
  const r = y.useState(n), [a] = r, u = y.useRef(a), f = Wl(o);
  return y.useEffect(() => {
    u.current !== a && (f(a), u.current = a);
  }, [a, u, f]), r;
}
var ln = dx();
const UE = /* @__PURE__ */ fx(ln);
// @__NO_SIDE_EFFECTS__
function Px(n) {
  const o = /* @__PURE__ */ HE(n), r = y.forwardRef((a, u) => {
    const { children: f, ...d } = a, p = y.Children.toArray(f), g = p.find(LE);
    if (g) {
      const x = g.props.children, S = p.map((h) => h === g ? y.Children.count(x) > 1 ? y.Children.only(null) : y.isValidElement(x) ? x.props.children : null : h);
      return /* @__PURE__ */ v.jsx(o, { ...d, ref: u, children: y.isValidElement(x) ? y.cloneElement(x, void 0, S) : null });
    }
    return /* @__PURE__ */ v.jsx(o, { ...d, ref: u, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function HE(n) {
  const o = y.forwardRef((r, a) => {
    const { children: u, ...f } = r;
    if (y.isValidElement(u)) {
      const d = BE(u), p = VE(f, u.props);
      return u.type !== y.Fragment && (p.ref = a ? zx(a, d) : d), y.cloneElement(u, p);
    }
    return y.Children.count(u) > 1 ? y.Children.only(null) : null;
  });
  return o.displayName = `${n}.SlotClone`, o;
}
var Ux = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $E(n) {
  const o = ({ children: r }) => /* @__PURE__ */ v.jsx(v.Fragment, { children: r });
  return o.displayName = `${n}.Slottable`, o.__radixId = Ux, o;
}
function LE(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Ux;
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
], Ni = IE.reduce((n, o) => {
  const r = /* @__PURE__ */ Px(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function kE(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
function GE(n) {
  const o = y.useRef(n);
  return y.useEffect(() => {
    o.current = n;
  }), y.useMemo(() => (...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }, []);
}
function qE(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = GE(n);
  y.useEffect(() => {
    const a = (u) => {
      u.key === "Escape" && r(u);
    };
    return o.addEventListener("keydown", a, { capture: !0 }), () => o.removeEventListener("keydown", a, { capture: !0 });
  }, [r, o]);
}
var FE = "DismissableLayer", cp = "dismissableLayer.update", KE = "dismissableLayer.pointerDownOutside", YE = "dismissableLayer.focusOutside", h0, Hx = y.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), $x = y.forwardRef(
  (n, o) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: u,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: p,
      ...g
    } = n, x = y.useContext(Hx), [S, h] = y.useState(null), b = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = y.useState({}), w = Ai(o, (H) => h(H)), R = Array.from(x.layers), [E] = [...x.layersWithOutsidePointerEventsDisabled].slice(-1), T = R.indexOf(E), A = S ? R.indexOf(S) : -1, j = x.layersWithOutsidePointerEventsDisabled.size > 0, U = A >= T, N = ZE((H) => {
      const Y = H.target, te = [...x.branches].some((ie) => ie.contains(Y));
      !U || te || (u == null || u(H), d == null || d(H), H.defaultPrevented || p == null || p());
    }, b), B = JE((H) => {
      const Y = H.target;
      [...x.branches].some((ie) => ie.contains(Y)) || (f == null || f(H), d == null || d(H), H.defaultPrevented || p == null || p());
    }, b);
    return qE((H) => {
      A === x.layers.size - 1 && (a == null || a(H), !H.defaultPrevented && p && (H.preventDefault(), p()));
    }, b), y.useEffect(() => {
      if (S)
        return r && (x.layersWithOutsidePointerEventsDisabled.size === 0 && (h0 = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), x.layersWithOutsidePointerEventsDisabled.add(S)), x.layers.add(S), y0(), () => {
          r && x.layersWithOutsidePointerEventsDisabled.size === 1 && (b.body.style.pointerEvents = h0);
        };
    }, [S, b, r, x]), y.useEffect(() => () => {
      S && (x.layers.delete(S), x.layersWithOutsidePointerEventsDisabled.delete(S), y0());
    }, [S, x]), y.useEffect(() => {
      const H = () => _({});
      return document.addEventListener(cp, H), () => document.removeEventListener(cp, H);
    }, []), /* @__PURE__ */ v.jsx(
      Ni.div,
      {
        ...g,
        ref: w,
        style: {
          pointerEvents: j ? U ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: wi(n.onFocusCapture, B.onFocusCapture),
        onBlurCapture: wi(n.onBlurCapture, B.onBlurCapture),
        onPointerDownCapture: wi(
          n.onPointerDownCapture,
          N.onPointerDownCapture
        )
      }
    );
  }
);
$x.displayName = FE;
var XE = "DismissableLayerBranch", QE = y.forwardRef((n, o) => {
  const r = y.useContext(Hx), a = y.useRef(null), u = Ai(o, a);
  return y.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ v.jsx(Ni.div, { ...n, ref: u });
});
QE.displayName = XE;
function ZE(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = Wl(n), a = y.useRef(!1), u = y.useRef(() => {
  });
  return y.useEffect(() => {
    const f = (p) => {
      if (p.target && !a.current) {
        let g = function() {
          Lx(
            KE,
            r,
            x,
            { discrete: !0 }
          );
        };
        const x = { originalEvent: p };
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
  const r = Wl(n), a = y.useRef(!1);
  return y.useEffect(() => {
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
function y0() {
  const n = new CustomEvent(cp);
  document.dispatchEvent(n);
}
function Lx(n, o, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  o && u.addEventListener(n, o, { once: !0 }), a ? kE(u, f) : u.dispatchEvent(f);
}
var Vd = "focusScope.autoFocusOnMount", Bd = "focusScope.autoFocusOnUnmount", x0 = { bubbles: !1, cancelable: !0 }, WE = "FocusScope", Vx = y.forwardRef((n, o) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: u,
    onUnmountAutoFocus: f,
    ...d
  } = n, [p, g] = y.useState(null), x = Wl(u), S = Wl(f), h = y.useRef(null), b = Ai(o, (R) => g(R)), _ = y.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  y.useEffect(() => {
    if (a) {
      let R = function(j) {
        if (_.paused || !p) return;
        const U = j.target;
        p.contains(U) ? h.current = U : po(h.current, { select: !0 });
      }, E = function(j) {
        if (_.paused || !p) return;
        const U = j.relatedTarget;
        U !== null && (p.contains(U) || po(h.current, { select: !0 }));
      }, T = function(j) {
        if (document.activeElement === document.body)
          for (const N of j)
            N.removedNodes.length > 0 && po(p);
      };
      document.addEventListener("focusin", R), document.addEventListener("focusout", E);
      const A = new MutationObserver(T);
      return p && A.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", R), document.removeEventListener("focusout", E), A.disconnect();
      };
    }
  }, [a, p, _.paused]), y.useEffect(() => {
    if (p) {
      S0.add(_);
      const R = document.activeElement;
      if (!p.contains(R)) {
        const T = new CustomEvent(Vd, x0);
        p.addEventListener(Vd, x), p.dispatchEvent(T), T.defaultPrevented || (eT(lT(Bx(p)), { select: !0 }), document.activeElement === R && po(p));
      }
      return () => {
        p.removeEventListener(Vd, x), setTimeout(() => {
          const T = new CustomEvent(Bd, x0);
          p.addEventListener(Bd, S), p.dispatchEvent(T), T.defaultPrevented || po(R ?? document.body, { select: !0 }), p.removeEventListener(Bd, S), S0.remove(_);
        }, 0);
      };
    }
  }, [p, x, S, _]);
  const w = y.useCallback(
    (R) => {
      if (!r && !a || _.paused) return;
      const E = R.key === "Tab" && !R.altKey && !R.ctrlKey && !R.metaKey, T = document.activeElement;
      if (E && T) {
        const A = R.currentTarget, [j, U] = tT(A);
        j && U ? !R.shiftKey && T === U ? (R.preventDefault(), r && po(j, { select: !0 })) : R.shiftKey && T === j && (R.preventDefault(), r && po(U, { select: !0 })) : T === A && R.preventDefault();
      }
    },
    [r, a, _.paused]
  );
  return /* @__PURE__ */ v.jsx(Ni.div, { tabIndex: -1, ...d, ref: b, onKeyDown: w });
});
Vx.displayName = WE;
function eT(n, { select: o = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (po(a, { select: o }), document.activeElement !== r) return;
}
function tT(n) {
  const o = Bx(n), r = b0(o, n), a = b0(o.reverse(), n);
  return [r, a];
}
function Bx(n) {
  const o = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const u = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || u ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) o.push(r.currentNode);
  return o;
}
function b0(n, o) {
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
function po(n, { select: o = !1 } = {}) {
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
      o !== r && (r == null || r.pause()), n = C0(n, o), n.unshift(o);
    },
    remove(o) {
      var r;
      n = C0(n, o), (r = n[0]) == null || r.resume();
    }
  };
}
function C0(n, o) {
  const r = [...n], a = r.indexOf(o);
  return a !== -1 && r.splice(a, 1), r;
}
function lT(n) {
  return n.filter((o) => o.tagName !== "A");
}
var rT = "Portal", Ix = y.forwardRef((n, o) => {
  var p;
  const { container: r, ...a } = n, [u, f] = y.useState(!1);
  pc(() => f(!0), []);
  const d = r || u && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? UE.createPortal(/* @__PURE__ */ v.jsx(Ni.div, { ...a, ref: o }), d) : null;
});
Ix.displayName = rT;
function aT(n, o) {
  return y.useReducer((r, a) => o[r][a] ?? r, n);
}
var _c = (n) => {
  const { present: o, children: r } = n, a = uT(o), u = typeof r == "function" ? r({ present: a.isPresent }) : y.Children.only(r), f = Ai(a.ref, cT(u));
  return typeof r == "function" || a.isPresent ? y.cloneElement(u, { ref: f }) : null;
};
_c.displayName = "Presence";
function uT(n) {
  const [o, r] = y.useState(), a = y.useRef({}), u = y.useRef(n), f = y.useRef("none"), d = n ? "mounted" : "unmounted", [p, g] = aT(d, {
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
  return y.useEffect(() => {
    const x = Yu(a.current);
    f.current = p === "mounted" ? x : "none";
  }, [p]), pc(() => {
    const x = a.current, S = u.current;
    if (S !== n) {
      const b = f.current, _ = Yu(x);
      n ? g("MOUNT") : _ === "none" || (x == null ? void 0 : x.display) === "none" ? g("UNMOUNT") : g(S && b !== _ ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, g]), pc(() => {
    if (o) {
      let x;
      const S = o.ownerDocument.defaultView ?? window, h = (_) => {
        const R = Yu(a.current).includes(_.animationName);
        if (_.target === o && R && (g("ANIMATION_END"), !u.current)) {
          const E = o.style.animationFillMode;
          o.style.animationFillMode = "forwards", x = S.setTimeout(() => {
            o.style.animationFillMode === "forwards" && (o.style.animationFillMode = E);
          });
        }
      }, b = (_) => {
        _.target === o && (f.current = Yu(a.current));
      };
      return o.addEventListener("animationstart", b), o.addEventListener("animationcancel", h), o.addEventListener("animationend", h), () => {
        S.clearTimeout(x), o.removeEventListener("animationstart", b), o.removeEventListener("animationcancel", h), o.removeEventListener("animationend", h);
      };
    } else
      g("ANIMATION_END");
  }, [o, g]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: y.useCallback((x) => {
      x && (a.current = getComputedStyle(x)), r(x);
    }, [])
  };
}
function Yu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function cT(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Id = 0;
function sT() {
  y.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? _0()), document.body.insertAdjacentElement("beforeend", n[1] ?? _0()), Id++, () => {
      Id === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((o) => o.remove()), Id--;
    };
  }, []);
}
function _0() {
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
function kx(n, o) {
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
  var r = y.useState(function() {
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
var mT = typeof window < "u" ? y.useLayoutEffect : y.useEffect, R0 = /* @__PURE__ */ new WeakMap();
function vT(n, o) {
  var r = gT(null, function(a) {
    return n.forEach(function(u) {
      return kd(u, a);
    });
  });
  return mT(function() {
    var a = R0.get(r);
    if (a) {
      var u = new Set(a), f = new Set(n), d = r.current;
      u.forEach(function(p) {
        f.has(p) || kd(p, null);
      }), f.forEach(function(p) {
        u.has(p) || kd(p, d);
      });
    }
    R0.set(r, n);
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
        var S = d;
        d = [], S.forEach(f);
      }, x = function() {
        return Promise.resolve().then(g);
      };
      x(), r = {
        push: function(S) {
          d.push(S), x();
        },
        filter: function(S) {
          return d = d.filter(S), r;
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
var Gx = function(n) {
  var o = n.sideCar, r = kx(n, ["sideCar"]);
  if (!o)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = o.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return y.createElement(a, qn({}, r));
};
Gx.isSideCarExport = !0;
function bT(n, o) {
  return n.useMedium(o), Gx;
}
var qx = xT(), Gd = function() {
}, Rc = y.forwardRef(function(n, o) {
  var r = y.useRef(null), a = y.useState({
    onScrollCapture: Gd,
    onWheelCapture: Gd,
    onTouchMoveCapture: Gd
  }), u = a[0], f = a[1], d = n.forwardProps, p = n.children, g = n.className, x = n.removeScrollBar, S = n.enabled, h = n.shards, b = n.sideCar, _ = n.noRelative, w = n.noIsolation, R = n.inert, E = n.allowPinchZoom, T = n.as, A = T === void 0 ? "div" : T, j = n.gapMode, U = kx(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = b, B = vT([r, o]), H = qn(qn({}, U), u);
  return y.createElement(
    y.Fragment,
    null,
    S && y.createElement(N, { sideCar: qx, removeScrollBar: x, shards: h, noRelative: _, noIsolation: w, inert: R, setCallbacks: f, allowPinchZoom: !!E, lockRef: r, gapMode: j }),
    d ? y.cloneElement(y.Children.only(p), qn(qn({}, H), { ref: B })) : y.createElement(A, qn({}, H, { className: g, ref: B }), p)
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
var ST = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function CT() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var o = ST();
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
    y.useEffect(function() {
      return n.add(o), function() {
        n.remove();
      };
    }, [o && r]);
  };
}, Fx = function() {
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
}, MT = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return TT;
  var o = OT(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: o[0],
    top: o[1],
    right: o[2],
    gap: Math.max(0, a - r + o[2] - o[0])
  };
}, DT = Fx(), Ql = "data-scroll-locked", AT = function(n, o, r, a) {
  var u = n.left, f = n.top, d = n.right, p = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(dT, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(p, "px ").concat(a, `;
  }
  body[`).concat(Ql, `] {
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
  
  body[`).concat(Ql, `] {
    `).concat(pT, ": ").concat(p, `px;
  }
`);
}, w0 = function() {
  var n = parseInt(document.body.getAttribute(Ql) || "0", 10);
  return isFinite(n) ? n : 0;
}, NT = function() {
  y.useEffect(function() {
    return document.body.setAttribute(Ql, (w0() + 1).toString()), function() {
      var n = w0() - 1;
      n <= 0 ? document.body.removeAttribute(Ql) : document.body.setAttribute(Ql, n.toString());
    };
  }, []);
}, jT = function(n) {
  var o = n.noRelative, r = n.noImportant, a = n.gapMode, u = a === void 0 ? "margin" : a;
  NT();
  var f = y.useMemo(function() {
    return MT(u);
  }, [u]);
  return y.createElement(DT, { styles: AT(f, !o, u, r ? "" : "!important") });
}, sp = !1;
if (typeof window < "u")
  try {
    var Xu = Object.defineProperty({}, "passive", {
      get: function() {
        return sp = !0, !0;
      }
    });
    window.addEventListener("test", Xu, Xu), window.removeEventListener("test", Xu, Xu);
  } catch {
    sp = !1;
  }
var Fl = sp ? { passive: !1 } : !1, zT = function(n) {
  return n.tagName === "TEXTAREA";
}, Kx = function(n, o) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[o] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !zT(n) && r[o] === "visible")
  );
}, PT = function(n) {
  return Kx(n, "overflowY");
}, UT = function(n) {
  return Kx(n, "overflowX");
}, E0 = function(n, o) {
  var r = o.ownerDocument, a = o;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var u = Yx(n, a);
    if (u) {
      var f = Xx(n, a), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, HT = function(n) {
  var o = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    o,
    r,
    a
  ];
}, $T = function(n) {
  var o = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    o,
    r,
    a
  ];
}, Yx = function(n, o) {
  return n === "v" ? PT(o) : UT(o);
}, Xx = function(n, o) {
  return n === "v" ? HT(o) : $T(o);
}, LT = function(n, o) {
  return n === "h" && o === "rtl" ? -1 : 1;
}, VT = function(n, o, r, a, u) {
  var f = LT(n, window.getComputedStyle(o).direction), d = f * a, p = r.target, g = o.contains(p), x = !1, S = d > 0, h = 0, b = 0;
  do {
    if (!p)
      break;
    var _ = Xx(n, p), w = _[0], R = _[1], E = _[2], T = R - E - f * w;
    (w || T) && Yx(n, p) && (h += T, b += w);
    var A = p.parentNode;
    p = A && A.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? A.host : A;
  } while (
    // portaled content
    !g && p !== document.body || // self content
    g && (o.contains(p) || o === p)
  );
  return (S && Math.abs(h) < 1 || !S && Math.abs(b) < 1) && (x = !0), x;
}, Qu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, T0 = function(n) {
  return [n.deltaX, n.deltaY];
}, O0 = function(n) {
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
  var o = y.useRef([]), r = y.useRef([0, 0]), a = y.useRef(), u = y.useState(kT++)[0], f = y.useState(Fx)[0], d = y.useRef(n);
  y.useEffect(function() {
    d.current = n;
  }, [n]), y.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var R = fT([n.lockRef.current], (n.shards || []).map(O0), !0).filter(Boolean);
      return R.forEach(function(E) {
        return E.classList.add("allow-interactivity-".concat(u));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(u)), R.forEach(function(E) {
          return E.classList.remove("allow-interactivity-".concat(u));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = y.useCallback(function(R, E) {
    if ("touches" in R && R.touches.length === 2 || R.type === "wheel" && R.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Qu(R), A = r.current, j = "deltaX" in R ? R.deltaX : A[0] - T[0], U = "deltaY" in R ? R.deltaY : A[1] - T[1], N, B = R.target, H = Math.abs(j) > Math.abs(U) ? "h" : "v";
    if ("touches" in R && H === "h" && B.type === "range")
      return !1;
    var Y = window.getSelection(), te = Y && Y.anchorNode, ie = te ? te === B || te.contains(B) : !1;
    if (ie)
      return !1;
    var se = E0(H, B);
    if (!se)
      return !0;
    if (se ? N = H : (N = H === "v" ? "h" : "v", se = E0(H, B)), !se)
      return !1;
    if (!a.current && "changedTouches" in R && (j || U) && (a.current = N), !N)
      return !0;
    var W = a.current || N;
    return VT(W, E, R, W === "h" ? j : U);
  }, []), g = y.useCallback(function(R) {
    var E = R;
    if (!(!Kl.length || Kl[Kl.length - 1] !== f)) {
      var T = "deltaY" in E ? T0(E) : Qu(E), A = o.current.filter(function(N) {
        return N.name === E.type && (N.target === E.target || E.target === N.shadowParent) && BT(N.delta, T);
      })[0];
      if (A && A.should) {
        E.cancelable && E.preventDefault();
        return;
      }
      if (!A) {
        var j = (d.current.shards || []).map(O0).filter(Boolean).filter(function(N) {
          return N.contains(E.target);
        }), U = j.length > 0 ? p(E, j[0]) : !d.current.noIsolation;
        U && E.cancelable && E.preventDefault();
      }
    }
  }, []), x = y.useCallback(function(R, E, T, A) {
    var j = { name: R, delta: E, target: T, should: A, shadowParent: qT(T) };
    o.current.push(j), setTimeout(function() {
      o.current = o.current.filter(function(U) {
        return U !== j;
      });
    }, 1);
  }, []), S = y.useCallback(function(R) {
    r.current = Qu(R), a.current = void 0;
  }, []), h = y.useCallback(function(R) {
    x(R.type, T0(R), R.target, p(R, n.lockRef.current));
  }, []), b = y.useCallback(function(R) {
    x(R.type, Qu(R), R.target, p(R, n.lockRef.current));
  }, []);
  y.useEffect(function() {
    return Kl.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: b
    }), document.addEventListener("wheel", g, Fl), document.addEventListener("touchmove", g, Fl), document.addEventListener("touchstart", S, Fl), function() {
      Kl = Kl.filter(function(R) {
        return R !== f;
      }), document.removeEventListener("wheel", g, Fl), document.removeEventListener("touchmove", g, Fl), document.removeEventListener("touchstart", S, Fl);
    };
  }, []);
  var _ = n.removeScrollBar, w = n.inert;
  return y.createElement(
    y.Fragment,
    null,
    w ? y.createElement(f, { styles: IT(u) }) : null,
    _ ? y.createElement(jT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function qT(n) {
  for (var o = null; n !== null; )
    n instanceof ShadowRoot && (o = n.host, n = n.host), n = n.parentNode;
  return o;
}
const FT = bT(qx, GT);
var wc = y.forwardRef(function(n, o) {
  return y.createElement(Rc, qn({}, n, { ref: o, sideCar: FT }));
});
wc.classNames = Rc.classNames;
var KT = function(n) {
  if (typeof document > "u")
    return null;
  var o = Array.isArray(n) ? n[0] : n;
  return o.ownerDocument.body;
}, Yl = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Ju = {}, Fd = 0, Qx = function(n) {
  return n && (n.host || Qx(n.parentNode));
}, YT = function(n, o) {
  return o.map(function(r) {
    if (n.contains(r))
      return r;
    var a = Qx(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, XT = function(n, o, r, a) {
  var u = YT(o, Array.isArray(n) ? n : [n]);
  Ju[r] || (Ju[r] = /* @__PURE__ */ new WeakMap());
  var f = Ju[r], d = [], p = /* @__PURE__ */ new Set(), g = new Set(u), x = function(h) {
    !h || p.has(h) || (p.add(h), x(h.parentNode));
  };
  u.forEach(x);
  var S = function(h) {
    !h || g.has(h) || Array.prototype.forEach.call(h.children, function(b) {
      if (p.has(b))
        S(b);
      else
        try {
          var _ = b.getAttribute(a), w = _ !== null && _ !== "false", R = (Yl.get(b) || 0) + 1, E = (f.get(b) || 0) + 1;
          Yl.set(b, R), f.set(b, E), d.push(b), R === 1 && w && Zu.set(b, !0), E === 1 && b.setAttribute(r, "true"), w || b.setAttribute(a, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", b, T);
        }
    });
  };
  return S(o), p.clear(), Fd++, function() {
    d.forEach(function(h) {
      var b = Yl.get(h) - 1, _ = f.get(h) - 1;
      Yl.set(h, b), f.set(h, _), b || (Zu.has(h) || h.removeAttribute(a), Zu.delete(h)), _ || h.removeAttribute(r);
    }), Fd--, Fd || (Yl = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Ju = {});
  };
}, QT = function(n, o, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), u = KT(n);
  return u ? (a.push.apply(a, Array.from(u.querySelectorAll("[aria-live], script"))), XT(a, u, r, "aria-hidden")) : function() {
    return null;
  };
}, Gp = "Dialog", [Zx, Jx] = jx(Gp), [ZT, Dn] = Zx(Gp), Wx = (n) => {
  const {
    __scopeDialog: o,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = y.useRef(null), g = y.useRef(null), [x = !1, S] = zE({
    prop: a,
    defaultProp: u,
    onChange: f
  });
  return /* @__PURE__ */ v.jsx(
    ZT,
    {
      scope: o,
      triggerRef: p,
      contentRef: g,
      contentId: Ld(),
      titleId: Ld(),
      descriptionId: Ld(),
      open: x,
      onOpenChange: S,
      onOpenToggle: y.useCallback(() => S((h) => !h), [S]),
      modal: d,
      children: r
    }
  );
};
Wx.displayName = Gp;
var eb = "DialogTrigger", tb = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Dn(eb, r), f = Ai(o, u.triggerRef);
    return /* @__PURE__ */ v.jsx(
      Ni.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": u.open,
        "aria-controls": u.contentId,
        "data-state": Kp(u.open),
        ...a,
        ref: f,
        onClick: wi(n.onClick, u.onOpenToggle)
      }
    );
  }
);
tb.displayName = eb;
var qp = "DialogPortal", [JT, nb] = Zx(qp, {
  forceMount: void 0
}), ib = (n) => {
  const { __scopeDialog: o, forceMount: r, children: a, container: u } = n, f = Dn(qp, o);
  return /* @__PURE__ */ v.jsx(JT, { scope: o, forceMount: r, children: y.Children.map(a, (d) => /* @__PURE__ */ v.jsx(_c, { present: r || f.open, children: /* @__PURE__ */ v.jsx(Ix, { asChild: !0, container: u, children: d }) })) });
};
ib.displayName = qp;
var gc = "DialogOverlay", ob = y.forwardRef(
  (n, o) => {
    const r = nb(gc, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Dn(gc, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ v.jsx(_c, { present: a || f.open, children: /* @__PURE__ */ v.jsx(eO, { ...u, ref: o }) }) : null;
  }
);
ob.displayName = gc;
var WT = /* @__PURE__ */ Px("DialogOverlay.RemoveScroll"), eO = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Dn(gc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ v.jsx(wc, { as: WT, allowPinchZoom: !0, shards: [u.contentRef], children: /* @__PURE__ */ v.jsx(
        Ni.div,
        {
          "data-state": Kp(u.open),
          ...a,
          ref: o,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), Zo = "DialogContent", lb = y.forwardRef(
  (n, o) => {
    const r = nb(Zo, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Dn(Zo, n.__scopeDialog);
    return /* @__PURE__ */ v.jsx(_c, { present: a || f.open, children: f.modal ? /* @__PURE__ */ v.jsx(tO, { ...u, ref: o }) : /* @__PURE__ */ v.jsx(nO, { ...u, ref: o }) });
  }
);
lb.displayName = Zo;
var tO = y.forwardRef(
  (n, o) => {
    const r = Dn(Zo, n.__scopeDialog), a = y.useRef(null), u = Ai(o, r.contentRef, a);
    return y.useEffect(() => {
      const f = a.current;
      if (f) return QT(f);
    }, []), /* @__PURE__ */ v.jsx(
      rb,
      {
        ...n,
        ref: u,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: wi(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: wi(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && f.preventDefault();
        }),
        onFocusOutside: wi(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), nO = y.forwardRef(
  (n, o) => {
    const r = Dn(Zo, n.__scopeDialog), a = y.useRef(!1), u = y.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      rb,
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
          var g, x;
          (g = n.onInteractOutside) == null || g.call(n, f), f.defaultPrevented || (a.current = !0, f.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const d = f.target;
          ((x = r.triggerRef.current) == null ? void 0 : x.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && u.current && f.preventDefault();
        }
      }
    );
  }
), rb = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: u, onCloseAutoFocus: f, ...d } = n, p = Dn(Zo, r), g = y.useRef(null), x = Ai(o, g);
    return sT(), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(
        Vx,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: u,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ v.jsx(
            $x,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Kp(p.open),
              ...d,
              ref: x,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        /* @__PURE__ */ v.jsx(oO, { titleId: p.titleId }),
        /* @__PURE__ */ v.jsx(rO, { contentRef: g, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Fp = "DialogTitle", ab = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Dn(Fp, r);
    return /* @__PURE__ */ v.jsx(Ni.h2, { id: u.titleId, ...a, ref: o });
  }
);
ab.displayName = Fp;
var ub = "DialogDescription", cb = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Dn(ub, r);
    return /* @__PURE__ */ v.jsx(Ni.p, { id: u.descriptionId, ...a, ref: o });
  }
);
cb.displayName = ub;
var sb = "DialogClose", fb = y.forwardRef(
  (n, o) => {
    const { __scopeDialog: r, ...a } = n, u = Dn(sb, r);
    return /* @__PURE__ */ v.jsx(
      Ni.button,
      {
        type: "button",
        ...a,
        ref: o,
        onClick: wi(n.onClick, () => u.onOpenChange(!1))
      }
    );
  }
);
fb.displayName = sb;
function Kp(n) {
  return n ? "open" : "closed";
}
var db = "DialogTitleWarning", [iO, pb] = DE(db, {
  contentName: Zo,
  titleName: Fp,
  docsSlug: "dialog"
}), oO = ({ titleId: n }) => {
  const o = pb(db), r = `\`${o.contentName}\` requires a \`${o.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${o.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${o.docsSlug}`;
  return y.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, lO = "DialogDescriptionWarning", rO = ({ contentRef: n, descriptionId: o }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${pb(lO).contentName}}.`;
  return y.useEffect(() => {
    var f;
    const u = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    o && u && (document.getElementById(o) || console.warn(a));
  }, [a, n, o]), null;
}, aO = Wx, uO = tb, cO = ib, sO = ob, fO = lb, dO = ab, pO = cb, gb = fb, mb = "AlertDialog", [gO] = jx(mb, [
  Jx
]), ji = Jx(), vb = (n) => {
  const { __scopeAlertDialog: o, ...r } = n, a = ji(o);
  return /* @__PURE__ */ v.jsx(aO, { ...a, ...r, modal: !0 });
};
vb.displayName = mb;
var mO = "AlertDialogTrigger", vO = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = ji(r);
    return /* @__PURE__ */ v.jsx(uO, { ...u, ...a, ref: o });
  }
);
vO.displayName = mO;
var hO = "AlertDialogPortal", hb = (n) => {
  const { __scopeAlertDialog: o, ...r } = n, a = ji(o);
  return /* @__PURE__ */ v.jsx(cO, { ...a, ...r });
};
hb.displayName = hO;
var yO = "AlertDialogOverlay", yb = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = ji(r);
    return /* @__PURE__ */ v.jsx(sO, { ...u, ...a, ref: o });
  }
);
yb.displayName = yO;
var Zl = "AlertDialogContent", [xO, bO] = gO(Zl), SO = /* @__PURE__ */ $E("AlertDialogContent"), xb = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, children: a, ...u } = n, f = ji(r), d = y.useRef(null), p = Ai(o, d), g = y.useRef(null);
    return /* @__PURE__ */ v.jsx(
      iO,
      {
        contentName: Zl,
        titleName: bb,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ v.jsx(xO, { scope: r, cancelRef: g, children: /* @__PURE__ */ v.jsxs(
          fO,
          {
            role: "alertdialog",
            ...f,
            ...u,
            ref: p,
            onOpenAutoFocus: wi(u.onOpenAutoFocus, (x) => {
              var S;
              x.preventDefault(), (S = g.current) == null || S.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (x) => x.preventDefault(),
            onInteractOutside: (x) => x.preventDefault(),
            children: [
              /* @__PURE__ */ v.jsx(SO, { children: a }),
              /* @__PURE__ */ v.jsx(RO, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
xb.displayName = Zl;
var bb = "AlertDialogTitle", Sb = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = ji(r);
    return /* @__PURE__ */ v.jsx(dO, { ...u, ...a, ref: o });
  }
);
Sb.displayName = bb;
var Cb = "AlertDialogDescription", _b = y.forwardRef((n, o) => {
  const { __scopeAlertDialog: r, ...a } = n, u = ji(r);
  return /* @__PURE__ */ v.jsx(pO, { ...u, ...a, ref: o });
});
_b.displayName = Cb;
var CO = "AlertDialogAction", _O = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, u = ji(r);
    return /* @__PURE__ */ v.jsx(gb, { ...u, ...a, ref: o });
  }
);
_O.displayName = CO;
var Rb = "AlertDialogCancel", wb = y.forwardRef(
  (n, o) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: u } = bO(Rb, r), f = ji(r), d = Ai(o, u);
    return /* @__PURE__ */ v.jsx(gb, { ...f, ...a, ref: d });
  }
);
wb.displayName = Rb;
var RO = ({ contentRef: n }) => {
  const o = `\`${Zl}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Zl}\` by passing a \`${Cb}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Zl}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return y.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(o);
  }, [o, n]), null;
}, wO = vb, EO = hb, TO = yb, OO = xb, MO = wb, DO = Sb, AO = _b, Eb = !!(typeof window < "u" && window.document && window.document.createElement), NO = Object.defineProperty, ir = (n, o) => NO(n, "name", { value: o, configurable: !0 });
function tt(n, o, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ ir(function(u) {
    if (n == null || n(u), r === !1 || !u || !u.defaultPrevented)
      return o == null ? void 0 : o(u);
  }, "handleEvent");
}
ir(tt, "composeEventHandlers");
function jO(n) {
  var o;
  if (!Eb)
    throw new Error("Cannot access window outside of the DOM");
  return ((o = n == null ? void 0 : n.ownerDocument) == null ? void 0 : o.defaultView) ?? window;
}
ir(jO, "getOwnerWindow");
function fp(n) {
  if (!Eb)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
ir(fp, "getOwnerDocument");
function Tb(n, o = !1) {
  const { activeElement: r } = fp(n);
  if (!(r != null && r.nodeName))
    return null;
  if (Ob(r) && r.contentDocument)
    return Tb(r.contentDocument.body, o);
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
ir(Tb, "getActiveElement");
function Ob(n) {
  return n.tagName === "IFRAME";
}
ir(Ob, "isFrame");
var zO = Object.defineProperty, Yp = (n, o) => zO(n, "name", { value: o, configurable: !0 });
function dp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Yp(dp, "setRef");
function Mb(...n) {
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
Yp(Mb, "composeRefs");
function Ec(...n) {
  return y.useCallback(Mb(...n), n);
}
Yp(Ec, "useComposedRefs");
var PO = Object.defineProperty, vn = (n, o) => PO(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function UO(n, o) {
  const r = y.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ vn((f) => {
    const { children: d, ...p } = f, g = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = y.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return vn(u, "useContext"), [a, u];
}
vn(UO, "createContext");
// @__NO_SIDE_EFFECTS__
function Db(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = y.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const x = /* @__PURE__ */ vn((h) => {
      var T;
      const { scope: b, children: _, ...w } = h, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ v.jsx(R.Provider, { value: E, children: _ });
    }, "Provider");
    x.displayName = f + "Provider";
    function S(h, b, _ = {}) {
      var T;
      const { optional: w = !1 } = _, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useContext(R);
      if (E) return E;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return vn(S, "useContext"), [x, S];
  }
  vn(a, "createContext");
  const u = /* @__PURE__ */ vn(() => {
    const f = r.map((d) => y.createContext(d));
    return /* @__PURE__ */ vn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, Ab(u, ...o)];
}
vn(Db, "createContextScope");
function Ab(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ vn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ vn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: x }) => {
        const h = g(f)[`__scope${x}`];
        return { ...p, ...h };
      }, {});
      return y.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
vn(Ab, "composeContextScopes");
var ot = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {
}, HO = Object.defineProperty, $O = (n, o) => HO(n, "name", { value: o, configurable: !0 }), LO = kt[" useId ".trim().toString()] || (() => {
}), VO = 0;
function er(n) {
  const [o, r] = y.useState(LO());
  return ot(() => {
    n || r((a) => a ?? String(VO++));
  }, [n]), n || (o ? `radix-${o}` : "");
}
$O(er, "useId");
var BO = Object.defineProperty, IO = (n, o) => BO(n, "name", { value: o, configurable: !0 }), M0 = kt[" useEffectEvent ".trim().toString()], D0 = kt[" useInsertionEffect ".trim().toString()];
function Nb(n) {
  if (typeof M0 == "function")
    return M0(n);
  const o = y.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof D0 == "function" ? D0(() => {
    o.current = n;
  }) : ot(() => {
    o.current = n;
  }), y.useMemo(() => ((...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }), []);
}
IO(Nb, "useEffectEvent");
var kO = Object.defineProperty, ga = (n, o) => kO(n, "name", { value: o, configurable: !0 }), GO = kt[" useInsertionEffect ".trim().toString()] || ot;
function mc({
  prop: n,
  defaultProp: o,
  onChange: r = /* @__PURE__ */ ga(() => {
  }, "onChange"),
  caller: a
}) {
  const [u, f, d] = jb({
    defaultProp: o,
    onChange: r
  }), p = n !== void 0, g = p ? n : u, x = y.useCallback(
    (S) => {
      var h;
      if (p) {
        const b = zb(S) ? S(n) : S;
        b !== n && ((h = d.current) == null || h.call(d, b));
      } else
        f(S);
    },
    [p, n, f, d]
  );
  return [g, x];
}
ga(mc, "useControllableState");
function jb({
  defaultProp: n,
  onChange: o
}) {
  const [r, a] = y.useState(n), u = y.useRef(r), f = y.useRef(o);
  return GO(() => {
    f.current = o;
  }, [o]), y.useEffect(() => {
    var d;
    u.current !== r && ((d = f.current) == null || d.call(f, r), u.current = r);
  }, [r, u]), [r, a, f];
}
ga(jb, "useUncontrolledState");
function zb(n) {
  return typeof n == "function";
}
ga(zb, "isFunction");
var A0 = Symbol("RADIX:SYNC_STATE");
function qO(n, o, r, a) {
  const { prop: u, defaultProp: f, onChange: d, caller: p } = o, g = u !== void 0, x = Nb(d), S = [{ ...r, state: f }];
  a && S.push(a);
  const [h, b] = y.useReducer(
    (E, T) => {
      if (T.type === A0)
        return { ...E, state: T.state };
      const A = n(E, T);
      return g && !Object.is(A.state, E.state) && x(A.state), A;
    },
    ...S
  ), _ = h.state, w = y.useRef(_);
  y.useEffect(() => {
    w.current !== _ && (w.current = _, g || x(_));
  }, [_, w, g]);
  const R = y.useMemo(() => u !== void 0 ? { ...h, state: u } : h, [h, u]);
  return y.useEffect(() => {
    g && !Object.is(u, h.state) && b({ type: A0, state: u });
  }, [u, h.state, g]), [R, b];
}
ga(qO, "useControllableStateReducer");
var FO = Object.defineProperty, Xp = (n, o) => FO(n, "name", { value: o, configurable: !0 });
function pp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Xp(pp, "setRef");
function Pb(...n) {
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
Xp(Pb, "composeRefs");
function Qp(...n) {
  return y.useCallback(Pb(...n), n);
}
Xp(Qp, "useComposedRefs");
var KO = Object.defineProperty, Ub = (n, o) => KO(n, "name", { value: o, configurable: !0 });
function YO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
Ub(YO, "isFunction");
function Hb(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
Ub(Hb, "isPromiseLike");
var XO = Object.defineProperty, $b = (n, o) => XO(n, "name", { value: o, configurable: !0 }), N0 = kt[" use ".trim().toString()], QO = Symbol.for("react.lazy");
function zi(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === QO && "_payload" in n && Hb(n._payload);
}
$b(zi, "isLazyComponent");
function So(n) {
  let o = n;
  for (; zi(o) && typeof N0 == "function"; )
    o = N0(o._payload);
  return o;
}
$b(So, "useUnwrappedLazy");
var ZO = Object.defineProperty, Zn = (n, o) => ZO(n, "name", { value: o, configurable: !0 }), j0 = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Lb(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (kb(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof j0 == "function"; )
          R = j0(R._payload);
        d = WO(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? Ib(d) : void 0, S = Qp(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? tM(n) : eM(n)
        );
      return u;
    }
    const h = Bb(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Zn(Lb, "createSlot");
var Vb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function JO(n) {
  const o = /* @__PURE__ */ Zn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = Vb, o;
}
Zn(JO, "createSlottable");
var WO = /* @__PURE__ */ Zn((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function Bb(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Gb(f, u));
  }
  return { ...n, ...r };
}
Zn(Bb, "mergeProps");
function Ib(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Zn(Ib, "getElementRef");
function kb(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Vb;
}
Zn(kb, "isSlottable");
function Gb(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Zn(Gb, "concatAriaDescribedby");
var eM = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), tM = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), nM = Object.defineProperty, iM = (n, o) => nM(n, "name", { value: o, configurable: !0 }), oM = [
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
], lM = oM.reduce((n, o) => {
  const r = /* @__PURE__ */ Lb(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function qb(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
iM(qb, "dispatchDiscreteCustomEvent");
var rM = Object.defineProperty, aM = (n, o) => rM(n, "name", { value: o, configurable: !0 }), z0 = kt[" useInsertionEffect ".trim().toString()];
function Yn(n) {
  const o = y.useRef(n);
  return typeof z0 == "function" ? z0(() => {
    o.current = n;
  }) : ot(() => {
    o.current = n;
  }), y.useMemo(() => ((...r) => {
    var a;
    return (a = o.current) == null ? void 0 : a.call(o, ...r);
  }), []);
}
aM(Yn, "useCallbackRef");
var uM = Object.defineProperty, ft = (n, o) => uM(n, "name", { value: o, configurable: !0 }), gp = "dismissableLayer.update", cM = "dismissableLayer.pointerDownOutside", sM = "dismissableLayer.focusOutside", P0, Fb = y.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Kb = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ft(function(o, r) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: g,
      onDismiss: x,
      ...S
    } = o, h = y.useContext(Fb), [b, _] = y.useState(null), w = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, R] = y.useState({}), E = Qp(r, _), T = Array.from(h.layers), [A] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), j = A ? T.indexOf(A) : -1, U = b ? T.indexOf(b) : -1, N = h.layersWithOutsidePointerEventsDisabled.size > 0 || a, B = U >= j, H = y.useRef(!1), Y = Xb(
      (W) => {
        d == null || d(W), g == null || g(W), W.defaultPrevented || x == null || x();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: H,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: y.useCallback(
          (W) => {
            if (!(W instanceof Node))
              return !1;
            const z = [...h.branches].some(
              (q) => q.contains(W)
            );
            return B && !z;
          },
          [h.branches, B]
        )
      }
    ), te = Qb((W) => {
      if (u && H.current)
        return;
      const z = W.target;
      [...h.branches].some((F) => F.contains(z)) || (p == null || p(W), g == null || g(W), W.defaultPrevented || x == null || x());
    }, w), ie = b ? U === T.length - 1 : !1, se = Yn((W) => {
      W.key === "Escape" && (W.isComposing || W.keyCode === 229 || (f == null || f(W), !W.defaultPrevented && x && (W.preventDefault(), x())));
    });
    return y.useEffect(() => {
      if (ie)
        return w.addEventListener("keydown", se, { capture: !0 }), () => w.removeEventListener("keydown", se, { capture: !0 });
    }, [w, ie, se]), y.useEffect(() => {
      if (b)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (P0 = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(b)), h.layers.add(b), mp(), () => {
          a && (h.layersWithOutsidePointerEventsDisabled.delete(b), h.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = P0));
        };
    }, [b, w, a, h]), y.useEffect(() => () => {
      b && (h.layers.delete(b), h.layersWithOutsidePointerEventsDisabled.delete(b), mp());
    }, [b, h]), y.useEffect(() => {
      const W = /* @__PURE__ */ ft(() => R({}), "handleUpdate");
      return document.addEventListener(gp, W), () => document.removeEventListener(gp, W);
    }, []), /* @__PURE__ */ v.jsx(
      lM.div,
      {
        ...S,
        ref: E,
        style: {
          pointerEvents: N ? B ? "auto" : "none" : void 0,
          ...o.style
        },
        onFocusCapture: tt(o.onFocusCapture, te.onFocusCapture),
        onBlurCapture: tt(o.onBlurCapture, te.onBlurCapture),
        onPointerDownCapture: tt(
          o.onPointerDownCapture,
          Y.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), U0 = /* @__PURE__ */ ft(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Yb() {
  const n = y.useContext(Fb), [o, r] = y.useState(null);
  return y.useEffect(() => {
    if (o)
      return n.dismissableSurfaces.add(o), o.addEventListener("click", U0), () => {
        n.dismissableSurfaces.delete(o), o.removeEventListener("click", U0);
      };
  }, [o, n.dismissableSurfaces]), r;
}
ft(Yb, "useDismissableLayerSurface");
var fM = /* @__PURE__ */ ft(() => !0, "IS_TRUE");
function Xb(n, o) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = fM
  } = o, p = Yn(n), g = y.useRef(!1), x = y.useRef(!1), S = y.useRef(/* @__PURE__ */ new Map()), h = y.useRef((b) => {
  });
  return y.useEffect(() => {
    let b = !0;
    const _ = /* @__PURE__ */ new Set();
    function w() {
      x.current = !1, u.current = !1, S.current.clear();
    }
    ft(w, "resetOutsideInteraction");
    function R() {
      return Array.from(S.current.values()).some(Boolean);
    }
    ft(R, "isOutsideInteractionIntercepted");
    function E(N) {
      if (!x.current)
        return;
      const B = N.target;
      if (B instanceof Node && [...f].some((Y) => Y.contains(B)) || S.current.set(N.type, !0), N.type === "click") {
        const Y = window.setTimeout(() => {
          _.delete(Y), x.current && h.current(N);
        }, 0);
        _.add(Y);
      }
    }
    ft(E, "handleInteractionCapture");
    function T(N) {
      x.current && S.current.set(N.type, !1);
    }
    ft(T, "handleInteractionBubble");
    const A = /* @__PURE__ */ ft((N) => {
      if (N.target && !g.current) {
        let B = function() {
          r.removeEventListener("click", h.current);
          const Y = R();
          w(), Y || Zp(
            cM,
            p,
            H,
            { discrete: !0 }
          );
        };
        if (ft(B, "handleAndDispatchPointerDownOutsideEvent"), !d(N.target)) {
          r.removeEventListener("click", h.current), w(), g.current = !1;
          return;
        }
        const H = { originalEvent: N };
        x.current = !0, u.current = a && N.button === 0, S.current.clear(), !a || N.button !== 0 ? B() : (r.removeEventListener("click", h.current), h.current = (Y) => {
          if (Y.isTrusted) {
            B();
            return;
          }
          queueMicrotask(() => {
            b && x.current && B();
          });
        }, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), w();
      g.current = !1;
    }, "handlePointerDown"), j = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const N of j)
      r.addEventListener(N, E, !0), r.addEventListener(N, T);
    const U = window.setTimeout(() => {
      _.delete(U), r.addEventListener("pointerdown", A);
    }, 0);
    return _.add(U), () => {
      b = !1, w();
      for (const N of _)
        window.clearTimeout(N);
      r.removeEventListener("pointerdown", A), r.removeEventListener("click", h.current);
      for (const N of j)
        r.removeEventListener(N, E, !0), r.removeEventListener(N, T);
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
    onPointerDownCapture: /* @__PURE__ */ ft(() => g.current = !0, "onPointerDownCapture")
  };
}
ft(Xb, "usePointerDownOutside");
function Qb(n, o = globalThis == null ? void 0 : globalThis.document) {
  const r = Yn(n), a = y.useRef(!1);
  return y.useEffect(() => {
    const u = /* @__PURE__ */ ft((f) => {
      f.target && !a.current && Zp(sM, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return o.addEventListener("focusin", u), () => o.removeEventListener("focusin", u);
  }, [o, r]), {
    onFocusCapture: /* @__PURE__ */ ft(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ft(() => a.current = !1, "onBlurCapture")
  };
}
ft(Qb, "useFocusOutside");
function mp() {
  const n = new CustomEvent(gp);
  document.dispatchEvent(n);
}
ft(mp, "dispatchUpdate");
function Zp(n, o, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  o && u.addEventListener(n, o, { once: !0 }), a ? qb(u, f) : u.dispatchEvent(f);
}
ft(Zp, "handleAndDispatchCustomEvent");
var dM = Object.defineProperty, Jp = (n, o) => dM(n, "name", { value: o, configurable: !0 });
function vp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Jp(vp, "setRef");
function Zb(...n) {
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
Jp(Zb, "composeRefs");
function Wp(...n) {
  return y.useCallback(Zb(...n), n);
}
Jp(Wp, "useComposedRefs");
var pM = Object.defineProperty, Jn = (n, o) => pM(n, "name", { value: o, configurable: !0 }), H0 = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Jb(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (nS(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof H0 == "function"; )
          R = H0(R._payload);
        d = mM(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? tS(d) : void 0, S = Wp(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? hM(n) : vM(n)
        );
      return u;
    }
    const h = eS(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Jn(Jb, "createSlot");
var Wb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function gM(n) {
  const o = /* @__PURE__ */ Jn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = Wb, o;
}
Jn(gM, "createSlottable");
var mM = /* @__PURE__ */ Jn((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function eS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = iS(f, u));
  }
  return { ...n, ...r };
}
Jn(eS, "mergeProps");
function tS(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Jn(tS, "getElementRef");
function nS(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Wb;
}
Jn(nS, "isSlottable");
function iS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Jn(iS, "concatAriaDescribedby");
var vM = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), hM = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), yM = Object.defineProperty, xM = (n, o) => yM(n, "name", { value: o, configurable: !0 }), bM = [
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
], SM = bM.reduce((n, o) => {
  const r = /* @__PURE__ */ Jb(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function CM(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
xM(CM, "dispatchDiscreteCustomEvent");
var _M = Object.defineProperty, ct = (n, o) => _M(n, "name", { value: o, configurable: !0 }), Kd = "focusScope.autoFocusOnMount", Yd = "focusScope.autoFocusOnUnmount", $0 = { bubbles: !1, cancelable: !0 }, oS = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ct(function(o, r) {
    const {
      loop: a = !1,
      trapped: u = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...g
    } = o, [x, S] = y.useState(null), h = Yn(d), b = Yn(p), _ = y.useRef(null), w = Wp(r, S), R = y.useRef(f);
    y.useEffect(() => {
      R.current = f;
    });
    const E = y.useCallback(
      (j) => {
        if (!j)
          return !1;
        if (x != null && x.contains(j))
          return !0;
        const U = R.current;
        return U ? U.some((N) => N.contains(j)) : !1;
      },
      [x]
    ), T = y.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    y.useEffect(() => {
      if (!u)
        return;
      function j(H) {
        if (T.paused || !x)
          return;
        const Y = H.target;
        E(Y) ? _.current = Y : Ri(_.current, { select: !0 });
      }
      ct(j, "handleFocusIn");
      function U(H) {
        if (T.paused || !x)
          return;
        const Y = H.relatedTarget;
        Y !== null && (E(Y) || Ri(_.current, { select: !0 }));
      }
      ct(U, "handleFocusOut");
      function N(H) {
        if (document.activeElement === document.body && !E(_.current)) {
          for (const te of H)
            if (te.removedNodes.length > 0) {
              Ri(x);
              return;
            }
        }
      }
      ct(N, "handleMutations"), document.addEventListener("focusin", j), document.addEventListener("focusout", U);
      const B = new MutationObserver(N);
      return x && B.observe(x, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", j), document.removeEventListener("focusout", U), B.disconnect();
      };
    }, [u, x, T.paused, E]), y.useEffect(() => {
      if (x) {
        L0.add(T);
        const j = document.activeElement;
        if (!x.contains(j)) {
          const N = new CustomEvent(Kd, $0);
          x.addEventListener(Kd, h), x.dispatchEvent(N), N.defaultPrevented || (uS(pS(eg(x)), { select: !0 }), document.activeElement === j && Ri(x));
        }
        return () => {
          x.removeEventListener(Kd, h);
          const N = x.ownerDocument, B = CustomEvent;
          setTimeout(() => {
            const H = new B(Yd, $0);
            x.addEventListener(Yd, b), x.dispatchEvent(H), H.defaultPrevented || Ri(j ?? N.body, { select: !0 }), x.removeEventListener(Yd, b), L0.remove(T);
          }, 0);
        };
      }
    }, [x, h, b, T]);
    const A = y.useCallback(
      (j) => {
        if (!a && !u || T.paused || j.nativeEvent.isComposing || j.keyCode === 229)
          return;
        const U = j.key === "Tab" && !j.altKey && !j.ctrlKey && !j.metaKey, N = document.activeElement;
        if (U && N) {
          const B = j.currentTarget, [H, Y] = cS(B);
          H && Y ? !j.shiftKey && N === Y ? (j.preventDefault(), a && Ri(H, { select: !0 })) : j.shiftKey && N === H && (j.preventDefault(), a && Ri(Y, { select: !0 })) : N === B && j.preventDefault();
        }
      },
      [a, u, T.paused]
    );
    return /* @__PURE__ */ v.jsx(SM.div, { tabIndex: -1, ...g, ref: w, onKeyDown: A });
  }, "FocusScope")
), lS = y.createContext(null);
function rS({ registry: n, children: o }) {
  return n ? /* @__PURE__ */ v.jsx(lS.Provider, { value: n, children: o }) : o;
}
ct(rS, "FocusScopeBranchProvider");
function aS() {
  const [n, o] = y.useState([]), r = y.useMemo(
    () => ({
      add: /* @__PURE__ */ ct((a) => o((u) => u.includes(a) ? u : [...u, a]), "add"),
      remove: /* @__PURE__ */ ct((a) => o((u) => u.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ct(aS, "useFocusScopeBranchRegistry");
function RM(n) {
  const o = y.useContext(lS);
  y.useEffect(() => {
    if (!(!n || !o))
      return o.add(n), () => o.remove(n);
  }, [n, o]);
}
ct(RM, "useFocusScopeBranch");
function uS(n, { select: o = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (Ri(a, { select: o }), document.activeElement !== r) return;
}
ct(uS, "focusFirst");
function cS(n) {
  const o = eg(n), r = hp(o, n), a = hp(o.reverse(), n);
  return [r, a];
}
ct(cS, "getTabbableEdges");
function eg(n) {
  const o = [], a = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ct((u) => {
      const f = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || f ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; a.nextNode(); )
    o.push(a.currentNode);
  return o;
}
ct(eg, "getTabbableCandidates");
function hp(n, o) {
  const r = typeof o.checkVisibility == "function" && o.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : sS(a, { upTo: o })))
      return a;
}
ct(hp, "findVisible");
function sS(n, { upTo: o }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (o !== void 0 && n === o) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ct(sS, "isHidden");
function fS(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ct(fS, "isSelectableInput");
function Ri(n, { select: o = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && fS(n) && o && n.select();
  }
}
ct(Ri, "focus");
var L0 = dS();
function dS() {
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
ct(dS, "createFocusScopesStack");
function yp(n, o) {
  const r = [...n], a = r.indexOf(o);
  return a !== -1 && r.splice(a, 1), r;
}
ct(yp, "arrayRemove");
function pS(n) {
  return n.filter((o) => o.tagName !== "A");
}
ct(pS, "removeLinks");
var wM = Object.defineProperty, tg = (n, o) => wM(n, "name", { value: o, configurable: !0 });
function xp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
tg(xp, "setRef");
function gS(...n) {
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
tg(gS, "composeRefs");
function mS(...n) {
  return y.useCallback(gS(...n), n);
}
tg(mS, "useComposedRefs");
var EM = Object.defineProperty, Wn = (n, o) => EM(n, "name", { value: o, configurable: !0 }), V0 = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function vS(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (bS(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof V0 == "function"; )
          R = V0(R._payload);
        d = OM(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? xS(d) : void 0, S = mS(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? DM(n) : MM(n)
        );
      return u;
    }
    const h = yS(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
Wn(vS, "createSlot");
var hS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function TM(n) {
  const o = /* @__PURE__ */ Wn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = hS, o;
}
Wn(TM, "createSlottable");
var OM = /* @__PURE__ */ Wn((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function yS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = SS(f, u));
  }
  return { ...n, ...r };
}
Wn(yS, "mergeProps");
function xS(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Wn(xS, "getElementRef");
function bS(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === hS;
}
Wn(bS, "isSlottable");
function SS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Wn(SS, "concatAriaDescribedby");
var MM = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), DM = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), AM = Object.defineProperty, NM = (n, o) => AM(n, "name", { value: o, configurable: !0 }), jM = [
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
], zM = jM.reduce((n, o) => {
  const r = /* @__PURE__ */ vS(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function PM(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
NM(PM, "dispatchDiscreteCustomEvent");
var UM = Object.defineProperty, HM = (n, o) => UM(n, "name", { value: o, configurable: !0 }), CS = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ HM(function(o, r) {
    var g;
    const { container: a, ...u } = o, [f, d] = y.useState(!1);
    ot(() => d(!0), []);
    const p = a || f && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
    return p ? ln.createPortal(/* @__PURE__ */ v.jsx(zM.div, { ...u, ref: r }), p) : null;
  }, "Portal")
), $M = Object.defineProperty, Oi = (n, o) => $M(n, "name", { value: o, configurable: !0 });
function _S(n, o) {
  return y.useReducer((r, a) => o[r][a] ?? r, n);
}
Oi(_S, "useStateMachine");
var Tc = /* @__PURE__ */ Oi((n) => {
  const { present: o, children: r } = n, a = RS(o), u = typeof r == "function" ? r({ present: a.isPresent }) : y.Children.only(r), f = wS(a.ref, ES(u));
  return typeof r == "function" || a.isPresent ? y.cloneElement(u, { ref: f }) : null;
}, "Presence");
function RS(n) {
  const [o, r] = y.useState(), a = y.useRef(null), u = y.useRef(n), f = y.useRef("none"), d = y.useRef(void 0), p = n ? "mounted" : "unmounted", [g, x] = _S(p, {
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
  return y.useEffect(() => {
    g === "mounted" ? (f.current = d.current ?? Xl(a.current), d.current = void 0) : f.current = "none";
  }, [g]), ot(() => {
    const S = a.current, h = u.current;
    if (h !== n) {
      const _ = f.current, w = Xl(S);
      n ? (d.current = w, x("MOUNT")) : w === "none" || (S == null ? void 0 : S.display) === "none" ? x("UNMOUNT") : x(h && _ !== w ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, x]), ot(() => {
    if (o) {
      let S;
      const h = o.ownerDocument.defaultView ?? window, b = /* @__PURE__ */ Oi((w) => {
        const E = Xl(a.current).includes(CSS.escape(w.animationName));
        if (w.target === o && E && (x("ANIMATION_END"), !u.current)) {
          const T = o.style.animationFillMode;
          o.style.animationFillMode = "forwards", S = h.setTimeout(() => {
            o.style.animationFillMode === "forwards" && (o.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Oi((w) => {
        w.target === o && (f.current = Xl(a.current));
      }, "handleAnimationStart");
      return o.addEventListener("animationstart", _), o.addEventListener("animationcancel", b), o.addEventListener("animationend", b), () => {
        h.clearTimeout(S), o.removeEventListener("animationstart", _), o.removeEventListener("animationcancel", b), o.removeEventListener("animationend", b);
      };
    } else
      x("ANIMATION_END");
  }, [o, x]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: y.useCallback((S) => {
      if (S) {
        const h = getComputedStyle(S);
        a.current = h, d.current = Xl(h);
      } else
        a.current = null;
      r(S);
    }, [])
  };
}
Oi(RS, "usePresence");
function bp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
Oi(bp, "setRef");
function wS(...n) {
  const o = y.useRef(n);
  return o.current = n, y.useCallback((r) => {
    const a = o.current;
    let u = !1;
    const f = a.map((d) => {
      const p = bp(d, r);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : bp(a[d], null);
        }
      };
  }, []);
}
Oi(wS, "useStableComposedRefs");
function Xl(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Oi(Xl, "getAnimationName");
function ES(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Oi(ES, "getElementRef");
var LM = Object.defineProperty, ei = (n, o) => LM(n, "name", { value: o, configurable: !0 }), B0 = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ng(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (DS(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof B0 == "function"; )
          R = B0(R._payload);
        d = BM(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? MS(d) : void 0, S = Ec(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? kM(n) : IM(n)
        );
      return u;
    }
    const h = OS(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
ei(ng, "createSlot");
var TS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function VM(n) {
  const o = /* @__PURE__ */ ei((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = TS, o;
}
ei(VM, "createSlottable");
var BM = /* @__PURE__ */ ei((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function OS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = AS(f, u));
  }
  return { ...n, ...r };
}
ei(OS, "mergeProps");
function MS(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ei(MS, "getElementRef");
function DS(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === TS;
}
ei(DS, "isSlottable");
function AS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
ei(AS, "concatAriaDescribedby");
var IM = /* @__PURE__ */ ei((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), kM = /* @__PURE__ */ ei((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), GM = Object.defineProperty, qM = (n, o) => GM(n, "name", { value: o, configurable: !0 }), FM = [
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
], Oc = FM.reduce((n, o) => {
  const r = /* @__PURE__ */ ng(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function KM(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
qM(KM, "dispatchDiscreteCustomEvent");
var YM = Object.defineProperty, ig = (n, o) => YM(n, "name", { value: o, configurable: !0 }), Wu = 0, kn = null;
function XM(n) {
  return Mc(), n.children;
}
ig(XM, "FocusGuards");
function Mc() {
  y.useEffect(() => {
    kn || (kn = { start: Sp(), end: Sp() });
    const { start: n, end: o } = kn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== o && document.body.insertAdjacentElement("beforeend", o), Wu++, () => {
      Wu === 1 && (kn == null || kn.start.remove(), kn == null || kn.end.remove(), kn = null), Wu = Math.max(0, Wu - 1);
    };
  }, []);
}
ig(Mc, "useFocusGuards");
function Sp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
ig(Sp, "createFocusGuard");
var QM = Object.defineProperty, Pi = (n, o) => QM(n, "name", { value: o, configurable: !0 }), na = /* @__PURE__ */ new WeakMap(), ec = /* @__PURE__ */ new WeakMap(), Xd = 0, Qd = /* @__PURE__ */ new Map(), ZM = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), JM = "[aria-live], [data-radix-aria-hidden-exclude]", Cp = "radix-aria-hidden-exclude-mount", _p = "radix-aria-hidden-exclude-unmount";
function WM(n) {
  n.dispatchEvent(new Event(Cp, { bubbles: !0, composed: !0 }));
}
Pi(WM, "notifyExcludedElementMounted");
function eD(n) {
  n.dispatchEvent(
    new Event(_p, { bubbles: !0, composed: !0 })
  );
}
Pi(eD, "notifyExcludedElementUnmounting");
function og(n) {
  return n && (n.host || og(n.parentNode));
}
Pi(og, "unwrapHost");
function NS(n, o) {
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
Pi(NS, "correctTargets");
function lg(n, o, r, a) {
  const u = NS(o, n), f = Qd.get(r) ?? /* @__PURE__ */ new WeakMap();
  Qd.set(r, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), g = new Set(u);
  for (const N of o.querySelectorAll(JM))
    g.add(N);
  let x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), h = !1;
  return b(o, g), Xd++, o.addEventListener(Cp, T), o.addEventListener(_p, A), () => {
    h = !0, o.removeEventListener(Cp, T), o.removeEventListener(_p, A);
    for (const N of d)
      w(N);
    Xd--, Xd || (na = /* @__PURE__ */ new WeakMap(), ec = /* @__PURE__ */ new WeakMap(), Qd.clear());
  };
  function b(N, B) {
    x = /* @__PURE__ */ new Set(), S = new Set(g);
    for (const H of B)
      j(H);
    U(N), x.clear(), S.clear();
  }
  function _(N) {
    const B = N.getAttribute(a), H = a === "inert" ? B !== null : B !== null && B !== "false", Y = (na.get(N) || 0) + 1, te = (f.get(N) || 0) + 1;
    na.set(N, Y), f.set(N, te), d.add(N), Y === 1 && H && ec.set(N, !0), te === 1 && N.setAttribute(r, "true"), H || N.setAttribute(a, "true");
  }
  function w(N) {
    const B = na.get(N) - 1, H = f.get(N) - 1;
    na.set(N, B), f.set(N, H), d.delete(N), B || (ec.has(N) || N.removeAttribute(a), ec.delete(N)), H || N.removeAttribute(r);
  }
  function R(N) {
    for (const B of g)
      if (N.contains(B))
        return !0;
    return !1;
  }
  function E(N) {
    for (const B of g)
      if (B.contains(N))
        return !0;
    return !1;
  }
  function T(N) {
    const B = N.target;
    let H = null, Y = !1, te = B;
    for (; te && te !== o; ) {
      if (d.has(te)) {
        H = te;
        break;
      }
      p.has(te) && (Y = !0), te = te.parentElement;
    }
    H ? (g.add(B), w(H), b(H, [B])) : Y && g.add(B);
  }
  function A(N) {
    const B = N.target;
    if (!g.has(B))
      return;
    const H = [];
    let Y = B.parentElement;
    for (; Y && Y !== o; )
      H.push(Y), Y = Y.parentElement;
    queueMicrotask(() => {
      if (h || B.isConnected)
        return;
      g.delete(B);
      let te = null;
      for (const ie of H)
        if (ie.isConnected) {
          if (R(ie) || E(ie))
            break;
          p.has(ie) && (te = ie);
        }
      if (te) {
        for (const ie of d)
          te.contains(ie) && w(ie);
        _(te);
      }
    });
  }
  function j(N) {
    !N || x.has(N) || (x.add(N), j(N.parentNode));
  }
  function U(N) {
    if (!(!N || S.has(N))) {
      p.add(N);
      for (const B of N.children)
        if (!ZM.has(B.localName))
          if (x.has(B))
            U(B);
          else
            try {
              _(B);
            } catch {
            }
    }
  }
}
Pi(lg, "applyAttributeToOthers");
function Dc(n, o, r = "data-aria-hidden") {
  return lg(n, o, r, "aria-hidden");
}
Pi(Dc, "hideOthers");
function jS(n, o, r = "data-inert-ed") {
  return lg(n, o, r, "inert");
}
Pi(jS, "inertOthers");
function zS() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Pi(zS, "supportsInert");
function tD(n, o, r = "data-suppressed") {
  return (zS() ? jS : Dc)(n, o, r);
}
Pi(tD, "suppressOthers");
var nD = Object.defineProperty, Gt = (n, o) => nD(n, "name", { value: o, configurable: !0 }), rg = "Dialog", [PS, UN] = /* @__PURE__ */ Db(rg), [iD, ti] = PS(rg), oD = /* @__PURE__ */ Gt((n) => {
  const {
    __scopeDialog: o,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = y.useRef(null), g = y.useRef(null), { nodes: x, registry: S } = aS(), [h, b] = mc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: rg
  }), _ = er(), w = er(), [R, E] = y.useState(_), [T, A] = y.useState(w), [j, U] = y.useState(() => /* @__PURE__ */ new Set()), [N, B] = y.useState(0);
  return /* @__PURE__ */ v.jsx(
    iD,
    {
      scope: o,
      triggerRef: p,
      contentRef: g,
      contentId: T || w,
      setContentId: A,
      titleId: R || _,
      setTitleId: E,
      descriptionIds: j,
      setDescriptionIds: U,
      titlePresent: N > 0,
      descriptionPresent: j.size > 0,
      setTitleCount: B,
      open: h,
      onOpenChange: b,
      onOpenToggle: y.useCallback(() => b((H) => !H), [b]),
      modal: d,
      branchNodes: x,
      branchRegistry: S,
      children: r
    }
  );
}, "Dialog"), US = "DialogPortal", [lD, HS] = PS(US, {
  forceMount: void 0
}), rD = /* @__PURE__ */ Gt((n) => {
  const { __scopeDialog: o, forceMount: r, children: a, container: u } = n, f = ti(US, o);
  return /* @__PURE__ */ v.jsx(lD, { scope: o, forceMount: r, children: y.Children.map(a, (d) => /* @__PURE__ */ v.jsx(Tc, { present: r || f.open, children: /* @__PURE__ */ v.jsx(CS, { asChild: !0, container: u, children: d }) })) });
}, "DialogPortal"), Rp = "DialogOverlay", aD = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Gt(function(o, r) {
    const a = HS(Rp, o.__scopeDialog), { forceMount: u = a.forceMount, ...f } = o, d = ti(Rp, o.__scopeDialog);
    return d.modal ? /* @__PURE__ */ v.jsx(Tc, { present: u || d.open, children: /* @__PURE__ */ v.jsx(cD, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), uD = /* @__PURE__ */ ng("DialogOverlay.RemoveScroll"), cD = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Gt(function(o, r) {
    const { __scopeDialog: a, ...u } = o, f = ti(Rp, a), d = Yb(), p = Ec(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ v.jsx(
        wc,
        {
          as: uD,
          allowPinchZoom: !0,
          shards: y.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((g) => ({ current: g }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ v.jsx(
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
), ca = "DialogContent", sD = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Gt(function(o, r) {
    const a = HS(ca, o.__scopeDialog), { forceMount: u = a.forceMount, ...f } = o, d = ti(ca, o.__scopeDialog);
    return /* @__PURE__ */ v.jsx(Tc, { present: u || d.open, children: d.modal ? /* @__PURE__ */ v.jsx(fD, { ...f, ref: r }) : /* @__PURE__ */ v.jsx(dD, { ...f, ref: r }) });
  }, "DialogContent")
), fD = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Gt(function(o, r) {
    const a = ti(ca, o.__scopeDialog), u = y.useRef(null), f = Ec(r, a.contentRef, u);
    return y.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return Dc(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ v.jsx(
      $S,
      {
        ...o,
        ref: f,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: tt(o.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = a.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: tt(o.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, g = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || g) && d.preventDefault();
        }),
        onFocusOutside: tt(
          o.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), dD = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Gt(function(o, r) {
    const a = ti(ca, o.__scopeDialog), u = y.useRef(!1), f = y.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      $S,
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
          var x, S;
          (x = o.onInteractOutside) == null || x.call(o, d), d.defaultPrevented || (u.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((S = a.triggerRef.current) == null ? void 0 : S.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), $S = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Gt(function(o, r) {
    const {
      __scopeDialog: a,
      trapFocus: u,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: g,
      id: x,
      ...S
    } = o, h = ti(ca, a);
    Mc();
    const { setContentId: b } = h;
    return ot(() => (b(Ac(x) || void 0), () => b(void 0)), [x, b]), /* @__PURE__ */ v.jsx(rS, { registry: h.branchRegistry, children: /* @__PURE__ */ v.jsx(
      oS,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ v.jsx(
          Kb,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? LS(p, ...h.descriptionIds) : p,
            "data-state": ag(h.open),
            ...S,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: g
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), pD = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Gt(function(o, r) {
    const { __scopeDialog: a, id: u, ...f } = o, d = ti("DialogTitle", a), { setTitleCount: p, setTitleId: g } = d;
    return ot(() => (p((x) => x + 1), () => p((x) => x - 1)), [p]), ot(() => (g(Ac(u) || void 0), () => g(void 0)), [u, g]), /* @__PURE__ */ v.jsx(Oc.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), gD = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Gt(function(o, r) {
    const { __scopeDialog: a, id: u, ...f } = o, d = ti("DialogDescription", a), { setDescriptionIds: p } = d, g = er(), x = Ac(u) || g;
    return ot(() => (p((S) => {
      if (S.has(x))
        return S;
      const h = new Set(S);
      return h.add(x), h;
    }), () => {
      p((S) => {
        const h = new Set(S);
        return h.delete(x), h.size === S.size ? S : h;
      });
    }), [p, x]), /* @__PURE__ */ v.jsx(Oc.p, { id: x, ...f, ref: r });
  }, "DialogDescription")
), mD = "DialogClose", vD = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Gt(function(o, r) {
    const { __scopeDialog: a, ...u } = o, f = ti(mD, a);
    return /* @__PURE__ */ v.jsx(
      Oc.button,
      {
        type: "button",
        ...u,
        ref: r,
        onClick: tt(o.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function LS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
Gt(LS, "concatAriaDescribedby");
function ag(n) {
  return n ? "open" : "closed";
}
Gt(ag, "getState");
function Ac(n) {
  return typeof n == "number" ? String(n) : n;
}
Gt(Ac, "toValidId");
var hD = Object.defineProperty, hn = (n, o) => hD(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function yD(n, o) {
  const r = y.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ hn((f) => {
    const { children: d, ...p } = f, g = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = y.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return hn(u, "useContext"), [a, u];
}
hn(yD, "createContext");
// @__NO_SIDE_EFFECTS__
function ug(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = y.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const x = /* @__PURE__ */ hn((h) => {
      var T;
      const { scope: b, children: _, ...w } = h, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ v.jsx(R.Provider, { value: E, children: _ });
    }, "Provider");
    x.displayName = f + "Provider";
    function S(h, b, _ = {}) {
      var T;
      const { optional: w = !1 } = _, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useContext(R);
      if (E) return E;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return hn(S, "useContext"), [x, S];
  }
  hn(a, "createContext");
  const u = /* @__PURE__ */ hn(() => {
    const f = r.map((d) => y.createContext(d));
    return /* @__PURE__ */ hn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, VS(u, ...o)];
}
hn(ug, "createContextScope");
function VS(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ hn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ hn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: x }) => {
        const h = g(f)[`__scope${x}`];
        return { ...p, ...h };
      }, {});
      return y.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
hn(VS, "composeContextScopes");
var xD = Object.defineProperty, cg = (n, o) => xD(n, "name", { value: o, configurable: !0 });
function wp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
cg(wp, "setRef");
function BS(...n) {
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
cg(BS, "composeRefs");
function Xo(...n) {
  return y.useCallback(BS(...n), n);
}
cg(Xo, "useComposedRefs");
var bD = Object.defineProperty, ni = (n, o) => bD(n, "name", { value: o, configurable: !0 }), I0 = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function sa(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (qS(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof I0 == "function"; )
          R = I0(R._payload);
        d = CD(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? GS(d) : void 0, S = Xo(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? RD(n) : _D(n)
        );
      return u;
    }
    const h = kS(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
ni(sa, "createSlot");
var IS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function SD(n) {
  const o = /* @__PURE__ */ ni((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = IS, o;
}
ni(SD, "createSlottable");
var CD = /* @__PURE__ */ ni((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function kS(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = FS(f, u));
  }
  return { ...n, ...r };
}
ni(kS, "mergeProps");
function GS(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ni(GS, "getElementRef");
function qS(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === IS;
}
ni(qS, "isSlottable");
function FS(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
ni(FS, "concatAriaDescribedby");
var _D = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), RD = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), wD = Object.defineProperty, dt = (n, o) => wD(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function KS(n) {
  const o = n + "CollectionProvider", [r, a] = /* @__PURE__ */ ug(o), [u, f] = r(
    o,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ dt((R) => {
    const { scope: E, children: T } = R, A = y.useRef(null), j = y.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ v.jsx(u, { scope: E, itemMap: j, collectionRef: A, children: T });
  }, "CollectionProvider");
  d.displayName = o;
  const p = n + "CollectionSlot", g = /* @__PURE__ */ sa(p), x = y.forwardRef(
    (R, E) => {
      const { scope: T, children: A } = R, j = f(p, T), U = Xo(E, j.collectionRef);
      return /* @__PURE__ */ v.jsx(g, { ref: U, children: A });
    }
  );
  x.displayName = p;
  const S = n + "CollectionItemSlot", h = "data-radix-collection-item", b = /* @__PURE__ */ sa(S), _ = y.forwardRef(
    (R, E) => {
      const { scope: T, children: A, ...j } = R, U = y.useRef(null), N = Xo(E, U), B = f(S, T);
      return y.useEffect(() => (B.itemMap.set(U, { ref: U, ...j }), () => void B.itemMap.delete(U))), /* @__PURE__ */ v.jsx(b, { [h]: "", ref: N, children: A });
    }
  );
  _.displayName = S;
  function w(R) {
    const E = f(n + "CollectionConsumer", R);
    return y.useCallback(() => {
      const A = E.collectionRef.current;
      if (!A) return [];
      const j = Array.from(A.querySelectorAll(`[${h}]`));
      return Array.from(E.itemMap.values()).sort(
        (B, H) => j.indexOf(B.ref.current) - j.indexOf(H.ref.current)
      );
    }, [E.collectionRef, E.itemMap]);
  }
  return dt(w, "useCollection"), [
    { Provider: d, Slot: x, ItemSlot: _ },
    w,
    a
  ];
}
dt(KS, "createCollection");
var k0 = /* @__PURE__ */ new WeakMap(), it, nn, tc = (nn = class extends Map {
  constructor(r) {
    super(r);
    e0(this, it);
    wd(this, it, [...super.keys()]), k0.set(this, !0);
  }
  set(r, a) {
    return k0.get(this) && !this.has(r) && wt(this, it).push(r), super.set(r, a), this;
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
    if (f ? wt(this, it).indexOf(a) === g : g === this.size)
      return this.set(a, u), this;
    const x = wt(this, it).filter((h) => h !== a);
    x.splice(g, 0, a);
    const S = x.map((h) => [
      h,
      h === a ? u : this.get(h)
    ]);
    this.clear();
    for (const [h, b] of S)
      this.set(h, b);
    return this;
  }
  with(r, a, u) {
    const f = new nn(this);
    return f.insert(r, a, u), f;
  }
  before(r) {
    const a = wt(this, it).indexOf(r) - 1;
    if (!(a < 0))
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, a, u) {
    const f = wt(this, it).indexOf(r);
    if (f === -1)
      return this;
    const d = wt(this, it).indexOf(a), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, a, u);
  }
  after(r) {
    let a = wt(this, it).indexOf(r);
    if (a = a === -1 || a === this.size - 1 ? -1 : a + 1, a !== -1)
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, a, u) {
    const f = wt(this, it).indexOf(r);
    if (f === -1)
      return this;
    const d = wt(this, it).indexOf(a), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, a, u);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return wd(this, it, []), super.clear();
  }
  delete(r) {
    const a = super.delete(r);
    return a && wt(this, it).splice(wt(this, it).indexOf(r), 1), a;
  }
  deleteAt(r) {
    const a = this.keyAt(r);
    return a !== void 0 ? this.delete(a) : !1;
  }
  at(r) {
    const a = uc(wt(this, it), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = uc(wt(this, it), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return wt(this, it).indexOf(r);
  }
  keyAt(r) {
    return uc(wt(this, it), r);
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
    return new nn(u);
  }
  map(r, a) {
    const u = [];
    let f = 0;
    for (const d of this)
      u.push([d[0], Reflect.apply(r, a, [d, f, this])]), f++;
    return new nn(u);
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
    return new nn(a);
  }
  toReversed() {
    const r = new nn();
    for (let a = this.size - 1; a >= 0; a--) {
      const u = this.keyAt(a), f = this.get(u);
      r.set(u, f);
    }
    return r;
  }
  toSpliced(...r) {
    const a = [...this.entries()];
    return a.splice(...r), new nn(a);
  }
  slice(r, a) {
    const u = new nn();
    for (const f of wt(this, it).slice(r, a))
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
}, it = new WeakMap(), dt(nn, "OrderedDict"), nn);
function uc(n, o) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, o);
  const r = YS(n, o);
  return r === -1 ? void 0 : n[r];
}
dt(uc, "at");
function YS(n, o) {
  const r = n.length, a = sg(o), u = a >= 0 ? a : r + a;
  return u < 0 || u >= r ? -1 : u;
}
dt(YS, "toSafeIndex");
function sg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
dt(sg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function ED(n) {
  const o = n + "CollectionProvider", [r, a] = /* @__PURE__ */ ug(o), [u, f] = r(o);
  u.displayName = n + "CollectionStableContextProvider";
  const [d, p] = r(o);
  d.displayName = n + "CollectionStatefulContextProvider";
  const g = /* @__PURE__ */ dt(({ state: B, ...H }) => B ? /* @__PURE__ */ v.jsx(S, { ...H, state: B }) : /* @__PURE__ */ v.jsx(x, { ...H }), "CollectionProvider");
  g.displayName = o;
  const x = /* @__PURE__ */ dt((B) => {
    const H = A();
    return /* @__PURE__ */ v.jsx(S, { ...B, state: H });
  }, "CollectionInit");
  x.displayName = n + "CollectionInit";
  const S = /* @__PURE__ */ dt((B) => {
    const { scope: H, children: Y, state: te } = B, ie = y.useRef(null), [se, W] = y.useState(
      null
    ), z = Xo(ie, W), [q, F] = te, V = y.useRef(
      new tc()
    ), ne = y.useCallback(() => {
      const J = V.current;
      return ZS(J) || J.sort(cc), J;
    }, []);
    return y.useEffect(() => {
      if (!se)
        return;
      const J = JS(() => {
        F((ce) => {
          const oe = ce.toSorted(cc);
          return oe.some(([Ne], $e) => ce.keyAt($e) !== Ne) ? oe : ce;
        });
      });
      return J.observe(se, {
        childList: !0,
        subtree: !0
      }), () => {
        J.disconnect();
      };
    }, [se, F]), /* @__PURE__ */ v.jsx(
      u,
      {
        scope: H,
        collectionElementRef: z,
        collectionElementRefObject: ie,
        getCollection: ne,
        setCollection: F,
        registryRef: V,
        children: /* @__PURE__ */ v.jsx(
          d,
          {
            scope: H,
            collectionElement: se,
            collection: q,
            children: Y
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  S.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", b = /* @__PURE__ */ sa(h), _ = y.forwardRef(
    (B, H) => {
      const { scope: Y, children: te } = B, ie = f(h, Y), se = Xo(H, ie.collectionElementRef);
      return /* @__PURE__ */ v.jsx(b, { ref: se, children: te });
    }
  );
  _.displayName = h;
  const w = n + "CollectionItemSlot", R = "data-radix-collection-item", E = /* @__PURE__ */ sa(w), T = y.forwardRef(
    (B, H) => {
      const { scope: Y, children: te, ...ie } = B, se = y.useRef(null), W = f(w, Y), { setCollection: z, registryRef: q } = W, F = y.useRef(ie);
      XS(F.current, ie) || (F.current = ie);
      const V = F.current, ne = y.useCallback(
        (oe) => {
          const ge = q.current;
          oe ? ge.set(oe, {
            ...F.current,
            element: oe
          }) : se.current && ge.delete(se.current);
        },
        [q]
      ), J = Xo(H, ne, se);
      ot(() => {
        const oe = se.current, ge = q.current;
        oe && ge.has(oe) && ge.set(oe, { ...V, element: oe });
      }, [V, q]);
      const ce = y.useRef(null);
      return y.useEffect(() => {
        const oe = se.current, ge = ce.current;
        ((ge == null ? void 0 : ge.element) ?? null) === oe && (!oe || (ge == null ? void 0 : ge.itemData) === V) || (ce.current = oe ? { element: oe, itemData: V } : null, z((Ne) => {
          const $e = new tc(Ne);
          return ge && ge.element !== oe && $e.delete(ge.element), oe && $e.set(oe, { ...V, element: oe }), $e.sort(cc);
        }));
      }), y.useEffect(() => () => {
        const oe = ce.current;
        ce.current = null, oe && z((ge) => {
          if (!ge.has(oe.element))
            return ge;
          const Ne = new tc(ge);
          return Ne.delete(oe.element), Ne;
        });
      }, [z]), /* @__PURE__ */ v.jsx(E, { [R]: "", ref: J, children: te });
    }
  );
  T.displayName = w;
  function A() {
    return y.useState(new tc());
  }
  dt(A, "useInitCollection");
  function j(B) {
    const { collection: H } = p(n + "CollectionConsumer", B);
    return H;
  }
  dt(j, "useCollection");
  function U(B) {
    const { getCollection: H } = f(n + "CollectionConsumer", B);
    return H;
  }
  return dt(U, "useGetCollection"), [
    { Provider: g, Slot: _, ItemSlot: T },
    {
      createCollectionScope: a,
      useCollection: j,
      useGetCollection: U,
      useInitCollection: A
    }
  ];
}
dt(ED, "createCollection");
function XS(n, o) {
  if (n === o) return !0;
  if (typeof n != "object" || typeof o != "object" || n == null || o == null) return !1;
  const r = Object.keys(n), a = Object.keys(o);
  if (r.length !== a.length) return !1;
  for (const u of r)
    if (!Object.prototype.hasOwnProperty.call(o, u) || n[u] !== o[u]) return !1;
  return !0;
}
dt(XS, "shallowEqual");
function QS(n, o) {
  return !!(o.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
dt(QS, "isElementPreceding");
function ZS(n) {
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
dt(ZS, "isInDocumentOrder");
function cc(n, o) {
  return !n[1].element || !o[1].element ? 0 : QS(n[1].element, o[1].element) ? -1 : 1;
}
dt(cc, "sortByDocumentPosition");
function JS(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
dt(JS, "getChildListObserver");
var TD = Object.defineProperty, fg = (n, o) => TD(n, "name", { value: o, configurable: !0 });
function Ep(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
fg(Ep, "setRef");
function WS(...n) {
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
fg(WS, "composeRefs");
function ii(...n) {
  return y.useCallback(WS(...n), n);
}
fg(ii, "useComposedRefs");
var OD = Object.defineProperty, yn = (n, o) => OD(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function MD(n, o) {
  const r = y.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ yn((f) => {
    const { children: d, ...p } = f, g = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = y.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return yn(u, "useContext"), [a, u];
}
yn(MD, "createContext");
// @__NO_SIDE_EFFECTS__
function eC(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = y.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const x = /* @__PURE__ */ yn((h) => {
      var T;
      const { scope: b, children: _, ...w } = h, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ v.jsx(R.Provider, { value: E, children: _ });
    }, "Provider");
    x.displayName = f + "Provider";
    function S(h, b, _ = {}) {
      var T;
      const { optional: w = !1 } = _, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useContext(R);
      if (E) return E;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return yn(S, "useContext"), [x, S];
  }
  yn(a, "createContext");
  const u = /* @__PURE__ */ yn(() => {
    const f = r.map((d) => y.createContext(d));
    return /* @__PURE__ */ yn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, tC(u, ...o)];
}
yn(eC, "createContextScope");
function tC(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ yn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ yn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: x }) => {
        const h = g(f)[`__scope${x}`];
        return { ...p, ...h };
      }, {});
      return y.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
yn(tC, "composeContextScopes");
var DD = Object.defineProperty, AD = (n, o) => DD(n, "name", { value: o, configurable: !0 }), ND = {
  LTR: "ltr"
}, jD = y.createContext(void 0);
function nC(n) {
  const o = y.useContext(jD);
  return n || o || ND.LTR;
}
AD(nC, "useDirection");
const zD = ["top", "right", "bottom", "left"], xo = Math.min, Ei = Math.max, vc = Math.round, nc = Math.floor, Ti = (n) => ({
  x: n,
  y: n
}), PD = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function iC(n, o, r) {
  return Ei(n, xo(o, r));
}
function Mi(n, o) {
  return typeof n == "function" ? n(o) : n;
}
function bo(n) {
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
function Kn(n) {
  const o = n[0];
  return o === "t" || o === "b" ? "y" : "x";
}
function gg(n) {
  return dg(Kn(n));
}
function UD(n, o, r) {
  r === void 0 && (r = !1);
  const a = or(n), u = gg(n), f = pg(u);
  let d = u === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return o.reference[f] > o.floating[f] && (d = hc(d)), [d, hc(d)];
}
function HD(n) {
  const o = hc(n);
  return [Tp(n), o, Tp(o)];
}
function Tp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const G0 = ["left", "right"], q0 = ["right", "left"], $D = ["top", "bottom"], LD = ["bottom", "top"];
function VD(n, o, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? o ? q0 : G0 : o ? G0 : q0;
    case "left":
    case "right":
      return o ? $D : LD;
    default:
      return [];
  }
}
function BD(n, o, r, a) {
  const u = or(n);
  let f = VD(bo(n), r === "start", a);
  return u && (f = f.map((d) => d + "-" + u), o && (f = f.concat(f.map(Tp)))), f;
}
function hc(n) {
  const o = bo(n);
  return PD[o] + n.slice(o.length);
}
function ID(n) {
  var o, r, a, u;
  return {
    top: (o = n.top) != null ? o : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (u = n.left) != null ? u : 0
  };
}
function oC(n) {
  return typeof n != "number" ? ID(n) : {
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
function F0(n, o, r) {
  let {
    reference: a,
    floating: u
  } = n;
  const f = Kn(o), d = gg(o), p = pg(d), g = bo(o), x = f === "y", S = a.x + a.width / 2 - u.width / 2, h = a.y + a.height / 2 - u.height / 2, b = a[p] / 2 - u[p] / 2;
  let _;
  switch (g) {
    case "top":
      _ = {
        x: S,
        y: a.y - u.height
      };
      break;
    case "bottom":
      _ = {
        x: S,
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
  return w && (_[d] += b * (w === "end" ? 1 : -1) * (r && x ? -1 : 1)), _;
}
async function kD(n, o) {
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
    boundary: x = "clippingAncestors",
    rootBoundary: S = "viewport",
    elementContext: h = "floating",
    altBoundary: b = !1,
    padding: _ = 0
  } = Mi(o, n), w = oC(_), E = p[b ? h === "floating" ? "reference" : "floating" : h], T = yc(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(E))) == null || r ? E : E.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: x,
    rootBoundary: S,
    strategy: g
  })), A = h === "floating" ? {
    x: a,
    y: u,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, j = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), U = await (f.isElement == null ? void 0 : f.isElement(j)) && await (f.getScale == null ? void 0 : f.getScale(j)) || {
    x: 1,
    y: 1
  }, N = yc(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: A,
    offsetParent: j,
    strategy: g
  }) : A);
  return {
    top: (T.top - N.top + w.top) / U.y,
    bottom: (N.bottom - T.bottom + w.bottom) / U.y,
    left: (T.left - N.left + w.left) / U.x,
    right: (N.right - T.right + w.right) / U.x
  };
}
const GD = 50, qD = async (n, o, r) => {
  const {
    placement: a = "bottom",
    strategy: u = "absolute",
    middleware: f = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: kD
  }, g = await (d.isRTL == null ? void 0 : d.isRTL(o));
  let x = await d.getElementRects({
    reference: n,
    floating: o,
    strategy: u
  }), {
    x: S,
    y: h
  } = F0(x, a, g), b = a, _ = 0;
  const w = {};
  for (let R = 0; R < f.length; R++) {
    const E = f[R];
    if (!E)
      continue;
    const {
      name: T,
      fn: A
    } = E, {
      x: j,
      y: U,
      data: N,
      reset: B
    } = await A({
      x: S,
      y: h,
      initialPlacement: a,
      placement: b,
      strategy: u,
      middlewareData: w,
      rects: x,
      platform: p,
      elements: {
        reference: n,
        floating: o
      }
    });
    S = j ?? S, h = U ?? h, w[T] = {
      ...w[T],
      ...N
    }, B && _ < GD && (_++, typeof B == "object" && (B.placement && (b = B.placement), B.rects && (x = B.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: o,
      strategy: u
    }) : B.rects), {
      x: S,
      y: h
    } = F0(x, b, g)), R = -1);
  }
  return {
    x: S,
    y: h,
    placement: b,
    strategy: u,
    middlewareData: w
  };
}, FD = (n) => ({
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
      element: x,
      padding: S = 0
    } = Mi(n, o) || {};
    if (x == null)
      return {};
    const h = oC(S), b = {
      x: r,
      y: a
    }, _ = gg(u), w = pg(_), R = await d.getDimensions(x), E = _ === "y", T = E ? "top" : "left", A = E ? "bottom" : "right", j = E ? "clientHeight" : "clientWidth", U = f.reference[w] + f.reference[_] - b[_] - f.floating[w], N = b[_] - f.reference[_], B = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(x));
    let H = B ? B[j] : 0;
    (!H || !await (d.isElement == null ? void 0 : d.isElement(B))) && (H = p.floating[j] || f.floating[w]);
    const Y = U / 2 - N / 2, te = H / 2 - R[w] / 2 - 1, ie = xo(h[T], te), se = xo(h[A], te), W = H - R[w] - se, z = H / 2 - R[w] / 2 + Y, q = iC(ie, z, W), F = !g.arrow && or(u) != null && z !== q && f.reference[w] / 2 - (z < ie ? ie : se) - R[w] / 2 < 0, V = F ? z < ie ? z - ie : z - W : 0;
    return {
      [_]: b[_] + V,
      data: {
        [_]: q,
        centerOffset: z - q - V,
        ...F && {
          alignmentOffset: V
        }
      },
      reset: F
    };
  }
}), KD = function(n) {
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
        elements: x
      } = o, {
        mainAxis: S = !0,
        crossAxis: h = !0,
        fallbackPlacements: b,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: R = !0,
        ...E
      } = Mi(n, o);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const T = bo(u), A = Kn(p), j = bo(p) === p, U = await (g.isRTL == null ? void 0 : g.isRTL(x.floating)), N = b || (j || !R ? [hc(p)] : HD(p)), B = w !== "none";
      !b && B && N.push(...BD(p, R, w, U));
      const H = [p, ...N], Y = await g.detectOverflow(o, E), te = [];
      let ie = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (S && te.push(Y[T]), h) {
        const q = UD(u, d, U);
        te.push(Y[q[0]], Y[q[1]]);
      }
      if (ie = [...ie, {
        placement: u,
        overflows: te
      }], !te.every((q) => q <= 0)) {
        var se, W;
        const q = (((se = f.flip) == null ? void 0 : se.index) || 0) + 1, F = H[q];
        if (F && (!(h === "alignment" ? A !== Kn(F) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ie.every((J) => Kn(J.placement) === A ? J.overflows[0] > 0 : !0)))
          return {
            data: {
              index: q,
              overflows: ie
            },
            reset: {
              placement: F
            }
          };
        let V = (W = ie.filter((ne) => ne.overflows[0] <= 0).sort((ne, J) => ne.overflows[1] - J.overflows[1])[0]) == null ? void 0 : W.placement;
        if (!V)
          switch (_) {
            case "bestFit": {
              var z;
              const ne = (z = ie.filter((J) => {
                if (B) {
                  const ce = Kn(J.placement);
                  return ce === A || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ce === "y";
                }
                return !0;
              }).map((J) => [J.placement, J.overflows.filter((ce) => ce > 0).reduce((ce, oe) => ce + oe, 0)]).sort((J, ce) => J[1] - ce[1])[0]) == null ? void 0 : z[0];
              ne && (V = ne);
              break;
            }
            case "initialPlacement":
              V = p;
              break;
          }
        if (u !== V)
          return {
            reset: {
              placement: V
            }
          };
      }
      return {};
    }
  };
};
function K0(n, o) {
  return {
    top: n.top - o.height,
    right: n.right - o.width,
    bottom: n.bottom - o.height,
    left: n.left - o.width
  };
}
function Y0(n) {
  return zD.some((o) => n[o] >= 0);
}
const YD = function(n) {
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
      } = Mi(n, o);
      switch (u) {
        case "referenceHidden": {
          const d = await a.detectOverflow(o, {
            ...f,
            elementContext: "reference"
          }), p = K0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Y0(p)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(o, {
            ...f,
            altBoundary: !0
          }), p = K0(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Y0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, lC = /* @__PURE__ */ new Set(["left", "top"]);
async function XD(n, o) {
  const {
    placement: r,
    platform: a,
    elements: u
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)), d = bo(r), p = or(r), g = Kn(r) === "y", x = lC.has(d) ? -1 : 1, S = f && g ? -1 : 1, h = Mi(o, n);
  let {
    mainAxis: b,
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
    x: _ * S,
    y: b * x
  } : {
    x: b * x,
    y: _ * S
  };
}
const QD = function(n) {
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
      } = o, g = await XD(o, n);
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
}, ZD = function(n) {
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
          fn: (A) => {
            let {
              x: j,
              y: U
            } = A;
            return {
              x: j,
              y: U
            };
          }
        },
        ...x
      } = Mi(n, o), S = {
        x: r,
        y: a
      }, h = await f.detectOverflow(o, x), b = Kn(u), _ = dg(b);
      let w = S[_], R = S[b];
      const E = (A, j) => iC(j + h[A === "y" ? "top" : "left"], j, j - h[A === "y" ? "bottom" : "right"]);
      d && (w = E(_, w)), p && (R = E(b, R));
      const T = g.fn({
        ...o,
        [_]: w,
        [b]: R
      });
      return {
        ...T,
        data: {
          x: T.x - r,
          y: T.y - a,
          enabled: {
            [_]: d,
            [b]: p
          }
        }
      };
    }
  };
}, JD = function(n) {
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
        offset: x = 0,
        mainAxis: S = !0,
        crossAxis: h = !0
      } = Mi(n, o), b = {
        x: u,
        y: f
      }, _ = Kn(d), w = dg(_);
      let R = b[w], E = b[_];
      const T = Mi(x, o), A = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (r = T.mainAxis) != null ? r : 0,
        crossAxis: (a = T.crossAxis) != null ? a : 0
      };
      if (S) {
        const N = w === "y" ? "height" : "width", B = p.reference[w] - p.floating[N] + A.mainAxis, H = p.reference[w] + p.reference[N] - A.mainAxis;
        R < B ? R = B : R > H && (R = H);
      }
      if (h) {
        var j, U;
        const N = w === "y" ? "width" : "height", B = lC.has(bo(d)), H = p.reference[_] - p.floating[N] + (B && ((j = g.offset) == null ? void 0 : j[_]) || 0) + (B ? 0 : A.crossAxis), Y = p.reference[_] + p.reference[N] + (B ? 0 : ((U = g.offset) == null ? void 0 : U[_]) || 0) - (B ? A.crossAxis : 0);
        E < H ? E = H : E > Y && (E = Y);
      }
      return {
        [w]: R,
        [_]: E
      };
    }
  };
}, WD = function(n) {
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
      } = Mi(n, o), g = await u.detectOverflow(o, p), x = bo(r), S = or(r), h = Kn(r) === "y", {
        width: b,
        height: _
      } = a.floating;
      let w, R;
      x === "top" || x === "bottom" ? (w = x, R = S === (await (u.isRTL == null ? void 0 : u.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (R = x, w = S === "end" ? "top" : "bottom");
      const E = _ - g.top - g.bottom, T = b - g.left - g.right, A = xo(_ - g[w], E), j = xo(b - g[R], T), U = o.middlewareData.shift, N = !U;
      let B = A, H = j;
      U != null && U.enabled.x && (H = T), U != null && U.enabled.y && (B = E), N && !S && (h ? H = b - 2 * Ei(g.left, g.right) : B = _ - 2 * Ei(g.top, g.bottom)), await d({
        ...o,
        availableWidth: H,
        availableHeight: B
      });
      const Y = await u.getDimensions(f.floating);
      return b !== Y.width || _ !== Y.height ? {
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
  return rC(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function It(n) {
  var o;
  return (n == null || (o = n.ownerDocument) == null ? void 0 : o.defaultView) || window;
}
function Ui(n) {
  var o;
  return (o = (rC(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : o.documentElement;
}
function rC(n) {
  return Nc() ? n instanceof Node || n instanceof It(n).Node : !1;
}
function Xn(n) {
  return Nc() ? n instanceof Element || n instanceof It(n).Element : !1;
}
function Co(n) {
  return Nc() ? n instanceof HTMLElement || n instanceof It(n).HTMLElement : !1;
}
function X0(n) {
  return !Nc() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof It(n).ShadowRoot;
}
function jc(n) {
  const {
    overflow: o,
    overflowX: r,
    overflowY: a,
    display: u
  } = Qn(n);
  return /auto|scroll|overlay|hidden|clip/.test(o + a + r) && u !== "inline" && u !== "contents";
}
function eA(n) {
  return /^(table|td|th)$/.test(lr(n));
}
function zc(n) {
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
let Zd;
function mg(n) {
  const o = Xn(n) ? Qn(n) : n;
  return Yo(o.transform) || Yo(o.translate) || Yo(o.scale) || Yo(o.rotate) || Yo(o.perspective) || !vg() && (Yo(o.backdropFilter) || Yo(o.filter)) || tA.test(o.willChange || "") || nA.test(o.contain || "");
}
function iA(n) {
  let o = Jo(n);
  for (; Co(o) && !fa(o); ) {
    if (mg(o))
      return o;
    if (zc(o))
      return null;
    o = Jo(o);
  }
  return null;
}
function vg() {
  return Zd == null && (Zd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Zd;
}
function fa(n) {
  return /^(html|body|#document)$/.test(lr(n));
}
function Qn(n) {
  return It(n).getComputedStyle(n);
}
function Pc(n) {
  return Xn(n) ? {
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
    X0(n) && n.host || // Fallback.
    Ui(n)
  );
  return X0(o) ? o.host : o;
}
function aC(n) {
  const o = Jo(n);
  return fa(o) ? (n.ownerDocument || n).body : Co(o) && jc(o) ? o : aC(o);
}
function da(n, o, r) {
  var a;
  o === void 0 && (o = []), r === void 0 && (r = !0);
  const u = aC(n), f = u === ((a = n.ownerDocument) == null ? void 0 : a.body), d = It(u);
  if (f) {
    const p = Op(d);
    return o.concat(d, d.visualViewport || [], jc(u) ? u : [], p && r ? da(p) : []);
  } else
    return o.concat(u, da(u, [], r));
}
function Op(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function uC(n) {
  const o = Qn(n);
  let r = parseFloat(o.width) || 0, a = parseFloat(o.height) || 0;
  const u = Co(n), f = u ? n.offsetWidth : r, d = u ? n.offsetHeight : a, p = vc(r) !== f || vc(a) !== d;
  return p && (r = f, a = d), {
    width: r,
    height: a,
    $: p
  };
}
function hg(n) {
  return Xn(n) ? n : n.contextElement;
}
function Jl(n) {
  const o = hg(n);
  if (!Co(o))
    return Ti(1);
  const r = o.getBoundingClientRect(), {
    width: a,
    height: u,
    $: f
  } = uC(o);
  let d = (f ? vc(r.width) : r.width) / a, p = (f ? vc(r.height) : r.height) / u;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const oA = /* @__PURE__ */ Ti(0);
function cC(n) {
  const o = It(n);
  return !vg() || !o.visualViewport ? oA : {
    x: o.visualViewport.offsetLeft,
    y: o.visualViewport.offsetTop
  };
}
function lA(n, o, r) {
  return o === void 0 && (o = !1), !!r && o && r === It(n);
}
function Wo(n, o, r, a) {
  o === void 0 && (o = !1), r === void 0 && (r = !1);
  const u = n.getBoundingClientRect(), f = hg(n);
  let d = Ti(1);
  o && (a ? Xn(a) && (d = Jl(a)) : d = Jl(n));
  const p = lA(f, r, a) ? cC(f) : Ti(0);
  let g = (u.left + p.x) / d.x, x = (u.top + p.y) / d.y, S = u.width / d.x, h = u.height / d.y;
  if (f && a) {
    const b = It(f), _ = Xn(a) ? It(a) : a;
    let w = b, R = Op(w);
    for (; R && _ !== w; ) {
      const E = Jl(R), T = R.getBoundingClientRect(), A = Qn(R), j = T.left + (R.clientLeft + parseFloat(A.paddingLeft)) * E.x, U = T.top + (R.clientTop + parseFloat(A.paddingTop)) * E.y;
      g *= E.x, x *= E.y, S *= E.x, h *= E.y, g += j, x += U, w = It(R), R = Op(w);
    }
  }
  return yc({
    width: S,
    height: h,
    x: g,
    y: x
  });
}
function Uc(n, o) {
  const r = Pc(n).scrollLeft;
  return o ? o.left + r : Wo(Ui(n)).left + r;
}
function sC(n, o) {
  const r = n.getBoundingClientRect(), a = r.left + o.scrollLeft - Uc(n, r), u = r.top + o.scrollTop;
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
  const f = u === "fixed", d = Ui(a), p = o ? zc(o.floating) : !1;
  if (a === d || p && f)
    return r;
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  }, x = Ti(1);
  const S = Ti(0), h = Co(a);
  if ((h || !f) && ((lr(a) !== "body" || jc(d)) && (g = Pc(a)), h)) {
    const _ = Wo(a);
    x = Jl(a), S.x = _.x + a.clientLeft, S.y = _.y + a.clientTop;
  }
  const b = d && !h && !f ? sC(d, g) : Ti(0);
  return {
    width: r.width * x.x,
    height: r.height * x.y,
    x: r.x * x.x - g.scrollLeft * x.x + S.x + b.x,
    y: r.y * x.y - g.scrollTop * x.y + S.y + b.y
  };
}
function aA(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function uA(n) {
  const o = Pc(n), r = n.ownerDocument.body, a = Ei(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), u = Ei(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -o.scrollLeft + Uc(n);
  const d = -o.scrollTop;
  return Qn(r).direction === "rtl" && (f += Ei(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: u,
    x: f,
    y: d
  };
}
const cA = 25;
function sA(n, o, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", u = It(n), f = Ui(n), d = u.visualViewport;
  let p = f.clientWidth, g = f.clientHeight, x = 0, S = 0;
  if (d) {
    const b = !vg() || o === "fixed";
    a ? b || (x = -d.offsetLeft, S = -d.offsetTop) : (p = d.width, g = d.height, b && (x = d.offsetLeft, S = d.offsetTop));
  }
  if (Uc(f) <= 0) {
    const b = f.ownerDocument, _ = b.body, w = getComputedStyle(_), R = b.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, E = Math.abs(f.clientWidth - _.clientWidth - R), T = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? E / 2 : E;
    T <= cA && (p -= T);
  }
  return {
    width: p,
    height: g,
    x,
    y: S
  };
}
function fA(n, o) {
  const r = Wo(n, !0, o === "fixed"), a = r.top + n.clientTop, u = r.left + n.clientLeft, f = Jl(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, g = u * f.x, x = a * f.y;
  return {
    width: d,
    height: p,
    x: g,
    y: x
  };
}
function Q0(n, o, r) {
  let a;
  if (o === "viewport" || o === "layoutViewport")
    a = sA(n, r, o);
  else if (o === "document")
    a = uA(Ui(n));
  else if (Xn(o))
    a = fA(o, r);
  else {
    const u = cC(n);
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
  let a = da(n, [], !1).filter((p) => Xn(p) && lr(p) !== "body"), u = null;
  const f = Qn(n).position === "fixed";
  let d = f ? Jo(n) : n;
  for (; Xn(d) && !fa(d); ) {
    const p = Qn(d), g = mg(d), x = u ? u.position : f ? "fixed" : "";
    !g && (x === "fixed" || x === "absolute" && p.position === "static") ? a = a.filter((h) => h !== d) : u = p, d = Jo(d);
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
  const d = [...r === "clippingAncestors" ? zc(o) ? [] : dA(o, this._c) : [].concat(r), a], p = Q0(o, d[0], u);
  let g = p.top, x = p.right, S = p.bottom, h = p.left;
  for (let b = 1; b < d.length; b++) {
    const _ = Q0(o, d[b], u);
    g = Ei(_.top, g), x = xo(_.right, x), S = xo(_.bottom, S), h = Ei(_.left, h);
  }
  return {
    width: x - h,
    height: S - g,
    x: h,
    y: g
  };
}
function gA(n) {
  const {
    width: o,
    height: r
  } = uC(n);
  return {
    width: o,
    height: r
  };
}
function mA(n, o, r) {
  const a = Co(o), u = Ui(o), f = r === "fixed", d = Wo(n, !0, f, o);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const g = Ti(0);
  if ((a || !f) && ((lr(o) !== "body" || jc(u)) && (p = Pc(o)), a)) {
    const b = Wo(o, !0, f, o);
    g.x = b.x + o.clientLeft, g.y = b.y + o.clientTop;
  }
  !a && u && (g.x = Uc(u));
  const x = u && !a && !f ? sC(u, p) : Ti(0), S = d.left + p.scrollLeft - g.x - x.x, h = d.top + p.scrollTop - g.y - x.y;
  return {
    x: S,
    y: h,
    width: d.width,
    height: d.height
  };
}
function Jd(n) {
  return Qn(n).position === "static";
}
function Z0(n, o) {
  if (!Co(n) || Qn(n).position === "fixed")
    return null;
  if (o)
    return o(n);
  let r = n.offsetParent;
  return Ui(n) === r && (r = r.ownerDocument.body), r;
}
function fC(n, o) {
  const r = It(n);
  if (zc(n))
    return r;
  if (!Co(n)) {
    let u = Jo(n);
    for (; u && !fa(u); ) {
      if (Xn(u) && !Jd(u))
        return u;
      u = Jo(u);
    }
    return r;
  }
  let a = Z0(n, o);
  for (; a && eA(a) && Jd(a); )
    a = Z0(a, o);
  return a && fa(a) && Jd(a) && !mg(a) ? r : a || iA(n) || r;
}
const vA = async function(n) {
  const o = this.getOffsetParent || fC, r = this.getDimensions, a = await r(n.floating);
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
  return Qn(n).direction === "rtl";
}
const yA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: rA,
  getDocumentElement: Ui,
  getClippingRect: pA,
  getOffsetParent: fC,
  getElementRects: vA,
  getClientRects: aA,
  getDimensions: gA,
  getScale: Jl,
  isElement: Xn,
  isRTL: hA
};
function dC(n, o) {
  return n.x === o.x && n.y === o.y && n.width === o.width && n.height === o.height;
}
function xA(n, o, r) {
  let a = null, u;
  const f = Ui(n);
  function d() {
    var S;
    clearTimeout(u), (S = a) == null || S.disconnect(), a = null;
  }
  function p(S, h) {
    S === void 0 && (S = !1), h === void 0 && (h = 1), d();
    const b = n.getBoundingClientRect(), {
      left: _,
      top: w,
      width: R,
      height: E
    } = b;
    if (S || o(), !R || !E)
      return;
    const T = nc(w), A = nc(f.clientWidth - (_ + R)), j = nc(f.clientHeight - (w + E)), U = nc(_), B = {
      rootMargin: -T + "px " + -A + "px " + -j + "px " + -U + "px",
      threshold: Ei(0, xo(1, h)) || 1
    };
    let H = !0;
    function Y(te) {
      const ie = te[0].intersectionRatio;
      if (!dC(b, n.getBoundingClientRect()))
        return p();
      if (ie !== h) {
        if (!H)
          return p();
        ie ? p(!1, ie) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      H = !1;
    }
    try {
      a = new IntersectionObserver(Y, {
        ...B,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(Y, B);
    }
    a.observe(n);
  }
  const g = It(n), x = () => p(r);
  return g.addEventListener("resize", x), p(!0), () => {
    g.removeEventListener("resize", x), d();
  };
}
function bA(n, o, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: g = !1
  } = a, x = hg(n), S = u || f ? [...x ? da(x) : [], ...o ? da(o) : []] : [];
  S.forEach((T) => {
    u && T.addEventListener("scroll", r), f && T.addEventListener("resize", r);
  });
  const h = x && p ? xA(x, r, f) : null;
  let b = -1, _ = null;
  d && (_ = new ResizeObserver((T) => {
    let [A] = T;
    A && A.target === x && _ && o && (_.unobserve(o), cancelAnimationFrame(b), b = requestAnimationFrame(() => {
      var j;
      (j = _) == null || j.observe(o);
    })), r();
  }), x && !g && _.observe(x), o && _.observe(o));
  let w, R = g ? Wo(n) : null;
  g && E();
  function E() {
    const T = Wo(n);
    R && !dC(R, T) && r(), R = T, w = requestAnimationFrame(E);
  }
  return r(), () => {
    var T;
    S.forEach((A) => {
      u && A.removeEventListener("scroll", r), f && A.removeEventListener("resize", r);
    }), h == null || h(), (T = _) == null || T.disconnect(), _ = null, g && cancelAnimationFrame(w);
  };
}
const SA = QD, CA = ZD, _A = KD, RA = WD, wA = YD, J0 = FD, EA = JD, TA = (n, o, r) => {
  const a = /* @__PURE__ */ new Map(), u = r ?? {}, f = {
    ...yA,
    ...u.platform,
    _c: a
  };
  return qD(n, o, {
    ...u,
    platform: f
  });
};
var OA = typeof document < "u", MA = function() {
}, sc = OA ? y.useLayoutEffect : MA;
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
function pC(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function W0(n, o) {
  const r = pC(n);
  return Math.round(o * r) / r;
}
function Wd(n) {
  const o = y.useRef(n);
  return sc(() => {
    o.current = n;
  }), o;
}
function DA(n) {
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
    open: x
  } = n, [S, h] = y.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: o,
    middlewareData: {},
    isPositioned: !1
  }), [b, _] = y.useState(a);
  xc(b, a) || _(a);
  const [w, R] = y.useState(null), [E, T] = y.useState(null), A = y.useCallback((J) => {
    J !== B.current && (B.current = J, R(J));
  }, []), j = y.useCallback((J) => {
    J !== H.current && (H.current = J, T(J));
  }, []), U = f || w, N = d || E, B = y.useRef(null), H = y.useRef(null), Y = y.useRef(S), te = g != null, ie = Wd(g), se = Wd(u), W = Wd(x), z = y.useCallback(() => {
    if (!B.current || !H.current)
      return;
    const J = {
      placement: o,
      strategy: r,
      middleware: b
    };
    se.current && (J.platform = se.current), TA(B.current, H.current, J).then((ce) => {
      const oe = {
        ...ce,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: W.current !== !1
      };
      q.current && !xc(Y.current, oe) && (Y.current = oe, ln.flushSync(() => {
        h(oe);
      }));
    });
  }, [b, o, r, se, W]);
  sc(() => {
    x === !1 && Y.current.isPositioned && (Y.current.isPositioned = !1, h((J) => ({
      ...J,
      isPositioned: !1
    })));
  }, [x]);
  const q = y.useRef(!1);
  sc(() => (q.current = !0, () => {
    q.current = !1;
  }), []), sc(() => {
    if (U && (B.current = U), N && (H.current = N), U && N) {
      if (ie.current)
        return ie.current(U, N, z);
      z();
    }
  }, [U, N, z, ie, te]);
  const F = y.useMemo(() => ({
    reference: B,
    floating: H,
    setReference: A,
    setFloating: j
  }), [A, j]), V = y.useMemo(() => ({
    reference: U,
    floating: N
  }), [U, N]), ne = y.useMemo(() => {
    const J = {
      position: r,
      left: 0,
      top: 0
    };
    if (!V.floating)
      return J;
    const ce = W0(V.floating, S.x), oe = W0(V.floating, S.y);
    return p ? {
      ...J,
      transform: "translate(" + ce + "px, " + oe + "px)",
      ...pC(V.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: ce,
      top: oe
    };
  }, [r, p, V.floating, S.x, S.y]);
  return y.useMemo(() => ({
    ...S,
    update: z,
    refs: F,
    elements: V,
    floatingStyles: ne
  }), [S, z, F, V, ne]);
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
      return a && o(a) ? a.current != null ? J0({
        element: a.current,
        padding: u
      }).fn(r) : {} : a ? J0({
        element: a,
        padding: u
      }).fn(r) : {};
    }
  };
}, NA = (n, o) => {
  const r = SA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, jA = (n, o) => {
  const r = CA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, zA = (n, o) => ({
  fn: EA(n).fn,
  options: [n, o]
}), PA = (n, o) => {
  const r = _A(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, UA = (n, o) => {
  const r = RA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, HA = (n, o) => {
  const r = wA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
}, $A = (n, o) => {
  const r = AA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, o]
  };
};
var LA = Object.defineProperty, yg = (n, o) => LA(n, "name", { value: o, configurable: !0 });
function Mp(n, o) {
  if (typeof n == "function")
    return n(o);
  n != null && (n.current = o);
}
yg(Mp, "setRef");
function gC(...n) {
  return (o) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Mp(u, o);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Mp(n[u], null);
        }
      };
  };
}
yg(gC, "composeRefs");
function Hc(...n) {
  return y.useCallback(gC(...n), n);
}
yg(Hc, "useComposedRefs");
var VA = Object.defineProperty, xn = (n, o) => VA(n, "name", { value: o, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function BA(n, o) {
  const r = y.createContext(o);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ xn((f) => {
    const { children: d, ...p } = f, g = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, g = y.useContext(r);
    if (g) return g;
    if (o !== void 0) return o;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return xn(u, "useContext"), [a, u];
}
xn(BA, "createContext");
// @__NO_SIDE_EFFECTS__
function mC(n, o = []) {
  let r = [];
  function a(f, d) {
    const p = y.createContext(d);
    p.displayName = f + "Context";
    const g = r.length;
    r = [...r, d];
    const x = /* @__PURE__ */ xn((h) => {
      var T;
      const { scope: b, children: _, ...w } = h, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ v.jsx(R.Provider, { value: E, children: _ });
    }, "Provider");
    x.displayName = f + "Provider";
    function S(h, b, _ = {}) {
      var T;
      const { optional: w = !1 } = _, R = ((T = b == null ? void 0 : b[n]) == null ? void 0 : T[g]) || p, E = y.useContext(R);
      if (E) return E;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return xn(S, "useContext"), [x, S];
  }
  xn(a, "createContext");
  const u = /* @__PURE__ */ xn(() => {
    const f = r.map((d) => y.createContext(d));
    return /* @__PURE__ */ xn(function(p) {
      const g = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, vC(u, ...o)];
}
xn(mC, "createContextScope");
function vC(...n) {
  const o = n[0];
  if (n.length === 1) return o;
  const r = /* @__PURE__ */ xn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ xn(function(f) {
      const d = a.reduce((p, { useScope: g, scopeName: x }) => {
        const h = g(f)[`__scope${x}`];
        return { ...p, ...h };
      }, {});
      return y.useMemo(() => ({ [`__scope${o.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = o.scopeName, r;
}
xn(vC, "composeContextScopes");
var IA = Object.defineProperty, oi = (n, o) => IA(n, "name", { value: o, configurable: !0 }), ex = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function hC(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (SC(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof ex == "function"; )
          R = ex(R._payload);
        d = GA(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? bC(d) : void 0, S = Hc(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? FA(n) : qA(n)
        );
      return u;
    }
    const h = xC(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
oi(hC, "createSlot");
var yC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kA(n) {
  const o = /* @__PURE__ */ oi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = yC, o;
}
oi(kA, "createSlottable");
var GA = /* @__PURE__ */ oi((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function xC(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = CC(f, u));
  }
  return { ...n, ...r };
}
oi(xC, "mergeProps");
function bC(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
oi(bC, "getElementRef");
function SC(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === yC;
}
oi(SC, "isSlottable");
function CC(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
oi(CC, "concatAriaDescribedby");
var qA = /* @__PURE__ */ oi((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), FA = /* @__PURE__ */ oi((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), KA = Object.defineProperty, YA = (n, o) => KA(n, "name", { value: o, configurable: !0 }), XA = [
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
], _C = XA.reduce((n, o) => {
  const r = /* @__PURE__ */ hC(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function QA(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
}
YA(QA, "dispatchDiscreteCustomEvent");
var ZA = Object.defineProperty, JA = (n, o) => ZA(n, "name", { value: o, configurable: !0 });
function RC(n) {
  const [o, r] = y.useState(void 0);
  return ot(() => {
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
            const x = d.borderBoxSize, S = Array.isArray(x) ? x[0] : x;
            p = S.inlineSize, g = S.blockSize;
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
JA(RC, "useSize");
var WA = Object.defineProperty, vo = (n, o) => WA(n, "name", { value: o, configurable: !0 }), tx = {
  Partial: "partial"
}, nx = {
  Optimized: "optimized",
  Always: "always"
}, wC = "Popper", [EC, TC] = /* @__PURE__ */ mC(wC), [e2, OC] = EC(wC), t2 = /* @__PURE__ */ vo((n) => {
  const { __scopePopper: o, children: r } = n, [a, u] = y.useState(null), [f, d] = y.useState(void 0);
  return /* @__PURE__ */ v.jsx(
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
}, "Popper"), n2 = "PopperAnchor", i2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ vo(function(o, r) {
    const { __scopePopper: a, virtualRef: u, ...f } = o, d = OC(n2, a), p = y.useRef(null), g = d.onAnchorChange, x = y.useCallback(
      (R) => {
        p.current = R, R && g(R);
      },
      [g]
    ), S = Hc(r, x), h = y.useRef(null);
    y.useEffect(() => {
      if (!u)
        return;
      const R = h.current;
      h.current = u.current, R !== h.current && g(h.current);
    });
    const b = d.placementState && $c(d.placementState), _ = b == null ? void 0 : b[0], w = b == null ? void 0 : b[1];
    return u ? null : /* @__PURE__ */ v.jsx(
      _C.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": w,
        ...f,
        ref: S
      }
    );
  }, "PopperAnchor")
), MC = "PopperContent", [o2, HN] = EC(MC), l2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ vo(function(o, r) {
    var Se, K, ee, ae, ve, Re, Oe;
    const {
      __scopePopper: a,
      side: u = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: g = 0,
      avoidCollisions: x = !0,
      collisionBoundary: S = [],
      collisionPadding: h = 0,
      sticky: b = tx.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: w = nx.Optimized,
      onPlaced: R,
      ...E
    } = o, T = OC(MC, a), [A, j] = y.useState(null), U = Hc(r, j), [N, B] = y.useState(null), H = RC(N), Y = (H == null ? void 0 : H.width) ?? 0, te = (H == null ? void 0 : H.height) ?? 0, ie = u + (d !== "center" ? "-" + d : ""), se = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, W = Array.isArray(S) ? S : [S], z = W.length > 0, q = {
      padding: se,
      boundary: W.filter(DC),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: z
    }, { refs: F, floatingStyles: V, placement: ne, isPositioned: J, middlewareData: ce } = DA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: ie,
      whileElementsMounted: /* @__PURE__ */ vo((...pt) => bA(...pt, {
        animationFrame: w === nx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        NA({ mainAxis: f + te, alignmentAxis: p }),
        x && jA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...b === tx.Partial ? { limiter: zA() } : {},
          ...q
        }),
        x && PA({ ...q }),
        UA({
          ...q,
          apply: /* @__PURE__ */ vo(({ elements: pt, rects: Qe, availableWidth: ze, availableHeight: rn }) => {
            const { width: Ro, height: An } = Qe.reference, ri = pt.floating.style;
            ri.setProperty("--radix-popper-available-width", `${ze}px`), ri.setProperty("--radix-popper-available-height", `${rn}px`), ri.setProperty("--radix-popper-anchor-width", `${Ro}px`), ri.setProperty("--radix-popper-anchor-height", `${An}px`);
          }, "apply")
        }),
        N && $A({ element: N, padding: g }),
        r2({ arrowWidth: Y, arrowHeight: te }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        HA(
          z ? { strategy: "referenceHidden", ...q } : {
            strategy: "referenceHidden",
            padding: q.padding,
            altBoundary: q.altBoundary
          }
        )
      ]
    }), oe = T.setPlacementState;
    ot(() => (oe(ne), () => {
      oe(void 0);
    }), [ne, oe]);
    const [ge, Ne] = $c(ne), $e = Yn(R);
    ot(() => {
      J && ($e == null || $e());
    }, [J, $e]);
    const D = (Se = ce.arrow) == null ? void 0 : Se.x, Z = (K = ce.arrow) == null ? void 0 : K.y, re = ((ee = ce.arrow) == null ? void 0 : ee.centerOffset) !== 0, [ue, be] = y.useState();
    return ot(() => {
      A && be(window.getComputedStyle(A).zIndex);
    }, [A]), /* @__PURE__ */ v.jsx(
      "div",
      {
        ref: F.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...V,
          transform: J ? V.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ue,
          "--radix-popper-transform-origin": [
            (ae = ce.transformOrigin) == null ? void 0 : ae.x,
            (ve = ce.transformOrigin) == null ? void 0 : ve.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = ce.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: o.dir,
        children: /* @__PURE__ */ v.jsx(
          o2,
          {
            scope: a,
            placedSide: ge,
            placedAlign: Ne,
            onArrowChange: B,
            arrowX: D,
            arrowY: Z,
            shouldHideArrow: re,
            children: /* @__PURE__ */ v.jsx(
              _C.div,
              {
                "data-side": ge,
                "data-align": Ne,
                ...E,
                ref: U,
                style: {
                  ...E.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: J ? (Oe = E.style) == null ? void 0 : Oe.animation : "none"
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
vo(DC, "isNotNull");
var r2 = /* @__PURE__ */ vo((n) => ({
  name: "transformOrigin",
  options: n,
  fn(o) {
    var E, T, A;
    const { placement: r, rects: a, middlewareData: u } = o, d = ((E = u.arrow) == null ? void 0 : E.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, g = d ? 0 : n.arrowHeight, [x, S] = $c(r), h = { start: "0%", center: "50%", end: "100%" }[S], b = (((T = u.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, _ = (((A = u.arrow) == null ? void 0 : A.y) ?? 0) + g / 2;
    let w = "", R = "";
    return x === "bottom" ? (w = d ? h : `${b}px`, R = `${-g}px`) : x === "top" ? (w = d ? h : `${b}px`, R = `${a.floating.height + g}px`) : x === "right" ? (w = `${-g}px`, R = d ? h : `${_}px`) : x === "left" && (w = `${a.floating.width + g}px`, R = d ? h : `${_}px`), { data: { x: w, y: R } };
  }
}), "transformOrigin");
function $c(n) {
  const [o, r = "center"] = n.split("-");
  return [o, r];
}
vo($c, "getSideAndAlignFromPlacement");
var a2 = Object.defineProperty, li = (n, o) => a2(n, "name", { value: o, configurable: !0 }), ix = kt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function xg(n) {
  const o = y.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const g = [];
    u = So(u), y.Children.forEach(u, (b) => {
      var _;
      if (zC(b)) {
        p = !0;
        const w = b;
        let R = "child" in w.props ? w.props.child : w.props.children;
        for (; zi(R) && typeof ix == "function"; )
          R = ix(R._payload);
        d = c2(w, R), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(b);
    }), d ? d = y.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(u) === 1 && y.isValidElement(u) && (d = u)
    );
    const x = d ? jC(d) : void 0, S = ii(a, x);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? f2(n) : s2(n)
        );
      return u;
    }
    const h = NC(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = a ? S : x), y.cloneElement(d, h);
  });
  return o.displayName = `${n}.Slot`, o;
}
li(xg, "createSlot");
var AC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function u2(n) {
  const o = /* @__PURE__ */ li((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return o.displayName = `${n}.Slottable`, o.__radixId = AC, o;
}
li(u2, "createSlottable");
var c2 = /* @__PURE__ */ li((n, o) => "child" in n.props ? y.isValidElement(o) ? y.cloneElement(o, void 0, n.props.children(o.props.children)) : null : y.isValidElement(o) ? o : null, "getSlottableElementFromSlottable");
function NC(n, o) {
  const r = { ...o };
  for (const a in o) {
    const u = n[a], f = o[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const g = f(...p);
      return u(...p), g;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = PC(f, u));
  }
  return { ...n, ...r };
}
li(NC, "mergeProps");
function jC(n) {
  var a, u;
  let o = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = o && "isReactWarning" in o && o.isReactWarning;
  return r ? n.ref : (o = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = o && "isReactWarning" in o && o.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
li(jC, "getElementRef");
function zC(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === AC;
}
li(zC, "isSlottable");
function PC(...n) {
  const o = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && o.add(a);
  return o.size > 0 ? Array.from(o).join(" ") : void 0;
}
li(PC, "concatAriaDescribedby");
var s2 = /* @__PURE__ */ li((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), f2 = /* @__PURE__ */ li((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), d2 = Object.defineProperty, p2 = (n, o) => d2(n, "name", { value: o, configurable: !0 }), g2 = [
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
  const r = /* @__PURE__ */ xg(`Primitive.${o}`), a = y.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, g = d ? r : o;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(g, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${o}`, { ...n, [o]: a };
}, {});
function m2(n, o) {
  n && ln.flushSync(() => n.dispatchEvent(o));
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
}), h2 = Object.defineProperty, UC = (n, o) => h2(n, "name", { value: o, configurable: !0 });
function y2(n, o) {
  return n.width === o.width && n.height === o.height && n.top === o.top && n.right === o.right && n.bottom === o.bottom && n.left === o.left;
}
UC(y2, "rectEquals");
function Dp(n, [o, r]) {
  return Math.min(r, Math.max(o, n));
}
UC(Dp, "clamp");
var x2 = Object.defineProperty, ke = (n, o) => x2(n, "name", { value: o, configurable: !0 }), ox = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, b2 = {
  RTL: "rtl"
}, S2 = [" ", "Enter", "ArrowUp", "ArrowDown"], C2 = [" ", "Enter"], tr = "Select", [Lc, bg, _2] = /* @__PURE__ */ KS(tr), [tl, $N] = /* @__PURE__ */ eC(tr, [
  _2,
  TC
]), Sg = TC(), [R2, _o] = tl(tr), [w2, E2] = tl(tr);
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
    dir: x,
    name: S,
    autoComplete: h,
    disabled: b,
    required: _,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: R
  } = n, E = Sg(o), [T, A] = y.useState(null), [j, U] = y.useState(null), [N, B] = y.useState(!1), H = nC(x), [Y, te] = mc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: tr
  }), [ie, se] = mc({
    prop: d,
    defaultProp: p,
    onChange: g,
    caller: tr
  }), W = y.useRef(null), z = y.useRef(!1), [q, F] = y.useState(null), V = /* @__PURE__ */ ke((re) => {
    F({
      value: re,
      hasConsumerStoppedPropagation: z.current
    }), se(re);
  }, "handleUserSelect"), ne = y.useRef(ie);
  y.useEffect(() => {
    const re = w ? T == null ? void 0 : T.ownerDocument.getElementById(w) : T == null ? void 0 : T.form;
    if (re instanceof HTMLFormElement) {
      const ue = /* @__PURE__ */ ke(() => se(ne.current), "reset");
      return re.addEventListener("reset", ue), () => re.removeEventListener("reset", ue);
    }
  }, [w, T, se]);
  const J = T ? !!w || !!T.closest("form") : !0, [ce, oe] = y.useState(/* @__PURE__ */ new Set()), ge = er(), Ne = Array.from(ce).map((re) => re.props.value).join(";"), $e = y.useCallback((re) => {
    oe((ue) => new Set(ue).add(re));
  }, []), D = y.useCallback((re) => {
    oe((ue) => {
      const be = new Set(ue);
      return be.delete(re), be;
    });
  }, []), Z = {
    required: _,
    trigger: T,
    onTriggerChange: A,
    valueNode: j,
    onValueNodeChange: U,
    valueNodeHasChildren: N,
    onValueNodeHasChildrenChange: B,
    contentId: ge,
    value: ie,
    onValueChange: se,
    hasConsumerStoppedPropagationRef: z,
    userSelection: q,
    onUserSelect: V,
    open: Y,
    onOpenChange: te,
    dir: H,
    triggerPointerDownPosRef: W,
    disabled: b,
    name: S,
    autoComplete: h,
    form: w,
    nativeOptions: ce,
    nativeSelectKey: Ne,
    isFormControl: J
  };
  return /* @__PURE__ */ v.jsx(t2, { ...E, children: /* @__PURE__ */ v.jsx(R2, { scope: o, ...Z, children: /* @__PURE__ */ v.jsx(Lc.Provider, { scope: o, children: /* @__PURE__ */ v.jsx(
    w2,
    {
      scope: o,
      onNativeOptionAdd: $e,
      onNativeOptionRemove: D,
      children: VC(R) ? R(Z) : r
    }
  ) }) }) });
}
ke(HC, "SelectProvider");
var T2 = /* @__PURE__ */ ke((n) => {
  const { __scopeSelect: o, children: r, ...a } = n;
  return /* @__PURE__ */ v.jsx(
    HC,
    {
      __scopeSelect: o,
      ...a,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        r,
        u ? /* @__PURE__ */ v.jsx(
          J2,
          {
            __scopeSelect: o
          }
        ) : null
      ] })
    }
  );
}, "Select"), O2 = "SelectTrigger", M2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, disabled: u = !1, ...f } = o, d = Sg(a), p = _o(O2, a), g = p.disabled || u, x = ii(r, p.onTriggerChange), S = bg(a), h = y.useRef("touch"), [b, _, w] = Cg((E) => {
      const T = S().filter((U) => !U.disabled), A = T.find((U) => U.value === p.value), j = _g(T, E, A);
      j !== void 0 && p.onUserSelect(j.value);
    }), R = /* @__PURE__ */ ke((E) => {
      g || (p.onOpenChange(!0), w()), E && (p.triggerPointerDownPosRef.current = {
        x: Math.round(E.pageX),
        y: Math.round(E.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ v.jsx(i2, { asChild: !0, ...d, children: /* @__PURE__ */ v.jsx(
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
        "data-placeholder": ma(p.value) ? "" : void 0,
        ...f,
        ref: x,
        onClick: tt(f.onClick, (E) => {
          E.currentTarget.focus(), h.current !== "mouse" && R(E);
        }),
        onPointerDown: tt(f.onPointerDown, (E) => {
          h.current = E.pointerType;
          const T = E.target;
          T.hasPointerCapture(E.pointerId) && T.releasePointerCapture(E.pointerId), E.button === 0 && E.ctrlKey === !1 && E.pointerType === "mouse" && (R(E), E.preventDefault());
        }),
        onKeyDown: tt(f.onKeyDown, (E) => {
          const T = b.current !== "";
          !(E.ctrlKey || E.altKey || E.metaKey) && E.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = E.isPropagationStopped(), _(E.key)), !(T && E.key === " ") && S2.includes(E.key) && (R(), E.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), D2 = "SelectValue", A2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, className: u, style: f, children: d, placeholder: p = "", ...g } = o, x = _o(D2, a), { onValueNodeHasChildrenChange: S } = x, h = d !== void 0, b = ii(r, x.onValueNodeChange);
    ot(() => {
      S(h);
    }, [S, h]);
    const _ = ma(x.value);
    return /* @__PURE__ */ v.jsx(
      Hi.span,
      {
        ...g,
        asChild: _ ? !1 : g.asChild,
        ref: b,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ v.jsx(y.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), N2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, children: u, ...f } = o;
    return /* @__PURE__ */ v.jsx(Hi.span, { "aria-hidden": !0, ...f, ref: r, children: u || "▼" });
  }, "SelectIcon")
), j2 = "SelectPortal", [z2, P2] = tl(j2, {
  forceMount: void 0
}), U2 = /* @__PURE__ */ ke((n) => {
  const { __scopeSelect: o, forceMount: r, ...a } = n;
  return /* @__PURE__ */ v.jsx(z2, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ v.jsx(CS, { asChild: !0, ...a }) });
}, "SelectPortal"), el = "SelectContent", H2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const a = P2(el, o.__scopeSelect), { forceMount: u = a.forceMount, ...f } = o, d = _o(el, o.__scopeSelect), [p, g] = y.useState();
    return ot(() => {
      g(new DocumentFragment());
    }, []), /* @__PURE__ */ v.jsx(Tc, { present: u || d.open, children: ({ present: x }) => x ? /* @__PURE__ */ v.jsx(V2, { ...f, ref: r }) : /* @__PURE__ */ v.jsx($2, { ...f, fragment: p }) });
  }, "SelectContent")
), $2 = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ ke(function(o, r) {
  const { __scopeSelect: a, children: u, fragment: f } = o;
  return f ? ln.createPortal(
    /* @__PURE__ */ v.jsx($C, { scope: a, children: /* @__PURE__ */ v.jsx(Lc.Slot, { scope: a, children: /* @__PURE__ */ v.jsx("div", { ref: r, children: u }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), En = 10, [$C, Vc] = tl(el), L2 = /* @__PURE__ */ xg("SelectContent.RemoveScroll"), V2 = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a } = o, {
      position: u = ox.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: g,
      sideOffset: x,
      align: S,
      alignOffset: h,
      arrowPadding: b,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: R,
      hideWhenDetached: E,
      avoidCollisions: T,
      //
      ...A
    } = o, j = _o(el, a), [U, N] = y.useState(null), [B, H] = y.useState(null), Y = ii(r, N), [te, ie] = y.useState(null), [se, W] = y.useState(
      null
    ), z = bg(a), [q, F] = y.useState(!1), V = y.useRef(!1), ne = y.useRef(!1), J = y.useRef(!1);
    y.useEffect(() => {
      if (U) {
        const K = U.ownerDocument;
        return Dc(/* @__PURE__ */ new Set([U]), K.body);
      }
    }, [U]), Mc();
    const ce = y.useCallback(
      (K) => {
        const [ee, ...ae] = z().map((Oe) => Oe.ref.current), [ve] = ae.slice(-1), Re = document.activeElement;
        for (const Oe of K)
          if (Oe === Re || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === ee && B && (B.scrollTop = 0), Oe === ve && B && (B.scrollTop = B.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Re)) return;
      },
      [z, B]
    ), oe = y.useCallback(
      () => ce([te, U]),
      [ce, te, U]
    );
    y.useEffect(() => {
      q && oe();
    }, [q, oe]);
    const { onOpenChange: ge, triggerPointerDownPosRef: Ne } = j;
    y.useEffect(() => {
      if (U) {
        let K = { x: 0, y: 0 };
        const ee = /* @__PURE__ */ ke((ve) => {
          var Re, Oe;
          K = {
            x: Math.abs(Math.round(ve.pageX) - (((Re = Ne.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(ve.pageY) - (((Oe = Ne.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ ke((ve) => {
          K.x <= 10 && K.y <= 10 ? ve.preventDefault() : ve.composedPath().includes(U) || ge(!1), document.removeEventListener("pointermove", ee), Ne.current = null;
        }, "handlePointerUp");
        return Ne.current !== null && (document.addEventListener("pointermove", ee), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ee), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [U, ge, Ne]), y.useEffect(() => {
      const K = /* @__PURE__ */ ke(() => ge(!1), "close");
      return window.addEventListener("blur", K), window.addEventListener("resize", K), () => {
        window.removeEventListener("blur", K), window.removeEventListener("resize", K);
      };
    }, [ge]);
    const [$e, D] = Cg((K) => {
      const ee = z().filter((Re) => !Re.disabled), ae = ee.find((Re) => Re.ref.current === document.activeElement), ve = _g(ee, K, ae);
      ve && setTimeout(() => {
        var Re;
        return (Re = ve.ref.current) == null ? void 0 : Re.focus();
      });
    }), Z = y.useCallback(
      (K, ee, ae) => {
        const ve = !ne.current;
        ve && (ne.current = !0);
        const Re = !V.current && !ae;
        j.value !== void 0 && j.value === ee || Re ? (ie(K), Re && (V.current = !0)) : ve && ie(K);
      },
      [j.value]
    ), re = y.useCallback(() => U == null ? void 0 : U.focus(), [U]), ue = y.useCallback(
      (K, ee, ae) => {
        if (!K) return;
        const ve = !J.current;
        ve && (J.current = !0);
        const Re = !V.current && !ae;
        (j.value !== void 0 && j.value === ee || Re || ve) && W(K);
      },
      [j.value]
    ), be = u === ox.Popper ? lx : B2, Se = be === lx ? {
      side: g,
      sideOffset: x,
      align: S,
      alignOffset: h,
      arrowPadding: b,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: R,
      hideWhenDetached: E,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ v.jsx(
      $C,
      {
        scope: a,
        content: U,
        viewport: B,
        onViewportChange: H,
        itemRefCallback: Z,
        selectedItem: te,
        onItemLeave: re,
        itemTextRefCallback: ue,
        focusSelectedItem: oe,
        selectedItemText: se,
        position: u,
        isPositioned: q,
        searchRef: $e,
        children: /* @__PURE__ */ v.jsx(wc, { as: L2, allowPinchZoom: !0, children: /* @__PURE__ */ v.jsx(
          oS,
          {
            asChild: !0,
            trapped: j.open,
            onMountAutoFocus: (K) => {
              K.preventDefault();
            },
            onUnmountAutoFocus: tt(f, (K) => {
              var ee;
              (ee = j.trigger) == null || ee.focus({ preventScroll: !0 }), K.preventDefault();
            }),
            children: /* @__PURE__ */ v.jsx(
              Kb,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (K) => K.preventDefault(),
                onDismiss: () => j.onOpenChange(!1),
                children: /* @__PURE__ */ v.jsx(
                  be,
                  {
                    role: "listbox",
                    id: j.contentId,
                    "data-state": j.open ? "open" : "closed",
                    dir: j.dir,
                    onContextMenu: (K) => K.preventDefault(),
                    ...A,
                    ...Se,
                    onPlaced: () => F(!0),
                    ref: Y,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...A.style
                    },
                    onKeyDown: tt(A.onKeyDown, (K) => {
                      const ee = K.ctrlKey || K.altKey || K.metaKey;
                      if (K.key === "Tab" && K.preventDefault(), !ee && K.key.length === 1 && D(K.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(K.key)) {
                        let ve = z().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(K.key) && (ve = ve.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(K.key)) {
                          const Re = K.target, Oe = ve.indexOf(Re);
                          ve = ve.slice(Oe + 1);
                        }
                        setTimeout(() => ce(ve)), K.preventDefault();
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
), B2 = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ ke(function(o, r) {
  const { __scopeSelect: a, onPlaced: u, ...f } = o, d = _o(el, a), p = Vc(el, a), [g, x] = y.useState(null), [S, h] = y.useState(null), b = ii(r, h), _ = bg(a), w = y.useRef(!1), R = y.useRef(!0), { viewport: E, selectedItem: T, selectedItemText: A, focusSelectedItem: j } = p, U = y.useCallback(() => {
    if (d.trigger && d.valueNode && g && S && E && T && A) {
      const Y = d.trigger.getBoundingClientRect(), te = S.getBoundingClientRect(), ie = d.valueNode.getBoundingClientRect(), se = A.getBoundingClientRect();
      if (d.dir !== b2.RTL) {
        const ae = se.left - te.left, ve = ie.left - ae, Re = Y.left - ve, Oe = Y.width + Re, pt = Math.max(Oe, te.width), Qe = window.innerWidth - En, ze = Dp(ve, [
          En,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(En, Qe - pt)
        ]);
        g.style.minWidth = Oe + "px", g.style.left = ze + "px";
      } else {
        const ae = te.right - se.right, ve = window.innerWidth - ie.right - ae, Re = window.innerWidth - Y.right - ve, Oe = Y.width + Re, pt = Math.max(Oe, te.width), Qe = window.innerWidth - En, ze = Dp(ve, [
          En,
          Math.max(En, Qe - pt)
        ]);
        g.style.minWidth = Oe + "px", g.style.right = ze + "px";
      }
      const W = _(), z = window.innerHeight - En * 2, q = E.scrollHeight, F = window.getComputedStyle(S), V = parseInt(F.borderTopWidth, 10), ne = parseInt(F.paddingTop, 10), J = parseInt(F.borderBottomWidth, 10), ce = parseInt(F.paddingBottom, 10), oe = V + ne + q + ce + J, ge = Math.min(T.offsetHeight * 5, oe), Ne = window.getComputedStyle(E), $e = parseInt(Ne.paddingTop, 10), D = parseInt(Ne.paddingBottom, 10), Z = Y.top + Y.height / 2 - En, re = z - Z, ue = T.offsetHeight / 2, be = T.offsetTop + ue, Se = V + ne + be, K = oe - Se;
      if (Se <= Z) {
        const ae = W.length > 0 && T === W[W.length - 1].ref.current;
        g.style.bottom = "0px";
        const ve = S.clientHeight - E.offsetTop - E.offsetHeight, Re = Math.max(
          re,
          ue + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? D : 0) + ve + J
        ), Oe = Se + Re;
        g.style.height = Oe + "px";
      } else {
        const ae = W.length > 0 && T === W[0].ref.current;
        g.style.top = "0px";
        const Re = Math.max(
          Z,
          V + E.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? $e : 0) + ue
        ) + K;
        g.style.height = Re + "px", E.scrollTop = Se - Z + E.offsetTop;
      }
      g.style.margin = `${En}px 0`, g.style.minHeight = ge + "px", g.style.maxHeight = z + "px", u == null || u(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    g,
    S,
    E,
    T,
    A,
    d.dir,
    u
  ]);
  ot(() => U(), [U]);
  const [N, B] = y.useState();
  ot(() => {
    S && B(window.getComputedStyle(S).zIndex);
  }, [S]);
  const H = y.useCallback(
    (Y) => {
      Y && R.current === !0 && (U(), j == null || j(), R.current = !1);
    },
    [U, j]
  );
  return /* @__PURE__ */ v.jsx(
    I2,
    {
      scope: a,
      contentWrapper: g,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: H,
      children: /* @__PURE__ */ v.jsx(
        "div",
        {
          ref: x,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: N
          },
          children: /* @__PURE__ */ v.jsx(
            Hi.div,
            {
              ...f,
              ref: b,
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
}, "SelectItemAlignedPosition")), lx = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ ke(function(o, r) {
  const {
    __scopeSelect: a,
    align: u = "start",
    collisionPadding: f = En,
    ...d
  } = o, p = Sg(a);
  return /* @__PURE__ */ v.jsx(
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
}, "SelectPopperPosition")), [I2, k2] = tl(el, {}), rx = "SelectViewport", G2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, nonce: u, ...f } = o, d = Vc(rx, a), p = k2(rx, a), g = ii(r, d.onViewportChange), x = y.useRef(0);
    return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ v.jsx(Lc.Slot, { scope: a, children: /* @__PURE__ */ v.jsx(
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
          onScroll: tt(f.onScroll, (S) => {
            const h = S.currentTarget, { contentWrapper: b, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && b) {
              const w = Math.abs(x.current - h.scrollTop);
              if (w > 0) {
                const R = window.innerHeight - En * 2, E = parseFloat(b.style.minHeight), T = parseFloat(b.style.height), A = Math.max(E, T);
                if (A < R) {
                  const j = A + w, U = Math.min(R, j), N = j - U;
                  b.style.height = U + "px", b.style.bottom === "0px" && (h.scrollTop = N > 0 ? N : 0, b.style.justifyContent = "flex-end");
                }
              }
            }
            x.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), q2 = "SelectGroup", [LN, VN] = tl(q2), Ap = "SelectItem", [F2, LC] = tl(Ap), K2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const {
      __scopeSelect: a,
      value: u,
      disabled: f = !1,
      textValue: d,
      ...p
    } = o, g = _o(Ap, a), x = Vc(Ap, a), S = g.value === u, [h, b] = y.useState(d ?? ""), [_, w] = y.useState(!1), R = Yn(
      (U) => {
        var N;
        return (N = x.itemRefCallback) == null ? void 0 : N.call(x, U, u, f);
      }
    ), E = ii(r, R), T = er(), A = y.useRef("touch");
    function j(U) {
      g.hasConsumerStoppedPropagationRef.current = U.isPropagationStopped(), g.onUserSelect(u), g.onOpenChange(!1);
    }
    return ke(j, "handleSelect"), /* @__PURE__ */ v.jsx(
      F2,
      {
        scope: a,
        value: u,
        disabled: f,
        textId: T,
        isSelected: S,
        onItemTextChange: y.useCallback((U) => {
          b((N) => N || ((U == null ? void 0 : U.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ v.jsx(
          Lc.ItemSlot,
          {
            scope: a,
            value: u,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ v.jsx(
              Hi.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": S && _,
                "data-state": S ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: E,
                onFocus: tt(p.onFocus, () => w(!0)),
                onBlur: tt(p.onBlur, () => w(!1)),
                onClick: tt(p.onClick, (U) => {
                  f || A.current !== "mouse" && j(U);
                }),
                onPointerUp: tt(p.onPointerUp, (U) => {
                  f || A.current === "mouse" && j(U);
                }),
                onPointerDown: tt(p.onPointerDown, (U) => {
                  A.current = U.pointerType;
                }),
                onPointerMove: tt(p.onPointerMove, (U) => {
                  var N;
                  A.current = U.pointerType, f ? (N = x.onItemLeave) == null || N.call(x) : A.current === "mouse" && U.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: tt(p.onPointerLeave, (U) => {
                  var N;
                  U.currentTarget === document.activeElement && ((N = x.onItemLeave) == null || N.call(x));
                }),
                onKeyDown: tt(p.onKeyDown, (U) => {
                  var B;
                  f || U.target !== U.currentTarget || ((B = x.searchRef) == null ? void 0 : B.current) !== "" && U.key === " " || (C2.includes(U.key) && j(U), U.key === " " && U.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ic = "SelectItemText", Y2 = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, className: u, style: f, ...d } = o, p = _o(ic, a), g = Vc(ic, a), x = LC(ic, a), S = E2(ic, a), [h, b] = y.useState(null), _ = Yn(
      (j) => {
        var U;
        return (U = g.itemTextRefCallback) == null ? void 0 : U.call(g, j, x.value, x.disabled);
      }
    ), w = ii(
      r,
      b,
      x.onItemTextChange,
      _
    ), R = h == null ? void 0 : h.textContent, E = y.useMemo(
      () => /* @__PURE__ */ v.jsx("option", { value: x.value, disabled: x.disabled, children: R }, x.value),
      [x.disabled, x.value, R]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: A } = S;
    return ot(() => (T(E), () => A(E)), [T, A, E]), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(Hi.span, { id: x.textId, ...d, ref: w }),
      x.isSelected && p.valueNode && !p.valueNodeHasChildren && !ma(p.value) ? ln.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), X2 = "SelectItemIndicator", Q2 = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ke(function(o, r) {
    const { __scopeSelect: a, ...u } = o;
    return LC(X2, a).isSelected ? /* @__PURE__ */ v.jsx(Hi.span, { "aria-hidden": !0, ...u, ref: r }) : null;
  }, "SelectItemIndicator")
), Z2 = "SelectBubbleInput", J2 = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ke(function({ __scopeSelect: o, ...r }, a) {
    const u = _o(Z2, o), { value: f, onValueChange: d, required: p, disabled: g, name: x, autoComplete: S, form: h, userSelection: b } = u, { nativeOptions: _, nativeSelectKey: w } = u, R = y.useRef(null), E = ii(a, R), T = f ?? "", A = y.useRef(T), j = y.useRef(b), U = y.useRef(!1), N = Array.from(_).some(
      (B) => (B.props.value ?? "") === ""
    );
    return y.useEffect(() => {
      const B = R.current;
      if (!B) return;
      const H = window.HTMLSelectElement.prototype, te = Object.getOwnPropertyDescriptor(
        H,
        "value"
      ).set, ie = b !== null && b !== j.current;
      j.current = b;
      const se = A.current !== T;
      A.current = T;
      const W = ie && se;
      if (ie && !se && b.value !== T && !b.hasConsumerStoppedPropagation && te) {
        U.current = !0;
        try {
          te.call(B, b.value), B.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          U.current = !1, te.call(B, T);
        }
        return;
      }
      const z = W && !b.hasConsumerStoppedPropagation;
      if (se && te) {
        const q = new Event("change", { bubbles: z });
        te.call(B, T), B.dispatchEvent(q);
      }
    }, [T, b]), /* @__PURE__ */ v.jsxs(
      Hi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: x,
        autoComplete: S,
        disabled: g,
        form: h,
        onChange: (B) => {
          U.current || d(B.target.value);
        },
        ...r,
        style: { ...v2, ...r.style },
        ref: E,
        defaultValue: T,
        children: [
          ma(f) && !N ? /* @__PURE__ */ v.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function VC(n) {
  return typeof n == "function";
}
ke(VC, "isFunction");
function ma(n) {
  return n === "" || n === void 0;
}
ke(ma, "shouldShowPlaceholder");
function Cg(n) {
  const o = Yn(n), r = y.useRef(""), a = y.useRef(0), u = y.useCallback(
    (d) => {
      const p = r.current + d;
      o(p);
      function g(x) {
        r.current = x, window.clearTimeout(a.current), x !== "" && (a.current = window.setTimeout(() => g(""), 1e3));
      }
      ke(g, "updateSearch"), g(p);
    },
    [o]
  ), f = y.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return y.useEffect(() => () => window.clearTimeout(a.current), []), [r, u, f];
}
ke(Cg, "useTypeaheadSearch");
function _g(n, o, r) {
  const u = o.length > 1 && Array.from(o).every((x) => x === o[0]) ? o[0] : o, f = r ? n.indexOf(r) : -1;
  let d = BC(n, Math.max(f, 0));
  u.length === 1 && (d = d.filter((x) => x !== r));
  const g = d.find(
    (x) => x.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return g !== r ? g : void 0;
}
ke(_g, "findNextItem");
function BC(n, o) {
  return n.map((r, a) => n[(o + a) % n.length]);
}
ke(BC, "wrapArray");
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
function IC(n, o) {
  if (n && n.length > 0)
    return n.map((a) => ({
      value: String(a.value),
      label: a.label,
      disabled: a.disabled
    }));
  const r = [];
  return ra.Children.forEach(o, (a) => {
    if (ra.isValidElement(a)) {
      if (a.type === ra.Fragment) {
        const u = a.props;
        r.push(...IC(void 0, u.children));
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
const Ie = ra.forwardRef(
  function({ className: o = "", variant: r = "secondary", ...a }, u) {
    return /* @__PURE__ */ v.jsx("button", { ref: u, className: `pm-button pm-button--${r} ${o}`.trim(), ...a });
  }
);
function Xe({ className: n = "", ...o }) {
  return /* @__PURE__ */ v.jsx("input", { className: `pm-input ${n}`.trim(), ...o });
}
function Fn({
  className: n = "",
  value: o,
  defaultValue: r,
  onChange: a,
  onValueChange: u,
  disabled: f,
  required: d,
  name: p,
  id: g,
  placeholder: x,
  options: S,
  children: h,
  "aria-label": b,
  "aria-labelledby": _,
  "aria-describedby": w,
  "aria-invalid": R,
  title: E,
  tabIndex: T,
  autoFocus: A
}) {
  const j = IC(S, h), U = ep(o), N = ep(r);
  function B(H) {
    const Y = eN(H);
    u == null || u(Y), a && a({
      target: { value: Y, name: p ?? "" },
      currentTarget: { value: Y, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ v.jsxs(
    T2,
    {
      value: U,
      defaultValue: N,
      onValueChange: B,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ v.jsxs(
          M2,
          {
            id: g,
            className: `pm-input pm-select ${n}`.trim(),
            "aria-label": b,
            "aria-labelledby": _,
            "aria-describedby": w,
            "aria-invalid": R,
            title: E,
            tabIndex: T,
            autoFocus: A,
            children: [
              /* @__PURE__ */ v.jsx(A2, { placeholder: x }),
              /* @__PURE__ */ v.jsx(N2, { className: "pm-select-icon", children: /* @__PURE__ */ v.jsx(xE, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ v.jsx(U2, { children: /* @__PURE__ */ v.jsx(H2, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ v.jsx(G2, { className: "pm-select-viewport", children: j.map((H, Y) => {
          const te = ep(H.value) ?? Rg;
          return /* @__PURE__ */ v.jsxs(
            K2,
            {
              value: te,
              disabled: H.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ v.jsx(Q2, { className: "pm-select-indicator", children: /* @__PURE__ */ v.jsx(yE, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ v.jsx(Y2, { children: H.label })
              ]
            },
            `${te}-${Y}`
          );
        }) }) }) })
      ]
    }
  );
}
function mo({ tone: n, children: o }) {
  return /* @__PURE__ */ v.jsx("span", { className: `pm-badge pm-badge--${n}`, children: o });
}
function tN({ children: n, onClick: o }) {
  return /* @__PURE__ */ v.jsx("button", { type: "button", className: "pm-table-link", onClick: o, children: n });
}
const wg = oD, nN = wO, iN = MO;
function Eg({ title: n, description: o, closeLabel: r, kind: a = "modal", children: u }) {
  return /* @__PURE__ */ v.jsxs(rD, { children: [
    /* @__PURE__ */ v.jsx(aD, { className: "pm-overlay" }),
    /* @__PURE__ */ v.jsxs(sD, { className: a === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ v.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ v.jsxs("div", { children: [
          /* @__PURE__ */ v.jsx(pD, { children: n }),
          /* @__PURE__ */ v.jsx(gD, { children: o })
        ] }),
        /* @__PURE__ */ v.jsx(vD, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ v.jsx(_E, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "pm-dialog-body", children: u })
    ] })
  ] });
}
function oN({ title: n, description: o, children: r }) {
  return /* @__PURE__ */ v.jsxs(EO, { children: [
    /* @__PURE__ */ v.jsx(TO, { className: "pm-overlay" }),
    /* @__PURE__ */ v.jsxs(OO, { className: "pm-alert", children: [
      /* @__PURE__ */ v.jsx(DO, { children: n }),
      /* @__PURE__ */ v.jsx(AO, { children: o }),
      r
    ] })
  ] });
}
let oc = 0;
const kC = "praxis.console.inspectorWidth";
function ax() {
  try {
    const n = window.localStorage.getItem(kC);
    if (!n) return;
    const o = Number(n);
    if (Number.isFinite(o)) return Math.min(720, Math.max(340, Math.round(o)));
  } catch {
  }
}
function ux(n) {
  try {
    window.localStorage.setItem(kC, String(n));
  } catch {
  }
}
function lN({ open: n, title: o, description: r, collapseLabel: a, onClose: u, children: f }) {
  const d = y.useRef(null), [p, g] = y.useState(!1);
  y.useEffect(() => {
    if (!n) return;
    oc += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const h = ax();
    h && document.documentElement.style.setProperty("--praxis-inspector-width", `${h}px`);
    function b(_) {
      _.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || u());
    }
    return window.addEventListener("keydown", b), () => {
      window.removeEventListener("keydown", b), oc = Math.max(0, oc - 1), oc === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, u]);
  function x(h) {
    var T;
    h.preventDefault();
    const b = h.clientX, _ = ((T = d.current) == null ? void 0 : T.getBoundingClientRect().width) || ax() || 460;
    let w = _;
    g(!0);
    function R(A) {
      w = Math.min(720, Math.max(340, Math.round(_ + (b - A.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${w}px`);
    }
    function E() {
      g(!1), ux(w), window.removeEventListener("mousemove", R), window.removeEventListener("mouseup", E);
    }
    window.addEventListener("mousemove", R), window.addEventListener("mouseup", E);
  }
  function S() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), ux(460);
  }
  return !n || typeof document > "u" ? null : ln.createPortal(
    /* @__PURE__ */ v.jsxs("aside", { ref: d, className: "praxis-inspector-pane pm-inspector", role: "complementary", "aria-label": o, children: [
      /* @__PURE__ */ v.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: x,
          onDoubleClick: S
        }
      ),
      /* @__PURE__ */ v.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ v.jsxs("div", { children: [
          /* @__PURE__ */ v.jsx("h2", { children: o }),
          r ? /* @__PURE__ */ v.jsx("p", { children: r }) : null
        ] }),
        /* @__PURE__ */ v.jsxs("button", { type: "button", className: "pm-collapse-btn", onClick: u, "aria-label": a, children: [
          /* @__PURE__ */ v.jsx(SE, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ v.jsx("span", { children: a })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "pm-dialog-body", children: f })
    ] }),
    document.body
  );
}
function rN({ actions: n, moreLabel: o, maxInline: r = 3 }) {
  const [a, u] = y.useState(!1), [f, d] = y.useState(), p = y.useRef(null), g = y.useRef(null), x = n.slice(0, r), S = n.slice(r);
  y.useEffect(() => {
    if (!a) return;
    function b(R) {
      p.current && !p.current.contains(R.target) && u(!1);
    }
    function _(R) {
      R.key === "Escape" && u(!1);
    }
    function w() {
      u(!1);
    }
    return document.addEventListener("mousedown", b), document.addEventListener("keydown", _), window.addEventListener("scroll", w, !0), () => {
      document.removeEventListener("mousedown", b), document.removeEventListener("keydown", _), window.removeEventListener("scroll", w, !0);
    };
  }, [a]);
  function h(b) {
    var w;
    if (b.stopPropagation(), a) {
      u(!1);
      return;
    }
    const _ = (w = g.current) == null ? void 0 : w.getBoundingClientRect();
    _ && (_.width > 0 || _.height > 0) ? d({ position: "fixed", top: _.bottom + 4, right: Math.max(8, window.innerWidth - _.right) }) : d(void 0), u(!0);
  }
  return /* @__PURE__ */ v.jsxs(
    "div",
    {
      ref: p,
      className: "pm-row-actions",
      onClick: (b) => b.stopPropagation(),
      onKeyDown: (b) => {
        (b.key === "Enter" || b.key === " ") && b.stopPropagation();
      },
      children: [
        x.map((b) => /* @__PURE__ */ v.jsx(
          "button",
          {
            type: "button",
            disabled: b.disabled,
            className: `pm-row-action-btn${b.variant && b.variant !== "default" ? ` pm-row-action-btn--${b.variant}` : ""}`,
            onClick: (_) => {
              _.stopPropagation(), b.onClick();
            },
            children: b.label
          },
          b.key
        )),
        S.length > 0 && /* @__PURE__ */ v.jsxs("div", { className: "pm-row-actions-more", children: [
          /* @__PURE__ */ v.jsx(
            "button",
            {
              ref: g,
              type: "button",
              className: "pm-row-action-btn pm-row-action-btn--icon",
              "aria-label": o,
              "aria-haspopup": "menu",
              "aria-expanded": a,
              onClick: h,
              children: /* @__PURE__ */ v.jsx(bE, { "aria-hidden": "true", size: 15 })
            }
          ),
          a && /* @__PURE__ */ v.jsx("div", { className: "pm-row-actions-menu", role: "menu", style: f, children: S.map((b) => /* @__PURE__ */ v.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: b.disabled,
              className: `pm-row-actions-item${b.variant === "danger" ? " pm-row-actions-item--danger" : ""}`,
              onClick: (_) => {
                _.stopPropagation(), u(!1), b.onClick();
              },
              children: b.label
            },
            b.key
          )) })
        ] })
      ]
    }
  );
}
function aN({ host: n, area: o }) {
  const r = y.useMemo(() => ME(n.locale), [n.locale]), [a, u] = y.useState({ items: [] }), [f, d] = y.useState(!0), [p, g] = y.useState(!1), [x, S] = y.useState(0), [h, b] = y.useState(0), [_, w] = y.useState([""]), [R, E] = y.useState(20), [T, A] = y.useState(""), [j, U] = y.useState(""), [N, B] = y.useState(""), H = !!(T.trim() || j || N);
  function Y() {
    A(""), U(""), B("");
  }
  const [te, ie] = y.useState(), [se, W] = y.useState(!1), [z, q] = y.useState(), [F, V] = y.useState(), [ne, J] = y.useState({});
  async function ce(K) {
    ie({ kind: "routes", value: K }), J((ee) => {
      var ae;
      return { ...ee, [K.routeKey]: { loading: !0, result: (ae = ee[K.routeKey]) == null ? void 0 : ae.result } };
    });
    try {
      const ee = await sw(n, K.routeKey);
      J((ae) => ({ ...ae, [K.routeKey]: { loading: !1, result: ee } }));
    } catch {
      J((ee) => ({ ...ee, [K.routeKey]: { loading: !1, error: !0 } }));
    }
  }
  y.useEffect(() => {
    const K = new AbortController();
    return d(!0), g(!1), uN(n, o, _[h] || void 0, K.signal, R).then((ee) => {
      K.signal.aborted || u(ee);
    }).catch(() => {
      K.signal.aborted || g(!0);
    }).finally(() => {
      K.signal.aborted || d(!1);
    }), () => K.abort();
  }, [n, o, h, _, R, x]);
  const oe = y.useMemo(() => {
    const K = T.trim().toLowerCase();
    return a.items.filter((ee) => {
      const ae = K === "" || SN(ee).includes(K), ve = j === "" || Np(ee) === j, Re = !N || ee.kind === "catalog" && ee.value.protocol === N;
      return ae && ve && Re;
    });
  }, [T, a.items, j, N]), ge = Array.from(new Set(a.items.flatMap((K) => K.kind === "catalog" ? [K.value.protocol] : []))), Ne = a.items.filter((K) => ["revoked", "retired", "disabled"].includes(Np(K))).length, $e = y.useMemo(
    () => sN(o, r, ie, V, (K) => {
      q(K), W(!0);
    }, ce),
    [o, r]
  ), D = dE({ data: oe, columns: $e, getCoreRowModel: uE() }), Z = cN(o, r), re = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" };
  function ue() {
    W(!1), q(void 0), V(void 0), ie(void 0), S((K) => K + 1);
  }
  function be(K) {
    E(K), b(0), w([""]);
  }
  function Se() {
    a.nextCursor && (w((K) => [...K.slice(0, h + 1), a.nextCursor ?? ""]), b((K) => K + 1));
  }
  return /* @__PURE__ */ v.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ v.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ v.jsx("div", { className: "pm-title-block", children: /* @__PURE__ */ v.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ v.jsx("h1", { children: Z.title }),
        /* @__PURE__ */ v.jsx("praxis-tip", { label: Z.title || Z.boundaryTitle, text: [Z.description, Z.boundaryDescription].filter(Boolean).join(`

`) })
      ] }) }),
      Z.action ? /* @__PURE__ */ v.jsxs(Ie, { variant: "primary", onClick: () => {
        q(void 0), W(!0);
      }, children: [
        /* @__PURE__ */ v.jsx(oa, { size: 16, "aria-hidden": "true" }),
        Z.action
      ] }) : null
    ] }),
    /* @__PURE__ */ v.jsxs("section", { className: "pm-workspace", "data-area": o, "aria-busy": f, children: [
      !p && !f && o !== "catalog" && /* @__PURE__ */ v.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ v.jsx(tp, { label: r.text("total"), value: a.items.length }),
        /* @__PURE__ */ v.jsx(tp, { label: r.text(o === "connections" ? "active" : "published"), value: a.items.length - Ne, tone: "success" }),
        /* @__PURE__ */ v.jsx(tp, { label: r.text(o === "connections" ? "revoked" : o === "pricing" ? "retired" : "disabled"), value: Ne, tone: Ne > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ v.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ v.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ v.jsx(CE, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ v.jsx(Xe, { type: "search", value: T, onChange: (K) => A(K.target.value), placeholder: Z.searchPlaceholder })
        ] }),
        o === "catalog" && /* @__PURE__ */ v.jsx(
          Fn,
          {
            "aria-label": r.text("protocol"),
            value: N,
            onChange: (K) => B(K.target.value),
            options: [{ value: "", label: r.text("allProtocols") }, ...ge.map((K) => ({ value: K, label: bc(K) }))]
          }
        ),
        o !== "catalog" ? /* @__PURE__ */ v.jsx(
          Fn,
          {
            "aria-label": r.text("status"),
            value: j,
            onChange: (K) => U(K.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...bN(o).map((K) => ({ value: K, label: r.text(K) }))
            ]
          }
        ) : null,
        H && oe.length > 0 && /* @__PURE__ */ v.jsx(Ie, { variant: "ghost", onClick: Y, children: r.text("filterReset") }),
        H && !f && !p && /* @__PURE__ */ v.jsx("span", { role: "status", className: "pm-count", children: r.text("matching", { count: oe.length }) })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ v.jsxs("table", { children: [
        /* @__PURE__ */ v.jsx("thead", { children: D.getHeaderGroups().map((K) => /* @__PURE__ */ v.jsx("tr", { children: K.headers.map((ee) => /* @__PURE__ */ v.jsx("th", { "data-column": ee.column.id, children: m0(ee.column.columnDef.header, ee.getContext()) }, ee.id)) }, K.id)) }),
        /* @__PURE__ */ v.jsxs("tbody", { children: [
          f ? /* @__PURE__ */ v.jsx(np, { columns: $e.length, text: r.text("loading") }) : null,
          !f && p ? /* @__PURE__ */ v.jsx(np, { columns: $e.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => S((K) => K + 1) }) : null,
          !f && !p && D.getRowModel().rows.length === 0 ? /* @__PURE__ */ v.jsx(np, { columns: $e.length, text: r.text(H ? "noMatch" : re[o]), action: H ? r.text("filterReset") : void 0, onAction: Y }) : null,
          !f && !p ? D.getRowModel().rows.map((K) => /* @__PURE__ */ v.jsx("tr", { onClick: () => ie((ee) => ee && zp(ee) === zp(K.original) && jp(ee) === jp(K.original) ? void 0 : K.original), children: K.getVisibleCells().map((ee) => /* @__PURE__ */ v.jsx("td", { "data-column": ee.column.id, "data-label": typeof ee.column.columnDef.header == "string" ? ee.column.columnDef.header : void 0, children: m0(ee.column.columnDef.cell, ee.getContext()) }, ee.id)) }, K.id)) : null
        ] })
      ] }) }),
      (a.items.length > 0 || h > 0) && /* @__PURE__ */ v.jsxs("footer", { className: "pm-pagination", children: [
        /* @__PURE__ */ v.jsx("span", { children: r.text("page", { page: h + 1 }) }),
        /* @__PURE__ */ v.jsxs("div", { className: "pm-pagination__controls", children: [
          /* @__PURE__ */ v.jsxs("label", { children: [
            /* @__PURE__ */ v.jsx("span", { children: r.text("rowsPerPage") }),
            /* @__PURE__ */ v.jsx(
              Fn,
              {
                "aria-label": r.text("rowsPerPage"),
                value: String(R),
                onChange: (K) => be(Number(K.target.value)),
                options: [
                  { value: "10", label: "10" },
                  { value: "20", label: "20" },
                  { value: "50", label: "50" },
                  { value: "100", label: "100" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ v.jsxs(Ie, { variant: "ghost", disabled: h === 0 || f, onClick: () => b((K) => K - 1), children: [
            /* @__PURE__ */ v.jsx(vE, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ v.jsxs(Ie, { variant: "ghost", disabled: !a.nextCursor || f, onClick: Se, children: [
            r.text("next"),
            /* @__PURE__ */ v.jsx(hE, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(
      dN,
      {
        item: te,
        t: r,
        probeState: (te == null ? void 0 : te.kind) === "routes" ? ne[te.value.routeKey] : void 0,
        onProbe: (te == null ? void 0 : te.kind) === "routes" ? () => void ce(te.value) : void 0,
        onOpenChange: (K) => {
          K || ie(void 0);
        },
        onDanger: V
      }
    ),
    /* @__PURE__ */ v.jsx(
      pN,
      {
        area: o,
        open: se,
        initialRoute: z,
        host: n,
        t: r,
        onOpenChange: (K) => {
          W(K), K || q(void 0);
        },
        onComplete: ue
      }
    ),
    /* @__PURE__ */ v.jsx(xN, { target: F, host: n, t: r, onOpenChange: (K) => {
      K || V(void 0);
    }, onComplete: ue })
  ] });
}
async function uN(n, o, r, a, u) {
  let f;
  switch (o) {
    case "catalog":
      f = await px(n, r, a, u);
      break;
    case "connections":
      f = await gx(n, r, a, u);
      break;
    case "pricing":
      f = await mx(n, r, a, u);
      break;
    case "routes":
      f = await Hp(n, r, a, u);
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
function cx(n, o) {
  const r = Math.trunc(n / 1e6), a = String(n % 1e6).padStart(6, "0").replace(/0+$/, "");
  return o.number(r) + "." + a.padEnd(2, "0");
}
function sN(n, o, r, a, u, f) {
  const d = (g, x) => {
    const S = g.kind === "pricing" ? void 0 : g.kind === "connections" ? g.value.connectionRevision : g.value.routeRevision;
    return /* @__PURE__ */ v.jsxs(tN, { onClick: () => r(g), children: [
      /* @__PURE__ */ v.jsx("strong", { children: x }),
      S && /* @__PURE__ */ v.jsx("small", { children: S })
    ] });
  }, p = {
    id: "actions",
    header: o.text("actions"),
    cell: ({ row: g }) => {
      const x = g.original, S = [];
      return x.kind === "connections" ? S.push({ key: "revoke", label: o.text("revoke"), variant: "danger", disabled: x.value.status !== "active", onClick: () => a(x) }) : x.kind === "pricing" ? S.push({ key: "retire", label: o.text("retire"), variant: "danger", disabled: x.value.status !== "published", onClick: () => a(x) }) : x.kind === "routes" && S.push(
        { key: "probe", label: o.text("probeRoute"), disabled: x.value.status !== "published", onClick: () => f(x.value) },
        { key: "edit", label: o.text("editRoute"), onClick: () => u(x.value) },
        { key: "disable", label: o.text("disable"), variant: "danger", disabled: x.value.status !== "published", onClick: () => a(x) }
      ), /* @__PURE__ */ v.jsx(rN, { moreLabel: o.text("moreActions"), actions: S });
    }
  };
  return n === "catalog" ? [
    { id: "route", header: o.text("routeKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "catalog" ? g.original.value.routeKey : "") },
    { id: "model", header: o.text("model"), cell: ({ row: g }) => g.original.kind === "catalog" ? /* @__PURE__ */ v.jsx(Fe, { children: g.original.value.model }) : null },
    { id: "protocol", header: o.text("protocol"), cell: ({ row: g }) => g.original.kind === "catalog" ? bc(g.original.value.protocol) : null },
    { id: "limit", header: o.text("maxOutputTokens"), cell: ({ row: g }) => g.original.kind === "catalog" ? o.number(g.original.value.maxOutputTokens) : null }
  ] : n === "connections" ? [
    { id: "connection", header: o.text("connectionKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "connections" ? g.original.value.connectionKey : "") },
    { id: "provider", header: o.text("provider"), cell: ({ row: g }) => g.original.kind === "connections" ? g.original.value.provider : null },
    { id: "upstream", header: o.text("upstream"), cell: ({ row: g }) => g.original.kind === "connections" ? /* @__PURE__ */ v.jsx(Fe, { children: wN(g.original.value.upstream) }) : null },
    { id: "auth", header: o.text("authScheme"), cell: ({ row: g }) => g.original.kind === "connections" ? GC(g.original.value.authScheme, o) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "connections" ? /* @__PURE__ */ v.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ] : n === "pricing" ? [
    { id: "pricing", header: o.text("pricingRevision"), cell: ({ row: g }) => d(g.original, g.original.kind === "pricing" ? g.original.value.pricingRevision : "") },
    { id: "currency", header: o.text("currency"), cell: ({ row: g }) => g.original.kind === "pricing" ? g.original.value.currency : null },
    { id: "input", header: o.text("inputPrice"), cell: ({ row: g }) => g.original.kind === "pricing" ? cx(g.original.value.inputProviderMicrosPerMillion, o) : null },
    { id: "output", header: o.text("outputPrice"), cell: ({ row: g }) => g.original.kind === "pricing" ? cx(g.original.value.outputProviderMicrosPerMillion, o) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "pricing" ? /* @__PURE__ */ v.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ] : [
    { id: "route", header: o.text("routeKey"), cell: ({ row: g }) => d(g.original, g.original.kind === "routes" ? g.original.value.routeKey : "") },
    { id: "model", header: o.text("upstreamModel"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ v.jsx(Fe, { children: g.original.value.upstreamModel }) : null },
    { id: "connection", header: o.text("connectionKey"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ v.jsxs("span", { className: "pm-versioned", children: [
      g.original.value.connectionKey,
      /* @__PURE__ */ v.jsx("small", { children: g.original.value.connectionRevision })
    ] }) : null },
    { id: "policy", header: o.text("routingPolicyColumn"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ v.jsx(fN, { policy: g.original.value.routingPolicy, t: o }) : null },
    { id: "status", header: o.text("status"), cell: ({ row: g }) => g.original.kind === "routes" ? /* @__PURE__ */ v.jsx(fc, { status: g.original.value.status, t: o }) : null },
    p
  ];
}
function fN({ policy: n, t: o }) {
  var f, d, p;
  const r = (n == null ? void 0 : n.strategy) === "weighted" ? ((f = n.targets) == null ? void 0 : f.length) ?? 0 : 0, a = ((d = n == null ? void 0 : n.fallbacks) == null ? void 0 : d.length) ?? 0, u = ((p = n == null ? void 0 : n.overrides) == null ? void 0 : p.length) ?? 0;
  return r === 0 && a === 0 && u === 0 ? /* @__PURE__ */ v.jsx(mo, { tone: "neutral", children: o.text("routingDirectBadge") }) : /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-badges", children: [
    r > 0 ? /* @__PURE__ */ v.jsx(mo, { tone: "success", children: o.text("routingWeightedBadge", { count: r }) }) : null,
    a > 0 ? /* @__PURE__ */ v.jsx(mo, { tone: "warning", children: o.text("routingFallbackBadge", { count: a }) }) : null,
    u > 0 ? /* @__PURE__ */ v.jsx(mo, { tone: "neutral", children: o.text("routingOverrideBadge", { count: u }) }) : null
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
  var b, _, w, R, E, T;
  if (!n) return null;
  const d = CN(n, o), p = n.kind === "connections" ? n.value.status === "active" : n.kind === "pricing" || n.kind === "routes" ? n.value.status === "published" : !1, g = n.kind === "routes" ? n.value.routingPolicy : void 0, [x, S] = y.useState(!1), h = () => {
    var U;
    if (n.kind !== "routes") return;
    const j = `curl -X POST "${typeof window < "u" ? window.location.origin : "http://127.0.0.1:31800"}/api/llm/routes/${n.value.routeKey}/v1/chat/completions" \\
  -H "Authorization: Bearer <YOUR_TOKEN>" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${n.value.upstreamModel}","messages":[{"role":"user","content":"Hello"}]}'`;
    (U = navigator.clipboard) == null || U.writeText(j).then(() => {
      S(!0), window.setTimeout(() => S(!1), 1800);
    });
  };
  return /* @__PURE__ */ v.jsxs(lN, { open: !0, title: zp(n), description: o.text("detailsDescription"), collapseLabel: o.text("collapse"), onClose: () => u(!1), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ v.jsx(fc, { status: Np(n), t: o }),
      /* @__PURE__ */ v.jsxs("span", { children: [
        o.text("revision"),
        ": ",
        jp(n)
      ] })
    ] }),
    n.kind === "routes" && (r || a) ? /* @__PURE__ */ v.jsxs("section", { className: "pm-probe-card", children: [
      /* @__PURE__ */ v.jsxs("div", { className: "pm-probe-card__head", children: [
        /* @__PURE__ */ v.jsx("strong", { children: o.text("probeResultTitle") }),
        /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", gap: "6px", alignItems: "center" }, children: [
          /* @__PURE__ */ v.jsx(Ie, { variant: "ghost", type: "button", onClick: h, children: x ? "已复制 cURL" : "复制 cURL" }),
          a && n.value.status === "published" ? /* @__PURE__ */ v.jsx(Ie, { variant: "ghost", disabled: r == null ? void 0 : r.loading, onClick: a, children: r != null && r.loading ? o.text("probeRunning") : o.text("probeRetest") }) : null
        ] })
      ] }),
      r != null && r.loading ? /* @__PURE__ */ v.jsx("p", { className: "pm-probe-card__note", children: o.text("probeRunning") }) : null,
      r != null && r.error ? /* @__PURE__ */ v.jsx("p", { className: "pm-probe-card__error", children: o.text("probeFailed") }) : null,
      r != null && r.result ? /* @__PURE__ */ v.jsx("ul", { className: "pm-probe-list", children: r.result.targets.map((A, j) => /* @__PURE__ */ v.jsxs("li", { className: "pm-probe-row", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "pm-probe-row__main", children: [
          /* @__PURE__ */ v.jsx(mo, { tone: A.reachable ? "success" : "danger", children: A.reachable ? o.text("probeReachable") : o.text("probeUnreachable") }),
          /* @__PURE__ */ v.jsxs(Fe, { children: [
            A.connectionKey,
            "@",
            A.connectionRevision
          ] }),
          /* @__PURE__ */ v.jsx("span", { className: "pm-probe-row__model", children: A.upstreamModel })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "pm-probe-row__meta", children: [
          /* @__PURE__ */ v.jsxs("span", { children: [
            A.latencyMs,
            " ms"
          ] }),
          A.httpStatus > 0 ? /* @__PURE__ */ v.jsxs("span", { children: [
            "HTTP ",
            A.httpStatus
          ] }) : null,
          A.errorClass ? /* @__PURE__ */ v.jsx("span", { children: A.errorClass }) : null
        ] })
      ] }, `${A.role}-${A.connectionKey}-${j}`)) }) : null
    ] }) : null,
    g && ((b = g.targets) != null && b.length || (_ = g.fallbacks) != null && _.length || (w = g.overrides) != null && w.length) ? /* @__PURE__ */ v.jsxs("section", { className: "pm-policy-detail", children: [
      /* @__PURE__ */ v.jsx("strong", { children: o.text("routingPolicyColumn") }),
      g.strategy === "weighted" && ((R = g.targets) != null && R.length) ? /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ v.jsx("span", { className: "pm-policy-detail__label", children: o.text("weightedTargetsGroup") }),
        /* @__PURE__ */ v.jsx("ul", { children: g.targets.map((A, j) => /* @__PURE__ */ v.jsxs("li", { children: [
          /* @__PURE__ */ v.jsxs(Fe, { children: [
            A.connectionKey,
            "@",
            A.connectionRevision
          ] }),
          " → ",
          /* @__PURE__ */ v.jsx(Fe, { children: A.upstreamModel }),
          " (",
          A.weight,
          "%)"
        ] }, j)) })
      ] }) : null,
      (E = g.fallbacks) != null && E.length ? /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ v.jsx("span", { className: "pm-policy-detail__label", children: o.text("fallbackChainGroup") }),
        /* @__PURE__ */ v.jsx("ol", { children: g.fallbacks.map((A, j) => /* @__PURE__ */ v.jsxs("li", { children: [
          /* @__PURE__ */ v.jsxs(Fe, { children: [
            A.connectionKey,
            "@",
            A.connectionRevision
          ] }),
          " → ",
          /* @__PURE__ */ v.jsx(Fe, { children: A.upstreamModel })
        ] }, j)) })
      ] }) : null,
      (T = g.overrides) != null && T.length ? /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-detail__group", children: [
        /* @__PURE__ */ v.jsx("span", { className: "pm-policy-detail__label", children: o.text("overridesGroup") }),
        /* @__PURE__ */ v.jsx("ul", { children: g.overrides.map((A, j) => /* @__PURE__ */ v.jsxs("li", { children: [
          /* @__PURE__ */ v.jsxs(mo, { tone: "neutral", children: [
            A.scopeType,
            ":",
            A.scopeId
          ] }),
          " → ",
          /* @__PURE__ */ v.jsxs(Fe, { children: [
            A.connectionKey,
            "@",
            A.connectionRevision
          ] }),
          " / ",
          /* @__PURE__ */ v.jsx(Fe, { children: A.upstreamModel })
        ] }, j)) })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ v.jsx("dl", { className: "pm-detail-grid", children: d.map(([A, j]) => /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx("dt", { children: A }),
      /* @__PURE__ */ v.jsx("dd", { children: j })
    ] }, A)) }),
    p ? /* @__PURE__ */ v.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ v.jsx(Ie, { variant: "danger", onClick: () => f(n), children: _N(n, o) }) }) : null
  ] });
}
function pN({ area: n, open: o, initialRoute: r, host: a, t: u, onOpenChange: f, onComplete: d }) {
  return n === "catalog" ? null : n === "connections" ? /* @__PURE__ */ v.jsx(mN, { open: o, host: a, t: u, onOpenChange: f, onComplete: d }) : n === "pricing" ? /* @__PURE__ */ v.jsx(hN, { open: o, host: a, t: u, onOpenChange: f, onComplete: d }) : /* @__PURE__ */ v.jsx(yN, { open: o, initialRoute: r, host: a, t: u, onOpenChange: f, onComplete: d });
}
const gN = [
  { label: "OpenAI", provider: "openai", upstream: "https://api.openai.com/v1", authScheme: "bearer", connectionKey: "openai-main" },
  { label: "Anthropic", provider: "anthropic", upstream: "https://api.anthropic.com", authScheme: "x_api_key", connectionKey: "anthropic-main" },
  { label: "Google Gemini", provider: "google", upstream: "https://generativelanguage.googleapis.com", authScheme: "bearer", connectionKey: "gemini-main" },
  { label: "DeepSeek", provider: "deepseek", upstream: "https://api.deepseek.com/v1", authScheme: "bearer", connectionKey: "deepseek-main" },
  { label: "OpenRouter", provider: "openrouter", upstream: "https://openrouter.ai/api/v1", authScheme: "bearer", connectionKey: "openrouter-main" },
  { label: "通义千问", provider: "qwen", upstream: "https://dashscope.aliyuncs.com/compatible-mode/v1", authScheme: "bearer", connectionKey: "qwen-main" }
];
function mN({ open: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
  var N, B, H, Y, te, ie, se;
  const f = !!o.provisionSecretGrant, d = { connectionKey: "", connectionRevision: "v1", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, [p, g] = y.useState(f ? "quick" : "existing"), [x, S] = y.useState(d), [h, b] = y.useState(""), [_, w] = y.useState(!1), [R, E] = y.useState(), T = Bc();
  y.useEffect(() => {
    n || (S(d), b(""), E(void 0), T.reset());
  }, [n]);
  async function A() {
    var z;
    if (!x.upstream.trim() || !h.trim()) return;
    w(!0), E(void 0);
    const W = performance.now();
    try {
      const q = x.upstream.trim().replace(/\/+$/, ""), F = q.endsWith("/models") ? q : q.endsWith("/v1") ? `${q}/models` : `${q}/v1/models`, V = { Accept: "application/json" };
      x.authScheme === "x_api_key" ? V["x-api-key"] = h.trim() : x.authScheme === "custom_header" && x.authHeaderName ? V[x.authHeaderName] = h.trim() : V.Authorization = `Bearer ${h.trim()}`;
      const ne = await fetch(F, { headers: V }), J = Math.round(performance.now() - W);
      if (!ne.ok) throw new Error(`HTTP ${ne.status} (${J}ms)`);
      const ce = await ne.json().catch(() => ({})), oe = (ce.data ?? []).map((ge) => ge.id).filter((ge) => !!ge).slice(0, 12);
      E({ ok: !0, text: `连通成功（${J}ms），发现 ${((z = ce.data) == null ? void 0 : z.length) ?? 0} 个上游模型`, models: oe });
    } catch (q) {
      E({ ok: !1, text: `测活提示：${q instanceof Error ? q.message : "CORS 或网络受限"}（仍可直接保存连接）` });
    } finally {
      w(!1);
    }
  }
  const j = (W, z) => S((q) => ({ ...q, [W]: z }));
  async function U(W) {
    W.preventDefault();
    const z = x.authScheme !== "custom_header" ? !x.authHeaderName : bx(x.authHeaderName);
    if (!Mt(x.connectionKey) || !Mt(x.connectionRevision) || !Mt(x.provider) || !Sx(x.upstream) || !z) {
      T.markInvalid();
      return;
    }
    if (p === "quick" && o.provisionSecretGrant) {
      if (!h.trim()) {
        T.markInvalid();
        return;
      }
      await T.run(async () => {
        const F = await o.provisionSecretGrant({
          name: `llm-${x.connectionKey}`,
          kind: "provider_api_key",
          secretValue: h.trim(),
          purpose: "native_model_provider",
          connectionKey: x.connectionKey,
          connectionRevision: x.connectionRevision,
          routeKey: x.connectionKey,
          routeRevision: x.connectionRevision
        }), V = {
          ...x,
          credentialSecretId: F.secretId,
          credentialGrantId: F.grantId,
          ...x.authScheme === "custom_header" ? {} : { authHeaderName: void 0 }
        };
        await d0(o, V), b("");
      }, u);
      return;
    }
    if (!Mt(x.credentialSecretId) || !Mt(x.credentialGrantId)) {
      T.markInvalid();
      return;
    }
    const q = { ...x, ...x.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await T.run(() => d0(o, q), u);
  }
  return /* @__PURE__ */ v.jsx(wg, { open: n, onOpenChange: (W) => {
    T.loading || a(W);
  }, children: /* @__PURE__ */ v.jsx(Eg, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ v.jsxs("form", { className: "pm-form", onSubmit: U, children: [
    /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }, children: [
      /* @__PURE__ */ v.jsx("span", { style: { fontSize: "12px", color: "#64748b" }, children: "快速预设：" }),
      gN.map((W) => /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => S((z) => ({ ...z, provider: W.provider, upstream: W.upstream, authScheme: W.authScheme, connectionKey: W.connectionKey, connectionRevision: z.connectionRevision || "v1" })), children: W.label }, W.provider))
    ] }),
    f ? /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", gap: "8px", marginBottom: "10px" }, children: [
      /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: p === "quick" ? "primary" : "ghost", onClick: () => g("quick"), children: "一步填入 API Key（推荐）" }),
      /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: p === "existing" ? "primary" : "ghost", onClick: () => g("existing"), children: "选择已有密钥" })
    ] }) : null,
    /* @__PURE__ */ v.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("connectionKey"), children: /* @__PURE__ */ v.jsx(Xe, { value: x.connectionKey, onChange: (W) => S({ ...x, connectionKey: W.target.value, credentialGrantId: "" }), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("connectionRevision"), children: /* @__PURE__ */ v.jsx(Xe, { value: x.connectionRevision, onChange: (W) => S({ ...x, connectionRevision: W.target.value, credentialGrantId: "" }), required: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("provider"), children: /* @__PURE__ */ v.jsx("praxis-choice", { config: {
        label: r.text("provider"),
        value: x.provider,
        custom: !0,
        required: !0,
        load: (W) => Ci(o, "providers", W),
        onPick: (W) => j("provider", W)
      } }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("upstream"), children: /* @__PURE__ */ v.jsx(Xe, { type: "url", value: x.upstream, onChange: (W) => j("upstream", W.target.value), placeholder: "https://", required: !0 }) }),
      /* @__PURE__ */ v.jsxs("h3", { className: "praxis-title", children: [
        r.text("credentialGroup"),
        /* @__PURE__ */ v.jsx("praxis-tip", { label: r.text("credentialGroup"), text: r.text("noCredentialHint") })
      ] }),
      p === "quick" && f ? /* @__PURE__ */ v.jsxs(Ae, { label: "供应商 API Key", children: [
        /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", gap: "6px", alignItems: "center" }, children: [
          /* @__PURE__ */ v.jsx(Xe, { type: "password", autoComplete: "new-password", placeholder: "sk-...（自动加密托管到组织密钥并签发授权）", value: h, onChange: (W) => b(W.target.value), required: !0 }),
          /* @__PURE__ */ v.jsx(Ie, { type: "button", disabled: _ || !h.trim() || !x.upstream.trim(), onClick: () => void A(), children: _ ? "测试中..." : "测活" })
        ] }),
        R ? /* @__PURE__ */ v.jsxs("div", { style: { marginTop: "6px", fontSize: "12px", color: R.ok ? "#047857" : "#b45309" }, role: "status", children: [
          /* @__PURE__ */ v.jsx("div", { children: R.text }),
          (N = R.models) != null && N.length ? /* @__PURE__ */ v.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px" }, children: R.models.map((W) => /* @__PURE__ */ v.jsx(Fe, { children: W }, W)) }) : null
        ] }) : null
      ] }) : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        /* @__PURE__ */ v.jsx(Ae, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ v.jsx("praxis-choice", { config: {
          label: r.text("credentialSecretId"),
          value: x.credentialSecretId,
          required: !0,
          emptyText: (B = o.choices) != null && B.modelSecrets ? r.text("noSecrets") : void 0,
          load: (H = o.choices) == null ? void 0 : H.modelSecrets,
          custom: !((Y = o.choices) != null && Y.modelSecrets),
          onPick: (W) => S((z) => ({ ...z, credentialSecretId: W, credentialGrantId: "" }))
        } }) }),
        /* @__PURE__ */ v.jsx(Ae, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ v.jsx("praxis-choice", { config: {
          label: r.text("credentialGrantId"),
          value: x.credentialGrantId,
          required: !0,
          disabled: !x.credentialSecretId,
          parent: x.credentialSecretId,
          emptyText: (te = o.choices) != null && te.modelGrants ? r.text("noModelGrants") : void 0,
          load: (ie = o.choices) == null ? void 0 : ie.modelGrants,
          custom: !((se = o.choices) != null && se.modelGrants),
          onPick: (W, z) => S((q) => {
            var F, V;
            return {
              ...q,
              credentialGrantId: W,
              connectionKey: ((F = z == null ? void 0 : z.meta) == null ? void 0 : F.connectionKey) ?? q.connectionKey,
              connectionRevision: ((V = z == null ? void 0 : z.meta) == null ? void 0 : V.connectionRevision) ?? q.connectionRevision
            };
          })
        } }) })
      ] }),
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("authScheme"), children: /* @__PURE__ */ v.jsx(Fn, { value: x.authScheme, onChange: (W) => S({ ...x, authScheme: W.target.value, authHeaderName: void 0 }), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
      x.authScheme === "custom_header" ? /* @__PURE__ */ v.jsx(Ae, { label: r.text("authHeaderName"), children: /* @__PURE__ */ v.jsx(Xe, { value: x.authHeaderName ?? "", onChange: (W) => j("authHeaderName", W.target.value), required: !0 }) }) : null
    ] }),
    /* @__PURE__ */ v.jsx(Ic, { mutation: T, t: r }),
    /* @__PURE__ */ v.jsx(Tg, { mutation: T, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
const vN = [
  { label: "GPT-4.1 ($2/$8)", pricingRevision: "price-gpt-4-1", currency: "USD", inUsd: 2, outUsd: 8, cacheReadUsd: 0.5 },
  { label: "GPT-4o ($2.5/$10)", pricingRevision: "price-gpt-4o", currency: "USD", inUsd: 2.5, outUsd: 10, cacheReadUsd: 1.25 },
  { label: "Claude Sonnet 4 ($3/$15)", pricingRevision: "price-claude-sonnet-4", currency: "USD", inUsd: 3, outUsd: 15, cacheReadUsd: 0.3 },
  { label: "Gemini 2.5 Pro ($1.25/$10)", pricingRevision: "price-gemini-2-5-pro", currency: "USD", inUsd: 1.25, outUsd: 10, cacheReadUsd: 0.31 },
  { label: "Gemini 2.5 Flash ($0.15/$0.6)", pricingRevision: "price-gemini-2-5-flash", currency: "USD", inUsd: 0.15, outUsd: 0.6, cacheReadUsd: 0.04 },
  { label: "DeepSeek-V3 ($0.27/$1.1)", pricingRevision: "price-deepseek-v3", currency: "USD", inUsd: 0.27, outUsd: 1.1, cacheReadUsd: 0.07 }
];
function hN({ open: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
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
  }, [d, p] = y.useState(f), g = Bc();
  y.useEffect(() => {
    n || (p(f), g.reset());
  }, [n]);
  const x = (h, b) => p((_) => ({ ..._, [h]: b }));
  async function S(h) {
    h.preventDefault();
    const b = [
      d.inputProviderMicrosPerMillion,
      d.outputProviderMicrosPerMillion,
      d.cacheReadProviderMicrosPerMillion,
      d.cacheWriteProviderMicrosPerMillion,
      d.inputCreditUnitsPerMillion,
      d.outputCreditUnitsPerMillion,
      d.cacheReadCreditUnitsPerMillion,
      d.cacheWriteCreditUnitsPerMillion
    ];
    if (!pa(d.pricingRevision) || !b.every(qC) || d.outputCreditUnitsPerMillion < 1) {
      g.markInvalid();
      return;
    }
    await g.run(() => aw(o, d), u);
  }
  return /* @__PURE__ */ v.jsx(wg, { open: n, onOpenChange: (h) => {
    g.loading || a(h);
  }, children: /* @__PURE__ */ v.jsx(Eg, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ v.jsxs("form", { className: "pm-form", onSubmit: S, children: [
    /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }, children: [
      /* @__PURE__ */ v.jsx("span", { style: { fontSize: "12px", color: "#64748b" }, children: "官方定价预设：" }),
      vN.map((h) => /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => p((b) => ({
        ...b,
        pricingRevision: h.pricingRevision,
        currency: h.currency,
        inputProviderMicrosPerMillion: Math.round(h.inUsd * 1e6),
        outputProviderMicrosPerMillion: Math.round(h.outUsd * 1e6),
        cacheReadProviderMicrosPerMillion: Math.round(h.cacheReadUsd * 1e6),
        inputCreditUnitsPerMillion: Math.max(1, Math.round(h.inUsd * 1e3)),
        outputCreditUnitsPerMillion: Math.max(1, Math.round(h.outUsd * 1e3)),
        cacheReadCreditUnitsPerMillion: Math.round(h.cacheReadUsd * 1e3)
      })), children: h.label }, h.pricingRevision))
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("pricingRevision"), children: /* @__PURE__ */ v.jsx(Xe, { value: d.pricingRevision, onChange: (h) => x("pricingRevision", h.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: r.text("currency"), children: /* @__PURE__ */ v.jsx(Fn, { value: d.currency, onChange: (h) => x("currency", h.target.value), options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ v.jsx("h3", { children: r.text("providerRates") }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("inputProviderRate"), value: d.inputProviderMicrosPerMillion, onChange: (h) => x("inputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("outputProviderRate"), value: d.outputProviderMicrosPerMillion, onChange: (h) => x("outputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("cacheReadProviderRate"), value: d.cacheReadProviderMicrosPerMillion, onChange: (h) => x("cacheReadProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("cacheWriteProviderRate"), value: d.cacheWriteProviderMicrosPerMillion, onChange: (h) => x("cacheWriteProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ v.jsx("h3", { children: r.text("creditRates") }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("inputCreditRate"), value: d.inputCreditUnitsPerMillion, onChange: (h) => x("inputCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("outputCreditRate"), value: d.outputCreditUnitsPerMillion, onChange: (h) => x("outputCreditUnitsPerMillion", h), min: 1 }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("cacheReadCreditRate"), value: d.cacheReadCreditUnitsPerMillion, onChange: (h) => x("cacheReadCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ v.jsx(Vt, { label: r.text("cacheWriteCreditRate"), value: d.cacheWriteCreditUnitsPerMillion, onChange: (h) => x("cacheWriteCreditUnitsPerMillion", h) })
    ] }),
    /* @__PURE__ */ v.jsx(Ic, { mutation: g, t: r }),
    /* @__PURE__ */ v.jsx(Tg, { mutation: g, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function lc(n) {
  return `rev-v${n}-${Date.now().toString(36).slice(-4)}`;
}
function yN({ open: n, initialRoute: o, host: r, t: a, onOpenChange: u, onComplete: f }) {
  const d = (z) => {
    if (z) {
      const { status: q, revision: F, routingPolicy: V, ...ne } = z;
      return {
        ...ne,
        routeRevision: lc(F + 1),
        expectedRevision: F,
        routingPolicy: V ? {
          strategy: V.strategy ?? "primary",
          targets: V.targets ? [...V.targets] : [],
          fallbacks: V.fallbacks ? [...V.fallbacks] : [],
          overrides: V.overrides ? [...V.overrides] : [],
          accessRules: V.accessRules ? [...V.accessRules] : []
        } : { strategy: "primary", targets: [], fallbacks: [], overrides: [], accessRules: [] }
      };
    }
    return {
      routeKey: "",
      routeRevision: lc(1),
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
  }, [p, g] = y.useState(() => d(o)), x = y.useRef(/* @__PURE__ */ new Map()), S = Bc();
  y.useEffect(() => {
    n && g(d(o)), S.reset();
  }, [n, o]);
  const h = (z, q) => g((F) => ({ ...F, [z]: q })), b = p.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] }, _ = (z) => g((q) => ({ ...q, routingPolicy: { ...q.routingPolicy ?? { strategy: "primary" }, ...z } }));
  function w() {
    var q;
    const z = {
      connectionKey: p.connectionKey,
      connectionRevision: p.connectionRevision,
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel,
      weight: (((q = b.targets) == null ? void 0 : q.length) ?? 0) === 0 ? 80 : 20
    };
    _({ strategy: "weighted", targets: [...b.targets ?? [], z] });
  }
  function R(z, q) {
    _({ targets: (b.targets ?? []).map((F, V) => V === z ? { ...F, ...q } : F) });
  }
  function E(z) {
    const q = (b.targets ?? []).filter((F, V) => V !== z);
    _({ targets: q });
  }
  function T() {
    const z = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel,
      onStatuses: [429, 500, 502, 503, 504],
      onTimeout: !0
    };
    _({ fallbacks: [...b.fallbacks ?? [], z] });
  }
  function A(z, q) {
    _({ fallbacks: (b.fallbacks ?? []).map((F, V) => V === z ? { ...F, ...q } : F) });
  }
  function j(z) {
    _({ fallbacks: (b.fallbacks ?? []).filter((q, F) => F !== z) });
  }
  function U() {
    const z = {
      scopeType: "organization",
      scopeId: "",
      connectionKey: p.connectionKey,
      connectionRevision: p.connectionRevision,
      pricingRevision: p.pricingRevision,
      protocol: p.protocol,
      upstreamModel: p.upstreamModel
    };
    _({ overrides: [...b.overrides ?? [], z] });
  }
  function N(z, q) {
    _({ overrides: (b.overrides ?? []).map((F, V) => V === z ? { ...F, ...q } : F) });
  }
  function B(z) {
    _({ overrides: (b.overrides ?? []).filter((q, F) => F !== z) });
  }
  function H() {
    const z = { effect: "allow", scopeType: "all", status: "active" };
    _({ accessRules: [...b.accessRules ?? [], z] });
  }
  function Y(z, q) {
    _({ accessRules: (b.accessRules ?? []).map((F, V) => V === z ? { ...F, ...q } : F) });
  }
  function te(z) {
    _({ accessRules: (b.accessRules ?? []).filter((q, F) => F !== z) });
  }
  async function ie(z) {
    z.preventDefault();
    const q = p.routeRevision.trim() || lc(p.expectedRevision + 1);
    if (!([p.routeKey, q, p.connectionKey, p.connectionRevision].every(Mt) && pa(p.pricingRevision) && EN(p.upstreamModel) && p.maxRequestBytes > 0 && p.maxRequestBytes <= 16 * 1024 * 1024 && p.maxOutputTokens > 0 && p.maxRequestsPerMinute > 0 && p.maxRequestsPerMinute <= 1e5 && p.maxConcurrentInvocations > 0 && p.maxConcurrentInvocations <= 1e3 && p.maxInvocationDurationMillis >= 1e3 && p.maxInvocationDurationMillis <= 3e5 && qC(p.expectedRevision))) {
      S.markInvalid();
      return;
    }
    await S.run(() => cw(r, { ...p, routeRevision: q }), f);
  }
  const se = (b.targets ?? []).reduce((z, q) => z + (Number.isFinite(q.weight) ? q.weight : 0), 0), W = [
    { label: "GPT-4.1", routeKey: "gpt-4-1", protocol: "openai_chat", upstreamModel: "gpt-4.1" },
    { label: "GPT-4o", routeKey: "gpt-4o", protocol: "openai_chat", upstreamModel: "gpt-4o" },
    { label: "Claude Sonnet 4", routeKey: "claude-sonnet-4", protocol: "anthropic_messages", upstreamModel: "claude-sonnet-4-20250514" },
    { label: "Gemini 2.5 Pro", routeKey: "gemini-2-5-pro", protocol: "google_generate_content", upstreamModel: "gemini-2.5-pro" },
    { label: "Gemini 2.5 Flash", routeKey: "gemini-2-5-flash", protocol: "google_generate_content", upstreamModel: "gemini-2.5-flash" },
    { label: "DeepSeek-V3", routeKey: "deepseek-v3", protocol: "openai_chat", upstreamModel: "deepseek-chat" },
    { label: "Qwen-Max", routeKey: "qwen-max", protocol: "openai_chat", upstreamModel: "qwen-max" }
  ];
  return /* @__PURE__ */ v.jsx(wg, { open: n, onOpenChange: (z) => {
    S.loading || u(z);
  }, children: /* @__PURE__ */ v.jsx(Eg, { title: o ? a.text("routeEditDialogTitle") : a.text("routeDialogTitle"), description: a.text("routeDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ v.jsxs("form", { className: "pm-form", onSubmit: ie, children: [
    o ? null : /* @__PURE__ */ v.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }, children: [
      /* @__PURE__ */ v.jsx("span", { style: { fontSize: "12px", color: "#64748b" }, children: "快速模型预设：" }),
      W.map((z) => /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => g((q) => ({ ...q, routeKey: z.routeKey, protocol: z.protocol, upstreamModel: z.upstreamModel })), children: z.label }, z.routeKey))
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("routeKey"), children: o ? /* @__PURE__ */ v.jsx(Xe, { value: p.routeKey, readOnly: !0 }) : /* @__PURE__ */ v.jsx("praxis-choice", { config: {
        label: a.text("routeKey"),
        value: p.routeKey,
        required: !0,
        custom: !0,
        load: (z) => Sw(r, x.current, z),
        onPick: (z, q) => {
          const F = q && x.current.get(q.value);
          if (!F) {
            g((V) => ({ ...V, routeKey: z, expectedRevision: 0, routeRevision: lc(1) }));
            return;
          }
          g(d(F));
        }
      } }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("protocol"), children: /* @__PURE__ */ v.jsx(Fn, { value: p.protocol, onChange: (z) => h("protocol", z.target.value), options: [{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }, { value: "google_generate_content", label: "Google Generate Content" }] }) }),
      /* @__PURE__ */ v.jsx("h3", { children: a.text("targetGroup") }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
        label: a.text("connectionKey"),
        displayValue: p.connectionKey,
        value: p.connectionKey ? p.connectionKey + "@" + p.connectionRevision : "",
        required: !0,
        load: (z) => Ci(r, "connections", z),
        onPick: (z, q) => g((F) => {
          var V, ne;
          return {
            ...F,
            connectionKey: ((V = q == null ? void 0 : q.meta) == null ? void 0 : V.connectionKey) ?? "",
            connectionRevision: ((ne = q == null ? void 0 : q.meta) == null ? void 0 : ne.connectionRevision) ?? ""
          };
        })
      } }) : /* @__PURE__ */ v.jsx(Xe, { value: p.connectionKey, onChange: (z) => g({ ...p, connectionKey: z.target.value, connectionRevision: "" }), required: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("connectionRevision"), children: /* @__PURE__ */ v.jsx(Xe, { value: p.connectionRevision, readOnly: r.hasCapability(Gn.connections), onChange: (z) => h("connectionRevision", z.target.value), required: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
        label: a.text("pricingRevision"),
        value: p.pricingRevision,
        required: !0,
        load: (z) => Ci(r, "pricing", z),
        onPick: (z) => h("pricingRevision", z)
      } }) : /* @__PURE__ */ v.jsx(Xe, { value: p.pricingRevision, onChange: (z) => h("pricingRevision", z.target.value), required: !0 }) }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("upstreamModel"), children: /* @__PURE__ */ v.jsx("praxis-choice", { config: {
        label: a.text("upstreamModel"),
        value: p.upstreamModel,
        required: !0,
        custom: !0,
        load: r.hasCapability(Gn.catalog) ? (z) => Ci(r, "models", z) : void 0,
        onPick: (z) => h("upstreamModel", z)
      } }) }),
      /* @__PURE__ */ v.jsx("h3", { children: a.text("routingPolicyColumn") }),
      /* @__PURE__ */ v.jsxs("div", { style: { gridColumn: "1 / -1", display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }, children: [
        /* @__PURE__ */ v.jsx("span", { style: { fontSize: "12px", color: "#64748b" }, children: "策略模板：" }),
        /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => _({ strategy: "primary", targets: [], fallbacks: [] }), children: "单主路由" }),
        /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => T(), children: "+ 高可用主备故障切换" }),
        /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => _({
          strategy: "weighted",
          targets: [
            { connectionKey: p.connectionKey, connectionRevision: p.connectionRevision, pricingRevision: p.pricingRevision, protocol: p.protocol, upstreamModel: p.upstreamModel, weight: 80 },
            { connectionKey: p.connectionKey, connectionRevision: p.connectionRevision, pricingRevision: p.pricingRevision, protocol: p.protocol, upstreamModel: p.upstreamModel, weight: 20 }
          ]
        }), children: "80/20 灰度权重" })
      ] }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("routingStrategy"), children: /* @__PURE__ */ v.jsx(
        Fn,
        {
          value: b.strategy ?? "primary",
          onChange: (z) => {
            var F;
            const q = z.target.value;
            q === "weighted" && (((F = b.targets) == null ? void 0 : F.length) ?? 0) === 0 && p.connectionKey ? _({
              strategy: "weighted",
              targets: [{
                connectionKey: p.connectionKey,
                connectionRevision: p.connectionRevision,
                pricingRevision: p.pricingRevision,
                protocol: p.protocol,
                upstreamModel: p.upstreamModel,
                weight: 100
              }]
            }) : _({ strategy: q });
          },
          options: [
            { value: "primary", label: a.text("strategyPrimary") },
            { value: "weighted", label: a.text("strategyWeighted") }
          ]
        }
      ) }),
      /* @__PURE__ */ v.jsx(Ae, { label: a.text("routeRevision"), children: /* @__PURE__ */ v.jsx(Xe, { value: p.routeRevision, onChange: (z) => h("routeRevision", z.target.value), required: !0 }) }),
      b.strategy === "weighted" ? /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ v.jsxs("strong", { children: [
            a.text("weightedTargetsGroup"),
            " (",
            se,
            "%)"
          ] }),
          /* @__PURE__ */ v.jsxs(Ie, { type: "button", variant: "ghost", onClick: w, children: [
            /* @__PURE__ */ v.jsx(oa, { size: 14, "aria-hidden": "true" }),
            a.text("addWeightedTarget")
          ] })
        ] }),
        (b.targets ?? []).map((z, q) => /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: z.connectionKey,
              value: z.connectionKey ? `${z.connectionKey}@${z.connectionRevision}` : "",
              load: (F) => Ci(r, "connections", F),
              onPick: (F, V) => {
                var ne, J;
                return R(q, { connectionKey: ((ne = V == null ? void 0 : V.meta) == null ? void 0 : ne.connectionKey) ?? "", connectionRevision: ((J = V == null ? void 0 : V.meta) == null ? void 0 : J.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ v.jsx(Xe, { value: z.connectionKey, onChange: (F) => R(q, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
              label: a.text("pricingRevision"),
              value: z.pricingRevision,
              load: (F) => Ci(r, "pricing", F),
              onPick: (F) => R(q, { pricingRevision: F })
            } }) : /* @__PURE__ */ v.jsx(Xe, { value: z.pricingRevision, onChange: (F) => R(q, { pricingRevision: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("upstreamModel"), children: /* @__PURE__ */ v.jsx(Xe, { value: z.upstreamModel, onChange: (F) => R(q, { upstreamModel: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Vt, { label: a.text("weightPercent"), value: z.weight, onChange: (F) => R(q, { weight: F }), min: 1 })
          ] }),
          /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => E(q), children: a.text("removeItem") })
        ] }, q))
      ] }) : null,
      /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ v.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ v.jsx("strong", { children: a.text("fallbackChainGroup") }),
            /* @__PURE__ */ v.jsx("praxis-tip", { label: a.text("fallbackChainGroup"), text: a.text("fallbackHint") })
          ] }),
          /* @__PURE__ */ v.jsxs(Ie, { type: "button", variant: "ghost", onClick: T, children: [
            /* @__PURE__ */ v.jsx(oa, { size: 14, "aria-hidden": "true" }),
            a.text("addFallbackTarget")
          ] })
        ] }),
        (b.fallbacks ?? []).map((z, q) => /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: z.connectionKey,
              value: z.connectionKey ? `${z.connectionKey}@${z.connectionRevision}` : "",
              load: (F) => Ci(r, "connections", F),
              onPick: (F, V) => {
                var ne, J;
                return A(q, { connectionKey: ((ne = V == null ? void 0 : V.meta) == null ? void 0 : ne.connectionKey) ?? "", connectionRevision: ((J = V == null ? void 0 : V.meta) == null ? void 0 : J.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ v.jsx(Xe, { value: z.connectionKey, onChange: (F) => A(q, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("pricingRevision"), children: r.hasCapability(Gn.pricing) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
              label: a.text("pricingRevision"),
              value: z.pricingRevision,
              load: (F) => Ci(r, "pricing", F),
              onPick: (F) => A(q, { pricingRevision: F })
            } }) : /* @__PURE__ */ v.jsx(Xe, { value: z.pricingRevision, onChange: (F) => A(q, { pricingRevision: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("upstreamModel"), children: /* @__PURE__ */ v.jsx(Xe, { value: z.upstreamModel, onChange: (F) => A(q, { upstreamModel: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("retryStatuses"), children: /* @__PURE__ */ v.jsx(Xe, { value: (z.onStatuses ?? [429, 500, 502, 503, 504]).join(","), onChange: (F) => A(q, { onStatuses: F.target.value.split(",").map((V) => Number(V.trim())).filter((V) => Number.isInteger(V) && V >= 400 && V <= 599) }) }) })
          ] }),
          /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item__foot", children: [
            /* @__PURE__ */ v.jsxs("label", { className: "pm-checkbox", children: [
              /* @__PURE__ */ v.jsx("input", { type: "checkbox", checked: z.onTimeout !== !1, onChange: (F) => A(q, { onTimeout: F.target.checked }) }),
              /* @__PURE__ */ v.jsx("span", { children: a.text("retryOnTimeout") })
            ] }),
            /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => j(q), children: a.text("removeItem") })
          ] })
        ] }, q))
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ v.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ v.jsx("strong", { children: a.text("overridesGroup") }),
            /* @__PURE__ */ v.jsx("praxis-tip", { label: a.text("overridesGroup"), text: a.text("overrideHint") })
          ] }),
          /* @__PURE__ */ v.jsxs(Ie, { type: "button", variant: "ghost", onClick: U, children: [
            /* @__PURE__ */ v.jsx(oa, { size: 14, "aria-hidden": "true" }),
            a.text("addOverrideTarget")
          ] })
        ] }),
        (b.overrides ?? []).map((z, q) => /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("scopeType"), children: /* @__PURE__ */ v.jsx(Fn, { value: z.scopeType, onChange: (F) => N(q, { scopeType: F.target.value }), options: [{ value: "organization", label: a.text("scopeOrganization") }, { value: "role", label: a.text("scopeRole") }, { value: "user", label: a.text("scopeUser") }] }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("scopeId"), children: /* @__PURE__ */ v.jsx(Xe, { value: z.scopeId, onChange: (F) => N(q, { scopeId: F.target.value }), placeholder: "org-rd / role-admin / user-1" }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("connectionKey"), children: r.hasCapability(Gn.connections) ? /* @__PURE__ */ v.jsx("praxis-choice", { config: {
              label: a.text("connectionKey"),
              displayValue: z.connectionKey,
              value: z.connectionKey ? `${z.connectionKey}@${z.connectionRevision}` : "",
              load: (F) => Ci(r, "connections", F),
              onPick: (F, V) => {
                var ne, J;
                return N(q, { connectionKey: ((ne = V == null ? void 0 : V.meta) == null ? void 0 : ne.connectionKey) ?? "", connectionRevision: ((J = V == null ? void 0 : V.meta) == null ? void 0 : J.connectionRevision) ?? "" });
              }
            } }) : /* @__PURE__ */ v.jsx(Xe, { value: z.connectionKey, onChange: (F) => N(q, { connectionKey: F.target.value }) }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("upstreamModel"), children: /* @__PURE__ */ v.jsx(Xe, { value: z.upstreamModel, onChange: (F) => N(q, { upstreamModel: F.target.value }) }) })
          ] }),
          /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => B(q), children: a.text("removeItem") })
        ] }, q))
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ v.jsx("strong", { children: "模型访问权限规则 (M01)" }),
          /* @__PURE__ */ v.jsxs(Ie, { type: "button", variant: "ghost", onClick: H, children: [
            /* @__PURE__ */ v.jsx(oa, { size: 14, "aria-hidden": "true" }),
            "添加权限规则"
          ] })
        ] }),
        (b.accessRules ?? []).map((z, q) => /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ v.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ v.jsx(Ae, { label: "动作", children: /* @__PURE__ */ v.jsx(Fn, { value: z.effect, onChange: (F) => Y(q, { effect: F.target.value }), options: [{ value: "allow", label: "允许 (Allow)" }, { value: "deny", label: "显式拒绝 (Deny)" }] }) }),
            /* @__PURE__ */ v.jsx(Ae, { label: a.text("scopeType"), children: /* @__PURE__ */ v.jsx(Fn, { value: z.scopeType, onChange: (F) => Y(q, { scopeType: F.target.value, scopeId: "" }), options: [{ value: "all", label: "全员" }, { value: "organization", label: a.text("scopeOrganization") }, { value: "role", label: a.text("scopeRole") }, { value: "user", label: a.text("scopeUser") }] }) }),
            z.scopeType !== "all" ? /* @__PURE__ */ v.jsx(Ae, { label: a.text("scopeId"), children: /* @__PURE__ */ v.jsx(Xe, { value: z.scopeId ?? "", onChange: (F) => Y(q, { scopeId: F.target.value }), placeholder: "org-rd / role-dev / user-1" }) }) : null,
            z.scopeType === "organization" ? /* @__PURE__ */ v.jsxs("label", { className: "pm-checkbox", children: [
              /* @__PURE__ */ v.jsx("input", { type: "checkbox", checked: !!z.includeSubOrgs, onChange: (F) => Y(q, { includeSubOrgs: F.target.checked }) }),
              /* @__PURE__ */ v.jsx("span", { children: "包含下级组织" })
            ] }) : null
          ] }),
          /* @__PURE__ */ v.jsx(Ie, { type: "button", variant: "ghost", onClick: () => te(q), children: a.text("removeItem") })
        ] }, q))
      ] }),
      /* @__PURE__ */ v.jsx("h3", { children: a.text("limitsGroup") }),
      /* @__PURE__ */ v.jsx(Vt, { label: a.text("maxRequestBytes"), value: p.maxRequestBytes, onChange: (z) => h("maxRequestBytes", z), min: 1 }),
      /* @__PURE__ */ v.jsx(Vt, { label: a.text("maxOutputTokens"), value: p.maxOutputTokens, onChange: (z) => h("maxOutputTokens", z), min: 1 }),
      /* @__PURE__ */ v.jsx(Vt, { label: a.text("maxRequestsPerMinute"), value: p.maxRequestsPerMinute, onChange: (z) => h("maxRequestsPerMinute", z), min: 1 }),
      /* @__PURE__ */ v.jsx(Vt, { label: a.text("maxConcurrentInvocations"), value: p.maxConcurrentInvocations, onChange: (z) => h("maxConcurrentInvocations", z), min: 1 }),
      /* @__PURE__ */ v.jsx(Vt, { label: a.text("maxInvocationDuration"), value: p.maxInvocationDurationMillis, onChange: (z) => h("maxInvocationDurationMillis", z), min: 1e3 })
    ] }),
    /* @__PURE__ */ v.jsx(Ic, { mutation: S, t: a }),
    /* @__PURE__ */ v.jsx(Tg, { mutation: S, t: a, onCancel: () => u(!1) })
  ] }) }) });
}
function xN({ target: n, host: o, t: r, onOpenChange: a, onComplete: u }) {
  const f = Bc(), [d, p] = y.useState("");
  if (y.useEffect(() => {
    if (!n) {
      p(""), f.reset();
      return;
    }
    n.kind === "routes" && p(`${n.value.routeRevision}-off-${Date.now().toString(36).slice(-4)}`);
  }, [n]), !n || n.kind === "catalog") return null;
  const g = n, x = RN(g, r);
  async function S(h) {
    if (h.preventDefault(), g.kind === "routes" && !Mt(d)) {
      f.markInvalid();
      return;
    }
    const b = g.kind === "connections" ? rw(o, g.value) : g.kind === "pricing" ? uw(o, g.value) : fw(o, g.value, d);
    await f.run(() => b, u);
  }
  return /* @__PURE__ */ v.jsx(nN, { open: !0, onOpenChange: (h) => {
    f.loading || a(h);
  }, children: /* @__PURE__ */ v.jsx(oN, { title: x.title, description: x.description, children: /* @__PURE__ */ v.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: S, children: [
    g.kind === "routes" ? /* @__PURE__ */ v.jsx(Ae, { label: r.text("disabledRouteRevision"), children: /* @__PURE__ */ v.jsx(Xe, { value: d, onChange: (h) => p(h.target.value), required: !0, autoFocus: !0 }) }) : null,
    /* @__PURE__ */ v.jsx(Ic, { mutation: f, t: r }),
    /* @__PURE__ */ v.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ v.jsx(iN, { asChild: !0, children: /* @__PURE__ */ v.jsx(Ie, { type: "button", disabled: f.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ v.jsx(Ie, { variant: "danger", disabled: f.loading, children: f.loading ? r.text("working") : x.confirm })
    ] })
  ] }) }) });
}
function Bc() {
  const [n, o] = y.useState({ loading: !1 }), r = y.useRef(!0);
  return y.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...n,
    async run(a, u) {
      o({ loading: !0 });
      try {
        await a(), r.current && (o({ loading: !1 }), u());
      } catch (f) {
        r.current && o({ loading: !1, error: TN(f) });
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
  return n.invalid ? /* @__PURE__ */ v.jsx("p", { className: "pm-form-error", role: "alert", children: o.text("invalidForm") }) : n.error ? /* @__PURE__ */ v.jsx("p", { className: "pm-form-error", role: "alert", children: ON(n.error, o) }) : null;
}
function Tg({ mutation: n, t: o, onCancel: r }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "pm-form-actions", children: [
    /* @__PURE__ */ v.jsx(Ie, { type: "button", onClick: r, disabled: n.loading, children: o.text("cancel") }),
    /* @__PURE__ */ v.jsx(Ie, { variant: "primary", disabled: n.loading, children: n.loading ? o.text("working") : o.text("confirmPublish") })
  ] });
}
function Ae({ label: n, hint: o, children: r }) {
  return /* @__PURE__ */ v.jsxs("label", { className: "pm-field", children: [
    /* @__PURE__ */ v.jsxs("span", { className: o ? "praxis-title" : void 0, children: [
      n,
      o ? /* @__PURE__ */ v.jsx("praxis-tip", { label: n, text: o }) : null
    ] }),
    r
  ] });
}
function Vt({ label: n, value: o, onChange: r, min: a = 0 }) {
  return /* @__PURE__ */ v.jsx(Ae, { label: n, children: /* @__PURE__ */ v.jsx(Xe, { type: "number", inputMode: "numeric", min: a, step: 1, value: o, onChange: (u) => r(Number(u.target.value)), required: !0 }) });
}
function tp({ label: n, value: o, tone: r }) {
  return /* @__PURE__ */ v.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ v.jsx("span", { children: n }),
    /* @__PURE__ */ v.jsx("strong", { children: o })
  ] });
}
function np({ columns: n, text: o, action: r, onAction: a }) {
  return /* @__PURE__ */ v.jsx("tr", { children: /* @__PURE__ */ v.jsx("td", { colSpan: n, children: /* @__PURE__ */ v.jsxs("div", { className: "pm-state", children: [
    o,
    r && a ? /* @__PURE__ */ v.jsx(Ie, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function Fe({ children: n }) {
  return /* @__PURE__ */ v.jsx("span", { className: "pm-code", children: n });
}
function fc({ status: n, t: o }) {
  if (n === "catalog") return /* @__PURE__ */ v.jsx(mo, { tone: "neutral", children: o.text("published") });
  const r = n, a = n === "active" || n === "published" ? "success" : n === "retired" || n === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ v.jsx(mo, { tone: a, children: o.text(r) });
}
function bN(n) {
  return n === "connections" ? ["active", "revoked"] : n === "pricing" ? ["published", "retired"] : n === "routes" ? ["published", "disabled"] : [];
}
function Np(n) {
  return n.kind === "catalog" ? "catalog" : n.value.status;
}
function jp(n) {
  return n.kind === "catalog" ? n.value.routeRevision : String(n.value.revision);
}
function zp(n) {
  return n.kind === "catalog" || n.kind === "routes" ? n.value.routeKey : n.kind === "connections" ? n.value.connectionKey : n.value.pricingRevision;
}
function SN(n) {
  return (n.kind === "catalog" ? [n.value.routeKey, n.value.routeRevision, n.value.model, n.value.protocol] : n.kind === "connections" ? [n.value.connectionKey, n.value.connectionRevision, n.value.provider, n.value.upstream, n.value.status] : n.kind === "pricing" ? [n.value.pricingRevision, n.value.currency, n.value.status] : [n.value.routeKey, n.value.routeRevision, n.value.upstreamModel, n.value.connectionKey, n.value.pricingRevision, n.value.status]).join(" ").toLowerCase();
}
function CN(n, o) {
  return n.kind === "catalog" ? [[o.text("routeKey"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.routeKey })], [o.text("routeRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.routeRevision })], [o.text("model"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.model })], [o.text("protocol"), bc(n.value.protocol)], [o.text("maxOutputTokens"), o.number(n.value.maxOutputTokens)]] : n.kind === "connections" ? [[o.text("connectionKey"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.connectionKey })], [o.text("connectionRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.connectionRevision })], [o.text("provider"), n.value.provider], [o.text("upstream"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.upstream })], [o.text("credentialSecretId"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.credentialSecretId })], [o.text("credentialGrantId"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.credentialGrantId })], [o.text("authScheme"), GC(n.value.authScheme, o)], ...n.value.authHeaderName ? [[o.text("authHeaderName"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.authHeaderName })]] : []] : n.kind === "pricing" ? [[o.text("pricingRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.pricingRevision })], [o.text("currency"), n.value.currency], [o.text("inputProviderRate"), o.number(n.value.inputProviderMicrosPerMillion)], [o.text("outputProviderRate"), o.number(n.value.outputProviderMicrosPerMillion)], [o.text("cacheReadProviderRate"), o.number(n.value.cacheReadProviderMicrosPerMillion)], [o.text("cacheWriteProviderRate"), o.number(n.value.cacheWriteProviderMicrosPerMillion)], [o.text("inputCreditRate"), o.number(n.value.inputCreditUnitsPerMillion)], [o.text("outputCreditRate"), o.number(n.value.outputCreditUnitsPerMillion)], [o.text("cacheReadCreditRate"), o.number(n.value.cacheReadCreditUnitsPerMillion)], [o.text("cacheWriteCreditRate"), o.number(n.value.cacheWriteCreditUnitsPerMillion)]] : [[o.text("routeKey"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.routeKey })], [o.text("routeRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.routeRevision })], [o.text("connectionKey"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.connectionKey })], [o.text("connectionRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.connectionRevision })], [o.text("pricingRevision"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.pricingRevision })], [o.text("protocol"), bc(n.value.protocol)], [o.text("upstreamModel"), /* @__PURE__ */ v.jsx(Fe, { children: n.value.upstreamModel })], [o.text("maxRequestBytes"), o.number(n.value.maxRequestBytes)], [o.text("maxOutputTokens"), o.number(n.value.maxOutputTokens)], [o.text("maxRequestsPerMinute"), o.number(n.value.maxRequestsPerMinute)], [o.text("maxConcurrentInvocations"), o.number(n.value.maxConcurrentInvocations)], [o.text("maxInvocationDuration"), o.number(n.value.maxInvocationDurationMillis)]];
}
function _N(n, o) {
  return n.kind === "connections" ? o.text("revoke") : n.kind === "pricing" ? o.text("retire") : o.text("disable");
}
function RN(n, o) {
  return n.kind === "connections" ? { title: o.text("revokeTitle"), description: o.text("revokeDescription"), confirm: o.text("confirmRevoke") } : n.kind === "pricing" ? { title: o.text("retireTitle"), description: o.text("retireDescription"), confirm: o.text("confirmRetire") } : { title: o.text("disableTitle"), description: o.text("disableDescription"), confirm: o.text("confirmDisable") };
}
function bc(n) {
  return n === "openai_responses" ? "OpenAI Responses" : n === "openai_chat" ? "OpenAI Chat" : n === "google_generate_content" ? "Google Generate Content" : "Anthropic Messages";
}
function GC(n, o) {
  return n === "bearer" ? o.text("bearer") : n === "x_api_key" ? o.text("xApiKey") : o.text("customHeader");
}
function wN(n) {
  try {
    return new URL(n).host;
  } catch {
    return n;
  }
}
function EN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(n);
}
function qC(n) {
  return Number.isSafeInteger(n) && n >= 0;
}
function TN(n) {
  return n instanceof On ? n : new On(503, "request_failed");
}
function ON(n, o) {
  return n.status === 403 ? o.text("forbidden") : n.status === 409 || n.status === 412 ? o.text("conflict") : n.status === 429 ? o.text("rateLimited") : n.code === "invalid_response" ? o.text("responseInvalid") : o.text("mutationFailed");
}
const MN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.flex{display:flex}.inline{display:inline}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:var(--praxis-ink,#17243b);--pm-muted:var(--praxis-secondary,#50617a);--pm-line:var(--praxis-line,#dce3ed);--pm-soft:var(--praxis-subtle,#f7f9fc);--pm-panel:#fff;--pm-brand:var(--praxis-action,#2554ce);--pm-brand-hover:var(--praxis-hover,#1b40a6);--pm-brand-soft:var(--praxis-selection,#e9efff);--pm-focus:var(--praxis-focus,#3565df);--pm-success:var(--praxis-success,#087451);--pm-success-soft:#137a5014;--pm-warning:var(--praxis-warning,#935407);--pm-warning-soft:#f59e0b1a;--pm-danger:var(--praxis-danger,#b52c36);--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pm-page :is(button,input){font-family:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-title-block>div{align-items:center;gap:6px;display:flex}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px;line-height:22px}.pm-workspace{background:var(--pm-panel);border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:68px;padding:12px 16px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fff;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%}.pm-table-shell th{background:var(--praxis-subtle,#f7f9fc);color:var(--pm-muted);letter-spacing:normal;text-align:left;white-space:nowrap;padding:10px 16px;font-size:13px;font-weight:600}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px;font-size:13px;line-height:20px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link,.pm-versioned{overflow-wrap:anywhere;gap:2px;display:grid}.pm-table-link small,.pm-versioned small{color:var(--pm-muted);font-size:12px;font-weight:450}.pm-table-link strong{color:var(--pm-brand);font-weight:550}.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:right;font-variant-numeric:tabular-nums}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;min-height:55px;padding:8px 14px;font-size:12px;display:flex}.pm-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pm-pagination label{align-items:center;gap:7px;display:flex}.pm-pagination .pm-select{width:74px;min-height:34px}.pm-button{border-radius:var(--praxis-control-radius,8px);cursor:pointer;border:1px solid #0000;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{border-radius:var(--praxis-control-radius,8px);color:var(--pm-ink);background:#fff;border:1px solid #b9c5d6;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);font:14px/1.5 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px;overflow-y:auto}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;flex-direction:column;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;display:flex;position:fixed;top:0;bottom:0;right:0;overflow:hidden;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{border-radius:var(--praxis-control-radius,8px);color:var(--pm-muted);cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 22px 22px;scroll-padding-bottom:84px;overflow-y:auto}.pm-form{grid-template-columns:minmax(0,1fr);gap:17px;display:grid}.pm-modal .pm-dialog-body{padding-bottom:0}.pm-alert .pm-form-actions{margin-top:16px;padding-bottom:0;position:static}.pm-form-grid h3{border-top:1px solid var(--pm-line);color:var(--pm-ink);grid-column:1/-1;padding-top:14px;font-size:14px;font-weight:600}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding:16px 0;display:flex;position:sticky;bottom:0}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{z-index:2;border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:22px -22px -22px;padding:14px 22px;display:flex;position:sticky;bottom:-22px}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@container not (min-width:640px){.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:left}}.pm-modal,.pm-drawer,.pm-alert{overflow-wrap:anywhere;overscroll-behavior:contain;scroll-padding-bottom:84px}.pm-pagination,.pm-pagination>div{flex-wrap:wrap}@media(max-width:899px){.pm-page{padding:18px 14px}.pm-title-block{flex:208px;min-width:0}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pm-title-block p{font-size:14px;line-height:22px}.pm-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pm-page .pm-button,.pm-input,.pm-select{min-height:44px}.pm-summary-item{overflow-wrap:anywhere}.pm-detail-status{flex-wrap:wrap}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{flex:none;min-width:0;max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}.pm-toolbar{flex-wrap:wrap;justify-content:flex-start}.pm-count{color:var(--pm-muted);margin-left:auto;font-size:13px}.pm-summary-item>span{font-size:13px;font-weight:500}.pm-summary-item strong{font-size:25px;font-weight:650;line-height:1.25}.pm-table-link{align-content:center;min-height:32px}.pm-table-link strong{font-size:14px}.pm-table-shell tr:focus-within{background:var(--pm-soft)}.pm-table-shell td code{font-size:12px;line-height:19px}@container (min-width:640px){.pm-table-shell :is([data-column=input],[data-column=output],[data-column=limit]){text-align:right;font-variant-numeric:tabular-nums}}@media(max-width:700px){.pm-count{margin:0}.pm-table-link{min-height:44px}}.pm-table-shell tbody tr{cursor:pointer}.pm-table-shell th[data-column=actions],.pm-table-shell td[data-column=actions]{text-align:right;white-space:nowrap}.pm-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pm-row-action-btn{border:1px solid var(--pm-line);min-width:0;min-height:28px;color:var(--pm-ink);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-row-action-btn:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-row-action-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pm-row-action-btn--primary{color:var(--pm-brand);background:var(--pm-brand-soft);border-color:#2554ce4d}.pm-row-action-btn--danger{color:var(--pm-danger);background:var(--pm-danger-soft);border-color:#b6362e3d}.pm-row-action-btn--danger:hover:not(:disabled){color:var(--pm-danger);background:#b6362e24;border-color:#b6362e73}.pm-row-action-btn--icon{min-width:28px;padding:0 6px}.pm-row-actions-more{display:inline-flex;position:relative}.pm-row-actions-menu{z-index:160;background:var(--pm-panel);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pm-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pm-ink);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pm-row-actions-item:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand)}.pm-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pm-row-actions-item--danger{color:var(--pm-danger)}.pm-row-actions-item--danger:hover:not(:disabled){background:var(--pm-danger-soft);color:var(--pm-danger)}.praxis-inspector-pane.pm-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pm-line);background:var(--pm-panel);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);color:var(--pm-ink);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pm-inspector,.praxis-inspector-pane.pm-inspector *{box-sizing:border-box}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pm-collapse-btn{border:1px solid var(--pm-line);min-height:30px;color:var(--pm-muted);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-collapse-btn:hover{background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-collapse-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-policy-badges{flex-wrap:wrap;align-items:center;gap:4px;display:inline-flex}.pm-probe-card,.pm-policy-detail{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;margin:12px 0 16px;padding:12px}.pm-probe-card__head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;display:flex}.pm-probe-card__note{color:var(--pm-muted,#64748b);margin:6px 0 0;font-size:13px}.pm-probe-card__error{color:#dc2626;margin:6px 0 0;font-size:13px}.pm-probe-list{flex-direction:column;gap:8px;margin:8px 0 0;padding:0;list-style:none;display:flex}.pm-probe-row{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:4px;padding:8px 10px;display:flex}.pm-probe-row__main{flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;display:flex}.pm-probe-row__model{color:var(--pm-muted,#64748b);font-size:12px}.pm-probe-row__meta{color:var(--pm-muted,#64748b);gap:10px;font-size:12px;display:flex}.pm-policy-detail__group{margin-top:8px}.pm-policy-detail__label{color:var(--pm-muted,#64748b);margin-bottom:4px;font-size:12px;font-weight:600;display:block}.pm-policy-detail ul,.pm-policy-detail ol{flex-direction:column;gap:4px;margin:0;padding-left:18px;font-size:13px;display:flex}.pm-policy-section{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;flex-direction:column;grid-column:1/-1;gap:10px;padding:12px;display:flex}.pm-policy-section__head{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-policy-item{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:8px;padding:10px;display:flex}.pm-policy-item__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.pm-policy-item__foot{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-checkbox{color:var(--pm-text,#0f172a);cursor:pointer;align-items:center;gap:6px;font-size:13px;display:inline-flex}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Pp = "praxis-llm-gateway-module-v0.2.12";
let ip = 0;
function kc(n, o, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (W1(o), !o.hasCapability(Gn[r])) throw new TypeError("Praxis Model capability is missing");
  zN(), ip += 1;
  const a = Z1.createRoot(n);
  a.render(/* @__PURE__ */ v.jsx(aN, { host: o, area: r }));
  let u = !0;
  return {
    unmount() {
      var f;
      u && (u = !1, a.unmount(), ip -= 1, ip === 0 && ((f = document.querySelector(`style[data-praxis-module="${Pp}"]`)) == null || f.remove()));
    }
  };
}
function DN(n, o) {
  return kc(n, o, "catalog");
}
function AN(n, o) {
  return kc(n, o, "connections");
}
function NN(n, o) {
  return kc(n, o, "pricing");
}
function jN(n, o) {
  return kc(n, o, "routes");
}
function zN() {
  if (document.querySelector(`style[data-praxis-module="${Pp}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Pp, n.textContent = MN, document.head.append(n);
}
var sx;
(sx = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || sx.register({
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.12",
  exports: {
    mountPraxisModelCatalogModule: DN,
    mountPraxisModelConnectionsModule: AN,
    mountPraxisModelPricingModule: NN,
    mountPraxisModelRoutesModule: jN
  }
});
export {
  DN as mountPraxisModelCatalogModule,
  AN as mountPraxisModelConnectionsModule,
  NN as mountPraxisModelPricingModule,
  jN as mountPraxisModelRoutesModule
};
