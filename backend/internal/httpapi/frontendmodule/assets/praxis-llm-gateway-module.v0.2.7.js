var ky = (n) => {
  throw TypeError(n);
};
var Yy = (n, l, r) => l.has(n) || ky("Cannot " + r);
var Ct = (n, l, r) => (Yy(n, l, "read from private field"), r ? r.call(n) : l.get(n)), Ky = (n, l, r) => l.has(n) ? ky("Cannot add the same private member more than once") : l instanceof WeakSet ? l.add(n) : l.set(n, r), bd = (n, l, r, a) => (Yy(n, l, "write to private field"), a ? a.call(n, r) : l.set(n, r), r);
function $R(n, l) {
  for (var r = 0; r < l.length; r++) {
    const a = l[r];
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
function oS(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Cd = { exports: {} }, Zr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xy;
function VR() {
  if (Xy) return Zr;
  Xy = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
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
  return Zr.Fragment = l, Zr.jsx = r, Zr.jsxs = r, Zr;
}
var Zy;
function BR() {
  return Zy || (Zy = 1, Cd.exports = VR()), Cd.exports;
}
var b = BR(), _d = { exports: {} }, Qr = {}, Rd = { exports: {} }, Ed = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qy;
function IR() {
  return Qy || (Qy = 1, (function(n) {
    function l(Y, te) {
      var K = Y.length;
      Y.push(te);
      e: for (; 0 < K; ) {
        var oe = K - 1 >>> 1, Q = Y[oe];
        if (0 < u(Q, te))
          Y[oe] = te, Y[K] = Q, K = oe;
        else break e;
      }
    }
    function r(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function a(Y) {
      if (Y.length === 0) return null;
      var te = Y[0], K = Y.pop();
      if (K !== te) {
        Y[0] = K;
        e: for (var oe = 0, Q = Y.length, he = Q >>> 1; oe < he; ) {
          var Ne = 2 * (oe + 1) - 1, Ge = Y[Ne], M = Ne + 1, B = Y[M];
          if (0 > u(Ge, K))
            M < Q && 0 > u(B, Ge) ? (Y[oe] = B, Y[M] = K, oe = M) : (Y[oe] = Ge, Y[Ne] = K, oe = Ne);
          else if (M < Q && 0 > u(B, K))
            Y[oe] = B, Y[M] = K, oe = M;
          else break e;
        }
      }
      return te;
    }
    function u(Y, te) {
      var K = Y.sortIndex - te.sortIndex;
      return K !== 0 ? K : Y.id - te.id;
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
    var m = [], y = [], x = 1, h = null, S = 3, _ = !1, E = !1, R = !1, T = !1, w = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    function j(Y) {
      for (var te = r(y); te !== null; ) {
        if (te.callback === null) a(y);
        else if (te.startTime <= Y)
          a(y), te.sortIndex = te.expirationTime, l(m, te);
        else break;
        te = r(y);
      }
    }
    function A(Y) {
      if (R = !1, j(Y), !E)
        if (r(m) !== null)
          E = !0, $ || ($ = !0, le());
        else {
          var te = r(y);
          te !== null && de(A, te.startTime - Y);
        }
    }
    var $ = !1, L = -1, q = 5, Z = -1;
    function J() {
      return T ? !0 : !(n.unstable_now() - Z < q);
    }
    function ue() {
      if (T = !1, $) {
        var Y = n.unstable_now();
        Z = Y;
        var te = !0;
        try {
          e: {
            E = !1, R && (R = !1, U(L), L = -1), _ = !0;
            var K = S;
            try {
              t: {
                for (j(Y), h = r(m); h !== null && !(h.expirationTime > Y && J()); ) {
                  var oe = h.callback;
                  if (typeof oe == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var Q = oe(
                      h.expirationTime <= Y
                    );
                    if (Y = n.unstable_now(), typeof Q == "function") {
                      h.callback = Q, j(Y), te = !0;
                      break t;
                    }
                    h === r(m) && a(m), j(Y);
                  } else a(m);
                  h = r(m);
                }
                if (h !== null) te = !0;
                else {
                  var he = r(y);
                  he !== null && de(
                    A,
                    he.startTime - Y
                  ), te = !1;
                }
              }
              break e;
            } finally {
              h = null, S = K, _ = !1;
            }
            te = void 0;
          }
        } finally {
          te ? le() : $ = !1;
        }
      }
    }
    var le;
    if (typeof z == "function")
      le = function() {
        z(ue);
      };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), fe = pe.port2;
      pe.port1.onmessage = ue, le = function() {
        fe.postMessage(null);
      };
    } else
      le = function() {
        w(ue, 0);
      };
    function de(Y, te) {
      L = w(function() {
        Y(n.unstable_now());
      }, te);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, n.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(Y) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var te = 3;
          break;
        default:
          te = S;
      }
      var K = S;
      S = te;
      try {
        return Y();
      } finally {
        S = K;
      }
    }, n.unstable_requestPaint = function() {
      T = !0;
    }, n.unstable_runWithPriority = function(Y, te) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var K = S;
      S = Y;
      try {
        return te();
      } finally {
        S = K;
      }
    }, n.unstable_scheduleCallback = function(Y, te, K) {
      var oe = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? oe + K : oe) : K = oe, Y) {
        case 1:
          var Q = -1;
          break;
        case 2:
          Q = 250;
          break;
        case 5:
          Q = 1073741823;
          break;
        case 4:
          Q = 1e4;
          break;
        default:
          Q = 5e3;
      }
      return Q = K + Q, Y = {
        id: x++,
        callback: te,
        priorityLevel: Y,
        startTime: K,
        expirationTime: Q,
        sortIndex: -1
      }, K > oe ? (Y.sortIndex = K, l(y, Y), r(m) === null && Y === r(y) && (R ? (U(L), L = -1) : R = !0, de(A, K - oe))) : (Y.sortIndex = Q, l(m, Y), E || _ || (E = !0, $ || ($ = !0, le()))), Y;
    }, n.unstable_shouldYield = J, n.unstable_wrapCallback = function(Y) {
      var te = S;
      return function() {
        var K = S;
        S = te;
        try {
          return Y.apply(this, arguments);
        } finally {
          S = K;
        }
      };
    };
  })(Ed)), Ed;
}
var Jy;
function GR() {
  return Jy || (Jy = 1, Rd.exports = IR()), Rd.exports;
}
var wd = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wy;
function qR() {
  if (Wy) return ye;
  Wy = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function E(M) {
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
  }, T = Object.assign, w = {};
  function U(M, B, X) {
    this.props = M, this.context = B, this.refs = w, this.updater = X || R;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(M, B) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, B, "setState");
  }, U.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function z() {
  }
  z.prototype = U.prototype;
  function j(M, B, X) {
    this.props = M, this.context = B, this.refs = w, this.updater = X || R;
  }
  var A = j.prototype = new z();
  A.constructor = j, T(A, U.prototype), A.isPureReactComponent = !0;
  var $ = Array.isArray;
  function L() {
  }
  var q = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function J(M, B, X) {
    var ie = X.ref;
    return {
      $$typeof: n,
      type: M,
      key: B,
      ref: ie !== void 0 ? ie : null,
      props: X
    };
  }
  function ue(M, B) {
    return J(M.type, B, M.props);
  }
  function le(M) {
    return typeof M == "object" && M !== null && M.$$typeof === n;
  }
  function pe(M) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(X) {
      return B[X];
    });
  }
  var fe = /\/+/g;
  function de(M, B) {
    return typeof M == "object" && M !== null && M.key != null ? pe("" + M.key) : B.toString(36);
  }
  function Y(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(L, L) : (M.status = "pending", M.then(
          function(B) {
            M.status === "pending" && (M.status = "fulfilled", M.value = B);
          },
          function(B) {
            M.status === "pending" && (M.status = "rejected", M.reason = B);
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
  function te(M, B, X, ie, Se) {
    var be = typeof M;
    (be === "undefined" || be === "boolean") && (M = null);
    var ne = !1;
    if (M === null) ne = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          ne = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case n:
            case l:
              ne = !0;
              break;
            case x:
              return ne = M._init, te(
                ne(M._payload),
                B,
                X,
                ie,
                Se
              );
          }
      }
    if (ne)
      return Se = Se(M), ne = ie === "" ? "." + de(M, 0) : ie, $(Se) ? (X = "", ne != null && (X = ne.replace(fe, "$&/") + "/"), te(Se, B, X, "", function(xe) {
        return xe;
      })) : Se != null && (le(Se) && (Se = ue(
        Se,
        X + (Se.key == null || M && M.key === Se.key ? "" : ("" + Se.key).replace(
          fe,
          "$&/"
        ) + "/") + ne
      )), B.push(Se)), 1;
    ne = 0;
    var W = ie === "" ? "." : ie + ":";
    if ($(M))
      for (var re = 0; re < M.length; re++)
        ie = M[re], be = W + de(ie, re), ne += te(
          ie,
          B,
          X,
          be,
          Se
        );
    else if (re = E(M), typeof re == "function")
      for (M = re.call(M), re = 0; !(ie = M.next()).done; )
        ie = ie.value, be = W + de(ie, re++), ne += te(
          ie,
          B,
          X,
          be,
          Se
        );
    else if (be === "object") {
      if (typeof M.then == "function")
        return te(
          Y(M),
          B,
          X,
          ie,
          Se
        );
      throw B = String(M), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ne;
  }
  function K(M, B, X) {
    if (M == null) return M;
    var ie = [], Se = 0;
    return te(M, ie, "", "", function(be) {
      return B.call(X, be, Se++);
    }), ie;
  }
  function oe(M) {
    if (M._status === -1) {
      var B = M._result, X = B();
      X.then(
        function(ie) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = ie, X.status === void 0 && (X.status = "fulfilled", X.value = ie));
        },
        function(ie) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = ie, X.status === void 0 && (X.status = "rejected", X.reason = ie));
        }
      ), M._status === -1 && (M._status = 0, M._result = X);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var Q = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function he(M) {
    var B = q.T, X = {};
    X.types = B !== null ? B.types : null, q.T = X;
    try {
      var ie = M(), Se = q.S;
      Se !== null && Se(X, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(L, Q);
    } catch (be) {
      Q(be);
    } finally {
      B !== null && X.types !== null && (B.types = X.types), q.T = B;
    }
  }
  function Ne(M) {
    var B = q.T;
    if (B !== null) {
      var X = B.types;
      X === null ? B.types = [M] : X.indexOf(M) === -1 && X.push(M);
    } else he(Ne.bind(null, M));
  }
  var Ge = {
    map: K,
    forEach: function(M, B, X) {
      K(
        M,
        function() {
          B.apply(this, arguments);
        },
        X
      );
    },
    count: function(M) {
      var B = 0;
      return K(M, function() {
        B++;
      }), B;
    },
    toArray: function(M) {
      return K(M, function(B) {
        return B;
      }) || [];
    },
    only: function(M) {
      if (!le(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return ye.Activity = h, ye.Children = Ge, ye.Component = U, ye.Fragment = r, ye.Profiler = u, ye.PureComponent = j, ye.StrictMode = a, ye.Suspense = m, ye.ViewTransition = S, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return q.H.useMemoCache(M);
    }
  }, ye.addTransitionType = Ne, ye.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(M, B, X) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var ie = T({}, M.props), Se = M.key;
    if (B != null)
      for (be in B.key !== void 0 && (Se = "" + B.key), B)
        !Z.call(B, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && B.ref === void 0 || (ie[be] = B[be]);
    var be = arguments.length - 2;
    if (be === 1) ie.children = X;
    else if (1 < be) {
      for (var ne = Array(be), W = 0; W < be; W++)
        ne[W] = arguments[W + 2];
      ie.children = ne;
    }
    return J(M.type, Se, ie);
  }, ye.createContext = function(M) {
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
  }, ye.createElement = function(M, B, X) {
    var ie, Se = {}, be = null;
    if (B != null)
      for (ie in B.key !== void 0 && (be = "" + B.key), B)
        Z.call(B, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (Se[ie] = B[ie]);
    var ne = arguments.length - 2;
    if (ne === 1) Se.children = X;
    else if (1 < ne) {
      for (var W = Array(ne), re = 0; re < ne; re++)
        W[re] = arguments[re + 2];
      Se.children = W;
    }
    if (M && M.defaultProps)
      for (ie in ne = M.defaultProps, ne)
        Se[ie] === void 0 && (Se[ie] = ne[ie]);
    return J(M, be, Se);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(M) {
    return { $$typeof: p, render: M };
  }, ye.isValidElement = le, ye.lazy = function(M) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: M },
      _init: oe
    };
  }, ye.memo = function(M, B) {
    return {
      $$typeof: y,
      type: M,
      compare: B === void 0 ? null : B
    };
  }, ye.startTransition = he, ye.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, ye.use = function(M) {
    return q.H.use(M);
  }, ye.useActionState = function(M, B, X) {
    return q.H.useActionState(M, B, X);
  }, ye.useCallback = function(M, B) {
    return q.H.useCallback(M, B);
  }, ye.useContext = function(M) {
    return q.H.useContext(M);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(M, B) {
    return q.H.useDeferredValue(M, B);
  }, ye.useEffect = function(M, B) {
    return q.H.useEffect(M, B);
  }, ye.useEffectEvent = function(M) {
    return q.H.useEffectEvent(M);
  }, ye.useId = function() {
    return q.H.useId();
  }, ye.useImperativeHandle = function(M, B, X) {
    return q.H.useImperativeHandle(M, B, X);
  }, ye.useInsertionEffect = function(M, B) {
    return q.H.useInsertionEffect(M, B);
  }, ye.useLayoutEffect = function(M, B) {
    return q.H.useLayoutEffect(M, B);
  }, ye.useMemo = function(M, B) {
    return q.H.useMemo(M, B);
  }, ye.useOptimistic = function(M, B) {
    return q.H.useOptimistic(M, B);
  }, ye.useReducer = function(M, B, X) {
    return q.H.useReducer(M, B, X);
  }, ye.useRef = function(M) {
    return q.H.useRef(M);
  }, ye.useState = function(M) {
    return q.H.useState(M);
  }, ye.useSyncExternalStore = function(M, B, X) {
    return q.H.useSyncExternalStore(
      M,
      B,
      X
    );
  }, ye.useTransition = function() {
    return q.H.useTransition();
  }, ye.version = "19.3.1", ye;
}
var e0;
function Np() {
  return e0 || (e0 = 1, wd.exports = qR()), wd.exports;
}
var Td = { exports: {} }, _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var t0;
function FR() {
  if (t0) return _t;
  t0 = 1;
  var n = Np();
  function l(x) {
    var h = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        h += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + x + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var a = {
    d: {
      f: r,
      r: function() {
        throw Error(l(522));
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
  function p(x, h, S) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: x,
      containerInfo: h,
      implementation: S
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, h) {
    if (x === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, _t.browser = function(x) {
    return { $$typeof: f, _reason: x };
  }, _t.createPortal = function(x, h) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(l(299));
    return p(x, h, null, S);
  }, _t.flushSync = function(x) {
    var h = m.T, S = a.p;
    try {
      if (m.T = null, a.p = 2, x) return x();
    } finally {
      m.T = h, a.p = S, a.d.f();
    }
  }, _t.preconnect = function(x, h) {
    typeof x == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, a.d.C(x, h));
  }, _t.prefetchDNS = function(x) {
    typeof x == "string" && a.d.D(x);
  }, _t.preinit = function(x, h) {
    if (typeof x == "string" && h && typeof h.as == "string") {
      var S = h.as, _ = y(S, h.crossOrigin), E = typeof h.integrity == "string" ? h.integrity : void 0, R = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? a.d.S(
        x,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: _,
          integrity: E,
          fetchPriority: R
        }
      ) : S === "script" && a.d.X(x, {
        crossOrigin: _,
        integrity: E,
        fetchPriority: R,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, _t.preinitModule = function(x, h) {
    if (typeof x == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var S = y(
            h.as,
            h.crossOrigin
          );
          a.d.M(x, {
            crossOrigin: S,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && a.d.M(x);
  }, _t.preload = function(x, h) {
    if (typeof x == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var S = h.as, _ = y(S, h.crossOrigin);
      a.d.L(x, S, {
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
  }, _t.preloadModule = function(x, h) {
    if (typeof x == "string")
      if (h) {
        var S = y(h.as, h.crossOrigin);
        a.d.m(x, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: S,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else a.d.m(x);
  }, _t.requestFormReset = function(x) {
    a.d.r(x);
  }, _t.unstable_batchedUpdates = function(x, h) {
    return x(h);
  }, _t.useFormState = function(x, h, S) {
    return m.H.useFormState(x, h, S);
  }, _t.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, _t.version = "19.3.1", _t;
}
var n0;
function rS() {
  if (n0) return Td.exports;
  n0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), Td.exports = FR(), Td.exports;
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
var i0;
function kR() {
  if (i0) return Qr;
  i0 = 1;
  var n = GR(), l = Np(), r = rS();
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
  function m(e) {
    if (f(e) !== e)
      throw Error(a(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var i = e, o = t; ; ) {
      var c = i.return;
      if (c === null) break;
      var s = c.alternate;
      if (s === null) {
        if (o = c.return, o !== null) {
          i = o;
          continue;
        }
        break;
      }
      if (c.child === s.child) {
        for (s = c.child; s; ) {
          if (s === i) return m(c), e;
          if (s === o) return m(c), t;
          s = s.sibling;
        }
        throw Error(a(188));
      }
      if (i.return !== o.return) i = c, o = s;
      else {
        for (var g = !1, C = c.child; C; ) {
          if (C === i) {
            g = !0, i = c, o = s;
            break;
          }
          if (C === o) {
            g = !0, o = c, i = s;
            break;
          }
          C = C.sibling;
        }
        if (!g) {
          for (C = s.child; C; ) {
            if (C === i) {
              g = !0, i = s, o = c;
              break;
            }
            if (C === o) {
              g = !0, o = s, i = c;
              break;
            }
            C = C.sibling;
          }
          if (!g) throw Error(a(189));
        }
      }
      if (i.alternate !== o) throw Error(a(190));
    }
    if (i.tag !== 3) throw Error(a(188));
    return i.stateNode.current === i ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, i, o, c, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, o, c, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        i,
        o,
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
  function E(e) {
    var t = [null, null], i = S(e);
    return i === null || R(
      t,
      e,
      i.child,
      { foundSelf: !1 }
    ), t;
  }
  function R(e, t, i, o) {
    for (; i !== null; ) {
      if (i === t) o.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (o.foundSelf) return e[1] = i, !0;
        e[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && R(
        e,
        t,
        i.child,
        o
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
  var w = null, U = null;
  function z(e, t, i) {
    return e === i ? !0 : e === t ? (w = e, !0) : !1;
  }
  function j(e, t, i) {
    return e === i ? (U = e, !1) : e === t ? (U !== null && (w = e), !0) : !1;
  }
  function A(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function $(e, t, i) {
    for (var o = 0, c = e; c; c = i(c)) o++;
    c = 0;
    for (var s = t; s; s = i(s)) c++;
    for (; 0 < o - c; ) e = i(e), o--;
    for (; 0 < c - o; ) t = i(t), c--;
    for (; o--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = i(e), t = i(t);
    }
    return null;
  }
  var L = Object.assign, q = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), J = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), fe = Symbol.for("react.consumer"), de = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), Ne = Symbol.for("react.legacy_hidden"), Ge = Symbol.for("react.memo_cache_sentinel"), M = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), X = Symbol.iterator;
  function ie(e) {
    return e === null || typeof e != "object" ? null : (e = X && e[X] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case pe:
        return "Profiler";
      case le:
        return "StrictMode";
      case te:
        return "Suspense";
      case K:
        return "SuspenseList";
      case he:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case J:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case fe:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case oe:
          return t = e.displayName || null, t !== null ? t : be(e.type) || "Memo";
        case Q:
          t = e._payload, e = e._init;
          try {
            return be(e(t));
          } catch {
          }
      }
    return null;
  }
  var ne = Array.isArray, W = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ee = [], Oe = -1;
  function ft(e) {
    return { current: e };
  }
  function ke(e) {
    0 > Oe || (e.current = Ee[Oe], Ee[Oe] = null, Oe--);
  }
  function ze(e, t) {
    Oe++, Ee[Oe] = e.current, e.current = t;
  }
  var tn = ft(null), yl = ft(null), On = ft(null), ii = ft(null);
  function fa(e, t) {
    switch (ze(On, t), ze(yl, e), ze(tn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ty(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ty(t), e = ny(t, e);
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
    ke(tn), ze(tn, e);
  }
  function Ql() {
    ke(tn), ke(yl), ke(On);
  }
  function Vc(e) {
    var t = e.memoizedState;
    t !== null && ($o._currentValue = t.memoizedState, ze(ii, e)), t = tn.current;
    var i = ny(t, e.type);
    t !== i && (ze(yl, e), ze(tn, i));
  }
  function da(e) {
    yl.current === e && (ke(tn), ke(yl)), ii.current === e && (ke(ii), $o._currentValue = xe);
  }
  var Bc, Cm;
  function ji(e) {
    if (Bc === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        Bc = t && t[1] || "", Cm = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Bc + e + Cm;
  }
  var Ic = !1;
  function Gc(e, t) {
    if (!e || Ic) return "";
    Ic = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var k = function() {
                throw Error();
              };
              if (Object.defineProperty(k.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(k, []);
                } catch (ee) {
                  var N = ee;
                }
                Reflect.construct(e, [], k);
              } else {
                try {
                  k.call();
                } catch (ee) {
                  N = ee;
                }
                k = !1;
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
                  }), k = !0, new e();
                } finally {
                  k && (I !== void 0 ? Object.defineProperty(e.prototype, "props", I) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ee) {
                N = ee;
              }
              (k = e()) && typeof k.catch == "function" && k.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && N && typeof ee.stack == "string")
              return [ee.stack, N.stack];
          }
          return [null, null];
        }
      };
      o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        o.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = o.DetermineComponentFrameRoot(), g = s[0], C = s[1];
      if (g && C) {
        var O = g.split(`
`), H = C.split(`
`);
        for (c = o = 0; o < O.length && !O[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; c < H.length && !H[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (o === O.length || c === H.length)
          for (o = O.length - 1, c = H.length - 1; 1 <= o && 0 <= c && O[o] !== H[c]; )
            c--;
        for (; 1 <= o && 0 <= c; o--, c--)
          if (O[o] !== H[c]) {
            if (o !== 1 || c !== 1)
              do
                if (o--, c--, 0 > c || O[o] !== H[c]) {
                  var G = `
` + O[o].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= o && 0 <= c);
            break;
          }
      }
    } finally {
      Ic = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? ji(i) : "";
  }
  function GC(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ji(e.type);
      case 16:
        return ji("Lazy");
      case 13:
        return e.child !== t && t !== null ? ji("Suspense Fallback") : ji("Suspense");
      case 19:
        return ji("SuspenseList");
      case 0:
      case 15:
        return Gc(e.type, !1);
      case 11:
        return Gc(e.type.render, !1);
      case 1:
        return Gc(e.type, !0);
      case 31:
        return ji("Activity");
      case 30:
        return ji("ViewTransition");
      default:
        return "";
    }
  }
  function _m(e) {
    try {
      var t = "", i = null;
      do
        t += GC(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var qc = Object.prototype.hasOwnProperty, Fc = n.unstable_scheduleCallback, kc = n.unstable_cancelCallback, qC = n.unstable_shouldYield, FC = n.unstable_requestPaint, Bt = n.unstable_now, kC = n.unstable_getCurrentPriorityLevel, Rm = n.unstable_ImmediatePriority, Em = n.unstable_UserBlockingPriority, pa = n.unstable_NormalPriority, YC = n.unstable_LowPriority, wm = n.unstable_IdlePriority, KC = n.log, XC = n.unstable_setDisableYieldValue, ir = null, It = null;
  function Pi(e) {
    if (typeof KC == "function" && XC(e), It && typeof It.setStrictMode == "function")
      try {
        It.setStrictMode(ir, e);
      } catch {
      }
  }
  var Gt = Math.clz32 ? Math.clz32 : JC, ZC = Math.log, QC = Math.LN2;
  function JC(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ZC(e) / QC | 0) | 0;
  }
  var ma = 256, ga = 262144, va = 4194304;
  function Sl(e) {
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
  function ha(e, t, i) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var c = 0, s = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var C = o & 134217727;
    return C !== 0 ? (o = C & ~s, o !== 0 ? c = Sl(o) : (g &= C, g !== 0 ? c = Sl(g) : i || (i = C & ~e, i !== 0 && (c = Sl(i))))) : (C = o & ~s, C !== 0 ? c = Sl(C) : g !== 0 ? c = Sl(g) : i || (i = o & ~e, i !== 0 && (c = Sl(i)))), c === 0 ? 0 : t !== 0 && t !== c && (t & s) === 0 && (s = c & -c, i = t & -t, s >= i || s === 32 && (i & 4194048) !== 0) ? t : c;
  }
  function lr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Tm(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var o = 31 - Gt(i), c = 1 << o;
        t |= e[o], i &= ~c;
      }
    return t;
  }
  function WC(e, t) {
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
  function Om() {
    var e = va;
    return va <<= 1, (va & 62914560) === 0 && (va = 4194304), e;
  }
  function Yc(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function or(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function e1(e, t, i, o, c, s) {
    var g = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var C = e.entanglements, O = e.expirationTimes, H = e.hiddenUpdates;
    for (i = g & ~i; 0 < i; ) {
      var G = 31 - Gt(i), k = 1 << G;
      C[G] = 0, O[G] = -1;
      var N = H[G];
      if (N !== null)
        for (H[G] = null, G = 0; G < N.length; G++) {
          var I = N[G];
          I !== null && (I.lane &= -536870913);
        }
      i &= ~k;
    }
    o !== 0 && Dm(e, o, 0), s !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(g & ~t));
  }
  function Dm(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - Gt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | i & 261930;
  }
  function Mm(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var o = 31 - Gt(i), c = 1 << o;
      c & t | e[o] & t && (e[o] |= t), i &= ~c;
    }
  }
  function Am(e, t) {
    var i = t & -t;
    return i = (i & 42) !== 0 ? 1 : Kc(i), (i & (e.suspendedLanes | t)) !== 0 ? 0 : i;
  }
  function Kc(e) {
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
  function Xc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nm() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : $y(e.type));
  }
  function zm(e, t) {
    var i = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = i;
    }
  }
  var li = Math.random().toString(36).slice(2), vt = "__reactFiber$" + li, At = "__reactProps$" + li, Jl = "__reactContainer$" + li, jm = "__reactEvents$" + li, t1 = "__reactListeners$" + li, n1 = "__reactHandles$" + li, Pm = "__reactResources$" + li, rr = "__reactMarker$" + li, ya = "__reactLoad$" + li;
  function Sa(e) {
    delete e[vt], delete e[At], delete e[t1], delete e[n1];
  }
  function xl(e) {
    var t;
    if (t = e[vt]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[Jl] || i[vt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = Sy(e); e !== null; ) {
            if (i = e[vt]) return i;
            e = Sy(e);
          }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Wl(e) {
    if (e = e[vt] || e[Jl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ar(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(a(33));
  }
  function eo(e) {
    var t = e[Pm];
    return t || (t = e[Pm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[rr] = !0;
  }
  function Hm(e) {
    e[ya] = void 0;
  }
  var Um = /* @__PURE__ */ new Set(), Lm = {};
  function bl(e, t) {
    to(e, t), to(e + "Capture", t);
  }
  function to(e, t) {
    for (Lm[e] = t, e = 0; e < t.length; e++)
      Um.add(t[e]);
  }
  var i1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), $m = {}, Vm = {};
  function l1(e) {
    return qc.call(Vm, e) ? !0 : qc.call($m, e) ? !1 : i1.test(e) ? Vm[e] = !0 : ($m[e] = !0, !1);
  }
  var je = !1;
  function Bm() {
    var e = je;
    return je = !1, e;
  }
  function xa(e, t, i) {
    if (l1(t))
      if (i === null) e.removeAttribute(t);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var o = t.toLowerCase().slice(0, 5);
            if (o !== "data-" && o !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, i);
      }
  }
  function ba(e, t, i) {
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
  function oi(e, t, i, o) {
    if (o === null) e.removeAttribute(i);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(i);
          return;
      }
      e.setAttributeNS(t, i, o);
    }
  }
  function qt(e) {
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
  function Im(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function o1(e, t, i) {
    var o = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var c = o.get, s = o.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(g) {
          i = "" + g, s.call(this, g);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(g) {
          i = "" + g;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Zc(e) {
    if (!e._valueTracker) {
      var t = Im(e) ? "checked" : "value";
      e._valueTracker = o1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Gm(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), o = "";
    return e && (o = Im(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== i ? (t.setValue(e), !0) : !1;
  }
  var r1 = /[\n"\\]/g;
  function nn(e) {
    return e.replace(
      r1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qc(e, t, i, o, c, s, g, C) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + qt(t)) : e.value !== "" + qt(t) && (e.value = "" + qt(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? Jc(e, qt(e.value)) : Jc(e, qt(t)) : i != null ? Jc(e, qt(i)) : o != null && e.removeAttribute("value"), c == null && s != null && (e.defaultChecked = !!s), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? e.name = "" + qt(C) : e.removeAttribute("name");
  }
  function qm(e, t, i, o, c, s, g, C) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || i != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Zc(e);
        return;
      }
      i = i != null ? "" + qt(i) : "", t = t != null ? "" + qt(t) : i, C || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? c, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = C ? e.checked : !!o, e.defaultChecked = !!o, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Zc(e);
  }
  function Jc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function no(e, t, i, o) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < i.length; c++)
        t["$" + i[c]] = !0;
      for (i = 0; i < e.length; i++)
        c = t.hasOwnProperty("$" + e[i].value), e[i].selected !== c && (e[i].selected = c), c && o && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + qt(i), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === i) {
          e[c].selected = !0, o && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Fm(e, t, i) {
    if (t != null && (t = "" + qt(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + qt(i) : "";
  }
  function km(e, t, i, o) {
    if (t == null) {
      if (o != null) {
        if (i != null) throw Error(a(92));
        if (ne(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        i = o;
      }
      i == null && (i = ""), t = i;
    }
    i = qt(t), e.defaultValue = i, o = e.textContent, o === i && o !== "" && o !== null && (e.value = o), Zc(e);
  }
  function io(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var a1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ym(e, t, i) {
    var o = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, i) : typeof i != "number" || i === 0 || a1.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function Km(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, i != null) {
      for (var o in i)
        !i.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", je = !0);
      for (var c in t)
        o = t[c], t.hasOwnProperty(c) && i[c] !== o && (Ym(e, c, o), je = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ym(e, s, t[s]);
  }
  function Wc(e) {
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
  var u1 = /* @__PURE__ */ new Map([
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
  ]), c1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ca(e) {
    return c1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Dn() {
  }
  var es = null;
  function ts(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var lo = null, oo = null;
  function Xm(e) {
    var t = Wl(e);
    if (t && (e = t.stateNode)) {
      var i = e[At] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Qc(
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
              'input[name="' + nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < i.length; t++) {
              var o = i[t];
              if (o !== e && o.form === e.form) {
                var c = o[At] || null;
                if (!c) throw Error(a(90));
                Qc(
                  o,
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
              o = i[t], o.form === e.form && Gm(o);
          }
          break e;
        case "textarea":
          Fm(e, i.value, i.defaultValue);
          break e;
        case "select":
          t = i.value, t != null && no(e, !!i.multiple, t, !1);
      }
    }
  }
  var ns = !1;
  function Zm(e, t, i) {
    if (ns) return e(t, i);
    ns = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (ns = !1, (lo !== null || oo !== null) && (Cu(), lo && (t = lo, e = oo, oo = lo = null, Xm(t), e)))
        for (t = 0; t < e.length; t++) Xm(e[t]);
    }
  }
  function ur(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var o = i[At] || null;
    if (o === null) return null;
    i = o[t];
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
        (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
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
  var ri = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), is = !1;
  if (ri)
    try {
      var cr = {};
      Object.defineProperty(cr, "passive", {
        get: function() {
          is = !0;
        }
      }), window.addEventListener("test", cr, cr), window.removeEventListener("test", cr, cr);
    } catch {
      is = !1;
    }
  var Hi = null, ls = null, _a = null;
  function Qm() {
    if (_a) return _a;
    var e, t = ls, i = t.length, o, c = "value" in Hi ? Hi.value : Hi.textContent, s = c.length;
    for (e = 0; e < i && t[e] === c[e]; e++) ;
    var g = i - e;
    for (o = 1; o <= g && t[i - o] === c[s - o]; o++) ;
    return _a = c.slice(e, 1 < o ? 1 - o : void 0);
  }
  function Ra(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ea() {
    return !0;
  }
  function Jm() {
    return !1;
  }
  function wt(e) {
    function t(i, o, c, s, g) {
      this._reactName = i, this._targetInst = c, this.type = o, this.nativeEvent = s, this.target = g, this.currentTarget = null;
      for (var C in e)
        e.hasOwnProperty(C) && (i = e[C], this[C] = i ? i(s) : s[C]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ea : Jm, this.isPropagationStopped = Jm, this;
    }
    return L(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Ea);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Ea);
      },
      persist: function() {
      },
      isPersistent: Ea
    }), t;
  }
  var Ui = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, wa = wt(Ui), sr = L({}, Ui, { view: 0, detail: 0 }), s1 = wt(sr), os, rs, fr, Ta = L({}, sr, {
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
    getModifierState: us,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== fr && (fr && e.type === "mousemove" ? (os = e.screenX - fr.screenX, rs = e.screenY - fr.screenY) : rs = os = 0, fr = e), os);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : rs;
    }
  }), Wm = wt(Ta), f1 = L({}, Ta, { dataTransfer: 0 }), d1 = wt(f1), p1 = L({}, sr, { relatedTarget: 0 }), as = wt(p1), m1 = L({}, Ui, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), g1 = wt(m1), v1 = L({}, Ui, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), h1 = wt(v1), y1 = L({}, Ui, { data: 0 }), eg = wt(y1), S1 = {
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
  }, x1 = {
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
  }, b1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function C1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = b1[e]) ? !!t[e] : !1;
  }
  function us() {
    return C1;
  }
  var _1 = L({}, sr, {
    key: function(e) {
      if (e.key) {
        var t = S1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ra(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? x1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: us,
    charCode: function(e) {
      return e.type === "keypress" ? Ra(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ra(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), R1 = wt(_1), E1 = L({}, Ta, {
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
  }), tg = wt(E1), w1 = L({}, Ui, { submitter: 0 }), T1 = wt(w1), O1 = L({}, sr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: us
  }), D1 = wt(O1), M1 = L({}, Ui, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), A1 = wt(M1), N1 = L({}, Ta, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), z1 = wt(N1), j1 = L({}, Ui, {
    newState: 0,
    oldState: 0,
    source: 0
  }), P1 = wt(j1), H1 = [9, 13, 27, 32], cs = ri && "CompositionEvent" in window, dr = null;
  ri && "documentMode" in document && (dr = document.documentMode);
  var U1 = ri && "TextEvent" in window && !dr, ng = ri && (!cs || dr && 8 < dr && 11 >= dr), ig = " ", lg = !1;
  function og(e, t) {
    switch (e) {
      case "keyup":
        return H1.indexOf(t.keyCode) !== -1;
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
  function rg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ro = !1;
  function L1(e, t) {
    switch (e) {
      case "compositionend":
        return rg(t);
      case "keypress":
        return t.which !== 32 ? null : (lg = !0, ig);
      case "textInput":
        return e = t.data, e === ig && lg ? null : e;
      default:
        return null;
    }
  }
  function $1(e, t) {
    if (ro)
      return e === "compositionend" || !cs && og(e, t) ? (e = Qm(), _a = ls = Hi = null, ro = !1, e) : null;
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
        return ng && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var V1 = {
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
  function ag(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!V1[e.type] : t === "textarea";
  }
  function ug(e, t, i, o) {
    lo ? oo ? oo.push(o) : oo = [o] : lo = o, t = Ou(t, "onChange"), 0 < t.length && (i = new wa(
      "onChange",
      "change",
      null,
      i,
      o
    ), e.push({ event: i, listeners: t }));
  }
  var pr = null, mr = null;
  function B1(e) {
    Xh(e, 0);
  }
  function Oa(e) {
    var t = ar(e);
    if (Gm(t)) return e;
  }
  function cg(e, t) {
    if (e === "change") return t;
  }
  var sg = !1;
  if (ri) {
    var ss;
    if (ri) {
      var fs = "oninput" in document;
      if (!fs) {
        var fg = document.createElement("div");
        fg.setAttribute("oninput", "return;"), fs = typeof fg.oninput == "function";
      }
      ss = fs;
    } else ss = !1;
    sg = ss && (!document.documentMode || 9 < document.documentMode);
  }
  function dg() {
    pr && (pr.detachEvent("onpropertychange", pg), mr = pr = null);
  }
  function pg(e) {
    if (e.propertyName === "value" && Oa(mr)) {
      var t = [];
      ug(
        t,
        mr,
        e,
        ts(e)
      ), Zm(B1, t);
    }
  }
  function I1(e, t, i) {
    e === "focusin" ? (dg(), pr = t, mr = i, pr.attachEvent("onpropertychange", pg)) : e === "focusout" && dg();
  }
  function G1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Oa(mr);
  }
  function q1(e, t) {
    if (e === "click") return Oa(t);
  }
  function F1(e, t) {
    if (e === "input" || e === "change")
      return Oa(t);
  }
  function k1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ft = typeof Object.is == "function" ? Object.is : k1;
  function gr(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), o = Object.keys(t);
    if (i.length !== o.length) return !1;
    for (o = 0; o < i.length; o++) {
      var c = i[o];
      if (!qc.call(t, c) || !Ft(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function ds(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function mg(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function gg(e, t) {
    var i = mg(e);
    e = 0;
    for (var o; i; ) {
      if (i.nodeType === 3) {
        if (o = e + i.textContent.length, e <= t && o >= t)
          return { node: i, offset: t - e };
        e = o;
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
      i = mg(i);
    }
  }
  function vg(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vg(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function hg(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ds(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = ds(e.document);
    }
    return t;
  }
  function ps(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Y1 = ri && "documentMode" in document && 11 >= document.documentMode, ao = null, ms = null, vr = null, gs = !1;
  function yg(e, t, i) {
    var o = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    gs || ao == null || ao !== ds(o) || (o = ao, "selectionStart" in o && ps(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), vr && gr(vr, o) || (vr = o, o = Ou(ms, "onSelect"), 0 < o.length && (t = new wa(
      "onSelect",
      "select",
      null,
      t,
      i
    ), e.push({ event: t, listeners: o }), t.target = ao)));
  }
  function Cl(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var uo = {
    animationend: Cl("Animation", "AnimationEnd"),
    animationiteration: Cl("Animation", "AnimationIteration"),
    animationstart: Cl("Animation", "AnimationStart"),
    transitionrun: Cl("Transition", "TransitionRun"),
    transitionstart: Cl("Transition", "TransitionStart"),
    transitioncancel: Cl("Transition", "TransitionCancel"),
    transitionend: Cl("Transition", "TransitionEnd")
  }, vs = {}, Sg = {};
  ri && (Sg = document.createElement("div").style, "AnimationEvent" in window || (delete uo.animationend.animation, delete uo.animationiteration.animation, delete uo.animationstart.animation), "TransitionEvent" in window || delete uo.transitionend.transition);
  function _l(e) {
    if (vs[e]) return vs[e];
    if (!uo[e]) return e;
    var t = uo[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in Sg)
        return vs[e] = t[i];
    return e;
  }
  var xg = _l("animationend"), bg = _l("animationiteration"), Cg = _l("animationstart"), K1 = _l("transitionrun"), X1 = _l("transitionstart"), Z1 = _l("transitioncancel"), _g = _l("transitionend"), Rg = /* @__PURE__ */ new Map(), hs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hs.push("scrollEnd");
  function yn(e, t) {
    Rg.set(e, t), bl(t, [e]);
  }
  var Q1 = 0;
  function ai(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Cn.identifierPrefix;
    var i = Q1++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function Eg(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, i = Do;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var c = e[i[o]];
        if (c != null) {
          if (c === "none") return "none";
          t = t == null ? c : t + (" " + c);
        }
      }
    return t ?? e.default;
  }
  function ui(e, t) {
    return e = Eg(e), t = Eg(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Da = typeof reportError == "function" ? reportError : function(e) {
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
  }, ln = [], co = 0, ys = 0;
  function Ma() {
    for (var e = co, t = ys = co = 0; t < e; ) {
      var i = ln[t];
      ln[t++] = null;
      var o = ln[t];
      ln[t++] = null;
      var c = ln[t];
      ln[t++] = null;
      var s = ln[t];
      if (ln[t++] = null, o !== null && c !== null) {
        var g = o.pending;
        g === null ? c.next = c : (c.next = g.next, g.next = c), o.pending = c;
      }
      s !== 0 && wg(i, c, s);
    }
  }
  function Aa(e, t, i, o) {
    ln[co++] = e, ln[co++] = t, ln[co++] = i, ln[co++] = o, ys |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function Ss(e, t, i, o) {
    return Aa(e, t, i, o), Na(e);
  }
  function Rl(e, t) {
    return Aa(e, null, null, t), Na(e);
  }
  function wg(e, t, i) {
    e.lanes |= i;
    var o = e.alternate;
    o !== null && (o.lanes |= i);
    for (var c = !1, s = e.return; s !== null; )
      s.childLanes |= i, o = s.alternate, o !== null && (o.childLanes |= i), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (c = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, c && t !== null && (c = 31 - Gt(i), e = s.hiddenUpdates, o = e[c], o === null ? e[c] = [t] : o.push(t), t.lane = i | 536870912), s) : null;
  }
  function Na(e) {
    if (50 < Lr)
      throw Lr = 0, bu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var so = {};
  function J1(e, t, i, o) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Nt(e, t, i, o) {
    return new J1(e, t, i, o);
  }
  function xs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ci(e, t) {
    var i = e.alternate;
    return i === null ? (i = Nt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function Tg(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function za(e, t, i, o, c, s) {
    var g = 0;
    if (o = e, typeof o == "function") xs(o) && (g = 1);
    else if (typeof o == "string")
      g = wR(
        e,
        i,
        tn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case he:
          return e = Nt(31, i, t, c), e.elementType = he, e.lanes = s, e;
        case ue:
          return El(i.children, c, s, t);
        case le:
          g = 8, c |= 24;
          break;
        case pe:
          return e = Nt(12, i, t, c | 2), e.elementType = pe, e.lanes = s, e;
        case te:
          return e = Nt(13, i, t, c), e.elementType = te, e.lanes = s, e;
        case K:
          return e = Nt(19, i, t, c), e.elementType = K, e.lanes = s, e;
        case Ne:
        case M:
          return e = c | 32, e = Nt(30, i, t, e), e.elementType = M, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case de:
                g = 10;
                break e;
              case fe:
                g = 9;
                break e;
              case Y:
                g = 11;
                break e;
              case oe:
                g = 14;
                break e;
              case Q:
                g = 16, o = null;
                break e;
            }
          g = 29, i = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = Nt(g, i, t, c), t.elementType = e, t.type = o, t.lanes = s, t;
  }
  function El(e, t, i, o) {
    return e = Nt(7, e, o, t), e.lanes = i, e;
  }
  function bs(e, t, i) {
    return e = Nt(6, e, null, t), e.lanes = i, e;
  }
  function Og(e) {
    var t = Nt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Cs(e, t, i) {
    return t = Nt(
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
  var Dg = /* @__PURE__ */ new WeakMap();
  function on(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = Dg.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: _m(t)
      }, Dg.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: _m(t)
    };
  }
  var fo = [], po = 0, ja = null, hr = 0, rn = [], an = 0, Li = null, Mn = 1, An = "";
  function si(e, t) {
    fo[po++] = hr, fo[po++] = ja, ja = e, hr = t;
  }
  function Mg(e, t, i) {
    rn[an++] = Mn, rn[an++] = An, rn[an++] = Li, Li = e;
    var o = Mn;
    e = An;
    var c = 32 - Gt(o) - 1;
    o &= ~(1 << c), i += 1;
    var s = 32 - Gt(t) + c;
    if (30 < s) {
      var g = c - c % 5;
      s = (o & (1 << g) - 1).toString(32), o >>= g, c -= g, Mn = 1 << 32 - Gt(t) + c | i << c | o, An = s + e;
    } else
      Mn = 1 << s | i << c | o, An = e;
  }
  function Pa(e) {
    e.return !== null && (si(e, 1), Mg(e, 1, 0));
  }
  function _s(e) {
    for (; e === ja; )
      ja = fo[--po], fo[po] = null, hr = fo[--po], fo[po] = null;
    for (; e === Li; )
      Li = rn[--an], rn[an] = null, An = rn[--an], rn[an] = null, Mn = rn[--an], rn[an] = null;
  }
  function Ag(e, t) {
    rn[an++] = Mn, rn[an++] = An, rn[an++] = Li, Mn = t.id, An = t.overflow, Li = e;
  }
  var pt = null, qe = null, Re = !1, $i = null, un = !1, Rs = Error(a(519));
  function Vi(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw yr(on(t, e)), Rs;
  }
  function Ng(e) {
    var t = e.stateNode, i = e.type, o = e.memoizedProps;
    switch (t[vt] = e, t[At] = o, i) {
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
        for (i = 0; i < Vr.length; i++)
          Te(Vr[i], t);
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
        Te("invalid", t), qm(
          t,
          o.value,
          o.defaultValue,
          o.checked,
          o.defaultChecked,
          o.type,
          o.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), km(t, o.value, o.defaultValue, o.children);
    }
    i = o.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || o.suppressHydrationWarning === !0 || Wh(t.textContent, i) ? (o.popover != null && (Te("beforetoggle", t), Te("toggle", t)), o.onScroll != null && Te("scroll", t), o.onScrollEnd != null && Te("scrollend", t), o.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || Vi(e, !0);
  }
  function Ha(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          un = !1;
          return;
        case 27:
        case 3:
          un = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function mo(e) {
    if (e !== pt) return !1;
    if (!Re) return Ha(e), Re = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || td(e.type, e.memoizedProps)), i = !i), i && qe && Vi(e), Ha(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = yy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = yy(e);
    } else
      t === 27 ? (t = qe, nl(e.type) ? (e = sd, sd = null, qe = e) : qe = t) : qe = pt ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function wl() {
    qe = pt = null, Re = !1;
  }
  function Es() {
    var e = $i;
    return e !== null && (Pt === null ? Pt = e : Pt.push.apply(
      Pt,
      e
    ), $i = null), e;
  }
  function yr(e) {
    $i === null ? $i = [e] : $i.push(e);
  }
  var ws = ft(null), Tl = null, fi = null;
  function Bi(e, t, i) {
    ze(ws, t._currentValue), t._currentValue = i;
  }
  function di(e) {
    e._currentValue = ws.current, ke(ws);
  }
  function Ua(e, t, i) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function Ts(e, t, i, o) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var s = c.dependencies;
      if (s !== null) {
        var g = c.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var C = s;
          s = c;
          for (var O = 0; O < t.length; O++)
            if (C.context === t[O]) {
              s.lanes |= i, C = s.alternate, C !== null && (C.lanes |= i), Ua(
                s.return,
                i,
                e
              ), o || (g = null);
              break e;
            }
          s = C.next;
        }
      } else if (c.tag === 18) {
        if (g = c.return, g === null) throw Error(a(341));
        g.lanes |= i, s = g.alternate, s !== null && (s.lanes |= i), Ua(g, i, e), g = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= i, g = c.alternate, g !== null && (g.lanes |= i), Ua(
          c.return,
          i,
          e
        ), g = c.child, g = g !== null ? g.sibling : null) : g = c.child;
      if (g !== null) g.return = c;
      else
        for (g = c; g !== null; ) {
          if (g === e) {
            g = null;
            break;
          }
          if (c = g.sibling, c !== null) {
            c.return = g.return, g = c;
            break;
          }
          g = g.return;
        }
      c = g;
    }
  }
  function Ol(e, t, i, o) {
    e = null;
    for (var c = t, s = !1; c !== null; ) {
      if (!s) {
        if ((c.flags & 524288) !== 0) s = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var g = c.alternate;
        if (g === null) throw Error(a(387));
        if (g = g.memoizedProps, g !== null) {
          var C = c.type;
          Ft(c.pendingProps.value, g.value) || (e !== null ? e.push(C) : e = [C]);
        }
      } else if (c === ii.current) {
        if (g = c.alternate, g === null) throw Error(a(387));
        g.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push($o) : e = [$o]);
      }
      c = c.return;
    }
    return e !== null && Ts(
      t,
      e,
      i,
      o
    ), t.flags |= 262144, e !== null;
  }
  function La(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ft(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Dl(e) {
    Tl = e, fi = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ht(e) {
    return zg(Tl, e);
  }
  function $a(e, t) {
    return Tl === null && Dl(e), zg(e, t);
  }
  function zg(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, fi === null) {
      if (e === null) throw Error(a(308));
      fi = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else fi = fi.next = t;
    return i;
  }
  var W1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(i, o) {
        e.push(o);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(i) {
        return i();
      });
    };
  }, e_ = n.unstable_scheduleCallback, t_ = n.unstable_NormalPriority, tt = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Os() {
    return {
      controller: new W1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Sr(e) {
    e.refCount--, e.refCount === 0 && e_(t_, function() {
      e.controller.abort();
    });
  }
  function jg(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        i.indexOf(o) === -1 && i.push(o);
      }
    }
  }
  var xr = null;
  function n_(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var br = null, Ds = 0, Ml = 0, go = null;
  function i_(e, t) {
    if (br === null) {
      var i = br = [];
      Ds = 0, Ml = kf(), go = {
        status: "pending",
        value: void 0,
        then: function(o) {
          i.push(o);
        }
      };
    }
    return Ds++, t.then(Pg, Pg), t;
  }
  function Pg() {
    if (--Ds === 0 && (xr = null, br !== null)) {
      go !== null && (go.status = "fulfilled");
      var e = br;
      br = null, Ml = 0, go = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function l_(e, t) {
    var i = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        i.push(c);
      }
    };
    return e.then(
      function() {
        o.status = "fulfilled", o.value = t;
        for (var c = 0; c < i.length; c++) (0, i[c])(t);
      },
      function(c) {
        for (o.status = "rejected", o.reason = c, c = 0; c < i.length; c++)
          (0, i[c])(void 0);
      }
    ), o;
  }
  var Hg = W.S;
  W.S = function(e, t) {
    if (Oh = Bt(), typeof t == "object" && t !== null && typeof t.then == "function" && i_(e, t), xr !== null)
      for (var i = zo; i !== null; )
        jg(i, xr), i = i.next;
    if (i = e.types, i !== null) {
      for (var o = zo; o !== null; )
        jg(o, i), o = o.next;
      if (Ml !== 0) {
        o = xr, o === null && (o = xr = []);
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          o.indexOf(s) === -1 && o.push(s);
        }
      }
    }
    Hg !== null && Hg(e, t);
  };
  var Al = ft(null);
  function Ms() {
    var e = Al.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Va(e, t) {
    t === null ? ze(Al, Al.current) : ze(Al, t.pool);
  }
  function Ug() {
    var e = Ms();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var vo = Error(a(460)), As = Error(a(474)), Ba = Error(a(542)), Ia = { then: function() {
  } };
  function Lg(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function $g(e, t, i) {
    switch (i = e[i], i === void 0 ? e.push(t) : i !== t && (t.then(Dn, Dn), t = i), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Bg(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Dn, Dn);
        else {
          if (e = Ie, e !== null && 100 < e.shellSuspendCounter)
            throw Error(a(482));
          e = t, e.status = "pending", e.then(
            function(o) {
              if (t.status === "pending") {
                var c = t;
                c.status = "fulfilled", c.value = o;
              }
            },
            function(o) {
              if (t.status === "pending") {
                var c = t;
                c.status = "rejected", c.reason = o;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Bg(e), e;
        }
        throw zl = t, vo;
    }
  }
  function Nl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (zl = i, vo) : i;
    }
  }
  var zl = null;
  function Vg() {
    if (zl === null) throw Error(a(459));
    var e = zl;
    return zl = null, e;
  }
  function Bg(e) {
    if (e === vo || e === Ba)
      throw Error(a(483));
  }
  var ho = null, Cr = 0;
  function Ga(e) {
    var t = Cr;
    return Cr += 1, ho === null && (ho = []), $g(ho, e, t);
  }
  function Ii(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function qa(e, t) {
    throw t.$$typeof === q ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(
      a(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ig(e) {
    function t(P, D) {
      if (e) {
        var V = P.deletions;
        V === null ? (P.deletions = [D], P.flags |= 16) : V.push(D);
      }
    }
    function i(P, D) {
      if (!e) return null;
      for (; D !== null; )
        t(P, D), D = D.sibling;
      return null;
    }
    function o(P) {
      for (var D = /* @__PURE__ */ new Map(); P !== null; )
        P.key === null ? D.set(P.index, P) : D.set(P.key, P), P = P.sibling;
      return D;
    }
    function c(P, D) {
      return P = ci(P, D), P.index = 0, P.sibling = null, P;
    }
    function s(P, D, V) {
      return P.index = V, e ? (V = P.alternate, V !== null ? (V = V.index, V < D ? (P.flags |= 2, D) : V) : (P.flags |= 134217730, D)) : (P.flags |= 1048576, D);
    }
    function g(P) {
      return e && P.alternate === null && (P.flags |= 134217730), P;
    }
    function C(P, D, V, F) {
      return D === null || D.tag !== 6 ? (D = bs(V, P.mode, F), D.return = P, D) : (D = c(D, V), D.return = P, D);
    }
    function O(P, D, V, F) {
      var ae = V.type;
      return ae === ue ? (P = G(
        P,
        D,
        V.props.children,
        F,
        V.key
      ), Ii(P, V), P) : D !== null && (D.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === Q && Nl(ae) === D.type) ? (D = c(D, V.props), Ii(D, V), D.return = P, D) : (D = za(
        V.type,
        V.key,
        V.props,
        null,
        P.mode,
        F
      ), Ii(D, V), D.return = P, D);
    }
    function H(P, D, V, F) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== V.containerInfo || D.stateNode.implementation !== V.implementation ? (D = Cs(V, P.mode, F), D.return = P, D) : (D = c(D, V.children || []), D.return = P, D);
    }
    function G(P, D, V, F, ae) {
      return D === null || D.tag !== 7 ? (D = El(
        V,
        P.mode,
        F,
        ae
      ), D.return = P, D) : (D = c(D, V), D.return = P, D);
    }
    function k(P, D, V) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = bs(
          "" + D,
          P.mode,
          V
        ), D.return = P, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Z:
            return V = za(
              D.type,
              D.key,
              D.props,
              null,
              P.mode,
              V
            ), Ii(V, D), V.return = P, V;
          case J:
            return D = Cs(
              D,
              P.mode,
              V
            ), D.return = P, D;
          case Q:
            return D = Nl(D), k(P, D, V);
        }
        if (ne(D) || ie(D))
          return D = El(
            D,
            P.mode,
            V,
            null
          ), D.return = P, D;
        if (typeof D.then == "function")
          return k(P, Ga(D), V);
        if (D.$$typeof === de)
          return k(
            P,
            $a(P, D),
            V
          );
        qa(P, D);
      }
      return null;
    }
    function N(P, D, V, F) {
      var ae = D !== null ? D.key : null;
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return ae !== null ? null : C(P, D, "" + V, F);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case Z:
            return V.key === ae ? O(P, D, V, F) : null;
          case J:
            return V.key === ae ? H(P, D, V, F) : null;
          case Q:
            return V = Nl(V), N(P, D, V, F);
        }
        if (ne(V) || ie(V))
          return ae !== null ? null : G(P, D, V, F, null);
        if (typeof V.then == "function")
          return N(
            P,
            D,
            Ga(V),
            F
          );
        if (V.$$typeof === de)
          return N(
            P,
            D,
            $a(P, V),
            F
          );
        qa(P, V);
      }
      return null;
    }
    function I(P, D, V, F, ae) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return P = P.get(V) || null, C(D, P, "" + F, ae);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            return P = P.get(
              F.key === null ? V : F.key
            ) || null, O(D, P, F, ae);
          case J:
            return P = P.get(
              F.key === null ? V : F.key
            ) || null, H(D, P, F, ae);
          case Q:
            return F = Nl(F), I(
              P,
              D,
              V,
              F,
              ae
            );
        }
        if (ne(F) || ie(F))
          return P = P.get(V) || null, G(D, P, F, ae, null);
        if (typeof F.then == "function")
          return I(
            P,
            D,
            V,
            Ga(F),
            ae
          );
        if (F.$$typeof === de)
          return I(
            P,
            D,
            V,
            $a(D, F),
            ae
          );
        qa(D, F);
      }
      return null;
    }
    function ee(P, D, V, F) {
      for (var ae = null, Me = null, se = D, me = D = 0, lt = null; se !== null && me < V.length; me++) {
        se.index > me ? (lt = se, se = null) : lt = se.sibling;
        var Ae = N(
          P,
          se,
          V[me],
          F
        );
        if (Ae === null) {
          se === null && (se = lt);
          break;
        }
        e && se && Ae.alternate === null && t(P, se), D = s(Ae, D, me), Me === null ? ae = Ae : Me.sibling = Ae, Me = Ae, se = lt;
      }
      if (me === V.length)
        return i(P, se), Re && si(P, me), ae;
      if (se === null) {
        for (; me < V.length; me++)
          se = k(P, V[me], F), se !== null && (D = s(
            se,
            D,
            me
          ), Me === null ? ae = se : Me.sibling = se, Me = se);
        return Re && si(P, me), ae;
      }
      for (se = o(se); me < V.length; me++)
        lt = I(
          se,
          P,
          me,
          V[me],
          F
        ), lt !== null && (e && (Ae = lt.alternate, Ae !== null && se.delete(Ae.key === null ? me : Ae.key)), D = s(
          lt,
          D,
          me
        ), Me === null ? ae = lt : Me.sibling = lt, Me = lt);
      return e && se.forEach(function(al) {
        return t(P, al);
      }), Re && si(P, me), ae;
    }
    function ce(P, D, V, F) {
      if (V == null) throw Error(a(151));
      for (var ae = null, Me = null, se = D, me = D = 0, lt = null, Ae = V.next(); se !== null && !Ae.done; me++, Ae = V.next()) {
        se.index > me ? (lt = se, se = null) : lt = se.sibling;
        var al = N(P, se, Ae.value, F);
        if (al === null) {
          se === null && (se = lt);
          break;
        }
        e && se && al.alternate === null && t(P, se), D = s(al, D, me), Me === null ? ae = al : Me.sibling = al, Me = al, se = lt;
      }
      if (Ae.done)
        return i(P, se), Re && si(P, me), ae;
      if (se === null) {
        for (; !Ae.done; me++, Ae = V.next())
          Ae = k(P, Ae.value, F), Ae !== null && (D = s(Ae, D, me), Me === null ? ae = Ae : Me.sibling = Ae, Me = Ae);
        return Re && si(P, me), ae;
      }
      for (se = o(se); !Ae.done; me++, Ae = V.next())
        Ae = I(se, P, me, Ae.value, F), Ae !== null && (e && (lt = Ae.alternate, lt !== null && se.delete(
          lt.key === null ? me : lt.key
        )), D = s(Ae, D, me), Me === null ? ae = Ae : Me.sibling = Ae, Me = Ae);
      return e && se.forEach(function(LR) {
        return t(P, LR);
      }), Re && si(P, me), ae;
    }
    function _e(P, D, V, F) {
      if (typeof V == "object" && V !== null && V.type === ue && V.key === null && V.props.ref === void 0 && (V = V.props.children), typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case Z:
            e: {
              for (var ae = V.key; D !== null; ) {
                if (D.key === ae) {
                  if (ae = V.type, ae === ue) {
                    if (D.tag === 7) {
                      i(
                        P,
                        D.sibling
                      ), F = c(
                        D,
                        V.props.children
                      ), Ii(F, V), F.return = P, P = F;
                      break e;
                    }
                  } else if (D.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === Q && Nl(ae) === D.type) {
                    i(
                      P,
                      D.sibling
                    ), F = c(D, V.props), Ii(F, V), F.return = P, P = F;
                    break e;
                  }
                  i(P, D);
                  break;
                } else t(P, D);
                D = D.sibling;
              }
              V.type === ue ? (F = El(
                V.props.children,
                P.mode,
                F,
                V.key
              ), Ii(F, V), F.return = P, P = F) : (F = za(
                V.type,
                V.key,
                V.props,
                null,
                P.mode,
                F
              ), Ii(F, V), F.return = P, P = F);
            }
            return g(P);
          case J:
            e: {
              for (ae = V.key; D !== null; ) {
                if (D.key === ae)
                  if (D.tag === 4 && D.stateNode.containerInfo === V.containerInfo && D.stateNode.implementation === V.implementation) {
                    i(
                      P,
                      D.sibling
                    ), F = c(D, V.children || []), F.return = P, P = F;
                    break e;
                  } else {
                    i(P, D);
                    break;
                  }
                else t(P, D);
                D = D.sibling;
              }
              F = Cs(V, P.mode, F), F.return = P, P = F;
            }
            return g(P);
          case Q:
            return V = Nl(V), _e(
              P,
              D,
              V,
              F
            );
        }
        if (ne(V))
          return ee(
            P,
            D,
            V,
            F
          );
        if (ie(V)) {
          if (ae = ie(V), typeof ae != "function") throw Error(a(150));
          return V = ae.call(V), ce(
            P,
            D,
            V,
            F
          );
        }
        if (typeof V.then == "function")
          return _e(
            P,
            D,
            Ga(V),
            F
          );
        if (V.$$typeof === de)
          return _e(
            P,
            D,
            $a(P, V),
            F
          );
        qa(P, V);
      }
      return typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint" ? (V = "" + V, D !== null && D.tag === 6 ? (i(P, D.sibling), F = c(D, V), F.return = P, P = F) : (i(P, D), F = bs(V, P.mode, F), F.return = P, P = F), g(P)) : i(P, D);
    }
    return function(P, D, V, F) {
      try {
        Cr = 0;
        var ae = _e(
          P,
          D,
          V,
          F
        );
        return ho = null, ae;
      } catch (se) {
        if (se === vo || se === Ba) throw se;
        var Me = Nt(29, se, null, P.mode);
        return Me.lanes = F, Me.return = P, Me;
      } finally {
      }
    };
  }
  var jl = Ig(!0), Gg = Ig(!1), Gi = !1;
  function Ns(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function zs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function qi(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Fi(e, t, i) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (Pe & 2) !== 0) {
      var c = o.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), o.pending = t, t = Na(e), wg(e, null, i), t;
    }
    return Aa(e, o, t, i), Na(e);
  }
  function _r(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, Mm(e, i);
    }
  }
  function js(e, t) {
    var i = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, i === o)) {
      var c = null, s = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var g = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          s === null ? c = s = g : s = s.next = g, i = i.next;
        } while (i !== null);
        s === null ? c = s = t : s = s.next = t;
      } else c = s = t;
      i = {
        baseState: o.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: s,
        shared: o.shared,
        callbacks: o.callbacks
      }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  var Ps = !1;
  function Rr() {
    if (Ps) {
      var e = go;
      if (e !== null) throw e;
    }
  }
  function Er(e, t, i, o) {
    Ps = !1;
    var c = e.updateQueue;
    Gi = !1;
    var s = c.firstBaseUpdate, g = c.lastBaseUpdate, C = c.shared.pending;
    if (C !== null) {
      c.shared.pending = null;
      var O = C, H = O.next;
      O.next = null, g === null ? s = H : g.next = H, g = O;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, C = G.lastBaseUpdate, C !== g && (C === null ? G.firstBaseUpdate = H : C.next = H, G.lastBaseUpdate = O));
    }
    if (s !== null) {
      var k = c.baseState;
      g = 0, G = H = O = null, C = s;
      do {
        var N = C.lane & -536870913, I = N !== C.lane;
        if (I ? (De & N) === N : (o & N) === N) {
          N !== 0 && N === Ml && (Ps = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, ce = C;
            N = t;
            var _e = i;
            switch (ce.tag) {
              case 1:
                if (ee = ce.payload, typeof ee == "function") {
                  k = ee.call(_e, k, N);
                  break e;
                }
                k = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = ce.payload, N = typeof ee == "function" ? ee.call(_e, k, N) : ee, N == null) break e;
                k = L({}, k, N);
                break e;
              case 2:
                Gi = !0;
            }
          }
          N = C.callback, N !== null && (e.flags |= 64, I && (e.flags |= 8192), I = c.callbacks, I === null ? c.callbacks = [N] : I.push(N));
        } else
          I = {
            lane: N,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, G === null ? (H = G = I, O = k) : G = G.next = I, g |= N;
        if (C = C.next, C === null) {
          if (C = c.shared.pending, C === null)
            break;
          I = C, C = I.next, I.next = null, c.lastBaseUpdate = I, c.shared.pending = null;
        }
      } while (!0);
      G === null && (O = k), c.baseState = O, c.firstBaseUpdate = H, c.lastBaseUpdate = G, s === null && (c.shared.lanes = 0), Ji |= g, e.lanes = g, e.memoizedState = k;
    }
  }
  function qg(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Fg(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        qg(i[e], t);
  }
  var ki = ft(null), Fa = ft(0);
  function kg(e, t) {
    e = hi, ze(Fa, e), ze(ki, t), hi = e | t.baseLanes;
  }
  function Hs() {
    ze(Fa, hi), ze(ki, ki.current);
  }
  function Us() {
    hi = Fa.current, ke(ki), ke(Fa);
  }
  var yt = ft(null), Rt = null;
  function Yi(e) {
    var t = e.alternate;
    ze(St, St.current & 1), ze(yt, e), Rt === null && (t === null || ki.current !== null || t.memoizedState !== null) && (Rt = e);
  }
  function Ls(e) {
    ze(St, St.current), ze(yt, e), Rt === null && (Rt = e);
  }
  function Yg(e) {
    e.tag === 22 ? (ze(St, St.current), ze(yt, e), Rt === null && (Rt = e)) : Ki();
  }
  function Ki() {
    ze(St, St.current), ze(yt, yt.current);
  }
  function kt(e) {
    ke(yt), Rt === e && (Rt = null), ke(St);
  }
  var St = ft(0);
  function wr(e, t) {
    ze(yt, yt.current), ze(St, t);
  }
  function $s(e) {
    ke(St), ke(yt), Rt === e && (Rt = null);
  }
  function ka(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || ud(i) || cd(i)))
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
  var pi = 0, Ce = null, Be = null, nt = null, Ya = !1, yo = !1, Pl = !1, Ka = 0, Tr = 0, So = null, o_ = 0;
  function Xe() {
    throw Error(a(321));
  }
  function Vs(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!Ft(e[i], t[i])) return !1;
    return !0;
  }
  function Bs(e, t, i, o, c, s) {
    return pi = s, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Mv : Av, Pl = !1, s = i(o, c), Pl = !1, yo && (s = Xg(
      t,
      i,
      o,
      c
    )), Kg(e), s;
  }
  function Kg(e) {
    W.H = tu;
    var t = Be !== null && Be.next !== null;
    if (pi = 0, nt = Be = Ce = null, Ya = !1, Tr = 0, So = null, t) throw Error(a(300));
    e === null || it || (e = e.dependencies, e !== null && La(e) && (it = !0));
  }
  function Xg(e, t, i, o) {
    Ce = e;
    var c = 0;
    do {
      if (yo && (So = null), Tr = 0, yo = !1, 25 <= c) throw Error(a(301));
      if (c += 1, nt = Be = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      W.H = p_, s = t(i, o);
    } while (yo);
    return s;
  }
  function r_() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Or(t) : t, e = e.useState()[0], (Be !== null ? Be.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Is() {
    var e = Ka !== 0;
    return Ka = 0, e;
  }
  function Gs(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function qs(e) {
    if (Ya) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ya = !1;
    }
    pi = 0, nt = Be = Ce = null, yo = !1, Tr = Ka = 0, So = null;
  }
  function Tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return nt === null ? Ce.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function Je() {
    if (Be === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Be.next;
    var t = nt === null ? Ce.memoizedState : nt.next;
    if (t !== null)
      nt = t, Be = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(a(467)) : Error(a(310));
      Be = e, e = {
        memoizedState: Be.memoizedState,
        baseState: Be.baseState,
        baseQueue: Be.baseQueue,
        queue: Be.queue,
        next: null
      }, nt === null ? Ce.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function Xa() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Or(e) {
    var t = Tr;
    return Tr += 1, So === null && (So = []), e = $g(So, e, t), t = Ce, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Mv : Av), e;
  }
  function Za(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Or(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === de) return ht(e);
    }
    throw Error(a(438, String(e)));
  }
  function Fs(e) {
    var t = null, i = Ce.updateQueue;
    if (i !== null && (t = i.memoCache), t == null) {
      var o = Ce.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = Xa(), Ce.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), o = 0; o < e; o++)
        i[o] = Ge;
    return t.index++, i;
  }
  function mi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Qa(e) {
    var t = Je();
    return ks(t, Be, e);
  }
  function ks(e, t, i) {
    var o = e.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = i;
    var c = e.baseQueue, s = o.pending;
    if (s !== null) {
      if (c !== null) {
        var g = c.next;
        c.next = s.next, s.next = g;
      }
      t.baseQueue = c = s, o.pending = null;
    }
    if (s = e.baseState, c === null) e.memoizedState = s;
    else {
      t = c.next;
      var C = g = null, O = null, H = t, G = !1;
      do {
        var k = H.lane & -536870913;
        if (k !== H.lane ? (De & k) === k : (pi & k) === k) {
          var N = H.revertLane;
          if (N === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), k === Ml && (G = !0);
          else if ((pi & N) === N) {
            H = H.next, N === Ml && (G = !0);
            continue;
          } else
            k = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, O === null ? (C = O = k, g = s) : O = O.next = k, Ce.lanes |= N, Ji |= N;
          k = H.action, Pl && i(s, k), s = H.hasEagerState ? H.eagerState : i(s, k);
        } else
          N = {
            lane: k,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, O === null ? (C = O = N, g = s) : O = O.next = N, Ce.lanes |= k, Ji |= k;
        H = H.next;
      } while (H !== null && H !== t);
      if (O === null ? g = s : O.next = C, !Ft(s, e.memoizedState) && (it = !0, G && (i = go, i !== null)))
        throw i;
      e.memoizedState = s, e.baseState = g, e.baseQueue = O, o.lastRenderedState = s;
    }
    return c === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function Ys(e) {
    var t = Je(), i = t.queue;
    if (i === null) throw Error(a(311));
    i.lastRenderedReducer = e;
    var o = i.dispatch, c = i.pending, s = t.memoizedState;
    if (c !== null) {
      i.pending = null;
      var g = c = c.next;
      do
        s = e(s, g.action), g = g.next;
      while (g !== c);
      Ft(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), i.lastRenderedState = s;
    }
    return [s, o];
  }
  function Zg(e, t, i) {
    var o = Ce, c = Je(), s = Re;
    if (s) {
      if (i === void 0) throw Error(a(407));
      i = i();
    } else i = t();
    var g = !Ft(
      (Be || c).memoizedState,
      i
    );
    if (g && (c.memoizedState = i, it = !0), c = c.queue, Zs(Wg.bind(null, o, c, e), [
      e
    ]), e = c.getSnapshot !== t || g || nt !== null && (nt.memoizedState.tag & 1) !== 0, xo(
      e ? 9 : 8,
      { destroy: void 0 },
      Jg.bind(null, o, c, i, t),
      null
    ), e) {
      if (o.flags |= 2048, Ie === null) throw Error(a(349));
      s || (pi & 127) !== 0 || Qg(o, t, i);
    }
    return i;
  }
  function Qg(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ce.updateQueue, t === null ? (t = Xa(), Ce.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function Jg(e, t, i, o) {
    t.value = i, t.getSnapshot = o, ev(t) && tv(e);
  }
  function Wg(e, t, i) {
    return i(function() {
      ev(t) && tv(e);
    });
  }
  function ev(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Ft(e, i);
    } catch {
      return !0;
    }
  }
  function tv(e) {
    var t = Rl(e, 2);
    t !== null && Ht(t, e, 2);
  }
  function Ks(e) {
    var t = Tt();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), Pl) {
        Pi(!0);
        try {
          i();
        } finally {
          Pi(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mi,
      lastRenderedState: e
    }, t;
  }
  function nv(e, t, i, o) {
    return e.baseState = i, ks(
      e,
      Be,
      typeof o == "function" ? o : mi
    );
  }
  function a_(e, t, i, o, c) {
    if (eu(e)) throw Error(a(485));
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
        then: function(g) {
          s.listeners.push(g);
        }
      };
      W.T !== null ? i(!0) : s.isTransition = !1, o(s), i = t.pending, i === null ? (s.next = t.pending = s, iv(t, s)) : (s.next = i.next, t.pending = i.next = s);
    }
  }
  function iv(e, t) {
    var i = t.action, o = t.payload, c = e.state;
    if (t.isTransition) {
      var s = W.T, g = {};
      g.types = s !== null ? s.types : null, W.T = g;
      try {
        var C = i(c, o), O = W.S;
        O !== null && O(g, C), lv(e, t, C);
      } catch (H) {
        Xs(e, t, H);
      } finally {
        s !== null && g.types !== null && (s.types = g.types), W.T = s;
      }
    } else
      try {
        s = i(c, o), lv(e, t, s);
      } catch (H) {
        Xs(e, t, H);
      }
  }
  function lv(e, t, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(o) {
        ov(e, t, o);
      },
      function(o) {
        return Xs(e, t, o);
      }
    ) : ov(e, t, i);
  }
  function ov(e, t, i) {
    t.status = "fulfilled", t.value = i, rv(t), e.state = i, t = e.pending, t !== null && (i = t.next, i === t ? e.pending = null : (i = i.next, t.next = i, iv(e, i)));
  }
  function Xs(e, t, i) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = i, rv(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function rv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function av(e, t) {
    return t;
  }
  function uv(e, t) {
    if (Re) {
      var i = Ie.formState;
      if (i !== null) {
        e: {
          var o = Ce;
          if (Re) {
            if (qe) {
              t: {
                for (var c = qe, s = un; c.nodeType !== 8; ) {
                  if (!s) {
                    c = null;
                    break t;
                  }
                  if (c = sn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                s = c.data, c = s === "F!" || s === "F" ? c : null;
              }
              if (c) {
                qe = sn(
                  c.nextSibling
                ), o = c.data === "F!";
                break e;
              }
            }
            Vi(o);
          }
          o = !1;
        }
        o && (t = i[0]);
      }
    }
    return i = Tt(), i.memoizedState = i.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: av,
      lastRenderedState: t
    }, i.queue = o, i = Tv.bind(
      null,
      Ce,
      o
    ), o.dispatch = i, o = Ks(!1), s = tf.bind(
      null,
      Ce,
      !1,
      o.queue
    ), o = Tt(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = c, i = a_.bind(
      null,
      Ce,
      c,
      s,
      i
    ), c.dispatch = i, o.memoizedState = e, [t, i, !1];
  }
  function cv(e) {
    var t = Je();
    return sv(t, Be, e);
  }
  function sv(e, t, i) {
    if (t = ks(
      e,
      t,
      av
    )[0], e = Qa(mi)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Or(t);
      } catch (g) {
        throw g === vo ? Ba : g;
      }
    else o = t;
    t = Je();
    var c = t.queue, s = c.dispatch;
    return i !== t.memoizedState && (Ce.flags |= 2048, xo(
      9,
      { destroy: void 0 },
      u_.bind(null, c, i),
      null
    )), [o, s, e];
  }
  function u_(e, t) {
    e.action = t;
  }
  function fv(e) {
    var t = Je(), i = Be;
    if (i !== null)
      return sv(t, i, e);
    Je(), t = t.memoizedState, i = Je();
    var o = i.queue.dispatch;
    return i.memoizedState = e, [t, o, !1];
  }
  function xo(e, t, i, o) {
    return e = { tag: e, create: i, deps: o, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Xa(), Ce.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (o = i.next, i.next = e, e.next = o, t.lastEffect = e), e;
  }
  function dv() {
    return Je().memoizedState;
  }
  function Ja(e, t, i, o) {
    var c = Tt();
    Ce.flags |= e, c.memoizedState = xo(
      1 | t,
      { destroy: void 0 },
      i,
      o === void 0 ? null : o
    );
  }
  function Wa(e, t, i, o) {
    var c = Je();
    o = o === void 0 ? null : o;
    var s = c.memoizedState.inst;
    Be !== null && o !== null && Vs(o, Be.memoizedState.deps) ? c.memoizedState = xo(t, s, i, o) : (Ce.flags |= e, c.memoizedState = xo(
      1 | t,
      s,
      i,
      o
    ));
  }
  function pv(e, t) {
    Ja(8390656, 8, e, t);
  }
  function Zs(e, t) {
    Wa(2048, 8, e, t);
  }
  function c_(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Xa(), Ce.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function mv(e) {
    var t = Je().memoizedState;
    return c_({ ref: t, nextImpl: e }), function() {
      if ((Pe & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function gv(e, t) {
    return Wa(4, 2, e, t);
  }
  function vv(e, t) {
    return Wa(4, 4, e, t);
  }
  function hv(e, t) {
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
  function yv(e, t, i) {
    i = i != null ? i.concat([e]) : null, Wa(4, 4, hv.bind(null, t, e), i);
  }
  function Qs() {
  }
  function Sv(e, t) {
    var i = Je();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return t !== null && Vs(t, o[1]) ? o[0] : (i.memoizedState = [e, t], e);
  }
  function xv(e, t) {
    var i = Je();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    if (t !== null && Vs(t, o[1]))
      return o[0];
    if (o = e(), Pl) {
      Pi(!0);
      try {
        e();
      } finally {
        Pi(!1);
      }
    }
    return i.memoizedState = [o, t], o;
  }
  function Js(e, t, i) {
    return i === void 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = Mh(), Ce.lanes |= e, Ji |= e, i);
  }
  function bv(e, t, i, o) {
    return Ft(i, t) ? i : ki.current !== null ? (e = Js(e, i, o), Ft(e, t) || (it = !0), e) : (pi & 106) === 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? (it = !0, e.memoizedState = i) : (e = Mh(), Ce.lanes |= e, Ji |= e, t);
  }
  function Cv(e, t, i, o, c) {
    var s = re.p;
    re.p = s !== 0 && 8 > s ? s : 8;
    var g = W.T, C = {};
    C.types = g !== null ? g.types : null, W.T = C, tf(e, !1, t, i);
    try {
      var O = c(), H = W.S;
      if (H !== null && H(C, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var G = l_(
          O,
          o
        );
        Dr(
          e,
          t,
          G,
          Zt(e)
        );
      } else
        Dr(
          e,
          t,
          o,
          Zt(e)
        );
    } catch (k) {
      Dr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: k },
        Zt()
      );
    } finally {
      re.p = s, g !== null && C.types !== null && (g.types = C.types), W.T = g;
    }
  }
  function s_() {
  }
  function Ws(e, t, i, o) {
    if (e.tag !== 5) throw Error(a(476));
    var c = _v(e).queue;
    Cv(
      e,
      c,
      t,
      xe,
      i === null ? s_ : function() {
        return Rv(e), i(o);
      }
    );
  }
  function _v(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: xe,
      baseState: xe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mi,
        lastRenderedState: xe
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
        lastRenderedReducer: mi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Rv(e) {
    var t = _v(e);
    t.next === null && (t = e.alternate.memoizedState), Dr(
      e,
      t.next.queue,
      {},
      Zt()
    );
  }
  function ef() {
    return ht($o);
  }
  function Ev() {
    return Je().memoizedState;
  }
  function wv() {
    return Je().memoizedState;
  }
  function f_(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = Zt();
          e = qi(i);
          var o = Fi(t, e, i);
          o !== null && (Ht(o, t, i), _r(o, t, i)), t = { cache: Os() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function d_(e, t, i) {
    var o = Zt();
    i = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, eu(e) ? Ov(t, i) : (i = Ss(e, t, i, o), i !== null && (Ht(i, e, o), Dv(i, t, o)));
  }
  function Tv(e, t, i) {
    var o = Zt();
    Dr(e, t, i, o);
  }
  function Dr(e, t, i, o) {
    var c = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (eu(e)) Ov(t, c);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var g = t.lastRenderedState, C = s(g, i);
          if (c.hasEagerState = !0, c.eagerState = C, Ft(C, g))
            return Aa(e, t, c, 0), Ie === null && Ma(), !1;
        } catch {
        } finally {
        }
      if (i = Ss(e, t, c, o), i !== null)
        return Ht(i, e, o), Dv(i, t, o), !0;
    }
    return !1;
  }
  function tf(e, t, i, o) {
    if (o = {
      lane: 2,
      revertLane: kf(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, eu(e)) {
      if (t) throw Error(a(479));
    } else
      t = Ss(
        e,
        i,
        o,
        2
      ), t !== null && Ht(t, e, 2);
  }
  function eu(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function Ov(e, t) {
    yo = Ya = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Dv(e, t, i) {
    if ((i & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, Mm(e, i);
    }
  }
  var tu = {
    readContext: ht,
    use: Za,
    useCallback: Xe,
    useContext: Xe,
    useEffect: Xe,
    useImperativeHandle: Xe,
    useLayoutEffect: Xe,
    useInsertionEffect: Xe,
    useMemo: Xe,
    useReducer: Xe,
    useRef: Xe,
    useState: Xe,
    useDebugValue: Xe,
    useDeferredValue: Xe,
    useTransition: Xe,
    useSyncExternalStore: Xe,
    useId: Xe,
    useHostTransitionStatus: Xe,
    useFormState: Xe,
    useActionState: Xe,
    useOptimistic: Xe,
    useMemoCache: Xe,
    useCacheRefresh: Xe,
    useEffectEvent: Xe
  }, Mv = {
    readContext: ht,
    use: Za,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ht,
    useEffect: pv,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, Ja(
        4194308,
        4,
        hv.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return Ja(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ja(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = Tt();
      t = t === void 0 ? null : t;
      var o = e();
      if (Pl) {
        Pi(!0);
        try {
          e();
        } finally {
          Pi(!1);
        }
      }
      return i.memoizedState = [o, t], o;
    },
    useReducer: function(e, t, i) {
      var o = Tt();
      if (i !== void 0) {
        var c = i(t);
        if (Pl) {
          Pi(!0);
          try {
            i(t);
          } finally {
            Pi(!1);
          }
        }
      } else c = t;
      return o.memoizedState = o.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, o.queue = e, e = e.dispatch = d_.bind(
        null,
        Ce,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = Tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ks(e);
      var t = e.queue, i = Tv.bind(null, Ce, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: Qs,
    useDeferredValue: function(e, t) {
      var i = Tt();
      return Js(i, e, t);
    },
    useTransition: function() {
      var e = Ks(!1);
      return e = Cv.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var o = Ce, c = Tt();
      if (Re) {
        if (i === void 0)
          throw Error(a(407));
        i = i();
      } else {
        if (i = t(), Ie === null)
          throw Error(a(349));
        (De & 127) !== 0 || Qg(o, t, i);
      }
      c.memoizedState = i;
      var s = { value: i, getSnapshot: t };
      return c.queue = s, pv(Wg.bind(null, o, s, e), [
        e
      ]), o.flags |= 2048, xo(
        9,
        { destroy: void 0 },
        Jg.bind(
          null,
          o,
          s,
          i,
          t
        ),
        null
      ), i;
    },
    useId: function() {
      var e = Tt(), t = Ie.identifierPrefix;
      if (Re) {
        var i = An, o = Mn;
        i = (o & ~(1 << 32 - Gt(o) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Ka++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = o_++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: ef,
    useFormState: uv,
    useActionState: uv,
    useOptimistic: function(e) {
      var t = Tt();
      t.memoizedState = t.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = i, t = tf.bind(
        null,
        Ce,
        !0,
        i
      ), i.dispatch = t, [e, t];
    },
    useMemoCache: Fs,
    useCacheRefresh: function() {
      return Tt().memoizedState = f_.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Tt(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((Pe & 2) !== 0)
          throw Error(a(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Av = {
    readContext: ht,
    use: Za,
    useCallback: Sv,
    useContext: ht,
    useEffect: Zs,
    useImperativeHandle: yv,
    useInsertionEffect: gv,
    useLayoutEffect: vv,
    useMemo: xv,
    useReducer: Qa,
    useRef: dv,
    useState: function() {
      return Qa(mi);
    },
    useDebugValue: Qs,
    useDeferredValue: function(e, t) {
      var i = Je();
      return bv(
        i,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Qa(mi)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Or(e),
        t
      ];
    },
    useSyncExternalStore: Zg,
    useId: Ev,
    useHostTransitionStatus: ef,
    useFormState: cv,
    useActionState: cv,
    useOptimistic: function(e, t) {
      var i = Je();
      return nv(i, Be, e, t);
    },
    useMemoCache: Fs,
    useCacheRefresh: wv,
    useEffectEvent: mv
  }, p_ = {
    readContext: ht,
    use: Za,
    useCallback: Sv,
    useContext: ht,
    useEffect: Zs,
    useImperativeHandle: yv,
    useInsertionEffect: gv,
    useLayoutEffect: vv,
    useMemo: xv,
    useReducer: Ys,
    useRef: dv,
    useState: function() {
      return Ys(mi);
    },
    useDebugValue: Qs,
    useDeferredValue: function(e, t) {
      var i = Je();
      return Be === null ? Js(i, e, t) : bv(
        i,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ys(mi)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Or(e),
        t
      ];
    },
    useSyncExternalStore: Zg,
    useId: Ev,
    useHostTransitionStatus: ef,
    useFormState: fv,
    useActionState: fv,
    useOptimistic: function(e, t) {
      var i = Je();
      return Be !== null ? nv(i, Be, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Fs,
    useCacheRefresh: wv,
    useEffectEvent: mv
  };
  function nf(e, t, i, o) {
    t = e.memoizedState, i = i(o, t), i = i == null ? t : L({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var lf = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var o = Zt(), c = qi(o);
      c.payload = t, i != null && (c.callback = i), t = Fi(e, c, o), t !== null && (Ht(t, e, o), _r(t, e, o));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var o = Zt(), c = qi(o);
      c.tag = 1, c.payload = t, i != null && (c.callback = i), t = Fi(e, c, o), t !== null && (Ht(t, e, o), _r(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = Zt(), o = qi(i);
      o.tag = 2, t != null && (o.callback = t), t = Fi(e, o, i), t !== null && (Ht(t, e, i), _r(t, e, i));
    }
  };
  function Nv(e, t, i, o, c, s, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, s, g) : t.prototype && t.prototype.isPureReactComponent ? !gr(i, o) || !gr(c, s) : !0;
  }
  function zv(e, t, i, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, o), t.state !== e && lf.enqueueReplaceState(t, t.state, null);
  }
  function Hl(e, t) {
    var i = t;
    if ("ref" in t) {
      i = {};
      for (var o in t)
        o !== "ref" && (i[o] = t[o]);
    }
    if (e = e.defaultProps) {
      i === t && (i = L({}, i));
      for (var c in e)
        i[c] === void 0 && (i[c] = e[c]);
    }
    return i;
  }
  function jv(e) {
    Da(e);
  }
  function Pv(e) {
    console.error(e);
  }
  function Hv(e) {
    Da(e);
  }
  function nu(e, t) {
    try {
      var i = e.onUncaughtError;
      i(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Uv(e, t, i) {
    try {
      var o = e.onCaughtError;
      o(i.value, {
        componentStack: i.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function of(e, t, i) {
    return i = qi(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      nu(e, t);
    }, i;
  }
  function Lv(e) {
    return e = qi(e), e.tag = 3, e;
  }
  function $v(e, t, i, o) {
    var c = i.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var s = o.value;
      e.payload = function() {
        return c(s);
      }, e.callback = function() {
        Uv(t, i, o);
      };
    }
    var g = i.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Uv(t, i, o), typeof c != "function" && (Wi === null ? Wi = /* @__PURE__ */ new Set([this]) : Wi.add(this));
      var C = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function m_(e, t, i, o, c) {
    if (i.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = i.alternate, t !== null && Ol(
        t,
        i,
        c,
        !0
      ), i = yt.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Rt === null ? _u() : i.alternate === null && Ze === 0 && (Ze = 3), i.flags &= -257, i.flags |= 65536, i.lanes = c, o === Ia ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), Gf(e, o, c)), !1;
          case 22:
            return i.flags |= 65536, o === Ia ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : i.add(o)), Gf(e, o, c)), !1;
        }
        throw Error(a(435, i.tag));
      }
      return Gf(e, o, c), _u(), !1;
    }
    if (Re)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, o !== Rs && (e = Error(a(422), { cause: o }), yr(on(e, i)))) : (o !== Rs && (t = Error(a(423), {
        cause: o
      }), yr(
        on(t, i)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, o = on(o, i), c = of(
        e.stateNode,
        o,
        c
      ), js(e, c), Ze !== 4 && (Ze = 2)), !1;
    var s = Error(a(520), { cause: o });
    if (s = on(s, i), Ur === null ? Ur = [s] : Ur.push(s), Ze !== 4 && (Ze = 2), t === null) return !0;
    o = on(o, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = c & -c, i.lanes |= e, e = of(i.stateNode, o, e), js(i, e), !1;
        case 1:
          if (t = i.type, s = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Wi === null || !Wi.has(s))))
            return i.flags |= 65536, c &= -c, i.lanes |= c, c = Lv(c), $v(
              c,
              e,
              i,
              o
            ), js(i, c), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var rf = Error(a(461)), it = !1;
  function rt(e, t, i, o) {
    t.child = e === null ? Gg(t, null, i, o) : jl(
      t,
      e.child,
      i,
      o
    );
  }
  function Vv(e, t, i, o, c) {
    i = i.render;
    var s = t.ref;
    if ("ref" in o) {
      var g = {};
      for (var C in o)
        C !== "ref" && (g[C] = o[C]);
    } else g = o;
    return Dl(t), o = Bs(
      e,
      t,
      i,
      g,
      s,
      c
    ), C = Is(), e !== null && !it ? (Gs(e, t, c), gi(e, t, c)) : (Re && C && Pa(t), t.flags |= 1, rt(e, t, o, c), t.child);
  }
  function Bv(e, t, i, o, c) {
    if (e === null) {
      var s = i.type;
      return typeof s == "function" && !xs(s) && s.defaultProps === void 0 && i.compare === null ? (t.tag = 15, t.type = s, Iv(
        e,
        t,
        s,
        o,
        c
      )) : (e = za(
        i.type,
        null,
        o,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !mf(e, c)) {
      var g = s.memoizedProps;
      if (i = i.compare, i = i !== null ? i : gr, i(g, o) && e.ref === t.ref)
        return gi(e, t, c);
    }
    return t.flags |= 1, e = ci(s, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Iv(e, t, i, o, c) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (gr(s, o) && e.ref === t.ref)
        if (it = !1, t.pendingProps = o = s, mf(e, c))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, gi(e, t, c);
    }
    return af(
      e,
      t,
      i,
      o,
      c
    );
  }
  function Gv(e, t, i, o) {
    var c = o.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | i : i, e !== null) {
          for (o = t.child = e.child, c = 0; o !== null; )
            c = c | o.lanes | o.childLanes, o = o.sibling;
          o = c & ~s;
        } else o = 0, t.child = null;
        return qv(
          e,
          t,
          s,
          i,
          o
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Va(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? kg(t, s) : Hs(), Yg(t);
      else
        return o = t.lanes = 536870912, qv(
          e,
          t,
          s !== null ? s.baseLanes | i : i,
          i,
          o
        );
    } else
      s !== null ? (Va(t, s.cachePool), kg(t, s), Ki(), t.memoizedState = null) : (e !== null && Va(t, null), Hs(), Ki());
    return rt(e, t, c, i), t.child;
  }
  function Mr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function qv(e, t, i, o, c) {
    var s = Ms();
    return s = s === null ? null : { parent: tt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: i,
      cachePool: s
    }, e !== null && Va(t, null), Hs(), Yg(t), e !== null && Ol(e, t, o, !0), t.childLanes = c, null;
  }
  function iu(e, t) {
    return t = lu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fv(e, t, i) {
    return jl(t, e.child, null, i), e = iu(t, t.pendingProps), e.flags |= 2, kt(t), t.memoizedState = null, e;
  }
  function g_(e, t, i) {
    var o = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (o.mode === "hidden")
          return e = iu(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Mr(null, e);
        if (Ls(t), (e = qe) ? (e = hy(
          e,
          un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Li !== null ? { id: Mn, overflow: An } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Og(e), i.return = t, t.child = i, pt = t, qe = null)) : e = null, e === null) throw Vi(t);
        return t.lanes = 536870912, null;
      }
      return iu(t, o);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var g = s.dehydrated;
      if (Ls(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Fv(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (it || Ol(e, t, i, !1), c = (i & e.childLanes) !== 0, it || c) {
        if (ki.current === null) {
          if (o = Ie, o !== null && (g = Am(o, i), g !== 0 && g !== s.retryLane))
            throw s.retryLane = g, Rl(e, g), Ht(o, e, g), rf;
          _u();
        }
        t = Fv(
          e,
          t,
          i
        );
      } else
        e = s.treeContext, qe = sn(g.nextSibling), pt = t, Re = !0, $i = null, un = !1, e !== null && Ag(t, e), t = iu(t, o), t.flags |= 134221824;
      return t;
    }
    return e = ci(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function bo(e, t) {
    var i = t.ref;
    if (i === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(a(284));
      (e === null || e.ref !== i) && (t.flags |= 4194816);
    }
  }
  function af(e, t, i, o, c) {
    return Dl(t), i = Bs(
      e,
      t,
      i,
      o,
      void 0,
      c
    ), o = Is(), e !== null && !it ? (Gs(e, t, c), gi(e, t, c)) : (Re && o && Pa(t), t.flags |= 1, rt(e, t, i, c), t.child);
  }
  function kv(e, t, i, o, c, s) {
    return Dl(t), t.updateQueue = null, i = Xg(
      t,
      o,
      i,
      c
    ), Kg(e), o = Is(), e !== null && !it ? (Gs(e, t, s), gi(e, t, s)) : (Re && o && Pa(t), t.flags |= 1, rt(e, t, i, s), t.child);
  }
  function Yv(e, t, i, o, c) {
    if (Dl(t), t.stateNode === null) {
      var s = so, g = i.contextType;
      typeof g == "object" && g !== null && (s = ht(g)), s = new i(o, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = lf, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = o, s.state = t.memoizedState, s.refs = {}, Ns(t), g = i.contextType, s.context = typeof g == "object" && g !== null ? ht(g) : so, s.state = t.memoizedState, g = i.getDerivedStateFromProps, typeof g == "function" && (nf(
        t,
        i,
        g,
        o
      ), s.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (g = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), g !== s.state && lf.enqueueReplaceState(s, s.state, null), Er(t, o, s, c), Rr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      s = t.stateNode;
      var C = t.memoizedProps, O = Hl(i, C);
      s.props = O;
      var H = s.context, G = i.contextType;
      g = so, typeof G == "object" && G !== null && (g = ht(G));
      var k = i.getDerivedStateFromProps;
      G = typeof k == "function" || typeof s.getSnapshotBeforeUpdate == "function", C = t.pendingProps !== C, G || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (C || H !== g) && zv(
        t,
        s,
        o,
        g
      ), Gi = !1;
      var N = t.memoizedState;
      s.state = N, Er(t, o, s, c), Rr(), H = t.memoizedState, C || N !== H || Gi ? (typeof k == "function" && (nf(
        t,
        i,
        k,
        o
      ), H = t.memoizedState), (O = Gi || Nv(
        t,
        i,
        O,
        o,
        N,
        H,
        g
      )) ? (G || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = H), s.props = o, s.state = H, s.context = g, o = O) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      s = t.stateNode, zs(e, t), g = t.memoizedProps, G = Hl(i, g), s.props = G, k = t.pendingProps, N = s.context, H = i.contextType, O = so, typeof H == "object" && H !== null && (O = ht(H)), C = i.getDerivedStateFromProps, (H = typeof C == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (g !== k || N !== O) && zv(
        t,
        s,
        o,
        O
      ), Gi = !1, N = t.memoizedState, s.state = N, Er(t, o, s, c), Rr();
      var I = t.memoizedState;
      g !== k || N !== I || Gi || e !== null && e.dependencies !== null && La(e.dependencies) ? (typeof C == "function" && (nf(
        t,
        i,
        C,
        o
      ), I = t.memoizedState), (G = Gi || Nv(
        t,
        i,
        G,
        o,
        N,
        I,
        O
      ) || e !== null && e.dependencies !== null && La(e.dependencies)) ? (H || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(o, I, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        o,
        I,
        O
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = I), s.props = o, s.state = I, s.context = O, o = G) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return s = o, bo(e, t), o = (t.flags & 128) !== 0, s || o ? (s = t.stateNode, i = o && typeof i.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && o ? (t.child = jl(
      t,
      e.child,
      null,
      c
    ), t.child = jl(
      t,
      null,
      i,
      c
    )) : rt(e, t, i, c), t.memoizedState = s.state, e = t.child) : e = gi(
      e,
      t,
      c
    ), e;
  }
  function Kv(e, t, i, o) {
    return wl(), t.flags |= 256, rt(e, t, i, o), t.child;
  }
  var uf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cf(e) {
    return { baseLanes: e, cachePool: Ug() };
  }
  function sf(e, t, i) {
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= Xt), e;
  }
  function Xv(e, t, i) {
    var o = t.pendingProps, c = !1, s = (t.flags & 128) !== 0, g;
    if ((g = s) || (g = e !== null && e.memoizedState === null ? !1 : (St.current & 2) !== 0), g && (c = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (c ? Yi(t) : Ki(), (e = qe) ? (e = hy(
          e,
          un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Li !== null ? { id: Mn, overflow: An } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Og(e), i.return = t, t.child = i, pt = t, qe = null)) : e = null, e === null) throw Vi(t);
        return cd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = o.children, o = o.fallback, c ? (Ki(), c = t.mode, s = lu(
        { mode: "hidden", children: s },
        c
      ), o = El(
        o,
        c,
        i,
        null
      ), s.return = t, o.return = t, s.sibling = o, t.child = s, o = t.child, o.memoizedState = cf(i), o.childLanes = sf(
        e,
        g,
        i
      ), t.memoizedState = uf, Mr(null, o)) : (Yi(t), ff(t, s));
    }
    var C = e.memoizedState;
    if (C !== null) {
      var O = C.dehydrated;
      if (O !== null)
        return v_(
          e,
          t,
          s,
          g,
          o,
          O,
          C,
          i
        );
    }
    return c ? (Ki(), c = o.fallback, s = t.mode, C = e.child, O = C.sibling, o = ci(C, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = C.subtreeFlags & 1206910976, O !== null ? c = ci(O, c) : (c = El(
      c,
      s,
      i,
      null
    ), c.flags |= 2), c.return = t, o.return = t, o.sibling = c, t.child = o, Mr(null, o), o = t.child, c = e.child.memoizedState, c === null ? c = cf(i) : (s = c.cachePool, s !== null ? (C = tt._currentValue, s = s.parent !== C ? { parent: C, pool: C } : s) : s = Ug(), c = {
      baseLanes: c.baseLanes | i,
      cachePool: s
    }), o.memoizedState = c, o.childLanes = sf(
      e,
      g,
      i
    ), t.memoizedState = uf, Mr(e.child, o)) : (Yi(t), i = e.child, e = i.sibling, i = ci(i, {
      mode: "visible",
      children: o.children
    }), i.return = t, i.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function ff(e, t) {
    return t = lu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function lu(e, t) {
    return e = Nt(22, e, null, t), e.lanes = 0, e;
  }
  function ou(e, t, i) {
    return jl(t, e.child, null, i), e = ff(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function v_(e, t, i, o, c, s, g, C) {
    if (i)
      return t.flags & 256 ? (Yi(t), t.flags &= -257, ou(
        e,
        t,
        C
      )) : t.memoizedState !== null ? (Ki(), t.child = e.child, t.flags |= 128, null) : (Ki(), s = c.fallback, g = t.mode, c = lu(
        { mode: "visible", children: c.children },
        g
      ), s = El(
        s,
        g,
        C,
        null
      ), s.flags |= 2, c.return = t, s.return = t, c.sibling = s, t.child = c, jl(t, e.child, null, C), c = t.child, c.memoizedState = cf(C), c.childLanes = sf(
        e,
        o,
        C
      ), t.memoizedState = uf, Mr(null, c));
    if (Yi(t), cd(s)) {
      if (o = s.nextSibling && s.nextSibling.dataset, o) var O = o.dgst;
      return o = O, o !== "" && (c = Error(a(419)), c.stack = "", c.digest = o, yr({ value: c, source: null, stack: null })), ou(
        e,
        t,
        C
      );
    }
    if (it || Ol(e, t, C, !1), o = (C & e.childLanes) !== 0, it || o) {
      if (ki.current !== null)
        return ou(
          e,
          t,
          C
        );
      if (o = Ie, o !== null && (c = Am(
        o,
        C
      ), c !== 0 && c !== g.retryLane))
        throw g.retryLane = c, Rl(e, c), Ht(o, e, c), rf;
      return ud(s) || _u(), ou(
        e,
        t,
        C
      );
    }
    return ud(s) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, qe = sn(s.nextSibling), pt = t, Re = !0, $i = null, un = !1, e !== null && Ag(t, e), t = ff(
      t,
      c.children
    ), t.flags |= 134221824, t);
  }
  function Zv(e, t, i) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), Ua(e.return, t, i);
  }
  function Qv(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && ka(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ru(e, t, i, o, c, s) {
    var g = e.memoizedState;
    g === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: i,
      tailMode: c,
      treeForkCount: s
    } : (g.isBackwards = t, g.rendering = null, g.renderingStartTime = 0, g.last = o, g.tail = i, g.tailMode = c, g.treeForkCount = s);
  }
  function df(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var i = t.sibling;
      t.sibling = e.child, e.child = t, t = i;
    }
  }
  function pf(e, t, i) {
    var o = t.pendingProps, c = o.revealOrder, s = o.tail;
    o = o.children;
    var g = St.current;
    if (t.flags & 128)
      return wr(t, g), null;
    var C = (g & 2) !== 0;
    if (C ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, wr(t, g), c === "backwards" && e !== null ? (df(e), rt(e, t, o, i), df(e)) : rt(e, t, o, i), o = Re ? hr : 0, !C && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Zv(e, i, t);
        else if (e.tag === 19)
          Zv(e, i, t);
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
        i = Qv(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null, df(t)), ru(
          t,
          !0,
          c,
          null,
          s,
          o
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, c = t.child, t.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && ka(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = i, i = c, c = e;
        }
        ru(
          t,
          !0,
          i,
          null,
          s,
          o
        );
        break;
      case "together":
        ru(
          t,
          !1,
          null,
          null,
          void 0,
          o
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        i = Qv(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null), ru(
          t,
          !1,
          c,
          i,
          s,
          o
        );
    }
    return t.child;
  }
  function Jv(e, t, i) {
    var o = t.pendingProps;
    return Bi(t, t.type, o.value), rt(e, t, o.children, i), t.child;
  }
  function gi(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), Ji |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (Ol(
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
      for (e = t.child, i = ci(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; )
        e = e.sibling, i = i.sibling = ci(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function mf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && La(e)));
  }
  function h_(e, t, i) {
    switch (t.tag) {
      case 3:
        fa(t, t.stateNode.containerInfo), Bi(t, tt, e.memoizedState.cache), wl();
        break;
      case 27:
      case 5:
        Vc(t);
        break;
      case 4:
        fa(t, t.stateNode.containerInfo);
        break;
      case 10:
        Bi(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ls(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Yi(t), t.flags |= 128, null;
          o = Ol(
            e,
            t,
            i,
            !1
          );
          var c = t.child.childLanes;
          return o || (i & c) !== 0 ? Xv(e, t, i) : (Yi(t), e = gi(
            e,
            t,
            i
          ), e !== null ? e.sibling : null);
        }
        Yi(t);
        break;
      case 19:
        if (t.flags & 128)
          return pf(
            e,
            t,
            i
          );
        if (c = (e.flags & 128) !== 0, o = (i & t.childLanes) !== 0, o || (Ol(
          e,
          t,
          i,
          !1
        ), o = (i & t.childLanes) !== 0), c) {
          if (o)
            return pf(
              e,
              t,
              i
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), wr(t, St.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, Gv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        Bi(t, tt, e.memoizedState.cache);
    }
    return gi(e, t, i);
  }
  function Wv(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!mf(e, i) && (t.flags & 128) === 0)
          return it = !1, h_(
            e,
            t,
            i
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, Re && (t.flags & 1048576) !== 0 && Mg(t, hr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = Nl(t.elementType), t.type = e, typeof e == "function")
            xs(e) ? (o = Hl(e, o), t.tag = 1, t = Yv(
              null,
              t,
              e,
              o,
              i
            )) : (t.tag = 0, t = af(
              null,
              t,
              e,
              o,
              i
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === Y) {
                t.tag = 11, t = Vv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (c === oe) {
                t.tag = 14, t = Bv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (c === de) {
                t.tag = 10, t.type = e, t = Jv(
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
        return af(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 1:
        return o = t.type, c = Hl(
          o,
          t.pendingProps
        ), Yv(
          e,
          t,
          o,
          c,
          i
        );
      case 3:
        e: {
          if (fa(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          o = t.pendingProps;
          var s = t.memoizedState;
          c = s.element, zs(e, t), Er(t, o, null, i);
          var g = t.memoizedState;
          if (o = g.cache, Bi(t, tt, o), o !== s.cache && Ts(
            t,
            [tt],
            i,
            !0
          ), Rr(), o = g.element, s.isDehydrated)
            if (s = {
              element: o,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Kv(
                e,
                t,
                o,
                i
              );
              break e;
            } else if (o !== c) {
              c = on(
                Error(a(424)),
                t
              ), yr(c), t = Kv(
                e,
                t,
                o,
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
              for (qe = sn(e.firstChild), pt = t, Re = !0, $i = null, un = !0, i = Gg(
                t,
                null,
                o,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (wl(), o === c) {
              t = gi(
                e,
                t,
                i
              );
              break e;
            }
            rt(e, t, o, i);
          }
          t = t.child;
        }
        return t;
      case 26:
        return bo(e, t), e === null ? (i = Ry(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : Re || (t.stateNode = iy(
          t.type,
          t.pendingProps,
          On.current,
          t
        )) : t.memoizedState = Ry(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Vc(t), e === null && Re && (o = t.stateNode = xy(
          t.type,
          t.pendingProps,
          On.current
        ), pt = t, un = !0, c = qe, nl(t.type) ? (sd = c, qe = sn(o.firstChild)) : qe = c), rt(
          e,
          t,
          t.pendingProps.children,
          i
        ), bo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((c = o = qe) && (o = fR(
          o,
          t.type,
          t.pendingProps,
          un
        ), o !== null ? (t.stateNode = o, pt = t, qe = sn(o.firstChild), un = !1, c = !0) : c = !1), c || Vi(t)), Vc(t), c = t.type, s = t.pendingProps, g = e !== null ? e.memoizedProps : null, o = s.children, td(c, s) ? o = null : g !== null && td(c, g) && (t.flags |= 32), t.memoizedState !== null && (c = Bs(
          e,
          t,
          r_,
          null,
          null,
          i
        ), $o._currentValue = c), bo(e, t), rt(e, t, o, i), t.child;
      case 6:
        return e === null && Re && ((e = i = qe) && (i = dR(
          i,
          t.pendingProps,
          un
        ), i !== null ? (t.stateNode = i, pt = t, qe = null, e = !0) : e = !1), e || Vi(t)), null;
      case 13:
        return Xv(e, t, i);
      case 4:
        return fa(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = jl(
          t,
          null,
          o,
          i
        ) : rt(e, t, o, i), t.child;
      case 11:
        return Vv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 7:
        return o = t.pendingProps, bo(e, t), rt(e, t, o, i), t.child;
      case 8:
        return rt(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 12:
        return rt(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 10:
        return Jv(e, t, i);
      case 9:
        return c = t.type._context, o = t.pendingProps.children, Dl(t), c = ht(c), o = o(c), t.flags |= 1, rt(e, t, o, i), t.child;
      case 14:
        return Bv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 15:
        return Iv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 19:
        return pf(e, t, i);
      case 31:
        return g_(e, t, i);
      case 22:
        return Gv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return Dl(t), o = ht(tt), e === null ? (c = Ms(), c === null && (c = Ie, s = Os(), c.pooledCache = s, s.refCount++, s !== null && (c.pooledCacheLanes |= i), c = s), t.memoizedState = { parent: o, cache: c }, Ns(t), Bi(t, tt, c)) : ((e.lanes & i) !== 0 && (zs(e, t), Er(t, null, null, i), Rr()), c = e.memoizedState, s = t.memoizedState, c.parent !== o ? (c = { parent: o, cache: o }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), Bi(t, tt, o)) : (o = s.cache, Bi(t, tt, o), o !== c.cache && Ts(
          t,
          [tt],
          i,
          !0
        ))), rt(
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
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Re && Pa(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : bo(e, t), rt(e, t, o.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function vi(e) {
    e.flags |= 4;
  }
  function gf(e, t, i, o, c) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = i === null ? Oy(t, o) : Oy(t, o) && (o.src !== i.src || o.srcSet !== i.srcSet)), s) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (jh()) e.flags |= 8192;
        else
          throw zl = Ia, As;
    } else e.flags &= -16777217;
  }
  function eh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Dy(t))
      if (jh()) e.flags |= 8192;
      else
        throw zl = Ia, As;
  }
  function au(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Om() : 536870912, e.lanes |= t, wo |= t);
  }
  function Ar(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = e.tail, o = null; i !== null; )
            i.alternate !== null && (o = i), i = i.sibling;
          o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
          break;
        default:
          for (t = e.tail, i = null; t !== null; )
            t.alternate !== null && (i = t), t = t.sibling;
          i === null ? e.tail = null : i.sibling = null;
      }
  }
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, o = 0;
    if (t)
      for (var c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, o |= c.subtreeFlags & 1206910976, o |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, o |= c.subtreeFlags, o |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= o, e.childLanes = i, t;
  }
  function y_(e, t, i) {
    var o = t.pendingProps;
    switch (_s(t), t.tag) {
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
        return i = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), di(tt), Ql(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (mo(t) ? vi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Es())), Fe(t), null;
      case 26:
        var c = t.type, s = t.memoizedState;
        return e === null ? (vi(t), s !== null ? (Fe(t), eh(t, s)) : (Fe(t), gf(
          t,
          c,
          null,
          o,
          i
        ))) : s ? s !== e.memoizedState ? (vi(t), Fe(t), eh(t, s)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && vi(t), Fe(t), gf(
          t,
          c,
          e,
          o,
          i
        )), null;
      case 27:
        if (da(t), i = On.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = tn.current, mo(t) ? Ng(t) : (e = xy(c, o, i), t.stateNode = e, vi(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (da(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = tn.current, mo(t))
            Ng(t);
          else {
            var g = Ir(
              On.current
            );
            switch (s) {
              case 1:
                s = g.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                s = g.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    s = g.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    s = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    s = g.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof o.is == "string" ? g.createElement("select", {
                      is: o.is
                    }) : g.createElement("select"), o.multiple ? s.multiple = !0 : o.size && (s.size = o.size);
                    break;
                  default:
                    s = typeof o.is == "string" ? g.createElement(c, { is: o.is }) : g.createElement(c);
                }
            }
            s[vt] = t, s[At] = o;
            e: for (g = t.child; g !== null; ) {
              if (g.tag === 5 || g.tag === 6)
                s.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                g.child.return = g, g = g.child;
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null; ) {
                if (g.return === null || g.return === t)
                  break e;
                g = g.return;
              }
              g.sibling.return = g.return, g = g.sibling;
            }
            t.stateNode = s;
            e: switch (bt(s, c, o), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break e;
              case "img":
                o = !0;
                break e;
              default:
                o = !1;
            }
            o && vi(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, gf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          i
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && vi(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(a(166));
          if (e = On.current, mo(t)) {
            if (e = t.stateNode, i = t.memoizedProps, o = null, c = pt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  o = c.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === i || o !== null && o.suppressHydrationWarning === !0 || Wh(e.nodeValue, i)), e || Vi(t, !0);
          } else
            e = Ir(e).createTextNode(
              o
            ), e[vt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = mo(t), i !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[vt] = t;
            } else
              wl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            i = Es(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return Fe(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = mo(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[vt] = t;
            } else
              wl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), c = !1;
          } else
            c = Es(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
        }
        return kt(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = o !== null, e = e !== null && e.memoizedState !== null, i && (o = t.child, c = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (c = o.alternate.memoizedState.cachePool.pool), s = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (s = o.memoizedState.cachePool.pool), s !== c && (o.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), au(t, t.updateQueue), Fe(t), null);
      case 4:
        return Ql(), e === null && Zf(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return di(t.type), Fe(t), null;
      case 19:
        if ($s(t), o = t.memoizedState, o === null) return Fe(t), null;
        if (c = (t.flags & 128) !== 0, s = o.rendering, s === null)
          if (c) Ar(o, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = ka(e), s !== null) {
                  for (t.flags |= 128, Ar(o, !1), e = s.updateQueue, t.updateQueue = e, au(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    Tg(i, e), i = i.sibling;
                  return wr(
                    t,
                    St.current & 1 | 2
                  ), Re && si(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && Bt() > Su && (t.flags |= 128, c = !0, Ar(o, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = ka(s), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, au(t, e), Ar(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !s.alternate && !Re)
                return Fe(t), null;
            } else
              2 * Bt() - o.renderingStartTime > Su && i !== 536870912 && (t.flags |= 128, c = !0, Ar(o, !1), t.lanes = 4194304);
          o.isBackwards ? (s.sibling = t.child, t.child = s) : (e = o.last, e !== null ? e.sibling = s : t.child = s, o.last = s);
        }
        if (o.tail !== null) {
          e = o.tail;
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
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = Bt(), e.sibling = null, s = St.current, s = c ? s & 1 | 2 : s & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !i || Re ? wr(t, s) : (i = s, ze(yt, t), ze(St, i), Rt === null && (Rt = t)), Re && si(t, o.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return kt(t), Us(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), i = t.updateQueue, i !== null && au(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== i && (t.flags |= 2048), e !== null && ke(Al), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), di(tt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function S_(e, t) {
    switch (_s(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return di(tt), Ql(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return da(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (kt(t), t.alternate === null)
            throw Error(a(340));
          wl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (kt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(a(340));
          wl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return $s(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ql(), null;
      case 10:
        return di(t.type), null;
      case 22:
      case 23:
        return kt(t), Us(), e !== null && ke(Al), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return di(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function th(e, t) {
    switch (_s(t), t.tag) {
      case 3:
        di(tt), Ql();
        break;
      case 26:
      case 27:
      case 5:
        da(t);
        break;
      case 4:
        Ql();
        break;
      case 31:
        t.memoizedState !== null && kt(t);
        break;
      case 13:
        kt(t);
        break;
      case 19:
        $s(t);
        break;
      case 10:
        di(t.type);
        break;
      case 22:
      case 23:
        kt(t), Us(), e !== null && ke(Al);
        break;
      case 24:
        di(tt);
    }
  }
  function Nr(e, t) {
    try {
      var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var c = o.next;
        i = c;
        do {
          if ((i.tag & e) === e) {
            o = void 0;
            var s = i.create, g = i.inst;
            o = s(), g.destroy = o;
          }
          i = i.next;
        } while (i !== c);
      }
    } catch (C) {
      Le(t, t.return, C);
    }
  }
  function Xi(e, t, i) {
    try {
      var o = t.updateQueue, c = o !== null ? o.lastEffect : null;
      if (c !== null) {
        var s = c.next;
        o = s;
        do {
          if ((o.tag & e) === e) {
            var g = o.inst, C = g.destroy;
            if (C !== void 0) {
              g.destroy = void 0, c = t;
              var O = i, H = C;
              try {
                H();
              } catch (G) {
                Le(
                  c,
                  O,
                  G
                );
              }
            }
          }
          o = o.next;
        } while (o !== s);
      }
    } catch (G) {
      Le(t, t.return, G);
    }
  }
  function nh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        Fg(t, i);
      } catch (o) {
        Le(e, e.return, o);
      }
    }
  }
  function ih(e, t, i) {
    i.props = Hl(
      e.type,
      e.memoizedProps
    ), i.state = e.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (o) {
      Le(e, t, o);
    }
  }
  function Nn(e, t) {
    try {
      var i = e.ref;
      if (i !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode;
            break;
          case 30:
            var c = e.stateNode, s = ai(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== s) && (c.ref = sy(s)), o = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Qt(e);
              h(
                e.child,
                !1,
                cR,
                g,
                void 0,
                void 0
              ), e.stateNode = g;
            }
            o = e.stateNode;
            break;
          default:
            o = e.stateNode;
        }
        typeof i == "function" ? e.refCleanup = i(o) : i.current = o;
      }
    } catch (C) {
      Le(e, t, C);
    }
  }
  function xt(e, t) {
    var i = e.ref, o = e.refCleanup;
    if (i !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (c) {
          Le(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (c) {
          Le(e, t, c);
        }
      else i.current = null;
  }
  function uu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        vy(
          e.stateNode,
          t[i]
        );
  }
  function lh(e) {
    for (var t = e.return; t !== null && (hf(t) && vy(e.stateNode, t.stateNode), !vf(t)); )
      t = t.return;
  }
  function zr(e) {
    for (var t = e.return; t !== null && (hf(t) && sR(e.stateNode, t.stateNode), !vf(t)); )
      t = t.return;
  }
  function vf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function hf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function yf(e) {
    var t = e.type, i = e.memoizedProps, o = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && o.focus();
          break e;
        case "img":
          i.src ? o.src = i.src : i.srcSet && (o.srcset = i.srcSet);
      }
    } catch (c) {
      Le(e, e.return, c);
    }
  }
  function Sf(e, t, i) {
    try {
      var o = e.stateNode;
      F_(o, e.type, i, t), o[At] = t;
    } catch (c) {
      Le(e, e.return, c);
    }
  }
  function oh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && nl(e.type) || e.tag === 4;
  }
  function xf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || oh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && nl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function bf(e, t, i, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(c, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(c), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Dn)), uu(e, o), je = !0;
    else if (c !== 4 && (c === 27 && (uu(e, o), o = null, nl(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
      for (bf(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        bf(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function cu(e, t, i, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? i.insertBefore(c, t) : i.appendChild(c), uu(e, o), je = !0;
    else if (c !== 4 && (c === 27 && (uu(e, o), o = null, nl(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (cu(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        cu(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function rh(e) {
    var t = e.stateNode, i = e.memoizedProps;
    try {
      for (var o = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      bt(t, o, i), t[vt] = e, t[At] = i;
    } catch (s) {
      Le(e, e.return, s);
    }
  }
  var su = !1, Yt = null;
  function ah(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (su = !0);
  }
  var zn = null;
  function uh() {
    var e = zn;
    return zn = null, e;
  }
  var zt = 0;
  function Co(e, t, i, o, c) {
    return zt = 0, ch(
      e.child,
      t,
      i,
      o,
      c
    );
  }
  function ch(e, t, i, o, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (o !== null) {
          var C = ld(g);
          o.push(C), C.view && (s = !0);
        } else
          s || ld(g).view && (s = !0);
        su = !0, uy(
          g,
          zt === 0 ? t : t + "_" + zt,
          i
        ), zt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || ch(
        e.child,
        t,
        i,
        o,
        c
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function jn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? cy(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || jn(
        e.child,
        t
      )), e = e.sibling;
  }
  function fu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (fu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(a(544));
          var i = t.name;
          t = ui(t.default, t.share), t !== "none" && (Co(
            e,
            i,
            t,
            null,
            !1
          ) || jn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Cf(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, o = e.memoizedProps, c = ai(o, i), s = ui(
        o.default,
        i.paired ? o.share : o.enter
      );
      s !== "none" ? Co(e, c, s, null, !1) ? (fu(e), i.paired || t || Mo(e, o.onEnter)) : jn(e.child, !1) : fu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Cf(e, t), e = e.sibling;
    else fu(e);
  }
  function _f(e) {
    if (Yt !== null && Yt.size !== 0) {
      var t = Yt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, o = i.name;
              if (o != null && o !== "auto") {
                var c = t.get(o);
                if (c !== void 0) {
                  var s = ui(
                    i.default,
                    i.share
                  );
                  if (s !== "none" && (Co(
                    e,
                    o,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, c.paired = s, s.paired = c, Mo(e, i.onShare)) : jn(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            _f(e);
          }
          e = e.sibling;
        }
    }
  }
  function Rf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, i = ai(t, e.stateNode), o = Yt !== null ? Yt.get(i) : void 0, c = ui(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      c !== "none" && (Co(e, i, c, null, !1) ? o !== void 0 ? (c = e.stateNode, o.paired = c, c.paired = o, Yt.delete(i), Mo(e, t.onShare)) : Mo(e, t.onExit) : jn(e.child, !1)), Yt !== null && _f(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Rf(e), e = e.sibling;
    else
      Yt !== null && _f(e);
  }
  function sh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, i = ai(t, e.stateNode);
        t = ui(t.default, t.update), e.flags &= -5, t !== "none" && Co(
          e,
          i,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && sh(e);
      e = e.sibling;
    }
  }
  function Ef(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, jn(e.child, !1));
          }
          Ef(e);
        }
        e = e.sibling;
      }
  }
  function du(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, jn(e.child, !1), Ef(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        du(e), e = e.sibling;
    else Ef(e);
  }
  function fh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? jn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && fh(e), e = e.sibling;
  }
  function wf(e, t, i, o, c, s, g) {
    for (var C = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (s !== null && zt < s.length) {
          var H = s[zt], G = ld(O);
          (H.view || G.view) && (C = !0);
          var k;
          if (k = (e.flags & 4) === 0)
            if (G.clip) k = !0;
            else {
              k = H.rect;
              var N = G.rect;
              k = k.y !== N.y || k.x !== N.x || k.height !== N.height || k.width !== N.width;
            }
          k && (e.flags |= 4), G.abs ? G = !H.abs : (H = H.rect, G = G.rect, G = H.height !== G.height || H.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && uy(
          O,
          zt === 0 ? i : i + "_" + zt,
          c
        ), C && (e.flags & 4) !== 0 || (zn === null && (zn = []), zn.push(
          O,
          zt === 0 ? o : o + "_" + zt,
          t.memoizedProps
        )), zt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : wf(
        e,
        t.child,
        i,
        o,
        c,
        s,
        g
      ) && (C = !0));
      t = t.sibling;
    }
    return C;
  }
  function dh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, o = e.stateNode, c = ai(i, o), s = ui(i.default, i.update), g;
        g = e.memoizedState, e.memoizedState = null, o = e;
        var C = e.child;
        zt = 0, c = wf(
          o,
          C,
          c,
          c,
          s,
          g,
          !1
        ), (e.flags & 4) !== 0 && c && Mo(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && dh(e);
      e = e.sibling;
    }
  }
  var mt = !1, He = !1, Pn = !1, Tf = !1, ph = typeof WeakSet == "function" ? WeakSet : Set, gt = null, Hn = !1, jr = !1, pu = !1, Of = !1;
  function x_(e, t, i) {
    if (e = e.containerInfo, Wf = Vo, e = hg(e), ps(e)) {
      if ("selectionStart" in e)
        var o = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          o = (o = e.ownerDocument) && o.defaultView || window;
          var c = o.getSelection && o.getSelection();
          if (c && c.rangeCount !== 0) {
            o = c.anchorNode;
            var s = c.anchorOffset, g = c.focusNode;
            c = c.focusOffset;
            try {
              o.nodeType, g.nodeType;
            } catch {
              o = null;
              break e;
            }
            var C = 0, O = -1, H = -1, G = 0, k = 0, N = e, I = null;
            t: for (; ; ) {
              for (var ee; N !== o || s !== 0 && N.nodeType !== 3 || (O = C + s), N !== g || c !== 0 && N.nodeType !== 3 || (H = C + c), N.nodeType === 3 && (C += N.nodeValue.length), (ee = N.firstChild) !== null; )
                I = N, N = ee;
              for (; ; ) {
                if (N === e) break t;
                if (I === o && ++G === s && (O = C), I === g && ++k === c && (H = C), (ee = N.nextSibling) !== null) break;
                N = I, I = N.parentNode;
              }
              N = ee;
            }
            o = O === -1 || H === -1 ? null : { start: O, end: H };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (ed = { focusedElem: e, selectionRange: o }, Vo = !1, i = (i & 335544064) === i, gt = t, t = i ? 9270 : 1024; gt !== null; ) {
      if (e = gt, i && (o = e.deletions, o !== null))
        for (s = 0; s < o.length; s++)
          i && Rf(o[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && ah(e), mu(i);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && i && Rf(o), mu(i);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            i && ah(e), mu(i);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, gt = o) : (i && sh(e), mu(i));
      }
    }
    Yt = null;
  }
  function mu(e) {
    for (; gt !== null; ) {
      var t = gt, i = e, o = t.alternate, c = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((c & 1024) !== 0 && o !== null) {
            i = void 0, c = o.memoizedProps, o = o.memoizedState;
            var s = t.stateNode;
            try {
              var g = Hl(
                t.type,
                c
              );
              i = s.getSnapshotBeforeUpdate(
                g,
                o
              ), s.__reactInternalSnapshotBeforeUpdate = i;
            } catch (C) {
              Le(t, t.return, C);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, i = o.nodeType, i === 9)
              ad(o);
            else if (i === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ad(o);
                  break;
                default:
                  o.textContent = "";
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
          i && o !== null && (i = ai(
            o.memoizedProps,
            o.stateNode
          ), c = t.memoizedProps, c = ui(c.default, c.update), c !== "none" && Co(
            o,
            i,
            c,
            o.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((c & 1024) !== 0) throw Error(a(163));
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, gt = o;
        break;
      }
      gt = t.return;
    }
  }
  function mh(e, t, i) {
    var o = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Un(e, i), o & 4 && Nr(5, i);
        break;
      case 1:
        if (Un(e, i), o & 4)
          if (e = i.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              Le(i, i.return, g);
            }
          else {
            var c = Hl(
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
            } catch (g) {
              Le(
                i,
                i.return,
                g
              );
            }
          }
        o & 64 && nh(i), o & 512 && Nn(i, i.return);
        break;
      case 3:
        if (Un(e, i), o & 64 && (e = i.updateQueue, e !== null)) {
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
            Fg(e, t);
          } catch (g) {
            Le(i, i.return, g);
          }
        }
        break;
      case 27:
        t === null && o & 4 && rh(i);
      case 26:
      case 5:
        Un(e, i), t === null && o & 4 && yf(i), o & 512 && Nn(i, i.return);
        break;
      case 12:
        Un(e, i);
        break;
      case 31:
        Un(e, i), o & 4 && yh(e, i);
        break;
      case 13:
        Un(e, i), o & 4 && Sh(e, i), o & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = N_.bind(
          null,
          i
        ), pR(e, i))));
        break;
      case 22:
        if (o = i.memoizedState !== null || mt, !o) {
          var s = t !== null && t.memoizedState !== null || He;
          t = mt, c = He, mt = o, (He = s) && !c ? (o = 2, (i.subtreeFlags & 8772) !== 0 && (o |= 1), bn(
            e,
            i,
            o
          )) : Un(e, i), mt = t, He = c;
        }
        break;
      case 30:
        Un(e, i), o & 512 && Nn(i, i.return);
        break;
      case 7:
        o & 512 && Nn(i, i.return);
      default:
        Un(e, i);
    }
  }
  function Df(e, t) {
    for (e = e.child; e !== null; )
      gh(e, t), e = e.sibling;
  }
  function gh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var i = e.stateNode;
          if (t) {
            var o = i.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var c = e.stateNode, s = e.memoizedProps.style, g = s != null && s.hasOwnProperty("display") ? s.display : null;
            c.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
          }
        } catch (O) {
          Le(e, e.return, O);
        }
        Mf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (O) {
          Le(e, e.return, O);
        }
        break;
      case 18:
        try {
          var C = e.stateNode;
          t ? ay(C, !0) : ay(e.stateNode, !1);
        } catch (O) {
          Le(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Df(e, t);
        break;
      default:
        Df(e, t);
    }
  }
  function Mf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, o = t;
          switch (i.tag) {
            case 4:
              gh(i, o);
              break e;
            case 22:
              i.memoizedState === null && Mf(i, o);
              break e;
            default:
              Mf(i, o);
          }
        }
        e = e.sibling;
      }
  }
  function vh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, vh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Sa(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ye = null, jt = !1;
  function Sn(e, t, i) {
    for (i = i.child; i !== null; )
      hh(e, t, i), i = i.sibling;
  }
  function hh(e, t, i) {
    if (It && typeof It.onCommitFiberUnmount == "function")
      try {
        It.onCommitFiberUnmount(ir, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        He || xt(i, t), Sn(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !He && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        He || xt(i, t), zr(i);
        var o = Ye, c = jt;
        nl(i.type) && (Ye = i.stateNode, jt = !1), Sn(
          e,
          t,
          i
        ), by(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), Ye = o, jt = c;
        break;
      case 5:
        He || xt(i, t), zr(i);
      case 6:
        if (i.tag === 6 && zr(i), o = Ye, c = jt, Ye = null, Sn(
          e,
          t,
          i
        ), Ye = o, jt = c, Ye !== null)
          if (jt)
            try {
              (Ye.nodeType === 9 ? Ye.body : Ye.nodeName === "HTML" ? Ye.ownerDocument.body : Ye).removeChild(i.stateNode), je = !0;
            } catch (s) {
              Le(
                i,
                t,
                s
              );
            }
          else
            try {
              Ye.removeChild(i.stateNode), je = !0;
            } catch (s) {
              Le(
                i,
                t,
                s
              );
            }
        break;
      case 18:
        Ye !== null && (jt ? (e = Ye, ry(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), Bo(e)) : ry(Ye, i.stateNode));
        break;
      case 4:
        o = Ye, c = jt, Ye = i.stateNode.containerInfo, jt = !0, Sn(
          e,
          t,
          i
        ), Ye = o, jt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xi(2, i, t), He || Xi(4, i, t), Sn(
          e,
          t,
          i
        );
        break;
      case 1:
        He || (xt(i, t), o = i.stateNode, typeof o.componentWillUnmount == "function" && ih(
          i,
          t,
          o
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
        He = (o = He) || i.memoizedState !== null, Sn(
          e,
          t,
          i
        ), He = o;
        break;
      case 30:
        xt(i, t), Sn(
          e,
          t,
          i
        );
        break;
      case 7:
        He || xt(i, t), Sn(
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
  function yh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Bo(e);
      } catch (i) {
        Le(t, t.return, i);
      }
    }
  }
  function Sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Bo(e);
      } catch (i) {
        Le(t, t.return, i);
      }
  }
  function b_(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new ph()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ph()), t;
      default:
        throw Error(a(435, e.tag));
    }
  }
  function gu(e, t) {
    var i = b_(e);
    t.forEach(function(o) {
      if (!i.has(o)) {
        i.add(o);
        var c = z_.bind(null, e, o);
        o.then(c, c);
      }
    });
  }
  function Ot(e, t, i) {
    var o = t.deletions;
    if (o !== null)
      for (var c = 0; c < o.length; c++) {
        var s = o[c], g = e, C = t, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (nl(O.type)) {
                Ye = O.stateNode, jt = !1;
                break e;
              }
              break;
            case 5:
              Ye = O.stateNode, jt = !1;
              break e;
            case 3:
            case 4:
              Ye = O.stateNode.containerInfo, jt = !0;
              break e;
          }
          O = O.return;
        }
        if (Ye === null) throw Error(a(160));
        hh(g, C, s), Ye = null, jt = !1, g = s.alternate, g !== null && (g.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        xh(t, e, i), t = t.sibling;
  }
  var xn = null;
  function xh(e, t, i) {
    var o = e.alternate, c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (c & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var s = 0; s < o.length; s++) {
            var g = o[s];
            g.ref.impl = g.nextImpl;
          }
        Ot(t, e, i), Dt(e), c & 4 && (Xi(3, e, e.return), Nr(3, e), Xi(5, e, e.return));
        break;
      case 1:
        Ot(t, e, i), Dt(e), c & 512 && (He || o === null || xt(o, o.return)), c & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (s = xn, Ot(t, e, i), Dt(e), c & 512 && (He || o === null || xt(o, o.return)), c & 4)
          if (c = o !== null ? o.memoizedState : null, i = e.memoizedState, o === null)
            if (i === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = iy(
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
                        o = c.getElementsByTagName("title")[0], (!o || o[rr] || o[vt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = c.createElement(t), c.head.insertBefore(
                          o,
                          c.querySelector("head > title")
                        )), bt(o, t, i), o[vt] = e, dt(o), t = o;
                        break e;
                      case "link":
                        if (s = Ty(
                          "link",
                          "href",
                          c
                        ).get(t + (i.href || ""))) {
                          for (g = 0; g < s.length; g++)
                            if (o = s[g], o.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && o.getAttribute("rel") === (i.rel == null ? null : i.rel) && o.getAttribute("title") === (i.title == null ? null : i.title) && o.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              s.splice(g, 1);
                              break t;
                            }
                        }
                        o = c.createElement(t), bt(o, t, i), c.head.appendChild(o);
                        break;
                      case "meta":
                        if (s = Ty(
                          "meta",
                          "content",
                          c
                        ).get(t + (i.content || ""))) {
                          for (g = 0; g < s.length; g++)
                            if (o = s[g], o.getAttribute("content") === (i.content == null ? null : "" + i.content) && o.getAttribute("name") === (i.name == null ? null : i.name) && o.getAttribute("property") === (i.property == null ? null : i.property) && o.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && o.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              s.splice(g, 1);
                              break t;
                            }
                        }
                        o = c.createElement(t), bt(o, t, i), c.head.appendChild(o);
                        break;
                      default:
                        throw Error(a(468, t));
                    }
                    o[vt] = e, dt(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                mt || md(s, e.type, e.stateNode);
            else
              e.stateNode = wy(
                s,
                i,
                e.memoizedProps
              );
          else
            c !== i ? (c === null ? (t = o.stateNode, t === null || He || t.parentNode.removeChild(t)) : c.count--, i === null ? mt || md(s, e.type, e.stateNode) : wy(s, i, e.memoizedProps)) : i === null && e.stateNode !== null && Sf(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, i), Dt(e), c & 512 && (He || o === null || xt(o, o.return)), o !== null && c & 4 && Sf(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (s = Pn, Pn = !1, Ot(t, e, i), Pn = s, Dt(e), c & 512 && (He || o === null || xt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            io(t, ""), je = !0;
          } catch (G) {
            Le(e, e.return, G);
          }
        }
        c & 4 && e.stateNode != null && (t = e.memoizedProps, Sf(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), c & 1024 && (Tf = !0);
        break;
      case 6:
        if (Ot(t, e, i), Dt(e), c & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, je = !0;
          } catch (G) {
            Le(e, e.return, G);
          }
        }
        break;
      case 3:
        if (je = !1, Mu = null, s = xn, xn = Gr(t.containerInfo), Ot(t, e, i), xn = s, Dt(e), c & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Bo(t.containerInfo);
          } catch (G) {
            Le(e, e.return, G);
          }
        Tf && (Tf = !1, bh(e)), je = !1;
        break;
      case 4:
        c = Pn, Pn = mt, o = Bm(), s = xn, xn = Gr(
          e.stateNode.containerInfo
        ), Ot(t, e, i), Dt(e), xn = s, je && jr && (pu = !0), je = o, Pn = c;
        break;
      case 12:
        Ot(t, e, i), Dt(e);
        break;
      case 31:
        Ot(t, e, i), Dt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, gu(e, t)));
        break;
      case 13:
        Ot(t, e, i), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (yu = Bt()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, gu(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, g = o !== null && o.memoizedState !== null;
        var C = mt, O = He, H = Pn;
        mt = C || s, Pn = H || s, He = O || g, Ot(t, e, i), He = O, Pn = H, mt = C, Dt(e), c & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || o === null || g || mt || He || (t = g || He, i = mt, o = He, mt = s || mt, He = t, Zi(e, 2), mt = i, He = o), !s && Pn || Df(e, s)), c & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, gu(e, i))));
        break;
      case 19:
        Ot(t, e, i), Dt(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, gu(e, t)));
        break;
      case 30:
        c & 512 && (He || o === null || xt(o, o.return)), c = Bm(), s = jr, g = (i & 335544064) === i, C = e.memoizedProps, jr = g && ui(
          C.default,
          C.update
        ) !== "none", Ot(t, e, i), Dt(e), g && o !== null && je && (e.flags |= 4), jr = s, je = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (He || o === null || xt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        Ot(t, e, i), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var i, o = e.return; o !== null; ) {
          if (oh(o)) {
            i = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var c = e.return; c !== null; ) {
          if (hf(c)) {
            var s = c.stateNode;
            o === null ? o = [s] : o.push(s);
          }
          if (vf(c)) break;
          c = c.return;
        }
        var g = o;
        if (i == null) throw Error(a(160));
        switch (i.tag) {
          case 27:
            var C = i.stateNode, O = xf(e);
            cu(
              e,
              O,
              C,
              g
            );
            break;
          case 5:
            var H = i.stateNode;
            i.flags & 32 && (io(H, ""), i.flags &= -33);
            var G = xf(e);
            cu(
              e,
              G,
              H,
              g
            );
            break;
          case 3:
          case 4:
            var k = i.stateNode.containerInfo, N = xf(e);
            bf(
              e,
              N,
              k,
              g
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (I) {
        Le(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function bh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        bh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Vo = !0, t.reset(), Vo = !1), e = e.sibling;
      }
  }
  function _o(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ch(t, e), t = t.sibling;
    else dh(t);
  }
  function Ch(e, t) {
    var i = e.alternate;
    if (i === null) Cf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Of = Hn = !1, uh(), _o(t, e), !Hn && !pu) {
            if (e = zn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                i = e[o];
                var c = e[o + 1];
                cy(i, e[o + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), Of = !0;
          }
          zn = null;
          break;
        case 5:
          _o(t, e);
          break;
        case 4:
          o = Hn, Hn = !1, _o(t, e), Hn && (pu = !0), Hn = o;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? Cf(e, !1) : _o(t, e));
          break;
        case 30:
          o = Hn, c = uh(), Hn = !1, _o(t, e), Hn && (e.flags |= 4);
          var s = e.memoizedProps, g = e.stateNode;
          t = ai(s, g), g = ai(i.memoizedProps, g);
          var C = ui(s.default, s.update);
          C === "none" ? t = !1 : (s = i.memoizedState, i.memoizedState = null, i = e.child, zt = 0, t = wf(
            e,
            i,
            t,
            g,
            C,
            s,
            !0
          ), zt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Mo(
            e,
            e.memoizedProps.onUpdate
          ), zn = c) : c !== null && (c.push.apply(c, zn), zn = c), Hn = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          _o(t, e);
      }
  }
  function Un(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        mh(e, t.alternate, t), t = t.sibling;
  }
  function Zi(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, o = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Xi(4, i, i.return), Zi(
            i,
            o
          );
          break;
        case 1:
          xt(i, i.return);
          var c = i.stateNode;
          typeof c.componentWillUnmount == "function" && ih(
            i,
            i.return,
            c
          ), Zi(
            i,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && by(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          xt(i, i.return), i.tag !== 5 && i.tag !== 27 || zr(i), Zi(
            i,
            o
          );
          break;
        case 6:
          zr(i);
          break;
        case 26:
          xt(i, i.return), c = i.stateNode, i.memoizedState !== null || c === null || He || c.parentNode.removeChild(c), Zi(
            i,
            o
          );
          break;
        case 22:
          i.memoizedState === null && Zi(
            i,
            o
          );
          break;
        case 30:
          xt(i, i.return), Zi(
            i,
            o
          );
          break;
        case 7:
          xt(i, i.return);
        default:
          Zi(
            i,
            o
          );
      }
      e = e.sibling;
    }
  }
  function bn(e, t, i) {
    for (i = (t.subtreeFlags & 8772) !== 0 ? i : i & -2, t = t.child; t !== null; ) {
      var o = t.alternate, c = e, s = t, g = s.flags, C = (i & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          bn(
            c,
            s,
            i
          ), Nr(4, s);
          break;
        case 1:
          if (bn(
            c,
            s,
            i
          ), o = s, c = o.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (G) {
              Le(o, o.return, G);
            }
          if (o = s, c = o.updateQueue, c !== null) {
            var O = o.stateNode;
            try {
              var H = c.shared.hiddenCallbacks;
              if (H !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < H.length; c++)
                  qg(H[c], O);
            } catch (G) {
              Le(o, o.return, G);
            }
          }
          C && g & 64 && nh(s), Nn(s, s.return);
          break;
        case 27:
          (i & 2) !== 0 && rh(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || lh(s), bn(
            c,
            s,
            i
          ), C && o === null && g & 4 && yf(s), Nn(s, s.return);
          break;
        case 6:
          lh(s);
          break;
        case 26:
          O = s.stateNode, s.memoizedState !== null || O === null || mt || md(
            Gr(O.ownerDocument),
            s.type,
            O
          ), bn(
            c,
            s,
            i
          ), C && o === null && g & 4 && yf(s), Nn(s, s.return);
          break;
        case 12:
          bn(
            c,
            s,
            i
          );
          break;
        case 31:
          bn(
            c,
            s,
            i
          ), C && g & 4 && yh(c, s);
          break;
        case 13:
          bn(
            c,
            s,
            i
          ), C && g & 4 && Sh(c, s);
          break;
        case 22:
          s.memoizedState === null && bn(
            c,
            s,
            i
          ), Nn(s, s.return);
          break;
        case 30:
          bn(
            c,
            s,
            i
          ), Nn(s, s.return);
          break;
        case 7:
          Nn(s, s.return);
        default:
          bn(
            c,
            s,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Af(e, t) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && Sr(i));
  }
  function Nf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Sr(e));
  }
  function cn(e, t, i, o) {
    var c = (i & 335544064) === i;
    if (t.subtreeFlags & (c ? 10262 : 10256))
      for (t = t.child; t !== null; )
        _h(
          e,
          t,
          i,
          o
        ), t = t.sibling;
    else c && fh(t);
  }
  function _h(e, t, i, o) {
    var c = (i & 335544064) === i;
    c && t.alternate === null && t.return !== null && t.return.alternate !== null && du(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        cn(
          e,
          t,
          i,
          o
        ), s & 2048 && Nr(9, t);
        break;
      case 1:
        cn(
          e,
          t,
          i,
          o
        );
        break;
      case 3:
        cn(
          e,
          t,
          i,
          o
        ), c && Of && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Sr(s)));
        break;
      case 12:
        if (s & 2048) {
          cn(
            e,
            t,
            i,
            o
          ), s = t.stateNode;
          try {
            var g = t.memoizedProps, C = g.id, O = g.onPostCommit;
            typeof O == "function" && O(
              C,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Le(t, t.return, H);
          }
        } else
          cn(
            e,
            t,
            i,
            o
          );
        break;
      case 31:
        cn(
          e,
          t,
          i,
          o
        );
        break;
      case 13:
        cn(
          e,
          t,
          i,
          o
        );
        break;
      case 23:
        break;
      case 22:
        g = t.stateNode, C = t.alternate, t.memoizedState !== null ? (c && C !== null && C.memoizedState === null && du(C), g._visibility & 2 ? cn(
          e,
          t,
          i,
          o
        ) : Pr(
          e,
          t
        )) : (c && C !== null && C.memoizedState !== null && du(t), g._visibility & 2 ? cn(
          e,
          t,
          i,
          o
        ) : (g._visibility |= 2, Ro(
          e,
          t,
          i,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Af(C, t);
        break;
      case 24:
        cn(
          e,
          t,
          i,
          o
        ), s & 2048 && Nf(t.alternate, t);
        break;
      case 30:
        c && (s = t.alternate, s !== null && (jn(s.child, !0), jn(t.child, !0))), cn(
          e,
          t,
          i,
          o
        );
        break;
      default:
        cn(
          e,
          t,
          i,
          o
        );
    }
  }
  function Ro(e, t, i, o, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, g = t, C = i, O = o, H = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Ro(
            s,
            g,
            C,
            O,
            c
          ), Nr(8, g);
          break;
        case 23:
          break;
        case 22:
          var G = g.stateNode;
          g.memoizedState !== null ? G._visibility & 2 ? Ro(
            s,
            g,
            C,
            O,
            c
          ) : Pr(
            s,
            g
          ) : (G._visibility |= 2, Ro(
            s,
            g,
            C,
            O,
            c
          )), c && H & 2048 && Af(
            g.alternate,
            g
          );
          break;
        case 24:
          Ro(
            s,
            g,
            C,
            O,
            c
          ), c && H & 2048 && Nf(g.alternate, g);
          break;
        default:
          Ro(
            s,
            g,
            C,
            O,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Pr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var i = e, o = t, c = o.flags;
        switch (o.tag) {
          case 22:
            Pr(i, o), c & 2048 && Af(
              o.alternate,
              o
            );
            break;
          case 24:
            Pr(i, o), c & 2048 && Nf(o.alternate, o);
            break;
          default:
            Pr(i, o);
        }
        t = t.sibling;
      }
  }
  var Ul = 8192;
  function Ll(e, t, i) {
    if (e.subtreeFlags & Ul)
      for (e = e.child; e !== null; )
        Rh(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function Rh(e, t, i) {
    switch (e.tag) {
      case 26:
        Ll(
          e,
          t,
          i
        ), e.flags & Ul && (e.memoizedState !== null ? TR(
          i,
          xn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Ay(i, e)));
        break;
      case 5:
        Ll(
          e,
          t,
          i
        ), e.flags & Ul && (e = e.stateNode, (t & 335544128) === t && Ay(i, e));
        break;
      case 3:
      case 4:
        var o = xn;
        xn = Gr(e.stateNode.containerInfo), Ll(
          e,
          t,
          i
        ), xn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Ul, Ul = 16777216, Ll(
          e,
          t,
          i
        ), Ul = o) : Ll(
          e,
          t,
          i
        ));
        break;
      case 30:
        if ((e.flags & Ul) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var c = e.stateNode;
          c.paired = null, Yt === null && (Yt = /* @__PURE__ */ new Map()), Yt.set(o, c);
        }
        Ll(
          e,
          t,
          i
        );
        break;
      default:
        Ll(
          e,
          t,
          i
        );
    }
  }
  function Eh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Hr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          gt = o, Th(
            o,
            e
          );
        }
      Eh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        wh(e), e = e.sibling;
  }
  function wh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Hr(e), e.flags & 2048 && Xi(9, e, e.return);
        break;
      case 3:
        Hr(e);
        break;
      case 12:
        Hr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, vu(e)) : Hr(e);
        break;
      default:
        Hr(e);
    }
  }
  function vu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          gt = o, Th(
            o,
            e
          );
        }
      Eh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Xi(8, t, t.return), vu(t);
          break;
        case 22:
          i = t.stateNode, i._visibility & 2 && (i._visibility &= -3, vu(t));
          break;
        default:
          vu(t);
      }
      e = e.sibling;
    }
  }
  function Th(e, t) {
    for (; gt !== null; ) {
      var i = gt;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Xi(8, i, t);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var o = i.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Sr(i.memoizedState.cache);
      }
      if (o = i.child, o !== null) o.return = i, gt = o;
      else
        e: for (i = e; gt !== null; ) {
          o = gt;
          var c = o.sibling, s = o.return;
          if (vh(o), o === i) {
            gt = null;
            break e;
          }
          if (c !== null) {
            c.return = s, gt = c;
            break e;
          }
          gt = s;
        }
    }
  }
  var C_ = {
    getCacheForType: function(e) {
      var t = ht(tt), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return ht(tt).controller.signal;
    }
  }, __ = typeof WeakMap == "function" ? WeakMap : Map, Pe = 0, Ie = null, we = null, De = 0, Ue = 0, Kt = null, Qi = !1, Eo = !1, zf = !1, hi = 0, Ze = 0, Ji = 0, $l = 0, hu = 0, Xt = 0, wo = 0, Ur = null, Pt = null, jf = !1, yu = 0, Oh = 0, Su = 1 / 0, xu = null, Wi = null, Ke = 0, Cn = null, Vl = null, Ln = 0, Pf = 0, Hf = null, Dh = null, To = null, Oo = null, Do = null, Lr = 0, bu = null;
  function Zt() {
    return (Pe & 2) !== 0 && De !== 0 ? De & -De : W.T !== null ? kf() : Nm();
  }
  function Mh() {
    if (Xt === 0)
      if ((De & 536870912) === 0 || Re) {
        var e = ga;
        ga <<= 1, (ga & 3932160) === 0 && (ga = 262144), Xt = e;
      } else Xt = 536870912;
    return e = yt.current, e !== null && (e.flags |= 32), Xt;
  }
  function Mo(e, t) {
    if (t != null) {
      var i = e.stateNode, o = i.ref;
      o === null && (o = i.ref = sy(
        ai(e.memoizedProps, i)
      )), Oo === null && (Oo = []), Oo.push(t.bind(null, o));
    }
  }
  function Ht(e, t, i) {
    (e === Ie && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Ao(e, 0), el(
      e,
      De,
      Xt,
      !1
    )), or(e, i), ((Pe & 2) === 0 || e !== Ie) && (e === Ie && ((Pe & 2) === 0 && ($l |= i), Ze === 4 && el(
      e,
      De,
      Xt,
      !1
    )), $n(e));
  }
  function Ah(e, t, i) {
    if ((Pe & 6) !== 0) throw Error(a(327));
    var o = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || lr(e, t), c = o ? w_(e, t) : Lf(e, t, !0), s = o;
    do {
      if (c === 0) {
        Eo && !o && el(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, s && !R_(i)) {
          c = Lf(e, t, !1), s = !1;
          continue;
        }
        if (c === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var g = 0;
          else
            g = e.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
          if (g !== 0) {
            t = g;
            e: {
              var C = e;
              c = Ur;
              var O = C.current.memoizedState.isDehydrated;
              if (O && (Ao(C, g).flags |= 256), g = Lf(
                C,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (zf && !O) {
                  C.errorRecoveryDisabledLanes |= s, $l |= s, c = 4;
                  break e;
                }
                s = Pt, Pt = c, s !== null && (Pt === null ? Pt = s : Pt.push.apply(
                  Pt,
                  s
                ));
              }
              c = g;
            }
            if (s = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Ao(e, 0), el(e, t, 0, !0);
          break;
        }
        e: {
          switch (o = e, s = c, s) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              el(
                o,
                t,
                Xt,
                !Qi
              );
              break e;
            case 2:
              Pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (c = yu + 300 - Bt(), 10 < c)) {
            if (el(
              o,
              t,
              Xt,
              !Qi
            ), ha(o, 0, !0) !== 0) break e;
            Ln = t, o.timeoutHandle = id(
              Nh.bind(
                null,
                o,
                i,
                Pt,
                xu,
                jf,
                t,
                Xt,
                $l,
                wo,
                Qi,
                s,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          Nh(
            o,
            i,
            Pt,
            xu,
            jf,
            t,
            Xt,
            $l,
            wo,
            Qi,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    $n(e);
  }
  function Nh(e, t, i, o, c, s, g, C, O, H, G, k, N, I) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, ce = (s & 335544064) === s;
    if (k = null, (ce || ee & 8192 || (ee & 16785408) === 16785408) && (k = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Dn
    }, Yt = null, Rh(
      t,
      s,
      k
    ), ce && (ee = k, ce = e.containerInfo, ce = (ce.nodeType === 9 ? ce : ce.ownerDocument).__reactViewTransition, ce != null && (ee.count++, ee.waitingForViewTransition = !0, ee = kr.bind(ee), ce.finished.then(ee, ee))), ee = (s & 62914560) === s ? yu - Bt() : (s & 4194048) === s ? Oh - Bt() : 0, ee = OR(
      k,
      ee
    ), ee !== null)) {
      Ln = s, e.cancelPendingCommit = ee(
        Vh.bind(
          null,
          e,
          t,
          s,
          i,
          o,
          c,
          g,
          C,
          O,
          H,
          G,
          k,
          null,
          N,
          I
        )
      ), el(e, s, g, !H);
      return;
    }
    Vh(
      e,
      t,
      s,
      i,
      o,
      c,
      g,
      C,
      O,
      H,
      G,
      k
    );
  }
  function R_(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var o = 0; o < i.length; o++) {
          var c = i[o], s = c.getSnapshot;
          c = c.value;
          try {
            if (!Ft(s(), c)) return !1;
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
  function el(e, t, i, o) {
    t = Tm(e, t), t &= ~hu, t &= ~$l, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var s = 31 - Gt(c), g = 1 << s;
      o[s] = -1, c &= ~g;
    }
    i !== 0 && Dm(e, i, t);
  }
  function Cu() {
    return (Pe & 6) === 0 ? ($r(0), !1) : !0;
  }
  function Uf() {
    if (we !== null) {
      if (Ue === 0)
        var e = we.return;
      else
        e = we, fi = Tl = null, qs(e), ho = null, Cr = 0, e = we;
      for (; e !== null; )
        th(e.alternate, e), e = e.return;
      we = null;
    }
  }
  function Ao(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, K_(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), Ln = 0, Uf(), Ie = e, we = i = ci(e.current, null), De = t, Ue = 0, Kt = null, Qi = !1, Eo = lr(e, t), zf = !1, wo = Xt = hu = $l = Ji = Ze = 0, Pt = Ur = null, jf = !1, hi = Tm(e, t), Ma(), i;
  }
  function zh(e, t) {
    Ce = null, W.H = tu, t === vo || t === Ba ? (t = Vg(), Ue = 3) : t === As ? (t = Vg(), Ue = 4) : Ue = t === rf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, we === null && (Ze = 1, nu(
      e,
      on(t, e.current)
    ));
  }
  function jh() {
    var e = yt.current;
    return e === null ? !0 : (De & 4194048) === De ? Rt === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === Rt : !1;
  }
  function Ph() {
    var e = W.H;
    return W.H = tu, e === null ? tu : e;
  }
  function Hh() {
    var e = W.A;
    return W.A = C_, e;
  }
  function _u() {
    Ze = 4, Qi || (De & 4194048) !== De && yt.current !== null || (Eo = !0), (Ji & 134217727) === 0 && ($l & 134217727) === 0 || Ie === null || el(
      Ie,
      De,
      Xt,
      !1
    );
  }
  function Lf(e, t, i) {
    var o = Pe;
    Pe |= 2;
    var c = Ph(), s = Hh();
    (Ie !== e || De !== t) && (xu = null, Ao(e, t)), t = !1;
    var g = Ze;
    e: do
      try {
        if (Ue !== 0 && we !== null) {
          var C = we, O = Kt;
          switch (Ue) {
            case 8:
              Uf(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var H = Ue;
              if (Ue = 0, Kt = null, No(e, C, O, H), i && Eo) {
                g = 0;
                break e;
              }
              break;
            default:
              H = Ue, Ue = 0, Kt = null, No(e, C, O, H);
          }
        }
        E_(), g = Ze;
        break;
      } catch (G) {
        zh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, fi = Tl = null, Pe = o, W.H = c, W.A = s, we === null && (Ie = null, De = 0, Ma()), g;
  }
  function E_() {
    for (; we !== null; ) Uh(we);
  }
  function w_(e, t) {
    var i = Pe;
    Pe |= 2;
    var o = Ph(), c = Hh();
    Ie !== e || De !== t ? (xu = null, Su = Bt() + 500, Ao(e, t)) : Eo = lr(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && we !== null) {
          t = we;
          var s = Kt;
          t: switch (Ue) {
            case 1:
              Ue = 0, Kt = null, No(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Lg(s)) {
                Ue = 0, Kt = null, Lh(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Ie !== e || (Ue = 7), $n(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Lg(s) ? (Ue = 0, Kt = null, Lh(t)) : (Ue = 0, Kt = null, No(e, t, s, 7));
              break;
            case 5:
              var g = null;
              switch (we.tag) {
                case 26:
                  g = we.memoizedState;
                case 5:
                case 27:
                  var C = we;
                  if (g ? Dy(g) : C.stateNode.complete) {
                    Ue = 0, Kt = null;
                    var O = C.sibling;
                    if (O !== null) we = O;
                    else {
                      var H = C.return;
                      H !== null ? (we = H, Ru(H)) : we = null;
                    }
                    break t;
                  }
              }
              Ue = 0, Kt = null, No(e, t, s, 5);
              break;
            case 6:
              Ue = 0, Kt = null, No(e, t, s, 6);
              break;
            case 8:
              Uf(), Ze = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        T_();
        break;
      } catch (G) {
        zh(e, G);
      }
    while (!0);
    return fi = Tl = null, W.H = o, W.A = c, Pe = i, we !== null ? 0 : (Ie = null, De = 0, Ma(), Ze);
  }
  function T_() {
    for (; we !== null && !qC(); )
      Uh(we);
  }
  function Uh(e) {
    var t = Wv(e.alternate, e, hi);
    e.memoizedProps = e.pendingProps, t === null ? Ru(e) : we = t;
  }
  function Lh(e) {
    var t = e, i = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = kv(
          i,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = kv(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        qs(t);
        var o = t;
        o === pt && (Re ? (Ha(o), o.tag === 5 && o.stateNode != null && (qe = o.stateNode)) : (Ha(o), Re = !0));
      default:
        th(i, t), t = we = Tg(t, hi), t = Wv(i, t, hi);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ru(e) : we = t;
  }
  function No(e, t, i, o) {
    fi = Tl = null, qs(t), ho = null, Cr = 0;
    var c = t.return;
    try {
      if (m_(
        e,
        c,
        t,
        i,
        De
      )) {
        Ze = 1, nu(
          e,
          on(i, e.current)
        ), we = null;
        return;
      }
    } catch (s) {
      if (c !== null) throw we = c, s;
      Ze = 1, nu(
        e,
        on(i, e.current)
      ), we = null;
      return;
    }
    t.flags & 32768 ? (Re || o === 1 ? e = !0 : Eo || (De & 536870912) !== 0 ? e = !1 : (Qi = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = yt.current, o !== null && o.tag === 13 && (o.flags |= 16384))), $h(t, e)) : Ru(t);
  }
  function Ru(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        $h(
          t,
          Qi
        );
        return;
      }
      e = t.return;
      var i = y_(
        t.alternate,
        t,
        hi
      );
      if (i !== null) {
        we = i;
        return;
      }
      if (t = t.sibling, t !== null) {
        we = t;
        return;
      }
      we = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function $h(e, t) {
    do {
      var i = S_(e.alternate, e);
      if (i !== null) {
        i.flags &= 32767, we = i;
        return;
      }
      if (i = e.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !t && (e = e.sibling, e !== null)) {
        we = e;
        return;
      }
      we = e = i;
    } while (e !== null);
    Ze = 6, we = null;
  }
  function Vh(e, t, i, o, c, s, g, C, O, H, G, k) {
    e.cancelPendingCommit = null;
    do
      Eu();
    while (Ke !== 0);
    if ((Pe & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === Ie && (we = Ie = null, De = 0), Vl = t, Cn = e, Ln = i, Hf = c, Dh = o, O_(
        e,
        t,
        i,
        g,
        C,
        O,
        k
      );
    }
  }
  function O_(e, t, i, o, c, s, g) {
    var C = t.lanes | t.childLanes;
    if (Pf = C, C |= ys, e1(
      e,
      i,
      C,
      o,
      c,
      s
    ), Oo = null, (i & 335544064) === i ? (Do = n_(e), o = 10262) : (Do = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, j_(pa, function() {
      return If(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), su = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = W.T, W.T = null, c = re.p, re.p = 2, s = Pe, Pe |= 4;
      try {
        x_(e, t, i);
      } finally {
        Pe = s, re.p = c, W.T = o;
      }
    }
    Ke = 1, su ? To = eR(
      g,
      e.containerInfo,
      Do,
      $f,
      Vf,
      M_,
      Bf,
      If,
      D_
    ) : ($f(), Vf(), Bf());
  }
  function D_(e) {
    if (Ke !== 0) {
      var t = Cn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function M_() {
    Ke === 3 && (Ke = 0, Ch(Vl, Cn), Ke = 4);
  }
  function $f() {
    if (Ke === 1) {
      Ke = 0;
      var e = Cn, t = Vl, i = Ln, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = W.T, W.T = null;
        var c = re.p;
        re.p = 2;
        var s = Pe;
        Pe |= 4;
        try {
          jr = pu = !1, xh(t, e, i), i = ed;
          var g = hg(e.containerInfo), C = i.focusedElem, O = i.selectionRange;
          if (g !== C && C && C.ownerDocument && vg(
            C.ownerDocument.documentElement,
            C
          )) {
            if (O !== null && ps(C)) {
              var H = O.start, G = O.end;
              if (G === void 0 && (G = H), "selectionStart" in C)
                C.selectionStart = H, C.selectionEnd = Math.min(
                  G,
                  C.value.length
                );
              else {
                var k = C.ownerDocument || document, N = k && k.defaultView || window;
                if (N.getSelection) {
                  var I = N.getSelection(), ee = C.textContent.length, ce = Math.min(O.start, ee), _e = O.end === void 0 ? ce : Math.min(O.end, ee);
                  !I.extend && ce > _e && (g = _e, _e = ce, ce = g);
                  var P = gg(
                    C,
                    ce
                  ), D = gg(
                    C,
                    _e
                  );
                  if (P && D && (I.rangeCount !== 1 || I.anchorNode !== P.node || I.anchorOffset !== P.offset || I.focusNode !== D.node || I.focusOffset !== D.offset)) {
                    var V = k.createRange();
                    V.setStart(P.node, P.offset), I.removeAllRanges(), ce > _e ? (I.addRange(V), I.extend(D.node, D.offset)) : (V.setEnd(D.node, D.offset), I.addRange(V));
                  }
                }
              }
            }
            for (k = [], I = C; I = I.parentNode; )
              I.nodeType === 1 && k.push({
                element: I,
                left: I.scrollLeft,
                top: I.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < k.length; C++) {
              var F = k[C];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Vo = !!Wf, ed = Wf = null;
        } finally {
          Pe = s, re.p = c, W.T = o;
        }
      }
      e.current = t, Ke = 2;
    }
  }
  function Vf() {
    if (Ke === 2) {
      Ke = 0;
      var e = Cn, t = Vl, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = W.T, W.T = null;
        var o = re.p;
        re.p = 2;
        var c = Pe;
        Pe |= 4;
        try {
          mh(e, t.alternate, t);
        } finally {
          Pe = c, re.p = o, W.T = i;
        }
      }
      Ke = 3;
    }
  }
  function Bf() {
    if (Ke === 4 || Ke === 3) {
      Ke = 0;
      var e = To;
      To = null, FC();
      var t = Cn, i = Vl, o = Ln, c = Dh, s = (o & 335544064) === o ? 10262 : 10256;
      if ((i.subtreeFlags & s) !== 0 || (i.flags & s) !== 0 ? Ke = 5 : (Ke = 0, Vl = Cn = null, Bh(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (Wi = null), Xc(o), i = i.stateNode, It && typeof It.onCommitFiberRoot == "function")
        try {
          It.onCommitFiberRoot(
            ir,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        i = W.T, s = re.p, re.p = 2, W.T = null;
        try {
          for (var g = t.onRecoverableError, C = 0; C < c.length; C++) {
            var O = c[C];
            g(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          W.T = i, re.p = s;
        }
      }
      if (c = Oo, g = Do, Do = null, c !== null && (Oo = null, g === null && (g = []), e !== null))
        for (O = 0; O < c.length; O++)
          i = (0, c[O])(
            g
          ), i !== void 0 && e.finished.finally(i);
      (Ln & 3) !== 0 && Eu(), $n(t), s = t.pendingLanes, (o & 261930) !== 0 && (s & 42) !== 0 ? t === bu ? Lr++ : (Lr = 0, bu = t) : (Lr = 0, bu = null), $r(0);
    }
  }
  function Bh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Sr(t)));
  }
  function Eu() {
    return To !== null && (To.skipTransition(), To = null), $f(), Vf(), Bf(), If();
  }
  function If() {
    if (Ke !== 5) return !1;
    var e = Cn, t = Pf;
    Pf = 0;
    var i = Xc(Ln), o = W.T, c = re.p;
    try {
      re.p = 32 > i ? 32 : i, W.T = null, i = Hf, Hf = null;
      var s = Cn, g = Ln;
      if (Ke = 0, Vl = Cn = null, Ln = 0, (Pe & 6) !== 0) throw Error(a(331));
      var C = Pe;
      if (Pe |= 4, wh(s.current), _h(
        s,
        s.current,
        g,
        i
      ), Pe = C, $r(0, !1), It && typeof It.onPostCommitFiberRoot == "function")
        try {
          It.onPostCommitFiberRoot(ir, s);
        } catch {
        }
      return !0;
    } finally {
      re.p = c, W.T = o, Bh(e, t);
    }
  }
  function Ih(e, t, i) {
    t = on(i, t), t = of(e.stateNode, t, 2), e = Fi(e, t, 2), e !== null && (or(e, 2), $n(e));
  }
  function Le(e, t, i) {
    if (e.tag === 3)
      Ih(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ih(
            t,
            e,
            i
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Wi === null || !Wi.has(o))) {
            e = on(i, e), i = Lv(2), o = Fi(t, i, 2), o !== null && ($v(
              i,
              o,
              t,
              e
            ), or(o, 2), $n(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function Gf(e, t, i) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new __();
      var c = /* @__PURE__ */ new Set();
      o.set(t, c);
    } else
      c = o.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), o.set(t, c));
    c.has(i) || (zf = !0, c.add(i), e = A_.bind(null, e, t, i), t.then(e, e));
  }
  function A_(e, t, i) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, Ie === e && (De & i) === i && ((Ze === 4 || Ze === 3 && (De & 62914560) === De && 300 > Bt() - yu) && (Pe & 2) === 0 ? Ao(e, 0) : hu |= i, wo === De && (wo = 0)), $n(e);
  }
  function Gh(e, t) {
    t === 0 && (t = Om()), e = Rl(e, t), e !== null && (or(e, t), $n(e));
  }
  function N_(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Gh(e, i);
  }
  function z_(e, t) {
    var i = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var o = e.stateNode, c = e.memoizedState;
        c !== null && (i = c.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      case 22:
        o = e.stateNode._retryCache;
        break;
      default:
        throw Error(a(314));
    }
    o !== null && o.delete(t), Gh(e, i);
  }
  function j_(e, t) {
    return Fc(e, t);
  }
  var zo = null, jo = null, qf = !1, wu = !1, Ff = !1, tl = 0;
  function $n(e) {
    e !== jo && e.next === null && (jo === null ? zo = jo = e : jo = jo.next = e), wu = !0, qf || (qf = !0, H_());
  }
  function $r(e, t) {
    if (!Ff && wu) {
      Ff = !0;
      do
        for (var i = !1, o = zo; o !== null; ) {
          if (e !== 0) {
            var c = o.pendingLanes;
            if (c === 0) var s = 0;
            else {
              var g = o.suspendedLanes, C = o.pingedLanes;
              s = (1 << 31 - Gt(42 | e) + 1) - 1, s &= c & ~(g & ~C), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (i = !0, Yh(o, s));
          } else
            s = De, s = ha(
              o,
              o === Ie ? s : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (s & 3) === 0 || lr(o, s) || (i = !0, Yh(o, s));
          o = o.next;
        }
      while (i);
      Ff = !1;
    }
  }
  function P_() {
    qh();
  }
  function qh() {
    wu = qf = !1;
    var e = 0;
    tl !== 0 && Y_() && (e = tl);
    for (var t = Bt(), i = null, o = zo; o !== null; ) {
      var c = o.next, s = Fh(o, t);
      s === 0 ? (o.next = null, i === null ? zo = c : i.next = c, c === null && (jo = i)) : (i = o, (e !== 0 || (s & 3) !== 0) && (wu = !0)), o = c;
    }
    Ke !== 0 && Ke !== 5 || $r(e), tl !== 0 && (tl = 0);
  }
  function Fh(e, t) {
    for (var i = e.suspendedLanes, o = e.pingedLanes, c = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var g = 31 - Gt(s), C = 1 << g, O = c[g];
      O === -1 ? ((C & i) === 0 || (C & o) !== 0) && (c[g] = WC(C, t)) : O <= t && (e.expiredLanes |= C), s &= ~C;
    }
    if (t = Ie, i = De, i = ha(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, i === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && kc(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || lr(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (o !== null && kc(o), Xc(i)) {
        case 2:
        case 8:
          i = Em;
          break;
        case 32:
          i = pa;
          break;
        case 268435456:
          i = wm;
          break;
        default:
          i = pa;
      }
      return o = kh.bind(null, e), i = Fc(i, o), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return o !== null && o !== null && kc(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function kh(e, t) {
    if (Ke !== 0 && Ke !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (Eu() && e.callbackNode !== i)
      return null;
    var o = De;
    return o = ha(
      e,
      e === Ie ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (Ah(e, o, t), Fh(e, Bt()), e.callbackNode != null && e.callbackNode === i ? kh.bind(null, e) : null);
  }
  function Yh(e, t) {
    if (Eu()) return null;
    Ah(e, t, !0);
  }
  function H_() {
    X_(function() {
      (Pe & 6) !== 0 ? Fc(
        Rm,
        P_
      ) : qh();
    });
  }
  function kf() {
    if (tl === 0) {
      var e = Ml;
      e === 0 && (e = ma, ma <<= 1, (ma & 261888) === 0 && (ma = 256)), tl = e;
    }
    return tl;
  }
  function Kh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ca(e);
  }
  function U_(e, t, i, o, c) {
    if (t === "submit" && i && i.stateNode === c) {
      var s = Kh(
        (c[At] || null).action
      ), g = o.submitter;
      g && (t = (t = g[At] || null) ? Kh(t.formAction) : g.getAttribute("formAction"), t !== null && (s = t, g = null));
      var C = new wa(
        "action",
        "action",
        null,
        o,
        c
      );
      e.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (tl !== 0) {
                  var O = new FormData(c, g);
                  Ws(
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
                typeof s == "function" && (C.preventDefault(), O = new FormData(c, g), Ws(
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
  for (var Yf = 0; Yf < hs.length; Yf++) {
    var Kf = hs[Yf], L_ = Kf.toLowerCase(), $_ = Kf[0].toUpperCase() + Kf.slice(1);
    yn(
      L_,
      "on" + $_
    );
  }
  yn(xg, "onAnimationEnd"), yn(bg, "onAnimationIteration"), yn(Cg, "onAnimationStart"), yn("dblclick", "onDoubleClick"), yn("focusin", "onFocus"), yn("focusout", "onBlur"), yn(K1, "onTransitionRun"), yn(X1, "onTransitionStart"), yn(Z1, "onTransitionCancel"), yn(_g, "onTransitionEnd"), to("onMouseEnter", ["mouseout", "mouseover"]), to("onMouseLeave", ["mouseout", "mouseover"]), to("onPointerEnter", ["pointerout", "pointerover"]), to("onPointerLeave", ["pointerout", "pointerover"]), bl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), bl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), bl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), bl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), bl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), bl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Vr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), V_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vr)
  );
  function Xh(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var o = e[i], c = o.event;
      o = o.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var g = o.length - 1; 0 <= g; g--) {
            var C = o[g], O = C.instance, H = C.currentTarget;
            if (C = C.listener, O !== s && c.isPropagationStopped())
              break e;
            s = C, c.currentTarget = H;
            try {
              s(c);
            } catch (G) {
              Da(G);
            }
            c.currentTarget = null, s = O;
          }
        else
          for (g = 0; g < o.length; g++) {
            if (C = o[g], O = C.instance, H = C.currentTarget, C = C.listener, O !== s && c.isPropagationStopped())
              break e;
            s = C, c.currentTarget = H;
            try {
              s(c);
            } catch (G) {
              Da(G);
            }
            c.currentTarget = null, s = O;
          }
      }
    }
  }
  function Te(e, t) {
    var i = t[jm];
    i === void 0 && (i = t[jm] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    i.has(o) || (Zh(t, e, 2, !1), i.add(o));
  }
  function Xf(e, t, i) {
    var o = 0;
    t && (o |= 4), Zh(
      i,
      e,
      o,
      t
    );
  }
  var Tu = "_reactListening" + Math.random().toString(36).slice(2);
  function Zf(e) {
    if (!e[Tu]) {
      e[Tu] = !0, Um.forEach(function(i) {
        i !== "selectionchange" && (V_.has(i) || Xf(i, !1, e), Xf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Tu] || (t[Tu] = !0, Xf("selectionchange", !1, t));
    }
  }
  function Zh(e, t, i, o) {
    switch ($y(t)) {
      case 2:
        var c = NR;
        break;
      case 8:
        c = zR;
        break;
      default:
        c = vd;
    }
    i = c.bind(
      null,
      t,
      i,
      e
    ), c = void 0, !is || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), o ? c !== void 0 ? e.addEventListener(t, i, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, i, !0) : c !== void 0 ? e.addEventListener(t, i, {
      passive: c
    }) : e.addEventListener(t, i, !1);
  }
  function Qf(e, t, i, o, c) {
    var s = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var g = o.tag;
        if (g === 3 || g === 4) {
          var C = o.stateNode.containerInfo;
          if (C === c) break;
          if (g === 4)
            for (g = o.return; g !== null; ) {
              var O = g.tag;
              if ((O === 3 || O === 4) && g.stateNode.containerInfo === c)
                return;
              g = g.return;
            }
          for (; C !== null; ) {
            if (g = xl(C), g === null) return;
            if (O = g.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              o = s = g;
              continue e;
            }
            C = C.parentNode;
          }
        }
        o = o.return;
      }
    Zm(function() {
      var H = s, G = ts(i), k = [];
      e: {
        var N = Rg.get(e);
        if (N !== void 0) {
          var I = wa, ee = e;
          switch (e) {
            case "keypress":
              if (Ra(i) === 0) break e;
            case "keydown":
            case "keyup":
              I = R1;
              break;
            case "focusin":
              ee = "focus", I = as;
              break;
            case "focusout":
              ee = "blur", I = as;
              break;
            case "beforeblur":
            case "afterblur":
              I = as;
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
              I = Wm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = d1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = D1;
              break;
            case xg:
            case bg:
            case Cg:
              I = g1;
              break;
            case _g:
              I = A1;
              break;
            case "scroll":
            case "scrollend":
              I = s1;
              break;
            case "wheel":
              I = z1;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = h1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = tg;
              break;
            case "submit":
              I = T1;
              break;
            case "toggle":
            case "beforetoggle":
              I = P1;
          }
          var ce = (t & 4) !== 0, _e = !ce && (e === "scroll" || e === "scrollend"), P = ce ? N !== null ? N + "Capture" : null : N;
          ce = [];
          for (var D = H, V; D !== null; ) {
            var F = D;
            if (V = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || V === null || P === null || (F = ur(D, P), F != null && ce.push(
              Br(D, F, V)
            )), _e) break;
            D = D.return;
          }
          0 < ce.length && (N = new I(
            N,
            ee,
            null,
            i,
            G
          ), k.push({ event: N, listeners: ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", I && i !== es && (ee = i.relatedTarget || i.fromElement) && (xl(ee) || ee[Jl]))
            break e;
          (N || I) && (ee = G.window === G ? G : (I = G.ownerDocument) ? I.defaultView || I.parentWindow : window, N ? (I = i.relatedTarget || i.toElement, N = H, I = I ? xl(I) : null, I !== null && (_e = f(I), ce = I.tag, I !== _e || ce !== 5 && ce !== 27 && ce !== 6) && (I = null)) : (N = null, I = H), N !== I && (ce = Wm, F = "onMouseLeave", P = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ce = tg, F = "onPointerLeave", P = "onPointerEnter", D = "pointer"), _e = N == null ? ee : ar(N), V = I == null ? ee : ar(I), ee = new ce(
            F,
            D + "leave",
            N,
            i,
            G
          ), ee.target = _e, ee.relatedTarget = V, F = null, xl(G) === H && (ce = new ce(
            P,
            D + "enter",
            I,
            i,
            G
          ), ce.target = V, ce.relatedTarget = _e, F = ce), _e = F, ce = N && I ? $(
            N,
            I,
            B_
          ) : null, N !== null && Qh(
            k,
            ee,
            N,
            ce,
            !1
          ), I !== null && _e !== null && Qh(
            k,
            _e,
            I,
            ce,
            !0
          )));
        }
        e: {
          if (N = H ? ar(H) : window, I = N.nodeName && N.nodeName.toLowerCase(), I === "select" || I === "input" && N.type === "file")
            var ae = cg;
          else if (ag(N))
            if (sg)
              ae = F1;
            else {
              ae = G1;
              var Me = I1;
            }
          else
            I = N.nodeName, !I || I.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? H && Wc(H.elementType) && (ae = cg) : ae = q1;
          if (ae && (ae = ae(e, H))) {
            ug(
              k,
              ae,
              i,
              G
            );
            break e;
          }
          Me && Me(e, N, H);
        }
        switch (Me = H ? ar(H) : window, e) {
          case "focusin":
            (ag(Me) || Me.contentEditable === "true") && (ao = Me, ms = H, vr = null);
            break;
          case "focusout":
            vr = ms = ao = null;
            break;
          case "mousedown":
            gs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gs = !1, yg(k, i, G);
            break;
          case "selectionchange":
            if (Y1) break;
          case "keydown":
          case "keyup":
            yg(k, i, G);
        }
        var se;
        if (cs)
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
          ro ? og(e, i) && (me = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (me = "onCompositionStart");
        me && (ng && i.locale !== "ko" && (ro || me !== "onCompositionStart" ? me === "onCompositionEnd" && ro && (se = Qm()) : (Hi = G, ls = "value" in Hi ? Hi.value : Hi.textContent, ro = !0)), Me = Ou(H, me), 0 < Me.length && (me = new eg(
          me,
          e,
          null,
          i,
          G
        ), k.push({ event: me, listeners: Me }), se ? me.data = se : (se = rg(i), se !== null && (me.data = se)))), (se = U1 ? L1(e, i) : $1(e, i)) && (me = Ou(H, "onBeforeInput"), 0 < me.length && (Me = new eg(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          G
        ), k.push({
          event: Me,
          listeners: me
        }), Me.data = se)), U_(
          k,
          e,
          H,
          i,
          G
        );
      }
      Xh(k, t);
    });
  }
  function Br(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function Ou(e, t) {
    for (var i = t + "Capture", o = []; e !== null; ) {
      var c = e, s = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || s === null || (c = ur(e, i), c != null && o.unshift(
        Br(e, c, s)
      ), c = ur(e, t), c != null && o.push(
        Br(e, c, s)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function B_(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qh(e, t, i, o, c) {
    for (var s = t._reactName, g = []; i !== null && i !== o; ) {
      var C = i, O = C.alternate, H = C.stateNode;
      if (C = C.tag, O !== null && O === o) break;
      C !== 5 && C !== 26 && C !== 27 || H === null || (O = H, c ? (H = ur(i, s), H != null && g.unshift(
        Br(i, H, O)
      )) : c || (H = ur(i, s), H != null && g.push(
        Br(i, H, O)
      ))), i = i.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var I_ = /\r\n?/g, G_ = /\u0000|\uFFFD/g;
  function Jh(e) {
    return (typeof e == "string" ? e : "" + e).replace(I_, `
`).replace(G_, "");
  }
  function Wh(e, t) {
    return t = Jh(t), Jh(e) === t;
  }
  function $e(e, t, i, o, c, s) {
    switch (i) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || io(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && io(e, "" + o);
        else return;
        break;
      case "className":
        ba(e, "class", o);
        break;
      case "tabIndex":
        ba(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ba(e, i, o);
        break;
      case "style":
        Km(e, o, s);
        return;
      case "data":
        if (t !== "object") {
          ba(e, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (t !== "a" || i !== "href")) {
          e.removeAttribute(i);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(i);
          break;
        }
        o = Ca(o), e.setAttribute(i, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          e.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (i === "formAction" ? (t !== "input" && $e(e, t, "name", c.name, c, null), $e(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), $e(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), $e(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : ($e(e, t, "encType", c.encType, c, null), $e(e, t, "method", c.method, c, null), $e(e, t, "target", c.target, c, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(i);
          break;
        }
        o = Ca(o), e.setAttribute(i, o);
        break;
      case "onClick":
        o != null && (e.onclick = Dn);
        return;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(a(61));
          if (i = o.__html, i != null) {
            if (c.children != null) throw Error(a(60));
            (s != null ? s.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "multiple":
        e.multiple = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "muted":
        e.muted = o && typeof o != "function" && typeof o != "symbol";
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
        if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        i = Ca(o), e.setAttributeNS(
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
        o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, o) : e.removeAttribute(i);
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
        o && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
        break;
      case "capture":
      case "download":
        o === !0 ? e.setAttribute(i, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, o) : e.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? e.setAttribute(i, o) : e.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? e.removeAttribute(i) : e.setAttribute(i, o);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), xa(e, "popover", o);
        break;
      case "xlinkActuate":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        oi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        oi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        oi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        oi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        xa(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = u1.get(i) || i, xa(e, i, o);
        else return;
    }
    je = !0;
  }
  function Jf(e, t, i, o, c, s) {
    switch (i) {
      case "style":
        Km(e, o, s);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(a(61));
          if (i = o.__html, i != null) {
            if (c.children != null) throw Error(a(60));
            (s != null ? s.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof o == "string") io(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          io(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = Dn);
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
        if (!Lm.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (c = i.endsWith("Capture"), s = i.slice(2, c ? i.length - 7 : void 0), t = e[At] || null, t = t != null ? t[i] : null, typeof t == "function" && e.removeEventListener(s, t, c), typeof o == "function")) {
              typeof t != "function" && t !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(s, o, c);
              break e;
            }
            je = !0, i in e ? e[i] = o : o === !0 ? e.setAttribute(i, "") : xa(e, i, o);
          }
        return;
    }
    je = !0;
  }
  function bt(e, t, i) {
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
        var o = !1, c = !1, s;
        for (s in i)
          if (i.hasOwnProperty(s)) {
            var g = i[s];
            if (g != null)
              switch (s) {
                case "src":
                  o = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(a(137, t));
                default:
                  $e(e, t, s, g, i, null);
              }
          }
        c && $e(e, t, "srcSet", i.srcSet, i, null), o && $e(e, t, "src", i.src, i, null);
        return;
      case "input":
        Te("invalid", e);
        var C = s = g = c = null, O = null, H = null;
        for (o in i)
          if (i.hasOwnProperty(o)) {
            var G = i[o];
            if (G != null)
              switch (o) {
                case "name":
                  c = G;
                  break;
                case "type":
                  g = G;
                  break;
                case "checked":
                  O = G;
                  break;
                case "defaultChecked":
                  H = G;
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
                  $e(e, t, o, G, i, null);
              }
          }
        qm(
          e,
          s,
          C,
          O,
          H,
          g,
          c,
          !1
        );
        return;
      case "select":
        Te("invalid", e), o = g = s = null;
        for (c in i)
          if (i.hasOwnProperty(c) && (C = i[c], C != null))
            switch (c) {
              case "value":
                s = C;
                break;
              case "defaultValue":
                g = C;
                break;
              case "multiple":
                o = C;
              default:
                $e(e, t, c, C, i, null);
            }
        t = s, i = g, e.multiple = !!o, t != null ? no(e, !!o, t, !1) : i != null && no(e, !!o, i, !0);
        return;
      case "textarea":
        Te("invalid", e), s = c = o = null;
        for (g in i)
          if (i.hasOwnProperty(g) && (C = i[g], C != null))
            switch (g) {
              case "value":
                o = C;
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
                $e(e, t, g, C, i, null);
            }
        km(e, o, c, s);
        return;
      case "option":
        for (O in i)
          if (i.hasOwnProperty(O) && (o = i[O], o != null))
            switch (O) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                $e(e, t, O, o, i, null);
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
        for (o = 0; o < Vr.length; o++)
          Te(Vr[o], e);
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
        for (H in i)
          if (i.hasOwnProperty(H) && (o = i[H], o != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, t));
              default:
                $e(e, t, H, o, i, null);
            }
        return;
      default:
        if (Wc(t)) {
          for (G in i)
            i.hasOwnProperty(G) && (o = i[G], o !== void 0 && Jf(
              e,
              t,
              G,
              o,
              i,
              void 0
            ));
          return;
        }
    }
    for (C in i)
      i.hasOwnProperty(C) && (o = i[C], o != null && $e(e, t, C, o, i, null));
  }
  var q_ = {};
  function F_(e, t, i, o) {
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
        var c = null, s = null, g = null, C = null, O = null, H = null, G = null;
        for (I in i) {
          var k = i[I];
          if (i.hasOwnProperty(I) && k != null)
            switch (I) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = k;
              default:
                o.hasOwnProperty(I) || $e(e, t, I, null, o, k);
            }
        }
        for (var N in o) {
          var I = o[N];
          if (k = i[N], o.hasOwnProperty(N) && (I != null || k != null))
            switch (N) {
              case "type":
                I !== k && (je = !0), s = I;
                break;
              case "name":
                I !== k && (je = !0), c = I;
                break;
              case "checked":
                I !== k && (je = !0), H = I;
                break;
              case "defaultChecked":
                I !== k && (je = !0), G = I;
                break;
              case "value":
                I !== k && (je = !0), g = I;
                break;
              case "defaultValue":
                I !== k && (je = !0), C = I;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(a(137, t));
                break;
              default:
                I !== k && $e(
                  e,
                  t,
                  N,
                  I,
                  o,
                  k
                );
            }
        }
        Qc(
          e,
          g,
          C,
          O,
          H,
          G,
          s,
          c
        );
        return;
      case "select":
        I = g = C = N = null;
        for (s in i)
          if (O = i[s], i.hasOwnProperty(s) && O != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                I = O;
              default:
                o.hasOwnProperty(s) || $e(
                  e,
                  t,
                  s,
                  null,
                  o,
                  O
                );
            }
        for (c in o)
          if (s = o[c], O = i[c], o.hasOwnProperty(c) && (s != null || O != null))
            switch (c) {
              case "value":
                s !== O && (je = !0), N = s;
                break;
              case "defaultValue":
                s !== O && (je = !0), C = s;
                break;
              case "multiple":
                s !== O && (je = !0), g = s;
              default:
                s !== O && $e(
                  e,
                  t,
                  c,
                  s,
                  o,
                  O
                );
            }
        t = C, i = g, o = I, N != null ? no(e, !!i, N, !1) : !!o != !!i && (t != null ? no(e, !!i, t, !0) : no(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        I = N = null;
        for (C in i)
          if (c = i[C], i.hasOwnProperty(C) && c != null && !o.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                $e(e, t, C, null, o, c);
            }
        for (g in o)
          if (c = o[g], s = i[g], o.hasOwnProperty(g) && (c != null || s != null))
            switch (g) {
              case "value":
                c !== s && (je = !0), N = c;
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
                c !== s && $e(e, t, g, c, o, s);
            }
        Fm(e, N, I);
        return;
      case "option":
        for (var ee in i)
          if (N = i[ee], i.hasOwnProperty(ee) && N != null && !o.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                $e(
                  e,
                  t,
                  ee,
                  null,
                  o,
                  N
                );
            }
        for (O in o)
          if (N = o[O], I = i[O], o.hasOwnProperty(O) && N !== I && (N != null || I != null))
            switch (O) {
              case "selected":
                N !== I && (je = !0), e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                $e(
                  e,
                  t,
                  O,
                  N,
                  o,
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
        for (var ce in i)
          N = i[ce], i.hasOwnProperty(ce) && N != null && !o.hasOwnProperty(ce) && $e(e, t, ce, null, o, N);
        for (H in o)
          if (N = o[H], I = i[H], o.hasOwnProperty(H) && N !== I && (N != null || I != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(a(137, t));
                break;
              default:
                $e(
                  e,
                  t,
                  H,
                  N,
                  o,
                  I
                );
            }
        return;
      default:
        if (Wc(t)) {
          for (var _e in i)
            N = i[_e], i.hasOwnProperty(_e) && N !== void 0 && !o.hasOwnProperty(_e) && Jf(
              e,
              t,
              _e,
              void 0,
              o,
              N
            );
          for (G in o)
            N = o[G], I = i[G], !o.hasOwnProperty(G) || N === I || N === void 0 && I === void 0 || Jf(
              e,
              t,
              G,
              N,
              o,
              I
            );
          return;
        }
    }
    for (var P in i)
      N = i[P], i.hasOwnProperty(P) && N != null && !o.hasOwnProperty(P) && $e(e, t, P, null, o, N);
    for (k in o)
      N = o[k], I = i[k], !o.hasOwnProperty(k) || N === I || N == null && I == null || $e(e, t, k, N, o, I);
  }
  function ey(e) {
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
  function k_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), o = 0; o < i.length; o++) {
        var c = i[o], s = c.transferSize, g = c.initiatorType, C = c.duration;
        if (s && C && ey(g)) {
          for (g = 0, C = c.responseEnd, o += 1; o < i.length; o++) {
            var O = i[o], H = O.startTime;
            if (H > C) break;
            var G = O.transferSize, k = O.initiatorType;
            G && ey(k) && (O = O.responseEnd, g += G * (O < C ? 1 : (C - H) / (O - H)));
          }
          if (--o, t += 8 * (s + g) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Wf = null, ed = null;
  function Ir(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ty(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ny(e, t) {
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
  function iy(e, t, i, o) {
    return i = Ir(
      i
    ).createElement(e), i[vt] = o, i[At] = t, bt(i, e, t), dt(i), i;
  }
  function td(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var nd = null;
  function Y_() {
    var e = window.event;
    return e && e.type === "popstate" ? e === nd ? !1 : (nd = e, !0) : (nd = null, !1);
  }
  var id = typeof setTimeout == "function" ? setTimeout : void 0, K_ = typeof clearTimeout == "function" ? clearTimeout : void 0, ly = typeof Promise == "function" ? Promise : void 0, oy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : id, X_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof ly < "u" ? function(e) {
    return ly.resolve(null).then(e).catch(Z_);
  } : id;
  function Z_(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function nl(e) {
    return e === "head";
  }
  function ry(e, t) {
    var i = t, o = 0;
    do {
      var c = i.nextSibling;
      if (e.removeChild(i), c && c.nodeType === 8)
        if (i = c.data, i === "/$" || i === "/&") {
          if (o === 0) {
            e.removeChild(c), Bo(t);
            return;
          }
          o--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          o++;
        else if (i === "html")
          fd(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, fd(i);
          for (var s = i.firstChild; s; ) {
            var g = s.nextSibling, C = s.nodeName;
            s[rr] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && s.rel.toLowerCase() === "stylesheet" || i.removeChild(s), s = g;
          }
        } else
          i === "body" && fd(e.ownerDocument.body);
      i = c;
    } while (i);
    Bo(t);
  }
  function ay(e, t) {
    var i = e;
    e = 0;
    do {
      var o = i.nextSibling;
      if (i.nodeType === 1 ? t ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (t ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), o && o.nodeType === 8)
        if (i = o.data, i === "/$") {
          if (e === 0) break;
          e--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || e++;
      i = o;
    } while (i);
  }
  function uy(e, t, i) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, i != null && (e.style.viewTransitionClass = i), i = getComputedStyle(e), i.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var o = 1;
      else
        for (var c = o = 0; c < t.length; c++) {
          var s = t[c];
          0 < s.width && 0 < s.height && o++;
        }
      o === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + i.paddingTop, e.marginBottom = "-" + i.paddingBottom);
    }
  }
  function cy(e, t) {
    e = e.style, t = t.style;
    var i = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (i = t.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = t.margin, i != null ? e.margin = i : (i = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Q_(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function ld(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return Q_(t, i, e);
  }
  function J_(e) {
    return e.documentElement.clientHeight;
  }
  function W_(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function eR(e, t, i, o, c, s, g, C, O) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = H.startViewTransition({
        update: function() {
          var N = H.defaultView, I = N.navigation && N.navigation.transition, ee = H.fonts.status;
          o();
          var ce = [];
          if (ee === "loaded" && (J_(H), H.fonts.status === "loading" && ce.push(H.fonts.ready)), ee = ce.length, e !== null)
            for (var _e = e.suspenseyImages, P = 0, D = 0; D < _e.length; D++) {
              var V = _e[D];
              if (!V.complete) {
                var F = V.getBoundingClientRect();
                if (0 < F.bottom && 0 < F.right && F.top < N.innerHeight && F.left < N.innerWidth) {
                  if (P += My(V), P > Au) {
                    ce.length = ee;
                    break;
                  }
                  V = new Promise(
                    W_.bind(V)
                  ), ce.push(V);
                }
              }
            }
          if (0 < ce.length)
            return N = Promise.race([
              Promise.all(ce),
              new Promise(function(ae) {
                return setTimeout(ae, 500);
              })
            ]).then(c, c), (I ? Promise.allSettled([I.finished, N]) : N).then(s, s);
          if (c(), I)
            return I.finished.then(
              s,
              s
            );
          s();
        },
        types: i
      });
      H.__reactViewTransition = G;
      var k = [];
      return G.ready.then(
        function() {
          for (var N = H.documentElement.getAnimations({
            subtree: !0
          }), I = 0; I < N.length; I++) {
            var ee = N[I], ce = ee.effect, _e = ce.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              k.push(ee), ee = ce.getKeyframes();
              for (var P = _e = void 0, D = !0, V = 0; V < ee.length; V++) {
                var F = ee[V], ae = F.width;
                if (_e === void 0) _e = ae;
                else if (_e !== ae) {
                  D = !1;
                  break;
                }
                if (ae = F.height, P === void 0) P = ae;
                else if (P !== ae) {
                  D = !1;
                  break;
                }
                delete F.width, delete F.height, F.transform === "none" && delete F.transform;
              }
              D && _e !== void 0 && P !== void 0 && (ce.setKeyframes(ee), D = getComputedStyle(
                ce.target,
                ce.pseudoElement
              ), D.width !== _e || D.height !== P) && (D = ee[0], D.width = _e, D.height = P, D = ee[ee.length - 1], D.width = _e, D.height = P, ce.setKeyframes(ee));
            }
          }
          g();
        },
        function(N) {
          H.__reactViewTransition === G && (H.__reactViewTransition = null);
          try {
            if (typeof N == "object" && N !== null)
              switch (N.name) {
                case "InvalidStateError":
                  (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null);
              }
            N !== null && O(N);
          } finally {
            o(), c(), g();
          }
        }
      ), G.finished.finally(function() {
        for (var N = 0; N < k.length; N++)
          k[N].cancel();
        H.__reactViewTransition === G && (H.__reactViewTransition = null), C();
      }), G;
    } catch {
      return o(), c(), g(), null;
    }
  }
  function Bl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Bl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Bl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, i = e.getAnimations({ subtree: !0 }), o = [], c = 0; c < i.length; c++) {
      var s = i[c].effect;
      s !== null && s.target === e && s.pseudoElement === t && o.push(i[c]);
    }
    return o;
  }, Bl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function sy(e) {
    return {
      name: e,
      group: new Bl("group", e),
      imagePair: new Bl("image-pair", e),
      old: new Bl("old", e),
      new: new Bl("new", e)
    };
  }
  function Qt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Qt.prototype.addEventListener = function(e, t, i) {
    var o = null, c = null;
    if (!(i != null && typeof i != "boolean" && (o = i.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (dy(s, e, t, i) === -1) {
        var g = this, C = t;
        i != null && typeof i != "boolean" && i.once === !0 && (C = function(O) {
          g.removeEventListener(
            e,
            t,
            i
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), o !== null && (c = g.removeEventListener.bind(
          g,
          e,
          t,
          i
        ), o.addEventListener("abort", c, { once: !0 }), c = o.removeEventListener.bind(o, "abort", c)), o = Po(i), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: i,
          attachedListener: C,
          cleanup: c
        }), h(
          this._fragmentFiber.child,
          !1,
          tR,
          e,
          C,
          o
        );
      }
      this._eventListeners = s;
    }
  };
  function tR(e, t, i, o) {
    return T(e).addEventListener(
      t,
      i,
      o
    ), !1;
  }
  Qt.prototype.removeEventListener = function(e, t, i) {
    var o = this._eventListeners;
    if (o !== null && (t = dy(
      o,
      e,
      t,
      i
    ), t !== -1)) {
      var c = o[t];
      i = c.attachedListener;
      var s = c.cleanup;
      c = Po(c.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        nR,
        e,
        i,
        c
      ), o.splice(t, 1), s !== null && s();
    }
  };
  function nR(e, t, i, o) {
    return T(e).removeEventListener(
      t,
      i,
      o
    ), !1;
  }
  function Po(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function fy(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function dy(e, t, i, o) {
    if (e.length === 0) return -1;
    o = fy(o);
    for (var c = 0; c < e.length; c++) {
      var s = e[c];
      if (s.type === t && s.listener === i && fy(s.optionsOrUseCapture) === o)
        return c;
    }
    return -1;
  }
  Qt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = T(t);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (i)
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          o.addEventListener(
            s.type,
            s.attachedListener,
            Po(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), i)
        for (c = 0; c < i.length; c++)
          s = i[c], o.removeEventListener(
            s.type,
            s.attachedListener,
            Po(s.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, Qt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      py,
      e,
      void 0,
      void 0
    );
  };
  function py(e, t) {
    return e.tag === 6 ? !1 : (e = T(e), mR(e, t));
  }
  Qt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      od,
      t,
      void 0,
      void 0
    );
    for (var i = t.length - 1; 0 <= i && !py(t[i], e); i--) ;
  };
  function od(e, t) {
    return t.push(e), !1;
  }
  Qt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = T(e), e = Ir(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      iR,
      e,
      void 0,
      void 0
    ));
  };
  function iR(e, t) {
    return e.tag === 6 ? !1 : (e = T(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Qt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      lR,
      e,
      void 0,
      void 0
    );
  };
  function lR(e, t) {
    return e.tag === 6 || (e = T(e), t.observe(e)), !1;
  }
  Qt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        oR,
        e,
        void 0,
        void 0
      );
      for (var i = t = 0; i < _n.length; i++) {
        var o = _n[i];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : _n[t++] = o;
      }
      _n.length = t;
    }
  };
  function oR(e, t) {
    return e.tag === 6 || (e = T(e), t.unobserve(e)), !1;
  }
  var _n = [], rd = !1;
  function rR(e, t, i) {
    _n.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), rd || (rd = !0, gR(function() {
      rd = !1;
      var o = _n;
      _n = [];
      for (var c = 0; c < o.length; c++) {
        var s = o[c];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Qt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      aR,
      e,
      void 0,
      void 0
    ), e;
  };
  function aR(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = T(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Qt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : T(t).getRootNode(e);
  }, Qt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    h(
      this._fragmentFiber.child,
      !1,
      od,
      i,
      void 0,
      void 0
    );
    var o = T(t);
    if (i.length === 0) {
      if (i = o, _(this._fragmentFiber)) {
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
      var c = o = i.compareDocumentPosition(e);
      return i === e ? c = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = E(t)[1], i === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = T(i).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = T(i[0]), c = T(i[i.length - 1]);
    var s = _(this._fragmentFiber) ? t.parentElement : o;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), C = c.compareDocumentPosition(e), O = g & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = o && s && g & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || s && c === e || O || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !s && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || uR(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function uR(e, t, i, o, c) {
    var s = xl(c);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === i) && (t = $(
      i,
      s,
      A
    ), t === null ? t = !1 : (h(
      t,
      !0,
      z,
      s,
      i
    ), s = w, w = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === o) && (t = $(
      o,
      s,
      A
    ), t === null ? t = !1 : (h(
      t,
      !0,
      j,
      s,
      o
    ), s = w, U = w = null, t = s !== null)), t) : !1;
  }
  function my(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Qt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(a(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      od,
      t,
      void 0,
      void 0
    );
    var i = e !== !1;
    if (t.length === 0) {
      var o = E(
        this._fragmentFiber
      );
      if (o = i ? o[1] || o[0] || S(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = T(o), my(e, i);
        return;
      }
      if (o = T(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          i = "host" in o ? o.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = i ? t.length - 1 : 0; o !== (i ? -1 : t.length); ) {
      var c = t[o];
      c.tag === 6 ? (c = T(c), my(c, i)) : T(c).scrollIntoView(e), o += i ? -1 : 1;
    }
  };
  function cR(e, t) {
    return e = T(e), gy(e, t), !1;
  }
  function gy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function vy(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var c = i[o];
        e.addEventListener(
          c.type,
          c.attachedListener,
          Po(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      for (var g = 0, C = 0; C < _n.length; C++) {
        var O = _n[C];
        (O.fragmentInstance !== t || O.observer !== s || O.instance !== e) && (_n[g++] = O);
      }
      _n.length = g, s.observe(e);
    }), gy(e, t));
  }
  function sR(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var c = i[o];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          Po(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(s) {
      typeof s.rootMargin == "string" ? rR(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ad(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var i = t;
      switch (t = t.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ad(i), Sa(i);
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
  function fR(e, t, i, o) {
    for (; e.nodeType === 1; ) {
      var c = i;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[rr])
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
      if (e = sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function dR(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function hy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ud(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function cd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function pR(e, t) {
    var i = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || i.readyState !== "loading")
      t();
    else {
      var o = function() {
        t(), i.removeEventListener("DOMContentLoaded", o);
      };
      i.addEventListener("DOMContentLoaded", o), e._reactRetry = o;
    }
  }
  function sn(e) {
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
  var sd = null;
  function yy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "/$" || i === "/&") {
          if (t === 0)
            return sn(e.nextSibling);
          t--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Sy(e) {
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
  function mR(e, t) {
    function i() {
      o = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var o = !1;
    try {
      e.ownerDocument.addEventListener("focus", i, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", i, !0);
    }
    return o;
  }
  function gR(e) {
    oy(function() {
      oy(function(t) {
        return e(t);
      });
    });
  }
  function xy(e, t, i) {
    switch (t = Ir(i), e) {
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
  function by(e, t, i) {
    for (var o in i) {
      var c = i[o];
      i.hasOwnProperty(o) && c != null && $e(e, t, o, null, q_, c);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Dn && (e.onclick = null), Sa(e);
  }
  function fd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Sa(e);
  }
  var fn = /* @__PURE__ */ new Map(), Cy = /* @__PURE__ */ new Set();
  function Gr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var yi = re.d;
  re.d = {
    f: vR,
    r: hR,
    D: yR,
    C: SR,
    L: xR,
    m: bR,
    X: _R,
    S: CR,
    M: RR
  };
  function vR() {
    var e = yi.f(), t = Cu();
    return e || t;
  }
  function hR(e) {
    var t = Wl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Rv(t) : yi.r(e);
  }
  var Ho = typeof document > "u" ? null : document;
  function _y(e, t, i) {
    var o = Ho;
    if (o && typeof t == "string" && t) {
      var c = nn(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof i == "string" && (c += '[crossorigin="' + i + '"]'), Cy.has(c) || (Cy.add(c), e = { rel: e, crossOrigin: i, href: t }, o.querySelector(c) === null && (t = o.createElement("link"), bt(t, "link", e), dt(t), o.head.appendChild(t)));
    }
  }
  function yR(e) {
    yi.D(e), _y("dns-prefetch", e, null);
  }
  function SR(e, t) {
    yi.C(e, t), _y("preconnect", e, t);
  }
  function xR(e, t, i) {
    yi.L(e, t, i);
    var o = Ho;
    if (o && e && t) {
      var c = 'link[rel="preload"][as="' + nn(t) + '"]';
      t === "image" && i && i.imageSrcSet ? (c += '[imagesrcset="' + nn(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (c += '[imagesizes="' + nn(
        i.imageSizes
      ) + '"]')) : c += '[href="' + nn(e) + '"]';
      var s = c;
      switch (t) {
        case "style":
          s = Uo(e);
          break;
        case "script":
          s = Lo(e);
      }
      if (!(fn.has(s) || (e = L(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), fn.set(s, e), o.querySelector(c) !== null || t === "style" && o.querySelector(qr(s)) || t === "script" && o.querySelector(Fr(s))))) {
        var g = o.createElement("link");
        bt(g, "link", e), t === "style" && (g[ya] = !0, g.onload = g.onerror = function() {
          Hm(g);
        }), dt(g), o.head.appendChild(g);
      }
    }
  }
  function bR(e, t) {
    yi.m(e, t);
    var i = Ho;
    if (i && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + nn(o) + '"][href="' + nn(e) + '"]', s = c;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Lo(e);
      }
      if (!fn.has(s) && (e = L({ rel: "modulepreload", href: e }, t), fn.set(s, e), i.querySelector(c) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(Fr(s)))
              return;
        }
        o = i.createElement("link"), bt(o, "link", e), dt(o), i.head.appendChild(o);
      }
    }
  }
  function CR(e, t, i) {
    yi.S(e, t, i);
    var o = Ho;
    if (o && e) {
      var c = eo(o).hoistableStyles, s = Uo(e);
      t = t || "default";
      var g = c.get(s);
      if (!g) {
        var C = { loading: 0, preload: null };
        if (g = o.querySelector(
          qr(s)
        ))
          C.loading = 5;
        else {
          e = L(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = fn.get(s)) && dd(e, i);
          var O = g = o.createElement("link");
          dt(O), bt(O, "link", e), O._p = new Promise(function(H, G) {
            O.onload = H, O.onerror = G;
          }), O.addEventListener("load", function() {
            C.loading |= 1;
          }), O.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, Du(g, t, o);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: C
        }, c.set(s, g);
      }
    }
  }
  function _R(e, t) {
    yi.X(e, t);
    var i = Ho;
    if (i && e) {
      var o = eo(i).hoistableScripts, c = Lo(e), s = o.get(c);
      s || (s = i.querySelector(Fr(c)), s || (e = L({ src: e, async: !0 }, t), (t = fn.get(c)) && pd(e, t), s = i.createElement("script"), dt(s), bt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(c, s));
    }
  }
  function RR(e, t) {
    yi.M(e, t);
    var i = Ho;
    if (i && e) {
      var o = eo(i).hoistableScripts, c = Lo(e), s = o.get(c);
      s || (s = i.querySelector(Fr(c)), s || (e = L({ src: e, async: !0, type: "module" }, t), (t = fn.get(c)) && pd(e, t), s = i.createElement("script"), dt(s), bt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(c, s));
    }
  }
  function Ry(e, t, i, o) {
    var c = (c = On.current) ? Gr(c) : null;
    if (!c) throw Error(a(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Uo(i.href), t = eo(
          c
        ).hoistableStyles, o = t.get(i), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          e = Uo(i.href);
          var s = eo(
            c
          ).hoistableStyles, g = s.get(e);
          if (g || (c = c.ownerDocument || c, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, g), (s = c.querySelector(
            qr(e)
          )) ? s._p || (g.instance = s, g.state.loading = 5) : (s = fn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, fn.set(e, s)), ER(
            c,
            e,
            s,
            g.state
          ))), t && o === null)
            throw Error(a(528, ""));
          return g;
        }
        if (t && o !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return t = i.async, i = i.src, typeof i == "string" && t && typeof t != "function" && typeof t != "symbol" ? (i = Lo(i), t = eo(
          c
        ).hoistableScripts, o = t.get(i), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(a(444, e));
    }
  }
  function Uo(e) {
    return 'href="' + nn(e) + '"';
  }
  function qr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ey(e) {
    return L({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function ER(e, t, i, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ya] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ya] = !0, t.onload = t.onerror = Hm.bind(null, t), bt(t, "link", i), dt(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function Lo(e) {
    return '[src="' + nn(e) + '"]';
  }
  function Fr(e) {
    return "script[async]" + e;
  }
  function wy(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + nn(i.href) + '"]'
          );
          if (o)
            return t.instance = o, dt(o), o;
          var c = L({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), dt(o), bt(o, "style", c), Du(o, i.precedence, e), t.instance = o;
        case "stylesheet":
          c = Uo(i.href);
          var s = e.querySelector(
            qr(c)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, dt(s), s;
          o = Ey(i), (c = fn.get(c)) && dd(o, c), s = (e.ownerDocument || e).createElement("link"), dt(s);
          var g = s;
          return g._p = new Promise(function(C, O) {
            g.onload = C, g.onerror = O;
          }), bt(s, "link", o), t.state.loading |= 4, Du(s, i.precedence, e), t.instance = s;
        case "script":
          return s = Lo(i.src), (c = e.querySelector(
            Fr(s)
          )) ? (t.instance = c, dt(c), c) : (o = i, (c = fn.get(s)) && (o = L({}, i), pd(o, c)), e = e.ownerDocument || e, c = e.createElement("script"), dt(c), bt(c, "link", o), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(a(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, Du(o, i.precedence, e));
    return t.instance;
  }
  function Du(e, t, i) {
    for (var o = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = o.length ? o[o.length - 1] : null, s = c, g = 0; g < o.length; g++) {
      var C = o[g];
      if (C.dataset.precedence === t) s = C;
      else if (s !== c) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = i.nodeType === 9 ? i.head : i, t.insertBefore(e, t.firstChild));
  }
  function dd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function pd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Mu = null;
  function Ty(e, t, i) {
    if (Mu === null) {
      var o = /* @__PURE__ */ new Map(), c = Mu = /* @__PURE__ */ new Map();
      c.set(i, o);
    } else
      c = Mu, o = c.get(i), o || (o = /* @__PURE__ */ new Map(), c.set(i, o));
    if (o.has(e)) return o;
    for (o.set(e, null), i = i.getElementsByTagName(e), c = 0; c < i.length; c++) {
      var s = i[c];
      if (!(s[rr] || s[vt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = s.getAttribute(t) || "";
        g = e + g;
        var C = o.get(g);
        C ? C.push(s) : o.set(g, [s]);
      }
    }
    return o;
  }
  function md(e, t, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function wR(e, t, i) {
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
  function Oy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Dy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function My(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ay(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += My(t), e.suspenseyImages.push(t)), e = DR.bind(e), t.decode().then(e, e));
  }
  function TR(e, t, i, o) {
    if (i.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var c = Uo(o.href), s = t.querySelector(
          qr(c)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = kr.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = s, dt(s);
          return;
        }
        s = t.ownerDocument || t, o = Ey(o), (c = fn.get(c)) && dd(o, c), s = s.createElement("link"), dt(s);
        var g = s;
        g._p = new Promise(function(C, O) {
          g.onload = C, g.onerror = O;
        }), bt(s, "link", o), i.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = kr.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var Au = 0;
  function OR(e, t) {
    return e.stylesheets && e.count === 0 && zu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var o = setTimeout(function() {
        if (e.stylesheets && zu(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Au === 0 && (Au = 62500 * k_());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && zu(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Au ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(c);
      };
    } : null;
  }
  function Ny(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) zu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function kr() {
    this.count--, Ny(this);
  }
  function DR() {
    this.imgCount--, Ny(this);
  }
  var Nu = null;
  function zu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Nu = /* @__PURE__ */ new Map(), t.forEach(MR, e), Nu = null, kr.call(e));
  }
  function MR(e, t) {
    if (!(t.state.loading & 4)) {
      var i = Nu.get(e);
      if (i) var o = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Nu.set(e, i);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < c.length; s++) {
          var g = c[s];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (i.set(g.dataset.precedence, g), o = g);
        }
        o && i.set(null, o);
      }
      c = t.instance, g = c.getAttribute("data-precedence"), s = i.get(g) || o, s === o && i.set(null, c), i.set(g, c), this.count++, o = kr.bind(this), c.addEventListener("load", o), c.addEventListener("error", o), s ? s.parentNode.insertBefore(c, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $o = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: xe,
    _currentValue2: xe,
    _threadCount: 0
  };
  function AR(e, t, i, o, c, s, g, C, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Yc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Yc(0), this.hiddenUpdates = Yc(null), this.identifierPrefix = o, this.onUncaughtError = c, this.onCaughtError = s, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zy(e, t, i, o, c, s, g, C, O, H, G, k) {
    return e = new AR(
      e,
      t,
      i,
      g,
      O,
      H,
      G,
      k,
      C
    ), t = 1, s === !0 && (t |= 24), s = Nt(3, null, null, t), e.current = s, s.stateNode = e, t = Os(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: o,
      isDehydrated: i,
      cache: t
    }, Ns(s), e;
  }
  function jy(e) {
    return e ? (e = so, e) : so;
  }
  function Py(e, t, i, o, c, s) {
    c = jy(c), o.context === null ? o.context = c : o.pendingContext = c, o = qi(t), o.payload = { element: i }, s = s === void 0 ? null : s, s !== null && (o.callback = s), i = Fi(e, o, t), i !== null && (Ht(i, e, t), _r(i, e, t));
  }
  function Hy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function gd(e, t) {
    Hy(e, t), (e = e.alternate) && Hy(e, t);
  }
  function Uy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Rl(e, 67108864);
      t !== null && Ht(t, e, 67108864), gd(e, 67108864);
    }
  }
  function Ly(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Zt();
      t = Kc(t);
      var i = Rl(e, t);
      i !== null && Ht(i, e, t), gd(e, t);
    }
  }
  var Vo = !0;
  function NR(e, t, i, o) {
    var c = W.T;
    W.T = null;
    var s = re.p;
    try {
      re.p = 2, vd(e, t, i, o);
    } finally {
      re.p = s, W.T = c;
    }
  }
  function zR(e, t, i, o) {
    var c = W.T;
    W.T = null;
    var s = re.p;
    try {
      re.p = 8, vd(e, t, i, o);
    } finally {
      re.p = s, W.T = c;
    }
  }
  function vd(e, t, i, o) {
    if (Vo) {
      var c = hd(o);
      if (c === null)
        Qf(
          e,
          t,
          o,
          ju,
          i
        ), Vy(e, o);
      else if (PR(
        c,
        e,
        t,
        i,
        o
      ))
        o.stopPropagation();
      else if (Vy(e, o), t & 4 && -1 < jR.indexOf(e)) {
        for (; c !== null; ) {
          var s = Wl(c);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var g = Sl(s.pendingLanes);
                  if (g !== 0) {
                    var C = s;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; g; ) {
                      var O = 1 << 31 - Gt(g);
                      C.entanglements[1] |= O, g &= ~O;
                    }
                    $n(s), (Pe & 6) === 0 && (Su = Bt() + 500, $r(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Rl(s, 2), C !== null && Ht(C, s, 2), Cu(), gd(s, 2);
            }
          if (s = hd(o), s === null && Qf(
            e,
            t,
            o,
            ju,
            i
          ), s === c) break;
          c = s;
        }
        c !== null && o.stopPropagation();
      } else
        Qf(
          e,
          t,
          o,
          null,
          i
        );
    }
  }
  function hd(e) {
    return e = ts(e), yd(e);
  }
  var ju = null;
  function yd(e) {
    if (ju = null, e = xl(e), e !== null) {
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
    return ju = e, null;
  }
  function $y(e) {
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
        switch (kC()) {
          case Rm:
            return 2;
          case Em:
            return 8;
          case pa:
          case YC:
            return 32;
          case wm:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Sd = !1, il = null, ll = null, ol = null, Yr = /* @__PURE__ */ new Map(), Kr = /* @__PURE__ */ new Map(), rl = [], jR = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Vy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        il = null;
        break;
      case "dragenter":
      case "dragleave":
        ll = null;
        break;
      case "mouseover":
      case "mouseout":
        ol = null;
        break;
      case "pointerover":
      case "pointerout":
        Yr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Kr.delete(t.pointerId);
    }
  }
  function Xr(e, t, i, o, c, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: i,
      eventSystemFlags: o,
      nativeEvent: s,
      targetContainers: [c]
    }, t !== null && (t = Wl(t), t !== null && Uy(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function PR(e, t, i, o, c) {
    switch (t) {
      case "focusin":
        return il = Xr(
          il,
          e,
          t,
          i,
          o,
          c
        ), !0;
      case "dragenter":
        return ll = Xr(
          ll,
          e,
          t,
          i,
          o,
          c
        ), !0;
      case "mouseover":
        return ol = Xr(
          ol,
          e,
          t,
          i,
          o,
          c
        ), !0;
      case "pointerover":
        var s = c.pointerId;
        return Yr.set(
          s,
          Xr(
            Yr.get(s) || null,
            e,
            t,
            i,
            o,
            c
          )
        ), !0;
      case "gotpointercapture":
        return s = c.pointerId, Kr.set(
          s,
          Xr(
            Kr.get(s) || null,
            e,
            t,
            i,
            o,
            c
          )
        ), !0;
    }
    return !1;
  }
  function By(e) {
    var t = xl(e.target);
    if (t !== null) {
      var i = f(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = d(i), t !== null) {
            e.blockedOn = t, zm(e.priority, function() {
              Ly(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(i), t !== null) {
            e.blockedOn = t, zm(e.priority, function() {
              Ly(i);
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
  function Pu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = hd(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var o = new i.constructor(
          i.type,
          i
        );
        es = o, i.target.dispatchEvent(o), es = null;
      } else
        return t = Wl(i), t !== null && Uy(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Iy(e, t, i) {
    Pu(e) && i.delete(t);
  }
  function HR() {
    Sd = !1, il !== null && Pu(il) && (il = null), ll !== null && Pu(ll) && (ll = null), ol !== null && Pu(ol) && (ol = null), Yr.forEach(Iy), Kr.forEach(Iy);
  }
  function Hu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Sd || (Sd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      HR
    )));
  }
  var Uu = null;
  function Gy(e) {
    Uu !== e && (Uu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Uu === e && (Uu = null);
        for (var t = 0; t < e.length; t += 3) {
          var i = e[t], o = e[t + 1], c = e[t + 2];
          if (typeof o != "function") {
            if (yd(o || i) === null)
              continue;
            break;
          }
          var s = Wl(i);
          s !== null && (e.splice(t, 3), t -= 3, Ws(
            s,
            {
              pending: !0,
              data: c,
              method: i.method,
              action: o
            },
            o,
            c
          ));
        }
      }
    ));
  }
  function Bo(e) {
    function t(O) {
      return Hu(O, e);
    }
    il !== null && Hu(il, e), ll !== null && Hu(ll, e), ol !== null && Hu(ol, e), Yr.forEach(t), Kr.forEach(t);
    for (var i = 0; i < rl.length; i++) {
      var o = rl[i];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < rl.length && (i = rl[0], i.blockedOn === null); )
      By(i), i.blockedOn === null && rl.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (o = 0; o < i.length; o += 3) {
        var c = i[o], s = i[o + 1], g = c[At] || null;
        if (typeof s == "function")
          g || Gy(i);
        else if (g) {
          var C = null;
          if (s && s.hasAttribute("formAction")) {
            if (c = s, g = s[At] || null)
              C = g.formAction;
            else if (yd(c) !== null) continue;
          } else C = g.action;
          typeof C == "function" ? i[o + 1] = C : (i.splice(o, 3), o -= 3), Gy(i);
        }
      }
  }
  function qy() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(g) {
            return c = g;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      c !== null && (c(), c = null), o || setTimeout(i, 20);
    }
    function i() {
      if (!o && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(i, 100), function() {
        o = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), c !== null && (c(), c = null);
      };
    }
  }
  function xd(e) {
    this._internalRoot = e;
  }
  Lu.prototype.render = xd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var i = t.current, o = Zt();
    Py(i, o, e, t, null, null);
  }, Lu.prototype.unmount = xd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Py(e.current, 2, null, e, null, null), Cu(), t[Jl] = null;
    }
  };
  function Lu(e) {
    this._internalRoot = e;
  }
  Lu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Nm();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < rl.length && t !== 0 && t < rl[i].priority; i++) ;
      rl.splice(i, 0, e), i === 0 && By(e);
    }
  };
  var Fy = l.version;
  if (Fy !== "19.3.1")
    throw Error(
      a(
        527,
        Fy,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var UR = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $u = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$u.isDisabled && $u.supportsFiber)
      try {
        ir = $u.inject(
          UR
        ), It = $u;
      } catch {
      }
  }
  return Qr.createRoot = function(e, t) {
    if (!u(e)) throw Error(a(299));
    var i = !1, o = "", c = jv, s = Pv, g = Hv;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = zy(
      e,
      1,
      !1,
      null,
      null,
      i,
      o,
      null,
      c,
      s,
      g,
      qy
    ), e[Jl] = t.current, Zf(e), new xd(t);
  }, Qr.hydrateRoot = function(e, t, i) {
    if (!u(e)) throw Error(a(299));
    var o = !1, c = "", s = jv, g = Pv, C = Hv, O = null;
    return i != null && (i.unstable_strictMode === !0 && (o = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onUncaughtError !== void 0 && (s = i.onUncaughtError), i.onCaughtError !== void 0 && (g = i.onCaughtError), i.onRecoverableError !== void 0 && (C = i.onRecoverableError), i.formState !== void 0 && (O = i.formState)), t = zy(
      e,
      1,
      !0,
      t,
      i ?? null,
      o,
      c,
      O,
      s,
      g,
      C,
      qy
    ), t.context = jy(null), i = t.current, o = Zt(), o = Kc(o), c = qi(o), c.callback = null, Fi(i, c, o), i = o, t.current.lanes = i, or(t, i), $n(t), e[Jl] = t.current, Zf(e), new Lu(t);
  }, Qr.version = "19.3.1", Qr;
}
var l0;
function YR() {
  if (l0) return _d.exports;
  l0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), _d.exports = kR(), _d.exports;
}
var KR = YR();
const XR = "praxis-llm-gateway", ea = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage"
};
function ZR(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Model host contract is invalid");
}
class wn extends Error {
  constructor(l, r) {
    super(r), this.status = l, this.code = r, this.name = "ApiFailure";
  }
}
const Yn = "/api/model-management/v1", QR = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, JR = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, o0 = /^[A-Za-z0-9_-]{1,1024}$/, WR = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, eE = /* @__PURE__ */ new Set([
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
]), tE = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages"]), nE = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function aS(n, l, r, a = 20) {
  return hc(n, `${Yn}/catalog`, l, cE, r, a);
}
function uS(n, l, r, a = 20) {
  return hc(n, `${Yn}/connections`, l, fS, r, a);
}
function cS(n, l, r, a = 20) {
  return hc(n, `${Yn}/pricing-revisions`, l, dS, r, a);
}
function zp(n, l, r, a = 20) {
  return hc(n, `${Yn}/routes`, l, pS, r, a);
}
async function iE(n, l, r) {
  const a = await Wo(n, `${Yn}/connections`, {
    connection_key: l.connectionKey,
    connection_revision: l.connectionRevision,
    provider: l.provider,
    upstream: l.upstream,
    credential_secret_id: l.credentialSecretId,
    credential_grant_id: l.credentialGrantId,
    credential_purpose: l.credentialPurpose,
    auth_scheme: l.authScheme,
    ...l.authHeaderName ? { auth_header_name: l.authHeaderName } : {}
  }, void 0, r), u = fS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function lE(n, l, r) {
  ac(l.connectionKey), ac(l.connectionRevision);
  const a = await Wo(
    n,
    `${Yn}/connections/${encodeURIComponent(l.connectionKey)}/revisions/${encodeURIComponent(l.connectionRevision)}/revoke`,
    void 0,
    l.revision,
    r
  );
  jp(a, "revoked");
}
async function oE(n, l, r) {
  const a = await Wo(n, `${Yn}/pricing-revisions`, sE(l), void 0, r), u = dS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function rE(n, l, r) {
  pE(l.pricingRevision);
  const a = await Wo(n, `${Yn}/pricing-revisions/${encodeURIComponent(l.pricingRevision)}/retire`, void 0, l.revision, r);
  jp(a, "retired");
}
async function aE(n, l, r) {
  const a = await Wo(n, `${Yn}/routes`, {
    route_key: l.routeKey,
    route_revision: l.routeRevision,
    connection_key: l.connectionKey,
    connection_revision: l.connectionRevision,
    pricing_revision: l.pricingRevision,
    protocol: l.protocol,
    upstream_model: l.upstreamModel,
    max_request_bytes: l.maxRequestBytes,
    max_output_tokens: l.maxOutputTokens,
    max_requests_per_minute: l.maxRequestsPerMinute,
    max_concurrent_invocations: l.maxConcurrentInvocations,
    max_invocation_duration_ms: l.maxInvocationDurationMillis
  }, l.expectedRevision, r, !0), u = pS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function uE(n, l, r, a) {
  ac(l.routeKey), ac(r);
  const u = await Wo(n, `${Yn}/routes/${encodeURIComponent(l.routeKey)}/disable`, {
    disabled_route_revision: r
  }, l.revision, a);
  jp(u, "disabled");
}
async function hc(n, l, r, a, u, f = 20) {
  if (!fl(f) || f > 100) throw new wn(400, "invalid_request");
  const d = new URLSearchParams({ limit: String(f) });
  if (r !== void 0) {
    if (!o0.test(r)) throw new wn(400, "invalid_request");
    d.set("cursor", r);
  }
  const p = await sS(n, `${l}?${d.toString()}`, { method: "GET", signal: u }), m = await mS(p);
  return (!Xl(m) || !(ql(m, ["items"]) || ql(m, ["items", "next_cursor"])) || !Array.isArray(m.items) || m.items.length > 100 || "next_cursor" in m && (typeof m.next_cursor != "string" || !o0.test(m.next_cursor))) && Mt(), {
    items: m.items.map(a),
    ...typeof m.next_cursor == "string" ? { nextCursor: m.next_cursor } : {}
  };
}
async function Wo(n, l, r, a, u, f = !1) {
  if (a !== void 0 && !(f ? SS(a) : fl(a)))
    throw new wn(400, "invalid_request");
  const d = await sS(n, l, {
    method: "POST",
    headers: {
      "Idempotency-Key": crypto.randomUUID(),
      ...r === void 0 ? {} : { "Content-Type": "application/json" },
      ...a === void 0 ? {} : { "If-Match": `"${a}"` }
    },
    ...r === void 0 ? {} : { body: JSON.stringify(r) },
    signal: u
  });
  return { body: await mS(d), revision: fE(d) };
}
function sS(n, l, r) {
  return n.request({
    audience: XR,
    path: l,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function cE(n) {
  return (!Xl(n) || !ql(n, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !dn(n.route_key) || !dn(n.route_revision) || !yS(n.protocol) || !uc(n.model, 256) || !fl(n.max_output_tokens)) && Mt(), {
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    protocol: n.protocol,
    model: n.model,
    maxOutputTokens: n.max_output_tokens
  };
}
function fS(n) {
  Xl(n) || Mt();
  const l = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in n ? [...l, "auth_header_name"] : l;
  return (!ql(n, r) || !dn(n.connection_key) || !dn(n.connection_revision) || !dn(n.provider) || !hS(n.upstream) || !dn(n.credential_secret_id) || !dn(n.credential_grant_id) || n.credential_purpose !== "native_model_provider" || !gE(n.auth_scheme) || n.status !== "active" && n.status !== "revoked" || !fl(n.revision) || "auth_header_name" in n && !vS(n.auth_header_name)) && Mt(), (n.auth_scheme === "custom_header" && !("auth_header_name" in n) || n.auth_scheme !== "custom_header" && "auth_header_name" in n) && Mt(), {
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
function dS(n) {
  const l = [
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
  return (!Xl(n) || !ql(n, l) || !ua(n.pricing_revision) || n.currency !== "USD" && n.currency !== "CNY" || !l.slice(2, 10).every((r) => SS(n[r])) || n.status !== "published" && n.status !== "retired" || !fl(n.revision)) && Mt(), {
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
function pS(n) {
  const l = [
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
  return (!Xl(n) || !ql(n, l) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision].every(dn) || !ua(n.pricing_revision) || !yS(n.protocol) || !uc(n.upstream_model, 256) || !l.slice(7, 12).every((r) => fl(n[r])) || n.status !== "published" && n.status !== "disabled" || !fl(n.revision)) && Mt(), {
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
    status: n.status,
    revision: n.revision
  };
}
function sE(n) {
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
function jp(n, l) {
  (!Xl(n.body) || !ql(n.body, ["status", "revision"]) || n.body.status !== l || n.body.revision !== n.revision) && Mt();
}
function fE(n) {
  const l = n.headers.get("ETag");
  (l === null || !/^"[1-9][0-9]*"$/.test(l)) && Mt();
  const r = l.slice(1, -1), a = Number(r);
  return (!fl(a) || String(a) !== r) && Mt(), a;
}
async function mS(n) {
  var a, u;
  if (!n.ok) throw await dE(n);
  ((u = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : u.trim().toLowerCase()) !== "application/json" && Mt();
  const r = await gS(n, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    Mt();
  }
}
async function dE(n) {
  let l = "request_failed";
  try {
    const r = JSON.parse(await gS(n, 8192));
    Xl(r) && (uc(r.error, 128) || uc(r.code, 128)) && (l = String(r.error ?? r.code));
  } catch {
  }
  return new wn(n.status, l);
}
async function gS(n, l) {
  const r = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > l) throw new wn(502, "response_too_large");
  if (!n.body) return "";
  const a = n.body.getReader(), u = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await a.read();
    if (p) break;
    if (f += m.byteLength, f > l)
      throw await a.cancel(), new wn(502, "response_too_large");
    d += u.decode(m, { stream: !0 });
  }
  return d + u.decode();
}
function ac(n) {
  if (!dn(n)) throw new wn(400, "invalid_request");
}
function pE(n) {
  if (!ua(n)) throw new wn(400, "invalid_request");
}
function dn(n) {
  return typeof n == "string" && QR.test(n);
}
function ua(n) {
  return typeof n == "string" && JR.test(n);
}
function vS(n) {
  return typeof n == "string" && WR.test(n) && !eE.has(n.toLowerCase());
}
function hS(n) {
  if (typeof n != "string" || n.length > 2048) return !1;
  try {
    const l = new URL(n);
    return l.protocol === "https:" && l.username === "" && l.password === "" && l.port === "" && l.search === "" && l.hash === "" && l.pathname === "/" && mE(l.hostname);
  } catch {
    return !1;
  }
}
function mE(n) {
  const l = n.endsWith(".") ? n.slice(0, -1) : n;
  return l === "" || l.length > 253 || l.toLowerCase() === "localhost" ? !1 : l.startsWith("[") && l.endsWith("]") ? /^[0-9a-f:]+$/i.test(l.slice(1, -1)) : l.split(".").every((r) => r.length > 0 && r.length <= 63 && !r.startsWith("-") && !r.endsWith("-") && /^[a-z0-9-]+$/i.test(r));
}
function yS(n) {
  return typeof n == "string" && tE.has(n);
}
function gE(n) {
  return typeof n == "string" && nE.has(n);
}
function uc(n, l) {
  return typeof n == "string" && n.length > 0 && n.length <= l && !/[\u0000\r\n<>]/.test(n);
}
function fl(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function SS(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n >= 0;
}
function Xl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ql(n, l) {
  const r = Object.keys(n).sort(), a = [...l].sort();
  return r.length === a.length && r.every((u, f) => u === a[f]);
}
function Mt() {
  throw new wn(502, "invalid_response");
}
async function ta(n, l) {
  const r = [], a = /* @__PURE__ */ new Set();
  let u;
  do {
    l.throwIfAborted();
    const f = await n(u);
    if (r.push(...f.items), u = f.nextCursor, u && a.has(u)) throw new Error("invalid_cursor");
    u && a.add(u);
  } while (u);
  return r;
}
async function ec(n, l, r) {
  if (l === "models") {
    const a = await ta((u) => aS(n, u, r), r);
    return [...new Set(a.map((u) => u.model))].map((u) => ({ value: u, label: u }));
  }
  if (l === "routes")
    return (await ta((u) => zp(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.routeKey,
      label: u.routeKey,
      detail: u.upstreamModel + " · " + u.routeRevision,
      meta: { routeRevision: u.routeRevision, connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  if (l === "connections" || l === "providers") {
    const a = (await ta((u) => uS(n, u, r), r)).filter((u) => u.status === "active");
    return l === "providers" ? [...new Set(a.map((u) => u.provider))].map((u) => ({ value: u, label: u })) : a.map((u) => ({
      value: u.connectionKey + "@" + u.connectionRevision,
      label: u.connectionKey,
      detail: u.provider + " · " + u.connectionRevision + " · " + new URL(u.upstream).hostname,
      meta: { connectionKey: u.connectionKey, connectionRevision: u.connectionRevision }
    }));
  }
  if (l === "pricing")
    return (await ta((u) => cS(n, u, r), r)).filter((u) => u.status === "published").map((u) => ({
      value: u.pricingRevision,
      label: u.pricingRevision,
      detail: u.currency + " · " + u.inputProviderMicrosPerMillion / 1e6 + " / " + u.outputProviderMicrosPerMillion / 1e6
    }));
  throw new Error("unknown_choice");
}
async function vE(n, l, r) {
  const a = await ta((u) => zp(n, u, r), r);
  r.throwIfAborted(), l.clear();
  for (const u of a) l.set(u.routeKey, u);
  return a.map((u) => ({ value: u.routeKey, label: u.routeKey, detail: u.upstreamModel + " · " + u.routeRevision }));
}
var v = Np();
const na = /* @__PURE__ */ oS(v), $t = /* @__PURE__ */ $R({
  __proto__: null,
  default: na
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
function cl(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function Wt(n, l) {
  return (r) => {
    l.setState((a) => ({
      ...a,
      [n]: cl(r, a[n])
    }));
  };
}
function yc(n) {
  return n instanceof Function;
}
function hE(n) {
  return Array.isArray(n) && n.every((l) => typeof l == "number");
}
function yE(n, l) {
  const r = [], a = (u) => {
    u.forEach((f) => {
      r.push(f);
      const d = l(f);
      d != null && d.length && a(d);
    });
  };
  return a(n), r;
}
function ge(n, l, r) {
  let a = [], u;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== a.length || p.some((x, h) => a[h] !== x)))
      return u;
    a = p;
    let y;
    if (r.key && r.debug && (y = Date.now()), u = l(...p), r == null || r.onChange == null || r.onChange(u), r.key && r.debug && r != null && r.debug()) {
      const x = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - y) * 100) / 100, S = h / 16, _ = (E, R) => {
        for (E = String(E); E.length < R; )
          E = " " + E;
        return E;
      };
      console.info(`%c⏱ ${_(h, 5)} /${_(x, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return u;
  };
}
function ve(n, l, r, a) {
  return {
    debug: () => {
      var u;
      return (u = n == null ? void 0 : n.debugAll) != null ? u : n[l];
    },
    key: !1,
    onChange: a
  };
}
function SE(n, l, r, a) {
  const u = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${l.id}_${r.id}`,
    row: l,
    column: r,
    getValue: () => l.getValue(a),
    renderValue: u,
    getContext: ge(() => [n, r, l, f], (d, p, m, y) => ({
      table: d,
      column: p,
      row: m,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), ve(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, r, l, n);
  }, {}), f;
}
function xE(n, l, r, a) {
  var u, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...l
  }, m = p.accessorKey;
  let y = (u = (f = p.id) != null ? f : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? u : typeof p.header == "string" ? p.header : void 0, x;
  if (p.accessorFn ? x = p.accessorFn : m && (m.includes(".") ? x = (S) => {
    let _ = S;
    for (const R of m.split(".")) {
      var E;
      _ = (E = _) == null ? void 0 : E[R];
    }
    return _;
  } : x = (S) => S[p.accessorKey]), !y)
    throw new Error();
  let h = {
    id: `${String(y)}`,
    accessorFn: x,
    parent: a,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: ge(() => [!0], () => {
      var S;
      return [h, ...(S = h.columns) == null ? void 0 : S.flatMap((_) => _.getFlatColumns())];
    }, ve(n.options, "debugColumns")),
    getLeafColumns: ge(() => [n._getOrderColumnsFn()], (S) => {
      var _;
      if ((_ = h.columns) != null && _.length) {
        let E = h.columns.flatMap((R) => R.getLeafColumns());
        return S(E);
      }
      return [h];
    }, ve(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(h, n);
  return h;
}
const Et = "debugHeaders";
function r0(n, l, r) {
  var a;
  let f = {
    id: (a = r.id) != null ? a : l.id,
    column: l,
    index: r.index,
    isPlaceholder: !!r.isPlaceholder,
    placeholderId: r.placeholderId,
    depth: r.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], p = (m) => {
        m.subHeaders && m.subHeaders.length && m.subHeaders.map(p), d.push(m);
      };
      return p(f), d;
    },
    getContext: () => ({
      table: n,
      header: f,
      column: l
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const bE = {
  createTable: (n) => {
    n.getHeaderGroups = ge(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a, u) => {
      var f, d;
      const p = (f = a == null ? void 0 : a.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? f : [], m = (d = u == null ? void 0 : u.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? d : [], y = r.filter((h) => !(a != null && a.includes(h.id)) && !(u != null && u.includes(h.id)));
      return Vu(l, [...p, ...y, ...m], n);
    }, ve(n.options, Et)), n.getCenterHeaderGroups = ge(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a, u) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(u != null && u.includes(f.id))), Vu(l, r, n, "center")), ve(n.options, Et)), n.getLeftHeaderGroups = ge(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (l, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Vu(l, f, n, "left");
    }, ve(n.options, Et)), n.getRightHeaderGroups = ge(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (l, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Vu(l, f, n, "right");
    }, ve(n.options, Et)), n.getFooterGroups = ge(() => [n.getHeaderGroups()], (l) => [...l].reverse(), ve(n.options, Et)), n.getLeftFooterGroups = ge(() => [n.getLeftHeaderGroups()], (l) => [...l].reverse(), ve(n.options, Et)), n.getCenterFooterGroups = ge(() => [n.getCenterHeaderGroups()], (l) => [...l].reverse(), ve(n.options, Et)), n.getRightFooterGroups = ge(() => [n.getRightHeaderGroups()], (l) => [...l].reverse(), ve(n.options, Et)), n.getFlatHeaders = ge(() => [n.getHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, Et)), n.getLeftFlatHeaders = ge(() => [n.getLeftHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, Et)), n.getCenterFlatHeaders = ge(() => [n.getCenterHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, Et)), n.getRightFlatHeaders = ge(() => [n.getRightHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, Et)), n.getCenterLeafHeaders = ge(() => [n.getCenterFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getLeftLeafHeaders = ge(() => [n.getLeftFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getRightLeafHeaders = ge(() => [n.getRightFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getLeafHeaders = ge(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (l, r, a) => {
      var u, f, d, p, m, y;
      return [...(u = (f = l[0]) == null ? void 0 : f.headers) != null ? u : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (y = a[0]) == null ? void 0 : y.headers) != null ? m : []].map((x) => x.getLeafHeaders()).flat();
    }, ve(n.options, Et));
  }
};
function Vu(n, l, r, a) {
  var u, f;
  let d = 0;
  const p = function(S, _) {
    _ === void 0 && (_ = 1), d = Math.max(d, _), S.filter((E) => E.getIsVisible()).forEach((E) => {
      var R;
      (R = E.columns) != null && R.length && p(E.columns, _ + 1);
    }, 0);
  };
  p(n);
  let m = [];
  const y = (S, _) => {
    const E = {
      depth: _,
      id: [a, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, R = [];
    S.forEach((T) => {
      const w = [...R].reverse()[0], U = T.column.depth === E.depth;
      let z, j = !1;
      if (U && T.column.parent ? z = T.column.parent : (z = T.column, j = !0), w && (w == null ? void 0 : w.column) === z)
        w.subHeaders.push(T);
      else {
        const A = r0(r, z, {
          id: [a, _, z.id, T == null ? void 0 : T.id].filter(Boolean).join("_"),
          isPlaceholder: j,
          placeholderId: j ? `${R.filter(($) => $.column === z).length}` : void 0,
          depth: _,
          index: R.length
        });
        A.subHeaders.push(T), R.push(A);
      }
      E.headers.push(T), T.headerGroup = E;
    }), m.push(E), _ > 0 && y(R, _ - 1);
  }, x = l.map((S, _) => r0(r, S, {
    depth: d,
    index: _
  }));
  y(x, d - 1), m.reverse();
  const h = (S) => S.filter((E) => E.column.getIsVisible()).map((E) => {
    let R = 0, T = 0, w = [0];
    E.subHeaders && E.subHeaders.length ? (w = [], h(E.subHeaders).forEach((z) => {
      let {
        colSpan: j,
        rowSpan: A
      } = z;
      R += j, w.push(A);
    })) : R = 1;
    const U = Math.min(...w);
    return T = T + U, E.colSpan = R, E.rowSpan = T, {
      colSpan: R,
      rowSpan: T
    };
  });
  return h((u = (f = m[0]) == null ? void 0 : f.headers) != null ? u : []), m;
}
const CE = (n, l, r, a, u, f, d) => {
  let p = {
    id: l,
    index: a,
    original: r,
    depth: u,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (m) => {
      if (p._valuesCache.hasOwnProperty(m))
        return p._valuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return p._valuesCache[m] = y.accessorFn(p.original, a), p._valuesCache[m];
    },
    getUniqueValues: (m) => {
      if (p._uniqueValuesCache.hasOwnProperty(m))
        return p._uniqueValuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (p._uniqueValuesCache[m] = y.columnDef.getUniqueValues(p.original, a), p._uniqueValuesCache[m]) : (p._uniqueValuesCache[m] = [p.getValue(m)], p._uniqueValuesCache[m]);
    },
    renderValue: (m) => {
      var y;
      return (y = p.getValue(m)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => yE(p.subRows, (m) => m.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let m = [], y = p;
      for (; ; ) {
        const x = y.getParentRow();
        if (!x) break;
        m.push(x), y = x;
      }
      return m.reverse();
    },
    getAllCells: ge(() => [n.getAllLeafColumns()], (m) => m.map((y) => SE(n, p, y, y.id)), ve(n.options, "debugRows")),
    _getAllCellsByColumnId: ge(() => [p.getAllCells()], (m) => m.reduce((y, x) => (y[x.column.id] = x, y), {}), ve(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const y = n._features[m];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, _E = {
  createColumn: (n, l) => {
    n._getFacetedRowModel = l.options.getFacetedRowModel && l.options.getFacetedRowModel(l, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : l.getPreFilteredRowModel(), n._getFacetedUniqueValues = l.options.getFacetedUniqueValues && l.options.getFacetedUniqueValues(l, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = l.options.getFacetedMinMaxValues && l.options.getFacetedMinMaxValues(l, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, xS = (n, l, r) => {
  var a, u;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((u = n.getValue(l)) == null || (u = u.toString()) == null || (u = u.toLowerCase()) == null) && u.includes(f));
};
xS.autoRemove = (n) => En(n);
const bS = (n, l, r) => {
  var a;
  return !!(!((a = n.getValue(l)) == null || (a = a.toString()) == null) && a.includes(r));
};
bS.autoRemove = (n) => En(n);
const CS = (n, l, r) => {
  var a;
  return ((a = n.getValue(l)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
CS.autoRemove = (n) => En(n);
const _S = (n, l, r) => {
  var a;
  return (a = n.getValue(l)) == null ? void 0 : a.includes(r);
};
_S.autoRemove = (n) => En(n);
const RS = (n, l, r) => !r.some((a) => {
  var u;
  return !((u = n.getValue(l)) != null && u.includes(a));
});
RS.autoRemove = (n) => En(n) || !(n != null && n.length);
const ES = (n, l, r) => r.some((a) => {
  var u;
  return (u = n.getValue(l)) == null ? void 0 : u.includes(a);
});
ES.autoRemove = (n) => En(n) || !(n != null && n.length);
const wS = (n, l, r) => n.getValue(l) === r;
wS.autoRemove = (n) => En(n);
const TS = (n, l, r) => n.getValue(l) == r;
TS.autoRemove = (n) => En(n);
const Pp = (n, l, r) => {
  let [a, u] = r;
  const f = n.getValue(l);
  return f >= a && f <= u;
};
Pp.resolveFilterValue = (n) => {
  let [l, r] = n, a = typeof l != "number" ? parseFloat(l) : l, u = typeof r != "number" ? parseFloat(r) : r, f = l === null || Number.isNaN(a) ? -1 / 0 : a, d = r === null || Number.isNaN(u) ? 1 / 0 : u;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Pp.autoRemove = (n) => En(n) || En(n[0]) && En(n[1]);
const Si = {
  includesString: xS,
  includesStringSensitive: bS,
  equalsString: CS,
  arrIncludes: _S,
  arrIncludesAll: RS,
  arrIncludesSome: ES,
  equals: wS,
  weakEquals: TS,
  inNumberRange: Pp
};
function En(n) {
  return n == null || n === "";
}
const RE = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: Wt("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, l) => {
    n.getAutoFilterFn = () => {
      const r = l.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? Si.includesString : typeof a == "number" ? Si.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? Si.equals : Array.isArray(a) ? Si.arrIncludes : Si.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return yc(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (r = (a = l.options.filterFns) == null ? void 0 : a[n.columnDef.filterFn]) != null ? r : Si[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var r, a, u;
      return ((r = n.columnDef.enableColumnFilter) != null ? r : !0) && ((a = l.options.enableColumnFilters) != null ? a : !0) && ((u = l.options.enableFilters) != null ? u : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var r;
      return (r = l.getState().columnFilters) == null || (r = r.find((a) => a.id === n.id)) == null ? void 0 : r.value;
    }, n.getFilterIndex = () => {
      var r, a;
      return (r = (a = l.getState().columnFilters) == null ? void 0 : a.findIndex((u) => u.id === n.id)) != null ? r : -1;
    }, n.setFilterValue = (r) => {
      l.setColumnFilters((a) => {
        const u = n.getFilterFn(), f = a == null ? void 0 : a.find((x) => x.id === n.id), d = cl(r, f ? f.value : void 0);
        if (a0(u, d, n)) {
          var p;
          return (p = a == null ? void 0 : a.filter((x) => x.id !== n.id)) != null ? p : [];
        }
        const m = {
          id: n.id,
          value: d
        };
        if (f) {
          var y;
          return (y = a == null ? void 0 : a.map((x) => x.id === n.id ? m : x)) != null ? y : [];
        }
        return a != null && a.length ? [...a, m] : [m];
      });
    };
  },
  createRow: (n, l) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (l) => {
      const r = n.getAllLeafColumns(), a = (u) => {
        var f;
        return (f = cl(l, u)) == null ? void 0 : f.filter((d) => {
          const p = r.find((m) => m.id === d.id);
          if (p) {
            const m = p.getFilterFn();
            if (a0(m, d.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(a);
    }, n.resetColumnFilters = (l) => {
      var r, a;
      n.setColumnFilters(l ? [] : (r = (a = n.initialState) == null ? void 0 : a.columnFilters) != null ? r : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function a0(n, l, r) {
  return (n && n.autoRemove ? n.autoRemove(l, r) : !1) || typeof l > "u" || typeof l == "string" && !l;
}
const EE = (n, l, r) => r.reduce((a, u) => {
  const f = u.getValue(n);
  return a + (typeof f == "number" ? f : 0);
}, 0), wE = (n, l, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a > f || a === void 0 && f >= f) && (a = f);
  }), a;
}, TE = (n, l, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a < f || a === void 0 && f >= f) && (a = f);
  }), a;
}, OE = (n, l, r) => {
  let a, u;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = u = d) : (a > d && (a = d), u < d && (u = d)));
  }), [a, u];
}, DE = (n, l) => {
  let r = 0, a = 0;
  if (l.forEach((u) => {
    let f = u.getValue(n);
    f != null && (f = +f) >= f && (++r, a += f);
  }), r) return a / r;
}, ME = (n, l) => {
  if (!l.length)
    return;
  const r = l.map((f) => f.getValue(n));
  if (!hE(r))
    return;
  if (r.length === 1)
    return r[0];
  const a = Math.floor(r.length / 2), u = r.sort((f, d) => f - d);
  return r.length % 2 !== 0 ? u[a] : (u[a - 1] + u[a]) / 2;
}, AE = (n, l) => Array.from(new Set(l.map((r) => r.getValue(n))).values()), NE = (n, l) => new Set(l.map((r) => r.getValue(n))).size, zE = (n, l) => l.length, Od = {
  sum: EE,
  min: wE,
  max: TE,
  extent: OE,
  mean: DE,
  median: ME,
  unique: AE,
  uniqueCount: NE,
  count: zE
}, jE = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var l, r;
      return (l = (r = n.getValue()) == null || r.toString == null ? void 0 : r.toString()) != null ? l : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: Wt("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, l) => {
    n.toggleGrouping = () => {
      l.setGrouping((r) => r != null && r.includes(n.id) ? r.filter((a) => a !== n.id) : [...r ?? [], n.id]);
    }, n.getCanGroup = () => {
      var r, a;
      return ((r = n.columnDef.enableGrouping) != null ? r : !0) && ((a = l.options.enableGrouping) != null ? a : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var r;
      return (r = l.getState().grouping) == null ? void 0 : r.includes(n.id);
    }, n.getGroupedIndex = () => {
      var r;
      return (r = l.getState().grouping) == null ? void 0 : r.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const r = n.getCanGroup();
      return () => {
        r && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const r = l.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      if (typeof a == "number")
        return Od.sum;
      if (Object.prototype.toString.call(a) === "[object Date]")
        return Od.extent;
    }, n.getAggregationFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return yc(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (r = (a = l.options.aggregationFns) == null ? void 0 : a[n.columnDef.aggregationFn]) != null ? r : Od[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (l) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(l), n.resetGrouping = (l) => {
      var r, a;
      n.setGrouping(l ? [] : (r = (a = n.initialState) == null ? void 0 : a.grouping) != null ? r : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, l) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (r) => {
      if (n._groupingValuesCache.hasOwnProperty(r))
        return n._groupingValuesCache[r];
      const a = l.getColumn(r);
      return a != null && a.columnDef.getGroupingValue ? (n._groupingValuesCache[r] = a.columnDef.getGroupingValue(n.original), n._groupingValuesCache[r]) : n.getValue(r);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, l, r, a) => {
    n.getIsGrouped = () => l.getIsGrouped() && l.id === r.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && l.getIsGrouped(), n.getIsAggregated = () => {
      var u;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((u = r.subRows) != null && u.length);
    };
  }
};
function PE(n, l, r) {
  if (!(l != null && l.length) || !r)
    return n;
  const a = n.filter((f) => !l.includes(f.id));
  return r === "remove" ? a : [...l.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...a];
}
const HE = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: Wt("columnOrder", n)
  }),
  createColumn: (n, l) => {
    n.getIndex = ge((r) => [ia(l, r)], (r) => r.findIndex((a) => a.id === n.id), ve(l.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = ia(l, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const u = ia(l, r);
      return ((a = u[u.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (l) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(l), n.resetColumnOrder = (l) => {
      var r;
      n.setColumnOrder(l ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = ge(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (l, r, a) => (u) => {
      let f = [];
      if (!(l != null && l.length))
        f = u;
      else {
        const d = [...l], p = [...u];
        for (; p.length && d.length; ) {
          const m = d.shift(), y = p.findIndex((x) => x.id === m);
          y > -1 && f.push(p.splice(y, 1)[0]);
        }
        f = [...f, ...p];
      }
      return PE(f, r, a);
    }, ve(n.options, "debugTable"));
  }
}, Dd = () => ({
  left: [],
  right: []
}), UE = {
  getInitialState: (n) => ({
    columnPinning: Dd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: Wt("columnPinning", n)
  }),
  createColumn: (n, l) => {
    n.pin = (r) => {
      const a = n.getLeafColumns().map((u) => u.id).filter(Boolean);
      l.setColumnPinning((u) => {
        var f, d;
        if (r === "right") {
          var p, m;
          return {
            left: ((p = u == null ? void 0 : u.left) != null ? p : []).filter((h) => !(a != null && a.includes(h))),
            right: [...((m = u == null ? void 0 : u.right) != null ? m : []).filter((h) => !(a != null && a.includes(h))), ...a]
          };
        }
        if (r === "left") {
          var y, x;
          return {
            left: [...((y = u == null ? void 0 : u.left) != null ? y : []).filter((h) => !(a != null && a.includes(h))), ...a],
            right: ((x = u == null ? void 0 : u.right) != null ? x : []).filter((h) => !(a != null && a.includes(h)))
          };
        }
        return {
          left: ((f = u == null ? void 0 : u.left) != null ? f : []).filter((h) => !(a != null && a.includes(h))),
          right: ((d = u == null ? void 0 : u.right) != null ? d : []).filter((h) => !(a != null && a.includes(h)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((a) => {
      var u, f, d;
      return ((u = a.columnDef.enablePinning) != null ? u : !0) && ((f = (d = l.options.enableColumnPinning) != null ? d : l.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const r = n.getLeafColumns().map((p) => p.id), {
        left: a,
        right: u
      } = l.getState().columnPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => u == null ? void 0 : u.includes(p));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const u = n.getIsPinned();
      return u ? (r = (a = l.getState().columnPinning) == null || (a = a[u]) == null ? void 0 : a.indexOf(n.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (n, l) => {
    n.getCenterVisibleCells = ge(() => [n._getAllVisibleCells(), l.getState().columnPinning.left, l.getState().columnPinning.right], (r, a, u) => {
      const f = [...a ?? [], ...u ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, ve(l.options, "debugRows")), n.getLeftVisibleCells = ge(() => [n._getAllVisibleCells(), l.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ve(l.options, "debugRows")), n.getRightVisibleCells = ge(() => [n._getAllVisibleCells(), l.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ve(l.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (l) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(l), n.resetColumnPinning = (l) => {
      var r, a;
      return n.setColumnPinning(l ? Dd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : Dd());
    }, n.getIsSomeColumnsPinned = (l) => {
      var r;
      const a = n.getState().columnPinning;
      if (!l) {
        var u, f;
        return !!((u = a.left) != null && u.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[l]) != null && r.length);
    }, n.getLeftLeafColumns = ge(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (l, r) => (r ?? []).map((a) => l.find((u) => u.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getRightLeafColumns = ge(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (l, r) => (r ?? []).map((a) => l.find((u) => u.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getCenterLeafColumns = ge(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a) => {
      const u = [...r ?? [], ...a ?? []];
      return l.filter((f) => !u.includes(f.id));
    }, ve(n.options, "debugColumns"));
  }
};
function LE(n) {
  return n || (typeof document < "u" ? document : null);
}
const Bu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Md = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), $E = {
  getDefaultColumnDef: () => Bu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Md(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: Wt("columnSizing", n),
    onColumnSizingInfoChange: Wt("columnSizingInfo", n)
  }),
  createColumn: (n, l) => {
    n.getSize = () => {
      var r, a, u;
      const f = l.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : Bu.minSize, (a = f ?? n.columnDef.size) != null ? a : Bu.size), (u = n.columnDef.maxSize) != null ? u : Bu.maxSize);
    }, n.getStart = ge((r) => [r, ia(l, r), l.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((u, f) => u + f.getSize(), 0), ve(l.options, "debugColumns")), n.getAfter = ge((r) => [r, ia(l, r), l.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((u, f) => u + f.getSize(), 0), ve(l.options, "debugColumns")), n.resetSize = () => {
      l.setColumnSizing((r) => {
        let {
          [n.id]: a,
          ...u
        } = r;
        return u;
      });
    }, n.getCanResize = () => {
      var r, a;
      return ((r = n.columnDef.enableResizing) != null ? r : !0) && ((a = l.options.enableColumnResizing) != null ? a : !0);
    }, n.getIsResizing = () => l.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, l) => {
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
      const a = l.getColumn(n.column.id), u = a == null ? void 0 : a.getCanResize();
      return (f) => {
        if (!a || !u || (f.persist == null || f.persist(), Ad(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((w) => [w.column.id, w.column.getSize()]) : [[a.id, a.getSize()]], m = Ad(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, x = (w, U) => {
          typeof U == "number" && (l.setColumnSizingInfo((z) => {
            var j, A;
            const $ = l.options.columnResizeDirection === "rtl" ? -1 : 1, L = (U - ((j = z == null ? void 0 : z.startOffset) != null ? j : 0)) * $, q = Math.max(L / ((A = z == null ? void 0 : z.startSize) != null ? A : 0), -0.999999);
            return z.columnSizingStart.forEach((Z) => {
              let [J, ue] = Z;
              y[J] = Math.round(Math.max(ue + ue * q, 0) * 100) / 100;
            }), {
              ...z,
              deltaOffset: L,
              deltaPercentage: q
            };
          }), (l.options.columnResizeMode === "onChange" || w === "end") && l.setColumnSizing((z) => ({
            ...z,
            ...y
          })));
        }, h = (w) => x("move", w), S = (w) => {
          x("end", w), l.setColumnSizingInfo((U) => ({
            ...U,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = LE(r), E = {
          moveHandler: (w) => h(w.clientX),
          upHandler: (w) => {
            _ == null || _.removeEventListener("mousemove", E.moveHandler), _ == null || _.removeEventListener("mouseup", E.upHandler), S(w.clientX);
          }
        }, R = {
          moveHandler: (w) => (w.cancelable && (w.preventDefault(), w.stopPropagation()), h(w.touches[0].clientX), !1),
          upHandler: (w) => {
            var U;
            _ == null || _.removeEventListener("touchmove", R.moveHandler), _ == null || _.removeEventListener("touchend", R.upHandler), w.cancelable && (w.preventDefault(), w.stopPropagation()), S((U = w.touches[0]) == null ? void 0 : U.clientX);
          }
        }, T = VE() ? {
          passive: !1
        } : !1;
        Ad(f) ? (_ == null || _.addEventListener("touchmove", R.moveHandler, T), _ == null || _.addEventListener("touchend", R.upHandler, T)) : (_ == null || _.addEventListener("mousemove", E.moveHandler, T), _ == null || _.addEventListener("mouseup", E.upHandler, T)), l.setColumnSizingInfo((w) => ({
          ...w,
          startOffset: m,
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
    n.setColumnSizing = (l) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(l), n.setColumnSizingInfo = (l) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(l), n.resetColumnSizing = (l) => {
      var r;
      n.setColumnSizing(l ? {} : (r = n.initialState.columnSizing) != null ? r : {});
    }, n.resetHeaderSizeInfo = (l) => {
      var r;
      n.setColumnSizingInfo(l ? Md() : (r = n.initialState.columnSizingInfo) != null ? r : Md());
    }, n.getTotalSize = () => {
      var l, r;
      return (l = (r = n.getHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? l : 0;
    }, n.getLeftTotalSize = () => {
      var l, r;
      return (l = (r = n.getLeftHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? l : 0;
    }, n.getCenterTotalSize = () => {
      var l, r;
      return (l = (r = n.getCenterHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? l : 0;
    }, n.getRightTotalSize = () => {
      var l, r;
      return (l = (r = n.getRightHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, u) => a + u.getSize(), 0)) != null ? l : 0;
    };
  }
};
let Iu = null;
function VE() {
  if (typeof Iu == "boolean") return Iu;
  let n = !1;
  try {
    const l = {
      get passive() {
        return n = !0, !1;
      }
    }, r = () => {
    };
    window.addEventListener("test", r, l), window.removeEventListener("test", r);
  } catch {
    n = !1;
  }
  return Iu = n, Iu;
}
function Ad(n) {
  return n.type === "touchstart";
}
const BE = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: Wt("columnVisibility", n)
  }),
  createColumn: (n, l) => {
    n.toggleVisibility = (r) => {
      n.getCanHide() && l.setColumnVisibility((a) => ({
        ...a,
        [n.id]: r ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var r, a;
      const u = n.columns;
      return (r = u.length ? u.some((f) => f.getIsVisible()) : (a = l.getState().columnVisibility) == null ? void 0 : a[n.id]) != null ? r : !0;
    }, n.getCanHide = () => {
      var r, a;
      return ((r = n.columnDef.enableHiding) != null ? r : !0) && ((a = l.options.enableHiding) != null ? a : !0);
    }, n.getToggleVisibilityHandler = () => (r) => {
      n.toggleVisibility == null || n.toggleVisibility(r.target.checked);
    };
  },
  createRow: (n, l) => {
    n._getAllVisibleCells = ge(() => [n.getAllCells(), l.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), ve(l.options, "debugRows")), n.getVisibleCells = ge(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, u) => [...r, ...a, ...u], ve(l.options, "debugRows"));
  },
  createTable: (n) => {
    const l = (r, a) => ge(() => [a(), a().filter((u) => u.getIsVisible()).map((u) => u.id).join("_")], (u) => u.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ve(n.options, "debugColumns"));
    n.getVisibleFlatColumns = l("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = l("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = l("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = l("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = l("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (r) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(r), n.resetColumnVisibility = (r) => {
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
function ia(n, l) {
  return l ? l === "center" ? n.getCenterVisibleLeafColumns() : l === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const IE = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, GE = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: Wt("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (l) => {
      var r;
      const a = (r = n.getCoreRowModel().flatRows[0]) == null || (r = r._getAllCellsByColumnId()[l.id]) == null ? void 0 : r.getValue();
      return typeof a == "string" || typeof a == "number";
    }
  }),
  createColumn: (n, l) => {
    n.getCanGlobalFilter = () => {
      var r, a, u, f;
      return ((r = n.columnDef.enableGlobalFilter) != null ? r : !0) && ((a = l.options.enableGlobalFilter) != null ? a : !0) && ((u = l.options.enableFilters) != null ? u : !0) && ((f = l.options.getColumnCanGlobalFilter == null ? void 0 : l.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => Si.includesString, n.getGlobalFilterFn = () => {
      var l, r;
      const {
        globalFilterFn: a
      } = n.options;
      return yc(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (l = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? l : Si[a];
    }, n.setGlobalFilter = (l) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(l);
    }, n.resetGlobalFilter = (l) => {
      n.setGlobalFilter(l ? void 0 : n.initialState.globalFilter);
    };
  }
}, qE = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: Wt("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let l = !1, r = !1;
    n._autoResetExpanded = () => {
      var a, u;
      if (!l) {
        n._queue(() => {
          l = !0;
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
  createRow: (n, l) => {
    n.toggleExpanded = (r) => {
      l.setExpanded((a) => {
        var u;
        const f = a === !0 ? !0 : !!(a != null && a[n.id]);
        let d = {};
        if (a === !0 ? Object.keys(l.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = a, r = (u = r) != null ? u : !f, !f && r)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !r) {
          const {
            [n.id]: p,
            ...m
          } = d;
          return m;
        }
        return a;
      });
    }, n.getIsExpanded = () => {
      var r;
      const a = l.getState().expanded;
      return !!((r = l.options.getIsRowExpanded == null ? void 0 : l.options.getIsRowExpanded(n)) != null ? r : a === !0 || a != null && a[n.id]);
    }, n.getCanExpand = () => {
      var r, a, u;
      return (r = l.options.getRowCanExpand == null ? void 0 : l.options.getRowCanExpand(n)) != null ? r : ((a = l.options.enableExpanding) != null ? a : !0) && !!((u = n.subRows) != null && u.length);
    }, n.getIsAllParentsExpanded = () => {
      let r = !0, a = n;
      for (; r && a.parentId; )
        a = l.getRow(a.parentId, !0), r = a.getIsExpanded();
      return r;
    }, n.getToggleExpandedHandler = () => {
      const r = n.getCanExpand();
      return () => {
        r && n.toggleExpanded();
      };
    };
  }
}, ep = 0, tp = 10, Nd = () => ({
  pageIndex: ep,
  pageSize: tp
}), FE = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Nd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: Wt("pagination", n)
  }),
  createTable: (n) => {
    let l = !1, r = !1;
    n._autoResetPageIndex = () => {
      var a, u;
      if (!l) {
        n._queue(() => {
          l = !0;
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
      const u = (f) => cl(a, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(u);
    }, n.resetPagination = (a) => {
      var u;
      n.setPagination(a ? Nd() : (u = n.initialState.pagination) != null ? u : Nd());
    }, n.setPageIndex = (a) => {
      n.setPagination((u) => {
        let f = cl(a, u.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...u,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (a) => {
      var u, f;
      n.setPageIndex(a ? ep : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? u : ep);
    }, n.resetPageSize = (a) => {
      var u, f;
      n.setPageSize(a ? tp : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? u : tp);
    }, n.setPageSize = (a) => {
      n.setPagination((u) => {
        const f = Math.max(1, cl(a, u.pageSize)), d = u.pageSize * u.pageIndex, p = Math.floor(d / f);
        return {
          ...u,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (a) => n.setPagination((u) => {
      var f;
      let d = cl(a, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...u,
        pageCount: d
      };
    }), n.getPageOptions = ge(() => [n.getPageCount()], (a) => {
      let u = [];
      return a && a > 0 && (u = [...new Array(a)].fill(null).map((f, d) => d)), u;
    }, ve(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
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
}, zd = () => ({
  top: [],
  bottom: []
}), kE = {
  getInitialState: (n) => ({
    rowPinning: zd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: Wt("rowPinning", n)
  }),
  createRow: (n, l) => {
    n.pin = (r, a, u) => {
      const f = a ? n.getLeafRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], d = u ? n.getParentRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      l.setRowPinning((m) => {
        var y, x;
        if (r === "bottom") {
          var h, S;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((R) => !(p != null && p.has(R))),
            bottom: [...((S = m == null ? void 0 : m.bottom) != null ? S : []).filter((R) => !(p != null && p.has(R))), ...Array.from(p)]
          };
        }
        if (r === "top") {
          var _, E;
          return {
            top: [...((_ = m == null ? void 0 : m.top) != null ? _ : []).filter((R) => !(p != null && p.has(R))), ...Array.from(p)],
            bottom: ((E = m == null ? void 0 : m.bottom) != null ? E : []).filter((R) => !(p != null && p.has(R)))
          };
        }
        return {
          top: ((y = m == null ? void 0 : m.top) != null ? y : []).filter((R) => !(p != null && p.has(R))),
          bottom: ((x = m == null ? void 0 : m.bottom) != null ? x : []).filter((R) => !(p != null && p.has(R)))
        };
      });
    }, n.getCanPin = () => {
      var r;
      const {
        enableRowPinning: a,
        enablePinning: u
      } = l.options;
      return typeof a == "function" ? a(n) : (r = a ?? u) != null ? r : !0;
    }, n.getIsPinned = () => {
      const r = [n.id], {
        top: a,
        bottom: u
      } = l.getState().rowPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => u == null ? void 0 : u.includes(p));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const u = n.getIsPinned();
      if (!u) return -1;
      const f = (r = u === "top" ? l.getTopRows() : l.getBottomRows()) == null ? void 0 : r.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (a = f == null ? void 0 : f.indexOf(n.id)) != null ? a : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (l) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(l), n.resetRowPinning = (l) => {
      var r, a;
      return n.setRowPinning(l ? zd() : (r = (a = n.initialState) == null ? void 0 : a.rowPinning) != null ? r : zd());
    }, n.getIsSomeRowsPinned = (l) => {
      var r;
      const a = n.getState().rowPinning;
      if (!l) {
        var u, f;
        return !!((u = a.top) != null && u.length || (f = a.bottom) != null && f.length);
      }
      return !!((r = a[l]) != null && r.length);
    }, n._getPinnedRows = (l, r, a) => {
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
        (r ?? []).map((d) => l.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: a
      }));
    }, n.getTopRows = ge(() => [n.getRowModel().rows, n.getState().rowPinning.top], (l, r) => n._getPinnedRows(l, r, "top"), ve(n.options, "debugRows")), n.getBottomRows = ge(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (l, r) => n._getPinnedRows(l, r, "bottom"), ve(n.options, "debugRows")), n.getCenterRows = ge(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (l, r, a) => {
      const u = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return l.filter((f) => !u.has(f.id));
    }, ve(n.options, "debugRows"));
  }
}, YE = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: Wt("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (l) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(l), n.resetRowSelection = (l) => {
      var r;
      return n.setRowSelection(l ? {} : (r = n.initialState.rowSelection) != null ? r : {});
    }, n.toggleAllRowsSelected = (l) => {
      n.setRowSelection((r) => {
        l = typeof l < "u" ? l : !n.getIsAllRowsSelected();
        const a = {
          ...r
        }, u = n.getPreGroupedRowModel().flatRows;
        return l ? u.forEach((f) => {
          f.getCanSelect() && (a[f.id] = !0);
        }) : u.forEach((f) => {
          delete a[f.id];
        }), a;
      });
    }, n.toggleAllPageRowsSelected = (l) => n.setRowSelection((r) => {
      const a = typeof l < "u" ? l : !n.getIsAllPageRowsSelected(), u = {
        ...r
      };
      return n.getRowModel().rows.forEach((f) => {
        np(u, f.id, a, !0, n);
      }), u;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = ge(() => [n.getState().rowSelection, n.getCoreRowModel()], (l, r) => Object.keys(l).length ? jd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getFilteredSelectedRowModel = ge(() => [n.getState().rowSelection, n.getFilteredRowModel()], (l, r) => Object.keys(l).length ? jd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getGroupedSelectedRowModel = ge(() => [n.getState().rowSelection, n.getSortedRowModel()], (l, r) => Object.keys(l).length ? jd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const l = n.getFilteredRowModel().flatRows, {
        rowSelection: r
      } = n.getState();
      let a = !!(l.length && Object.keys(r).length);
      return a && l.some((u) => u.getCanSelect() && !r[u.id]) && (a = !1), a;
    }, n.getIsAllPageRowsSelected = () => {
      const l = n.getPaginationRowModel().flatRows.filter((u) => u.getCanSelect()), {
        rowSelection: r
      } = n.getState();
      let a = !!l.length;
      return a && l.some((u) => !r[u.id]) && (a = !1), a;
    }, n.getIsSomeRowsSelected = () => {
      var l;
      const r = Object.keys((l = n.getState().rowSelection) != null ? l : {}).length;
      return r > 0 && r < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const l = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : l.filter((r) => r.getCanSelect()).some((r) => r.getIsSelected() || r.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (l) => {
      n.toggleAllRowsSelected(l.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (l) => {
      n.toggleAllPageRowsSelected(l.target.checked);
    };
  },
  createRow: (n, l) => {
    n.toggleSelected = (r, a) => {
      const u = n.getIsSelected();
      l.setRowSelection((f) => {
        var d;
        if (r = typeof r < "u" ? r : !u, n.getCanSelect() && u === r)
          return f;
        const p = {
          ...f
        };
        return np(p, n.id, r, (d = a == null ? void 0 : a.selectChildren) != null ? d : !0, l), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return Hp(n, r);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return ip(n, r) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return ip(n, r) === "all";
    }, n.getCanSelect = () => {
      var r;
      return typeof l.options.enableRowSelection == "function" ? l.options.enableRowSelection(n) : (r = l.options.enableRowSelection) != null ? r : !0;
    }, n.getCanSelectSubRows = () => {
      var r;
      return typeof l.options.enableSubRowSelection == "function" ? l.options.enableSubRowSelection(n) : (r = l.options.enableSubRowSelection) != null ? r : !0;
    }, n.getCanMultiSelect = () => {
      var r;
      return typeof l.options.enableMultiRowSelection == "function" ? l.options.enableMultiRowSelection(n) : (r = l.options.enableMultiRowSelection) != null ? r : !0;
    }, n.getToggleSelectedHandler = () => {
      const r = n.getCanSelect();
      return (a) => {
        var u;
        r && n.toggleSelected((u = a.target) == null ? void 0 : u.checked);
      };
    };
  }
}, np = (n, l, r, a, u) => {
  var f;
  const d = u.getRow(l, !0);
  r ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[l] = !0)) : delete n[l], a && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => np(n, p.id, r, a, u));
};
function jd(n, l) {
  const r = n.getState().rowSelection, a = [], u = {}, f = function(d, p) {
    return d.map((m) => {
      var y;
      const x = Hp(m, r);
      if (x && (a.push(m), u[m.id] = m), (y = m.subRows) != null && y.length && (m = {
        ...m,
        subRows: f(m.subRows)
      }), x)
        return m;
    }).filter(Boolean);
  };
  return {
    rows: f(l.rows),
    flatRows: a,
    rowsById: u
  };
}
function Hp(n, l) {
  var r;
  return (r = l[n.id]) != null ? r : !1;
}
function ip(n, l, r) {
  var a;
  if (!((a = n.subRows) != null && a.length)) return !1;
  let u = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !u) && (d.getCanSelect() && (Hp(d, l) ? f = !0 : u = !1), d.subRows && d.subRows.length)) {
      const p = ip(d, l);
      p === "all" ? f = !0 : (p === "some" && (f = !0), u = !1);
    }
  }), u ? "all" : f ? "some" : !1;
}
const lp = /([0-9]+)/gm, KE = (n, l, r) => OS(dl(n.getValue(r)).toLowerCase(), dl(l.getValue(r)).toLowerCase()), XE = (n, l, r) => OS(dl(n.getValue(r)), dl(l.getValue(r))), ZE = (n, l, r) => Up(dl(n.getValue(r)).toLowerCase(), dl(l.getValue(r)).toLowerCase()), QE = (n, l, r) => Up(dl(n.getValue(r)), dl(l.getValue(r))), JE = (n, l, r) => {
  const a = n.getValue(r), u = l.getValue(r);
  return a > u ? 1 : a < u ? -1 : 0;
}, WE = (n, l, r) => Up(n.getValue(r), l.getValue(r));
function Up(n, l) {
  return n === l ? 0 : n > l ? 1 : -1;
}
function dl(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function OS(n, l) {
  const r = n.split(lp).filter(Boolean), a = l.split(lp).filter(Boolean);
  for (; r.length && a.length; ) {
    const u = r.shift(), f = a.shift(), d = parseInt(u, 10), p = parseInt(f, 10), m = [d, p].sort();
    if (isNaN(m[0])) {
      if (u > f)
        return 1;
      if (f > u)
        return -1;
      continue;
    }
    if (isNaN(m[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return r.length - a.length;
}
const Jr = {
  alphanumeric: KE,
  alphanumericCaseSensitive: XE,
  text: ZE,
  textCaseSensitive: QE,
  datetime: JE,
  basic: WE
}, ew = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: Wt("sorting", n),
    isMultiSortEvent: (l) => l.shiftKey
  }),
  createColumn: (n, l) => {
    n.getAutoSortingFn = () => {
      const r = l.getFilteredRowModel().flatRows.slice(10);
      let a = !1;
      for (const u of r) {
        const f = u == null ? void 0 : u.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return Jr.datetime;
        if (typeof f == "string" && (a = !0, f.split(lp).length > 1))
          return Jr.alphanumeric;
      }
      return a ? Jr.text : Jr.basic;
    }, n.getAutoSortDir = () => {
      const r = l.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return yc(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (r = (a = l.options.sortingFns) == null ? void 0 : a[n.columnDef.sortingFn]) != null ? r : Jr[n.columnDef.sortingFn];
    }, n.toggleSorting = (r, a) => {
      const u = n.getNextSortingOrder(), f = typeof r < "u" && r !== null;
      l.setSorting((d) => {
        const p = d == null ? void 0 : d.find((_) => _.id === n.id), m = d == null ? void 0 : d.findIndex((_) => _.id === n.id);
        let y = [], x, h = f ? r : u === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? p ? x = "toggle" : x = "add" : d != null && d.length && m !== d.length - 1 ? x = "replace" : p ? x = "toggle" : x = "replace", x === "toggle" && (f || u || (x = "remove")), x === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: h
          }], y.splice(0, y.length - ((S = l.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else x === "toggle" ? y = d.map((_) => _.id === n.id ? {
          ..._,
          desc: h
        } : _) : x === "remove" ? y = d.filter((_) => _.id !== n.id) : y = [{
          id: n.id,
          desc: h
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var r, a;
      return ((r = (a = n.columnDef.sortDescFirst) != null ? a : l.options.sortDescFirst) != null ? r : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (r) => {
      var a, u;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((a = l.options.enableSortingRemoval) == null || a) && // If enableSortRemove, enable in general
      (!(r && (u = l.options.enableMultiRemove) != null) || u) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var r, a;
      return ((r = n.columnDef.enableSorting) != null ? r : !0) && ((a = l.options.enableSorting) != null ? a : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var r, a;
      return (r = (a = n.columnDef.enableMultiSort) != null ? a : l.options.enableMultiSort) != null ? r : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var r;
      const a = (r = l.getState().sorting) == null ? void 0 : r.find((u) => u.id === n.id);
      return a ? a.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var r, a;
      return (r = (a = l.getState().sorting) == null ? void 0 : a.findIndex((u) => u.id === n.id)) != null ? r : -1;
    }, n.clearSorting = () => {
      l.setSorting((r) => r != null && r.length ? r.filter((a) => a.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const r = n.getCanSort();
      return (a) => {
        r && (a.persist == null || a.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? l.options.isMultiSortEvent == null ? void 0 : l.options.isMultiSortEvent(a) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (l) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(l), n.resetSorting = (l) => {
      var r, a;
      n.setSorting(l ? [] : (r = (a = n.initialState) == null ? void 0 : a.sorting) != null ? r : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, tw = [
  bE,
  BE,
  HE,
  UE,
  _E,
  RE,
  IE,
  //depends on ColumnFaceting
  GE,
  //depends on ColumnFiltering
  ew,
  jE,
  //depends on RowSorting
  qE,
  FE,
  kE,
  YE,
  $E
];
function nw(n) {
  var l, r;
  const a = [...tw, ...(l = n._features) != null ? l : []];
  let u = {
    _features: a
  };
  const f = u._features.reduce((S, _) => Object.assign(S, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(u)), {}), d = (S) => u.options.mergeOptions ? u.options.mergeOptions(f, S) : {
    ...f,
    ...S
  };
  let m = {
    ...{},
    ...(r = n.initialState) != null ? r : {}
  };
  u._features.forEach((S) => {
    var _;
    m = (_ = S.getInitialState == null ? void 0 : S.getInitialState(m)) != null ? _ : m;
  });
  const y = [];
  let x = !1;
  const h = {
    _features: a,
    options: {
      ...f,
      ...n
    },
    initialState: m,
    _queue: (S) => {
      y.push(S), x || (x = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        x = !1;
      }).catch((_) => setTimeout(() => {
        throw _;
      })));
    },
    reset: () => {
      u.setState(u.initialState);
    },
    setOptions: (S) => {
      const _ = cl(S, u.options);
      u.options = d(_);
    },
    getState: () => u.options.state,
    setState: (S) => {
      u.options.onStateChange == null || u.options.onStateChange(S);
    },
    _getRowId: (S, _, E) => {
      var R;
      return (R = u.options.getRowId == null ? void 0 : u.options.getRowId(S, _, E)) != null ? R : `${E ? [E.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (u._getCoreRowModel || (u._getCoreRowModel = u.options.getCoreRowModel(u)), u._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => u.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, _) => {
      let E = (_ ? u.getPrePaginationRowModel() : u.getRowModel()).rowsById[S];
      if (!E && (E = u.getCoreRowModel().rowsById[S], !E))
        throw new Error();
      return E;
    },
    _getDefaultColumnDef: ge(() => [u.options.defaultColumn], (S) => {
      var _;
      return S = (_ = S) != null ? _ : {}, {
        header: (E) => {
          const R = E.header.column.columnDef;
          return R.accessorKey ? R.accessorKey : R.accessorFn ? R.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (E) => {
          var R, T;
          return (R = (T = E.renderValue()) == null || T.toString == null ? void 0 : T.toString()) != null ? R : null;
        },
        ...u._features.reduce((E, R) => Object.assign(E, R.getDefaultColumnDef == null ? void 0 : R.getDefaultColumnDef()), {}),
        ...S
      };
    }, ve(n, "debugColumns")),
    _getColumnDefs: () => u.options.columns,
    getAllColumns: ge(() => [u._getColumnDefs()], (S) => {
      const _ = function(E, R, T) {
        return T === void 0 && (T = 0), E.map((w) => {
          const U = xE(u, w, T, R), z = w;
          return U.columns = z.columns ? _(z.columns, U, T + 1) : [], U;
        });
      };
      return _(S);
    }, ve(n, "debugColumns")),
    getAllFlatColumns: ge(() => [u.getAllColumns()], (S) => S.flatMap((_) => _.getFlatColumns()), ve(n, "debugColumns")),
    _getAllFlatColumnsById: ge(() => [u.getAllFlatColumns()], (S) => S.reduce((_, E) => (_[E.id] = E, _), {}), ve(n, "debugColumns")),
    getAllLeafColumns: ge(() => [u.getAllColumns(), u._getOrderColumnsFn()], (S, _) => {
      let E = S.flatMap((R) => R.getLeafColumns());
      return _(E);
    }, ve(n, "debugColumns")),
    getColumn: (S) => u._getAllFlatColumnsById()[S]
  };
  Object.assign(u, h);
  for (let S = 0; S < u._features.length; S++) {
    const _ = u._features[S];
    _ == null || _.createTable == null || _.createTable(u);
  }
  return u;
}
function iw() {
  return (n) => ge(() => [n.options.data], (l) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(u, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let y = 0; y < u.length; y++) {
        const x = CE(n, n._getRowId(u[y], y, d), u[y], y, f, void 0, d == null ? void 0 : d.id);
        if (r.flatRows.push(x), r.rowsById[x.id] = x, p.push(x), n.options.getSubRows) {
          var m;
          x.originalSubRows = n.options.getSubRows(u[y], y), (m = x.originalSubRows) != null && m.length && (x.subRows = a(x.originalSubRows, f + 1, x));
        }
      }
      return p;
    };
    return r.rows = a(l), r;
  }, ve(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function u0(n, l) {
  return n ? lw(n) ? /* @__PURE__ */ v.createElement(n, l) : n : null;
}
function lw(n) {
  return ow(n) || typeof n == "function" || rw(n);
}
function ow(n) {
  return typeof n == "function" && (() => {
    const l = Object.getPrototypeOf(n);
    return l.prototype && l.prototype.isReactComponent;
  })();
}
function rw(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function aw(n) {
  const l = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [r] = v.useState(() => ({
    current: nw(l)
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
const uw = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), DS = (...n) => n.filter((l, r, a) => !!l && l.trim() !== "" && a.indexOf(l) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var cw = {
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
const sw = v.forwardRef(
  ({
    color: n = "currentColor",
    size: l = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => v.createElement(
    "svg",
    {
      ref: m,
      ...cw,
      width: l,
      height: l,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(l) : r,
      className: DS("lucide", u),
      ...p
    },
    [
      ...d.map(([y, x]) => v.createElement(y, x)),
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
const wi = (n, l) => {
  const r = v.forwardRef(
    ({ className: a, ...u }, f) => v.createElement(sw, {
      ref: f,
      iconNode: l,
      className: DS(`lucide-${uw(n)}`, a),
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
const fw = wi("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dw = wi("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pw = wi("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mw = wi("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gw = wi("Ellipsis", [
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
const vw = wi("PanelRightClose", [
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
const hw = wi("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yw = wi("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sw = wi("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), xw = {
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
  responseInvalid: "The service returned an invalid response."
}, bw = {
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
  responseInvalid: "サービスから不正な応答が返されました。"
}, Cw = {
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
  responseInvalid: "服务返回了不合法的响应。"
}, _w = { "en-US": xw, "zh-CN": Cw, "ja-JP": bw };
function Rw(n) {
  const l = n.trim().toLowerCase();
  return l === "zh" || l.startsWith("zh-") ? "zh-CN" : l === "ja" || l.startsWith("ja-") ? "ja-JP" : "en-US";
}
function Ew(n) {
  const l = Rw(n), r = _w[l], a = new Intl.NumberFormat(l);
  return {
    locale: l,
    text(u, f = {}) {
      return Object.entries(f).reduce((d, [p, m]) => d.replaceAll(`{${p}}`, String(m)), r[u]);
    },
    number(u) {
      return a.format(u);
    }
  };
}
function ww(n, l) {
  const r = v.createContext(l), a = (f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(r.Provider, { value: m, children: d });
  };
  a.displayName = n + "Provider";
  function u(f) {
    const d = v.useContext(r);
    if (d) return d;
    if (l !== void 0) return l;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [a, u];
}
function MS(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d), m = r.length;
    r = [...r, d];
    const y = (h) => {
      var w;
      const { scope: S, children: _, ...E } = h, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ b.jsx(R.Provider, { value: T, children: _ });
    };
    y.displayName = f + "Provider";
    function x(h, S) {
      var R;
      const _ = ((R = S == null ? void 0 : S[n]) == null ? void 0 : R[m]) || p, E = v.useContext(_);
      if (E) return E;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [y, x];
  }
  const u = () => {
    const f = r.map((d) => v.createContext(d));
    return function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    };
  };
  return u.scopeName = n, [a, Tw(u, ...l)];
}
function Tw(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = () => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = l.scopeName, r;
}
function c0(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
function AS(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = c0(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : c0(n[u], null);
        }
      };
  };
}
function Ti(...n) {
  return v.useCallback(AS(...n), n);
}
function bi(n, l, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(u) {
    if (n == null || n(u), r === !1 || !u.defaultPrevented)
      return l == null ? void 0 : l(u);
  };
}
var cc = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, Ow = $t[" useId ".trim().toString()] || (() => {
}), Dw = 0;
function Pd(n) {
  const [l, r] = v.useState(Ow());
  return cc(() => {
    r((a) => a ?? String(Dw++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
function Zo(n) {
  const l = v.useRef(n);
  return v.useEffect(() => {
    l.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }, []);
}
function Mw({
  prop: n,
  defaultProp: l,
  onChange: r = () => {
  }
}) {
  const [a, u] = Aw({ defaultProp: l, onChange: r }), f = n !== void 0, d = f ? n : a, p = Zo(r), m = v.useCallback(
    (y) => {
      if (f) {
        const h = typeof y == "function" ? y(n) : y;
        h !== n && p(h);
      } else
        u(y);
    },
    [f, n, u, p]
  );
  return [d, m];
}
function Aw({
  defaultProp: n,
  onChange: l
}) {
  const r = v.useState(n), [a] = r, u = v.useRef(a), f = Zo(l);
  return v.useEffect(() => {
    u.current !== a && (f(a), u.current = a);
  }, [a, u, f]), r;
}
var en = rS();
const Nw = /* @__PURE__ */ oS(en);
// @__NO_SIDE_EFFECTS__
function NS(n) {
  const l = /* @__PURE__ */ zw(n), r = v.forwardRef((a, u) => {
    const { children: f, ...d } = a, p = v.Children.toArray(f), m = p.find(Pw);
    if (m) {
      const y = m.props.children, x = p.map((h) => h === m ? v.Children.count(y) > 1 ? v.Children.only(null) : v.isValidElement(y) ? y.props.children : null : h);
      return /* @__PURE__ */ b.jsx(l, { ...d, ref: u, children: v.isValidElement(y) ? v.cloneElement(y, void 0, x) : null });
    }
    return /* @__PURE__ */ b.jsx(l, { ...d, ref: u, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function zw(n) {
  const l = v.forwardRef((r, a) => {
    const { children: u, ...f } = r;
    if (v.isValidElement(u)) {
      const d = Uw(u), p = Hw(f, u.props);
      return u.type !== v.Fragment && (p.ref = a ? AS(a, d) : d), v.cloneElement(u, p);
    }
    return v.Children.count(u) > 1 ? v.Children.only(null) : null;
  });
  return l.displayName = `${n}.SlotClone`, l;
}
var zS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function jw(n) {
  const l = ({ children: r }) => /* @__PURE__ */ b.jsx(b.Fragment, { children: r });
  return l.displayName = `${n}.Slottable`, l.__radixId = zS, l;
}
function Pw(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === zS;
}
function Hw(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      f(...p), u(...p);
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" && (r[a] = [u, f].filter(Boolean).join(" "));
  }
  return { ...n, ...r };
}
function Uw(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Lw = [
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
], Oi = Lw.reduce((n, l) => {
  const r = /* @__PURE__ */ NS(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function $w(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
function Vw(n) {
  const l = v.useRef(n);
  return v.useEffect(() => {
    l.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }, []);
}
function Bw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Vw(n);
  v.useEffect(() => {
    const a = (u) => {
      u.key === "Escape" && r(u);
    };
    return l.addEventListener("keydown", a, { capture: !0 }), () => l.removeEventListener("keydown", a, { capture: !0 });
  }, [r, l]);
}
var Iw = "DismissableLayer", op = "dismissableLayer.update", Gw = "dismissableLayer.pointerDownOutside", qw = "dismissableLayer.focusOutside", s0, jS = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), PS = v.forwardRef(
  (n, l) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: u,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: p,
      ...m
    } = n, y = v.useContext(jS), [x, h] = v.useState(null), S = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = v.useState({}), E = Ti(l, (L) => h(L)), R = Array.from(y.layers), [T] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), w = R.indexOf(T), U = x ? R.indexOf(x) : -1, z = y.layersWithOutsidePointerEventsDisabled.size > 0, j = U >= w, A = Yw((L) => {
      const q = L.target, Z = [...y.branches].some((J) => J.contains(q));
      !j || Z || (u == null || u(L), d == null || d(L), L.defaultPrevented || p == null || p());
    }, S), $ = Kw((L) => {
      const q = L.target;
      [...y.branches].some((J) => J.contains(q)) || (f == null || f(L), d == null || d(L), L.defaultPrevented || p == null || p());
    }, S);
    return Bw((L) => {
      U === y.layers.size - 1 && (a == null || a(L), !L.defaultPrevented && p && (L.preventDefault(), p()));
    }, S), v.useEffect(() => {
      if (x)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (s0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(x)), y.layers.add(x), f0(), () => {
          r && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = s0);
        };
    }, [x, S, r, y]), v.useEffect(() => () => {
      x && (y.layers.delete(x), y.layersWithOutsidePointerEventsDisabled.delete(x), f0());
    }, [x, y]), v.useEffect(() => {
      const L = () => _({});
      return document.addEventListener(op, L), () => document.removeEventListener(op, L);
    }, []), /* @__PURE__ */ b.jsx(
      Oi.div,
      {
        ...m,
        ref: E,
        style: {
          pointerEvents: z ? j ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: bi(n.onFocusCapture, $.onFocusCapture),
        onBlurCapture: bi(n.onBlurCapture, $.onBlurCapture),
        onPointerDownCapture: bi(
          n.onPointerDownCapture,
          A.onPointerDownCapture
        )
      }
    );
  }
);
PS.displayName = Iw;
var Fw = "DismissableLayerBranch", kw = v.forwardRef((n, l) => {
  const r = v.useContext(jS), a = v.useRef(null), u = Ti(l, a);
  return v.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ b.jsx(Oi.div, { ...n, ref: u });
});
kw.displayName = Fw;
function Yw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Zo(n), a = v.useRef(!1), u = v.useRef(() => {
  });
  return v.useEffect(() => {
    const f = (p) => {
      if (p.target && !a.current) {
        let m = function() {
          HS(
            Gw,
            r,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: p };
        p.pointerType === "touch" ? (l.removeEventListener("click", u.current), u.current = m, l.addEventListener("click", u.current, { once: !0 })) : m();
      } else
        l.removeEventListener("click", u.current);
      a.current = !1;
    }, d = window.setTimeout(() => {
      l.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(d), l.removeEventListener("pointerdown", f), l.removeEventListener("click", u.current);
    };
  }, [l, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => a.current = !0
  };
}
function Kw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Zo(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const u = (f) => {
      f.target && !a.current && HS(qw, r, { originalEvent: f }, {
        discrete: !1
      });
    };
    return l.addEventListener("focusin", u), () => l.removeEventListener("focusin", u);
  }, [l, r]), {
    onFocusCapture: () => a.current = !0,
    onBlurCapture: () => a.current = !1
  };
}
function f0() {
  const n = new CustomEvent(op);
  document.dispatchEvent(n);
}
function HS(n, l, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  l && u.addEventListener(n, l, { once: !0 }), a ? $w(u, f) : u.dispatchEvent(f);
}
var Hd = "focusScope.autoFocusOnMount", Ud = "focusScope.autoFocusOnUnmount", d0 = { bubbles: !1, cancelable: !0 }, Xw = "FocusScope", US = v.forwardRef((n, l) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: u,
    onUnmountAutoFocus: f,
    ...d
  } = n, [p, m] = v.useState(null), y = Zo(u), x = Zo(f), h = v.useRef(null), S = Ti(l, (R) => m(R)), _ = v.useRef({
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
        const j = z.target;
        p.contains(j) ? h.current = j : ul(h.current, { select: !0 });
      }, T = function(z) {
        if (_.paused || !p) return;
        const j = z.relatedTarget;
        j !== null && (p.contains(j) || ul(h.current, { select: !0 }));
      }, w = function(z) {
        if (document.activeElement === document.body)
          for (const A of z)
            A.removedNodes.length > 0 && ul(p);
      };
      document.addEventListener("focusin", R), document.addEventListener("focusout", T);
      const U = new MutationObserver(w);
      return p && U.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", R), document.removeEventListener("focusout", T), U.disconnect();
      };
    }
  }, [a, p, _.paused]), v.useEffect(() => {
    if (p) {
      m0.add(_);
      const R = document.activeElement;
      if (!p.contains(R)) {
        const w = new CustomEvent(Hd, d0);
        p.addEventListener(Hd, y), p.dispatchEvent(w), w.defaultPrevented || (Zw(tT(LS(p)), { select: !0 }), document.activeElement === R && ul(p));
      }
      return () => {
        p.removeEventListener(Hd, y), setTimeout(() => {
          const w = new CustomEvent(Ud, d0);
          p.addEventListener(Ud, x), p.dispatchEvent(w), w.defaultPrevented || ul(R ?? document.body, { select: !0 }), p.removeEventListener(Ud, x), m0.remove(_);
        }, 0);
      };
    }
  }, [p, y, x, _]);
  const E = v.useCallback(
    (R) => {
      if (!r && !a || _.paused) return;
      const T = R.key === "Tab" && !R.altKey && !R.ctrlKey && !R.metaKey, w = document.activeElement;
      if (T && w) {
        const U = R.currentTarget, [z, j] = Qw(U);
        z && j ? !R.shiftKey && w === j ? (R.preventDefault(), r && ul(z, { select: !0 })) : R.shiftKey && w === z && (R.preventDefault(), r && ul(j, { select: !0 })) : w === U && R.preventDefault();
      }
    },
    [r, a, _.paused]
  );
  return /* @__PURE__ */ b.jsx(Oi.div, { tabIndex: -1, ...d, ref: S, onKeyDown: E });
});
US.displayName = Xw;
function Zw(n, { select: l = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (ul(a, { select: l }), document.activeElement !== r) return;
}
function Qw(n) {
  const l = LS(n), r = p0(l, n), a = p0(l.reverse(), n);
  return [r, a];
}
function LS(n) {
  const l = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const u = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || u ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) l.push(r.currentNode);
  return l;
}
function p0(n, l) {
  for (const r of n)
    if (!Jw(r, { upTo: l })) return r;
}
function Jw(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function Ww(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function ul(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const r = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== r && Ww(n) && l && n.select();
  }
}
var m0 = eT();
function eT() {
  let n = [];
  return {
    add(l) {
      const r = n[0];
      l !== r && (r == null || r.pause()), n = g0(n, l), n.unshift(l);
    },
    remove(l) {
      var r;
      n = g0(n, l), (r = n[0]) == null || r.resume();
    }
  };
}
function g0(n, l) {
  const r = [...n], a = r.indexOf(l);
  return a !== -1 && r.splice(a, 1), r;
}
function tT(n) {
  return n.filter((l) => l.tagName !== "A");
}
var nT = "Portal", $S = v.forwardRef((n, l) => {
  var p;
  const { container: r, ...a } = n, [u, f] = v.useState(!1);
  cc(() => f(!0), []);
  const d = r || u && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? Nw.createPortal(/* @__PURE__ */ b.jsx(Oi.div, { ...a, ref: l }), d) : null;
});
$S.displayName = nT;
function iT(n, l) {
  return v.useReducer((r, a) => l[r][a] ?? r, n);
}
var Sc = (n) => {
  const { present: l, children: r } = n, a = lT(l), u = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = Ti(a.ref, oT(u));
  return typeof r == "function" || a.isPresent ? v.cloneElement(u, { ref: f }) : null;
};
Sc.displayName = "Presence";
function lT(n) {
  const [l, r] = v.useState(), a = v.useRef({}), u = v.useRef(n), f = v.useRef("none"), d = n ? "mounted" : "unmounted", [p, m] = iT(d, {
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
    const y = Gu(a.current);
    f.current = p === "mounted" ? y : "none";
  }, [p]), cc(() => {
    const y = a.current, x = u.current;
    if (x !== n) {
      const S = f.current, _ = Gu(y);
      n ? m("MOUNT") : _ === "none" || (y == null ? void 0 : y.display) === "none" ? m("UNMOUNT") : m(x && S !== _ ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, m]), cc(() => {
    if (l) {
      let y;
      const x = l.ownerDocument.defaultView ?? window, h = (_) => {
        const R = Gu(a.current).includes(_.animationName);
        if (_.target === l && R && (m("ANIMATION_END"), !u.current)) {
          const T = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", y = x.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = T);
          });
        }
      }, S = (_) => {
        _.target === l && (f.current = Gu(a.current));
      };
      return l.addEventListener("animationstart", S), l.addEventListener("animationcancel", h), l.addEventListener("animationend", h), () => {
        x.clearTimeout(y), l.removeEventListener("animationstart", S), l.removeEventListener("animationcancel", h), l.removeEventListener("animationend", h);
      };
    } else
      m("ANIMATION_END");
  }, [l, m]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: v.useCallback((y) => {
      y && (a.current = getComputedStyle(y)), r(y);
    }, [])
  };
}
function Gu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function oT(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Ld = 0;
function rT() {
  v.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? v0()), document.body.insertAdjacentElement("beforeend", n[1] ?? v0()), Ld++, () => {
      Ld === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((l) => l.remove()), Ld--;
    };
  }, []);
}
function v0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var Bn = function() {
  return Bn = Object.assign || function(l) {
    for (var r, a = 1, u = arguments.length; a < u; a++) {
      r = arguments[a];
      for (var f in r) Object.prototype.hasOwnProperty.call(r, f) && (l[f] = r[f]);
    }
    return l;
  }, Bn.apply(this, arguments);
};
function VS(n, l) {
  var r = {};
  for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && l.indexOf(a) < 0 && (r[a] = n[a]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, a = Object.getOwnPropertySymbols(n); u < a.length; u++)
      l.indexOf(a[u]) < 0 && Object.prototype.propertyIsEnumerable.call(n, a[u]) && (r[a[u]] = n[a[u]]);
  return r;
}
function aT(n, l, r) {
  if (r || arguments.length === 2) for (var a = 0, u = l.length, f; a < u; a++)
    (f || !(a in l)) && (f || (f = Array.prototype.slice.call(l, 0, a)), f[a] = l[a]);
  return n.concat(f || Array.prototype.slice.call(l));
}
var tc = "right-scroll-bar-position", nc = "width-before-scroll-bar", uT = "with-scroll-bars-hidden", cT = "--removed-body-scroll-bar-size";
function $d(n, l) {
  return typeof n == "function" ? n(l) : n && (n.current = l), n;
}
function sT(n, l) {
  var r = v.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: l,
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
  return r.callback = l, r.facade;
}
var fT = typeof window < "u" ? v.useLayoutEffect : v.useEffect, h0 = /* @__PURE__ */ new WeakMap();
function dT(n, l) {
  var r = sT(null, function(a) {
    return n.forEach(function(u) {
      return $d(u, a);
    });
  });
  return fT(function() {
    var a = h0.get(r);
    if (a) {
      var u = new Set(a), f = new Set(n), d = r.current;
      u.forEach(function(p) {
        f.has(p) || $d(p, null);
      }), f.forEach(function(p) {
        u.has(p) || $d(p, d);
      });
    }
    h0.set(r, n);
  }, [n]), r;
}
function pT(n) {
  return n;
}
function mT(n, l) {
  l === void 0 && (l = pT);
  var r = [], a = !1, u = {
    read: function() {
      if (a)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : n;
    },
    useMedium: function(f) {
      var d = l(f, a);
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
      var m = function() {
        var x = d;
        d = [], x.forEach(f);
      }, y = function() {
        return Promise.resolve().then(m);
      };
      y(), r = {
        push: function(x) {
          d.push(x), y();
        },
        filter: function(x) {
          return d = d.filter(x), r;
        }
      };
    }
  };
  return u;
}
function gT(n) {
  n === void 0 && (n = {});
  var l = mT(null);
  return l.options = Bn({ async: !0, ssr: !1 }, n), l;
}
var BS = function(n) {
  var l = n.sideCar, r = VS(n, ["sideCar"]);
  if (!l)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = l.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return v.createElement(a, Bn({}, r));
};
BS.isSideCarExport = !0;
function vT(n, l) {
  return n.useMedium(l), BS;
}
var IS = gT(), Vd = function() {
}, xc = v.forwardRef(function(n, l) {
  var r = v.useRef(null), a = v.useState({
    onScrollCapture: Vd,
    onWheelCapture: Vd,
    onTouchMoveCapture: Vd
  }), u = a[0], f = a[1], d = n.forwardProps, p = n.children, m = n.className, y = n.removeScrollBar, x = n.enabled, h = n.shards, S = n.sideCar, _ = n.noRelative, E = n.noIsolation, R = n.inert, T = n.allowPinchZoom, w = n.as, U = w === void 0 ? "div" : w, z = n.gapMode, j = VS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = S, $ = dT([r, l]), L = Bn(Bn({}, j), u);
  return v.createElement(
    v.Fragment,
    null,
    x && v.createElement(A, { sideCar: IS, removeScrollBar: y, shards: h, noRelative: _, noIsolation: E, inert: R, setCallbacks: f, allowPinchZoom: !!T, lockRef: r, gapMode: z }),
    d ? v.cloneElement(v.Children.only(p), Bn(Bn({}, L), { ref: $ })) : v.createElement(U, Bn({}, L, { className: m, ref: $ }), p)
  );
});
xc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
xc.classNames = {
  fullWidth: nc,
  zeroRight: tc
};
var hT = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function yT() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var l = hT();
  return l && n.setAttribute("nonce", l), n;
}
function ST(n, l) {
  n.styleSheet ? n.styleSheet.cssText = l : n.appendChild(document.createTextNode(l));
}
function xT(n) {
  var l = document.head || document.getElementsByTagName("head")[0];
  l.appendChild(n);
}
var bT = function() {
  var n = 0, l = null;
  return {
    add: function(r) {
      n == 0 && (l = yT()) && (ST(l, r), xT(l)), n++;
    },
    remove: function() {
      n--, !n && l && (l.parentNode && l.parentNode.removeChild(l), l = null);
    }
  };
}, CT = function() {
  var n = bT();
  return function(l, r) {
    v.useEffect(function() {
      return n.add(l), function() {
        n.remove();
      };
    }, [l && r]);
  };
}, GS = function() {
  var n = CT(), l = function(r) {
    var a = r.styles, u = r.dynamic;
    return n(a, u), null;
  };
  return l;
}, _T = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Bd = function(n) {
  return parseInt(n || "", 10) || 0;
}, RT = function(n) {
  var l = window.getComputedStyle(document.body), r = l[n === "padding" ? "paddingLeft" : "marginLeft"], a = l[n === "padding" ? "paddingTop" : "marginTop"], u = l[n === "padding" ? "paddingRight" : "marginRight"];
  return [Bd(r), Bd(a), Bd(u)];
}, ET = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return _T;
  var l = RT(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: l[0],
    top: l[1],
    right: l[2],
    gap: Math.max(0, a - r + l[2] - l[0])
  };
}, wT = GS(), ko = "data-scroll-locked", TT = function(n, l, r, a) {
  var u = n.left, f = n.top, d = n.right, p = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(uT, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(p, "px ").concat(a, `;
  }
  body[`).concat(ko, `] {
    overflow: hidden `).concat(a, `;
    overscroll-behavior: contain;
    `).concat([
    l && "position: relative ".concat(a, ";"),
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
  
  .`).concat(tc, ` {
    right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(nc, ` {
    margin-right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(tc, " .").concat(tc, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat(nc, " .").concat(nc, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(ko, `] {
    `).concat(cT, ": ").concat(p, `px;
  }
`);
}, y0 = function() {
  var n = parseInt(document.body.getAttribute(ko) || "0", 10);
  return isFinite(n) ? n : 0;
}, OT = function() {
  v.useEffect(function() {
    return document.body.setAttribute(ko, (y0() + 1).toString()), function() {
      var n = y0() - 1;
      n <= 0 ? document.body.removeAttribute(ko) : document.body.setAttribute(ko, n.toString());
    };
  }, []);
}, DT = function(n) {
  var l = n.noRelative, r = n.noImportant, a = n.gapMode, u = a === void 0 ? "margin" : a;
  OT();
  var f = v.useMemo(function() {
    return ET(u);
  }, [u]);
  return v.createElement(wT, { styles: TT(f, !l, u, r ? "" : "!important") });
}, rp = !1;
if (typeof window < "u")
  try {
    var qu = Object.defineProperty({}, "passive", {
      get: function() {
        return rp = !0, !0;
      }
    });
    window.addEventListener("test", qu, qu), window.removeEventListener("test", qu, qu);
  } catch {
    rp = !1;
  }
var Io = rp ? { passive: !1 } : !1, MT = function(n) {
  return n.tagName === "TEXTAREA";
}, qS = function(n, l) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[l] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !MT(n) && r[l] === "visible")
  );
}, AT = function(n) {
  return qS(n, "overflowY");
}, NT = function(n) {
  return qS(n, "overflowX");
}, S0 = function(n, l) {
  var r = l.ownerDocument, a = l;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var u = FS(n, a);
    if (u) {
      var f = kS(n, a), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, zT = function(n) {
  var l = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    l,
    r,
    a
  ];
}, jT = function(n) {
  var l = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    l,
    r,
    a
  ];
}, FS = function(n, l) {
  return n === "v" ? AT(l) : NT(l);
}, kS = function(n, l) {
  return n === "v" ? zT(l) : jT(l);
}, PT = function(n, l) {
  return n === "h" && l === "rtl" ? -1 : 1;
}, HT = function(n, l, r, a, u) {
  var f = PT(n, window.getComputedStyle(l).direction), d = f * a, p = r.target, m = l.contains(p), y = !1, x = d > 0, h = 0, S = 0;
  do {
    if (!p)
      break;
    var _ = kS(n, p), E = _[0], R = _[1], T = _[2], w = R - T - f * E;
    (E || w) && FS(n, p) && (h += w, S += E);
    var U = p.parentNode;
    p = U && U.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? U.host : U;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (l.contains(p) || l === p)
  );
  return (x && Math.abs(h) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, Fu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, x0 = function(n) {
  return [n.deltaX, n.deltaY];
}, b0 = function(n) {
  return n && "current" in n ? n.current : n;
}, UT = function(n, l) {
  return n[0] === l[0] && n[1] === l[1];
}, LT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, $T = 0, Go = [];
function VT(n) {
  var l = v.useRef([]), r = v.useRef([0, 0]), a = v.useRef(), u = v.useState($T++)[0], f = v.useState(GS)[0], d = v.useRef(n);
  v.useEffect(function() {
    d.current = n;
  }, [n]), v.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var R = aT([n.lockRef.current], (n.shards || []).map(b0), !0).filter(Boolean);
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
    var w = Fu(R), U = r.current, z = "deltaX" in R ? R.deltaX : U[0] - w[0], j = "deltaY" in R ? R.deltaY : U[1] - w[1], A, $ = R.target, L = Math.abs(z) > Math.abs(j) ? "h" : "v";
    if ("touches" in R && L === "h" && $.type === "range")
      return !1;
    var q = window.getSelection(), Z = q && q.anchorNode, J = Z ? Z === $ || Z.contains($) : !1;
    if (J)
      return !1;
    var ue = S0(L, $);
    if (!ue)
      return !0;
    if (ue ? A = L : (A = L === "v" ? "h" : "v", ue = S0(L, $)), !ue)
      return !1;
    if (!a.current && "changedTouches" in R && (z || j) && (a.current = A), !A)
      return !0;
    var le = a.current || A;
    return HT(le, T, R, le === "h" ? z : j);
  }, []), m = v.useCallback(function(R) {
    var T = R;
    if (!(!Go.length || Go[Go.length - 1] !== f)) {
      var w = "deltaY" in T ? x0(T) : Fu(T), U = l.current.filter(function(A) {
        return A.name === T.type && (A.target === T.target || T.target === A.shadowParent) && UT(A.delta, w);
      })[0];
      if (U && U.should) {
        T.cancelable && T.preventDefault();
        return;
      }
      if (!U) {
        var z = (d.current.shards || []).map(b0).filter(Boolean).filter(function(A) {
          return A.contains(T.target);
        }), j = z.length > 0 ? p(T, z[0]) : !d.current.noIsolation;
        j && T.cancelable && T.preventDefault();
      }
    }
  }, []), y = v.useCallback(function(R, T, w, U) {
    var z = { name: R, delta: T, target: w, should: U, shadowParent: BT(w) };
    l.current.push(z), setTimeout(function() {
      l.current = l.current.filter(function(j) {
        return j !== z;
      });
    }, 1);
  }, []), x = v.useCallback(function(R) {
    r.current = Fu(R), a.current = void 0;
  }, []), h = v.useCallback(function(R) {
    y(R.type, x0(R), R.target, p(R, n.lockRef.current));
  }, []), S = v.useCallback(function(R) {
    y(R.type, Fu(R), R.target, p(R, n.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Go.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", m, Io), document.addEventListener("touchmove", m, Io), document.addEventListener("touchstart", x, Io), function() {
      Go = Go.filter(function(R) {
        return R !== f;
      }), document.removeEventListener("wheel", m, Io), document.removeEventListener("touchmove", m, Io), document.removeEventListener("touchstart", x, Io);
    };
  }, []);
  var _ = n.removeScrollBar, E = n.inert;
  return v.createElement(
    v.Fragment,
    null,
    E ? v.createElement(f, { styles: LT(u) }) : null,
    _ ? v.createElement(DT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function BT(n) {
  for (var l = null; n !== null; )
    n instanceof ShadowRoot && (l = n.host, n = n.host), n = n.parentNode;
  return l;
}
const IT = vT(IS, VT);
var bc = v.forwardRef(function(n, l) {
  return v.createElement(xc, Bn({}, n, { ref: l, sideCar: IT }));
});
bc.classNames = xc.classNames;
var GT = function(n) {
  if (typeof document > "u")
    return null;
  var l = Array.isArray(n) ? n[0] : n;
  return l.ownerDocument.body;
}, qo = /* @__PURE__ */ new WeakMap(), ku = /* @__PURE__ */ new WeakMap(), Yu = {}, Id = 0, YS = function(n) {
  return n && (n.host || YS(n.parentNode));
}, qT = function(n, l) {
  return l.map(function(r) {
    if (n.contains(r))
      return r;
    var a = YS(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, FT = function(n, l, r, a) {
  var u = qT(l, Array.isArray(n) ? n : [n]);
  Yu[r] || (Yu[r] = /* @__PURE__ */ new WeakMap());
  var f = Yu[r], d = [], p = /* @__PURE__ */ new Set(), m = new Set(u), y = function(h) {
    !h || p.has(h) || (p.add(h), y(h.parentNode));
  };
  u.forEach(y);
  var x = function(h) {
    !h || m.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (p.has(S))
        x(S);
      else
        try {
          var _ = S.getAttribute(a), E = _ !== null && _ !== "false", R = (qo.get(S) || 0) + 1, T = (f.get(S) || 0) + 1;
          qo.set(S, R), f.set(S, T), d.push(S), R === 1 && E && ku.set(S, !0), T === 1 && S.setAttribute(r, "true"), E || S.setAttribute(a, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", S, w);
        }
    });
  };
  return x(l), p.clear(), Id++, function() {
    d.forEach(function(h) {
      var S = qo.get(h) - 1, _ = f.get(h) - 1;
      qo.set(h, S), f.set(h, _), S || (ku.has(h) || h.removeAttribute(a), ku.delete(h)), _ || h.removeAttribute(r);
    }), Id--, Id || (qo = /* @__PURE__ */ new WeakMap(), qo = /* @__PURE__ */ new WeakMap(), ku = /* @__PURE__ */ new WeakMap(), Yu = {});
  };
}, kT = function(n, l, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), u = GT(n);
  return u ? (a.push.apply(a, Array.from(u.querySelectorAll("[aria-live], script"))), FT(a, u, r, "aria-hidden")) : function() {
    return null;
  };
}, Lp = "Dialog", [KS, XS] = MS(Lp), [YT, Tn] = KS(Lp), ZS = (n) => {
  const {
    __scopeDialog: l,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), m = v.useRef(null), [y = !1, x] = Mw({
    prop: a,
    defaultProp: u,
    onChange: f
  });
  return /* @__PURE__ */ b.jsx(
    YT,
    {
      scope: l,
      triggerRef: p,
      contentRef: m,
      contentId: Pd(),
      titleId: Pd(),
      descriptionId: Pd(),
      open: y,
      onOpenChange: x,
      onOpenToggle: v.useCallback(() => x((h) => !h), [x]),
      modal: d,
      children: r
    }
  );
};
ZS.displayName = Lp;
var QS = "DialogTrigger", JS = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(QS, r), f = Ti(l, u.triggerRef);
    return /* @__PURE__ */ b.jsx(
      Oi.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": u.open,
        "aria-controls": u.contentId,
        "data-state": Bp(u.open),
        ...a,
        ref: f,
        onClick: bi(n.onClick, u.onOpenToggle)
      }
    );
  }
);
JS.displayName = QS;
var $p = "DialogPortal", [KT, WS] = KS($p, {
  forceMount: void 0
}), ex = (n) => {
  const { __scopeDialog: l, forceMount: r, children: a, container: u } = n, f = Tn($p, l);
  return /* @__PURE__ */ b.jsx(KT, { scope: l, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ b.jsx(Sc, { present: r || f.open, children: /* @__PURE__ */ b.jsx($S, { asChild: !0, container: u, children: d }) })) });
};
ex.displayName = $p;
var sc = "DialogOverlay", tx = v.forwardRef(
  (n, l) => {
    const r = WS(sc, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Tn(sc, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ b.jsx(Sc, { present: a || f.open, children: /* @__PURE__ */ b.jsx(ZT, { ...u, ref: l }) }) : null;
  }
);
tx.displayName = sc;
var XT = /* @__PURE__ */ NS("DialogOverlay.RemoveScroll"), ZT = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(sc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ b.jsx(bc, { as: XT, allowPinchZoom: !0, shards: [u.contentRef], children: /* @__PURE__ */ b.jsx(
        Oi.div,
        {
          "data-state": Bp(u.open),
          ...a,
          ref: l,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), Fl = "DialogContent", nx = v.forwardRef(
  (n, l) => {
    const r = WS(Fl, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Tn(Fl, n.__scopeDialog);
    return /* @__PURE__ */ b.jsx(Sc, { present: a || f.open, children: f.modal ? /* @__PURE__ */ b.jsx(QT, { ...u, ref: l }) : /* @__PURE__ */ b.jsx(JT, { ...u, ref: l }) });
  }
);
nx.displayName = Fl;
var QT = v.forwardRef(
  (n, l) => {
    const r = Tn(Fl, n.__scopeDialog), a = v.useRef(null), u = Ti(l, r.contentRef, a);
    return v.useEffect(() => {
      const f = a.current;
      if (f) return kT(f);
    }, []), /* @__PURE__ */ b.jsx(
      ix,
      {
        ...n,
        ref: u,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: bi(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: bi(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && f.preventDefault();
        }),
        onFocusOutside: bi(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), JT = v.forwardRef(
  (n, l) => {
    const r = Tn(Fl, n.__scopeDialog), a = v.useRef(!1), u = v.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      ix,
      {
        ...n,
        ref: l,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, p;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (a.current || (p = r.triggerRef.current) == null || p.focus(), f.preventDefault()), a.current = !1, u.current = !1;
        },
        onInteractOutside: (f) => {
          var m, y;
          (m = n.onInteractOutside) == null || m.call(n, f), f.defaultPrevented || (a.current = !0, f.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const d = f.target;
          ((y = r.triggerRef.current) == null ? void 0 : y.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && u.current && f.preventDefault();
        }
      }
    );
  }
), ix = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: u, onCloseAutoFocus: f, ...d } = n, p = Tn(Fl, r), m = v.useRef(null), y = Ti(l, m);
    return rT(), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        US,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: u,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ b.jsx(
            PS,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Bp(p.open),
              ...d,
              ref: y,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
        /* @__PURE__ */ b.jsx(eO, { titleId: p.titleId }),
        /* @__PURE__ */ b.jsx(nO, { contentRef: m, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Vp = "DialogTitle", lx = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(Vp, r);
    return /* @__PURE__ */ b.jsx(Oi.h2, { id: u.titleId, ...a, ref: l });
  }
);
lx.displayName = Vp;
var ox = "DialogDescription", rx = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(ox, r);
    return /* @__PURE__ */ b.jsx(Oi.p, { id: u.descriptionId, ...a, ref: l });
  }
);
rx.displayName = ox;
var ax = "DialogClose", ux = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(ax, r);
    return /* @__PURE__ */ b.jsx(
      Oi.button,
      {
        type: "button",
        ...a,
        ref: l,
        onClick: bi(n.onClick, () => u.onOpenChange(!1))
      }
    );
  }
);
ux.displayName = ax;
function Bp(n) {
  return n ? "open" : "closed";
}
var cx = "DialogTitleWarning", [WT, sx] = ww(cx, {
  contentName: Fl,
  titleName: Vp,
  docsSlug: "dialog"
}), eO = ({ titleId: n }) => {
  const l = sx(cx), r = `\`${l.contentName}\` requires a \`${l.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${l.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${l.docsSlug}`;
  return v.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, tO = "DialogDescriptionWarning", nO = ({ contentRef: n, descriptionId: l }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${sx(tO).contentName}}.`;
  return v.useEffect(() => {
    var f;
    const u = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    l && u && (document.getElementById(l) || console.warn(a));
  }, [a, n, l]), null;
}, iO = ZS, lO = JS, oO = ex, rO = tx, aO = nx, uO = lx, cO = rx, fx = ux, dx = "AlertDialog", [sO] = MS(dx, [
  XS
]), Di = XS(), px = (n) => {
  const { __scopeAlertDialog: l, ...r } = n, a = Di(l);
  return /* @__PURE__ */ b.jsx(iO, { ...a, ...r, modal: !0 });
};
px.displayName = dx;
var fO = "AlertDialogTrigger", dO = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ b.jsx(lO, { ...u, ...a, ref: l });
  }
);
dO.displayName = fO;
var pO = "AlertDialogPortal", mx = (n) => {
  const { __scopeAlertDialog: l, ...r } = n, a = Di(l);
  return /* @__PURE__ */ b.jsx(oO, { ...a, ...r });
};
mx.displayName = pO;
var mO = "AlertDialogOverlay", gx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ b.jsx(rO, { ...u, ...a, ref: l });
  }
);
gx.displayName = mO;
var Yo = "AlertDialogContent", [gO, vO] = sO(Yo), hO = /* @__PURE__ */ jw("AlertDialogContent"), vx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, children: a, ...u } = n, f = Di(r), d = v.useRef(null), p = Ti(l, d), m = v.useRef(null);
    return /* @__PURE__ */ b.jsx(
      WT,
      {
        contentName: Yo,
        titleName: hx,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ b.jsx(gO, { scope: r, cancelRef: m, children: /* @__PURE__ */ b.jsxs(
          aO,
          {
            role: "alertdialog",
            ...f,
            ...u,
            ref: p,
            onOpenAutoFocus: bi(u.onOpenAutoFocus, (y) => {
              var x;
              y.preventDefault(), (x = m.current) == null || x.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ b.jsx(hO, { children: a }),
              /* @__PURE__ */ b.jsx(xO, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
vx.displayName = Yo;
var hx = "AlertDialogTitle", yx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ b.jsx(uO, { ...u, ...a, ref: l });
  }
);
yx.displayName = hx;
var Sx = "AlertDialogDescription", xx = v.forwardRef((n, l) => {
  const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
  return /* @__PURE__ */ b.jsx(cO, { ...u, ...a, ref: l });
});
xx.displayName = Sx;
var yO = "AlertDialogAction", SO = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ b.jsx(fx, { ...u, ...a, ref: l });
  }
);
SO.displayName = yO;
var bx = "AlertDialogCancel", Cx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: u } = vO(bx, r), f = Di(r), d = Ti(l, u);
    return /* @__PURE__ */ b.jsx(fx, { ...f, ...a, ref: d });
  }
);
Cx.displayName = bx;
var xO = ({ contentRef: n }) => {
  const l = `\`${Yo}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Yo}\` by passing a \`${Sx}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Yo}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return v.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(l);
  }, [l, n]), null;
}, bO = px, CO = mx, _O = gx, RO = vx, EO = Cx, wO = yx, TO = xx, _x = !!(typeof window < "u" && window.document && window.document.createElement), OO = Object.defineProperty, er = (n, l) => OO(n, "name", { value: l, configurable: !0 });
function Qe(n, l, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ er(function(u) {
    if (n == null || n(u), r === !1 || !u || !u.defaultPrevented)
      return l == null ? void 0 : l(u);
  }, "handleEvent");
}
er(Qe, "composeEventHandlers");
function DO(n) {
  var l;
  if (!_x)
    throw new Error("Cannot access window outside of the DOM");
  return ((l = n == null ? void 0 : n.ownerDocument) == null ? void 0 : l.defaultView) ?? window;
}
er(DO, "getOwnerWindow");
function ap(n) {
  if (!_x)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
er(ap, "getOwnerDocument");
function Rx(n, l = !1) {
  const { activeElement: r } = ap(n);
  if (!(r != null && r.nodeName))
    return null;
  if (Ex(r) && r.contentDocument)
    return Rx(r.contentDocument.body, l);
  if (l) {
    const a = r.getAttribute("aria-activedescendant");
    if (a) {
      const u = ap(r).getElementById(a);
      if (u)
        return u;
    }
  }
  return r;
}
er(Rx, "getActiveElement");
function Ex(n) {
  return n.tagName === "IFRAME";
}
er(Ex, "isFrame");
var MO = Object.defineProperty, Ip = (n, l) => MO(n, "name", { value: l, configurable: !0 });
function up(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Ip(up, "setRef");
function wx(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = up(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : up(n[u], null);
        }
      };
  };
}
Ip(wx, "composeRefs");
function Cc(...n) {
  return v.useCallback(wx(...n), n);
}
Ip(Cc, "useComposedRefs");
var AO = Object.defineProperty, pn = (n, l) => AO(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function NO(n, l) {
  const r = v.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ pn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return pn(u, "useContext"), [a, u];
}
pn(NO, "createContext");
// @__NO_SIDE_EFFECTS__
function Tx(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ pn((h) => {
      var w;
      const { scope: S, children: _, ...E } = h, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ b.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, _ = {}) {
      var w;
      const { optional: E = !1 } = _, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return pn(x, "useContext"), [y, x];
  }
  pn(a, "createContext");
  const u = /* @__PURE__ */ pn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ pn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, Ox(u, ...l)];
}
pn(Tx, "createContextScope");
function Ox(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ pn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ pn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
pn(Ox, "composeContextScopes");
var et = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, zO = Object.defineProperty, jO = (n, l) => zO(n, "name", { value: l, configurable: !0 }), PO = $t[" useId ".trim().toString()] || (() => {
}), HO = 0;
function Qo(n) {
  const [l, r] = v.useState(PO());
  return et(() => {
    n || r((a) => a ?? String(HO++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
jO(Qo, "useId");
var UO = Object.defineProperty, LO = (n, l) => UO(n, "name", { value: l, configurable: !0 }), C0 = $t[" useEffectEvent ".trim().toString()], _0 = $t[" useInsertionEffect ".trim().toString()];
function Dx(n) {
  if (typeof C0 == "function")
    return C0(n);
  const l = v.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof _0 == "function" ? _0(() => {
    l.current = n;
  }) : et(() => {
    l.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }), []);
}
LO(Dx, "useEffectEvent");
var $O = Object.defineProperty, ca = (n, l) => $O(n, "name", { value: l, configurable: !0 }), VO = $t[" useInsertionEffect ".trim().toString()] || et;
function fc({
  prop: n,
  defaultProp: l,
  onChange: r = /* @__PURE__ */ ca(() => {
  }, "onChange"),
  caller: a
}) {
  const [u, f, d] = Mx({
    defaultProp: l,
    onChange: r
  }), p = n !== void 0, m = p ? n : u, y = v.useCallback(
    (x) => {
      var h;
      if (p) {
        const S = Ax(x) ? x(n) : x;
        S !== n && ((h = d.current) == null || h.call(d, S));
      } else
        f(x);
    },
    [p, n, f, d]
  );
  return [m, y];
}
ca(fc, "useControllableState");
function Mx({
  defaultProp: n,
  onChange: l
}) {
  const [r, a] = v.useState(n), u = v.useRef(r), f = v.useRef(l);
  return VO(() => {
    f.current = l;
  }, [l]), v.useEffect(() => {
    var d;
    u.current !== r && ((d = f.current) == null || d.call(f, r), u.current = r);
  }, [r, u]), [r, a, f];
}
ca(Mx, "useUncontrolledState");
function Ax(n) {
  return typeof n == "function";
}
ca(Ax, "isFunction");
var R0 = Symbol("RADIX:SYNC_STATE");
function BO(n, l, r, a) {
  const { prop: u, defaultProp: f, onChange: d, caller: p } = l, m = u !== void 0, y = Dx(d), x = [{ ...r, state: f }];
  a && x.push(a);
  const [h, S] = v.useReducer(
    (T, w) => {
      if (w.type === R0)
        return { ...T, state: w.state };
      const U = n(T, w);
      return m && !Object.is(U.state, T.state) && y(U.state), U;
    },
    ...x
  ), _ = h.state, E = v.useRef(_);
  v.useEffect(() => {
    E.current !== _ && (E.current = _, m || y(_));
  }, [_, E, m]);
  const R = v.useMemo(() => u !== void 0 ? { ...h, state: u } : h, [h, u]);
  return v.useEffect(() => {
    m && !Object.is(u, h.state) && S({ type: R0, state: u });
  }, [u, h.state, m]), [R, S];
}
ca(BO, "useControllableStateReducer");
var IO = Object.defineProperty, Gp = (n, l) => IO(n, "name", { value: l, configurable: !0 });
function cp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Gp(cp, "setRef");
function Nx(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = cp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : cp(n[u], null);
        }
      };
  };
}
Gp(Nx, "composeRefs");
function qp(...n) {
  return v.useCallback(Nx(...n), n);
}
Gp(qp, "useComposedRefs");
var GO = Object.defineProperty, zx = (n, l) => GO(n, "name", { value: l, configurable: !0 });
function qO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
zx(qO, "isFunction");
function jx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
zx(jx, "isPromiseLike");
var FO = Object.defineProperty, Px = (n, l) => FO(n, "name", { value: l, configurable: !0 }), E0 = $t[" use ".trim().toString()], kO = Symbol.for("react.lazy");
function Mi(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === kO && "_payload" in n && jx(n._payload);
}
Px(Mi, "isLazyComponent");
function gl(n) {
  let l = n;
  for (; Mi(l) && typeof E0 == "function"; )
    l = E0(l._payload);
  return l;
}
Px(gl, "useUnwrappedLazy");
var YO = Object.defineProperty, Kn = (n, l) => YO(n, "name", { value: l, configurable: !0 }), w0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Hx(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (Vx(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof w0 == "function"; )
          R = w0(R._payload);
        d = XO(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? $x(d) : void 0, x = qp(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? QO(n) : ZO(n)
        );
      return u;
    }
    const h = Lx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
Kn(Hx, "createSlot");
var Ux = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function KO(n) {
  const l = /* @__PURE__ */ Kn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Ux, l;
}
Kn(KO, "createSlottable");
var XO = /* @__PURE__ */ Kn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Lx(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Bx(f, u));
  }
  return { ...n, ...r };
}
Kn(Lx, "mergeProps");
function $x(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Kn($x, "getElementRef");
function Vx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Ux;
}
Kn(Vx, "isSlottable");
function Bx(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Kn(Bx, "concatAriaDescribedby");
var ZO = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), QO = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), JO = Object.defineProperty, WO = (n, l) => JO(n, "name", { value: l, configurable: !0 }), eD = [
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
], tD = eD.reduce((n, l) => {
  const r = /* @__PURE__ */ Hx(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function Ix(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
WO(Ix, "dispatchDiscreteCustomEvent");
var nD = Object.defineProperty, iD = (n, l) => nD(n, "name", { value: l, configurable: !0 }), T0 = $t[" useInsertionEffect ".trim().toString()];
function qn(n) {
  const l = v.useRef(n);
  return typeof T0 == "function" ? T0(() => {
    l.current = n;
  }) : et(() => {
    l.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }), []);
}
iD(qn, "useCallbackRef");
var lD = Object.defineProperty, ct = (n, l) => lD(n, "name", { value: l, configurable: !0 }), sp = "dismissableLayer.update", oD = "dismissableLayer.pointerDownOutside", rD = "dismissableLayer.focusOutside", O0, Gx = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), qx = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ct(function(l, r) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: m,
      onDismiss: y,
      ...x
    } = l, h = v.useContext(Gx), [S, _] = v.useState(null), E = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, R] = v.useState({}), T = qp(r, _), w = Array.from(h.layers), [U] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), z = U ? w.indexOf(U) : -1, j = S ? w.indexOf(S) : -1, A = h.layersWithOutsidePointerEventsDisabled.size > 0 || a, $ = j >= z, L = v.useRef(!1), q = kx(
      (le) => {
        d == null || d(le), m == null || m(le), le.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: E,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: L,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: v.useCallback(
          (le) => {
            if (!(le instanceof Node))
              return !1;
            const pe = [...h.branches].some(
              (fe) => fe.contains(le)
            );
            return $ && !pe;
          },
          [h.branches, $]
        )
      }
    ), Z = Yx((le) => {
      if (u && L.current)
        return;
      const pe = le.target;
      [...h.branches].some((de) => de.contains(pe)) || (p == null || p(le), m == null || m(le), le.defaultPrevented || y == null || y());
    }, E), J = S ? j === w.length - 1 : !1, ue = qn((le) => {
      le.key === "Escape" && (le.isComposing || le.keyCode === 229 || (f == null || f(le), !le.defaultPrevented && y && (le.preventDefault(), y())));
    });
    return v.useEffect(() => {
      if (J)
        return E.addEventListener("keydown", ue, { capture: !0 }), () => E.removeEventListener("keydown", ue, { capture: !0 });
    }, [E, J, ue]), v.useEffect(() => {
      if (S)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (O0 = E.body.style.pointerEvents, E.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), fp(), () => {
          a && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (E.body.style.pointerEvents = O0));
        };
    }, [S, E, a, h]), v.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), fp());
    }, [S, h]), v.useEffect(() => {
      const le = /* @__PURE__ */ ct(() => R({}), "handleUpdate");
      return document.addEventListener(sp, le), () => document.removeEventListener(sp, le);
    }, []), /* @__PURE__ */ b.jsx(
      tD.div,
      {
        ...x,
        ref: T,
        style: {
          pointerEvents: A ? $ ? "auto" : "none" : void 0,
          ...l.style
        },
        onFocusCapture: Qe(l.onFocusCapture, Z.onFocusCapture),
        onBlurCapture: Qe(l.onBlurCapture, Z.onBlurCapture),
        onPointerDownCapture: Qe(
          l.onPointerDownCapture,
          q.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), D0 = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Fx() {
  const n = v.useContext(Gx), [l, r] = v.useState(null);
  return v.useEffect(() => {
    if (l)
      return n.dismissableSurfaces.add(l), l.addEventListener("click", D0), () => {
        n.dismissableSurfaces.delete(l), l.removeEventListener("click", D0);
      };
  }, [l, n.dismissableSurfaces]), r;
}
ct(Fx, "useDismissableLayerSurface");
var aD = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function kx(n, l) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = aD
  } = l, p = qn(n), m = v.useRef(!1), y = v.useRef(!1), x = v.useRef(/* @__PURE__ */ new Map()), h = v.useRef((S) => {
  });
  return v.useEffect(() => {
    let S = !0;
    const _ = /* @__PURE__ */ new Set();
    function E() {
      y.current = !1, u.current = !1, x.current.clear();
    }
    ct(E, "resetOutsideInteraction");
    function R() {
      return Array.from(x.current.values()).some(Boolean);
    }
    ct(R, "isOutsideInteractionIntercepted");
    function T(A) {
      if (!y.current)
        return;
      const $ = A.target;
      if ($ instanceof Node && [...f].some((q) => q.contains($)) || x.current.set(A.type, !0), A.type === "click") {
        const q = window.setTimeout(() => {
          _.delete(q), y.current && h.current(A);
        }, 0);
        _.add(q);
      }
    }
    ct(T, "handleInteractionCapture");
    function w(A) {
      y.current && x.current.set(A.type, !1);
    }
    ct(w, "handleInteractionBubble");
    const U = /* @__PURE__ */ ct((A) => {
      if (A.target && !m.current) {
        let $ = function() {
          r.removeEventListener("click", h.current);
          const q = R();
          E(), q || Fp(
            oD,
            p,
            L,
            { discrete: !0 }
          );
        };
        if (ct($, "handleAndDispatchPointerDownOutsideEvent"), !d(A.target)) {
          r.removeEventListener("click", h.current), E(), m.current = !1;
          return;
        }
        const L = { originalEvent: A };
        y.current = !0, u.current = a && A.button === 0, x.current.clear(), !a || A.button !== 0 ? $() : (r.removeEventListener("click", h.current), h.current = (q) => {
          if (q.isTrusted) {
            $();
            return;
          }
          queueMicrotask(() => {
            S && y.current && $();
          });
        }, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), E();
      m.current = !1;
    }, "handlePointerDown"), z = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const A of z)
      r.addEventListener(A, T, !0), r.addEventListener(A, w);
    const j = window.setTimeout(() => {
      _.delete(j), r.addEventListener("pointerdown", U);
    }, 0);
    return _.add(j), () => {
      S = !1, E();
      for (const A of _)
        window.clearTimeout(A);
      r.removeEventListener("pointerdown", U), r.removeEventListener("click", h.current);
      for (const A of z)
        r.removeEventListener(A, T, !0), r.removeEventListener(A, w);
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
    onPointerDownCapture: /* @__PURE__ */ ct(() => m.current = !0, "onPointerDownCapture")
  };
}
ct(kx, "usePointerDownOutside");
function Yx(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = qn(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const u = /* @__PURE__ */ ct((f) => {
      f.target && !a.current && Fp(rD, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return l.addEventListener("focusin", u), () => l.removeEventListener("focusin", u);
  }, [l, r]), {
    onFocusCapture: /* @__PURE__ */ ct(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => a.current = !1, "onBlurCapture")
  };
}
ct(Yx, "useFocusOutside");
function fp() {
  const n = new CustomEvent(sp);
  document.dispatchEvent(n);
}
ct(fp, "dispatchUpdate");
function Fp(n, l, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  l && u.addEventListener(n, l, { once: !0 }), a ? Ix(u, f) : u.dispatchEvent(f);
}
ct(Fp, "handleAndDispatchCustomEvent");
var uD = Object.defineProperty, kp = (n, l) => uD(n, "name", { value: l, configurable: !0 });
function dp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
kp(dp, "setRef");
function Kx(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = dp(u, l);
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
kp(Kx, "composeRefs");
function Yp(...n) {
  return v.useCallback(Kx(...n), n);
}
kp(Yp, "useComposedRefs");
var cD = Object.defineProperty, Xn = (n, l) => cD(n, "name", { value: l, configurable: !0 }), M0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Xx(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (Wx(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof M0 == "function"; )
          R = M0(R._payload);
        d = fD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? Jx(d) : void 0, x = Yp(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? pD(n) : dD(n)
        );
      return u;
    }
    const h = Qx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
Xn(Xx, "createSlot");
var Zx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function sD(n) {
  const l = /* @__PURE__ */ Xn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Zx, l;
}
Xn(sD, "createSlottable");
var fD = /* @__PURE__ */ Xn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Qx(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = eb(f, u));
  }
  return { ...n, ...r };
}
Xn(Qx, "mergeProps");
function Jx(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Xn(Jx, "getElementRef");
function Wx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Zx;
}
Xn(Wx, "isSlottable");
function eb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Xn(eb, "concatAriaDescribedby");
var dD = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), pD = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), mD = Object.defineProperty, gD = (n, l) => mD(n, "name", { value: l, configurable: !0 }), vD = [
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
], hD = vD.reduce((n, l) => {
  const r = /* @__PURE__ */ Xx(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function yD(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
gD(yD, "dispatchDiscreteCustomEvent");
var SD = Object.defineProperty, ot = (n, l) => SD(n, "name", { value: l, configurable: !0 }), Gd = "focusScope.autoFocusOnMount", qd = "focusScope.autoFocusOnUnmount", A0 = { bubbles: !1, cancelable: !0 }, tb = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ot(function(l, r) {
    const {
      loop: a = !1,
      trapped: u = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = l, [y, x] = v.useState(null), h = qn(d), S = qn(p), _ = v.useRef(null), E = Yp(r, x), R = v.useRef(f);
    v.useEffect(() => {
      R.current = f;
    });
    const T = v.useCallback(
      (z) => {
        if (!z)
          return !1;
        if (y != null && y.contains(z))
          return !0;
        const j = R.current;
        return j ? j.some((A) => A.contains(z)) : !1;
      },
      [y]
    ), w = v.useRef({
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
      function z(L) {
        if (w.paused || !y)
          return;
        const q = L.target;
        T(q) ? _.current = q : xi(_.current, { select: !0 });
      }
      ot(z, "handleFocusIn");
      function j(L) {
        if (w.paused || !y)
          return;
        const q = L.relatedTarget;
        q !== null && (T(q) || xi(_.current, { select: !0 }));
      }
      ot(j, "handleFocusOut");
      function A(L) {
        if (document.activeElement === document.body && !T(_.current)) {
          for (const Z of L)
            if (Z.removedNodes.length > 0) {
              xi(y);
              return;
            }
        }
      }
      ot(A, "handleMutations"), document.addEventListener("focusin", z), document.addEventListener("focusout", j);
      const $ = new MutationObserver(A);
      return y && $.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", z), document.removeEventListener("focusout", j), $.disconnect();
      };
    }, [u, y, w.paused, T]), v.useEffect(() => {
      if (y) {
        N0.add(w);
        const z = document.activeElement;
        if (!y.contains(z)) {
          const A = new CustomEvent(Gd, A0);
          y.addEventListener(Gd, h), y.dispatchEvent(A), A.defaultPrevented || (ob(sb(Kp(y)), { select: !0 }), document.activeElement === z && xi(y));
        }
        return () => {
          y.removeEventListener(Gd, h);
          const A = y.ownerDocument, $ = CustomEvent;
          setTimeout(() => {
            const L = new $(qd, A0);
            y.addEventListener(qd, S), y.dispatchEvent(L), L.defaultPrevented || xi(z ?? A.body, { select: !0 }), y.removeEventListener(qd, S), N0.remove(w);
          }, 0);
        };
      }
    }, [y, h, S, w]);
    const U = v.useCallback(
      (z) => {
        if (!a && !u || w.paused || z.nativeEvent.isComposing || z.keyCode === 229)
          return;
        const j = z.key === "Tab" && !z.altKey && !z.ctrlKey && !z.metaKey, A = document.activeElement;
        if (j && A) {
          const $ = z.currentTarget, [L, q] = rb($);
          L && q ? !z.shiftKey && A === q ? (z.preventDefault(), a && xi(L, { select: !0 })) : z.shiftKey && A === L && (z.preventDefault(), a && xi(q, { select: !0 })) : A === $ && z.preventDefault();
        }
      },
      [a, u, w.paused]
    );
    return /* @__PURE__ */ b.jsx(hD.div, { tabIndex: -1, ...m, ref: E, onKeyDown: U });
  }, "FocusScope")
), nb = v.createContext(null);
function ib({ registry: n, children: l }) {
  return n ? /* @__PURE__ */ b.jsx(nb.Provider, { value: n, children: l }) : l;
}
ot(ib, "FocusScopeBranchProvider");
function lb() {
  const [n, l] = v.useState([]), r = v.useMemo(
    () => ({
      add: /* @__PURE__ */ ot((a) => l((u) => u.includes(a) ? u : [...u, a]), "add"),
      remove: /* @__PURE__ */ ot((a) => l((u) => u.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ot(lb, "useFocusScopeBranchRegistry");
function xD(n) {
  const l = v.useContext(nb);
  v.useEffect(() => {
    if (!(!n || !l))
      return l.add(n), () => l.remove(n);
  }, [n, l]);
}
ot(xD, "useFocusScopeBranch");
function ob(n, { select: l = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (xi(a, { select: l }), document.activeElement !== r) return;
}
ot(ob, "focusFirst");
function rb(n) {
  const l = Kp(n), r = pp(l, n), a = pp(l.reverse(), n);
  return [r, a];
}
ot(rb, "getTabbableEdges");
function Kp(n) {
  const l = [], a = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ot((u) => {
      const f = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || f ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; a.nextNode(); )
    l.push(a.currentNode);
  return l;
}
ot(Kp, "getTabbableCandidates");
function pp(n, l) {
  const r = typeof l.checkVisibility == "function" && l.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : ab(a, { upTo: l })))
      return a;
}
ot(pp, "findVisible");
function ab(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ot(ab, "isHidden");
function ub(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ot(ub, "isSelectableInput");
function xi(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && ub(n) && l && n.select();
  }
}
ot(xi, "focus");
var N0 = cb();
function cb() {
  let n = [];
  return {
    add(l) {
      const r = n[0];
      l !== r && (r == null || r.pause()), n = mp(n, l), n.unshift(l);
    },
    remove(l) {
      var r;
      n = mp(n, l), (r = n[0]) == null || r.resume();
    }
  };
}
ot(cb, "createFocusScopesStack");
function mp(n, l) {
  const r = [...n], a = r.indexOf(l);
  return a !== -1 && r.splice(a, 1), r;
}
ot(mp, "arrayRemove");
function sb(n) {
  return n.filter((l) => l.tagName !== "A");
}
ot(sb, "removeLinks");
var bD = Object.defineProperty, Xp = (n, l) => bD(n, "name", { value: l, configurable: !0 });
function gp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Xp(gp, "setRef");
function fb(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = gp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : gp(n[u], null);
        }
      };
  };
}
Xp(fb, "composeRefs");
function db(...n) {
  return v.useCallback(fb(...n), n);
}
Xp(db, "useComposedRefs");
var CD = Object.defineProperty, Zn = (n, l) => CD(n, "name", { value: l, configurable: !0 }), z0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function pb(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (hb(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof z0 == "function"; )
          R = z0(R._payload);
        d = RD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? vb(d) : void 0, x = db(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? wD(n) : ED(n)
        );
      return u;
    }
    const h = gb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
Zn(pb, "createSlot");
var mb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function _D(n) {
  const l = /* @__PURE__ */ Zn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = mb, l;
}
Zn(_D, "createSlottable");
var RD = /* @__PURE__ */ Zn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function gb(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = yb(f, u));
  }
  return { ...n, ...r };
}
Zn(gb, "mergeProps");
function vb(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Zn(vb, "getElementRef");
function hb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === mb;
}
Zn(hb, "isSlottable");
function yb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Zn(yb, "concatAriaDescribedby");
var ED = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), wD = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), TD = Object.defineProperty, OD = (n, l) => TD(n, "name", { value: l, configurable: !0 }), DD = [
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
], MD = DD.reduce((n, l) => {
  const r = /* @__PURE__ */ pb(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function AD(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
OD(AD, "dispatchDiscreteCustomEvent");
var ND = Object.defineProperty, zD = (n, l) => ND(n, "name", { value: l, configurable: !0 }), Sb = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ zD(function(l, r) {
    var m;
    const { container: a, ...u } = l, [f, d] = v.useState(!1);
    et(() => d(!0), []);
    const p = a || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? en.createPortal(/* @__PURE__ */ b.jsx(MD.div, { ...u, ref: r }), p) : null;
  }, "Portal")
), jD = Object.defineProperty, Ri = (n, l) => jD(n, "name", { value: l, configurable: !0 });
function xb(n, l) {
  return v.useReducer((r, a) => l[r][a] ?? r, n);
}
Ri(xb, "useStateMachine");
var _c = /* @__PURE__ */ Ri((n) => {
  const { present: l, children: r } = n, a = bb(l), u = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = Cb(a.ref, _b(u));
  return typeof r == "function" || a.isPresent ? v.cloneElement(u, { ref: f }) : null;
}, "Presence");
function bb(n) {
  const [l, r] = v.useState(), a = v.useRef(null), u = v.useRef(n), f = v.useRef("none"), d = v.useRef(void 0), p = n ? "mounted" : "unmounted", [m, y] = xb(p, {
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
    m === "mounted" ? (f.current = d.current ?? Fo(a.current), d.current = void 0) : f.current = "none";
  }, [m]), et(() => {
    const x = a.current, h = u.current;
    if (h !== n) {
      const _ = f.current, E = Fo(x);
      n ? (d.current = E, y("MOUNT")) : E === "none" || (x == null ? void 0 : x.display) === "none" ? y("UNMOUNT") : y(h && _ !== E ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, y]), et(() => {
    if (l) {
      let x;
      const h = l.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Ri((E) => {
        const T = Fo(a.current).includes(CSS.escape(E.animationName));
        if (E.target === l && T && (y("ANIMATION_END"), !u.current)) {
          const w = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", x = h.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = w);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Ri((E) => {
        E.target === l && (f.current = Fo(a.current));
      }, "handleAnimationStart");
      return l.addEventListener("animationstart", _), l.addEventListener("animationcancel", S), l.addEventListener("animationend", S), () => {
        h.clearTimeout(x), l.removeEventListener("animationstart", _), l.removeEventListener("animationcancel", S), l.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [l, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: v.useCallback((x) => {
      if (x) {
        const h = getComputedStyle(x);
        a.current = h, d.current = Fo(h);
      } else
        a.current = null;
      r(x);
    }, [])
  };
}
Ri(bb, "usePresence");
function vp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Ri(vp, "setRef");
function Cb(...n) {
  const l = v.useRef(n);
  return l.current = n, v.useCallback((r) => {
    const a = l.current;
    let u = !1;
    const f = a.map((d) => {
      const p = vp(d, r);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : vp(a[d], null);
        }
      };
  }, []);
}
Ri(Cb, "useStableComposedRefs");
function Fo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Ri(Fo, "getAnimationName");
function _b(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Ri(_b, "getElementRef");
var PD = Object.defineProperty, Qn = (n, l) => PD(n, "name", { value: l, configurable: !0 }), j0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Zp(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (Tb(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof j0 == "function"; )
          R = j0(R._payload);
        d = UD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? wb(d) : void 0, x = Cc(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? $D(n) : LD(n)
        );
      return u;
    }
    const h = Eb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
Qn(Zp, "createSlot");
var Rb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function HD(n) {
  const l = /* @__PURE__ */ Qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Rb, l;
}
Qn(HD, "createSlottable");
var UD = /* @__PURE__ */ Qn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Eb(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Ob(f, u));
  }
  return { ...n, ...r };
}
Qn(Eb, "mergeProps");
function wb(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Qn(wb, "getElementRef");
function Tb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Rb;
}
Qn(Tb, "isSlottable");
function Ob(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Qn(Ob, "concatAriaDescribedby");
var LD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), $D = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), VD = Object.defineProperty, BD = (n, l) => VD(n, "name", { value: l, configurable: !0 }), ID = [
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
], Rc = ID.reduce((n, l) => {
  const r = /* @__PURE__ */ Zp(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function GD(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
BD(GD, "dispatchDiscreteCustomEvent");
var qD = Object.defineProperty, Qp = (n, l) => qD(n, "name", { value: l, configurable: !0 }), Ku = 0, Vn = null;
function FD(n) {
  return Ec(), n.children;
}
Qp(FD, "FocusGuards");
function Ec() {
  v.useEffect(() => {
    Vn || (Vn = { start: hp(), end: hp() });
    const { start: n, end: l } = Vn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== l && document.body.insertAdjacentElement("beforeend", l), Ku++, () => {
      Ku === 1 && (Vn == null || Vn.start.remove(), Vn == null || Vn.end.remove(), Vn = null), Ku = Math.max(0, Ku - 1);
    };
  }, []);
}
Qp(Ec, "useFocusGuards");
function hp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Qp(hp, "createFocusGuard");
var kD = Object.defineProperty, Ai = (n, l) => kD(n, "name", { value: l, configurable: !0 }), Wr = /* @__PURE__ */ new WeakMap(), Xu = /* @__PURE__ */ new WeakMap(), Fd = 0, kd = /* @__PURE__ */ new Map(), YD = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), KD = "[aria-live], [data-radix-aria-hidden-exclude]", yp = "radix-aria-hidden-exclude-mount", Sp = "radix-aria-hidden-exclude-unmount";
function XD(n) {
  n.dispatchEvent(new Event(yp, { bubbles: !0, composed: !0 }));
}
Ai(XD, "notifyExcludedElementMounted");
function ZD(n) {
  n.dispatchEvent(
    new Event(Sp, { bubbles: !0, composed: !0 })
  );
}
Ai(ZD, "notifyExcludedElementUnmounting");
function Jp(n) {
  return n && (n.host || Jp(n.parentNode));
}
Ai(Jp, "unwrapHost");
function Db(n, l) {
  const r = /* @__PURE__ */ new Set();
  for (const a of l)
    if (n.contains(a))
      r.add(a);
    else {
      const u = Jp(a);
      u && n.contains(u) && r.add(u);
    }
  return r;
}
Ai(Db, "correctTargets");
function Wp(n, l, r, a) {
  const u = Db(l, n), f = kd.get(r) ?? /* @__PURE__ */ new WeakMap();
  kd.set(r, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(u);
  for (const A of l.querySelectorAll(KD))
    m.add(A);
  let y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), h = !1;
  return S(l, m), Fd++, l.addEventListener(yp, w), l.addEventListener(Sp, U), () => {
    h = !0, l.removeEventListener(yp, w), l.removeEventListener(Sp, U);
    for (const A of d)
      E(A);
    Fd--, Fd || (Wr = /* @__PURE__ */ new WeakMap(), Xu = /* @__PURE__ */ new WeakMap(), kd.clear());
  };
  function S(A, $) {
    y = /* @__PURE__ */ new Set(), x = new Set(m);
    for (const L of $)
      z(L);
    j(A), y.clear(), x.clear();
  }
  function _(A) {
    const $ = A.getAttribute(a), L = a === "inert" ? $ !== null : $ !== null && $ !== "false", q = (Wr.get(A) || 0) + 1, Z = (f.get(A) || 0) + 1;
    Wr.set(A, q), f.set(A, Z), d.add(A), q === 1 && L && Xu.set(A, !0), Z === 1 && A.setAttribute(r, "true"), L || A.setAttribute(a, "true");
  }
  function E(A) {
    const $ = Wr.get(A) - 1, L = f.get(A) - 1;
    Wr.set(A, $), f.set(A, L), d.delete(A), $ || (Xu.has(A) || A.removeAttribute(a), Xu.delete(A)), L || A.removeAttribute(r);
  }
  function R(A) {
    for (const $ of m)
      if (A.contains($))
        return !0;
    return !1;
  }
  function T(A) {
    for (const $ of m)
      if ($.contains(A))
        return !0;
    return !1;
  }
  function w(A) {
    const $ = A.target;
    let L = null, q = !1, Z = $;
    for (; Z && Z !== l; ) {
      if (d.has(Z)) {
        L = Z;
        break;
      }
      p.has(Z) && (q = !0), Z = Z.parentElement;
    }
    L ? (m.add($), E(L), S(L, [$])) : q && m.add($);
  }
  function U(A) {
    const $ = A.target;
    if (!m.has($))
      return;
    const L = [];
    let q = $.parentElement;
    for (; q && q !== l; )
      L.push(q), q = q.parentElement;
    queueMicrotask(() => {
      if (h || $.isConnected)
        return;
      m.delete($);
      let Z = null;
      for (const J of L)
        if (J.isConnected) {
          if (R(J) || T(J))
            break;
          p.has(J) && (Z = J);
        }
      if (Z) {
        for (const J of d)
          Z.contains(J) && E(J);
        _(Z);
      }
    });
  }
  function z(A) {
    !A || y.has(A) || (y.add(A), z(A.parentNode));
  }
  function j(A) {
    if (!(!A || x.has(A))) {
      p.add(A);
      for (const $ of A.children)
        if (!YD.has($.localName))
          if (y.has($))
            j($);
          else
            try {
              _($);
            } catch {
            }
    }
  }
}
Ai(Wp, "applyAttributeToOthers");
function wc(n, l, r = "data-aria-hidden") {
  return Wp(n, l, r, "aria-hidden");
}
Ai(wc, "hideOthers");
function Mb(n, l, r = "data-inert-ed") {
  return Wp(n, l, r, "inert");
}
Ai(Mb, "inertOthers");
function Ab() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Ai(Ab, "supportsInert");
function QD(n, l, r = "data-suppressed") {
  return (Ab() ? Mb : wc)(n, l, r);
}
Ai(QD, "suppressOthers");
var JD = Object.defineProperty, Vt = (n, l) => JD(n, "name", { value: l, configurable: !0 }), em = "Dialog", [Nb, DN] = /* @__PURE__ */ Tx(em), [WD, Jn] = Nb(em), eM = /* @__PURE__ */ Vt((n) => {
  const {
    __scopeDialog: l,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), m = v.useRef(null), { nodes: y, registry: x } = lb(), [h, S] = fc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: em
  }), _ = Qo(), E = Qo(), [R, T] = v.useState(_), [w, U] = v.useState(E), [z, j] = v.useState(() => /* @__PURE__ */ new Set()), [A, $] = v.useState(0);
  return /* @__PURE__ */ b.jsx(
    WD,
    {
      scope: l,
      triggerRef: p,
      contentRef: m,
      contentId: w || E,
      setContentId: U,
      titleId: R || _,
      setTitleId: T,
      descriptionIds: z,
      setDescriptionIds: j,
      titlePresent: A > 0,
      descriptionPresent: z.size > 0,
      setTitleCount: $,
      open: h,
      onOpenChange: S,
      onOpenToggle: v.useCallback(() => S((L) => !L), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: x,
      children: r
    }
  );
}, "Dialog"), zb = "DialogPortal", [tM, jb] = Nb(zb, {
  forceMount: void 0
}), nM = /* @__PURE__ */ Vt((n) => {
  const { __scopeDialog: l, forceMount: r, children: a, container: u } = n, f = Jn(zb, l);
  return /* @__PURE__ */ b.jsx(tM, { scope: l, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ b.jsx(_c, { present: r || f.open, children: /* @__PURE__ */ b.jsx(Sb, { asChild: !0, container: u, children: d }) })) });
}, "DialogPortal"), xp = "DialogOverlay", iM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(l, r) {
    const a = jb(xp, l.__scopeDialog), { forceMount: u = a.forceMount, ...f } = l, d = Jn(xp, l.__scopeDialog);
    return d.modal ? /* @__PURE__ */ b.jsx(_c, { present: u || d.open, children: /* @__PURE__ */ b.jsx(oM, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), lM = /* @__PURE__ */ Zp("DialogOverlay.RemoveScroll"), oM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(l, r) {
    const { __scopeDialog: a, ...u } = l, f = Jn(xp, a), d = Fx(), p = Cc(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ b.jsx(
        bc,
        {
          as: lM,
          allowPinchZoom: !0,
          shards: v.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ b.jsx(
            Rc.div,
            {
              "data-state": tm(f.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), la = "DialogContent", rM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(l, r) {
    const a = jb(la, l.__scopeDialog), { forceMount: u = a.forceMount, ...f } = l, d = Jn(la, l.__scopeDialog);
    return /* @__PURE__ */ b.jsx(_c, { present: u || d.open, children: d.modal ? /* @__PURE__ */ b.jsx(aM, { ...f, ref: r }) : /* @__PURE__ */ b.jsx(uM, { ...f, ref: r }) });
  }, "DialogContent")
), aM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(l, r) {
    const a = Jn(la, l.__scopeDialog), u = v.useRef(null), f = Cc(r, a.contentRef, u);
    return v.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return wc(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ b.jsx(
      Pb,
      {
        ...l,
        ref: f,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: Qe(l.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = a.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: Qe(l.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: Qe(
          l.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), uM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(l, r) {
    const a = Jn(la, l.__scopeDialog), u = v.useRef(!1), f = v.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      Pb,
      {
        ...l,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, m;
          (p = l.onCloseAutoFocus) == null || p.call(l, d), d.defaultPrevented || (u.current || (m = a.triggerRef.current) == null || m.focus(), d.preventDefault()), u.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, x;
          (y = l.onInteractOutside) == null || y.call(l, d), d.defaultPrevented || (u.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((x = a.triggerRef.current) == null ? void 0 : x.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Pb = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(l, r) {
    const {
      __scopeDialog: a,
      trapFocus: u,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: y,
      ...x
    } = l, h = Jn(la, a);
    Ec();
    const { setContentId: S } = h;
    return et(() => (S(Tc(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ b.jsx(ib, { registry: h.branchRegistry, children: /* @__PURE__ */ b.jsx(
      tb,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ b.jsx(
          qx,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? Hb(p, ...h.descriptionIds) : p,
            "data-state": tm(h.open),
            ...x,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), cM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(l, r) {
    const { __scopeDialog: a, id: u, ...f } = l, d = Jn("DialogTitle", a), { setTitleCount: p, setTitleId: m } = d;
    return et(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), et(() => (m(Tc(u) || void 0), () => m(void 0)), [u, m]), /* @__PURE__ */ b.jsx(Rc.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), sM = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(l, r) {
    const { __scopeDialog: a, id: u, ...f } = l, d = Jn("DialogDescription", a), { setDescriptionIds: p } = d, m = Qo(), y = Tc(u) || m;
    return et(() => (p((x) => {
      if (x.has(y))
        return x;
      const h = new Set(x);
      return h.add(y), h;
    }), () => {
      p((x) => {
        const h = new Set(x);
        return h.delete(y), h.size === x.size ? x : h;
      });
    }), [p, y]), /* @__PURE__ */ b.jsx(Rc.p, { id: y, ...f, ref: r });
  }, "DialogDescription")
), fM = "DialogClose", dM = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(l, r) {
    const { __scopeDialog: a, ...u } = l, f = Jn(fM, a);
    return /* @__PURE__ */ b.jsx(
      Rc.button,
      {
        type: "button",
        ...u,
        ref: r,
        onClick: Qe(l.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Hb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Vt(Hb, "concatAriaDescribedby");
function tm(n) {
  return n ? "open" : "closed";
}
Vt(tm, "getState");
function Tc(n) {
  return typeof n == "number" ? String(n) : n;
}
Vt(Tc, "toValidId");
var pM = Object.defineProperty, mn = (n, l) => pM(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function mM(n, l) {
  const r = v.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ mn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return mn(u, "useContext"), [a, u];
}
mn(mM, "createContext");
// @__NO_SIDE_EFFECTS__
function nm(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ mn((h) => {
      var w;
      const { scope: S, children: _, ...E } = h, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ b.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, _ = {}) {
      var w;
      const { optional: E = !1 } = _, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return mn(x, "useContext"), [y, x];
  }
  mn(a, "createContext");
  const u = /* @__PURE__ */ mn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ mn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, Ub(u, ...l)];
}
mn(nm, "createContextScope");
function Ub(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ mn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ mn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
mn(Ub, "composeContextScopes");
var gM = Object.defineProperty, im = (n, l) => gM(n, "name", { value: l, configurable: !0 });
function bp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
im(bp, "setRef");
function Lb(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = bp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : bp(n[u], null);
        }
      };
  };
}
im(Lb, "composeRefs");
function Gl(...n) {
  return v.useCallback(Lb(...n), n);
}
im(Gl, "useComposedRefs");
var vM = Object.defineProperty, Wn = (n, l) => vM(n, "name", { value: l, configurable: !0 }), P0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function oa(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (Ib(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof P0 == "function"; )
          R = P0(R._payload);
        d = yM(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? Bb(d) : void 0, x = Gl(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? xM(n) : SM(n)
        );
      return u;
    }
    const h = Vb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
Wn(oa, "createSlot");
var $b = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function hM(n) {
  const l = /* @__PURE__ */ Wn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = $b, l;
}
Wn(hM, "createSlottable");
var yM = /* @__PURE__ */ Wn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Vb(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Gb(f, u));
  }
  return { ...n, ...r };
}
Wn(Vb, "mergeProps");
function Bb(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Wn(Bb, "getElementRef");
function Ib(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === $b;
}
Wn(Ib, "isSlottable");
function Gb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Wn(Gb, "concatAriaDescribedby");
var SM = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), xM = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), bM = Object.defineProperty, st = (n, l) => bM(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function qb(n) {
  const l = n + "CollectionProvider", [r, a] = /* @__PURE__ */ nm(l), [u, f] = r(
    l,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ st((R) => {
    const { scope: T, children: w } = R, U = v.useRef(null), z = v.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ b.jsx(u, { scope: T, itemMap: z, collectionRef: U, children: w });
  }, "CollectionProvider");
  d.displayName = l;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ oa(p), y = v.forwardRef(
    (R, T) => {
      const { scope: w, children: U } = R, z = f(p, w), j = Gl(T, z.collectionRef);
      return /* @__PURE__ */ b.jsx(m, { ref: j, children: U });
    }
  );
  y.displayName = p;
  const x = n + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ oa(x), _ = v.forwardRef(
    (R, T) => {
      const { scope: w, children: U, ...z } = R, j = v.useRef(null), A = Gl(T, j), $ = f(x, w);
      return v.useEffect(() => ($.itemMap.set(j, { ref: j, ...z }), () => void $.itemMap.delete(j))), /* @__PURE__ */ b.jsx(S, { [h]: "", ref: A, children: U });
    }
  );
  _.displayName = x;
  function E(R) {
    const T = f(n + "CollectionConsumer", R);
    return v.useCallback(() => {
      const U = T.collectionRef.current;
      if (!U) return [];
      const z = Array.from(U.querySelectorAll(`[${h}]`));
      return Array.from(T.itemMap.values()).sort(
        ($, L) => z.indexOf($.ref.current) - z.indexOf(L.ref.current)
      );
    }, [T.collectionRef, T.itemMap]);
  }
  return st(E, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: _ },
    E,
    a
  ];
}
st(qb, "createCollection");
var H0 = /* @__PURE__ */ new WeakMap(), We, Jt, Zu = (Jt = class extends Map {
  constructor(r) {
    super(r);
    Ky(this, We);
    bd(this, We, [...super.keys()]), H0.set(this, !0);
  }
  set(r, a) {
    return H0.get(this) && !this.has(r) && Ct(this, We).push(r), super.set(r, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, a, u) {
    const f = this.has(a), d = f ? this.size : this.size + 1, p = lm(r), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? Ct(this, We).indexOf(a) === m : m === this.size)
      return this.set(a, u), this;
    const y = Ct(this, We).filter((h) => h !== a);
    y.splice(m, 0, a);
    const x = y.map((h) => [
      h,
      h === a ? u : this.get(h)
    ]);
    this.clear();
    for (const [h, S] of x)
      this.set(h, S);
    return this;
  }
  with(r, a, u) {
    const f = new Jt(this);
    return f.insert(r, a, u), f;
  }
  before(r) {
    const a = Ct(this, We).indexOf(r) - 1;
    if (!(a < 0))
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, a, u) {
    const f = Ct(this, We).indexOf(r);
    if (f === -1)
      return this;
    const d = Ct(this, We).indexOf(a), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, a, u);
  }
  after(r) {
    let a = Ct(this, We).indexOf(r);
    if (a = a === -1 || a === this.size - 1 ? -1 : a + 1, a !== -1)
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, a, u) {
    const f = Ct(this, We).indexOf(r);
    if (f === -1)
      return this;
    const d = Ct(this, We).indexOf(a), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, a, u);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return bd(this, We, []), super.clear();
  }
  delete(r) {
    const a = super.delete(r);
    return a && Ct(this, We).splice(Ct(this, We).indexOf(r), 1), a;
  }
  deleteAt(r) {
    const a = this.keyAt(r);
    return a !== void 0 ? this.delete(a) : !1;
  }
  at(r) {
    const a = ic(Ct(this, We), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = ic(Ct(this, We), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return Ct(this, We).indexOf(r);
  }
  keyAt(r) {
    return ic(Ct(this, We), r);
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
    return new Jt(u);
  }
  map(r, a) {
    const u = [];
    let f = 0;
    for (const d of this)
      u.push([d[0], Reflect.apply(r, a, [d, f, this])]), f++;
    return new Jt(u);
  }
  reduce(...r) {
    const [a, u] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = u;
    for (const m of this)
      d === 0 && !f ? p = m : p = Reflect.apply(a, this, [p, m, d, this]), d++;
    return p;
  }
  reduceRight(...r) {
    const [a, u] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = u;
    for (let p = this.size - 1; p >= 0; p--) {
      const m = this.entryAt(p);
      p === this.size - 1 && !f ? d = m : d = Reflect.apply(a, this, [d, m, p, this]);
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
    return new Jt(a);
  }
  toReversed() {
    const r = new Jt();
    for (let a = this.size - 1; a >= 0; a--) {
      const u = this.keyAt(a), f = this.get(u);
      r.set(u, f);
    }
    return r;
  }
  toSpliced(...r) {
    const a = [...this.entries()];
    return a.splice(...r), new Jt(a);
  }
  slice(r, a) {
    const u = new Jt();
    for (const f of Ct(this, We).slice(r, a))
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
}, We = new WeakMap(), st(Jt, "OrderedDict"), Jt);
function ic(n, l) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, l);
  const r = Fb(n, l);
  return r === -1 ? void 0 : n[r];
}
st(ic, "at");
function Fb(n, l) {
  const r = n.length, a = lm(l), u = a >= 0 ? a : r + a;
  return u < 0 || u >= r ? -1 : u;
}
st(Fb, "toSafeIndex");
function lm(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
st(lm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function CM(n) {
  const l = n + "CollectionProvider", [r, a] = /* @__PURE__ */ nm(l), [u, f] = r(l);
  u.displayName = n + "CollectionStableContextProvider";
  const [d, p] = r(l);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ st(({ state: $, ...L }) => $ ? /* @__PURE__ */ b.jsx(x, { ...L, state: $ }) : /* @__PURE__ */ b.jsx(y, { ...L }), "CollectionProvider");
  m.displayName = l;
  const y = /* @__PURE__ */ st(($) => {
    const L = U();
    return /* @__PURE__ */ b.jsx(x, { ...$, state: L });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const x = /* @__PURE__ */ st(($) => {
    const { scope: L, children: q, state: Z } = $, J = v.useRef(null), [ue, le] = v.useState(
      null
    ), pe = Gl(J, le), [fe, de] = Z, Y = v.useRef(
      new Zu()
    ), te = v.useCallback(() => {
      const K = Y.current;
      return Kb(K) || K.sort(lc), K;
    }, []);
    return v.useEffect(() => {
      if (!ue)
        return;
      const K = Xb(() => {
        de((oe) => {
          const Q = oe.toSorted(lc);
          return Q.some(([Ne], Ge) => oe.keyAt(Ge) !== Ne) ? Q : oe;
        });
      });
      return K.observe(ue, {
        childList: !0,
        subtree: !0
      }), () => {
        K.disconnect();
      };
    }, [ue, de]), /* @__PURE__ */ b.jsx(
      u,
      {
        scope: L,
        collectionElementRef: pe,
        collectionElementRefObject: J,
        getCollection: te,
        setCollection: de,
        registryRef: Y,
        children: /* @__PURE__ */ b.jsx(
          d,
          {
            scope: L,
            collectionElement: ue,
            collection: fe,
            children: q
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", S = /* @__PURE__ */ oa(h), _ = v.forwardRef(
    ($, L) => {
      const { scope: q, children: Z } = $, J = f(h, q), ue = Gl(L, J.collectionElementRef);
      return /* @__PURE__ */ b.jsx(S, { ref: ue, children: Z });
    }
  );
  _.displayName = h;
  const E = n + "CollectionItemSlot", R = "data-radix-collection-item", T = /* @__PURE__ */ oa(E), w = v.forwardRef(
    ($, L) => {
      const { scope: q, children: Z, ...J } = $, ue = v.useRef(null), le = f(E, q), { setCollection: pe, registryRef: fe } = le, de = v.useRef(J);
      kb(de.current, J) || (de.current = J);
      const Y = de.current, te = v.useCallback(
        (Q) => {
          const he = fe.current;
          Q ? he.set(Q, {
            ...de.current,
            element: Q
          }) : ue.current && he.delete(ue.current);
        },
        [fe]
      ), K = Gl(L, te, ue);
      et(() => {
        const Q = ue.current, he = fe.current;
        Q && he.has(Q) && he.set(Q, { ...Y, element: Q });
      }, [Y, fe]);
      const oe = v.useRef(null);
      return v.useEffect(() => {
        const Q = ue.current, he = oe.current;
        ((he == null ? void 0 : he.element) ?? null) === Q && (!Q || (he == null ? void 0 : he.itemData) === Y) || (oe.current = Q ? { element: Q, itemData: Y } : null, pe((Ne) => {
          const Ge = new Zu(Ne);
          return he && he.element !== Q && Ge.delete(he.element), Q && Ge.set(Q, { ...Y, element: Q }), Ge.sort(lc);
        }));
      }), v.useEffect(() => () => {
        const Q = oe.current;
        oe.current = null, Q && pe((he) => {
          if (!he.has(Q.element))
            return he;
          const Ne = new Zu(he);
          return Ne.delete(Q.element), Ne;
        });
      }, [pe]), /* @__PURE__ */ b.jsx(T, { [R]: "", ref: K, children: Z });
    }
  );
  w.displayName = E;
  function U() {
    return v.useState(new Zu());
  }
  st(U, "useInitCollection");
  function z($) {
    const { collection: L } = p(n + "CollectionConsumer", $);
    return L;
  }
  st(z, "useCollection");
  function j($) {
    const { getCollection: L } = f(n + "CollectionConsumer", $);
    return L;
  }
  return st(j, "useGetCollection"), [
    { Provider: m, Slot: _, ItemSlot: w },
    {
      createCollectionScope: a,
      useCollection: z,
      useGetCollection: j,
      useInitCollection: U
    }
  ];
}
st(CM, "createCollection");
function kb(n, l) {
  if (n === l) return !0;
  if (typeof n != "object" || typeof l != "object" || n == null || l == null) return !1;
  const r = Object.keys(n), a = Object.keys(l);
  if (r.length !== a.length) return !1;
  for (const u of r)
    if (!Object.prototype.hasOwnProperty.call(l, u) || n[u] !== l[u]) return !1;
  return !0;
}
st(kb, "shallowEqual");
function Yb(n, l) {
  return !!(l.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
st(Yb, "isElementPreceding");
function Kb(n) {
  let l;
  for (const r of n.keys()) {
    if (l) {
      const a = l.compareDocumentPosition(r);
      if (!(a & Node.DOCUMENT_POSITION_DISCONNECTED) && a & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    l = r;
  }
  return !0;
}
st(Kb, "isInDocumentOrder");
function lc(n, l) {
  return !n[1].element || !l[1].element ? 0 : Yb(n[1].element, l[1].element) ? -1 : 1;
}
st(lc, "sortByDocumentPosition");
function Xb(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
st(Xb, "getChildListObserver");
var _M = Object.defineProperty, om = (n, l) => _M(n, "name", { value: l, configurable: !0 });
function Cp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
om(Cp, "setRef");
function Zb(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Cp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Cp(n[u], null);
        }
      };
  };
}
om(Zb, "composeRefs");
function ei(...n) {
  return v.useCallback(Zb(...n), n);
}
om(ei, "useComposedRefs");
var RM = Object.defineProperty, gn = (n, l) => RM(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function EM(n, l) {
  const r = v.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ gn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return gn(u, "useContext"), [a, u];
}
gn(EM, "createContext");
// @__NO_SIDE_EFFECTS__
function Qb(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ gn((h) => {
      var w;
      const { scope: S, children: _, ...E } = h, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ b.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, _ = {}) {
      var w;
      const { optional: E = !1 } = _, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return gn(x, "useContext"), [y, x];
  }
  gn(a, "createContext");
  const u = /* @__PURE__ */ gn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ gn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, Jb(u, ...l)];
}
gn(Qb, "createContextScope");
function Jb(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ gn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ gn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
gn(Jb, "composeContextScopes");
var wM = Object.defineProperty, TM = (n, l) => wM(n, "name", { value: l, configurable: !0 }), OM = {
  LTR: "ltr"
}, DM = v.createContext(void 0);
function Wb(n) {
  const l = v.useContext(DM);
  return n || l || OM.LTR;
}
TM(Wb, "useDirection");
const MM = ["top", "right", "bottom", "left"], pl = Math.min, Ci = Math.max, dc = Math.round, Qu = Math.floor, _i = (n) => ({
  x: n,
  y: n
}), AM = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function eC(n, l, r) {
  return Ci(n, pl(l, r));
}
function Ei(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function ml(n) {
  return n.split("-")[0];
}
function tr(n) {
  return n.split("-")[1];
}
function rm(n) {
  return n === "x" ? "y" : "x";
}
function am(n) {
  return n === "y" ? "height" : "width";
}
function In(n) {
  const l = n[0];
  return l === "t" || l === "b" ? "y" : "x";
}
function um(n) {
  return rm(In(n));
}
function NM(n, l, r) {
  r === void 0 && (r = !1);
  const a = tr(n), u = um(n), f = am(u);
  let d = u === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return l.reference[f] > l.floating[f] && (d = pc(d)), [d, pc(d)];
}
function zM(n) {
  const l = pc(n);
  return [_p(n), l, _p(l)];
}
function _p(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const U0 = ["left", "right"], L0 = ["right", "left"], jM = ["top", "bottom"], PM = ["bottom", "top"];
function HM(n, l, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? l ? L0 : U0 : l ? U0 : L0;
    case "left":
    case "right":
      return l ? jM : PM;
    default:
      return [];
  }
}
function UM(n, l, r, a) {
  const u = tr(n);
  let f = HM(ml(n), r === "start", a);
  return u && (f = f.map((d) => d + "-" + u), l && (f = f.concat(f.map(_p)))), f;
}
function pc(n) {
  const l = ml(n);
  return AM[l] + n.slice(l.length);
}
function LM(n) {
  var l, r, a, u;
  return {
    top: (l = n.top) != null ? l : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (u = n.left) != null ? u : 0
  };
}
function tC(n) {
  return typeof n != "number" ? LM(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function mc(n) {
  const {
    x: l,
    y: r,
    width: a,
    height: u
  } = n;
  return {
    width: a,
    height: u,
    top: r,
    left: l,
    right: l + a,
    bottom: r + u,
    x: l,
    y: r
  };
}
function $0(n, l, r) {
  let {
    reference: a,
    floating: u
  } = n;
  const f = In(l), d = um(l), p = am(d), m = ml(l), y = f === "y", x = a.x + a.width / 2 - u.width / 2, h = a.y + a.height / 2 - u.height / 2, S = a[p] / 2 - u[p] / 2;
  let _;
  switch (m) {
    case "top":
      _ = {
        x,
        y: a.y - u.height
      };
      break;
    case "bottom":
      _ = {
        x,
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
  const E = tr(l);
  return E && (_[d] += S * (E === "end" ? 1 : -1) * (r && y ? -1 : 1)), _;
}
async function $M(n, l) {
  var r;
  l === void 0 && (l = {});
  const {
    x: a,
    y: u,
    platform: f,
    rects: d,
    elements: p,
    strategy: m
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: x = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: _ = 0
  } = Ei(l, n), E = tC(_), T = p[S ? h === "floating" ? "reference" : "floating" : h], w = mc(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(T))) == null || r ? T : T.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: m
  })), U = h === "floating" ? {
    x: a,
    y: u,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, z = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), j = await (f.isElement == null ? void 0 : f.isElement(z)) && await (f.getScale == null ? void 0 : f.getScale(z)) || {
    x: 1,
    y: 1
  }, A = mc(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: U,
    offsetParent: z,
    strategy: m
  }) : U);
  return {
    top: (w.top - A.top + E.top) / j.y,
    bottom: (A.bottom - w.bottom + E.bottom) / j.y,
    left: (w.left - A.left + E.left) / j.x,
    right: (A.right - w.right + E.right) / j.x
  };
}
const VM = 50, BM = async (n, l, r) => {
  const {
    placement: a = "bottom",
    strategy: u = "absolute",
    middleware: f = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: $M
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(l));
  let y = await d.getElementRects({
    reference: n,
    floating: l,
    strategy: u
  }), {
    x,
    y: h
  } = $0(y, a, m), S = a, _ = 0;
  const E = {};
  for (let R = 0; R < f.length; R++) {
    const T = f[R];
    if (!T)
      continue;
    const {
      name: w,
      fn: U
    } = T, {
      x: z,
      y: j,
      data: A,
      reset: $
    } = await U({
      x,
      y: h,
      initialPlacement: a,
      placement: S,
      strategy: u,
      middlewareData: E,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: l
      }
    });
    x = z ?? x, h = j ?? h, E[w] = {
      ...E[w],
      ...A
    }, $ && _ < VM && (_++, typeof $ == "object" && ($.placement && (S = $.placement), $.rects && (y = $.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: l,
      strategy: u
    }) : $.rects), {
      x,
      y: h
    } = $0(y, S, m)), R = -1);
  }
  return {
    x,
    y: h,
    placement: S,
    strategy: u,
    middlewareData: E
  };
}, IM = (n) => ({
  name: "arrow",
  options: n,
  async fn(l) {
    const {
      x: r,
      y: a,
      placement: u,
      rects: f,
      platform: d,
      elements: p,
      middlewareData: m
    } = l, {
      element: y,
      padding: x = 0
    } = Ei(n, l) || {};
    if (y == null)
      return {};
    const h = tC(x), S = {
      x: r,
      y: a
    }, _ = um(u), E = am(_), R = await d.getDimensions(y), T = _ === "y", w = T ? "top" : "left", U = T ? "bottom" : "right", z = T ? "clientHeight" : "clientWidth", j = f.reference[E] + f.reference[_] - S[_] - f.floating[E], A = S[_] - f.reference[_], $ = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let L = $ ? $[z] : 0;
    (!L || !await (d.isElement == null ? void 0 : d.isElement($))) && (L = p.floating[z] || f.floating[E]);
    const q = j / 2 - A / 2, Z = L / 2 - R[E] / 2 - 1, J = pl(h[w], Z), ue = pl(h[U], Z), le = L - R[E] - ue, pe = L / 2 - R[E] / 2 + q, fe = eC(J, pe, le), de = !m.arrow && tr(u) != null && pe !== fe && f.reference[E] / 2 - (pe < J ? J : ue) - R[E] / 2 < 0, Y = de ? pe < J ? pe - J : pe - le : 0;
    return {
      [_]: S[_] + Y,
      data: {
        [_]: fe,
        centerOffset: pe - fe - Y,
        ...de && {
          alignmentOffset: Y
        }
      },
      reset: de
    };
  }
}), GM = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(l) {
      var r, a;
      const {
        placement: u,
        middlewareData: f,
        rects: d,
        initialPlacement: p,
        platform: m,
        elements: y
      } = l, {
        mainAxis: x = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: E = "none",
        flipAlignment: R = !0,
        ...T
      } = Ei(n, l);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const w = ml(u), U = In(p), z = ml(p) === p, j = await (m.isRTL == null ? void 0 : m.isRTL(y.floating)), A = S || (z || !R ? [pc(p)] : zM(p)), $ = E !== "none";
      !S && $ && A.push(...UM(p, R, E, j));
      const L = [p, ...A], q = await m.detectOverflow(l, T), Z = [];
      let J = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (x && Z.push(q[w]), h) {
        const fe = NM(u, d, j);
        Z.push(q[fe[0]], q[fe[1]]);
      }
      if (J = [...J, {
        placement: u,
        overflows: Z
      }], !Z.every((fe) => fe <= 0)) {
        var ue, le;
        const fe = (((ue = f.flip) == null ? void 0 : ue.index) || 0) + 1, de = L[fe];
        if (de && (!(h === "alignment" ? U !== In(de) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((K) => In(K.placement) === U ? K.overflows[0] > 0 : !0)))
          return {
            data: {
              index: fe,
              overflows: J
            },
            reset: {
              placement: de
            }
          };
        let Y = (le = J.filter((te) => te.overflows[0] <= 0).sort((te, K) => te.overflows[1] - K.overflows[1])[0]) == null ? void 0 : le.placement;
        if (!Y)
          switch (_) {
            case "bestFit": {
              var pe;
              const te = (pe = J.filter((K) => {
                if ($) {
                  const oe = In(K.placement);
                  return oe === U || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  oe === "y";
                }
                return !0;
              }).map((K) => [K.placement, K.overflows.filter((oe) => oe > 0).reduce((oe, Q) => oe + Q, 0)]).sort((K, oe) => K[1] - oe[1])[0]) == null ? void 0 : pe[0];
              te && (Y = te);
              break;
            }
            case "initialPlacement":
              Y = p;
              break;
          }
        if (u !== Y)
          return {
            reset: {
              placement: Y
            }
          };
      }
      return {};
    }
  };
};
function V0(n, l) {
  return {
    top: n.top - l.height,
    right: n.right - l.width,
    bottom: n.bottom - l.height,
    left: n.left - l.width
  };
}
function B0(n) {
  return MM.some((l) => n[l] >= 0);
}
const qM = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(l) {
      const {
        rects: r,
        platform: a
      } = l, {
        strategy: u = "referenceHidden",
        ...f
      } = Ei(n, l);
      switch (u) {
        case "referenceHidden": {
          const d = await a.detectOverflow(l, {
            ...f,
            elementContext: "reference"
          }), p = V0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: B0(p)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(l, {
            ...f,
            altBoundary: !0
          }), p = V0(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: B0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, nC = /* @__PURE__ */ new Set(["left", "top"]);
async function FM(n, l) {
  const {
    placement: r,
    platform: a,
    elements: u
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)), d = ml(r), p = tr(r), m = In(r) === "y", y = nC.has(d) ? -1 : 1, x = f && m ? -1 : 1, h = Ei(l, n);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: E
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return p && typeof E == "number" && (_ = p === "end" ? E * -1 : E), m ? {
    x: _ * x,
    y: S * y
  } : {
    x: S * y,
    y: _ * x
  };
}
const kM = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(l) {
      var r, a;
      const {
        x: u,
        y: f,
        placement: d,
        middlewareData: p
      } = l, m = await FM(l, n);
      return d === ((r = p.offset) == null ? void 0 : r.placement) && (a = p.arrow) != null && a.alignmentOffset ? {} : {
        x: u + m.x,
        y: f + m.y,
        data: {
          ...m,
          placement: d
        }
      };
    }
  };
}, YM = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(l) {
      const {
        x: r,
        y: a,
        placement: u,
        platform: f
      } = l, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: m = {
          fn: (U) => {
            let {
              x: z,
              y: j
            } = U;
            return {
              x: z,
              y: j
            };
          }
        },
        ...y
      } = Ei(n, l), x = {
        x: r,
        y: a
      }, h = await f.detectOverflow(l, y), S = In(u), _ = rm(S);
      let E = x[_], R = x[S];
      const T = (U, z) => eC(z + h[U === "y" ? "top" : "left"], z, z - h[U === "y" ? "bottom" : "right"]);
      d && (E = T(_, E)), p && (R = T(S, R));
      const w = m.fn({
        ...l,
        [_]: E,
        [S]: R
      });
      return {
        ...w,
        data: {
          x: w.x - r,
          y: w.y - a,
          enabled: {
            [_]: d,
            [S]: p
          }
        }
      };
    }
  };
}, KM = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(l) {
      var r, a;
      const {
        x: u,
        y: f,
        placement: d,
        rects: p,
        middlewareData: m
      } = l, {
        offset: y = 0,
        mainAxis: x = !0,
        crossAxis: h = !0
      } = Ei(n, l), S = {
        x: u,
        y: f
      }, _ = In(d), E = rm(_);
      let R = S[E], T = S[_];
      const w = Ei(y, l), U = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (r = w.mainAxis) != null ? r : 0,
        crossAxis: (a = w.crossAxis) != null ? a : 0
      };
      if (x) {
        const A = E === "y" ? "height" : "width", $ = p.reference[E] - p.floating[A] + U.mainAxis, L = p.reference[E] + p.reference[A] - U.mainAxis;
        R < $ ? R = $ : R > L && (R = L);
      }
      if (h) {
        var z, j;
        const A = E === "y" ? "width" : "height", $ = nC.has(ml(d)), L = p.reference[_] - p.floating[A] + ($ && ((z = m.offset) == null ? void 0 : z[_]) || 0) + ($ ? 0 : U.crossAxis), q = p.reference[_] + p.reference[A] + ($ ? 0 : ((j = m.offset) == null ? void 0 : j[_]) || 0) - ($ ? U.crossAxis : 0);
        T < L ? T = L : T > q && (T = q);
      }
      return {
        [E]: R,
        [_]: T
      };
    }
  };
}, XM = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(l) {
      const {
        placement: r,
        rects: a,
        platform: u,
        elements: f
      } = l, {
        apply: d = () => {
        },
        ...p
      } = Ei(n, l), m = await u.detectOverflow(l, p), y = ml(r), x = tr(r), h = In(r) === "y", {
        width: S,
        height: _
      } = a.floating;
      let E, R;
      y === "top" || y === "bottom" ? (E = y, R = x === (await (u.isRTL == null ? void 0 : u.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (R = y, E = x === "end" ? "top" : "bottom");
      const T = _ - m.top - m.bottom, w = S - m.left - m.right, U = pl(_ - m[E], T), z = pl(S - m[R], w), j = l.middlewareData.shift, A = !j;
      let $ = U, L = z;
      j != null && j.enabled.x && (L = w), j != null && j.enabled.y && ($ = T), A && !x && (h ? L = S - 2 * Ci(m.left, m.right) : $ = _ - 2 * Ci(m.top, m.bottom)), await d({
        ...l,
        availableWidth: L,
        availableHeight: $
      });
      const q = await u.getDimensions(f.floating);
      return S !== q.width || _ !== q.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Oc() {
  return typeof window < "u";
}
function nr(n) {
  return iC(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Lt(n) {
  var l;
  return (n == null || (l = n.ownerDocument) == null ? void 0 : l.defaultView) || window;
}
function Ni(n) {
  var l;
  return (l = (iC(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : l.documentElement;
}
function iC(n) {
  return Oc() ? n instanceof Node || n instanceof Lt(n).Node : !1;
}
function Fn(n) {
  return Oc() ? n instanceof Element || n instanceof Lt(n).Element : !1;
}
function vl(n) {
  return Oc() ? n instanceof HTMLElement || n instanceof Lt(n).HTMLElement : !1;
}
function I0(n) {
  return !Oc() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Lt(n).ShadowRoot;
}
function Dc(n) {
  const {
    overflow: l,
    overflowX: r,
    overflowY: a,
    display: u
  } = kn(n);
  return /auto|scroll|overlay|hidden|clip/.test(l + a + r) && u !== "inline" && u !== "contents";
}
function ZM(n) {
  return /^(table|td|th)$/.test(nr(n));
}
function Mc(n) {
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
const QM = /transform|translate|scale|rotate|perspective|filter/, JM = /paint|layout|strict|content/, Il = (n) => !!n && n !== "none";
let Yd;
function cm(n) {
  const l = Fn(n) ? kn(n) : n;
  return Il(l.transform) || Il(l.translate) || Il(l.scale) || Il(l.rotate) || Il(l.perspective) || !sm() && (Il(l.backdropFilter) || Il(l.filter)) || QM.test(l.willChange || "") || JM.test(l.contain || "");
}
function WM(n) {
  let l = kl(n);
  for (; vl(l) && !ra(l); ) {
    if (cm(l))
      return l;
    if (Mc(l))
      return null;
    l = kl(l);
  }
  return null;
}
function sm() {
  return Yd == null && (Yd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Yd;
}
function ra(n) {
  return /^(html|body|#document)$/.test(nr(n));
}
function kn(n) {
  return Lt(n).getComputedStyle(n);
}
function Ac(n) {
  return Fn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function kl(n) {
  if (nr(n) === "html")
    return n;
  const l = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    I0(n) && n.host || // Fallback.
    Ni(n)
  );
  return I0(l) ? l.host : l;
}
function lC(n) {
  const l = kl(n);
  return ra(l) ? (n.ownerDocument || n).body : vl(l) && Dc(l) ? l : lC(l);
}
function aa(n, l, r) {
  var a;
  l === void 0 && (l = []), r === void 0 && (r = !0);
  const u = lC(n), f = u === ((a = n.ownerDocument) == null ? void 0 : a.body), d = Lt(u);
  if (f) {
    const p = Rp(d);
    return l.concat(d, d.visualViewport || [], Dc(u) ? u : [], p && r ? aa(p) : []);
  } else
    return l.concat(u, aa(u, [], r));
}
function Rp(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function oC(n) {
  const l = kn(n);
  let r = parseFloat(l.width) || 0, a = parseFloat(l.height) || 0;
  const u = vl(n), f = u ? n.offsetWidth : r, d = u ? n.offsetHeight : a, p = dc(r) !== f || dc(a) !== d;
  return p && (r = f, a = d), {
    width: r,
    height: a,
    $: p
  };
}
function fm(n) {
  return Fn(n) ? n : n.contextElement;
}
function Ko(n) {
  const l = fm(n);
  if (!vl(l))
    return _i(1);
  const r = l.getBoundingClientRect(), {
    width: a,
    height: u,
    $: f
  } = oC(l);
  let d = (f ? dc(r.width) : r.width) / a, p = (f ? dc(r.height) : r.height) / u;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const eA = /* @__PURE__ */ _i(0);
function rC(n) {
  const l = Lt(n);
  return !sm() || !l.visualViewport ? eA : {
    x: l.visualViewport.offsetLeft,
    y: l.visualViewport.offsetTop
  };
}
function tA(n, l, r) {
  return l === void 0 && (l = !1), !!r && l && r === Lt(n);
}
function Yl(n, l, r, a) {
  l === void 0 && (l = !1), r === void 0 && (r = !1);
  const u = n.getBoundingClientRect(), f = fm(n);
  let d = _i(1);
  l && (a ? Fn(a) && (d = Ko(a)) : d = Ko(n));
  const p = tA(f, r, a) ? rC(f) : _i(0);
  let m = (u.left + p.x) / d.x, y = (u.top + p.y) / d.y, x = u.width / d.x, h = u.height / d.y;
  if (f && a) {
    const S = Lt(f), _ = Fn(a) ? Lt(a) : a;
    let E = S, R = Rp(E);
    for (; R && _ !== E; ) {
      const T = Ko(R), w = R.getBoundingClientRect(), U = kn(R), z = w.left + (R.clientLeft + parseFloat(U.paddingLeft)) * T.x, j = w.top + (R.clientTop + parseFloat(U.paddingTop)) * T.y;
      m *= T.x, y *= T.y, x *= T.x, h *= T.y, m += z, y += j, E = Lt(R), R = Rp(E);
    }
  }
  return mc({
    width: x,
    height: h,
    x: m,
    y
  });
}
function Nc(n, l) {
  const r = Ac(n).scrollLeft;
  return l ? l.left + r : Yl(Ni(n)).left + r;
}
function aC(n, l) {
  const r = n.getBoundingClientRect(), a = r.left + l.scrollLeft - Nc(n, r), u = r.top + l.scrollTop;
  return {
    x: a,
    y: u
  };
}
function nA(n) {
  let {
    elements: l,
    rect: r,
    offsetParent: a,
    strategy: u
  } = n;
  const f = u === "fixed", d = Ni(a), p = l ? Mc(l.floating) : !1;
  if (a === d || p && f)
    return r;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = _i(1);
  const x = _i(0), h = vl(a);
  if ((h || !f) && ((nr(a) !== "body" || Dc(d)) && (m = Ac(a)), h)) {
    const _ = Yl(a);
    y = Ko(a), x.x = _.x + a.clientLeft, x.y = _.y + a.clientTop;
  }
  const S = d && !h && !f ? aC(d, m) : _i(0);
  return {
    width: r.width * y.x,
    height: r.height * y.y,
    x: r.x * y.x - m.scrollLeft * y.x + x.x + S.x,
    y: r.y * y.y - m.scrollTop * y.y + x.y + S.y
  };
}
function iA(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function lA(n) {
  const l = Ac(n), r = n.ownerDocument.body, a = Ci(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), u = Ci(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -l.scrollLeft + Nc(n);
  const d = -l.scrollTop;
  return kn(r).direction === "rtl" && (f += Ci(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: u,
    x: f,
    y: d
  };
}
const oA = 25;
function rA(n, l, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", u = Lt(n), f = Ni(n), d = u.visualViewport;
  let p = f.clientWidth, m = f.clientHeight, y = 0, x = 0;
  if (d) {
    const S = !sm() || l === "fixed";
    a ? S || (y = -d.offsetLeft, x = -d.offsetTop) : (p = d.width, m = d.height, S && (y = d.offsetLeft, x = d.offsetTop));
  }
  if (Nc(f) <= 0) {
    const S = f.ownerDocument, _ = S.body, E = getComputedStyle(_), R = S.compatMode === "CSS1Compat" && parseFloat(E.marginLeft) + parseFloat(E.marginRight) || 0, T = Math.abs(f.clientWidth - _.clientWidth - R), w = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? T / 2 : T;
    w <= oA && (p -= w);
  }
  return {
    width: p,
    height: m,
    x: y,
    y: x
  };
}
function aA(n, l) {
  const r = Yl(n, !0, l === "fixed"), a = r.top + n.clientTop, u = r.left + n.clientLeft, f = Ko(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, m = u * f.x, y = a * f.y;
  return {
    width: d,
    height: p,
    x: m,
    y
  };
}
function G0(n, l, r) {
  let a;
  if (l === "viewport" || l === "layoutViewport")
    a = rA(n, r, l);
  else if (l === "document")
    a = lA(Ni(n));
  else if (Fn(l))
    a = aA(l, r);
  else {
    const u = rC(n);
    a = {
      x: l.x - u.x,
      y: l.y - u.y,
      width: l.width,
      height: l.height
    };
  }
  return mc(a);
}
function uA(n, l) {
  const r = l.get(n);
  if (r)
    return r;
  let a = aa(n, [], !1).filter((p) => Fn(p) && nr(p) !== "body"), u = null;
  const f = kn(n).position === "fixed";
  let d = f ? kl(n) : n;
  for (; Fn(d) && !ra(d); ) {
    const p = kn(d), m = cm(d), y = u ? u.position : f ? "fixed" : "";
    !m && (y === "fixed" || y === "absolute" && p.position === "static") ? a = a.filter((h) => h !== d) : u = p, d = kl(d);
  }
  return l.set(n, a), a;
}
function cA(n) {
  let {
    element: l,
    boundary: r,
    rootBoundary: a,
    strategy: u
  } = n;
  const d = [...r === "clippingAncestors" ? Mc(l) ? [] : uA(l, this._c) : [].concat(r), a], p = G0(l, d[0], u);
  let m = p.top, y = p.right, x = p.bottom, h = p.left;
  for (let S = 1; S < d.length; S++) {
    const _ = G0(l, d[S], u);
    m = Ci(_.top, m), y = pl(_.right, y), x = pl(_.bottom, x), h = Ci(_.left, h);
  }
  return {
    width: y - h,
    height: x - m,
    x: h,
    y: m
  };
}
function sA(n) {
  const {
    width: l,
    height: r
  } = oC(n);
  return {
    width: l,
    height: r
  };
}
function fA(n, l, r) {
  const a = vl(l), u = Ni(l), f = r === "fixed", d = Yl(n, !0, f, l);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = _i(0);
  if ((a || !f) && ((nr(l) !== "body" || Dc(u)) && (p = Ac(l)), a)) {
    const S = Yl(l, !0, f, l);
    m.x = S.x + l.clientLeft, m.y = S.y + l.clientTop;
  }
  !a && u && (m.x = Nc(u));
  const y = u && !a && !f ? aC(u, p) : _i(0), x = d.left + p.scrollLeft - m.x - y.x, h = d.top + p.scrollTop - m.y - y.y;
  return {
    x,
    y: h,
    width: d.width,
    height: d.height
  };
}
function Kd(n) {
  return kn(n).position === "static";
}
function q0(n, l) {
  if (!vl(n) || kn(n).position === "fixed")
    return null;
  if (l)
    return l(n);
  let r = n.offsetParent;
  return Ni(n) === r && (r = r.ownerDocument.body), r;
}
function uC(n, l) {
  const r = Lt(n);
  if (Mc(n))
    return r;
  if (!vl(n)) {
    let u = kl(n);
    for (; u && !ra(u); ) {
      if (Fn(u) && !Kd(u))
        return u;
      u = kl(u);
    }
    return r;
  }
  let a = q0(n, l);
  for (; a && ZM(a) && Kd(a); )
    a = q0(a, l);
  return a && ra(a) && Kd(a) && !cm(a) ? r : a || WM(n) || r;
}
const dA = async function(n) {
  const l = this.getOffsetParent || uC, r = this.getDimensions, a = await r(n.floating);
  return {
    reference: fA(n.reference, await l(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function pA(n) {
  return kn(n).direction === "rtl";
}
const mA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nA,
  getDocumentElement: Ni,
  getClippingRect: cA,
  getOffsetParent: uC,
  getElementRects: dA,
  getClientRects: iA,
  getDimensions: sA,
  getScale: Ko,
  isElement: Fn,
  isRTL: pA
};
function cC(n, l) {
  return n.x === l.x && n.y === l.y && n.width === l.width && n.height === l.height;
}
function gA(n, l, r) {
  let a = null, u;
  const f = Ni(n);
  function d() {
    var x;
    clearTimeout(u), (x = a) == null || x.disconnect(), a = null;
  }
  function p(x, h) {
    x === void 0 && (x = !1), h === void 0 && (h = 1), d();
    const S = n.getBoundingClientRect(), {
      left: _,
      top: E,
      width: R,
      height: T
    } = S;
    if (x || l(), !R || !T)
      return;
    const w = Qu(E), U = Qu(f.clientWidth - (_ + R)), z = Qu(f.clientHeight - (E + T)), j = Qu(_), $ = {
      rootMargin: -w + "px " + -U + "px " + -z + "px " + -j + "px",
      threshold: Ci(0, pl(1, h)) || 1
    };
    let L = !0;
    function q(Z) {
      const J = Z[0].intersectionRatio;
      if (!cC(S, n.getBoundingClientRect()))
        return p();
      if (J !== h) {
        if (!L)
          return p();
        J ? p(!1, J) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      L = !1;
    }
    try {
      a = new IntersectionObserver(q, {
        ...$,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(q, $);
    }
    a.observe(n);
  }
  const m = Lt(n), y = () => p(r);
  return m.addEventListener("resize", y), p(!0), () => {
    m.removeEventListener("resize", y), d();
  };
}
function vA(n, l, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = a, y = fm(n), x = u || f ? [...y ? aa(y) : [], ...l ? aa(l) : []] : [];
  x.forEach((w) => {
    u && w.addEventListener("scroll", r), f && w.addEventListener("resize", r);
  });
  const h = y && p ? gA(y, r, f) : null;
  let S = -1, _ = null;
  d && (_ = new ResizeObserver((w) => {
    let [U] = w;
    U && U.target === y && _ && l && (_.unobserve(l), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var z;
      (z = _) == null || z.observe(l);
    })), r();
  }), y && !m && _.observe(y), l && _.observe(l));
  let E, R = m ? Yl(n) : null;
  m && T();
  function T() {
    const w = Yl(n);
    R && !cC(R, w) && r(), R = w, E = requestAnimationFrame(T);
  }
  return r(), () => {
    var w;
    x.forEach((U) => {
      u && U.removeEventListener("scroll", r), f && U.removeEventListener("resize", r);
    }), h == null || h(), (w = _) == null || w.disconnect(), _ = null, m && cancelAnimationFrame(E);
  };
}
const hA = kM, yA = YM, SA = GM, xA = XM, bA = qM, F0 = IM, CA = KM, _A = (n, l, r) => {
  const a = /* @__PURE__ */ new Map(), u = r ?? {}, f = {
    ...mA,
    ...u.platform,
    _c: a
  };
  return BM(n, l, {
    ...u,
    platform: f
  });
};
var RA = typeof document < "u", EA = function() {
}, oc = RA ? v.useLayoutEffect : EA;
function gc(n, l) {
  if (n === l)
    return !0;
  if (typeof n != typeof l)
    return !1;
  if (typeof n == "function" && n.toString() === l.toString())
    return !0;
  let r, a, u;
  if (n && l && typeof n == "object") {
    if (Array.isArray(n)) {
      if (r = n.length, r !== l.length) return !1;
      for (a = r; a-- !== 0; )
        if (!gc(n[a], l[a]))
          return !1;
      return !0;
    }
    if (u = Object.keys(n), r = u.length, r !== Object.keys(l).length)
      return !1;
    for (a = r; a-- !== 0; )
      if (!{}.hasOwnProperty.call(l, u[a]))
        return !1;
    for (a = r; a-- !== 0; ) {
      const f = u[a];
      if (!(f === "_owner" && n.$$typeof) && !gc(n[f], l[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && l !== l;
}
function sC(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function k0(n, l) {
  const r = sC(n);
  return Math.round(l * r) / r;
}
function Xd(n) {
  const l = v.useRef(n);
  return oc(() => {
    l.current = n;
  }), l;
}
function wA(n) {
  n === void 0 && (n = {});
  const {
    placement: l = "bottom",
    strategy: r = "absolute",
    middleware: a = [],
    platform: u,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: m,
    open: y
  } = n, [x, h] = v.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: l,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = v.useState(a);
  gc(S, a) || _(a);
  const [E, R] = v.useState(null), [T, w] = v.useState(null), U = v.useCallback((K) => {
    K !== $.current && ($.current = K, R(K));
  }, []), z = v.useCallback((K) => {
    K !== L.current && (L.current = K, w(K));
  }, []), j = f || E, A = d || T, $ = v.useRef(null), L = v.useRef(null), q = v.useRef(x), Z = m != null, J = Xd(m), ue = Xd(u), le = Xd(y), pe = v.useCallback(() => {
    if (!$.current || !L.current)
      return;
    const K = {
      placement: l,
      strategy: r,
      middleware: S
    };
    ue.current && (K.platform = ue.current), _A($.current, L.current, K).then((oe) => {
      const Q = {
        ...oe,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: le.current !== !1
      };
      fe.current && !gc(q.current, Q) && (q.current = Q, en.flushSync(() => {
        h(Q);
      }));
    });
  }, [S, l, r, ue, le]);
  oc(() => {
    y === !1 && q.current.isPositioned && (q.current.isPositioned = !1, h((K) => ({
      ...K,
      isPositioned: !1
    })));
  }, [y]);
  const fe = v.useRef(!1);
  oc(() => (fe.current = !0, () => {
    fe.current = !1;
  }), []), oc(() => {
    if (j && ($.current = j), A && (L.current = A), j && A) {
      if (J.current)
        return J.current(j, A, pe);
      pe();
    }
  }, [j, A, pe, J, Z]);
  const de = v.useMemo(() => ({
    reference: $,
    floating: L,
    setReference: U,
    setFloating: z
  }), [U, z]), Y = v.useMemo(() => ({
    reference: j,
    floating: A
  }), [j, A]), te = v.useMemo(() => {
    const K = {
      position: r,
      left: 0,
      top: 0
    };
    if (!Y.floating)
      return K;
    const oe = k0(Y.floating, x.x), Q = k0(Y.floating, x.y);
    return p ? {
      ...K,
      transform: "translate(" + oe + "px, " + Q + "px)",
      ...sC(Y.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: oe,
      top: Q
    };
  }, [r, p, Y.floating, x.x, x.y]);
  return v.useMemo(() => ({
    ...x,
    update: pe,
    refs: de,
    elements: Y,
    floatingStyles: te
  }), [x, pe, de, Y, te]);
}
const TA = (n) => {
  function l(r) {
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
      return a && l(a) ? a.current != null ? F0({
        element: a.current,
        padding: u
      }).fn(r) : {} : a ? F0({
        element: a,
        padding: u
      }).fn(r) : {};
    }
  };
}, OA = (n, l) => {
  const r = hA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, DA = (n, l) => {
  const r = yA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, MA = (n, l) => ({
  fn: CA(n).fn,
  options: [n, l]
}), AA = (n, l) => {
  const r = SA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, NA = (n, l) => {
  const r = xA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, zA = (n, l) => {
  const r = bA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, jA = (n, l) => {
  const r = TA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
};
var PA = Object.defineProperty, dm = (n, l) => PA(n, "name", { value: l, configurable: !0 });
function Ep(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
dm(Ep, "setRef");
function fC(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Ep(u, l);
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
dm(fC, "composeRefs");
function zc(...n) {
  return v.useCallback(fC(...n), n);
}
dm(zc, "useComposedRefs");
var HA = Object.defineProperty, vn = (n, l) => HA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function UA(n, l) {
  const r = v.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ vn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return vn(u, "useContext"), [a, u];
}
vn(UA, "createContext");
// @__NO_SIDE_EFFECTS__
function dC(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ vn((h) => {
      var w;
      const { scope: S, children: _, ...E } = h, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ b.jsx(R.Provider, { value: T, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, _ = {}) {
      var w;
      const { optional: E = !1 } = _, R = ((w = S == null ? void 0 : S[n]) == null ? void 0 : w[m]) || p, T = v.useContext(R);
      if (T) return T;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return vn(x, "useContext"), [y, x];
  }
  vn(a, "createContext");
  const u = /* @__PURE__ */ vn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ vn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, pC(u, ...l)];
}
vn(dC, "createContextScope");
function pC(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ vn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ vn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
vn(pC, "composeContextScopes");
var LA = Object.defineProperty, ti = (n, l) => LA(n, "name", { value: l, configurable: !0 }), Y0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function mC(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (yC(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof Y0 == "function"; )
          R = Y0(R._payload);
        d = VA(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? hC(d) : void 0, x = zc(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? IA(n) : BA(n)
        );
      return u;
    }
    const h = vC(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
ti(mC, "createSlot");
var gC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $A(n) {
  const l = /* @__PURE__ */ ti((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = gC, l;
}
ti($A, "createSlottable");
var VA = /* @__PURE__ */ ti((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function vC(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = SC(f, u));
  }
  return { ...n, ...r };
}
ti(vC, "mergeProps");
function hC(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ti(hC, "getElementRef");
function yC(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === gC;
}
ti(yC, "isSlottable");
function SC(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ti(SC, "concatAriaDescribedby");
var BA = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), IA = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), GA = Object.defineProperty, qA = (n, l) => GA(n, "name", { value: l, configurable: !0 }), FA = [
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
], xC = FA.reduce((n, l) => {
  const r = /* @__PURE__ */ mC(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function kA(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
qA(kA, "dispatchDiscreteCustomEvent");
var YA = Object.defineProperty, KA = (n, l) => YA(n, "name", { value: l, configurable: !0 });
function bC(n) {
  const [l, r] = v.useState(void 0);
  return et(() => {
    if (n) {
      r({ width: n.offsetWidth, height: n.offsetHeight });
      let a = 0;
      const u = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(a), a = window.requestAnimationFrame(() => {
          let p, m;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, x = Array.isArray(y) ? y[0] : y;
            p = x.inlineSize, m = x.blockSize;
          } else
            p = n.offsetWidth, m = n.offsetHeight;
          r({ width: p, height: m });
        });
      });
      return u.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(a), u.unobserve(n);
      };
    } else
      r(void 0);
  }, [n]), l;
}
KA(bC, "useSize");
var XA = Object.defineProperty, sl = (n, l) => XA(n, "name", { value: l, configurable: !0 }), K0 = {
  Partial: "partial"
}, X0 = {
  Optimized: "optimized",
  Always: "always"
}, CC = "Popper", [_C, RC] = /* @__PURE__ */ dC(CC), [ZA, EC] = _C(CC), QA = /* @__PURE__ */ sl((n) => {
  const { __scopePopper: l, children: r } = n, [a, u] = v.useState(null), [f, d] = v.useState(void 0);
  return /* @__PURE__ */ b.jsx(
    ZA,
    {
      scope: l,
      anchor: a,
      onAnchorChange: u,
      placementState: f,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), JA = "PopperAnchor", WA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ sl(function(l, r) {
    const { __scopePopper: a, virtualRef: u, ...f } = l, d = EC(JA, a), p = v.useRef(null), m = d.onAnchorChange, y = v.useCallback(
      (R) => {
        p.current = R, R && m(R);
      },
      [m]
    ), x = zc(r, y), h = v.useRef(null);
    v.useEffect(() => {
      if (!u)
        return;
      const R = h.current;
      h.current = u.current, R !== h.current && m(h.current);
    });
    const S = d.placementState && jc(d.placementState), _ = S == null ? void 0 : S[0], E = S == null ? void 0 : S[1];
    return u ? null : /* @__PURE__ */ b.jsx(
      xC.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": E,
        ...f,
        ref: x
      }
    );
  }, "PopperAnchor")
), wC = "PopperContent", [e2, MN] = _C(wC), t2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ sl(function(l, r) {
    var be, ne, W, re, xe, Ee, Oe;
    const {
      __scopePopper: a,
      side: u = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: m = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: h = 0,
      sticky: S = K0.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: E = X0.Optimized,
      onPlaced: R,
      ...T
    } = l, w = EC(wC, a), [U, z] = v.useState(null), j = zc(r, z), [A, $] = v.useState(null), L = bC(A), q = (L == null ? void 0 : L.width) ?? 0, Z = (L == null ? void 0 : L.height) ?? 0, J = u + (d !== "center" ? "-" + d : ""), ue = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, le = Array.isArray(x) ? x : [x], pe = le.length > 0, fe = {
      padding: ue,
      boundary: le.filter(TC),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: pe
    }, { refs: de, floatingStyles: Y, placement: te, isPositioned: K, middlewareData: oe } = wA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ sl((...ft) => vA(...ft, {
        animationFrame: E === X0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: w.anchor
      },
      middleware: [
        OA({ mainAxis: f + Z, alignmentAxis: p }),
        y && DA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === K0.Partial ? { limiter: MA() } : {},
          ...fe
        }),
        y && AA({ ...fe }),
        NA({
          ...fe,
          apply: /* @__PURE__ */ sl(({ elements: ft, rects: ke, availableWidth: ze, availableHeight: tn }) => {
            const { width: yl, height: On } = ke.reference, ii = ft.floating.style;
            ii.setProperty("--radix-popper-available-width", `${ze}px`), ii.setProperty("--radix-popper-available-height", `${tn}px`), ii.setProperty("--radix-popper-anchor-width", `${yl}px`), ii.setProperty("--radix-popper-anchor-height", `${On}px`);
          }, "apply")
        }),
        A && jA({ element: A, padding: m }),
        n2({ arrowWidth: q, arrowHeight: Z }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        zA(
          pe ? { strategy: "referenceHidden", ...fe } : {
            strategy: "referenceHidden",
            padding: fe.padding,
            altBoundary: fe.altBoundary
          }
        )
      ]
    }), Q = w.setPlacementState;
    et(() => (Q(te), () => {
      Q(void 0);
    }), [te, Q]);
    const [he, Ne] = jc(te), Ge = qn(R);
    et(() => {
      K && (Ge == null || Ge());
    }, [K, Ge]);
    const M = (be = oe.arrow) == null ? void 0 : be.x, B = (ne = oe.arrow) == null ? void 0 : ne.y, X = ((W = oe.arrow) == null ? void 0 : W.centerOffset) !== 0, [ie, Se] = v.useState();
    return et(() => {
      U && Se(window.getComputedStyle(U).zIndex);
    }, [U]), /* @__PURE__ */ b.jsx(
      "div",
      {
        ref: de.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: K ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ie,
          "--radix-popper-transform-origin": [
            (re = oe.transformOrigin) == null ? void 0 : re.x,
            (xe = oe.transformOrigin) == null ? void 0 : xe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Ee = oe.hide) == null ? void 0 : Ee.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: l.dir,
        children: /* @__PURE__ */ b.jsx(
          e2,
          {
            scope: a,
            placedSide: he,
            placedAlign: Ne,
            onArrowChange: $,
            arrowX: M,
            arrowY: B,
            shouldHideArrow: X,
            children: /* @__PURE__ */ b.jsx(
              xC.div,
              {
                "data-side": he,
                "data-align": Ne,
                ...T,
                ref: j,
                style: {
                  ...T.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: K ? (Oe = T.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function TC(n) {
  return n !== null;
}
sl(TC, "isNotNull");
var n2 = /* @__PURE__ */ sl((n) => ({
  name: "transformOrigin",
  options: n,
  fn(l) {
    var T, w, U;
    const { placement: r, rects: a, middlewareData: u } = l, d = ((T = u.arrow) == null ? void 0 : T.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [y, x] = jc(r), h = { start: "0%", center: "50%", end: "100%" }[x], S = (((w = u.arrow) == null ? void 0 : w.x) ?? 0) + p / 2, _ = (((U = u.arrow) == null ? void 0 : U.y) ?? 0) + m / 2;
    let E = "", R = "";
    return y === "bottom" ? (E = d ? h : `${S}px`, R = `${-m}px`) : y === "top" ? (E = d ? h : `${S}px`, R = `${a.floating.height + m}px`) : y === "right" ? (E = `${-m}px`, R = d ? h : `${_}px`) : y === "left" && (E = `${a.floating.width + m}px`, R = d ? h : `${_}px`), { data: { x: E, y: R } };
  }
}), "transformOrigin");
function jc(n) {
  const [l, r = "center"] = n.split("-");
  return [l, r];
}
sl(jc, "getSideAndAlignFromPlacement");
var i2 = Object.defineProperty, ni = (n, l) => i2(n, "name", { value: l, configurable: !0 }), Z0 = $t[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function pm(n) {
  const l = v.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), v.Children.forEach(u, (S) => {
      var _;
      if (AC(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Mi(R) && typeof Z0 == "function"; )
          R = Z0(R._payload);
        d = o2(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(u) === 1 && v.isValidElement(u) && (d = u)
    );
    const y = d ? MC(d) : void 0, x = ei(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? a2(n) : r2(n)
        );
      return u;
    }
    const h = DC(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return l.displayName = `${n}.Slot`, l;
}
ni(pm, "createSlot");
var OC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function l2(n) {
  const l = /* @__PURE__ */ ni((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = OC, l;
}
ni(l2, "createSlottable");
var o2 = /* @__PURE__ */ ni((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function DC(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = NC(f, u));
  }
  return { ...n, ...r };
}
ni(DC, "mergeProps");
function MC(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ni(MC, "getElementRef");
function AC(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === OC;
}
ni(AC, "isSlottable");
function NC(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ni(NC, "concatAriaDescribedby");
var r2 = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), a2 = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), u2 = Object.defineProperty, c2 = (n, l) => u2(n, "name", { value: l, configurable: !0 }), s2 = [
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
], zi = s2.reduce((n, l) => {
  const r = /* @__PURE__ */ pm(`Primitive.${l}`), a = v.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function f2(n, l) {
  n && en.flushSync(() => n.dispatchEvent(l));
}
c2(f2, "dispatchDiscreteCustomEvent");
var d2 = Object.freeze({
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
}), p2 = Object.defineProperty, zC = (n, l) => p2(n, "name", { value: l, configurable: !0 });
function m2(n, l) {
  return n.width === l.width && n.height === l.height && n.top === l.top && n.right === l.right && n.bottom === l.bottom && n.left === l.left;
}
zC(m2, "rectEquals");
function wp(n, [l, r]) {
  return Math.min(r, Math.max(l, n));
}
zC(wp, "clamp");
var g2 = Object.defineProperty, Ve = (n, l) => g2(n, "name", { value: l, configurable: !0 }), Q0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, v2 = {
  RTL: "rtl"
}, h2 = [" ", "Enter", "ArrowUp", "ArrowDown"], y2 = [" ", "Enter"], Jo = "Select", [Pc, mm, S2] = /* @__PURE__ */ qb(Jo), [Zl, AN] = /* @__PURE__ */ Qb(Jo, [
  S2,
  RC
]), gm = RC(), [x2, hl] = Zl(Jo), [b2, C2] = Zl(Jo);
function jC(n) {
  const {
    __scopeSelect: l,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    value: d,
    defaultValue: p,
    onValueChange: m,
    dir: y,
    name: x,
    autoComplete: h,
    disabled: S,
    required: _,
    form: E,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: R
  } = n, T = gm(l), [w, U] = v.useState(null), [z, j] = v.useState(null), [A, $] = v.useState(!1), L = Wb(y), [q, Z] = fc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: Jo
  }), [J, ue] = fc({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: Jo
  }), le = v.useRef(null), pe = v.useRef(!1), [fe, de] = v.useState(null), Y = /* @__PURE__ */ Ve((X) => {
    de({
      value: X,
      hasConsumerStoppedPropagation: pe.current
    }), ue(X);
  }, "handleUserSelect"), te = v.useRef(J);
  v.useEffect(() => {
    const X = E ? w == null ? void 0 : w.ownerDocument.getElementById(E) : w == null ? void 0 : w.form;
    if (X instanceof HTMLFormElement) {
      const ie = /* @__PURE__ */ Ve(() => ue(te.current), "reset");
      return X.addEventListener("reset", ie), () => X.removeEventListener("reset", ie);
    }
  }, [E, w, ue]);
  const K = w ? !!E || !!w.closest("form") : !0, [oe, Q] = v.useState(/* @__PURE__ */ new Set()), he = Qo(), Ne = Array.from(oe).map((X) => X.props.value).join(";"), Ge = v.useCallback((X) => {
    Q((ie) => new Set(ie).add(X));
  }, []), M = v.useCallback((X) => {
    Q((ie) => {
      const Se = new Set(ie);
      return Se.delete(X), Se;
    });
  }, []), B = {
    required: _,
    trigger: w,
    onTriggerChange: U,
    valueNode: z,
    onValueNodeChange: j,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: $,
    contentId: he,
    value: J,
    onValueChange: ue,
    hasConsumerStoppedPropagationRef: pe,
    userSelection: fe,
    onUserSelect: Y,
    open: q,
    onOpenChange: Z,
    dir: L,
    triggerPointerDownPosRef: le,
    disabled: S,
    name: x,
    autoComplete: h,
    form: E,
    nativeOptions: oe,
    nativeSelectKey: Ne,
    isFormControl: K
  };
  return /* @__PURE__ */ b.jsx(QA, { ...T, children: /* @__PURE__ */ b.jsx(x2, { scope: l, ...B, children: /* @__PURE__ */ b.jsx(Pc.Provider, { scope: l, children: /* @__PURE__ */ b.jsx(
    b2,
    {
      scope: l,
      onNativeOptionAdd: Ge,
      onNativeOptionRemove: M,
      children: UC(R) ? R(B) : r
    }
  ) }) }) });
}
Ve(jC, "SelectProvider");
var _2 = /* @__PURE__ */ Ve((n) => {
  const { __scopeSelect: l, children: r, ...a } = n;
  return /* @__PURE__ */ b.jsx(
    jC,
    {
      __scopeSelect: l,
      ...a,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
        r,
        u ? /* @__PURE__ */ b.jsx(
          K2,
          {
            __scopeSelect: l
          }
        ) : null
      ] })
    }
  );
}, "Select"), R2 = "SelectTrigger", E2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, disabled: u = !1, ...f } = l, d = gm(a), p = hl(R2, a), m = p.disabled || u, y = ei(r, p.onTriggerChange), x = mm(a), h = v.useRef("touch"), [S, _, E] = vm((T) => {
      const w = x().filter((j) => !j.disabled), U = w.find((j) => j.value === p.value), z = hm(w, T, U);
      z !== void 0 && p.onUserSelect(z.value);
    }), R = /* @__PURE__ */ Ve((T) => {
      m || (p.onOpenChange(!0), E()), T && (p.triggerPointerDownPosRef.current = {
        x: Math.round(T.pageX),
        y: Math.round(T.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ b.jsx(WA, { asChild: !0, ...d, children: /* @__PURE__ */ b.jsx(
      zi.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: m,
        "data-disabled": m ? "" : void 0,
        "data-placeholder": sa(p.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: Qe(f.onClick, (T) => {
          T.currentTarget.focus(), h.current !== "mouse" && R(T);
        }),
        onPointerDown: Qe(f.onPointerDown, (T) => {
          h.current = T.pointerType;
          const w = T.target;
          w.hasPointerCapture(T.pointerId) && w.releasePointerCapture(T.pointerId), T.button === 0 && T.ctrlKey === !1 && T.pointerType === "mouse" && (R(T), T.preventDefault());
        }),
        onKeyDown: Qe(f.onKeyDown, (T) => {
          const w = S.current !== "";
          !(T.ctrlKey || T.altKey || T.metaKey) && T.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = T.isPropagationStopped(), _(T.key)), !(w && T.key === " ") && h2.includes(T.key) && (R(), T.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), w2 = "SelectValue", T2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, className: u, style: f, children: d, placeholder: p = "", ...m } = l, y = hl(w2, a), { onValueNodeHasChildrenChange: x } = y, h = d !== void 0, S = ei(r, y.onValueNodeChange);
    et(() => {
      x(h);
    }, [x, h]);
    const _ = sa(y.value);
    return /* @__PURE__ */ b.jsx(
      zi.span,
      {
        ...m,
        asChild: _ ? !1 : m.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ b.jsx(v.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), O2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, children: u, ...f } = l;
    return /* @__PURE__ */ b.jsx(zi.span, { "aria-hidden": !0, ...f, ref: r, children: u || "▼" });
  }, "SelectIcon")
), D2 = "SelectPortal", [M2, A2] = Zl(D2, {
  forceMount: void 0
}), N2 = /* @__PURE__ */ Ve((n) => {
  const { __scopeSelect: l, forceMount: r, ...a } = n;
  return /* @__PURE__ */ b.jsx(M2, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ b.jsx(Sb, { asChild: !0, ...a }) });
}, "SelectPortal"), Kl = "SelectContent", z2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const a = A2(Kl, l.__scopeSelect), { forceMount: u = a.forceMount, ...f } = l, d = hl(Kl, l.__scopeSelect), [p, m] = v.useState();
    return et(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ b.jsx(_c, { present: u || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ b.jsx(H2, { ...f, ref: r }) : /* @__PURE__ */ b.jsx(j2, { ...f, fragment: p }) });
  }, "SelectContent")
), j2 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const { __scopeSelect: a, children: u, fragment: f } = l;
  return f ? en.createPortal(
    /* @__PURE__ */ b.jsx(PC, { scope: a, children: /* @__PURE__ */ b.jsx(Pc.Slot, { scope: a, children: /* @__PURE__ */ b.jsx("div", { ref: r, children: u }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), Rn = 10, [PC, Hc] = Zl(Kl), P2 = /* @__PURE__ */ pm("SelectContent.RemoveScroll"), H2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a } = l, {
      position: u = Q0.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: E,
      sticky: R,
      hideWhenDetached: T,
      avoidCollisions: w,
      //
      ...U
    } = l, z = hl(Kl, a), [j, A] = v.useState(null), [$, L] = v.useState(null), q = ei(r, A), [Z, J] = v.useState(null), [ue, le] = v.useState(
      null
    ), pe = mm(a), [fe, de] = v.useState(!1), Y = v.useRef(!1), te = v.useRef(!1), K = v.useRef(!1);
    v.useEffect(() => {
      if (j) {
        const ne = j.ownerDocument;
        return wc(/* @__PURE__ */ new Set([j]), ne.body);
      }
    }, [j]), Ec();
    const oe = v.useCallback(
      (ne) => {
        const [W, ...re] = pe().map((Oe) => Oe.ref.current), [xe] = re.slice(-1), Ee = document.activeElement;
        for (const Oe of ne)
          if (Oe === Ee || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === W && $ && ($.scrollTop = 0), Oe === xe && $ && ($.scrollTop = $.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Ee)) return;
      },
      [pe, $]
    ), Q = v.useCallback(
      () => oe([Z, j]),
      [oe, Z, j]
    );
    v.useEffect(() => {
      fe && Q();
    }, [fe, Q]);
    const { onOpenChange: he, triggerPointerDownPosRef: Ne } = z;
    v.useEffect(() => {
      if (j) {
        let ne = { x: 0, y: 0 };
        const W = /* @__PURE__ */ Ve((xe) => {
          var Ee, Oe;
          ne = {
            x: Math.abs(Math.round(xe.pageX) - (((Ee = Ne.current) == null ? void 0 : Ee.x) ?? 0)),
            y: Math.abs(Math.round(xe.pageY) - (((Oe = Ne.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), re = /* @__PURE__ */ Ve((xe) => {
          ne.x <= 10 && ne.y <= 10 ? xe.preventDefault() : xe.composedPath().includes(j) || he(!1), document.removeEventListener("pointermove", W), Ne.current = null;
        }, "handlePointerUp");
        return Ne.current !== null && (document.addEventListener("pointermove", W), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", W), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [j, he, Ne]), v.useEffect(() => {
      const ne = /* @__PURE__ */ Ve(() => he(!1), "close");
      return window.addEventListener("blur", ne), window.addEventListener("resize", ne), () => {
        window.removeEventListener("blur", ne), window.removeEventListener("resize", ne);
      };
    }, [he]);
    const [Ge, M] = vm((ne) => {
      const W = pe().filter((Ee) => !Ee.disabled), re = W.find((Ee) => Ee.ref.current === document.activeElement), xe = hm(W, ne, re);
      xe && setTimeout(() => {
        var Ee;
        return (Ee = xe.ref.current) == null ? void 0 : Ee.focus();
      });
    }), B = v.useCallback(
      (ne, W, re) => {
        const xe = !te.current;
        xe && (te.current = !0);
        const Ee = !Y.current && !re;
        z.value !== void 0 && z.value === W || Ee ? (J(ne), Ee && (Y.current = !0)) : xe && J(ne);
      },
      [z.value]
    ), X = v.useCallback(() => j == null ? void 0 : j.focus(), [j]), ie = v.useCallback(
      (ne, W, re) => {
        if (!ne) return;
        const xe = !K.current;
        xe && (K.current = !0);
        const Ee = !Y.current && !re;
        (z.value !== void 0 && z.value === W || Ee || xe) && le(ne);
      },
      [z.value]
    ), Se = u === Q0.Popper ? J0 : U2, be = Se === J0 ? {
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: E,
      sticky: R,
      hideWhenDetached: T,
      avoidCollisions: w
    } : {};
    return /* @__PURE__ */ b.jsx(
      PC,
      {
        scope: a,
        content: j,
        viewport: $,
        onViewportChange: L,
        itemRefCallback: B,
        selectedItem: Z,
        onItemLeave: X,
        itemTextRefCallback: ie,
        focusSelectedItem: Q,
        selectedItemText: ue,
        position: u,
        isPositioned: fe,
        searchRef: Ge,
        children: /* @__PURE__ */ b.jsx(bc, { as: P2, allowPinchZoom: !0, children: /* @__PURE__ */ b.jsx(
          tb,
          {
            asChild: !0,
            trapped: z.open,
            onMountAutoFocus: (ne) => {
              ne.preventDefault();
            },
            onUnmountAutoFocus: Qe(f, (ne) => {
              var W;
              (W = z.trigger) == null || W.focus({ preventScroll: !0 }), ne.preventDefault();
            }),
            children: /* @__PURE__ */ b.jsx(
              qx,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (ne) => ne.preventDefault(),
                onDismiss: () => z.onOpenChange(!1),
                children: /* @__PURE__ */ b.jsx(
                  Se,
                  {
                    role: "listbox",
                    id: z.contentId,
                    "data-state": z.open ? "open" : "closed",
                    dir: z.dir,
                    onContextMenu: (ne) => ne.preventDefault(),
                    ...U,
                    ...be,
                    onPlaced: () => de(!0),
                    ref: q,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...U.style
                    },
                    onKeyDown: Qe(U.onKeyDown, (ne) => {
                      const W = ne.ctrlKey || ne.altKey || ne.metaKey;
                      if (ne.key === "Tab" && ne.preventDefault(), !W && ne.key.length === 1 && M(ne.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ne.key)) {
                        let xe = pe().filter((Ee) => !Ee.disabled).map((Ee) => Ee.ref.current);
                        if (["ArrowUp", "End"].includes(ne.key) && (xe = xe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ne.key)) {
                          const Ee = ne.target, Oe = xe.indexOf(Ee);
                          xe = xe.slice(Oe + 1);
                        }
                        setTimeout(() => oe(xe)), ne.preventDefault();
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
), U2 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const { __scopeSelect: a, onPlaced: u, ...f } = l, d = hl(Kl, a), p = Hc(Kl, a), [m, y] = v.useState(null), [x, h] = v.useState(null), S = ei(r, h), _ = mm(a), E = v.useRef(!1), R = v.useRef(!0), { viewport: T, selectedItem: w, selectedItemText: U, focusSelectedItem: z } = p, j = v.useCallback(() => {
    if (d.trigger && d.valueNode && m && x && T && w && U) {
      const q = d.trigger.getBoundingClientRect(), Z = x.getBoundingClientRect(), J = d.valueNode.getBoundingClientRect(), ue = U.getBoundingClientRect();
      if (d.dir !== v2.RTL) {
        const re = ue.left - Z.left, xe = J.left - re, Ee = q.left - xe, Oe = q.width + Ee, ft = Math.max(Oe, Z.width), ke = window.innerWidth - Rn, ze = wp(xe, [
          Rn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Rn, ke - ft)
        ]);
        m.style.minWidth = Oe + "px", m.style.left = ze + "px";
      } else {
        const re = Z.right - ue.right, xe = window.innerWidth - J.right - re, Ee = window.innerWidth - q.right - xe, Oe = q.width + Ee, ft = Math.max(Oe, Z.width), ke = window.innerWidth - Rn, ze = wp(xe, [
          Rn,
          Math.max(Rn, ke - ft)
        ]);
        m.style.minWidth = Oe + "px", m.style.right = ze + "px";
      }
      const le = _(), pe = window.innerHeight - Rn * 2, fe = T.scrollHeight, de = window.getComputedStyle(x), Y = parseInt(de.borderTopWidth, 10), te = parseInt(de.paddingTop, 10), K = parseInt(de.borderBottomWidth, 10), oe = parseInt(de.paddingBottom, 10), Q = Y + te + fe + oe + K, he = Math.min(w.offsetHeight * 5, Q), Ne = window.getComputedStyle(T), Ge = parseInt(Ne.paddingTop, 10), M = parseInt(Ne.paddingBottom, 10), B = q.top + q.height / 2 - Rn, X = pe - B, ie = w.offsetHeight / 2, Se = w.offsetTop + ie, be = Y + te + Se, ne = Q - be;
      if (be <= B) {
        const re = le.length > 0 && w === le[le.length - 1].ref.current;
        m.style.bottom = "0px";
        const xe = x.clientHeight - T.offsetTop - T.offsetHeight, Ee = Math.max(
          X,
          ie + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (re ? M : 0) + xe + K
        ), Oe = be + Ee;
        m.style.height = Oe + "px";
      } else {
        const re = le.length > 0 && w === le[0].ref.current;
        m.style.top = "0px";
        const Ee = Math.max(
          B,
          Y + T.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (re ? Ge : 0) + ie
        ) + ne;
        m.style.height = Ee + "px", T.scrollTop = be - B + T.offsetTop;
      }
      m.style.margin = `${Rn}px 0`, m.style.minHeight = he + "px", m.style.maxHeight = pe + "px", u == null || u(), requestAnimationFrame(() => E.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    m,
    x,
    T,
    w,
    U,
    d.dir,
    u
  ]);
  et(() => j(), [j]);
  const [A, $] = v.useState();
  et(() => {
    x && $(window.getComputedStyle(x).zIndex);
  }, [x]);
  const L = v.useCallback(
    (q) => {
      q && R.current === !0 && (j(), z == null || z(), R.current = !1);
    },
    [j, z]
  );
  return /* @__PURE__ */ b.jsx(
    L2,
    {
      scope: a,
      contentWrapper: m,
      shouldExpandOnScrollRef: E,
      onScrollButtonChange: L,
      children: /* @__PURE__ */ b.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ b.jsx(
            zi.div,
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
}, "SelectItemAlignedPosition")), J0 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const {
    __scopeSelect: a,
    align: u = "start",
    collisionPadding: f = Rn,
    ...d
  } = l, p = gm(a);
  return /* @__PURE__ */ b.jsx(
    t2,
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
}, "SelectPopperPosition")), [L2, $2] = Zl(Kl, {}), W0 = "SelectViewport", V2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, nonce: u, ...f } = l, d = Hc(W0, a), p = $2(W0, a), m = ei(r, d.onViewportChange), y = v.useRef(0);
    return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ b.jsx(Pc.Slot, { scope: a, children: /* @__PURE__ */ b.jsx(
        zi.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: m,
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
          onScroll: Qe(f.onScroll, (x) => {
            const h = x.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && S) {
              const E = Math.abs(y.current - h.scrollTop);
              if (E > 0) {
                const R = window.innerHeight - Rn * 2, T = parseFloat(S.style.minHeight), w = parseFloat(S.style.height), U = Math.max(T, w);
                if (U < R) {
                  const z = U + E, j = Math.min(R, z), A = z - j;
                  S.style.height = j + "px", S.style.bottom === "0px" && (h.scrollTop = A > 0 ? A : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), B2 = "SelectGroup", [NN, zN] = Zl(B2), Tp = "SelectItem", [I2, HC] = Zl(Tp), G2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const {
      __scopeSelect: a,
      value: u,
      disabled: f = !1,
      textValue: d,
      ...p
    } = l, m = hl(Tp, a), y = Hc(Tp, a), x = m.value === u, [h, S] = v.useState(d ?? ""), [_, E] = v.useState(!1), R = qn(
      (j) => {
        var A;
        return (A = y.itemRefCallback) == null ? void 0 : A.call(y, j, u, f);
      }
    ), T = ei(r, R), w = Qo(), U = v.useRef("touch");
    function z(j) {
      m.hasConsumerStoppedPropagationRef.current = j.isPropagationStopped(), m.onUserSelect(u), m.onOpenChange(!1);
    }
    return Ve(z, "handleSelect"), /* @__PURE__ */ b.jsx(
      I2,
      {
        scope: a,
        value: u,
        disabled: f,
        textId: w,
        isSelected: x,
        onItemTextChange: v.useCallback((j) => {
          S((A) => A || ((j == null ? void 0 : j.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ b.jsx(
          Pc.ItemSlot,
          {
            scope: a,
            value: u,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ b.jsx(
              zi.div,
              {
                role: "option",
                "aria-labelledby": w,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": x && _,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: T,
                onFocus: Qe(p.onFocus, () => E(!0)),
                onBlur: Qe(p.onBlur, () => E(!1)),
                onClick: Qe(p.onClick, (j) => {
                  f || U.current !== "mouse" && z(j);
                }),
                onPointerUp: Qe(p.onPointerUp, (j) => {
                  f || U.current === "mouse" && z(j);
                }),
                onPointerDown: Qe(p.onPointerDown, (j) => {
                  U.current = j.pointerType;
                }),
                onPointerMove: Qe(p.onPointerMove, (j) => {
                  var A;
                  U.current = j.pointerType, f ? (A = y.onItemLeave) == null || A.call(y) : U.current === "mouse" && j.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Qe(p.onPointerLeave, (j) => {
                  var A;
                  j.currentTarget === document.activeElement && ((A = y.onItemLeave) == null || A.call(y));
                }),
                onKeyDown: Qe(p.onKeyDown, (j) => {
                  var $;
                  f || j.target !== j.currentTarget || (($ = y.searchRef) == null ? void 0 : $.current) !== "" && j.key === " " || (y2.includes(j.key) && z(j), j.key === " " && j.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ju = "SelectItemText", q2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, className: u, style: f, ...d } = l, p = hl(Ju, a), m = Hc(Ju, a), y = HC(Ju, a), x = C2(Ju, a), [h, S] = v.useState(null), _ = qn(
      (z) => {
        var j;
        return (j = m.itemTextRefCallback) == null ? void 0 : j.call(m, z, y.value, y.disabled);
      }
    ), E = ei(
      r,
      S,
      y.onItemTextChange,
      _
    ), R = h == null ? void 0 : h.textContent, T = v.useMemo(
      () => /* @__PURE__ */ b.jsx("option", { value: y.value, disabled: y.disabled, children: R }, y.value),
      [y.disabled, y.value, R]
    ), { onNativeOptionAdd: w, onNativeOptionRemove: U } = x;
    return et(() => (w(T), () => U(T)), [w, U, T]), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(zi.span, { id: y.textId, ...d, ref: E }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !sa(p.value) ? en.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), F2 = "SelectItemIndicator", k2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, ...u } = l;
    return HC(F2, a).isSelected ? /* @__PURE__ */ b.jsx(zi.span, { "aria-hidden": !0, ...u, ref: r }) : null;
  }, "SelectItemIndicator")
), Y2 = "SelectBubbleInput", K2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function({ __scopeSelect: l, ...r }, a) {
    const u = hl(Y2, l), { value: f, onValueChange: d, required: p, disabled: m, name: y, autoComplete: x, form: h, userSelection: S } = u, { nativeOptions: _, nativeSelectKey: E } = u, R = v.useRef(null), T = ei(a, R), w = f ?? "", U = v.useRef(w), z = v.useRef(S), j = v.useRef(!1), A = Array.from(_).some(
      ($) => ($.props.value ?? "") === ""
    );
    return v.useEffect(() => {
      const $ = R.current;
      if (!$) return;
      const L = window.HTMLSelectElement.prototype, Z = Object.getOwnPropertyDescriptor(
        L,
        "value"
      ).set, J = S !== null && S !== z.current;
      z.current = S;
      const ue = U.current !== w;
      U.current = w;
      const le = J && ue;
      if (J && !ue && S.value !== w && !S.hasConsumerStoppedPropagation && Z) {
        j.current = !0;
        try {
          Z.call($, S.value), $.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          j.current = !1, Z.call($, w);
        }
        return;
      }
      const pe = le && !S.hasConsumerStoppedPropagation;
      if (ue && Z) {
        const fe = new Event("change", { bubbles: pe });
        Z.call($, w), $.dispatchEvent(fe);
      }
    }, [w, S]), /* @__PURE__ */ b.jsxs(
      zi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: x,
        disabled: m,
        form: h,
        onChange: ($) => {
          j.current || d($.target.value);
        },
        ...r,
        style: { ...d2, ...r.style },
        ref: T,
        defaultValue: w,
        children: [
          sa(f) && !A ? /* @__PURE__ */ b.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      E
    );
  }, "SelectBubbleInput")
);
function UC(n) {
  return typeof n == "function";
}
Ve(UC, "isFunction");
function sa(n) {
  return n === "" || n === void 0;
}
Ve(sa, "shouldShowPlaceholder");
function vm(n) {
  const l = qn(n), r = v.useRef(""), a = v.useRef(0), u = v.useCallback(
    (d) => {
      const p = r.current + d;
      l(p);
      function m(y) {
        r.current = y, window.clearTimeout(a.current), y !== "" && (a.current = window.setTimeout(() => m(""), 1e3));
      }
      Ve(m, "updateSearch"), m(p);
    },
    [l]
  ), f = v.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return v.useEffect(() => () => window.clearTimeout(a.current), []), [r, u, f];
}
Ve(vm, "useTypeaheadSearch");
function hm(n, l, r) {
  const u = l.length > 1 && Array.from(l).every((y) => y === l[0]) ? l[0] : l, f = r ? n.indexOf(r) : -1;
  let d = LC(n, Math.max(f, 0));
  u.length === 1 && (d = d.filter((y) => y !== r));
  const m = d.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return m !== r ? m : void 0;
}
Ve(hm, "findNextItem");
function LC(n, l) {
  return n.map((r, a) => n[(l + a) % n.length]);
}
Ve(LC, "wrapArray");
const ym = "__praxis_empty__";
function X2(n) {
  return null;
}
function Zd(n) {
  if (n === void 0) return;
  const l = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return l === "" ? ym : l;
}
function Z2(n) {
  return n === ym ? "" : n;
}
function $C(n, l) {
  if (n && n.length > 0)
    return n.map((a) => ({
      value: String(a.value),
      label: a.label,
      disabled: a.disabled
    }));
  const r = [];
  return na.Children.forEach(l, (a) => {
    if (na.isValidElement(a)) {
      if (a.type === na.Fragment) {
        const u = a.props;
        r.push(...$C(void 0, u.children));
        return;
      }
      if (a.type === "option" || a.type === X2) {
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
const Gn = na.forwardRef(
  function({ className: l = "", variant: r = "secondary", ...a }, u) {
    return /* @__PURE__ */ b.jsx("button", { ref: u, className: `pm-button pm-button--${r} ${l}`.trim(), ...a });
  }
);
function hn({ className: n = "", ...l }) {
  return /* @__PURE__ */ b.jsx("input", { className: `pm-input ${n}`.trim(), ...l });
}
function Xo({
  className: n = "",
  value: l,
  defaultValue: r,
  onChange: a,
  onValueChange: u,
  disabled: f,
  required: d,
  name: p,
  id: m,
  placeholder: y,
  options: x,
  children: h,
  "aria-label": S,
  "aria-labelledby": _,
  "aria-describedby": E,
  "aria-invalid": R,
  title: T,
  tabIndex: w,
  autoFocus: U
}) {
  const z = $C(x, h), j = Zd(l), A = Zd(r);
  function $(L) {
    const q = Z2(L);
    u == null || u(q), a && a({
      target: { value: q, name: p ?? "" },
      currentTarget: { value: q, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ b.jsxs(
    _2,
    {
      value: j,
      defaultValue: A,
      onValueChange: $,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ b.jsxs(
          E2,
          {
            id: m,
            className: `pm-input pm-select ${n}`.trim(),
            "aria-label": S,
            "aria-labelledby": _,
            "aria-describedby": E,
            "aria-invalid": R,
            title: T,
            tabIndex: w,
            autoFocus: U,
            children: [
              /* @__PURE__ */ b.jsx(T2, { placeholder: y }),
              /* @__PURE__ */ b.jsx(O2, { className: "pm-select-icon", children: /* @__PURE__ */ b.jsx(mw, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ b.jsx(N2, { children: /* @__PURE__ */ b.jsx(z2, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ b.jsx(V2, { className: "pm-select-viewport", children: z.map((L, q) => {
          const Z = Zd(L.value) ?? ym;
          return /* @__PURE__ */ b.jsxs(
            G2,
            {
              value: Z,
              disabled: L.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ b.jsx(k2, { className: "pm-select-indicator", children: /* @__PURE__ */ b.jsx(pw, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ b.jsx(q2, { children: L.label })
              ]
            },
            `${Z}-${q}`
          );
        }) }) }) })
      ]
    }
  );
}
function eS({ tone: n, children: l }) {
  return /* @__PURE__ */ b.jsx("span", { className: `pm-badge pm-badge--${n}`, children: l });
}
function Q2({ children: n, onClick: l }) {
  return /* @__PURE__ */ b.jsx("button", { type: "button", className: "pm-table-link", onClick: l, children: n });
}
const Sm = eM, J2 = bO, W2 = EO;
function xm({ title: n, description: l, closeLabel: r, kind: a = "modal", children: u }) {
  return /* @__PURE__ */ b.jsxs(nM, { children: [
    /* @__PURE__ */ b.jsx(iM, { className: "pm-overlay" }),
    /* @__PURE__ */ b.jsxs(rM, { className: a === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(cM, { children: n }),
          /* @__PURE__ */ b.jsx(sM, { children: l })
        ] }),
        /* @__PURE__ */ b.jsx(dM, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ b.jsx(Sw, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "pm-dialog-body", children: u })
    ] })
  ] });
}
function eN({ title: n, description: l, children: r }) {
  return /* @__PURE__ */ b.jsxs(CO, { children: [
    /* @__PURE__ */ b.jsx(_O, { className: "pm-overlay" }),
    /* @__PURE__ */ b.jsxs(RO, { className: "pm-alert", children: [
      /* @__PURE__ */ b.jsx(wO, { children: n }),
      /* @__PURE__ */ b.jsx(TO, { children: l }),
      r
    ] })
  ] });
}
let Wu = 0;
const VC = "praxis.console.inspectorWidth";
function tS() {
  try {
    const n = window.localStorage.getItem(VC);
    if (!n) return;
    const l = Number(n);
    if (Number.isFinite(l)) return Math.min(720, Math.max(340, Math.round(l)));
  } catch {
  }
}
function nS(n) {
  try {
    window.localStorage.setItem(VC, String(n));
  } catch {
  }
}
function tN({ open: n, title: l, description: r, collapseLabel: a, onClose: u, children: f }) {
  const d = v.useRef(null), [p, m] = v.useState(!1);
  v.useEffect(() => {
    if (!n) return;
    Wu += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const h = tS();
    h && document.documentElement.style.setProperty("--praxis-inspector-width", `${h}px`);
    function S(_) {
      _.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || u());
    }
    return window.addEventListener("keydown", S), () => {
      window.removeEventListener("keydown", S), Wu = Math.max(0, Wu - 1), Wu === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, u]);
  function y(h) {
    var w;
    h.preventDefault();
    const S = h.clientX, _ = ((w = d.current) == null ? void 0 : w.getBoundingClientRect().width) || tS() || 460;
    let E = _;
    m(!0);
    function R(U) {
      E = Math.min(720, Math.max(340, Math.round(_ + (S - U.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${E}px`);
    }
    function T() {
      m(!1), nS(E), window.removeEventListener("mousemove", R), window.removeEventListener("mouseup", T);
    }
    window.addEventListener("mousemove", R), window.addEventListener("mouseup", T);
  }
  function x() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), nS(460);
  }
  return !n || typeof document > "u" ? null : en.createPortal(
    /* @__PURE__ */ b.jsxs("aside", { ref: d, className: "praxis-inspector-pane pm-inspector", role: "complementary", "aria-label": l, children: [
      /* @__PURE__ */ b.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: y,
          onDoubleClick: x
        }
      ),
      /* @__PURE__ */ b.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx("h2", { children: l }),
          r ? /* @__PURE__ */ b.jsx("p", { children: r }) : null
        ] }),
        /* @__PURE__ */ b.jsxs("button", { type: "button", className: "pm-collapse-btn", onClick: u, "aria-label": a, children: [
          /* @__PURE__ */ b.jsx(vw, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ b.jsx("span", { children: a })
        ] })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "pm-dialog-body", children: f })
    ] }),
    document.body
  );
}
function nN({ actions: n, moreLabel: l, maxInline: r = 3 }) {
  const [a, u] = v.useState(!1), [f, d] = v.useState(), p = v.useRef(null), m = v.useRef(null), y = n.slice(0, r), x = n.slice(r);
  v.useEffect(() => {
    if (!a) return;
    function S(R) {
      p.current && !p.current.contains(R.target) && u(!1);
    }
    function _(R) {
      R.key === "Escape" && u(!1);
    }
    function E() {
      u(!1);
    }
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", _), window.addEventListener("scroll", E, !0), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", _), window.removeEventListener("scroll", E, !0);
    };
  }, [a]);
  function h(S) {
    var E;
    if (S.stopPropagation(), a) {
      u(!1);
      return;
    }
    const _ = (E = m.current) == null ? void 0 : E.getBoundingClientRect();
    _ && (_.width > 0 || _.height > 0) ? d({ position: "fixed", top: _.bottom + 4, right: Math.max(8, window.innerWidth - _.right) }) : d(void 0), u(!0);
  }
  return /* @__PURE__ */ b.jsxs(
    "div",
    {
      ref: p,
      className: "pm-row-actions",
      onClick: (S) => S.stopPropagation(),
      onKeyDown: (S) => {
        (S.key === "Enter" || S.key === " ") && S.stopPropagation();
      },
      children: [
        y.map((S) => /* @__PURE__ */ b.jsx(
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
        x.length > 0 && /* @__PURE__ */ b.jsxs("div", { className: "pm-row-actions-more", children: [
          /* @__PURE__ */ b.jsx(
            "button",
            {
              ref: m,
              type: "button",
              className: "pm-row-action-btn pm-row-action-btn--icon",
              "aria-label": l,
              "aria-haspopup": "menu",
              "aria-expanded": a,
              onClick: h,
              children: /* @__PURE__ */ b.jsx(gw, { "aria-hidden": "true", size: 15 })
            }
          ),
          a && /* @__PURE__ */ b.jsx("div", { className: "pm-row-actions-menu", role: "menu", style: f, children: x.map((S) => /* @__PURE__ */ b.jsx(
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
function iN({ host: n, area: l }) {
  const r = v.useMemo(() => Ew(n.locale), [n.locale]), [a, u] = v.useState({ items: [] }), [f, d] = v.useState(!0), [p, m] = v.useState(!1), [y, x] = v.useState(0), [h, S] = v.useState(0), [_, E] = v.useState([""]), [R, T] = v.useState(20), [w, U] = v.useState(""), [z, j] = v.useState(""), [A, $] = v.useState(""), L = !!(w.trim() || z || A);
  function q() {
    U(""), j(""), $("");
  }
  const [Z, J] = v.useState(), [ue, le] = v.useState(!1), [pe, fe] = v.useState();
  v.useEffect(() => {
    const B = new AbortController();
    return d(!0), m(!1), lN(n, l, _[h] || void 0, B.signal, R).then((X) => {
      B.signal.aborted || u(X);
    }).catch(() => {
      B.signal.aborted || m(!0);
    }).finally(() => {
      B.signal.aborted || d(!1);
    }), () => B.abort();
  }, [n, l, h, _, R, y]);
  const de = v.useMemo(() => {
    const B = w.trim().toLowerCase();
    return a.items.filter((X) => {
      const ie = B === "" || mN(X).includes(B), Se = z === "" || Op(X) === z, be = !A || X.kind === "catalog" && X.value.protocol === A;
      return ie && Se && be;
    });
  }, [w, a.items, z, A]), Y = Array.from(new Set(a.items.flatMap((B) => B.kind === "catalog" ? [B.value.protocol] : []))), te = a.items.filter((B) => ["revoked", "retired", "disabled"].includes(Op(B))).length, K = v.useMemo(() => rN(l, r, J, fe), [l, r]), oe = aw({ data: de, columns: K, getCoreRowModel: iw() }), Q = oN(l, r), he = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" };
  function Ne() {
    le(!1), fe(void 0), J(void 0), x((B) => B + 1);
  }
  function Ge(B) {
    T(B), S(0), E([""]);
  }
  function M() {
    a.nextCursor && (E((B) => [...B.slice(0, h + 1), a.nextCursor ?? ""]), S((B) => B + 1));
  }
  return /* @__PURE__ */ b.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ b.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pm-title-block", children: [
        /* @__PURE__ */ b.jsxs("div", { className: "praxis-title", children: [
          /* @__PURE__ */ b.jsx("h1", { children: Q.title }),
          /* @__PURE__ */ b.jsx("praxis-tip", { label: Q.boundaryTitle, text: Q.boundaryDescription })
        ] }),
        /* @__PURE__ */ b.jsx("p", { children: Q.description })
      ] }),
      Q.action ? /* @__PURE__ */ b.jsxs(Gn, { variant: "primary", onClick: () => le(!0), children: [
        /* @__PURE__ */ b.jsx(hw, { size: 16, "aria-hidden": "true" }),
        Q.action
      ] }) : null
    ] }),
    /* @__PURE__ */ b.jsxs("section", { className: "pm-workspace", "data-area": l, "aria-busy": f, children: [
      !p && !f && l !== "catalog" && /* @__PURE__ */ b.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ b.jsx(Qd, { label: r.text("total"), value: a.items.length }),
        /* @__PURE__ */ b.jsx(Qd, { label: r.text(l === "connections" ? "active" : "published"), value: a.items.length - te, tone: "success" }),
        /* @__PURE__ */ b.jsx(Qd, { label: r.text(l === "connections" ? "revoked" : l === "pricing" ? "retired" : "disabled"), value: te, tone: te > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ b.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ b.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ b.jsx(yw, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ b.jsx(hn, { type: "search", value: w, onChange: (B) => U(B.target.value), placeholder: Q.searchPlaceholder })
        ] }),
        l === "catalog" && /* @__PURE__ */ b.jsx(
          Xo,
          {
            "aria-label": r.text("protocol"),
            value: A,
            onChange: (B) => $(B.target.value),
            options: [{ value: "", label: r.text("allProtocols") }, ...Y.map((B) => ({ value: B, label: vc(B) }))]
          }
        ),
        l !== "catalog" ? /* @__PURE__ */ b.jsx(
          Xo,
          {
            "aria-label": r.text("status"),
            value: z,
            onChange: (B) => j(B.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...pN(l).map((B) => ({ value: B, label: r.text(B) }))
            ]
          }
        ) : null,
        L && de.length > 0 && /* @__PURE__ */ b.jsx(Gn, { variant: "ghost", onClick: q, children: r.text("filterReset") }),
        L && !f && !p && /* @__PURE__ */ b.jsx("span", { role: "status", className: "pm-count", children: r.text("matching", { count: de.length }) })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ b.jsxs("table", { children: [
        /* @__PURE__ */ b.jsx("thead", { children: oe.getHeaderGroups().map((B) => /* @__PURE__ */ b.jsx("tr", { children: B.headers.map((X) => /* @__PURE__ */ b.jsx("th", { "data-column": X.column.id, children: u0(X.column.columnDef.header, X.getContext()) }, X.id)) }, B.id)) }),
        /* @__PURE__ */ b.jsxs("tbody", { children: [
          f ? /* @__PURE__ */ b.jsx(Jd, { columns: K.length, text: r.text("loading") }) : null,
          !f && p ? /* @__PURE__ */ b.jsx(Jd, { columns: K.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => x((B) => B + 1) }) : null,
          !f && !p && oe.getRowModel().rows.length === 0 ? /* @__PURE__ */ b.jsx(Jd, { columns: K.length, text: r.text(L ? "noMatch" : he[l]), action: L ? r.text("filterReset") : void 0, onAction: q }) : null,
          !f && !p ? oe.getRowModel().rows.map((B) => /* @__PURE__ */ b.jsx("tr", { onClick: () => J((X) => X && Mp(X) === Mp(B.original) && Dp(X) === Dp(B.original) ? void 0 : B.original), children: B.getVisibleCells().map((X) => /* @__PURE__ */ b.jsx("td", { "data-column": X.column.id, "data-label": typeof X.column.columnDef.header == "string" ? X.column.columnDef.header : void 0, children: u0(X.column.columnDef.cell, X.getContext()) }, X.id)) }, B.id)) : null
        ] })
      ] }) }),
      (a.items.length > 0 || h > 0) && /* @__PURE__ */ b.jsxs("footer", { className: "pm-pagination", children: [
        /* @__PURE__ */ b.jsx("span", { children: r.text("page", { page: h + 1 }) }),
        /* @__PURE__ */ b.jsxs("div", { className: "pm-pagination__controls", children: [
          /* @__PURE__ */ b.jsxs("label", { children: [
            /* @__PURE__ */ b.jsx("span", { children: r.text("rowsPerPage") }),
            /* @__PURE__ */ b.jsx(
              Xo,
              {
                "aria-label": r.text("rowsPerPage"),
                value: String(R),
                onChange: (B) => Ge(Number(B.target.value)),
                options: [
                  { value: "10", label: "10" },
                  { value: "20", label: "20" },
                  { value: "50", label: "50" },
                  { value: "100", label: "100" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ b.jsxs(Gn, { variant: "ghost", disabled: h === 0 || f, onClick: () => S((B) => B - 1), children: [
            /* @__PURE__ */ b.jsx(fw, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ b.jsxs(Gn, { variant: "ghost", disabled: !a.nextCursor || f, onClick: M, children: [
            r.text("next"),
            /* @__PURE__ */ b.jsx(dw, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ b.jsx(aN, { item: Z, t: r, onOpenChange: (B) => {
      B || J(void 0);
    }, onDanger: fe }),
    /* @__PURE__ */ b.jsx(uN, { area: l, open: ue, host: n, t: r, onOpenChange: le, onComplete: Ne }),
    /* @__PURE__ */ b.jsx(dN, { target: pe, host: n, t: r, onOpenChange: (B) => {
      B || fe(void 0);
    }, onComplete: Ne })
  ] });
}
async function lN(n, l, r, a, u) {
  let f;
  switch (l) {
    case "catalog":
      f = await aS(n, r, a, u);
      break;
    case "connections":
      f = await uS(n, r, a, u);
      break;
    case "pricing":
      f = await cS(n, r, a, u);
      break;
    case "routes":
      f = await zp(n, r, a, u);
      break;
  }
  return { items: f.items.map((d) => ({ kind: l, value: d })), ...f.nextCursor ? { nextCursor: f.nextCursor } : {} };
}
function oN(n, l) {
  switch (n) {
    case "catalog":
      return {
        title: l.text("catalogTitle"),
        description: l.text("catalogDescription"),
        boundaryTitle: l.text("catalogBoundaryTitle"),
        boundaryDescription: l.text("catalogBoundaryDescription"),
        searchPlaceholder: l.text("searchCatalogPlaceholder")
      };
    case "connections":
      return {
        title: l.text("connectionsTitle"),
        description: l.text("connectionsDescription"),
        boundaryTitle: l.text("connectionsBoundaryTitle"),
        boundaryDescription: l.text("connectionsBoundaryDescription"),
        searchPlaceholder: l.text("searchConnectionsPlaceholder"),
        action: l.text("publishConnection")
      };
    case "pricing":
      return {
        title: l.text("pricingTitle"),
        description: l.text("pricingDescription"),
        boundaryTitle: l.text("pricingBoundaryTitle"),
        boundaryDescription: l.text("pricingBoundaryDescription"),
        searchPlaceholder: l.text("searchPricingPlaceholder"),
        action: l.text("publishPricing")
      };
    case "routes":
      return {
        title: l.text("routesTitle"),
        description: l.text("routesDescription"),
        boundaryTitle: l.text("routesBoundaryTitle"),
        boundaryDescription: l.text("routesBoundaryDescription"),
        searchPlaceholder: l.text("searchRoutesPlaceholder"),
        action: l.text("publishRoute")
      };
  }
}
function iS(n, l) {
  const r = Math.trunc(n / 1e6), a = String(n % 1e6).padStart(6, "0").replace(/0+$/, "");
  return l.number(r) + "." + a.padEnd(2, "0");
}
function rN(n, l, r, a) {
  const u = (d, p) => {
    const m = d.kind === "pricing" ? void 0 : d.kind === "connections" ? d.value.connectionRevision : d.value.routeRevision;
    return /* @__PURE__ */ b.jsxs(Q2, { onClick: () => r(d), children: [
      /* @__PURE__ */ b.jsx("strong", { children: p }),
      m && /* @__PURE__ */ b.jsx("small", { children: m })
    ] });
  }, f = {
    id: "actions",
    header: l.text("actions"),
    cell: ({ row: d }) => {
      const p = d.original, m = [];
      return p.kind === "connections" ? m.push({ key: "revoke", label: l.text("revoke"), variant: "danger", disabled: p.value.status !== "active", onClick: () => a(p) }) : p.kind === "pricing" ? m.push({ key: "retire", label: l.text("retire"), variant: "danger", disabled: p.value.status !== "published", onClick: () => a(p) }) : p.kind === "routes" && m.push({ key: "disable", label: l.text("disable"), variant: "danger", disabled: p.value.status !== "published", onClick: () => a(p) }), /* @__PURE__ */ b.jsx(nN, { moreLabel: l.text("moreActions"), actions: m });
    }
  };
  return n === "catalog" ? [
    { id: "route", header: l.text("routeKey"), cell: ({ row: d }) => u(d.original, d.original.kind === "catalog" ? d.original.value.routeKey : "") },
    { id: "model", header: l.text("model"), cell: ({ row: d }) => d.original.kind === "catalog" ? /* @__PURE__ */ b.jsx(at, { children: d.original.value.model }) : null },
    { id: "protocol", header: l.text("protocol"), cell: ({ row: d }) => d.original.kind === "catalog" ? vc(d.original.value.protocol) : null },
    { id: "limit", header: l.text("maxOutputTokens"), cell: ({ row: d }) => d.original.kind === "catalog" ? l.number(d.original.value.maxOutputTokens) : null }
  ] : n === "connections" ? [
    { id: "connection", header: l.text("connectionKey"), cell: ({ row: d }) => u(d.original, d.original.kind === "connections" ? d.original.value.connectionKey : "") },
    { id: "provider", header: l.text("provider"), cell: ({ row: d }) => d.original.kind === "connections" ? d.original.value.provider : null },
    { id: "upstream", header: l.text("upstream"), cell: ({ row: d }) => d.original.kind === "connections" ? /* @__PURE__ */ b.jsx(at, { children: yN(d.original.value.upstream) }) : null },
    { id: "auth", header: l.text("authScheme"), cell: ({ row: d }) => d.original.kind === "connections" ? BC(d.original.value.authScheme, l) : null },
    { id: "status", header: l.text("status"), cell: ({ row: d }) => d.original.kind === "connections" ? /* @__PURE__ */ b.jsx(rc, { status: d.original.value.status, t: l }) : null },
    f
  ] : n === "pricing" ? [
    { id: "pricing", header: l.text("pricingRevision"), cell: ({ row: d }) => u(d.original, d.original.kind === "pricing" ? d.original.value.pricingRevision : "") },
    { id: "currency", header: l.text("currency"), cell: ({ row: d }) => d.original.kind === "pricing" ? d.original.value.currency : null },
    { id: "input", header: l.text("inputPrice"), cell: ({ row: d }) => d.original.kind === "pricing" ? iS(d.original.value.inputProviderMicrosPerMillion, l) : null },
    { id: "output", header: l.text("outputPrice"), cell: ({ row: d }) => d.original.kind === "pricing" ? iS(d.original.value.outputProviderMicrosPerMillion, l) : null },
    { id: "status", header: l.text("status"), cell: ({ row: d }) => d.original.kind === "pricing" ? /* @__PURE__ */ b.jsx(rc, { status: d.original.value.status, t: l }) : null },
    f
  ] : [
    { id: "route", header: l.text("routeKey"), cell: ({ row: d }) => u(d.original, d.original.kind === "routes" ? d.original.value.routeKey : "") },
    { id: "model", header: l.text("upstreamModel"), cell: ({ row: d }) => d.original.kind === "routes" ? /* @__PURE__ */ b.jsx(at, { children: d.original.value.upstreamModel }) : null },
    { id: "connection", header: l.text("connectionKey"), cell: ({ row: d }) => d.original.kind === "routes" ? /* @__PURE__ */ b.jsxs("span", { className: "pm-versioned", children: [
      d.original.value.connectionKey,
      /* @__PURE__ */ b.jsx("small", { children: d.original.value.connectionRevision })
    ] }) : null },
    { id: "pricing", header: l.text("pricingRevision"), cell: ({ row: d }) => d.original.kind === "routes" ? d.original.value.pricingRevision : null },
    { id: "status", header: l.text("status"), cell: ({ row: d }) => d.original.kind === "routes" ? /* @__PURE__ */ b.jsx(rc, { status: d.original.value.status, t: l }) : null },
    f
  ];
}
function aN({ item: n, t: l, onOpenChange: r, onDanger: a }) {
  if (!n) return null;
  const u = gN(n, l), f = n.kind === "connections" ? n.value.status === "active" : n.kind === "pricing" || n.kind === "routes" ? n.value.status === "published" : !1;
  return /* @__PURE__ */ b.jsxs(tN, { open: !0, title: Mp(n), description: l.text("detailsDescription"), collapseLabel: l.text("collapse"), onClose: () => r(!1), children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ b.jsx(rc, { status: Op(n), t: l }),
      /* @__PURE__ */ b.jsxs("span", { children: [
        l.text("revision"),
        ": ",
        Dp(n)
      ] })
    ] }),
    /* @__PURE__ */ b.jsx("dl", { className: "pm-detail-grid", children: u.map(([d, p]) => /* @__PURE__ */ b.jsxs("div", { children: [
      /* @__PURE__ */ b.jsx("dt", { children: d }),
      /* @__PURE__ */ b.jsx("dd", { children: p })
    ] }, d)) }),
    f ? /* @__PURE__ */ b.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ b.jsx(Gn, { variant: "danger", onClick: () => a(n), children: vN(n, l) }) }) : null
  ] });
}
function uN({ area: n, open: l, host: r, t: a, onOpenChange: u, onComplete: f }) {
  return n === "catalog" ? null : n === "connections" ? /* @__PURE__ */ b.jsx(cN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f }) : n === "pricing" ? /* @__PURE__ */ b.jsx(sN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f }) : /* @__PURE__ */ b.jsx(fN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f });
}
function cN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
  var h, S, _, E, R, T;
  const f = { connectionKey: "", connectionRevision: "", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, [d, p] = v.useState(f), m = Uc();
  v.useEffect(() => {
    n || (p(f), m.reset());
  }, [n]);
  const y = (w, U) => p((z) => ({ ...z, [w]: U }));
  async function x(w) {
    w.preventDefault();
    const U = [d.connectionKey, d.connectionRevision, d.provider, d.credentialSecretId, d.credentialGrantId], z = d.authScheme !== "custom_header" ? !d.authHeaderName : vS(d.authHeaderName);
    if (!U.every(dn) || !hS(d.upstream) || !z) {
      m.markInvalid();
      return;
    }
    const j = { ...d, ...d.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await m.run(() => iE(l, j), u);
  }
  return /* @__PURE__ */ b.jsx(Sm, { open: n, onOpenChange: (w) => {
    m.loading || a(w);
  }, children: /* @__PURE__ */ b.jsx(xm, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "pm-form", onSubmit: x, children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ b.jsx(ut, { label: r.text("connectionKey"), children: /* @__PURE__ */ b.jsx(hn, { value: d.connectionKey, onChange: (w) => p({ ...d, connectionKey: w.target.value, credentialGrantId: "" }), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("connectionRevision"), children: /* @__PURE__ */ b.jsx(hn, { value: d.connectionRevision, onChange: (w) => p({ ...d, connectionRevision: w.target.value, credentialGrantId: "" }), required: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("provider"), children: /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("provider"),
        value: d.provider,
        custom: !0,
        required: !0,
        load: (w) => ec(l, "providers", w),
        onPick: (w) => y("provider", w)
      } }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("upstream"), children: /* @__PURE__ */ b.jsx(hn, { type: "url", value: d.upstream, onChange: (w) => y("upstream", w.target.value), placeholder: "https://", required: !0 }) }),
      /* @__PURE__ */ b.jsxs("h3", { className: "praxis-title", children: [
        r.text("credentialGroup"),
        /* @__PURE__ */ b.jsx("praxis-tip", { label: r.text("credentialGroup"), text: r.text("noCredentialHint") })
      ] }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("credentialSecretId"),
        value: d.credentialSecretId,
        required: !0,
        emptyText: (h = l.choices) != null && h.modelSecrets ? r.text("noSecrets") : void 0,
        load: (S = l.choices) == null ? void 0 : S.modelSecrets,
        custom: !((_ = l.choices) != null && _.modelSecrets),
        onPick: (w) => p((U) => ({ ...U, credentialSecretId: w, credentialGrantId: "" }))
      } }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("credentialGrantId"),
        value: d.credentialGrantId,
        required: !0,
        disabled: !d.credentialSecretId,
        parent: d.credentialSecretId,
        emptyText: (E = l.choices) != null && E.modelGrants ? r.text("noModelGrants") : void 0,
        load: (R = l.choices) == null ? void 0 : R.modelGrants,
        custom: !((T = l.choices) != null && T.modelGrants),
        onPick: (w, U) => p((z) => {
          var j, A;
          return {
            ...z,
            credentialGrantId: w,
            connectionKey: ((j = U == null ? void 0 : U.meta) == null ? void 0 : j.connectionKey) ?? z.connectionKey,
            connectionRevision: ((A = U == null ? void 0 : U.meta) == null ? void 0 : A.connectionRevision) ?? z.connectionRevision
          };
        })
      } }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("authScheme"), children: /* @__PURE__ */ b.jsx(Xo, { value: d.authScheme, onChange: (w) => p({ ...d, authScheme: w.target.value, authHeaderName: void 0 }), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
      d.authScheme === "custom_header" ? /* @__PURE__ */ b.jsx(ut, { label: r.text("authHeaderName"), children: /* @__PURE__ */ b.jsx(hn, { value: d.authHeaderName ?? "", onChange: (w) => y("authHeaderName", w.target.value), required: !0 }) }) : null
    ] }),
    /* @__PURE__ */ b.jsx(Lc, { mutation: m, t: r }),
    /* @__PURE__ */ b.jsx(bm, { mutation: m, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function sN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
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
  }, [d, p] = v.useState(f), m = Uc();
  v.useEffect(() => {
    n || (p(f), m.reset());
  }, [n]);
  const y = (h, S) => p((_) => ({ ..._, [h]: S }));
  async function x(h) {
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
    if (!ua(d.pricingRevision) || !S.every(IC) || d.outputCreditUnitsPerMillion < 1) {
      m.markInvalid();
      return;
    }
    await m.run(() => oE(l, d), u);
  }
  return /* @__PURE__ */ b.jsx(Sm, { open: n, onOpenChange: (h) => {
    m.loading || a(h);
  }, children: /* @__PURE__ */ b.jsx(xm, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "pm-form", onSubmit: x, children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ b.jsx(ut, { label: r.text("pricingRevision"), children: /* @__PURE__ */ b.jsx(hn, { value: d.pricingRevision, onChange: (h) => y("pricingRevision", h.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("currency"), children: /* @__PURE__ */ b.jsx(Xo, { value: d.currency, onChange: (h) => y("currency", h.target.value), options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ b.jsx("h3", { children: r.text("providerRates") }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("inputProviderRate"), value: d.inputProviderMicrosPerMillion, onChange: (h) => y("inputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("outputProviderRate"), value: d.outputProviderMicrosPerMillion, onChange: (h) => y("outputProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("cacheReadProviderRate"), value: d.cacheReadProviderMicrosPerMillion, onChange: (h) => y("cacheReadProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("cacheWriteProviderRate"), value: d.cacheWriteProviderMicrosPerMillion, onChange: (h) => y("cacheWriteProviderMicrosPerMillion", h) }),
      /* @__PURE__ */ b.jsx("h3", { children: r.text("creditRates") }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("inputCreditRate"), value: d.inputCreditUnitsPerMillion, onChange: (h) => y("inputCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("outputCreditRate"), value: d.outputCreditUnitsPerMillion, onChange: (h) => y("outputCreditUnitsPerMillion", h), min: 1 }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("cacheReadCreditRate"), value: d.cacheReadCreditUnitsPerMillion, onChange: (h) => y("cacheReadCreditUnitsPerMillion", h) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("cacheWriteCreditRate"), value: d.cacheWriteCreditUnitsPerMillion, onChange: (h) => y("cacheWriteCreditUnitsPerMillion", h) })
    ] }),
    /* @__PURE__ */ b.jsx(Lc, { mutation: m, t: r }),
    /* @__PURE__ */ b.jsx(bm, { mutation: m, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function fN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
  const f = {
    routeKey: "",
    routeRevision: "",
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
    expectedRevision: 0
  }, [d, p] = v.useState(f), m = v.useRef(/* @__PURE__ */ new Map()), y = Uc();
  v.useEffect(() => {
    n || (p(f), y.reset());
  }, [n]);
  const x = (S, _) => p((E) => ({ ...E, [S]: _ }));
  async function h(S) {
    if (S.preventDefault(), !([d.routeKey, d.routeRevision, d.connectionKey, d.connectionRevision].every(dn) && ua(d.pricingRevision) && SN(d.upstreamModel) && d.maxRequestBytes > 0 && d.maxRequestBytes <= 16 * 1024 * 1024 && d.maxOutputTokens > 0 && d.maxRequestsPerMinute > 0 && d.maxRequestsPerMinute <= 1e5 && d.maxConcurrentInvocations > 0 && d.maxConcurrentInvocations <= 1e3 && d.maxInvocationDurationMillis >= 1e3 && d.maxInvocationDurationMillis <= 3e5 && IC(d.expectedRevision))) {
      y.markInvalid();
      return;
    }
    await y.run(() => aE(l, d), u);
  }
  return /* @__PURE__ */ b.jsx(Sm, { open: n, onOpenChange: (S) => {
    y.loading || a(S);
  }, children: /* @__PURE__ */ b.jsx(xm, { title: r.text("routeDialogTitle"), description: r.text("routeDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "pm-form", onSubmit: h, children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ b.jsx(ut, { label: r.text("routeKey"), children: /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("routeKey"),
        value: d.routeKey,
        required: !0,
        custom: !0,
        load: (S) => vE(l, m.current, S),
        onPick: (S, _) => {
          const E = _ && m.current.get(_.value);
          if (!E) {
            p((U) => ({ ...U, routeKey: S, expectedRevision: 0 }));
            return;
          }
          const { status: R, revision: T, ...w } = E;
          p({ ...w, routeRevision: "", expectedRevision: T });
        }
      } }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("routeRevision"), children: /* @__PURE__ */ b.jsx(hn, { value: d.routeRevision, onChange: (S) => x("routeRevision", S.target.value), required: !0 }) }),
      /* @__PURE__ */ b.jsx("h3", { children: r.text("targetGroup") }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("connectionKey"), children: l.hasCapability(ea.connections) ? /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("connectionKey"),
        displayValue: d.connectionKey,
        value: d.connectionKey ? d.connectionKey + "@" + d.connectionRevision : "",
        required: !0,
        load: (S) => ec(l, "connections", S),
        onPick: (S, _) => p((E) => {
          var R, T;
          return {
            ...E,
            connectionKey: ((R = _ == null ? void 0 : _.meta) == null ? void 0 : R.connectionKey) ?? "",
            connectionRevision: ((T = _ == null ? void 0 : _.meta) == null ? void 0 : T.connectionRevision) ?? "",
            upstreamModel: ""
          };
        })
      } }) : /* @__PURE__ */ b.jsx(hn, { value: d.connectionKey, onChange: (S) => p({ ...d, connectionKey: S.target.value, connectionRevision: "" }), required: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("connectionRevision"), children: /* @__PURE__ */ b.jsx(hn, { value: d.connectionRevision, readOnly: l.hasCapability(ea.connections), onChange: (S) => x("connectionRevision", S.target.value), required: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("pricingRevision"), children: l.hasCapability(ea.pricing) ? /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("pricingRevision"),
        value: d.pricingRevision,
        required: !0,
        load: (S) => ec(l, "pricing", S),
        onPick: (S) => x("pricingRevision", S)
      } }) : /* @__PURE__ */ b.jsx(hn, { value: d.pricingRevision, onChange: (S) => x("pricingRevision", S.target.value), required: !0 }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("protocol"), children: /* @__PURE__ */ b.jsx(Xo, { value: d.protocol, onChange: (S) => x("protocol", S.target.value), options: [{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }] }) }),
      /* @__PURE__ */ b.jsx(ut, { label: r.text("upstreamModel"), children: /* @__PURE__ */ b.jsx("praxis-choice", { config: {
        label: r.text("upstreamModel"),
        value: d.upstreamModel,
        required: !0,
        custom: !0,
        load: l.hasCapability(ea.catalog) ? (S) => ec(l, "models", S) : void 0,
        onPick: (S) => x("upstreamModel", S)
      } }) }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("expectedRevision"), value: d.expectedRevision, onChange: (S) => x("expectedRevision", S) }),
      /* @__PURE__ */ b.jsx("h3", { children: r.text("limitsGroup") }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("maxRequestBytes"), value: d.maxRequestBytes, onChange: (S) => x("maxRequestBytes", S), min: 1 }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("maxOutputTokens"), value: d.maxOutputTokens, onChange: (S) => x("maxOutputTokens", S), min: 1 }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("maxRequestsPerMinute"), value: d.maxRequestsPerMinute, onChange: (S) => x("maxRequestsPerMinute", S), min: 1 }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("maxConcurrentInvocations"), value: d.maxConcurrentInvocations, onChange: (S) => x("maxConcurrentInvocations", S), min: 1 }),
      /* @__PURE__ */ b.jsx(Ut, { label: r.text("maxInvocationDuration"), value: d.maxInvocationDurationMillis, onChange: (S) => x("maxInvocationDurationMillis", S), min: 1e3 })
    ] }),
    /* @__PURE__ */ b.jsx(Lc, { mutation: y, t: r }),
    /* @__PURE__ */ b.jsx(bm, { mutation: y, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function dN({ target: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
  const f = Uc(), [d, p] = v.useState("");
  if (v.useEffect(() => {
    n || (p(""), f.reset());
  }, [n]), !n || n.kind === "catalog") return null;
  const m = n, y = hN(m, r);
  async function x(h) {
    if (h.preventDefault(), m.kind === "routes" && !dn(d)) {
      f.markInvalid();
      return;
    }
    const S = m.kind === "connections" ? lE(l, m.value) : m.kind === "pricing" ? rE(l, m.value) : uE(l, m.value, d);
    await f.run(() => S, u);
  }
  return /* @__PURE__ */ b.jsx(J2, { open: !0, onOpenChange: (h) => {
    f.loading || a(h);
  }, children: /* @__PURE__ */ b.jsx(eN, { title: y.title, description: y.description, children: /* @__PURE__ */ b.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: x, children: [
    m.kind === "routes" ? /* @__PURE__ */ b.jsx(ut, { label: r.text("disabledRouteRevision"), children: /* @__PURE__ */ b.jsx(hn, { value: d, onChange: (h) => p(h.target.value), required: !0, autoFocus: !0 }) }) : null,
    /* @__PURE__ */ b.jsx(Lc, { mutation: f, t: r }),
    /* @__PURE__ */ b.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ b.jsx(W2, { asChild: !0, children: /* @__PURE__ */ b.jsx(Gn, { type: "button", disabled: f.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ b.jsx(Gn, { variant: "danger", disabled: f.loading, children: f.loading ? r.text("working") : y.confirm })
    ] })
  ] }) }) });
}
function Uc() {
  const [n, l] = v.useState({ loading: !1 }), r = v.useRef(!0);
  return v.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...n,
    async run(a, u) {
      l({ loading: !0 });
      try {
        await a(), r.current && (l({ loading: !1 }), u());
      } catch (f) {
        r.current && l({ loading: !1, error: xN(f) });
      }
    },
    markInvalid() {
      l({ loading: !1, invalid: !0 });
    },
    reset() {
      l({ loading: !1 });
    }
  };
}
function Lc({ mutation: n, t: l }) {
  return n.invalid ? /* @__PURE__ */ b.jsx("p", { className: "pm-form-error", role: "alert", children: l.text("invalidForm") }) : n.error ? /* @__PURE__ */ b.jsx("p", { className: "pm-form-error", role: "alert", children: bN(n.error, l) }) : null;
}
function bm({ mutation: n, t: l, onCancel: r }) {
  return /* @__PURE__ */ b.jsxs("div", { className: "pm-form-actions", children: [
    /* @__PURE__ */ b.jsx(Gn, { type: "button", onClick: r, disabled: n.loading, children: l.text("cancel") }),
    /* @__PURE__ */ b.jsx(Gn, { variant: "primary", disabled: n.loading, children: n.loading ? l.text("working") : l.text("confirmPublish") })
  ] });
}
function ut({ label: n, hint: l, children: r }) {
  return /* @__PURE__ */ b.jsxs("label", { className: "pm-field", children: [
    /* @__PURE__ */ b.jsxs("span", { className: l ? "praxis-title" : void 0, children: [
      n,
      l ? /* @__PURE__ */ b.jsx("praxis-tip", { label: n, text: l }) : null
    ] }),
    r
  ] });
}
function Ut({ label: n, value: l, onChange: r, min: a = 0 }) {
  return /* @__PURE__ */ b.jsx(ut, { label: n, children: /* @__PURE__ */ b.jsx(hn, { type: "number", inputMode: "numeric", min: a, step: 1, value: l, onChange: (u) => r(Number(u.target.value)), required: !0 }) });
}
function Qd({ label: n, value: l, tone: r }) {
  return /* @__PURE__ */ b.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ b.jsx("span", { children: n }),
    /* @__PURE__ */ b.jsx("strong", { children: l })
  ] });
}
function Jd({ columns: n, text: l, action: r, onAction: a }) {
  return /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: n, children: /* @__PURE__ */ b.jsxs("div", { className: "pm-state", children: [
    l,
    r && a ? /* @__PURE__ */ b.jsx(Gn, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function at({ children: n }) {
  return /* @__PURE__ */ b.jsx("span", { className: "pm-code", children: n });
}
function rc({ status: n, t: l }) {
  if (n === "catalog") return /* @__PURE__ */ b.jsx(eS, { tone: "neutral", children: l.text("published") });
  const r = n, a = n === "active" || n === "published" ? "success" : n === "retired" || n === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ b.jsx(eS, { tone: a, children: l.text(r) });
}
function pN(n) {
  return n === "connections" ? ["active", "revoked"] : n === "pricing" ? ["published", "retired"] : n === "routes" ? ["published", "disabled"] : [];
}
function Op(n) {
  return n.kind === "catalog" ? "catalog" : n.value.status;
}
function Dp(n) {
  return n.kind === "catalog" ? n.value.routeRevision : String(n.value.revision);
}
function Mp(n) {
  return n.kind === "catalog" || n.kind === "routes" ? n.value.routeKey : n.kind === "connections" ? n.value.connectionKey : n.value.pricingRevision;
}
function mN(n) {
  return (n.kind === "catalog" ? [n.value.routeKey, n.value.routeRevision, n.value.model, n.value.protocol] : n.kind === "connections" ? [n.value.connectionKey, n.value.connectionRevision, n.value.provider, n.value.upstream, n.value.status] : n.kind === "pricing" ? [n.value.pricingRevision, n.value.currency, n.value.status] : [n.value.routeKey, n.value.routeRevision, n.value.upstreamModel, n.value.connectionKey, n.value.pricingRevision, n.value.status]).join(" ").toLowerCase();
}
function gN(n, l) {
  return n.kind === "catalog" ? [[l.text("routeKey"), /* @__PURE__ */ b.jsx(at, { children: n.value.routeKey })], [l.text("routeRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.routeRevision })], [l.text("model"), /* @__PURE__ */ b.jsx(at, { children: n.value.model })], [l.text("protocol"), vc(n.value.protocol)], [l.text("maxOutputTokens"), l.number(n.value.maxOutputTokens)]] : n.kind === "connections" ? [[l.text("connectionKey"), /* @__PURE__ */ b.jsx(at, { children: n.value.connectionKey })], [l.text("connectionRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.connectionRevision })], [l.text("provider"), n.value.provider], [l.text("upstream"), /* @__PURE__ */ b.jsx(at, { children: n.value.upstream })], [l.text("credentialSecretId"), /* @__PURE__ */ b.jsx(at, { children: n.value.credentialSecretId })], [l.text("credentialGrantId"), /* @__PURE__ */ b.jsx(at, { children: n.value.credentialGrantId })], [l.text("authScheme"), BC(n.value.authScheme, l)], ...n.value.authHeaderName ? [[l.text("authHeaderName"), /* @__PURE__ */ b.jsx(at, { children: n.value.authHeaderName })]] : []] : n.kind === "pricing" ? [[l.text("pricingRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.pricingRevision })], [l.text("currency"), n.value.currency], [l.text("inputProviderRate"), l.number(n.value.inputProviderMicrosPerMillion)], [l.text("outputProviderRate"), l.number(n.value.outputProviderMicrosPerMillion)], [l.text("cacheReadProviderRate"), l.number(n.value.cacheReadProviderMicrosPerMillion)], [l.text("cacheWriteProviderRate"), l.number(n.value.cacheWriteProviderMicrosPerMillion)], [l.text("inputCreditRate"), l.number(n.value.inputCreditUnitsPerMillion)], [l.text("outputCreditRate"), l.number(n.value.outputCreditUnitsPerMillion)], [l.text("cacheReadCreditRate"), l.number(n.value.cacheReadCreditUnitsPerMillion)], [l.text("cacheWriteCreditRate"), l.number(n.value.cacheWriteCreditUnitsPerMillion)]] : [[l.text("routeKey"), /* @__PURE__ */ b.jsx(at, { children: n.value.routeKey })], [l.text("routeRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.routeRevision })], [l.text("connectionKey"), /* @__PURE__ */ b.jsx(at, { children: n.value.connectionKey })], [l.text("connectionRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.connectionRevision })], [l.text("pricingRevision"), /* @__PURE__ */ b.jsx(at, { children: n.value.pricingRevision })], [l.text("protocol"), vc(n.value.protocol)], [l.text("upstreamModel"), /* @__PURE__ */ b.jsx(at, { children: n.value.upstreamModel })], [l.text("maxRequestBytes"), l.number(n.value.maxRequestBytes)], [l.text("maxOutputTokens"), l.number(n.value.maxOutputTokens)], [l.text("maxRequestsPerMinute"), l.number(n.value.maxRequestsPerMinute)], [l.text("maxConcurrentInvocations"), l.number(n.value.maxConcurrentInvocations)], [l.text("maxInvocationDuration"), l.number(n.value.maxInvocationDurationMillis)]];
}
function vN(n, l) {
  return n.kind === "connections" ? l.text("revoke") : n.kind === "pricing" ? l.text("retire") : l.text("disable");
}
function hN(n, l) {
  return n.kind === "connections" ? { title: l.text("revokeTitle"), description: l.text("revokeDescription"), confirm: l.text("confirmRevoke") } : n.kind === "pricing" ? { title: l.text("retireTitle"), description: l.text("retireDescription"), confirm: l.text("confirmRetire") } : { title: l.text("disableTitle"), description: l.text("disableDescription"), confirm: l.text("confirmDisable") };
}
function vc(n) {
  return n === "openai_responses" ? "OpenAI Responses" : n === "openai_chat" ? "OpenAI Chat" : "Anthropic Messages";
}
function BC(n, l) {
  return n === "bearer" ? l.text("bearer") : n === "x_api_key" ? l.text("xApiKey") : l.text("customHeader");
}
function yN(n) {
  try {
    return new URL(n).host;
  } catch {
    return n;
  }
}
function SN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(n);
}
function IC(n) {
  return Number.isSafeInteger(n) && n >= 0;
}
function xN(n) {
  return n instanceof wn ? n : new wn(503, "request_failed");
}
function bN(n, l) {
  return n.status === 403 ? l.text("forbidden") : n.status === 409 || n.status === 412 ? l.text("conflict") : n.status === 429 ? l.text("rateLimited") : n.code === "invalid_response" ? l.text("responseInvalid") : l.text("mutationFailed");
}
const CN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.inline{display:inline}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:var(--praxis-ink,#17243b);--pm-muted:var(--praxis-secondary,#50617a);--pm-line:var(--praxis-line,#dce3ed);--pm-soft:var(--praxis-subtle,#f7f9fc);--pm-panel:#fff;--pm-brand:var(--praxis-action,#2554ce);--pm-brand-hover:var(--praxis-hover,#1b40a6);--pm-brand-soft:var(--praxis-selection,#e9efff);--pm-focus:var(--praxis-focus,#3565df);--pm-success:var(--praxis-success,#087451);--pm-success-soft:#137a5014;--pm-warning:var(--praxis-warning,#935407);--pm-warning-soft:#f59e0b1a;--pm-danger:var(--praxis-danger,#b52c36);--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pm-page :is(button,input){font-family:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-title-block>div{align-items:center;gap:6px;display:flex}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px;line-height:22px}.pm-workspace{background:var(--pm-panel);border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:68px;padding:12px 16px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fff;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%}.pm-table-shell th{background:var(--praxis-subtle,#f7f9fc);color:var(--pm-muted);letter-spacing:normal;text-align:left;white-space:nowrap;padding:10px 16px;font-size:13px;font-weight:600}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px;font-size:13px;line-height:20px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link,.pm-versioned{overflow-wrap:anywhere;gap:2px;display:grid}.pm-table-link small,.pm-versioned small{color:var(--pm-muted);font-size:12px;font-weight:450}.pm-table-link strong{color:var(--pm-brand);font-weight:550}.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:right;font-variant-numeric:tabular-nums}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;min-height:55px;padding:8px 14px;font-size:12px;display:flex}.pm-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pm-pagination label{align-items:center;gap:7px;display:flex}.pm-pagination .pm-select{width:74px;min-height:34px}.pm-button{border-radius:var(--praxis-control-radius,8px);cursor:pointer;border:1px solid #0000;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{border-radius:var(--praxis-control-radius,8px);color:var(--pm-ink);background:#fff;border:1px solid #b9c5d6;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);font:14px/1.5 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px;overflow-y:auto}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;flex-direction:column;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;display:flex;position:fixed;top:0;bottom:0;right:0;overflow:hidden;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{border-radius:var(--praxis-control-radius,8px);color:var(--pm-muted);cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 22px 22px;scroll-padding-bottom:84px;overflow-y:auto}.pm-form{grid-template-columns:minmax(0,1fr);gap:17px;display:grid}.pm-modal .pm-dialog-body{padding-bottom:0}.pm-alert .pm-form-actions{margin-top:16px;padding-bottom:0;position:static}.pm-form-grid h3{border-top:1px solid var(--pm-line);color:var(--pm-ink);grid-column:1/-1;padding-top:14px;font-size:14px;font-weight:600}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding:16px 0;display:flex;position:sticky;bottom:0}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{z-index:2;border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:22px -22px -22px;padding:14px 22px;display:flex;position:sticky;bottom:-22px}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@container not (min-width:640px){.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:left}}.pm-modal,.pm-drawer,.pm-alert{overflow-wrap:anywhere;overscroll-behavior:contain;scroll-padding-bottom:84px}.pm-pagination,.pm-pagination>div{flex-wrap:wrap}@media(max-width:899px){.pm-page{padding:18px 14px}.pm-title-block{flex:208px;min-width:0}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pm-title-block p{font-size:14px;line-height:22px}.pm-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pm-page .pm-button,.pm-input,.pm-select{min-height:44px}.pm-summary-item{overflow-wrap:anywhere}.pm-detail-status{flex-wrap:wrap}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{flex:none;min-width:0;max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}.pm-toolbar{flex-wrap:wrap;justify-content:flex-start}.pm-count{color:var(--pm-muted);margin-left:auto;font-size:13px}.pm-summary-item>span{font-size:13px;font-weight:500}.pm-summary-item strong{font-size:25px;font-weight:650;line-height:1.25}.pm-table-link{align-content:center;min-height:32px}.pm-table-link strong{font-size:14px}.pm-table-shell tr:focus-within{background:var(--pm-soft)}.pm-table-shell td code{font-size:12px;line-height:19px}@container (min-width:640px){.pm-table-shell :is([data-column=input],[data-column=output],[data-column=limit]){text-align:right;font-variant-numeric:tabular-nums}}@media(max-width:700px){.pm-count{margin:0}.pm-table-link{min-height:44px}}.pm-table-shell tbody tr{cursor:pointer}.pm-table-shell th[data-column=actions],.pm-table-shell td[data-column=actions]{text-align:right;white-space:nowrap}.pm-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pm-row-action-btn{border:1px solid var(--pm-line);min-width:0;min-height:28px;color:var(--pm-ink);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-row-action-btn:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-row-action-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pm-row-action-btn--primary{color:var(--pm-brand);background:var(--pm-brand-soft);border-color:#2554ce4d}.pm-row-action-btn--danger{color:var(--pm-danger);background:var(--pm-danger-soft);border-color:#b6362e3d}.pm-row-action-btn--danger:hover:not(:disabled){color:var(--pm-danger);background:#b6362e24;border-color:#b6362e73}.pm-row-action-btn--icon{min-width:28px;padding:0 6px}.pm-row-actions-more{display:inline-flex;position:relative}.pm-row-actions-menu{z-index:160;background:var(--pm-panel);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pm-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pm-ink);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pm-row-actions-item:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand)}.pm-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pm-row-actions-item--danger{color:var(--pm-danger)}.pm-row-actions-item--danger:hover:not(:disabled){background:var(--pm-danger-soft);color:var(--pm-danger)}.praxis-inspector-pane.pm-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pm-line);background:var(--pm-panel);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);color:var(--pm-ink);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pm-inspector,.praxis-inspector-pane.pm-inspector *{box-sizing:border-box}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pm-collapse-btn{border:1px solid var(--pm-line);min-height:30px;color:var(--pm-muted);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-collapse-btn:hover{background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-collapse-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Ap = "praxis-llm-gateway-module-v0.2.7";
let Wd = 0;
function $c(n, l, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (ZR(l), !l.hasCapability(ea[r])) throw new TypeError("Praxis Model capability is missing");
  TN(), Wd += 1;
  const a = KR.createRoot(n);
  a.render(/* @__PURE__ */ b.jsx(iN, { host: l, area: r }));
  let u = !0;
  return {
    unmount() {
      var f;
      u && (u = !1, a.unmount(), Wd -= 1, Wd === 0 && ((f = document.querySelector(`style[data-praxis-module="${Ap}"]`)) == null || f.remove()));
    }
  };
}
function _N(n, l) {
  return $c(n, l, "catalog");
}
function RN(n, l) {
  return $c(n, l, "connections");
}
function EN(n, l) {
  return $c(n, l, "pricing");
}
function wN(n, l) {
  return $c(n, l, "routes");
}
function TN() {
  if (document.querySelector(`style[data-praxis-module="${Ap}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Ap, n.textContent = CN, document.head.append(n);
}
var lS;
(lS = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || lS.register({
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.7",
  exports: {
    mountPraxisModelCatalogModule: _N,
    mountPraxisModelConnectionsModule: RN,
    mountPraxisModelPricingModule: EN,
    mountPraxisModelRoutesModule: wN
  }
});
export {
  _N as mountPraxisModelCatalogModule,
  RN as mountPraxisModelConnectionsModule,
  EN as mountPraxisModelPricingModule,
  wN as mountPraxisModelRoutesModule
};
