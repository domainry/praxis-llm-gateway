var $y = (n) => {
  throw TypeError(n);
};
var Vy = (n, l, r) => l.has(n) || $y("Cannot " + r);
var Ct = (n, l, r) => (Vy(n, l, "read from private field"), r ? r.call(n) : l.get(n)), By = (n, l, r) => l.has(n) ? $y("Cannot add the same private member more than once") : l instanceof WeakSet ? l.add(n) : l.set(n, r), yd = (n, l, r, a) => (Vy(n, l, "write to private field"), a ? a.call(n, r) : l.set(n, r), r);
function ER(n, l) {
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
function K0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Sd = { exports: {} }, Kr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Iy;
function wR() {
  if (Iy) return Kr;
  Iy = 1;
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
  return Kr.Fragment = l, Kr.jsx = r, Kr.jsxs = r, Kr;
}
var qy;
function TR() {
  return qy || (qy = 1, Sd.exports = wR()), Sd.exports;
}
var C = TR(), xd = { exports: {} }, Zr = {}, bd = { exports: {} }, Cd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gy;
function OR() {
  return Gy || (Gy = 1, (function(n) {
    function l(q, K) {
      var X = q.length;
      q.push(K);
      e: for (; 0 < X; ) {
        var ae = X - 1 >>> 1, te = q[ae];
        if (0 < u(te, K))
          q[ae] = K, q[X] = te, X = ae;
        else break e;
      }
    }
    function r(q) {
      return q.length === 0 ? null : q[0];
    }
    function a(q) {
      if (q.length === 0) return null;
      var K = q[0], X = q.pop();
      if (X !== K) {
        q[0] = X;
        e: for (var ae = 0, te = q.length, Se = te >>> 1; ae < Se; ) {
          var Pe = 2 * (ae + 1) - 1, Fe = q[Pe], A = Pe + 1, k = q[A];
          if (0 > u(Fe, X))
            A < te && 0 > u(k, Fe) ? (q[ae] = k, q[A] = X, ae = A) : (q[ae] = Fe, q[Pe] = X, ae = Pe);
          else if (A < te && 0 > u(k, X))
            q[ae] = k, q[A] = X, ae = A;
          else break e;
        }
      }
      return K;
    }
    function u(q, K) {
      var X = q.sortIndex - K.sortIndex;
      return X !== 0 ? X : q.id - K.id;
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
    var m = [], y = [], x = 1, v = null, S = 3, _ = !1, E = !1, R = !1, w = !1, T = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, H = typeof setImmediate < "u" ? setImmediate : null;
    function j(q) {
      for (var K = r(y); K !== null; ) {
        if (K.callback === null) a(y);
        else if (K.startTime <= q)
          a(y), K.sortIndex = K.expirationTime, l(m, K);
        else break;
        K = r(y);
      }
    }
    function N(q) {
      if (R = !1, j(q), !E)
        if (r(m) !== null)
          E = !0, L || (L = !0, ie());
        else {
          var K = r(y);
          K !== null && pe(N, K.startTime - q);
        }
    }
    var L = !1, U = -1, G = 5, Z = -1;
    function J() {
      return w ? !0 : !(n.unstable_now() - Z < G);
    }
    function re() {
      if (w = !1, L) {
        var q = n.unstable_now();
        Z = q;
        var K = !0;
        try {
          e: {
            E = !1, R && (R = !1, B(U), U = -1), _ = !0;
            var X = S;
            try {
              t: {
                for (j(q), v = r(m); v !== null && !(v.expirationTime > q && J()); ) {
                  var ae = v.callback;
                  if (typeof ae == "function") {
                    v.callback = null, S = v.priorityLevel;
                    var te = ae(
                      v.expirationTime <= q
                    );
                    if (q = n.unstable_now(), typeof te == "function") {
                      v.callback = te, j(q), K = !0;
                      break t;
                    }
                    v === r(m) && a(m), j(q);
                  } else a(m);
                  v = r(m);
                }
                if (v !== null) K = !0;
                else {
                  var Se = r(y);
                  Se !== null && pe(
                    N,
                    Se.startTime - q
                  ), K = !1;
                }
              }
              break e;
            } finally {
              v = null, S = X, _ = !1;
            }
            K = void 0;
          }
        } finally {
          K ? ie() : L = !1;
        }
      }
    }
    var ie;
    if (typeof H == "function")
      ie = function() {
        H(re);
      };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), de = se.port2;
      se.port1.onmessage = re, ie = function() {
        de.postMessage(null);
      };
    } else
      ie = function() {
        T(re, 0);
      };
    function pe(q, K) {
      U = T(function() {
        q(n.unstable_now());
      }, K);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, n.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < q ? Math.floor(1e3 / q) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(q) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = S;
      }
      var X = S;
      S = K;
      try {
        return q();
      } finally {
        S = X;
      }
    }, n.unstable_requestPaint = function() {
      w = !0;
    }, n.unstable_runWithPriority = function(q, K) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var X = S;
      S = q;
      try {
        return K();
      } finally {
        S = X;
      }
    }, n.unstable_scheduleCallback = function(q, K, X) {
      var ae = n.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? ae + X : ae) : X = ae, q) {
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
      return te = X + te, q = {
        id: x++,
        callback: K,
        priorityLevel: q,
        startTime: X,
        expirationTime: te,
        sortIndex: -1
      }, X > ae ? (q.sortIndex = X, l(y, q), r(m) === null && q === r(y) && (R ? (B(U), U = -1) : R = !0, pe(N, X - ae))) : (q.sortIndex = te, l(m, q), E || _ || (E = !0, L || (L = !0, ie()))), q;
    }, n.unstable_shouldYield = J, n.unstable_wrapCallback = function(q) {
      var K = S;
      return function() {
        var X = S;
        S = K;
        try {
          return q.apply(this, arguments);
        } finally {
          S = X;
        }
      };
    };
  })(Cd)), Cd;
}
var Fy;
function DR() {
  return Fy || (Fy = 1, bd.exports = OR()), bd.exports;
}
var _d = { exports: {} }, he = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yy;
function AR() {
  if (Yy) return he;
  Yy = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function E(A) {
    return A === null || typeof A != "object" ? null : (A = _ && A[_] || A["@@iterator"], typeof A == "function" ? A : null);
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
  }, w = Object.assign, T = {};
  function B(A, k, ne) {
    this.props = A, this.context = k, this.refs = T, this.updater = ne || R;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(A, k) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, k, "setState");
  }, B.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function H() {
  }
  H.prototype = B.prototype;
  function j(A, k, ne) {
    this.props = A, this.context = k, this.refs = T, this.updater = ne || R;
  }
  var N = j.prototype = new H();
  N.constructor = j, w(N, B.prototype), N.isPureReactComponent = !0;
  var L = Array.isArray;
  function U() {
  }
  var G = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function J(A, k, ne) {
    var le = ne.ref;
    return {
      $$typeof: n,
      type: A,
      key: k,
      ref: le !== void 0 ? le : null,
      props: ne
    };
  }
  function re(A, k) {
    return J(A.type, k, A.props);
  }
  function ie(A) {
    return typeof A == "object" && A !== null && A.$$typeof === n;
  }
  function se(A) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(ne) {
      return k[ne];
    });
  }
  var de = /\/+/g;
  function pe(A, k) {
    return typeof A == "object" && A !== null && A.key != null ? se("" + A.key) : k.toString(36);
  }
  function q(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(U, U) : (A.status = "pending", A.then(
          function(k) {
            A.status === "pending" && (A.status = "fulfilled", A.value = k);
          },
          function(k) {
            A.status === "pending" && (A.status = "rejected", A.reason = k);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function K(A, k, ne, le, xe) {
    var be = typeof A;
    (be === "undefined" || be === "boolean") && (A = null);
    var ee = !1;
    if (A === null) ee = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          ee = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case n:
            case l:
              ee = !0;
              break;
            case x:
              return ee = A._init, K(
                ee(A._payload),
                k,
                ne,
                le,
                xe
              );
          }
      }
    if (ee)
      return xe = xe(A), ee = le === "" ? "." + pe(A, 0) : le, L(xe) ? (ne = "", ee != null && (ne = ee.replace(de, "$&/") + "/"), K(xe, k, ne, "", function(ye) {
        return ye;
      })) : xe != null && (ie(xe) && (xe = re(
        xe,
        ne + (xe.key == null || A && A.key === xe.key ? "" : ("" + xe.key).replace(
          de,
          "$&/"
        ) + "/") + ee
      )), k.push(xe)), 1;
    ee = 0;
    var Q = le === "" ? "." : le + ":";
    if (L(A))
      for (var oe = 0; oe < A.length; oe++)
        le = A[oe], be = Q + pe(le, oe), ee += K(
          le,
          k,
          ne,
          be,
          xe
        );
    else if (oe = E(A), typeof oe == "function")
      for (A = oe.call(A), oe = 0; !(le = A.next()).done; )
        le = le.value, be = Q + pe(le, oe++), ee += K(
          le,
          k,
          ne,
          be,
          xe
        );
    else if (be === "object") {
      if (typeof A.then == "function")
        return K(
          q(A),
          k,
          ne,
          le,
          xe
        );
      throw k = String(A), Error(
        "Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ee;
  }
  function X(A, k, ne) {
    if (A == null) return A;
    var le = [], xe = 0;
    return K(A, le, "", "", function(be) {
      return k.call(ne, be, xe++);
    }), le;
  }
  function ae(A) {
    if (A._status === -1) {
      var k = A._result, ne = k();
      ne.then(
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = le, ne.status === void 0 && (ne.status = "fulfilled", ne.value = le));
        },
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = le, ne.status === void 0 && (ne.status = "rejected", ne.reason = le));
        }
      ), A._status === -1 && (A._status = 0, A._result = ne);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var te = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var k = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(k)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function Se(A) {
    var k = G.T, ne = {};
    ne.types = k !== null ? k.types : null, G.T = ne;
    try {
      var le = A(), xe = G.S;
      xe !== null && xe(ne, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(U, te);
    } catch (be) {
      te(be);
    } finally {
      k !== null && ne.types !== null && (k.types = ne.types), G.T = k;
    }
  }
  function Pe(A) {
    var k = G.T;
    if (k !== null) {
      var ne = k.types;
      ne === null ? k.types = [A] : ne.indexOf(A) === -1 && ne.push(A);
    } else Se(Pe.bind(null, A));
  }
  var Fe = {
    map: X,
    forEach: function(A, k, ne) {
      X(
        A,
        function() {
          k.apply(this, arguments);
        },
        ne
      );
    },
    count: function(A) {
      var k = 0;
      return X(A, function() {
        k++;
      }), k;
    },
    toArray: function(A) {
      return X(A, function(k) {
        return k;
      }) || [];
    },
    only: function(A) {
      if (!ie(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return he.Activity = v, he.Children = Fe, he.Component = B, he.Fragment = r, he.Profiler = u, he.PureComponent = j, he.StrictMode = a, he.Suspense = m, he.ViewTransition = S, he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, he.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return G.H.useMemoCache(A);
    }
  }, he.addTransitionType = Pe, he.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, he.cacheSignal = function() {
    return null;
  }, he.cloneElement = function(A, k, ne) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var le = w({}, A.props), xe = A.key;
    if (k != null)
      for (be in k.key !== void 0 && (xe = "" + k.key), k)
        !Z.call(k, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && k.ref === void 0 || (le[be] = k[be]);
    var be = arguments.length - 2;
    if (be === 1) le.children = ne;
    else if (1 < be) {
      for (var ee = Array(be), Q = 0; Q < be; Q++)
        ee[Q] = arguments[Q + 2];
      le.children = ee;
    }
    return J(A.type, xe, le);
  }, he.createContext = function(A) {
    return A = {
      $$typeof: d,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: f,
      _context: A
    }, A;
  }, he.createElement = function(A, k, ne) {
    var le, xe = {}, be = null;
    if (k != null)
      for (le in k.key !== void 0 && (be = "" + k.key), k)
        Z.call(k, le) && le !== "key" && le !== "__self" && le !== "__source" && (xe[le] = k[le]);
    var ee = arguments.length - 2;
    if (ee === 1) xe.children = ne;
    else if (1 < ee) {
      for (var Q = Array(ee), oe = 0; oe < ee; oe++)
        Q[oe] = arguments[oe + 2];
      xe.children = Q;
    }
    if (A && A.defaultProps)
      for (le in ee = A.defaultProps, ee)
        xe[le] === void 0 && (xe[le] = ee[le]);
    return J(A, be, xe);
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(A) {
    return { $$typeof: p, render: A };
  }, he.isValidElement = ie, he.lazy = function(A) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: A },
      _init: ae
    };
  }, he.memo = function(A, k) {
    return {
      $$typeof: y,
      type: A,
      compare: k === void 0 ? null : k
    };
  }, he.startTransition = Se, he.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, he.use = function(A) {
    return G.H.use(A);
  }, he.useActionState = function(A, k, ne) {
    return G.H.useActionState(A, k, ne);
  }, he.useCallback = function(A, k) {
    return G.H.useCallback(A, k);
  }, he.useContext = function(A) {
    return G.H.useContext(A);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(A, k) {
    return G.H.useDeferredValue(A, k);
  }, he.useEffect = function(A, k) {
    return G.H.useEffect(A, k);
  }, he.useEffectEvent = function(A) {
    return G.H.useEffectEvent(A);
  }, he.useId = function() {
    return G.H.useId();
  }, he.useImperativeHandle = function(A, k, ne) {
    return G.H.useImperativeHandle(A, k, ne);
  }, he.useInsertionEffect = function(A, k) {
    return G.H.useInsertionEffect(A, k);
  }, he.useLayoutEffect = function(A, k) {
    return G.H.useLayoutEffect(A, k);
  }, he.useMemo = function(A, k) {
    return G.H.useMemo(A, k);
  }, he.useOptimistic = function(A, k) {
    return G.H.useOptimistic(A, k);
  }, he.useReducer = function(A, k, ne) {
    return G.H.useReducer(A, k, ne);
  }, he.useRef = function(A) {
    return G.H.useRef(A);
  }, he.useState = function(A) {
    return G.H.useState(A);
  }, he.useSyncExternalStore = function(A, k, ne) {
    return G.H.useSyncExternalStore(
      A,
      k,
      ne
    );
  }, he.useTransition = function() {
    return G.H.useTransition();
  }, he.version = "19.3.1", he;
}
var ky;
function Op() {
  return ky || (ky = 1, _d.exports = AR()), _d.exports;
}
var Rd = { exports: {} }, _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xy;
function MR() {
  if (Xy) return _t;
  Xy = 1;
  var n = Op();
  function l(x) {
    var v = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        v += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + x + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function p(x, v, S) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: x,
      containerInfo: v,
      implementation: S
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, v) {
    if (x === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, _t.browser = function(x) {
    return { $$typeof: f, _reason: x };
  }, _t.createPortal = function(x, v) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(l(299));
    return p(x, v, null, S);
  }, _t.flushSync = function(x) {
    var v = m.T, S = a.p;
    try {
      if (m.T = null, a.p = 2, x) return x();
    } finally {
      m.T = v, a.p = S, a.d.f();
    }
  }, _t.preconnect = function(x, v) {
    typeof x == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, a.d.C(x, v));
  }, _t.prefetchDNS = function(x) {
    typeof x == "string" && a.d.D(x);
  }, _t.preinit = function(x, v) {
    if (typeof x == "string" && v && typeof v.as == "string") {
      var S = v.as, _ = y(S, v.crossOrigin), E = typeof v.integrity == "string" ? v.integrity : void 0, R = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      S === "style" ? a.d.S(
        x,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: _,
          integrity: E,
          fetchPriority: R
        }
      ) : S === "script" && a.d.X(x, {
        crossOrigin: _,
        integrity: E,
        fetchPriority: R,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, _t.preinitModule = function(x, v) {
    if (typeof x == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var S = y(
            v.as,
            v.crossOrigin
          );
          a.d.M(x, {
            crossOrigin: S,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && a.d.M(x);
  }, _t.preload = function(x, v) {
    if (typeof x == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var S = v.as, _ = y(S, v.crossOrigin);
      a.d.L(x, S, {
        crossOrigin: _,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, _t.preloadModule = function(x, v) {
    if (typeof x == "string")
      if (v) {
        var S = y(v.as, v.crossOrigin);
        a.d.m(x, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: S,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else a.d.m(x);
  }, _t.requestFormReset = function(x) {
    a.d.r(x);
  }, _t.unstable_batchedUpdates = function(x, v) {
    return x(v);
  }, _t.useFormState = function(x, v, S) {
    return m.H.useFormState(x, v, S);
  }, _t.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, _t.version = "19.3.1", _t;
}
var Ky;
function Z0() {
  if (Ky) return Rd.exports;
  Ky = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), Rd.exports = MR(), Rd.exports;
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
var Zy;
function NR() {
  if (Zy) return Zr;
  Zy = 1;
  var n = DR(), l = Op(), r = Z0();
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
        for (var g = !1, b = c.child; b; ) {
          if (b === i) {
            g = !0, i = c, o = s;
            break;
          }
          if (b === o) {
            g = !0, o = c, i = s;
            break;
          }
          b = b.sibling;
        }
        if (!g) {
          for (b = s.child; b; ) {
            if (b === i) {
              g = !0, i = s, o = c;
              break;
            }
            if (b === o) {
              g = !0, o = s, i = c;
              break;
            }
            b = b.sibling;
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
  function v(e, t, i, o, c, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, o, c, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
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
  function w(e) {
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
  var T = null, B = null;
  function H(e, t, i) {
    return e === i ? !0 : e === t ? (T = e, !0) : !1;
  }
  function j(e, t, i) {
    return e === i ? (B = e, !1) : e === t ? (B !== null && (T = e), !0) : !1;
  }
  function N(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function L(e, t, i) {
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
  var U = Object.assign, G = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), J = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), pe = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), Se = Symbol.for("react.activity"), Pe = Symbol.for("react.legacy_hidden"), Fe = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), k = Symbol.for("react.recoverable"), ne = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case se:
        return "Profiler";
      case ie:
        return "StrictMode";
      case K:
        return "Suspense";
      case X:
        return "SuspenseList";
      case Se:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case J:
          return "Portal";
        case pe:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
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
  var ee = Array.isArray, Q = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ee = [], Oe = -1;
  function ft(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > Oe || (e.current = Ee[Oe], Ee[Oe] = null, Oe--);
  }
  function Ne(e, t) {
    Oe++, Ee[Oe] = e.current, e.current = t;
  }
  var tn = ft(null), hl = ft(null), On = ft(null), ii = ft(null);
  function ua(e, t) {
    switch (Ne(On, t), Ne(hl, e), Ne(tn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Xh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Xh(t), e = Kh(t, e);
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
    Ye(tn), Ne(tn, e);
  }
  function Ql() {
    Ye(tn), Ye(hl), Ye(On);
  }
  function Uc(e) {
    var t = e.memoizedState;
    t !== null && ($o._currentValue = t.memoizedState, Ne(ii, e)), t = tn.current;
    var i = Kh(t, e.type);
    t !== i && (Ne(hl, e), Ne(tn, i));
  }
  function ca(e) {
    hl.current === e && (Ye(tn), Ye(hl)), ii.current === e && (Ye(ii), $o._currentValue = ye);
  }
  var Lc, mg;
  function ji(e) {
    if (Lc === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        Lc = t && t[1] || "", mg = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Lc + e + mg;
  }
  var $c = !1;
  function Vc(e, t) {
    if (!e || $c) return "";
    $c = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (W) {
                  var M = W;
                }
                Reflect.construct(e, [], Y);
              } else {
                try {
                  Y.call();
                } catch (W) {
                  M = W;
                }
                Y = !1;
                try {
                  var V = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new e();
                } finally {
                  Y && (V !== void 0 ? Object.defineProperty(e.prototype, "props", V) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                M = W;
              }
              (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (W) {
            if (W && M && typeof W.stack == "string")
              return [W.stack, M.stack];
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
      var s = o.DetermineComponentFrameRoot(), g = s[0], b = s[1];
      if (g && b) {
        var O = g.split(`
`), P = b.split(`
`);
        for (c = o = 0; o < O.length && !O[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; c < P.length && !P[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (o === O.length || c === P.length)
          for (o = O.length - 1, c = P.length - 1; 1 <= o && 0 <= c && O[o] !== P[c]; )
            c--;
        for (; 1 <= o && 0 <= c; o--, c--)
          if (O[o] !== P[c]) {
            if (o !== 1 || c !== 1)
              do
                if (o--, c--, 0 > c || O[o] !== P[c]) {
                  var I = `
` + O[o].replace(" at new ", " at ");
                  return e.displayName && I.includes("<anonymous>") && (I = I.replace("<anonymous>", e.displayName)), I;
                }
              while (1 <= o && 0 <= c);
            break;
          }
      }
    } finally {
      $c = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? ji(i) : "";
  }
  function DC(e, t) {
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
        return Vc(e.type, !1);
      case 11:
        return Vc(e.type.render, !1);
      case 1:
        return Vc(e.type, !0);
      case 31:
        return ji("Activity");
      case 30:
        return ji("ViewTransition");
      default:
        return "";
    }
  }
  function vg(e) {
    try {
      var t = "", i = null;
      do
        t += DC(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Bc = Object.prototype.hasOwnProperty, Ic = n.unstable_scheduleCallback, qc = n.unstable_cancelCallback, AC = n.unstable_shouldYield, MC = n.unstable_requestPaint, It = n.unstable_now, NC = n.unstable_getCurrentPriorityLevel, hg = n.unstable_ImmediatePriority, yg = n.unstable_UserBlockingPriority, sa = n.unstable_NormalPriority, zC = n.unstable_LowPriority, Sg = n.unstable_IdlePriority, jC = n.log, PC = n.unstable_setDisableYieldValue, nr = null, qt = null;
  function Pi(e) {
    if (typeof jC == "function" && PC(e), qt && typeof qt.setStrictMode == "function")
      try {
        qt.setStrictMode(nr, e);
      } catch {
      }
  }
  var Gt = Math.clz32 ? Math.clz32 : LC, HC = Math.log, UC = Math.LN2;
  function LC(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (HC(e) / UC | 0) | 0;
  }
  var fa = 256, da = 262144, pa = 4194304;
  function yl(e) {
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
  function ga(e, t, i) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var c = 0, s = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var b = o & 134217727;
    return b !== 0 ? (o = b & ~s, o !== 0 ? c = yl(o) : (g &= b, g !== 0 ? c = yl(g) : i || (i = b & ~e, i !== 0 && (c = yl(i))))) : (b = o & ~s, b !== 0 ? c = yl(b) : g !== 0 ? c = yl(g) : i || (i = o & ~e, i !== 0 && (c = yl(i)))), c === 0 ? 0 : t !== 0 && t !== c && (t & s) === 0 && (s = c & -c, i = t & -t, s >= i || s === 32 && (i & 4194048) !== 0) ? t : c;
  }
  function ir(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function xg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var o = 31 - Gt(i), c = 1 << o;
        t |= e[o], i &= ~c;
      }
    return t;
  }
  function $C(e, t) {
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
  function bg() {
    var e = pa;
    return pa <<= 1, (pa & 62914560) === 0 && (pa = 4194304), e;
  }
  function Gc(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function lr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function VC(e, t, i, o, c, s) {
    var g = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var b = e.entanglements, O = e.expirationTimes, P = e.hiddenUpdates;
    for (i = g & ~i; 0 < i; ) {
      var I = 31 - Gt(i), Y = 1 << I;
      b[I] = 0, O[I] = -1;
      var M = P[I];
      if (M !== null)
        for (P[I] = null, I = 0; I < M.length; I++) {
          var V = M[I];
          V !== null && (V.lane &= -536870913);
        }
      i &= ~Y;
    }
    o !== 0 && Cg(e, o, 0), s !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(g & ~t));
  }
  function Cg(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - Gt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | i & 261930;
  }
  function _g(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var o = 31 - Gt(i), c = 1 << o;
      c & t | e[o] & t && (e[o] |= t), i &= ~c;
    }
  }
  function Rg(e, t) {
    var i = t & -t;
    return i = (i & 42) !== 0 ? 1 : Fc(i), (i & (e.suspendedLanes | t)) !== 0 ? 0 : i;
  }
  function Fc(e) {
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
  function Yc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Eg() {
    var e = oe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ny(e.type));
  }
  function wg(e, t) {
    var i = oe.p;
    try {
      return oe.p = e, t();
    } finally {
      oe.p = i;
    }
  }
  var li = Math.random().toString(36).slice(2), vt = "__reactFiber$" + li, Nt = "__reactProps$" + li, Jl = "__reactContainer$" + li, Tg = "__reactEvents$" + li, BC = "__reactListeners$" + li, IC = "__reactHandles$" + li, Og = "__reactResources$" + li, or = "__reactMarker$" + li, ma = "__reactLoad$" + li;
  function va(e) {
    delete e[vt], delete e[Nt], delete e[BC], delete e[IC];
  }
  function Sl(e) {
    var t;
    if (t = e[vt]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[Jl] || i[vt]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = dy(e); e !== null; ) {
            if (i = e[vt]) return i;
            e = dy(e);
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
  function rr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(a(33));
  }
  function eo(e) {
    var t = e[Og];
    return t || (t = e[Og] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[or] = !0;
  }
  function Dg(e) {
    e[ma] = void 0;
  }
  var Ag = /* @__PURE__ */ new Set(), Mg = {};
  function xl(e, t) {
    to(e, t), to(e + "Capture", t);
  }
  function to(e, t) {
    for (Mg[e] = t, e = 0; e < t.length; e++)
      Ag.add(t[e]);
  }
  var qC = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ng = {}, zg = {};
  function GC(e) {
    return Bc.call(zg, e) ? !0 : Bc.call(Ng, e) ? !1 : qC.test(e) ? zg[e] = !0 : (Ng[e] = !0, !1);
  }
  var ze = !1;
  function jg() {
    var e = ze;
    return ze = !1, e;
  }
  function ha(e, t, i) {
    if (GC(t))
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
  function ya(e, t, i) {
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
  function Pg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function FC(e, t, i) {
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
  function kc(e) {
    if (!e._valueTracker) {
      var t = Pg(e) ? "checked" : "value";
      e._valueTracker = FC(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Hg(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), o = "";
    return e && (o = Pg(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== i ? (t.setValue(e), !0) : !1;
  }
  var YC = /[\n"\\]/g;
  function nn(e) {
    return e.replace(
      YC,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Xc(e, t, i, o, c, s, g, b) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? Kc(e, Ft(e.value)) : Kc(e, Ft(t)) : i != null ? Kc(e, Ft(i)) : o != null && e.removeAttribute("value"), c == null && s != null && (e.defaultChecked = !!s), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + Ft(b) : e.removeAttribute("name");
  }
  function Ug(e, t, i, o, c, s, g, b) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || i != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        kc(e);
        return;
      }
      i = i != null ? "" + Ft(i) : "", t = t != null ? "" + Ft(t) : i, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? c, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = b ? e.checked : !!o, e.defaultChecked = !!o, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), kc(e);
  }
  function Kc(e, t) {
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
      for (i = "" + Ft(i), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === i) {
          e[c].selected = !0, o && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Lg(e, t, i) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + Ft(i) : "";
  }
  function $g(e, t, i, o) {
    if (t == null) {
      if (o != null) {
        if (i != null) throw Error(a(92));
        if (ee(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        i = o;
      }
      i == null && (i = ""), t = i;
    }
    i = Ft(t), e.defaultValue = i, o = e.textContent, o === i && o !== "" && o !== null && (e.value = o), kc(e);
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
  var kC = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Vg(e, t, i) {
    var o = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, i) : typeof i != "number" || i === 0 || kC.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function Bg(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, i != null) {
      for (var o in i)
        !i.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", ze = !0);
      for (var c in t)
        o = t[c], t.hasOwnProperty(c) && i[c] !== o && (Vg(e, c, o), ze = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Vg(e, s, t[s]);
  }
  function Zc(e) {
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
  var XC = /* @__PURE__ */ new Map([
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
  ]), KC = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sa(e) {
    return KC.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Dn() {
  }
  var Qc = null;
  function Jc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var lo = null, oo = null;
  function Ig(e) {
    var t = Wl(e);
    if (t && (e = t.stateNode)) {
      var i = e[Nt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Xc(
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
                var c = o[Nt] || null;
                if (!c) throw Error(a(90));
                Xc(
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
              o = i[t], o.form === e.form && Hg(o);
          }
          break e;
        case "textarea":
          Lg(e, i.value, i.defaultValue);
          break e;
        case "select":
          t = i.value, t != null && no(e, !!i.multiple, t, !1);
      }
    }
  }
  var Wc = !1;
  function qg(e, t, i) {
    if (Wc) return e(t, i);
    Wc = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (Wc = !1, (lo !== null || oo !== null) && (Su(), lo && (t = lo, e = oo, oo = lo = null, Ig(t), e)))
        for (t = 0; t < e.length; t++) Ig(e[t]);
    }
  }
  function ar(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var o = i[Nt] || null;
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
  var ri = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), es = !1;
  if (ri)
    try {
      var ur = {};
      Object.defineProperty(ur, "passive", {
        get: function() {
          es = !0;
        }
      }), window.addEventListener("test", ur, ur), window.removeEventListener("test", ur, ur);
    } catch {
      es = !1;
    }
  var Hi = null, ts = null, xa = null;
  function Gg() {
    if (xa) return xa;
    var e, t = ts, i = t.length, o, c = "value" in Hi ? Hi.value : Hi.textContent, s = c.length;
    for (e = 0; e < i && t[e] === c[e]; e++) ;
    var g = i - e;
    for (o = 1; o <= g && t[i - o] === c[s - o]; o++) ;
    return xa = c.slice(e, 1 < o ? 1 - o : void 0);
  }
  function ba(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ca() {
    return !0;
  }
  function Fg() {
    return !1;
  }
  function Tt(e) {
    function t(i, o, c, s, g) {
      this._reactName = i, this._targetInst = c, this.type = o, this.nativeEvent = s, this.target = g, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (i = e[b], this[b] = i ? i(s) : s[b]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ca : Fg, this.isPropagationStopped = Fg, this;
    }
    return U(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Ca);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Ca);
      },
      persist: function() {
      },
      isPersistent: Ca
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
  }, _a = Tt(Ui), cr = U({}, Ui, { view: 0, detail: 0 }), ZC = Tt(cr), ns, is, sr, Ra = U({}, cr, {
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
    getModifierState: os,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== sr && (sr && e.type === "mousemove" ? (ns = e.screenX - sr.screenX, is = e.screenY - sr.screenY) : is = ns = 0, sr = e), ns);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : is;
    }
  }), Yg = Tt(Ra), QC = U({}, Ra, { dataTransfer: 0 }), JC = Tt(QC), WC = U({}, cr, { relatedTarget: 0 }), ls = Tt(WC), e1 = U({}, Ui, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), t1 = Tt(e1), n1 = U({}, Ui, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), i1 = Tt(n1), l1 = U({}, Ui, { data: 0 }), kg = Tt(l1), o1 = {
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
  }, r1 = {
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
  }, a1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function u1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = a1[e]) ? !!t[e] : !1;
  }
  function os() {
    return u1;
  }
  var c1 = U({}, cr, {
    key: function(e) {
      if (e.key) {
        var t = o1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ba(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? r1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: os,
    charCode: function(e) {
      return e.type === "keypress" ? ba(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ba(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), s1 = Tt(c1), f1 = U({}, Ra, {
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
  }), Xg = Tt(f1), d1 = U({}, Ui, { submitter: 0 }), p1 = Tt(d1), g1 = U({}, cr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: os
  }), m1 = Tt(g1), v1 = U({}, Ui, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), h1 = Tt(v1), y1 = U({}, Ra, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), S1 = Tt(y1), x1 = U({}, Ui, {
    newState: 0,
    oldState: 0,
    source: 0
  }), b1 = Tt(x1), C1 = [9, 13, 27, 32], rs = ri && "CompositionEvent" in window, fr = null;
  ri && "documentMode" in document && (fr = document.documentMode);
  var _1 = ri && "TextEvent" in window && !fr, Kg = ri && (!rs || fr && 8 < fr && 11 >= fr), Zg = " ", Qg = !1;
  function Jg(e, t) {
    switch (e) {
      case "keyup":
        return C1.indexOf(t.keyCode) !== -1;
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
  function Wg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ro = !1;
  function R1(e, t) {
    switch (e) {
      case "compositionend":
        return Wg(t);
      case "keypress":
        return t.which !== 32 ? null : (Qg = !0, Zg);
      case "textInput":
        return e = t.data, e === Zg && Qg ? null : e;
      default:
        return null;
    }
  }
  function E1(e, t) {
    if (ro)
      return e === "compositionend" || !rs && Jg(e, t) ? (e = Gg(), xa = ts = Hi = null, ro = !1, e) : null;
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
        return Kg && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var w1 = {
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
  function em(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!w1[e.type] : t === "textarea";
  }
  function tm(e, t, i, o) {
    lo ? oo ? oo.push(o) : oo = [o] : lo = o, t = Eu(t, "onChange"), 0 < t.length && (i = new _a(
      "onChange",
      "change",
      null,
      i,
      o
    ), e.push({ event: i, listeners: t }));
  }
  var dr = null, pr = null;
  function T1(e) {
    Ih(e, 0);
  }
  function Ea(e) {
    var t = rr(e);
    if (Hg(t)) return e;
  }
  function nm(e, t) {
    if (e === "change") return t;
  }
  var im = !1;
  if (ri) {
    var as;
    if (ri) {
      var us = "oninput" in document;
      if (!us) {
        var lm = document.createElement("div");
        lm.setAttribute("oninput", "return;"), us = typeof lm.oninput == "function";
      }
      as = us;
    } else as = !1;
    im = as && (!document.documentMode || 9 < document.documentMode);
  }
  function om() {
    dr && (dr.detachEvent("onpropertychange", rm), pr = dr = null);
  }
  function rm(e) {
    if (e.propertyName === "value" && Ea(pr)) {
      var t = [];
      tm(
        t,
        pr,
        e,
        Jc(e)
      ), qg(T1, t);
    }
  }
  function O1(e, t, i) {
    e === "focusin" ? (om(), dr = t, pr = i, dr.attachEvent("onpropertychange", rm)) : e === "focusout" && om();
  }
  function D1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ea(pr);
  }
  function A1(e, t) {
    if (e === "click") return Ea(t);
  }
  function M1(e, t) {
    if (e === "input" || e === "change")
      return Ea(t);
  }
  function N1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : N1;
  function gr(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), o = Object.keys(t);
    if (i.length !== o.length) return !1;
    for (o = 0; o < i.length; o++) {
      var c = i[o];
      if (!Bc.call(t, c) || !Yt(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function cs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function am(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function um(e, t) {
    var i = am(e);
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
      i = am(i);
    }
  }
  function cm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? cm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function sm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = cs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = cs(e.document);
    }
    return t;
  }
  function ss(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var z1 = ri && "documentMode" in document && 11 >= document.documentMode, ao = null, fs = null, mr = null, ds = !1;
  function fm(e, t, i) {
    var o = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    ds || ao == null || ao !== cs(o) || (o = ao, "selectionStart" in o && ss(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), mr && gr(mr, o) || (mr = o, o = Eu(fs, "onSelect"), 0 < o.length && (t = new _a(
      "onSelect",
      "select",
      null,
      t,
      i
    ), e.push({ event: t, listeners: o }), t.target = ao)));
  }
  function bl(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var uo = {
    animationend: bl("Animation", "AnimationEnd"),
    animationiteration: bl("Animation", "AnimationIteration"),
    animationstart: bl("Animation", "AnimationStart"),
    transitionrun: bl("Transition", "TransitionRun"),
    transitionstart: bl("Transition", "TransitionStart"),
    transitioncancel: bl("Transition", "TransitionCancel"),
    transitionend: bl("Transition", "TransitionEnd")
  }, ps = {}, dm = {};
  ri && (dm = document.createElement("div").style, "AnimationEvent" in window || (delete uo.animationend.animation, delete uo.animationiteration.animation, delete uo.animationstart.animation), "TransitionEvent" in window || delete uo.transitionend.transition);
  function Cl(e) {
    if (ps[e]) return ps[e];
    if (!uo[e]) return e;
    var t = uo[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in dm)
        return ps[e] = t[i];
    return e;
  }
  var pm = Cl("animationend"), gm = Cl("animationiteration"), mm = Cl("animationstart"), j1 = Cl("transitionrun"), P1 = Cl("transitionstart"), H1 = Cl("transitioncancel"), vm = Cl("transitionend"), hm = /* @__PURE__ */ new Map(), gs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gs.push("scrollEnd");
  function Sn(e, t) {
    hm.set(e, t), xl(t, [e]);
  }
  var U1 = 0;
  function ai(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = _n.identifierPrefix;
    var i = U1++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function ym(e) {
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
    return e = ym(e), t = ym(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var wa = typeof reportError == "function" ? reportError : function(e) {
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
  }, ln = [], co = 0, ms = 0;
  function Ta() {
    for (var e = co, t = ms = co = 0; t < e; ) {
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
      s !== 0 && Sm(i, c, s);
    }
  }
  function Oa(e, t, i, o) {
    ln[co++] = e, ln[co++] = t, ln[co++] = i, ln[co++] = o, ms |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function vs(e, t, i, o) {
    return Oa(e, t, i, o), Da(e);
  }
  function _l(e, t) {
    return Oa(e, null, null, t), Da(e);
  }
  function Sm(e, t, i) {
    e.lanes |= i;
    var o = e.alternate;
    o !== null && (o.lanes |= i);
    for (var c = !1, s = e.return; s !== null; )
      s.childLanes |= i, o = s.alternate, o !== null && (o.childLanes |= i), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (c = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, c && t !== null && (c = 31 - Gt(i), e = s.hiddenUpdates, o = e[c], o === null ? e[c] = [t] : o.push(t), t.lane = i | 536870912), s) : null;
  }
  function Da(e) {
    if (50 < Ur)
      throw Ur = 0, yu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var so = {};
  function L1(e, t, i, o) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, i, o) {
    return new L1(e, t, i, o);
  }
  function hs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ci(e, t) {
    var i = e.alternate;
    return i === null ? (i = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function xm(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Aa(e, t, i, o, c, s) {
    var g = 0;
    if (o = e, typeof o == "function") hs(o) && (g = 1);
    else if (typeof o == "string")
      g = dR(
        e,
        i,
        tn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case Se:
          return e = zt(31, i, t, c), e.elementType = Se, e.lanes = s, e;
        case re:
          return Rl(i.children, c, s, t);
        case ie:
          g = 8, c |= 24;
          break;
        case se:
          return e = zt(12, i, t, c | 2), e.elementType = se, e.lanes = s, e;
        case K:
          return e = zt(13, i, t, c), e.elementType = K, e.lanes = s, e;
        case X:
          return e = zt(19, i, t, c), e.elementType = X, e.lanes = s, e;
        case Pe:
        case A:
          return e = c | 32, e = zt(30, i, t, e), e.elementType = A, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case pe:
                g = 10;
                break e;
              case de:
                g = 9;
                break e;
              case q:
                g = 11;
                break e;
              case ae:
                g = 14;
                break e;
              case te:
                g = 16, o = null;
                break e;
            }
          g = 29, i = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = zt(g, i, t, c), t.elementType = e, t.type = o, t.lanes = s, t;
  }
  function Rl(e, t, i, o) {
    return e = zt(7, e, o, t), e.lanes = i, e;
  }
  function ys(e, t, i) {
    return e = zt(6, e, null, t), e.lanes = i, e;
  }
  function bm(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ss(e, t, i) {
    return t = zt(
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
  var Cm = /* @__PURE__ */ new WeakMap();
  function on(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = Cm.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: vg(t)
      }, Cm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: vg(t)
    };
  }
  var fo = [], po = 0, Ma = null, vr = 0, rn = [], an = 0, Li = null, An = 1, Mn = "";
  function si(e, t) {
    fo[po++] = vr, fo[po++] = Ma, Ma = e, vr = t;
  }
  function _m(e, t, i) {
    rn[an++] = An, rn[an++] = Mn, rn[an++] = Li, Li = e;
    var o = An;
    e = Mn;
    var c = 32 - Gt(o) - 1;
    o &= ~(1 << c), i += 1;
    var s = 32 - Gt(t) + c;
    if (30 < s) {
      var g = c - c % 5;
      s = (o & (1 << g) - 1).toString(32), o >>= g, c -= g, An = 1 << 32 - Gt(t) + c | i << c | o, Mn = s + e;
    } else
      An = 1 << s | i << c | o, Mn = e;
  }
  function Na(e) {
    e.return !== null && (si(e, 1), _m(e, 1, 0));
  }
  function xs(e) {
    for (; e === Ma; )
      Ma = fo[--po], fo[po] = null, vr = fo[--po], fo[po] = null;
    for (; e === Li; )
      Li = rn[--an], rn[an] = null, Mn = rn[--an], rn[an] = null, An = rn[--an], rn[an] = null;
  }
  function Rm(e, t) {
    rn[an++] = An, rn[an++] = Mn, rn[an++] = Li, An = t.id, Mn = t.overflow, Li = e;
  }
  var pt = null, qe = null, Re = !1, $i = null, un = !1, bs = Error(a(519));
  function Vi(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw hr(on(t, e)), bs;
  }
  function Em(e) {
    var t = e.stateNode, i = e.type, o = e.memoizedProps;
    switch (t[vt] = e, t[Nt] = o, i) {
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
        for (i = 0; i < $r.length; i++)
          Te($r[i], t);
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
        Te("invalid", t), Ug(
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
        Te("invalid", t), $g(t, o.value, o.defaultValue, o.children);
    }
    i = o.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || o.suppressHydrationWarning === !0 || Yh(t.textContent, i) ? (o.popover != null && (Te("beforetoggle", t), Te("toggle", t)), o.onScroll != null && Te("scroll", t), o.onScrollEnd != null && Te("scrollend", t), o.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || Vi(e, !0);
  }
  function za(e) {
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
  function go(e) {
    if (e !== pt) return !1;
    if (!Re) return za(e), Re = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || Jf(e.type, e.memoizedProps)), i = !i), i && qe && Vi(e), za(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = fy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = fy(e);
    } else
      t === 27 ? (t = qe, nl(e.type) ? (e = ad, ad = null, qe = e) : qe = t) : qe = pt ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function El() {
    qe = pt = null, Re = !1;
  }
  function Cs() {
    var e = $i;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), $i = null), e;
  }
  function hr(e) {
    $i === null ? $i = [e] : $i.push(e);
  }
  var _s = ft(null), wl = null, fi = null;
  function Bi(e, t, i) {
    Ne(_s, t._currentValue), t._currentValue = i;
  }
  function di(e) {
    e._currentValue = _s.current, Ye(_s);
  }
  function ja(e, t, i) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function Rs(e, t, i, o) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var s = c.dependencies;
      if (s !== null) {
        var g = c.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var b = s;
          s = c;
          for (var O = 0; O < t.length; O++)
            if (b.context === t[O]) {
              s.lanes |= i, b = s.alternate, b !== null && (b.lanes |= i), ja(
                s.return,
                i,
                e
              ), o || (g = null);
              break e;
            }
          s = b.next;
        }
      } else if (c.tag === 18) {
        if (g = c.return, g === null) throw Error(a(341));
        g.lanes |= i, s = g.alternate, s !== null && (s.lanes |= i), ja(g, i, e), g = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= i, g = c.alternate, g !== null && (g.lanes |= i), ja(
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
  function Tl(e, t, i, o) {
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
          var b = c.type;
          Yt(c.pendingProps.value, g.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (c === ii.current) {
        if (g = c.alternate, g === null) throw Error(a(387));
        g.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push($o) : e = [$o]);
      }
      c = c.return;
    }
    return e !== null && Rs(
      t,
      e,
      i,
      o
    ), t.flags |= 262144, e !== null;
  }
  function Pa(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ol(e) {
    wl = e, fi = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ht(e) {
    return wm(wl, e);
  }
  function Ha(e, t) {
    return wl === null && Ol(e), wm(e, t);
  }
  function wm(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, fi === null) {
      if (e === null) throw Error(a(308));
      fi = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else fi = fi.next = t;
    return i;
  }
  var $1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, V1 = n.unstable_scheduleCallback, B1 = n.unstable_NormalPriority, tt = {
    $$typeof: pe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Es() {
    return {
      controller: new $1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function yr(e) {
    e.refCount--, e.refCount === 0 && V1(B1, function() {
      e.controller.abort();
    });
  }
  function Tm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        i.indexOf(o) === -1 && i.push(o);
      }
    }
  }
  var Sr = null;
  function I1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var xr = null, ws = 0, Dl = 0, mo = null;
  function q1(e, t) {
    if (xr === null) {
      var i = xr = [];
      ws = 0, Dl = qf(), mo = {
        status: "pending",
        value: void 0,
        then: function(o) {
          i.push(o);
        }
      };
    }
    return ws++, t.then(Om, Om), t;
  }
  function Om() {
    if (--ws === 0 && (Sr = null, xr !== null)) {
      mo !== null && (mo.status = "fulfilled");
      var e = xr;
      xr = null, Dl = 0, mo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function G1(e, t) {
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
  var Dm = Q.S;
  Q.S = function(e, t) {
    if (bh = It(), typeof t == "object" && t !== null && typeof t.then == "function" && q1(e, t), Sr !== null)
      for (var i = zo; i !== null; )
        Tm(i, Sr), i = i.next;
    if (i = e.types, i !== null) {
      for (var o = zo; o !== null; )
        Tm(o, i), o = o.next;
      if (Dl !== 0) {
        o = Sr, o === null && (o = Sr = []);
        for (var c = 0; c < i.length; c++) {
          var s = i[c];
          o.indexOf(s) === -1 && o.push(s);
        }
      }
    }
    Dm !== null && Dm(e, t);
  };
  var Al = ft(null);
  function Ts() {
    var e = Al.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Ua(e, t) {
    t === null ? Ne(Al, Al.current) : Ne(Al, t.pool);
  }
  function Am() {
    var e = Ts();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var vo = Error(a(460)), Os = Error(a(474)), La = Error(a(542)), $a = { then: function() {
  } };
  function Mm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Nm(e, t, i) {
    switch (i = e[i], i === void 0 ? e.push(t) : i !== t && (t.then(Dn, Dn), t = i), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, jm(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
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
            throw e = t.reason, jm(e), e;
        }
        throw Nl = t, vo;
    }
  }
  function Ml(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (Nl = i, vo) : i;
    }
  }
  var Nl = null;
  function zm() {
    if (Nl === null) throw Error(a(459));
    var e = Nl;
    return Nl = null, e;
  }
  function jm(e) {
    if (e === vo || e === La)
      throw Error(a(483));
  }
  var ho = null, br = 0;
  function Va(e) {
    var t = br;
    return br += 1, ho === null && (ho = []), Nm(ho, e, t);
  }
  function Ii(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ba(e, t) {
    throw t.$$typeof === G ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(
      a(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Pm(e) {
    function t(z, D) {
      if (e) {
        var $ = z.deletions;
        $ === null ? (z.deletions = [D], z.flags |= 16) : $.push(D);
      }
    }
    function i(z, D) {
      if (!e) return null;
      for (; D !== null; )
        t(z, D), D = D.sibling;
      return null;
    }
    function o(z) {
      for (var D = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? D.set(z.index, z) : D.set(z.key, z), z = z.sibling;
      return D;
    }
    function c(z, D) {
      return z = ci(z, D), z.index = 0, z.sibling = null, z;
    }
    function s(z, D, $) {
      return z.index = $, e ? ($ = z.alternate, $ !== null ? ($ = $.index, $ < D ? (z.flags |= 2, D) : $) : (z.flags |= 134217730, D)) : (z.flags |= 1048576, D);
    }
    function g(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function b(z, D, $, F) {
      return D === null || D.tag !== 6 ? (D = ys($, z.mode, F), D.return = z, D) : (D = c(D, $), D.return = z, D);
    }
    function O(z, D, $, F) {
      var ue = $.type;
      return ue === re ? (z = I(
        z,
        D,
        $.props.children,
        F,
        $.key
      ), Ii(z, $), z) : D !== null && (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === te && Ml(ue) === D.type) ? (D = c(D, $.props), Ii(D, $), D.return = z, D) : (D = Aa(
        $.type,
        $.key,
        $.props,
        null,
        z.mode,
        F
      ), Ii(D, $), D.return = z, D);
    }
    function P(z, D, $, F) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== $.containerInfo || D.stateNode.implementation !== $.implementation ? (D = Ss($, z.mode, F), D.return = z, D) : (D = c(D, $.children || []), D.return = z, D);
    }
    function I(z, D, $, F, ue) {
      return D === null || D.tag !== 7 ? (D = Rl(
        $,
        z.mode,
        F,
        ue
      ), D.return = z, D) : (D = c(D, $), D.return = z, D);
    }
    function Y(z, D, $) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = ys(
          "" + D,
          z.mode,
          $
        ), D.return = z, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Z:
            return $ = Aa(
              D.type,
              D.key,
              D.props,
              null,
              z.mode,
              $
            ), Ii($, D), $.return = z, $;
          case J:
            return D = Ss(
              D,
              z.mode,
              $
            ), D.return = z, D;
          case te:
            return D = Ml(D), Y(z, D, $);
        }
        if (ee(D) || le(D))
          return D = Rl(
            D,
            z.mode,
            $,
            null
          ), D.return = z, D;
        if (typeof D.then == "function")
          return Y(z, Va(D), $);
        if (D.$$typeof === pe)
          return Y(
            z,
            Ha(z, D),
            $
          );
        Ba(z, D);
      }
      return null;
    }
    function M(z, D, $, F) {
      var ue = D !== null ? D.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return ue !== null ? null : b(z, D, "" + $, F);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Z:
            return $.key === ue ? O(z, D, $, F) : null;
          case J:
            return $.key === ue ? P(z, D, $, F) : null;
          case te:
            return $ = Ml($), M(z, D, $, F);
        }
        if (ee($) || le($))
          return ue !== null ? null : I(z, D, $, F, null);
        if (typeof $.then == "function")
          return M(
            z,
            D,
            Va($),
            F
          );
        if ($.$$typeof === pe)
          return M(
            z,
            D,
            Ha(z, $),
            F
          );
        Ba(z, $);
      }
      return null;
    }
    function V(z, D, $, F, ue) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return z = z.get($) || null, b(D, z, "" + F, ue);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            return z = z.get(
              F.key === null ? $ : F.key
            ) || null, O(D, z, F, ue);
          case J:
            return z = z.get(
              F.key === null ? $ : F.key
            ) || null, P(D, z, F, ue);
          case te:
            return F = Ml(F), V(
              z,
              D,
              $,
              F,
              ue
            );
        }
        if (ee(F) || le(F))
          return z = z.get($) || null, I(D, z, F, ue, null);
        if (typeof F.then == "function")
          return V(
            z,
            D,
            $,
            Va(F),
            ue
          );
        if (F.$$typeof === pe)
          return V(
            z,
            D,
            $,
            Ha(D, F),
            ue
          );
        Ba(D, F);
      }
      return null;
    }
    function W(z, D, $, F) {
      for (var ue = null, Ae = null, fe = D, ge = D = 0, lt = null; fe !== null && ge < $.length; ge++) {
        fe.index > ge ? (lt = fe, fe = null) : lt = fe.sibling;
        var Me = M(
          z,
          fe,
          $[ge],
          F
        );
        if (Me === null) {
          fe === null && (fe = lt);
          break;
        }
        e && fe && Me.alternate === null && t(z, fe), D = s(Me, D, ge), Ae === null ? ue = Me : Ae.sibling = Me, Ae = Me, fe = lt;
      }
      if (ge === $.length)
        return i(z, fe), Re && si(z, ge), ue;
      if (fe === null) {
        for (; ge < $.length; ge++)
          fe = Y(z, $[ge], F), fe !== null && (D = s(
            fe,
            D,
            ge
          ), Ae === null ? ue = fe : Ae.sibling = fe, Ae = fe);
        return Re && si(z, ge), ue;
      }
      for (fe = o(fe); ge < $.length; ge++)
        lt = V(
          fe,
          z,
          ge,
          $[ge],
          F
        ), lt !== null && (e && (Me = lt.alternate, Me !== null && fe.delete(Me.key === null ? ge : Me.key)), D = s(
          lt,
          D,
          ge
        ), Ae === null ? ue = lt : Ae.sibling = lt, Ae = lt);
      return e && fe.forEach(function(al) {
        return t(z, al);
      }), Re && si(z, ge), ue;
    }
    function ce(z, D, $, F) {
      if ($ == null) throw Error(a(151));
      for (var ue = null, Ae = null, fe = D, ge = D = 0, lt = null, Me = $.next(); fe !== null && !Me.done; ge++, Me = $.next()) {
        fe.index > ge ? (lt = fe, fe = null) : lt = fe.sibling;
        var al = M(z, fe, Me.value, F);
        if (al === null) {
          fe === null && (fe = lt);
          break;
        }
        e && fe && al.alternate === null && t(z, fe), D = s(al, D, ge), Ae === null ? ue = al : Ae.sibling = al, Ae = al, fe = lt;
      }
      if (Me.done)
        return i(z, fe), Re && si(z, ge), ue;
      if (fe === null) {
        for (; !Me.done; ge++, Me = $.next())
          Me = Y(z, Me.value, F), Me !== null && (D = s(Me, D, ge), Ae === null ? ue = Me : Ae.sibling = Me, Ae = Me);
        return Re && si(z, ge), ue;
      }
      for (fe = o(fe); !Me.done; ge++, Me = $.next())
        Me = V(fe, z, ge, Me.value, F), Me !== null && (e && (lt = Me.alternate, lt !== null && fe.delete(
          lt.key === null ? ge : lt.key
        )), D = s(Me, D, ge), Ae === null ? ue = Me : Ae.sibling = Me, Ae = Me);
      return e && fe.forEach(function(RR) {
        return t(z, RR);
      }), Re && si(z, ge), ue;
    }
    function _e(z, D, $, F) {
      if (typeof $ == "object" && $ !== null && $.type === re && $.key === null && $.props.ref === void 0 && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Z:
            e: {
              for (var ue = $.key; D !== null; ) {
                if (D.key === ue) {
                  if (ue = $.type, ue === re) {
                    if (D.tag === 7) {
                      i(
                        z,
                        D.sibling
                      ), F = c(
                        D,
                        $.props.children
                      ), Ii(F, $), F.return = z, z = F;
                      break e;
                    }
                  } else if (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === te && Ml(ue) === D.type) {
                    i(
                      z,
                      D.sibling
                    ), F = c(D, $.props), Ii(F, $), F.return = z, z = F;
                    break e;
                  }
                  i(z, D);
                  break;
                } else t(z, D);
                D = D.sibling;
              }
              $.type === re ? (F = Rl(
                $.props.children,
                z.mode,
                F,
                $.key
              ), Ii(F, $), F.return = z, z = F) : (F = Aa(
                $.type,
                $.key,
                $.props,
                null,
                z.mode,
                F
              ), Ii(F, $), F.return = z, z = F);
            }
            return g(z);
          case J:
            e: {
              for (ue = $.key; D !== null; ) {
                if (D.key === ue)
                  if (D.tag === 4 && D.stateNode.containerInfo === $.containerInfo && D.stateNode.implementation === $.implementation) {
                    i(
                      z,
                      D.sibling
                    ), F = c(D, $.children || []), F.return = z, z = F;
                    break e;
                  } else {
                    i(z, D);
                    break;
                  }
                else t(z, D);
                D = D.sibling;
              }
              F = Ss($, z.mode, F), F.return = z, z = F;
            }
            return g(z);
          case te:
            return $ = Ml($), _e(
              z,
              D,
              $,
              F
            );
        }
        if (ee($))
          return W(
            z,
            D,
            $,
            F
          );
        if (le($)) {
          if (ue = le($), typeof ue != "function") throw Error(a(150));
          return $ = ue.call($), ce(
            z,
            D,
            $,
            F
          );
        }
        if (typeof $.then == "function")
          return _e(
            z,
            D,
            Va($),
            F
          );
        if ($.$$typeof === pe)
          return _e(
            z,
            D,
            Ha(z, $),
            F
          );
        Ba(z, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint" ? ($ = "" + $, D !== null && D.tag === 6 ? (i(z, D.sibling), F = c(D, $), F.return = z, z = F) : (i(z, D), F = ys($, z.mode, F), F.return = z, z = F), g(z)) : i(z, D);
    }
    return function(z, D, $, F) {
      try {
        br = 0;
        var ue = _e(
          z,
          D,
          $,
          F
        );
        return ho = null, ue;
      } catch (fe) {
        if (fe === vo || fe === La) throw fe;
        var Ae = zt(29, fe, null, z.mode);
        return Ae.lanes = F, Ae.return = z, Ae;
      } finally {
      }
    };
  }
  var zl = Pm(!0), Hm = Pm(!1), qi = !1;
  function Ds(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function As(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Gi(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Fi(e, t, i) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (je & 2) !== 0) {
      var c = o.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), o.pending = t, t = Da(e), Sm(e, null, i), t;
    }
    return Oa(e, o, t, i), Da(e);
  }
  function Cr(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, _g(e, i);
    }
  }
  function Ms(e, t) {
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
  var Ns = !1;
  function _r() {
    if (Ns) {
      var e = mo;
      if (e !== null) throw e;
    }
  }
  function Rr(e, t, i, o) {
    Ns = !1;
    var c = e.updateQueue;
    qi = !1;
    var s = c.firstBaseUpdate, g = c.lastBaseUpdate, b = c.shared.pending;
    if (b !== null) {
      c.shared.pending = null;
      var O = b, P = O.next;
      O.next = null, g === null ? s = P : g.next = P, g = O;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, b = I.lastBaseUpdate, b !== g && (b === null ? I.firstBaseUpdate = P : b.next = P, I.lastBaseUpdate = O));
    }
    if (s !== null) {
      var Y = c.baseState;
      g = 0, I = P = O = null, b = s;
      do {
        var M = b.lane & -536870913, V = M !== b.lane;
        if (V ? (De & M) === M : (o & M) === M) {
          M !== 0 && M === Dl && (Ns = !0), I !== null && (I = I.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, ce = b;
            M = t;
            var _e = i;
            switch (ce.tag) {
              case 1:
                if (W = ce.payload, typeof W == "function") {
                  Y = W.call(_e, Y, M);
                  break e;
                }
                Y = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = ce.payload, M = typeof W == "function" ? W.call(_e, Y, M) : W, M == null) break e;
                Y = U({}, Y, M);
                break e;
              case 2:
                qi = !0;
            }
          }
          M = b.callback, M !== null && (e.flags |= 64, V && (e.flags |= 8192), V = c.callbacks, V === null ? c.callbacks = [M] : V.push(M));
        } else
          V = {
            lane: M,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, I === null ? (P = I = V, O = Y) : I = I.next = V, g |= M;
        if (b = b.next, b === null) {
          if (b = c.shared.pending, b === null)
            break;
          V = b, b = V.next, V.next = null, c.lastBaseUpdate = V, c.shared.pending = null;
        }
      } while (!0);
      I === null && (O = Y), c.baseState = O, c.firstBaseUpdate = P, c.lastBaseUpdate = I, s === null && (c.shared.lanes = 0), Ji |= g, e.lanes = g, e.memoizedState = Y;
    }
  }
  function Um(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Lm(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        Um(i[e], t);
  }
  var Yi = ft(null), Ia = ft(0);
  function $m(e, t) {
    e = hi, Ne(Ia, e), Ne(Yi, t), hi = e | t.baseLanes;
  }
  function zs() {
    Ne(Ia, hi), Ne(Yi, Yi.current);
  }
  function js() {
    hi = Ia.current, Ye(Yi), Ye(Ia);
  }
  var yt = ft(null), Et = null;
  function ki(e) {
    var t = e.alternate;
    Ne(St, St.current & 1), Ne(yt, e), Et === null && (t === null || Yi.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function Ps(e) {
    Ne(St, St.current), Ne(yt, e), Et === null && (Et = e);
  }
  function Vm(e) {
    e.tag === 22 ? (Ne(St, St.current), Ne(yt, e), Et === null && (Et = e)) : Xi();
  }
  function Xi() {
    Ne(St, St.current), Ne(yt, yt.current);
  }
  function kt(e) {
    Ye(yt), Et === e && (Et = null), Ye(St);
  }
  var St = ft(0);
  function Er(e, t) {
    Ne(yt, yt.current), Ne(St, t);
  }
  function Hs(e) {
    Ye(St), Ye(yt), Et === e && (Et = null);
  }
  function qa(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || od(i) || rd(i)))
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
  var pi = 0, Ce = null, Be = null, nt = null, Ga = !1, yo = !1, jl = !1, Fa = 0, wr = 0, So = null, F1 = 0;
  function Ke() {
    throw Error(a(321));
  }
  function Us(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!Yt(e[i], t[i])) return !1;
    return !0;
  }
  function Ls(e, t, i, o, c, s) {
    return pi = s, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Q.H = e === null || e.memoizedState === null ? _v : Rv, jl = !1, s = i(o, c), jl = !1, yo && (s = Im(
      t,
      i,
      o,
      c
    )), Bm(e), s;
  }
  function Bm(e) {
    Q.H = Ja;
    var t = Be !== null && Be.next !== null;
    if (pi = 0, nt = Be = Ce = null, Ga = !1, wr = 0, So = null, t) throw Error(a(300));
    e === null || it || (e = e.dependencies, e !== null && Pa(e) && (it = !0));
  }
  function Im(e, t, i, o) {
    Ce = e;
    var c = 0;
    do {
      if (yo && (So = null), wr = 0, yo = !1, 25 <= c) throw Error(a(301));
      if (c += 1, nt = Be = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      Q.H = W1, s = t(i, o);
    } while (yo);
    return s;
  }
  function Y1() {
    var e = Q.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Tr(t) : t, e = e.useState()[0], (Be !== null ? Be.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function $s() {
    var e = Fa !== 0;
    return Fa = 0, e;
  }
  function Vs(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function Bs(e) {
    if (Ga) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ga = !1;
    }
    pi = 0, nt = Be = Ce = null, yo = !1, wr = Fa = 0, So = null;
  }
  function Ot() {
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
  function Ya() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Tr(e) {
    var t = wr;
    return wr += 1, So === null && (So = []), e = Nm(So, e, t), t = Ce, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, Q.H = t === null || t.memoizedState === null ? _v : Rv), e;
  }
  function ka(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Tr(e);
      if (e.$$typeof === k) return;
      if (e.$$typeof === pe) return ht(e);
    }
    throw Error(a(438, String(e)));
  }
  function Is(e) {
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
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = Ya(), Ce.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), o = 0; o < e; o++)
        i[o] = Fe;
    return t.index++, i;
  }
  function gi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Xa(e) {
    var t = Je();
    return qs(t, Be, e);
  }
  function qs(e, t, i) {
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
      var b = g = null, O = null, P = t, I = !1;
      do {
        var Y = P.lane & -536870913;
        if (Y !== P.lane ? (De & Y) === Y : (pi & Y) === Y) {
          var M = P.revertLane;
          if (M === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: P.action,
              hasEagerState: P.hasEagerState,
              eagerState: P.eagerState,
              next: null
            }), Y === Dl && (I = !0);
          else if ((pi & M) === M) {
            P = P.next, M === Dl && (I = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: P.revertLane,
              gesture: null,
              action: P.action,
              hasEagerState: P.hasEagerState,
              eagerState: P.eagerState,
              next: null
            }, O === null ? (b = O = Y, g = s) : O = O.next = Y, Ce.lanes |= M, Ji |= M;
          Y = P.action, jl && i(s, Y), s = P.hasEagerState ? P.eagerState : i(s, Y);
        } else
          M = {
            lane: Y,
            revertLane: P.revertLane,
            gesture: P.gesture,
            action: P.action,
            hasEagerState: P.hasEagerState,
            eagerState: P.eagerState,
            next: null
          }, O === null ? (b = O = M, g = s) : O = O.next = M, Ce.lanes |= Y, Ji |= Y;
        P = P.next;
      } while (P !== null && P !== t);
      if (O === null ? g = s : O.next = b, !Yt(s, e.memoizedState) && (it = !0, I && (i = mo, i !== null)))
        throw i;
      e.memoizedState = s, e.baseState = g, e.baseQueue = O, o.lastRenderedState = s;
    }
    return c === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function Gs(e) {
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
      Yt(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), i.lastRenderedState = s;
    }
    return [s, o];
  }
  function qm(e, t, i) {
    var o = Ce, c = Je(), s = Re;
    if (s) {
      if (i === void 0) throw Error(a(407));
      i = i();
    } else i = t();
    var g = !Yt(
      (Be || c).memoizedState,
      i
    );
    if (g && (c.memoizedState = i, it = !0), c = c.queue, ks(Ym.bind(null, o, c, e), [
      e
    ]), e = c.getSnapshot !== t || g || nt !== null && (nt.memoizedState.tag & 1) !== 0, xo(
      e ? 9 : 8,
      { destroy: void 0 },
      Fm.bind(null, o, c, i, t),
      null
    ), e) {
      if (o.flags |= 2048, Ie === null) throw Error(a(349));
      s || (pi & 127) !== 0 || Gm(o, t, i);
    }
    return i;
  }
  function Gm(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ce.updateQueue, t === null ? (t = Ya(), Ce.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function Fm(e, t, i, o) {
    t.value = i, t.getSnapshot = o, km(t) && Xm(e);
  }
  function Ym(e, t, i) {
    return i(function() {
      km(t) && Xm(e);
    });
  }
  function km(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Yt(e, i);
    } catch {
      return !0;
    }
  }
  function Xm(e) {
    var t = _l(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Fs(e) {
    var t = Ot();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), jl) {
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
      lastRenderedReducer: gi,
      lastRenderedState: e
    }, t;
  }
  function Km(e, t, i, o) {
    return e.baseState = i, qs(
      e,
      Be,
      typeof o == "function" ? o : gi
    );
  }
  function k1(e, t, i, o, c) {
    if (Qa(e)) throw Error(a(485));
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
      Q.T !== null ? i(!0) : s.isTransition = !1, o(s), i = t.pending, i === null ? (s.next = t.pending = s, Zm(t, s)) : (s.next = i.next, t.pending = i.next = s);
    }
  }
  function Zm(e, t) {
    var i = t.action, o = t.payload, c = e.state;
    if (t.isTransition) {
      var s = Q.T, g = {};
      g.types = s !== null ? s.types : null, Q.T = g;
      try {
        var b = i(c, o), O = Q.S;
        O !== null && O(g, b), Qm(e, t, b);
      } catch (P) {
        Ys(e, t, P);
      } finally {
        s !== null && g.types !== null && (s.types = g.types), Q.T = s;
      }
    } else
      try {
        s = i(c, o), Qm(e, t, s);
      } catch (P) {
        Ys(e, t, P);
      }
  }
  function Qm(e, t, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(o) {
        Jm(e, t, o);
      },
      function(o) {
        return Ys(e, t, o);
      }
    ) : Jm(e, t, i);
  }
  function Jm(e, t, i) {
    t.status = "fulfilled", t.value = i, Wm(t), e.state = i, t = e.pending, t !== null && (i = t.next, i === t ? e.pending = null : (i = i.next, t.next = i, Zm(e, i)));
  }
  function Ys(e, t, i) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = i, Wm(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function Wm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ev(e, t) {
    return t;
  }
  function tv(e, t) {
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
    return i = Ot(), i.memoizedState = i.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ev,
      lastRenderedState: t
    }, i.queue = o, i = xv.bind(
      null,
      Ce,
      o
    ), o.dispatch = i, o = Fs(!1), s = Js.bind(
      null,
      Ce,
      !1,
      o.queue
    ), o = Ot(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = c, i = k1.bind(
      null,
      Ce,
      c,
      s,
      i
    ), c.dispatch = i, o.memoizedState = e, [t, i, !1];
  }
  function nv(e) {
    var t = Je();
    return iv(t, Be, e);
  }
  function iv(e, t, i) {
    if (t = qs(
      e,
      t,
      ev
    )[0], e = Xa(gi)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Tr(t);
      } catch (g) {
        throw g === vo ? La : g;
      }
    else o = t;
    t = Je();
    var c = t.queue, s = c.dispatch;
    return i !== t.memoizedState && (Ce.flags |= 2048, xo(
      9,
      { destroy: void 0 },
      X1.bind(null, c, i),
      null
    )), [o, s, e];
  }
  function X1(e, t) {
    e.action = t;
  }
  function lv(e) {
    var t = Je(), i = Be;
    if (i !== null)
      return iv(t, i, e);
    Je(), t = t.memoizedState, i = Je();
    var o = i.queue.dispatch;
    return i.memoizedState = e, [t, o, !1];
  }
  function xo(e, t, i, o) {
    return e = { tag: e, create: i, deps: o, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Ya(), Ce.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (o = i.next, i.next = e, e.next = o, t.lastEffect = e), e;
  }
  function ov() {
    return Je().memoizedState;
  }
  function Ka(e, t, i, o) {
    var c = Ot();
    Ce.flags |= e, c.memoizedState = xo(
      1 | t,
      { destroy: void 0 },
      i,
      o === void 0 ? null : o
    );
  }
  function Za(e, t, i, o) {
    var c = Je();
    o = o === void 0 ? null : o;
    var s = c.memoizedState.inst;
    Be !== null && o !== null && Us(o, Be.memoizedState.deps) ? c.memoizedState = xo(t, s, i, o) : (Ce.flags |= e, c.memoizedState = xo(
      1 | t,
      s,
      i,
      o
    ));
  }
  function rv(e, t) {
    Ka(8390656, 8, e, t);
  }
  function ks(e, t) {
    Za(2048, 8, e, t);
  }
  function K1(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Ya(), Ce.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function av(e) {
    var t = Je().memoizedState;
    return K1({ ref: t, nextImpl: e }), function() {
      if ((je & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function uv(e, t) {
    return Za(4, 2, e, t);
  }
  function cv(e, t) {
    return Za(4, 4, e, t);
  }
  function sv(e, t) {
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
  function fv(e, t, i) {
    i = i != null ? i.concat([e]) : null, Za(4, 4, sv.bind(null, t, e), i);
  }
  function Xs() {
  }
  function dv(e, t) {
    var i = Je();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return t !== null && Us(t, o[1]) ? o[0] : (i.memoizedState = [e, t], e);
  }
  function pv(e, t) {
    var i = Je();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    if (t !== null && Us(t, o[1]))
      return o[0];
    if (o = e(), jl) {
      Pi(!0);
      try {
        e();
      } finally {
        Pi(!1);
      }
    }
    return i.memoizedState = [o, t], o;
  }
  function Ks(e, t, i) {
    return i === void 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = _h(), Ce.lanes |= e, Ji |= e, i);
  }
  function gv(e, t, i, o) {
    return Yt(i, t) ? i : Yi.current !== null ? (e = Ks(e, i, o), Yt(e, t) || (it = !0), e) : (pi & 106) === 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? (it = !0, e.memoizedState = i) : (e = _h(), Ce.lanes |= e, Ji |= e, t);
  }
  function mv(e, t, i, o, c) {
    var s = oe.p;
    oe.p = s !== 0 && 8 > s ? s : 8;
    var g = Q.T, b = {};
    b.types = g !== null ? g.types : null, Q.T = b, Js(e, !1, t, i);
    try {
      var O = c(), P = Q.S;
      if (P !== null && P(b, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var I = G1(
          O,
          o
        );
        Or(
          e,
          t,
          I,
          Qt(e)
        );
      } else
        Or(
          e,
          t,
          o,
          Qt(e)
        );
    } catch (Y) {
      Or(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Y },
        Qt()
      );
    } finally {
      oe.p = s, g !== null && b.types !== null && (g.types = b.types), Q.T = g;
    }
  }
  function Z1() {
  }
  function Zs(e, t, i, o) {
    if (e.tag !== 5) throw Error(a(476));
    var c = vv(e).queue;
    mv(
      e,
      c,
      t,
      ye,
      i === null ? Z1 : function() {
        return hv(e), i(o);
      }
    );
  }
  function vv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ye,
      baseState: ye,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: gi,
        lastRenderedState: ye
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
        lastRenderedReducer: gi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function hv(e) {
    var t = vv(e);
    t.next === null && (t = e.alternate.memoizedState), Or(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function Qs() {
    return ht($o);
  }
  function yv() {
    return Je().memoizedState;
  }
  function Sv() {
    return Je().memoizedState;
  }
  function Q1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = Qt();
          e = Gi(i);
          var o = Fi(t, e, i);
          o !== null && (Ut(o, t, i), Cr(o, t, i)), t = { cache: Es() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function J1(e, t, i) {
    var o = Qt();
    i = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qa(e) ? bv(t, i) : (i = vs(e, t, i, o), i !== null && (Ut(i, e, o), Cv(i, t, o)));
  }
  function xv(e, t, i) {
    var o = Qt();
    Or(e, t, i, o);
  }
  function Or(e, t, i, o) {
    var c = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Qa(e)) bv(t, c);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var g = t.lastRenderedState, b = s(g, i);
          if (c.hasEagerState = !0, c.eagerState = b, Yt(b, g))
            return Oa(e, t, c, 0), Ie === null && Ta(), !1;
        } catch {
        } finally {
        }
      if (i = vs(e, t, c, o), i !== null)
        return Ut(i, e, o), Cv(i, t, o), !0;
    }
    return !1;
  }
  function Js(e, t, i, o) {
    if (o = {
      lane: 2,
      revertLane: qf(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qa(e)) {
      if (t) throw Error(a(479));
    } else
      t = vs(
        e,
        i,
        o,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function Qa(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function bv(e, t) {
    yo = Ga = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Cv(e, t, i) {
    if ((i & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, _g(e, i);
    }
  }
  var Ja = {
    readContext: ht,
    use: ka,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useLayoutEffect: Ke,
    useInsertionEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    useHostTransitionStatus: Ke,
    useFormState: Ke,
    useActionState: Ke,
    useOptimistic: Ke,
    useMemoCache: Ke,
    useCacheRefresh: Ke,
    useEffectEvent: Ke
  }, _v = {
    readContext: ht,
    use: ka,
    useCallback: function(e, t) {
      return Ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ht,
    useEffect: rv,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, Ka(
        4194308,
        4,
        sv.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return Ka(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ka(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = Ot();
      t = t === void 0 ? null : t;
      var o = e();
      if (jl) {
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
      var o = Ot();
      if (i !== void 0) {
        var c = i(t);
        if (jl) {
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
      }, o.queue = e, e = e.dispatch = J1.bind(
        null,
        Ce,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Fs(e);
      var t = e.queue, i = xv.bind(null, Ce, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: Xs,
    useDeferredValue: function(e, t) {
      var i = Ot();
      return Ks(i, e, t);
    },
    useTransition: function() {
      var e = Fs(!1);
      return e = mv.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var o = Ce, c = Ot();
      if (Re) {
        if (i === void 0)
          throw Error(a(407));
        i = i();
      } else {
        if (i = t(), Ie === null)
          throw Error(a(349));
        (De & 127) !== 0 || Gm(o, t, i);
      }
      c.memoizedState = i;
      var s = { value: i, getSnapshot: t };
      return c.queue = s, rv(Ym.bind(null, o, s, e), [
        e
      ]), o.flags |= 2048, xo(
        9,
        { destroy: void 0 },
        Fm.bind(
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
      var e = Ot(), t = Ie.identifierPrefix;
      if (Re) {
        var i = Mn, o = An;
        i = (o & ~(1 << 32 - Gt(o) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Fa++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = F1++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Qs,
    useFormState: tv,
    useActionState: tv,
    useOptimistic: function(e) {
      var t = Ot();
      t.memoizedState = t.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = i, t = Js.bind(
        null,
        Ce,
        !0,
        i
      ), i.dispatch = t, [e, t];
    },
    useMemoCache: Is,
    useCacheRefresh: function() {
      return Ot().memoizedState = Q1.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Ot(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((je & 2) !== 0)
          throw Error(a(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Rv = {
    readContext: ht,
    use: ka,
    useCallback: dv,
    useContext: ht,
    useEffect: ks,
    useImperativeHandle: fv,
    useInsertionEffect: uv,
    useLayoutEffect: cv,
    useMemo: pv,
    useReducer: Xa,
    useRef: ov,
    useState: function() {
      return Xa(gi);
    },
    useDebugValue: Xs,
    useDeferredValue: function(e, t) {
      var i = Je();
      return gv(
        i,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Xa(gi)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Tr(e),
        t
      ];
    },
    useSyncExternalStore: qm,
    useId: yv,
    useHostTransitionStatus: Qs,
    useFormState: nv,
    useActionState: nv,
    useOptimistic: function(e, t) {
      var i = Je();
      return Km(i, Be, e, t);
    },
    useMemoCache: Is,
    useCacheRefresh: Sv,
    useEffectEvent: av
  }, W1 = {
    readContext: ht,
    use: ka,
    useCallback: dv,
    useContext: ht,
    useEffect: ks,
    useImperativeHandle: fv,
    useInsertionEffect: uv,
    useLayoutEffect: cv,
    useMemo: pv,
    useReducer: Gs,
    useRef: ov,
    useState: function() {
      return Gs(gi);
    },
    useDebugValue: Xs,
    useDeferredValue: function(e, t) {
      var i = Je();
      return Be === null ? Ks(i, e, t) : gv(
        i,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Gs(gi)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Tr(e),
        t
      ];
    },
    useSyncExternalStore: qm,
    useId: yv,
    useHostTransitionStatus: Qs,
    useFormState: lv,
    useActionState: lv,
    useOptimistic: function(e, t) {
      var i = Je();
      return Be !== null ? Km(i, Be, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Is,
    useCacheRefresh: Sv,
    useEffectEvent: av
  };
  function Ws(e, t, i, o) {
    t = e.memoizedState, i = i(o, t), i = i == null ? t : U({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var ef = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var o = Qt(), c = Gi(o);
      c.payload = t, i != null && (c.callback = i), t = Fi(e, c, o), t !== null && (Ut(t, e, o), Cr(t, e, o));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var o = Qt(), c = Gi(o);
      c.tag = 1, c.payload = t, i != null && (c.callback = i), t = Fi(e, c, o), t !== null && (Ut(t, e, o), Cr(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = Qt(), o = Gi(i);
      o.tag = 2, t != null && (o.callback = t), t = Fi(e, o, i), t !== null && (Ut(t, e, i), Cr(t, e, i));
    }
  };
  function Ev(e, t, i, o, c, s, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, s, g) : t.prototype && t.prototype.isPureReactComponent ? !gr(i, o) || !gr(c, s) : !0;
  }
  function wv(e, t, i, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, o), t.state !== e && ef.enqueueReplaceState(t, t.state, null);
  }
  function Pl(e, t) {
    var i = t;
    if ("ref" in t) {
      i = {};
      for (var o in t)
        o !== "ref" && (i[o] = t[o]);
    }
    if (e = e.defaultProps) {
      i === t && (i = U({}, i));
      for (var c in e)
        i[c] === void 0 && (i[c] = e[c]);
    }
    return i;
  }
  function Tv(e) {
    wa(e);
  }
  function Ov(e) {
    console.error(e);
  }
  function Dv(e) {
    wa(e);
  }
  function Wa(e, t) {
    try {
      var i = e.onUncaughtError;
      i(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Av(e, t, i) {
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
  function tf(e, t, i) {
    return i = Gi(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      Wa(e, t);
    }, i;
  }
  function Mv(e) {
    return e = Gi(e), e.tag = 3, e;
  }
  function Nv(e, t, i, o) {
    var c = i.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var s = o.value;
      e.payload = function() {
        return c(s);
      }, e.callback = function() {
        Av(t, i, o);
      };
    }
    var g = i.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Av(t, i, o), typeof c != "function" && (Wi === null ? Wi = /* @__PURE__ */ new Set([this]) : Wi.add(this));
      var b = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function e_(e, t, i, o, c) {
    if (i.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = i.alternate, t !== null && Tl(
        t,
        i,
        c,
        !0
      ), i = yt.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? xu() : i.alternate === null && Ze === 0 && (Ze = 3), i.flags &= -257, i.flags |= 65536, i.lanes = c, o === $a ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), Vf(e, o, c)), !1;
          case 22:
            return i.flags |= 65536, o === $a ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : i.add(o)), Vf(e, o, c)), !1;
        }
        throw Error(a(435, i.tag));
      }
      return Vf(e, o, c), xu(), !1;
    }
    if (Re)
      return t = yt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, o !== bs && (e = Error(a(422), { cause: o }), hr(on(e, i)))) : (o !== bs && (t = Error(a(423), {
        cause: o
      }), hr(
        on(t, i)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, o = on(o, i), c = tf(
        e.stateNode,
        o,
        c
      ), Ms(e, c), Ze !== 4 && (Ze = 2)), !1;
    var s = Error(a(520), { cause: o });
    if (s = on(s, i), Hr === null ? Hr = [s] : Hr.push(s), Ze !== 4 && (Ze = 2), t === null) return !0;
    o = on(o, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = c & -c, i.lanes |= e, e = tf(i.stateNode, o, e), Ms(i, e), !1;
        case 1:
          if (t = i.type, s = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Wi === null || !Wi.has(s))))
            return i.flags |= 65536, c &= -c, i.lanes |= c, c = Mv(c), Nv(
              c,
              e,
              i,
              o
            ), Ms(i, c), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var nf = Error(a(461)), it = !1;
  function rt(e, t, i, o) {
    t.child = e === null ? Hm(t, null, i, o) : zl(
      t,
      e.child,
      i,
      o
    );
  }
  function zv(e, t, i, o, c) {
    i = i.render;
    var s = t.ref;
    if ("ref" in o) {
      var g = {};
      for (var b in o)
        b !== "ref" && (g[b] = o[b]);
    } else g = o;
    return Ol(t), o = Ls(
      e,
      t,
      i,
      g,
      s,
      c
    ), b = $s(), e !== null && !it ? (Vs(e, t, c), mi(e, t, c)) : (Re && b && Na(t), t.flags |= 1, rt(e, t, o, c), t.child);
  }
  function jv(e, t, i, o, c) {
    if (e === null) {
      var s = i.type;
      return typeof s == "function" && !hs(s) && s.defaultProps === void 0 && i.compare === null ? (t.tag = 15, t.type = s, Pv(
        e,
        t,
        s,
        o,
        c
      )) : (e = Aa(
        i.type,
        null,
        o,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !ff(e, c)) {
      var g = s.memoizedProps;
      if (i = i.compare, i = i !== null ? i : gr, i(g, o) && e.ref === t.ref)
        return mi(e, t, c);
    }
    return t.flags |= 1, e = ci(s, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Pv(e, t, i, o, c) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (gr(s, o) && e.ref === t.ref)
        if (it = !1, t.pendingProps = o = s, ff(e, c))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, mi(e, t, c);
    }
    return lf(
      e,
      t,
      i,
      o,
      c
    );
  }
  function Hv(e, t, i, o) {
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
        return Uv(
          e,
          t,
          s,
          i,
          o
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ua(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? $m(t, s) : zs(), Vm(t);
      else
        return o = t.lanes = 536870912, Uv(
          e,
          t,
          s !== null ? s.baseLanes | i : i,
          i,
          o
        );
    } else
      s !== null ? (Ua(t, s.cachePool), $m(t, s), Xi(), t.memoizedState = null) : (e !== null && Ua(t, null), zs(), Xi());
    return rt(e, t, c, i), t.child;
  }
  function Dr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Uv(e, t, i, o, c) {
    var s = Ts();
    return s = s === null ? null : { parent: tt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: i,
      cachePool: s
    }, e !== null && Ua(t, null), zs(), Vm(t), e !== null && Tl(e, t, o, !0), t.childLanes = c, null;
  }
  function eu(e, t) {
    return t = tu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Lv(e, t, i) {
    return zl(t, e.child, null, i), e = eu(t, t.pendingProps), e.flags |= 2, kt(t), t.memoizedState = null, e;
  }
  function t_(e, t, i) {
    var o = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (o.mode === "hidden")
          return e = eu(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Dr(null, e);
        if (Ps(t), (e = qe) ? (e = sy(
          e,
          un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Li !== null ? { id: An, overflow: Mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = bm(e), i.return = t, t.child = i, pt = t, qe = null)) : e = null, e === null) throw Vi(t);
        return t.lanes = 536870912, null;
      }
      return eu(t, o);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var g = s.dehydrated;
      if (Ps(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Lv(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (it || Tl(e, t, i, !1), c = (i & e.childLanes) !== 0, it || c) {
        if (Yi.current === null) {
          if (o = Ie, o !== null && (g = Rg(o, i), g !== 0 && g !== s.retryLane))
            throw s.retryLane = g, _l(e, g), Ut(o, e, g), nf;
          xu();
        }
        t = Lv(
          e,
          t,
          i
        );
      } else
        e = s.treeContext, qe = sn(g.nextSibling), pt = t, Re = !0, $i = null, un = !1, e !== null && Rm(t, e), t = eu(t, o), t.flags |= 134221824;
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
  function lf(e, t, i, o, c) {
    return Ol(t), i = Ls(
      e,
      t,
      i,
      o,
      void 0,
      c
    ), o = $s(), e !== null && !it ? (Vs(e, t, c), mi(e, t, c)) : (Re && o && Na(t), t.flags |= 1, rt(e, t, i, c), t.child);
  }
  function $v(e, t, i, o, c, s) {
    return Ol(t), t.updateQueue = null, i = Im(
      t,
      o,
      i,
      c
    ), Bm(e), o = $s(), e !== null && !it ? (Vs(e, t, s), mi(e, t, s)) : (Re && o && Na(t), t.flags |= 1, rt(e, t, i, s), t.child);
  }
  function Vv(e, t, i, o, c) {
    if (Ol(t), t.stateNode === null) {
      var s = so, g = i.contextType;
      typeof g == "object" && g !== null && (s = ht(g)), s = new i(o, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = ef, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = o, s.state = t.memoizedState, s.refs = {}, Ds(t), g = i.contextType, s.context = typeof g == "object" && g !== null ? ht(g) : so, s.state = t.memoizedState, g = i.getDerivedStateFromProps, typeof g == "function" && (Ws(
        t,
        i,
        g,
        o
      ), s.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (g = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), g !== s.state && ef.enqueueReplaceState(s, s.state, null), Rr(t, o, s, c), _r(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      s = t.stateNode;
      var b = t.memoizedProps, O = Pl(i, b);
      s.props = O;
      var P = s.context, I = i.contextType;
      g = so, typeof I == "object" && I !== null && (g = ht(I));
      var Y = i.getDerivedStateFromProps;
      I = typeof Y == "function" || typeof s.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, I || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (b || P !== g) && wv(
        t,
        s,
        o,
        g
      ), qi = !1;
      var M = t.memoizedState;
      s.state = M, Rr(t, o, s, c), _r(), P = t.memoizedState, b || M !== P || qi ? (typeof Y == "function" && (Ws(
        t,
        i,
        Y,
        o
      ), P = t.memoizedState), (O = qi || Ev(
        t,
        i,
        O,
        o,
        M,
        P,
        g
      )) ? (I || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = P), s.props = o, s.state = P, s.context = g, o = O) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      s = t.stateNode, As(e, t), g = t.memoizedProps, I = Pl(i, g), s.props = I, Y = t.pendingProps, M = s.context, P = i.contextType, O = so, typeof P == "object" && P !== null && (O = ht(P)), b = i.getDerivedStateFromProps, (P = typeof b == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (g !== Y || M !== O) && wv(
        t,
        s,
        o,
        O
      ), qi = !1, M = t.memoizedState, s.state = M, Rr(t, o, s, c), _r();
      var V = t.memoizedState;
      g !== Y || M !== V || qi || e !== null && e.dependencies !== null && Pa(e.dependencies) ? (typeof b == "function" && (Ws(
        t,
        i,
        b,
        o
      ), V = t.memoizedState), (I = qi || Ev(
        t,
        i,
        I,
        o,
        M,
        V,
        O
      ) || e !== null && e.dependencies !== null && Pa(e.dependencies)) ? (P || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(o, V, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        o,
        V,
        O
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = V), s.props = o, s.state = V, s.context = O, o = I) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return s = o, bo(e, t), o = (t.flags & 128) !== 0, s || o ? (s = t.stateNode, i = o && typeof i.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && o ? (t.child = zl(
      t,
      e.child,
      null,
      c
    ), t.child = zl(
      t,
      null,
      i,
      c
    )) : rt(e, t, i, c), t.memoizedState = s.state, e = t.child) : e = mi(
      e,
      t,
      c
    ), e;
  }
  function Bv(e, t, i, o) {
    return El(), t.flags |= 256, rt(e, t, i, o), t.child;
  }
  var of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rf(e) {
    return { baseLanes: e, cachePool: Am() };
  }
  function af(e, t, i) {
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= Zt), e;
  }
  function Iv(e, t, i) {
    var o = t.pendingProps, c = !1, s = (t.flags & 128) !== 0, g;
    if ((g = s) || (g = e !== null && e.memoizedState === null ? !1 : (St.current & 2) !== 0), g && (c = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (c ? ki(t) : Xi(), (e = qe) ? (e = sy(
          e,
          un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Li !== null ? { id: An, overflow: Mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = bm(e), i.return = t, t.child = i, pt = t, qe = null)) : e = null, e === null) throw Vi(t);
        return rd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = o.children, o = o.fallback, c ? (Xi(), c = t.mode, s = tu(
        { mode: "hidden", children: s },
        c
      ), o = Rl(
        o,
        c,
        i,
        null
      ), s.return = t, o.return = t, s.sibling = o, t.child = s, o = t.child, o.memoizedState = rf(i), o.childLanes = af(
        e,
        g,
        i
      ), t.memoizedState = of, Dr(null, o)) : (ki(t), uf(t, s));
    }
    var b = e.memoizedState;
    if (b !== null) {
      var O = b.dehydrated;
      if (O !== null)
        return n_(
          e,
          t,
          s,
          g,
          o,
          O,
          b,
          i
        );
    }
    return c ? (Xi(), c = o.fallback, s = t.mode, b = e.child, O = b.sibling, o = ci(b, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = b.subtreeFlags & 1206910976, O !== null ? c = ci(O, c) : (c = Rl(
      c,
      s,
      i,
      null
    ), c.flags |= 2), c.return = t, o.return = t, o.sibling = c, t.child = o, Dr(null, o), o = t.child, c = e.child.memoizedState, c === null ? c = rf(i) : (s = c.cachePool, s !== null ? (b = tt._currentValue, s = s.parent !== b ? { parent: b, pool: b } : s) : s = Am(), c = {
      baseLanes: c.baseLanes | i,
      cachePool: s
    }), o.memoizedState = c, o.childLanes = af(
      e,
      g,
      i
    ), t.memoizedState = of, Dr(e.child, o)) : (ki(t), i = e.child, e = i.sibling, i = ci(i, {
      mode: "visible",
      children: o.children
    }), i.return = t, i.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function uf(e, t) {
    return t = tu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function tu(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function nu(e, t, i) {
    return zl(t, e.child, null, i), e = uf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function n_(e, t, i, o, c, s, g, b) {
    if (i)
      return t.flags & 256 ? (ki(t), t.flags &= -257, nu(
        e,
        t,
        b
      )) : t.memoizedState !== null ? (Xi(), t.child = e.child, t.flags |= 128, null) : (Xi(), s = c.fallback, g = t.mode, c = tu(
        { mode: "visible", children: c.children },
        g
      ), s = Rl(
        s,
        g,
        b,
        null
      ), s.flags |= 2, c.return = t, s.return = t, c.sibling = s, t.child = c, zl(t, e.child, null, b), c = t.child, c.memoizedState = rf(b), c.childLanes = af(
        e,
        o,
        b
      ), t.memoizedState = of, Dr(null, c));
    if (ki(t), rd(s)) {
      if (o = s.nextSibling && s.nextSibling.dataset, o) var O = o.dgst;
      return o = O, o !== "" && (c = Error(a(419)), c.stack = "", c.digest = o, hr({ value: c, source: null, stack: null })), nu(
        e,
        t,
        b
      );
    }
    if (it || Tl(e, t, b, !1), o = (b & e.childLanes) !== 0, it || o) {
      if (Yi.current !== null)
        return nu(
          e,
          t,
          b
        );
      if (o = Ie, o !== null && (c = Rg(
        o,
        b
      ), c !== 0 && c !== g.retryLane))
        throw g.retryLane = c, _l(e, c), Ut(o, e, c), nf;
      return od(s) || xu(), nu(
        e,
        t,
        b
      );
    }
    return od(s) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, qe = sn(s.nextSibling), pt = t, Re = !0, $i = null, un = !1, e !== null && Rm(t, e), t = uf(
      t,
      c.children
    ), t.flags |= 134221824, t);
  }
  function qv(e, t, i) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), ja(e.return, t, i);
  }
  function Gv(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && qa(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function iu(e, t, i, o, c, s) {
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
  function cf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var i = t.sibling;
      t.sibling = e.child, e.child = t, t = i;
    }
  }
  function sf(e, t, i) {
    var o = t.pendingProps, c = o.revealOrder, s = o.tail;
    o = o.children;
    var g = St.current;
    if (t.flags & 128)
      return Er(t, g), null;
    var b = (g & 2) !== 0;
    if (b ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, Er(t, g), c === "backwards" && e !== null ? (cf(e), rt(e, t, o, i), cf(e)) : rt(e, t, o, i), o = Re ? vr : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && qv(e, i, t);
        else if (e.tag === 19)
          qv(e, i, t);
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
        i = Gv(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null, cf(t)), iu(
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
          if (e = c.alternate, e !== null && qa(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = i, i = c, c = e;
        }
        iu(
          t,
          !0,
          i,
          null,
          s,
          o
        );
        break;
      case "together":
        iu(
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
        i = Gv(t.child), i === null ? (c = t.child, t.child = null) : (c = i.sibling, i.sibling = null), iu(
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
  function Fv(e, t, i) {
    var o = t.pendingProps;
    return Bi(t, t.type, o.value), rt(e, t, o.children, i), t.child;
  }
  function mi(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), Ji |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (Tl(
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
  function ff(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Pa(e)));
  }
  function i_(e, t, i) {
    switch (t.tag) {
      case 3:
        ua(t, t.stateNode.containerInfo), Bi(t, tt, e.memoizedState.cache), El();
        break;
      case 27:
      case 5:
        Uc(t);
        break;
      case 4:
        ua(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Ps(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return ki(t), t.flags |= 128, null;
          o = Tl(
            e,
            t,
            i,
            !1
          );
          var c = t.child.childLanes;
          return o || (i & c) !== 0 ? Iv(e, t, i) : (ki(t), e = mi(
            e,
            t,
            i
          ), e !== null ? e.sibling : null);
        }
        ki(t);
        break;
      case 19:
        if (t.flags & 128)
          return sf(
            e,
            t,
            i
          );
        if (c = (e.flags & 128) !== 0, o = (i & t.childLanes) !== 0, o || (Tl(
          e,
          t,
          i,
          !1
        ), o = (i & t.childLanes) !== 0), c) {
          if (o)
            return sf(
              e,
              t,
              i
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Er(t, St.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, Hv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        Bi(t, tt, e.memoizedState.cache);
    }
    return mi(e, t, i);
  }
  function Yv(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!ff(e, i) && (t.flags & 128) === 0)
          return it = !1, i_(
            e,
            t,
            i
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, Re && (t.flags & 1048576) !== 0 && _m(t, vr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = Ml(t.elementType), t.type = e, typeof e == "function")
            hs(e) ? (o = Pl(e, o), t.tag = 1, t = Vv(
              null,
              t,
              e,
              o,
              i
            )) : (t.tag = 0, t = lf(
              null,
              t,
              e,
              o,
              i
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === q) {
                t.tag = 11, t = zv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (c === ae) {
                t.tag = 14, t = jv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (c === pe) {
                t.tag = 10, t.type = e, t = Fv(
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
        return lf(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 1:
        return o = t.type, c = Pl(
          o,
          t.pendingProps
        ), Vv(
          e,
          t,
          o,
          c,
          i
        );
      case 3:
        e: {
          if (ua(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          o = t.pendingProps;
          var s = t.memoizedState;
          c = s.element, As(e, t), Rr(t, o, null, i);
          var g = t.memoizedState;
          if (o = g.cache, Bi(t, tt, o), o !== s.cache && Rs(
            t,
            [tt],
            i,
            !0
          ), _r(), o = g.element, s.isDehydrated)
            if (s = {
              element: o,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Bv(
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
              ), hr(c), t = Bv(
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
              for (qe = sn(e.firstChild), pt = t, Re = !0, $i = null, un = !0, i = Hm(
                t,
                null,
                o,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (El(), o === c) {
              t = mi(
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
        return bo(e, t), e === null ? (i = hy(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : Re || (t.stateNode = Zh(
          t.type,
          t.pendingProps,
          On.current,
          t
        )) : t.memoizedState = hy(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Uc(t), e === null && Re && (o = t.stateNode = py(
          t.type,
          t.pendingProps,
          On.current
        ), pt = t, un = !0, c = qe, nl(t.type) ? (ad = c, qe = sn(o.firstChild)) : qe = c), rt(
          e,
          t,
          t.pendingProps.children,
          i
        ), bo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((c = o = qe) && (o = Q_(
          o,
          t.type,
          t.pendingProps,
          un
        ), o !== null ? (t.stateNode = o, pt = t, qe = sn(o.firstChild), un = !1, c = !0) : c = !1), c || Vi(t)), Uc(t), c = t.type, s = t.pendingProps, g = e !== null ? e.memoizedProps : null, o = s.children, Jf(c, s) ? o = null : g !== null && Jf(c, g) && (t.flags |= 32), t.memoizedState !== null && (c = Ls(
          e,
          t,
          Y1,
          null,
          null,
          i
        ), $o._currentValue = c), bo(e, t), rt(e, t, o, i), t.child;
      case 6:
        return e === null && Re && ((e = i = qe) && (i = J_(
          i,
          t.pendingProps,
          un
        ), i !== null ? (t.stateNode = i, pt = t, qe = null, e = !0) : e = !1), e || Vi(t)), null;
      case 13:
        return Iv(e, t, i);
      case 4:
        return ua(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = zl(
          t,
          null,
          o,
          i
        ) : rt(e, t, o, i), t.child;
      case 11:
        return zv(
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
        return Fv(e, t, i);
      case 9:
        return c = t.type._context, o = t.pendingProps.children, Ol(t), c = ht(c), o = o(c), t.flags |= 1, rt(e, t, o, i), t.child;
      case 14:
        return jv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 15:
        return Pv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 19:
        return sf(e, t, i);
      case 31:
        return t_(e, t, i);
      case 22:
        return Hv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return Ol(t), o = ht(tt), e === null ? (c = Ts(), c === null && (c = Ie, s = Es(), c.pooledCache = s, s.refCount++, s !== null && (c.pooledCacheLanes |= i), c = s), t.memoizedState = { parent: o, cache: c }, Ds(t), Bi(t, tt, c)) : ((e.lanes & i) !== 0 && (As(e, t), Rr(t, null, null, i), _r()), c = e.memoizedState, s = t.memoizedState, c.parent !== o ? (c = { parent: o, cache: o }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), Bi(t, tt, o)) : (o = s.cache, Bi(t, tt, o), o !== c.cache && Rs(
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
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Re && Na(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : bo(e, t), rt(e, t, o.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function vi(e) {
    e.flags |= 4;
  }
  function df(e, t, i, o, c) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = i === null ? by(t, o) : by(t, o) && (o.src !== i.src || o.srcSet !== i.srcSet)), s) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Th()) e.flags |= 8192;
        else
          throw Nl = $a, Os;
    } else e.flags &= -16777217;
  }
  function kv(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Cy(t))
      if (Th()) e.flags |= 8192;
      else
        throw Nl = $a, Os;
  }
  function lu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? bg() : 536870912, e.lanes |= t, wo |= t);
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
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, o = 0;
    if (t)
      for (var c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, o |= c.subtreeFlags & 1206910976, o |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        i |= c.lanes | c.childLanes, o |= c.subtreeFlags, o |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= o, e.childLanes = i, t;
  }
  function l_(e, t, i) {
    var o = t.pendingProps;
    switch (xs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return Ge(t), null;
      case 3:
        return i = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), di(tt), Ql(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (go(t) ? vi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Cs())), Ge(t), null;
      case 26:
        var c = t.type, s = t.memoizedState;
        return e === null ? (vi(t), s !== null ? (Ge(t), kv(t, s)) : (Ge(t), df(
          t,
          c,
          null,
          o,
          i
        ))) : s ? s !== e.memoizedState ? (vi(t), Ge(t), kv(t, s)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && vi(t), Ge(t), df(
          t,
          c,
          e,
          o,
          i
        )), null;
      case 27:
        if (ca(t), i = On.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          e = tn.current, go(t) ? Em(t) : (e = py(c, o, i), t.stateNode = e, vi(t));
        }
        return Ge(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ca(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = tn.current, go(t))
            Em(t);
          else {
            var g = Br(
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
            s[vt] = t, s[Nt] = o;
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
        return Ge(t), t.subtreeFlags &= -33554433, df(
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
          if (e = On.current, go(t)) {
            if (e = t.stateNode, i = t.memoizedProps, o = null, c = pt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  o = c.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === i || o !== null && o.suppressHydrationWarning === !0 || Yh(e.nodeValue, i)), e || Vi(t, !0);
          } else
            e = Br(e).createTextNode(
              o
            ), e[vt] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = go(t), i !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[vt] = t;
            } else
              El(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            i = Cs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return Ge(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = go(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(a(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(a(317));
              c[vt] = t;
            } else
              El(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), c = !1;
          } else
            c = Cs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
        }
        return kt(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = o !== null, e = e !== null && e.memoizedState !== null, i && (o = t.child, c = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (c = o.alternate.memoizedState.cachePool.pool), s = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (s = o.memoizedState.cachePool.pool), s !== c && (o.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), lu(t, t.updateQueue), Ge(t), null);
      case 4:
        return Ql(), e === null && kf(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return di(t.type), Ge(t), null;
      case 19:
        if (Hs(t), o = t.memoizedState, o === null) return Ge(t), null;
        if (c = (t.flags & 128) !== 0, s = o.rendering, s === null)
          if (c) Ar(o, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = qa(e), s !== null) {
                  for (t.flags |= 128, Ar(o, !1), e = s.updateQueue, t.updateQueue = e, lu(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    xm(i, e), i = i.sibling;
                  return Er(
                    t,
                    St.current & 1 | 2
                  ), Re && si(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && It() > vu && (t.flags |= 128, c = !0, Ar(o, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = qa(s), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, lu(t, e), Ar(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !s.alternate && !Re)
                return Ge(t), null;
            } else
              2 * It() - o.renderingStartTime > vu && i !== 536870912 && (t.flags |= 128, c = !0, Ar(o, !1), t.lanes = 4194304);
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
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = It(), e.sibling = null, s = St.current, s = c ? s & 1 | 2 : s & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !i || Re ? Er(t, s) : (i = s, Ne(yt, t), Ne(St, i), Et === null && (Et = t)), Re && si(t, o.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return kt(t), js(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), i = t.updateQueue, i !== null && lu(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== i && (t.flags |= 2048), e !== null && Ye(Al), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), di(tt), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function o_(e, t) {
    switch (xs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return di(tt), Ql(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ca(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (kt(t), t.alternate === null)
            throw Error(a(340));
          El();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (kt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(a(340));
          El();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Hs(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ql(), null;
      case 10:
        return di(t.type), null;
      case 22:
      case 23:
        return kt(t), js(), e !== null && Ye(Al), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return di(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xv(e, t) {
    switch (xs(t), t.tag) {
      case 3:
        di(tt), Ql();
        break;
      case 26:
      case 27:
      case 5:
        ca(t);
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
        Hs(t);
        break;
      case 10:
        di(t.type);
        break;
      case 22:
      case 23:
        kt(t), js(), e !== null && Ye(Al);
        break;
      case 24:
        di(tt);
    }
  }
  function Mr(e, t) {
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
    } catch (b) {
      Le(t, t.return, b);
    }
  }
  function Ki(e, t, i) {
    try {
      var o = t.updateQueue, c = o !== null ? o.lastEffect : null;
      if (c !== null) {
        var s = c.next;
        o = s;
        do {
          if ((o.tag & e) === e) {
            var g = o.inst, b = g.destroy;
            if (b !== void 0) {
              g.destroy = void 0, c = t;
              var O = i, P = b;
              try {
                P();
              } catch (I) {
                Le(
                  c,
                  O,
                  I
                );
              }
            }
          }
          o = o.next;
        } while (o !== s);
      }
    } catch (I) {
      Le(t, t.return, I);
    }
  }
  function Kv(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        Lm(t, i);
      } catch (o) {
        Le(e, e.return, o);
      }
    }
  }
  function Zv(e, t, i) {
    i.props = Pl(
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
            (c.ref === null || c.ref.name !== s) && (c.ref = iy(s)), o = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Jt(e);
              v(
                e.child,
                !1,
                K_,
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
    } catch (b) {
      Le(e, t, b);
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
  function ou(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        cy(
          e.stateNode,
          t[i]
        );
  }
  function Qv(e) {
    for (var t = e.return; t !== null && (gf(t) && cy(e.stateNode, t.stateNode), !pf(t)); )
      t = t.return;
  }
  function Nr(e) {
    for (var t = e.return; t !== null && (gf(t) && Z_(e.stateNode, t.stateNode), !pf(t)); )
      t = t.return;
  }
  function pf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function gf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function mf(e) {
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
  function vf(e, t, i) {
    try {
      var o = e.stateNode;
      M_(o, e.type, i, t), o[Nt] = t;
    } catch (c) {
      Le(e, e.return, c);
    }
  }
  function Jv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && nl(e.type) || e.tag === 4;
  }
  function hf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jv(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && nl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function yf(e, t, i, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(c, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(c), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Dn)), ou(e, o), ze = !0;
    else if (c !== 4 && (c === 27 && (ou(e, o), o = null, nl(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
      for (yf(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        yf(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function ru(e, t, i, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? i.insertBefore(c, t) : i.appendChild(c), ou(e, o), ze = !0;
    else if (c !== 4 && (c === 27 && (ou(e, o), o = null, nl(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (ru(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        ru(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function Wv(e) {
    var t = e.stateNode, i = e.memoizedProps;
    try {
      for (var o = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      bt(t, o, i), t[vt] = e, t[Nt] = i;
    } catch (s) {
      Le(e, e.return, s);
    }
  }
  var au = !1, Xt = null;
  function eh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (au = !0);
  }
  var zn = null;
  function th() {
    var e = zn;
    return zn = null, e;
  }
  var jt = 0;
  function Co(e, t, i, o, c) {
    return jt = 0, nh(
      e.child,
      t,
      i,
      o,
      c
    );
  }
  function nh(e, t, i, o, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (o !== null) {
          var b = td(g);
          o.push(b), b.view && (s = !0);
        } else
          s || td(g).view && (s = !0);
        au = !0, ty(
          g,
          jt === 0 ? t : t + "_" + jt,
          i
        ), jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || nh(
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
      e.tag === 5 ? ny(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || jn(
        e.child,
        t
      )), e = e.sibling;
  }
  function uu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (uu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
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
  function Sf(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, o = e.memoizedProps, c = ai(o, i), s = ui(
        o.default,
        i.paired ? o.share : o.enter
      );
      s !== "none" ? Co(e, c, s, null, !1) ? (uu(e), i.paired || t || Ao(e, o.onEnter)) : jn(e.child, !1) : uu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Sf(e, t), e = e.sibling;
    else uu(e);
  }
  function xf(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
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
                  ) ? (s = e.stateNode, c.paired = s, s.paired = c, Ao(e, i.onShare)) : jn(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            xf(e);
          }
          e = e.sibling;
        }
    }
  }
  function bf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, i = ai(t, e.stateNode), o = Xt !== null ? Xt.get(i) : void 0, c = ui(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      c !== "none" && (Co(e, i, c, null, !1) ? o !== void 0 ? (c = e.stateNode, o.paired = c, c.paired = o, Xt.delete(i), Ao(e, t.onShare)) : Ao(e, t.onExit) : jn(e.child, !1)), Xt !== null && xf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        bf(e), e = e.sibling;
    else
      Xt !== null && xf(e);
  }
  function ih(e) {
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
        (e.subtreeFlags & 33554432) !== 0 && ih(e);
      e = e.sibling;
    }
  }
  function Cf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, jn(e.child, !1));
          }
          Cf(e);
        }
        e = e.sibling;
      }
  }
  function cu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, jn(e.child, !1), Cf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        cu(e), e = e.sibling;
    else Cf(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? jn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && lh(e), e = e.sibling;
  }
  function _f(e, t, i, o, c, s, g) {
    for (var b = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (s !== null && jt < s.length) {
          var P = s[jt], I = td(O);
          (P.view || I.view) && (b = !0);
          var Y;
          if (Y = (e.flags & 4) === 0)
            if (I.clip) Y = !0;
            else {
              Y = P.rect;
              var M = I.rect;
              Y = Y.y !== M.y || Y.x !== M.x || Y.height !== M.height || Y.width !== M.width;
            }
          Y && (e.flags |= 4), I.abs ? I = !P.abs : (P = P.rect, I = I.rect, I = P.height !== I.height || P.width !== I.width), I && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && ty(
          O,
          jt === 0 ? i : i + "_" + jt,
          c
        ), b && (e.flags & 4) !== 0 || (zn === null && (zn = []), zn.push(
          O,
          jt === 0 ? o : o + "_" + jt,
          t.memoizedProps
        )), jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : _f(
        e,
        t.child,
        i,
        o,
        c,
        s,
        g
      ) && (b = !0));
      t = t.sibling;
    }
    return b;
  }
  function oh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, o = e.stateNode, c = ai(i, o), s = ui(i.default, i.update), g;
        g = e.memoizedState, e.memoizedState = null, o = e;
        var b = e.child;
        jt = 0, c = _f(
          o,
          b,
          c,
          c,
          s,
          g,
          !1
        ), (e.flags & 4) !== 0 && c && Ao(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && oh(e);
      e = e.sibling;
    }
  }
  var gt = !1, He = !1, Pn = !1, Rf = !1, rh = typeof WeakSet == "function" ? WeakSet : Set, mt = null, Hn = !1, zr = !1, su = !1, Ef = !1;
  function r_(e, t, i) {
    if (e = e.containerInfo, Zf = Vo, e = sm(e), ss(e)) {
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
            var b = 0, O = -1, P = -1, I = 0, Y = 0, M = e, V = null;
            t: for (; ; ) {
              for (var W; M !== o || s !== 0 && M.nodeType !== 3 || (O = b + s), M !== g || c !== 0 && M.nodeType !== 3 || (P = b + c), M.nodeType === 3 && (b += M.nodeValue.length), (W = M.firstChild) !== null; )
                V = M, M = W;
              for (; ; ) {
                if (M === e) break t;
                if (V === o && ++I === s && (O = b), V === g && ++Y === c && (P = b), (W = M.nextSibling) !== null) break;
                M = V, V = M.parentNode;
              }
              M = W;
            }
            o = O === -1 || P === -1 ? null : { start: O, end: P };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Qf = { focusedElem: e, selectionRange: o }, Vo = !1, i = (i & 335544064) === i, mt = t, t = i ? 9270 : 1024; mt !== null; ) {
      if (e = mt, i && (o = e.deletions, o !== null))
        for (s = 0; s < o.length; s++)
          i && bf(o[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && eh(e), fu(i);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && i && bf(o), fu(i);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            i && eh(e), fu(i);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, mt = o) : (i && ih(e), fu(i));
      }
    }
    Xt = null;
  }
  function fu(e) {
    for (; mt !== null; ) {
      var t = mt, i = e, o = t.alternate, c = t.flags;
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
              var g = Pl(
                t.type,
                c
              );
              i = s.getSnapshotBeforeUpdate(
                g,
                o
              ), s.__reactInternalSnapshotBeforeUpdate = i;
            } catch (b) {
              Le(t, t.return, b);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, i = o.nodeType, i === 9)
              ld(o);
            else if (i === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ld(o);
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
        o.return = t.return, mt = o;
        break;
      }
      mt = t.return;
    }
  }
  function ah(e, t, i) {
    var o = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Un(e, i), o & 4 && Mr(5, i);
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
            var c = Pl(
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
        o & 64 && Kv(i), o & 512 && Nn(i, i.return);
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
            Lm(e, t);
          } catch (g) {
            Le(i, i.return, g);
          }
        }
        break;
      case 27:
        t === null && o & 4 && Wv(i);
      case 26:
      case 5:
        Un(e, i), t === null && o & 4 && mf(i), o & 512 && Nn(i, i.return);
        break;
      case 12:
        Un(e, i);
        break;
      case 31:
        Un(e, i), o & 4 && fh(e, i);
        break;
      case 13:
        Un(e, i), o & 4 && dh(e, i), o & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = y_.bind(
          null,
          i
        ), W_(e, i))));
        break;
      case 22:
        if (o = i.memoizedState !== null || gt, !o) {
          var s = t !== null && t.memoizedState !== null || He;
          t = gt, c = He, gt = o, (He = s) && !c ? (o = 2, (i.subtreeFlags & 8772) !== 0 && (o |= 1), Cn(
            e,
            i,
            o
          )) : Un(e, i), gt = t, He = c;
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
  function wf(e, t) {
    for (e = e.child; e !== null; )
      uh(e, t), e = e.sibling;
  }
  function uh(e, t) {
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
        Tf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (O) {
          Le(e, e.return, O);
        }
        break;
      case 18:
        try {
          var b = e.stateNode;
          t ? ey(b, !0) : ey(e.stateNode, !1);
        } catch (O) {
          Le(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && wf(e, t);
        break;
      default:
        wf(e, t);
    }
  }
  function Tf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, o = t;
          switch (i.tag) {
            case 4:
              uh(i, o);
              break e;
            case 22:
              i.memoizedState === null && Tf(i, o);
              break e;
            default:
              Tf(i, o);
          }
        }
        e = e.sibling;
      }
  }
  function ch(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ch(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && va(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ke = null, Pt = !1;
  function xn(e, t, i) {
    for (i = i.child; i !== null; )
      sh(e, t, i), i = i.sibling;
  }
  function sh(e, t, i) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(nr, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        He || xt(i, t), xn(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !He && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        He || xt(i, t), Nr(i);
        var o = ke, c = Pt;
        nl(i.type) && (ke = i.stateNode, Pt = !1), xn(
          e,
          t,
          i
        ), gy(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), ke = o, Pt = c;
        break;
      case 5:
        He || xt(i, t), Nr(i);
      case 6:
        if (i.tag === 6 && Nr(i), o = ke, c = Pt, ke = null, xn(
          e,
          t,
          i
        ), ke = o, Pt = c, ke !== null)
          if (Pt)
            try {
              (ke.nodeType === 9 ? ke.body : ke.nodeName === "HTML" ? ke.ownerDocument.body : ke).removeChild(i.stateNode), ze = !0;
            } catch (s) {
              Le(
                i,
                t,
                s
              );
            }
          else
            try {
              ke.removeChild(i.stateNode), ze = !0;
            } catch (s) {
              Le(
                i,
                t,
                s
              );
            }
        break;
      case 18:
        ke !== null && (Pt ? (e = ke, Wh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), Bo(e)) : Wh(ke, i.stateNode));
        break;
      case 4:
        o = ke, c = Pt, ke = i.stateNode.containerInfo, Pt = !0, xn(
          e,
          t,
          i
        ), ke = o, Pt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ki(2, i, t), He || Ki(4, i, t), xn(
          e,
          t,
          i
        );
        break;
      case 1:
        He || (xt(i, t), o = i.stateNode, typeof o.componentWillUnmount == "function" && Zv(
          i,
          t,
          o
        )), xn(
          e,
          t,
          i
        );
        break;
      case 21:
        xn(
          e,
          t,
          i
        );
        break;
      case 22:
        He = (o = He) || i.memoizedState !== null, xn(
          e,
          t,
          i
        ), He = o;
        break;
      case 30:
        xt(i, t), xn(
          e,
          t,
          i
        );
        break;
      case 7:
        He || xt(i, t), xn(
          e,
          t,
          i
        );
        break;
      default:
        xn(
          e,
          t,
          i
        );
    }
  }
  function fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Bo(e);
      } catch (i) {
        Le(t, t.return, i);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Bo(e);
      } catch (i) {
        Le(t, t.return, i);
      }
  }
  function a_(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new rh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new rh()), t;
      default:
        throw Error(a(435, e.tag));
    }
  }
  function du(e, t) {
    var i = a_(e);
    t.forEach(function(o) {
      if (!i.has(o)) {
        i.add(o);
        var c = S_.bind(null, e, o);
        o.then(c, c);
      }
    });
  }
  function Dt(e, t, i) {
    var o = t.deletions;
    if (o !== null)
      for (var c = 0; c < o.length; c++) {
        var s = o[c], g = e, b = t, O = b;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (nl(O.type)) {
                ke = O.stateNode, Pt = !1;
                break e;
              }
              break;
            case 5:
              ke = O.stateNode, Pt = !1;
              break e;
            case 3:
            case 4:
              ke = O.stateNode.containerInfo, Pt = !0;
              break e;
          }
          O = O.return;
        }
        if (ke === null) throw Error(a(160));
        sh(g, b, s), ke = null, Pt = !1, g = s.alternate, g !== null && (g.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ph(t, e, i), t = t.sibling;
  }
  var bn = null;
  function ph(e, t, i) {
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
        Dt(t, e, i), At(e), c & 4 && (Ki(3, e, e.return), Mr(3, e), Ki(5, e, e.return));
        break;
      case 1:
        Dt(t, e, i), At(e), c & 512 && (He || o === null || xt(o, o.return)), c & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (s = bn, Dt(t, e, i), At(e), c & 512 && (He || o === null || xt(o, o.return)), c & 4)
          if (c = o !== null ? o.memoizedState : null, i = e.memoizedState, o === null)
            if (i === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = Zh(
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
                        o = c.getElementsByTagName("title")[0], (!o || o[or] || o[vt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = c.createElement(t), c.head.insertBefore(
                          o,
                          c.querySelector("head > title")
                        )), bt(o, t, i), o[vt] = e, dt(o), t = o;
                        break e;
                      case "link":
                        if (s = xy(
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
                        if (s = xy(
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
                gt || fd(s, e.type, e.stateNode);
            else
              e.stateNode = Sy(
                s,
                i,
                e.memoizedProps
              );
          else
            c !== i ? (c === null ? (t = o.stateNode, t === null || He || t.parentNode.removeChild(t)) : c.count--, i === null ? gt || fd(s, e.type, e.stateNode) : Sy(s, i, e.memoizedProps)) : i === null && e.stateNode !== null && vf(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        Dt(t, e, i), At(e), c & 512 && (He || o === null || xt(o, o.return)), o !== null && c & 4 && vf(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (s = Pn, Pn = !1, Dt(t, e, i), Pn = s, At(e), c & 512 && (He || o === null || xt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            io(t, ""), ze = !0;
          } catch (I) {
            Le(e, e.return, I);
          }
        }
        c & 4 && e.stateNode != null && (t = e.memoizedProps, vf(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), c & 1024 && (Rf = !0);
        break;
      case 6:
        if (Dt(t, e, i), At(e), c & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, ze = !0;
          } catch (I) {
            Le(e, e.return, I);
          }
        }
        break;
      case 3:
        if (ze = !1, Tu = null, s = bn, bn = Ir(t.containerInfo), Dt(t, e, i), bn = s, At(e), c & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Bo(t.containerInfo);
          } catch (I) {
            Le(e, e.return, I);
          }
        Rf && (Rf = !1, gh(e)), ze = !1;
        break;
      case 4:
        c = Pn, Pn = gt, o = jg(), s = bn, bn = Ir(
          e.stateNode.containerInfo
        ), Dt(t, e, i), At(e), bn = s, ze && zr && (su = !0), ze = o, Pn = c;
        break;
      case 12:
        Dt(t, e, i), At(e);
        break;
      case 31:
        Dt(t, e, i), At(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 13:
        Dt(t, e, i), At(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (mu = It()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, g = o !== null && o.memoizedState !== null;
        var b = gt, O = He, P = Pn;
        gt = b || s, Pn = P || s, He = O || g, Dt(t, e, i), He = O, Pn = P, gt = b, At(e), c & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || o === null || g || gt || He || (t = g || He, i = gt, o = He, gt = s || gt, He = t, Zi(e, 2), gt = i, He = o), !s && Pn || wf(e, s)), c & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, du(e, i))));
        break;
      case 19:
        Dt(t, e, i), At(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 30:
        c & 512 && (He || o === null || xt(o, o.return)), c = jg(), s = zr, g = (i & 335544064) === i, b = e.memoizedProps, zr = g && ui(
          b.default,
          b.update
        ) !== "none", Dt(t, e, i), At(e), g && o !== null && ze && (e.flags |= 4), zr = s, ze = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (He || o === null || xt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        Dt(t, e, i), At(e);
    }
  }
  function At(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var i, o = e.return; o !== null; ) {
          if (Jv(o)) {
            i = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var c = e.return; c !== null; ) {
          if (gf(c)) {
            var s = c.stateNode;
            o === null ? o = [s] : o.push(s);
          }
          if (pf(c)) break;
          c = c.return;
        }
        var g = o;
        if (i == null) throw Error(a(160));
        switch (i.tag) {
          case 27:
            var b = i.stateNode, O = hf(e);
            ru(
              e,
              O,
              b,
              g
            );
            break;
          case 5:
            var P = i.stateNode;
            i.flags & 32 && (io(P, ""), i.flags &= -33);
            var I = hf(e);
            ru(
              e,
              I,
              P,
              g
            );
            break;
          case 3:
          case 4:
            var Y = i.stateNode.containerInfo, M = hf(e);
            yf(
              e,
              M,
              Y,
              g
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (V) {
        Le(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        gh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Vo = !0, t.reset(), Vo = !1), e = e.sibling;
      }
  }
  function _o(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        mh(t, e), t = t.sibling;
    else oh(t);
  }
  function mh(e, t) {
    var i = e.alternate;
    if (i === null) Sf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ef = Hn = !1, th(), _o(t, e), !Hn && !su) {
            if (e = zn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                i = e[o];
                var c = e[o + 1];
                ny(i, e[o + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), Ef = !0;
          }
          zn = null;
          break;
        case 5:
          _o(t, e);
          break;
        case 4:
          o = Hn, Hn = !1, _o(t, e), Hn && (su = !0), Hn = o;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? Sf(e, !1) : _o(t, e));
          break;
        case 30:
          o = Hn, c = th(), Hn = !1, _o(t, e), Hn && (e.flags |= 4);
          var s = e.memoizedProps, g = e.stateNode;
          t = ai(s, g), g = ai(i.memoizedProps, g);
          var b = ui(s.default, s.update);
          b === "none" ? t = !1 : (s = i.memoizedState, i.memoizedState = null, i = e.child, jt = 0, t = _f(
            e,
            i,
            t,
            g,
            b,
            s,
            !0
          ), jt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ao(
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
        ah(e, t.alternate, t), t = t.sibling;
  }
  function Zi(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, o = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ki(4, i, i.return), Zi(
            i,
            o
          );
          break;
        case 1:
          xt(i, i.return);
          var c = i.stateNode;
          typeof c.componentWillUnmount == "function" && Zv(
            i,
            i.return,
            c
          ), Zi(
            i,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && gy(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          xt(i, i.return), i.tag !== 5 && i.tag !== 27 || Nr(i), Zi(
            i,
            o
          );
          break;
        case 6:
          Nr(i);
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
  function Cn(e, t, i) {
    for (i = (t.subtreeFlags & 8772) !== 0 ? i : i & -2, t = t.child; t !== null; ) {
      var o = t.alternate, c = e, s = t, g = s.flags, b = (i & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Cn(
            c,
            s,
            i
          ), Mr(4, s);
          break;
        case 1:
          if (Cn(
            c,
            s,
            i
          ), o = s, c = o.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (I) {
              Le(o, o.return, I);
            }
          if (o = s, c = o.updateQueue, c !== null) {
            var O = o.stateNode;
            try {
              var P = c.shared.hiddenCallbacks;
              if (P !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < P.length; c++)
                  Um(P[c], O);
            } catch (I) {
              Le(o, o.return, I);
            }
          }
          b && g & 64 && Kv(s), Nn(s, s.return);
          break;
        case 27:
          (i & 2) !== 0 && Wv(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || Qv(s), Cn(
            c,
            s,
            i
          ), b && o === null && g & 4 && mf(s), Nn(s, s.return);
          break;
        case 6:
          Qv(s);
          break;
        case 26:
          O = s.stateNode, s.memoizedState !== null || O === null || gt || fd(
            Ir(O.ownerDocument),
            s.type,
            O
          ), Cn(
            c,
            s,
            i
          ), b && o === null && g & 4 && mf(s), Nn(s, s.return);
          break;
        case 12:
          Cn(
            c,
            s,
            i
          );
          break;
        case 31:
          Cn(
            c,
            s,
            i
          ), b && g & 4 && fh(c, s);
          break;
        case 13:
          Cn(
            c,
            s,
            i
          ), b && g & 4 && dh(c, s);
          break;
        case 22:
          s.memoizedState === null && Cn(
            c,
            s,
            i
          ), Nn(s, s.return);
          break;
        case 30:
          Cn(
            c,
            s,
            i
          ), Nn(s, s.return);
          break;
        case 7:
          Nn(s, s.return);
        default:
          Cn(
            c,
            s,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Of(e, t) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && yr(i));
  }
  function Df(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && yr(e));
  }
  function cn(e, t, i, o) {
    var c = (i & 335544064) === i;
    if (t.subtreeFlags & (c ? 10262 : 10256))
      for (t = t.child; t !== null; )
        vh(
          e,
          t,
          i,
          o
        ), t = t.sibling;
    else c && lh(t);
  }
  function vh(e, t, i, o) {
    var c = (i & 335544064) === i;
    c && t.alternate === null && t.return !== null && t.return.alternate !== null && cu(t);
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
        ), s & 2048 && Mr(9, t);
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
        ), c && Ef && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && yr(s)));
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
            var g = t.memoizedProps, b = g.id, O = g.onPostCommit;
            typeof O == "function" && O(
              b,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (P) {
            Le(t, t.return, P);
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
        g = t.stateNode, b = t.alternate, t.memoizedState !== null ? (c && b !== null && b.memoizedState === null && cu(b), g._visibility & 2 ? cn(
          e,
          t,
          i,
          o
        ) : jr(
          e,
          t
        )) : (c && b !== null && b.memoizedState !== null && cu(t), g._visibility & 2 ? cn(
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
        ))), s & 2048 && Of(b, t);
        break;
      case 24:
        cn(
          e,
          t,
          i,
          o
        ), s & 2048 && Df(t.alternate, t);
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
      var s = e, g = t, b = i, O = o, P = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Ro(
            s,
            g,
            b,
            O,
            c
          ), Mr(8, g);
          break;
        case 23:
          break;
        case 22:
          var I = g.stateNode;
          g.memoizedState !== null ? I._visibility & 2 ? Ro(
            s,
            g,
            b,
            O,
            c
          ) : jr(
            s,
            g
          ) : (I._visibility |= 2, Ro(
            s,
            g,
            b,
            O,
            c
          )), c && P & 2048 && Of(
            g.alternate,
            g
          );
          break;
        case 24:
          Ro(
            s,
            g,
            b,
            O,
            c
          ), c && P & 2048 && Df(g.alternate, g);
          break;
        default:
          Ro(
            s,
            g,
            b,
            O,
            c
          );
      }
      t = t.sibling;
    }
  }
  function jr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var i = e, o = t, c = o.flags;
        switch (o.tag) {
          case 22:
            jr(i, o), c & 2048 && Of(
              o.alternate,
              o
            );
            break;
          case 24:
            jr(i, o), c & 2048 && Df(o.alternate, o);
            break;
          default:
            jr(i, o);
        }
        t = t.sibling;
      }
  }
  var Hl = 8192;
  function Ul(e, t, i) {
    if (e.subtreeFlags & Hl)
      for (e = e.child; e !== null; )
        hh(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function hh(e, t, i) {
    switch (e.tag) {
      case 26:
        Ul(
          e,
          t,
          i
        ), e.flags & Hl && (e.memoizedState !== null ? pR(
          i,
          bn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Ry(i, e)));
        break;
      case 5:
        Ul(
          e,
          t,
          i
        ), e.flags & Hl && (e = e.stateNode, (t & 335544128) === t && Ry(i, e));
        break;
      case 3:
      case 4:
        var o = bn;
        bn = Ir(e.stateNode.containerInfo), Ul(
          e,
          t,
          i
        ), bn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Hl, Hl = 16777216, Ul(
          e,
          t,
          i
        ), Hl = o) : Ul(
          e,
          t,
          i
        ));
        break;
      case 30:
        if ((e.flags & Hl) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var c = e.stateNode;
          c.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(o, c);
        }
        Ul(
          e,
          t,
          i
        );
        break;
      default:
        Ul(
          e,
          t,
          i
        );
    }
  }
  function yh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Pr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          mt = o, xh(
            o,
            e
          );
        }
      yh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sh(e), e = e.sibling;
  }
  function Sh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Pr(e), e.flags & 2048 && Ki(9, e, e.return);
        break;
      case 3:
        Pr(e);
        break;
      case 12:
        Pr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, pu(e)) : Pr(e);
        break;
      default:
        Pr(e);
    }
  }
  function pu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          mt = o, xh(
            o,
            e
          );
        }
      yh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ki(8, t, t.return), pu(t);
          break;
        case 22:
          i = t.stateNode, i._visibility & 2 && (i._visibility &= -3, pu(t));
          break;
        default:
          pu(t);
      }
      e = e.sibling;
    }
  }
  function xh(e, t) {
    for (; mt !== null; ) {
      var i = mt;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ki(8, i, t);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var o = i.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          yr(i.memoizedState.cache);
      }
      if (o = i.child, o !== null) o.return = i, mt = o;
      else
        e: for (i = e; mt !== null; ) {
          o = mt;
          var c = o.sibling, s = o.return;
          if (ch(o), o === i) {
            mt = null;
            break e;
          }
          if (c !== null) {
            c.return = s, mt = c;
            break e;
          }
          mt = s;
        }
    }
  }
  var u_ = {
    getCacheForType: function(e) {
      var t = ht(tt), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return ht(tt).controller.signal;
    }
  }, c_ = typeof WeakMap == "function" ? WeakMap : Map, je = 0, Ie = null, we = null, De = 0, Ue = 0, Kt = null, Qi = !1, Eo = !1, Af = !1, hi = 0, Ze = 0, Ji = 0, Ll = 0, gu = 0, Zt = 0, wo = 0, Hr = null, Ht = null, Mf = !1, mu = 0, bh = 0, vu = 1 / 0, hu = null, Wi = null, Xe = 0, _n = null, $l = null, Ln = 0, Nf = 0, zf = null, Ch = null, To = null, Oo = null, Do = null, Ur = 0, yu = null;
  function Qt() {
    return (je & 2) !== 0 && De !== 0 ? De & -De : Q.T !== null ? qf() : Eg();
  }
  function _h() {
    if (Zt === 0)
      if ((De & 536870912) === 0 || Re) {
        var e = da;
        da <<= 1, (da & 3932160) === 0 && (da = 262144), Zt = e;
      } else Zt = 536870912;
    return e = yt.current, e !== null && (e.flags |= 32), Zt;
  }
  function Ao(e, t) {
    if (t != null) {
      var i = e.stateNode, o = i.ref;
      o === null && (o = i.ref = iy(
        ai(e.memoizedProps, i)
      )), Oo === null && (Oo = []), Oo.push(t.bind(null, o));
    }
  }
  function Ut(e, t, i) {
    (e === Ie && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Mo(e, 0), el(
      e,
      De,
      Zt,
      !1
    )), lr(e, i), ((je & 2) === 0 || e !== Ie) && (e === Ie && ((je & 2) === 0 && (Ll |= i), Ze === 4 && el(
      e,
      De,
      Zt,
      !1
    )), $n(e));
  }
  function Rh(e, t, i) {
    if ((je & 6) !== 0) throw Error(a(327));
    var o = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ir(e, t), c = o ? d_(e, t) : Pf(e, t, !0), s = o;
    do {
      if (c === 0) {
        Eo && !o && el(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, s && !s_(i)) {
          c = Pf(e, t, !1), s = !1;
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
              var b = e;
              c = Hr;
              var O = b.current.memoizedState.isDehydrated;
              if (O && (Mo(b, g).flags |= 256), g = Pf(
                b,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (Af && !O) {
                  b.errorRecoveryDisabledLanes |= s, Ll |= s, c = 4;
                  break e;
                }
                s = Ht, Ht = c, s !== null && (Ht === null ? Ht = s : Ht.push.apply(
                  Ht,
                  s
                ));
              }
              c = g;
            }
            if (s = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Mo(e, 0), el(e, t, 0, !0);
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
                Zt,
                !Qi
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (c = mu + 300 - It(), 10 < c)) {
            if (el(
              o,
              t,
              Zt,
              !Qi
            ), ga(o, 0, !0) !== 0) break e;
            Ln = t, o.timeoutHandle = ed(
              Eh.bind(
                null,
                o,
                i,
                Ht,
                hu,
                Mf,
                t,
                Zt,
                Ll,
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
          Eh(
            o,
            i,
            Ht,
            hu,
            Mf,
            t,
            Zt,
            Ll,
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
  function Eh(e, t, i, o, c, s, g, b, O, P, I, Y, M, V) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, ce = (s & 335544064) === s;
    if (Y = null, (ce || W & 8192 || (W & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Dn
    }, Xt = null, hh(
      t,
      s,
      Y
    ), ce && (W = Y, ce = e.containerInfo, ce = (ce.nodeType === 9 ? ce : ce.ownerDocument).__reactViewTransition, ce != null && (W.count++, W.waitingForViewTransition = !0, W = Fr.bind(W), ce.finished.then(W, W))), W = (s & 62914560) === s ? mu - It() : (s & 4194048) === s ? bh - It() : 0, W = gR(
      Y,
      W
    ), W !== null)) {
      Ln = s, e.cancelPendingCommit = W(
        zh.bind(
          null,
          e,
          t,
          s,
          i,
          o,
          c,
          g,
          b,
          O,
          P,
          I,
          Y,
          null,
          M,
          V
        )
      ), el(e, s, g, !P);
      return;
    }
    zh(
      e,
      t,
      s,
      i,
      o,
      c,
      g,
      b,
      O,
      P,
      I,
      Y
    );
  }
  function s_(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var o = 0; o < i.length; o++) {
          var c = i[o], s = c.getSnapshot;
          c = c.value;
          try {
            if (!Yt(s(), c)) return !1;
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
    t = xg(e, t), t &= ~gu, t &= ~Ll, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var s = 31 - Gt(c), g = 1 << s;
      o[s] = -1, c &= ~g;
    }
    i !== 0 && Cg(e, i, t);
  }
  function Su() {
    return (je & 6) === 0 ? (Lr(0), !1) : !0;
  }
  function jf() {
    if (we !== null) {
      if (Ue === 0)
        var e = we.return;
      else
        e = we, fi = wl = null, Bs(e), ho = null, br = 0, e = we;
      for (; e !== null; )
        Xv(e.alternate, e), e = e.return;
      we = null;
    }
  }
  function Mo(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, j_(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), Ln = 0, jf(), Ie = e, we = i = ci(e.current, null), De = t, Ue = 0, Kt = null, Qi = !1, Eo = ir(e, t), Af = !1, wo = Zt = gu = Ll = Ji = Ze = 0, Ht = Hr = null, Mf = !1, hi = xg(e, t), Ta(), i;
  }
  function wh(e, t) {
    Ce = null, Q.H = Ja, t === vo || t === La ? (t = zm(), Ue = 3) : t === Os ? (t = zm(), Ue = 4) : Ue = t === nf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, we === null && (Ze = 1, Wa(
      e,
      on(t, e.current)
    ));
  }
  function Th() {
    var e = yt.current;
    return e === null ? !0 : (De & 4194048) === De ? Et === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === Et : !1;
  }
  function Oh() {
    var e = Q.H;
    return Q.H = Ja, e === null ? Ja : e;
  }
  function Dh() {
    var e = Q.A;
    return Q.A = u_, e;
  }
  function xu() {
    Ze = 4, Qi || (De & 4194048) !== De && yt.current !== null || (Eo = !0), (Ji & 134217727) === 0 && (Ll & 134217727) === 0 || Ie === null || el(
      Ie,
      De,
      Zt,
      !1
    );
  }
  function Pf(e, t, i) {
    var o = je;
    je |= 2;
    var c = Oh(), s = Dh();
    (Ie !== e || De !== t) && (hu = null, Mo(e, t)), t = !1;
    var g = Ze;
    e: do
      try {
        if (Ue !== 0 && we !== null) {
          var b = we, O = Kt;
          switch (Ue) {
            case 8:
              jf(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              yt.current === null && (t = !0);
              var P = Ue;
              if (Ue = 0, Kt = null, No(e, b, O, P), i && Eo) {
                g = 0;
                break e;
              }
              break;
            default:
              P = Ue, Ue = 0, Kt = null, No(e, b, O, P);
          }
        }
        f_(), g = Ze;
        break;
      } catch (I) {
        wh(e, I);
      }
    while (!0);
    return t && e.shellSuspendCounter++, fi = wl = null, je = o, Q.H = c, Q.A = s, we === null && (Ie = null, De = 0, Ta()), g;
  }
  function f_() {
    for (; we !== null; ) Ah(we);
  }
  function d_(e, t) {
    var i = je;
    je |= 2;
    var o = Oh(), c = Dh();
    Ie !== e || De !== t ? (hu = null, vu = It() + 500, Mo(e, t)) : Eo = ir(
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
              if (Mm(s)) {
                Ue = 0, Kt = null, Mh(t);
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
              Mm(s) ? (Ue = 0, Kt = null, Mh(t)) : (Ue = 0, Kt = null, No(e, t, s, 7));
              break;
            case 5:
              var g = null;
              switch (we.tag) {
                case 26:
                  g = we.memoizedState;
                case 5:
                case 27:
                  var b = we;
                  if (g ? Cy(g) : b.stateNode.complete) {
                    Ue = 0, Kt = null;
                    var O = b.sibling;
                    if (O !== null) we = O;
                    else {
                      var P = b.return;
                      P !== null ? (we = P, bu(P)) : we = null;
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
              jf(), Ze = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        p_();
        break;
      } catch (I) {
        wh(e, I);
      }
    while (!0);
    return fi = wl = null, Q.H = o, Q.A = c, je = i, we !== null ? 0 : (Ie = null, De = 0, Ta(), Ze);
  }
  function p_() {
    for (; we !== null && !AC(); )
      Ah(we);
  }
  function Ah(e) {
    var t = Yv(e.alternate, e, hi);
    e.memoizedProps = e.pendingProps, t === null ? bu(e) : we = t;
  }
  function Mh(e) {
    var t = e, i = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = $v(
          i,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = $v(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Bs(t);
        var o = t;
        o === pt && (Re ? (za(o), o.tag === 5 && o.stateNode != null && (qe = o.stateNode)) : (za(o), Re = !0));
      default:
        Xv(i, t), t = we = xm(t, hi), t = Yv(i, t, hi);
    }
    e.memoizedProps = e.pendingProps, t === null ? bu(e) : we = t;
  }
  function No(e, t, i, o) {
    fi = wl = null, Bs(t), ho = null, br = 0;
    var c = t.return;
    try {
      if (e_(
        e,
        c,
        t,
        i,
        De
      )) {
        Ze = 1, Wa(
          e,
          on(i, e.current)
        ), we = null;
        return;
      }
    } catch (s) {
      if (c !== null) throw we = c, s;
      Ze = 1, Wa(
        e,
        on(i, e.current)
      ), we = null;
      return;
    }
    t.flags & 32768 ? (Re || o === 1 ? e = !0 : Eo || (De & 536870912) !== 0 ? e = !1 : (Qi = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = yt.current, o !== null && o.tag === 13 && (o.flags |= 16384))), Nh(t, e)) : bu(t);
  }
  function bu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Nh(
          t,
          Qi
        );
        return;
      }
      e = t.return;
      var i = l_(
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
  function Nh(e, t) {
    do {
      var i = o_(e.alternate, e);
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
  function zh(e, t, i, o, c, s, g, b, O, P, I, Y) {
    e.cancelPendingCommit = null;
    do
      Cu();
    while (Xe !== 0);
    if ((je & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === Ie && (we = Ie = null, De = 0), $l = t, _n = e, Ln = i, zf = c, Ch = o, g_(
        e,
        t,
        i,
        g,
        b,
        O,
        Y
      );
    }
  }
  function g_(e, t, i, o, c, s, g) {
    var b = t.lanes | t.childLanes;
    if (Nf = b, b |= ms, VC(
      e,
      i,
      b,
      o,
      c,
      s
    ), Oo = null, (i & 335544064) === i ? (Do = I1(e), o = 10262) : (Do = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, x_(sa, function() {
      return $f(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), au = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = Q.T, Q.T = null, c = oe.p, oe.p = 2, s = je, je |= 4;
      try {
        r_(e, t, i);
      } finally {
        je = s, oe.p = c, Q.T = o;
      }
    }
    Xe = 1, au ? To = V_(
      g,
      e.containerInfo,
      Do,
      Hf,
      Uf,
      v_,
      Lf,
      $f,
      m_
    ) : (Hf(), Uf(), Lf());
  }
  function m_(e) {
    if (Xe !== 0) {
      var t = _n.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function v_() {
    Xe === 3 && (Xe = 0, mh($l, _n), Xe = 4);
  }
  function Hf() {
    if (Xe === 1) {
      Xe = 0;
      var e = _n, t = $l, i = Ln, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = Q.T, Q.T = null;
        var c = oe.p;
        oe.p = 2;
        var s = je;
        je |= 4;
        try {
          zr = su = !1, ph(t, e, i), i = Qf;
          var g = sm(e.containerInfo), b = i.focusedElem, O = i.selectionRange;
          if (g !== b && b && b.ownerDocument && cm(
            b.ownerDocument.documentElement,
            b
          )) {
            if (O !== null && ss(b)) {
              var P = O.start, I = O.end;
              if (I === void 0 && (I = P), "selectionStart" in b)
                b.selectionStart = P, b.selectionEnd = Math.min(
                  I,
                  b.value.length
                );
              else {
                var Y = b.ownerDocument || document, M = Y && Y.defaultView || window;
                if (M.getSelection) {
                  var V = M.getSelection(), W = b.textContent.length, ce = Math.min(O.start, W), _e = O.end === void 0 ? ce : Math.min(O.end, W);
                  !V.extend && ce > _e && (g = _e, _e = ce, ce = g);
                  var z = um(
                    b,
                    ce
                  ), D = um(
                    b,
                    _e
                  );
                  if (z && D && (V.rangeCount !== 1 || V.anchorNode !== z.node || V.anchorOffset !== z.offset || V.focusNode !== D.node || V.focusOffset !== D.offset)) {
                    var $ = Y.createRange();
                    $.setStart(z.node, z.offset), V.removeAllRanges(), ce > _e ? (V.addRange($), V.extend(D.node, D.offset)) : ($.setEnd(D.node, D.offset), V.addRange($));
                  }
                }
              }
            }
            for (Y = [], V = b; V = V.parentNode; )
              V.nodeType === 1 && Y.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < Y.length; b++) {
              var F = Y[b];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Vo = !!Zf, Qf = Zf = null;
        } finally {
          je = s, oe.p = c, Q.T = o;
        }
      }
      e.current = t, Xe = 2;
    }
  }
  function Uf() {
    if (Xe === 2) {
      Xe = 0;
      var e = _n, t = $l, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = Q.T, Q.T = null;
        var o = oe.p;
        oe.p = 2;
        var c = je;
        je |= 4;
        try {
          ah(e, t.alternate, t);
        } finally {
          je = c, oe.p = o, Q.T = i;
        }
      }
      Xe = 3;
    }
  }
  function Lf() {
    if (Xe === 4 || Xe === 3) {
      Xe = 0;
      var e = To;
      To = null, MC();
      var t = _n, i = $l, o = Ln, c = Ch, s = (o & 335544064) === o ? 10262 : 10256;
      if ((i.subtreeFlags & s) !== 0 || (i.flags & s) !== 0 ? Xe = 5 : (Xe = 0, $l = _n = null, jh(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (Wi = null), Yc(o), i = i.stateNode, qt && typeof qt.onCommitFiberRoot == "function")
        try {
          qt.onCommitFiberRoot(
            nr,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        i = Q.T, s = oe.p, oe.p = 2, Q.T = null;
        try {
          for (var g = t.onRecoverableError, b = 0; b < c.length; b++) {
            var O = c[b];
            g(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          Q.T = i, oe.p = s;
        }
      }
      if (c = Oo, g = Do, Do = null, c !== null && (Oo = null, g === null && (g = []), e !== null))
        for (O = 0; O < c.length; O++)
          i = (0, c[O])(
            g
          ), i !== void 0 && e.finished.finally(i);
      (Ln & 3) !== 0 && Cu(), $n(t), s = t.pendingLanes, (o & 261930) !== 0 && (s & 42) !== 0 ? t === yu ? Ur++ : (Ur = 0, yu = t) : (Ur = 0, yu = null), Lr(0);
    }
  }
  function jh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, yr(t)));
  }
  function Cu() {
    return To !== null && (To.skipTransition(), To = null), Hf(), Uf(), Lf(), $f();
  }
  function $f() {
    if (Xe !== 5) return !1;
    var e = _n, t = Nf;
    Nf = 0;
    var i = Yc(Ln), o = Q.T, c = oe.p;
    try {
      oe.p = 32 > i ? 32 : i, Q.T = null, i = zf, zf = null;
      var s = _n, g = Ln;
      if (Xe = 0, $l = _n = null, Ln = 0, (je & 6) !== 0) throw Error(a(331));
      var b = je;
      if (je |= 4, Sh(s.current), vh(
        s,
        s.current,
        g,
        i
      ), je = b, Lr(0, !1), qt && typeof qt.onPostCommitFiberRoot == "function")
        try {
          qt.onPostCommitFiberRoot(nr, s);
        } catch {
        }
      return !0;
    } finally {
      oe.p = c, Q.T = o, jh(e, t);
    }
  }
  function Ph(e, t, i) {
    t = on(i, t), t = tf(e.stateNode, t, 2), e = Fi(e, t, 2), e !== null && (lr(e, 2), $n(e));
  }
  function Le(e, t, i) {
    if (e.tag === 3)
      Ph(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ph(
            t,
            e,
            i
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Wi === null || !Wi.has(o))) {
            e = on(i, e), i = Mv(2), o = Fi(t, i, 2), o !== null && (Nv(
              i,
              o,
              t,
              e
            ), lr(o, 2), $n(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vf(e, t, i) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new c_();
      var c = /* @__PURE__ */ new Set();
      o.set(t, c);
    } else
      c = o.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), o.set(t, c));
    c.has(i) || (Af = !0, c.add(i), e = h_.bind(null, e, t, i), t.then(e, e));
  }
  function h_(e, t, i) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, Ie === e && (De & i) === i && ((Ze === 4 || Ze === 3 && (De & 62914560) === De && 300 > It() - mu) && (je & 2) === 0 ? Mo(e, 0) : gu |= i, wo === De && (wo = 0)), $n(e);
  }
  function Hh(e, t) {
    t === 0 && (t = bg()), e = _l(e, t), e !== null && (lr(e, t), $n(e));
  }
  function y_(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Hh(e, i);
  }
  function S_(e, t) {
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
    o !== null && o.delete(t), Hh(e, i);
  }
  function x_(e, t) {
    return Ic(e, t);
  }
  var zo = null, jo = null, Bf = !1, _u = !1, If = !1, tl = 0;
  function $n(e) {
    e !== jo && e.next === null && (jo === null ? zo = jo = e : jo = jo.next = e), _u = !0, Bf || (Bf = !0, C_());
  }
  function Lr(e, t) {
    if (!If && _u) {
      If = !0;
      do
        for (var i = !1, o = zo; o !== null; ) {
          if (e !== 0) {
            var c = o.pendingLanes;
            if (c === 0) var s = 0;
            else {
              var g = o.suspendedLanes, b = o.pingedLanes;
              s = (1 << 31 - Gt(42 | e) + 1) - 1, s &= c & ~(g & ~b), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (i = !0, Vh(o, s));
          } else
            s = De, s = ga(
              o,
              o === Ie ? s : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (s & 3) === 0 || ir(o, s) || (i = !0, Vh(o, s));
          o = o.next;
        }
      while (i);
      If = !1;
    }
  }
  function b_() {
    Uh();
  }
  function Uh() {
    _u = Bf = !1;
    var e = 0;
    tl !== 0 && z_() && (e = tl);
    for (var t = It(), i = null, o = zo; o !== null; ) {
      var c = o.next, s = Lh(o, t);
      s === 0 ? (o.next = null, i === null ? zo = c : i.next = c, c === null && (jo = i)) : (i = o, (e !== 0 || (s & 3) !== 0) && (_u = !0)), o = c;
    }
    Xe !== 0 && Xe !== 5 || Lr(e), tl !== 0 && (tl = 0);
  }
  function Lh(e, t) {
    for (var i = e.suspendedLanes, o = e.pingedLanes, c = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var g = 31 - Gt(s), b = 1 << g, O = c[g];
      O === -1 ? ((b & i) === 0 || (b & o) !== 0) && (c[g] = $C(b, t)) : O <= t && (e.expiredLanes |= b), s &= ~b;
    }
    if (t = Ie, i = De, i = ga(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, i === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && qc(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || ir(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (o !== null && qc(o), Yc(i)) {
        case 2:
        case 8:
          i = yg;
          break;
        case 32:
          i = sa;
          break;
        case 268435456:
          i = Sg;
          break;
        default:
          i = sa;
      }
      return o = $h.bind(null, e), i = Ic(i, o), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return o !== null && o !== null && qc(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function $h(e, t) {
    if (Xe !== 0 && Xe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (Cu() && e.callbackNode !== i)
      return null;
    var o = De;
    return o = ga(
      e,
      e === Ie ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (Rh(e, o, t), Lh(e, It()), e.callbackNode != null && e.callbackNode === i ? $h.bind(null, e) : null);
  }
  function Vh(e, t) {
    if (Cu()) return null;
    Rh(e, t, !0);
  }
  function C_() {
    P_(function() {
      (je & 6) !== 0 ? Ic(
        hg,
        b_
      ) : Uh();
    });
  }
  function qf() {
    if (tl === 0) {
      var e = Dl;
      e === 0 && (e = fa, fa <<= 1, (fa & 261888) === 0 && (fa = 256)), tl = e;
    }
    return tl;
  }
  function Bh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Sa(e);
  }
  function __(e, t, i, o, c) {
    if (t === "submit" && i && i.stateNode === c) {
      var s = Bh(
        (c[Nt] || null).action
      ), g = o.submitter;
      g && (t = (t = g[Nt] || null) ? Bh(t.formAction) : g.getAttribute("formAction"), t !== null && (s = t, g = null));
      var b = new _a(
        "action",
        "action",
        null,
        o,
        c
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (tl !== 0) {
                  var O = new FormData(c, g);
                  Zs(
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
                typeof s == "function" && (b.preventDefault(), O = new FormData(c, g), Zs(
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
  for (var Gf = 0; Gf < gs.length; Gf++) {
    var Ff = gs[Gf], R_ = Ff.toLowerCase(), E_ = Ff[0].toUpperCase() + Ff.slice(1);
    Sn(
      R_,
      "on" + E_
    );
  }
  Sn(pm, "onAnimationEnd"), Sn(gm, "onAnimationIteration"), Sn(mm, "onAnimationStart"), Sn("dblclick", "onDoubleClick"), Sn("focusin", "onFocus"), Sn("focusout", "onBlur"), Sn(j1, "onTransitionRun"), Sn(P1, "onTransitionStart"), Sn(H1, "onTransitionCancel"), Sn(vm, "onTransitionEnd"), to("onMouseEnter", ["mouseout", "mouseover"]), to("onMouseLeave", ["mouseout", "mouseover"]), to("onPointerEnter", ["pointerout", "pointerover"]), to("onPointerLeave", ["pointerout", "pointerover"]), xl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), xl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), xl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), xl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), xl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), xl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), w_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($r)
  );
  function Ih(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var o = e[i], c = o.event;
      o = o.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var g = o.length - 1; 0 <= g; g--) {
            var b = o[g], O = b.instance, P = b.currentTarget;
            if (b = b.listener, O !== s && c.isPropagationStopped())
              break e;
            s = b, c.currentTarget = P;
            try {
              s(c);
            } catch (I) {
              wa(I);
            }
            c.currentTarget = null, s = O;
          }
        else
          for (g = 0; g < o.length; g++) {
            if (b = o[g], O = b.instance, P = b.currentTarget, b = b.listener, O !== s && c.isPropagationStopped())
              break e;
            s = b, c.currentTarget = P;
            try {
              s(c);
            } catch (I) {
              wa(I);
            }
            c.currentTarget = null, s = O;
          }
      }
    }
  }
  function Te(e, t) {
    var i = t[Tg];
    i === void 0 && (i = t[Tg] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    i.has(o) || (qh(t, e, 2, !1), i.add(o));
  }
  function Yf(e, t, i) {
    var o = 0;
    t && (o |= 4), qh(
      i,
      e,
      o,
      t
    );
  }
  var Ru = "_reactListening" + Math.random().toString(36).slice(2);
  function kf(e) {
    if (!e[Ru]) {
      e[Ru] = !0, Ag.forEach(function(i) {
        i !== "selectionchange" && (w_.has(i) || Yf(i, !1, e), Yf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ru] || (t[Ru] = !0, Yf("selectionchange", !1, t));
    }
  }
  function qh(e, t, i, o) {
    switch (Ny(t)) {
      case 2:
        var c = yR;
        break;
      case 8:
        c = SR;
        break;
      default:
        c = pd;
    }
    i = c.bind(
      null,
      t,
      i,
      e
    ), c = void 0, !es || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), o ? c !== void 0 ? e.addEventListener(t, i, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, i, !0) : c !== void 0 ? e.addEventListener(t, i, {
      passive: c
    }) : e.addEventListener(t, i, !1);
  }
  function Xf(e, t, i, o, c) {
    var s = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var g = o.tag;
        if (g === 3 || g === 4) {
          var b = o.stateNode.containerInfo;
          if (b === c) break;
          if (g === 4)
            for (g = o.return; g !== null; ) {
              var O = g.tag;
              if ((O === 3 || O === 4) && g.stateNode.containerInfo === c)
                return;
              g = g.return;
            }
          for (; b !== null; ) {
            if (g = Sl(b), g === null) return;
            if (O = g.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              o = s = g;
              continue e;
            }
            b = b.parentNode;
          }
        }
        o = o.return;
      }
    qg(function() {
      var P = s, I = Jc(i), Y = [];
      e: {
        var M = hm.get(e);
        if (M !== void 0) {
          var V = _a, W = e;
          switch (e) {
            case "keypress":
              if (ba(i) === 0) break e;
            case "keydown":
            case "keyup":
              V = s1;
              break;
            case "focusin":
              W = "focus", V = ls;
              break;
            case "focusout":
              W = "blur", V = ls;
              break;
            case "beforeblur":
            case "afterblur":
              V = ls;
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
              V = Yg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = JC;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = m1;
              break;
            case pm:
            case gm:
            case mm:
              V = t1;
              break;
            case vm:
              V = h1;
              break;
            case "scroll":
            case "scrollend":
              V = ZC;
              break;
            case "wheel":
              V = S1;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = i1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = Xg;
              break;
            case "submit":
              V = p1;
              break;
            case "toggle":
            case "beforetoggle":
              V = b1;
          }
          var ce = (t & 4) !== 0, _e = !ce && (e === "scroll" || e === "scrollend"), z = ce ? M !== null ? M + "Capture" : null : M;
          ce = [];
          for (var D = P, $; D !== null; ) {
            var F = D;
            if ($ = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || $ === null || z === null || (F = ar(D, z), F != null && ce.push(
              Vr(D, F, $)
            )), _e) break;
            D = D.return;
          }
          0 < ce.length && (M = new V(
            M,
            W,
            null,
            i,
            I
          ), Y.push({ event: M, listeners: ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", V && i !== Qc && (W = i.relatedTarget || i.fromElement) && (Sl(W) || W[Jl]))
            break e;
          (M || V) && (W = I.window === I ? I : (V = I.ownerDocument) ? V.defaultView || V.parentWindow : window, M ? (V = i.relatedTarget || i.toElement, M = P, V = V ? Sl(V) : null, V !== null && (_e = f(V), ce = V.tag, V !== _e || ce !== 5 && ce !== 27 && ce !== 6) && (V = null)) : (M = null, V = P), M !== V && (ce = Yg, F = "onMouseLeave", z = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ce = Xg, F = "onPointerLeave", z = "onPointerEnter", D = "pointer"), _e = M == null ? W : rr(M), $ = V == null ? W : rr(V), W = new ce(
            F,
            D + "leave",
            M,
            i,
            I
          ), W.target = _e, W.relatedTarget = $, F = null, Sl(I) === P && (ce = new ce(
            z,
            D + "enter",
            V,
            i,
            I
          ), ce.target = $, ce.relatedTarget = _e, F = ce), _e = F, ce = M && V ? L(
            M,
            V,
            T_
          ) : null, M !== null && Gh(
            Y,
            W,
            M,
            ce,
            !1
          ), V !== null && _e !== null && Gh(
            Y,
            _e,
            V,
            ce,
            !0
          )));
        }
        e: {
          if (M = P ? rr(P) : window, V = M.nodeName && M.nodeName.toLowerCase(), V === "select" || V === "input" && M.type === "file")
            var ue = nm;
          else if (em(M))
            if (im)
              ue = M1;
            else {
              ue = D1;
              var Ae = O1;
            }
          else
            V = M.nodeName, !V || V.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? P && Zc(P.elementType) && (ue = nm) : ue = A1;
          if (ue && (ue = ue(e, P))) {
            tm(
              Y,
              ue,
              i,
              I
            );
            break e;
          }
          Ae && Ae(e, M, P);
        }
        switch (Ae = P ? rr(P) : window, e) {
          case "focusin":
            (em(Ae) || Ae.contentEditable === "true") && (ao = Ae, fs = P, mr = null);
            break;
          case "focusout":
            mr = fs = ao = null;
            break;
          case "mousedown":
            ds = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ds = !1, fm(Y, i, I);
            break;
          case "selectionchange":
            if (z1) break;
          case "keydown":
          case "keyup":
            fm(Y, i, I);
        }
        var fe;
        if (rs)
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
          ro ? Jg(e, i) && (ge = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (ge = "onCompositionStart");
        ge && (Kg && i.locale !== "ko" && (ro || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && ro && (fe = Gg()) : (Hi = I, ts = "value" in Hi ? Hi.value : Hi.textContent, ro = !0)), Ae = Eu(P, ge), 0 < Ae.length && (ge = new kg(
          ge,
          e,
          null,
          i,
          I
        ), Y.push({ event: ge, listeners: Ae }), fe ? ge.data = fe : (fe = Wg(i), fe !== null && (ge.data = fe)))), (fe = _1 ? R1(e, i) : E1(e, i)) && (ge = Eu(P, "onBeforeInput"), 0 < ge.length && (Ae = new kg(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          I
        ), Y.push({
          event: Ae,
          listeners: ge
        }), Ae.data = fe)), __(
          Y,
          e,
          P,
          i,
          I
        );
      }
      Ih(Y, t);
    });
  }
  function Vr(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function Eu(e, t) {
    for (var i = t + "Capture", o = []; e !== null; ) {
      var c = e, s = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || s === null || (c = ar(e, i), c != null && o.unshift(
        Vr(e, c, s)
      ), c = ar(e, t), c != null && o.push(
        Vr(e, c, s)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function T_(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Gh(e, t, i, o, c) {
    for (var s = t._reactName, g = []; i !== null && i !== o; ) {
      var b = i, O = b.alternate, P = b.stateNode;
      if (b = b.tag, O !== null && O === o) break;
      b !== 5 && b !== 26 && b !== 27 || P === null || (O = P, c ? (P = ar(i, s), P != null && g.unshift(
        Vr(i, P, O)
      )) : c || (P = ar(i, s), P != null && g.push(
        Vr(i, P, O)
      ))), i = i.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var O_ = /\r\n?/g, D_ = /\u0000|\uFFFD/g;
  function Fh(e) {
    return (typeof e == "string" ? e : "" + e).replace(O_, `
`).replace(D_, "");
  }
  function Yh(e, t) {
    return t = Fh(t), Fh(e) === t;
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
        ya(e, "class", o);
        break;
      case "tabIndex":
        ya(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ya(e, i, o);
        break;
      case "style":
        Bg(e, o, s);
        return;
      case "data":
        if (t !== "object") {
          ya(e, "data", o);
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
        o = Sa(o), e.setAttribute(i, o);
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
        o = Sa(o), e.setAttribute(i, o);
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
        i = Sa(o), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), ha(e, "popover", o);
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
        ha(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = XC.get(i) || i, ha(e, i, o);
        else return;
    }
    ze = !0;
  }
  function Kf(e, t, i, o, c, s) {
    switch (i) {
      case "style":
        Bg(e, o, s);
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
        if (!Mg.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (c = i.endsWith("Capture"), s = i.slice(2, c ? i.length - 7 : void 0), t = e[Nt] || null, t = t != null ? t[i] : null, typeof t == "function" && e.removeEventListener(s, t, c), typeof o == "function")) {
              typeof t != "function" && t !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(s, o, c);
              break e;
            }
            ze = !0, i in e ? e[i] = o : o === !0 ? e.setAttribute(i, "") : ha(e, i, o);
          }
        return;
    }
    ze = !0;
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
        var b = s = g = c = null, O = null, P = null;
        for (o in i)
          if (i.hasOwnProperty(o)) {
            var I = i[o];
            if (I != null)
              switch (o) {
                case "name":
                  c = I;
                  break;
                case "type":
                  g = I;
                  break;
                case "checked":
                  O = I;
                  break;
                case "defaultChecked":
                  P = I;
                  break;
                case "value":
                  s = I;
                  break;
                case "defaultValue":
                  b = I;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (I != null)
                    throw Error(a(137, t));
                  break;
                default:
                  $e(e, t, o, I, i, null);
              }
          }
        Ug(
          e,
          s,
          b,
          O,
          P,
          g,
          c,
          !1
        );
        return;
      case "select":
        Te("invalid", e), o = g = s = null;
        for (c in i)
          if (i.hasOwnProperty(c) && (b = i[c], b != null))
            switch (c) {
              case "value":
                s = b;
                break;
              case "defaultValue":
                g = b;
                break;
              case "multiple":
                o = b;
              default:
                $e(e, t, c, b, i, null);
            }
        t = s, i = g, e.multiple = !!o, t != null ? no(e, !!o, t, !1) : i != null && no(e, !!o, i, !0);
        return;
      case "textarea":
        Te("invalid", e), s = c = o = null;
        for (g in i)
          if (i.hasOwnProperty(g) && (b = i[g], b != null))
            switch (g) {
              case "value":
                o = b;
                break;
              case "defaultValue":
                c = b;
                break;
              case "children":
                s = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(a(91));
                break;
              default:
                $e(e, t, g, b, i, null);
            }
        $g(e, o, c, s);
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
        for (o = 0; o < $r.length; o++)
          Te($r[o], e);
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
        for (P in i)
          if (i.hasOwnProperty(P) && (o = i[P], o != null))
            switch (P) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, t));
              default:
                $e(e, t, P, o, i, null);
            }
        return;
      default:
        if (Zc(t)) {
          for (I in i)
            i.hasOwnProperty(I) && (o = i[I], o !== void 0 && Kf(
              e,
              t,
              I,
              o,
              i,
              void 0
            ));
          return;
        }
    }
    for (b in i)
      i.hasOwnProperty(b) && (o = i[b], o != null && $e(e, t, b, o, i, null));
  }
  var A_ = {};
  function M_(e, t, i, o) {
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
        var c = null, s = null, g = null, b = null, O = null, P = null, I = null;
        for (V in i) {
          var Y = i[V];
          if (i.hasOwnProperty(V) && Y != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = Y;
              default:
                o.hasOwnProperty(V) || $e(e, t, V, null, o, Y);
            }
        }
        for (var M in o) {
          var V = o[M];
          if (Y = i[M], o.hasOwnProperty(M) && (V != null || Y != null))
            switch (M) {
              case "type":
                V !== Y && (ze = !0), s = V;
                break;
              case "name":
                V !== Y && (ze = !0), c = V;
                break;
              case "checked":
                V !== Y && (ze = !0), P = V;
                break;
              case "defaultChecked":
                V !== Y && (ze = !0), I = V;
                break;
              case "value":
                V !== Y && (ze = !0), g = V;
                break;
              case "defaultValue":
                V !== Y && (ze = !0), b = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(a(137, t));
                break;
              default:
                V !== Y && $e(
                  e,
                  t,
                  M,
                  V,
                  o,
                  Y
                );
            }
        }
        Xc(
          e,
          g,
          b,
          O,
          P,
          I,
          s,
          c
        );
        return;
      case "select":
        V = g = b = M = null;
        for (s in i)
          if (O = i[s], i.hasOwnProperty(s) && O != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                V = O;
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
                s !== O && (ze = !0), M = s;
                break;
              case "defaultValue":
                s !== O && (ze = !0), b = s;
                break;
              case "multiple":
                s !== O && (ze = !0), g = s;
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
        t = b, i = g, o = V, M != null ? no(e, !!i, M, !1) : !!o != !!i && (t != null ? no(e, !!i, t, !0) : no(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        V = M = null;
        for (b in i)
          if (c = i[b], i.hasOwnProperty(b) && c != null && !o.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                $e(e, t, b, null, o, c);
            }
        for (g in o)
          if (c = o[g], s = i[g], o.hasOwnProperty(g) && (c != null || s != null))
            switch (g) {
              case "value":
                c !== s && (ze = !0), M = c;
                break;
              case "defaultValue":
                c !== s && (ze = !0), V = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(a(91));
                break;
              default:
                c !== s && $e(e, t, g, c, o, s);
            }
        Lg(e, M, V);
        return;
      case "option":
        for (var W in i)
          if (M = i[W], i.hasOwnProperty(W) && M != null && !o.hasOwnProperty(W))
            switch (W) {
              case "selected":
                e.selected = !1;
                break;
              default:
                $e(
                  e,
                  t,
                  W,
                  null,
                  o,
                  M
                );
            }
        for (O in o)
          if (M = o[O], V = i[O], o.hasOwnProperty(O) && M !== V && (M != null || V != null))
            switch (O) {
              case "selected":
                M !== V && (ze = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                $e(
                  e,
                  t,
                  O,
                  M,
                  o,
                  V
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
          M = i[ce], i.hasOwnProperty(ce) && M != null && !o.hasOwnProperty(ce) && $e(e, t, ce, null, o, M);
        for (P in o)
          if (M = o[P], V = i[P], o.hasOwnProperty(P) && M !== V && (M != null || V != null))
            switch (P) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(a(137, t));
                break;
              default:
                $e(
                  e,
                  t,
                  P,
                  M,
                  o,
                  V
                );
            }
        return;
      default:
        if (Zc(t)) {
          for (var _e in i)
            M = i[_e], i.hasOwnProperty(_e) && M !== void 0 && !o.hasOwnProperty(_e) && Kf(
              e,
              t,
              _e,
              void 0,
              o,
              M
            );
          for (I in o)
            M = o[I], V = i[I], !o.hasOwnProperty(I) || M === V || M === void 0 && V === void 0 || Kf(
              e,
              t,
              I,
              M,
              o,
              V
            );
          return;
        }
    }
    for (var z in i)
      M = i[z], i.hasOwnProperty(z) && M != null && !o.hasOwnProperty(z) && $e(e, t, z, null, o, M);
    for (Y in o)
      M = o[Y], V = i[Y], !o.hasOwnProperty(Y) || M === V || M == null && V == null || $e(e, t, Y, M, o, V);
  }
  function kh(e) {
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
  function N_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), o = 0; o < i.length; o++) {
        var c = i[o], s = c.transferSize, g = c.initiatorType, b = c.duration;
        if (s && b && kh(g)) {
          for (g = 0, b = c.responseEnd, o += 1; o < i.length; o++) {
            var O = i[o], P = O.startTime;
            if (P > b) break;
            var I = O.transferSize, Y = O.initiatorType;
            I && kh(Y) && (O = O.responseEnd, g += I * (O < b ? 1 : (b - P) / (O - P)));
          }
          if (--o, t += 8 * (s + g) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Zf = null, Qf = null;
  function Br(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Xh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Kh(e, t) {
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
  function Zh(e, t, i, o) {
    return i = Br(
      i
    ).createElement(e), i[vt] = o, i[Nt] = t, bt(i, e, t), dt(i), i;
  }
  function Jf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Wf = null;
  function z_() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Wf ? !1 : (Wf = e, !0) : (Wf = null, !1);
  }
  var ed = typeof setTimeout == "function" ? setTimeout : void 0, j_ = typeof clearTimeout == "function" ? clearTimeout : void 0, Qh = typeof Promise == "function" ? Promise : void 0, Jh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ed, P_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qh < "u" ? function(e) {
    return Qh.resolve(null).then(e).catch(H_);
  } : ed;
  function H_(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function nl(e) {
    return e === "head";
  }
  function Wh(e, t) {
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
          ud(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, ud(i);
          for (var s = i.firstChild; s; ) {
            var g = s.nextSibling, b = s.nodeName;
            s[or] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && s.rel.toLowerCase() === "stylesheet" || i.removeChild(s), s = g;
          }
        } else
          i === "body" && ud(e.ownerDocument.body);
      i = c;
    } while (i);
    Bo(t);
  }
  function ey(e, t) {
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
  function ty(e, t, i) {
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
  function ny(e, t) {
    e = e.style, t = t.style;
    var i = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (i = t.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = t.margin, i != null ? e.margin = i : (i = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function U_(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function td(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return U_(t, i, e);
  }
  function L_(e) {
    return e.documentElement.clientHeight;
  }
  function $_(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function V_(e, t, i, o, c, s, g, b, O) {
    var P = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var I = P.startViewTransition({
        update: function() {
          var M = P.defaultView, V = M.navigation && M.navigation.transition, W = P.fonts.status;
          o();
          var ce = [];
          if (W === "loaded" && (L_(P), P.fonts.status === "loading" && ce.push(P.fonts.ready)), W = ce.length, e !== null)
            for (var _e = e.suspenseyImages, z = 0, D = 0; D < _e.length; D++) {
              var $ = _e[D];
              if (!$.complete) {
                var F = $.getBoundingClientRect();
                if (0 < F.bottom && 0 < F.right && F.top < M.innerHeight && F.left < M.innerWidth) {
                  if (z += _y($), z > Ou) {
                    ce.length = W;
                    break;
                  }
                  $ = new Promise(
                    $_.bind($)
                  ), ce.push($);
                }
              }
            }
          if (0 < ce.length)
            return M = Promise.race([
              Promise.all(ce),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(c, c), (V ? Promise.allSettled([V.finished, M]) : M).then(s, s);
          if (c(), V)
            return V.finished.then(
              s,
              s
            );
          s();
        },
        types: i
      });
      P.__reactViewTransition = I;
      var Y = [];
      return I.ready.then(
        function() {
          for (var M = P.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < M.length; V++) {
            var W = M[V], ce = W.effect, _e = ce.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              Y.push(W), W = ce.getKeyframes();
              for (var z = _e = void 0, D = !0, $ = 0; $ < W.length; $++) {
                var F = W[$], ue = F.width;
                if (_e === void 0) _e = ue;
                else if (_e !== ue) {
                  D = !1;
                  break;
                }
                if (ue = F.height, z === void 0) z = ue;
                else if (z !== ue) {
                  D = !1;
                  break;
                }
                delete F.width, delete F.height, F.transform === "none" && delete F.transform;
              }
              D && _e !== void 0 && z !== void 0 && (ce.setKeyframes(W), D = getComputedStyle(
                ce.target,
                ce.pseudoElement
              ), D.width !== _e || D.height !== z) && (D = W[0], D.width = _e, D.height = z, D = W[W.length - 1], D.width = _e, D.height = z, ce.setKeyframes(W));
            }
          }
          g();
        },
        function(M) {
          P.__reactViewTransition === I && (P.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && O(M);
          } finally {
            o(), c(), g();
          }
        }
      ), I.finished.finally(function() {
        for (var M = 0; M < Y.length; M++)
          Y[M].cancel();
        P.__reactViewTransition === I && (P.__reactViewTransition = null), b();
      }), I;
    } catch {
      return o(), c(), g(), null;
    }
  }
  function Vl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Vl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : U({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Vl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, i = e.getAnimations({ subtree: !0 }), o = [], c = 0; c < i.length; c++) {
      var s = i[c].effect;
      s !== null && s.target === e && s.pseudoElement === t && o.push(i[c]);
    }
    return o;
  }, Vl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function iy(e) {
    return {
      name: e,
      group: new Vl("group", e),
      imagePair: new Vl("image-pair", e),
      old: new Vl("old", e),
      new: new Vl("new", e)
    };
  }
  function Jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Jt.prototype.addEventListener = function(e, t, i) {
    var o = null, c = null;
    if (!(i != null && typeof i != "boolean" && (o = i.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (oy(s, e, t, i) === -1) {
        var g = this, b = t;
        i != null && typeof i != "boolean" && i.once === !0 && (b = function(O) {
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
          attachedListener: b,
          cleanup: c
        }), v(
          this._fragmentFiber.child,
          !1,
          B_,
          e,
          b,
          o
        );
      }
      this._eventListeners = s;
    }
  };
  function B_(e, t, i, o) {
    return w(e).addEventListener(
      t,
      i,
      o
    ), !1;
  }
  Jt.prototype.removeEventListener = function(e, t, i) {
    var o = this._eventListeners;
    if (o !== null && (t = oy(
      o,
      e,
      t,
      i
    ), t !== -1)) {
      var c = o[t];
      i = c.attachedListener;
      var s = c.cleanup;
      c = Po(c.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        I_,
        e,
        i,
        c
      ), o.splice(t, 1), s !== null && s();
    }
  };
  function I_(e, t, i, o) {
    return w(e).removeEventListener(
      t,
      i,
      o
    ), !1;
  }
  function Po(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ly(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function oy(e, t, i, o) {
    if (e.length === 0) return -1;
    o = ly(o);
    for (var c = 0; c < e.length; c++) {
      var s = e[c];
      if (s.type === t && s.listener === i && ly(s.optionsOrUseCapture) === o)
        return c;
    }
    return -1;
  }
  Jt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = w(t);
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
  }, Jt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      ry,
      e,
      void 0,
      void 0
    );
  };
  function ry(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), eR(e, t));
  }
  Jt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      nd,
      t,
      void 0,
      void 0
    );
    for (var i = t.length - 1; 0 <= i && !ry(t[i], e); i--) ;
  };
  function nd(e, t) {
    return t.push(e), !1;
  }
  Jt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = Br(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      q_,
      e,
      void 0,
      void 0
    ));
  };
  function q_(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      G_,
      e,
      void 0,
      void 0
    );
  };
  function G_(e, t) {
    return e.tag === 6 || (e = w(e), t.observe(e)), !1;
  }
  Jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        F_,
        e,
        void 0,
        void 0
      );
      for (var i = t = 0; i < Rn.length; i++) {
        var o = Rn[i];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : Rn[t++] = o;
      }
      Rn.length = t;
    }
  };
  function F_(e, t) {
    return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
  }
  var Rn = [], id = !1;
  function Y_(e, t, i) {
    Rn.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), id || (id = !0, tR(function() {
      id = !1;
      var o = Rn;
      Rn = [];
      for (var c = 0; c < o.length; c++) {
        var s = o[c];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Jt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      k_,
      e,
      void 0,
      void 0
    ), e;
  };
  function k_(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = w(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Jt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : w(t).getRootNode(e);
  }, Jt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    v(
      this._fragmentFiber.child,
      !1,
      nd,
      i,
      void 0,
      void 0
    );
    var o = w(t);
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
      return i === e ? c = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = E(t)[1], i === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = w(i).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = w(i[0]), c = w(i[i.length - 1]);
    var s = _(this._fragmentFiber) ? t.parentElement : o;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), b = c.compareDocumentPosition(e), O = g & Node.DOCUMENT_POSITION_CONTAINED_BY || b & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return b = o && s && g & Node.DOCUMENT_POSITION_FOLLOWING && b & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || s && c === e || O || b ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !s && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || X_(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function X_(e, t, i, o, c) {
    var s = Sl(c);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === i) && (t = L(
      i,
      s,
      N
    ), t === null ? t = !1 : (v(
      t,
      !0,
      H,
      s,
      i
    ), s = T, T = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === o) && (t = L(
      o,
      s,
      N
    ), t === null ? t = !1 : (v(
      t,
      !0,
      j,
      s,
      o
    ), s = T, B = T = null, t = s !== null)), t) : !1;
  }
  function ay(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(a(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      nd,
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
        e = w(o), ay(e, i);
        return;
      }
      if (o = w(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          i = "host" in o ? o.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = i ? t.length - 1 : 0; o !== (i ? -1 : t.length); ) {
      var c = t[o];
      c.tag === 6 ? (c = w(c), ay(c, i)) : w(c).scrollIntoView(e), o += i ? -1 : 1;
    }
  };
  function K_(e, t) {
    return e = w(e), uy(e, t), !1;
  }
  function uy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function cy(e, t) {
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
      for (var g = 0, b = 0; b < Rn.length; b++) {
        var O = Rn[b];
        (O.fragmentInstance !== t || O.observer !== s || O.instance !== e) && (Rn[g++] = O);
      }
      Rn.length = g, s.observe(e);
    }), uy(e, t));
  }
  function Z_(e, t) {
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
      typeof s.rootMargin == "string" ? Y_(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ld(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var i = t;
      switch (t = t.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ld(i), va(i);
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
  function Q_(e, t, i, o) {
    for (; e.nodeType === 1; ) {
      var c = i;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[or])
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
  function J_(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function sy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function od(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function rd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function W_(e, t) {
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
  var ad = null;
  function fy(e) {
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
  function dy(e) {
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
  function eR(e, t) {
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
  function tR(e) {
    Jh(function() {
      Jh(function(t) {
        return e(t);
      });
    });
  }
  function py(e, t, i) {
    switch (t = Br(i), e) {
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
  function gy(e, t, i) {
    for (var o in i) {
      var c = i[o];
      i.hasOwnProperty(o) && c != null && $e(e, t, o, null, A_, c);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Dn && (e.onclick = null), va(e);
  }
  function ud(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    va(e);
  }
  var fn = /* @__PURE__ */ new Map(), my = /* @__PURE__ */ new Set();
  function Ir(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var yi = oe.d;
  oe.d = {
    f: nR,
    r: iR,
    D: lR,
    C: oR,
    L: rR,
    m: aR,
    X: cR,
    S: uR,
    M: sR
  };
  function nR() {
    var e = yi.f(), t = Su();
    return e || t;
  }
  function iR(e) {
    var t = Wl(e);
    t !== null && t.tag === 5 && t.type === "form" ? hv(t) : yi.r(e);
  }
  var Ho = typeof document > "u" ? null : document;
  function vy(e, t, i) {
    var o = Ho;
    if (o && typeof t == "string" && t) {
      var c = nn(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof i == "string" && (c += '[crossorigin="' + i + '"]'), my.has(c) || (my.add(c), e = { rel: e, crossOrigin: i, href: t }, o.querySelector(c) === null && (t = o.createElement("link"), bt(t, "link", e), dt(t), o.head.appendChild(t)));
    }
  }
  function lR(e) {
    yi.D(e), vy("dns-prefetch", e, null);
  }
  function oR(e, t) {
    yi.C(e, t), vy("preconnect", e, t);
  }
  function rR(e, t, i) {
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
      if (!(fn.has(s) || (e = U(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), fn.set(s, e), o.querySelector(c) !== null || t === "style" && o.querySelector(qr(s)) || t === "script" && o.querySelector(Gr(s))))) {
        var g = o.createElement("link");
        bt(g, "link", e), t === "style" && (g[ma] = !0, g.onload = g.onerror = function() {
          Dg(g);
        }), dt(g), o.head.appendChild(g);
      }
    }
  }
  function aR(e, t) {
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
      if (!fn.has(s) && (e = U({ rel: "modulepreload", href: e }, t), fn.set(s, e), i.querySelector(c) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(Gr(s)))
              return;
        }
        o = i.createElement("link"), bt(o, "link", e), dt(o), i.head.appendChild(o);
      }
    }
  }
  function uR(e, t, i) {
    yi.S(e, t, i);
    var o = Ho;
    if (o && e) {
      var c = eo(o).hoistableStyles, s = Uo(e);
      t = t || "default";
      var g = c.get(s);
      if (!g) {
        var b = { loading: 0, preload: null };
        if (g = o.querySelector(
          qr(s)
        ))
          b.loading = 5;
        else {
          e = U(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = fn.get(s)) && cd(e, i);
          var O = g = o.createElement("link");
          dt(O), bt(O, "link", e), O._p = new Promise(function(P, I) {
            O.onload = P, O.onerror = I;
          }), O.addEventListener("load", function() {
            b.loading |= 1;
          }), O.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, wu(g, t, o);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: b
        }, c.set(s, g);
      }
    }
  }
  function cR(e, t) {
    yi.X(e, t);
    var i = Ho;
    if (i && e) {
      var o = eo(i).hoistableScripts, c = Lo(e), s = o.get(c);
      s || (s = i.querySelector(Gr(c)), s || (e = U({ src: e, async: !0 }, t), (t = fn.get(c)) && sd(e, t), s = i.createElement("script"), dt(s), bt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(c, s));
    }
  }
  function sR(e, t) {
    yi.M(e, t);
    var i = Ho;
    if (i && e) {
      var o = eo(i).hoistableScripts, c = Lo(e), s = o.get(c);
      s || (s = i.querySelector(Gr(c)), s || (e = U({ src: e, async: !0, type: "module" }, t), (t = fn.get(c)) && sd(e, t), s = i.createElement("script"), dt(s), bt(s, "link", e), i.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(c, s));
    }
  }
  function hy(e, t, i, o) {
    var c = (c = On.current) ? Ir(c) : null;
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
          }, fn.set(e, s)), fR(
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
  function yy(e) {
    return U({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function fR(e, t, i, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ma] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ma] = !0, t.onload = t.onerror = Dg.bind(null, t), bt(t, "link", i), dt(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function Lo(e) {
    return '[src="' + nn(e) + '"]';
  }
  function Gr(e) {
    return "script[async]" + e;
  }
  function Sy(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + nn(i.href) + '"]'
          );
          if (o)
            return t.instance = o, dt(o), o;
          var c = U({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), dt(o), bt(o, "style", c), wu(o, i.precedence, e), t.instance = o;
        case "stylesheet":
          c = Uo(i.href);
          var s = e.querySelector(
            qr(c)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, dt(s), s;
          o = yy(i), (c = fn.get(c)) && cd(o, c), s = (e.ownerDocument || e).createElement("link"), dt(s);
          var g = s;
          return g._p = new Promise(function(b, O) {
            g.onload = b, g.onerror = O;
          }), bt(s, "link", o), t.state.loading |= 4, wu(s, i.precedence, e), t.instance = s;
        case "script":
          return s = Lo(i.src), (c = e.querySelector(
            Gr(s)
          )) ? (t.instance = c, dt(c), c) : (o = i, (c = fn.get(s)) && (o = U({}, i), sd(o, c)), e = e.ownerDocument || e, c = e.createElement("script"), dt(c), bt(c, "link", o), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(a(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, wu(o, i.precedence, e));
    return t.instance;
  }
  function wu(e, t, i) {
    for (var o = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = o.length ? o[o.length - 1] : null, s = c, g = 0; g < o.length; g++) {
      var b = o[g];
      if (b.dataset.precedence === t) s = b;
      else if (s !== c) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = i.nodeType === 9 ? i.head : i, t.insertBefore(e, t.firstChild));
  }
  function cd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function sd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Tu = null;
  function xy(e, t, i) {
    if (Tu === null) {
      var o = /* @__PURE__ */ new Map(), c = Tu = /* @__PURE__ */ new Map();
      c.set(i, o);
    } else
      c = Tu, o = c.get(i), o || (o = /* @__PURE__ */ new Map(), c.set(i, o));
    if (o.has(e)) return o;
    for (o.set(e, null), i = i.getElementsByTagName(e), c = 0; c < i.length; c++) {
      var s = i[c];
      if (!(s[or] || s[vt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = s.getAttribute(t) || "";
        g = e + g;
        var b = o.get(g);
        b ? b.push(s) : o.set(g, [s]);
      }
    }
    return o;
  }
  function fd(e, t, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function dR(e, t, i) {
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
  function by(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Cy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function _y(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ry(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += _y(t), e.suspenseyImages.push(t)), e = mR.bind(e), t.decode().then(e, e));
  }
  function pR(e, t, i, o) {
    if (i.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var c = Uo(o.href), s = t.querySelector(
          qr(c)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Fr.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = s, dt(s);
          return;
        }
        s = t.ownerDocument || t, o = yy(o), (c = fn.get(c)) && cd(o, c), s = s.createElement("link"), dt(s);
        var g = s;
        g._p = new Promise(function(b, O) {
          g.onload = b, g.onerror = O;
        }), bt(s, "link", o), i.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = Fr.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var Ou = 0;
  function gR(e, t) {
    return e.stylesheets && e.count === 0 && Au(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var o = setTimeout(function() {
        if (e.stylesheets && Au(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ou === 0 && (Ou = 62500 * N_());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Au(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Ou ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(c);
      };
    } : null;
  }
  function Ey(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Au(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Fr() {
    this.count--, Ey(this);
  }
  function mR() {
    this.imgCount--, Ey(this);
  }
  var Du = null;
  function Au(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Du = /* @__PURE__ */ new Map(), t.forEach(vR, e), Du = null, Fr.call(e));
  }
  function vR(e, t) {
    if (!(t.state.loading & 4)) {
      var i = Du.get(e);
      if (i) var o = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Du.set(e, i);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < c.length; s++) {
          var g = c[s];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (i.set(g.dataset.precedence, g), o = g);
        }
        o && i.set(null, o);
      }
      c = t.instance, g = c.getAttribute("data-precedence"), s = i.get(g) || o, s === o && i.set(null, c), i.set(g, c), this.count++, o = Fr.bind(this), c.addEventListener("load", o), c.addEventListener("error", o), s ? s.parentNode.insertBefore(c, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $o = {
    $$typeof: pe,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function hR(e, t, i, o, c, s, g, b, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gc(0), this.hiddenUpdates = Gc(null), this.identifierPrefix = o, this.onUncaughtError = c, this.onCaughtError = s, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function wy(e, t, i, o, c, s, g, b, O, P, I, Y) {
    return e = new hR(
      e,
      t,
      i,
      g,
      O,
      P,
      I,
      Y,
      b
    ), t = 1, s === !0 && (t |= 24), s = zt(3, null, null, t), e.current = s, s.stateNode = e, t = Es(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: o,
      isDehydrated: i,
      cache: t
    }, Ds(s), e;
  }
  function Ty(e) {
    return e ? (e = so, e) : so;
  }
  function Oy(e, t, i, o, c, s) {
    c = Ty(c), o.context === null ? o.context = c : o.pendingContext = c, o = Gi(t), o.payload = { element: i }, s = s === void 0 ? null : s, s !== null && (o.callback = s), i = Fi(e, o, t), i !== null && (Ut(i, e, t), Cr(i, e, t));
  }
  function Dy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function dd(e, t) {
    Dy(e, t), (e = e.alternate) && Dy(e, t);
  }
  function Ay(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = _l(e, 67108864);
      t !== null && Ut(t, e, 67108864), dd(e, 67108864);
    }
  }
  function My(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = Fc(t);
      var i = _l(e, t);
      i !== null && Ut(i, e, t), dd(e, t);
    }
  }
  var Vo = !0;
  function yR(e, t, i, o) {
    var c = Q.T;
    Q.T = null;
    var s = oe.p;
    try {
      oe.p = 2, pd(e, t, i, o);
    } finally {
      oe.p = s, Q.T = c;
    }
  }
  function SR(e, t, i, o) {
    var c = Q.T;
    Q.T = null;
    var s = oe.p;
    try {
      oe.p = 8, pd(e, t, i, o);
    } finally {
      oe.p = s, Q.T = c;
    }
  }
  function pd(e, t, i, o) {
    if (Vo) {
      var c = gd(o);
      if (c === null)
        Xf(
          e,
          t,
          o,
          Mu,
          i
        ), zy(e, o);
      else if (bR(
        c,
        e,
        t,
        i,
        o
      ))
        o.stopPropagation();
      else if (zy(e, o), t & 4 && -1 < xR.indexOf(e)) {
        for (; c !== null; ) {
          var s = Wl(c);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var g = yl(s.pendingLanes);
                  if (g !== 0) {
                    var b = s;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; g; ) {
                      var O = 1 << 31 - Gt(g);
                      b.entanglements[1] |= O, g &= ~O;
                    }
                    $n(s), (je & 6) === 0 && (vu = It() + 500, Lr(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = _l(s, 2), b !== null && Ut(b, s, 2), Su(), dd(s, 2);
            }
          if (s = gd(o), s === null && Xf(
            e,
            t,
            o,
            Mu,
            i
          ), s === c) break;
          c = s;
        }
        c !== null && o.stopPropagation();
      } else
        Xf(
          e,
          t,
          o,
          null,
          i
        );
    }
  }
  function gd(e) {
    return e = Jc(e), md(e);
  }
  var Mu = null;
  function md(e) {
    if (Mu = null, e = Sl(e), e !== null) {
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
    return Mu = e, null;
  }
  function Ny(e) {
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
        switch (NC()) {
          case hg:
            return 2;
          case yg:
            return 8;
          case sa:
          case zC:
            return 32;
          case Sg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vd = !1, il = null, ll = null, ol = null, Yr = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Map(), rl = [], xR = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function zy(e, t) {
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
        kr.delete(t.pointerId);
    }
  }
  function Xr(e, t, i, o, c, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: i,
      eventSystemFlags: o,
      nativeEvent: s,
      targetContainers: [c]
    }, t !== null && (t = Wl(t), t !== null && Ay(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function bR(e, t, i, o, c) {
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
        return s = c.pointerId, kr.set(
          s,
          Xr(
            kr.get(s) || null,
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
  function jy(e) {
    var t = Sl(e.target);
    if (t !== null) {
      var i = f(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = d(i), t !== null) {
            e.blockedOn = t, wg(e.priority, function() {
              My(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(i), t !== null) {
            e.blockedOn = t, wg(e.priority, function() {
              My(i);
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
  function Nu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = gd(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var o = new i.constructor(
          i.type,
          i
        );
        Qc = o, i.target.dispatchEvent(o), Qc = null;
      } else
        return t = Wl(i), t !== null && Ay(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Py(e, t, i) {
    Nu(e) && i.delete(t);
  }
  function CR() {
    vd = !1, il !== null && Nu(il) && (il = null), ll !== null && Nu(ll) && (ll = null), ol !== null && Nu(ol) && (ol = null), Yr.forEach(Py), kr.forEach(Py);
  }
  function zu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vd || (vd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      CR
    )));
  }
  var ju = null;
  function Hy(e) {
    ju !== e && (ju = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        ju === e && (ju = null);
        for (var t = 0; t < e.length; t += 3) {
          var i = e[t], o = e[t + 1], c = e[t + 2];
          if (typeof o != "function") {
            if (md(o || i) === null)
              continue;
            break;
          }
          var s = Wl(i);
          s !== null && (e.splice(t, 3), t -= 3, Zs(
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
      return zu(O, e);
    }
    il !== null && zu(il, e), ll !== null && zu(ll, e), ol !== null && zu(ol, e), Yr.forEach(t), kr.forEach(t);
    for (var i = 0; i < rl.length; i++) {
      var o = rl[i];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < rl.length && (i = rl[0], i.blockedOn === null); )
      jy(i), i.blockedOn === null && rl.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (o = 0; o < i.length; o += 3) {
        var c = i[o], s = i[o + 1], g = c[Nt] || null;
        if (typeof s == "function")
          g || Hy(i);
        else if (g) {
          var b = null;
          if (s && s.hasAttribute("formAction")) {
            if (c = s, g = s[Nt] || null)
              b = g.formAction;
            else if (md(c) !== null) continue;
          } else b = g.action;
          typeof b == "function" ? i[o + 1] = b : (i.splice(o, 3), o -= 3), Hy(i);
        }
      }
  }
  function Uy() {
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
  function hd(e) {
    this._internalRoot = e;
  }
  Pu.prototype.render = hd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var i = t.current, o = Qt();
    Oy(i, o, e, t, null, null);
  }, Pu.prototype.unmount = hd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Oy(e.current, 2, null, e, null, null), Su(), t[Jl] = null;
    }
  };
  function Pu(e) {
    this._internalRoot = e;
  }
  Pu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Eg();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < rl.length && t !== 0 && t < rl[i].priority; i++) ;
      rl.splice(i, 0, e), i === 0 && jy(e);
    }
  };
  var Ly = l.version;
  if (Ly !== "19.3.1")
    throw Error(
      a(
        527,
        Ly,
        "19.3.1"
      )
    );
  oe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var _R = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hu.isDisabled && Hu.supportsFiber)
      try {
        nr = Hu.inject(
          _R
        ), qt = Hu;
      } catch {
      }
  }
  return Zr.createRoot = function(e, t) {
    if (!u(e)) throw Error(a(299));
    var i = !1, o = "", c = Tv, s = Ov, g = Dv;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = wy(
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
      Uy
    ), e[Jl] = t.current, kf(e), new hd(t);
  }, Zr.hydrateRoot = function(e, t, i) {
    if (!u(e)) throw Error(a(299));
    var o = !1, c = "", s = Tv, g = Ov, b = Dv, O = null;
    return i != null && (i.unstable_strictMode === !0 && (o = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onUncaughtError !== void 0 && (s = i.onUncaughtError), i.onCaughtError !== void 0 && (g = i.onCaughtError), i.onRecoverableError !== void 0 && (b = i.onRecoverableError), i.formState !== void 0 && (O = i.formState)), t = wy(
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
      b,
      Uy
    ), t.context = Ty(null), i = t.current, o = Qt(), o = Fc(o), c = Gi(o), c.callback = null, Fi(i, c, o), i = o, t.current.lanes = i, lr(t, i), $n(t), e[Jl] = t.current, kf(e), new Pu(t);
  }, Zr.version = "19.3.1", Zr;
}
var Qy;
function zR() {
  if (Qy) return xd.exports;
  Qy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), xd.exports = NR(), xd.exports;
}
var jR = zR();
const PR = "praxis-llm-gateway", HR = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage"
};
function UR(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Model host contract is invalid");
}
var h = Op();
const Wr = /* @__PURE__ */ K0(h), Vt = /* @__PURE__ */ ER({
  __proto__: null,
  default: Wr
}, [h]);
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
function en(n, l) {
  return (r) => {
    l.setState((a) => ({
      ...a,
      [n]: cl(r, a[n])
    }));
  };
}
function fc(n) {
  return n instanceof Function;
}
function LR(n) {
  return Array.isArray(n) && n.every((l) => typeof l == "number");
}
function $R(n, l) {
  const r = [], a = (u) => {
    u.forEach((f) => {
      r.push(f);
      const d = l(f);
      d != null && d.length && a(d);
    });
  };
  return a(n), r;
}
function me(n, l, r) {
  let a = [], u;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== a.length || p.some((x, v) => a[v] !== x)))
      return u;
    a = p;
    let y;
    if (r.key && r.debug && (y = Date.now()), u = l(...p), r == null || r.onChange == null || r.onChange(u), r.key && r.debug && r != null && r.debug()) {
      const x = Math.round((Date.now() - d) * 100) / 100, v = Math.round((Date.now() - y) * 100) / 100, S = v / 16, _ = (E, R) => {
        for (E = String(E); E.length < R; )
          E = " " + E;
        return E;
      };
      console.info(`%c⏱ ${_(v, 5)} /${_(x, 5)} ms`, `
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
function VR(n, l, r, a) {
  const u = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${l.id}_${r.id}`,
    row: l,
    column: r,
    getValue: () => l.getValue(a),
    renderValue: u,
    getContext: me(() => [n, r, l, f], (d, p, m, y) => ({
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
function BR(n, l, r, a) {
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
  let v = {
    id: `${String(y)}`,
    accessorFn: x,
    parent: a,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: me(() => [!0], () => {
      var S;
      return [v, ...(S = v.columns) == null ? void 0 : S.flatMap((_) => _.getFlatColumns())];
    }, ve(n.options, "debugColumns")),
    getLeafColumns: me(() => [n._getOrderColumnsFn()], (S) => {
      var _;
      if ((_ = v.columns) != null && _.length) {
        let E = v.columns.flatMap((R) => R.getLeafColumns());
        return S(E);
      }
      return [v];
    }, ve(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(v, n);
  return v;
}
const wt = "debugHeaders";
function Jy(n, l, r) {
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
const IR = {
  createTable: (n) => {
    n.getHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a, u) => {
      var f, d;
      const p = (f = a == null ? void 0 : a.map((v) => r.find((S) => S.id === v)).filter(Boolean)) != null ? f : [], m = (d = u == null ? void 0 : u.map((v) => r.find((S) => S.id === v)).filter(Boolean)) != null ? d : [], y = r.filter((v) => !(a != null && a.includes(v.id)) && !(u != null && u.includes(v.id)));
      return Uu(l, [...p, ...y, ...m], n);
    }, ve(n.options, wt)), n.getCenterHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a, u) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(u != null && u.includes(f.id))), Uu(l, r, n, "center")), ve(n.options, wt)), n.getLeftHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (l, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Uu(l, f, n, "left");
    }, ve(n.options, wt)), n.getRightHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (l, r, a) => {
      var u;
      const f = (u = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return Uu(l, f, n, "right");
    }, ve(n.options, wt)), n.getFooterGroups = me(() => [n.getHeaderGroups()], (l) => [...l].reverse(), ve(n.options, wt)), n.getLeftFooterGroups = me(() => [n.getLeftHeaderGroups()], (l) => [...l].reverse(), ve(n.options, wt)), n.getCenterFooterGroups = me(() => [n.getCenterHeaderGroups()], (l) => [...l].reverse(), ve(n.options, wt)), n.getRightFooterGroups = me(() => [n.getRightHeaderGroups()], (l) => [...l].reverse(), ve(n.options, wt)), n.getFlatHeaders = me(() => [n.getHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, wt)), n.getLeftFlatHeaders = me(() => [n.getLeftHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, wt)), n.getCenterFlatHeaders = me(() => [n.getCenterHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, wt)), n.getRightFlatHeaders = me(() => [n.getRightHeaderGroups()], (l) => l.map((r) => r.headers).flat(), ve(n.options, wt)), n.getCenterLeafHeaders = me(() => [n.getCenterFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, wt)), n.getLeftLeafHeaders = me(() => [n.getLeftFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, wt)), n.getRightLeafHeaders = me(() => [n.getRightFlatHeaders()], (l) => l.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, wt)), n.getLeafHeaders = me(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (l, r, a) => {
      var u, f, d, p, m, y;
      return [...(u = (f = l[0]) == null ? void 0 : f.headers) != null ? u : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (y = a[0]) == null ? void 0 : y.headers) != null ? m : []].map((x) => x.getLeafHeaders()).flat();
    }, ve(n.options, wt));
  }
};
function Uu(n, l, r, a) {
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
    S.forEach((w) => {
      const T = [...R].reverse()[0], B = w.column.depth === E.depth;
      let H, j = !1;
      if (B && w.column.parent ? H = w.column.parent : (H = w.column, j = !0), T && (T == null ? void 0 : T.column) === H)
        T.subHeaders.push(w);
      else {
        const N = Jy(r, H, {
          id: [a, _, H.id, w == null ? void 0 : w.id].filter(Boolean).join("_"),
          isPlaceholder: j,
          placeholderId: j ? `${R.filter((L) => L.column === H).length}` : void 0,
          depth: _,
          index: R.length
        });
        N.subHeaders.push(w), R.push(N);
      }
      E.headers.push(w), w.headerGroup = E;
    }), m.push(E), _ > 0 && y(R, _ - 1);
  }, x = l.map((S, _) => Jy(r, S, {
    depth: d,
    index: _
  }));
  y(x, d - 1), m.reverse();
  const v = (S) => S.filter((E) => E.column.getIsVisible()).map((E) => {
    let R = 0, w = 0, T = [0];
    E.subHeaders && E.subHeaders.length ? (T = [], v(E.subHeaders).forEach((H) => {
      let {
        colSpan: j,
        rowSpan: N
      } = H;
      R += j, T.push(N);
    })) : R = 1;
    const B = Math.min(...T);
    return w = w + B, E.colSpan = R, E.rowSpan = w, {
      colSpan: R,
      rowSpan: w
    };
  });
  return v((u = (f = m[0]) == null ? void 0 : f.headers) != null ? u : []), m;
}
const qR = (n, l, r, a, u, f, d) => {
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
    getLeafRows: () => $R(p.subRows, (m) => m.subRows),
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
    getAllCells: me(() => [n.getAllLeafColumns()], (m) => m.map((y) => VR(n, p, y, y.id)), ve(n.options, "debugRows")),
    _getAllCellsByColumnId: me(() => [p.getAllCells()], (m) => m.reduce((y, x) => (y[x.column.id] = x, y), {}), ve(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const y = n._features[m];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, GR = {
  createColumn: (n, l) => {
    n._getFacetedRowModel = l.options.getFacetedRowModel && l.options.getFacetedRowModel(l, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : l.getPreFilteredRowModel(), n._getFacetedUniqueValues = l.options.getFacetedUniqueValues && l.options.getFacetedUniqueValues(l, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = l.options.getFacetedMinMaxValues && l.options.getFacetedMinMaxValues(l, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, Q0 = (n, l, r) => {
  var a, u;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((u = n.getValue(l)) == null || (u = u.toString()) == null || (u = u.toLowerCase()) == null) && u.includes(f));
};
Q0.autoRemove = (n) => wn(n);
const J0 = (n, l, r) => {
  var a;
  return !!(!((a = n.getValue(l)) == null || (a = a.toString()) == null) && a.includes(r));
};
J0.autoRemove = (n) => wn(n);
const W0 = (n, l, r) => {
  var a;
  return ((a = n.getValue(l)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
W0.autoRemove = (n) => wn(n);
const eS = (n, l, r) => {
  var a;
  return (a = n.getValue(l)) == null ? void 0 : a.includes(r);
};
eS.autoRemove = (n) => wn(n);
const tS = (n, l, r) => !r.some((a) => {
  var u;
  return !((u = n.getValue(l)) != null && u.includes(a));
});
tS.autoRemove = (n) => wn(n) || !(n != null && n.length);
const nS = (n, l, r) => r.some((a) => {
  var u;
  return (u = n.getValue(l)) == null ? void 0 : u.includes(a);
});
nS.autoRemove = (n) => wn(n) || !(n != null && n.length);
const iS = (n, l, r) => n.getValue(l) === r;
iS.autoRemove = (n) => wn(n);
const lS = (n, l, r) => n.getValue(l) == r;
lS.autoRemove = (n) => wn(n);
const Dp = (n, l, r) => {
  let [a, u] = r;
  const f = n.getValue(l);
  return f >= a && f <= u;
};
Dp.resolveFilterValue = (n) => {
  let [l, r] = n, a = typeof l != "number" ? parseFloat(l) : l, u = typeof r != "number" ? parseFloat(r) : r, f = l === null || Number.isNaN(a) ? -1 / 0 : a, d = r === null || Number.isNaN(u) ? 1 / 0 : u;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Dp.autoRemove = (n) => wn(n) || wn(n[0]) && wn(n[1]);
const Si = {
  includesString: Q0,
  includesStringSensitive: J0,
  equalsString: W0,
  arrIncludes: eS,
  arrIncludesAll: tS,
  arrIncludesSome: nS,
  equals: iS,
  weakEquals: lS,
  inNumberRange: Dp
};
function wn(n) {
  return n == null || n === "";
}
const FR = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: en("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, l) => {
    n.getAutoFilterFn = () => {
      const r = l.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? Si.includesString : typeof a == "number" ? Si.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? Si.equals : Array.isArray(a) ? Si.arrIncludes : Si.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return fc(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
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
        if (Wy(u, d, n)) {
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
            if (Wy(m, d.value, p))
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
function Wy(n, l, r) {
  return (n && n.autoRemove ? n.autoRemove(l, r) : !1) || typeof l > "u" || typeof l == "string" && !l;
}
const YR = (n, l, r) => r.reduce((a, u) => {
  const f = u.getValue(n);
  return a + (typeof f == "number" ? f : 0);
}, 0), kR = (n, l, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a > f || a === void 0 && f >= f) && (a = f);
  }), a;
}, XR = (n, l, r) => {
  let a;
  return r.forEach((u) => {
    const f = u.getValue(n);
    f != null && (a < f || a === void 0 && f >= f) && (a = f);
  }), a;
}, KR = (n, l, r) => {
  let a, u;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = u = d) : (a > d && (a = d), u < d && (u = d)));
  }), [a, u];
}, ZR = (n, l) => {
  let r = 0, a = 0;
  if (l.forEach((u) => {
    let f = u.getValue(n);
    f != null && (f = +f) >= f && (++r, a += f);
  }), r) return a / r;
}, QR = (n, l) => {
  if (!l.length)
    return;
  const r = l.map((f) => f.getValue(n));
  if (!LR(r))
    return;
  if (r.length === 1)
    return r[0];
  const a = Math.floor(r.length / 2), u = r.sort((f, d) => f - d);
  return r.length % 2 !== 0 ? u[a] : (u[a - 1] + u[a]) / 2;
}, JR = (n, l) => Array.from(new Set(l.map((r) => r.getValue(n))).values()), WR = (n, l) => new Set(l.map((r) => r.getValue(n))).size, eE = (n, l) => l.length, Ed = {
  sum: YR,
  min: kR,
  max: XR,
  extent: KR,
  mean: ZR,
  median: QR,
  unique: JR,
  uniqueCount: WR,
  count: eE
}, tE = {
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
    onGroupingChange: en("grouping", n),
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
        return Ed.sum;
      if (Object.prototype.toString.call(a) === "[object Date]")
        return Ed.extent;
    }, n.getAggregationFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return fc(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (r = (a = l.options.aggregationFns) == null ? void 0 : a[n.columnDef.aggregationFn]) != null ? r : Ed[n.columnDef.aggregationFn];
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
function nE(n, l, r) {
  if (!(l != null && l.length) || !r)
    return n;
  const a = n.filter((f) => !l.includes(f.id));
  return r === "remove" ? a : [...l.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...a];
}
const iE = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: en("columnOrder", n)
  }),
  createColumn: (n, l) => {
    n.getIndex = me((r) => [ea(l, r)], (r) => r.findIndex((a) => a.id === n.id), ve(l.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = ea(l, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const u = ea(l, r);
      return ((a = u[u.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (l) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(l), n.resetColumnOrder = (l) => {
      var r;
      n.setColumnOrder(l ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = me(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (l, r, a) => (u) => {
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
      return nE(f, r, a);
    }, ve(n.options, "debugTable"));
  }
}, wd = () => ({
  left: [],
  right: []
}), lE = {
  getInitialState: (n) => ({
    columnPinning: wd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: en("columnPinning", n)
  }),
  createColumn: (n, l) => {
    n.pin = (r) => {
      const a = n.getLeafColumns().map((u) => u.id).filter(Boolean);
      l.setColumnPinning((u) => {
        var f, d;
        if (r === "right") {
          var p, m;
          return {
            left: ((p = u == null ? void 0 : u.left) != null ? p : []).filter((v) => !(a != null && a.includes(v))),
            right: [...((m = u == null ? void 0 : u.right) != null ? m : []).filter((v) => !(a != null && a.includes(v))), ...a]
          };
        }
        if (r === "left") {
          var y, x;
          return {
            left: [...((y = u == null ? void 0 : u.left) != null ? y : []).filter((v) => !(a != null && a.includes(v))), ...a],
            right: ((x = u == null ? void 0 : u.right) != null ? x : []).filter((v) => !(a != null && a.includes(v)))
          };
        }
        return {
          left: ((f = u == null ? void 0 : u.left) != null ? f : []).filter((v) => !(a != null && a.includes(v))),
          right: ((d = u == null ? void 0 : u.right) != null ? d : []).filter((v) => !(a != null && a.includes(v)))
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
    n.getCenterVisibleCells = me(() => [n._getAllVisibleCells(), l.getState().columnPinning.left, l.getState().columnPinning.right], (r, a, u) => {
      const f = [...a ?? [], ...u ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, ve(l.options, "debugRows")), n.getLeftVisibleCells = me(() => [n._getAllVisibleCells(), l.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ve(l.options, "debugRows")), n.getRightVisibleCells = me(() => [n._getAllVisibleCells(), l.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ve(l.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (l) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(l), n.resetColumnPinning = (l) => {
      var r, a;
      return n.setColumnPinning(l ? wd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : wd());
    }, n.getIsSomeColumnsPinned = (l) => {
      var r;
      const a = n.getState().columnPinning;
      if (!l) {
        var u, f;
        return !!((u = a.left) != null && u.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[l]) != null && r.length);
    }, n.getLeftLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (l, r) => (r ?? []).map((a) => l.find((u) => u.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getRightLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (l, r) => (r ?? []).map((a) => l.find((u) => u.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getCenterLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, r, a) => {
      const u = [...r ?? [], ...a ?? []];
      return l.filter((f) => !u.includes(f.id));
    }, ve(n.options, "debugColumns"));
  }
};
function oE(n) {
  return n || (typeof document < "u" ? document : null);
}
const Lu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Td = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), rE = {
  getDefaultColumnDef: () => Lu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Td(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: en("columnSizing", n),
    onColumnSizingInfoChange: en("columnSizingInfo", n)
  }),
  createColumn: (n, l) => {
    n.getSize = () => {
      var r, a, u;
      const f = l.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : Lu.minSize, (a = f ?? n.columnDef.size) != null ? a : Lu.size), (u = n.columnDef.maxSize) != null ? u : Lu.maxSize);
    }, n.getStart = me((r) => [r, ea(l, r), l.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((u, f) => u + f.getSize(), 0), ve(l.options, "debugColumns")), n.getAfter = me((r) => [r, ea(l, r), l.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((u, f) => u + f.getSize(), 0), ve(l.options, "debugColumns")), n.resetSize = () => {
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
        if (!a || !u || (f.persist == null || f.persist(), Od(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[a.id, a.getSize()]], m = Od(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, x = (T, B) => {
          typeof B == "number" && (l.setColumnSizingInfo((H) => {
            var j, N;
            const L = l.options.columnResizeDirection === "rtl" ? -1 : 1, U = (B - ((j = H == null ? void 0 : H.startOffset) != null ? j : 0)) * L, G = Math.max(U / ((N = H == null ? void 0 : H.startSize) != null ? N : 0), -0.999999);
            return H.columnSizingStart.forEach((Z) => {
              let [J, re] = Z;
              y[J] = Math.round(Math.max(re + re * G, 0) * 100) / 100;
            }), {
              ...H,
              deltaOffset: U,
              deltaPercentage: G
            };
          }), (l.options.columnResizeMode === "onChange" || T === "end") && l.setColumnSizing((H) => ({
            ...H,
            ...y
          })));
        }, v = (T) => x("move", T), S = (T) => {
          x("end", T), l.setColumnSizingInfo((B) => ({
            ...B,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = oE(r), E = {
          moveHandler: (T) => v(T.clientX),
          upHandler: (T) => {
            _ == null || _.removeEventListener("mousemove", E.moveHandler), _ == null || _.removeEventListener("mouseup", E.upHandler), S(T.clientX);
          }
        }, R = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), v(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var B;
            _ == null || _.removeEventListener("touchmove", R.moveHandler), _ == null || _.removeEventListener("touchend", R.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((B = T.touches[0]) == null ? void 0 : B.clientX);
          }
        }, w = aE() ? {
          passive: !1
        } : !1;
        Od(f) ? (_ == null || _.addEventListener("touchmove", R.moveHandler, w), _ == null || _.addEventListener("touchend", R.upHandler, w)) : (_ == null || _.addEventListener("mousemove", E.moveHandler, w), _ == null || _.addEventListener("mouseup", E.upHandler, w)), l.setColumnSizingInfo((T) => ({
          ...T,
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
      n.setColumnSizingInfo(l ? Td() : (r = n.initialState.columnSizingInfo) != null ? r : Td());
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
let $u = null;
function aE() {
  if (typeof $u == "boolean") return $u;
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
  return $u = n, $u;
}
function Od(n) {
  return n.type === "touchstart";
}
const uE = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: en("columnVisibility", n)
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
    n._getAllVisibleCells = me(() => [n.getAllCells(), l.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), ve(l.options, "debugRows")), n.getVisibleCells = me(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, u) => [...r, ...a, ...u], ve(l.options, "debugRows"));
  },
  createTable: (n) => {
    const l = (r, a) => me(() => [a(), a().filter((u) => u.getIsVisible()).map((u) => u.id).join("_")], (u) => u.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ve(n.options, "debugColumns"));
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
function ea(n, l) {
  return l ? l === "center" ? n.getCenterVisibleLeafColumns() : l === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const cE = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, sE = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: en("globalFilter", n),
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
      return fc(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (l = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? l : Si[a];
    }, n.setGlobalFilter = (l) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(l);
    }, n.resetGlobalFilter = (l) => {
      n.setGlobalFilter(l ? void 0 : n.initialState.globalFilter);
    };
  }
}, fE = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: en("expanded", n),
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
}, Qd = 0, Jd = 10, Dd = () => ({
  pageIndex: Qd,
  pageSize: Jd
}), dE = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Dd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: en("pagination", n)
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
      n.setPagination(a ? Dd() : (u = n.initialState.pagination) != null ? u : Dd());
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
      n.setPageIndex(a ? Qd : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? u : Qd);
    }, n.resetPageSize = (a) => {
      var u, f;
      n.setPageSize(a ? Jd : (u = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? u : Jd);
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
    }), n.getPageOptions = me(() => [n.getPageCount()], (a) => {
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
}, Ad = () => ({
  top: [],
  bottom: []
}), pE = {
  getInitialState: (n) => ({
    rowPinning: Ad(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: en("rowPinning", n)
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
          var v, S;
          return {
            top: ((v = m == null ? void 0 : m.top) != null ? v : []).filter((R) => !(p != null && p.has(R))),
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
      return n.setRowPinning(l ? Ad() : (r = (a = n.initialState) == null ? void 0 : a.rowPinning) != null ? r : Ad());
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
    }, n.getTopRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top], (l, r) => n._getPinnedRows(l, r, "top"), ve(n.options, "debugRows")), n.getBottomRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (l, r) => n._getPinnedRows(l, r, "bottom"), ve(n.options, "debugRows")), n.getCenterRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (l, r, a) => {
      const u = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return l.filter((f) => !u.has(f.id));
    }, ve(n.options, "debugRows"));
  }
}, gE = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: en("rowSelection", n),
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
        Wd(u, f.id, a, !0, n);
      }), u;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = me(() => [n.getState().rowSelection, n.getCoreRowModel()], (l, r) => Object.keys(l).length ? Md(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getFilteredSelectedRowModel = me(() => [n.getState().rowSelection, n.getFilteredRowModel()], (l, r) => Object.keys(l).length ? Md(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getGroupedSelectedRowModel = me(() => [n.getState().rowSelection, n.getSortedRowModel()], (l, r) => Object.keys(l).length ? Md(n, r) : {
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
        return Wd(p, n.id, r, (d = a == null ? void 0 : a.selectChildren) != null ? d : !0, l), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return Ap(n, r);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return ep(n, r) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = l.getState();
      return ep(n, r) === "all";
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
}, Wd = (n, l, r, a, u) => {
  var f;
  const d = u.getRow(l, !0);
  r ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[l] = !0)) : delete n[l], a && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Wd(n, p.id, r, a, u));
};
function Md(n, l) {
  const r = n.getState().rowSelection, a = [], u = {}, f = function(d, p) {
    return d.map((m) => {
      var y;
      const x = Ap(m, r);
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
function Ap(n, l) {
  var r;
  return (r = l[n.id]) != null ? r : !1;
}
function ep(n, l, r) {
  var a;
  if (!((a = n.subRows) != null && a.length)) return !1;
  let u = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !u) && (d.getCanSelect() && (Ap(d, l) ? f = !0 : u = !1), d.subRows && d.subRows.length)) {
      const p = ep(d, l);
      p === "all" ? f = !0 : (p === "some" && (f = !0), u = !1);
    }
  }), u ? "all" : f ? "some" : !1;
}
const tp = /([0-9]+)/gm, mE = (n, l, r) => oS(fl(n.getValue(r)).toLowerCase(), fl(l.getValue(r)).toLowerCase()), vE = (n, l, r) => oS(fl(n.getValue(r)), fl(l.getValue(r))), hE = (n, l, r) => Mp(fl(n.getValue(r)).toLowerCase(), fl(l.getValue(r)).toLowerCase()), yE = (n, l, r) => Mp(fl(n.getValue(r)), fl(l.getValue(r))), SE = (n, l, r) => {
  const a = n.getValue(r), u = l.getValue(r);
  return a > u ? 1 : a < u ? -1 : 0;
}, xE = (n, l, r) => Mp(n.getValue(r), l.getValue(r));
function Mp(n, l) {
  return n === l ? 0 : n > l ? 1 : -1;
}
function fl(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function oS(n, l) {
  const r = n.split(tp).filter(Boolean), a = l.split(tp).filter(Boolean);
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
const Qr = {
  alphanumeric: mE,
  alphanumericCaseSensitive: vE,
  text: hE,
  textCaseSensitive: yE,
  datetime: SE,
  basic: xE
}, bE = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: en("sorting", n),
    isMultiSortEvent: (l) => l.shiftKey
  }),
  createColumn: (n, l) => {
    n.getAutoSortingFn = () => {
      const r = l.getFilteredRowModel().flatRows.slice(10);
      let a = !1;
      for (const u of r) {
        const f = u == null ? void 0 : u.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return Qr.datetime;
        if (typeof f == "string" && (a = !0, f.split(tp).length > 1))
          return Qr.alphanumeric;
      }
      return a ? Qr.text : Qr.basic;
    }, n.getAutoSortDir = () => {
      const r = l.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return fc(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (r = (a = l.options.sortingFns) == null ? void 0 : a[n.columnDef.sortingFn]) != null ? r : Qr[n.columnDef.sortingFn];
    }, n.toggleSorting = (r, a) => {
      const u = n.getNextSortingOrder(), f = typeof r < "u" && r !== null;
      l.setSorting((d) => {
        const p = d == null ? void 0 : d.find((_) => _.id === n.id), m = d == null ? void 0 : d.findIndex((_) => _.id === n.id);
        let y = [], x, v = f ? r : u === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? p ? x = "toggle" : x = "add" : d != null && d.length && m !== d.length - 1 ? x = "replace" : p ? x = "toggle" : x = "replace", x === "toggle" && (f || u || (x = "remove")), x === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: v
          }], y.splice(0, y.length - ((S = l.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else x === "toggle" ? y = d.map((_) => _.id === n.id ? {
          ..._,
          desc: v
        } : _) : x === "remove" ? y = d.filter((_) => _.id !== n.id) : y = [{
          id: n.id,
          desc: v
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
}, CE = [
  IR,
  uE,
  iE,
  lE,
  GR,
  FR,
  cE,
  //depends on ColumnFaceting
  sE,
  //depends on ColumnFiltering
  bE,
  tE,
  //depends on RowSorting
  fE,
  dE,
  pE,
  gE,
  rE
];
function _E(n) {
  var l, r;
  const a = [...CE, ...(l = n._features) != null ? l : []];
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
  const v = {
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
    _getDefaultColumnDef: me(() => [u.options.defaultColumn], (S) => {
      var _;
      return S = (_ = S) != null ? _ : {}, {
        header: (E) => {
          const R = E.header.column.columnDef;
          return R.accessorKey ? R.accessorKey : R.accessorFn ? R.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (E) => {
          var R, w;
          return (R = (w = E.renderValue()) == null || w.toString == null ? void 0 : w.toString()) != null ? R : null;
        },
        ...u._features.reduce((E, R) => Object.assign(E, R.getDefaultColumnDef == null ? void 0 : R.getDefaultColumnDef()), {}),
        ...S
      };
    }, ve(n, "debugColumns")),
    _getColumnDefs: () => u.options.columns,
    getAllColumns: me(() => [u._getColumnDefs()], (S) => {
      const _ = function(E, R, w) {
        return w === void 0 && (w = 0), E.map((T) => {
          const B = BR(u, T, w, R), H = T;
          return B.columns = H.columns ? _(H.columns, B, w + 1) : [], B;
        });
      };
      return _(S);
    }, ve(n, "debugColumns")),
    getAllFlatColumns: me(() => [u.getAllColumns()], (S) => S.flatMap((_) => _.getFlatColumns()), ve(n, "debugColumns")),
    _getAllFlatColumnsById: me(() => [u.getAllFlatColumns()], (S) => S.reduce((_, E) => (_[E.id] = E, _), {}), ve(n, "debugColumns")),
    getAllLeafColumns: me(() => [u.getAllColumns(), u._getOrderColumnsFn()], (S, _) => {
      let E = S.flatMap((R) => R.getLeafColumns());
      return _(E);
    }, ve(n, "debugColumns")),
    getColumn: (S) => u._getAllFlatColumnsById()[S]
  };
  Object.assign(u, v);
  for (let S = 0; S < u._features.length; S++) {
    const _ = u._features[S];
    _ == null || _.createTable == null || _.createTable(u);
  }
  return u;
}
function RE() {
  return (n) => me(() => [n.options.data], (l) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(u, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let y = 0; y < u.length; y++) {
        const x = qR(n, n._getRowId(u[y], y, d), u[y], y, f, void 0, d == null ? void 0 : d.id);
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
function e0(n, l) {
  return n ? EE(n) ? /* @__PURE__ */ h.createElement(n, l) : n : null;
}
function EE(n) {
  return wE(n) || typeof n == "function" || TE(n);
}
function wE(n) {
  return typeof n == "function" && (() => {
    const l = Object.getPrototypeOf(n);
    return l.prototype && l.prototype.isReactComponent;
  })();
}
function TE(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function OE(n) {
  const l = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [r] = h.useState(() => ({
    current: _E(l)
  })), [a, u] = h.useState(() => r.current.initialState);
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
const DE = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), rS = (...n) => n.filter((l, r, a) => !!l && l.trim() !== "" && a.indexOf(l) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var AE = {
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
const ME = h.forwardRef(
  ({
    color: n = "currentColor",
    size: l = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: u = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => h.createElement(
    "svg",
    {
      ref: m,
      ...AE,
      width: l,
      height: l,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(l) : r,
      className: rS("lucide", u),
      ...p
    },
    [
      ...d.map(([y, x]) => h.createElement(y, x)),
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
const hn = (n, l) => {
  const r = h.forwardRef(
    ({ className: a, ...u }, f) => h.createElement(ME, {
      ref: f,
      iconNode: l,
      className: rS(`lucide-${DE(n)}`, a),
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
const NE = hn("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zE = hn("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jE = hn("Bot", [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const PE = hn("Cable", [
  [
    "path",
    {
      d: "M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1",
      key: "10bnsj"
    }
  ],
  ["path", { d: "M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9", key: "1eqmu1" }],
  ["path", { d: "M21 21v-2h-4", key: "14zm7j" }],
  ["path", { d: "M3 5h4V3", key: "z442eg" }],
  [
    "path",
    { d: "M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3", key: "ebdjd7" }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const HE = hn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UE = hn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const LE = hn("CircleDollarSign", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $E = hn("GitBranch", [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const VE = hn("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const BE = hn("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IE = hn("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qE = hn("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), GE = {
  eyebrow: "Model gateway",
  catalogTitle: "Model catalog",
  catalogDescription: "Published models available to authorized coding runtimes.",
  connectionsTitle: "Provider connections",
  connectionsDescription: "Bind providers to scoped Secret grants without exposing credentials.",
  pricingTitle: "Pricing revisions",
  pricingDescription: "Publish immutable provider cost and tenant credit snapshots.",
  routesTitle: "Model routes",
  routesDescription: "Pin an exposed model route to exact connection and pricing revisions.",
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
  total: "Total",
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
  details: "Configuration details",
  detailsDescription: "The immutable identifiers and limits used for this revision.",
  close: "Close",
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
}, FE = {
  eyebrow: "モデルゲートウェイ",
  catalogTitle: "モデルカタログ",
  catalogDescription: "許可された Coding Runtime が利用できる公開済みモデルです。",
  connectionsTitle: "プロバイダー接続",
  connectionsDescription: "認証情報を公開せず、限定された Secret 許可で接続します。",
  pricingTitle: "料金リビジョン",
  pricingDescription: "不変のプロバイダーコストとテナントクレジットを公開します。",
  routesTitle: "モデルルート",
  routesDescription: "公開モデルを正確な接続・料金リビジョンに固定します。",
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
  total: "合計",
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
  details: "設定の詳細",
  detailsDescription: "このリビジョンで使用する不変 ID と制限です。",
  close: "閉じる",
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
}, YE = {
  eyebrow: "模型网关",
  catalogTitle: "模型目录",
  catalogDescription: "供已授权 Coding Runtime 使用的已发布模型。",
  connectionsTitle: "供应商连接",
  connectionsDescription: "通过受限 Secret 授权连接供应商，不暴露凭据。",
  pricingTitle: "定价版本",
  pricingDescription: "发布不可变的供应商成本与租户额度快照。",
  routesTitle: "模型路由",
  routesDescription: "将对外模型路由绑定到精确的连接和定价版本。",
  catalogBoundaryTitle: "可供 Runtime 使用的模型",
  catalogBoundaryDescription: "这里只显示已发布路由；供应商凭据不会进入浏览器或 Runtime。",
  connectionsBoundaryTitle: "只保存引用，不保存明文密钥",
  connectionsBoundaryDescription: "连接只保存 Secret 和授权标识，API Key 仅在调用时解析。",
  pricingBoundaryTitle: "不可变的财务依据",
  pricingBoundaryDescription: "费率变更产生新版本；历史用量仍可追溯到旧版本。",
  routesBoundaryTitle: "精确版本绑定",
  routesBoundaryDescription: "每条路由都固定协议、连接版本、定价版本和 Runtime 限额。",
  publishConnection: "发布连接",
  publishPricing: "发布定价",
  publishRoute: "发布路由",
  total: "总数",
  published: "已发布",
  inactive: "不可用",
  search: "搜索",
  searchCatalogPlaceholder: "搜索模型或路由",
  searchConnectionsPlaceholder: "搜索供应商或连接",
  searchPricingPlaceholder: "搜索定价版本",
  searchRoutesPlaceholder: "搜索路由或上游模型",
  allStatuses: "全部状态",
  active: "可用",
  revoked: "已撤销",
  retired: "已停用",
  disabled: "已禁用",
  routeKey: "路由标识",
  routeRevision: "路由版本",
  model: "模型",
  protocol: "协议",
  maxOutputTokens: "最大输出",
  connectionKey: "连接标识",
  connectionRevision: "连接版本",
  provider: "供应商",
  upstream: "上游地址",
  authScheme: "认证方式",
  pricingRevision: "定价版本",
  currency: "币种",
  inputProviderRate: "输入成本微单位 / 百万",
  outputProviderRate: "输出成本微单位 / 百万",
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
  details: "配置详情",
  detailsDescription: "该版本使用的不可变标识与限额。",
  close: "关闭",
  revoke: "撤销",
  retire: "停用",
  disable: "禁用",
  connectionDialogTitle: "发布供应商连接",
  connectionDialogDescription: "引用已授权的 Secret；请勿在此粘贴供应商 API Key。",
  pricingDialogTitle: "发布定价版本",
  pricingDialogDescription: "费率使用每百万 Token 的整数微单位或额度单位。",
  routeDialogTitle: "发布模型路由",
  routeDialogDescription: "开放模型前，先固定已发布的连接和定价版本。",
  revokeTitle: "确定撤销此连接？",
  revokeDescription: "撤销后，新调用不能再使用此连接版本。",
  retireTitle: "确定停用此定价？",
  retireDescription: "新路由不能再使用此定价版本，历史依据仍会保留。",
  disableTitle: "确定禁用此路由？",
  disableDescription: "记录新的禁用版本后，Coding Runtime 将无法继续调用此路由。",
  credentialSecretId: "Secret ID",
  credentialGrantId: "使用授权 ID",
  credentialPurpose: "凭据用途",
  authHeaderName: "自定义 Header 名称",
  noCredentialHint: "这里只提交标识符，不接受 Secret 值或任何 LLM Token。",
  bearer: "Bearer Token",
  xApiKey: "X-API-Key",
  customHeader: "自定义 Header",
  usd: "美元 USD",
  cny: "人民币 CNY",
  cacheReadProviderRate: "缓存读取成本微单位 / 百万",
  cacheWriteProviderRate: "缓存写入成本微单位 / 百万",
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
}, kE = { "en-US": GE, "zh-CN": YE, "ja-JP": FE };
function XE(n) {
  const l = n.trim().toLowerCase();
  return l === "zh" || l.startsWith("zh-") ? "zh-CN" : l === "ja" || l.startsWith("ja-") ? "ja-JP" : "en-US";
}
function KE(n) {
  const l = XE(n), r = kE[l], a = new Intl.NumberFormat(l);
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
class qn extends Error {
  constructor(l, r) {
    super(r), this.status = l, this.code = r, this.name = "ApiFailure";
  }
}
const kn = "/api/model-management/v1", ZE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, QE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, t0 = /^[A-Za-z0-9_-]{1,1024}$/, JE = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, WE = /* @__PURE__ */ new Set([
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
]), ew = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages"]), tw = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function nw(n, l, r) {
  return dc(n, `${kn}/catalog`, l, dw, r);
}
function iw(n, l, r) {
  return dc(n, `${kn}/connections`, l, uS, r);
}
function lw(n, l, r) {
  return dc(n, `${kn}/pricing-revisions`, l, cS, r);
}
function ow(n, l, r) {
  return dc(n, `${kn}/routes`, l, sS, r);
}
async function rw(n, l, r) {
  const a = await Jo(n, `${kn}/connections`, {
    connection_key: l.connectionKey,
    connection_revision: l.connectionRevision,
    provider: l.provider,
    upstream: l.upstream,
    credential_secret_id: l.credentialSecretId,
    credential_grant_id: l.credentialGrantId,
    credential_purpose: l.credentialPurpose,
    auth_scheme: l.authScheme,
    ...l.authHeaderName ? { auth_header_name: l.authHeaderName } : {}
  }, void 0, r), u = uS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function aw(n, l, r) {
  nc(l.connectionKey), nc(l.connectionRevision);
  const a = await Jo(
    n,
    `${kn}/connections/${encodeURIComponent(l.connectionKey)}/revisions/${encodeURIComponent(l.connectionRevision)}/revoke`,
    void 0,
    l.revision,
    r
  );
  Np(a, "revoked");
}
async function uw(n, l, r) {
  const a = await Jo(n, `${kn}/pricing-revisions`, pw(l), void 0, r), u = cS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function cw(n, l, r) {
  vw(l.pricingRevision);
  const a = await Jo(n, `${kn}/pricing-revisions/${encodeURIComponent(l.pricingRevision)}/retire`, void 0, l.revision, r);
  Np(a, "retired");
}
async function sw(n, l, r) {
  const a = await Jo(n, `${kn}/routes`, {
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
  }, l.expectedRevision, r, !0), u = sS(a.body);
  return u.revision !== a.revision && Mt(), u;
}
async function fw(n, l, r, a) {
  nc(l.routeKey), nc(r);
  const u = await Jo(n, `${kn}/routes/${encodeURIComponent(l.routeKey)}/disable`, {
    disabled_route_revision: r
  }, l.revision, a);
  Np(u, "disabled");
}
async function dc(n, l, r, a, u) {
  const f = new URLSearchParams({ limit: "50" });
  if (r !== void 0) {
    if (!t0.test(r)) throw new qn(400, "invalid_request");
    f.set("cursor", r);
  }
  const d = await aS(n, `${l}?${f.toString()}`, { method: "GET", signal: u }), p = await fS(d);
  return (!Kl(p) || !(Gl(p, ["items"]) || Gl(p, ["items", "next_cursor"])) || !Array.isArray(p.items) || p.items.length > 50 || "next_cursor" in p && (typeof p.next_cursor != "string" || !t0.test(p.next_cursor))) && Mt(), {
    items: p.items.map(a),
    ...typeof p.next_cursor == "string" ? { nextCursor: p.next_cursor } : {}
  };
}
async function Jo(n, l, r, a, u, f = !1) {
  if (a !== void 0 && !(f ? vS(a) : ql(a)))
    throw new qn(400, "invalid_request");
  const d = await aS(n, l, {
    method: "POST",
    headers: {
      "Idempotency-Key": crypto.randomUUID(),
      ...r === void 0 ? {} : { "Content-Type": "application/json" },
      ...a === void 0 ? {} : { "If-Match": `"${a}"` }
    },
    ...r === void 0 ? {} : { body: JSON.stringify(r) },
    signal: u
  });
  return { body: await fS(d), revision: gw(d) };
}
function aS(n, l, r) {
  return n.request({
    audience: PR,
    path: l,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function dw(n) {
  return (!Kl(n) || !Gl(n, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !dn(n.route_key) || !dn(n.route_revision) || !mS(n.protocol) || !ic(n.model, 256) || !ql(n.max_output_tokens)) && Mt(), {
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    protocol: n.protocol,
    model: n.model,
    maxOutputTokens: n.max_output_tokens
  };
}
function uS(n) {
  Kl(n) || Mt();
  const l = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in n ? [...l, "auth_header_name"] : l;
  return (!Gl(n, r) || !dn(n.connection_key) || !dn(n.connection_revision) || !dn(n.provider) || !gS(n.upstream) || !dn(n.credential_secret_id) || !dn(n.credential_grant_id) || n.credential_purpose !== "native_model_provider" || !yw(n.auth_scheme) || n.status !== "active" && n.status !== "revoked" || !ql(n.revision) || "auth_header_name" in n && !pS(n.auth_header_name)) && Mt(), (n.auth_scheme === "custom_header" && !("auth_header_name" in n) || n.auth_scheme !== "custom_header" && "auth_header_name" in n) && Mt(), {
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
function cS(n) {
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
  return (!Kl(n) || !Gl(n, l) || !oa(n.pricing_revision) || n.currency !== "USD" && n.currency !== "CNY" || !l.slice(2, 10).every((r) => vS(n[r])) || n.status !== "published" && n.status !== "retired" || !ql(n.revision)) && Mt(), {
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
function sS(n) {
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
  return (!Kl(n) || !Gl(n, l) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision].every(dn) || !oa(n.pricing_revision) || !mS(n.protocol) || !ic(n.upstream_model, 256) || !l.slice(7, 12).every((r) => ql(n[r])) || n.status !== "published" && n.status !== "disabled" || !ql(n.revision)) && Mt(), {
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
function pw(n) {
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
function Np(n, l) {
  (!Kl(n.body) || !Gl(n.body, ["status", "revision"]) || n.body.status !== l || n.body.revision !== n.revision) && Mt();
}
function gw(n) {
  const l = n.headers.get("ETag");
  (l === null || !/^"[1-9][0-9]*"$/.test(l)) && Mt();
  const r = l.slice(1, -1), a = Number(r);
  return (!ql(a) || String(a) !== r) && Mt(), a;
}
async function fS(n) {
  var a, u;
  if (!n.ok) throw await mw(n);
  ((u = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : u.trim().toLowerCase()) !== "application/json" && Mt();
  const r = await dS(n, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    Mt();
  }
}
async function mw(n) {
  let l = "request_failed";
  try {
    const r = JSON.parse(await dS(n, 8192));
    Kl(r) && (ic(r.error, 128) || ic(r.code, 128)) && (l = String(r.error ?? r.code));
  } catch {
  }
  return new qn(n.status, l);
}
async function dS(n, l) {
  const r = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > l) throw new qn(502, "response_too_large");
  if (!n.body) return "";
  const a = n.body.getReader(), u = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await a.read();
    if (p) break;
    if (f += m.byteLength, f > l)
      throw await a.cancel(), new qn(502, "response_too_large");
    d += u.decode(m, { stream: !0 });
  }
  return d + u.decode();
}
function nc(n) {
  if (!dn(n)) throw new qn(400, "invalid_request");
}
function vw(n) {
  if (!oa(n)) throw new qn(400, "invalid_request");
}
function dn(n) {
  return typeof n == "string" && ZE.test(n);
}
function oa(n) {
  return typeof n == "string" && QE.test(n);
}
function pS(n) {
  return typeof n == "string" && JE.test(n) && !WE.has(n.toLowerCase());
}
function gS(n) {
  if (typeof n != "string" || n.length > 2048) return !1;
  try {
    const l = new URL(n);
    return l.protocol === "https:" && l.username === "" && l.password === "" && l.port === "" && l.search === "" && l.hash === "" && l.pathname === "/" && hw(l.hostname);
  } catch {
    return !1;
  }
}
function hw(n) {
  const l = n.endsWith(".") ? n.slice(0, -1) : n;
  return l === "" || l.length > 253 || l.toLowerCase() === "localhost" ? !1 : l.startsWith("[") && l.endsWith("]") ? /^[0-9a-f:]+$/i.test(l.slice(1, -1)) : l.split(".").every((r) => r.length > 0 && r.length <= 63 && !r.startsWith("-") && !r.endsWith("-") && /^[a-z0-9-]+$/i.test(r));
}
function mS(n) {
  return typeof n == "string" && ew.has(n);
}
function yw(n) {
  return typeof n == "string" && tw.has(n);
}
function ic(n, l) {
  return typeof n == "string" && n.length > 0 && n.length <= l && !/[\u0000\r\n<>]/.test(n);
}
function ql(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function vS(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n >= 0;
}
function Kl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Gl(n, l) {
  const r = Object.keys(n).sort(), a = [...l].sort();
  return r.length === a.length && r.every((u, f) => u === a[f]);
}
function Mt() {
  throw new qn(502, "invalid_response");
}
function Sw(n, l) {
  const r = h.createContext(l), a = (f) => {
    const { children: d, ...p } = f, m = h.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ C.jsx(r.Provider, { value: m, children: d });
  };
  a.displayName = n + "Provider";
  function u(f) {
    const d = h.useContext(r);
    if (d) return d;
    if (l !== void 0) return l;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [a, u];
}
function hS(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = h.createContext(d), m = r.length;
    r = [...r, d];
    const y = (v) => {
      var T;
      const { scope: S, children: _, ...E } = v, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ C.jsx(R.Provider, { value: w, children: _ });
    };
    y.displayName = f + "Provider";
    function x(v, S) {
      var R;
      const _ = ((R = S == null ? void 0 : S[n]) == null ? void 0 : R[m]) || p, E = h.useContext(_);
      if (E) return E;
      if (d !== void 0) return d;
      throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return [y, x];
  }
  const u = () => {
    const f = r.map((d) => h.createContext(d));
    return function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    };
  };
  return u.scopeName = n, [a, xw(u, ...l)];
}
function xw(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = () => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const v = m(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = l.scopeName, r;
}
function n0(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
function yS(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = n0(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : n0(n[u], null);
        }
      };
  };
}
function Ti(...n) {
  return h.useCallback(yS(...n), n);
}
function bi(n, l, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(u) {
    if (n == null || n(u), r === !1 || !u.defaultPrevented)
      return l == null ? void 0 : l(u);
  };
}
var lc = globalThis != null && globalThis.document ? h.useLayoutEffect : () => {
}, bw = Vt[" useId ".trim().toString()] || (() => {
}), Cw = 0;
function Nd(n) {
  const [l, r] = h.useState(bw());
  return lc(() => {
    r((a) => a ?? String(Cw++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
function Ko(n) {
  const l = h.useRef(n);
  return h.useEffect(() => {
    l.current = n;
  }), h.useMemo(() => (...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }, []);
}
function _w({
  prop: n,
  defaultProp: l,
  onChange: r = () => {
  }
}) {
  const [a, u] = Rw({ defaultProp: l, onChange: r }), f = n !== void 0, d = f ? n : a, p = Ko(r), m = h.useCallback(
    (y) => {
      if (f) {
        const v = typeof y == "function" ? y(n) : y;
        v !== n && p(v);
      } else
        u(y);
    },
    [f, n, u, p]
  );
  return [d, m];
}
function Rw({
  defaultProp: n,
  onChange: l
}) {
  const r = h.useState(n), [a] = r, u = h.useRef(a), f = Ko(l);
  return h.useEffect(() => {
    u.current !== a && (f(a), u.current = a);
  }, [a, u, f]), r;
}
var yn = Z0();
const Ew = /* @__PURE__ */ K0(yn);
// @__NO_SIDE_EFFECTS__
function SS(n) {
  const l = /* @__PURE__ */ ww(n), r = h.forwardRef((a, u) => {
    const { children: f, ...d } = a, p = h.Children.toArray(f), m = p.find(Ow);
    if (m) {
      const y = m.props.children, x = p.map((v) => v === m ? h.Children.count(y) > 1 ? h.Children.only(null) : h.isValidElement(y) ? y.props.children : null : v);
      return /* @__PURE__ */ C.jsx(l, { ...d, ref: u, children: h.isValidElement(y) ? h.cloneElement(y, void 0, x) : null });
    }
    return /* @__PURE__ */ C.jsx(l, { ...d, ref: u, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function ww(n) {
  const l = h.forwardRef((r, a) => {
    const { children: u, ...f } = r;
    if (h.isValidElement(u)) {
      const d = Aw(u), p = Dw(f, u.props);
      return u.type !== h.Fragment && (p.ref = a ? yS(a, d) : d), h.cloneElement(u, p);
    }
    return h.Children.count(u) > 1 ? h.Children.only(null) : null;
  });
  return l.displayName = `${n}.SlotClone`, l;
}
var xS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Tw(n) {
  const l = ({ children: r }) => /* @__PURE__ */ C.jsx(C.Fragment, { children: r });
  return l.displayName = `${n}.Slottable`, l.__radixId = xS, l;
}
function Ow(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === xS;
}
function Dw(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      f(...p), u(...p);
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" && (r[a] = [u, f].filter(Boolean).join(" "));
  }
  return { ...n, ...r };
}
function Aw(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Mw = [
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
], Oi = Mw.reduce((n, l) => {
  const r = /* @__PURE__ */ SS(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function Nw(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
function zw(n) {
  const l = h.useRef(n);
  return h.useEffect(() => {
    l.current = n;
  }), h.useMemo(() => (...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }, []);
}
function jw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = zw(n);
  h.useEffect(() => {
    const a = (u) => {
      u.key === "Escape" && r(u);
    };
    return l.addEventListener("keydown", a, { capture: !0 }), () => l.removeEventListener("keydown", a, { capture: !0 });
  }, [r, l]);
}
var Pw = "DismissableLayer", np = "dismissableLayer.update", Hw = "dismissableLayer.pointerDownOutside", Uw = "dismissableLayer.focusOutside", i0, bS = h.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), CS = h.forwardRef(
  (n, l) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: u,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: p,
      ...m
    } = n, y = h.useContext(bS), [x, v] = h.useState(null), S = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = h.useState({}), E = Ti(l, (U) => v(U)), R = Array.from(y.layers), [w] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), T = R.indexOf(w), B = x ? R.indexOf(x) : -1, H = y.layersWithOutsidePointerEventsDisabled.size > 0, j = B >= T, N = Vw((U) => {
      const G = U.target, Z = [...y.branches].some((J) => J.contains(G));
      !j || Z || (u == null || u(U), d == null || d(U), U.defaultPrevented || p == null || p());
    }, S), L = Bw((U) => {
      const G = U.target;
      [...y.branches].some((J) => J.contains(G)) || (f == null || f(U), d == null || d(U), U.defaultPrevented || p == null || p());
    }, S);
    return jw((U) => {
      B === y.layers.size - 1 && (a == null || a(U), !U.defaultPrevented && p && (U.preventDefault(), p()));
    }, S), h.useEffect(() => {
      if (x)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (i0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(x)), y.layers.add(x), l0(), () => {
          r && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = i0);
        };
    }, [x, S, r, y]), h.useEffect(() => () => {
      x && (y.layers.delete(x), y.layersWithOutsidePointerEventsDisabled.delete(x), l0());
    }, [x, y]), h.useEffect(() => {
      const U = () => _({});
      return document.addEventListener(np, U), () => document.removeEventListener(np, U);
    }, []), /* @__PURE__ */ C.jsx(
      Oi.div,
      {
        ...m,
        ref: E,
        style: {
          pointerEvents: H ? j ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: bi(n.onFocusCapture, L.onFocusCapture),
        onBlurCapture: bi(n.onBlurCapture, L.onBlurCapture),
        onPointerDownCapture: bi(
          n.onPointerDownCapture,
          N.onPointerDownCapture
        )
      }
    );
  }
);
CS.displayName = Pw;
var Lw = "DismissableLayerBranch", $w = h.forwardRef((n, l) => {
  const r = h.useContext(bS), a = h.useRef(null), u = Ti(l, a);
  return h.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ C.jsx(Oi.div, { ...n, ref: u });
});
$w.displayName = Lw;
function Vw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Ko(n), a = h.useRef(!1), u = h.useRef(() => {
  });
  return h.useEffect(() => {
    const f = (p) => {
      if (p.target && !a.current) {
        let m = function() {
          _S(
            Hw,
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
function Bw(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Ko(n), a = h.useRef(!1);
  return h.useEffect(() => {
    const u = (f) => {
      f.target && !a.current && _S(Uw, r, { originalEvent: f }, {
        discrete: !1
      });
    };
    return l.addEventListener("focusin", u), () => l.removeEventListener("focusin", u);
  }, [l, r]), {
    onFocusCapture: () => a.current = !0,
    onBlurCapture: () => a.current = !1
  };
}
function l0() {
  const n = new CustomEvent(np);
  document.dispatchEvent(n);
}
function _S(n, l, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  l && u.addEventListener(n, l, { once: !0 }), a ? Nw(u, f) : u.dispatchEvent(f);
}
var zd = "focusScope.autoFocusOnMount", jd = "focusScope.autoFocusOnUnmount", o0 = { bubbles: !1, cancelable: !0 }, Iw = "FocusScope", RS = h.forwardRef((n, l) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: u,
    onUnmountAutoFocus: f,
    ...d
  } = n, [p, m] = h.useState(null), y = Ko(u), x = Ko(f), v = h.useRef(null), S = Ti(l, (R) => m(R)), _ = h.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  h.useEffect(() => {
    if (a) {
      let R = function(H) {
        if (_.paused || !p) return;
        const j = H.target;
        p.contains(j) ? v.current = j : ul(v.current, { select: !0 });
      }, w = function(H) {
        if (_.paused || !p) return;
        const j = H.relatedTarget;
        j !== null && (p.contains(j) || ul(v.current, { select: !0 }));
      }, T = function(H) {
        if (document.activeElement === document.body)
          for (const N of H)
            N.removedNodes.length > 0 && ul(p);
      };
      document.addEventListener("focusin", R), document.addEventListener("focusout", w);
      const B = new MutationObserver(T);
      return p && B.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", R), document.removeEventListener("focusout", w), B.disconnect();
      };
    }
  }, [a, p, _.paused]), h.useEffect(() => {
    if (p) {
      a0.add(_);
      const R = document.activeElement;
      if (!p.contains(R)) {
        const T = new CustomEvent(zd, o0);
        p.addEventListener(zd, y), p.dispatchEvent(T), T.defaultPrevented || (qw(Xw(ES(p)), { select: !0 }), document.activeElement === R && ul(p));
      }
      return () => {
        p.removeEventListener(zd, y), setTimeout(() => {
          const T = new CustomEvent(jd, o0);
          p.addEventListener(jd, x), p.dispatchEvent(T), T.defaultPrevented || ul(R ?? document.body, { select: !0 }), p.removeEventListener(jd, x), a0.remove(_);
        }, 0);
      };
    }
  }, [p, y, x, _]);
  const E = h.useCallback(
    (R) => {
      if (!r && !a || _.paused) return;
      const w = R.key === "Tab" && !R.altKey && !R.ctrlKey && !R.metaKey, T = document.activeElement;
      if (w && T) {
        const B = R.currentTarget, [H, j] = Gw(B);
        H && j ? !R.shiftKey && T === j ? (R.preventDefault(), r && ul(H, { select: !0 })) : R.shiftKey && T === H && (R.preventDefault(), r && ul(j, { select: !0 })) : T === B && R.preventDefault();
      }
    },
    [r, a, _.paused]
  );
  return /* @__PURE__ */ C.jsx(Oi.div, { tabIndex: -1, ...d, ref: S, onKeyDown: E });
});
RS.displayName = Iw;
function qw(n, { select: l = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (ul(a, { select: l }), document.activeElement !== r) return;
}
function Gw(n) {
  const l = ES(n), r = r0(l, n), a = r0(l.reverse(), n);
  return [r, a];
}
function ES(n) {
  const l = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const u = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || u ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) l.push(r.currentNode);
  return l;
}
function r0(n, l) {
  for (const r of n)
    if (!Fw(r, { upTo: l })) return r;
}
function Fw(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function Yw(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function ul(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const r = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== r && Yw(n) && l && n.select();
  }
}
var a0 = kw();
function kw() {
  let n = [];
  return {
    add(l) {
      const r = n[0];
      l !== r && (r == null || r.pause()), n = u0(n, l), n.unshift(l);
    },
    remove(l) {
      var r;
      n = u0(n, l), (r = n[0]) == null || r.resume();
    }
  };
}
function u0(n, l) {
  const r = [...n], a = r.indexOf(l);
  return a !== -1 && r.splice(a, 1), r;
}
function Xw(n) {
  return n.filter((l) => l.tagName !== "A");
}
var Kw = "Portal", wS = h.forwardRef((n, l) => {
  var p;
  const { container: r, ...a } = n, [u, f] = h.useState(!1);
  lc(() => f(!0), []);
  const d = r || u && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? Ew.createPortal(/* @__PURE__ */ C.jsx(Oi.div, { ...a, ref: l }), d) : null;
});
wS.displayName = Kw;
function Zw(n, l) {
  return h.useReducer((r, a) => l[r][a] ?? r, n);
}
var pc = (n) => {
  const { present: l, children: r } = n, a = Qw(l), u = typeof r == "function" ? r({ present: a.isPresent }) : h.Children.only(r), f = Ti(a.ref, Jw(u));
  return typeof r == "function" || a.isPresent ? h.cloneElement(u, { ref: f }) : null;
};
pc.displayName = "Presence";
function Qw(n) {
  const [l, r] = h.useState(), a = h.useRef({}), u = h.useRef(n), f = h.useRef("none"), d = n ? "mounted" : "unmounted", [p, m] = Zw(d, {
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
  return h.useEffect(() => {
    const y = Vu(a.current);
    f.current = p === "mounted" ? y : "none";
  }, [p]), lc(() => {
    const y = a.current, x = u.current;
    if (x !== n) {
      const S = f.current, _ = Vu(y);
      n ? m("MOUNT") : _ === "none" || (y == null ? void 0 : y.display) === "none" ? m("UNMOUNT") : m(x && S !== _ ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, m]), lc(() => {
    if (l) {
      let y;
      const x = l.ownerDocument.defaultView ?? window, v = (_) => {
        const R = Vu(a.current).includes(_.animationName);
        if (_.target === l && R && (m("ANIMATION_END"), !u.current)) {
          const w = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", y = x.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = w);
          });
        }
      }, S = (_) => {
        _.target === l && (f.current = Vu(a.current));
      };
      return l.addEventListener("animationstart", S), l.addEventListener("animationcancel", v), l.addEventListener("animationend", v), () => {
        x.clearTimeout(y), l.removeEventListener("animationstart", S), l.removeEventListener("animationcancel", v), l.removeEventListener("animationend", v);
      };
    } else
      m("ANIMATION_END");
  }, [l, m]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: h.useCallback((y) => {
      y && (a.current = getComputedStyle(y)), r(y);
    }, [])
  };
}
function Vu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function Jw(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Pd = 0;
function Ww() {
  h.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? c0()), document.body.insertAdjacentElement("beforeend", n[1] ?? c0()), Pd++, () => {
      Pd === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((l) => l.remove()), Pd--;
    };
  }, []);
}
function c0() {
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
function TS(n, l) {
  var r = {};
  for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && l.indexOf(a) < 0 && (r[a] = n[a]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, a = Object.getOwnPropertySymbols(n); u < a.length; u++)
      l.indexOf(a[u]) < 0 && Object.prototype.propertyIsEnumerable.call(n, a[u]) && (r[a[u]] = n[a[u]]);
  return r;
}
function eT(n, l, r) {
  if (r || arguments.length === 2) for (var a = 0, u = l.length, f; a < u; a++)
    (f || !(a in l)) && (f || (f = Array.prototype.slice.call(l, 0, a)), f[a] = l[a]);
  return n.concat(f || Array.prototype.slice.call(l));
}
var Zu = "right-scroll-bar-position", Qu = "width-before-scroll-bar", tT = "with-scroll-bars-hidden", nT = "--removed-body-scroll-bar-size";
function Hd(n, l) {
  return typeof n == "function" ? n(l) : n && (n.current = l), n;
}
function iT(n, l) {
  var r = h.useState(function() {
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
var lT = typeof window < "u" ? h.useLayoutEffect : h.useEffect, s0 = /* @__PURE__ */ new WeakMap();
function oT(n, l) {
  var r = iT(null, function(a) {
    return n.forEach(function(u) {
      return Hd(u, a);
    });
  });
  return lT(function() {
    var a = s0.get(r);
    if (a) {
      var u = new Set(a), f = new Set(n), d = r.current;
      u.forEach(function(p) {
        f.has(p) || Hd(p, null);
      }), f.forEach(function(p) {
        u.has(p) || Hd(p, d);
      });
    }
    s0.set(r, n);
  }, [n]), r;
}
function rT(n) {
  return n;
}
function aT(n, l) {
  l === void 0 && (l = rT);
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
function uT(n) {
  n === void 0 && (n = {});
  var l = aT(null);
  return l.options = Bn({ async: !0, ssr: !1 }, n), l;
}
var OS = function(n) {
  var l = n.sideCar, r = TS(n, ["sideCar"]);
  if (!l)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = l.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return h.createElement(a, Bn({}, r));
};
OS.isSideCarExport = !0;
function cT(n, l) {
  return n.useMedium(l), OS;
}
var DS = uT(), Ud = function() {
}, gc = h.forwardRef(function(n, l) {
  var r = h.useRef(null), a = h.useState({
    onScrollCapture: Ud,
    onWheelCapture: Ud,
    onTouchMoveCapture: Ud
  }), u = a[0], f = a[1], d = n.forwardProps, p = n.children, m = n.className, y = n.removeScrollBar, x = n.enabled, v = n.shards, S = n.sideCar, _ = n.noRelative, E = n.noIsolation, R = n.inert, w = n.allowPinchZoom, T = n.as, B = T === void 0 ? "div" : T, H = n.gapMode, j = TS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = S, L = oT([r, l]), U = Bn(Bn({}, j), u);
  return h.createElement(
    h.Fragment,
    null,
    x && h.createElement(N, { sideCar: DS, removeScrollBar: y, shards: v, noRelative: _, noIsolation: E, inert: R, setCallbacks: f, allowPinchZoom: !!w, lockRef: r, gapMode: H }),
    d ? h.cloneElement(h.Children.only(p), Bn(Bn({}, U), { ref: L })) : h.createElement(B, Bn({}, U, { className: m, ref: L }), p)
  );
});
gc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
gc.classNames = {
  fullWidth: Qu,
  zeroRight: Zu
};
var sT = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function fT() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var l = sT();
  return l && n.setAttribute("nonce", l), n;
}
function dT(n, l) {
  n.styleSheet ? n.styleSheet.cssText = l : n.appendChild(document.createTextNode(l));
}
function pT(n) {
  var l = document.head || document.getElementsByTagName("head")[0];
  l.appendChild(n);
}
var gT = function() {
  var n = 0, l = null;
  return {
    add: function(r) {
      n == 0 && (l = fT()) && (dT(l, r), pT(l)), n++;
    },
    remove: function() {
      n--, !n && l && (l.parentNode && l.parentNode.removeChild(l), l = null);
    }
  };
}, mT = function() {
  var n = gT();
  return function(l, r) {
    h.useEffect(function() {
      return n.add(l), function() {
        n.remove();
      };
    }, [l && r]);
  };
}, AS = function() {
  var n = mT(), l = function(r) {
    var a = r.styles, u = r.dynamic;
    return n(a, u), null;
  };
  return l;
}, vT = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Ld = function(n) {
  return parseInt(n || "", 10) || 0;
}, hT = function(n) {
  var l = window.getComputedStyle(document.body), r = l[n === "padding" ? "paddingLeft" : "marginLeft"], a = l[n === "padding" ? "paddingTop" : "marginTop"], u = l[n === "padding" ? "paddingRight" : "marginRight"];
  return [Ld(r), Ld(a), Ld(u)];
}, yT = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return vT;
  var l = hT(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: l[0],
    top: l[1],
    right: l[2],
    gap: Math.max(0, a - r + l[2] - l[0])
  };
}, ST = AS(), Yo = "data-scroll-locked", xT = function(n, l, r, a) {
  var u = n.left, f = n.top, d = n.right, p = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(tT, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(p, "px ").concat(a, `;
  }
  body[`).concat(Yo, `] {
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
  
  .`).concat(Zu, ` {
    right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(Qu, ` {
    margin-right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(Zu, " .").concat(Zu, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat(Qu, " .").concat(Qu, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(Yo, `] {
    `).concat(nT, ": ").concat(p, `px;
  }
`);
}, f0 = function() {
  var n = parseInt(document.body.getAttribute(Yo) || "0", 10);
  return isFinite(n) ? n : 0;
}, bT = function() {
  h.useEffect(function() {
    return document.body.setAttribute(Yo, (f0() + 1).toString()), function() {
      var n = f0() - 1;
      n <= 0 ? document.body.removeAttribute(Yo) : document.body.setAttribute(Yo, n.toString());
    };
  }, []);
}, CT = function(n) {
  var l = n.noRelative, r = n.noImportant, a = n.gapMode, u = a === void 0 ? "margin" : a;
  bT();
  var f = h.useMemo(function() {
    return yT(u);
  }, [u]);
  return h.createElement(ST, { styles: xT(f, !l, u, r ? "" : "!important") });
}, ip = !1;
if (typeof window < "u")
  try {
    var Bu = Object.defineProperty({}, "passive", {
      get: function() {
        return ip = !0, !0;
      }
    });
    window.addEventListener("test", Bu, Bu), window.removeEventListener("test", Bu, Bu);
  } catch {
    ip = !1;
  }
var Io = ip ? { passive: !1 } : !1, _T = function(n) {
  return n.tagName === "TEXTAREA";
}, MS = function(n, l) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[l] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !_T(n) && r[l] === "visible")
  );
}, RT = function(n) {
  return MS(n, "overflowY");
}, ET = function(n) {
  return MS(n, "overflowX");
}, d0 = function(n, l) {
  var r = l.ownerDocument, a = l;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var u = NS(n, a);
    if (u) {
      var f = zS(n, a), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, wT = function(n) {
  var l = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    l,
    r,
    a
  ];
}, TT = function(n) {
  var l = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    l,
    r,
    a
  ];
}, NS = function(n, l) {
  return n === "v" ? RT(l) : ET(l);
}, zS = function(n, l) {
  return n === "v" ? wT(l) : TT(l);
}, OT = function(n, l) {
  return n === "h" && l === "rtl" ? -1 : 1;
}, DT = function(n, l, r, a, u) {
  var f = OT(n, window.getComputedStyle(l).direction), d = f * a, p = r.target, m = l.contains(p), y = !1, x = d > 0, v = 0, S = 0;
  do {
    if (!p)
      break;
    var _ = zS(n, p), E = _[0], R = _[1], w = _[2], T = R - w - f * E;
    (E || T) && NS(n, p) && (v += T, S += E);
    var B = p.parentNode;
    p = B && B.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? B.host : B;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (l.contains(p) || l === p)
  );
  return (x && Math.abs(v) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, Iu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, p0 = function(n) {
  return [n.deltaX, n.deltaY];
}, g0 = function(n) {
  return n && "current" in n ? n.current : n;
}, AT = function(n, l) {
  return n[0] === l[0] && n[1] === l[1];
}, MT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, NT = 0, qo = [];
function zT(n) {
  var l = h.useRef([]), r = h.useRef([0, 0]), a = h.useRef(), u = h.useState(NT++)[0], f = h.useState(AS)[0], d = h.useRef(n);
  h.useEffect(function() {
    d.current = n;
  }, [n]), h.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var R = eT([n.lockRef.current], (n.shards || []).map(g0), !0).filter(Boolean);
      return R.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(u));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(u)), R.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(u));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = h.useCallback(function(R, w) {
    if ("touches" in R && R.touches.length === 2 || R.type === "wheel" && R.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Iu(R), B = r.current, H = "deltaX" in R ? R.deltaX : B[0] - T[0], j = "deltaY" in R ? R.deltaY : B[1] - T[1], N, L = R.target, U = Math.abs(H) > Math.abs(j) ? "h" : "v";
    if ("touches" in R && U === "h" && L.type === "range")
      return !1;
    var G = window.getSelection(), Z = G && G.anchorNode, J = Z ? Z === L || Z.contains(L) : !1;
    if (J)
      return !1;
    var re = d0(U, L);
    if (!re)
      return !0;
    if (re ? N = U : (N = U === "v" ? "h" : "v", re = d0(U, L)), !re)
      return !1;
    if (!a.current && "changedTouches" in R && (H || j) && (a.current = N), !N)
      return !0;
    var ie = a.current || N;
    return DT(ie, w, R, ie === "h" ? H : j);
  }, []), m = h.useCallback(function(R) {
    var w = R;
    if (!(!qo.length || qo[qo.length - 1] !== f)) {
      var T = "deltaY" in w ? p0(w) : Iu(w), B = l.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && AT(N.delta, T);
      })[0];
      if (B && B.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!B) {
        var H = (d.current.shards || []).map(g0).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), j = H.length > 0 ? p(w, H[0]) : !d.current.noIsolation;
        j && w.cancelable && w.preventDefault();
      }
    }
  }, []), y = h.useCallback(function(R, w, T, B) {
    var H = { name: R, delta: w, target: T, should: B, shadowParent: jT(T) };
    l.current.push(H), setTimeout(function() {
      l.current = l.current.filter(function(j) {
        return j !== H;
      });
    }, 1);
  }, []), x = h.useCallback(function(R) {
    r.current = Iu(R), a.current = void 0;
  }, []), v = h.useCallback(function(R) {
    y(R.type, p0(R), R.target, p(R, n.lockRef.current));
  }, []), S = h.useCallback(function(R) {
    y(R.type, Iu(R), R.target, p(R, n.lockRef.current));
  }, []);
  h.useEffect(function() {
    return qo.push(f), n.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", m, Io), document.addEventListener("touchmove", m, Io), document.addEventListener("touchstart", x, Io), function() {
      qo = qo.filter(function(R) {
        return R !== f;
      }), document.removeEventListener("wheel", m, Io), document.removeEventListener("touchmove", m, Io), document.removeEventListener("touchstart", x, Io);
    };
  }, []);
  var _ = n.removeScrollBar, E = n.inert;
  return h.createElement(
    h.Fragment,
    null,
    E ? h.createElement(f, { styles: MT(u) }) : null,
    _ ? h.createElement(CT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function jT(n) {
  for (var l = null; n !== null; )
    n instanceof ShadowRoot && (l = n.host, n = n.host), n = n.parentNode;
  return l;
}
const PT = cT(DS, zT);
var mc = h.forwardRef(function(n, l) {
  return h.createElement(gc, Bn({}, n, { ref: l, sideCar: PT }));
});
mc.classNames = gc.classNames;
var HT = function(n) {
  if (typeof document > "u")
    return null;
  var l = Array.isArray(n) ? n[0] : n;
  return l.ownerDocument.body;
}, Go = /* @__PURE__ */ new WeakMap(), qu = /* @__PURE__ */ new WeakMap(), Gu = {}, $d = 0, jS = function(n) {
  return n && (n.host || jS(n.parentNode));
}, UT = function(n, l) {
  return l.map(function(r) {
    if (n.contains(r))
      return r;
    var a = jS(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, LT = function(n, l, r, a) {
  var u = UT(l, Array.isArray(n) ? n : [n]);
  Gu[r] || (Gu[r] = /* @__PURE__ */ new WeakMap());
  var f = Gu[r], d = [], p = /* @__PURE__ */ new Set(), m = new Set(u), y = function(v) {
    !v || p.has(v) || (p.add(v), y(v.parentNode));
  };
  u.forEach(y);
  var x = function(v) {
    !v || m.has(v) || Array.prototype.forEach.call(v.children, function(S) {
      if (p.has(S))
        x(S);
      else
        try {
          var _ = S.getAttribute(a), E = _ !== null && _ !== "false", R = (Go.get(S) || 0) + 1, w = (f.get(S) || 0) + 1;
          Go.set(S, R), f.set(S, w), d.push(S), R === 1 && E && qu.set(S, !0), w === 1 && S.setAttribute(r, "true"), E || S.setAttribute(a, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", S, T);
        }
    });
  };
  return x(l), p.clear(), $d++, function() {
    d.forEach(function(v) {
      var S = Go.get(v) - 1, _ = f.get(v) - 1;
      Go.set(v, S), f.set(v, _), S || (qu.has(v) || v.removeAttribute(a), qu.delete(v)), _ || v.removeAttribute(r);
    }), $d--, $d || (Go = /* @__PURE__ */ new WeakMap(), Go = /* @__PURE__ */ new WeakMap(), qu = /* @__PURE__ */ new WeakMap(), Gu = {});
  };
}, $T = function(n, l, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), u = HT(n);
  return u ? (a.push.apply(a, Array.from(u.querySelectorAll("[aria-live], script"))), LT(a, u, r, "aria-hidden")) : function() {
    return null;
  };
}, zp = "Dialog", [PS, HS] = hS(zp), [VT, Tn] = PS(zp), US = (n) => {
  const {
    __scopeDialog: l,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = h.useRef(null), m = h.useRef(null), [y = !1, x] = _w({
    prop: a,
    defaultProp: u,
    onChange: f
  });
  return /* @__PURE__ */ C.jsx(
    VT,
    {
      scope: l,
      triggerRef: p,
      contentRef: m,
      contentId: Nd(),
      titleId: Nd(),
      descriptionId: Nd(),
      open: y,
      onOpenChange: x,
      onOpenToggle: h.useCallback(() => x((v) => !v), [x]),
      modal: d,
      children: r
    }
  );
};
US.displayName = zp;
var LS = "DialogTrigger", $S = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(LS, r), f = Ti(l, u.triggerRef);
    return /* @__PURE__ */ C.jsx(
      Oi.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": u.open,
        "aria-controls": u.contentId,
        "data-state": Hp(u.open),
        ...a,
        ref: f,
        onClick: bi(n.onClick, u.onOpenToggle)
      }
    );
  }
);
$S.displayName = LS;
var jp = "DialogPortal", [BT, VS] = PS(jp, {
  forceMount: void 0
}), BS = (n) => {
  const { __scopeDialog: l, forceMount: r, children: a, container: u } = n, f = Tn(jp, l);
  return /* @__PURE__ */ C.jsx(BT, { scope: l, forceMount: r, children: h.Children.map(a, (d) => /* @__PURE__ */ C.jsx(pc, { present: r || f.open, children: /* @__PURE__ */ C.jsx(wS, { asChild: !0, container: u, children: d }) })) });
};
BS.displayName = jp;
var oc = "DialogOverlay", IS = h.forwardRef(
  (n, l) => {
    const r = VS(oc, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Tn(oc, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ C.jsx(pc, { present: a || f.open, children: /* @__PURE__ */ C.jsx(qT, { ...u, ref: l }) }) : null;
  }
);
IS.displayName = oc;
var IT = /* @__PURE__ */ SS("DialogOverlay.RemoveScroll"), qT = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(oc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ C.jsx(mc, { as: IT, allowPinchZoom: !0, shards: [u.contentRef], children: /* @__PURE__ */ C.jsx(
        Oi.div,
        {
          "data-state": Hp(u.open),
          ...a,
          ref: l,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), Fl = "DialogContent", qS = h.forwardRef(
  (n, l) => {
    const r = VS(Fl, n.__scopeDialog), { forceMount: a = r.forceMount, ...u } = n, f = Tn(Fl, n.__scopeDialog);
    return /* @__PURE__ */ C.jsx(pc, { present: a || f.open, children: f.modal ? /* @__PURE__ */ C.jsx(GT, { ...u, ref: l }) : /* @__PURE__ */ C.jsx(FT, { ...u, ref: l }) });
  }
);
qS.displayName = Fl;
var GT = h.forwardRef(
  (n, l) => {
    const r = Tn(Fl, n.__scopeDialog), a = h.useRef(null), u = Ti(l, r.contentRef, a);
    return h.useEffect(() => {
      const f = a.current;
      if (f) return $T(f);
    }, []), /* @__PURE__ */ C.jsx(
      GS,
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
), FT = h.forwardRef(
  (n, l) => {
    const r = Tn(Fl, n.__scopeDialog), a = h.useRef(!1), u = h.useRef(!1);
    return /* @__PURE__ */ C.jsx(
      GS,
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
), GS = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: u, onCloseAutoFocus: f, ...d } = n, p = Tn(Fl, r), m = h.useRef(null), y = Ti(l, m);
    return Ww(), /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
      /* @__PURE__ */ C.jsx(
        RS,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: u,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ C.jsx(
            CS,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Hp(p.open),
              ...d,
              ref: y,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
        /* @__PURE__ */ C.jsx(kT, { titleId: p.titleId }),
        /* @__PURE__ */ C.jsx(KT, { contentRef: m, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Pp = "DialogTitle", FS = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(Pp, r);
    return /* @__PURE__ */ C.jsx(Oi.h2, { id: u.titleId, ...a, ref: l });
  }
);
FS.displayName = Pp;
var YS = "DialogDescription", kS = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(YS, r);
    return /* @__PURE__ */ C.jsx(Oi.p, { id: u.descriptionId, ...a, ref: l });
  }
);
kS.displayName = YS;
var XS = "DialogClose", KS = h.forwardRef(
  (n, l) => {
    const { __scopeDialog: r, ...a } = n, u = Tn(XS, r);
    return /* @__PURE__ */ C.jsx(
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
KS.displayName = XS;
function Hp(n) {
  return n ? "open" : "closed";
}
var ZS = "DialogTitleWarning", [YT, QS] = Sw(ZS, {
  contentName: Fl,
  titleName: Pp,
  docsSlug: "dialog"
}), kT = ({ titleId: n }) => {
  const l = QS(ZS), r = `\`${l.contentName}\` requires a \`${l.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${l.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${l.docsSlug}`;
  return h.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, XT = "DialogDescriptionWarning", KT = ({ contentRef: n, descriptionId: l }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${QS(XT).contentName}}.`;
  return h.useEffect(() => {
    var f;
    const u = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    l && u && (document.getElementById(l) || console.warn(a));
  }, [a, n, l]), null;
}, ZT = US, QT = $S, JT = BS, WT = IS, eO = qS, tO = FS, nO = kS, JS = KS, WS = "AlertDialog", [iO] = hS(WS, [
  HS
]), Di = HS(), ex = (n) => {
  const { __scopeAlertDialog: l, ...r } = n, a = Di(l);
  return /* @__PURE__ */ C.jsx(ZT, { ...a, ...r, modal: !0 });
};
ex.displayName = WS;
var lO = "AlertDialogTrigger", oO = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ C.jsx(QT, { ...u, ...a, ref: l });
  }
);
oO.displayName = lO;
var rO = "AlertDialogPortal", tx = (n) => {
  const { __scopeAlertDialog: l, ...r } = n, a = Di(l);
  return /* @__PURE__ */ C.jsx(JT, { ...a, ...r });
};
tx.displayName = rO;
var aO = "AlertDialogOverlay", nx = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ C.jsx(WT, { ...u, ...a, ref: l });
  }
);
nx.displayName = aO;
var ko = "AlertDialogContent", [uO, cO] = iO(ko), sO = /* @__PURE__ */ Tw("AlertDialogContent"), ix = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, children: a, ...u } = n, f = Di(r), d = h.useRef(null), p = Ti(l, d), m = h.useRef(null);
    return /* @__PURE__ */ C.jsx(
      YT,
      {
        contentName: ko,
        titleName: lx,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ C.jsx(uO, { scope: r, cancelRef: m, children: /* @__PURE__ */ C.jsxs(
          eO,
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
              /* @__PURE__ */ C.jsx(sO, { children: a }),
              /* @__PURE__ */ C.jsx(pO, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
ix.displayName = ko;
var lx = "AlertDialogTitle", ox = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ C.jsx(tO, { ...u, ...a, ref: l });
  }
);
ox.displayName = lx;
var rx = "AlertDialogDescription", ax = h.forwardRef((n, l) => {
  const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
  return /* @__PURE__ */ C.jsx(nO, { ...u, ...a, ref: l });
});
ax.displayName = rx;
var fO = "AlertDialogAction", dO = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, u = Di(r);
    return /* @__PURE__ */ C.jsx(JS, { ...u, ...a, ref: l });
  }
);
dO.displayName = fO;
var ux = "AlertDialogCancel", cx = h.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: u } = cO(ux, r), f = Di(r), d = Ti(l, u);
    return /* @__PURE__ */ C.jsx(JS, { ...f, ...a, ref: d });
  }
);
cx.displayName = ux;
var pO = ({ contentRef: n }) => {
  const l = `\`${ko}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${ko}\` by passing a \`${rx}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${ko}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return h.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(l);
  }, [l, n]), null;
}, gO = ex, mO = tx, vO = nx, hO = ix, yO = cx, SO = ox, xO = ax, sx = !!(typeof window < "u" && window.document && window.document.createElement), bO = Object.defineProperty, Wo = (n, l) => bO(n, "name", { value: l, configurable: !0 });
function Qe(n, l, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Wo(function(u) {
    if (n == null || n(u), r === !1 || !u || !u.defaultPrevented)
      return l == null ? void 0 : l(u);
  }, "handleEvent");
}
Wo(Qe, "composeEventHandlers");
function CO(n) {
  var l;
  if (!sx)
    throw new Error("Cannot access window outside of the DOM");
  return ((l = n == null ? void 0 : n.ownerDocument) == null ? void 0 : l.defaultView) ?? window;
}
Wo(CO, "getOwnerWindow");
function lp(n) {
  if (!sx)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
Wo(lp, "getOwnerDocument");
function fx(n, l = !1) {
  const { activeElement: r } = lp(n);
  if (!(r != null && r.nodeName))
    return null;
  if (dx(r) && r.contentDocument)
    return fx(r.contentDocument.body, l);
  if (l) {
    const a = r.getAttribute("aria-activedescendant");
    if (a) {
      const u = lp(r).getElementById(a);
      if (u)
        return u;
    }
  }
  return r;
}
Wo(fx, "getActiveElement");
function dx(n) {
  return n.tagName === "IFRAME";
}
Wo(dx, "isFrame");
var _O = Object.defineProperty, Up = (n, l) => _O(n, "name", { value: l, configurable: !0 });
function op(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Up(op, "setRef");
function px(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = op(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : op(n[u], null);
        }
      };
  };
}
Up(px, "composeRefs");
function vc(...n) {
  return h.useCallback(px(...n), n);
}
Up(vc, "useComposedRefs");
var RO = Object.defineProperty, pn = (n, l) => RO(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function EO(n, l) {
  const r = h.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ pn((f) => {
    const { children: d, ...p } = f, m = h.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ C.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = h.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return pn(u, "useContext"), [a, u];
}
pn(EO, "createContext");
// @__NO_SIDE_EFFECTS__
function gx(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = h.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ pn((v) => {
      var T;
      const { scope: S, children: _, ...E } = v, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ C.jsx(R.Provider, { value: w, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(v, S, _ = {}) {
      var T;
      const { optional: E = !1 } = _, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return pn(x, "useContext"), [y, x];
  }
  pn(a, "createContext");
  const u = /* @__PURE__ */ pn(() => {
    const f = r.map((d) => h.createContext(d));
    return /* @__PURE__ */ pn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, mx(u, ...l)];
}
pn(gx, "createContextScope");
function mx(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ pn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ pn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const v = m(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
pn(mx, "composeContextScopes");
var et = globalThis != null && globalThis.document ? h.useLayoutEffect : () => {
}, wO = Object.defineProperty, TO = (n, l) => wO(n, "name", { value: l, configurable: !0 }), OO = Vt[" useId ".trim().toString()] || (() => {
}), DO = 0;
function Zo(n) {
  const [l, r] = h.useState(OO());
  return et(() => {
    n || r((a) => a ?? String(DO++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
TO(Zo, "useId");
var AO = Object.defineProperty, MO = (n, l) => AO(n, "name", { value: l, configurable: !0 }), m0 = Vt[" useEffectEvent ".trim().toString()], v0 = Vt[" useInsertionEffect ".trim().toString()];
function vx(n) {
  if (typeof m0 == "function")
    return m0(n);
  const l = h.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof v0 == "function" ? v0(() => {
    l.current = n;
  }) : et(() => {
    l.current = n;
  }), h.useMemo(() => ((...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }), []);
}
MO(vx, "useEffectEvent");
var NO = Object.defineProperty, ra = (n, l) => NO(n, "name", { value: l, configurable: !0 }), zO = Vt[" useInsertionEffect ".trim().toString()] || et;
function rc({
  prop: n,
  defaultProp: l,
  onChange: r = /* @__PURE__ */ ra(() => {
  }, "onChange"),
  caller: a
}) {
  const [u, f, d] = hx({
    defaultProp: l,
    onChange: r
  }), p = n !== void 0, m = p ? n : u, y = h.useCallback(
    (x) => {
      var v;
      if (p) {
        const S = yx(x) ? x(n) : x;
        S !== n && ((v = d.current) == null || v.call(d, S));
      } else
        f(x);
    },
    [p, n, f, d]
  );
  return [m, y];
}
ra(rc, "useControllableState");
function hx({
  defaultProp: n,
  onChange: l
}) {
  const [r, a] = h.useState(n), u = h.useRef(r), f = h.useRef(l);
  return zO(() => {
    f.current = l;
  }, [l]), h.useEffect(() => {
    var d;
    u.current !== r && ((d = f.current) == null || d.call(f, r), u.current = r);
  }, [r, u]), [r, a, f];
}
ra(hx, "useUncontrolledState");
function yx(n) {
  return typeof n == "function";
}
ra(yx, "isFunction");
var h0 = Symbol("RADIX:SYNC_STATE");
function jO(n, l, r, a) {
  const { prop: u, defaultProp: f, onChange: d, caller: p } = l, m = u !== void 0, y = vx(d), x = [{ ...r, state: f }];
  a && x.push(a);
  const [v, S] = h.useReducer(
    (w, T) => {
      if (T.type === h0)
        return { ...w, state: T.state };
      const B = n(w, T);
      return m && !Object.is(B.state, w.state) && y(B.state), B;
    },
    ...x
  ), _ = v.state, E = h.useRef(_);
  h.useEffect(() => {
    E.current !== _ && (E.current = _, m || y(_));
  }, [_, E, m]);
  const R = h.useMemo(() => u !== void 0 ? { ...v, state: u } : v, [v, u]);
  return h.useEffect(() => {
    m && !Object.is(u, v.state) && S({ type: h0, state: u });
  }, [u, v.state, m]), [R, S];
}
ra(jO, "useControllableStateReducer");
var PO = Object.defineProperty, Lp = (n, l) => PO(n, "name", { value: l, configurable: !0 });
function rp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Lp(rp, "setRef");
function Sx(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = rp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : rp(n[u], null);
        }
      };
  };
}
Lp(Sx, "composeRefs");
function $p(...n) {
  return h.useCallback(Sx(...n), n);
}
Lp($p, "useComposedRefs");
var HO = Object.defineProperty, xx = (n, l) => HO(n, "name", { value: l, configurable: !0 });
function UO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
xx(UO, "isFunction");
function bx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
xx(bx, "isPromiseLike");
var LO = Object.defineProperty, Cx = (n, l) => LO(n, "name", { value: l, configurable: !0 }), y0 = Vt[" use ".trim().toString()], $O = Symbol.for("react.lazy");
function Ai(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === $O && "_payload" in n && bx(n._payload);
}
Cx(Ai, "isLazyComponent");
function gl(n) {
  let l = n;
  for (; Ai(l) && typeof y0 == "function"; )
    l = y0(l._payload);
  return l;
}
Cx(gl, "useUnwrappedLazy");
var VO = Object.defineProperty, Xn = (n, l) => VO(n, "name", { value: l, configurable: !0 }), S0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function _x(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (Tx(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof S0 == "function"; )
          R = S0(R._payload);
        d = IO(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? wx(d) : void 0, x = $p(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? GO(n) : qO(n)
        );
      return u;
    }
    const v = Ex(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
Xn(_x, "createSlot");
var Rx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function BO(n) {
  const l = /* @__PURE__ */ Xn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Rx, l;
}
Xn(BO, "createSlottable");
var IO = /* @__PURE__ */ Xn((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Ex(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Ox(f, u));
  }
  return { ...n, ...r };
}
Xn(Ex, "mergeProps");
function wx(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Xn(wx, "getElementRef");
function Tx(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Rx;
}
Xn(Tx, "isSlottable");
function Ox(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Xn(Ox, "concatAriaDescribedby");
var qO = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), GO = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), FO = Object.defineProperty, YO = (n, l) => FO(n, "name", { value: l, configurable: !0 }), kO = [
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
], XO = kO.reduce((n, l) => {
  const r = /* @__PURE__ */ _x(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function Dx(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
YO(Dx, "dispatchDiscreteCustomEvent");
var KO = Object.defineProperty, ZO = (n, l) => KO(n, "name", { value: l, configurable: !0 }), x0 = Vt[" useInsertionEffect ".trim().toString()];
function Gn(n) {
  const l = h.useRef(n);
  return typeof x0 == "function" ? x0(() => {
    l.current = n;
  }) : et(() => {
    l.current = n;
  }), h.useMemo(() => ((...r) => {
    var a;
    return (a = l.current) == null ? void 0 : a.call(l, ...r);
  }), []);
}
ZO(Gn, "useCallbackRef");
var QO = Object.defineProperty, ct = (n, l) => QO(n, "name", { value: l, configurable: !0 }), ap = "dismissableLayer.update", JO = "dismissableLayer.pointerDownOutside", WO = "dismissableLayer.focusOutside", b0, Ax = h.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Mx = /* @__PURE__ */ h.forwardRef(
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
    } = l, v = h.useContext(Ax), [S, _] = h.useState(null), E = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, R] = h.useState({}), w = $p(r, _), T = Array.from(v.layers), [B] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), H = B ? T.indexOf(B) : -1, j = S ? T.indexOf(S) : -1, N = v.layersWithOutsidePointerEventsDisabled.size > 0 || a, L = j >= H, U = h.useRef(!1), G = zx(
      (ie) => {
        d == null || d(ie), m == null || m(ie), ie.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: E,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: U,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: h.useCallback(
          (ie) => {
            if (!(ie instanceof Node))
              return !1;
            const se = [...v.branches].some(
              (de) => de.contains(ie)
            );
            return L && !se;
          },
          [v.branches, L]
        )
      }
    ), Z = jx((ie) => {
      if (u && U.current)
        return;
      const se = ie.target;
      [...v.branches].some((pe) => pe.contains(se)) || (p == null || p(ie), m == null || m(ie), ie.defaultPrevented || y == null || y());
    }, E), J = S ? j === T.length - 1 : !1, re = Gn((ie) => {
      ie.key === "Escape" && (ie.isComposing || ie.keyCode === 229 || (f == null || f(ie), !ie.defaultPrevented && y && (ie.preventDefault(), y())));
    });
    return h.useEffect(() => {
      if (J)
        return E.addEventListener("keydown", re, { capture: !0 }), () => E.removeEventListener("keydown", re, { capture: !0 });
    }, [E, J, re]), h.useEffect(() => {
      if (S)
        return a && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (b0 = E.body.style.pointerEvents, E.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(S)), v.layers.add(S), up(), () => {
          a && (v.layersWithOutsidePointerEventsDisabled.delete(S), v.layersWithOutsidePointerEventsDisabled.size === 0 && (E.body.style.pointerEvents = b0));
        };
    }, [S, E, a, v]), h.useEffect(() => () => {
      S && (v.layers.delete(S), v.layersWithOutsidePointerEventsDisabled.delete(S), up());
    }, [S, v]), h.useEffect(() => {
      const ie = /* @__PURE__ */ ct(() => R({}), "handleUpdate");
      return document.addEventListener(ap, ie), () => document.removeEventListener(ap, ie);
    }, []), /* @__PURE__ */ C.jsx(
      XO.div,
      {
        ...x,
        ref: w,
        style: {
          pointerEvents: N ? L ? "auto" : "none" : void 0,
          ...l.style
        },
        onFocusCapture: Qe(l.onFocusCapture, Z.onFocusCapture),
        onBlurCapture: Qe(l.onBlurCapture, Z.onBlurCapture),
        onPointerDownCapture: Qe(
          l.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), C0 = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Nx() {
  const n = h.useContext(Ax), [l, r] = h.useState(null);
  return h.useEffect(() => {
    if (l)
      return n.dismissableSurfaces.add(l), l.addEventListener("click", C0), () => {
        n.dismissableSurfaces.delete(l), l.removeEventListener("click", C0);
      };
  }, [l, n.dismissableSurfaces]), r;
}
ct(Nx, "useDismissableLayerSurface");
var eD = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function zx(n, l) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = eD
  } = l, p = Gn(n), m = h.useRef(!1), y = h.useRef(!1), x = h.useRef(/* @__PURE__ */ new Map()), v = h.useRef((S) => {
  });
  return h.useEffect(() => {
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
    function w(N) {
      if (!y.current)
        return;
      const L = N.target;
      if (L instanceof Node && [...f].some((G) => G.contains(L)) || x.current.set(N.type, !0), N.type === "click") {
        const G = window.setTimeout(() => {
          _.delete(G), y.current && v.current(N);
        }, 0);
        _.add(G);
      }
    }
    ct(w, "handleInteractionCapture");
    function T(N) {
      y.current && x.current.set(N.type, !1);
    }
    ct(T, "handleInteractionBubble");
    const B = /* @__PURE__ */ ct((N) => {
      if (N.target && !m.current) {
        let L = function() {
          r.removeEventListener("click", v.current);
          const G = R();
          E(), G || Vp(
            JO,
            p,
            U,
            { discrete: !0 }
          );
        };
        if (ct(L, "handleAndDispatchPointerDownOutsideEvent"), !d(N.target)) {
          r.removeEventListener("click", v.current), E(), m.current = !1;
          return;
        }
        const U = { originalEvent: N };
        y.current = !0, u.current = a && N.button === 0, x.current.clear(), !a || N.button !== 0 ? L() : (r.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            L();
            return;
          }
          queueMicrotask(() => {
            S && y.current && L();
          });
        }, r.addEventListener("click", v.current, { once: !0 }));
      } else
        r.removeEventListener("click", v.current), E();
      m.current = !1;
    }, "handlePointerDown"), H = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const N of H)
      r.addEventListener(N, w, !0), r.addEventListener(N, T);
    const j = window.setTimeout(() => {
      _.delete(j), r.addEventListener("pointerdown", B);
    }, 0);
    return _.add(j), () => {
      S = !1, E();
      for (const N of _)
        window.clearTimeout(N);
      r.removeEventListener("pointerdown", B), r.removeEventListener("click", v.current);
      for (const N of H)
        r.removeEventListener(N, w, !0), r.removeEventListener(N, T);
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
ct(zx, "usePointerDownOutside");
function jx(n, l = globalThis == null ? void 0 : globalThis.document) {
  const r = Gn(n), a = h.useRef(!1);
  return h.useEffect(() => {
    const u = /* @__PURE__ */ ct((f) => {
      f.target && !a.current && Vp(WO, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return l.addEventListener("focusin", u), () => l.removeEventListener("focusin", u);
  }, [l, r]), {
    onFocusCapture: /* @__PURE__ */ ct(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => a.current = !1, "onBlurCapture")
  };
}
ct(jx, "useFocusOutside");
function up() {
  const n = new CustomEvent(ap);
  document.dispatchEvent(n);
}
ct(up, "dispatchUpdate");
function Vp(n, l, r, { discrete: a }) {
  const u = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  l && u.addEventListener(n, l, { once: !0 }), a ? Dx(u, f) : u.dispatchEvent(f);
}
ct(Vp, "handleAndDispatchCustomEvent");
var tD = Object.defineProperty, Bp = (n, l) => tD(n, "name", { value: l, configurable: !0 });
function cp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Bp(cp, "setRef");
function Px(...n) {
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
Bp(Px, "composeRefs");
function Ip(...n) {
  return h.useCallback(Px(...n), n);
}
Bp(Ip, "useComposedRefs");
var nD = Object.defineProperty, Kn = (n, l) => nD(n, "name", { value: l, configurable: !0 }), _0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Hx(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (Vx(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof _0 == "function"; )
          R = _0(R._payload);
        d = lD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? $x(d) : void 0, x = Ip(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? rD(n) : oD(n)
        );
      return u;
    }
    const v = Lx(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
Kn(Hx, "createSlot");
var Ux = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function iD(n) {
  const l = /* @__PURE__ */ Kn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Ux, l;
}
Kn(iD, "createSlottable");
var lD = /* @__PURE__ */ Kn((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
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
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Ux;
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
var oD = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), rD = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), aD = Object.defineProperty, uD = (n, l) => aD(n, "name", { value: l, configurable: !0 }), cD = [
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
], sD = cD.reduce((n, l) => {
  const r = /* @__PURE__ */ Hx(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function fD(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
uD(fD, "dispatchDiscreteCustomEvent");
var dD = Object.defineProperty, ot = (n, l) => dD(n, "name", { value: l, configurable: !0 }), Vd = "focusScope.autoFocusOnMount", Bd = "focusScope.autoFocusOnUnmount", R0 = { bubbles: !1, cancelable: !0 }, Ix = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ ot(function(l, r) {
    const {
      loop: a = !1,
      trapped: u = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = l, [y, x] = h.useState(null), v = Gn(d), S = Gn(p), _ = h.useRef(null), E = Ip(r, x), R = h.useRef(f);
    h.useEffect(() => {
      R.current = f;
    });
    const w = h.useCallback(
      (H) => {
        if (!H)
          return !1;
        if (y != null && y.contains(H))
          return !0;
        const j = R.current;
        return j ? j.some((N) => N.contains(H)) : !1;
      },
      [y]
    ), T = h.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    h.useEffect(() => {
      if (!u)
        return;
      function H(U) {
        if (T.paused || !y)
          return;
        const G = U.target;
        w(G) ? _.current = G : xi(_.current, { select: !0 });
      }
      ot(H, "handleFocusIn");
      function j(U) {
        if (T.paused || !y)
          return;
        const G = U.relatedTarget;
        G !== null && (w(G) || xi(_.current, { select: !0 }));
      }
      ot(j, "handleFocusOut");
      function N(U) {
        if (document.activeElement === document.body && !w(_.current)) {
          for (const Z of U)
            if (Z.removedNodes.length > 0) {
              xi(y);
              return;
            }
        }
      }
      ot(N, "handleMutations"), document.addEventListener("focusin", H), document.addEventListener("focusout", j);
      const L = new MutationObserver(N);
      return y && L.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", H), document.removeEventListener("focusout", j), L.disconnect();
      };
    }, [u, y, T.paused, w]), h.useEffect(() => {
      if (y) {
        E0.add(T);
        const H = document.activeElement;
        if (!y.contains(H)) {
          const N = new CustomEvent(Vd, R0);
          y.addEventListener(Vd, v), y.dispatchEvent(N), N.defaultPrevented || (Yx(Qx(qp(y)), { select: !0 }), document.activeElement === H && xi(y));
        }
        return () => {
          y.removeEventListener(Vd, v);
          const N = y.ownerDocument, L = CustomEvent;
          setTimeout(() => {
            const U = new L(Bd, R0);
            y.addEventListener(Bd, S), y.dispatchEvent(U), U.defaultPrevented || xi(H ?? N.body, { select: !0 }), y.removeEventListener(Bd, S), E0.remove(T);
          }, 0);
        };
      }
    }, [y, v, S, T]);
    const B = h.useCallback(
      (H) => {
        if (!a && !u || T.paused || H.nativeEvent.isComposing || H.keyCode === 229)
          return;
        const j = H.key === "Tab" && !H.altKey && !H.ctrlKey && !H.metaKey, N = document.activeElement;
        if (j && N) {
          const L = H.currentTarget, [U, G] = kx(L);
          U && G ? !H.shiftKey && N === G ? (H.preventDefault(), a && xi(U, { select: !0 })) : H.shiftKey && N === U && (H.preventDefault(), a && xi(G, { select: !0 })) : N === L && H.preventDefault();
        }
      },
      [a, u, T.paused]
    );
    return /* @__PURE__ */ C.jsx(sD.div, { tabIndex: -1, ...m, ref: E, onKeyDown: B });
  }, "FocusScope")
), qx = h.createContext(null);
function Gx({ registry: n, children: l }) {
  return n ? /* @__PURE__ */ C.jsx(qx.Provider, { value: n, children: l }) : l;
}
ot(Gx, "FocusScopeBranchProvider");
function Fx() {
  const [n, l] = h.useState([]), r = h.useMemo(
    () => ({
      add: /* @__PURE__ */ ot((a) => l((u) => u.includes(a) ? u : [...u, a]), "add"),
      remove: /* @__PURE__ */ ot((a) => l((u) => u.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ot(Fx, "useFocusScopeBranchRegistry");
function pD(n) {
  const l = h.useContext(qx);
  h.useEffect(() => {
    if (!(!n || !l))
      return l.add(n), () => l.remove(n);
  }, [n, l]);
}
ot(pD, "useFocusScopeBranch");
function Yx(n, { select: l = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (xi(a, { select: l }), document.activeElement !== r) return;
}
ot(Yx, "focusFirst");
function kx(n) {
  const l = qp(n), r = sp(l, n), a = sp(l.reverse(), n);
  return [r, a];
}
ot(kx, "getTabbableEdges");
function qp(n) {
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
ot(qp, "getTabbableCandidates");
function sp(n, l) {
  const r = typeof l.checkVisibility == "function" && l.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : Xx(a, { upTo: l })))
      return a;
}
ot(sp, "findVisible");
function Xx(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ot(Xx, "isHidden");
function Kx(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ot(Kx, "isSelectableInput");
function xi(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && Kx(n) && l && n.select();
  }
}
ot(xi, "focus");
var E0 = Zx();
function Zx() {
  let n = [];
  return {
    add(l) {
      const r = n[0];
      l !== r && (r == null || r.pause()), n = fp(n, l), n.unshift(l);
    },
    remove(l) {
      var r;
      n = fp(n, l), (r = n[0]) == null || r.resume();
    }
  };
}
ot(Zx, "createFocusScopesStack");
function fp(n, l) {
  const r = [...n], a = r.indexOf(l);
  return a !== -1 && r.splice(a, 1), r;
}
ot(fp, "arrayRemove");
function Qx(n) {
  return n.filter((l) => l.tagName !== "A");
}
ot(Qx, "removeLinks");
var gD = Object.defineProperty, Gp = (n, l) => gD(n, "name", { value: l, configurable: !0 });
function dp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Gp(dp, "setRef");
function Jx(...n) {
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
Gp(Jx, "composeRefs");
function Wx(...n) {
  return h.useCallback(Jx(...n), n);
}
Gp(Wx, "useComposedRefs");
var mD = Object.defineProperty, Zn = (n, l) => mD(n, "name", { value: l, configurable: !0 }), w0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function eb(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (lb(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof w0 == "function"; )
          R = w0(R._payload);
        d = hD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? ib(d) : void 0, x = Wx(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? SD(n) : yD(n)
        );
      return u;
    }
    const v = nb(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
Zn(eb, "createSlot");
var tb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function vD(n) {
  const l = /* @__PURE__ */ Zn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = tb, l;
}
Zn(vD, "createSlottable");
var hD = /* @__PURE__ */ Zn((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function nb(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = ob(f, u));
  }
  return { ...n, ...r };
}
Zn(nb, "mergeProps");
function ib(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Zn(ib, "getElementRef");
function lb(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === tb;
}
Zn(lb, "isSlottable");
function ob(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Zn(ob, "concatAriaDescribedby");
var yD = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), SD = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), xD = Object.defineProperty, bD = (n, l) => xD(n, "name", { value: l, configurable: !0 }), CD = [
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
], _D = CD.reduce((n, l) => {
  const r = /* @__PURE__ */ eb(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function RD(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
bD(RD, "dispatchDiscreteCustomEvent");
var ED = Object.defineProperty, wD = (n, l) => ED(n, "name", { value: l, configurable: !0 }), rb = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ wD(function(l, r) {
    var m;
    const { container: a, ...u } = l, [f, d] = h.useState(!1);
    et(() => d(!0), []);
    const p = a || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? yn.createPortal(/* @__PURE__ */ C.jsx(_D.div, { ...u, ref: r }), p) : null;
  }, "Portal")
), TD = Object.defineProperty, Ei = (n, l) => TD(n, "name", { value: l, configurable: !0 });
function ab(n, l) {
  return h.useReducer((r, a) => l[r][a] ?? r, n);
}
Ei(ab, "useStateMachine");
var hc = /* @__PURE__ */ Ei((n) => {
  const { present: l, children: r } = n, a = ub(l), u = typeof r == "function" ? r({ present: a.isPresent }) : h.Children.only(r), f = cb(a.ref, sb(u));
  return typeof r == "function" || a.isPresent ? h.cloneElement(u, { ref: f }) : null;
}, "Presence");
function ub(n) {
  const [l, r] = h.useState(), a = h.useRef(null), u = h.useRef(n), f = h.useRef("none"), d = h.useRef(void 0), p = n ? "mounted" : "unmounted", [m, y] = ab(p, {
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
  return h.useEffect(() => {
    m === "mounted" ? (f.current = d.current ?? Fo(a.current), d.current = void 0) : f.current = "none";
  }, [m]), et(() => {
    const x = a.current, v = u.current;
    if (v !== n) {
      const _ = f.current, E = Fo(x);
      n ? (d.current = E, y("MOUNT")) : E === "none" || (x == null ? void 0 : x.display) === "none" ? y("UNMOUNT") : y(v && _ !== E ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, y]), et(() => {
    if (l) {
      let x;
      const v = l.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Ei((E) => {
        const w = Fo(a.current).includes(CSS.escape(E.animationName));
        if (E.target === l && w && (y("ANIMATION_END"), !u.current)) {
          const T = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", x = v.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Ei((E) => {
        E.target === l && (f.current = Fo(a.current));
      }, "handleAnimationStart");
      return l.addEventListener("animationstart", _), l.addEventListener("animationcancel", S), l.addEventListener("animationend", S), () => {
        v.clearTimeout(x), l.removeEventListener("animationstart", _), l.removeEventListener("animationcancel", S), l.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [l, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: h.useCallback((x) => {
      if (x) {
        const v = getComputedStyle(x);
        a.current = v, d.current = Fo(v);
      } else
        a.current = null;
      r(x);
    }, [])
  };
}
Ei(ub, "usePresence");
function pp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Ei(pp, "setRef");
function cb(...n) {
  const l = h.useRef(n);
  return l.current = n, h.useCallback((r) => {
    const a = l.current;
    let u = !1;
    const f = a.map((d) => {
      const p = pp(d, r);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : pp(a[d], null);
        }
      };
  }, []);
}
Ei(cb, "useStableComposedRefs");
function Fo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Ei(Fo, "getAnimationName");
function sb(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Ei(sb, "getElementRef");
var OD = Object.defineProperty, Qn = (n, l) => OD(n, "name", { value: l, configurable: !0 }), T0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Fp(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (gb(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof T0 == "function"; )
          R = T0(R._payload);
        d = AD(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? pb(d) : void 0, x = vc(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? ND(n) : MD(n)
        );
      return u;
    }
    const v = db(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
Qn(Fp, "createSlot");
var fb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function DD(n) {
  const l = /* @__PURE__ */ Qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = fb, l;
}
Qn(DD, "createSlottable");
var AD = /* @__PURE__ */ Qn((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function db(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = mb(f, u));
  }
  return { ...n, ...r };
}
Qn(db, "mergeProps");
function pb(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Qn(pb, "getElementRef");
function gb(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === fb;
}
Qn(gb, "isSlottable");
function mb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Qn(mb, "concatAriaDescribedby");
var MD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ND = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), zD = Object.defineProperty, jD = (n, l) => zD(n, "name", { value: l, configurable: !0 }), PD = [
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
], yc = PD.reduce((n, l) => {
  const r = /* @__PURE__ */ Fp(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function HD(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
jD(HD, "dispatchDiscreteCustomEvent");
var UD = Object.defineProperty, Yp = (n, l) => UD(n, "name", { value: l, configurable: !0 }), Fu = 0, Vn = null;
function LD(n) {
  return Sc(), n.children;
}
Yp(LD, "FocusGuards");
function Sc() {
  h.useEffect(() => {
    Vn || (Vn = { start: gp(), end: gp() });
    const { start: n, end: l } = Vn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== l && document.body.insertAdjacentElement("beforeend", l), Fu++, () => {
      Fu === 1 && (Vn == null || Vn.start.remove(), Vn == null || Vn.end.remove(), Vn = null), Fu = Math.max(0, Fu - 1);
    };
  }, []);
}
Yp(Sc, "useFocusGuards");
function gp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Yp(gp, "createFocusGuard");
var $D = Object.defineProperty, Mi = (n, l) => $D(n, "name", { value: l, configurable: !0 }), Jr = /* @__PURE__ */ new WeakMap(), Yu = /* @__PURE__ */ new WeakMap(), Id = 0, qd = /* @__PURE__ */ new Map(), VD = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), BD = "[aria-live], [data-radix-aria-hidden-exclude]", mp = "radix-aria-hidden-exclude-mount", vp = "radix-aria-hidden-exclude-unmount";
function ID(n) {
  n.dispatchEvent(new Event(mp, { bubbles: !0, composed: !0 }));
}
Mi(ID, "notifyExcludedElementMounted");
function qD(n) {
  n.dispatchEvent(
    new Event(vp, { bubbles: !0, composed: !0 })
  );
}
Mi(qD, "notifyExcludedElementUnmounting");
function kp(n) {
  return n && (n.host || kp(n.parentNode));
}
Mi(kp, "unwrapHost");
function vb(n, l) {
  const r = /* @__PURE__ */ new Set();
  for (const a of l)
    if (n.contains(a))
      r.add(a);
    else {
      const u = kp(a);
      u && n.contains(u) && r.add(u);
    }
  return r;
}
Mi(vb, "correctTargets");
function Xp(n, l, r, a) {
  const u = vb(l, n), f = qd.get(r) ?? /* @__PURE__ */ new WeakMap();
  qd.set(r, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(u);
  for (const N of l.querySelectorAll(BD))
    m.add(N);
  let y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), v = !1;
  return S(l, m), Id++, l.addEventListener(mp, T), l.addEventListener(vp, B), () => {
    v = !0, l.removeEventListener(mp, T), l.removeEventListener(vp, B);
    for (const N of d)
      E(N);
    Id--, Id || (Jr = /* @__PURE__ */ new WeakMap(), Yu = /* @__PURE__ */ new WeakMap(), qd.clear());
  };
  function S(N, L) {
    y = /* @__PURE__ */ new Set(), x = new Set(m);
    for (const U of L)
      H(U);
    j(N), y.clear(), x.clear();
  }
  function _(N) {
    const L = N.getAttribute(a), U = a === "inert" ? L !== null : L !== null && L !== "false", G = (Jr.get(N) || 0) + 1, Z = (f.get(N) || 0) + 1;
    Jr.set(N, G), f.set(N, Z), d.add(N), G === 1 && U && Yu.set(N, !0), Z === 1 && N.setAttribute(r, "true"), U || N.setAttribute(a, "true");
  }
  function E(N) {
    const L = Jr.get(N) - 1, U = f.get(N) - 1;
    Jr.set(N, L), f.set(N, U), d.delete(N), L || (Yu.has(N) || N.removeAttribute(a), Yu.delete(N)), U || N.removeAttribute(r);
  }
  function R(N) {
    for (const L of m)
      if (N.contains(L))
        return !0;
    return !1;
  }
  function w(N) {
    for (const L of m)
      if (L.contains(N))
        return !0;
    return !1;
  }
  function T(N) {
    const L = N.target;
    let U = null, G = !1, Z = L;
    for (; Z && Z !== l; ) {
      if (d.has(Z)) {
        U = Z;
        break;
      }
      p.has(Z) && (G = !0), Z = Z.parentElement;
    }
    U ? (m.add(L), E(U), S(U, [L])) : G && m.add(L);
  }
  function B(N) {
    const L = N.target;
    if (!m.has(L))
      return;
    const U = [];
    let G = L.parentElement;
    for (; G && G !== l; )
      U.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || L.isConnected)
        return;
      m.delete(L);
      let Z = null;
      for (const J of U)
        if (J.isConnected) {
          if (R(J) || w(J))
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
  function H(N) {
    !N || y.has(N) || (y.add(N), H(N.parentNode));
  }
  function j(N) {
    if (!(!N || x.has(N))) {
      p.add(N);
      for (const L of N.children)
        if (!VD.has(L.localName))
          if (y.has(L))
            j(L);
          else
            try {
              _(L);
            } catch {
            }
    }
  }
}
Mi(Xp, "applyAttributeToOthers");
function xc(n, l, r = "data-aria-hidden") {
  return Xp(n, l, r, "aria-hidden");
}
Mi(xc, "hideOthers");
function hb(n, l, r = "data-inert-ed") {
  return Xp(n, l, r, "inert");
}
Mi(hb, "inertOthers");
function yb() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Mi(yb, "supportsInert");
function GD(n, l, r = "data-suppressed") {
  return (yb() ? hb : xc)(n, l, r);
}
Mi(GD, "suppressOthers");
var FD = Object.defineProperty, Bt = (n, l) => FD(n, "name", { value: l, configurable: !0 }), Kp = "Dialog", [Sb, CN] = /* @__PURE__ */ gx(Kp), [YD, Jn] = Sb(Kp), kD = /* @__PURE__ */ Bt((n) => {
  const {
    __scopeDialog: l,
    children: r,
    open: a,
    defaultOpen: u,
    onOpenChange: f,
    modal: d = !0
  } = n, p = h.useRef(null), m = h.useRef(null), { nodes: y, registry: x } = Fx(), [v, S] = rc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: Kp
  }), _ = Zo(), E = Zo(), [R, w] = h.useState(_), [T, B] = h.useState(E), [H, j] = h.useState(() => /* @__PURE__ */ new Set()), [N, L] = h.useState(0);
  return /* @__PURE__ */ C.jsx(
    YD,
    {
      scope: l,
      triggerRef: p,
      contentRef: m,
      contentId: T || E,
      setContentId: B,
      titleId: R || _,
      setTitleId: w,
      descriptionIds: H,
      setDescriptionIds: j,
      titlePresent: N > 0,
      descriptionPresent: H.size > 0,
      setTitleCount: L,
      open: v,
      onOpenChange: S,
      onOpenToggle: h.useCallback(() => S((U) => !U), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: x,
      children: r
    }
  );
}, "Dialog"), xb = "DialogPortal", [XD, bb] = Sb(xb, {
  forceMount: void 0
}), KD = /* @__PURE__ */ Bt((n) => {
  const { __scopeDialog: l, forceMount: r, children: a, container: u } = n, f = Jn(xb, l);
  return /* @__PURE__ */ C.jsx(XD, { scope: l, forceMount: r, children: h.Children.map(a, (d) => /* @__PURE__ */ C.jsx(hc, { present: r || f.open, children: /* @__PURE__ */ C.jsx(rb, { asChild: !0, container: u, children: d }) })) });
}, "DialogPortal"), hp = "DialogOverlay", ZD = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(l, r) {
    const a = bb(hp, l.__scopeDialog), { forceMount: u = a.forceMount, ...f } = l, d = Jn(hp, l.__scopeDialog);
    return d.modal ? /* @__PURE__ */ C.jsx(hc, { present: u || d.open, children: /* @__PURE__ */ C.jsx(JD, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), QD = /* @__PURE__ */ Fp("DialogOverlay.RemoveScroll"), JD = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, r) {
    const { __scopeDialog: a, ...u } = l, f = Jn(hp, a), d = Nx(), p = vc(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ C.jsx(
        mc,
        {
          as: QD,
          allowPinchZoom: !0,
          shards: h.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ C.jsx(
            yc.div,
            {
              "data-state": Zp(f.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ta = "DialogContent", WD = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(l, r) {
    const a = bb(ta, l.__scopeDialog), { forceMount: u = a.forceMount, ...f } = l, d = Jn(ta, l.__scopeDialog);
    return /* @__PURE__ */ C.jsx(hc, { present: u || d.open, children: d.modal ? /* @__PURE__ */ C.jsx(eA, { ...f, ref: r }) : /* @__PURE__ */ C.jsx(tA, { ...f, ref: r }) });
  }, "DialogContent")
), eA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, r) {
    const a = Jn(ta, l.__scopeDialog), u = h.useRef(null), f = vc(r, a.contentRef, u);
    return h.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return xc(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ C.jsx(
      Cb,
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
), tA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, r) {
    const a = Jn(ta, l.__scopeDialog), u = h.useRef(!1), f = h.useRef(!1);
    return /* @__PURE__ */ C.jsx(
      Cb,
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
), Cb = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, r) {
    const {
      __scopeDialog: a,
      trapFocus: u,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: y,
      ...x
    } = l, v = Jn(ta, a);
    Sc();
    const { setContentId: S } = v;
    return et(() => (S(bc(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ C.jsx(Gx, { registry: v.branchRegistry, children: /* @__PURE__ */ C.jsx(
      Ix,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: v.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ C.jsx(
          Mx,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? _b(p, ...v.descriptionIds) : p,
            "data-state": Zp(v.open),
            ...x,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), nA = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(l, r) {
    const { __scopeDialog: a, id: u, ...f } = l, d = Jn("DialogTitle", a), { setTitleCount: p, setTitleId: m } = d;
    return et(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), et(() => (m(bc(u) || void 0), () => m(void 0)), [u, m]), /* @__PURE__ */ C.jsx(yc.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), iA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, r) {
    const { __scopeDialog: a, id: u, ...f } = l, d = Jn("DialogDescription", a), { setDescriptionIds: p } = d, m = Zo(), y = bc(u) || m;
    return et(() => (p((x) => {
      if (x.has(y))
        return x;
      const v = new Set(x);
      return v.add(y), v;
    }), () => {
      p((x) => {
        const v = new Set(x);
        return v.delete(y), v.size === x.size ? x : v;
      });
    }), [p, y]), /* @__PURE__ */ C.jsx(yc.p, { id: y, ...f, ref: r });
  }, "DialogDescription")
), lA = "DialogClose", oA = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(l, r) {
    const { __scopeDialog: a, ...u } = l, f = Jn(lA, a);
    return /* @__PURE__ */ C.jsx(
      yc.button,
      {
        type: "button",
        ...u,
        ref: r,
        onClick: Qe(l.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function _b(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Bt(_b, "concatAriaDescribedby");
function Zp(n) {
  return n ? "open" : "closed";
}
Bt(Zp, "getState");
function bc(n) {
  return typeof n == "number" ? String(n) : n;
}
Bt(bc, "toValidId");
var rA = Object.defineProperty, gn = (n, l) => rA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function aA(n, l) {
  const r = h.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ gn((f) => {
    const { children: d, ...p } = f, m = h.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ C.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = h.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return gn(u, "useContext"), [a, u];
}
gn(aA, "createContext");
// @__NO_SIDE_EFFECTS__
function Qp(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = h.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ gn((v) => {
      var T;
      const { scope: S, children: _, ...E } = v, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ C.jsx(R.Provider, { value: w, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(v, S, _ = {}) {
      var T;
      const { optional: E = !1 } = _, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return gn(x, "useContext"), [y, x];
  }
  gn(a, "createContext");
  const u = /* @__PURE__ */ gn(() => {
    const f = r.map((d) => h.createContext(d));
    return /* @__PURE__ */ gn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, Rb(u, ...l)];
}
gn(Qp, "createContextScope");
function Rb(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ gn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ gn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const v = m(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
gn(Rb, "composeContextScopes");
var uA = Object.defineProperty, Jp = (n, l) => uA(n, "name", { value: l, configurable: !0 });
function yp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Jp(yp, "setRef");
function Eb(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = yp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : yp(n[u], null);
        }
      };
  };
}
Jp(Eb, "composeRefs");
function Il(...n) {
  return h.useCallback(Eb(...n), n);
}
Jp(Il, "useComposedRefs");
var cA = Object.defineProperty, Wn = (n, l) => cA(n, "name", { value: l, configurable: !0 }), O0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function na(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (Db(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof O0 == "function"; )
          R = O0(R._payload);
        d = fA(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? Ob(d) : void 0, x = Il(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? pA(n) : dA(n)
        );
      return u;
    }
    const v = Tb(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
Wn(na, "createSlot");
var wb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function sA(n) {
  const l = /* @__PURE__ */ Wn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = wb, l;
}
Wn(sA, "createSlottable");
var fA = /* @__PURE__ */ Wn((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Tb(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Ab(f, u));
  }
  return { ...n, ...r };
}
Wn(Tb, "mergeProps");
function Ob(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Wn(Ob, "getElementRef");
function Db(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === wb;
}
Wn(Db, "isSlottable");
function Ab(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Wn(Ab, "concatAriaDescribedby");
var dA = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), pA = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), gA = Object.defineProperty, st = (n, l) => gA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Mb(n) {
  const l = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Qp(l), [u, f] = r(
    l,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ st((R) => {
    const { scope: w, children: T } = R, B = h.useRef(null), H = h.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ C.jsx(u, { scope: w, itemMap: H, collectionRef: B, children: T });
  }, "CollectionProvider");
  d.displayName = l;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ na(p), y = h.forwardRef(
    (R, w) => {
      const { scope: T, children: B } = R, H = f(p, T), j = Il(w, H.collectionRef);
      return /* @__PURE__ */ C.jsx(m, { ref: j, children: B });
    }
  );
  y.displayName = p;
  const x = n + "CollectionItemSlot", v = "data-radix-collection-item", S = /* @__PURE__ */ na(x), _ = h.forwardRef(
    (R, w) => {
      const { scope: T, children: B, ...H } = R, j = h.useRef(null), N = Il(w, j), L = f(x, T);
      return h.useEffect(() => (L.itemMap.set(j, { ref: j, ...H }), () => void L.itemMap.delete(j))), /* @__PURE__ */ C.jsx(S, { [v]: "", ref: N, children: B });
    }
  );
  _.displayName = x;
  function E(R) {
    const w = f(n + "CollectionConsumer", R);
    return h.useCallback(() => {
      const B = w.collectionRef.current;
      if (!B) return [];
      const H = Array.from(B.querySelectorAll(`[${v}]`));
      return Array.from(w.itemMap.values()).sort(
        (L, U) => H.indexOf(L.ref.current) - H.indexOf(U.ref.current)
      );
    }, [w.collectionRef, w.itemMap]);
  }
  return st(E, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: _ },
    E,
    a
  ];
}
st(Mb, "createCollection");
var D0 = /* @__PURE__ */ new WeakMap(), We, Wt, ku = (Wt = class extends Map {
  constructor(r) {
    super(r);
    By(this, We);
    yd(this, We, [...super.keys()]), D0.set(this, !0);
  }
  set(r, a) {
    return D0.get(this) && !this.has(r) && Ct(this, We).push(r), super.set(r, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, a, u) {
    const f = this.has(a), d = f ? this.size : this.size + 1, p = Wp(r), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? Ct(this, We).indexOf(a) === m : m === this.size)
      return this.set(a, u), this;
    const y = Ct(this, We).filter((v) => v !== a);
    y.splice(m, 0, a);
    const x = y.map((v) => [
      v,
      v === a ? u : this.get(v)
    ]);
    this.clear();
    for (const [v, S] of x)
      this.set(v, S);
    return this;
  }
  with(r, a, u) {
    const f = new Wt(this);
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
    return yd(this, We, []), super.clear();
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
    const a = Ju(Ct(this, We), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = Ju(Ct(this, We), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return Ct(this, We).indexOf(r);
  }
  keyAt(r) {
    return Ju(Ct(this, We), r);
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
    return new Wt(u);
  }
  map(r, a) {
    const u = [];
    let f = 0;
    for (const d of this)
      u.push([d[0], Reflect.apply(r, a, [d, f, this])]), f++;
    return new Wt(u);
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
    return new Wt(a);
  }
  toReversed() {
    const r = new Wt();
    for (let a = this.size - 1; a >= 0; a--) {
      const u = this.keyAt(a), f = this.get(u);
      r.set(u, f);
    }
    return r;
  }
  toSpliced(...r) {
    const a = [...this.entries()];
    return a.splice(...r), new Wt(a);
  }
  slice(r, a) {
    const u = new Wt();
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
}, We = new WeakMap(), st(Wt, "OrderedDict"), Wt);
function Ju(n, l) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, l);
  const r = Nb(n, l);
  return r === -1 ? void 0 : n[r];
}
st(Ju, "at");
function Nb(n, l) {
  const r = n.length, a = Wp(l), u = a >= 0 ? a : r + a;
  return u < 0 || u >= r ? -1 : u;
}
st(Nb, "toSafeIndex");
function Wp(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
st(Wp, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function mA(n) {
  const l = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Qp(l), [u, f] = r(l);
  u.displayName = n + "CollectionStableContextProvider";
  const [d, p] = r(l);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ st(({ state: L, ...U }) => L ? /* @__PURE__ */ C.jsx(x, { ...U, state: L }) : /* @__PURE__ */ C.jsx(y, { ...U }), "CollectionProvider");
  m.displayName = l;
  const y = /* @__PURE__ */ st((L) => {
    const U = B();
    return /* @__PURE__ */ C.jsx(x, { ...L, state: U });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const x = /* @__PURE__ */ st((L) => {
    const { scope: U, children: G, state: Z } = L, J = h.useRef(null), [re, ie] = h.useState(
      null
    ), se = Il(J, ie), [de, pe] = Z, q = h.useRef(
      new ku()
    ), K = h.useCallback(() => {
      const X = q.current;
      return Pb(X) || X.sort(Wu), X;
    }, []);
    return h.useEffect(() => {
      if (!re)
        return;
      const X = Hb(() => {
        pe((ae) => {
          const te = ae.toSorted(Wu);
          return te.some(([Pe], Fe) => ae.keyAt(Fe) !== Pe) ? te : ae;
        });
      });
      return X.observe(re, {
        childList: !0,
        subtree: !0
      }), () => {
        X.disconnect();
      };
    }, [re, pe]), /* @__PURE__ */ C.jsx(
      u,
      {
        scope: U,
        collectionElementRef: se,
        collectionElementRefObject: J,
        getCollection: K,
        setCollection: pe,
        registryRef: q,
        children: /* @__PURE__ */ C.jsx(
          d,
          {
            scope: U,
            collectionElement: re,
            collection: de,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = n + "CollectionProviderImpl";
  const v = n + "CollectionSlot", S = /* @__PURE__ */ na(v), _ = h.forwardRef(
    (L, U) => {
      const { scope: G, children: Z } = L, J = f(v, G), re = Il(U, J.collectionElementRef);
      return /* @__PURE__ */ C.jsx(S, { ref: re, children: Z });
    }
  );
  _.displayName = v;
  const E = n + "CollectionItemSlot", R = "data-radix-collection-item", w = /* @__PURE__ */ na(E), T = h.forwardRef(
    (L, U) => {
      const { scope: G, children: Z, ...J } = L, re = h.useRef(null), ie = f(E, G), { setCollection: se, registryRef: de } = ie, pe = h.useRef(J);
      zb(pe.current, J) || (pe.current = J);
      const q = pe.current, K = h.useCallback(
        (te) => {
          const Se = de.current;
          te ? Se.set(te, {
            ...pe.current,
            element: te
          }) : re.current && Se.delete(re.current);
        },
        [de]
      ), X = Il(U, K, re);
      et(() => {
        const te = re.current, Se = de.current;
        te && Se.has(te) && Se.set(te, { ...q, element: te });
      }, [q, de]);
      const ae = h.useRef(null);
      return h.useEffect(() => {
        const te = re.current, Se = ae.current;
        ((Se == null ? void 0 : Se.element) ?? null) === te && (!te || (Se == null ? void 0 : Se.itemData) === q) || (ae.current = te ? { element: te, itemData: q } : null, se((Pe) => {
          const Fe = new ku(Pe);
          return Se && Se.element !== te && Fe.delete(Se.element), te && Fe.set(te, { ...q, element: te }), Fe.sort(Wu);
        }));
      }), h.useEffect(() => () => {
        const te = ae.current;
        ae.current = null, te && se((Se) => {
          if (!Se.has(te.element))
            return Se;
          const Pe = new ku(Se);
          return Pe.delete(te.element), Pe;
        });
      }, [se]), /* @__PURE__ */ C.jsx(w, { [R]: "", ref: X, children: Z });
    }
  );
  T.displayName = E;
  function B() {
    return h.useState(new ku());
  }
  st(B, "useInitCollection");
  function H(L) {
    const { collection: U } = p(n + "CollectionConsumer", L);
    return U;
  }
  st(H, "useCollection");
  function j(L) {
    const { getCollection: U } = f(n + "CollectionConsumer", L);
    return U;
  }
  return st(j, "useGetCollection"), [
    { Provider: m, Slot: _, ItemSlot: T },
    {
      createCollectionScope: a,
      useCollection: H,
      useGetCollection: j,
      useInitCollection: B
    }
  ];
}
st(mA, "createCollection");
function zb(n, l) {
  if (n === l) return !0;
  if (typeof n != "object" || typeof l != "object" || n == null || l == null) return !1;
  const r = Object.keys(n), a = Object.keys(l);
  if (r.length !== a.length) return !1;
  for (const u of r)
    if (!Object.prototype.hasOwnProperty.call(l, u) || n[u] !== l[u]) return !1;
  return !0;
}
st(zb, "shallowEqual");
function jb(n, l) {
  return !!(l.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
st(jb, "isElementPreceding");
function Pb(n) {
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
st(Pb, "isInDocumentOrder");
function Wu(n, l) {
  return !n[1].element || !l[1].element ? 0 : jb(n[1].element, l[1].element) ? -1 : 1;
}
st(Wu, "sortByDocumentPosition");
function Hb(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
st(Hb, "getChildListObserver");
var vA = Object.defineProperty, eg = (n, l) => vA(n, "name", { value: l, configurable: !0 });
function Sp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
eg(Sp, "setRef");
function Ub(...n) {
  return (l) => {
    let r = !1;
    const a = n.map((u) => {
      const f = Sp(u, l);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let u = 0; u < a.length; u++) {
          const f = a[u];
          typeof f == "function" ? f() : Sp(n[u], null);
        }
      };
  };
}
eg(Ub, "composeRefs");
function ei(...n) {
  return h.useCallback(Ub(...n), n);
}
eg(ei, "useComposedRefs");
var hA = Object.defineProperty, mn = (n, l) => hA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function yA(n, l) {
  const r = h.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ mn((f) => {
    const { children: d, ...p } = f, m = h.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ C.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = h.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return mn(u, "useContext"), [a, u];
}
mn(yA, "createContext");
// @__NO_SIDE_EFFECTS__
function Lb(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = h.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ mn((v) => {
      var T;
      const { scope: S, children: _, ...E } = v, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ C.jsx(R.Provider, { value: w, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(v, S, _ = {}) {
      var T;
      const { optional: E = !1 } = _, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return mn(x, "useContext"), [y, x];
  }
  mn(a, "createContext");
  const u = /* @__PURE__ */ mn(() => {
    const f = r.map((d) => h.createContext(d));
    return /* @__PURE__ */ mn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, $b(u, ...l)];
}
mn(Lb, "createContextScope");
function $b(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ mn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ mn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const v = m(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
mn($b, "composeContextScopes");
var SA = Object.defineProperty, xA = (n, l) => SA(n, "name", { value: l, configurable: !0 }), bA = {
  LTR: "ltr"
}, CA = h.createContext(void 0);
function Vb(n) {
  const l = h.useContext(CA);
  return n || l || bA.LTR;
}
xA(Vb, "useDirection");
const _A = ["top", "right", "bottom", "left"], dl = Math.min, Ci = Math.max, ac = Math.round, Xu = Math.floor, _i = (n) => ({
  x: n,
  y: n
}), RA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Bb(n, l, r) {
  return Ci(n, dl(l, r));
}
function wi(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function pl(n) {
  return n.split("-")[0];
}
function er(n) {
  return n.split("-")[1];
}
function tg(n) {
  return n === "x" ? "y" : "x";
}
function ng(n) {
  return n === "y" ? "height" : "width";
}
function In(n) {
  const l = n[0];
  return l === "t" || l === "b" ? "y" : "x";
}
function ig(n) {
  return tg(In(n));
}
function EA(n, l, r) {
  r === void 0 && (r = !1);
  const a = er(n), u = ig(n), f = ng(u);
  let d = u === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return l.reference[f] > l.floating[f] && (d = uc(d)), [d, uc(d)];
}
function wA(n) {
  const l = uc(n);
  return [xp(n), l, xp(l)];
}
function xp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const A0 = ["left", "right"], M0 = ["right", "left"], TA = ["top", "bottom"], OA = ["bottom", "top"];
function DA(n, l, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? l ? M0 : A0 : l ? A0 : M0;
    case "left":
    case "right":
      return l ? TA : OA;
    default:
      return [];
  }
}
function AA(n, l, r, a) {
  const u = er(n);
  let f = DA(pl(n), r === "start", a);
  return u && (f = f.map((d) => d + "-" + u), l && (f = f.concat(f.map(xp)))), f;
}
function uc(n) {
  const l = pl(n);
  return RA[l] + n.slice(l.length);
}
function MA(n) {
  var l, r, a, u;
  return {
    top: (l = n.top) != null ? l : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (u = n.left) != null ? u : 0
  };
}
function Ib(n) {
  return typeof n != "number" ? MA(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function cc(n) {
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
function N0(n, l, r) {
  let {
    reference: a,
    floating: u
  } = n;
  const f = In(l), d = ig(l), p = ng(d), m = pl(l), y = f === "y", x = a.x + a.width / 2 - u.width / 2, v = a.y + a.height / 2 - u.height / 2, S = a[p] / 2 - u[p] / 2;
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
        y: v
      };
      break;
    case "left":
      _ = {
        x: a.x - u.width,
        y: v
      };
      break;
    default:
      _ = {
        x: a.x,
        y: a.y
      };
  }
  const E = er(l);
  return E && (_[d] += S * (E === "end" ? 1 : -1) * (r && y ? -1 : 1)), _;
}
async function NA(n, l) {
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
    elementContext: v = "floating",
    altBoundary: S = !1,
    padding: _ = 0
  } = wi(l, n), E = Ib(_), w = p[S ? v === "floating" ? "reference" : "floating" : v], T = cc(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(w))) == null || r ? w : w.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: m
  })), B = v === "floating" ? {
    x: a,
    y: u,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, H = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), j = await (f.isElement == null ? void 0 : f.isElement(H)) && await (f.getScale == null ? void 0 : f.getScale(H)) || {
    x: 1,
    y: 1
  }, N = cc(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: B,
    offsetParent: H,
    strategy: m
  }) : B);
  return {
    top: (T.top - N.top + E.top) / j.y,
    bottom: (N.bottom - T.bottom + E.bottom) / j.y,
    left: (T.left - N.left + E.left) / j.x,
    right: (N.right - T.right + E.right) / j.x
  };
}
const zA = 50, jA = async (n, l, r) => {
  const {
    placement: a = "bottom",
    strategy: u = "absolute",
    middleware: f = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: NA
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(l));
  let y = await d.getElementRects({
    reference: n,
    floating: l,
    strategy: u
  }), {
    x,
    y: v
  } = N0(y, a, m), S = a, _ = 0;
  const E = {};
  for (let R = 0; R < f.length; R++) {
    const w = f[R];
    if (!w)
      continue;
    const {
      name: T,
      fn: B
    } = w, {
      x: H,
      y: j,
      data: N,
      reset: L
    } = await B({
      x,
      y: v,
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
    x = H ?? x, v = j ?? v, E[T] = {
      ...E[T],
      ...N
    }, L && _ < zA && (_++, typeof L == "object" && (L.placement && (S = L.placement), L.rects && (y = L.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: l,
      strategy: u
    }) : L.rects), {
      x,
      y: v
    } = N0(y, S, m)), R = -1);
  }
  return {
    x,
    y: v,
    placement: S,
    strategy: u,
    middlewareData: E
  };
}, PA = (n) => ({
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
    } = wi(n, l) || {};
    if (y == null)
      return {};
    const v = Ib(x), S = {
      x: r,
      y: a
    }, _ = ig(u), E = ng(_), R = await d.getDimensions(y), w = _ === "y", T = w ? "top" : "left", B = w ? "bottom" : "right", H = w ? "clientHeight" : "clientWidth", j = f.reference[E] + f.reference[_] - S[_] - f.floating[E], N = S[_] - f.reference[_], L = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let U = L ? L[H] : 0;
    (!U || !await (d.isElement == null ? void 0 : d.isElement(L))) && (U = p.floating[H] || f.floating[E]);
    const G = j / 2 - N / 2, Z = U / 2 - R[E] / 2 - 1, J = dl(v[T], Z), re = dl(v[B], Z), ie = U - R[E] - re, se = U / 2 - R[E] / 2 + G, de = Bb(J, se, ie), pe = !m.arrow && er(u) != null && se !== de && f.reference[E] / 2 - (se < J ? J : re) - R[E] / 2 < 0, q = pe ? se < J ? se - J : se - ie : 0;
    return {
      [_]: S[_] + q,
      data: {
        [_]: de,
        centerOffset: se - de - q,
        ...pe && {
          alignmentOffset: q
        }
      },
      reset: pe
    };
  }
}), HA = function(n) {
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
        crossAxis: v = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: E = "none",
        flipAlignment: R = !0,
        ...w
      } = wi(n, l);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const T = pl(u), B = In(p), H = pl(p) === p, j = await (m.isRTL == null ? void 0 : m.isRTL(y.floating)), N = S || (H || !R ? [uc(p)] : wA(p)), L = E !== "none";
      !S && L && N.push(...AA(p, R, E, j));
      const U = [p, ...N], G = await m.detectOverflow(l, w), Z = [];
      let J = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (x && Z.push(G[T]), v) {
        const de = EA(u, d, j);
        Z.push(G[de[0]], G[de[1]]);
      }
      if (J = [...J, {
        placement: u,
        overflows: Z
      }], !Z.every((de) => de <= 0)) {
        var re, ie;
        const de = (((re = f.flip) == null ? void 0 : re.index) || 0) + 1, pe = U[de];
        if (pe && (!(v === "alignment" ? B !== In(pe) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((X) => In(X.placement) === B ? X.overflows[0] > 0 : !0)))
          return {
            data: {
              index: de,
              overflows: J
            },
            reset: {
              placement: pe
            }
          };
        let q = (ie = J.filter((K) => K.overflows[0] <= 0).sort((K, X) => K.overflows[1] - X.overflows[1])[0]) == null ? void 0 : ie.placement;
        if (!q)
          switch (_) {
            case "bestFit": {
              var se;
              const K = (se = J.filter((X) => {
                if (L) {
                  const ae = In(X.placement);
                  return ae === B || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ae === "y";
                }
                return !0;
              }).map((X) => [X.placement, X.overflows.filter((ae) => ae > 0).reduce((ae, te) => ae + te, 0)]).sort((X, ae) => X[1] - ae[1])[0]) == null ? void 0 : se[0];
              K && (q = K);
              break;
            }
            case "initialPlacement":
              q = p;
              break;
          }
        if (u !== q)
          return {
            reset: {
              placement: q
            }
          };
      }
      return {};
    }
  };
};
function z0(n, l) {
  return {
    top: n.top - l.height,
    right: n.right - l.width,
    bottom: n.bottom - l.height,
    left: n.left - l.width
  };
}
function j0(n) {
  return _A.some((l) => n[l] >= 0);
}
const UA = function(n) {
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
      } = wi(n, l);
      switch (u) {
        case "referenceHidden": {
          const d = await a.detectOverflow(l, {
            ...f,
            elementContext: "reference"
          }), p = z0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: j0(p)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(l, {
            ...f,
            altBoundary: !0
          }), p = z0(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: j0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, qb = /* @__PURE__ */ new Set(["left", "top"]);
async function LA(n, l) {
  const {
    placement: r,
    platform: a,
    elements: u
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)), d = pl(r), p = er(r), m = In(r) === "y", y = qb.has(d) ? -1 : 1, x = f && m ? -1 : 1, v = wi(l, n);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: E
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return p && typeof E == "number" && (_ = p === "end" ? E * -1 : E), m ? {
    x: _ * x,
    y: S * y
  } : {
    x: S * y,
    y: _ * x
  };
}
const $A = function(n) {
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
      } = l, m = await LA(l, n);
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
}, VA = function(n) {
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
          fn: (B) => {
            let {
              x: H,
              y: j
            } = B;
            return {
              x: H,
              y: j
            };
          }
        },
        ...y
      } = wi(n, l), x = {
        x: r,
        y: a
      }, v = await f.detectOverflow(l, y), S = In(u), _ = tg(S);
      let E = x[_], R = x[S];
      const w = (B, H) => Bb(H + v[B === "y" ? "top" : "left"], H, H - v[B === "y" ? "bottom" : "right"]);
      d && (E = w(_, E)), p && (R = w(S, R));
      const T = m.fn({
        ...l,
        [_]: E,
        [S]: R
      });
      return {
        ...T,
        data: {
          x: T.x - r,
          y: T.y - a,
          enabled: {
            [_]: d,
            [S]: p
          }
        }
      };
    }
  };
}, BA = function(n) {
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
        crossAxis: v = !0
      } = wi(n, l), S = {
        x: u,
        y: f
      }, _ = In(d), E = tg(_);
      let R = S[E], w = S[_];
      const T = wi(y, l), B = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (r = T.mainAxis) != null ? r : 0,
        crossAxis: (a = T.crossAxis) != null ? a : 0
      };
      if (x) {
        const N = E === "y" ? "height" : "width", L = p.reference[E] - p.floating[N] + B.mainAxis, U = p.reference[E] + p.reference[N] - B.mainAxis;
        R < L ? R = L : R > U && (R = U);
      }
      if (v) {
        var H, j;
        const N = E === "y" ? "width" : "height", L = qb.has(pl(d)), U = p.reference[_] - p.floating[N] + (L && ((H = m.offset) == null ? void 0 : H[_]) || 0) + (L ? 0 : B.crossAxis), G = p.reference[_] + p.reference[N] + (L ? 0 : ((j = m.offset) == null ? void 0 : j[_]) || 0) - (L ? B.crossAxis : 0);
        w < U ? w = U : w > G && (w = G);
      }
      return {
        [E]: R,
        [_]: w
      };
    }
  };
}, IA = function(n) {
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
      } = wi(n, l), m = await u.detectOverflow(l, p), y = pl(r), x = er(r), v = In(r) === "y", {
        width: S,
        height: _
      } = a.floating;
      let E, R;
      y === "top" || y === "bottom" ? (E = y, R = x === (await (u.isRTL == null ? void 0 : u.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (R = y, E = x === "end" ? "top" : "bottom");
      const w = _ - m.top - m.bottom, T = S - m.left - m.right, B = dl(_ - m[E], w), H = dl(S - m[R], T), j = l.middlewareData.shift, N = !j;
      let L = B, U = H;
      j != null && j.enabled.x && (U = T), j != null && j.enabled.y && (L = w), N && !x && (v ? U = S - 2 * Ci(m.left, m.right) : L = _ - 2 * Ci(m.top, m.bottom)), await d({
        ...l,
        availableWidth: U,
        availableHeight: L
      });
      const G = await u.getDimensions(f.floating);
      return S !== G.width || _ !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Cc() {
  return typeof window < "u";
}
function tr(n) {
  return Gb(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function $t(n) {
  var l;
  return (n == null || (l = n.ownerDocument) == null ? void 0 : l.defaultView) || window;
}
function Ni(n) {
  var l;
  return (l = (Gb(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : l.documentElement;
}
function Gb(n) {
  return Cc() ? n instanceof Node || n instanceof $t(n).Node : !1;
}
function Fn(n) {
  return Cc() ? n instanceof Element || n instanceof $t(n).Element : !1;
}
function ml(n) {
  return Cc() ? n instanceof HTMLElement || n instanceof $t(n).HTMLElement : !1;
}
function P0(n) {
  return !Cc() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof $t(n).ShadowRoot;
}
function _c(n) {
  const {
    overflow: l,
    overflowX: r,
    overflowY: a,
    display: u
  } = Yn(n);
  return /auto|scroll|overlay|hidden|clip/.test(l + a + r) && u !== "inline" && u !== "contents";
}
function qA(n) {
  return /^(table|td|th)$/.test(tr(n));
}
function Rc(n) {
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
const GA = /transform|translate|scale|rotate|perspective|filter/, FA = /paint|layout|strict|content/, Bl = (n) => !!n && n !== "none";
let Gd;
function lg(n) {
  const l = Fn(n) ? Yn(n) : n;
  return Bl(l.transform) || Bl(l.translate) || Bl(l.scale) || Bl(l.rotate) || Bl(l.perspective) || !og() && (Bl(l.backdropFilter) || Bl(l.filter)) || GA.test(l.willChange || "") || FA.test(l.contain || "");
}
function YA(n) {
  let l = Yl(n);
  for (; ml(l) && !ia(l); ) {
    if (lg(l))
      return l;
    if (Rc(l))
      return null;
    l = Yl(l);
  }
  return null;
}
function og() {
  return Gd == null && (Gd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Gd;
}
function ia(n) {
  return /^(html|body|#document)$/.test(tr(n));
}
function Yn(n) {
  return $t(n).getComputedStyle(n);
}
function Ec(n) {
  return Fn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Yl(n) {
  if (tr(n) === "html")
    return n;
  const l = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    P0(n) && n.host || // Fallback.
    Ni(n)
  );
  return P0(l) ? l.host : l;
}
function Fb(n) {
  const l = Yl(n);
  return ia(l) ? (n.ownerDocument || n).body : ml(l) && _c(l) ? l : Fb(l);
}
function la(n, l, r) {
  var a;
  l === void 0 && (l = []), r === void 0 && (r = !0);
  const u = Fb(n), f = u === ((a = n.ownerDocument) == null ? void 0 : a.body), d = $t(u);
  if (f) {
    const p = bp(d);
    return l.concat(d, d.visualViewport || [], _c(u) ? u : [], p && r ? la(p) : []);
  } else
    return l.concat(u, la(u, [], r));
}
function bp(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Yb(n) {
  const l = Yn(n);
  let r = parseFloat(l.width) || 0, a = parseFloat(l.height) || 0;
  const u = ml(n), f = u ? n.offsetWidth : r, d = u ? n.offsetHeight : a, p = ac(r) !== f || ac(a) !== d;
  return p && (r = f, a = d), {
    width: r,
    height: a,
    $: p
  };
}
function rg(n) {
  return Fn(n) ? n : n.contextElement;
}
function Xo(n) {
  const l = rg(n);
  if (!ml(l))
    return _i(1);
  const r = l.getBoundingClientRect(), {
    width: a,
    height: u,
    $: f
  } = Yb(l);
  let d = (f ? ac(r.width) : r.width) / a, p = (f ? ac(r.height) : r.height) / u;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const kA = /* @__PURE__ */ _i(0);
function kb(n) {
  const l = $t(n);
  return !og() || !l.visualViewport ? kA : {
    x: l.visualViewport.offsetLeft,
    y: l.visualViewport.offsetTop
  };
}
function XA(n, l, r) {
  return l === void 0 && (l = !1), !!r && l && r === $t(n);
}
function kl(n, l, r, a) {
  l === void 0 && (l = !1), r === void 0 && (r = !1);
  const u = n.getBoundingClientRect(), f = rg(n);
  let d = _i(1);
  l && (a ? Fn(a) && (d = Xo(a)) : d = Xo(n));
  const p = XA(f, r, a) ? kb(f) : _i(0);
  let m = (u.left + p.x) / d.x, y = (u.top + p.y) / d.y, x = u.width / d.x, v = u.height / d.y;
  if (f && a) {
    const S = $t(f), _ = Fn(a) ? $t(a) : a;
    let E = S, R = bp(E);
    for (; R && _ !== E; ) {
      const w = Xo(R), T = R.getBoundingClientRect(), B = Yn(R), H = T.left + (R.clientLeft + parseFloat(B.paddingLeft)) * w.x, j = T.top + (R.clientTop + parseFloat(B.paddingTop)) * w.y;
      m *= w.x, y *= w.y, x *= w.x, v *= w.y, m += H, y += j, E = $t(R), R = bp(E);
    }
  }
  return cc({
    width: x,
    height: v,
    x: m,
    y
  });
}
function wc(n, l) {
  const r = Ec(n).scrollLeft;
  return l ? l.left + r : kl(Ni(n)).left + r;
}
function Xb(n, l) {
  const r = n.getBoundingClientRect(), a = r.left + l.scrollLeft - wc(n, r), u = r.top + l.scrollTop;
  return {
    x: a,
    y: u
  };
}
function KA(n) {
  let {
    elements: l,
    rect: r,
    offsetParent: a,
    strategy: u
  } = n;
  const f = u === "fixed", d = Ni(a), p = l ? Rc(l.floating) : !1;
  if (a === d || p && f)
    return r;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = _i(1);
  const x = _i(0), v = ml(a);
  if ((v || !f) && ((tr(a) !== "body" || _c(d)) && (m = Ec(a)), v)) {
    const _ = kl(a);
    y = Xo(a), x.x = _.x + a.clientLeft, x.y = _.y + a.clientTop;
  }
  const S = d && !v && !f ? Xb(d, m) : _i(0);
  return {
    width: r.width * y.x,
    height: r.height * y.y,
    x: r.x * y.x - m.scrollLeft * y.x + x.x + S.x,
    y: r.y * y.y - m.scrollTop * y.y + x.y + S.y
  };
}
function ZA(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function QA(n) {
  const l = Ec(n), r = n.ownerDocument.body, a = Ci(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), u = Ci(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -l.scrollLeft + wc(n);
  const d = -l.scrollTop;
  return Yn(r).direction === "rtl" && (f += Ci(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: u,
    x: f,
    y: d
  };
}
const JA = 25;
function WA(n, l, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", u = $t(n), f = Ni(n), d = u.visualViewport;
  let p = f.clientWidth, m = f.clientHeight, y = 0, x = 0;
  if (d) {
    const S = !og() || l === "fixed";
    a ? S || (y = -d.offsetLeft, x = -d.offsetTop) : (p = d.width, m = d.height, S && (y = d.offsetLeft, x = d.offsetTop));
  }
  if (wc(f) <= 0) {
    const S = f.ownerDocument, _ = S.body, E = getComputedStyle(_), R = S.compatMode === "CSS1Compat" && parseFloat(E.marginLeft) + parseFloat(E.marginRight) || 0, w = Math.abs(f.clientWidth - _.clientWidth - R), T = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    T <= JA && (p -= T);
  }
  return {
    width: p,
    height: m,
    x: y,
    y: x
  };
}
function eM(n, l) {
  const r = kl(n, !0, l === "fixed"), a = r.top + n.clientTop, u = r.left + n.clientLeft, f = Xo(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, m = u * f.x, y = a * f.y;
  return {
    width: d,
    height: p,
    x: m,
    y
  };
}
function H0(n, l, r) {
  let a;
  if (l === "viewport" || l === "layoutViewport")
    a = WA(n, r, l);
  else if (l === "document")
    a = QA(Ni(n));
  else if (Fn(l))
    a = eM(l, r);
  else {
    const u = kb(n);
    a = {
      x: l.x - u.x,
      y: l.y - u.y,
      width: l.width,
      height: l.height
    };
  }
  return cc(a);
}
function tM(n, l) {
  const r = l.get(n);
  if (r)
    return r;
  let a = la(n, [], !1).filter((p) => Fn(p) && tr(p) !== "body"), u = null;
  const f = Yn(n).position === "fixed";
  let d = f ? Yl(n) : n;
  for (; Fn(d) && !ia(d); ) {
    const p = Yn(d), m = lg(d), y = u ? u.position : f ? "fixed" : "";
    !m && (y === "fixed" || y === "absolute" && p.position === "static") ? a = a.filter((v) => v !== d) : u = p, d = Yl(d);
  }
  return l.set(n, a), a;
}
function nM(n) {
  let {
    element: l,
    boundary: r,
    rootBoundary: a,
    strategy: u
  } = n;
  const d = [...r === "clippingAncestors" ? Rc(l) ? [] : tM(l, this._c) : [].concat(r), a], p = H0(l, d[0], u);
  let m = p.top, y = p.right, x = p.bottom, v = p.left;
  for (let S = 1; S < d.length; S++) {
    const _ = H0(l, d[S], u);
    m = Ci(_.top, m), y = dl(_.right, y), x = dl(_.bottom, x), v = Ci(_.left, v);
  }
  return {
    width: y - v,
    height: x - m,
    x: v,
    y: m
  };
}
function iM(n) {
  const {
    width: l,
    height: r
  } = Yb(n);
  return {
    width: l,
    height: r
  };
}
function lM(n, l, r) {
  const a = ml(l), u = Ni(l), f = r === "fixed", d = kl(n, !0, f, l);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = _i(0);
  if ((a || !f) && ((tr(l) !== "body" || _c(u)) && (p = Ec(l)), a)) {
    const S = kl(l, !0, f, l);
    m.x = S.x + l.clientLeft, m.y = S.y + l.clientTop;
  }
  !a && u && (m.x = wc(u));
  const y = u && !a && !f ? Xb(u, p) : _i(0), x = d.left + p.scrollLeft - m.x - y.x, v = d.top + p.scrollTop - m.y - y.y;
  return {
    x,
    y: v,
    width: d.width,
    height: d.height
  };
}
function Fd(n) {
  return Yn(n).position === "static";
}
function U0(n, l) {
  if (!ml(n) || Yn(n).position === "fixed")
    return null;
  if (l)
    return l(n);
  let r = n.offsetParent;
  return Ni(n) === r && (r = r.ownerDocument.body), r;
}
function Kb(n, l) {
  const r = $t(n);
  if (Rc(n))
    return r;
  if (!ml(n)) {
    let u = Yl(n);
    for (; u && !ia(u); ) {
      if (Fn(u) && !Fd(u))
        return u;
      u = Yl(u);
    }
    return r;
  }
  let a = U0(n, l);
  for (; a && qA(a) && Fd(a); )
    a = U0(a, l);
  return a && ia(a) && Fd(a) && !lg(a) ? r : a || YA(n) || r;
}
const oM = async function(n) {
  const l = this.getOffsetParent || Kb, r = this.getDimensions, a = await r(n.floating);
  return {
    reference: lM(n.reference, await l(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function rM(n) {
  return Yn(n).direction === "rtl";
}
const aM = {
  convertOffsetParentRelativeRectToViewportRelativeRect: KA,
  getDocumentElement: Ni,
  getClippingRect: nM,
  getOffsetParent: Kb,
  getElementRects: oM,
  getClientRects: ZA,
  getDimensions: iM,
  getScale: Xo,
  isElement: Fn,
  isRTL: rM
};
function Zb(n, l) {
  return n.x === l.x && n.y === l.y && n.width === l.width && n.height === l.height;
}
function uM(n, l, r) {
  let a = null, u;
  const f = Ni(n);
  function d() {
    var x;
    clearTimeout(u), (x = a) == null || x.disconnect(), a = null;
  }
  function p(x, v) {
    x === void 0 && (x = !1), v === void 0 && (v = 1), d();
    const S = n.getBoundingClientRect(), {
      left: _,
      top: E,
      width: R,
      height: w
    } = S;
    if (x || l(), !R || !w)
      return;
    const T = Xu(E), B = Xu(f.clientWidth - (_ + R)), H = Xu(f.clientHeight - (E + w)), j = Xu(_), L = {
      rootMargin: -T + "px " + -B + "px " + -H + "px " + -j + "px",
      threshold: Ci(0, dl(1, v)) || 1
    };
    let U = !0;
    function G(Z) {
      const J = Z[0].intersectionRatio;
      if (!Zb(S, n.getBoundingClientRect()))
        return p();
      if (J !== v) {
        if (!U)
          return p();
        J ? p(!1, J) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      U = !1;
    }
    try {
      a = new IntersectionObserver(G, {
        ...L,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(G, L);
    }
    a.observe(n);
  }
  const m = $t(n), y = () => p(r);
  return m.addEventListener("resize", y), p(!0), () => {
    m.removeEventListener("resize", y), d();
  };
}
function cM(n, l, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = a, y = rg(n), x = u || f ? [...y ? la(y) : [], ...l ? la(l) : []] : [];
  x.forEach((T) => {
    u && T.addEventListener("scroll", r), f && T.addEventListener("resize", r);
  });
  const v = y && p ? uM(y, r, f) : null;
  let S = -1, _ = null;
  d && (_ = new ResizeObserver((T) => {
    let [B] = T;
    B && B.target === y && _ && l && (_.unobserve(l), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var H;
      (H = _) == null || H.observe(l);
    })), r();
  }), y && !m && _.observe(y), l && _.observe(l));
  let E, R = m ? kl(n) : null;
  m && w();
  function w() {
    const T = kl(n);
    R && !Zb(R, T) && r(), R = T, E = requestAnimationFrame(w);
  }
  return r(), () => {
    var T;
    x.forEach((B) => {
      u && B.removeEventListener("scroll", r), f && B.removeEventListener("resize", r);
    }), v == null || v(), (T = _) == null || T.disconnect(), _ = null, m && cancelAnimationFrame(E);
  };
}
const sM = $A, fM = VA, dM = HA, pM = IA, gM = UA, L0 = PA, mM = BA, vM = (n, l, r) => {
  const a = /* @__PURE__ */ new Map(), u = r ?? {}, f = {
    ...aM,
    ...u.platform,
    _c: a
  };
  return jA(n, l, {
    ...u,
    platform: f
  });
};
var hM = typeof document < "u", yM = function() {
}, ec = hM ? h.useLayoutEffect : yM;
function sc(n, l) {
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
        if (!sc(n[a], l[a]))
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
      if (!(f === "_owner" && n.$$typeof) && !sc(n[f], l[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && l !== l;
}
function Qb(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $0(n, l) {
  const r = Qb(n);
  return Math.round(l * r) / r;
}
function Yd(n) {
  const l = h.useRef(n);
  return ec(() => {
    l.current = n;
  }), l;
}
function SM(n) {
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
  } = n, [x, v] = h.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: l,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = h.useState(a);
  sc(S, a) || _(a);
  const [E, R] = h.useState(null), [w, T] = h.useState(null), B = h.useCallback((X) => {
    X !== L.current && (L.current = X, R(X));
  }, []), H = h.useCallback((X) => {
    X !== U.current && (U.current = X, T(X));
  }, []), j = f || E, N = d || w, L = h.useRef(null), U = h.useRef(null), G = h.useRef(x), Z = m != null, J = Yd(m), re = Yd(u), ie = Yd(y), se = h.useCallback(() => {
    if (!L.current || !U.current)
      return;
    const X = {
      placement: l,
      strategy: r,
      middleware: S
    };
    re.current && (X.platform = re.current), vM(L.current, U.current, X).then((ae) => {
      const te = {
        ...ae,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ie.current !== !1
      };
      de.current && !sc(G.current, te) && (G.current = te, yn.flushSync(() => {
        v(te);
      }));
    });
  }, [S, l, r, re, ie]);
  ec(() => {
    y === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((X) => ({
      ...X,
      isPositioned: !1
    })));
  }, [y]);
  const de = h.useRef(!1);
  ec(() => (de.current = !0, () => {
    de.current = !1;
  }), []), ec(() => {
    if (j && (L.current = j), N && (U.current = N), j && N) {
      if (J.current)
        return J.current(j, N, se);
      se();
    }
  }, [j, N, se, J, Z]);
  const pe = h.useMemo(() => ({
    reference: L,
    floating: U,
    setReference: B,
    setFloating: H
  }), [B, H]), q = h.useMemo(() => ({
    reference: j,
    floating: N
  }), [j, N]), K = h.useMemo(() => {
    const X = {
      position: r,
      left: 0,
      top: 0
    };
    if (!q.floating)
      return X;
    const ae = $0(q.floating, x.x), te = $0(q.floating, x.y);
    return p ? {
      ...X,
      transform: "translate(" + ae + "px, " + te + "px)",
      ...Qb(q.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: ae,
      top: te
    };
  }, [r, p, q.floating, x.x, x.y]);
  return h.useMemo(() => ({
    ...x,
    update: se,
    refs: pe,
    elements: q,
    floatingStyles: K
  }), [x, se, pe, q, K]);
}
const xM = (n) => {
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
      return a && l(a) ? a.current != null ? L0({
        element: a.current,
        padding: u
      }).fn(r) : {} : a ? L0({
        element: a,
        padding: u
      }).fn(r) : {};
    }
  };
}, bM = (n, l) => {
  const r = sM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, CM = (n, l) => {
  const r = fM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, _M = (n, l) => ({
  fn: mM(n).fn,
  options: [n, l]
}), RM = (n, l) => {
  const r = dM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, EM = (n, l) => {
  const r = pM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, wM = (n, l) => {
  const r = gM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
}, TM = (n, l) => {
  const r = xM(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, l]
  };
};
var OM = Object.defineProperty, ag = (n, l) => OM(n, "name", { value: l, configurable: !0 });
function Cp(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
ag(Cp, "setRef");
function Jb(...n) {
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
ag(Jb, "composeRefs");
function Tc(...n) {
  return h.useCallback(Jb(...n), n);
}
ag(Tc, "useComposedRefs");
var DM = Object.defineProperty, vn = (n, l) => DM(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function AM(n, l) {
  const r = h.createContext(l);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ vn((f) => {
    const { children: d, ...p } = f, m = h.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ C.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function u(f, d = {}) {
    const { optional: p = !1 } = d, m = h.useContext(r);
    if (m) return m;
    if (l !== void 0) return l;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return vn(u, "useContext"), [a, u];
}
vn(AM, "createContext");
// @__NO_SIDE_EFFECTS__
function Wb(n, l = []) {
  let r = [];
  function a(f, d) {
    const p = h.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ vn((v) => {
      var T;
      const { scope: S, children: _, ...E } = v, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useMemo(() => E, Object.values(E));
      return /* @__PURE__ */ C.jsx(R.Provider, { value: w, children: _ });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(v, S, _ = {}) {
      var T;
      const { optional: E = !1 } = _, R = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, w = h.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!E)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return vn(x, "useContext"), [y, x];
  }
  vn(a, "createContext");
  const u = /* @__PURE__ */ vn(() => {
    const f = r.map((d) => h.createContext(d));
    return /* @__PURE__ */ vn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [a, eC(u, ...l)];
}
vn(Wb, "createContextScope");
function eC(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const r = /* @__PURE__ */ vn(() => {
    const a = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ vn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const v = m(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = l.scopeName, r;
}
vn(eC, "composeContextScopes");
var MM = Object.defineProperty, ti = (n, l) => MM(n, "name", { value: l, configurable: !0 }), V0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function tC(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (oC(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof V0 == "function"; )
          R = V0(R._payload);
        d = zM(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? lC(d) : void 0, x = Tc(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? PM(n) : jM(n)
        );
      return u;
    }
    const v = iC(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
ti(tC, "createSlot");
var nC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function NM(n) {
  const l = /* @__PURE__ */ ti((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = nC, l;
}
ti(NM, "createSlottable");
var zM = /* @__PURE__ */ ti((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function iC(n, l) {
  const r = { ...l };
  for (const a in l) {
    const u = n[a], f = l[a];
    /^on[A-Z]/.test(a) ? u && f ? r[a] = (...p) => {
      const m = f(...p);
      return u(...p), m;
    } : u && (r[a] = u) : a === "style" ? r[a] = { ...u, ...f } : a === "className" ? r[a] = [u, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = rC(f, u));
  }
  return { ...n, ...r };
}
ti(iC, "mergeProps");
function lC(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ti(lC, "getElementRef");
function oC(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === nC;
}
ti(oC, "isSlottable");
function rC(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ti(rC, "concatAriaDescribedby");
var jM = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), PM = /* @__PURE__ */ ti((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), HM = Object.defineProperty, UM = (n, l) => HM(n, "name", { value: l, configurable: !0 }), LM = [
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
], aC = LM.reduce((n, l) => {
  const r = /* @__PURE__ */ tC(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function $M(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
UM($M, "dispatchDiscreteCustomEvent");
var VM = Object.defineProperty, BM = (n, l) => VM(n, "name", { value: l, configurable: !0 });
function uC(n) {
  const [l, r] = h.useState(void 0);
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
BM(uC, "useSize");
var IM = Object.defineProperty, sl = (n, l) => IM(n, "name", { value: l, configurable: !0 }), B0 = {
  Partial: "partial"
}, I0 = {
  Optimized: "optimized",
  Always: "always"
}, cC = "Popper", [sC, fC] = /* @__PURE__ */ Wb(cC), [qM, dC] = sC(cC), GM = /* @__PURE__ */ sl((n) => {
  const { __scopePopper: l, children: r } = n, [a, u] = h.useState(null), [f, d] = h.useState(void 0);
  return /* @__PURE__ */ C.jsx(
    qM,
    {
      scope: l,
      anchor: a,
      onAnchorChange: u,
      placementState: f,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), FM = "PopperAnchor", YM = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ sl(function(l, r) {
    const { __scopePopper: a, virtualRef: u, ...f } = l, d = dC(FM, a), p = h.useRef(null), m = d.onAnchorChange, y = h.useCallback(
      (R) => {
        p.current = R, R && m(R);
      },
      [m]
    ), x = Tc(r, y), v = h.useRef(null);
    h.useEffect(() => {
      if (!u)
        return;
      const R = v.current;
      v.current = u.current, R !== v.current && m(v.current);
    });
    const S = d.placementState && Oc(d.placementState), _ = S == null ? void 0 : S[0], E = S == null ? void 0 : S[1];
    return u ? null : /* @__PURE__ */ C.jsx(
      aC.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": E,
        ...f,
        ref: x
      }
    );
  }, "PopperAnchor")
), pC = "PopperContent", [kM, _N] = sC(pC), XM = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ sl(function(l, r) {
    var be, ee, Q, oe, ye, Ee, Oe;
    const {
      __scopePopper: a,
      side: u = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: m = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: v = 0,
      sticky: S = B0.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: E = I0.Optimized,
      onPlaced: R,
      ...w
    } = l, T = dC(pC, a), [B, H] = h.useState(null), j = Tc(r, H), [N, L] = h.useState(null), U = uC(N), G = (U == null ? void 0 : U.width) ?? 0, Z = (U == null ? void 0 : U.height) ?? 0, J = u + (d !== "center" ? "-" + d : ""), re = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, ie = Array.isArray(x) ? x : [x], se = ie.length > 0, de = {
      padding: re,
      boundary: ie.filter(gC),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: se
    }, { refs: pe, floatingStyles: q, placement: K, isPositioned: X, middlewareData: ae } = SM({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ sl((...ft) => cM(...ft, {
        animationFrame: E === I0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        bM({ mainAxis: f + Z, alignmentAxis: p }),
        y && CM({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === B0.Partial ? { limiter: _M() } : {},
          ...de
        }),
        y && RM({ ...de }),
        EM({
          ...de,
          apply: /* @__PURE__ */ sl(({ elements: ft, rects: Ye, availableWidth: Ne, availableHeight: tn }) => {
            const { width: hl, height: On } = Ye.reference, ii = ft.floating.style;
            ii.setProperty("--radix-popper-available-width", `${Ne}px`), ii.setProperty("--radix-popper-available-height", `${tn}px`), ii.setProperty("--radix-popper-anchor-width", `${hl}px`), ii.setProperty("--radix-popper-anchor-height", `${On}px`);
          }, "apply")
        }),
        N && TM({ element: N, padding: m }),
        KM({ arrowWidth: G, arrowHeight: Z }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        wM(
          se ? { strategy: "referenceHidden", ...de } : {
            strategy: "referenceHidden",
            padding: de.padding,
            altBoundary: de.altBoundary
          }
        )
      ]
    }), te = T.setPlacementState;
    et(() => (te(K), () => {
      te(void 0);
    }), [K, te]);
    const [Se, Pe] = Oc(K), Fe = Gn(R);
    et(() => {
      X && (Fe == null || Fe());
    }, [X, Fe]);
    const A = (be = ae.arrow) == null ? void 0 : be.x, k = (ee = ae.arrow) == null ? void 0 : ee.y, ne = ((Q = ae.arrow) == null ? void 0 : Q.centerOffset) !== 0, [le, xe] = h.useState();
    return et(() => {
      B && xe(window.getComputedStyle(B).zIndex);
    }, [B]), /* @__PURE__ */ C.jsx(
      "div",
      {
        ref: pe.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...q,
          transform: X ? q.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: le,
          "--radix-popper-transform-origin": [
            (oe = ae.transformOrigin) == null ? void 0 : oe.x,
            (ye = ae.transformOrigin) == null ? void 0 : ye.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Ee = ae.hide) == null ? void 0 : Ee.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: l.dir,
        children: /* @__PURE__ */ C.jsx(
          kM,
          {
            scope: a,
            placedSide: Se,
            placedAlign: Pe,
            onArrowChange: L,
            arrowX: A,
            arrowY: k,
            shouldHideArrow: ne,
            children: /* @__PURE__ */ C.jsx(
              aC.div,
              {
                "data-side": Se,
                "data-align": Pe,
                ...w,
                ref: j,
                style: {
                  ...w.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: X ? (Oe = w.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function gC(n) {
  return n !== null;
}
sl(gC, "isNotNull");
var KM = /* @__PURE__ */ sl((n) => ({
  name: "transformOrigin",
  options: n,
  fn(l) {
    var w, T, B;
    const { placement: r, rects: a, middlewareData: u } = l, d = ((w = u.arrow) == null ? void 0 : w.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [y, x] = Oc(r), v = { start: "0%", center: "50%", end: "100%" }[x], S = (((T = u.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, _ = (((B = u.arrow) == null ? void 0 : B.y) ?? 0) + m / 2;
    let E = "", R = "";
    return y === "bottom" ? (E = d ? v : `${S}px`, R = `${-m}px`) : y === "top" ? (E = d ? v : `${S}px`, R = `${a.floating.height + m}px`) : y === "right" ? (E = `${-m}px`, R = d ? v : `${_}px`) : y === "left" && (E = `${a.floating.width + m}px`, R = d ? v : `${_}px`), { data: { x: E, y: R } };
  }
}), "transformOrigin");
function Oc(n) {
  const [l, r = "center"] = n.split("-");
  return [l, r];
}
sl(Oc, "getSideAndAlignFromPlacement");
var ZM = Object.defineProperty, ni = (n, l) => ZM(n, "name", { value: l, configurable: !0 }), q0 = Vt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ug(n) {
  const l = h.forwardRef((r, a) => {
    let { children: u, ...f } = r, d = null, p = !1;
    const m = [];
    u = gl(u), h.Children.forEach(u, (S) => {
      var _;
      if (yC(S)) {
        p = !0;
        const E = S;
        let R = "child" in E.props ? E.props.child : E.props.children;
        for (; Ai(R) && typeof q0 == "function"; )
          R = q0(R._payload);
        d = JM(E, R), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(S);
    }), d ? d = h.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && h.Children.count(u) === 1 && h.isValidElement(u) && (d = u)
    );
    const y = d ? hC(d) : void 0, x = ei(a, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? e2(n) : WM(n)
        );
      return u;
    }
    const v = vC(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = a ? x : y), h.cloneElement(d, v);
  });
  return l.displayName = `${n}.Slot`, l;
}
ni(ug, "createSlot");
var mC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function QM(n) {
  const l = /* @__PURE__ */ ni((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = mC, l;
}
ni(QM, "createSlottable");
var JM = /* @__PURE__ */ ni((n, l) => "child" in n.props ? h.isValidElement(l) ? h.cloneElement(l, void 0, n.props.children(l.props.children)) : null : h.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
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
ni(vC, "mergeProps");
function hC(n) {
  var a, u;
  let l = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = l && "isReactWarning" in l && l.isReactWarning;
  return r ? n.ref : (l = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, r = l && "isReactWarning" in l && l.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
ni(hC, "getElementRef");
function yC(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === mC;
}
ni(yC, "isSlottable");
function SC(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && l.add(a);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ni(SC, "concatAriaDescribedby");
var WM = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), e2 = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), t2 = Object.defineProperty, n2 = (n, l) => t2(n, "name", { value: l, configurable: !0 }), i2 = [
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
], zi = i2.reduce((n, l) => {
  const r = /* @__PURE__ */ ug(`Primitive.${l}`), a = h.forwardRef((u, f) => {
    const { asChild: d, ...p } = u, m = d ? r : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ C.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${l}`, { ...n, [l]: a };
}, {});
function l2(n, l) {
  n && yn.flushSync(() => n.dispatchEvent(l));
}
n2(l2, "dispatchDiscreteCustomEvent");
var o2 = Object.freeze({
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
}), r2 = Object.defineProperty, xC = (n, l) => r2(n, "name", { value: l, configurable: !0 });
function a2(n, l) {
  return n.width === l.width && n.height === l.height && n.top === l.top && n.right === l.right && n.bottom === l.bottom && n.left === l.left;
}
xC(a2, "rectEquals");
function _p(n, [l, r]) {
  return Math.min(r, Math.max(l, n));
}
xC(_p, "clamp");
var u2 = Object.defineProperty, Ve = (n, l) => u2(n, "name", { value: l, configurable: !0 }), G0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, c2 = {
  RTL: "rtl"
}, s2 = [" ", "Enter", "ArrowUp", "ArrowDown"], f2 = [" ", "Enter"], Qo = "Select", [Dc, cg, d2] = /* @__PURE__ */ Mb(Qo), [Zl, RN] = /* @__PURE__ */ Lb(Qo, [
  d2,
  fC
]), sg = fC(), [p2, vl] = Zl(Qo), [g2, m2] = Zl(Qo);
function bC(n) {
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
    autoComplete: v,
    disabled: S,
    required: _,
    form: E,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: R
  } = n, w = sg(l), [T, B] = h.useState(null), [H, j] = h.useState(null), [N, L] = h.useState(!1), U = Vb(y), [G, Z] = rc({
    prop: a,
    defaultProp: u ?? !1,
    onChange: f,
    caller: Qo
  }), [J, re] = rc({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: Qo
  }), ie = h.useRef(null), se = h.useRef(!1), [de, pe] = h.useState(null), q = /* @__PURE__ */ Ve((ne) => {
    pe({
      value: ne,
      hasConsumerStoppedPropagation: se.current
    }), re(ne);
  }, "handleUserSelect"), K = h.useRef(J);
  h.useEffect(() => {
    const ne = E ? T == null ? void 0 : T.ownerDocument.getElementById(E) : T == null ? void 0 : T.form;
    if (ne instanceof HTMLFormElement) {
      const le = /* @__PURE__ */ Ve(() => re(K.current), "reset");
      return ne.addEventListener("reset", le), () => ne.removeEventListener("reset", le);
    }
  }, [E, T, re]);
  const X = T ? !!E || !!T.closest("form") : !0, [ae, te] = h.useState(/* @__PURE__ */ new Set()), Se = Zo(), Pe = Array.from(ae).map((ne) => ne.props.value).join(";"), Fe = h.useCallback((ne) => {
    te((le) => new Set(le).add(ne));
  }, []), A = h.useCallback((ne) => {
    te((le) => {
      const xe = new Set(le);
      return xe.delete(ne), xe;
    });
  }, []), k = {
    required: _,
    trigger: T,
    onTriggerChange: B,
    valueNode: H,
    onValueNodeChange: j,
    valueNodeHasChildren: N,
    onValueNodeHasChildrenChange: L,
    contentId: Se,
    value: J,
    onValueChange: re,
    hasConsumerStoppedPropagationRef: se,
    userSelection: de,
    onUserSelect: q,
    open: G,
    onOpenChange: Z,
    dir: U,
    triggerPointerDownPosRef: ie,
    disabled: S,
    name: x,
    autoComplete: v,
    form: E,
    nativeOptions: ae,
    nativeSelectKey: Pe,
    isFormControl: X
  };
  return /* @__PURE__ */ C.jsx(GM, { ...w, children: /* @__PURE__ */ C.jsx(p2, { scope: l, ...k, children: /* @__PURE__ */ C.jsx(Dc.Provider, { scope: l, children: /* @__PURE__ */ C.jsx(
    g2,
    {
      scope: l,
      onNativeOptionAdd: Fe,
      onNativeOptionRemove: A,
      children: RC(R) ? R(k) : r
    }
  ) }) }) });
}
Ve(bC, "SelectProvider");
var v2 = /* @__PURE__ */ Ve((n) => {
  const { __scopeSelect: l, children: r, ...a } = n;
  return /* @__PURE__ */ C.jsx(
    bC,
    {
      __scopeSelect: l,
      ...a,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
        r,
        u ? /* @__PURE__ */ C.jsx(
          B2,
          {
            __scopeSelect: l
          }
        ) : null
      ] })
    }
  );
}, "Select"), h2 = "SelectTrigger", y2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, disabled: u = !1, ...f } = l, d = sg(a), p = vl(h2, a), m = p.disabled || u, y = ei(r, p.onTriggerChange), x = cg(a), v = h.useRef("touch"), [S, _, E] = fg((w) => {
      const T = x().filter((j) => !j.disabled), B = T.find((j) => j.value === p.value), H = dg(T, w, B);
      H !== void 0 && p.onUserSelect(H.value);
    }), R = /* @__PURE__ */ Ve((w) => {
      m || (p.onOpenChange(!0), E()), w && (p.triggerPointerDownPosRef.current = {
        x: Math.round(w.pageX),
        y: Math.round(w.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ C.jsx(YM, { asChild: !0, ...d, children: /* @__PURE__ */ C.jsx(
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
        "data-placeholder": aa(p.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: Qe(f.onClick, (w) => {
          w.currentTarget.focus(), v.current !== "mouse" && R(w);
        }),
        onPointerDown: Qe(f.onPointerDown, (w) => {
          v.current = w.pointerType;
          const T = w.target;
          T.hasPointerCapture(w.pointerId) && T.releasePointerCapture(w.pointerId), w.button === 0 && w.ctrlKey === !1 && w.pointerType === "mouse" && (R(w), w.preventDefault());
        }),
        onKeyDown: Qe(f.onKeyDown, (w) => {
          const T = S.current !== "";
          !(w.ctrlKey || w.altKey || w.metaKey) && w.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = w.isPropagationStopped(), _(w.key)), !(T && w.key === " ") && s2.includes(w.key) && (R(), w.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), S2 = "SelectValue", x2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, className: u, style: f, children: d, placeholder: p = "", ...m } = l, y = vl(S2, a), { onValueNodeHasChildrenChange: x } = y, v = d !== void 0, S = ei(r, y.onValueNodeChange);
    et(() => {
      x(v);
    }, [x, v]);
    const _ = aa(y.value);
    return /* @__PURE__ */ C.jsx(
      zi.span,
      {
        ...m,
        asChild: _ ? !1 : m.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ C.jsx(h.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), b2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, children: u, ...f } = l;
    return /* @__PURE__ */ C.jsx(zi.span, { "aria-hidden": !0, ...f, ref: r, children: u || "▼" });
  }, "SelectIcon")
), C2 = "SelectPortal", [_2, R2] = Zl(C2, {
  forceMount: void 0
}), E2 = /* @__PURE__ */ Ve((n) => {
  const { __scopeSelect: l, forceMount: r, ...a } = n;
  return /* @__PURE__ */ C.jsx(_2, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ C.jsx(rb, { asChild: !0, ...a }) });
}, "SelectPortal"), Xl = "SelectContent", w2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const a = R2(Xl, l.__scopeSelect), { forceMount: u = a.forceMount, ...f } = l, d = vl(Xl, l.__scopeSelect), [p, m] = h.useState();
    return et(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ C.jsx(hc, { present: u || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ C.jsx(D2, { ...f, ref: r }) : /* @__PURE__ */ C.jsx(T2, { ...f, fragment: p }) });
  }, "SelectContent")
), T2 = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const { __scopeSelect: a, children: u, fragment: f } = l;
  return f ? yn.createPortal(
    /* @__PURE__ */ C.jsx(CC, { scope: a, children: /* @__PURE__ */ C.jsx(Dc.Slot, { scope: a, children: /* @__PURE__ */ C.jsx("div", { ref: r, children: u }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), En = 10, [CC, Ac] = Zl(Xl), O2 = /* @__PURE__ */ ug("SelectContent.RemoveScroll"), D2 = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a } = l, {
      position: u = G0.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: E,
      sticky: R,
      hideWhenDetached: w,
      avoidCollisions: T,
      //
      ...B
    } = l, H = vl(Xl, a), [j, N] = h.useState(null), [L, U] = h.useState(null), G = ei(r, N), [Z, J] = h.useState(null), [re, ie] = h.useState(
      null
    ), se = cg(a), [de, pe] = h.useState(!1), q = h.useRef(!1), K = h.useRef(!1), X = h.useRef(!1);
    h.useEffect(() => {
      if (j) {
        const ee = j.ownerDocument;
        return xc(/* @__PURE__ */ new Set([j]), ee.body);
      }
    }, [j]), Sc();
    const ae = h.useCallback(
      (ee) => {
        const [Q, ...oe] = se().map((Oe) => Oe.ref.current), [ye] = oe.slice(-1), Ee = document.activeElement;
        for (const Oe of ee)
          if (Oe === Ee || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === Q && L && (L.scrollTop = 0), Oe === ye && L && (L.scrollTop = L.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Ee)) return;
      },
      [se, L]
    ), te = h.useCallback(
      () => ae([Z, j]),
      [ae, Z, j]
    );
    h.useEffect(() => {
      de && te();
    }, [de, te]);
    const { onOpenChange: Se, triggerPointerDownPosRef: Pe } = H;
    h.useEffect(() => {
      if (j) {
        let ee = { x: 0, y: 0 };
        const Q = /* @__PURE__ */ Ve((ye) => {
          var Ee, Oe;
          ee = {
            x: Math.abs(Math.round(ye.pageX) - (((Ee = Pe.current) == null ? void 0 : Ee.x) ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (((Oe = Pe.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), oe = /* @__PURE__ */ Ve((ye) => {
          ee.x <= 10 && ee.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(j) || Se(!1), document.removeEventListener("pointermove", Q), Pe.current = null;
        }, "handlePointerUp");
        return Pe.current !== null && (document.addEventListener("pointermove", Q), document.addEventListener("pointerup", oe, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", Q), document.removeEventListener("pointerup", oe, { capture: !0 });
        };
      }
    }, [j, Se, Pe]), h.useEffect(() => {
      const ee = /* @__PURE__ */ Ve(() => Se(!1), "close");
      return window.addEventListener("blur", ee), window.addEventListener("resize", ee), () => {
        window.removeEventListener("blur", ee), window.removeEventListener("resize", ee);
      };
    }, [Se]);
    const [Fe, A] = fg((ee) => {
      const Q = se().filter((Ee) => !Ee.disabled), oe = Q.find((Ee) => Ee.ref.current === document.activeElement), ye = dg(Q, ee, oe);
      ye && setTimeout(() => {
        var Ee;
        return (Ee = ye.ref.current) == null ? void 0 : Ee.focus();
      });
    }), k = h.useCallback(
      (ee, Q, oe) => {
        const ye = !K.current;
        ye && (K.current = !0);
        const Ee = !q.current && !oe;
        H.value !== void 0 && H.value === Q || Ee ? (J(ee), Ee && (q.current = !0)) : ye && J(ee);
      },
      [H.value]
    ), ne = h.useCallback(() => j == null ? void 0 : j.focus(), [j]), le = h.useCallback(
      (ee, Q, oe) => {
        if (!ee) return;
        const ye = !X.current;
        ye && (X.current = !0);
        const Ee = !q.current && !oe;
        (H.value !== void 0 && H.value === Q || Ee || ye) && ie(ee);
      },
      [H.value]
    ), xe = u === G0.Popper ? F0 : A2, be = xe === F0 ? {
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: E,
      sticky: R,
      hideWhenDetached: w,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ C.jsx(
      CC,
      {
        scope: a,
        content: j,
        viewport: L,
        onViewportChange: U,
        itemRefCallback: k,
        selectedItem: Z,
        onItemLeave: ne,
        itemTextRefCallback: le,
        focusSelectedItem: te,
        selectedItemText: re,
        position: u,
        isPositioned: de,
        searchRef: Fe,
        children: /* @__PURE__ */ C.jsx(mc, { as: O2, allowPinchZoom: !0, children: /* @__PURE__ */ C.jsx(
          Ix,
          {
            asChild: !0,
            trapped: H.open,
            onMountAutoFocus: (ee) => {
              ee.preventDefault();
            },
            onUnmountAutoFocus: Qe(f, (ee) => {
              var Q;
              (Q = H.trigger) == null || Q.focus({ preventScroll: !0 }), ee.preventDefault();
            }),
            children: /* @__PURE__ */ C.jsx(
              Mx,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (ee) => ee.preventDefault(),
                onDismiss: () => H.onOpenChange(!1),
                children: /* @__PURE__ */ C.jsx(
                  xe,
                  {
                    role: "listbox",
                    id: H.contentId,
                    "data-state": H.open ? "open" : "closed",
                    dir: H.dir,
                    onContextMenu: (ee) => ee.preventDefault(),
                    ...B,
                    ...be,
                    onPlaced: () => pe(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...B.style
                    },
                    onKeyDown: Qe(B.onKeyDown, (ee) => {
                      const Q = ee.ctrlKey || ee.altKey || ee.metaKey;
                      if (ee.key === "Tab" && ee.preventDefault(), !Q && ee.key.length === 1 && A(ee.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) {
                        let ye = se().filter((Ee) => !Ee.disabled).map((Ee) => Ee.ref.current);
                        if (["ArrowUp", "End"].includes(ee.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ee.key)) {
                          const Ee = ee.target, Oe = ye.indexOf(Ee);
                          ye = ye.slice(Oe + 1);
                        }
                        setTimeout(() => ae(ye)), ee.preventDefault();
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
), A2 = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const { __scopeSelect: a, onPlaced: u, ...f } = l, d = vl(Xl, a), p = Ac(Xl, a), [m, y] = h.useState(null), [x, v] = h.useState(null), S = ei(r, v), _ = cg(a), E = h.useRef(!1), R = h.useRef(!0), { viewport: w, selectedItem: T, selectedItemText: B, focusSelectedItem: H } = p, j = h.useCallback(() => {
    if (d.trigger && d.valueNode && m && x && w && T && B) {
      const G = d.trigger.getBoundingClientRect(), Z = x.getBoundingClientRect(), J = d.valueNode.getBoundingClientRect(), re = B.getBoundingClientRect();
      if (d.dir !== c2.RTL) {
        const oe = re.left - Z.left, ye = J.left - oe, Ee = G.left - ye, Oe = G.width + Ee, ft = Math.max(Oe, Z.width), Ye = window.innerWidth - En, Ne = _p(ye, [
          En,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(En, Ye - ft)
        ]);
        m.style.minWidth = Oe + "px", m.style.left = Ne + "px";
      } else {
        const oe = Z.right - re.right, ye = window.innerWidth - J.right - oe, Ee = window.innerWidth - G.right - ye, Oe = G.width + Ee, ft = Math.max(Oe, Z.width), Ye = window.innerWidth - En, Ne = _p(ye, [
          En,
          Math.max(En, Ye - ft)
        ]);
        m.style.minWidth = Oe + "px", m.style.right = Ne + "px";
      }
      const ie = _(), se = window.innerHeight - En * 2, de = w.scrollHeight, pe = window.getComputedStyle(x), q = parseInt(pe.borderTopWidth, 10), K = parseInt(pe.paddingTop, 10), X = parseInt(pe.borderBottomWidth, 10), ae = parseInt(pe.paddingBottom, 10), te = q + K + de + ae + X, Se = Math.min(T.offsetHeight * 5, te), Pe = window.getComputedStyle(w), Fe = parseInt(Pe.paddingTop, 10), A = parseInt(Pe.paddingBottom, 10), k = G.top + G.height / 2 - En, ne = se - k, le = T.offsetHeight / 2, xe = T.offsetTop + le, be = q + K + xe, ee = te - be;
      if (be <= k) {
        const oe = ie.length > 0 && T === ie[ie.length - 1].ref.current;
        m.style.bottom = "0px";
        const ye = x.clientHeight - w.offsetTop - w.offsetHeight, Ee = Math.max(
          ne,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (oe ? A : 0) + ye + X
        ), Oe = be + Ee;
        m.style.height = Oe + "px";
      } else {
        const oe = ie.length > 0 && T === ie[0].ref.current;
        m.style.top = "0px";
        const Ee = Math.max(
          k,
          q + w.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (oe ? Fe : 0) + le
        ) + ee;
        m.style.height = Ee + "px", w.scrollTop = be - k + w.offsetTop;
      }
      m.style.margin = `${En}px 0`, m.style.minHeight = Se + "px", m.style.maxHeight = se + "px", u == null || u(), requestAnimationFrame(() => E.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    m,
    x,
    w,
    T,
    B,
    d.dir,
    u
  ]);
  et(() => j(), [j]);
  const [N, L] = h.useState();
  et(() => {
    x && L(window.getComputedStyle(x).zIndex);
  }, [x]);
  const U = h.useCallback(
    (G) => {
      G && R.current === !0 && (j(), H == null || H(), R.current = !1);
    },
    [j, H]
  );
  return /* @__PURE__ */ C.jsx(
    M2,
    {
      scope: a,
      contentWrapper: m,
      shouldExpandOnScrollRef: E,
      onScrollButtonChange: U,
      children: /* @__PURE__ */ C.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: N
          },
          children: /* @__PURE__ */ C.jsx(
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
}, "SelectItemAlignedPosition")), F0 = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Ve(function(l, r) {
  const {
    __scopeSelect: a,
    align: u = "start",
    collisionPadding: f = En,
    ...d
  } = l, p = sg(a);
  return /* @__PURE__ */ C.jsx(
    XM,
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
}, "SelectPopperPosition")), [M2, N2] = Zl(Xl, {}), Y0 = "SelectViewport", z2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, nonce: u, ...f } = l, d = Ac(Y0, a), p = N2(Y0, a), m = ei(r, d.onViewportChange), y = h.useRef(0);
    return /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
      /* @__PURE__ */ C.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ C.jsx(Dc.Slot, { scope: a, children: /* @__PURE__ */ C.jsx(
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
            const v = x.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && S) {
              const E = Math.abs(y.current - v.scrollTop);
              if (E > 0) {
                const R = window.innerHeight - En * 2, w = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), B = Math.max(w, T);
                if (B < R) {
                  const H = B + E, j = Math.min(R, H), N = H - j;
                  S.style.height = j + "px", S.style.bottom === "0px" && (v.scrollTop = N > 0 ? N : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), j2 = "SelectGroup", [EN, wN] = Zl(j2), Rp = "SelectItem", [P2, _C] = Zl(Rp), H2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const {
      __scopeSelect: a,
      value: u,
      disabled: f = !1,
      textValue: d,
      ...p
    } = l, m = vl(Rp, a), y = Ac(Rp, a), x = m.value === u, [v, S] = h.useState(d ?? ""), [_, E] = h.useState(!1), R = Gn(
      (j) => {
        var N;
        return (N = y.itemRefCallback) == null ? void 0 : N.call(y, j, u, f);
      }
    ), w = ei(r, R), T = Zo(), B = h.useRef("touch");
    function H(j) {
      m.hasConsumerStoppedPropagationRef.current = j.isPropagationStopped(), m.onUserSelect(u), m.onOpenChange(!1);
    }
    return Ve(H, "handleSelect"), /* @__PURE__ */ C.jsx(
      P2,
      {
        scope: a,
        value: u,
        disabled: f,
        textId: T,
        isSelected: x,
        onItemTextChange: h.useCallback((j) => {
          S((N) => N || ((j == null ? void 0 : j.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ C.jsx(
          Dc.ItemSlot,
          {
            scope: a,
            value: u,
            disabled: f,
            textValue: v,
            children: /* @__PURE__ */ C.jsx(
              zi.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": x && _,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: w,
                onFocus: Qe(p.onFocus, () => E(!0)),
                onBlur: Qe(p.onBlur, () => E(!1)),
                onClick: Qe(p.onClick, (j) => {
                  f || B.current !== "mouse" && H(j);
                }),
                onPointerUp: Qe(p.onPointerUp, (j) => {
                  f || B.current === "mouse" && H(j);
                }),
                onPointerDown: Qe(p.onPointerDown, (j) => {
                  B.current = j.pointerType;
                }),
                onPointerMove: Qe(p.onPointerMove, (j) => {
                  var N;
                  B.current = j.pointerType, f ? (N = y.onItemLeave) == null || N.call(y) : B.current === "mouse" && j.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Qe(p.onPointerLeave, (j) => {
                  var N;
                  j.currentTarget === document.activeElement && ((N = y.onItemLeave) == null || N.call(y));
                }),
                onKeyDown: Qe(p.onKeyDown, (j) => {
                  var L;
                  f || j.target !== j.currentTarget || ((L = y.searchRef) == null ? void 0 : L.current) !== "" && j.key === " " || (f2.includes(j.key) && H(j), j.key === " " && j.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ku = "SelectItemText", U2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, className: u, style: f, ...d } = l, p = vl(Ku, a), m = Ac(Ku, a), y = _C(Ku, a), x = m2(Ku, a), [v, S] = h.useState(null), _ = Gn(
      (H) => {
        var j;
        return (j = m.itemTextRefCallback) == null ? void 0 : j.call(m, H, y.value, y.disabled);
      }
    ), E = ei(
      r,
      S,
      y.onItemTextChange,
      _
    ), R = v == null ? void 0 : v.textContent, w = h.useMemo(
      () => /* @__PURE__ */ C.jsx("option", { value: y.value, disabled: y.disabled, children: R }, y.value),
      [y.disabled, y.value, R]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: B } = x;
    return et(() => (T(w), () => B(w)), [T, B, w]), /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
      /* @__PURE__ */ C.jsx(zi.span, { id: y.textId, ...d, ref: E }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !aa(p.value) ? yn.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), L2 = "SelectItemIndicator", $2 = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function(l, r) {
    const { __scopeSelect: a, ...u } = l;
    return _C(L2, a).isSelected ? /* @__PURE__ */ C.jsx(zi.span, { "aria-hidden": !0, ...u, ref: r }) : null;
  }, "SelectItemIndicator")
), V2 = "SelectBubbleInput", B2 = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ve(function({ __scopeSelect: l, ...r }, a) {
    const u = vl(V2, l), { value: f, onValueChange: d, required: p, disabled: m, name: y, autoComplete: x, form: v, userSelection: S } = u, { nativeOptions: _, nativeSelectKey: E } = u, R = h.useRef(null), w = ei(a, R), T = f ?? "", B = h.useRef(T), H = h.useRef(S), j = h.useRef(!1), N = Array.from(_).some(
      (L) => (L.props.value ?? "") === ""
    );
    return h.useEffect(() => {
      const L = R.current;
      if (!L) return;
      const U = window.HTMLSelectElement.prototype, Z = Object.getOwnPropertyDescriptor(
        U,
        "value"
      ).set, J = S !== null && S !== H.current;
      H.current = S;
      const re = B.current !== T;
      B.current = T;
      const ie = J && re;
      if (J && !re && S.value !== T && !S.hasConsumerStoppedPropagation && Z) {
        j.current = !0;
        try {
          Z.call(L, S.value), L.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          j.current = !1, Z.call(L, T);
        }
        return;
      }
      const se = ie && !S.hasConsumerStoppedPropagation;
      if (re && Z) {
        const de = new Event("change", { bubbles: se });
        Z.call(L, T), L.dispatchEvent(de);
      }
    }, [T, S]), /* @__PURE__ */ C.jsxs(
      zi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: x,
        disabled: m,
        form: v,
        onChange: (L) => {
          j.current || d(L.target.value);
        },
        ...r,
        style: { ...o2, ...r.style },
        ref: w,
        defaultValue: T,
        children: [
          aa(f) && !N ? /* @__PURE__ */ C.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      E
    );
  }, "SelectBubbleInput")
);
function RC(n) {
  return typeof n == "function";
}
Ve(RC, "isFunction");
function aa(n) {
  return n === "" || n === void 0;
}
Ve(aa, "shouldShowPlaceholder");
function fg(n) {
  const l = Gn(n), r = h.useRef(""), a = h.useRef(0), u = h.useCallback(
    (d) => {
      const p = r.current + d;
      l(p);
      function m(y) {
        r.current = y, window.clearTimeout(a.current), y !== "" && (a.current = window.setTimeout(() => m(""), 1e3));
      }
      Ve(m, "updateSearch"), m(p);
    },
    [l]
  ), f = h.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return h.useEffect(() => () => window.clearTimeout(a.current), []), [r, u, f];
}
Ve(fg, "useTypeaheadSearch");
function dg(n, l, r) {
  const u = l.length > 1 && Array.from(l).every((y) => y === l[0]) ? l[0] : l, f = r ? n.indexOf(r) : -1;
  let d = EC(n, Math.max(f, 0));
  u.length === 1 && (d = d.filter((y) => y !== r));
  const m = d.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return m !== r ? m : void 0;
}
Ve(dg, "findNextItem");
function EC(n, l) {
  return n.map((r, a) => n[(l + a) % n.length]);
}
Ve(EC, "wrapArray");
const pg = "__praxis_empty__";
function I2(n) {
  return null;
}
function kd(n) {
  if (n === void 0) return;
  const l = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return l === "" ? pg : l;
}
function q2(n) {
  return n === pg ? "" : n;
}
function wC(n, l) {
  if (n && n.length > 0)
    return n.map((a) => ({
      value: String(a.value),
      label: a.label,
      disabled: a.disabled
    }));
  const r = [];
  return Wr.Children.forEach(l, (a) => {
    if (Wr.isValidElement(a)) {
      if (a.type === Wr.Fragment) {
        const u = a.props;
        r.push(...wC(void 0, u.children));
        return;
      }
      if (a.type === "option" || a.type === I2) {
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
const Ri = Wr.forwardRef(
  function({ className: l = "", variant: r = "secondary", ...a }, u) {
    return /* @__PURE__ */ C.jsx("button", { ref: u, className: `pm-button pm-button--${r} ${l}`.trim(), ...a });
  }
);
function Rt({ className: n = "", ...l }) {
  return /* @__PURE__ */ C.jsx("input", { className: `pm-input ${n}`.trim(), ...l });
}
function Mc({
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
  children: v,
  "aria-label": S,
  "aria-labelledby": _,
  "aria-describedby": E,
  "aria-invalid": R,
  title: w,
  tabIndex: T,
  autoFocus: B
}) {
  const H = wC(x, v), j = kd(l), N = kd(r);
  function L(U) {
    const G = q2(U);
    u == null || u(G), a && a({
      target: { value: G, name: p ?? "" },
      currentTarget: { value: G, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ C.jsxs(
    v2,
    {
      value: j,
      defaultValue: N,
      onValueChange: L,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ C.jsxs(
          y2,
          {
            id: m,
            className: `pm-input pm-select ${n}`.trim(),
            "aria-label": S,
            "aria-labelledby": _,
            "aria-describedby": E,
            "aria-invalid": R,
            title: w,
            tabIndex: T,
            autoFocus: B,
            children: [
              /* @__PURE__ */ C.jsx(x2, { placeholder: y }),
              /* @__PURE__ */ C.jsx(b2, { className: "pm-select-icon", children: /* @__PURE__ */ C.jsx(UE, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ C.jsx(E2, { children: /* @__PURE__ */ C.jsx(w2, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ C.jsx(z2, { className: "pm-select-viewport", children: H.map((U, G) => {
          const Z = kd(U.value) ?? pg;
          return /* @__PURE__ */ C.jsxs(
            H2,
            {
              value: Z,
              disabled: U.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ C.jsx($2, { className: "pm-select-indicator", children: /* @__PURE__ */ C.jsx(HE, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ C.jsx(U2, { children: U.label })
              ]
            },
            `${Z}-${G}`
          );
        }) }) }) })
      ]
    }
  );
}
function k0({ tone: n, children: l }) {
  return /* @__PURE__ */ C.jsx("span", { className: `pm-badge pm-badge--${n}`, children: l });
}
function G2({ children: n, onClick: l }) {
  return /* @__PURE__ */ C.jsx("button", { type: "button", className: "pm-table-link", onClick: l, children: n });
}
const Nc = kD, F2 = gO, Y2 = yO;
function zc({ title: n, description: l, closeLabel: r, kind: a = "modal", children: u }) {
  return /* @__PURE__ */ C.jsxs(KD, { children: [
    /* @__PURE__ */ C.jsx(ZD, { className: "pm-overlay" }),
    /* @__PURE__ */ C.jsxs(WD, { className: a === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ C.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ C.jsxs("div", { children: [
          /* @__PURE__ */ C.jsx(nA, { children: n }),
          /* @__PURE__ */ C.jsx(iA, { children: l })
        ] }),
        /* @__PURE__ */ C.jsx(oA, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ C.jsx(qE, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ C.jsx("div", { className: "pm-dialog-body", children: u })
    ] })
  ] });
}
function k2({ title: n, description: l, children: r }) {
  return /* @__PURE__ */ C.jsxs(mO, { children: [
    /* @__PURE__ */ C.jsx(vO, { className: "pm-overlay" }),
    /* @__PURE__ */ C.jsxs(hO, { className: "pm-alert", children: [
      /* @__PURE__ */ C.jsx(SO, { children: n }),
      /* @__PURE__ */ C.jsx(xO, { children: l }),
      r
    ] })
  ] });
}
function X2({ host: n, area: l }) {
  const r = h.useMemo(() => KE(n.locale), [n.locale]), [a, u] = h.useState({ items: [] }), [f, d] = h.useState(!0), [p, m] = h.useState(!1), [y, x] = h.useState(0), [v, S] = h.useState(0), [_, E] = h.useState([""]), [R, w] = h.useState(""), [T, B] = h.useState(""), [H, j] = h.useState(), [N, L] = h.useState(!1), [U, G] = h.useState();
  h.useEffect(() => {
    const q = new AbortController();
    return d(!0), m(!1), K2(n, l, _[v] || void 0, q.signal).then((K) => {
      q.signal.aborted || u(K);
    }).catch(() => {
      q.signal.aborted || m(!0);
    }).finally(() => {
      q.signal.aborted || d(!1);
    }), () => q.abort();
  }, [n, l, v, _, y]);
  const Z = h.useMemo(() => {
    const q = R.trim().toLowerCase();
    return a.items.filter((K) => {
      const X = q === "" || aN(K).includes(q), ae = T === "" || Ep(K) === T;
      return X && ae;
    });
  }, [R, a.items, T]), J = a.items.filter((q) => ["revoked", "retired", "disabled"].includes(Ep(q))).length, re = h.useMemo(() => Q2(l, r, j), [l, r]), ie = OE({ data: Z, columns: re, getCoreRowModel: RE() }), se = Z2(l, r);
  function de() {
    L(!1), G(void 0), j(void 0), x((q) => q + 1);
  }
  function pe() {
    a.nextCursor && (E((q) => [...q.slice(0, v + 1), a.nextCursor ?? ""]), S((q) => q + 1));
  }
  return /* @__PURE__ */ C.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ C.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ C.jsxs("div", { className: "pm-title-block", children: [
        /* @__PURE__ */ C.jsx("span", { className: "pm-eyebrow", children: r.text("eyebrow") }),
        /* @__PURE__ */ C.jsx("h1", { children: se.title }),
        /* @__PURE__ */ C.jsx("p", { children: se.description })
      ] }),
      se.action ? /* @__PURE__ */ C.jsxs(Ri, { variant: "primary", onClick: () => L(!0), children: [
        /* @__PURE__ */ C.jsx(VE, { size: 16, "aria-hidden": "true" }),
        se.action
      ] }) : null
    ] }),
    /* @__PURE__ */ C.jsxs("section", { className: "pm-boundary", "aria-label": se.boundaryTitle, children: [
      /* @__PURE__ */ C.jsx("span", { className: "pm-boundary-icon", children: se.icon }),
      /* @__PURE__ */ C.jsxs("div", { children: [
        /* @__PURE__ */ C.jsx("strong", { children: se.boundaryTitle }),
        /* @__PURE__ */ C.jsx("p", { children: se.boundaryDescription })
      ] })
    ] }),
    /* @__PURE__ */ C.jsxs("section", { className: "pm-workspace", children: [
      /* @__PURE__ */ C.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ C.jsx(Xd, { label: r.text("total"), value: a.items.length }),
        /* @__PURE__ */ C.jsx(Xd, { label: r.text("published"), value: a.items.length - J, tone: "success" }),
        /* @__PURE__ */ C.jsx(Xd, { label: r.text("inactive"), value: J, tone: J > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ C.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ C.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ C.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ C.jsx(BE, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ C.jsx(Rt, { value: R, onChange: (q) => w(q.target.value), placeholder: se.searchPlaceholder })
        ] }),
        l !== "catalog" ? /* @__PURE__ */ C.jsx(
          Mc,
          {
            "aria-label": r.text("status"),
            value: T,
            onChange: (q) => B(q.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...lN(l).map((q) => ({ value: q, label: r.text(q) }))
            ]
          }
        ) : null
      ] }),
      /* @__PURE__ */ C.jsx("div", { className: "pm-table-shell", children: /* @__PURE__ */ C.jsxs("table", { children: [
        /* @__PURE__ */ C.jsx("thead", { children: ie.getHeaderGroups().map((q) => /* @__PURE__ */ C.jsx("tr", { children: q.headers.map((K) => /* @__PURE__ */ C.jsx("th", { children: e0(K.column.columnDef.header, K.getContext()) }, K.id)) }, q.id)) }),
        /* @__PURE__ */ C.jsxs("tbody", { children: [
          f ? /* @__PURE__ */ C.jsx(Kd, { columns: re.length, text: r.text("loading") }) : null,
          !f && p ? /* @__PURE__ */ C.jsx(Kd, { columns: re.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => x((q) => q + 1) }) : null,
          !f && !p && ie.getRowModel().rows.length === 0 ? /* @__PURE__ */ C.jsx(Kd, { columns: re.length, text: r.text("empty") }) : null,
          !f && !p ? ie.getRowModel().rows.map((q) => /* @__PURE__ */ C.jsx("tr", { children: q.getVisibleCells().map((K) => /* @__PURE__ */ C.jsx("td", { children: e0(K.column.columnDef.cell, K.getContext()) }, K.id)) }, q.id)) : null
        ] })
      ] }) }),
      /* @__PURE__ */ C.jsxs("footer", { className: "pm-pagination", children: [
        /* @__PURE__ */ C.jsx("span", { children: r.text("page", { page: v + 1 }) }),
        /* @__PURE__ */ C.jsxs("div", { children: [
          /* @__PURE__ */ C.jsxs(Ri, { variant: "ghost", disabled: v === 0 || f, onClick: () => S((q) => q - 1), children: [
            /* @__PURE__ */ C.jsx(NE, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ C.jsxs(Ri, { variant: "ghost", disabled: !a.nextCursor || f, onClick: pe, children: [
            r.text("next"),
            /* @__PURE__ */ C.jsx(zE, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ C.jsx(J2, { item: H, t: r, onOpenChange: (q) => {
      q || j(void 0);
    }, onDanger: G }),
    /* @__PURE__ */ C.jsx(W2, { area: l, open: N, host: n, t: r, onOpenChange: L, onComplete: de }),
    /* @__PURE__ */ C.jsx(iN, { target: U, host: n, t: r, onOpenChange: (q) => {
      q || G(void 0);
    }, onComplete: de })
  ] });
}
async function K2(n, l, r, a) {
  let u;
  switch (l) {
    case "catalog":
      u = await nw(n, r, a);
      break;
    case "connections":
      u = await iw(n, r, a);
      break;
    case "pricing":
      u = await lw(n, r, a);
      break;
    case "routes":
      u = await ow(n, r, a);
      break;
  }
  return { items: u.items.map((f) => ({ kind: l, value: f })), ...u.nextCursor ? { nextCursor: u.nextCursor } : {} };
}
function Z2(n, l) {
  switch (n) {
    case "catalog":
      return {
        title: l.text("catalogTitle"),
        description: l.text("catalogDescription"),
        boundaryTitle: l.text("catalogBoundaryTitle"),
        boundaryDescription: l.text("catalogBoundaryDescription"),
        searchPlaceholder: l.text("searchCatalogPlaceholder"),
        icon: /* @__PURE__ */ C.jsx(jE, { size: 20, "aria-hidden": "true" })
      };
    case "connections":
      return {
        title: l.text("connectionsTitle"),
        description: l.text("connectionsDescription"),
        boundaryTitle: l.text("connectionsBoundaryTitle"),
        boundaryDescription: l.text("connectionsBoundaryDescription"),
        searchPlaceholder: l.text("searchConnectionsPlaceholder"),
        action: l.text("publishConnection"),
        icon: /* @__PURE__ */ C.jsx(PE, { size: 20, "aria-hidden": "true" })
      };
    case "pricing":
      return {
        title: l.text("pricingTitle"),
        description: l.text("pricingDescription"),
        boundaryTitle: l.text("pricingBoundaryTitle"),
        boundaryDescription: l.text("pricingBoundaryDescription"),
        searchPlaceholder: l.text("searchPricingPlaceholder"),
        action: l.text("publishPricing"),
        icon: /* @__PURE__ */ C.jsx(LE, { size: 20, "aria-hidden": "true" })
      };
    case "routes":
      return {
        title: l.text("routesTitle"),
        description: l.text("routesDescription"),
        boundaryTitle: l.text("routesBoundaryTitle"),
        boundaryDescription: l.text("routesBoundaryDescription"),
        searchPlaceholder: l.text("searchRoutesPlaceholder"),
        action: l.text("publishRoute"),
        icon: /* @__PURE__ */ C.jsx($E, { size: 20, "aria-hidden": "true" })
      };
  }
}
function Q2(n, l, r) {
  const a = (u, f) => /* @__PURE__ */ C.jsx(G2, { onClick: () => r(u), children: f });
  return n === "catalog" ? [
    { id: "route", header: l.text("routeKey"), cell: ({ row: u }) => a(u.original, u.original.kind === "catalog" ? u.original.value.routeKey : "") },
    { id: "model", header: l.text("model"), cell: ({ row: u }) => u.original.kind === "catalog" ? /* @__PURE__ */ C.jsx(at, { children: u.original.value.model }) : null },
    { id: "protocol", header: l.text("protocol"), cell: ({ row: u }) => u.original.kind === "catalog" ? wp(u.original.value.protocol) : null },
    { id: "limit", header: l.text("maxOutputTokens"), cell: ({ row: u }) => u.original.kind === "catalog" ? l.number(u.original.value.maxOutputTokens) : null }
  ] : n === "connections" ? [
    { id: "connection", header: l.text("connectionKey"), cell: ({ row: u }) => a(u.original, u.original.kind === "connections" ? u.original.value.connectionKey : "") },
    { id: "provider", header: l.text("provider"), cell: ({ row: u }) => u.original.kind === "connections" ? u.original.value.provider : null },
    { id: "upstream", header: l.text("upstream"), cell: ({ row: u }) => u.original.kind === "connections" ? /* @__PURE__ */ C.jsx(at, { children: fN(u.original.value.upstream) }) : null },
    { id: "auth", header: l.text("authScheme"), cell: ({ row: u }) => u.original.kind === "connections" ? TC(u.original.value.authScheme, l) : null },
    { id: "status", header: l.text("status"), cell: ({ row: u }) => u.original.kind === "connections" ? /* @__PURE__ */ C.jsx(tc, { status: u.original.value.status, t: l }) : null }
  ] : n === "pricing" ? [
    { id: "pricing", header: l.text("pricingRevision"), cell: ({ row: u }) => a(u.original, u.original.kind === "pricing" ? u.original.value.pricingRevision : "") },
    { id: "currency", header: l.text("currency"), cell: ({ row: u }) => u.original.kind === "pricing" ? u.original.value.currency : null },
    { id: "input", header: l.text("inputProviderRate"), cell: ({ row: u }) => u.original.kind === "pricing" ? l.number(u.original.value.inputProviderMicrosPerMillion) : null },
    { id: "output", header: l.text("outputProviderRate"), cell: ({ row: u }) => u.original.kind === "pricing" ? l.number(u.original.value.outputProviderMicrosPerMillion) : null },
    { id: "status", header: l.text("status"), cell: ({ row: u }) => u.original.kind === "pricing" ? /* @__PURE__ */ C.jsx(tc, { status: u.original.value.status, t: l }) : null }
  ] : [
    { id: "route", header: l.text("routeKey"), cell: ({ row: u }) => a(u.original, u.original.kind === "routes" ? u.original.value.routeKey : "") },
    { id: "model", header: l.text("upstreamModel"), cell: ({ row: u }) => u.original.kind === "routes" ? /* @__PURE__ */ C.jsx(at, { children: u.original.value.upstreamModel }) : null },
    { id: "connection", header: l.text("connectionKey"), cell: ({ row: u }) => u.original.kind === "routes" ? u.original.value.connectionKey : null },
    { id: "pricing", header: l.text("pricingRevision"), cell: ({ row: u }) => u.original.kind === "routes" ? u.original.value.pricingRevision : null },
    { id: "status", header: l.text("status"), cell: ({ row: u }) => u.original.kind === "routes" ? /* @__PURE__ */ C.jsx(tc, { status: u.original.value.status, t: l }) : null }
  ];
}
function J2({ item: n, t: l, onOpenChange: r, onDanger: a }) {
  if (!n) return null;
  const u = uN(n, l), f = n.kind === "connections" ? n.value.status === "active" : n.kind === "pricing" || n.kind === "routes" ? n.value.status === "published" : !1;
  return /* @__PURE__ */ C.jsx(Nc, { open: !0, onOpenChange: r, children: /* @__PURE__ */ C.jsxs(zc, { kind: "drawer", title: rN(n), description: l.text("detailsDescription"), closeLabel: l.text("close"), children: [
    /* @__PURE__ */ C.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ C.jsx(tc, { status: Ep(n), t: l }),
      /* @__PURE__ */ C.jsxs("span", { children: [
        l.text("revision"),
        ": ",
        oN(n)
      ] })
    ] }),
    /* @__PURE__ */ C.jsx("dl", { className: "pm-detail-grid", children: u.map(([d, p]) => /* @__PURE__ */ C.jsxs("div", { children: [
      /* @__PURE__ */ C.jsx("dt", { children: d }),
      /* @__PURE__ */ C.jsx("dd", { children: p })
    ] }, d)) }),
    f ? /* @__PURE__ */ C.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ C.jsx(Ri, { variant: "danger", onClick: () => a(n), children: cN(n, l) }) }) : null
  ] }) });
}
function W2({ area: n, open: l, host: r, t: a, onOpenChange: u, onComplete: f }) {
  return n === "catalog" ? null : n === "connections" ? /* @__PURE__ */ C.jsx(eN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f }) : n === "pricing" ? /* @__PURE__ */ C.jsx(tN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f }) : /* @__PURE__ */ C.jsx(nN, { open: l, host: r, t: a, onOpenChange: u, onComplete: f });
}
function eN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
  const f = { connectionKey: "", connectionRevision: "", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, [d, p] = h.useState(f), m = jc();
  h.useEffect(() => {
    n || (p(f), m.reset());
  }, [n]);
  const y = (v, S) => p((_) => ({ ..._, [v]: S }));
  async function x(v) {
    v.preventDefault();
    const S = [d.connectionKey, d.connectionRevision, d.provider, d.credentialSecretId, d.credentialGrantId], _ = d.authScheme !== "custom_header" ? !d.authHeaderName : pS(d.authHeaderName);
    if (!S.every(dn) || !gS(d.upstream) || !_) {
      m.markInvalid();
      return;
    }
    const E = { ...d, ...d.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await m.run(() => rw(l, E), u);
  }
  return /* @__PURE__ */ C.jsx(Nc, { open: n, onOpenChange: (v) => {
    m.loading || a(v);
  }, children: /* @__PURE__ */ C.jsx(zc, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ C.jsxs("form", { className: "pm-form", onSubmit: x, children: [
    /* @__PURE__ */ C.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ C.jsx(ut, { label: r.text("connectionKey"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.connectionKey, onChange: (v) => y("connectionKey", v.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("connectionRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.connectionRevision, onChange: (v) => y("connectionRevision", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("provider"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.provider, onChange: (v) => y("provider", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("upstream"), children: /* @__PURE__ */ C.jsx(Rt, { type: "url", value: d.upstream, onChange: (v) => y("upstream", v.target.value), placeholder: "https://", required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.credentialSecretId, onChange: (v) => y("credentialSecretId", v.target.value), required: !0, autoComplete: "off" }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.credentialGrantId, onChange: (v) => y("credentialGrantId", v.target.value), required: !0, autoComplete: "off" }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("authScheme"), children: /* @__PURE__ */ C.jsx(Mc, { value: d.authScheme, onChange: (v) => y("authScheme", v.target.value), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
      d.authScheme === "custom_header" ? /* @__PURE__ */ C.jsx(ut, { label: r.text("authHeaderName"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.authHeaderName ?? "", onChange: (v) => y("authHeaderName", v.target.value), required: !0 }) }) : null
    ] }),
    /* @__PURE__ */ C.jsxs("p", { className: "pm-security-hint", children: [
      /* @__PURE__ */ C.jsx(IE, { size: 16, "aria-hidden": "true" }),
      r.text("noCredentialHint")
    ] }),
    /* @__PURE__ */ C.jsx(Pc, { mutation: m, t: r }),
    /* @__PURE__ */ C.jsx(gg, { mutation: m, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function tN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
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
  }, [d, p] = h.useState(f), m = jc();
  h.useEffect(() => {
    n || (p(f), m.reset());
  }, [n]);
  const y = (v, S) => p((_) => ({ ..._, [v]: S }));
  async function x(v) {
    v.preventDefault();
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
    if (!oa(d.pricingRevision) || !S.every(OC) || d.outputCreditUnitsPerMillion < 1) {
      m.markInvalid();
      return;
    }
    await m.run(() => uw(l, d), u);
  }
  return /* @__PURE__ */ C.jsx(Nc, { open: n, onOpenChange: (v) => {
    m.loading || a(v);
  }, children: /* @__PURE__ */ C.jsx(zc, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ C.jsxs("form", { className: "pm-form", onSubmit: x, children: [
    /* @__PURE__ */ C.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ C.jsx(ut, { label: r.text("pricingRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.pricingRevision, onChange: (v) => y("pricingRevision", v.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("currency"), children: /* @__PURE__ */ C.jsx(Mc, { value: d.currency, onChange: (v) => y("currency", v.target.value), options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("inputProviderRate"), value: d.inputProviderMicrosPerMillion, onChange: (v) => y("inputProviderMicrosPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("outputProviderRate"), value: d.outputProviderMicrosPerMillion, onChange: (v) => y("outputProviderMicrosPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("cacheReadProviderRate"), value: d.cacheReadProviderMicrosPerMillion, onChange: (v) => y("cacheReadProviderMicrosPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("cacheWriteProviderRate"), value: d.cacheWriteProviderMicrosPerMillion, onChange: (v) => y("cacheWriteProviderMicrosPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("inputCreditRate"), value: d.inputCreditUnitsPerMillion, onChange: (v) => y("inputCreditUnitsPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("outputCreditRate"), value: d.outputCreditUnitsPerMillion, onChange: (v) => y("outputCreditUnitsPerMillion", v), min: 1 }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("cacheReadCreditRate"), value: d.cacheReadCreditUnitsPerMillion, onChange: (v) => y("cacheReadCreditUnitsPerMillion", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("cacheWriteCreditRate"), value: d.cacheWriteCreditUnitsPerMillion, onChange: (v) => y("cacheWriteCreditUnitsPerMillion", v) })
    ] }),
    /* @__PURE__ */ C.jsx(Pc, { mutation: m, t: r }),
    /* @__PURE__ */ C.jsx(gg, { mutation: m, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function nN({ open: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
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
  }, [d, p] = h.useState(f), m = jc();
  h.useEffect(() => {
    n || (p(f), m.reset());
  }, [n]);
  const y = (v, S) => p((_) => ({ ..._, [v]: S }));
  async function x(v) {
    if (v.preventDefault(), !([d.routeKey, d.routeRevision, d.connectionKey, d.connectionRevision].every(dn) && oa(d.pricingRevision) && dN(d.upstreamModel) && d.maxRequestBytes > 0 && d.maxRequestBytes <= 16 * 1024 * 1024 && d.maxOutputTokens > 0 && d.maxRequestsPerMinute > 0 && d.maxRequestsPerMinute <= 1e5 && d.maxConcurrentInvocations > 0 && d.maxConcurrentInvocations <= 1e3 && d.maxInvocationDurationMillis >= 1e3 && d.maxInvocationDurationMillis <= 3e5 && OC(d.expectedRevision))) {
      m.markInvalid();
      return;
    }
    await m.run(() => sw(l, d), u);
  }
  return /* @__PURE__ */ C.jsx(Nc, { open: n, onOpenChange: (v) => {
    m.loading || a(v);
  }, children: /* @__PURE__ */ C.jsx(zc, { title: r.text("routeDialogTitle"), description: r.text("routeDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ C.jsxs("form", { className: "pm-form", onSubmit: x, children: [
    /* @__PURE__ */ C.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ C.jsx(ut, { label: r.text("routeKey"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.routeKey, onChange: (v) => y("routeKey", v.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("routeRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.routeRevision, onChange: (v) => y("routeRevision", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("connectionKey"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.connectionKey, onChange: (v) => y("connectionKey", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("connectionRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.connectionRevision, onChange: (v) => y("connectionRevision", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("pricingRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.pricingRevision, onChange: (v) => y("pricingRevision", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("protocol"), children: /* @__PURE__ */ C.jsx(Mc, { value: d.protocol, onChange: (v) => y("protocol", v.target.value), options: [{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }] }) }),
      /* @__PURE__ */ C.jsx(ut, { label: r.text("upstreamModel"), children: /* @__PURE__ */ C.jsx(Rt, { value: d.upstreamModel, onChange: (v) => y("upstreamModel", v.target.value), required: !0 }) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("expectedRevision"), value: d.expectedRevision, onChange: (v) => y("expectedRevision", v) }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("maxRequestBytes"), value: d.maxRequestBytes, onChange: (v) => y("maxRequestBytes", v), min: 1 }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("maxOutputTokens"), value: d.maxOutputTokens, onChange: (v) => y("maxOutputTokens", v), min: 1 }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("maxRequestsPerMinute"), value: d.maxRequestsPerMinute, onChange: (v) => y("maxRequestsPerMinute", v), min: 1 }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("maxConcurrentInvocations"), value: d.maxConcurrentInvocations, onChange: (v) => y("maxConcurrentInvocations", v), min: 1 }),
      /* @__PURE__ */ C.jsx(Lt, { label: r.text("maxInvocationDuration"), value: d.maxInvocationDurationMillis, onChange: (v) => y("maxInvocationDurationMillis", v), min: 1e3 })
    ] }),
    /* @__PURE__ */ C.jsx(Pc, { mutation: m, t: r }),
    /* @__PURE__ */ C.jsx(gg, { mutation: m, t: r, onCancel: () => a(!1) })
  ] }) }) });
}
function iN({ target: n, host: l, t: r, onOpenChange: a, onComplete: u }) {
  const f = jc(), [d, p] = h.useState("");
  if (h.useEffect(() => {
    n || (p(""), f.reset());
  }, [n]), !n || n.kind === "catalog") return null;
  const m = n, y = sN(m, r);
  async function x(v) {
    if (v.preventDefault(), m.kind === "routes" && !dn(d)) {
      f.markInvalid();
      return;
    }
    const S = m.kind === "connections" ? aw(l, m.value) : m.kind === "pricing" ? cw(l, m.value) : fw(l, m.value, d);
    await f.run(() => S, u);
  }
  return /* @__PURE__ */ C.jsx(F2, { open: !0, onOpenChange: (v) => {
    f.loading || a(v);
  }, children: /* @__PURE__ */ C.jsx(k2, { title: y.title, description: y.description, children: /* @__PURE__ */ C.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: x, children: [
    m.kind === "routes" ? /* @__PURE__ */ C.jsx(ut, { label: r.text("disabledRouteRevision"), children: /* @__PURE__ */ C.jsx(Rt, { value: d, onChange: (v) => p(v.target.value), required: !0, autoFocus: !0 }) }) : null,
    /* @__PURE__ */ C.jsx(Pc, { mutation: f, t: r }),
    /* @__PURE__ */ C.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ C.jsx(Y2, { asChild: !0, children: /* @__PURE__ */ C.jsx(Ri, { type: "button", disabled: f.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ C.jsx(Ri, { variant: "danger", disabled: f.loading, children: f.loading ? r.text("working") : y.confirm })
    ] })
  ] }) }) });
}
function jc() {
  const [n, l] = h.useState({ loading: !1 }), r = h.useRef(!0);
  return h.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...n,
    async run(a, u) {
      l({ loading: !0 });
      try {
        await a(), r.current && (l({ loading: !1 }), u());
      } catch (f) {
        r.current && l({ loading: !1, error: pN(f) });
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
function Pc({ mutation: n, t: l }) {
  return n.invalid ? /* @__PURE__ */ C.jsx("p", { className: "pm-form-error", role: "alert", children: l.text("invalidForm") }) : n.error ? /* @__PURE__ */ C.jsx("p", { className: "pm-form-error", role: "alert", children: gN(n.error, l) }) : null;
}
function gg({ mutation: n, t: l, onCancel: r }) {
  return /* @__PURE__ */ C.jsxs("div", { className: "pm-form-actions", children: [
    /* @__PURE__ */ C.jsx(Ri, { type: "button", onClick: r, disabled: n.loading, children: l.text("cancel") }),
    /* @__PURE__ */ C.jsx(Ri, { variant: "primary", disabled: n.loading, children: n.loading ? l.text("working") : l.text("confirmPublish") })
  ] });
}
function ut({ label: n, children: l }) {
  return /* @__PURE__ */ C.jsxs("label", { className: "pm-field", children: [
    /* @__PURE__ */ C.jsx("span", { children: n }),
    l
  ] });
}
function Lt({ label: n, value: l, onChange: r, min: a = 0 }) {
  return /* @__PURE__ */ C.jsx(ut, { label: n, children: /* @__PURE__ */ C.jsx(Rt, { type: "number", inputMode: "numeric", min: a, step: 1, value: l, onChange: (u) => r(Number(u.target.value)), required: !0 }) });
}
function Xd({ label: n, value: l, tone: r }) {
  return /* @__PURE__ */ C.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ C.jsx("span", { children: n }),
    /* @__PURE__ */ C.jsx("strong", { children: l })
  ] });
}
function Kd({ columns: n, text: l, action: r, onAction: a }) {
  return /* @__PURE__ */ C.jsx("tr", { children: /* @__PURE__ */ C.jsx("td", { colSpan: n, children: /* @__PURE__ */ C.jsxs("div", { className: "pm-state", children: [
    l,
    r && a ? /* @__PURE__ */ C.jsx(Ri, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function at({ children: n }) {
  return /* @__PURE__ */ C.jsx("span", { className: "pm-code", children: n });
}
function tc({ status: n, t: l }) {
  if (n === "catalog") return /* @__PURE__ */ C.jsx(k0, { tone: "neutral", children: l.text("published") });
  const r = n, a = n === "active" || n === "published" ? "success" : n === "retired" || n === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ C.jsx(k0, { tone: a, children: l.text(r) });
}
function lN(n) {
  return n === "connections" ? ["active", "revoked"] : n === "pricing" ? ["published", "retired"] : n === "routes" ? ["published", "disabled"] : [];
}
function Ep(n) {
  return n.kind === "catalog" ? "catalog" : n.value.status;
}
function oN(n) {
  return n.kind === "catalog" ? n.value.routeRevision : String(n.value.revision);
}
function rN(n) {
  return n.kind === "catalog" || n.kind === "routes" ? n.value.routeKey : n.kind === "connections" ? n.value.connectionKey : n.value.pricingRevision;
}
function aN(n) {
  return (n.kind === "catalog" ? [n.value.routeKey, n.value.routeRevision, n.value.model, n.value.protocol] : n.kind === "connections" ? [n.value.connectionKey, n.value.connectionRevision, n.value.provider, n.value.upstream, n.value.status] : n.kind === "pricing" ? [n.value.pricingRevision, n.value.currency, n.value.status] : [n.value.routeKey, n.value.routeRevision, n.value.upstreamModel, n.value.connectionKey, n.value.pricingRevision, n.value.status]).join(" ").toLowerCase();
}
function uN(n, l) {
  return n.kind === "catalog" ? [[l.text("routeKey"), /* @__PURE__ */ C.jsx(at, { children: n.value.routeKey })], [l.text("routeRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.routeRevision })], [l.text("model"), /* @__PURE__ */ C.jsx(at, { children: n.value.model })], [l.text("protocol"), wp(n.value.protocol)], [l.text("maxOutputTokens"), l.number(n.value.maxOutputTokens)]] : n.kind === "connections" ? [[l.text("connectionKey"), /* @__PURE__ */ C.jsx(at, { children: n.value.connectionKey })], [l.text("connectionRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.connectionRevision })], [l.text("provider"), n.value.provider], [l.text("upstream"), /* @__PURE__ */ C.jsx(at, { children: n.value.upstream })], [l.text("credentialSecretId"), /* @__PURE__ */ C.jsx(at, { children: n.value.credentialSecretId })], [l.text("credentialGrantId"), /* @__PURE__ */ C.jsx(at, { children: n.value.credentialGrantId })], [l.text("authScheme"), TC(n.value.authScheme, l)], ...n.value.authHeaderName ? [[l.text("authHeaderName"), /* @__PURE__ */ C.jsx(at, { children: n.value.authHeaderName })]] : []] : n.kind === "pricing" ? [[l.text("pricingRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.pricingRevision })], [l.text("currency"), n.value.currency], [l.text("inputProviderRate"), l.number(n.value.inputProviderMicrosPerMillion)], [l.text("outputProviderRate"), l.number(n.value.outputProviderMicrosPerMillion)], [l.text("cacheReadProviderRate"), l.number(n.value.cacheReadProviderMicrosPerMillion)], [l.text("cacheWriteProviderRate"), l.number(n.value.cacheWriteProviderMicrosPerMillion)], [l.text("inputCreditRate"), l.number(n.value.inputCreditUnitsPerMillion)], [l.text("outputCreditRate"), l.number(n.value.outputCreditUnitsPerMillion)], [l.text("cacheReadCreditRate"), l.number(n.value.cacheReadCreditUnitsPerMillion)], [l.text("cacheWriteCreditRate"), l.number(n.value.cacheWriteCreditUnitsPerMillion)]] : [[l.text("routeKey"), /* @__PURE__ */ C.jsx(at, { children: n.value.routeKey })], [l.text("routeRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.routeRevision })], [l.text("connectionKey"), /* @__PURE__ */ C.jsx(at, { children: n.value.connectionKey })], [l.text("connectionRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.connectionRevision })], [l.text("pricingRevision"), /* @__PURE__ */ C.jsx(at, { children: n.value.pricingRevision })], [l.text("protocol"), wp(n.value.protocol)], [l.text("upstreamModel"), /* @__PURE__ */ C.jsx(at, { children: n.value.upstreamModel })], [l.text("maxRequestBytes"), l.number(n.value.maxRequestBytes)], [l.text("maxOutputTokens"), l.number(n.value.maxOutputTokens)], [l.text("maxRequestsPerMinute"), l.number(n.value.maxRequestsPerMinute)], [l.text("maxConcurrentInvocations"), l.number(n.value.maxConcurrentInvocations)], [l.text("maxInvocationDuration"), l.number(n.value.maxInvocationDurationMillis)]];
}
function cN(n, l) {
  return n.kind === "connections" ? l.text("revoke") : n.kind === "pricing" ? l.text("retire") : l.text("disable");
}
function sN(n, l) {
  return n.kind === "connections" ? { title: l.text("revokeTitle"), description: l.text("revokeDescription"), confirm: l.text("confirmRevoke") } : n.kind === "pricing" ? { title: l.text("retireTitle"), description: l.text("retireDescription"), confirm: l.text("confirmRetire") } : { title: l.text("disableTitle"), description: l.text("disableDescription"), confirm: l.text("confirmDisable") };
}
function wp(n) {
  return n === "openai_responses" ? "OpenAI Responses" : n === "openai_chat" ? "OpenAI Chat" : "Anthropic Messages";
}
function TC(n, l) {
  return n === "bearer" ? l.text("bearer") : n === "x_api_key" ? l.text("xApiKey") : l.text("customHeader");
}
function fN(n) {
  try {
    return new URL(n).host;
  } catch {
    return n;
  }
}
function dN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(n);
}
function OC(n) {
  return Number.isSafeInteger(n) && n >= 0;
}
function pN(n) {
  return n instanceof qn ? n : new qn(503, "request_failed");
}
function gN(n, l) {
  return n.status === 403 ? l.text("forbidden") : n.status === 409 || n.status === 412 ? l.text("conflict") : n.status === 429 ? l.text("rateLimited") : n.code === "invalid_response" ? l.text("responseInvalid") : l.text("mutationFailed");
}
const mN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:#17191c;--pm-muted:#60656f;--pm-line:#e2e5e9;--pm-soft:#f8f9fb;--pm-panel:#fff;--pm-brand:#2457d6;--pm-brand-hover:#1e49b5;--pm-brand-soft:#eaf0ff;--pm-focus:#7ea2ff;--pm-success:#137a50;--pm-success-soft:#137a5014;--pm-warning:#a15c08;--pm-warning-soft:#f59e0b1a;--pm-danger:#b6362e;--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px;font:14px/1.55 Avenir Next,Inter,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,system-ui,sans-serif}.pm-page button,.pm-page input{font:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-eyebrow{color:var(--pm-brand);letter-spacing:.16em;text-transform:uppercase;margin-bottom:6px;font-size:12px;font-weight:700;display:block}.pm-title-block h1{letter-spacing:-.025em;margin:0;font-size:24px;font-weight:600;line-height:1.25}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px}.pm-boundary{background:var(--pm-brand-soft);border:1px solid #2457d62e;border-radius:12px;align-items:center;gap:13px;margin-bottom:16px;padding:13px 16px;display:flex}.pm-boundary-icon{color:var(--pm-brand);background:#fff;border:1px solid #2457d62e;border-radius:10px;flex:0 0 36px;justify-content:center;align-items:center;height:36px;display:flex}.pm-boundary strong{color:var(--pm-brand);font-size:13px;font-weight:600;display:block}.pm-boundary p{color:var(--pm-muted);margin:2px 0 0;font-size:12px}.pm-workspace{background:var(--pm-panel);border:1px solid #17191c1f;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px #17191c0e}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:74px;padding:14px 18px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fbfbfc;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%;min-width:760px}.pm-table-shell th{color:var(--pm-muted);letter-spacing:.035em;text-align:left;text-transform:uppercase;white-space:nowrap;background:#fff;padding:10px 16px;font-size:12px;font-weight:700}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;padding:8px 12px;font-size:12px;display:flex}.pm-pagination>div{gap:4px;display:flex}.pm-button{cursor:pointer;border:1px solid #0000;border-radius:10px;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:13px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 6px 18px #2457d624}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{color:var(--pm-ink);background:#fff;border:1px solid #cbd0d7;border-radius:10px;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;font:14px/1.5 Avenir Next,Inter,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,system-ui,sans-serif;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;position:fixed;top:50%;left:50%;overflow:auto;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;position:fixed;top:0;bottom:0;right:0;overflow:auto;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{color:var(--pm-muted);cursor:pointer;background:0 0;border:0;border-radius:7px;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{padding:20px 22px 22px}.pm-form{gap:17px;display:grid}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding-top:16px;display:flex}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-security-hint{background:var(--pm-brand-soft);color:#3e557f;border-radius:8px;align-items:flex-start;gap:8px;margin:0;padding:10px 12px;font-size:12px;display:flex}.pm-security-hint svg{flex:none;margin-top:1px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{justify-content:flex-end;padding-top:22px;display:flex}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@media(max-width:720px){.pm-page-header{flex-direction:column;align-items:stretch}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100vh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Tp = "praxis-llm-gateway-module-v0.2.0";
let Zd = 0;
function Hc(n, l, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (UR(l), !l.hasCapability(HR[r])) throw new TypeError("Praxis Model capability is missing");
  xN(), Zd += 1;
  const a = jR.createRoot(n);
  a.render(/* @__PURE__ */ C.jsx(X2, { host: l, area: r }));
  let u = !0;
  return {
    unmount() {
      var f;
      u && (u = !1, a.unmount(), Zd -= 1, Zd === 0 && ((f = document.querySelector(`style[data-praxis-module="${Tp}"]`)) == null || f.remove()));
    }
  };
}
function vN(n, l) {
  return Hc(n, l, "catalog");
}
function hN(n, l) {
  return Hc(n, l, "connections");
}
function yN(n, l) {
  return Hc(n, l, "pricing");
}
function SN(n, l) {
  return Hc(n, l, "routes");
}
function xN() {
  if (document.querySelector(`style[data-praxis-module="${Tp}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Tp, n.textContent = mN, document.head.append(n);
}
var X0;
(X0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || X0.register({
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.0",
  exports: {
    mountPraxisModelCatalogModule: vN,
    mountPraxisModelConnectionsModule: hN,
    mountPraxisModelPricingModule: yN,
    mountPraxisModelRoutesModule: SN
  }
});
export {
  vN as mountPraxisModelCatalogModule,
  hN as mountPraxisModelConnectionsModule,
  yN as mountPraxisModelPricingModule,
  SN as mountPraxisModelRoutesModule
};
