/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 694
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactPropTypesSecret = __webpack_require__(925);

function emptyFunction() {}
function emptyFunctionWithReset() {}
emptyFunctionWithReset.resetWarningCache = emptyFunction;

module.exports = function() {
  function shim(props, propName, componentName, location, propFullName, secret) {
    if (secret === ReactPropTypesSecret) {
      // It is still safe when called from React.
      return;
    }
    var err = new Error(
      'Calling PropTypes validators directly is not supported by the `prop-types` package. ' +
      'Use PropTypes.checkPropTypes() to call them. ' +
      'Read more at http://fb.me/use-check-prop-types'
    );
    err.name = 'Invariant Violation';
    throw err;
  };
  shim.isRequired = shim;
  function getShim() {
    return shim;
  };
  // Important!
  // Keep this list in sync with production version in `./factoryWithTypeCheckers.js`.
  var ReactPropTypes = {
    array: shim,
    bigint: shim,
    bool: shim,
    func: shim,
    number: shim,
    object: shim,
    string: shim,
    symbol: shim,

    any: shim,
    arrayOf: getShim,
    element: shim,
    elementType: shim,
    instanceOf: getShim,
    node: shim,
    objectOf: getShim,
    oneOf: getShim,
    oneOfType: getShim,
    shape: getShim,
    exact: getShim,

    checkPropTypes: emptyFunctionWithReset,
    resetWarningCache: emptyFunction
  };

  ReactPropTypes.PropTypes = ReactPropTypes;

  return ReactPropTypes;
};


/***/ },

/***/ 556
(module, __unused_webpack_exports, __webpack_require__) {

/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

if (false) // removed by dead control flow
{ var throwOnDirectAccess, ReactIs; } else {
  // By explicitly using `prop-types` you are opting into new production behavior.
  // http://fb.me/prop-types-in-prod
  module.exports = __webpack_require__(694)();
}


/***/ },

/***/ 925
(module) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactPropTypesSecret = 'SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED';

module.exports = ReactPropTypesSecret;


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/concatenation wrap */
/******/ 	// wrap a concatenated module body as a lazy, memoized accessor; mod is
/******/ 	// set before the body runs so re-entrant calls (require cycles) observe
/******/ 	// the partial exports like Node.js
/******/ 	__webpack_require__.cw = (body) => {
/******/ 		var mod;
/******/ 		return () => {
/******/ 			if (body) {
/******/ 				var fn = body;
/******/ 				body = 0;
/******/ 				mod = { exports: {} };
/******/ 				fn.call(mod.exports, mod, mod.exports);
/******/ 			}
/******/ 			return mod.exports;
/******/ 		};
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";

// MODULE: ./node_modules/immutability-helper/index.js
var immutability_helper_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module, exports) => {

Object.defineProperty(exports, "__esModule", ({ value: true }));
function stringifiable(obj) {
    // Safely stringify Object.create(null)
    /* istanbul ignore next */
    return typeof obj === 'object' && !('toString' in obj) ?
        Object.prototype.toString.call(obj).slice(8, -1) :
        obj;
}
var isProduction = typeof process === 'object' && "production" === 'production';
function invariant(condition, message) {
    if (!condition) {
        /* istanbul ignore next */
        if (isProduction) {
            throw new Error('Invariant failed');
        }
        throw new Error(message());
    }
}
exports.invariant = invariant;
var hasOwnProperty = Object.prototype.hasOwnProperty;
var splice = Array.prototype.splice;
var toString = Object.prototype.toString;
function type(obj) {
    return toString.call(obj).slice(8, -1);
}
var assign = Object.assign || /* istanbul ignore next */ (function (target, source) {
    getAllKeys(source).forEach(function (key) {
        if (hasOwnProperty.call(source, key)) {
            target[key] = source[key];
        }
    });
    return target;
});
var getAllKeys = typeof Object.getOwnPropertySymbols === 'function'
    ? function (obj) { return Object.keys(obj).concat(Object.getOwnPropertySymbols(obj)); }
    /* istanbul ignore next */
    : function (obj) { return Object.keys(obj); };
function copy(object) {
    return Array.isArray(object)
        ? assign(object.constructor(object.length), object)
        : (type(object) === 'Map')
            ? new Map(object)
            : (type(object) === 'Set')
                ? new Set(object)
                : (object && typeof object === 'object')
                    ? assign(Object.create(Object.getPrototypeOf(object)), object)
                    /* istanbul ignore next */
                    : object;
}
var Context = /** @class */ (function () {
    function Context() {
        this.commands = assign({}, defaultCommands);
        this.update = this.update.bind(this);
        // Deprecated: update.extend, update.isEquals and update.newContext
        this.update.extend = this.extend = this.extend.bind(this);
        this.update.isEquals = function (x, y) { return x === y; };
        this.update.newContext = function () { return new Context().update; };
    }
    Object.defineProperty(Context.prototype, "isEquals", {
        get: function () {
            return this.update.isEquals;
        },
        set: function (value) {
            this.update.isEquals = value;
        },
        enumerable: true,
        configurable: true
    });
    Context.prototype.extend = function (directive, fn) {
        this.commands[directive] = fn;
    };
    Context.prototype.update = function (object, $spec) {
        var _this = this;
        var spec = (typeof $spec === 'function') ? { $apply: $spec } : $spec;
        if (!(Array.isArray(object) && Array.isArray(spec))) {
            invariant(!Array.isArray(spec), function () { return "update(): You provided an invalid spec to update(). The spec may " +
                "not contain an array except as the value of $set, $push, $unshift, " +
                "$splice or any custom command allowing an array value."; });
        }
        invariant(typeof spec === 'object' && spec !== null, function () { return "update(): You provided an invalid spec to update(). The spec and " +
            "every included key path must be plain objects containing one of the " +
            ("following commands: " + Object.keys(_this.commands).join(', ') + "."); });
        var nextObject = object;
        getAllKeys(spec).forEach(function (key) {
            if (hasOwnProperty.call(_this.commands, key)) {
                var objectWasNextObject = object === nextObject;
                nextObject = _this.commands[key](spec[key], nextObject, spec, object);
                if (objectWasNextObject && _this.isEquals(nextObject, object)) {
                    nextObject = object;
                }
            }
            else {
                var nextValueForKey = type(object) === 'Map'
                    ? _this.update(object.get(key), spec[key])
                    : _this.update(object[key], spec[key]);
                var nextObjectValue = type(nextObject) === 'Map'
                    ? nextObject.get(key)
                    : nextObject[key];
                if (!_this.isEquals(nextValueForKey, nextObjectValue)
                    || typeof nextValueForKey === 'undefined'
                        && !hasOwnProperty.call(object, key)) {
                    if (nextObject === object) {
                        nextObject = copy(object);
                    }
                    if (type(nextObject) === 'Map') {
                        nextObject.set(key, nextValueForKey);
                    }
                    else {
                        nextObject[key] = nextValueForKey;
                    }
                }
            }
        });
        return nextObject;
    };
    return Context;
}());
exports.Context = Context;
var defaultCommands = {
    $push: function (value, nextObject, spec) {
        invariantPushAndUnshift(nextObject, spec, '$push');
        return value.length ? nextObject.concat(value) : nextObject;
    },
    $unshift: function (value, nextObject, spec) {
        invariantPushAndUnshift(nextObject, spec, '$unshift');
        return value.length ? value.concat(nextObject) : nextObject;
    },
    $splice: function (value, nextObject, spec, originalObject) {
        invariantSplices(nextObject, spec);
        value.forEach(function (args) {
            invariantSplice(args);
            if (nextObject === originalObject && args.length) {
                nextObject = copy(originalObject);
            }
            splice.apply(nextObject, args);
        });
        return nextObject;
    },
    $set: function (value, _nextObject, spec) {
        invariantSet(spec);
        return value;
    },
    $toggle: function (targets, nextObject) {
        invariantSpecArray(targets, '$toggle');
        var nextObjectCopy = targets.length ? copy(nextObject) : nextObject;
        targets.forEach(function (target) {
            nextObjectCopy[target] = !nextObject[target];
        });
        return nextObjectCopy;
    },
    $unset: function (value, nextObject, _spec, originalObject) {
        invariantSpecArray(value, '$unset');
        value.forEach(function (key) {
            if (Object.hasOwnProperty.call(nextObject, key)) {
                if (nextObject === originalObject) {
                    nextObject = copy(originalObject);
                }
                delete nextObject[key];
            }
        });
        return nextObject;
    },
    $add: function (values, nextObject, _spec, originalObject) {
        invariantMapOrSet(nextObject, '$add');
        invariantSpecArray(values, '$add');
        if (type(nextObject) === 'Map') {
            values.forEach(function (_a) {
                var key = _a[0], value = _a[1];
                if (nextObject === originalObject && nextObject.get(key) !== value) {
                    nextObject = copy(originalObject);
                }
                nextObject.set(key, value);
            });
        }
        else {
            values.forEach(function (value) {
                if (nextObject === originalObject && !nextObject.has(value)) {
                    nextObject = copy(originalObject);
                }
                nextObject.add(value);
            });
        }
        return nextObject;
    },
    $remove: function (value, nextObject, _spec, originalObject) {
        invariantMapOrSet(nextObject, '$remove');
        invariantSpecArray(value, '$remove');
        value.forEach(function (key) {
            if (nextObject === originalObject && nextObject.has(key)) {
                nextObject = copy(originalObject);
            }
            nextObject.delete(key);
        });
        return nextObject;
    },
    $merge: function (value, nextObject, _spec, originalObject) {
        invariantMerge(nextObject, value);
        getAllKeys(value).forEach(function (key) {
            if (value[key] !== nextObject[key]) {
                if (nextObject === originalObject) {
                    nextObject = copy(originalObject);
                }
                nextObject[key] = value[key];
            }
        });
        return nextObject;
    },
    $apply: function (value, original) {
        invariantApply(value);
        return value(original);
    },
};
var defaultContext = new Context();
exports.isEquals = defaultContext.update.isEquals;
exports.extend = defaultContext.extend;
exports["default"] = defaultContext.update;
// @ts-ignore
exports["default"]["default"] = module.exports = assign(exports.default, exports);
// invariants
function invariantPushAndUnshift(value, spec, command) {
    invariant(Array.isArray(value), function () { return "update(): expected target of " + stringifiable(command) + " to be an array; got " + stringifiable(value) + "."; });
    invariantSpecArray(spec[command], command);
}
function invariantSpecArray(spec, command) {
    invariant(Array.isArray(spec), function () { return "update(): expected spec of " + stringifiable(command) + " to be an array; got " + stringifiable(spec) + ". " +
        "Did you forget to wrap your parameter in an array?"; });
}
function invariantSplices(value, spec) {
    invariant(Array.isArray(value), function () { return "Expected $splice target to be an array; got " + stringifiable(value); });
    invariantSplice(spec.$splice);
}
function invariantSplice(value) {
    invariant(Array.isArray(value), function () { return "update(): expected spec of $splice to be an array of arrays; got " + stringifiable(value) + ". " +
        "Did you forget to wrap your parameters in an array?"; });
}
function invariantApply(fn) {
    invariant(typeof fn === 'function', function () { return "update(): expected spec of $apply to be a function; got " + stringifiable(fn) + "."; });
}
function invariantSet(spec) {
    invariant(Object.keys(spec).length === 1, function () { return "Cannot have more than one key in an object with $set"; });
}
function invariantMerge(target, specValue) {
    invariant(specValue && typeof specValue === 'object', function () { return "update(): $merge expects a spec of type 'object'; got " + stringifiable(specValue); });
    invariant(target && typeof target === 'object', function () { return "update(): $merge expects a target of type 'object'; got " + stringifiable(target); });
}
function invariantMapOrSet(target, command) {
    var typeOfTarget = type(target);
    invariant(typeOfTarget === 'Map' || typeOfTarget === 'Set', function () { return "update(): " + stringifiable(command) + " expects a target of type Set or Map; got " + stringifiable(typeOfTarget); });
}

});

// MODULE: ./node_modules/react-dom/cjs/react-dom.production.min.js
var react_dom_production_min_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {
var __webpack_unused_export__;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/*
 Modernizr 3.0.0pre (Custom Build) | MIT
*/
var aa=(react_namespaceFn()),ca=(scheduler_namespaceFn());function p(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var da=new Set,ea={};function fa(a,b){ha(a,b);ha(a+"Capture",b)}
function ha(a,b){ea[a]=b;for(a=0;a<b.length;a++)da.add(b[a])}
var ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),ja=Object.prototype.hasOwnProperty,ka=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la=
{},ma={};function oa(a){if(ja.call(ma,a))return!0;if(ja.call(la,a))return!1;if(ka.test(a))return ma[a]=!0;la[a]=!0;return!1}function pa(a,b,c,d){if(null!==c&&0===c.type)return!1;switch(typeof b){case "function":case "symbol":return!0;case "boolean":if(d)return!1;if(null!==c)return!c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return"data-"!==a&&"aria-"!==a;default:return!1}}
function qa(a,b,c,d){if(null===b||"undefined"===typeof b||pa(a,b,c,d))return!0;if(d)return!1;if(null!==c)switch(c.type){case 3:return!b;case 4:return!1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return!1}function v(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g}var z={};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){z[a]=new v(a,0,!1,a,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];z[b]=new v(b,1,!1,a[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(a){z[a]=new v(a,2,!1,a.toLowerCase(),null,!1,!1)});
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){z[a]=new v(a,2,!1,a,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){z[a]=new v(a,3,!1,a.toLowerCase(),null,!1,!1)});
["checked","multiple","muted","selected"].forEach(function(a){z[a]=new v(a,3,!0,a,null,!1,!1)});["capture","download"].forEach(function(a){z[a]=new v(a,4,!1,a,null,!1,!1)});["cols","rows","size","span"].forEach(function(a){z[a]=new v(a,6,!1,a,null,!1,!1)});["rowSpan","start"].forEach(function(a){z[a]=new v(a,5,!1,a.toLowerCase(),null,!1,!1)});var ra=/[\-:]([a-z])/g;function sa(a){return a[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=a.replace(ra,
sa);z[b]=new v(b,1,!1,a,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!1,!1)});
z.xlinkHref=new v("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!0,!0)});
function ta(a,b,c,d){var e=z.hasOwnProperty(b)?z[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])qa(b,c,e,d)&&(c=null),d||null===e?oa(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)))}
var ua=aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,va=Symbol.for("react.element"),wa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),za=Symbol.for("react.strict_mode"),Aa=Symbol.for("react.profiler"),Ba=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Da=Symbol.for("react.forward_ref"),Ea=Symbol.for("react.suspense"),Fa=Symbol.for("react.suspense_list"),Ga=Symbol.for("react.memo"),Ha=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");
var Ia=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Ja=Symbol.iterator;function Ka(a){if(null===a||"object"!==typeof a)return null;a=Ja&&a[Ja]||a["@@iterator"];return"function"===typeof a?a:null}var A=Object.assign,La;function Ma(a){if(void 0===La)try{throw Error();}catch(c){var b=c.stack.trim().match(/\n( *(at )?)/);La=b&&b[1]||""}return"\n"+La+a}var Na=!1;
function Oa(a,b){if(!a||Na)return"";Na=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[])}catch(l){var d=l}Reflect.construct(a,[],b)}else{try{b.call()}catch(l){d=l}a.call(b.prototype)}else{try{throw Error();}catch(l){d=l}a()}}catch(l){if(l&&d&&"string"===typeof l.stack){for(var e=l.stack.split("\n"),
f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{Na=!1,Error.prepareStackTrace=c}return(a=a?a.displayName||a.name:"")?Ma(a):""}
function Pa(a){switch(a.tag){case 5:return Ma(a.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return a=Oa(a.type,!1),a;case 11:return a=Oa(a.type.render,!1),a;case 1:return a=Oa(a.type,!0),a;default:return""}}
function Qa(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case ya:return"Fragment";case wa:return"Portal";case Aa:return"Profiler";case za:return"StrictMode";case Ea:return"Suspense";case Fa:return"SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case Ca:return(a.displayName||"Context")+".Consumer";case Ba:return(a._context.displayName||"Context")+".Provider";case Da:var b=a.render;a=a.displayName;a||(a=b.displayName||
b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case Ga:return b=a.displayName||null,null!==b?b:Qa(a.type)||"Memo";case Ha:b=a._payload;a=a._init;try{return Qa(a(b))}catch(c){}}return null}
function Ra(a){var b=a.type;switch(a.tag){case 24:return"Cache";case 9:return(b.displayName||"Context")+".Consumer";case 10:return(b._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return b;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(b);case 8:return b===za?"StrictMode":"Mode";case 22:return"Offscreen";
case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Sa(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return""}}
function Ta(a){var b=a.type;return(a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===b)}
function Ua(a){var b=Ta(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a)}});Object.defineProperty(a,b,{enumerable:c.enumerable});return{getValue:function(){return d},setValue:function(a){d=""+a},stopTracking:function(){a._valueTracker=
null;delete a[b]}}}}function Va(a){a._valueTracker||(a._valueTracker=Ua(a))}function Wa(a){if(!a)return!1;var b=a._valueTracker;if(!b)return!0;var c=b.getValue();var d="";a&&(d=Ta(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Xa(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}
function Ya(a,b){var c=b.checked;return A({},b,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function Za(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Sa(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value}}function ab(a,b){b=b.checked;null!=b&&ta(a,"checked",b,!1)}
function bb(a,b){ab(a,b);var c=Sa(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=c)a.value=""+c}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?cb(a,b.type,c):b.hasOwnProperty("defaultValue")&&cb(a,b.type,Sa(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked)}
function db(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;c||b===a.value||(a.value=b);a.defaultValue=b}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c)}
function cb(a,b,c){if("number"!==b||Xa(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c)}var eb=Array.isArray;
function fb(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=!0)}else{c=""+Sa(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e])}null!==b&&(b.selected=!0)}}
function gb(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(p(91));return A({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function hb(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(p(92));if(eb(c)){if(1<c.length)throw Error(p(93));c=c[0]}b=c}null==b&&(b="");c=b}a._wrapperState={initialValue:Sa(c)}}
function ib(a,b){var c=Sa(b.value),d=Sa(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d)}function jb(a){var b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b)}function kb(a){switch(a){case "svg":return"http://www.w3.org/2000/svg";case "math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function lb(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?kb(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}
var mb,nb=function(a){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,c,d,e)})}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else{mb=mb||document.createElement("div");mb.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=mb.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild)}});
function ob(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b}
var pb={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,
zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qb=["Webkit","ms","Moz","O"];Object.keys(pb).forEach(function(a){qb.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);pb[b]=pb[a]})});function rb(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||pb.hasOwnProperty(a)&&pb[a]?(""+b).trim():b+"px"}
function sb(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rb(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e}}var tb=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function ub(a,b){if(b){if(tb[a]&&(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(p(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(p(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(p(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(p(62));}}
function vb(a,b){if(-1===a.indexOf("-"))return"string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return!1;default:return!0}}var wb=null;function xb(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}var yb=null,zb=null,Ab=null;
function Bb(a){if(a=Cb(a)){if("function"!==typeof yb)throw Error(p(280));var b=a.stateNode;b&&(b=Db(b),yb(a.stateNode,a.type,b))}}function Eb(a){zb?Ab?Ab.push(a):Ab=[a]:zb=a}function Fb(){if(zb){var a=zb,b=Ab;Ab=zb=null;Bb(a);if(b)for(a=0;a<b.length;a++)Bb(b[a])}}function Gb(a,b){return a(b)}function Hb(){}var Ib=!1;function Jb(a,b,c){if(Ib)return a(b,c);Ib=!0;try{return Gb(a,b,c)}finally{if(Ib=!1,null!==zb||null!==Ab)Hb(),Fb()}}
function Kb(a,b){var c=a.stateNode;if(null===c)return null;var d=Db(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1}if(a)return null;if(c&&"function"!==
typeof c)throw Error(p(231,b,typeof c));return c}var Lb=!1;if(ia)try{var Mb={};Object.defineProperty(Mb,"passive",{get:function(){Lb=!0}});window.addEventListener("test",Mb,Mb);window.removeEventListener("test",Mb,Mb)}catch(a){Lb=!1}function Nb(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l)}catch(m){this.onError(m)}}var Ob=!1,Pb=null,Qb=!1,Rb=null,Sb={onError:function(a){Ob=!0;Pb=a}};function Tb(a,b,c,d,e,f,g,h,k){Ob=!1;Pb=null;Nb.apply(Sb,arguments)}
function Ub(a,b,c,d,e,f,g,h,k){Tb.apply(this,arguments);if(Ob){if(Ob){var l=Pb;Ob=!1;Pb=null}else throw Error(p(198));Qb||(Qb=!0,Rb=l)}}function Vb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else{a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function Wb(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Xb(a){if(Vb(a)!==a)throw Error(p(188));}
function Yb(a){var b=a.alternate;if(!b){b=Vb(a);if(null===b)throw Error(p(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Xb(e),a;if(f===d)return Xb(e),b;f=f.sibling}throw Error(p(188));}if(c.return!==d.return)c=e,d=f;else{for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling}if(!g){for(h=f.child;h;){if(h===
c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling}if(!g)throw Error(p(189));}}if(c.alternate!==d)throw Error(p(190));}if(3!==c.tag)throw Error(p(188));return c.stateNode.current===c?a:b}function Zb(a){a=Yb(a);return null!==a?$b(a):null}function $b(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=$b(a);if(null!==b)return b;a=a.sibling}return null}
var ac=ca.unstable_scheduleCallback,bc=ca.unstable_cancelCallback,cc=ca.unstable_shouldYield,dc=ca.unstable_requestPaint,B=ca.unstable_now,ec=ca.unstable_getCurrentPriorityLevel,fc=ca.unstable_ImmediatePriority,gc=ca.unstable_UserBlockingPriority,hc=ca.unstable_NormalPriority,ic=ca.unstable_LowPriority,jc=ca.unstable_IdlePriority,kc=null,lc=null;function mc(a){if(lc&&"function"===typeof lc.onCommitFiberRoot)try{lc.onCommitFiberRoot(kc,a,void 0,128===(a.current.flags&128))}catch(b){}}
var oc=Math.clz32?Math.clz32:nc,pc=Math.log,qc=Math.LN2;function nc(a){a>>>=0;return 0===a?32:31-(pc(a)/qc|0)|0}var rc=64,sc=4194304;
function tc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;
default:return a}}function uc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=tc(h):(f&=g,0!==f&&(d=tc(f)))}else g=c&~e,0!==g?d=tc(g):0!==f&&(d=tc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-oc(b),e=1<<c,d|=a[c],b&=~e;return d}
function vc(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function wc(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-oc(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=vc(h,b)}else k<=b&&(a.expiredLanes|=h);f&=~h}}function xc(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function yc(){var a=rc;rc<<=1;0===(rc&4194240)&&(rc=64);return a}function zc(a){for(var b=[],c=0;31>c;c++)b.push(a);return b}
function Ac(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-oc(b);a[b]=c}function Bc(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-oc(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f}}
function Cc(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-oc(c),e=1<<d;e&b|a[d]&b&&(a[d]|=b);c&=~e}}var C=0;function Dc(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}var Ec,Fc,Gc,Hc,Ic,Jc=!1,Kc=[],Lc=null,Mc=null,Nc=null,Oc=new Map,Pc=new Map,Qc=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a,b){switch(a){case "focusin":case "focusout":Lc=null;break;case "dragenter":case "dragleave":Mc=null;break;case "mouseover":case "mouseout":Nc=null;break;case "pointerover":case "pointerout":Oc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":Pc.delete(b.pointerId)}}
function Tc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,nativeEvent:f,targetContainers:[e]},null!==b&&(b=Cb(b),null!==b&&Fc(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}
function Uc(a,b,c,d,e){switch(b){case "focusin":return Lc=Tc(Lc,a,b,c,d,e),!0;case "dragenter":return Mc=Tc(Mc,a,b,c,d,e),!0;case "mouseover":return Nc=Tc(Nc,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;Oc.set(f,Tc(Oc.get(f)||null,a,b,c,d,e));return!0;case "gotpointercapture":return f=e.pointerId,Pc.set(f,Tc(Pc.get(f)||null,a,b,c,d,e)),!0}return!1}
function Vc(a){var b=Wc(a.target);if(null!==b){var c=Vb(b);if(null!==c)if(b=c.tag,13===b){if(b=Wb(c),null!==b){a.blockedOn=b;Ic(a.priority,function(){Gc(c)});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null}
function Xc(a){if(null!==a.blockedOn)return!1;for(var b=a.targetContainers;0<b.length;){var c=Yc(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;var d=new c.constructor(c.type,c);wb=d;c.target.dispatchEvent(d);wb=null}else return b=Cb(c),null!==b&&Fc(b),a.blockedOn=c,!1;b.shift()}return!0}function Zc(a,b,c){Xc(a)&&c.delete(b)}function $c(){Jc=!1;null!==Lc&&Xc(Lc)&&(Lc=null);null!==Mc&&Xc(Mc)&&(Mc=null);null!==Nc&&Xc(Nc)&&(Nc=null);Oc.forEach(Zc);Pc.forEach(Zc)}
function ad(a,b){a.blockedOn===b&&(a.blockedOn=null,Jc||(Jc=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,$c)))}
function bd(a){function b(b){return ad(b,a)}if(0<Kc.length){ad(Kc[0],a);for(var c=1;c<Kc.length;c++){var d=Kc[c];d.blockedOn===a&&(d.blockedOn=null)}}null!==Lc&&ad(Lc,a);null!==Mc&&ad(Mc,a);null!==Nc&&ad(Nc,a);Oc.forEach(b);Pc.forEach(b);for(c=0;c<Qc.length;c++)d=Qc[c],d.blockedOn===a&&(d.blockedOn=null);for(;0<Qc.length&&(c=Qc[0],null===c.blockedOn);)Vc(c),null===c.blockedOn&&Qc.shift()}var cd=ua.ReactCurrentBatchConfig,dd=!0;
function ed(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=1,fd(a,b,c,d)}finally{C=e,cd.transition=f}}function gd(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=4,fd(a,b,c,d)}finally{C=e,cd.transition=f}}
function fd(a,b,c,d){if(dd){var e=Yc(a,b,c,d);if(null===e)hd(a,b,d,id,c),Sc(a,d);else if(Uc(e,a,b,c,d))d.stopPropagation();else if(Sc(a,d),b&4&&-1<Rc.indexOf(a)){for(;null!==e;){var f=Cb(e);null!==f&&Ec(f);f=Yc(a,b,c,d);null===f&&hd(a,b,d,id,c);if(f===e)break;e=f}null!==e&&d.stopPropagation()}else hd(a,b,d,null,c)}}var id=null;
function Yc(a,b,c,d){id=null;a=xb(d);a=Wc(a);if(null!==a)if(b=Vb(a),null===b)a=null;else if(c=b.tag,13===c){a=Wb(b);if(null!==a)return a;a=null}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===b.tag?b.stateNode.containerInfo:null;a=null}else b!==a&&(a=null);id=a;return null}
function jd(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;
case "message":switch(ec()){case fc:return 1;case gc:return 4;case hc:case ic:return 16;case jc:return 536870912;default:return 16}default:return 16}}var kd=null,ld=null,md=null;function nd(){if(md)return md;var a,b=ld,c=b.length,d,e="value"in kd?kd.value:kd.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return md=e.slice(a,1<d?1-d:void 0)}
function od(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function pd(){return!0}function qd(){return!1}
function rd(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?pd:qd;this.isPropagationStopped=qd;return this}A(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&
(a.returnValue=!1),this.isDefaultPrevented=pd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=pd)},persist:function(){},isPersistent:pd});return b}
var sd={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=rd(sd),ud=A({},sd,{view:0,detail:0}),vd=rd(ud),wd,xd,yd,Ad=A({},ud,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){if("movementX"in
a)return a.movementX;a!==yd&&(yd&&"mousemove"===a.type?(wd=a.screenX-yd.screenX,xd=a.screenY-yd.screenY):xd=wd=0,yd=a);return wd},movementY:function(a){return"movementY"in a?a.movementY:xd}}),Bd=rd(Ad),Cd=A({},Ad,{dataTransfer:0}),Dd=rd(Cd),Ed=A({},ud,{relatedTarget:0}),Fd=rd(Ed),Gd=A({},sd,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rd(Gd),Id=A({},sd,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Jd=rd(Id),Kd=A({},sd,{data:0}),Ld=rd(Kd),Md={Esc:"Escape",
Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",
119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pd(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Od[a])?!!b[a]:!1}function zd(){return Pd}
var Qd=A({},ud,{key:function(a){if(a.key){var b=Md[a.key]||a.key;if("Unidentified"!==b)return b}return"keypress"===a.type?(a=od(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?Nd[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(a){return"keypress"===a.type?od(a):0},keyCode:function(a){return"keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return"keypress"===
a.type?od(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Rd=rd(Qd),Sd=A({},Ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rd(Sd),Ud=A({},ud,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),Vd=rd(Ud),Wd=A({},sd,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=rd(Wd),Yd=A({},Ad,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},
deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=rd(Yd),$d=[9,13,27,32],ae=ia&&"CompositionEvent"in window,be=null;ia&&"documentMode"in document&&(be=document.documentMode);var ce=ia&&"TextEvent"in window&&!be,de=ia&&(!ae||be&&8<be&&11>=be),ee=String.fromCharCode(32),fe=!1;
function ge(a,b){switch(a){case "keyup":return-1!==$d.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return!0;default:return!1}}function he(a){a=a.detail;return"object"===typeof a&&"data"in a?a.data:null}var ie=!1;function je(a,b){switch(a){case "compositionend":return he(b);case "keypress":if(32!==b.which)return null;fe=!0;return ee;case "textInput":return a=b.data,a===ee&&fe?null:a;default:return null}}
function ke(a,b){if(ie)return"compositionend"===a||!ae&&ge(a,b)?(a=nd(),md=ld=kd=null,ie=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;case "compositionend":return de&&"ko"!==b.locale?null:b.data;default:return null}}
var le={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function me(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return"input"===b?!!le[a.type]:"textarea"===b?!0:!1}function ne(a,b,c,d){Eb(d);b=oe(b,"onChange");0<b.length&&(c=new td("onChange","change",null,c,d),a.push({event:c,listeners:b}))}var pe=null,qe=null;function re(a){se(a,0)}function te(a){var b=ue(a);if(Wa(b))return a}
function ve(a,b){if("change"===a)return b}var we=!1;if(ia){var xe;if(ia){var ye="oninput"in document;if(!ye){var ze=document.createElement("div");ze.setAttribute("oninput","return;");ye="function"===typeof ze.oninput}xe=ye}else xe=!1;we=xe&&(!document.documentMode||9<document.documentMode)}function Ae(){pe&&(pe.detachEvent("onpropertychange",Be),qe=pe=null)}function Be(a){if("value"===a.propertyName&&te(qe)){var b=[];ne(b,qe,a,xb(a));Jb(re,b)}}
function Ce(a,b,c){"focusin"===a?(Ae(),pe=b,qe=c,pe.attachEvent("onpropertychange",Be)):"focusout"===a&&Ae()}function De(a){if("selectionchange"===a||"keyup"===a||"keydown"===a)return te(qe)}function Ee(a,b){if("click"===a)return te(b)}function Fe(a,b){if("input"===a||"change"===a)return te(b)}function Ge(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var He="function"===typeof Object.is?Object.is:Ge;
function Ie(a,b){if(He(a,b))return!0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return!1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(d=0;d<c.length;d++){var e=c[d];if(!ja.call(b,e)||!He(a[e],b[e]))return!1}return!0}function Je(a){for(;a&&a.firstChild;)a=a.firstChild;return a}
function Ke(a,b){var c=Je(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;if(a<=b&&d>=b)return{node:c,offset:b-a};a=d}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode}c=void 0}c=Je(c)}}function Le(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?Le(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}
function Me(){for(var a=window,b=Xa();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href}catch(d){c=!1}if(c)a=b.contentWindow;else break;b=Xa(a.document)}return b}function Ne(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}
function Oe(a){var b=Me(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&Le(c.ownerDocument.documentElement,c)){if(null!==d&&Ne(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=Ke(c,f);var g=Ke(c,
d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),a.addRange(b)))}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}
var Pe=ia&&"documentMode"in document&&11>=document.documentMode,Qe=null,Re=null,Se=null,Te=!1;
function Ue(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Te||null==Qe||Qe!==Xa(d)||(d=Qe,"selectionStart"in d&&Ne(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Se&&Ie(Se,d)||(Se=d,d=oe(Re,"onSelect"),0<d.length&&(b=new td("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Qe)))}
function Ve(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}var We={animationend:Ve("Animation","AnimationEnd"),animationiteration:Ve("Animation","AnimationIteration"),animationstart:Ve("Animation","AnimationStart"),transitionend:Ve("Transition","TransitionEnd")},Xe={},Ye={};
ia&&(Ye=document.createElement("div").style,"AnimationEvent"in window||(delete We.animationend.animation,delete We.animationiteration.animation,delete We.animationstart.animation),"TransitionEvent"in window||delete We.transitionend.transition);function Ze(a){if(Xe[a])return Xe[a];if(!We[a])return a;var b=We[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in Ye)return Xe[a]=b[c];return a}var $e=Ze("animationend"),af=Ze("animationiteration"),bf=Ze("animationstart"),cf=Ze("transitionend"),df=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a,b){df.set(a,b);fa(b,[a])}for(var gf=0;gf<ef.length;gf++){var hf=ef[gf],jf=hf.toLowerCase(),kf=hf[0].toUpperCase()+hf.slice(1);ff(jf,"on"+kf)}ff($e,"onAnimationEnd");ff(af,"onAnimationIteration");ff(bf,"onAnimationStart");ff("dblclick","onDoubleClick");ff("focusin","onFocus");ff("focusout","onBlur");ff(cf,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);
ha("onPointerLeave",["pointerout","pointerover"]);fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fa("onBeforeInput",["compositionend","keypress","textInput","paste"]);fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;Ub(d,b,void 0,a);a.currentTarget=null}
function se(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}}}if(Qb)throw a=Rb,Qb=!1,Rb=null,a;}
function D(a,b){var c=b[of];void 0===c&&(c=b[of]=new Set);var d=a+"__bubble";c.has(d)||(pf(b,a,2,!1),c.add(d))}function qf(a,b,c){var d=0;b&&(d|=4);pf(c,a,d,b)}var rf="_reactListening"+Math.random().toString(36).slice(2);function sf(a){if(!a[rf]){a[rf]=!0;da.forEach(function(b){"selectionchange"!==b&&(mf.has(b)||qf(b,!1,a),qf(b,!0,a))});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[rf]||(b[rf]=!0,qf("selectionchange",!1,b))}}
function pf(a,b,c,d){switch(jd(b)){case 1:var e=ed;break;case 4:e=gd;break;default:e=fd}c=e.bind(null,b,c,a);e=void 0;!Lb||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1)}
function hd(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return}for(;null!==h;){g=Wc(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode}}d=d.return}Jb(function(){var d=f,e=xb(c),g=[];
a:{var h=df.get(a);if(void 0!==h){var k=td,n=a;switch(a){case "keypress":if(0===od(c))break a;case "keydown":case "keyup":k=Rd;break;case "focusin":n="focus";k=Fd;break;case "focusout":n="blur";k=Fd;break;case "beforeblur":case "afterblur":k=Fd;break;case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=Bd;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=
Dd;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Vd;break;case $e:case af:case bf:k=Hd;break;case cf:k=Xd;break;case "scroll":k=vd;break;case "wheel":k=Zd;break;case "copy":case "cut":case "paste":k=Jd;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=Td}var t=0!==(b&4),J=!t&&"scroll"===a,x=t?null!==h?h+"Capture":null:h;t=[];for(var w=d,u;null!==
w;){u=w;var F=u.stateNode;5===u.tag&&null!==F&&(u=F,null!==x&&(F=Kb(w,x),null!=F&&t.push(tf(w,F,u))));if(J)break;w=w.return}0<t.length&&(h=new k(h,n,null,c,e),g.push({event:h,listeners:t}))}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===a;k="mouseout"===a||"pointerout"===a;if(h&&c!==wb&&(n=c.relatedTarget||c.fromElement)&&(Wc(n)||n[uf]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(n=c.relatedTarget||c.toElement,k=d,n=n?Wc(n):null,null!==
n&&(J=Vb(n),n!==J||5!==n.tag&&6!==n.tag))n=null}else k=null,n=d;if(k!==n){t=Bd;F="onMouseLeave";x="onMouseEnter";w="mouse";if("pointerout"===a||"pointerover"===a)t=Td,F="onPointerLeave",x="onPointerEnter",w="pointer";J=null==k?h:ue(k);u=null==n?h:ue(n);h=new t(F,w+"leave",k,c,e);h.target=J;h.relatedTarget=u;F=null;Wc(e)===d&&(t=new t(x,w+"enter",n,c,e),t.target=u,t.relatedTarget=J,F=t);J=F;if(k&&n)b:{t=k;x=n;w=0;for(u=t;u;u=vf(u))w++;u=0;for(F=x;F;F=vf(F))u++;for(;0<w-u;)t=vf(t),w--;for(;0<u-w;)x=
vf(x),u--;for(;w--;){if(t===x||null!==x&&t===x.alternate)break b;t=vf(t);x=vf(x)}t=null}else t=null;null!==k&&wf(g,h,k,t,!1);null!==n&&null!==J&&wf(g,J,n,t,!0)}}}a:{h=d?ue(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===k&&"file"===h.type)var na=ve;else if(me(h))if(we)na=Fe;else{na=De;var xa=Ce}else(k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(na=Ee);if(na&&(na=na(a,d))){ne(g,na,c,e);break a}xa&&xa(a,h,d);"focusout"===a&&(xa=h._wrapperState)&&
xa.controlled&&"number"===h.type&&cb(h,"number",h.value)}xa=d?ue(d):window;switch(a){case "focusin":if(me(xa)||"true"===xa.contentEditable)Qe=xa,Re=d,Se=null;break;case "focusout":Se=Re=Qe=null;break;case "mousedown":Te=!0;break;case "contextmenu":case "mouseup":case "dragend":Te=!1;Ue(g,c,e);break;case "selectionchange":if(Pe)break;case "keydown":case "keyup":Ue(g,c,e)}var $a;if(ae)b:{switch(a){case "compositionstart":var ba="onCompositionStart";break b;case "compositionend":ba="onCompositionEnd";
break b;case "compositionupdate":ba="onCompositionUpdate";break b}ba=void 0}else ie?ge(a,c)&&(ba="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(ba="onCompositionStart");ba&&(de&&"ko"!==c.locale&&(ie||"onCompositionStart"!==ba?"onCompositionEnd"===ba&&ie&&($a=nd()):(kd=e,ld="value"in kd?kd.value:kd.textContent,ie=!0)),xa=oe(d,ba),0<xa.length&&(ba=new Ld(ba,a,null,c,e),g.push({event:ba,listeners:xa}),$a?ba.data=$a:($a=he(c),null!==$a&&(ba.data=$a))));if($a=ce?je(a,c):ke(a,c))d=oe(d,"onBeforeInput"),
0<d.length&&(e=new Ld("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=$a)}se(g,b)})}function tf(a,b,c){return{instance:a,listener:b,currentTarget:c}}function oe(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==f&&(e=f,f=Kb(a,c),null!=f&&d.unshift(tf(a,f,e)),f=Kb(a,b),null!=f&&d.push(tf(a,f,e)));a=a.return}return d}function vf(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}
function wf(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,l=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==l&&(h=l,e?(k=Kb(c,f),null!=k&&g.unshift(tf(c,k,h))):e||(k=Kb(c,f),null!=k&&g.push(tf(c,k,h))));c=c.return}0!==g.length&&a.push({event:b,listeners:g})}var xf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function zf(a){return("string"===typeof a?a:""+a).replace(xf,"\n").replace(yf,"")}function Af(a,b,c){b=zf(b);if(zf(a)!==b&&c)throw Error(p(425));}function Bf(){}
var Cf=null,Df=null;function Ef(a,b){return"textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}
var Ff="function"===typeof setTimeout?setTimeout:void 0,Gf="function"===typeof clearTimeout?clearTimeout:void 0,Hf="function"===typeof Promise?Promise:void 0,Jf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Hf?function(a){return Hf.resolve(null).then(a).catch(If)}:Ff;function If(a){setTimeout(function(){throw a;})}
function Kf(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=e.data,"/$"===c){if(0===d){a.removeChild(e);bd(b);return}d--}else"$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e}while(c);bd(b)}function Lf(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}
function Mf(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--}else"/$"===c&&b++}a=a.previousSibling}return null}var Nf=Math.random().toString(36).slice(2),Of="__reactFiber$"+Nf,Pf="__reactProps$"+Nf,uf="__reactContainer$"+Nf,of="__reactEvents$"+Nf,Qf="__reactListeners$"+Nf,Rf="__reactHandles$"+Nf;
function Wc(a){var b=a[Of];if(b)return b;for(var c=a.parentNode;c;){if(b=c[uf]||c[Of]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=Mf(a);null!==a;){if(c=a[Of])return c;a=Mf(a)}return b}a=c;c=a.parentNode}return null}function Cb(a){a=a[Of]||a[uf];return!a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function ue(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(p(33));}function Db(a){return a[Pf]||null}var Sf=[],Tf=-1;function Uf(a){return{current:a}}
function E(a){0>Tf||(a.current=Sf[Tf],Sf[Tf]=null,Tf--)}function G(a,b){Tf++;Sf[Tf]=a.current;a.current=b}var Vf={},H=Uf(Vf),Wf=Uf(!1),Xf=Vf;function Yf(a,b){var c=a.type.contextTypes;if(!c)return Vf;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}
function Zf(a){a=a.childContextTypes;return null!==a&&void 0!==a}function $f(){E(Wf);E(H)}function ag(a,b,c){if(H.current!==Vf)throw Error(p(168));G(H,b);G(Wf,c)}function bg(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(p(108,Ra(a)||"Unknown",e));return A({},c,d)}
function cg(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||Vf;Xf=H.current;G(H,a);G(Wf,Wf.current);return!0}function dg(a,b,c){var d=a.stateNode;if(!d)throw Error(p(169));c?(a=bg(a,b,Xf),d.__reactInternalMemoizedMergedChildContext=a,E(Wf),E(H),G(H,a)):E(Wf);G(Wf,c)}var eg=null,fg=!1,gg=!1;function hg(a){null===eg?eg=[a]:eg.push(a)}function ig(a){fg=!0;hg(a)}
function jg(){if(!gg&&null!==eg){gg=!0;var a=0,b=C;try{var c=eg;for(C=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}eg=null;fg=!1}catch(e){throw null!==eg&&(eg=eg.slice(a+1)),ac(fc,jg),e;}finally{C=b,gg=!1}}return null}var kg=[],lg=0,mg=null,ng=0,og=[],pg=0,qg=null,rg=1,sg="";function tg(a,b){kg[lg++]=ng;kg[lg++]=mg;mg=a;ng=b}
function ug(a,b,c){og[pg++]=rg;og[pg++]=sg;og[pg++]=qg;qg=a;var d=rg;a=sg;var e=32-oc(d)-1;d&=~(1<<e);c+=1;var f=32-oc(b)+e;if(30<f){var g=e-e%5;f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;rg=1<<32-oc(b)+e|c<<e|d;sg=f+a}else rg=1<<f|c<<e|d,sg=a}function vg(a){null!==a.return&&(tg(a,1),ug(a,1,0))}function wg(a){for(;a===mg;)mg=kg[--lg],kg[lg]=null,ng=kg[--lg],kg[lg]=null;for(;a===qg;)qg=og[--pg],og[pg]=null,sg=og[--pg],og[pg]=null,rg=og[--pg],og[pg]=null}var xg=null,yg=null,I=!1,zg=null;
function Ag(a,b){var c=Bg(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c)}
function Cg(a,b){switch(a.tag){case 5:var c=a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,xg=a,yg=Lf(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,xg=a,yg=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==qg?{id:rg,overflow:sg}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=Bg(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,xg=a,yg=
null,!0):!1;default:return!1}}function Dg(a){return 0!==(a.mode&1)&&0===(a.flags&128)}function Eg(a){if(I){var b=yg;if(b){var c=b;if(!Cg(a,b)){if(Dg(a))throw Error(p(418));b=Lf(c.nextSibling);var d=xg;b&&Cg(a,b)?Ag(d,c):(a.flags=a.flags&-4097|2,I=!1,xg=a)}}else{if(Dg(a))throw Error(p(418));a.flags=a.flags&-4097|2;I=!1;xg=a}}}function Fg(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;xg=a}
function Gg(a){if(a!==xg)return!1;if(!I)return Fg(a),I=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Ef(a.type,a.memoizedProps));if(b&&(b=yg)){if(Dg(a))throw Hg(),Error(p(418));for(;b;)Ag(a,b),b=Lf(b.nextSibling)}Fg(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(p(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){yg=Lf(a.nextSibling);break a}b--}else"$"!==c&&"$!"!==c&&"$?"!==c||b++}a=a.nextSibling}yg=
null}}else yg=xg?Lf(a.stateNode.nextSibling):null;return!0}function Hg(){for(var a=yg;a;)a=Lf(a.nextSibling)}function Ig(){yg=xg=null;I=!1}function Jg(a){null===zg?zg=[a]:zg.push(a)}var Kg=ua.ReactCurrentBatchConfig;
function Lg(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(p(309));var d=c.stateNode}if(!d)throw Error(p(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a};b._stringRef=f;return b}if("string"!==typeof a)throw Error(p(284));if(!c._owner)throw Error(p(290,a));}return a}
function Mg(a,b){a=Object.prototype.toString.call(b);throw Error(p(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ng(a){var b=a._init;return b(a._payload)}
function Og(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c)}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=Pg(a,b);a.index=0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&
null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Qg(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===ya)return m(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ha&&Ng(f)===b.type))return d=e(b,c.props),d.ref=Lg(a,b,c),d.return=a,d;d=Rg(c.type,c.key,c.props,null,a.mode,d);d.ref=Lg(a,b,c);d.return=a;return d}function l(a,b,c,d){if(null===b||4!==b.tag||
b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=Sg(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function m(a,b,c,d,f){if(null===b||7!==b.tag)return b=Tg(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function q(a,b,c){if("string"===typeof b&&""!==b||"number"===typeof b)return b=Qg(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case va:return c=Rg(b.type,b.key,b.props,null,a.mode,c),
c.ref=Lg(a,null,b),c.return=a,c;case wa:return b=Sg(b,a.mode,c),b.return=a,b;case Ha:var d=b._init;return q(a,d(b._payload),c)}if(eb(b)||Ka(b))return b=Tg(b,a.mode,c,null),b.return=a,b;Mg(a,b)}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case va:return c.key===e?k(a,b,c,d):null;case wa:return c.key===e?l(a,b,c,d):null;case Ha:return e=c._init,r(a,
b,e(c._payload),d)}if(eb(c)||Ka(c))return null!==e?null:m(a,b,c,d,null);Mg(a,c)}return null}function y(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case va:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,e);case wa:return a=a.get(null===d.key?c:d.key)||null,l(b,a,d,e);case Ha:var f=d._init;return y(a,b,c,f(d._payload),e)}if(eb(d)||Ka(d))return a=a.get(c)||null,m(b,a,d,e,null);Mg(b,d)}return null}
function n(e,g,h,k){for(var l=null,m=null,u=g,w=g=0,x=null;null!==u&&w<h.length;w++){u.index>w?(x=u,u=null):x=u.sibling;var n=r(e,u,h[w],k);if(null===n){null===u&&(u=x);break}a&&u&&null===n.alternate&&b(e,u);g=f(n,g,w);null===m?l=n:m.sibling=n;m=n;u=x}if(w===h.length)return c(e,u),I&&tg(e,w),l;if(null===u){for(;w<h.length;w++)u=q(e,h[w],k),null!==u&&(g=f(u,g,w),null===m?l=u:m.sibling=u,m=u);I&&tg(e,w);return l}for(u=d(e,u);w<h.length;w++)x=y(u,e,w,h[w],k),null!==x&&(a&&null!==x.alternate&&u.delete(null===
x.key?w:x.key),g=f(x,g,w),null===m?l=x:m.sibling=x,m=x);a&&u.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function t(e,g,h,k){var l=Ka(h);if("function"!==typeof l)throw Error(p(150));h=l.call(h);if(null==h)throw Error(p(151));for(var u=l=null,m=g,w=g=0,x=null,n=h.next();null!==m&&!n.done;w++,n=h.next()){m.index>w?(x=m,m=null):x=m.sibling;var t=r(e,m,n.value,k);if(null===t){null===m&&(m=x);break}a&&m&&null===t.alternate&&b(e,m);g=f(t,g,w);null===u?l=t:u.sibling=t;u=t;m=x}if(n.done)return c(e,
m),I&&tg(e,w),l;if(null===m){for(;!n.done;w++,n=h.next())n=q(e,n.value,k),null!==n&&(g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);I&&tg(e,w);return l}for(m=d(e,m);!n.done;w++,n=h.next())n=y(m,e,w,n.value,k),null!==n&&(a&&null!==n.alternate&&m.delete(null===n.key?w:n.key),g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);a&&m.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function J(a,d,f,h){"object"===typeof f&&null!==f&&f.type===ya&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case va:a:{for(var k=
f.key,l=d;null!==l;){if(l.key===k){k=f.type;if(k===ya){if(7===l.tag){c(a,l.sibling);d=e(l,f.props.children);d.return=a;a=d;break a}}else if(l.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ha&&Ng(k)===l.type){c(a,l.sibling);d=e(l,f.props);d.ref=Lg(a,l,f);d.return=a;a=d;break a}c(a,l);break}else b(a,l);l=l.sibling}f.type===ya?(d=Tg(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=Rg(f.type,f.key,f.props,null,a.mode,h),h.ref=Lg(a,d,f),h.return=a,a=h)}return g(a);case wa:a:{for(l=f.key;null!==
d;){if(d.key===l)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else{c(a,d);break}else b(a,d);d=d.sibling}d=Sg(f,a.mode,h);d.return=a;a=d}return g(a);case Ha:return l=f._init,J(a,d,l(f._payload),h)}if(eb(f))return n(a,d,f,h);if(Ka(f))return t(a,d,f,h);Mg(a,f)}return"string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):
(c(a,d),d=Qg(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return J}var Ug=Og(!0),Vg=Og(!1),Wg=Uf(null),Xg=null,Yg=null,Zg=null;function $g(){Zg=Yg=Xg=null}function ah(a){var b=Wg.current;E(Wg);a._currentValue=b}function bh(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return}}
function ch(a,b){Xg=a;Zg=Yg=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(dh=!0),a.firstContext=null)}function eh(a){var b=a._currentValue;if(Zg!==a)if(a={context:a,memoizedValue:b,next:null},null===Yg){if(null===Xg)throw Error(p(308));Yg=a;Xg.dependencies={lanes:0,firstContext:a}}else Yg=Yg.next=a;return b}var fh=null;function gh(a){null===fh?fh=[a]:fh.push(a)}
function hh(a,b,c,d){var e=b.interleaved;null===e?(c.next=c,gh(b)):(c.next=e.next,e.next=c);b.interleaved=c;return ih(a,d)}function ih(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}var jh=!1;function kh(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}
function lh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function mh(a,b){return{eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}
function nh(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(K&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return ih(a,c)}e=d.interleaved;null===e?(b.next=b,gh(d)):(b.next=e.next,e.next=b);d.interleaved=b;return ih(a,c)}function oh(a,b,c){b=b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
function ph(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next}while(null!==c);null===f?e=f=b:f=f.next=b}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=
b;c.lastBaseUpdate=b}
function qh(a,b,c,d){var e=a.updateQueue;jh=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,l=k.next;k.next=null;null===g?f=l:g.next=l;g=k;var m=a.alternate;null!==m&&(m=m.updateQueue,h=m.lastBaseUpdate,h!==g&&(null===h?m.firstBaseUpdate=l:h.next=l,m.lastBaseUpdate=k))}if(null!==f){var q=e.baseState;g=0;m=l=k=null;h=f;do{var r=h.lane,y=h.eventTime;if((d&r)===r){null!==m&&(m=m.next={eventTime:y,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,
next:null});a:{var n=a,t=h;r=b;y=c;switch(t.tag){case 1:n=t.payload;if("function"===typeof n){q=n.call(y,q,r);break a}q=n;break a;case 3:n.flags=n.flags&-65537|128;case 0:n=t.payload;r="function"===typeof n?n.call(y,q,r):n;if(null===r||void 0===r)break a;q=A({},q,r);break a;case 2:jh=!0}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=[h]:r.push(h))}else y={eventTime:y,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===m?(l=m=y,k=q):m=m.next=y,g|=r;
h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null}while(1);null===m&&(k=q);e.baseState=k;e.firstBaseUpdate=l;e.lastBaseUpdate=m;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);rh|=g;a.lanes=g;a.memoizedState=q}}
function sh(a,b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(p(191,e));e.call(d)}}}var th={},uh=Uf(th),vh=Uf(th),wh=Uf(th);function xh(a){if(a===th)throw Error(p(174));return a}
function yh(a,b){G(wh,b);G(vh,a);G(uh,th);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:lb(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=lb(b,a)}E(uh);G(uh,b)}function zh(){E(uh);E(vh);E(wh)}function Ah(a){xh(wh.current);var b=xh(uh.current);var c=lb(b,a.type);b!==c&&(G(vh,a),G(uh,c))}function Bh(a){vh.current===a&&(E(uh),E(vh))}var L=Uf(0);
function Ch(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return}b.sibling.return=b.return;b=b.sibling}return null}var Dh=[];
function Eh(){for(var a=0;a<Dh.length;a++)Dh[a]._workInProgressVersionPrimary=null;Dh.length=0}var Fh=ua.ReactCurrentDispatcher,Gh=ua.ReactCurrentBatchConfig,Hh=0,M=null,N=null,O=null,Ih=!1,Jh=!1,Kh=0,Lh=0;function P(){throw Error(p(321));}function Mh(a,b){if(null===b)return!1;for(var c=0;c<b.length&&c<a.length;c++)if(!He(a[c],b[c]))return!1;return!0}
function Nh(a,b,c,d,e,f){Hh=f;M=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;Fh.current=null===a||null===a.memoizedState?Oh:Ph;a=c(d,e);if(Jh){f=0;do{Jh=!1;Kh=0;if(25<=f)throw Error(p(301));f+=1;O=N=null;b.updateQueue=null;Fh.current=Qh;a=c(d,e)}while(Jh)}Fh.current=Rh;b=null!==N&&null!==N.next;Hh=0;O=N=M=null;Ih=!1;if(b)throw Error(p(300));return a}function Sh(){var a=0!==Kh;Kh=0;return a}
function Th(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===O?M.memoizedState=O=a:O=O.next=a;return O}function Uh(){if(null===N){var a=M.alternate;a=null!==a?a.memoizedState:null}else a=N.next;var b=null===O?M.memoizedState:O.next;if(null!==b)O=b,N=a;else{if(null===a)throw Error(p(310));N=a;a={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null};null===O?M.memoizedState=O=a:O=O.next=a}return O}
function Vh(a,b){return"function"===typeof b?b(a):b}
function Wh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=N,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g}d.baseQueue=e=f;c.pending=null}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,l=f;do{var m=l.lane;if((Hh&m)===m)null!==k&&(k=k.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d=l.hasEagerState?l.eagerState:a(d,l.action);else{var q={lane:m,action:l.action,hasEagerState:l.hasEagerState,
eagerState:l.eagerState,next:null};null===k?(h=k=q,g=d):k=k.next=q;M.lanes|=m;rh|=m}l=l.next}while(null!==l&&l!==f);null===k?g=d:k.next=h;He(d,b.memoizedState)||(dh=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d}a=c.interleaved;if(null!==a){e=a;do f=e.lane,M.lanes|=f,rh|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return[b.memoizedState,c.dispatch]}
function Xh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);He(f,b.memoizedState)||(dh=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f}return[f,d]}function Yh(){}
function Zh(a,b){var c=M,d=Uh(),e=b(),f=!He(d.memoizedState,e);f&&(d.memoizedState=e,dh=!0);d=d.queue;$h(ai.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==O&&O.memoizedState.tag&1){c.flags|=2048;bi(9,ci.bind(null,c,d,e,b),void 0,null);if(null===Q)throw Error(p(349));0!==(Hh&30)||di(c,b,e)}return e}function di(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a))}
function ci(a,b,c,d){b.value=c;b.getSnapshot=d;ei(b)&&fi(a)}function ai(a,b,c){return c(function(){ei(b)&&fi(a)})}function ei(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!He(a,c)}catch(d){return!0}}function fi(a){var b=ih(a,1);null!==b&&gi(b,a,1,-1)}
function hi(a){var b=Th();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vh,lastRenderedState:a};b.queue=a;a=a.dispatch=ii.bind(null,M,a);return[b.memoizedState,a]}
function bi(a,b,c,d){a={tag:a,create:b,destroy:c,deps:d,next:null};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function ji(){return Uh().memoizedState}function ki(a,b,c,d){var e=Th();M.flags|=a;e.memoizedState=bi(1|b,c,void 0,void 0===d?null:d)}
function li(a,b,c,d){var e=Uh();d=void 0===d?null:d;var f=void 0;if(null!==N){var g=N.memoizedState;f=g.destroy;if(null!==d&&Mh(d,g.deps)){e.memoizedState=bi(b,c,f,d);return}}M.flags|=a;e.memoizedState=bi(1|b,c,f,d)}function mi(a,b){return ki(8390656,8,a,b)}function $h(a,b){return li(2048,8,a,b)}function ni(a,b){return li(4,2,a,b)}function oi(a,b){return li(4,4,a,b)}
function pi(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null)};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null}}function qi(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return li(4,4,pi.bind(null,b,a),c)}function ri(){}function si(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];c.memoizedState=[a,b];return a}
function ti(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function ui(a,b,c){if(0===(Hh&21))return a.baseState&&(a.baseState=!1,dh=!0),a.memoizedState=c;He(c,b)||(c=yc(),M.lanes|=c,rh|=c,a.baseState=!0);return b}function vi(a,b){var c=C;C=0!==c&&4>c?c:4;a(!0);var d=Gh.transition;Gh.transition={};try{a(!1),b()}finally{C=c,Gh.transition=d}}function wi(){return Uh().memoizedState}
function xi(a,b,c){var d=yi(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,c);else if(c=hh(a,b,c,d),null!==c){var e=R();gi(c,a,d,e);Bi(c,b,d)}}
function ii(a,b,c){var d=yi(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,e);else{var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(He(h,g)){var k=b.interleaved;null===k?(e.next=e,gh(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(l){}finally{}c=hh(a,b,e,d);null!==c&&(e=R(),gi(c,a,d,e),Bi(c,b,d))}}
function zi(a){var b=a.alternate;return a===M||null!==b&&b===M}function Ai(a,b){Jh=Ih=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b}function Bi(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
var Rh={readContext:eh,useCallback:P,useContext:P,useEffect:P,useImperativeHandle:P,useInsertionEffect:P,useLayoutEffect:P,useMemo:P,useReducer:P,useRef:P,useState:P,useDebugValue:P,useDeferredValue:P,useTransition:P,useMutableSource:P,useSyncExternalStore:P,useId:P,unstable_isNewReconciler:!1},Oh={readContext:eh,useCallback:function(a,b){Th().memoizedState=[a,void 0===b?null:b];return a},useContext:eh,useEffect:mi,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ki(4194308,
4,pi.bind(null,b,a),c)},useLayoutEffect:function(a,b){return ki(4194308,4,a,b)},useInsertionEffect:function(a,b){return ki(4,2,a,b)},useMemo:function(a,b){var c=Th();b=void 0===b?null:b;a=a();c.memoizedState=[a,b];return a},useReducer:function(a,b,c){var d=Th();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=xi.bind(null,M,a);return[d.memoizedState,a]},useRef:function(a){var b=
Th();a={current:a};return b.memoizedState=a},useState:hi,useDebugValue:ri,useDeferredValue:function(a){return Th().memoizedState=a},useTransition:function(){var a=hi(!1),b=a[0];a=vi.bind(null,a[1]);Th().memoizedState=a;return[b,a]},useMutableSource:function(){},useSyncExternalStore:function(a,b,c){var d=M,e=Th();if(I){if(void 0===c)throw Error(p(407));c=c()}else{c=b();if(null===Q)throw Error(p(349));0!==(Hh&30)||di(d,b,c)}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;mi(ai.bind(null,d,
f,a),[a]);d.flags|=2048;bi(9,ci.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Th(),b=Q.identifierPrefix;if(I){var c=sg;var d=rg;c=(d&~(1<<32-oc(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Kh++;0<c&&(b+="H"+c.toString(32));b+=":"}else c=Lh++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},Ph={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Wh,useRef:ji,useState:function(){return Wh(Vh)},
useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return ui(b,N.memoizedState,a)},useTransition:function(){var a=Wh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1},Qh={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Xh,useRef:ji,useState:function(){return Xh(Vh)},useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return null===
N?b.memoizedState=a:ui(b,N.memoizedState,a)},useTransition:function(){var a=Xh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1};function Ci(a,b){if(a&&a.defaultProps){b=A({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}function Di(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:A({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c)}
var Ei={isMounted:function(a){return(a=a._reactInternals)?Vb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueForceUpdate:function(a,b){a=a._reactInternals;var c=R(),d=
yi(a),e=mh(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=nh(a,e,d);null!==b&&(gi(b,a,d,c),oh(b,a,d))}};function Fi(a,b,c,d,e,f,g){a=a.stateNode;return"function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!Ie(c,d)||!Ie(e,f):!0}
function Gi(a,b,c){var d=!1,e=Vf;var f=b.contextType;"object"===typeof f&&null!==f?f=eh(f):(e=Zf(b)?Xf:H.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Yf(a,e):Vf);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Ei;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}
function Hi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Ei.enqueueReplaceState(b,b.state,null)}
function Ii(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};kh(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=eh(f):(f=Zf(b)?Xf:H.current,e.context=Yf(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(Di(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,
"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Ei.enqueueReplaceState(e,e.state,null),qh(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308)}function Ji(a,b){try{var c="",d=b;do c+=Pa(d),d=d.return;while(d);var e=c}catch(f){e="\nError generating stack: "+f.message+"\n"+f.stack}return{value:a,source:b,stack:e,digest:null}}
function Ki(a,b,c){return{value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function Li(a,b){try{console.error(b.value)}catch(c){setTimeout(function(){throw c;})}}var Mi="function"===typeof WeakMap?WeakMap:Map;function Ni(a,b,c){c=mh(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Oi||(Oi=!0,Pi=d);Li(a,b)};return c}
function Qi(a,b,c){c=mh(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};c.callback=function(){Li(a,b)}}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){Li(a,b);"function"!==typeof d&&(null===Ri?Ri=new Set([this]):Ri.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""})});return c}
function Si(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new Mi;var e=new Set;d.set(b,e)}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=Ti.bind(null,a,b,c),b.then(a,a))}function Ui(a){do{var b;if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return}while(null!==a);return null}
function Vi(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=mh(-1,1),b.tag=2,nh(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}var Wi=ua.ReactCurrentOwner,dh=!1;function Xi(a,b,c,d){b.child=null===a?Vg(b,null,c,d):Ug(b,a.child,c,d)}
function Yi(a,b,c,d,e){c=c.render;var f=b.ref;ch(b,e);d=Nh(a,b,c,d,f,e);c=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&c&&vg(b);b.flags|=1;Xi(a,b,d,e);return b.child}
function $i(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!aj(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,bj(a,b,f,d,e);a=Rg(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:Ie;if(c(g,d)&&a.ref===b.ref)return Zi(a,b,e)}b.flags|=1;a=Pg(f,d);a.ref=b.ref;a.return=b;return b.child=a}
function bj(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(Ie(f,d)&&a.ref===b.ref)if(dh=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(dh=!0);else return b.lanes=a.lanes,Zi(a,b,e)}return cj(a,b,c,d,e)}
function dj(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(ej,fj),fj|=c;else{if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,G(ej,fj),fj|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;G(ej,fj);fj|=d}else null!==
f?(d=f.baseLanes|c,b.memoizedState=null):d=c,G(ej,fj),fj|=d;Xi(a,b,e,c);return b.child}function gj(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152}function cj(a,b,c,d,e){var f=Zf(c)?Xf:H.current;f=Yf(b,f);ch(b,e);c=Nh(a,b,c,d,f,e);d=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&d&&vg(b);b.flags|=1;Xi(a,b,c,e);return b.child}
function hj(a,b,c,d,e){if(Zf(c)){var f=!0;cg(b)}else f=!1;ch(b,e);if(null===b.stateNode)ij(a,b),Gi(b,c,d),Ii(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,l=c.contextType;"object"===typeof l&&null!==l?l=eh(l):(l=Zf(c)?Xf:H.current,l=Yf(b,l));var m=c.getDerivedStateFromProps,q="function"===typeof m||"function"===typeof g.getSnapshotBeforeUpdate;q||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||
(h!==d||k!==l)&&Hi(b,g,d,l);jh=!1;var r=b.memoizedState;g.state=r;qh(b,d,g,e);k=b.memoizedState;h!==d||r!==k||Wf.current||jh?("function"===typeof m&&(Di(b,c,m,d),k=b.memoizedState),(h=jh||Fi(b,c,h,d,r,k,l))?(q||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):
("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=l,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1)}else{g=b.stateNode;lh(a,b);h=b.memoizedProps;l=b.type===b.elementType?h:Ci(b.type,h);g.props=l;q=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=eh(k):(k=Zf(c)?Xf:H.current,k=Yf(b,k));var y=c.getDerivedStateFromProps;(m="function"===typeof y||"function"===typeof g.getSnapshotBeforeUpdate)||
"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==q||r!==k)&&Hi(b,g,d,k);jh=!1;r=b.memoizedState;g.state=r;qh(b,d,g,e);var n=b.memoizedState;h!==q||r!==n||Wf.current||jh?("function"===typeof y&&(Di(b,c,y,d),n=b.memoizedState),(l=jh||Fi(b,c,l,d,r,n,k)||!1)?(m||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,n,k),"function"===typeof g.UNSAFE_componentWillUpdate&&
g.UNSAFE_componentWillUpdate(d,n,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=n),g.props=d,g.state=n,g.context=k,d=l):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===
a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1)}return jj(a,b,c,d,f,e)}
function jj(a,b,c,d,e,f){gj(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&dg(b,c,!1),Zi(a,b,f);d=b.stateNode;Wi.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Ug(b,a.child,null,f),b.child=Ug(b,null,h,f)):Xi(a,b,h,f);b.memoizedState=d.state;e&&dg(b,c,!0);return b.child}function kj(a){var b=a.stateNode;b.pendingContext?ag(a,b.pendingContext,b.pendingContext!==b.context):b.context&&ag(a,b.context,!1);yh(a,b.containerInfo)}
function lj(a,b,c,d,e){Ig();Jg(e);b.flags|=256;Xi(a,b,c,d);return b.child}var mj={dehydrated:null,treeContext:null,retryLane:0};function nj(a){return{baseLanes:a,cachePool:null,transitions:null}}
function oj(a,b,c){var d=b.pendingProps,e=L.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;G(L,e&1);if(null===a){Eg(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==f?(f.childLanes=0,f.pendingProps=
g):f=pj(g,d,0,null),a=Tg(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=nj(c),b.memoizedState=mj,a):qj(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return rj(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=Pg(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=Pg(h,f):(f=Tg(f,g,c,null),f.flags|=2);f.return=
b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?nj(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=mj;return d}f=a.child;a=f.sibling;d=Pg(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function qj(a,b){b=pj({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function sj(a,b,c,d){null!==d&&Jg(d);Ug(b,a.child,null,c);a=qj(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}
function rj(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=Ki(Error(p(422))),sj(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=pj({mode:"visible",children:d.children},e,0,null);f=Tg(f,e,g,null);f.flags|=2;d.return=b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Ug(b,a.child,null,g);b.child.memoizedState=nj(g);b.memoizedState=mj;return f}if(0===(b.mode&1))return sj(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;
if(d)var h=d.dgst;d=h;f=Error(p(419));d=Ki(f,d,void 0);return sj(a,b,g,d)}h=0!==(g&a.childLanes);if(dh||h){d=Q;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=32;break;case 536870912:e=268435456;break;default:e=0}e=0!==(e&(d.suspendedLanes|g))?0:e;
0!==e&&e!==f.retryLane&&(f.retryLane=e,ih(a,e),gi(d,a,e,-1))}tj();d=Ki(Error(p(421)));return sj(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=uj.bind(null,a),e._reactRetry=b,null;a=f.treeContext;yg=Lf(e.nextSibling);xg=b;I=!0;zg=null;null!==a&&(og[pg++]=rg,og[pg++]=sg,og[pg++]=qg,rg=a.id,sg=a.overflow,qg=b);b=qj(b,d.children);b.flags|=4096;return b}function vj(a,b,c){a.lanes|=b;var d=a.alternate;null!==d&&(d.lanes|=b);bh(a.return,b,c)}
function wj(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e)}
function xj(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;Xi(a,b,d.children,c);d=L.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else{if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&vj(a,c,b);else if(19===a.tag)vj(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return}a.sibling.return=a.return;a=a.sibling}d&=1}G(L,d);if(0===(b.mode&1))b.memoizedState=
null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===Ch(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);wj(b,!1,e,c,f);break;case "backwards":c=null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===Ch(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a}wj(b,!0,c,null,f);break;case "together":wj(b,!1,null,null,void 0);break;default:b.memoizedState=null}return b.child}
function ij(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2)}function Zi(a,b,c){null!==a&&(b.dependencies=a.dependencies);rh|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(p(153));if(null!==b.child){a=b.child;c=Pg(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=Pg(a,a.pendingProps),c.return=b;c.sibling=null}return b.child}
function yj(a,b,c){switch(b.tag){case 3:kj(b);Ig();break;case 5:Ah(b);break;case 1:Zf(b.type)&&cg(b);break;case 4:yh(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;G(Wg,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return G(L,L.current&1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return oj(a,b,c);G(L,L.current&1);a=Zi(a,b,c);return null!==a?a.sibling:null}G(L,L.current&1);break;case 19:d=0!==(c&
b.childLanes);if(0!==(a.flags&128)){if(d)return xj(a,b,c);b.flags|=128}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);G(L,L.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,dj(a,b,c)}return Zi(a,b,c)}var zj,Aj,Bj,Cj;
zj=function(a,b){for(var c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return}c.sibling.return=c.return;c=c.sibling}};Aj=function(){};
Bj=function(a,b,c,d){var e=a.memoizedProps;if(e!==d){a=b.stateNode;xh(uh.current);var f=null;switch(c){case "input":e=Ya(a,e);d=Ya(a,d);f=[];break;case "select":e=A({},e,{value:void 0});d=A({},d,{value:void 0});f=[];break;case "textarea":e=gb(a,e);d=gb(a,d);f=[];break;default:"function"!==typeof e.onClick&&"function"===typeof d.onClick&&(a.onclick=Bf)}ub(c,d);var g;c=null;for(l in e)if(!d.hasOwnProperty(l)&&e.hasOwnProperty(l)&&null!=e[l])if("style"===l){var h=e[l];for(g in h)h.hasOwnProperty(g)&&
(c||(c={}),c[g]="")}else"dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&(ea.hasOwnProperty(l)?f||(f=[]):(f=f||[]).push(l,null));for(l in d){var k=d[l];h=null!=e?e[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||(c={}),c[g]=k[g])}else c||(f||(f=[]),f.push(l,
c)),c=k;else"dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(f=f||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(f=f||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&(ea.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&D("scroll",a),f||h===k||(f=[])):(f=f||[]).push(l,k))}c&&(f=f||[]).push("style",c);var l=f;if(b.updateQueue=l)b.flags|=4}};Cj=function(a,b,c,d){c!==d&&(b.flags|=4)};
function Dj(a,b){if(!I)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null}}
function S(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}
function Ej(a,b,c){var d=b.pendingProps;wg(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return S(b),null;case 1:return Zf(b.type)&&$f(),S(b),null;case 3:d=b.stateNode;zh();E(Wf);E(H);Eh();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)Gg(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&256)||(b.flags|=1024,null!==zg&&(Fj(zg),zg=null));Aj(a,b);S(b);return null;case 5:Bh(b);var e=xh(wh.current);
c=b.type;if(null!==a&&null!=b.stateNode)Bj(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else{if(!d){if(null===b.stateNode)throw Error(p(166));S(b);return null}a=xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Of]=b;d[Pf]=f;a=0!==(b.mode&1);switch(c){case "dialog":D("cancel",d);D("close",d);break;case "iframe":case "object":case "embed":D("load",d);break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],d);break;case "source":D("error",d);break;case "img":case "image":case "link":D("error",
d);D("load",d);break;case "details":D("toggle",d);break;case "input":Za(d,f);D("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};D("invalid",d);break;case "textarea":hb(d,f),D("invalid",d)}ub(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,
h,a),e=["children",""+h]):ea.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&D("scroll",d)}switch(c){case "input":Va(d);db(d,f,!0);break;case "textarea":Va(d);jb(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=Bf)}d=e;b.updateQueue=d;null!==d&&(b.flags|=4)}else{g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===a&&(a=kb(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):
"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Of]=b;a[Pf]=d;zj(a,b,!1,!1);b.stateNode=a;a:{g=vb(c,d);switch(c){case "dialog":D("cancel",a);D("close",a);e=d;break;case "iframe":case "object":case "embed":D("load",a);e=d;break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],a);e=d;break;case "source":D("error",a);e=d;break;case "img":case "image":case "link":D("error",
a);D("load",a);e=d;break;case "details":D("toggle",a);e=d;break;case "input":Za(a,d);e=Ya(a,d);D("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=A({},d,{value:void 0});D("invalid",a);break;case "textarea":hb(a,d);e=gb(a,d);D("invalid",a);break;default:e=d}ub(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=h[f];"style"===f?sb(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&nb(a,k)):"children"===f?"string"===typeof k?("textarea"!==
c||""!==k)&&ob(a,k):"number"===typeof k&&ob(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&(ea.hasOwnProperty(f)?null!=k&&"onScroll"===f&&D("scroll",a):null!=k&&ta(a,f,k,g))}switch(c){case "input":Va(a);db(a,d,!1);break;case "textarea":Va(a);jb(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Sa(d.value));break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?fb(a,!!d.multiple,f,!1):null!=d.defaultValue&&fb(a,!!d.multiple,d.defaultValue,
!0);break;default:"function"===typeof e.onClick&&(a.onclick=Bf)}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1}}d&&(b.flags|=4)}null!==b.ref&&(b.flags|=512,b.flags|=2097152)}S(b);return null;case 6:if(a&&null!=b.stateNode)Cj(a,b,a.memoizedProps,d);else{if("string"!==typeof d&&null===b.stateNode)throw Error(p(166));c=xh(wh.current);xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.memoizedProps;d[Of]=b;if(f=d.nodeValue!==c)if(a=
xg,null!==a)switch(a.tag){case 3:Af(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&Af(d.nodeValue,c,0!==(a.mode&1))}f&&(b.flags|=4)}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Of]=b,b.stateNode=d}S(b);return null;case 13:E(L);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(I&&null!==yg&&0!==(b.mode&1)&&0===(b.flags&128))Hg(),Ig(),b.flags|=98560,f=!1;else if(f=Gg(b),null!==d&&null!==d.dehydrated){if(null===
a){if(!f)throw Error(p(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(p(317));f[Of]=b}else Ig(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;S(b);f=!1}else null!==zg&&(Fj(zg),zg=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(L.current&1)?0===T&&(T=3):tj()));null!==b.updateQueue&&(b.flags|=4);S(b);return null;case 4:return zh(),
Aj(a,b),null===a&&sf(b.stateNode.containerInfo),S(b),null;case 10:return ah(b.type._context),S(b),null;case 17:return Zf(b.type)&&$f(),S(b),null;case 19:E(L);f=b.memoizedState;if(null===f)return S(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dj(f,!1);else{if(0!==T||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=Ch(a);if(null!==g){b.flags|=128;Dj(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,
g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;G(L,L.current&1|2);return b.child}a=
a.sibling}null!==f.tail&&B()>Gj&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304)}else{if(!d)if(a=Ch(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dj(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!I)return S(b),null}else 2*B()-f.renderingStartTime>Gj&&1073741824!==c&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g)}if(null!==f.tail)return b=f.tail,f.rendering=
b,f.tail=b.sibling,f.renderingStartTime=B(),b.sibling=null,c=L.current,G(L,d?c&1|2:c&1),b;S(b);return null;case 22:case 23:return Hj(),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(fj&1073741824)&&(S(b),b.subtreeFlags&6&&(b.flags|=8192)):S(b),null;case 24:return null;case 25:return null}throw Error(p(156,b.tag));}
function Ij(a,b){wg(b);switch(b.tag){case 1:return Zf(b.type)&&$f(),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return zh(),E(Wf),E(H),Eh(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return Bh(b),null;case 13:E(L);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(p(340));Ig()}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return E(L),null;case 4:return zh(),null;case 10:return ah(b.type._context),null;case 22:case 23:return Hj(),
null;case 24:return null;default:return null}}var Jj=!1,U=!1,Kj="function"===typeof WeakSet?WeakSet:Set,V=null;function Lj(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null)}catch(d){W(a,b,d)}else c.current=null}function Mj(a,b,c){try{c()}catch(d){W(a,b,d)}}var Nj=!1;
function Oj(a,b){Cf=dd;a=Me();if(Ne(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType}catch(F){c=null;break a}var g=0,h=-1,k=-1,l=0,m=0,q=a,r=null;b:for(;;){for(var y;;){q!==c||0!==e&&3!==q.nodeType||(h=g+e);q!==f||0!==d&&3!==q.nodeType||(k=g+d);3===q.nodeType&&(g+=
q.nodeValue.length);if(null===(y=q.firstChild))break;r=q;q=y}for(;;){if(q===a)break b;r===c&&++l===e&&(h=g);r===f&&++m===d&&(k=g);if(null!==(y=q.nextSibling))break;q=r;r=q.parentNode}q=y}c=-1===h||-1===k?null:{start:h,end:k}}else c=null}c=c||{start:0,end:0}}else c=null;Df={focusedElem:a,selectionRange:c};dd=!1;for(V=b;null!==V;)if(b=V,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,V=a;else for(;null!==V;){b=V;try{var n=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;
case 1:if(null!==n){var t=n.memoizedProps,J=n.memoizedState,x=b.stateNode,w=x.getSnapshotBeforeUpdate(b.elementType===b.type?t:Ci(b.type,t),J);x.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var u=b.stateNode.containerInfo;1===u.nodeType?u.textContent="":9===u.nodeType&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163));}}catch(F){W(b,b.return,F)}a=b.sibling;if(null!==a){a.return=b.return;V=a;break}V=b.return}n=Nj;Nj=!1;return n}
function Pj(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&Mj(b,c,f)}e=e.next}while(e!==d)}}function Qj(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d()}c=c.next}while(c!==b)}}function Rj(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c}"function"===typeof b?b(a):b.current=a}}
function Sj(a){var b=a.alternate;null!==b&&(a.alternate=null,Sj(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Of],delete b[Pf],delete b[of],delete b[Qf],delete b[Rf]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null}function Tj(a){return 5===a.tag||3===a.tag||4===a.tag}
function Uj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Tj(a.return))return null;a=a.return}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}
function Vj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=Bf));else if(4!==d&&(a=a.child,null!==a))for(Vj(a,b,c),a=a.sibling;null!==a;)Vj(a,b,c),a=a.sibling}
function Wj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);else if(4!==d&&(a=a.child,null!==a))for(Wj(a,b,c),a=a.sibling;null!==a;)Wj(a,b,c),a=a.sibling}var X=null,Xj=!1;function Yj(a,b,c){for(c=c.child;null!==c;)Zj(a,b,c),c=c.sibling}
function Zj(a,b,c){if(lc&&"function"===typeof lc.onCommitFiberUnmount)try{lc.onCommitFiberUnmount(kc,c)}catch(h){}switch(c.tag){case 5:U||Lj(c,b);case 6:var d=X,e=Xj;X=null;Yj(a,b,c);X=d;Xj=e;null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):X.removeChild(c.stateNode));break;case 18:null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?Kf(a.parentNode,c):1===a.nodeType&&Kf(a,c),bd(a)):Kf(X,c.stateNode));break;case 4:d=X;e=Xj;X=c.stateNode.containerInfo;Xj=!0;
Yj(a,b,c);X=d;Xj=e;break;case 0:case 11:case 14:case 15:if(!U&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?Mj(c,b,g):0!==(f&4)&&Mj(c,b,g));e=e.next}while(e!==d)}Yj(a,b,c);break;case 1:if(!U&&(Lj(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount()}catch(h){W(c,b,h)}Yj(a,b,c);break;case 21:Yj(a,b,c);break;case 22:c.mode&1?(U=(d=U)||null!==
c.memoizedState,Yj(a,b,c),U=d):Yj(a,b,c);break;default:Yj(a,b,c)}}function ak(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Kj);b.forEach(function(b){var d=bk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d))})}}
function ck(a,b){var c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:X=h.stateNode;Xj=!1;break a;case 3:X=h.stateNode.containerInfo;Xj=!0;break a;case 4:X=h.stateNode.containerInfo;Xj=!0;break a}h=h.return}if(null===X)throw Error(p(160));Zj(f,g,e);X=null;Xj=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null}catch(l){W(e,b,l)}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)dk(b,a),b=b.sibling}
function dk(a,b){var c=a.alternate,d=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:ck(b,a);ek(a);if(d&4){try{Pj(3,a,a.return),Qj(3,a)}catch(t){W(a,a.return,t)}try{Pj(5,a,a.return)}catch(t){W(a,a.return,t)}}break;case 1:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);break;case 5:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);if(a.flags&32){var e=a.stateNode;try{ob(e,"")}catch(t){W(a,a.return,t)}}if(d&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==c?c.memoizedProps:f,h=a.type,k=a.updateQueue;
a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&ab(e,f);vb(h,g);var l=vb(h,f);for(g=0;g<k.length;g+=2){var m=k[g],q=k[g+1];"style"===m?sb(e,q):"dangerouslySetInnerHTML"===m?nb(e,q):"children"===m?ob(e,q):ta(e,m,q,l)}switch(h){case "input":bb(e,f);break;case "textarea":ib(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var y=f.value;null!=y?fb(e,!!f.multiple,y,!1):r!==!!f.multiple&&(null!=f.defaultValue?fb(e,!!f.multiple,
f.defaultValue,!0):fb(e,!!f.multiple,f.multiple?[]:"",!1))}e[Pf]=f}catch(t){W(a,a.return,t)}}break;case 6:ck(b,a);ek(a);if(d&4){if(null===a.stateNode)throw Error(p(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f}catch(t){W(a,a.return,t)}}break;case 3:ck(b,a);ek(a);if(d&4&&null!==c&&c.memoizedState.isDehydrated)try{bd(b.containerInfo)}catch(t){W(a,a.return,t)}break;case 4:ck(b,a);ek(a);break;case 13:ck(b,a);ek(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||
null!==e.alternate&&null!==e.alternate.memoizedState||(fk=B()));d&4&&ak(a);break;case 22:m=null!==c&&null!==c.memoizedState;a.mode&1?(U=(l=U)||m,ck(b,a),U=l):ck(b,a);ek(a);if(d&8192){l=null!==a.memoizedState;if((a.stateNode.isHidden=l)&&!m&&0!==(a.mode&1))for(V=a,m=a.child;null!==m;){for(q=V=m;null!==V;){r=V;y=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Pj(4,r,r.return);break;case 1:Lj(r,r.return);var n=r.stateNode;if("function"===typeof n.componentWillUnmount){d=r;c=r.return;try{b=d,n.props=
b.memoizedProps,n.state=b.memoizedState,n.componentWillUnmount()}catch(t){W(d,c,t)}}break;case 5:Lj(r,r.return);break;case 22:if(null!==r.memoizedState){gk(q);continue}}null!==y?(y.return=r,V=y):gk(q)}m=m.sibling}a:for(m=null,q=a;;){if(5===q.tag){if(null===m){m=q;try{e=q.stateNode,l?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=q.stateNode,k=q.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=
rb("display",g))}catch(t){W(a,a.return,t)}}}else if(6===q.tag){if(null===m)try{q.stateNode.nodeValue=l?"":q.memoizedProps}catch(t){W(a,a.return,t)}}else if((22!==q.tag&&23!==q.tag||null===q.memoizedState||q===a)&&null!==q.child){q.child.return=q;q=q.child;continue}if(q===a)break a;for(;null===q.sibling;){if(null===q.return||q.return===a)break a;m===q&&(m=null);q=q.return}m===q&&(m=null);q.sibling.return=q.return;q=q.sibling}}break;case 19:ck(b,a);ek(a);d&4&&ak(a);break;case 21:break;default:ck(b,
a),ek(a)}}function ek(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Tj(c)){var d=c;break a}c=c.return}throw Error(p(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(ob(e,""),d.flags&=-33);var f=Uj(a);Wj(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Uj(a);Vj(a,h,g);break;default:throw Error(p(161));}}catch(k){W(a,a.return,k)}a.flags&=-3}b&4096&&(a.flags&=-4097)}function hk(a,b,c){V=a;ik(a,b,c)}
function ik(a,b,c){for(var d=0!==(a.mode&1);null!==V;){var e=V,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jj;if(!g){var h=e.alternate,k=null!==h&&null!==h.memoizedState||U;h=Jj;var l=U;Jj=g;if((U=k)&&!l)for(V=e;null!==V;)g=V,k=g.child,22===g.tag&&null!==g.memoizedState?jk(e):null!==k?(k.return=g,V=k):jk(e);for(;null!==f;)V=f,ik(f,b,c),f=f.sibling;V=e;Jj=h;U=l}kk(a,b,c)}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,V=f):kk(a,b,c)}}
function kk(a){for(;null!==V;){var b=V;if(0!==(b.flags&8772)){var c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:U||Qj(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!U)if(null===c)d.componentDidMount();else{var e=b.elementType===b.type?c.memoizedProps:Ci(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var f=b.updateQueue;null!==f&&sh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=
b.child.stateNode;break;case 1:c=b.child.stateNode}sh(b,g,c)}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&c.focus();break;case "img":k.src&&(c.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var l=b.alternate;if(null!==l){var m=l.memoizedState;if(null!==m){var q=m.dehydrated;null!==q&&bd(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(p(163));}U||b.flags&512&&Rj(b)}catch(r){W(b,b.return,r)}}if(b===a){V=null;break}c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}function gk(a){for(;null!==V;){var b=V;if(b===a){V=null;break}var c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}
function jk(a){for(;null!==V;){var b=V;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Qj(4,b)}catch(k){W(b,c,k)}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount()}catch(k){W(b,e,k)}}var f=b.return;try{Rj(b)}catch(k){W(b,f,k)}break;case 5:var g=b.return;try{Rj(b)}catch(k){W(b,g,k)}}}catch(k){W(b,b.return,k)}if(b===a){V=null;break}var h=b.sibling;if(null!==h){h.return=b.return;V=h;break}V=b.return}}
var lk=Math.ceil,mk=ua.ReactCurrentDispatcher,nk=ua.ReactCurrentOwner,ok=ua.ReactCurrentBatchConfig,K=0,Q=null,Y=null,Z=0,fj=0,ej=Uf(0),T=0,pk=null,rh=0,qk=0,rk=0,sk=null,tk=null,fk=0,Gj=Infinity,uk=null,Oi=!1,Pi=null,Ri=null,vk=!1,wk=null,xk=0,yk=0,zk=null,Ak=-1,Bk=0;function R(){return 0!==(K&6)?B():-1!==Ak?Ak:Ak=B()}
function yi(a){if(0===(a.mode&1))return 1;if(0!==(K&2)&&0!==Z)return Z&-Z;if(null!==Kg.transition)return 0===Bk&&(Bk=yc()),Bk;a=C;if(0!==a)return a;a=window.event;a=void 0===a?16:jd(a.type);return a}function gi(a,b,c,d){if(50<yk)throw yk=0,zk=null,Error(p(185));Ac(a,c,d);if(0===(K&2)||a!==Q)a===Q&&(0===(K&2)&&(qk|=c),4===T&&Ck(a,Z)),Dk(a,d),1===c&&0===K&&0===(b.mode&1)&&(Gj=B()+500,fg&&jg())}
function Dk(a,b){var c=a.callbackNode;wc(a,b);var d=uc(a,a===Q?Z:0);if(0===d)null!==c&&bc(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&bc(c);if(1===b)0===a.tag?ig(Ek.bind(null,a)):hg(Ek.bind(null,a)),Jf(function(){0===(K&6)&&jg()}),c=null;else{switch(Dc(d)){case 1:c=fc;break;case 4:c=gc;break;case 16:c=hc;break;case 536870912:c=jc;break;default:c=hc}c=Fk(c,Gk.bind(null,a))}a.callbackPriority=b;a.callbackNode=c}}
function Gk(a,b){Ak=-1;Bk=0;if(0!==(K&6))throw Error(p(327));var c=a.callbackNode;if(Hk()&&a.callbackNode!==c)return null;var d=uc(a,a===Q?Z:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Ik(a,d);else{b=d;var e=K;K|=2;var f=Jk();if(Q!==a||Z!==b)uk=null,Gj=B()+500,Kk(a,b);do try{Lk();break}catch(h){Mk(a,h)}while(1);$g();mk.current=f;K=e;null!==Y?b=0:(Q=null,Z=0,b=T)}if(0!==b){2===b&&(e=xc(a),0!==e&&(d=e,b=Nk(a,e)));if(1===b)throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;if(6===b)Ck(a,d);
else{e=a.current.alternate;if(0===(d&30)&&!Ok(e)&&(b=Ik(a,d),2===b&&(f=xc(a),0!==f&&(d=f,b=Nk(a,f))),1===b))throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(p(345));case 2:Pk(a,tk,uk);break;case 3:Ck(a,d);if((d&130023424)===d&&(b=fk+500-B(),10<b)){if(0!==uc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){R();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),b);break}Pk(a,tk,uk);break;case 4:Ck(a,d);if((d&4194240)===
d)break;b=a.eventTimes;for(e=-1;0<d;){var g=31-oc(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f}d=e;d=B()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*lk(d/1960))-d;if(10<d){a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),d);break}Pk(a,tk,uk);break;case 5:Pk(a,tk,uk);break;default:throw Error(p(329));}}}Dk(a,B());return a.callbackNode===c?Gk.bind(null,a):null}
function Nk(a,b){var c=sk;a.current.memoizedState.isDehydrated&&(Kk(a,b).flags|=256);a=Ik(a,b);2!==a&&(b=tk,tk=c,null!==b&&Fj(b));return a}function Fj(a){null===tk?tk=a:tk.push.apply(tk,a)}
function Ok(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!He(f(),e))return!1}catch(g){return!1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else{if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return!0;b=b.return}b.sibling.return=b.return;b=b.sibling}}return!0}
function Ck(a,b){b&=~rk;b&=~qk;a.suspendedLanes|=b;a.pingedLanes&=~b;for(a=a.expirationTimes;0<b;){var c=31-oc(b),d=1<<c;a[c]=-1;b&=~d}}function Ek(a){if(0!==(K&6))throw Error(p(327));Hk();var b=uc(a,0);if(0===(b&1))return Dk(a,B()),null;var c=Ik(a,b);if(0!==a.tag&&2===c){var d=xc(a);0!==d&&(b=d,c=Nk(a,d))}if(1===c)throw c=pk,Kk(a,0),Ck(a,b),Dk(a,B()),c;if(6===c)throw Error(p(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;Pk(a,tk,uk);Dk(a,B());return null}
function Qk(a,b){var c=K;K|=1;try{return a(b)}finally{K=c,0===K&&(Gj=B()+500,fg&&jg())}}function Rk(a){null!==wk&&0===wk.tag&&0===(K&6)&&Hk();var b=K;K|=1;var c=ok.transition,d=C;try{if(ok.transition=null,C=1,a)return a()}finally{C=d,ok.transition=c,K=b,0===(K&6)&&jg()}}function Hj(){fj=ej.current;E(ej)}
function Kk(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Gf(c));if(null!==Y)for(c=Y.return;null!==c;){var d=c;wg(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&$f();break;case 3:zh();E(Wf);E(H);Eh();break;case 5:Bh(d);break;case 4:zh();break;case 13:E(L);break;case 19:E(L);break;case 10:ah(d.type._context);break;case 22:case 23:Hj()}c=c.return}Q=a;Y=a=Pg(a.current,null);Z=fj=b;T=0;pk=null;rk=qk=rh=0;tk=sk=null;if(null!==fh){for(b=
0;b<fh.length;b++)if(c=fh[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g}c.pending=d}fh=null}return a}
function Mk(a,b){do{var c=Y;try{$g();Fh.current=Rh;if(Ih){for(var d=M.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next}Ih=!1}Hh=0;O=N=M=null;Jh=!1;Kh=0;nk.current=null;if(null===c||null===c.return){T=1;pk=b;Y=null;break}a:{var f=a,g=c.return,h=c,k=b;b=Z;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var l=k,m=h,q=m.tag;if(0===(m.mode&1)&&(0===q||11===q||15===q)){var r=m.alternate;r?(m.updateQueue=r.updateQueue,m.memoizedState=r.memoizedState,
m.lanes=r.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ui(g);if(null!==y){y.flags&=-257;Vi(y,g,h,f,b);y.mode&1&&Si(f,l,b);b=y;k=l;var n=b.updateQueue;if(null===n){var t=new Set;t.add(k);b.updateQueue=t}else n.add(k);break a}else{if(0===(b&1)){Si(f,l,b);tj();break a}k=Error(p(426))}}else if(I&&h.mode&1){var J=Ui(g);if(null!==J){0===(J.flags&65536)&&(J.flags|=256);Vi(J,g,h,f,b);Jg(Ji(k,h));break a}}f=k=Ji(k,h);4!==T&&(T=2);null===sk?sk=[f]:sk.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;
b&=-b;f.lanes|=b;var x=Ni(f,k,b);ph(f,x);break a;case 1:h=k;var w=f.type,u=f.stateNode;if(0===(f.flags&128)&&("function"===typeof w.getDerivedStateFromError||null!==u&&"function"===typeof u.componentDidCatch&&(null===Ri||!Ri.has(u)))){f.flags|=65536;b&=-b;f.lanes|=b;var F=Qi(f,h,b);ph(f,F);break a}}f=f.return}while(null!==f)}Sk(c)}catch(na){b=na;Y===c&&null!==c&&(Y=c=c.return);continue}break}while(1)}function Jk(){var a=mk.current;mk.current=Rh;return null===a?Rh:a}
function tj(){if(0===T||3===T||2===T)T=4;null===Q||0===(rh&268435455)&&0===(qk&268435455)||Ck(Q,Z)}function Ik(a,b){var c=K;K|=2;var d=Jk();if(Q!==a||Z!==b)uk=null,Kk(a,b);do try{Tk();break}catch(e){Mk(a,e)}while(1);$g();K=c;mk.current=d;if(null!==Y)throw Error(p(261));Q=null;Z=0;return T}function Tk(){for(;null!==Y;)Uk(Y)}function Lk(){for(;null!==Y&&!cc();)Uk(Y)}function Uk(a){var b=Vk(a.alternate,a,fj);a.memoizedProps=a.pendingProps;null===b?Sk(a):Y=b;nk.current=null}
function Sk(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=Ej(c,b,fj),null!==c){Y=c;return}}else{c=Ij(c,b);if(null!==c){c.flags&=32767;Y=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else{T=6;Y=null;return}}b=b.sibling;if(null!==b){Y=b;return}Y=b=a}while(null!==b);0===T&&(T=5)}function Pk(a,b,c){var d=C,e=ok.transition;try{ok.transition=null,C=1,Wk(a,b,c,d)}finally{ok.transition=e,C=d}return null}
function Wk(a,b,c,d){do Hk();while(null!==wk);if(0!==(K&6))throw Error(p(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(p(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;Bc(a,f);a===Q&&(Y=Q=null,Z=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||vk||(vk=!0,Fk(hc,function(){Hk();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ok.transition;ok.transition=null;
var g=C;C=1;var h=K;K|=4;nk.current=null;Oj(a,c);dk(c,a);Oe(Df);dd=!!Cf;Df=Cf=null;a.current=c;hk(c,a,e);dc();K=h;C=g;ok.transition=f}else a.current=c;vk&&(vk=!1,wk=a,xk=e);f=a.pendingLanes;0===f&&(Ri=null);mc(c.stateNode,d);Dk(a,B());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Oi)throw Oi=!1,a=Pi,Pi=null,a;0!==(xk&1)&&0!==a.tag&&Hk();f=a.pendingLanes;0!==(f&1)?a===zk?yk++:(yk=0,zk=a):yk=0;jg();return null}
function Hk(){if(null!==wk){var a=Dc(xk),b=ok.transition,c=C;try{ok.transition=null;C=16>a?16:a;if(null===wk)var d=!1;else{a=wk;wk=null;xk=0;if(0!==(K&6))throw Error(p(331));var e=K;K|=4;for(V=a.current;null!==V;){var f=V,g=f.child;if(0!==(V.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var l=h[k];for(V=l;null!==V;){var m=V;switch(m.tag){case 0:case 11:case 15:Pj(8,m,f)}var q=m.child;if(null!==q)q.return=m,V=q;else for(;null!==V;){m=V;var r=m.sibling,y=m.return;Sj(m);if(m===
l){V=null;break}if(null!==r){r.return=y;V=r;break}V=y}}}var n=f.alternate;if(null!==n){var t=n.child;if(null!==t){n.child=null;do{var J=t.sibling;t.sibling=null;t=J}while(null!==t)}}V=f}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,V=g;else b:for(;null!==V;){f=V;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Pj(9,f,f.return)}var x=f.sibling;if(null!==x){x.return=f.return;V=x;break b}V=f.return}}var w=a.current;for(V=w;null!==V;){g=V;var u=g.child;if(0!==(g.subtreeFlags&2064)&&null!==
u)u.return=g,V=u;else b:for(g=w;null!==V;){h=V;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Qj(9,h)}}catch(na){W(h,h.return,na)}if(h===g){V=null;break b}var F=h.sibling;if(null!==F){F.return=h.return;V=F;break b}V=h.return}}K=e;jg();if(lc&&"function"===typeof lc.onPostCommitFiberRoot)try{lc.onPostCommitFiberRoot(kc,a)}catch(na){}d=!0}return d}finally{C=c,ok.transition=b}}return!1}function Xk(a,b,c){b=Ji(c,b);b=Ni(a,b,1);a=nh(a,b,1);b=R();null!==a&&(Ac(a,1,b),Dk(a,b))}
function W(a,b,c){if(3===a.tag)Xk(a,a,c);else for(;null!==b;){if(3===b.tag){Xk(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===Ri||!Ri.has(d))){a=Ji(c,a);a=Qi(b,a,1);b=nh(b,a,1);a=R();null!==b&&(Ac(b,1,a),Dk(b,a));break}}b=b.return}}
function Ti(a,b,c){var d=a.pingCache;null!==d&&d.delete(b);b=R();a.pingedLanes|=a.suspendedLanes&c;Q===a&&(Z&c)===c&&(4===T||3===T&&(Z&130023424)===Z&&500>B()-fk?Kk(a,0):rk|=c);Dk(a,b)}function Yk(a,b){0===b&&(0===(a.mode&1)?b=1:(b=sc,sc<<=1,0===(sc&130023424)&&(sc=4194304)));var c=R();a=ih(a,b);null!==a&&(Ac(a,b,c),Dk(a,c))}function uj(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Yk(a,c)}
function bk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);break;case 19:d=a.stateNode;break;default:throw Error(p(314));}null!==d&&d.delete(b);Yk(a,c)}var Vk;
Vk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||Wf.current)dh=!0;else{if(0===(a.lanes&c)&&0===(b.flags&128))return dh=!1,yj(a,b,c);dh=0!==(a.flags&131072)?!0:!1}else dh=!1,I&&0!==(b.flags&1048576)&&ug(b,ng,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;ij(a,b);a=b.pendingProps;var e=Yf(b,H.current);ch(b,c);e=Nh(null,b,d,a,e,c);var f=Sh();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=
null,Zf(d)?(f=!0,cg(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,kh(b),e.updater=Ei,b.stateNode=e,e._reactInternals=b,Ii(b,d,a,c),b=jj(null,b,d,!0,f,c)):(b.tag=0,I&&f&&vg(b),Xi(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{ij(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Zk(d);a=Ci(d,a);switch(e){case 0:b=cj(null,b,d,a,c);break a;case 1:b=hj(null,b,d,a,c);break a;case 11:b=Yi(null,b,d,a,c);break a;case 14:b=$i(null,b,d,Ci(d.type,a),c);break a}throw Error(p(306,
d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),cj(a,b,d,e,c);case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),hj(a,b,d,e,c);case 3:a:{kj(b);if(null===a)throw Error(p(387));d=b.pendingProps;f=b.memoizedState;e=f.element;lh(a,b);qh(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=
f,b.memoizedState=f,b.flags&256){e=Ji(Error(p(423)),b);b=lj(a,b,d,c,e);break a}else if(d!==e){e=Ji(Error(p(424)),b);b=lj(a,b,d,c,e);break a}else for(yg=Lf(b.stateNode.containerInfo.firstChild),xg=b,I=!0,zg=null,c=Vg(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{Ig();if(d===e){b=Zi(a,b,c);break a}Xi(a,b,d,c)}b=b.child}return b;case 5:return Ah(b),null===a&&Eg(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Ef(d,e)?g=null:null!==f&&Ef(d,f)&&(b.flags|=32),
gj(a,b),Xi(a,b,g,c),b.child;case 6:return null===a&&Eg(b),null;case 13:return oj(a,b,c);case 4:return yh(b,b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Ug(b,null,d,c):Xi(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),Yi(a,b,d,e,c);case 7:return Xi(a,b,b.pendingProps,c),b.child;case 8:return Xi(a,b,b.pendingProps.children,c),b.child;case 12:return Xi(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;
g=e.value;G(Wg,d._currentValue);d._currentValue=g;if(null!==f)if(He(f.value,g)){if(f.children===e.children&&!Wf.current){b=Zi(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=mh(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var m=l.pending;null===m?k.next=k:(k.next=m.next,m.next=k);l.pending=k}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);bh(f.return,
c,b);h.lanes|=c;break}k=k.next}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===f.tag){g=f.return;if(null===g)throw Error(p(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);bh(g,c,b);g=f.sibling}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return}f=g}Xi(a,b,e.children,c);b=b.child}return b;case 9:return e=b.type,d=b.pendingProps.children,ch(b,c),e=eh(e),d=d(e),b.flags|=1,Xi(a,b,d,c),
b.child;case 14:return d=b.type,e=Ci(d,b.pendingProps),e=Ci(d.type,e),$i(a,b,d,e,c);case 15:return bj(a,b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),ij(a,b),b.tag=1,Zf(d)?(a=!0,cg(b)):a=!1,ch(b,c),Gi(b,d,e),Ii(b,d,e,c),jj(null,b,d,!0,a,c);case 19:return xj(a,b,c);case 22:return dj(a,b,c)}throw Error(p(156,b.tag));};function Fk(a,b){return ac(a,b)}
function $k(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function Bg(a,b,c,d){return new $k(a,b,c,d)}function aj(a){a=a.prototype;return!(!a||!a.isReactComponent)}
function Zk(a){if("function"===typeof a)return aj(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===Da)return 11;if(a===Ga)return 14}return 2}
function Pg(a,b){var c=a.alternate;null===c?(c=Bg(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};
c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}
function Rg(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)aj(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case ya:return Tg(c.children,e,f,b);case za:g=8;e|=8;break;case Aa:return a=Bg(12,c,b,e|2),a.elementType=Aa,a.lanes=f,a;case Ea:return a=Bg(13,c,b,e),a.elementType=Ea,a.lanes=f,a;case Fa:return a=Bg(19,c,b,e),a.elementType=Fa,a.lanes=f,a;case Ia:return pj(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case Ba:g=10;break a;case Ca:g=9;break a;case Da:g=11;
break a;case Ga:g=14;break a;case Ha:g=16;d=null;break a}throw Error(p(130,null==a?a:typeof a,""));}b=Bg(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function Tg(a,b,c,d){a=Bg(7,a,d,b);a.lanes=c;return a}function pj(a,b,c,d){a=Bg(22,a,d,b);a.elementType=Ia;a.lanes=c;a.stateNode={isHidden:!1};return a}function Qg(a,b,c){a=Bg(6,a,null,b);a.lanes=c;return a}
function Sg(a,b,c){b=Bg(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}
function al(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=zc(0);this.expirationTimes=zc(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=zc(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=
null}function bl(a,b,c,d,e,f,g,h,k){a=new al(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=Bg(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null};kh(f);return a}function cl(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:wa,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}
function dl(a){if(!a)return Vf;a=a._reactInternals;a:{if(Vb(a)!==a||1!==a.tag)throw Error(p(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(Zf(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return}while(null!==b);throw Error(p(171));}if(1===a.tag){var c=a.type;if(Zf(c))return bg(a,c,b)}return b}
function el(a,b,c,d,e,f,g,h,k){a=bl(c,d,!0,a,e,f,g,h,k);a.context=dl(null);c=a.current;d=R();e=yi(c);f=mh(d,e);f.callback=void 0!==b&&null!==b?b:null;nh(c,f,e);a.current.lanes=e;Ac(a,e,d);Dk(a,d);return a}function fl(a,b,c,d){var e=b.current,f=R(),g=yi(e);c=dl(c);null===b.context?b.context=c:b.pendingContext=c;b=mh(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=nh(e,b,g);null!==a&&(gi(a,e,g,f),oh(a,e,g));return g}
function gl(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function hl(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b}}function il(a,b){hl(a,b);(a=a.alternate)&&hl(a,b)}function jl(){return null}var kl="function"===typeof reportError?reportError:function(a){console.error(a)};function ll(a){this._internalRoot=a}
ml.prototype.render=ll.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(p(409));fl(a,b,null,null)};ml.prototype.unmount=ll.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;Rk(function(){fl(null,a,null,null)});b[uf]=null}};function ml(a){this._internalRoot=a}
ml.prototype.unstable_scheduleHydration=function(a){if(a){var b=Hc();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Qc.length&&0!==b&&b<Qc[c].priority;c++);Qc.splice(c,0,a);0===c&&Vc(a)}};function nl(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType)}function ol(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function pl(){}
function ql(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=gl(g);f.call(a)}}var g=el(b,d,a,0,null,!1,!1,"",pl);a._reactRootContainer=g;a[uf]=g.current;sf(8===a.nodeType?a.parentNode:a);Rk();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=gl(k);h.call(a)}}var k=bl(a,0,!1,null,null,!1,!1,"",pl);a._reactRootContainer=k;a[uf]=k.current;sf(8===a.nodeType?a.parentNode:a);Rk(function(){fl(b,k,c,d)});return k}
function rl(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=gl(g);h.call(a)}}fl(b,g,a,e)}else g=ql(c,b,a,e,d);return gl(g)}Ec=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=tc(b.pendingLanes);0!==c&&(Cc(b,c|1),Dk(b,B()),0===(K&6)&&(Gj=B()+500,jg()))}break;case 13:Rk(function(){var b=ih(a,1);if(null!==b){var c=R();gi(b,a,1,c)}}),il(a,1)}};
Fc=function(a){if(13===a.tag){var b=ih(a,134217728);if(null!==b){var c=R();gi(b,a,134217728,c)}il(a,134217728)}};Gc=function(a){if(13===a.tag){var b=yi(a),c=ih(a,b);if(null!==c){var d=R();gi(c,a,b,d)}il(a,b)}};Hc=function(){return C};Ic=function(a,b){var c=C;try{return C=a,b()}finally{C=c}};
yb=function(a,b,c){switch(b){case "input":bb(a,c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Db(d);if(!e)throw Error(p(90));Wa(d);bb(d,e)}}}break;case "textarea":ib(a,c);break;case "select":b=c.value,null!=b&&fb(a,!!c.multiple,b,!1)}};Gb=Qk;Hb=Rk;
var sl={usingClientEntryPoint:!1,Events:[Cb,ue,Db,Eb,Fb,Qk]},tl={findFiberByHostInstance:Wc,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"};
var ul={bundleType:tl.bundleType,version:tl.version,rendererPackageName:tl.rendererPackageName,rendererConfig:tl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ua.ReactCurrentDispatcher,findHostInstanceByFiber:function(a){a=Zb(a);return null===a?null:a.stateNode},findFiberByHostInstance:tl.findFiberByHostInstance||
jl,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{kc=vl.inject(ul),lc=vl}catch(a){}}__webpack_unused_export__=sl;
__webpack_unused_export__=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!nl(b))throw Error(p(200));return cl(a,b,null,c)};__webpack_unused_export__=function(a,b){if(!nl(a))throw Error(p(299));var c=!1,d="",e=kl;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=bl(a,1,!1,null,null,c,!1,d,e);a[uf]=b.current;sf(8===a.nodeType?a.parentNode:a);return new ll(b)};
__webpack_unused_export__=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(p(188));a=Object.keys(a).join(",");throw Error(p(268,a));}a=Zb(b);a=null===a?null:a.stateNode;return a};__webpack_unused_export__=function(a){return Rk(a)};__webpack_unused_export__=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!0,c)};
__webpack_unused_export__=function(a,b,c){if(!nl(a))throw Error(p(405));var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=kl;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=el(b,null,a,1,null!=c?c:null,e,!1,f,g);a[uf]=b.current;sf(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,
e);return new ml(b)};exports.render=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!1,c)};__webpack_unused_export__=function(a){if(!ol(a))throw Error(p(40));return a._reactRootContainer?(Rk(function(){rl(null,null,a,!1,function(){a._reactRootContainer=null;a[uf]=null})}),!0):!1};__webpack_unused_export__=Qk;
__webpack_unused_export__=function(a,b,c,d){if(!ol(c))throw Error(p(200));if(null==a||void 0===a._reactInternals)throw Error(p(38));return rl(a,b,c,!1,d)};__webpack_unused_export__="18.3.1-next-f1338f8080-20240426";

});

// MODULE: ./node_modules/react-dom/index.js
var react_dom_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


function checkDCE() {
  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
  ) {
    return;
  }
  if (false) // removed by dead control flow
{}
  try {
    // Verify that the code above has been dead code eliminated (DCE'd).
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    // DevTools shouldn't crash React, no matter what.
    // We should still report in case we break this code.
    console.error(err);
  }
}

if (true) {
  // DCE check should happen before ReactDOM bundle executes so that
  // DevTools can report bad minification during injection.
  checkDCE();
  module.exports = (react_dom_production_min_namespaceFn());
} else // removed by dead control flow
{}

});

// MODULE: ./node_modules/react/cjs/react.production.min.js
var react_production_min_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l=Symbol.for("react.element"),n=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),z=Symbol.iterator;function A(a){if(null===a||"object"!==typeof a)return null;a=z&&a[z]||a["@@iterator"];return"function"===typeof a?a:null}
var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,D={};function E(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}E.prototype.isReactComponent={};
E.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};E.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function F(){}F.prototype=E.prototype;function G(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}var H=G.prototype=new F;
H.constructor=G;C(H,E.prototype);H.isPureReactComponent=!0;var I=Array.isArray,J=Object.prototype.hasOwnProperty,K={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};
function M(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f}if(a&&a.defaultProps)for(d in g=a.defaultProps,g)void 0===c[d]&&(c[d]=g[d]);return{$$typeof:l,type:a,key:k,ref:h,props:c,_owner:K.current}}
function N(a,b){return{$$typeof:l,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O(a){return"object"===typeof a&&null!==a&&a.$$typeof===l}function escape(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}var P=/\/+/g;function Q(a,b){return"object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
function R(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=!1;if(null===a)h=!0;else switch(k){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case l:case n:h=!0}}if(h)return h=a,c=c(h),a=""===d?"."+Q(h,0):d,I(c)?(e="",null!=a&&(e=a.replace(P,"$&/")+"/"),R(c,b,e,"",function(a){return a})):null!=c&&(O(c)&&(c=N(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I(a))for(var g=0;g<a.length;g++){k=
a[g];var f=d+Q(k,g);h+=R(k,b,e,f,c)}else if(f=A(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q(k,g++),h+=R(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
function S(a,b,e){if(null==a)return a;var d=[],c=0;R(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}
var U={current:null},V={transition:null},W={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:V,ReactCurrentOwner:K};function X(){throw Error("act(...) is not supported in production builds of React.");}
exports.Children={map:S,forEach:function(a,b,e){S(a,function(){b.apply(this,arguments)},e)},count:function(a){var b=0;S(a,function(){b++});return b},toArray:function(a){return S(a,function(a){return a})||[]},only:function(a){if(!O(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};exports.Component=E;exports.Fragment=p;exports.Profiler=r;exports.PureComponent=G;exports.StrictMode=q;exports.Suspense=w;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W;exports.act=X;
exports.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=K.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f])}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g}return{$$typeof:l,type:a.type,key:c,ref:k,props:d,_owner:h}};exports.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};exports.createElement=M;exports.createFactory=function(a){var b=M.bind(null,a);b.type=a;return b};exports.createRef=function(){return{current:null}};
exports.forwardRef=function(a){return{$$typeof:v,render:a}};exports.isValidElement=O;exports.lazy=function(a){return{$$typeof:y,_payload:{_status:-1,_result:a},_init:T}};exports.memo=function(a,b){return{$$typeof:x,type:a,compare:void 0===b?null:b}};exports.startTransition=function(a){var b=V.transition;V.transition={};try{a()}finally{V.transition=b}};exports.unstable_act=X;exports.useCallback=function(a,b){return U.current.useCallback(a,b)};exports.useContext=function(a){return U.current.useContext(a)};
exports.useDebugValue=function(){};exports.useDeferredValue=function(a){return U.current.useDeferredValue(a)};exports.useEffect=function(a,b){return U.current.useEffect(a,b)};exports.useId=function(){return U.current.useId()};exports.useImperativeHandle=function(a,b,e){return U.current.useImperativeHandle(a,b,e)};exports.useInsertionEffect=function(a,b){return U.current.useInsertionEffect(a,b)};exports.useLayoutEffect=function(a,b){return U.current.useLayoutEffect(a,b)};
exports.useMemo=function(a,b){return U.current.useMemo(a,b)};exports.useReducer=function(a,b,e){return U.current.useReducer(a,b,e)};exports.useRef=function(a){return U.current.useRef(a)};exports.useState=function(a){return U.current.useState(a)};exports.useSyncExternalStore=function(a,b,e){return U.current.useSyncExternalStore(a,b,e)};exports.useTransition=function(){return U.current.useTransition()};exports.version="18.3.1";

});

// MODULE: ./node_modules/react/index.js
var react_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


if (true) {
  module.exports = (react_production_min_namespaceFn());
} else // removed by dead control flow
{}

});

// MODULE: ./node_modules/scheduler/cjs/scheduler.production.min.js
var scheduler_production_min_namespaceFn = /*#__PURE__*/__webpack_require__.cw((__unused_webpack_module, exports) => {
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function f(a,b){var c=a.length;a.push(b);a:for(;0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break a}}function h(a){return 0===a.length?null:a[0]}function k(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;a:for(var d=0,e=a.length,w=e>>>1;d<w;){var m=2*(d+1)-1,C=a[m],n=m+1,x=a[n];if(0>g(C,c))n<e&&0>g(x,C)?(a[d]=x,a[n]=c,d=n):(a[d]=C,a[m]=c,d=m);else if(n<e&&0>g(x,c))a[d]=x,a[n]=c,d=n;else break a}}return b}
function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if("object"===typeof performance&&"function"===typeof performance.now){var l=performance;exports.unstable_now=function(){return l.now()}}else{var p=Date,q=p.now();exports.unstable_now=function(){return p.now()-q}}var r=[],t=[],u=1,v=null,y=3,z=!1,A=!1,B=!1,D="function"===typeof setTimeout?setTimeout:null,E="function"===typeof clearTimeout?clearTimeout:null,F="undefined"!==typeof setImmediate?setImmediate:null;
"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(a){for(var b=h(t);null!==b;){if(null===b.callback)k(t);else if(b.startTime<=a)k(t),b.sortIndex=b.expirationTime,f(r,b);else break;b=h(t)}}function H(a){B=!1;G(a);if(!A)if(null!==h(r))A=!0,I(J);else{var b=h(t);null!==b&&K(H,b.startTime-a)}}
function J(a,b){A=!1;B&&(B=!1,E(L),L=-1);z=!0;var c=y;try{G(b);for(v=h(r);null!==v&&(!(v.expirationTime>b)||a&&!M());){var d=v.callback;if("function"===typeof d){v.callback=null;y=v.priorityLevel;var e=d(v.expirationTime<=b);b=exports.unstable_now();"function"===typeof e?v.callback=e:v===h(r)&&k(r);G(b)}else k(r);v=h(r)}if(null!==v)var w=!0;else{var m=h(t);null!==m&&K(H,m.startTime-b);w=!1}return w}finally{v=null,y=c,z=!1}}var N=!1,O=null,L=-1,P=5,Q=-1;
function M(){return exports.unstable_now()-Q<P?!1:!0}function R(){if(null!==O){var a=exports.unstable_now();Q=a;var b=!0;try{b=O(!0,a)}finally{b?S():(N=!1,O=null)}}else N=!1}var S;if("function"===typeof F)S=function(){F(R)};else if("undefined"!==typeof MessageChannel){var T=new MessageChannel,U=T.port2;T.port1.onmessage=R;S=function(){U.postMessage(null)}}else S=function(){D(R,0)};function I(a){O=a;N||(N=!0,S())}function K(a,b){L=D(function(){a(exports.unstable_now())},b)}
exports.unstable_IdlePriority=5;exports.unstable_ImmediatePriority=1;exports.unstable_LowPriority=4;exports.unstable_NormalPriority=3;exports.unstable_Profiling=null;exports.unstable_UserBlockingPriority=2;exports.unstable_cancelCallback=function(a){a.callback=null};exports.unstable_continueExecution=function(){A||z||(A=!0,I(J))};
exports.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<a?Math.floor(1E3/a):5};exports.unstable_getCurrentPriorityLevel=function(){return y};exports.unstable_getFirstCallbackNode=function(){return h(r)};exports.unstable_next=function(a){switch(y){case 1:case 2:case 3:var b=3;break;default:b=y}var c=y;y=b;try{return a()}finally{y=c}};exports.unstable_pauseExecution=function(){};
exports.unstable_requestPaint=function(){};exports.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=y;y=a;try{return b()}finally{y=c}};
exports.unstable_scheduleCallback=function(a,b,c){var d=exports.unstable_now();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?d+c:d):c=d;switch(a){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1E4;break;default:e=5E3}e=c+e;a={id:u++,callback:b,priorityLevel:a,startTime:c,expirationTime:e,sortIndex:-1};c>d?(a.sortIndex=c,f(t,a),null===h(r)&&a===h(t)&&(B?(E(L),L=-1):B=!0,K(H,c-d))):(a.sortIndex=e,f(r,a),A||z||(A=!0,I(J)));return a};
exports.unstable_shouldYield=M;exports.unstable_wrapCallback=function(a){var b=y;return function(){var c=y;y=b;try{return a.apply(this,arguments)}finally{y=c}}};

});

// MODULE: ./node_modules/scheduler/index.js
var scheduler_namespaceFn = /*#__PURE__*/__webpack_require__.cw((module) => {


if (true) {
  module.exports = (scheduler_production_min_namespaceFn());
} else // removed by dead control flow
{}

});

;// ./node_modules/react/index.js
react_namespaceFn();

;// ./node_modules/react-dom/index.js
react_dom_namespaceFn();

;// ./node_modules/immutability-helper/index.js
immutability_helper_namespaceFn();

function immutability_helper_default() { return immutability_helper_default.c || (immutability_helper_default.c = __webpack_require__.n(immutability_helper_namespaceFn())); }
// EXTERNAL MODULE: ./node_modules/prop-types/index.js
var prop_types = __webpack_require__(556);
var prop_types_default = /*#__PURE__*/__webpack_require__.n(prop_types);
;// ./src/js/components/TeamCard.jsx
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var TeamName = function TeamName(props) {
  function handleChange(e) {
    props.onChange(e.target.value);
  }
  var style = {
    border: '0',
    fontSize: 'clamp(15px, 4.4vw, 32px)',
    textAlign: 'center'
  };
  if (props.glow) {
    style.textShadow = '0px 0px 5px yellow';
    style.color = 'saddlebrown';
  }
  return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "col"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
    type: "text",
    className: "form-control input-lg w-100",
    value: props.val,
    onChange: handleChange,
    style: style
  }));
};
TeamName.propTypes = {
  val: (prop_types_default()).string.isRequired,
  glow: (prop_types_default()).bool.isRequired,
  onChange: (prop_types_default()).func.isRequired
};
var TeamScore = function TeamScore(props) {
  function handleChange(e) {
    props.onChange(e.target.value);
  }
  return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "col-2 px-0"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
    type: "number",
    className: "form-control input-lg w-100 px-0",
    value: props.val,
    onChange: handleChange,
    style: {
      border: '0',
      fontSize: 'clamp(16px, 4.4vw, 32px)',
      textAlign: 'center'
    }
  }));
};
TeamScore.propTypes = {
  val: (prop_types_default()).string.isRequired,
  onChange: (prop_types_default()).func.isRequired
};
var ScoreChangeButton = /*#__PURE__*/function (_Component) {
  function ScoreChangeButton(props) {
    var _this;
    _classCallCheck(this, ScoreChangeButton);
    _this = _callSuper(this, ScoreChangeButton, [props]);
    _this.handleClick = _this.handleClick.bind(_this);
    return _this;
  }
  _inherits(ScoreChangeButton, _Component);
  return _createClass(ScoreChangeButton, [{
    key: "handleClick",
    value: function handleClick(e) {
      e.target.blur();
      this.props.onClick(this.props.val);
    }
  }, {
    key: "render",
    value: function render() {
      var btnTextPrefix = this.props.val < 0 ? '' : '+';
      var btnText = "".concat(btnTextPrefix).concat(this.props.val);
      var btnClass = this.props.val < 0 ? 'btn-danger' : 'btn-success';
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-sm w-100 ".concat(btnClass),
        onClick: this.handleClick
      }, btnText);
    }
  }]);
}((react_production_min_namespaceFn().Component));
;
ScoreChangeButton.propTypes = {
  val: (prop_types_default()).number.isRequired,
  onClick: (prop_types_default()).func.isRequired
};
var TeamCard = /*#__PURE__*/function (_Component2) {
  function TeamCard(props) {
    var _this2;
    _classCallCheck(this, TeamCard);
    _this2 = _callSuper(this, TeamCard, [props]);
    _this2.state = {
      scoreText: '0'
    };
    _this2.handleScoreInc = _this2.handleScoreInc.bind(_this2);
    return _this2;
  }
  _inherits(TeamCard, _Component2);
  return _createClass(TeamCard, [{
    key: "handleScoreInc",
    value: function handleScoreInc(inc) {
      this.props.onScoreInc(inc);
    }
  }, {
    key: "render",
    value: function render() {
      var SHOW_SCORE_CHANGE_BUTTONS = false;
      var buttonsTop = [],
        buttonsBottom = [];
      for (var i = 0; i < 5; i++) {
        buttonsTop.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)(ScoreChangeButton, {
          key: i,
          val: i + 1,
          onClick: this.handleScoreInc
        }));
        buttonsBottom.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)(ScoreChangeButton, {
          key: i,
          val: -(i + 1),
          onClick: this.handleScoreInc
        }));
      }
      var scoreChangeButtons = SHOW_SCORE_CHANGE_BUTTONS ? [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: "buttons-top",
        className: "btn-group d-flex"
      }, buttonsTop), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: "buttons-bottom",
        className: "btn-group d-flex"
      }, buttonsBottom)] : null;
      var teamScore = /*#__PURE__*/(react_production_min_namespaceFn().createElement)(TeamScore, {
        key: "score",
        val: this.props.score,
        onChange: this.props.onScoreChange
      });
      var teamName = /*#__PURE__*/(react_production_min_namespaceFn().createElement)(TeamName, {
        key: "name",
        val: this.props.name,
        glow: this.props.glow,
        onChange: this.props.onNameChange
      });
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: "score-card",
        className: "row"
      }, this.props.isOnRight ? [teamScore, teamName] : [teamName, teamScore]), scoreChangeButtons);
    }
  }]);
}((react_production_min_namespaceFn().Component));
;
TeamCard.propTypes = {
  name: (prop_types_default()).string.isRequired,
  score: (prop_types_default()).string.isRequired,
  isOnRight: (prop_types_default()).bool.isRequired,
  glow: (prop_types_default()).bool.isRequired,
  onNameChange: (prop_types_default()).func.isRequired,
  onScoreChange: (prop_types_default()).func.isRequired,
  onScoreInc: (prop_types_default()).func.isRequired
};
/* harmony default export */ const components_TeamCard = (TeamCard);
;// ./src/js/Util.js
class Util {
	static Shuffle(arr) {
		for (let i = arr.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			const temp = arr[i];
			arr[i] = arr[j];
			arr[j] = temp;
		}
	}
	static GetRandomPermutation(len) {
		const arr = [];
		for (let i = 0; i < len; i++)
			arr.push(i);
		Util.Shuffle(arr);
		return arr;
	}
};

/* harmony default export */ const js_Util = (Util);

;// ./src/js/game/GameData.js


class TileData {
	constructor(jsonData) {
		// legacy
		if (typeof jsonData == 'string') {
			this.text = jsonData;
			return;
		}
		if ('text' in jsonData)
			this.text = jsonData.text;
		if ('audio' in jsonData)
			this.audio = jsonData.audio;
		if ('image' in jsonData)
			this.image = jsonData.image;
		if ('html' in jsonData)
			this.html = jsonData.html;
	}
};

class ConnectionsData {
	constructor(isSequence, jsonData) {
		this.isSequence = isSequence;
		this.solution = jsonData.solution;
		// Extra spellings the host is happy to take from the answer box.
		this.accepts = Array.isArray(jsonData.accepts) ? jsonData.accepts.slice(0) : [];
		this.data = jsonData.data.map((innerJson) =>
			new TileData(innerJson));
	}
};

class WallData {
	constructor(jsonData) {
		this.groups = jsonData.groups;
		for (const group of this.groups) {
			group.data = group.data.map((innerJson) =>
				new TileData(innerJson));
		}
		this.perm = ('perm' in jsonData) ?
			jsonData.perm : js_Util.GetRandomPermutation(16);
	}
};

class VowelsData {
	constructor(jsonData) {
		const makeClue = (word) => {
			let transformed = '';
			for (let i = 0; i < word.length; i++) {
				if ('aeiouy'.includes(word[i].toLowerCase()))
					continue;
				if (!/^[a-zA-Z]$/g.test(word[i]))
					continue;
				if (i != 0 && Math.floor(Math.random() * 3) == 0)
					transformed += ' ';
				transformed += word[i];
			}
			return transformed.toUpperCase();
		};
		this.desc = jsonData.desc;
		this.data = jsonData.data.map((data) => {
			if (typeof data === 'string') {
				// Legacy vowels data format
				return {
					clue: makeClue(data),
					solution: data
				};
			}
			if (!('clue' in data)) {
				return {
					clue: makeClue(data.solution),
					solution: data.solution,
					accepts: Array.isArray(data.accepts) ? data.accepts.slice(0) : []
				};
			}
			return data;
		});
	}
};

class GameData {
	constructor(jsonData) {
		// Any round may be missing: a game can be just a wall, or just the
		// vowels, so absent sections become empty lists rather than errors.
		this.meta = jsonData.meta ? jsonData.meta : {};
		this.connections = (jsonData.connections || []).map((innerJson) =>
			new ConnectionsData(false, innerJson));
		this.sequences = (jsonData.sequences || []).map((innerJson) =>
			new ConnectionsData(true, innerJson));
		this.walls = (jsonData.walls || []).map((innerJson) =>
			new WallData(innerJson));
		this.vowels = (jsonData.vowels || []).map((innerJson) =>
			new VowelsData(innerJson));
		if (!this.meta.disableShuffleConnections)
			js_Util.Shuffle(this.connections);
		if (!this.meta.disableShuffleSequences)
			js_Util.Shuffle(this.sequences);
		if (!this.meta.disableShuffleWalls)
			js_Util.Shuffle(this.walls);
	}
}

;// ./src/js/game/Mechanics.js
class Mechanics {
	static IndexToPoints(index) {
		return (index == 0) ? 5 : (4-index);
	}
};

/* harmony default export */ const game_Mechanics = (Mechanics);

;// ./src/js/components/Tile.jsx
function SetTileImageStyle(style, image) {
  var isOverlay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var backgroundModifier = isOverlay ? 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), ' : '';
  style.backgroundImage = backgroundModifier + 'url(' + image + ')';
  style.backgroundRepeat = 'no-repeat';
  style.backgroundPosition = 'center';
  style.backgroundSize = 'contain';
}
;// ./src/js/components/Connections.jsx
function Connections_typeof(o) { "@babel/helpers - typeof"; return Connections_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, Connections_typeof(o); }
function Connections_classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function Connections_defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, Connections_toPropertyKey(o.key), o); } }
function Connections_createClass(e, r, t) { return r && Connections_defineProperties(e.prototype, r), t && Connections_defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function Connections_toPropertyKey(t) { var i = Connections_toPrimitive(t, "string"); return "symbol" == Connections_typeof(i) ? i : i + ""; }
function Connections_toPrimitive(t, e) { if ("object" != Connections_typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = Connections_toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != Connections_typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function Connections_callSuper(t, o, e) { return o = Connections_getPrototypeOf(o), Connections_possibleConstructorReturn(t, Connections_isNativeReflectConstruct() ? Reflect.construct(o, e || [], Connections_getPrototypeOf(t).constructor) : o.apply(t, e)); }
function Connections_possibleConstructorReturn(t, e) { if (e && ("object" == Connections_typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return Connections_assertThisInitialized(t); }
function Connections_assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function Connections_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (Connections_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function Connections_getPrototypeOf(t) { return Connections_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, Connections_getPrototypeOf(t); }
function Connections_inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Connections_setPrototypeOf(t, e); }
function Connections_setPrototypeOf(t, e) { return Connections_setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, Connections_setPrototypeOf(t, e); }
;





var _ConnectionsTile = function ConnectionsTile(props) {
  var isOverlay = props.mode == _ConnectionsTile.MODE_OVERLAY;
  var hasImage = isOverlay || props.mode == _ConnectionsTile.MODE_PICTURE;
  var hasAudio = props.mode == _ConnectionsTile.MODE_MUSIC;
  var textOverride = props.mode == _ConnectionsTile.MODE_QUESTIONMARK ? '?' : props.mode == _ConnectionsTile.MODE_MUSIC ? "\uD834\uDD1E" : null;
  var hasText = isOverlay || textOverride || props.mode == _ConnectionsTile.MODE_TEXT;
  var text = textOverride != null ? textOverride : props.data.text;
  var textElem = textOverride != null ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h1", {
    style: {
      fontSize: 'clamp(40px, 12vw, 100px)'
    }
  }, text) : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h2", {
    style: {
      fontSize: 'clamp(14px, 4.6vw, 32px)'
    }
  }, text);
  var style = {
    height: '200px',
    overflowWrap: 'anywhere'
  };
  if (hasImage) SetTileImageStyle(style, props.data.image, isOverlay);
  var pictureDiv = /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "w-100 d-flex justify-content-center align-items-center conn-pic",
    style: style,
    dangerouslySetInnerHTML: props.mode == _ConnectionsTile.MODE_HTML ? {
      __html: props.data.html
    } : null
  }, hasText ? textElem : null);
  var audioElem = hasAudio && props.isActive ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("audio", {
    autoPlay: true,
    loop: true,
    src: props.data.audio
  }) : null;
  return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "col d-flex flex-column justify-content-center".concat(props.hidden ? ' invisible' : '')
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "progress position-relative".concat(props.timerHidden ? ' invisible' : ''),
    style: {
      margin: '10px 0px',
      height: '30px',
      backgroundColor: '#66e'
    }
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "progress-bar",
    style: {
      backgroundColor: '#448',
      transition: 'width .1s ease',
      width: "".concat(props.progressVal, "%")
    }
  }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    style: {
      position: 'absolute',
      right: '0',
      left: '0'
    }
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h4", {
    className: "text-light",
    style: {
      textShadow: '1px 1px #333'
    }
  }, props.points, " Points"))), pictureDiv, audioElem);
};
_ConnectionsTile.propTypes = {
  points: (prop_types_default()).number.isRequired,
  hidden: (prop_types_default()).bool.isRequired,
  timerHidden: (prop_types_default()).bool.isRequired,
  progressVal: (prop_types_default()).number.isRequired,
  data: prop_types_default().instanceOf(TileData).isRequired,
  mode: (prop_types_default()).number.isRequired,
  isActive: (prop_types_default()).bool.isRequired
};
_ConnectionsTile.MODE_PICTURE = 0;
_ConnectionsTile.MODE_TEXT = 1;
_ConnectionsTile.MODE_OVERLAY = 2;
_ConnectionsTile.MODE_QUESTIONMARK = 3;
_ConnectionsTile.MODE_MUSIC = 4;
_ConnectionsTile.MODE_HTML = 5;
var ConnectionsPanel = /*#__PURE__*/function (_Component) {
  function ConnectionsPanel(props) {
    Connections_classCallCheck(this, ConnectionsPanel);
    return Connections_callSuper(this, ConnectionsPanel, [props]);
  }
  Connections_inherits(ConnectionsPanel, _Component);
  return Connections_createClass(ConnectionsPanel, [{
    key: "getTileType",
    value: function getTileType(data, isRevealed) {
      if ('audio' in data) return isRevealed ? _ConnectionsTile.MODE_TEXT : _ConnectionsTile.MODE_MUSIC;else if ('image' in data) return !data.isSequence && isRevealed ? _ConnectionsTile.MODE_OVERLAY : _ConnectionsTile.MODE_PICTURE;else if ('html' in data) return _ConnectionsTile.MODE_HTML;else return _ConnectionsTile.MODE_TEXT;
    }
  }, {
    key: "render",
    value: function render() {
      var tiles = [];
      var data = this.props.data;
      for (var i = 0; i < 4; i++) {
        var points = game_Mechanics.IndexToPoints(i);
        var lastInSequence = data.isSequence && i == 3;
        var atSecondLast = this.props.index == 2;
        var hidden = !this.props.isRevealed && i > this.props.index && !(atSecondLast && lastInSequence);
        var type = lastInSequence && !this.props.isRevealed ? _ConnectionsTile.MODE_QUESTIONMARK : this.getTileType(data.data[i], this.props.isRevealed);
        var isActive = this.props.isActive && this.props.index == i;
        tiles.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)(_ConnectionsTile, {
          key: i,
          points: points,
          data: data.data[i],
          hidden: hidden,
          timerHidden: i != this.props.index,
          progressVal: this.props.progressVal,
          mode: type,
          isActive: isActive
        }));
      }
      return [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: "tiles",
        className: "row flex-fill"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col d-flex flex-column justify-content-center"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, tiles), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col".concat(this.props.isRevealed ? '' : ' invisible'),
        style: {
          color: 'midnightblue'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h3", null, data.solution)))))];
    }
  }]);
}((react_production_min_namespaceFn().Component));
;
ConnectionsPanel.propTypes = {
  data: prop_types_default().instanceOf(ConnectionsData).isRequired,
  index: (prop_types_default()).number.isRequired,
  progressVal: (prop_types_default()).number.isRequired,
  isRevealed: (prop_types_default()).bool.isRequired,
  isActive: (prop_types_default()).bool.isRequired
};
/* harmony default export */ const Connections = (ConnectionsPanel);
;// ./src/fonts/Gardiner-reduced.ttf
/* harmony default export */ const Gardiner_reduced = (__webpack_require__.p + "fonts/Gardiner-reduced.ttf");
;// ./src/js/components/Choose.jsx




var _ChoosePanel = function ChoosePanel(props) {
  var rows = [];
  var numColumns = props.numChoices == 2 ? 1 : 3;
  var numRows = Math.ceil(props.numChoices / numColumns);
  for (var i = 0; i < numRows; i++) {
    var row = [];
    var _loop = function _loop() {
      var index = i * numColumns + j;
      if (index >= props.numChoices) {
        return 1; // break
      }
      var disabled = props.chosen.includes(index);
      var handleClick = function handleClick(e) {
        e.target.blur();
        props.onClick(index);
      };
      var hieroglyphIndex = index % _ChoosePanel.HIEROGLYPHS.length;
      if (props.numChoices == 2) {
        hieroglyphIndex = i == 0 ? 1 : 4;
      }
      row.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: j,
        className: "col p-0 m-1",
        style: {
          maxWidth: numColumns == 3 ? 'calc(33% - .5rem)' : undefined
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-dark m-0 p-0 w-100".concat(disabled ? ' disabled' : ''),
        onClick: handleClick,
        style: {
          backgroundColor: 'navy'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h1", {
        style: {
          fontSize: 'clamp(34px, 11vw, 100px)',
          fontFamily: 'Gardiner'
        }
      }, _ChoosePanel.HIEROGLYPHS[hieroglyphIndex]))));
    };
    for (var j = 0; j < numColumns; j++) {
      if (_loop()) break;
    }
    rows.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      key: i,
      className: "row w-100"
    }, row));
  }
  return [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    key: "buttons",
    className: "container align-self-center choose-wrap".concat(props.numChoices == 2 ? ' two' : '', " flex-fill d-flex flex-column justify-content-center align-items-center")
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "container"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h1", null, props.header)), rows)];
};
_ChoosePanel.propTypes = {
  numChoices: (prop_types_default()).number.isRequired,
  header: (prop_types_default()).string.isRequired,
  chosen: prop_types_default().arrayOf((prop_types_default()).number.isRequired).isRequired,
  onClick: (prop_types_default()).func.isRequired
};
_ChoosePanel.HIEROGLYPHS = ["\uD80C\uDDCC", "\uD80C\uDCED", "\uD80C\uDF9B", "\uD80C\uDD91", "\uD80C\uDE17", "\uD80C\uDC80",
// Extended set... picked randomly from the set of Unicode hieroglyphs
"\uD80C\uDCFD", "\uD80C\uDF70", "\uD80C\uDD03", "\uD80C\uDDEC", "\uD80C\uDDD6", "\uD80C\uDF8B"];
/* harmony default export */ const Choose = (_ChoosePanel);
;// ./src/js/components/Wall.jsx
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
;



var _WallPanel = function WallPanel(props) {
  var foundPerm = [];
  var mainPerm = props.data.perm.filter(function (index) {
    return !props.found.includes(Math.trunc(index / 4));
  });
  var _loop = function _loop(i) {
    _callSpread(foundPerm.push, foundPerm, _toConsumableArray(props.data.perm.filter(function (index) {
      return Math.trunc(index / 4) == props.found[i];
    })));
  };
  for (var i = 0; i < props.found.length; i++) {
    _loop(i);
  }
  // The groups whose connection has been named or passed on. Each one's
  // solution is printed under its own row, so the wall explains itself: the
  // four groups used to be named one at a time in a single line at the
  // bottom, which a game that is only a wall never reached.
  var asked = props.asked || [];
  var rows = [];
  for (var _i = 0; _i < 4; _i++) {
    var cols = [];
    for (var j = 0; j < 4; j++) {
      var found = _i < props.found.length;
      var index = found ? foundPerm[_i * 4 + j] : mainPerm[(_i - props.found.length) * 4 + j];
      var btnColor = props.selected.includes(index) ? 'btn-dark' : found ? _WallPanel.btnColors[_i] : 'btn-light';
      var handleClick = function (index) {
        return function (e) {
          e.target.blur();
          props.onClick(index);
        };
      }(index);
      var clue = props.data.groups[Math.trunc(index / 4)].data[index % 4];
      // Every row keeps its colour while the connections are being
      // named: the rows already answered are the ones being read, so
      // nothing is faded. The row being asked for is ringed instead.
      var btnStyle = {};
      if (_i == props.index && _i < props.found.length) btnStyle.outline = '3px solid #212529';
      if ('image' in clue) SetTileImageStyle(btnStyle, clue.image);
      cols.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: j,
        className: "col d-flex justify-content-center align-items-center px-0 wall-col"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-lg w-100 h-100 ".concat(btnColor),
        onClick: handleClick,
        style: btnStyle,
        dangerouslySetInnerHTML: 'html' in clue ? {
          __html: clue.html
        } : null
      }, 'text' in clue ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h2", {
        className: "mb-0 wall-clue",
        style: {
          fontSize: 'clamp(10px, 3.6vw, 32px)',
          lineHeight: '1.12'
        }
      }, clue.text) : null)));
    }
    // The group's own solution, under its own four tiles, once its
    // connection has been named or passed on — or all four at once when
    // the wall is revealed. A row not explained yet gives nothing away.
    var group = _i < props.found.length ? props.found[_i] : null;
    var explained = group != null && (props.isRevealed || asked.includes(group));
    rows.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      key: _i,
      className: "d-flex flex-column flex-fill w-100"
    }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      className: "row flex-fill w-100 align-self-center wall-row"
    }, cols), !explained ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      className: "row"
    }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      className: "col"
    }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
      className: "mb-0",
      style: {
        color: 'midnightblue',
        fontSize: 'clamp(11px, 2.6vw, 18px)'
      }
    }, props.data.groups[group].solution)))));
  }
  var numLives = props.lives == undefined ? 3 : props.lives;
  var strikesFrom = props.livesFrom == undefined ? 2 : props.livesFrom;
  var strikes = [];
  var strikeToken = /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h3", {
    className: "mb-0 text-danger"
  }, "\u2717");
  var isCustomLifeToken = 'lifeToken' in props && props.lifeToken;
  var isCustomTextLifeToken = isCustomLifeToken && 'text' in props.lifeToken;
  var isCustomHtmlLifeToken = isCustomLifeToken && 'html' in props.lifeToken;
  var isCustomImageLifeToken = isCustomLifeToken && 'image' in props.lifeToken;
  var lifeTokenText = isCustomLifeToken && 'text' in props.lifeToken ? props.lifeToken.text : "\u03C0";
  var hasLifeTokenText = !isCustomLifeToken || isCustomTextLifeToken;
  var lifeToken = hasLifeTokenText ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h3", {
    className: "d-flex align-items-center justify-content-center mb-0 text-info"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("b", null, lifeTokenText)) : null;
  var lifeTokenStyle = {
    flex: 1
  };
  var strikeTokenStyle = {
    flex: 1
  };
  if (isCustomImageLifeToken) {
    SetTileImageStyle(lifeTokenStyle, props.lifeToken.image);
  }
  for (var _i2 = 0; _i2 < numLives; _i2++) {
    var isStrike = props.strikes > _i2;
    var isCustomHtml = !isStrike && isCustomHtmlLifeToken;
    strikes.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
      key: _i2,
      style: isStrike ? strikeTokenStyle : lifeTokenStyle,
      className: "d-flex align-items-center justify-content-center",
      dangerouslySetInnerHTML: isCustomHtml ? {
        __html: props.lifeToken.html
      } : null
    }, isCustomHtml ? null : isStrike ? strikeToken : lifeToken));
  }
  var strikesVisible = props.found.length >= strikesFrom;
  rows.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    key: 'stats',
    className: "row"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "col d-flex align-items-center mt-1"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "d-flex justify-content-around align-items-stretch h-100".concat(strikesVisible ? '' : ' invisible'),
    style: {
      width: '120px'
    }
  }, strikes), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "progress position-relative flex-fill ml-2",
    style: {
      margin: '10px 0px',
      backgroundColor: '#66e'
    }
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "progress-bar",
    style: {
      backgroundColor: '#448',
      transition: 'width .1s ease',
      width: "".concat(props.progressVal, "%")
    }
  })), props.skillLabel ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "ml-2 text-muted align-self-center",
    style: {
      whiteSpace: 'nowrap'
    }
  }, props.skillLabel) : null)));
  return rows;
};
_WallPanel.btnColors = ['btn-success', 'btn-danger', 'btn-warning', 'btn-info'];
_WallPanel.propTypes = {
  index: (prop_types_default()).number.isRequired,
  progressVal: (prop_types_default()).number.isRequired,
  selected: prop_types_default().arrayOf((prop_types_default()).number.isRequired).isRequired,
  found: prop_types_default().arrayOf((prop_types_default()).number.isRequired).isRequired,
  strikes: (prop_types_default()).number.isRequired,
  lives: (prop_types_default()).number,
  livesFrom: (prop_types_default()).number,
  skillLabel: (prop_types_default()).string,
  isRevealed: (prop_types_default()).bool.isRequired,
  asked: prop_types_default().arrayOf((prop_types_default()).number),
  onClick: (prop_types_default()).func.isRequired
};
/* harmony default export */ const Wall = (_WallPanel);
;// ./src/js/components/Vowels.jsx




var VowelsPanel = function VowelsPanel(props) {
  var text = props.isRevealed ? props.data.data[props.index].solution : props.data.data[props.index].clue;
  return [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    key: "tiles",
    className: "row flex-fill"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "col d-flex flex-column justify-content-center"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "container"
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h3", {
    className: "text-muted"
  }, props.data.desc)), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
    className: "container".concat(props.showPuzzle ? '' : ' invisible')
  }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h1", null, text))))];
};
VowelsPanel.propTypes = {
  data: prop_types_default().instanceOf(VowelsData).isRequired,
  showPuzzle: (prop_types_default()).bool.isRequired,
  index: (prop_types_default()).number.isRequired,
  isRevealed: (prop_types_default()).bool.isRequired
};
/* harmony default export */ const Vowels = (VowelsPanel);
;// ./src/js/components/GamepadsConfig.jsx
function GamepadsConfig_typeof(o) { "@babel/helpers - typeof"; return GamepadsConfig_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, GamepadsConfig_typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || GamepadsConfig_unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = GamepadsConfig_unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e["return"]; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function GamepadsConfig_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return GamepadsConfig_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? GamepadsConfig_arrayLikeToArray(r, a) : void 0; } }
function GamepadsConfig_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function GamepadsConfig_defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, GamepadsConfig_toPropertyKey(o.key), o); } }
function GamepadsConfig_createClass(e, r, t) { return r && GamepadsConfig_defineProperties(e.prototype, r), t && GamepadsConfig_defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function GamepadsConfig_toPropertyKey(t) { var i = GamepadsConfig_toPrimitive(t, "string"); return "symbol" == GamepadsConfig_typeof(i) ? i : i + ""; }
function GamepadsConfig_toPrimitive(t, e) { if ("object" != GamepadsConfig_typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = GamepadsConfig_toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != GamepadsConfig_typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function GamepadsConfig_classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
;


var GamepadsConfig_Gamepad = /*#__PURE__*/GamepadsConfig_createClass(function Gamepad(index, teamId) {
  GamepadsConfig_classCallCheck(this, Gamepad);
  this.index = index;
  this.teamId = teamId;
  this.buzzed = null;
});
;
var GamepadsConfig = function GamepadsConfig(props) {
  var icons = [];
  if (props.gamepads.length == 0) return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
    className: "text-left px-1"
  }, "No buzzers connected!");
  icons.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
    className: "text-left px-1 mb-1",
    key: "header"
  }, "Buzzers detected (click to change team assignment):"));
  var _iterator = _createForOfIteratorHelper(props.gamepads.entries()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        index = _step$value[0],
        g = _step$value[1];
      var handleClick = function (index) {
        return function (e) {
          e.target.blur();
          props.onClick(index);
        };
      }(index);
      var buzzed = g.buzzed != null && new Date().getTime() - g.buzzed < BUZZ_TEST_TIMEOUT;
      var btnColor = !buzzed ? 'btn-light' : g.teamId == 0 ? 'btn-success' : 'btn-danger';
      icons.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        className: "mx-1 btn ".concat(btnColor),
        key: g.index,
        onClick: handleClick
      }, g.teamId == 0 ? 'Left Team' : 'Right Team'));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", null, icons);
};
GamepadsConfig.propTypes = {
  gamepads: prop_types_default().arrayOf(prop_types_default().instanceOf(GamepadsConfig_Gamepad)),
  onClick: (prop_types_default()).func
};
/* harmony default export */ const components_GamepadsConfig = (GamepadsConfig);
;// ./src/js/game/TimerUI.js


class TimerUI {
	constructor(maxTime) {
		this.text = null;
		this.start = null;
		this.stop = null;
		this.currTime = new Date().getTime();
		this.maxTime = maxTime;

		// this is necessary to convince Chrome to re-render progress bars
		this.progressRenderCounter = 0;
		this.progressVal = this.recalcProgressVal();
	}
	isStarted() {
		return this.start != null;
	}
	isStopped() {
		return this.stop != null;
	}
	isDirty() {
		return this.text != null;
	}
	isValid() {
		return !this.isDirty() || (this.parseText() != null);
	}
	isRunning() {
		return this.isStarted() && !this.isStopped() && !this.isDirty();
	}
	parseText() {
		return TimerUI.ParseText(this.text);
	}
	getTimeUsed() {
		if (!this.isDirty()) {
			if (!this.start)
				return 0;
			if (this.stop)
				return this.stop - this.start;
			return new Date().getTime() - this.start;
		}
		const val = this.parseText();
		if (val == null)
			return null;
		return this.maxTime - val * 1000;
	}
	getTimeLeft() {
		const timeUsed = this.getTimeUsed();
		if (timeUsed == null)
			return null;
		return this.maxTime - this.getTimeUsed();
	}
	isExpired() {
		return this.getTimeLeft() <= 0;
	}
	getText() {
		if (this.isDirty())
			return this.text;
		let timeLeft = this.getTimeLeft();
		if (timeLeft == null || timeLeft < 0)
			timeLeft = 0;
		const timeLeftSeconds = Math.trunc(timeLeft / 1000);
		const timeLeftMinutes = Math.trunc(timeLeftSeconds / 60);
		const timeLeftSecondsText = (timeLeftSeconds % 60).toString();
		const timeLeftSecondsPadded = timeLeftSecondsText.padStart(2, '0');
		return `${timeLeftMinutes}:${timeLeftSecondsPadded}`;
	}
	recalcProgressVal() {
		return this.getTimeUsed() / this.maxTime * 100;
	}
	getResetProgressRenderCounter() {
		return immutability_helper_default()()(this, {
			progressRenderCounter: { $set: 0 },
			progressVal: { $set: this.recalcProgressVal() }
		});
	}
	getUpdateCurrTime() {
		const currTimeUpdated = immutability_helper_default()()(this, {
			currTime: { $set: new Date().getTime() },
			progressRenderCounter: { $set: this.progressRenderCounter + 1 }
		});
		if (currTimeUpdated.progressRenderCounter == 2)
			return currTimeUpdated.getResetProgressRenderCounter();
		else
			return currTimeUpdated;
	}
	getStart() {
		const timeUsed = this.getTimeUsed();
		if (timeUsed == null) {
			console.error('Time used null.');
			return this;
		}
		const newStart = new Date().getTime() - timeUsed;
		return immutability_helper_default()()(this, {
			text: { $set: null },
			stop: { $set: null },
			start: { $set: newStart }
		}).getResetProgressRenderCounter();
	}
	getStop() {
		return immutability_helper_default()()(this, {
			stop: { $set: new Date().getTime() }
		}).getResetProgressRenderCounter();
	}
	getChange(newVal) {
		return immutability_helper_default()()(this, {
			text: { $set: newVal }
		}).getResetProgressRenderCounter();
	}
};
TimerUI.ParseText = (val) => {
	const match = /^([0-9])\:([0-9]+)$/g.exec(val);
	if (match == null)
		return null;
	const minutes = parseInt(match[1]);
	const seconds = parseInt(match[2]);
	if (seconds >= 60)
		return null;
	const timeLeft = minutes * 60 + seconds;
	return timeLeft;
};

/* harmony default export */ const game_TimerUI = (TimerUI);

;// ./src/js/game/GameState.js




const CONNECTIONS_TIMEOUT = 40 * 1000;
const WALL_TIMEOUT = 2.5 * 60 * 1000;
const WALL_WRONG_GUESS_TIMEOUT = 0.5 * 1000;
const VOWELS_TIMEOUT = 2.5 * 60 * 1000;

// Skill levels decide how forgiving a round is: how long its clock runs, how
// many wrong guesses the wall allows, and whether those guesses count from the
// first attempt or only once the wall is half solved. A game names one in
// meta.skill and the launcher can override it, so the same wall can be played
// at another level without editing the file.

// The three levels, and what each one changes. 'livesFrom' is the number of
// groups that must be found before a wrong guess starts costing a life: 2 keeps
// the opening exploratory guesses free (the original behaviour), 0 is strict.
const SKILL_LEVELS = {
	easy: {
		label: 'Easy',
		time: 5 * 60 * 1000,
		lives: 5,
		livesFrom: 2,
		revealCompletes: true,
		blurb: 'Five minutes on the clock and five wrong guesses, which start ' +
			'counting once you have found two groups. Reveal finishes the wall.'
	},
	standard: {
		label: 'Standard',
		time: WALL_TIMEOUT,
		lives: 3,
		livesFrom: 2,
		revealCompletes: true,
		blurb: 'Two and a half minutes and three wrong guesses, which start ' +
			'counting once you have found two groups. Reveal finishes the wall.'
	},
	hard: {
		label: 'Hard',
		time: 90 * 1000,
		lives: 2,
		livesFrom: 0,
		revealCompletes: false,
		blurb: 'Ninety seconds and only two wrong guesses, counting from your ' +
			'first attempt. Reveal will not finish the wall for you.'
	}
};
const DEFAULT_SKILL = 'standard';

// Canonical stage identifiers, in the order they are played.
const STAGE_ORDER = ['connections', 'sequences', 'wall', 'vowels'];

// Accept the singular and plural spellings for the round names.
function normaliseStageName(name) {
	if (typeof name != 'string')
		return null;
	switch (name.trim().toLowerCase()) {
		case 'connection':
		case 'connections':
			return 'connections';
		case 'sequence':
		case 'sequences':
			return 'sequences';
		case 'wall':
		case 'walls':
			return 'wall';
		case 'vowel':
		case 'vowels':
			return 'vowels';
		default:
			return null;
	}
}

class GameState {
	constructor(game) {
		this.game = game,
		this.teams = [{
			name: (this.getNumTeams() == 1) ? 'Player' : 'Enter Team Name',
			score: '0'
		}, {
			name: 'Enter Team Name',
			score: '0'
		}];
		this.turn = 0;
		this.stage = this.getDefaultStage();
		// The vowels round has no chooser — its first screen is the category,
		// which is what the host reads out — so a game that is only the vowels
		// must open there. Every other round opens on its board.
		this.substage = GameState.GetOpeningSubstage(this.stage);
		// A round with a chooser is given its clock when a puzzle is chosen.
		// The vowels round has no chooser, so without this its clock would be
		// zero long and the round would not be timed at all. It is left
		// stopped here and started by the first Next (see getNext): a live
		// table builds the game when the table is opened, and a clock running
		// from that moment would be part spent before the other player joined.
		this.timer = new game_TimerUI(
			(this.substage == GameState.SUBSTAGE_CATEGORY) ?
				this.getTimeout() : 0);
		this.puzzleIndex = 0;
		this.clueIndex = 0;
		this.isRevealed = false;
		this.wall = {
			numStrikes: 0,
			selected: [],
			found: [],
			wallPoints: 0,
			wrongGuessPenalty: null,
			// groups whose connection has already been asked for
			askedConnections: []
		};
		// every score change, in order: { team, points, round, label }
		this.scoreLog = [];
		this.chosen = [];
		// { round name: [puzzle indices played] } — 'chosen' only covers the
		// round in front of them, which cannot say whether the game is over.
		this.played = {};
	}
	// The points from the games already played in this sitting. They travel
	// in the spec (meta.carried), so every device at a table counts the same
	// and a device that joins late reads them there; the game in front of
	// them still keeps its own score. Nothing is carried until a game is
	// handed on (see Main.advanceToNextGame), so a game opened fresh from
	// the launcher starts everybody at nothing.
	getCarriedTotals() {
		const meta = this.game.meta || {};
		const raw = Array.isArray(meta.carried) ? meta.carried : [];
		return [parseInt(raw[0]) || 0, parseInt(raw[1]) || 0];
	}
	// This game plus everything before it: what the scores are read as.
	getRunningTotals() {
		const carried = this.getCarriedTotals();
		const totals = this.getTotals();
		return [carried[0] + totals[0], carried[1] + totals[1]];
	}
	// How many teams are playing: 1 for a solo attempt at the puzzles, 2 for the
	// usual head-to-head. Set with meta.teams or meta.singleTeam.
	getNumTeams() {
		const meta = this.game.meta || {};
		if (meta.singleTeam)
			return 1;
		if (meta.teams != undefined) {
			const n = Number(meta.teams);
			if (n === 1)
				return 1;
		}
		return 2;
	}
	// ---- the wall's connections -------------------------------------------
	// Once a group is resolved — found by the team, or filled in by Reveal —
	// the wall asks for the connection behind it. Naming it is worth extra
	// points, which meta.wallCategoryBonus can change (0 turns it off).
	getWallConnectionBonus() {
		const meta = this.game.meta || {};
		if (meta.wallCategoryBonus == undefined)
			return 2;
		const bonus = Number(meta.wallCategoryBonus);
		return isNaN(bonus) ? 2 : bonus;
	}
	// The resolved group whose connection has not been asked for yet, if any.
	getPendingWallGroup() {
		if (this.stage != GameState.STAGE_WALL ||
				this.substage != GameState.SUBSTAGE_MAIN)
			return null;
		// Naming the connections is the last thing a wall asks for, not
		// something to do as each group lands: the box opens when the wall has
		// been solved (or revealed for them) or when its clock has run out.
		if (this.wall.found.length != 4 && !this.isWallTimeUp())
			return null;
		const asked = this.wall.askedConnections || [];
		for (const group of this.wall.found) {
			if (!asked.includes(group))
				return group;
		}
		return null;
	}
	getWallConnectionAnswers() {
		const group = this.getPendingWallGroup();
		if (group == null)
			return [];
		const wall = this.game.walls[this.puzzleIndex];
		const resolved = wall ? wall.groups[group] : null;
		if (!resolved)
			return [];
		return [resolved.solution].concat(resolved.accepts || []);
	}
	// Grade a named connection and, if it is acceptable, pay the bonus.
	getWallConnectionCheck(text) {
		const group = this.getPendingWallGroup();
		if (group == null)
			return this;
		const ok = GameState.IsAnswerAcceptable(text,
			this.getWallConnectionAnswers());
		const bonus = this.getWallConnectionBonus();
		const paid = (ok && bonus > 0) ?
			this.getIncScore(this.turn, bonus, 'connection named') : this;
		return paid.getMarkWallConnection(group);
	}
	// Give up on this connection without answering it.
	getWallConnectionSkip() {
		const group = this.getPendingWallGroup();
		if (group == null)
			return this;
		return this.getMarkWallConnection(group);
	}
	getMarkWallConnection(group) {
		const asked = (this.wall.askedConnections || []).slice(0);
		if (!asked.includes(group))
			asked.push(group);
		return immutability_helper_default()()(this, {
			wall: { askedConnections: { $set: asked } }
		});
	}
	// ---- who marks the answers --------------------------------------------
	// A game either has a game master, who approves answers with the tick and
	// cross, or it is automatic: those buttons are hidden and the typed answer
	// is the only way to answer, so no team marks its own work. meta.gm picks;
	// the default is a game master, which is how every game behaved before.
	hasGameMaster() {
		const meta = this.game.meta || {};
		// Automatic is the default: no game master, so nobody marks their own
		// work and the typed answer is what counts. A game that wants a host
		// judging sets meta.gm, and the launcher overrides either way.
		return (meta.gm == undefined) ? false : !!meta.gm;
	}
	// The skill level in force. meta.skill names one of SKILL_LEVELS; anything
	// missing or unrecognised falls back to the default rather than failing.
	getSkillName() {
		const meta = this.game.meta || {};
		const want = String(meta.skill == undefined ?
			DEFAULT_SKILL : meta.skill).trim().toLowerCase();
		return (want in SKILL_LEVELS) ? want : DEFAULT_SKILL;
	}
	getSkill() {
		return Object.assign({ name: this.getSkillName() },
			SKILL_LEVELS[this.getSkillName()]);
	}
	// ---- typed answers ----------------------------------------------------
	// Connections, Sequences and Vowels can be answered by typing as well as by
	// the host's ear. The box is live exactly when the tick and cross are, and
	// on those rounds only: a wall is clicked, not spelled.
	isAnswerBoxEnabled() {
		if (this.stage == GameState.STAGE_WALL)
			return this.getPendingWallGroup() != null;
		if (!this.isCorrectWrongEnabled())
			return false;
		return this.isConnectionsTypeStage() ||
			this.stage == GameState.STAGE_VOWELS;
	}
	// What the player is being asked for, plus any extra spellings the game is
	// willing to take (a puzzle may carry an "accepts" list).
	getCurrentAnswers() {
		if (this.stage == GameState.STAGE_WALL)
			return this.getWallConnectionAnswers();
		if (this.isConnectionsTypeStage()) {
			const list = (this.stage == GameState.STAGE_SEQUENCES) ?
				this.game.sequences : this.game.connections;
			const puzzle = list[this.puzzleIndex];
			if (!puzzle)
				return [];
			return [puzzle.solution].concat(puzzle.accepts || []);
		}
		if (this.stage == GameState.STAGE_VOWELS) {
			const category = this.game.vowels[this.puzzleIndex];
			const item = category ? category.data[this.clueIndex] : null;
			if (!item)
				return [];
			return [item.solution].concat(item.accepts || []);
		}
		return [];
	}
	// The solution of the puzzle in front of them, for the score log.
	getCurrentSolutionText() {
		const answers = this.getCurrentAnswers();
		return answers.length > 0 ? answers[0] : '';
	}
	// ---- how far through the game they are --------------------------------
	getRecordPlayed() {
		const name = this.getStageName(this.stage);
		if (!name)
			return this;
		const played = Object.assign({}, this.played);
		const list = (played[name] || []).slice(0);
		if (!list.includes(this.puzzleIndex))
			list.push(this.puzzleIndex);
		played[name] = list;
		return immutability_helper_default()()(this, { played: { $set: played } });
	}
	getPlayedCount(stage) {
		return ((this.played || {})[stage.name] || []).length;
	}
	// Every round this game plays, and every puzzle in each of them, has been
	// played. A wall counts only once its four groups are in, not when it is
	// merely opened.
	// The wall's clock has run out. The wall is over — no more tiles — and what
	// is left is naming the connections of the groups they did find.
	isWallTimeUp() {
		if (this.stage != GameState.STAGE_WALL)
			return false;
		return this.getTimeout() != 0 && this.timer.isExpired();
	}
	// The vowels round's clock has run out. The round is over: no more clues
	// and no more buzzing, and what is left is the score.
	isVowelsTimeUp() {
		if (this.stage != GameState.STAGE_VOWELS)
			return false;
		return this.getTimeout() != 0 && this.timer.isExpired();
	}
	// The round on screen is over because its clock took the rest of it.
	// Only the vowels round ends this way: the wall keeps its tiles and
	// asks for the connections, and the other rounds are not timed.
	isStageTimeUp() {
		return this.isVowelsTimeUp();
	}
	// The vowels round, out of time: the clue that was up is shown with its
	// answer, and there is nothing left to buzz or to type.
	getVowelsRoundOver() {
		return immutability_helper_default()()(this, {
			substage: { $set: GameState.SUBSTAGE_MAIN },
			isRevealed: { $set: true }
		});
	}
	// The screen a round opens on: the vowels round announces its category
	// first, and every other round opens on its board of puzzles.
	static GetOpeningSubstage(stage) {
		return (stage == GameState.STAGE_VOWELS) ?
			GameState.SUBSTAGE_CATEGORY : GameState.SUBSTAGE_CHOOSE;
	}
	// The round on screen, finished: every puzzle in it has been played.
	isStageComplete() {
		const stage = this.getAllStages().find((s) => s.id == this.stage);
		if (!stage || stage.count == 0)
			return false;
		// A round whose clock ran out is over, however far into it they
		// got: the vowels round has no other way to finish.
		return this.isStageTimeUp() ||
			this.getPlayedCount(stage) >= stage.count;
	}
	// The wall still has a connection to ask for: a resolved group whose
	// connection has not been named or passed on yet.
	isWallAsking() {
		return this.getPendingWallGroup() != null;
	}
	// The board a game ends on. A game that is only the wall ends on the
	// wall, because that is where its four groups are explained — one by one,
	// as their connections are named — so the wall must not be taken away at
	// the moment the last group lands. Every other game ends on the scores.
	endsOnTheWall() {
		return this.stage == GameState.STAGE_WALL &&
			this.substage != GameState.SUBSTAGE_CHOOSE &&
			this.isGameComplete() && !this.isWallAsking();
	}
	// The puzzle on screen, finished: answered, or a wall with all four groups
	// in. This is what tells the Turn button there is nothing left to turn.
	isPuzzleFinished() {
		if (this.stage == GameState.STAGE_WALL)
			return this.wall.found.length == 4;
		return this.isRevealed;
	}
	isGameComplete() {
		const stages = this.getEnabledStages();
		if (stages.length == 0)
			return false;
		// A round whose clock has run out is over, and it is the round on
		// screen — the vowels round, which has no other way to finish.
		return stages.every((s) =>
			(this.isStageTimeUp() && s.id == this.stage) ||
			this.getPlayedCount(s) >= s.count);
	}
	// Every round the game file contains, in play order.
	getAllStages() {
		return [
			{ id: GameState.STAGE_CONNECTIONS, name: 'connections', count: this.game.connections.length },
			{ id: GameState.STAGE_SEQUENCES, name: 'sequences', count: this.game.sequences.length },
			{ id: GameState.STAGE_WALL, name: 'wall', count: this.game.walls.length },
			{ id: GameState.STAGE_VOWELS, name: 'vowels', count: this.game.vowels.length },
		];
	}
	// The rounds actually being played: those with content, narrowed further by
	// meta.stages when it is given. This is what lets a game be just the wall.
	getEnabledStages() {
		const stages = this.getAllStages().filter((s) => s.count > 0);
		const want = (this.game.meta || {}).stages;
		if (Array.isArray(want) && want.length > 0) {
			const names = want.map(normaliseStageName).filter((n) => n != null);
			const filtered = stages.filter((s) => names.includes(s.name));
			if (filtered.length > 0)
				return filtered;
		}
		return stages;
	}
	getStageName(stage) {
		const found = this.getAllStages().find((s) => s.id == stage);
		return found ? found.name : null;
	}
	getDefaultStage() {
		const stages = this.getEnabledStages();
		return (stages.length > 0) ? stages[0].id : GameState.STAGE_CONNECTIONS;
	}
	getChangeTeamName(teamId, newVal) {
		return immutability_helper_default()()(this, {
			teams: { [teamId]: { name: { $set: newVal } } }
		});
	}
	getChangeScore(teamId, newVal) {
		return immutability_helper_default()()(this, {
			teams: { [teamId]: { score: { $set: newVal } } }
		});
	}
	getIncScore(teamId, inc, label) {
		const score = (parseInt(this.teams[teamId].score) + inc).toString();
		const entry = {
			team: teamId,
			points: inc,
			round: this.getStageName(this.stage) || '',
			label: label || ''
		};
		return immutability_helper_default()()(this.getChangeScore(teamId, score), {
			scoreLog: { $push: [entry] }
		});
	}
	// The points won so far, per team.
	getTotals() {
		return this.teams.map((t) => parseInt(t.score) || 0);
	}
	getTimeout() {
		switch (this.stage) {
			case GameState.STAGE_CONNECTIONS: {
				return (this.game.meta.connectionsTimeLimit != undefined) ?
					this.game.meta.connectionsTimeLimit : CONNECTIONS_TIMEOUT;
			}
			case GameState.STAGE_SEQUENCES: {
				return (this.game.meta.sequencesTimeLimit != undefined) ?
					this.game.meta.sequencesTimeLimit : CONNECTIONS_TIMEOUT;
			}
			case GameState.STAGE_WALL: {
				// An explicit number wins, unless the skill level is the one
				// doing the talking: the launcher drops wallsTimeLimit when the
				// host picks a level, so that level's clock applies.
				if (this.game.meta.wallsTimeLimit != undefined)
					return this.game.meta.wallsTimeLimit;
				return this.getSkill().time;
			}
			case GameState.STAGE_VOWELS: {
				return (this.game.meta.vowelsTimeLimit != undefined) ?
					this.game.meta.vowelsTimeLimit : VOWELS_TIMEOUT;
			}
			default: {
				throw new Error(`unrecognized stage ${this.stage}`);
			}
		}
	}
	getResetTimer() {
		const timeout = this.getTimeout();
		return immutability_helper_default()()(this, {
			timer: { $set: new game_TimerUI(timeout) }
		});
	}
	getStartTimer() {
		if (!this.timer.isValid())
			return this;
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getStart() }
		});
	}
	getStopTimer() {
		if (!this.timer.isRunning())
			return this;
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getStop() }
		});
	}
	getChangeTimer(newVal) {
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getChange(newVal) }
		});
	}
	getChangeTurn() {
		if (this.getNumTeams() < 2)
			return this;
		return immutability_helper_default()()(this, {
			turn: { $set: (this.turn + 1) % 2 }
		});
	}
	// The Turn button, three jobs in order:
	//   * at the board with the round finished there is nothing left to turn
	//     over, so it moves the game on to the next round;
	//   * a puzzle that has already been finished (answered, or a wall with its
	//     four groups in) hands over at the chooser instead, so the team coming
	//     on sees the list with the played ones greyed out — the answer itself
	//     has already settled whose turn the next puzzle is;
	//   * otherwise it simply hands the go to the other team.
	getTurn() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE)
			return (this.isNextEnabled() && this.isStageComplete()) ?
				this.getNext() : this.getChangeTurn();
		if (this.isPuzzleFinished()) {
			// A round with a chooser is left by walking back to the board.
			// The vowels round has no board to walk back to, so leaving it
			// is the next round — or, at the end of the game, nothing at
			// all. Walking back would land on the round that has just
			// finished and start it again.
			if (this.stage == GameState.STAGE_VOWELS) {
				const stages = this.getEnabledStages();
				const pos = stages.findIndex((s) => s.id == this.stage);
				if (pos == -1 || pos >= stages.length - 1)
					return this;
				return immutability_helper_default()()(this, {
					turn: { $set: 0 }
				}).getEnterStage(stages[pos + 1].id);
			}
			return this.getBack();
		}
		return this.getChangeTurn();
	}
	getResetMicro(timeout) {
		return immutability_helper_default()()(this, {
			timer: { $set: new game_TimerUI(timeout) },
			clueIndex: { $set: 0 },
			puzzleIndex: { $set: 0 },
			isRevealed: { $set: false },
			wall: {
				strikes: { $set: 0 },
				selected: { $set: [] },
				found: { $set: [] },
				wallPoints: { $set: 0 },
				wrongGuessPenalty: { $set: null },
				askedConnections: { $set: [] }
			}
		});
	}
	getResetMacro() {
		return immutability_helper_default()()(this.getResetMicro(0), {
			teams: {
				[0]: { score: { $set: '0' } },
				[1]: { score: { $set: '0' } },
			},
			turn: { $set: 0 },
			stage: { $set: this.getDefaultStage() },
			substage: { $set: GameState.GetOpeningSubstage(
				this.getDefaultStage()) },
			chosen: { $set: [] }
		});
	}
	getNewGame(newVal) {
		// A new game may disagree about which rounds are played and how many
		// teams there are, so start it cleanly rather than carrying state over.
		return new GameState(newVal);
	}
	isConnectionsTypeStage() {
		return this.stage == GameState.STAGE_CONNECTIONS ||
			this.stage == GameState.STAGE_SEQUENCES;
	}
	isNextEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			return pos != -1 && pos < stages.length - 1;
		}
		if (this.stage == GameState.STAGE_VOWELS)
			// A round whose clock has run out is over: nothing moves it on.
			return !this.isStageTimeUp() &&
				((this.puzzleIndex < this.game.vowels.length - 1) ||
				(this.clueIndex < 3));
		if (this.stage == GameState.STAGE_SEQUENCES)
			return this.clueIndex < 2;
		return this.clueIndex < 3;
	}
	isPrevEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			return pos > 0;
		}
		if (this.stage == GameState.STAGE_WALL &&
				this.substage == GameState.STAGE_MAIN)
			return false;
		if (this.stage == GameState.STAGE_VOWELS)
			// Nor does anything move it back. (This asked about a substage
			// constant that does not exist, so the first category could be
			// walked back into; the round opens there.)
			return !this.isStageTimeUp() &&
				!(this.substage == GameState.SUBSTAGE_CATEGORY &&
					this.puzzleIndex == 0);
		return this.clueIndex != 0;
	}
	isBackEnabled() {
		// A round whose clock has run out is over, and a vowels round has
		// nowhere to walk back to: walking back would start it again, with
		// a fresh clock.
		if (this.isStageTimeUp())
			return false;
		return this.substage != GameState.SUBSTAGE_CHOOSE;
	}
	isRevealEnabled() {
		if (this.substage == GameState.SUBSTAGE_CHOOSE ||
				this.substage == GameState.SUBSTAGE_CATEGORY)
			return false;
		// Hard walls have to be solved: Reveal is dead until the last group is in.
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4 &&
				!this.getSkill().revealCompletes)
			return false;
		return true;
	}
	isCorrectWrongEnabled() {
		if (this.isRevealed)
			return false;
		if (this.isConnectionsTypeStage())
			return this.substage == GameState.SUBSTAGE_MAIN ||
				this.substage == GameState.SUBSTAGE_SECONDARY;
		if (this.stage == GameState.STAGE_WALL)
			return this.wall.found.length == 4;
		if (this.stage == GameState.STAGE_VOWELS) {
			if (this.getNumTeams() < 2 &&
					this.substage == GameState.SUBSTAGE_MAIN)
				return true;
			return this.substage == GameState.SUBSTAGE_BUZZED ||
				this.substage == GameState.SUBSTAGE_SECONDARY;
		}
		console.error(`unrecognized stage ${this.stage}`);
		return false;
	}
	isLeftRightEnabled() {
		// Only a head-to-head round needs "who buzzed first", so a solo game
		// has no team picker.
		return this.getNumTeams() > 1 &&
			this.stage == GameState.STAGE_VOWELS &&
			this.substage == GameState.SUBSTAGE_MAIN &&
			!this.isRevealed;
	}
	getEnterStage(stage) {
		if (stage == GameState.STAGE_VOWELS)
			return immutability_helper_default()()(this, {
				stage: { $set: stage }
			}).getStartRound(0);
		return immutability_helper_default()()(this.getResetMicro(0), {
			stage: { $set: stage },
			substage: { $set: GameState.SUBSTAGE_CHOOSE },
			chosen: { $set: [] }
		});
	}
	getStartRound(puzzleIndex) {
		const substage = (this.stage == GameState.STAGE_VOWELS) ?
			GameState.SUBSTAGE_CATEGORY : GameState.SUBSTAGE_MAIN;
		const chosen = this.chosen.slice(0);
		if (!this.chosen.includes(puzzleIndex))
			chosen.push(puzzleIndex);
		const timeout = this.getTimeout();
		const started = immutability_helper_default()()(this.getResetMicro(timeout).getStartTimer(), {
			substage: { $set: substage },
			puzzleIndex: { $set: puzzleIndex },
			chosen: { $set: chosen }
		});
		return (this.stage == GameState.STAGE_WALL) ? started :
			started.getRecordPlayed();
	}
	static GetCompleteFound(prevFound) {
		const found = prevFound.slice(0);
		for (let i = 0; i < 4; i++) {
			if (!found.includes(i))
				found.push(i);
		}
		return found;
	}
	// The vowels round's own advance: the next clue, or the next category,
	// or the end of the round. The Next button uses it, and so does the end
	// of a question — an answered question should not need a press, because
	// the round's clock is running the whole time it is up.
	getVowelsNextClue() {
		if (this.stage != GameState.STAGE_VOWELS)
			return this;
		if (this.substage == GameState.SUBSTAGE_CATEGORY)
			// The clue goes up and the round's clock starts with it — one
			// clock for the whole round, across every category. A later Next
			// leaves a running clock exactly where it is.
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN }
			}).getStartTimer();
		if (this.clueIndex < 3)
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex + 1 }
			});
		// The last clue of the category. On to the next category — and if
		// that was the last one the round is over: the last clue stays up
		// with its answer, and the round is recorded, because nothing else
		// would record it and the game would not know it had been played.
		if (this.puzzleIndex >= this.game.vowels.length - 1)
			return immutability_helper_default()()(this.getRecordPlayed(), {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: true }
			});
		// The category being left is the one that has been played: record it
		// before moving the index on. Recording after the move counted the
		// next category and never the first, so the round could never be
		// complete and the game never knew it had been played.
		return immutability_helper_default()()(this.getRecordPlayed(), {
			substage: { $set: GameState.SUBSTAGE_CATEGORY },
			isRevealed: { $set: false },
			puzzleIndex: { $set: this.puzzleIndex + 1 },
			clueIndex: { $set: 0 },
		});
	}
	getNext() {
		if (!this.isNextEnabled())
			return this;
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			if (pos == -1 || pos >= stages.length - 1)
				return this;
			// A new round starts with the first team: the last round's go
			// does not carry over into it, so nobody is left waiting on a
			// round they did not start.
			return immutability_helper_default()()(this, {
				turn: { $set: 0 }
			}).getEnterStage(stages[pos + 1].id);
		}
		if (this.stage == GameState.STAGE_VOWELS)
			return this.getVowelsNextClue();
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4)
			return this.getReveal();
		return immutability_helper_default()()(this, {
			isRevealed: { $set: false },
			clueIndex: { $set: this.clueIndex + 1 }
		});
	}
	getPrev() {
		if (!this.isPrevEnabled())
			return this;
		if (this.substage == GameState.SUBSTAGE_CHOOSE) {
			const stages = this.getEnabledStages();
			const pos = stages.findIndex((s) => s.id == this.stage);
			if (pos <= 0)
				return this;
			return this.getEnterStage(stages[pos - 1].id);
		}
		if (this.stage == GameState.STAGE_VOWELS) {
			if (this.substage == GameState.SUBSTAGE_CATEGORY) {
				if (this.puzzleIndex == 0)
					return this.getEnterStage(this.getPrevStageId());
				return immutability_helper_default()()(this, {
					substage: { $set: GameState.SUBSTAGE_MAIN },
					puzzleIndex: { $set: this.puzzleIndex - 1 },
					clueIndex: { $set: 3 }
				});
			}
			if (this.clueIndex == 0)
				return immutability_helper_default()()(this, {
					substage: { $set: GameState.SUBSTAGE_CATEGORY },
					isRevealed: { $set: false }
				});
			return immutability_helper_default()()(this, {
				substage: { $set: GameState.SUBSTAGE_MAIN },
				isRevealed: { $set: false },
				clueIndex: { $set: this.clueIndex - 1 }
			});
		}
		return immutability_helper_default()()(this, {
			isRevealed: { $set: false },
			clueIndex: { $set: this.clueIndex - 1 }
		});
	}
	getPrevStageId() {
		const stages = this.getEnabledStages();
		const pos = stages.findIndex((s) => s.id == this.stage);
		return (pos > 0) ? stages[pos - 1].id : this.stage;
	}
	getBack() {
		if (!this.isBackEnabled())
			return this;
		if (this.stage == GameState.STAGE_VOWELS)
			return this.getEnterStage(this.getPrevStageId());
		// The other rounds have already moved the turn by the time anyone
		// walks back, so they must not move it again here. The wall is the
		// opposite: it has not moved the turn at all — the connections behind
		// its groups are still that team's to name — so leaving it is what
		// hands it on, exactly once.
		const leave = (this.stage == GameState.STAGE_WALL) ?
			this.getChangeTurn() : this;
		return immutability_helper_default()()(leave.getResetMicro(0), {
			substage: { $set: GameState.SUBSTAGE_CHOOSE }
		});
	}
	getReveal() {
		if (!this.isRevealEnabled())
			return this;
		if (this.stage == GameState.STAGE_WALL &&
				this.wall.found.length != 4)
			// Revealing the groups does not hand the wall over either: they
			// still name the connections behind them, and leaving passes it on.
			return immutability_helper_default()()(this.getStopTimer().getRecordPlayed(), {
				wall: {
					found: {
						$set: GameState.GetCompleteFound(this.wall.found)
					},
					selected: { $set: [] }
				}
			});
		return immutability_helper_default()()(this, {
			isRevealed: { $set: !this.isRevealed }
		});
	}
	getCorrect() {
		if (!this.isCorrectWrongEnabled())
			return this;
		if (this.isConnectionsTypeStage()) {
			// The turn moves once per question, when the question ends: the team
			// that did not choose this one chooses the next. If the first team
			// missed, that move already happened, so a passed puzzle answered by
			// the other team must not move it a second time.
			// A right answer ends the question, so the game goes straight back
			// to the board: the team that did not choose this one is on the
			// controls already and chooses the next, without pressing Turn.
			// What the reveal would have shown goes in the verdict instead.
			const flip = (this.substage == GameState.SUBSTAGE_MAIN);
			return immutability_helper_default()()(
				(flip ? this.getChangeTurn() : this)
				.getStopTimer()
				.getIncScore(this.turn,
					game_Mechanics.IndexToPoints(this.clueIndex),
					this.getCurrentSolutionText()), {
				clueIndex: { $set: 3 },
				isRevealed: { $set: true },
				substage: { $set: GameState.SUBSTAGE_CHOOSE }
			});
		}
		if (this.stage == GameState.STAGE_WALL) {
			return immutability_helper_default()()(this.getIncScore(this.turn,
					(this.wall.wallPoints == 7) ? 3 : 1, 'group found'), {
				isRevealed: { $set: true },
				wall: {
					wallPoints: { $set: this.wall.wallPoints + 1 }
				}
			});
		}
		if (this.stage == GameState.STAGE_VOWELS)
			// Answered, so the question is over and the next clue goes up in
			// the same move — there is no Next to press, and the clock is
			// running the whole time. What a reveal would have shown goes in
			// the verdict instead.
			return this.getIncScore(this.turn, 1,
				this.getCurrentSolutionText()).getVowelsNextClue();
		console.error(`unrecognized stage ${this.stage}`);
		return this;
	}
	getWrong() {
		if (!this.isCorrectWrongEnabled())
			return this;
		if (this.isConnectionsTypeStage()) {
			if (this.substage == GameState.SUBSTAGE_MAIN) {
				if (this.getNumTeams() > 1)
					return immutability_helper_default()()(this.getChangeTurn().getStopTimer(), {
						substage: { $set: GameState.SUBSTAGE_SECONDARY },
						clueIndex: { $set: 3 }
					});
				return immutability_helper_default()()(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			}
			if (this.substage == GameState.SUBSTAGE_SECONDARY)
				// Both teams missed. The question is over, and the turn already
				// went to the other team when the first one missed.
				return immutability_helper_default()()(this.getStopTimer(), {
					clueIndex: { $set: 3 },
					isRevealed: { $set: true }
				});
			console.error(`unrecognized substage ${this.substage}`);
		}
		if (this.stage == GameState.STAGE_WALL)
			return immutability_helper_default()()(this, {
				isRevealed: { $set: true }
			});
		if (this.stage == GameState.STAGE_VOWELS) {
			// A wrong buzz is the one thing that does not end the question:
			// it hands the rest of it to the other team.
			if (this.substage == GameState.SUBSTAGE_BUZZED)
				return immutability_helper_default()()(
					this.getIncScore(this.turn, -1,
						'buzzed and wrong').getChangeTurn(), {
					substage: { $set: GameState.SUBSTAGE_SECONDARY }
				});
			if ((this.substage == GameState.SUBSTAGE_MAIN &&
					this.getNumTeams() < 2) ||
					this.substage == GameState.SUBSTAGE_SECONDARY)
				// Nobody got it, so the question is over: on to the next clue.
				return this.getVowelsNextClue();
			console.error(`unrecognized substage ${this.substage}`);
		}
		console.error(`unrecognized stage ${this.stage}`);
	}
	getBuzz(teamId) {
		if (!this.isLeftRightEnabled())
			return this;
		if (teamId !== 0 && teamId !== 1)
			return this;
		return immutability_helper_default()()(this, {
			turn: { $set: teamId },
			substage: { $set: GameState.SUBSTAGE_BUZZED }
		});
	}
	getChoose(index) {
		// The chooser greys out the puzzles already played; this makes the
		// greyed tile inert as well, so a round cannot be reopened by accident.
		// A puzzle that is not there is inert too: a device asking for one is
		// either out of step or trying it on, and either way the game must not
		// walk into a position it cannot render.
		if (this.chosen.includes(index))
			return this;
		if (!Number.isInteger(index) || index < 0 ||
				index >= this.getPuzzleCount())
			return this;
		return this.getStartRound(index);
	}

	// How many puzzles the round being played actually has. The wall round's
	// puzzles are stored under `walls`, so the field name is not just the name
	// of the round — reading `game.wall` finds nothing and refuses every wall.
	getPuzzleCount() {
		const field = {};
		field[GameState.STAGE_CONNECTIONS] = 'connections';
		field[GameState.STAGE_SEQUENCES] = 'sequences';
		field[GameState.STAGE_WALL] = 'walls';
		field[GameState.STAGE_VOWELS] = 'vowels';
		return (this.game[field[this.stage]] || []).length;
	}
	getWallClick(index) {
		// A wall is sixteen tiles. Anything else would be truncated into one of
		// the four groups, so four clicks of the same wrong number would read as
		// a group found.
		if (!Number.isInteger(index) || index < 0 || index > 15)
			return this;
		if (this.wall.found.includes(Math.trunc(index / 4)))
			return this;
		if (this.wall.wrongGuessPenalty != null)
			return this;
		const skill = this.getSkill();
		if (this.wall.strikes >= skill.lives)
			return this;
		// If timeout is zero, then there is no time limit.
		// Allow players to make selections indefinitely.
		if (this.getTimeout() != 0 && this.timer.isExpired())
			return this;
		const selected = this.wall.selected.slice(0);
		const arrPos = selected.indexOf(index);
		if (arrPos == -1)
			selected.push(index);
		else
			selected.splice(arrPos, 1);
		if (selected.length != 4)
			return immutability_helper_default()()(this, {
				wall: { selected: { $set: selected } }
			});
		const group = Math.trunc(selected[0] / 4);
		const correct = selected.every((val) => (
			Math.trunc(val / 4) == group));
		if (correct) {
			let found = this.wall.found.slice(0);
			found.push(group);
			if (found.length == 3)
				found = GameState.GetCompleteFound(found);
			const inc = found.length - this.wall.found.length;
			const done = found.length == 4;
			const scored = immutability_helper_default()()(
				(done ? this.getStopTimer().getRecordPlayed() : this)
				.getIncScore(this.turn, inc, 'group found'), {
				wall: {
					selected: { $set: [] },
					found: { $set: found },
					wallPoints: { $set: this.wall.wallPoints + inc }
				}
			});
			// Getting the last group in does NOT hand the wall over: the
			// connections behind the groups are still to be named, and naming
			// them is part of playing the wall. The wall is one team's from the
			// first tile to the last bonus, and leaving it is what passes it on
			// (getBack). The points are scored on the team that played it.
			return scored;
		}
		const strikes = (this.wall.found.length >= skill.livesFrom) ?
			(this.wall.strikes + 1) : this.wall.strikes;
		return immutability_helper_default()()(
			(strikes >= skill.lives) ? this.getStopTimer() : this, {
			wall: {
				strikes: { $set: strikes },
				selected: { $set: selected },
				wrongGuessPenalty: { $set: new Date().getTime() }
			}
		});
	}
	getUpdateCurrTime() {
		return immutability_helper_default()()(this, {
			timer: { $set: this.timer.getUpdateCurrTime() }
		});
	}
	getUpdateTimer() {
		if (!(this.timer.isRunning() && this.timer.isExpired()))
			return this;
		const stopped = immutability_helper_default()()(this.getStopTimer(), {
			wall: {
				selected: { $set: [] }
			}
		});
		// The vowels round is over when its clock is. It has no chooser and
		// no Next to press, so the clock is the only thing that can end it —
		// and ending it is what ends the game, where the scores are read.
		// The relay runs this chain before every move, so a move arriving
		// after the clock is refused there too.
		if (stopped.isVowelsTimeUp())
			return stopped.getVowelsRoundOver();
		return stopped;
	}
	getUpdateWrongGuessPenalty() {
		if (this.wall.wrongGuessPenalty == null)
			return this;
		const timeDiff = new Date().getTime() -
			this.wall.wrongGuessPenalty;
		if (timeDiff < WALL_WRONG_GUESS_TIMEOUT)
			return this;
		return immutability_helper_default()()(this, {
			wall: {
				selected: { $set: [] },
				wrongGuessPenalty: { $set: null }
			}
		});
	}
};
GameState.STAGE_CONNECTIONS = 0;
GameState.STAGE_SEQUENCES = 1;
GameState.STAGE_WALL = 2;
GameState.STAGE_VOWELS = 3;
GameState.SUBSTAGE_MAIN = 0;
GameState.SUBSTAGE_SECONDARY = 1;
GameState.SUBSTAGE_BUZZED = 2;
GameState.SUBSTAGE_CATEGORY = 3;
GameState.SUBSTAGE_CHOOSE = 4;
GameState.STAGE_ORDER = STAGE_ORDER;

// Grading a typed answer. Case, accents, punctuation and spacing are ignored,
// as is a leading "the"/"a"/"an"; an answer that contains the whole answer (or
// is contained by it) counts when the two are close in length; and a typo or
// two is forgiven on longer answers. The host's tick and cross still override
// all of this.
GameState.NormaliseAnswer = (value) => String(value == null ? '' : value)
	.toLowerCase()
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '')
	.replace(/&/g, ' and ')
	// An apostrophe joins letters, it does not split them: "it's" must not
	// arrive as the stray word "s".
	.replace(/['\u2019\u02bc]/g, '')
	.replace(/[^a-z0-9]+/g, ' ')
	.trim()
	.replace(/\s+/g, ' ');
GameState.EditDistance = (a, b) => {
	let prev = [];
	for (let j = 0; j <= b.length; j++)
		prev.push(j);
	for (let i = 1; i <= a.length; i++) {
		const curr = [i];
		for (let j = 1; j <= b.length; j++) {
			curr.push(Math.min(
				prev[j] + 1,
				curr[j - 1] + 1,
				prev[j - 1] + ((a[i - 1] == b[j - 1]) ? 0 : 1)));
		}
		prev = curr;
	}
	return prev[b.length];
};
// The words that carry no answer: articles, prepositions, pronouns and the
// little verbs people pad an answer with. They are dropped before comparing, so
// "the houses of hogwarts" and "hogwarts houses" are the same answer.
const ANSWER_FILLER = ['a', 'an', 'the', 'of', 'and', 'or', 'in', 'on', 'at',
	'to', 'for', 'from', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been',
	'being', 'it', 'its', 'that', 'this', 'these', 'those', 'as', 'into', 'than',
	'then', 'so', 'they', 'their', 'them', 'he', 'she', 'his', 'her', 'you',
	'your', 'we', 'our', 'i', 'me', 'my', 'not', 'all', 'any', 'each', 'every',
	'some', 'there', 'here', 'who', 'which', 'what', 'when', 'where', 'why',
	'how', 'called', 'known', 'kind', 'kinds', 'sort', 'sorts'];

GameState.AnswerTokens = (value) => GameState.NormaliseAnswer(value)
	.split(' ')
	.filter((word) => word.length > 0 &&
		ANSWER_FILLER.indexOf(word) == -1);
// A word with its own negation taken off: "unnumbered" -> "numbered",
// "irrational" -> "rational". The prefix alone is not a negation, so what is
// left has to stand as a word of its own.
GameState.StripNegation = (word) => {
	for (const prefix of ['un', 'non', 'in', 'im', 'ir', 'il', 'dis', 'anti']) {
		if (word.startsWith(prefix) && word.length - prefix.length >= 3)
			return word.slice(prefix.length);
	}
	return word;
};
// How alike two words are: the same word, the same word with a plural, or one
// typo apart. Below WORD_MATCH they are simply different words.
GameState.WordSimilarity = (a, b) => {
	if (a === b)
		return 1;
	const stem = (word) => word.replace(/(ies|es|s)$/, '');
	if (stem(a) === stem(b))
		return 0.95;
	// A word and its own negation are a letter or two apart and mean the
	// opposite — "numbered" against "unnumbered" — and a wall's accepts list,
	// where the wordings a player might reach for are written out by hand, is
	// exactly where such a pair turns up. Never alike, however close.
	if (GameState.StripNegation(a) === b || GameState.StripNegation(b) === a)
		return 0;
	const distance = GameState.EditDistance(a, b);
	return Math.max(0, 1 - distance / Math.max(a.length, b.length));
};
GameState.WORD_MATCH = 0.8;
// Grading a typed answer, in free English. Capitals, accents, punctuation and
// spacing are ignored; word order is ignored; a plural or a single typo in a
// word is forgiven; and an answer that covers the whole connection with a word
// or two of its own on top still counts. What it will not do is take a word
// that means something else — "outward" and "inward" are two characters apart
// and one of them is wrong — so a puzzle that needs a different wording can
// list it in "accepts".
GameState.IsAnswerAcceptable = (given, solutions) => {
	const list = Array.isArray(solutions) ? solutions : [solutions];
	const saidNormal = GameState.NormaliseAnswer(given);
	if (saidNormal == '')
		return false;
	const said = GameState.AnswerTokens(given);
	for (const raw of list) {
		const wantNormal = GameState.NormaliseAnswer(raw);
		if (wantNormal == '')
			continue;
		if (saidNormal == wantNormal)
			return true;
		const want = GameState.AnswerTokens(raw);
		if (want.length == 0 || said.length == 0)
			continue;
		const alike = (a, b) =>
			GameState.WordSimilarity(a, b) >= GameState.WORD_MATCH;
		const recall = want.filter((word) => said.some((w) => alike(word, w)))
			.length / want.length;
		const precision = said.filter((word) => want.some((w) => alike(word, w)))
			.length / said.length;
		// Everything they said belongs to the answer, and they had a good part
		// of it. The definition is often wordier than the answer needs to be —
		// "British prime ministers, by first name" for "prime ministers".
		if (precision >= 0.8 && recall >= 0.4)
			return true;
		// They had all of it, with a word or two of their own on top.
		if (recall >= 1 && precision >= 0.6)
			return true;
		const f1 = (precision + recall) ?
			2 * precision * recall / (precision + recall) : 0;
		if (f1 >= 0.85)
			return true;
	}
	return false;
};

GameState.SKILL_LEVELS = SKILL_LEVELS;
GameState.SKILL_ORDER = ['easy', 'standard', 'hard'];
GameState.DEFAULT_SKILL = DEFAULT_SKILL;

/* harmony default export */ const game_GameState = (GameState);

;// ./src/js/game/ParseGame.js


// A game file becomes the object the state machine plays. It lives here rather
// than beside the launcher because the relay needs it too.
function parseGame(jsonData) {
	return new GameData(jsonData);
}

;// ./src/js/game/Actions.js



// One place where a move becomes the next position, so the browser and the relay
// can never disagree about what a move means.
//
// Returns { game, verdict, known }. `known` is false for an action this build
// does not implement. `verdict` is set only for the moves that are *judged*
// rather than mechanical — a typed answer, or naming the connection behind a
// wall group — and it is worked out from the position *before* the move, so the
// caller can show what was scored.
//
// A caller may pass a verdict in (args[1], args[2]) to use that instead of
// grading locally. The relay does exactly that after grading for itself, so
// every device marks an answer the same way — and a device that sends a verdict
// of its own cannot make anyone else believe it.
function Actions_applyAction(game, name, args) {
	args = args || [];
	let next = null;
	let verdict = null;
	switch (name) {
		case 'choose': next = game.getChoose(args[0]); break;
		case 'correct': next = game.getCorrect(); break;
		case 'wrong': next = game.getWrong(); break;
		case 'next': next = game.getNext(); break;
		case 'prev': next = game.getPrev(); break;
		case 'back': next = game.getBack(); break;
		case 'turn': next = game.getTurn(); break;
		case 'reveal': next = game.getReveal(); break;
		case 'buzz': next = game.getBuzz(args[0]); break;
		case 'wallClick': next = game.getWallClick(args[0]); break;
		case 'startTimer': next = game.getStartTimer(); break;
		case 'stopTimer': next = game.getStopTimer(); break;
		case 'resetTimer': next = game.getResetTimer(); break;
		case 'timer': next = game.getChangeTimer(String(args[0])); break;
		case 'skipConnection': next = game.getWallConnectionSkip(); break;
		case 'answer': {
			const given = String(args[0] == null ? '' : args[0]);
			verdict = judgeAnswer(game, given,
				typeof args[1] == 'boolean' ? args[1] : null);
			next = verdict.ok ? game.getCorrect() : game.getWrong();
			break;
		}
		case 'connection': {
			const given = String(args[0] == null ? '' : args[0]);
			verdict = judgeConnection(game, given,
				typeof args[1] == 'boolean' ? args[1] : null);
			next = game.getWallConnectionCheck(given);
			break;
		}
		default:
			return { game: game, verdict: null, known: false };
	}
	return { game: next, verdict: verdict, known: true };
}

// What a typed answer is worth, and what to say about it. The points are read
// from the clue in front of the team, before marking — marking jumps the clue
// index to the end of the puzzle.
function judgeAnswer(game, given, forced) {
	const ok = (forced == null) ?
		game_GameState.IsAnswerAcceptable(given, game.getCurrentAnswers()) : forced;
	const points = game.isConnectionsTypeStage() ?
		game_Mechanics.IndexToPoints(game.clueIndex) : 1;
	const twoTeams = game.getNumTeams() > 1;
	const passes = twoTeams && (
		game.substage == game_GameState.SUBSTAGE_MAIN ||
		game.substage == game_GameState.SUBSTAGE_BUZZED);
	// What they said goes in the verdict, because the verdict is the only thing
	// every device is told: the other team is marking the answer as much as the
	// player is, and by the time it is read the box is empty.
	const said = given ? ` You said \u201c${given}\u201d.` : '';
	// A right answer goes straight back to the board, so the solution goes in
	// the verdict too — unless they said it, in which case it says nothing new.
	// A question that ends unanswered has to say what the answer was as well,
	// wherever the board moves straight on: a vowels question is over the
	// moment it is marked, so the verdict is the only place left to see it.
	// A missed connection or wall keeps its reveal up, so there it stays
	// short. A question that merely passes does not give the answer away at
	// all: the other team still has it.
	const solution = game.getCurrentSolutionText();
	const differs = ok && solution &&
		game_GameState.NormaliseAnswer(given) != game_GameState.NormaliseAnswer(solution);
	const lost = !ok && !passes && solution &&
		game.stage == game_GameState.STAGE_VOWELS;
	const message = ok ?
		`Correct — ${points} point${points == 1 ? '' : 's'}.` + said +
			(differs ? ` It was: ${solution}.` : '')
		: passes ? 'Not it — over to the other team.' + said
		: 'Not it.' + said + (lost ? ` It was: ${solution}.` : '');
	return { ok: ok, message: message, given: given };
}

// Naming the connection behind a wall group is a bonus, not the group itself.
function judgeConnection(game, given, forced) {
	const answers = game.getWallConnectionAnswers();
	const ok = (forced == null) ?
		game_GameState.IsAnswerAcceptable(given, answers) : forced;
	const bonus = game.getWallConnectionBonus();
	// Same reason as a typed answer: everyone needs to see what was offered,
	// and the box is empty by the time this is read.
	const said = given ? ` You said \u201c${given}\u201d.` : '';
	const message = ok ?
		`Correct — ${bonus} bonus point${bonus == 1 ? '' : 's'}.` + said
		: (answers[0] ? `Not it — it was: ${answers[0]}.` : 'Not it.') + said;
	return { ok: ok, message: message, given: given };
}

/* harmony default export */ const Actions = ((/* unused pure expression or super */ null && (Actions_applyAction)));

;// ./src/js/game/SampleGame.js
function makeSampleGame() {
	const res = {
		connections: [],
		sequences: [],
		walls: [],
		vowels: []
	};
	for (let i = 0; i < 6; i++) {
		res.connections.push({
			solution: 'solution',
			data: []
		});
		res.sequences.push({
			solution: 'solution',
			data: []
		});
		for(let j = 0; j < 4; j++) {
			res.connections[i].data.push({
				text: 'clue'
			});
			res.sequences[i].data.push({
				text: 'clue'
			});
		}
	}
	for (let i = 0; i < 2; i++) {
		res.walls.push({
			groups: []
		});
		for (let j = 0; j < 4; j++) {
			res.walls[i].groups.push({
				solution: 'solution',
				data: []
			});
			for (let k = 0; k < 4; k++) {
				res.walls[i].groups[j].data.push(`item ${j+1}`);
			}
		}
	}
	for (let i = 0; i < 4; i++) {
		res.vowels.push({
			desc: 'category',
			data: []
		});
		for (let j = 0; j < 4; j++) {
			res.vowels[i].data.push('solution');
		}
	}
	return res;
}

/* harmony default export */ const SampleGame = (makeSampleGame());

;// ./src/js/components/Main.jsx
function Main_typeof(o) { "@babel/helpers - typeof"; return Main_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, Main_typeof(o); }
function _defineProperty(e, r, t) { return (r = Main_toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function Main_createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = Main_unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e["return"]; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function Main_toConsumableArray(r) { var a = Main_iterableToArray(r); return a === r ? Main_arrayLikeToArray(r) : a || Main_unsupportedIterableToArray(r) || Main_nonIterableSpread(); }
function Main_nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Main_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Main_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Main_arrayLikeToArray(r, a) : void 0; } }
function Main_iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function Main_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Main_classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function Main_defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, Main_toPropertyKey(o.key), o); } }
function Main_createClass(e, r, t) { return r && Main_defineProperties(e.prototype, r), t && Main_defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function Main_toPropertyKey(t) { var i = Main_toPrimitive(t, "string"); return "symbol" == Main_typeof(i) ? i : i + ""; }
function Main_toPrimitive(t, e) { if ("object" != Main_typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = Main_toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != Main_typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function Main_callSuper(t, o, e) { return o = Main_getPrototypeOf(o), Main_possibleConstructorReturn(t, Main_isNativeReflectConstruct() ? Reflect.construct(o, e || [], Main_getPrototypeOf(t).constructor) : o.apply(t, e)); }
function Main_possibleConstructorReturn(t, e) { if (e && ("object" == Main_typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return Main_assertThisInitialized(t); }
function Main_assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function Main_isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (Main_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function Main_getPrototypeOf(t) { return Main_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, Main_getPrototypeOf(t); }
function Main_inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && Main_setPrototypeOf(t, e); }
function Main_setPrototypeOf(t, e) { return Main_setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, Main_setPrototypeOf(t, e); }
;

















var Main_BUZZ_TEST_TIMEOUT = (/* unused pure expression or super */ null && (0.2 * 1000));
var STAGE_LABELS = {
  connections: 'Connections',
  sequences: 'Sequences',
  wall: 'Wall',
  vowels: 'Vowels'
};

// Accept singular or plural round names wherever a stage is named.
function normaliseStage(name) {
  switch (String(name).trim().toLowerCase()) {
    case 'connection':
    case 'connections':
      return 'connections';
    case 'sequence':
    case 'sequences':
      return 'sequences';
    case 'wall':
    case 'walls':
      return 'wall';
    case 'vowel':
    case 'vowels':
      return 'vowels';
    default:
      return null;
  }
}

// Shallow-copy a raw game file with the launcher's stage/team/skill choices
// folded into its meta, so the rest of the app can stay unaware of how it was
// started.
function applyLauncherSettings(raw, stages, teams, skill, gm) {
  var meta = Object.assign({}, raw.meta);
  if (gm === true || gm === false) {
    meta.gm = gm;
  }
  if (Array.isArray(stages)) {
    meta.stages = stages.slice(0);
  }
  if (teams === 1 || teams === 2) {
    meta.teams = teams;
  }
  // Picking a level explicitly means it wins over a pinned wallsTimeLimit:
  // otherwise the file's own clock would quietly defeat the choice.
  if (game_GameState.SKILL_ORDER.includes(skill)) {
    meta.skill = skill;
    delete meta.wallsTimeLimit;
  }
  return Object.assign({}, raw, {
    meta: meta
  });
}

// Which question is on screen, so a typed answer and its verdict can be dropped
// when the question changes — and kept when the change was the check itself.
function questionIdentity(game) {
  return "".concat(game.stage, ":").concat(game.puzzleIndex, ":").concat(game.clueIndex) + ":".concat(game.substage, ":").concat(game.getPendingWallGroup());
}
var GameUI = /*#__PURE__*/function (_Component) {
  function GameUI(props) {
    var _this;
    Main_classCallCheck(this, GameUI);
    _this = Main_callSuper(this, GameUI, [props]);
    _this.state = {
      game: new game_GameState(parseGame(SampleGame)),
      showConfig: true,
      coinToss: null,
      gamepads: [],
      // launcher
      games: [],
      pending: null,
      // { name, raw } chosen but not started
      pendingError: null,
      stageChoices: null,
      // array of stage names currently ticked
      availableStages: null,
      // all stages the pending game contains
      teamChoice: 2,
      skillChoice: null,
      // null = whatever the game file asks for
      gmChoice: null,
      // null = whatever the game file asks for
      urlInput: '',
      // the answer box (connections, sequences and vowels)
      answerText: '',
      answerVerdict: null,
      showScores: false,
      // the game being played, so a finished one can hand over
      currentGameFile: null,
      currentGameName: null,
      notice: null,
      // every game played in this sitting, added up (kept on the device)
      totals: [0, 0],
      // a live table, when this device is part of one
      live: null,
      liveCode: '',
      liveJoinCode: '',
      liveRole: 'team0',
      liveError: null
    };
    _this.timerInput = /*#__PURE__*/(react_production_min_namespaceFn().createRef)();
    _this.teamNameChangeCallbacks = [];
    _this.teamScoreChangeCallbacks = [];
    _this.teamScoreIncCallbacks = [];
    var _loop = function _loop(i) {
      _this.teamNameChangeCallbacks.push(function (newVal) {
        _this.handleTeamNameChange(i, newVal);
      });
      _this.teamScoreChangeCallbacks.push(function (newVal) {
        _this.handleTeamScoreChange(i, newVal);
      });
      _this.teamScoreIncCallbacks.push(function (newVal) {
        _this.handleTeamScoreInc(i, newVal);
      });
    };
    for (var i = 0; i < 2; i++) {
      _loop(i);
    }
    _this.gamepadsPrev = [];
    _this.isAdvancing = false;
    _this.liveSource = null;
    _this.handleCoinToss = _this.handleCoinToss.bind(_this);
    _this.onFrame = _this.onFrame.bind(_this);
    _this.handleWallClick = _this.handleWallClick.bind(_this);
    _this.handleChooseClick = _this.handleChooseClick.bind(_this);
    _this.handleTimerChange = _this.handleTimerChange.bind(_this);
    _this.handleTimerStart = _this.handleTimerStart.bind(_this);
    _this.handleTimerStop = _this.handleTimerStop.bind(_this);
    _this.handleTimerReset = _this.handleTimerReset.bind(_this);
    _this.handlePrev = _this.handlePrev.bind(_this);
    _this.handleNext = _this.handleNext.bind(_this);
    _this.handleBack = _this.handleBack.bind(_this);
    _this.handleCorrect = _this.handleCorrect.bind(_this);
    _this.handleWrong = _this.handleWrong.bind(_this);
    _this.handleLeft = _this.handleLeft.bind(_this);
    _this.handleRight = _this.handleRight.bind(_this);
    _this.handleBuzz = _this.handleBuzz.bind(_this);
    _this.handleTurn = _this.handleTurn.bind(_this);
    _this.handleReveal = _this.handleReveal.bind(_this);
    _this.handleExitConfig = _this.handleExitConfig.bind(_this);
    _this.handleEnterConfig = _this.handleEnterConfig.bind(_this);
    _this.handleGamepadClick = _this.handleGamepadClick.bind(_this);
    _this.handleGamepadConnected = _this.handleGamepadConnected.bind(_this);
    _this.handleGamepadDisconnected = _this.handleGamepadDisconnected.bind(_this);
    _this.handleStartGame = _this.handleStartGame.bind(_this);
    _this.handlePickGame = _this.handlePickGame.bind(_this);
    _this.handleStageToggle = _this.handleStageToggle.bind(_this);
    _this.handleTeamChoice = _this.handleTeamChoice.bind(_this);
    _this.handleSkillChoice = _this.handleSkillChoice.bind(_this);
    _this.handleGmChoice = _this.handleGmChoice.bind(_this);
    _this.handleAnswerChange = _this.handleAnswerChange.bind(_this);
    _this.handleAnswerKeyDown = _this.handleAnswerKeyDown.bind(_this);
    _this.handleAnswerCheck = _this.handleAnswerCheck.bind(_this);
    _this.handleAnswerSkip = _this.handleAnswerSkip.bind(_this);
    _this.advanceToNextGame = _this.advanceToNextGame.bind(_this);
    _this.handleNewSitting = _this.handleNewSitting.bind(_this);
    _this.handleLiveCode = _this.handleLiveCode.bind(_this);
    _this.handleLiveJoinCode = _this.handleLiveJoinCode.bind(_this);
    _this.handleLiveRole = _this.handleLiveRole.bind(_this);
    _this.startLiveTable = _this.startLiveTable.bind(_this);
    _this.joinLiveTable = _this.joinLiveTable.bind(_this);
    _this.leaveLiveTable = _this.leaveLiveTable.bind(_this);
    _this.handleEnterScores = _this.handleEnterScores.bind(_this);
    _this.handleExitScores = _this.handleExitScores.bind(_this);
    _this.handleUrlChange = _this.handleUrlChange.bind(_this);
    _this.handleUrlLoad = _this.handleUrlLoad.bind(_this);
    _this.handleFileLoad = _this.handleFileLoad.bind(_this);
    _this.onFrameId = null;
    // whether the game in front of them has been added to the sitting's
    // totals yet: a game is counted once, however often it is redrawn
    _this.countedGame = false;
    return _this;
  }
  Main_inherits(GameUI, _Component);
  return Main_createClass(GameUI, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.onFrameId = window.requestAnimationFrame(this.onFrame);
      window.addEventListener('gamepadconnected', this.handleGamepadConnected);
      window.addEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
      this.loadGameIndex();
      this.applyDeepLink();
      this.setState({
        totals: GameUI.ReadTotals()
      });
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      window.cancelAnimationFrame(this.onFrameId);
      window.removeEventListener('gamepadconnected', this.handleGamepadConnected);
      window.removeEventListener('gamepaddisconnected', this.handleGamepadDisconnected);
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps, prevState) {
      var before = prevState.game;
      var after = this.state.game;
      if (!before || !after) return;
      // A finished game goes into the sitting's totals, once — and before
      // the check below, because a clock running out is not a move: it
      // changes nothing this looks at, and a game that ends that way would
      // never be counted.
      this.countGame(after);
      var movedOn = before.stage != after.stage || before.puzzleIndex != after.puzzleIndex || before.clueIndex != after.clueIndex || before.substage != after.substage;
      if (!movedOn) return;
      // A game that ends at its chooser hands over to the next one, so the
      // last answer stays on screen long enough to be read. A game that ends
      // on the vowels board does not: that round is the last round, so the
      // totals are the end of it (see renderFinalScores).
      if (after.substage == game_GameState.SUBSTAGE_CHOOSE && after.isGameComplete() && !this.isAdvancing) {
        this.advanceToNextGame();
        return;
      }
      var notice = this.state.notice;
      if (notice && notice["for"] != questionIdentity(after)) {
        this.setState({
          notice: null
        });
        return;
      }
      var verdict = this.state.answerVerdict;
      if (verdict && verdict["for"] == questionIdentity(after)) return;
      if (this.state.answerText !== '' || verdict !== null) this.setState({
        answerText: '',
        answerVerdict: null
      });
    }

    // ---------------------------------------------------------------- launcher

    // Games shipped with the app live in games/index.json; games added later (by an
    // agent running tools/publish-game.sh) live in games/published/index.json. Both
    // are merged so a published game shows up without rebuilding the site.
  }, {
    key: "loadGameIndex",
    value: function loadGameIndex() {
      var _this2 = this;
      var sources = ['games/index.json', 'games/published/index.json'];
      Promise.all(sources.map(function (url) {
        return fetch(url, {
          cache: 'no-store'
        }).then(function (resp) {
          return resp.ok ? resp.json() : [];
        })["catch"](function () {
          return [];
        });
      })).then(function (lists) {
        var _ref;
        var list = (_ref = []).concat.apply(_ref, Main_toConsumableArray(lists)).filter(function (g) {
          return g && g.file;
        });
        if (list.length === 0) {
          _this2.setState(function (state) {
            return state.pending ? null : _this2.pendingFromRaw(SampleGame, 'Sample game');
          });
          return;
        }
        _this2.setState({
          games: list
        });
        if (!(_this2.deepLink && _this2.deepLink.game)) _this2.loadGameRaw(list[0].file, list[0].name);
      });
    }
  }, {
    key: "applyDeepLink",
    value: function applyDeepLink() {
      var params = new URLSearchParams(window.location.search);
      var stagesParam = params.get('stages');
      var teamsParam = params.get('teams');
      var solo = params.get('solo');
      var skillParam = (params.get('skill') || '').trim().toLowerCase();
      var gmParam = (params.get('gm') || '').trim().toLowerCase();
      this.deepLink = {
        stages: stagesParam ? stagesParam.split(',').map(function (s) {
          return s.trim();
        }) : null,
        teams: teamsParam === '1' || solo === '1' || solo === 'true' ? 1 : teamsParam === '2' ? 2 : null,
        skill: game_GameState.SKILL_ORDER.includes(skillParam) ? skillParam : null,
        gm: gmParam === '0' || gmParam === 'auto' || gmParam === 'false' ? false : gmParam === '1' || gmParam === 'true' ? true : null,
        game: params.get('game')
      };
      if (this.deepLink.game) this.loadGameRaw(this.deepLink.game, this.deepLink.game);
    }

    // Build the launcher state for a loaded raw game file.
  }, {
    key: "pendingFromRaw",
    value: function pendingFromRaw(raw, name, file) {
      var probe = new game_GameState(parseGame(raw));
      var available = probe.getEnabledStages().map(function (s) {
        return s.name;
      });
      var stages = available;
      var teams = probe.getNumTeams();
      var skill = null;
      var gm = null;
      if (this.deepLink) {
        if (Array.isArray(this.deepLink.stages)) {
          var wanted = this.deepLink.stages.map(normaliseStage).filter(function (s) {
            return s != null && available.includes(s);
          });
          if (wanted.length > 0) stages = wanted;
        }
        if (this.deepLink.teams) teams = this.deepLink.teams;
        if (this.deepLink.skill) skill = this.deepLink.skill;
        if (this.deepLink.gm != null) gm = this.deepLink.gm;
      }
      return {
        pending: {
          name: name,
          raw: raw,
          file: file || null
        },
        pendingError: null,
        availableStages: available,
        stageChoices: stages,
        teamChoice: teams,
        skillChoice: skill,
        gmChoice: gm
      };
    }
  }, {
    key: "loadGameRaw",
    value: function loadGameRaw(file, name) {
      var _this3 = this;
      fetch(file, {
        cache: 'no-store'
      }).then(function (resp) {
        return resp.ok ? resp.json() : Promise.reject(new Error("HTTP ".concat(resp.status)));
      }).then(function (raw) {
        return _this3.setState(_this3.pendingFromRaw(raw, name || file, file));
      })["catch"](function (err) {
        return _this3.setState({
          pendingError: "Could not load ".concat(file, " (").concat(err.message, ").")
        });
      });
    }
  }, {
    key: "handlePickGame",
    value: function handlePickGame(e) {
      e.preventDefault();
      e.target.blur();
      var file = e.currentTarget.getAttribute('data-file');
      var name = e.currentTarget.getAttribute('data-name');
      if (file) this.loadGameRaw(file, name);
    }
  }, {
    key: "handleStageToggle",
    value: function handleStageToggle(e) {
      var stage = e.target.getAttribute('data-stage');
      var checked = e.target.checked;
      this.setState(function (state) {
        var choices = state.stageChoices.slice(0);
        if (checked) {
          if (!choices.includes(stage)) choices.push(stage);
        } else {
          choices = choices.filter(function (s) {
            return s !== stage;
          });
        }
        return {
          stageChoices: choices
        };
      });
    }
  }, {
    key: "handleTeamChoice",
    value: function handleTeamChoice(e) {
      this.setState({
        teamChoice: parseInt(e.target.value)
      });
    }
  }, {
    key: "handleSkillChoice",
    value: function handleSkillChoice(e) {
      var value = e.target.value;
      this.setState({
        skillChoice: value === '' ? null : value
      });
    }
  }, {
    key: "handleGmChoice",
    value: function handleGmChoice(e) {
      var value = e.target.value;
      this.setState({
        gmChoice: value === '' ? null : value === '1'
      });
    }

    // --------------------------------------------------------- the answer box
  }, {
    key: "handleAnswerChange",
    value: function handleAnswerChange(e) {
      this.setState({
        answerText: e.target.value,
        answerVerdict: null
      });
    }
  }, {
    key: "handleAnswerKeyDown",
    value: function handleAnswerKeyDown(e) {
      if (e.key == 'Enter') {
        e.preventDefault();
        this.handleAnswerCheck(e);
      }
    }

    // Pass on this wall connection without answering it.
  }, {
    key: "handleAnswerSkip",
    value: function handleAnswerSkip(e) {
      if (e && e.preventDefault) e.preventDefault();
      var game = this.state.game;
      if (game.stage != game_GameState.STAGE_WALL) return;
      this.setState({
        answerText: '',
        answerVerdict: null
      });
      this.play('skipConnection');
    }

    // Grade what was typed and do what the host's tick or cross would have done:
    // award the points if the answer is acceptable, otherwise pass the puzzle to
    // the other team (head to head) or reveal it (one team).
  }, {
    key: "handleAnswerCheck",
    value: function handleAnswerCheck(e) {
      if (e && e.preventDefault) e.preventDefault();
      var game = this.state.game;
      if (!game.isAnswerBoxEnabled()) return;
      var given = this.state.answerText;
      // On the wall the box is asking for the connection behind a group that
      // has just been resolved, and the reward is a bonus rather than the
      // points for the tiles.
      // The text goes to the judge; it decides, and at a table the relay
      // decides for everyone, so no device can mark its own answer right.
      if (game.stage == game_GameState.STAGE_WALL) {
        this.play('connection', [given]);
        return;
      }
      this.play('answer', [given]);
    }
  }, {
    key: "handleUrlChange",
    value: function handleUrlChange(e) {
      this.setState({
        urlInput: e.target.value
      });
    }
  }, {
    key: "handleUrlLoad",
    value: function handleUrlLoad(e) {
      e.preventDefault();
      var url = this.state.urlInput.trim();
      if (url) this.loadGameRaw(url, url);
    }
  }, {
    key: "handleFileLoad",
    value: function handleFileLoad(e) {
      var _this4 = this;
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var raw = JSON.parse(ev.target.result);
          _this4.setState(_this4.pendingFromRaw(raw, file.name));
        } catch (err) {
          _this4.setState({
            pendingError: "That file is not valid JSON: ".concat(err.message)
          });
        }
      };
      reader.readAsText(file);
    }
  }, {
    key: "handleStartGame",
    value: function handleStartGame(e) {
      e.target.blur();
      var state = this.state;
      var raw = state.pending ? state.pending.raw : SampleGame;
      var available = state.availableStages || ['connections', 'sequences', 'wall', 'vowels'];
      // Only pin meta.stages when the host has narrowed the rounds; leaving it
      // off keeps the file's own meta intact.
      var stages = state.stageChoices && state.stageChoices.length > 0 && state.stageChoices.length < available.length ? state.stageChoices : null;
      var withMeta = applyLauncherSettings(raw, stages, state.teamChoice, state.skillChoice, state.gmChoice);
      // The points of every game played so far travel into this one, so the
      // scores read as the sitting and not just as this game.
      withMeta.meta.carried = GameUI.ReadTotals();
      this.countedGame = false;
      this.setState({
        game: new game_GameState(parseGame(withMeta)),
        showConfig: false,
        currentGameFile: state.pending && state.pending.file || null,
        currentGameName: state.pending ? state.pending.name : null,
        notice: null
      });
    }

    // ------------------------------------------------------------- game events
  }, {
    key: "handleGamepadConnected",
    value: function handleGamepadConnected(e) {
      var gamepad = e.gamepad;
      this.gamepadsPrev[gamepad.index] = Main.GetGamepadSummary(gamepad);
      this.setState(function (state) {
        if (state.game.getNumTeams() < 2) return state;
        if (state.gamepads.some(function (g) {
          return g.index == gamepad.index;
        })) return state;
        var teamId = state.gamepads.some(function (g) {
          return g.teamId == 0;
        }) ? 1 : 0;
        return immutability_helper_default()()(state, {
          gamepads: {
            $push: [new Gamepad(gamepad.index, teamId)]
          }
        });
      });
    }
  }, {
    key: "handleGamepadDisconnected",
    value: function handleGamepadDisconnected(e) {
      var gamepad = e.gamepad;
      delete this.gamepadsPrev[gamepad.index];
      this.setState(function (state) {
        var arrPos = state.gamepads.findIndex(function (g) {
          return g.index == gamepad.index;
        });
        if (arrPos == -1) return state;
        return immutability_helper_default()()(state, {
          gamepads: {
            $splice: [[arrPos, 1]]
          }
        });
      });
    }
  }, {
    key: "onFrame",
    value: function onFrame() {
      var _this5 = this;
      this.setState(function (state) {
        var gamepadsPoll = navigator.getGamepads() || navigator.webkitGetGamepads() || [];
        var gamepads = state.gamepads.slice(0);
        var buzzed = [false, false];
        var _iterator = Main_createForOfIteratorHelper(gamepads),
          _step;
        try {
          var _loop2 = function _loop2() {
              var g = _step.value;
              if (!gamepadsPoll[g.index].connected) return 0; // continue
              if (!(g.index in _this5.gamepadsPrev)) return 0; // continue
              var gamepad = Main.GetGamepadSummary(gamepadsPoll[g.index]);
              var gamepadPrev = _this5.gamepadsPrev[g.index];
              _this5.gamepadsPrev[g.index] = gamepad;
              var someButton = gamepad.buttons.some(function (b, j) {
                return b != gamepadPrev.buttons[j];
              });
              var someAxis = gamepad.axes.some(function (a, j) {
                return Math.abs(a - gamepadPrev.axes[j]) > 0.05;
              });
              if (someButton || someAxis) {
                g.buzzed = new Date().getTime();
                buzzed[g.teamId] = true;
              }
            },
            _ret;
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            _ret = _loop2();
            if (_ret === 0) continue;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        var buzzTeam = buzzed[0] && buzzed[1] ? Math.floor(Math.random() * 2) : buzzed[0] ? 0 : buzzed[1] ? 1 : null;
        var afterBuzz = buzzTeam != null ? state.game.getBuzz(buzzTeam) : state.game;
        return immutability_helper_default()()(state, {
          game: {
            $set: afterBuzz.getUpdateCurrTime().getUpdateTimer().getUpdateWrongGuessPenalty()
          },
          gamepads: {
            $set: gamepads
          }
        });
      });
      window.requestAnimationFrame(this.onFrame);
    }
  }, {
    key: "tossCoin",
    value: function tossCoin() {
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          coinToss: {
            $set: Math.floor(Math.random() * 2) == 0
          }
        });
      });
    }
  }, {
    key: "handleCoinToss",
    value: function handleCoinToss(e) {
      e.preventDefault();
      e.target.blur();
      this.tossCoin();
    }
  }, {
    key: "handleTeamNameChange",
    value: function handleTeamNameChange(teamId, newVal) {
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          game: {
            $set: state.game.getChangeTeamName(teamId, newVal)
          }
        });
      });
    }
  }, {
    key: "handleTeamScoreChange",
    value: function handleTeamScoreChange(teamId, newVal) {
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          game: {
            $set: state.game.getChangeScore(teamId, newVal)
          }
        });
      });
    }
  }, {
    key: "handleTeamScoreInc",
    value: function handleTeamScoreInc(teamId, inc) {
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          game: {
            $set: state.game.getIncScore(teamId, inc)
          }
        });
      });
    }
  }, {
    key: "handleWallClick",
    value: function handleWallClick(index) {
      this.play('wallClick', [index]);
    }
  }, {
    key: "handleChooseClick",
    value: function handleChooseClick(index) {
      this.play('choose', [index]);
    }
  }, {
    key: "handleTimerChange",
    value: function handleTimerChange(e) {
      var newVal = e.target.value;
      var isValid = game_TimerUI.ParseText(newVal) != null;
      e.target.setCustomValidity(isValid ? '' : 'Bad timer value.');
      if (isValid) this.play('timer', [newVal]);
    }
  }, {
    key: "handleTimerStart",
    value: function handleTimerStart(e) {
      e.target.blur();
      this.play('startTimer');
    }
  }, {
    key: "handleTimerStop",
    value: function handleTimerStop(e) {
      e.target.blur();
      this.play('stopTimer');
    }
  }, {
    key: "handleTimerReset",
    value: function handleTimerReset(e) {
      e.target.blur();
      this.timerInput.current.setCustomValidity('');
      this.play('resetTimer');
    }
  }, {
    key: "handlePrev",
    value: function handlePrev(e) {
      e.target.blur();
      this.play('prev');
    }
  }, {
    key: "handleNext",
    value: function handleNext(e) {
      e.target.blur();
      this.play('next');
    }
  }, {
    key: "handleBack",
    value: function handleBack(e) {
      e.target.blur();
      this.play('back');
    }
  }, {
    key: "handleCorrect",
    value: function handleCorrect(e) {
      e.target.blur();
      this.play('correct');
    }
  }, {
    key: "handleWrong",
    value: function handleWrong(e) {
      e.target.blur();
      this.play('wrong');
    }
  }, {
    key: "handleLeft",
    value: function handleLeft(e) {
      e.target.blur();
      this.play('buzz', [0]);
    }
  }, {
    key: "handleRight",
    value: function handleRight(e) {
      e.target.blur();
      this.play('buzz', [1]);
    }
    // At a table, buzz for the team this device is sitting in. The table
    // takes the buzz from the seat that pressed it, so this cannot be
    // used to buzz for the other team.
  }, {
    key: "handleBuzz",
    value: function handleBuzz(e) {
      e.target.blur();
      var mine = this.state.live && this.state.live.role === 'team1' ? 1 : 0;
      this.play('buzz', [mine]);
    }
  }, {
    key: "handleTurn",
    value: function handleTurn(e) {
      e.target.blur();
      this.play('turn');
    }
  }, {
    key: "handleReveal",
    value: function handleReveal(e) {
      e.target.blur();
      this.play('reveal');
    }
  }, {
    key: "handleExitConfig",
    value: function handleExitConfig(e) {
      e.target.blur();
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          showConfig: {
            $set: false
          }
        });
      });
    }
  }, {
    key: "handleEnterConfig",
    value: function handleEnterConfig(e) {
      e.target.blur();
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          showConfig: {
            $set: true
          },
          coinToss: {
            $set: null
          }
        });
      });
    }
  }, {
    key: "handleGamepadClick",
    value: function handleGamepadClick(gamepadId) {
      this.setState(function (state) {
        return immutability_helper_default()()(state, {
          gamepads: _defineProperty({}, gamepadId, {
            teamId: {
              $set: (state.gamepads[gamepadId].teamId + 1) % 2
            }
          })
        });
      });
    }

    // The next game in the launcher's list, started automatically once this one
    // is finished. The number of teams and the skill level carry over; the
    // rounds come from the next game's own file.
  }, {
    key: "advanceToNextGame",
    value: function advanceToNextGame() {
      var _this6 = this;
      var games = this.state.games || [];
      var current = this.state.currentGameFile;
      if (!current || games.length < 2) {
        this.isAdvancing = false;
        return;
      }
      var pos = games.findIndex(function (g) {
        return g.file === current;
      });
      var next = games[(pos + 1) % games.length];
      if (!next || !next.file || next.file === current) {
        this.isAdvancing = false;
        return;
      }
      this.isAdvancing = true;
      var teams = this.state.game.getNumTeams();
      var skill = this.state.game.getSkillName();
      fetch(next.file, {
        cache: 'no-store'
      }).then(function (resp) {
        return resp.ok ? resp.json() : Promise.reject(new Error("HTTP ".concat(resp.status)));
      }).then(function (raw) {
        var withMeta = applyLauncherSettings(raw, null, teams, skill);
        // The points travel with the next game, so the table keeps one
        // running total over everything played. They go in the spec
        // because the table plays the spec: every device counts the
        // same, including one that joins later.
        withMeta.meta.carried = GameUI.ReadTotals();
        var live = _this6.state.live;
        if (live) {
          // The table owns the game, so the table moves on to the next
          // one: the relay swaps it and hands it to every device at
          // once, with the controls back on the first team. A device
          // that changed game on its own would leave the others
          // playing the old one.
          return _this6.livePost('/live/action', {
            room: live.room,
            id: live.id,
            action: 'advance',
            args: [withMeta]
          }).then(function (body) {
            _this6.isAdvancing = false;
            if (body && body.error) {
              _this6.setState({
                liveError: 'The table did not move on: ' + body.error
              });
              return;
            }
            _this6.startNextGame(withMeta, next);
          });
        }
        _this6.startNextGame(withMeta, next);
      })["catch"](function () {
        _this6.isAdvancing = false;
      });
    }

    // ---- the points, across games -----------------------------------------
    // A game ends, its scores are added to the sitting's totals, and the next
    // game starts from there — so "all games played" is the sitting, not the
    // game in front of them. The totals live on the device and travel into
    // the spec as meta.carried, so a live table counts the same on both
    // screens. "Start a new sitting" in the launcher clears them.
  }, {
    key: "countGame",
    value: function countGame(game) {
      if (this.countedGame || !game || !game.isGameComplete()) return;
      this.countedGame = true;
      var totals = game.getRunningTotals();
      GameUI.WriteTotals(totals);
      this.setState({
        totals: totals
      });
    }
  }, {
    key: "handleNewSitting",
    value: function handleNewSitting(e) {
      if (e && e.target && e.target.blur) e.target.blur();
      GameUI.WriteTotals([0, 0]);
      this.setState({
        totals: [0, 0]
      });
    }
    // The scores at the end of a game: what each team took in this one and
    // the sitting's total, which is every game played so far. This is the end
    // of the game and nothing follows it — no next game, by itself or on a
    // button. The launcher (Config) is how another game is chosen.
    // The end of a game that is only the wall. The wall is still on screen —
    // that is where the four groups are explained — so the totals go
    // underneath it rather than in place of it.
  }, {
    key: "renderWallDone",
    value: function renderWallDone() {
      var game = this.state.game;
      var running = game.getRunningTotals();
      var carried = game.getCarriedTotals();
      var anyCarried = carried[0] != 0 || carried[1] != 0;
      var numTeams = game.getNumTeams();
      var scores = [];
      for (var i = 0; i < numTeams; i++) scores.push("".concat(game.teams[i].name, " ").concat(running[i]));
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row",
        key: "wallDone"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col text-muted"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
        className: "mb-0"
      }, "That\u2019s the game \u2014 ", scores.join(', '), anyCarried ? ', every wall played added up' : '', "."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "mb-0"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("small", null, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "Config"), " opens the launcher when you want another wall, and ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "Scores"), " shows what each group was worth."))));
    }
  }, {
    key: "renderFinalScores",
    value: function renderFinalScores() {
      var game = this.state.game;
      var totals = game.getTotals();
      var carried = game.getCarriedTotals();
      var running = game.getRunningTotals();
      var numTeams = game.getNumTeams();
      var anyCarried = carried[0] != 0 || carried[1] != 0;
      var live = this.state.live;
      var cards = [];
      for (var i = 0; i < numTeams; i++) {
        cards.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
          className: "col text-center",
          key: i
        }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
          className: "mb-1"
        }, game.teams[i].name), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
          style: {
            fontSize: 'clamp(34px, 9vw, 60px)'
          }
        }, running[i]), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
          className: "text-muted mb-0"
        }, anyCarried ? totals[i] + ' this game, ' + carried[i] + ' before it' : 'this game')));
      }
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row flex-fill align-items-center"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h3", {
        className: "text-muted text-center mb-1"
      }, "That\u2019s the game"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted text-center mb-4"
      }, "Every game played, added up. Nothing follows it \u2014", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, " Config"), " opens the launcher when you want another game, and the totals start again with", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, " Start a new sitting"), "."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, cards)));
    }
    // The next game in the list, on this device. At a table the host is the one
    // that asked for it, so it is also the one that starts playing it.
  }, {
    key: "startNextGame",
    value: function startNextGame(withMeta, next) {
      var _this7 = this;
      var game = new game_GameState(parseGame(withMeta));
      this.isAdvancing = false;
      this.setState({
        game: game,
        currentGameFile: next.file,
        currentGameName: next.name,
        answerText: '',
        answerVerdict: null,
        notice: {
          text: "That's the game \u2014 starting \u201C".concat(next.name, "\u201D."),
          "for": questionIdentity(game)
        }
      }, function () {
        return _this7.publishControl(game);
      });
    }

    // ------------------------------------------------------------- live tables
  }, {
    key: "handleLiveCode",
    value: function handleLiveCode(e) {
      this.setState({
        liveCode: e.target.value.toUpperCase()
      });
    }
  }, {
    key: "handleLiveJoinCode",
    value: function handleLiveJoinCode(e) {
      this.setState({
        liveJoinCode: e.target.value.toUpperCase()
      });
    }
  }, {
    key: "handleLiveRole",
    value: function handleLiveRole(e) {
      this.setState({
        liveRole: e.target.value
      });
    }

    // The file everyone at the table plays: the same one, with the shuffles off
    // and each wall's layout fixed, so every device deals the same board.
  }, {
    key: "sharedGame",
    value: function sharedGame(raw) {
      var game = JSON.parse(JSON.stringify(raw));
      game.meta = game.meta || {};
      game.meta.disableShuffleConnections = true;
      game.meta.disableShuffleSequences = true;
      game.meta.disableShuffleWalls = true;
      if (this.state.gmChoice === true || this.state.gmChoice === false) game.meta.gm = this.state.gmChoice;
      var _iterator2 = Main_createForOfIteratorHelper(game.walls || []),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var wall = _step2.value;
          if (!Array.isArray(wall.perm) || wall.perm.length != 16) wall.perm = js_Util.GetRandomPermutation(16);
        }
        // The vowels round invents its own spacing when it is read — a gap every
        // few consonants — so two devices reading the same file would show
        // different clues. Read it once here and write the clues into the spec,
        // exactly as the wall layout is fixed, so the table shares one board.
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if ((game.vowels || []).length > 0) {
        var read = new game_GameState(parseGame(game)).game.vowels;
        game.vowels = read.map(function (item) {
          return {
            desc: item.desc,
            data: item.data.map(function (word) {
              return {
                clue: word.clue,
                solution: word.solution,
                accepts: word.accepts || []
              };
            })
          };
        });
      }
      return game;
    }
  }, {
    key: "livePost",
    value: function livePost(path, body) {
      return fetch(path, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }).then(function (resp) {
        return resp.json()["catch"](function () {
          return {};
        });
      })["catch"](function () {
        return {
          error: 'the table server did not answer'
        };
      });
    }

    // Open the stream and wire the four things a room says.
  }, {
    key: "connectLive",
    value: function connectLive(live) {
      var _this8 = this;
      if (this.liveSource) {
        this.liveSource.close();
        this.liveSource = null;
      }
      var url = '/live/events?room=' + encodeURIComponent(live.room) + '&id=' + encodeURIComponent(live.id || '') + '&role=' + encodeURIComponent(live.role);
      var source = new EventSource(url);
      this.liveSource = source;
      var merge = function merge(fields) {
        _this8.setState(function (state) {
          return state.live ? immutability_helper_default()()(state, {
            live: {
              $merge: fields
            }
          }) : null;
        });
      };
      source.addEventListener('hello', function (e) {
        var data = JSON.parse(e.data);
        merge({
          id: data.id,
          role: data.role,
          controller: data.controller,
          gmRole: data.gmRole,
          connected: true
        });
        // The relay gives a free seat when the one asked for is taken, so
        // say which seat this device actually has.
        if (data.movedFrom) {
          var names = {
            gm: 'a game master',
            team0: 'Team 1',
            team1: 'Team 2',
            watch: 'a watcher'
          };
          _this8.setState({
            notice: {
              text: 'This table already has ' + (names[data.movedFrom] || data.movedFrom) + ' — you are ' + (names[data.role] || data.role) + '.',
              "for": questionIdentity(_this8.state.game)
            }
          });
        }
      });
      source.addEventListener('roster', function (e) {
        var data = JSON.parse(e.data);
        _this8.setState(function (state) {
          return state.live ? immutability_helper_default()()(state, {
            live: {
              $merge: {
                controller: data.controller,
                gmRole: data.gmRole,
                roles: data.roles
              }
            }
          }) : null;
        }, function () {
          return _this8.publishControl();
        });
      });
      source.addEventListener('game', function (e) {
        if (_this8.state.live && _this8.state.live.host) return; // already playing it here
        var game = new game_GameState(parseGame(JSON.parse(e.data)));
        _this8.setState({
          game: game,
          showConfig: false
        });
      });
      // A finished game hands on to the next one in the list. The relay sends
      // it to the whole table, so the devices move together and no one is left
      // playing the old game.
      source.addEventListener('nextgame', function (e) {
        if (_this8.state.live && _this8.state.live.host) return; // the host already has it
        var game = new game_GameState(parseGame(JSON.parse(e.data)));
        _this8.setState({
          game: game,
          showConfig: false,
          answerText: '',
          answerVerdict: null,
          notice: {
            text: 'The table has moved on to the next game.',
            "for": questionIdentity(game)
          }
        });
      });
      source.addEventListener('action', function (e) {
        var data = JSON.parse(e.data);
        _this8.applyAction(data.action, data.args);
      });
      // The relay replays the moves already played, so a device that joins in
      // the middle of a game arrives in step instead of at the beginning. The
      // host is already playing it and must not apply them twice.
      source.addEventListener('replay', function (e) {
        if (_this8.state.live && _this8.state.live.host) return;
        var data = JSON.parse(e.data);
        var _iterator3 = Main_createForOfIteratorHelper(data.actions || []),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var move = _step3.value;
            _this8.applyAction(move.action, move.args);
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      });
      source.addEventListener('refused', function (e) {
        var message = 'The table turned you away.';
        try {
          message = JSON.parse(e.data).error || message;
        } catch (err) {/* keep the default */}
        if (_this8.liveSource) {
          _this8.liveSource.close();
          _this8.liveSource = null;
        }
        // Keep the launcher on screen. A device that quietly leaves the
        // table would go on playing a game of its own.
        _this8.setState({
          live: null,
          liveError: message,
          showConfig: true
        });
      });
      source.onerror = function () {
        return merge({
          connected: false
        });
      };
    }

    // At a live table the controls belong to the team whose turn it is; everyone
    // else watches. The game master may take over when that team has nobody at
    // the table, so a game master playing both sides still can. On your own, of
    // course you may.
  }, {
    key: "canAct",
    value: function canAct() {
      var live = this.state.live;
      if (!live) return true;
      if (live.role === live.controller) return true;
      var game = this.state.game;
      if (!game || !game.hasGameMaster()) return false;
      if (!live.gmRole || live.role !== live.gmRole) return false;
      var teamRole = game.getNumTeams() > 1 ? game.turn === 0 ? 'team0' : 'team1' : null;
      return !teamRole || !(live.roles || {})[teamRole];
    }

    // Who may mark an answer: the tick, the cross and the typed answer box belong
    // to the game master. With no game master the game is automatic, so the team
    // holding the controls marks its own work.
  }, {
    key: "canJudge",
    value: function canJudge() {
      var live = this.state.live;
      if (!live) return true;
      var game = this.state.game;
      if (game && !game.hasGameMaster()) return live.role === live.controller;
      if (live.gmRole && live.role === live.gmRole) return true;
      // The game asks for a game master but nobody is in that role at the table:
      // the team on turn marks its own work rather than the game stalling.
      var gmHere = !!(live.gmRole && (live.roles || {})[live.gmRole]);
      return !gmHere && live.role === live.controller;
    }

    // The host keeps the table pointing at whoever should have the controls: the
    // team whose turn it is, so two players pick and play alternately. A game
    // master judges rather than plays. A one-team game stays with the table's own
    // role, which is the game master's when there is one.
  }, {
    key: "publishControl",
    value: function publishControl(game) {
      var _this9 = this;
      var live = this.state.live;
      if (!live || !live.host || !live.connected) return;
      var g = game || this.state.game;
      // Two teams take it in turns, so the controls follow the turn. A one-team
      // game has no turn to follow: the game master holds them if there is one,
      // otherwise the team playing does. Pinning them to a bare 'gm' seat left a
      // one-team table with controls nobody could hold.
      var want = g.getNumTeams() > 1 ? g.turn === 0 ? 'team0' : 'team1' : live.gmRole || 'team0';
      if (want === live.controller) return;
      this.livePost('/live/control', {
        room: live.room,
        id: live.id,
        to: want
      }).then(function (body) {
        if (body && body.error) _this9.setState({
          liveError: 'The controls did not move: ' + body.error
        });
        if (body && body.controller) _this9.setState(function (state) {
          return state.live ? immutability_helper_default()()(state, {
            live: {
              $merge: {
                controller: body.controller
              }
            }
          }) : null;
        });
      });
    }

    // Who may buzz. The vowels round is a race between the teams, so holding
    // the controls has nothing to do with it: either team at the table may
    // press, and the table decides which of them got there first. A game
    // master and a watcher do not buzz.
  }, {
    key: "canBuzz",
    value: function canBuzz() {
      var live = this.state.live;
      if (!live) return true;
      var game = this.state.game;
      if (!game || !game.isLeftRightEnabled()) return false;
      return live.role === 'team0' || live.role === 'team1';
    }

    // Apply an action to the game in front of us — whether we just made it or
    // heard it from the table.
  }, {
    key: "applyAction",
    value: function applyAction(name, args) {
      // One move, one meaning: the switch lives in game/Actions.js, which the
      // relay imports too. A judged move carries a verdict — the relay's, when
      // there is a table, because it grades for itself.
      var result = Actions_applyAction(this.state.game, name, args || []);
      if (!result.known) return;
      var next = {
        game: result.game
      };
      if (result.verdict) {
        next.answerText = '';
        next.answerVerdict = {
          ok: result.verdict.ok,
          message: result.verdict.message,
          "for": questionIdentity(result.game)
        };
      }
      this.setState(next);
      this.publishControl(result.game);
    }

    // Every control does the same two things: work out the next state, and — at a
    // live table — have everyone else do the same. The typed answer is the one
    // action the game master may also take while somebody else holds the
    // controls, so it passes on either right.
  }, {
    key: "play",
    value: function play(name, args) {
      var _this0 = this;
      var marking = name == 'answer' || name == 'connection';
      var allowed = name == 'buzz' ? this.canBuzz() : marking ? this.canAct() || this.canJudge() : this.canAct();
      if (!allowed) return;
      if (!this.state.live) {
        this.applyAction(name, args);
        return;
      }
      var live = this.state.live;
      this.livePost('/live/action', {
        room: live.room,
        id: live.id,
        action: name,
        args: args || []
      }).then(function (body) {
        if (body && body.error) {
          _this0.setState({
            liveError: body.error
          });
          return;
        }
        _this0.applyAction(name, args);
      });
    }
  }, {
    key: "startLiveTable",
    value: function startLiveTable(e) {
      var _this1 = this;
      if (e && e.preventDefault) e.preventDefault();
      var state = this.state;
      var raw = state.pending ? state.pending.raw : SampleGame;
      var shared = this.sharedGame(raw);
      // The relay plays the game it is given, so give it the same one this
      // device will play: the launcher's stages, teams, skill and game-master
      // choice folded in, not the bare file.
      var available = new game_GameState(parseGame(shared)).getEnabledStages().map(function (s) {
        return s.name;
      });
      var stages = state.stageChoices && state.stageChoices.length > 0 && state.stageChoices.length < available.length ? state.stageChoices : null;
      var withMeta = applyLauncherSettings(shared, stages, state.teamChoice, state.skillChoice, state.gmChoice);
      // The table plays this spec, so the sitting's totals travel with it
      // and every device at the table counts the same.
      withMeta.meta.carried = GameUI.ReadTotals();
      this.countedGame = false;
      this.setState({
        liveError: null
      });
      this.livePost('/live/create', {
        game: withMeta,
        role: state.liveRole,
        code: (state.liveCode || '').trim().toUpperCase()
      }).then(function (body) {
        if (!body || !body.room) {
          _this1.setState({
            liveError: body && body.error || 'could not open a table'
          });
          return;
        }
        var live = {
          room: body.room,
          id: body.id,
          role: body.role,
          controller: body.controller,
          gmRole: body.gmRole,
          host: true,
          connected: false,
          roles: {}
        };
        _this1.setState({
          live: live
        });
        _this1.connectLive(live);
        var game = new game_GameState(parseGame(withMeta));
        _this1.setState({
          game: game,
          showConfig: false,
          currentGameFile: state.pending ? state.pending.file : null,
          currentGameName: state.pending ? state.pending.name : null,
          notice: {
            text: 'Live table ' + body.room + ' — open the site on the other device and join with that code.',
            "for": questionIdentity(game)
          }
        }, function () {
          return _this1.publishControl(game);
        });
      });
    }
  }, {
    key: "joinLiveTable",
    value: function joinLiveTable(e) {
      var _this10 = this;
      if (e && e.preventDefault) e.preventDefault();
      var code = (this.state.liveJoinCode || '').trim().toUpperCase();
      if (!code) {
        this.setState({
          liveError: 'Give the code shown on the other device.'
        });
        return;
      }
      this.setState({
        liveError: null
      });
      this.livePost('/live/lookup', {
        room: code
      }).then(function (body) {
        if (!body || body.error || !body.ok) {
          _this10.setState({
            liveError: body && body.error || 'No table with the code ' + code + '.'
          });
          return;
        }
        var live = {
          room: code,
          id: null,
          role: _this10.state.liveRole,
          controller: body.controller,
          gmRole: body.gmRole,
          host: false,
          connected: false,
          roles: body.roles || {}
        };
        _this10.setState({
          live: live,
          showConfig: false,
          notice: {
            text: 'Joining table ' + code + '…',
            "for": questionIdentity(_this10.state.game)
          }
        });
        _this10.connectLive(live);
      });
    }
  }, {
    key: "leaveLiveTable",
    value: function leaveLiveTable(e) {
      if (e && e.preventDefault) e.preventDefault();
      if (this.liveSource) {
        this.liveSource.close();
        this.liveSource = null;
      }
      this.setState({
        live: null,
        liveError: null
      });
    }

    // ------------------------------------------------------------------ render
  }, {
    key: "handleEnterScores",
    value: function handleEnterScores(e) {
      e.target.blur();
      this.setState({
        showScores: true
      });
    }
  }, {
    key: "handleExitScores",
    value: function handleExitScores(e) {
      if (e && e.target && e.target.blur) e.target.blur();
      this.setState({
        showScores: false
      });
    }

    // The scoreboard: what each team has won, in the order they won it.
  }, {
    key: "renderScores",
    value: function renderScores() {
      var game = this.state.game;
      var log = game.scoreLog || [];
      var totals = game.getTotals();
      var carried = game.getCarriedTotals();
      var running = game.getRunningTotals();
      var numTeams = game.getNumTeams();
      var columns = [];
      var _loop3 = function _loop3(i) {
        var entries = log.filter(function (e) {
          return e.team == i;
        });
        columns.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
          className: "col",
          key: i
        }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
          className: "mb-1"
        }, game.teams[i].name, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
          className: "badge badge-info ml-2"
        }, totals[i]), carried[0] != 0 || carried[1] != 0 ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
          className: "badge badge-secondary ml-2",
          title: "This game plus every game played before it"
        }, running[i], " all games") : null), entries.length == 0 ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
          className: "text-muted"
        }, "Nothing yet.") : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("ul", {
          className: "list-unstyled mb-0"
        }, entries.map(function (e, j) {
          return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("li", {
            key: j,
            className: "border-bottom py-1"
          }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("small", {
            className: "text-muted text-uppercase mr-2"
          }, STAGE_LABELS[e.round] || e.round), e.label ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", null, e.label) : null, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
            className: "ml-2 ".concat(e.points < 0 ? 'text-danger' : 'text-success')
          }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("b", null, e.points > 0 ? "+".concat(e.points) : e.points)));
        }))));
      };
      for (var i = 0; i < numTeams; i++) {
        _loop3(i);
      }
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal",
        style: {
          display: 'block',
          overflowY: 'auto'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-dialog modal-dialog-centered modal-lg",
        style: {
          maxWidth: '900px'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-content",
        style: {
          maxHeight: 'calc(100vh - 3rem)'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-header"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
        className: "modal-title"
      }, "Scores"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "close",
        onClick: this.handleExitScores
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", null, "\xD7"))), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-body text-left",
        style: {
          overflowY: 'auto'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, columns)), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-footer"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-primary",
        onClick: this.handleExitScores
      }, "Close")))));
    }
  }, {
    key: "renderLauncher",
    value: function renderLauncher() {
      var _this11 = this;
      var state = this.state;
      var games = state.games;
      var pendingName = state.pending ? state.pending.name : null;
      var available = state.availableStages || [];
      var choices = state.stageChoices || [];
      var gameList = games.length > 0 ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "list-group mb-2",
        style: {
          maxHeight: '35vh',
          overflowY: 'auto'
        }
      }, games.map(function (g) {
        return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
          key: g.file,
          type: "button",
          "data-file": g.file,
          "data-name": g.name,
          className: "list-group-item list-group-item-action".concat(pendingName === g.name ? ' active' : ''),
          onClick: _this11.handlePickGame
        }, g.name, g.description ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("small", {
          className: "d-block text-muted"
        }, g.description) : null);
      })) : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-2"
      }, "No bundled games found \u2014 load one below, or just start with the sample.");
      var stageBoxes = available.map(function (s) {
        return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
          className: "form-check form-check-inline",
          key: s
        }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
          className: "form-check-input",
          type: "checkbox",
          id: "stage-".concat(s),
          "data-stage": s,
          checked: choices.includes(s),
          onChange: _this11.handleStageToggle
        }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
          className: "form-check-label",
          htmlFor: "stage-".concat(s)
        }, STAGE_LABELS[s] || s));
      });
      var fileSkill = state.pending && state.pending.raw && state.pending.raw.meta ? state.pending.raw.meta.skill : null;
      var effectiveSkillName = state.skillChoice || (game_GameState.SKILL_ORDER.includes(fileSkill) ? fileSkill : game_GameState.DEFAULT_SKILL);
      var effectiveSkill = game_GameState.SKILL_LEVELS[effectiveSkillName];
      var fileGm = state.pending && state.pending.raw && state.pending.raw.meta && state.pending.raw.meta.gm !== undefined ? !!state.pending.raw.meta.gm : null;
      var gmBoxes = [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline",
        key: "file"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "gm",
        id: "gm-file",
        value: "",
        checked: state.gmChoice == null,
        onChange: this.handleGmChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "gm-file"
      }, "As the game file asks")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline",
        key: "yes"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "gm",
        id: "gm-yes",
        value: "1",
        checked: state.gmChoice === true,
        onChange: this.handleGmChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "gm-yes"
      }, "With a game master")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline",
        key: "no"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "gm",
        id: "gm-no",
        value: "0",
        checked: state.gmChoice === false,
        onChange: this.handleGmChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "gm-no"
      }, "Automatic \u2014 no game master"))];
      var skillBoxes = [/*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline",
        key: "file"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "skill",
        id: "skill-file",
        value: "",
        checked: state.skillChoice == null,
        onChange: this.handleSkillChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "skill-file"
      }, "As the game file asks"))].concat(game_GameState.SKILL_ORDER.map(function (name) {
        return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
          className: "form-check form-check-inline",
          key: name
        }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
          className: "form-check-input",
          type: "radio",
          name: "skill",
          id: "skill-".concat(name),
          value: name,
          checked: state.skillChoice === name,
          onChange: _this11.handleSkillChoice
        }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
          className: "form-check-label",
          htmlFor: "skill-".concat(name)
        }, game_GameState.SKILL_LEVELS[name].label));
      }));
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal",
        style: {
          display: 'block',
          overflowY: 'auto'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-dialog modal-dialog-centered modal-lg",
        style: {
          maxWidth: '900px'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-content",
        style: {
          maxHeight: 'calc(100vh - 3rem)'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-header"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h5", {
        className: "modal-title"
      }, "Pi Connect", ' · ', /*#__PURE__*/(react_production_min_namespaceFn().createElement)("small", {
        className: "text-muted ml-2",
        style: {
          fontSize: '13px'
        },
        title: 'Built ' + "2026-12-20 19:43"
      }, "5bf21e2-dirty")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("a", {
        className: "ml-auto",
        href: "manual.html",
        target: "_blank",
        rel: "noopener noreferrer"
      }, "How to play")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-body text-left",
        style: {
          overflowY: 'auto'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", null, "Game"), gameList, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col-md-6"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "mb-1"
      }, "Load from a file"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "file",
        accept: ".json,application/json",
        className: "form-control-file",
        onChange: this.handleFileLoad
      })), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col-md-6"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "mb-1"
      }, "Load from a URL"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "input-group"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "text",
        className: "form-control",
        placeholder: "games/my-game.json",
        value: state.urlInput,
        onChange: this.handleUrlChange
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "input-group-append"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-outline-secondary",
        onClick: this.handleUrlLoad
      }, "Load"))))), state.pendingError ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "alert alert-danger mt-2 mb-0 py-2"
      }, state.pendingError) : null, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("hr", null), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", null, "Rounds to play"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1"
      }, "Untick the rounds you don't want \u2014 a game can be a single wall, for instance."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", null, stageBoxes.length ? stageBoxes : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "text-muted"
      }, "\u2014")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", {
        className: "mt-3"
      }, "Teams"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "teams",
        id: "teams-1",
        value: "1",
        checked: state.teamChoice === 1,
        onChange: this.handleTeamChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "teams-1"
      }, "One team (solve the puzzles)")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "teams",
        id: "teams-2",
        value: "2",
        checked: state.teamChoice === 2,
        onChange: this.handleTeamChoice
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "teams-2"
      }, "Two teams (head to head)")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", {
        className: "mt-3"
      }, "Game master"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1"
      }, "With a game master, they approve each answer with the tick and cross. Without one the game is automatic: those buttons are hidden and the typed answer is what counts."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", null, gmBoxes), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "mb-1"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, state.gmChoice == null ? fileGm === false ? 'Automatic' : 'With a game master' : state.gmChoice ? 'With a game master' : 'Automatic')), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", {
        className: "mt-3"
      }, "Skill level"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1"
      }, "Sets the wall's clock, how many wrong guesses it allows and whether Reveal may finish it."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", null, skillBoxes), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "mb-1"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, effectiveSkill.label), ": ", effectiveSkill.blurb), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("h6", {
        className: "mt-3"
      }, "Live table"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1"
      }, "Two devices, one game, in step. One ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "opens the table"), " \u2014 type a code or leave it blank for a random one \u2014 and reads it out; the other ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "joins"), " with it. Whoever holds the controls plays and everyone else watches."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1"
      }, "Join as the ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "team you are playing"), " \u2014 ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "Team 1"), "and ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "Team 2"), " \u2014 and the controls move with the turn, so you take it in turns to pick from the board. A", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, "game master"), " judges with the tick, the cross and the answer box instead of playing."), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "liveRole",
        id: "live-gm",
        value: "gm",
        checked: state.liveRole === 'gm',
        onChange: this.handleLiveRole
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "live-gm"
      }, "Game master")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "liveRole",
        id: "live-team0",
        value: "team0",
        checked: state.liveRole === 'team0',
        onChange: this.handleLiveRole
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "live-team0"
      }, "Team 1")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "liveRole",
        id: "live-team1",
        value: "team1",
        checked: state.liveRole === 'team1',
        onChange: this.handleLiveRole
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "live-team1"
      }, "Team 2")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "form-check form-check-inline"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        className: "form-check-input",
        type: "radio",
        name: "liveRole",
        id: "live-watch",
        value: "watch",
        checked: state.liveRole === 'watch',
        onChange: this.handleLiveRole
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("label", {
        className: "form-check-label",
        htmlFor: "live-watch"
      }, "Watch only")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "mt-1 d-flex align-items-center"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-outline-primary",
        onClick: this.startLiveTable
      }, "Open a table"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "text",
        className: "form-control ml-2",
        style: {
          width: '110px',
          textTransform: 'uppercase'
        },
        placeholder: "code (or blank)",
        value: state.liveCode,
        onChange: this.handleLiveCode
      })), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "mt-1 d-flex align-items-center"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "mr-2"
      }, "or join one:"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "text",
        className: "form-control mr-2",
        style: {
          width: '110px',
          textTransform: 'uppercase'
        },
        placeholder: "CODE",
        value: state.liveJoinCode,
        onChange: this.handleLiveJoinCode
      }), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-outline-secondary",
        onClick: this.joinLiveTable
      }, "Join"), !state.live ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-outline-danger ml-2",
        onClick: this.leaveLiveTable
      }, "Leave")), !state.live ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-muted mb-1 mt-1"
      }, "At table ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, state.live.room), " as", ' ', /*#__PURE__*/(react_production_min_namespaceFn().createElement)("strong", null, state.live.role), state.live.connected ? '' : ' — reconnecting…'), !state.liveError ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "text-danger mb-1"
      }, state.liveError), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("hr", null), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("p", {
        className: "mb-1"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("a", {
        onClick: this.handleCoinToss,
        href: "#"
      }, "Coin toss"), ": ", state.coinToss == null ? '(click to toss)' : state.coinToss ? 'Heads/Left' : 'Tails/Right'), state.teamChoice === 2 ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)(components_GamepadsConfig, {
        gamepads: state.gamepads,
        onClick: this.handleGamepadClick
      }))) : null), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "modal-footer"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "mr-auto text-left"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("small", {
        className: "text-muted d-block"
      }, state.totals && (state.totals[0] || state.totals[1]) ? 'Played so far: Team 1 ' + state.totals[0] + ', Team 2 ' + state.totals[1] + '. The next game adds to it.' : 'Nothing played yet in this sitting.'), state.totals && (state.totals[0] || state.totals[1]) ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-outline-secondary btn-sm mt-1",
        onClick: this.handleNewSitting
      }, "Start a new sitting") : null), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-success",
        onClick: this.handleStartGame
      }, "Start"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-secondary",
        onClick: this.handleExitConfig
      }, "Cancel")))));
    }
  }, {
    key: "render",
    value: function render() {
      var teamCards = [];
      var game = this.state.game;
      var stage = game.stage;
      var substage = game.substage;
      var numTeams = game.getNumTeams();
      for (var i = 0; i < numTeams; i++) {
        var glow = !(stage == game_GameState.STAGE_VOWELS && (substage == game_GameState.SUBSTAGE_CATEGORY || substage == game_GameState.SUBSTAGE_MAIN)) && i == game.turn;
        teamCards.push(/*#__PURE__*/(react_production_min_namespaceFn().createElement)(components_TeamCard, {
          key: i,
          name: game.teams[i].name,
          score: game.teams[i].score,
          isOnRight: i == 1,
          glow: glow,
          onNameChange: this.teamNameChangeCallbacks[i],
          onScoreChange: this.teamScoreChangeCallbacks[i],
          onScoreInc: this.teamScoreIncCallbacks[i]
        }));
      }
      var timer = game.timer;
      var skill = game.getSkill();
      var gmMode = game.hasGameMaster();
      var blocked = !this.canAct();
      var judgeBlocked = !this.canJudge();
      // The answer box and the clock belong to the player on turn *or* to the
      // game master: on two devices the teams cannot hear each other, so
      // whoever holds the controls has to be able to type their answer.
      var eitherBlocked = blocked && judgeBlocked;
      var progressVal = timer.progressVal;
      var timerRed = timer.isExpired();
      var startStopButton = timer.isRunning() ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-danger",
        onClick: this.handleTimerStop
      }, "Stop") : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-success".concat(timer.isValid() && !eitherBlocked ? '' : ' disabled'),
        onClick: this.handleTimerStart
      }, "Start");
      var chooseHeader = stage == game_GameState.STAGE_CONNECTIONS ? 'Connections' : stage == game_GameState.STAGE_SEQUENCES ? 'Sequences' : stage == game_GameState.STAGE_WALL ? 'Wall' : '';
      var isActive = timer.isRunning();
      var numPanelChoices = stage == game_GameState.STAGE_CONNECTIONS ? game.game.connections.length : stage == game_GameState.STAGE_SEQUENCES ? game.game.sequences.length : game.game.walls.length;
      // The group whose connection is being asked for, if any. That is the
      // row the wall rings, so the question and the four tiles it is about
      // are seen together.
      var pendingWallGroup = stage == game_GameState.STAGE_WALL ? game.getPendingWallGroup() : null;
      // The row the wall rings: the one being asked for, so the question and
      // the four tiles it is about are seen together. Nothing is ringed while
      // the wall is still being solved — there is no question yet, and a ring
      // on the first row said there was.
      var wallRowIndex = pendingWallGroup != null && game.wall.found.length == 4 ? game.wall.found.indexOf(pendingWallGroup) : -1;
      // A game that ends at its chooser hands over by itself; a game that
      // ends on the vowels board stops there, and the scores are the board.
      // A game that is only the wall is the third case: the wall stays,
      // because the four groups are explained on it, and the totals go under
      // it (renderWallDone) instead of taking it away.
      var wallAsks = stage == game_GameState.STAGE_WALL && game.isWallAsking();
      var showFinalScores = game.isGameComplete() && substage != game_GameState.SUBSTAGE_CHOOSE && !wallAsks;
      var wallEndsTheGame = game.endsOnTheWall();
      var panel = substage == game_GameState.SUBSTAGE_CHOOSE ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)(Choose, {
        numChoices: numPanelChoices,
        chosen: game.chosen,
        header: chooseHeader,
        onClick: this.handleChooseClick
      }) : stage == game_GameState.STAGE_WALL ? [/*#__PURE__*/(react_production_min_namespaceFn().createElement)(Wall, {
        key: "wall",
        data: game.game.walls[game.puzzleIndex],
        index: wallRowIndex,
        progressVal: progressVal,
        isRevealed: game.isRevealed,
        strikes: game.wall.strikes,
        lives: skill.lives,
        livesFrom: skill.livesFrom,
        skillLabel: skill.label,
        lifeToken: game.game.meta.wallLifeToken,
        selected: game.wall.selected,
        found: game.wall.found,
        asked: game.wall.askedConnections,
        onClick: this.handleWallClick
      }), wallEndsTheGame ? this.renderWallDone() : null] : showFinalScores ? this.renderFinalScores() : this.state.game.isConnectionsTypeStage() ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)(Connections, {
        data: stage == game_GameState.STAGE_CONNECTIONS ? game.game.connections[game.puzzleIndex] : game.game.sequences[game.puzzleIndex],
        index: game.clueIndex,
        progressVal: progressVal,
        isRevealed: game.isRevealed,
        isActive: isActive
      }) : stage == game_GameState.STAGE_VOWELS ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)(Vowels, {
        data: game.game.vowels[game.puzzleIndex],
        index: game.clueIndex,
        isRevealed: game.isRevealed,
        showPuzzle: substage != game_GameState.SUBSTAGE_CATEGORY
      }) : null;
      var correctWrongDisabled = !game.isCorrectWrongEnabled() || judgeBlocked;
      var leftRightDisabled = !game.isLeftRightEnabled() || !this.canBuzz();
      // The buzz, and it is one button per device. Two unlabelled arrows
      // left everyone guessing which was theirs, and pressing the wrong
      // one handed the question to the other team. At a table each device
      // buzzes for its own team; on one device — no table — the host
      // presses the team's own arrow, which is how it plays solo. The
      // buttons appear with the clue, not on the category before it.
      var myTeamId = this.state.live && this.state.live.role === 'team1' ? 1 : 0;
      var buzzSeat = !this.state.live || this.state.live.role === 'team0' || this.state.live.role === 'team1';
      var myTeamName = game.teams[myTeamId] && game.teams[myTeamId].name ? game.teams[myTeamId].name : 'Team ' + (myTeamId + 1);
      var buzzButtons = numTeams > 1 && buzzSeat && stage == game_GameState.STAGE_VOWELS && substage == game_GameState.SUBSTAGE_MAIN ? this.state.live ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-warning py-0".concat(leftRightDisabled ? ' disabled' : ''),
        onClick: this.handleBuzz
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        style: {
          fontSize: '20px'
        }
      }, "Buzz \u2014 " + myTeamName))) : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-primary py-0".concat(leftRightDisabled ? ' disabled' : ''),
        onClick: this.handleLeft
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        style: {
          fontSize: '20px'
        }
      }, "\u25C4")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-info py-0".concat(leftRightDisabled ? ' disabled' : ''),
        onClick: this.handleRight
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        style: {
          fontSize: '20px'
        }
      }, "\u25BA"))) : null;
      var correctWrongButtons = [buzzButtons, !gmMode ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2",
        key: "cw"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-success py-0".concat(correctWrongDisabled ? ' disabled' : ''),
        onClick: this.handleCorrect
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        style: {
          fontSize: '20px'
        }
      }, "\u2713")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-danger py-0".concat(correctWrongDisabled ? ' disabled' : ''),
        onClick: this.handleWrong
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        style: {
          fontSize: '20px'
        }
      }, "\u2717")))].filter(function (x) {
        return x != null;
      });
      // The box goes once the puzzle is answered, but the verdict stays up so
      // the team can see what they scored.
      var isWallConnection = game.stage == game_GameState.STAGE_WALL;
      var answerBox = !game.isAnswerBoxEnabled() ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)((react_production_min_namespaceFn().Fragment), null, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "text",
        className: "form-control",
        placeholder: isWallConnection ? 'Name the connection — a few words, then Enter or Check' : 'Type the answer, then press Enter or Check',
        value: this.state.answerText,
        readOnly: eitherBlocked,
        onChange: this.handleAnswerChange,
        onKeyDown: this.handleAnswerKeyDown,
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: false
      })), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col-auto ml-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-primary".concat(eitherBlocked ? ' disabled' : ''),
        onClick: this.handleAnswerCheck
      }, "Check")), !isWallConnection ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col-auto ml-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-outline-secondary",
        onClick: this.handleAnswerSkip
      }, "Skip")));
      var answerBar = answerBox == null && this.state.answerVerdict == null ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row no-gutters align-items-center mb-2"
      }, answerBox, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col-auto ml-3 text-left answer-verdict",
        style: {
          minWidth: '170px'
        }
      }, !this.state.answerVerdict ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: this.state.answerVerdict.ok ? 'text-success' : 'text-danger'
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("b", null, this.state.answerVerdict.message))));
      // A wall belongs to one player until it is solved or the clock runs
      // out. When the clock wins, the tiles stop answering — so say which of
      // the two happened, on every device, or a finished wall looks like a
      // broken one.
      var wallTimeUp = stage == game_GameState.STAGE_WALL && substage == game_GameState.SUBSTAGE_MAIN && game.wall.found.length != 4 && game.getTimeout() != 0 && timer.isExpired();
      var scoresModal = this.state.showScores ? this.renderScores() : null;
      var modal = this.state.showConfig ? [this.renderLauncher(), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        key: "backdrop",
        className: "modal-backdrop",
        style: {
          opacity: '0.6'
        }
      })] : null;
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "container text-center d-flex flex-column game-container",
        style: {
          maxWidth: '1000px',
          height: '100%'
        }
      }, modal, scoresModal, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row"
      }, teamCards), panel, answerBar, !wallTimeUp ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row no-gutters"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col text-center text-danger"
      }, "The wall\u2019s time is up \u2014 ", game.isRevealEnabled() ? /*#__PURE__*/(react_production_min_namespaceFn().createElement)((react_production_min_namespaceFn().Fragment), null, "press ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("b", null, "Reveal"), " to see the groups and hand the wall on.") : /*#__PURE__*/(react_production_min_namespaceFn().createElement)((react_production_min_namespaceFn().Fragment), null, "press ", /*#__PURE__*/(react_production_min_namespaceFn().createElement)("b", null, "Back"), " to move on."))), !this.state.notice ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "row no-gutters"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "col text-center text-muted"
      }, this.state.notice.text)), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("footer", {
        className: "game-footer"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-toolbar w-100"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, startStopButton, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-primary".concat(eitherBlocked ? ' disabled' : ''),
        onClick: this.handleTimerReset
      }, "Reset")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "input-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("input", {
        type: "text",
        className: "form-control input-lg".concat(timerRed ? ' text-danger' : ''),
        value: timer.getText(),
        readOnly: timer.isRunning(),
        onChange: this.handleTimerChange,
        ref: this.timerInput,
        style: {
          border: '0',
          width: 'clamp(64px, 17vw, 100px)',
          fontSize: 'clamp(20px, 5.2vw, 32px)',
          textAlign: 'center'
        }
      })), correctWrongButtons, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-info".concat(game.isPrevEnabled() && !blocked ? '' : ' disabled'),
        onClick: this.handlePrev
      }, "Prev"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-primary".concat(game.isNextEnabled() && !blocked ? '' : ' disabled'),
        onClick: this.handleNext
      }, "Next")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-info".concat(game.isBackEnabled() && !blocked ? '' : ' disabled'),
        onClick: this.handleBack
      }, "Back")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group mr-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-outline-secondary",
        onClick: this.handleEnterScores
      }, "Scores")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group flex-grow-1"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md flex-grow-1",
        onClick: this.handleEnterConfig
      }, "Config"), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-warning".concat(numTeams > 1 && !blocked ? '' : ' disabled'),
        onClick: this.handleTurn
      }, "Turn")), gmMode ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "d-flex align-items-center ml-2",
        title: "No game master: answers are marked by the answer box alone."
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "badge badge-secondary",
        style: {
          fontSize: '13px',
          padding: '7px 8px'
        }
      }, "Automatic")), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "d-flex align-items-center ml-2",
        title: skill.blurb
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "badge badge-info",
        style: {
          fontSize: '13px',
          padding: '7px 8px'
        }
      }, skill.label)), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "d-flex align-items-center ml-2",
        title: 'Build ' + "5bf21e2-dirty" + ', built ' + "2026-12-20 19:43"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "text-muted",
        style: {
          fontSize: '12px'
        }
      }, "5bf21e2-dirty")), !this.state.live ? null : /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "d-flex align-items-center ml-2",
        title: blocked ? judgeBlocked ? 'Someone else is playing: you are watching this table.' : 'You are marking this table; the team on turn plays it.' : 'The controls are yours.'
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("span", {
        className: "badge ".concat(blocked ? judgeBlocked ? 'badge-secondary' : 'badge-info' : 'badge-success'),
        style: {
          fontSize: '13px',
          padding: '7px 8px'
        }
      }, this.state.live.room, " \xB7 ", blocked ? judgeBlocked ? 'watching' : 'judging' : 'your go')), /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "btn-group ml-2"
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)("button", {
        type: "button",
        className: "btn btn-md btn-info".concat(game.isRevealEnabled() && !blocked ? '' : ' disabled'),
        onClick: this.handleReveal
      }, "Reveal")))));
    }
  }], [{
    key: "GetGamepadSummary",
    value: function GetGamepadSummary(g) {
      return {
        buttons: g.buttons.map(function (b) {
          return b.pressed;
        }),
        axes: g.axes.slice(0)
      };
    }
  }, {
    key: "ReadTotals",
    value: function ReadTotals() {
      try {
        var raw = window.localStorage.getItem('pi-connect.totals');
        var parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) return [parseInt(parsed[0]) || 0, parseInt(parsed[1]) || 0];
      } catch (err) {/* nothing stored yet, or no storage to use */}
      return [0, 0];
    }
  }, {
    key: "WriteTotals",
    value: function WriteTotals(totals) {
      try {
        window.localStorage.setItem('pi-connect.totals', JSON.stringify([totals[0], totals[1]]));
      } catch (err) {/* nothing to be done about it */}
    }
  }]);
}((react_production_min_namespaceFn().Component));
;
var Main = /*#__PURE__*/function (_Component2) {
  function Main(props) {
    Main_classCallCheck(this, Main);
    return Main_callSuper(this, Main, [props]);
  }
  Main_inherits(Main, _Component2);
  return Main_createClass(Main, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/(react_production_min_namespaceFn().createElement)("div", {
        className: "container",
        style: {
          height: '100%'
        }
      }, /*#__PURE__*/(react_production_min_namespaceFn().createElement)(GameUI, null));
    }
  }]);
}((react_production_min_namespaceFn().Component));
;
var wrapper = document.getElementById('app-main');
wrapper ? (react_dom_production_min_namespaceFn().render)(/*#__PURE__*/(react_production_min_namespaceFn().createElement)(Main, null), wrapper) : false;
/* harmony default export */ const components_Main = ((/* unused pure expression or super */ null && (Main)));
;// ./src/index.js


})();

/******/ })()
;
//# sourceMappingURL=main.js.map