var e=Object.defineProperty,t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var r=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function ie(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=function(e,t){return ie(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function me(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ie(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return ie(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),i=t(((e,t)=>{t.exports=r()})),a=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function o(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:a(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var s=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},c=e=>{let t=s(e);return t.charAt(0).toUpperCase()+t.slice(1)},l=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},u={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function d(e){return e!=null}function f(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??u.width,a=e.size??e.height??u.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],f=t.includeDefaultClasses===!1?l(...c):l(`lucide`,...s,...c),p=t.strokeWidth??u[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(p)*Number(e.size??e.width??u.width)/Number(t.size??t.width??u.width);Number.isFinite(n)&&(p=n)}return[`svg`,{...Object.entries(u).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&d(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&d(t.width)&&{[r(`width`)]:t.width},...`height`in t&&d(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:p,...f&&{[r(`class`)]:f},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function p(e,t={}){return f(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var m=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},h=i(),g=h.createContext({}),_=()=>h.useContext(g),v=h.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:u=[],icon:d={node:u,aliases:[],size:24},...f},g)=>{let{size:v=24,strokeWidth:y=2,absoluteStrokeWidth:b=!1,nonScalingStroke:ee=!1,color:te=`currentColor`,className:ne=``}=_()??{},x=m(f),[re,ie,ae=[]]=p(d,{color:e??te,width:n??t??v,height:r??t??v,strokeWidth:i??y,absoluteStrokeWidth:a??b,nonScalingStroke:o??ee,className:l(ne,s),hasA11yProp:x,attributes:f});return h.createElement(re,{ref:g,...ie},[...ae.map(([e,t])=>h.createElement(e,t)),...Array.isArray(c)?c:[c]])});function y(e,t=[],n=[]){let r=typeof e==`string`?o(e,t,n):e,i=h.forwardRef(({className:e,...t},n)=>h.createElement(v,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=c(r.name)),i}var b={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]};b.node;var ee=y(b),te={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};te.node;var ne=y(te),x={name:`arrow-up-down`,size:24,node:[[`path`,{d:`m21 16-4 4-4-4`,key:`f6ql7i`}],[`path`,{d:`M17 20V4`,key:`1ejh1v`}],[`path`,{d:`m3 8 4-4 4 4`,key:`11wl7u`}],[`path`,{d:`M7 4v16`,key:`1glfcx`}]]};x.node;var re=y(x),ie={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]};ie.node;var ae=y(ie),oe={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]};oe.node;var se=y(oe),ce={name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]};ce.node;var le=y(ce),ue={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};ue.node;var de=y(ue),fe={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]};fe.node;var pe=y(fe),me={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};me.node;var he=y(me),ge={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};ge.node;var _e=y(ge),ve={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};ve.node;var ye=y(ve),be={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};be.node;var xe=y(be),Se={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};Se.node;var Ce=y(Se),we={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]};we.node;var Te=y(we),S={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]],aliases:[`panels-left-right`]};S.node;var C=y(S),Ee={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};Ee.node;var et=y(Ee),tt={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};tt.node;var nt=y(tt),rt={name:`ellipsis`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`19`,cy:`12`,r:`1`,key:`1wjl8i`}],[`circle`,{cx:`5`,cy:`12`,r:`1`,key:`1pcz8c`}]],aliases:[`more-horizontal`]};rt.node;var w=y(rt),it={name:`eraser`,size:24,node:[[`path`,{d:`M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21`,key:`g5wo59`}],[`path`,{d:`m5.082 11.09 8.828 8.828`,key:`1wx5vj`}]]};it.node;var at=y(it),ot={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]};ot.node;var st=y(ot),ct={name:`file-check-corner`,size:24,node:[[`path`,{d:`M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6`,key:`g5mvt7`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m14 20 2 2 4-4`,key:`15kota`}]],aliases:[`file-check-2`]};ct.node;var lt=y(ct),ut={name:`file-clock`,size:24,node:[[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4.512`,key:`10j71e`}],[`path`,{d:`M7 15.5v1.7l1 .625`,key:`cwgthf`}],[`circle`,{cx:`7`,cy:`17`,r:`5`,key:`1gmidx`}]]};ut.node;var dt=y(ut),ft={name:`file-exclamation-point`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`file-warning`]};ft.node;var pt=y(ft),mt={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};mt.node;var ht=y(mt),gt={name:`file-x-corner`,size:24,node:[[`path`,{d:`M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5`,key:`1jo35a`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m15 17 5 5`,key:`36xl1x`}],[`path`,{d:`m20 17-5 5`,key:`vdz27y`}]],aliases:[`file-x-2`]};gt.node;var _t=y(gt),vt={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]};vt.node;var yt=y(vt),bt={name:`grip-vertical`,size:24,node:[[`circle`,{cx:`9`,cy:`12`,r:`1`,key:`1vctgf`}],[`circle`,{cx:`9`,cy:`5`,r:`1`,key:`hp0tcf`}],[`circle`,{cx:`9`,cy:`19`,r:`1`,key:`fkjjf6`}],[`circle`,{cx:`15`,cy:`12`,r:`1`,key:`1tmaij`}],[`circle`,{cx:`15`,cy:`5`,r:`1`,key:`19l28e`}],[`circle`,{cx:`15`,cy:`19`,r:`1`,key:`f4zoj3`}]]};bt.node;var xt=y(bt),St={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};St.node;var Ct=y(St),wt={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};wt.node;var Tt=y(wt),Et={name:`italic`,size:24,node:[[`line`,{x1:`19`,x2:`10`,y1:`4`,y2:`4`,key:`15jd3p`}],[`line`,{x1:`14`,x2:`5`,y1:`20`,y2:`20`,key:`bu0au3`}],[`line`,{x1:`15`,x2:`9`,y1:`4`,y2:`20`,key:`uljnxc`}]]};Et.node;var en=y(Et),tn={name:`letter-b`,size:24,node:[[`path`,{d:`M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8`,key:`mg9rjx`}]],aliases:[`bold`]};tn.node;var nn=y(tn),rn={name:`link-horizontal`,size:24,node:[[`path`,{d:`M9 17H7A5 5 0 0 1 7 7h2`,key:`8i5ue5`}],[`path`,{d:`M15 7h2a5 5 0 1 1 0 10h-2`,key:`1b9ql8`}],[`line`,{x1:`8`,x2:`16`,y1:`12`,y2:`12`,key:`1jonct`}]],aliases:[`link-2`]};rn.node;var an=y(rn),on={name:`list-ordered`,size:24,node:[[`path`,{d:`M11 5h10`,key:`1cz7ny`}],[`path`,{d:`M11 12h10`,key:`1438ji`}],[`path`,{d:`M11 19h10`,key:`11t30w`}],[`path`,{d:`M4 4h1v5`,key:`10yrso`}],[`path`,{d:`M4 9h2`,key:`r1h2o0`}],[`path`,{d:`M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`,key:`xtkcd5`}]]};on.node;var sn=y(on),cn={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};cn.node;var ln=y(cn),un={name:`list`,size:24,node:[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]};un.node;var dn=y(un),fn={name:`map-pin`,size:24,node:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]};fn.node;var pn=y(fn),mn={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};mn.node;var hn=y(mn),gn={name:`message-circle`,size:24,node:[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]};gn.node;var _n=y(gn),vn={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};vn.node;var yn=y(vn),bn={name:`move-right`,size:24,node:[[`path`,{d:`m18 8 4 4-4 4`,key:`1ak13k`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]};bn.node;var xn=y(bn),Sn={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]};Sn.node;var Cn=y(Sn),wn={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};wn.node;var Tn=y(wn),En={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]};En.node;var er=y(En),tr={name:`phone`,size:24,node:[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]};tr.node;var nr=y(tr),rr={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};rr.node;var ir=y(rr),ar={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};ar.node;var or=y(ar),sr={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]};sr.node;var cr=y(sr),lr={name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]};lr.node;var ur=y(lr),dr={name:`remove-formatting`,size:24,node:[[`path`,{d:`M4 7V4h16v3`,key:`9msm58`}],[`path`,{d:`M5 20h6`,key:`1h6pxn`}],[`path`,{d:`M13 4 8 20`,key:`kqq6aj`}],[`path`,{d:`m15 15 5 5`,key:`me55sn`}],[`path`,{d:`m20 15-5 5`,key:`11p7ol`}]]};dr.node;var fr=y(dr),pr={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};pr.node;var mr=y(pr),hr={name:`scan-barcode`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`path`,{d:`M8 7v10`,key:`23sfjj`}],[`path`,{d:`M12 7v10`,key:`jspqdw`}],[`path`,{d:`M17 7v10`,key:`578dap`}]]};hr.node;var gr=y(hr),_r={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};_r.node;var vr=y(_r),yr={name:`send`,size:24,node:[[`path`,{d:`M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z`,key:`16rpl6`}],[`path`,{d:`M20.7 3.3 9.34 14.66`,key:`zlf921`}]]};yr.node;var br=y(yr),xr={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};xr.node;var Sr=y(xr),Cr={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]};Cr.node;var wr=y(Cr),Tr={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};Tr.node;var Er=y(Tr),ei={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};ei.node;var ti=y(ei),ni={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};ni.node;var T=y(ni),ri={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]};ri.node;var ii=y(ri),ai={name:`trending-up`,size:24,node:[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]};ai.node;var oi=y(ai),si={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};si.node;var ci=y(si),li={name:`truck`,size:24,node:[[`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,key:`wrbu53`}],[`path`,{d:`M15 18H9`,key:`1lyqi6`}],[`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,key:`lysw3i`}],[`circle`,{cx:`17`,cy:`18`,r:`2`,key:`332jqn`}],[`circle`,{cx:`7`,cy:`18`,r:`2`,key:`19iecd`}]]};li.node;var ui=y(li),di={name:`underline`,size:24,node:[[`path`,{d:`M6 4v6a6 6 0 0 0 12 0V4`,key:`9kb039`}],[`line`,{x1:`4`,x2:`20`,y1:`20`,y2:`20`,key:`nun2al`}]]};di.node;var fi=y(di),pi={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};pi.node;var mi=y(pi),hi={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};hi.node;var gi=y(hi),_i={name:`users`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};_i.node;var vi=y(_i),yi={name:`wifi-off`,size:24,node:[[`path`,{d:`M12 20h.01`,key:`zekei9`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`,key:`1bycff`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`,key:`1dl1wf`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`,key:`4k23kn`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`,key:`1grhjp`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`,key:`z3jwby`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};yi.node;var bi=y(yi),xi={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};xi.node;var Si=y(xi),Ci=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,oe());else{var t=n(l);t!==null&&le(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function ie(){return g?!0:!(e.unstable_now()-re<x)}function ae(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&le(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?oe():te=!1}}}var oe;if(typeof y==`function`)oe=function(){y(ae)};else if(typeof MessageChannel<`u`){var se=new MessageChannel,ce=se.port2;se.port1.onmessage=ae,oe=function(){ce.postMessage(null)}}else oe=function(){_(ae,0)};function le(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,le(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,oe()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),wi=t(((e,t)=>{t.exports=Ci()})),Ti=t((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`),l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=a.p;try{if(l.T=null,a.p=2,e)return e()}finally{l.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),Ei=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Ti()})),ea=t((e=>{var t=wi(),n=i(),r=Ei();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function o(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(a(188))}function u(e){var t=e.alternate;if(!t){if((t=o(e))===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return l(i),e;if(s===r)return l(i),t;s=s.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=s;else{for(var c=!1,u=i.child;u;){if(u===n){c=!0,n=i,r=s;break}if(u===r){c=!0,r=i,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=i;break}if(u===r){c=!0,r=s,n=i;break}u=u.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function p(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function m(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function h(e){var t=[null,null],n=p(e);return n===null||g(t,e,n.child,{foundSelf:!1}),t}function g(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&g(e,t,n.child,r))return!0;n=n.sibling}return!1}function _(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var v=null,y=null;function b(e,t,n){return e===n||e===t&&(v=e,!0)}function ee(e,t,n){return e===n?(y=e,!1):e===t&&(y!==null&&(v=e),!0)}function te(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var x=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:typeof(e=xe&&e[xe]||e[`@@iterator`])==`function`?e:null}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case me:return(t=e.displayName||null)===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,S=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},et=[],tt=-1;function nt(e){return{current:e}}function rt(e){0>tt||(e.current=et[tt],et[tt]=null,tt--)}function w(e,t){tt++,et[tt]=e.current,e.current=t}var it=nt(null),at=nt(null),ot=nt(null),st=nt(null);function ct(e,t){switch(w(ot,t),w(at,e),w(it,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}rt(it),w(it,e)}function lt(){rt(it),rt(at),rt(ot)}function ut(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,w(st,e)),t=it.current;var n=ab(t,e.type);t!==n&&(w(at,e),w(it,n))}function dt(e){at.current===e&&(rt(it),rt(at)),st.current===e&&(rt(st),_5._currentValue=Ee)}var ft,pt;function mt(e){if(ft===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ft=t&&t[1]||``,pt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ft+e+pt}var ht=!1;function gt(e,t){if(!e||ht)return``;ht=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ht=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?mt(n):``}function _t(e,t){switch(e.tag){case 26:case 27:case 5:return mt(e.type);case 16:return mt(`Lazy`);case 13:return e.child!==t&&t!==null?mt(`Suspense Fallback`):mt(`Suspense`);case 19:return mt(`SuspenseList`);case 0:case 15:return gt(e.type,!1);case 11:return gt(e.type.render,!1);case 1:return gt(e.type,!0);case 31:return mt(`Activity`);case 30:return mt(`ViewTransition`);default:return``}}function vt(e){try{var t=``,n=null;do t+=_t(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var yt=Object.prototype.hasOwnProperty,bt=t.unstable_scheduleCallback,xt=t.unstable_cancelCallback,St=t.unstable_shouldYield,Ct=t.unstable_requestPaint,wt=t.unstable_now,Tt=t.unstable_getCurrentPriorityLevel,Et=t.unstable_ImmediatePriority,en=t.unstable_UserBlockingPriority,tn=t.unstable_NormalPriority,nn=t.unstable_LowPriority,rn=t.unstable_IdlePriority,an=t.log,on=t.unstable_setDisableYieldValue,sn=null,cn=null;function ln(e){if(typeof an==`function`&&on(e),cn&&typeof cn.setStrictMode==`function`)try{cn.setStrictMode(sn,e)}catch{}}var un=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(dn(e)/fn|0)|0},dn=Math.log,fn=Math.LN2,pn=256,mn=262144,hn=4194304;function gn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _n(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-un(n),i=1<<r;t|=e[r],n&=~i}return t}function bn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xn(){var e=hn;return!((hn<<=1)&62914560)&&(hn=4194304),e}function Sn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-un(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-un(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function En(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-un(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function er(e,t){var n=t&-t;return((n=n&42?1:tr(n))&(e.suspendedLanes|t))===0?n:0}function tr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function nr(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function rr(){var e=C.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function ir(e,t){var n=C.p;try{return C.p=e,t()}finally{C.p=n}}var ar=Math.random().toString(36).slice(2),or=`__reactFiber$`+ar,sr=`__reactProps$`+ar,cr=`__reactContainer$`+ar,lr=`__reactEvents$`+ar,ur=`__reactListeners$`+ar,dr=`__reactHandles$`+ar,fr=`__reactResources$`+ar,pr=`__reactMarker$`+ar,mr=`__reactLoad$`+ar;function hr(e){delete e[or],delete e[sr],delete e[ur],delete e[dr]}function gr(e){var t;if(t=e[or])return t;for(var n=e.parentNode;n;){if(t=n[cr]||n[or]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[or])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function _r(e){if(e=e[or]||e[cr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function yr(e){var t=e[fr];return t||=e[fr]={hoistableStyles:new Map,hoistableScripts:new Map}}function br(e){e[pr]=!0}function xr(e){e[mr]=void 0}var Sr=new Set,Cr={};function wr(e,t){Tr(e,t),Tr(e+`Capture`,t)}function Tr(e,t){for(Cr[e]=t,e=0;e<t.length;e++)Sr.add(t[e])}var Er=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),ei={},ti={};function ni(e){return yt.call(ti,e)?!0:yt.call(ei,e)?!1:Er.test(e)?ti[e]=!0:(ei[e]=!0,!1)}var T=!1;function ri(){var e=T;return T=!1,e}function ii(e,t,n){if(ni(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ai(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function oi(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function si(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ci(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function li(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ui(e){if(!e._valueTracker){var t=ci(e)?`checked`:`value`;e._valueTracker=li(e,t,``+e[t])}}function di(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ci(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var fi=/[\n"\\]/g;function pi(e){return e.replace(fi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mi(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+si(t)):e.value!==``+si(t)&&(e.value=``+si(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gi(e,si(n)):o===`number`&&e.value==t?gi(e,si(e.value)):gi(e,si(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+si(s):e.removeAttribute(`name`)}function hi(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ui(e);return}n=n==null?``:``+si(n),t=t==null?n:``+si(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ui(e)}function gi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function _i(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+si(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vi(e,t,n){t!=null&&((t=``+si(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+si(n)}function yi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(Te(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}t=n??=``}n=si(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ui(e)}function bi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Si(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||xi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Ci(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,T=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(Si(e,i,r),T=!0)}else for(var o in t)t.hasOwnProperty(o)&&Si(e,o,t[o])}function Ti(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var ea=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),ta=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function na(e){return ta.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ra(){}var ia=null;function aa(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oa=null,sa=null;function ca(e){var t=_r(e);if(t&&(e=t.stateNode)){var n=e[sr]||null;switch(e=t.stateNode,t.type){case`input`:if(mi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pi(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[sr]||null;if(!i)throw Error(a(90));mi(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&di(r)}break;case`textarea`:vi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&_i(e,!!n.multiple,t,!1)}}}var la=!1;function ua(e,t,n){if(la)return e(t,n);la=!0;try{return e(t)}finally{if(la=!1,(oa!==null||sa!==null)&&(l4(),oa&&(t=oa,e=sa,sa=oa=null,ca(t),e)))for(t=0;t<e.length;t++)ca(e[t])}}function da(e,t){var n=e.stateNode;if(n===null)return null;var r=n[sr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var fa=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,pa=!1;if(fa)try{var ma={};Object.defineProperty(ma,"passive",{get:function(){pa=!0}}),window.addEventListener(`test`,ma,ma),window.removeEventListener(`test`,ma,ma)}catch{pa=!1}var ha=null,ga=null,_a=null;function va(){if(_a)return _a;var e,t=ga,n=t.length,r,i=`value`in ha?ha.value:ha.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return _a=i.slice(e,1<r?1-r:void 0)}function ya(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ba(){return!0}function xa(){return!1}function Sa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ba:xa,this.isPropagationStopped=xa,this}return x(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ba)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ba)},persist:function(){},isPersistent:ba}),t}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wa=Sa(Ca),Ta=x({},Ca,{view:0,detail:0}),Ea=Sa(Ta),eo,to,no,ro=x({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:E,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==no&&(no&&e.type===`mousemove`?(eo=e.screenX-no.screenX,to=e.screenY-no.screenY):to=eo=0,no=e),eo)},movementY:function(e){return`movementY`in e?e.movementY:to}}),io=Sa(ro),ao=Sa(x({},ro,{dataTransfer:0})),oo=Sa(x({},Ta,{relatedTarget:0})),so=Sa(x({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0})),co=Sa(x({},Ca,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),lo=Sa(x({},Ca,{data:0})),uo={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},fo={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},po={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function mo(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=po[e])?!!t[e]:!1}function E(){return mo}var D=Sa(x({},Ta,{key:function(e){if(e.key){var t=uo[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ya(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?fo[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:E,charCode:function(e){return e.type===`keypress`?ya(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ya(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ho=Sa(x({},ro,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),go=Sa(x({},Ca,{submitter:0})),_o=Sa(x({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:E})),vo=Sa(x({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0})),yo=Sa(x({},ro,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),bo=Sa(x({},Ca,{newState:0,oldState:0,source:0})),O=[9,13,27,32],xo=fa&&`CompositionEvent`in window,So=null;fa&&`documentMode`in document&&(So=document.documentMode);var k=fa&&`TextEvent`in window&&!So,Co=fa&&(!xo||So&&8<So&&11>=So),wo=` `,To=!1;function Eo(e,t){switch(e){case`keyup`:return O.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function es(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var ts=!1;function ns(e,t){switch(e){case`compositionend`:return es(t);case`keypress`:return t.which===32?(To=!0,wo):null;case`textInput`:return(e=t.data)===wo&&To?null:e;default:return null}}function rs(e,t){if(ts)return e===`compositionend`||!xo&&Eo(e,t)?(e=va(),_a=ga=ha=null,ts=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Co&&t.locale!==`ko`?null:t.data;default:return null}}var is={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function as(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!is[e.type]:t===`textarea`}function os(e,t,n,r){oa?sa?sa.push(r):sa=[r]:oa=r,t=h6(t,`onChange`),0<t.length&&(n=new wa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ss=null,cs=null;function ls(e){c6(e,0)}function us(e){if(di(vr(e)))return e}function ds(e,t){if(e===`change`)return t}var fs=!1;if(fa){var ps;if(fa){var ms=`oninput`in document;if(!ms){var hs=document.createElement(`div`);hs.setAttribute(`oninput`,`return;`),ms=typeof hs.oninput==`function`}ps=ms}else ps=!1;fs=ps&&(!document.documentMode||9<document.documentMode)}function gs(){ss&&(ss.detachEvent(`onpropertychange`,_s),cs=ss=null)}function _s(e){if(e.propertyName===`value`&&us(cs)){var t=[];os(t,cs,e,aa(e)),ua(ls,t)}}function vs(e,t,n){e===`focusin`?(gs(),ss=t,cs=n,ss.attachEvent(`onpropertychange`,_s)):e===`focusout`&&gs()}function ys(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return us(cs)}function A(e,t){if(e===`click`)return us(t)}function bs(e,t){if(e===`input`||e===`change`)return us(t)}var j=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function xs(e,t){if(j(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!yt.call(t,i)||!j(e[i],t[i]))return!1}return!0}function Ss(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Cs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ws(e,t){var n=Cs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cs(n)}}function Ts(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ts(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Es(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ss(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ss(e.document)}return t}function ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var tc=fa&&`documentMode`in document&&11>=document.documentMode,nc=null,rc=null,ic=null,ac=!1;function oc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ac||nc==null||nc!==Ss(r)||(r=nc,`selectionStart`in r&&ec(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ic&&xs(ic,r)||(ic=r,r=h6(rc,`onSelect`),0<r.length&&(t=new wa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=nc)))}function sc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var cc={animationend:sc(`Animation`,`AnimationEnd`),animationiteration:sc(`Animation`,`AnimationIteration`),animationstart:sc(`Animation`,`AnimationStart`),transitionrun:sc(`Transition`,`TransitionRun`),transitionstart:sc(`Transition`,`TransitionStart`),transitioncancel:sc(`Transition`,`TransitionCancel`),transitionend:sc(`Transition`,`TransitionEnd`)},lc={},uc={};fa&&(uc=document.createElement(`div`).style,`AnimationEvent`in window||(delete cc.animationend.animation,delete cc.animationiteration.animation,delete cc.animationstart.animation),`TransitionEvent`in window||delete cc.transitionend.transition);function M(e){if(lc[e])return lc[e];if(!cc[e])return e;var t=cc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uc)return lc[e]=t[n];return e}var dc=M(`animationend`),fc=M(`animationiteration`),pc=M(`animationstart`),mc=M(`transitionrun`),hc=M(`transitionstart`),gc=M(`transitioncancel`),_c=M(`transitionend`),vc=new Map,yc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);yc.push(`scrollEnd`);function bc(e,t){vc.set(e,t),wr(t,[e])}var xc=0;function Sc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=xc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Cc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function wc(e,t){return e=Cc(e),(t=Cc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Tc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ec=[],el=0,tl=0;function nl(){for(var e=el,t=tl=el=0;t<e;){var n=Ec[t];Ec[t++]=null;var r=Ec[t];Ec[t++]=null;var i=Ec[t];Ec[t++]=null;var a=Ec[t];if(Ec[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ol(n,i,a)}}function rl(e,t,n,r){Ec[el++]=e,Ec[el++]=t,Ec[el++]=n,Ec[el++]=r,tl|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function il(e,t,n,r){return rl(e,t,n,r),sl(e)}function al(e,t){return rl(e,null,null,t),sl(e)}function ol(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-un(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function sl(e){if(50<E2)throw E2=0,e4=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var cl={};function ll(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ul(e,t,n,r){return new ll(e,t,n,r)}function dl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function fl(e,t){var n=e.alternate;return n===null?(n=ul(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ml(e,t,n,r,i,o){var s=0;if(typeof(r=e)==`function`)dl(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,it.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=ul(31,n,t,i),e.elementType=ge,e.lanes=o,e;case oe:return hl(n.children,i,o,t);case se:s=8,i|=24;break;case ce:return e=ul(12,n,t,i|2),e.elementType=ce,e.lanes=o,e;case fe:return e=ul(13,n,t,i),e.elementType=fe,e.lanes=o,e;case pe:return e=ul(19,n,t,i),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=i|32,e=ul(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=ul(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function hl(e,t,n,r){return e=ul(7,e,r,t),e.lanes=n,e}function gl(e,t,n){return e=ul(6,e,null,t),e.lanes=n,e}function _l(e){var t=ul(18,null,null,0);return t.stateNode=e,t}function vl(e,t,n){return t=ul(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yl=new WeakMap;function bl(e,t){if(typeof e==`object`&&e){var n=yl.get(e);return n===void 0?(t={value:e,source:t,stack:vt(t)},yl.set(e,t),t):n}return{value:e,source:t,stack:vt(t)}}var xl=[],Sl=0,Cl=null,wl=0,Tl=[],El=0,eu=null,tu=1,nu=``;function ru(e,t){xl[Sl++]=wl,xl[Sl++]=Cl,Cl=e,wl=t}function iu(e,t,n){Tl[El++]=tu,Tl[El++]=nu,Tl[El++]=eu,eu=e;var r=tu;e=nu;var i=32-un(r)-1;r&=~(1<<i),n+=1;var a=32-un(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,tu=1<<32-un(t)+i|n<<i|r,nu=a+e}else tu=1<<a|n<<i|r,nu=e}function au(e){e.return!==null&&(ru(e,1),iu(e,1,0))}function ou(e){for(;e===Cl;)Cl=xl[--Sl],xl[Sl]=null,wl=xl[--Sl],xl[Sl]=null;for(;e===eu;)eu=Tl[--El],Tl[El]=null,nu=Tl[--El],Tl[El]=null,tu=Tl[--El],Tl[El]=null}function su(e,t){Tl[El++]=tu,Tl[El++]=nu,Tl[El++]=eu,tu=t.id,nu=t.overflow,eu=e}var cu=null,N=null,P=!1,lu=null,uu=!1,du=Error(a(519));function fu(e){throw vu(bl(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),du}function pu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[or]=e,t[sr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hi(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),yi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ra),t=!0):t=!1,t||fu(e,!0)}function mu(e){for(cu=e.return;cu;)switch(cu.tag){case 5:case 31:case 13:uu=!1;return;case 27:case 3:uu=!0;return;default:cu=cu.return}}function hu(e){if(e!==cu)return!1;if(!P)return mu(e),P=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&N&&fu(e),mu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));N=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));N=ix(e)}else t===27?(t=N,hb(e.type)?(e=rx,rx=null,N=e):N=t):N=cu?nx(e.stateNode.nextSibling):null;return!0}function gu(){N=cu=null,P=!1}function _u(){var e=lu;return e!==null&&(u2===null?u2=e:u2.push.apply(u2,e),lu=null),e}function vu(e){lu===null?lu=[e]:lu.push(e)}var yu=nt(null),bu=null,xu=null;function Su(e,t,n){w(yu,t._currentValue),t._currentValue=n}function Cu(e){e._currentValue=yu.current,rt(yu)}function wu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Tu(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),wu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if((s=i.return)===null)throw Error(a(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),wu(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(s=i.alternate)!==null&&(s.lanes|=n),wu(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if((i=s.sibling)!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function Eu(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if((s=s.memoizedProps)!==null){var c=i.type;j(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===st.current){if((s=i.alternate)===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}i=i.return}return e!==null&&Tu(t,e,n,r),t.flags|=262144,e!==null}function ed(e){for(e=e.firstContext;e!==null;){if(!j(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function td(e){bu=e,xu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function nd(e){return id(bu,e)}function rd(e,t){return bu===null&&td(e),id(e,t)}function id(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xu===null){if(e===null)throw Error(a(308));xu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xu=xu.next=t;return n}var ad=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},od=t.unstable_scheduleCallback,sd=t.unstable_NormalPriority,F={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cd(){return{controller:new ad,data:new Map,refCount:0}}function ld(e){e.refCount--,e.refCount===0&&od(sd,function(){e.controller.abort()})}function ud(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var dd=null,fd=null,pd=0,md=0,hd=null;function gd(e,t){if(fd===null){var n=fd=[];pd=0,md=t6(),hd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pd++,t.then(_d,_d),t}function _d(){if(--pd===0&&(dd=null,fd!==null)){hd!==null&&(hd.status=`fulfilled`);var e=fd;fd=null,md=0,hd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function vd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var yd=S.S;S.S=function(e,t){if(p2=wt(),typeof t==`object`&&t&&typeof t.then==`function`&&gd(e,t),dd!==null)for(var n=h3;n!==null;)ud(n,dd),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)ud(r,n),r=r.next;if(md!==0){(r=dd)===null&&(r=dd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}yd!==null&&yd(e,t)};var bd=nt(null);function xd(){var e=bd.current;return e===null?G.pooledCache:e}function Sd(e,t){t===null?w(bd,bd.current):w(bd,t.pool)}function Cd(){var e=xd();return e===null?null:{parent:F._currentValue,pool:e}}var wd=Error(a(460)),Td=Error(a(474)),Ed=Error(a(542)),ef={then:function(){}};function tf(e){return(e=e.status)===`fulfilled`||e===`rejected`}function nf(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ra,ra),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,sf(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(ra,ra);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,sf(e),e}throw af=t,wd}}function rf(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(af=e,wd):e}}var af=null;function of(){if(af===null)throw Error(a(459));var e=af;return af=null,e}function sf(e){if(e===wd||e===Ed)throw Error(a(483))}var cf=null,lf=0;function uf(e){var t=lf;return lf+=1,cf===null&&(cf=[]),nf(cf,e,t)}function df(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ff(e,t){throw t.$$typeof===re?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function pf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=fl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=gl(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),df(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===he&&rf(a)===t.type)?(t=i(t,n.props),df(t,n),t.return=e,t):(t=ml(n.type,n.key,n.props,null,e.mode,r),df(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=vl(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=hl(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=gl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=ml(t.type,t.key,t.props,null,e.mode,n),df(n,t),n.return=e,n;case ae:return t=vl(t,e.mode,n),t.return=e,t;case he:return t=rf(t),f(e,t,n)}if(Te(t)||Se(t))return t=hl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,uf(t),n);if(t.$$typeof===ue)return f(e,rd(e,t),n);ff(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=rf(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,uf(n),r);if(n.$$typeof===ue)return p(e,t,rd(e,n),r);ff(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=rf(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,uf(r),i);if(r.$$typeof===ue)return m(e,t,n,rd(t,r),i);ff(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),P&&ru(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return P&&ru(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),P&&ru(i,h),l}function g(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),P&&ru(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return P&&ru(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),P&&ru(i,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===oe){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),df(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&rf(l)===r.type){n(e,r.sibling),c=i(r,o.props),df(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=hl(o.props.children,e.mode,c,o.key),df(c,o),c.return=e,e=c):(c=ml(o.type,o.key,o.props,null,e.mode,c),df(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=vl(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=rf(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(typeof(l=Se(o))!=`function`)throw Error(a(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,uf(o),c);if(o.$$typeof===ue)return _(e,r,rd(e,o),c);ff(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=gl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{lf=0;var i=_(e,t,n,r);return cf=null,i}catch(t){if(t===wd||t===Ed)throw t;var a=ul(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var mf=pf(!0),hf=pf(!1),gf=!1;function _f(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=sl(e),ol(e,null,n),t}return rl(e,r,t,n),sl(e)}function xf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}function Sf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Cf=!1;function wf(){if(Cf){var e=hd;if(e!==null)throw e}}function Tf(e,t,n,r){Cf=!1;var i=e.updateQueue;gf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===md&&(Cf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=x({},d,f);break e;case 2:gf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),i2|=o,e.lanes=o,e.memoizedState=d}}function Ef(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function ep(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ef(n[e],t)}var tp=nt(null),np=nt(0);function rp(e,t){e=r2,w(np,e),w(tp,t),r2=e|t.baseLanes}function ip(){w(np,r2),w(tp,tp.current)}function ap(){r2=np.current,rt(tp),rt(np)}var op=nt(null),sp=null;function cp(e){var t=e.alternate;w(pp,pp.current&1),w(op,e),sp===null&&(t===null||tp.current!==null||t.memoizedState!==null)&&(sp=e)}function lp(e){w(pp,pp.current),w(op,e),sp===null&&(sp=e)}function up(e){e.tag===22?(w(pp,pp.current),w(op,e),sp===null&&(sp=e)):dp()}function dp(){w(pp,pp.current),w(op,op.current)}function fp(e){rt(op),sp===e&&(sp=null),rt(pp)}var pp=nt(0);function mp(e,t){w(op,op.current),w(pp,t)}function hp(e){rt(pp),rt(op),sp===e&&(sp=null)}function gp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _p=0,I=null,L=null,vp=null,yp=!1,bp=!1,xp=!1,Sp=0,Cp=0,wp=null,Tp=0;function R(){throw Error(a(321))}function Ep(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!j(e[n],t[n]))return!1;return!0}function em(e,t,n,r,i,a){return _p=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?gg:_g,xp=!1,a=n(r,i),xp=!1,bp&&(a=nm(t,n,r,i)),tm(e),a}function tm(e){S.H=hg;var t=L!==null&&L.next!==null;if(_p=0,vp=L=I=null,yp=!1,Cp=0,wp=null,t)throw Error(a(300));e===null||s_||(e=e.dependencies)!==null&&ed(e)&&(s_=!0)}function nm(e,t,n,r){I=e;var i=0;do{if(bp&&(wp=null),Cp=0,bp=!1,25<=i)throw Error(a(301));if(i+=1,vp=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}S.H=vg,o=t(n,r)}while(bp);return o}function rm(){var e=S.H,t=e.useState()[0];return t=typeof t.then==`function`?lm(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function im(){var e=Sp!==0;return Sp=0,e}function am(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function om(e){if(yp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}yp=!1}_p=0,vp=L=I=null,bp=!1,Cp=Sp=0,wp=null}function sm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vp===null?I.memoizedState=vp=e:vp=vp.next=e,vp}function z(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=vp===null?I.memoizedState:vp.next;if(t!==null)vp=t,L=e;else{if(e===null)throw I.alternate===null?Error(a(467)):Error(a(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},vp===null?I.memoizedState=vp=e:vp=vp.next=e}return vp}function cm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lm(e){var t=Cp;return Cp+=1,wp===null&&(wp=[]),e=nf(wp,e,t),t=I,(vp===null?t.memoizedState:vp.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?gg:_g),e}function um(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return lm(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return nd(e)}throw Error(a(438,String(e)))}function dm(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=cm(),I.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function fm(e,t){return typeof t==`function`?t(e):t}function pm(e){return mm(z(),L,e)}function mm(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(_p&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===md&&(d=!0);else if((_p&p)===p){u=u.next,p===md&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,i2|=p;f=u.action,xp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,i2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!j(o,e.memoizedState)&&(s_=!0,d&&(n=hd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function hm(e){var t=z(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);j(o,t.memoizedState)||(s_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function gm(e,t,n){var r=I,i=z(),o=P;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!j((L||i).memoizedState,n);if(s&&(i.memoizedState=n,s_=!0),i=i.queue,mh(ym.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||vp!==null&&!!(vp.memoizedState.tag&1),lh(e?9:8,{destroy:void 0},vm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(a(349));o||_p&127||_m(r,t,n)}return n}function _m(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=I.updateQueue)===null?(t=cm(),I.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function vm(e,t,n,r){t.value=n,t.getSnapshot=r,bm(t)&&xm(e)}function ym(e,t,n){return n(function(){bm(t)&&xm(e)})}function bm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!j(e,n)}catch{return!0}}function xm(e){var t=al(e,2);t!==null&&i4(t,e,2)}function Sm(e){var t=sm();if(typeof e==`function`){var n=e;if(e=n(),xp){ln(!0);try{n()}finally{ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:e},t}function Cm(e,t,n,r){return e.baseState=n,mm(e,L,typeof r==`function`?r:fm)}function wm(e,t,n,r,i){if(fg(e))throw Error(a(485));if((e=t.action)!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};S.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,Tm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Tm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=S.T,o={};o.types=a===null?null:a.types,S.T=o;try{var s=n(i,r),c=S.S;c!==null&&c(o,s),Em(e,t,s)}catch(n){th(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),S.T=a}}else try{a=n(i,r),Em(e,t,a)}catch(n){th(e,t,n)}}function Em(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){eh(e,t,n)},function(n){return th(e,t,n)}):eh(e,t,n)}function eh(e,t,n){t.status=`fulfilled`,t.value=n,nh(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,Tm(e,n)))}function th(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,nh(t),t=t.next;while(t!==r)}e.action=null}function nh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function rh(e,t){return t}function ih(e,t){if(P){var n=G.formState;if(n!==null){e:{var r=I;if(P){if(N){t:{for(var i=N,a=uu;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){N=nx(i.nextSibling),r=i.data===`F!`;break e}}fu(r)}r=!1}r&&(t=n[0])}}return n=sm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rh,lastRenderedState:t},n.queue=r,n=lg.bind(null,I,r),r.dispatch=n,r=Sm(!1),a=dg.bind(null,I,!1,r.queue),r=sm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=wm.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ah(e){return oh(z(),L,e)}function oh(e,t,n){if(t=mm(e,t,rh)[0],e=pm(fm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=lm(t)}catch(e){throw e===wd?Ed:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,lh(9,{destroy:void 0},sh.bind(null,i,n),null)),[r,a,e]}function sh(e,t){e.action=t}function ch(e){var t=z(),n=L;if(n!==null)return oh(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function lh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=I.updateQueue)===null&&(t=cm(),I.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function uh(){return z().memoizedState}function dh(e,t,n,r){var i=sm();I.flags|=e,i.memoizedState=lh(1|t,{destroy:void 0},n,r===void 0?null:r)}function fh(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&Ep(r,L.memoizedState.deps)?i.memoizedState=lh(t,a,n,r):(I.flags|=e,i.memoizedState=lh(1|t,a,n,r))}function ph(e,t){dh(8390656,8,e,t)}function mh(e,t){fh(2048,8,e,t)}function hh(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=cm(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function gh(e){var t=z().memoizedState;return hh({ref:t,nextImpl:e}),function(){if(W&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function _h(e,t){return fh(4,2,e,t)}function vh(e,t){return fh(4,4,e,t)}function yh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bh(e,t,n){n=n==null?null:n.concat([e]),fh(4,4,yh.bind(null,t,e),n)}function xh(){}function Sh(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ep(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ch(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ep(t,r[1]))return r[0];if(r=e(),xp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r}function wh(e,t,n){return n===void 0||_p&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),I.lanes|=e,i2|=e,n)}function Th(e,t,n,r){return j(n,t)?n:tp.current===null?!(_p&106)||_p&0x40000000&&!(q&261930)?(s_=!0,e.memoizedState=n):(e=n4(),I.lanes|=e,i2|=e,t):(e=wh(e,n,r),j(e,t)||(s_=!0),e)}function Eh(e,t,n,r,i){var a=C.p;C.p=a!==0&&8>a?a:8;var o=S.T,s={};s.types=o===null?null:o.types,S.T=s,dg(e,!1,t,n);try{var c=i(),l=S.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ug(e,t,vd(c,r),t4(e)):ug(e,t,r,t4(e))}catch(n){ug(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{C.p=a,o!==null&&s.types!==null&&(o.types=s.types),S.T=o}}function eg(){}function tg(e,t,n,r){if(e.tag!==5)throw Error(a(476));Eh(e,ng(e).queue,t,Ee,n===null?eg:function(){return rg(e),n(r)})}function ng(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function rg(e){var t=ng(e);t.next===null&&(t=e.alternate.memoizedState),ug(e,t.next.queue,{},t4())}function ig(){return nd(_5)}function ag(){return z().memoizedState}function og(){return z().memoizedState}function sg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=yf(n);var r=bf(t,e,n);r!==null&&(i4(r,t,n),xf(r,t,n)),t={cache:cd()},e.payload=t;return}t=t.return}}function cg(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fg(e)?pg(t,n):(n=il(e,t,n,r))!==null&&(i4(n,e,r),mg(n,t,r))}function lg(e,t,n){ug(e,t,n,t4())}function ug(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fg(e))pg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,j(s,o))return rl(e,t,i,0),G===null&&nl(),!1}catch{}if((n=il(e,t,i,r))!==null)return i4(n,e,r),mg(n,t,r),!0}return!1}function dg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fg(e)){if(t)throw Error(a(479))}else(t=il(e,n,r,2))!==null&&i4(t,e,2)}function fg(e){var t=e.alternate;return e===I||t!==null&&t===I}function pg(e,t){bp=yp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}var hg={readContext:nd,use:um,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},gg={readContext:nd,use:um,useCallback:function(e,t){return sm().memoizedState=[e,t===void 0?null:t],e},useContext:nd,useEffect:ph,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),dh(4194308,4,yh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return dh(4194308,4,e,t)},useInsertionEffect:function(e,t){dh(4,2,e,t)},useMemo:function(e,t){var n=sm();t=t===void 0?null:t;var r=e();if(xp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=sm();if(n!==void 0){var i=n(t);if(xp){ln(!0);try{n(t)}finally{ln(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=cg.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=sm();return e={current:e},t.memoizedState=e},useState:function(e){e=Sm(e);var t=e.queue,n=lg.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xh,useDeferredValue:function(e,t){return wh(sm(),e,t)},useTransition:function(){var e=Sm(!1);return e=Eh.bind(null,I,e.queue,!0,!1),sm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,i=sm();if(P){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),G===null)throw Error(a(349));q&127||_m(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,ph(ym.bind(null,r,o,e),[e]),r.flags|=2048,lh(9,{destroy:void 0},vm.bind(null,r,o,n,t),null),n},useId:function(){var e=sm(),t=G.identifierPrefix;if(P){var n=nu,r=tu;n=(r&~(1<<32-un(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Sp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Tp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ig,useFormState:ih,useActionState:ih,useOptimistic:function(e){var t=sm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=dg.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:dm,useCacheRefresh:function(){return sm().memoizedState=sg.bind(null,I)},useEffectEvent:function(e){var t=sm(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},_g={readContext:nd,use:um,useCallback:Sh,useContext:nd,useEffect:mh,useImperativeHandle:bh,useInsertionEffect:_h,useLayoutEffect:vh,useMemo:Ch,useReducer:pm,useRef:uh,useState:function(){return pm(fm)},useDebugValue:xh,useDeferredValue:function(e,t){return Th(z(),L.memoizedState,e,t)},useTransition:function(){var e=pm(fm)[0],t=z().memoizedState;return[typeof e==`boolean`?e:lm(e),t]},useSyncExternalStore:gm,useId:ag,useHostTransitionStatus:ig,useFormState:ah,useActionState:ah,useOptimistic:function(e,t){return Cm(z(),L,e,t)},useMemoCache:dm,useCacheRefresh:og,useEffectEvent:gh},vg={readContext:nd,use:um,useCallback:Sh,useContext:nd,useEffect:mh,useImperativeHandle:bh,useInsertionEffect:_h,useLayoutEffect:vh,useMemo:Ch,useReducer:hm,useRef:uh,useState:function(){return hm(fm)},useDebugValue:xh,useDeferredValue:function(e,t){var n=z();return L===null?wh(n,e,t):Th(n,L.memoizedState,e,t)},useTransition:function(){var e=hm(fm)[0],t=z().memoizedState;return[typeof e==`boolean`?e:lm(e),t]},useSyncExternalStore:gm,useId:ag,useHostTransitionStatus:ig,useFormState:ch,useActionState:ch,useOptimistic:function(e,t){var n=z();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Cm(n,L,e,t)},useMemoCache:dm,useCacheRefresh:og,useEffectEvent:gh};function yg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:x({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=yf(r);i.payload=t,n!=null&&(i.callback=n),(t=bf(e,i,r))!==null&&(i4(t,e,r),xf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=yf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=bf(e,i,r))!==null&&(i4(t,e,r),xf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=yf(n);r.tag=2,t!=null&&(r.callback=t),(t=bf(e,r,n))!==null&&(i4(t,e,n),xf(t,e,n))}};function xg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xs(n,r)||!xs(i,a):!0}function Sg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&bg.enqueueReplaceState(t,t.state,null)}function Cg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=x({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function wg(e){Tc(e)}function Tg(e){console.error(e)}function Eg(e){Tc(e)}function e_(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function t_(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function n_(e,t,n){return n=yf(n),n.tag=3,n.payload={element:null},n.callback=function(){e_(e,t)},n}function r_(e){return e=yf(e),e.tag=3,e}function i_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){t_(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){t_(t,n,r),typeof i!=`function`&&(g2===null?g2=new Set([this]):g2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function a_(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Eu(t,n,i,!0),(n=op.current)!==null){switch(n.tag){case 31:case 13:case 19:return sp===null?g4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===ef?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,i)),!1;case 22:return n.flags|=65536,r===ef?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,i)),!1}throw Error(a(435,n.tag))}return u3(e,r,i),g4(),!1}if(P)return(t=op.current)===null?(r!==du&&(t=Error(a(423),{cause:r}),vu(bl(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=bl(r,n),i=n_(e.stateNode,r,i),Sf(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==du&&(e=Error(a(422),{cause:r}),vu(bl(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=bl(o,n),l2===null?l2=[o]:l2.push(o),Y!==4&&(Y=2),t===null)return!0;r=bl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=n_(n.stateNode,r,e),Sf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(g2===null||!g2.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=r_(i),i_(i,e,n,r),Sf(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var o_=Error(a(461)),s_=!1;function c_(e,t,n,r){t.child=e===null?hf(t,null,n,r):mf(t,e.child,n,r)}function l_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return td(t),r=em(e,t,n,o,a,i),s=im(),e!==null&&!s_?(am(e,t,i),l1(e,t,i)):(P&&s&&au(t),t.flags|=1,c_(e,t,r,i),t.child)}function u_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!dl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,d_(e,t,a,r,i)):(e=ml(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!u1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xs:n,n(o,r)&&e.ref===t.ref)return l1(e,t,i)}return t.flags|=1,e=fl(a,r),e.ref=t.ref,e.return=t,t.child=e}function d_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xs(a,r)&&e.ref===t.ref){if(s_=!1,t.pendingProps=r=a,u1(e,i))e.flags&131072&&(s_=!0);else return t.lanes=e.lanes,l1(e,t,i)}}return v_(e,t,n,r,i)}function f_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return m_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sd(t,a===null?null:a.cachePool),a===null?ip():rp(t,a),up(t);else return r=t.lanes=536870912,m_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sd(t,null),ip(),dp()):(Sd(t,a.cachePool),rp(t,a),dp(),t.memoizedState=null);return c_(e,t,i,n),t.child}function p_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function m_(e,t,n,r,i){var a=xd();return a=a===null?null:{parent:F._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sd(t,null),ip(),up(t),e!==null&&Eu(e,t,r,!0),t.childLanes=i,null}function h_(e,t){return t=e1({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function g_(e,t,n){return mf(t,e.child,null,n),e=h_(t,t.pendingProps),e.flags|=2,fp(t),t.memoizedState=null,e}function B(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(P){if(r.mode===`hidden`)return e=h_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},p_(null,e);if(lp(t),(e=N)?(e=T8(e,uu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:eu===null?null:{id:tu,overflow:nu},retryLane:536870912,hydrationErrors:null},n=_l(e),n.return=t,t.child=n,cu=t,N=null)):e=null,e===null)throw fu(t);return t.lanes=536870912,null}return h_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(lp(t),i){if(t.flags&256)t.flags&=-257,t=g_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(s_||Eu(e,t,n,!1),i=(n&e.childLanes)!==0,s_||i){if(tp.current===null){if((r=G)!==null&&(s=er(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,al(e,s),i4(r,e,s),o_;g4()}t=g_(e,t,n)}else e=o.treeContext,N=nx(s.nextSibling),cu=t,P=!0,lu=null,uu=!1,e!==null&&su(t,e),t=h_(t,r),t.flags|=0x8001000;return t}return e=fl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function __(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function v_(e,t,n,r,i){return td(t),n=em(e,t,n,r,void 0,i),r=im(),e!==null&&!s_?(am(e,t,i),l1(e,t,i)):(P&&r&&au(t),t.flags|=1,c_(e,t,n,i),t.child)}function y_(e,t,n,r,i,a){return td(t),t.updateQueue=null,n=nm(t,r,n,i),tm(e),r=im(),e!==null&&!s_?(am(e,t,a),l1(e,t,a)):(P&&r&&au(t),t.flags|=1,c_(e,t,n,a),t.child)}function b_(e,t,n,r,i){if(td(t),t.stateNode===null){var a=cl,o=n.contextType;typeof o==`object`&&o&&(a=nd(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},_f(t),o=n.contextType,a.context=typeof o==`object`&&o?nd(o):cl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(yg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&bg.enqueueReplaceState(a,a.state,null),Tf(t,r,a,i),wf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Cg(n,s);a.props=c;var l=a.context,u=n.contextType;o=cl,typeof u==`object`&&u&&(o=nd(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Sg(t,a,r,o),gf=!1;var f=t.memoizedState;a.state=f,Tf(t,r,a,i),wf(),l=t.memoizedState,s||f!==l||gf?(typeof d==`function`&&(yg(t,n,d,r),l=t.memoizedState),(c=gf||xg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,vf(e,t),o=t.memoizedProps,u=Cg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=cl,typeof l==`object`&&l&&(c=nd(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Sg(t,a,r,c),gf=!1,f=t.memoizedState,a.state=f,Tf(t,r,a,i),wf();var p=t.memoizedState;o!==d||f!==p||gf||e!==null&&e.dependencies!==null&&ed(e.dependencies)?(typeof s==`function`&&(yg(t,n,s,r),p=t.memoizedState),(u=gf||xg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ed(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,__(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=mf(t,e.child,null,i),t.child=mf(t,null,n,i)):c_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=l1(e,t,i),e}function x_(e,t,n,r){return gu(),t.flags|=256,c_(e,t,n,r),t.child}var S_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function C_(e){return{baseLanes:e,cachePool:Cd()}}function w_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=s2),e}function T_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(pp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(P){if(i?cp(t):dp(),(e=N)?(e=T8(e,uu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:eu===null?null:{id:tu,overflow:nu},retryLane:536870912,hydrationErrors:null},n=_l(e),n.return=t,t.child=n,cu=t,N=null)):e=null,e===null)throw fu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(dp(),i=t.mode,a=e1({mode:`hidden`,children:a},i),r=hl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=C_(n),r.childLanes=w_(e,o,n),t.memoizedState=S_,p_(null,r)):(cp(t),E_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return n1(e,t,a,o,r,c,s,n)}return i?(dp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=fl(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=hl(i,a,n,null),i.flags|=2):i=fl(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,p_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=C_(n):((a=i.cachePool)===null?a=Cd():(s=F._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=w_(e,o,n),t.memoizedState=S_,p_(e.child,r)):(cp(t),n=e.child,e=n.sibling,n=fl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function E_(e,t){return t=e1({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function e1(e,t){return e=ul(22,e,null,t),e.lanes=0,e}function t1(e,t,n){return mf(t,e.child,null,n),e=E_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function n1(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(cp(t),t.flags&=-257,t1(e,t,c)):t.memoizedState===null?(dp(),o=i.fallback,s=t.mode,i=e1({mode:`visible`,children:i.children},s),o=hl(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,mf(t,e.child,null,c),i=t.child,i.memoizedState=C_(c),i.childLanes=w_(e,r,c),t.memoizedState=S_,p_(null,i)):(dp(),t.child=e.child,t.flags|=128,null);if(cp(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,vu({value:i,source:null,stack:null})),t1(e,t,c)}if(s_||Eu(e,t,c,!1),r=(c&e.childLanes)!==0,s_||r){if(tp.current!==null)return t1(e,t,c);if((r=G)!==null&&(i=er(r,c))!==0&&i!==s.retryLane)throw s.retryLane=i,al(e,i),i4(r,e,i),o_;return E8(o)||g4(),t1(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,N=nx(o.nextSibling),cu=t,P=!0,lu=null,uu=!1,e!==null&&su(t,e),t=E_(t,i.children),t.flags|=0x8001000,t)}function r1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),wu(e.return,t,n)}function i1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&gp(n)===null&&(t=e),e=e.sibling}return t}function a1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function o1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function s1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=pp.current;if(t.flags&128)return mp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,mp(t,o),i===`backwards`&&e!==null?(o1(e),c_(e,t,r,n),o1(e)):c_(e,t,r,n),r=P?wl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&r1(e,n,t);else if(e.tag===19)r1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,o1(t)),a1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&gp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}a1(t,!0,n,null,a,r);break;case`together`:a1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),a1(t,!1,i,n,a,r)}return t.child}function c1(e,t,n){var r=t.pendingProps;return Su(t,t.type,r.value),c_(e,t,r.children,n),t.child}function l1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),i2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Eu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=fl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=fl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function u1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&ed(e))}function d1(e,t,n){switch(t.tag){case 3:ct(t,t.stateNode.containerInfo),Su(t,F,e.memoizedState.cache),gu();break;case 27:case 5:ut(t);break;case 4:ct(t,t.stateNode.containerInfo);break;case 10:Su(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return cp(t),t.flags|=128,null;r=Eu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?T_(e,t,n):(cp(t),(e=l1(e,t,n))===null?null:e.sibling)}cp(t);break;case 19:if(t.flags&128)return s1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Eu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return s1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),mp(t,pp.current),r)break;return null;case 22:return t.lanes=0,f_(e,t,n,t.pendingProps);case 24:Su(t,F,e.memoizedState.cache)}return l1(e,t,n)}function f1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)s_=!0;else{if(!u1(e,n)&&!(t.flags&128))return s_=!1,d1(e,t,n);s_=!!(e.flags&131072)}}else s_=!1,P&&t.flags&1048576&&iu(t,wl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=rf(t.elementType),t.type=e,typeof e==`function`)dl(e)?(r=Cg(e,r),t.tag=1,t=b_(null,t,e,r,n)):(t.tag=0,t=v_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===de){t.tag=11,t=l_(null,t,e,r,n);break e}if(i===me){t.tag=14,t=u_(null,t,e,r,n);break e}if(i===ue){t.tag=10,t.type=e,t=c1(null,t,n);break e}}throw t=we(e)||e,Error(a(306,t,``))}}return t;case 0:return v_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Cg(r,t.pendingProps),b_(e,t,r,i,n);case 3:e:{if(ct(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,vf(e,t),Tf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Su(t,F,r),r!==o.cache&&Tu(t,[F],n,!0),wf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=x_(e,t,r,n);break e}if(r!==i){i=bl(Error(a(424)),t),vu(i),t=x_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,N=nx(e.firstChild),cu=t,P=!0,lu=null,uu=!0,n=hf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(gu(),r===i){t=l1(e,t,n);break e}c_(e,t,r,n)}t=t.child}return t;case 26:return __(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:P||(t.stateNode=ob(t.type,t.pendingProps,ot.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ut(t),e===null&&P&&(r=t.stateNode=sx(t.type,t.pendingProps,ot.current),cu=t,uu=!0,i=N,hb(t.type)?(rx=i,N=nx(r.firstChild)):N=i),c_(e,t,t.pendingProps.children,n),__(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&P&&((i=r=N)&&((r=C8(r,t.type,t.pendingProps,uu))===null?i=!1:(t.stateNode=r,cu=t,N=nx(r.firstChild),uu=!1,i=!0)),i||fu(t)),ut(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(i,o)?r=null:s!==null&&sb(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=em(e,t,rm,null,null,n),_5._currentValue=i),__(e,t),c_(e,t,r,n),t.child;case 6:return e===null&&P&&((e=n=N)&&((n=w8(n,t.pendingProps,uu))===null?e=!1:(t.stateNode=n,cu=t,N=null,e=!0)),e||fu(t)),null;case 13:return T_(e,t,n);case 4:return ct(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=mf(t,null,r,n):c_(e,t,r,n),t.child;case 11:return l_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,__(e,t),c_(e,t,r,n),t.child;case 8:case 12:return c_(e,t,t.pendingProps.children,n),t.child;case 10:return c1(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,td(t),i=nd(i),r=r(i),t.flags|=1,c_(e,t,r,n),t.child;case 14:return u_(e,t,t.type,t.pendingProps,n);case 15:return d_(e,t,t.type,t.pendingProps,n);case 19:return s1(e,t,n);case 31:return B(e,t,n);case 22:return f_(e,t,n,t.pendingProps);case 24:return td(t),r=nd(F),e===null?((i=xd())===null&&(i=G,o=cd(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},_f(t),Su(t,F,i)):((e.lanes&n)!==0&&(vf(e,t),Tf(t,null,null,n),wf()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,Su(t,F,r),r!==i.cache&&Tu(t,[F],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Su(t,F,r))),c_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:P&&au(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:__(e,t),c_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function p1(e){e.flags|=4}function m1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw af=ef,Td}}else e.flags&=-16777217}function h1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw af=ef,Td}}function g1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xn(),e.lanes|=t,c2|=t)}function _1(e,t){if(!P)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function v1(e,t,n){var r=t.pendingProps;switch(ou(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Cu(F),lt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(hu(t)?p1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,_u())),V(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(p1(t),o===null?(V(t),m1(t,i,null,r,n)):(V(t),h1(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(p1(t),V(t),h1(t,o)):((e=e.memoizedProps)!==r&&p1(t),V(t),m1(t,i,e,r,n)),null;case 27:if(dt(t),n=ot.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}e=it.current,hu(t)?pu(t,e):(e=sx(i,r,n),t.stateNode=e,p1(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(dt(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=it.current,hu(t))pu(t,o);else{var s=rb(ot.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[or]=t,o[sr]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&p1(t)}}return V(t),t.subtreeFlags&=-33554433,m1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=ot.current,hu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=cu)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[or]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||fu(t,!0)}else e=rb(e).createTextNode(r),e[or]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=hu(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(557));e[or]=t}else gu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=_u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fp(t),t):(fp(t),null);if(t.flags&128)throw Error(a(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=hu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(a(317));i[or]=t}else gu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=_u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(fp(t),t):(fp(t),null)}return fp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),g1(t,t.updateQueue),V(t),null);case 4:return lt(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Cu(t.type),V(t),null;case 19:if(hp(t),(r=t.memoizedState)===null)return V(t),null;if(i=!!(t.flags&128),(o=r.rendering)===null){if(i)_1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=gp(e))!==null){for(t.flags|=128,_1(r,!1),e=o.updateQueue,t.updateQueue=e,g1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pl(n,e),n=n.sibling;return mp(t,pp.current&1|2),P&&ru(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&wt()>m2&&(t.flags|=128,i=!0,_1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=gp(o))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,g1(t,e),_1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!P)return V(t),null}else 2*wt()-r.renderingStartTime>m2&&n!==536870912&&(t.flags|=128,i=!0,_1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=wt(),e.sibling=null,o=pp.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||P?mp(t,o):(n=o,w(op,t),w(pp,n),sp===null&&(sp=t)),P&&ru(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return fp(t),ap(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),(n=t.updateQueue)!==null&&g1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&rt(bd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Cu(F),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(a(156,t.tag))}function y1(e,t){switch(ou(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return Cu(F),lt(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dt(t),null;case 31:if(t.memoizedState!==null){if(fp(t),t.alternate===null)throw Error(a(340));gu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(fp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));gu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return hp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return lt(),null;case 10:return Cu(t.type),null;case 22:case 23:return fp(t),ap(),e!==null&&rt(bd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return Cu(F),null;default:return null}}function b1(e,t){switch(ou(t),t.tag){case 3:Cu(F),lt();break;case 26:case 27:case 5:dt(t);break;case 4:lt();break;case 31:t.memoizedState!==null&&fp(t);break;case 13:fp(t);break;case 19:hp(t);break;case 10:Cu(t.type);break;case 22:case 23:fp(t),ap(),e!==null&&rt(bd);break;case 24:Cu(F)}}function x1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function S1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function C1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ep(t,n)}catch(t){Z(e,e.return,t)}}}function w1(e,t,n){n.props=Cg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function T1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Sc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);f(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function E1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function e0(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function t0(e){for(var t=e.return;t!==null&&(i0(t)&&b8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function n0(e){for(var t=e.return;t!==null&&(i0(t)&&x8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function r0(e){return e.tag===5||e.tag===3||e.tag===27}function i0(e){return e&&e.tag===7&&e.stateNode!==null}function a0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function o0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[sr]=t}catch(t){Z(e,e.return,t)}}function s0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function c0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||s0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function l0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ra)),e0(e,r),T=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(l0(e,t,n,r),e=e.sibling;e!==null;)l0(e,t,n,r),e=e.sibling}function u0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),e0(e,r),T=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(u0(e,t,n,r),e=e.sibling;e!==null;)u0(e,t,n,r),e=e.sibling}function d0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[or]=e,t[sr]=n}catch(t){Z(e,e.return,t)}}var f0=!1,p0=null;function m0(e){(e.tag===30||e.subtreeFlags&33554432)&&(f0=!0)}var h0=null;function g0(){var e=h0;return h0=null,e}var _0=0;function v0(e,t,n,r,i){return _0=0,y0(e.child,t,n,r,i)}function y0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);f0=!0,vb(o,_0===0?t:t+`_`+_0,n),_0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||y0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function b0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||b0(e.child,t),e=e.sibling}function x0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(x0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;(t=wc(t.default,t.share))!==`none`&&(v0(e,n,t,null,!1)||b0(e.child,!1))}e=e.sibling}}function S0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Sc(r,n),a=wc(r.default,n.paired?r.share:r.enter);a===`none`?x0(e):v0(e,i,a,null,!1)?(x0(e),n.paired||t||r4(e,r.onEnter)):b0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)S0(e,t),e=e.sibling;else x0(e)}function C0(e){if(p0!==null&&p0.size!==0){var t=p0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=wc(n.default,n.share);if(a!==`none`&&(v0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):b0(e.child,!1)),t.delete(r),t.size===0)break}}}C0(e)}e=e.sibling}}}function w0(e){if(e.tag===30){var t=e.memoizedProps,n=Sc(t,e.stateNode),r=p0===null?void 0:p0.get(n),i=wc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(v0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,p0.delete(n),r4(e,t.onShare)):b0(e.child,!1)),p0!==null&&C0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else p0!==null&&C0(e)}function T0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Sc(t,e.stateNode);t=wc(t.default,t.update),e.flags&=-5,t!==`none`&&v0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&T0(e);e=e.sibling}}function E0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,b0(e.child,!1))}E0(e)}e=e.sibling}}function ev(e){if(e.tag===30)e.stateNode.paired=null,b0(e.child,!1),E0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ev(e),e=e.sibling;else E0(e)}function tv(e){for(e=e.child;e!==null;)e.tag===30?b0(e.child,!1):e.subtreeFlags&33554432&&tv(e),e=e.sibling}function nv(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&_0<a.length){var l=a[_0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,_0===0?n:n+`_`+_0,i),s&&e.flags&4||(h0===null&&(h0=[]),h0.push(c,_0===0?r:r+`_`+_0,t.memoizedProps)),_0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nv(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function rv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Sc(n,r),a=wc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;_0=0,i=nv(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&rv(e,t);e=e.sibling}}var iv=!1,H=!1,av=!1,ov=!1,sv=typeof WeakSet==`function`?WeakSet:Set,cv=null,lv=!1,uv=!1,dv=!1,fv=!1;function pv(e,t,n){if(e=e.containerInfo,tb=T5,e=Es(e),ec(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,cv=t,t=n?9270:1024;cv!==null;){if(e=cv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&w0(r[a]);if(e.alternate===null&&e.flags&2)n&&m0(e),mv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&w0(r),mv(n);continue}if(r!==null&&r.memoizedState!==null){n&&m0(e),mv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cv=r):(n&&T0(e),mv(n))}}p0=null}function mv(e){for(;cv!==null;){var t=cv,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Cg(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Sc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=wc(i.default,i.update))!==`none`&&v0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if((r=t.sibling)!==null){r.return=t.return,cv=r;break}cv=t.return}}function hv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:sy(e,n),r&4&&x1(5,n);break;case 1:if(sy(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Cg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&C1(n),r&512&&T1(n,n.return);break;case 3:if(sy(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{ep(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&d0(n);case 26:case 5:sy(e,n),t===null&&r&4&&a0(n),r&512&&T1(n,n.return);break;case 12:sy(e,n);break;case 31:sy(e,n),r&4&&Cv(e,n);break;case 13:sy(e,n),r&4&&wv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||iv)){var a=t!==null&&t.memoizedState!==null||H;t=iv,i=H,iv=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ly(e,n,r)):sy(e,n),iv=t,H=i}break;case 30:sy(e,n),r&512&&T1(n,n.return);break;case 7:r&512&&T1(n,n.return);default:sy(e,n)}}function gv(e,t){for(e=e.child;e!==null;)_v(e,t),e=e.sibling}function _v(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,T=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gv(e,t);break;default:gv(e,t)}}function vv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_v(n,r);break e;case 22:n.memoizedState===null&&vv(n,r);break e;default:vv(n,r)}}e=e.sibling}}function yv(e){var t=e.alternate;t!==null&&(e.alternate=null,yv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&hr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,bv=!1;function xv(e,t,n){for(n=n.child;n!==null;)Sv(e,t,n),n=n.sibling}function Sv(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount==`function`)try{cn.onCommitFiberUnmount(sn,n)}catch{}switch(n.tag){case 26:H||E1(n,t),xv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:H||E1(n,t),n0(n);var r=U,i=bv;hb(n.type)&&(U=n.stateNode,bv=!1),xv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),U=r,bv=i;break;case 5:H||E1(n,t),n0(n);case 6:if(n.tag===6&&n0(n),r=U,i=bv,U=null,xv(e,t,n),U=r,bv=i,U!==null){if(bv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),T=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),T=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(bv?(e=U,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(U,n.stateNode));break;case 4:r=U,i=bv,U=n.stateNode.containerInfo,bv=!0,xv(e,t,n),U=r,bv=i;break;case 0:case 11:case 14:case 15:S1(2,n,t),H||S1(4,n,t),xv(e,t,n);break;case 1:H||(E1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&w1(n,t,r)),xv(e,t,n);break;case 21:xv(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,xv(e,t,n),H=r;break;case 30:E1(n,t),xv(e,t,n);break;case 7:H||E1(n,t),xv(e,t,n);break;default:xv(e,t,n)}}function Cv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function wv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Tv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new sv),t;default:throw Error(a(435,e.tag))}}function Ev(e,t){var n=Tv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function ey(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){U=l.stateNode,bv=!1;break e}break;case 5:U=l.stateNode,bv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,bv=!0;break e}l=l.return}if(U===null)throw Error(a(160));Sv(s,c,o),U=null,bv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ny(t,e,n),t=t.sibling}var ty=null;function ny(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ey(t,e,n),ry(e),i&4&&(S1(3,e,e.return),x1(3,e),S1(5,e,e.return));break;case 1:ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),i&64&&iv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=ty,ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[pr]||r[or]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),C6(r,t,n),r[or]=e,br(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[or]=e,br(r),t=r}e.stateNode=t}}else iv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&o0(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||H||t.parentNode.removeChild(t):i.count--,n===null?iv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:ey(t,e,n),ry(e),i&512&&(H||r===null||E1(r,r.return)),r!==null&&i&4&&o0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=av,av=!1,ey(t,e,n),av=o,ry(e),i&512&&(H||r===null||E1(r,r.return)),e.flags&32){t=e.stateNode;try{bi(t,``),T=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,o0(e,t,r===null?t:r.memoizedProps)),i&1024&&(ov=!0);break;case 6:if(ey(t,e,n),ry(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,T=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(T=!1,e5=null,o=ty,ty=fx(t.containerInfo),ey(t,e,n),ty=o,ry(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}ov&&(ov=!1,iy(e)),T=!1;break;case 4:i=av,av=iv,r=ri(),o=ty,ty=fx(e.stateNode.containerInfo),ey(t,e,n),ry(e),ty=o,T&&uv&&(dv=!0),T=r,av=i;break;case 12:ey(t,e,n),ry(e);break;case 31:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 13:ey(t,e,n),ry(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(f2=wt()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=iv,l=H,u=av;iv=c||o,av=u||o,H=l||s,ey(t,e,n),H=l,av=u,iv=c,ry(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||iv||H||(t=s||H,n=iv,r=H,iv=o||iv,H=t,cy(e,2),iv=n,H=r),!o&&av||gv(e,o)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,Ev(e,n));break;case 19:ey(t,e,n),ry(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 30:i&512&&(H||r===null||E1(r,r.return)),i=ri(),o=uv,s=(n&335544064)===n,c=e.memoizedProps,uv=s&&wc(c.default,c.update)!==`none`,ey(t,e,n),ry(e),s&&r!==null&&T&&(e.flags|=4),uv=o,T=i;break;case 21:break;case 7:i&512&&(H||r===null||E1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ey(t,e,n),ry(e)}}function ry(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(s0(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(i0(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(r0(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;u0(e,c0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(bi(l,``),n.flags&=-33),u0(e,c0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;l0(e,c0(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function iy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;iy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ay(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)oy(t,e),t=t.sibling;else rv(t,!1)}function oy(e,t){var n=e.alternate;if(n===null)S0(e,!1);else switch(e.tag){case 3:if(fv=lv=!1,g0(),ay(t,e),!lv&&!dv){if((e=h0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fv=!0}h0=null;break;case 5:ay(t,e);break;case 4:r=lv,lv=!1,ay(t,e),lv&&(dv=!0),lv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ay(t,e):S0(e,!1));break;case 30:r=lv,i=g0(),lv=!1,ay(t,e),lv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Sc(a,o),o=Sc(n.memoizedProps,o);var s=wc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,_0=0,t=nv(e,n,t,o,s,a,!0),_0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),h0=i):i!==null&&(i.push.apply(i,h0),h0=i),lv=e.flags&32?!0:r;break;default:ay(t,e)}}function sy(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hv(e,t.alternate,t),t=t.sibling}function cy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:S1(4,n,n.return),cy(n,r);break;case 1:E1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&w1(n,n.return,i),cy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:E1(n,n.return),n.tag!==5&&n.tag!==27||n0(n),cy(n,r);break;case 6:n0(n);break;case 26:E1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),cy(n,r);break;case 22:n.memoizedState===null&&cy(n,r);break;case 30:E1(n,n.return),cy(n,r);break;case 7:E1(n,n.return);default:cy(n,r)}e=e.sibling}}function ly(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ly(i,a,n),x1(4,a);break;case 1:if(ly(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ef(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&C1(a),T1(a,a.return);break;case 27:n&2&&d0(a);case 5:a.tag!==5&&a.tag!==27||t0(a),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 6:t0(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iv||n5(fx(c.ownerDocument),a.type,c),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 12:ly(i,a,n);break;case 31:ly(i,a,n),s&&o&4&&Cv(i,a);break;case 13:ly(i,a,n),s&&o&4&&wv(i,a);break;case 22:a.memoizedState===null&&ly(i,a,n),T1(a,a.return);break;case 30:ly(i,a,n),T1(a,a.return);break;case 7:T1(a,a.return);default:ly(i,a,n)}t=t.sibling}}function uy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ld(n))}function dy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ld(e))}function fy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)py(e,t,n,r),t=t.sibling;else i&&tv(t)}function py(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ev(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:fy(e,t,n,r),a&2048&&x1(9,t);break;case 1:fy(e,t,n,r);break;case 3:fy(e,t,n,r),i&&fv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ld(a)));break;case 12:if(a&2048){fy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else fy(e,t,n,r);break;case 31:case 13:fy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ev(t),o._visibility&2?fy(e,t,n,r):(o._visibility|=2,my(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ev(s),o._visibility&2?fy(e,t,n,r):hy(e,t)),a&2048&&uy(s,t);break;case 24:fy(e,t,n,r),a&2048&&dy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(b0(a.child,!0),b0(t.child,!0)),fy(e,t,n,r);break;default:fy(e,t,n,r)}}function my(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:my(a,o,s,c,i),x1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,my(a,o,s,c,i)):u._visibility&2?my(a,o,s,c,i):hy(a,o),i&&l&2048&&uy(o.alternate,o);break;case 24:my(a,o,s,c,i),i&&l&2048&&dy(o.alternate,o);break;default:my(a,o,s,c,i)}t=t.sibling}}function hy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:hy(n,r),i&2048&&uy(r.alternate,r);break;case 24:hy(n,r),i&2048&&dy(r.alternate,r);break;default:hy(n,r)}t=t.sibling}}var gy=8192;function _y(e,t,n){if(e.subtreeFlags&gy)for(e=e.child;e!==null;)vy(e,t,n),e=e.sibling}function vy(e,t,n){switch(e.tag){case 26:_y(e,t,n),e.flags&gy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,ty,e.memoizedState,e.memoizedProps));break;case 5:_y(e,t,n),e.flags&gy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=ty;ty=fx(e.stateNode.containerInfo),_y(e,t,n),ty=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=gy,gy=16777216,_y(e,t,n),gy=r):_y(e,t,n));break;case 30:if((e.flags&gy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,p0===null&&(p0=new Map),p0.set(r,i)}_y(e,t,n);break;default:_y(e,t,n)}}function yy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xy(e),e=e.sibling}function xy(e){switch(e.tag){case 0:case 11:case 15:by(e),e.flags&2048&&S1(9,e,e.return);break;case 3:case 12:by(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sy(e)):by(e);break;default:by(e)}}function Sy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:S1(8,t,t.return),Sy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,Sy(t));break;default:Sy(t)}e=e.sibling}}function Cy(e,t){for(;cv!==null;){var n=cv;switch(n.tag){case 0:case 11:case 15:S1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ld(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,cv=r;else for(n=e;cv!==null;){r=cv;var i=r.sibling,a=r.return;if(yv(r),r===n){cv=null;break}if(i!==null){i.return=a,cv=i;break}cv=a}}}var wy={getCacheForType:function(e){var t=nd(F),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return nd(F).controller.signal}},Ty=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Ey=null,e2=!1,t2=!1,n2=!1,r2=0,Y=0,i2=0,a2=0,o2=0,s2=0,c2=0,l2=null,u2=null,d2=!1,f2=0,p2=0,m2=1/0,h2=null,g2=null,X=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return W&2&&q!==0?q&-q:S.T===null?rr():t6()}function n4(){if(s2===0){if(!(q&536870912)||P){var e=mn;!((mn<<=1)&3932160)&&(mn=262144),s2=e}else s2=536870912}return(e=op.current)!==null&&(e.flags|=32),s2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(Sc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,q,s2,!1)),Cn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(a2|=n),Y===4&&c4(e,q,s2,!1)),x3(e))}function a4(e,t,n){if(W&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vn(e,t),i=r?y4(e,t):_4(e,t,!0),o=r;do{if(i===0){t2&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))i=_4(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=l2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(n2&&!l){c.errorRecoveryDisabledLanes|=o,a2|=o,i=4;break e}o=u2,u2=i,o!==null&&(u2===null?u2=o:u2.push.apply(u2,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,s2,!e2);break e;case 2:u2=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=f2+300-wt(),10<i)){if(c4(r,t,s2,!e2),_n(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,u2,h2,d2,t,s2,a2,c2,e2,o,`Throttled`,-0,0),i);break e}o4(r,n,u2,h2,d2,t,s2,a2,c2,e2,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ra},p0=null,vy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?f2-wt():(a&4194048)===a?p2-wt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!j(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=yn(e,t),t&=~o2,t&=~a2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-un(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tn(e,n,t)}function l4(){return W&6?!0:(S3(0,!1),!1)}function u4(){if(K!==null){if(J===0)var e=K.return;else e=K,xu=bu=null,om(e),cf=null,lf=0,e=K;for(;e!==null;)b1(e.alternate,e),e=e.return;K=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),G=e,K=n=fl(e.current,null),q=t,J=0,Ey=null,e2=!1,t2=vn(e,t),n2=!1,c2=s2=o2=a2=i2=Y=0,u2=l2=null,d2=!1,r2=yn(e,t),nl(),n}function f4(e,t){I=null,S.H=hg,t===wd||t===Ed?(t=of(),J=3):t===Td?(t=of(),J=4):J=t===o_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Ey=t,K===null&&(Y=1,e_(e,bl(t,e.current)))}function p4(){var e=op.current;return e===null?!0:(q&4194048)===q?sp===null:(q&62914560)===q||q&536870912?e===sp:!1}function m4(){var e=S.H;return S.H=hg,e===null?hg:e}function h4(){var e=S.A;return S.A=wy,e}function g4(){Y=4,e2||(q&4194048)!==q&&op.current!==null||(t2=!0),!(i2&0x7ffffff)&&!(a2&0x7ffffff)||G===null||c4(G,q,s2,!1)}function _4(e,t,n){var r=W;W|=2;var i=m4(),a=h4();(G!==e||q!==t)&&(h2=null,d4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=Ey;switch(J){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:op.current===null&&(t=!0);var l=J;if(J=0,Ey=null,C4(e,s,c,l),n&&t2){o=0;break e}break;default:l=J,J=0,Ey=null,C4(e,s,c,l)}}v4(),o=Y;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,xu=bu=null,W=r,S.H=i,S.A=a,K===null&&(G=null,q=0,nl()),o}function v4(){for(;K!==null;)x4(K)}function y4(e,t){var n=W;W|=2;var r=m4(),i=h4();G!==e||q!==t?(h2=null,m2=wt()+500,d4(e,t)):t2=vn(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=Ey;t:switch(J){case 1:J=0,Ey=null,C4(e,t,o,1);break;case 2:case 9:if(tf(o)){J=0,Ey=null,S4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),x3(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:tf(o)?(J=0,Ey=null,S4(t)):(J=0,Ey=null,C4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?a5(s):c.stateNode.complete){J=0,Ey=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,w4(u))}break t}}J=0,Ey=null,C4(e,t,o,5);break;case 6:J=0,Ey=null,C4(e,t,o,6);break;case 8:u4(),Y=6;break e;default:throw Error(a(462))}}b4();break}catch(t){f4(e,t)}while(1);return xu=bu=null,S.H=r,S.A=i,W=n,K===null?(G=null,q=0,nl(),Y):0}function b4(){for(;K!==null&&!St();)x4(K)}function x4(e){var t=f1(e.alternate,e,r2);e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=y_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=y_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:om(t);var r=t;r===cu&&(P?(mu(r),r.tag===5&&r.stateNode!=null&&(N=r.stateNode)):(mu(r),P=!0));default:b1(n,t),t=K=pl(t,r2),t=f1(n,t,r2)}e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function C4(e,t,n,r){xu=bu=null,om(t),cf=null,lf=0;var i=t.return;try{if(a_(e,i,t,n,q)){Y=1,e_(e,bl(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,e_(e,bl(n,e.current)),K=null;return}t.flags&32768?(P||r===1?e=!0:t2||q&536870912?e=!1:(e2=e=!0,(r===2||r===9||r===3||r===6)&&(r=op.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,e2);return}e=t.return;var n=v1(t.alternate,t,r2);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function T4(e,t){do{var n=y1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function E4(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(X!==0);if(W&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===G&&(K=G=null,q=0),v2=t,_2=e,y2=n,x2=i,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=tl,wn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return bt(e,t)}(tn,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),f0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=S.T,S.T=null,i=C.p,C.p=2,a=W,W|=4;try{pv(e,t,n)}finally{W=a,C.p=i,S.T=r}}X=1,f0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){X!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){X===3&&(X=0,oy(v2,_2),X=4)}function r3(){if(X===1){X=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=S.T,S.T=null;var i=C.p;C.p=2;var a=W;W|=4;try{uv=dv=!1,ny(t,e,n),n=nb;var o=Es(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ts(s.ownerDocument.documentElement,s)){if(c!==null&&ec(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ws(s,h),v=ws(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{W=a,C.p=i,S.T=r}}e.current=t,X=2}}function i3(){if(X===2){X=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=S.T,S.T=null;var r=C.p;C.p=2;var i=W;W|=4;try{hv(e,t.alternate,t)}finally{W=i,C.p=r,S.T=n}}X=3}}function a3(){if(X===4||X===3){X=0;var e=C2;C2=null,Ct();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(g2=null),nr(r),n=n.stateNode,cn&&typeof cn.onCommitFiberRoot==`function`)try{cn.onCommitFiberRoot(sn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=S.T,a=C.p,C.p=2,S.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{S.T=n,C.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ld(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(X!==5)return!1;var e=_2,t=b2;b2=0;var n=nr(y2),r=S.T,i=C.p;try{C.p=32>n?32:n,S.T=null,n=x2,x2=null;var o=_2,s=y2;if(X=0,v2=_2=null,y2=0,W&6)throw Error(a(331));var c=W;if(W|=4,xy(o.current),py(o,o.current,s,n),W=c,S3(0,!1),cn&&typeof cn.onPostCommitFiberRoot==`function`)try{cn.onPostCommitFiberRoot(sn,o)}catch{}return!0}finally{C.p=i,S.T=r,o3(e,t)}}function l3(e,t,n){t=bl(n,t),t=n_(e.stateNode,t,2),(e=bf(e,t,2))!==null&&(Cn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(g2===null||!g2.has(r))){e=bl(n,e),n=r_(2),(r=bf(t,n,2))!==null&&(i_(n,r,t,e),Cn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ty;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(n2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>wt()-f2?W&2?o2|=n:d4(e,0):o2|=n,c2===q&&(c2=0)),x3(e)}function f3(e,t){t===0&&(t=xn()),(e=al(e,t))!==null&&(Cn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){W&6?bt(Et,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-un(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=q,!((a=_n(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||vn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=wt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}X!==0&&X!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-un(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=_n(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&xt(r),nr(n)){case 2:case 8:n=en;break;case 32:n=tn;break;case 268435456:n=rn;break;default:n=tn}return r=E3.bind(null,e),n=bt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&xt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=q;return(r=_n(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,wt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=md;e===0&&(e=pn,!((pn<<=1)&261888)&&(pn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:na(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[sr]||null).action),o=r.submitter;o&&(t=(t=o[sr]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new wa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);tg(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),tg(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<yc.length;i6++){var a6=yc[i6];bc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}bc(dc,`onAnimationEnd`),bc(fc,`onAnimationIteration`),bc(pc,`onAnimationStart`),bc(`dblclick`,`onDoubleClick`),bc(`focusin`,`onFocus`),bc(`focusout`,`onBlur`),bc(mc,`onTransitionRun`),bc(hc,`onTransitionStart`),bc(gc,`onTransitionCancel`),bc(_c,`onTransitionEnd`),Tr(`onMouseEnter`,[`mouseout`,`mouseover`]),Tr(`onMouseLeave`,[`mouseout`,`mouseover`]),Tr(`onPointerEnter`,[`pointerout`,`pointerover`]),Tr(`onPointerLeave`,[`pointerout`,`pointerover`]),wr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Tc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Tc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[lr];n===void 0&&(n=t[lr]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,Sr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!pa||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=gr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}ua(function(){var r=a,i=aa(n),s=[];e:{var c=vc.get(e);if(c!==void 0){var l=wa,u=e;switch(e){case`keypress`:if(ya(n)===0)break e;case`keydown`:case`keyup`:l=D;break;case`focusin`:u=`focus`,l=oo;break;case`focusout`:u=`blur`,l=oo;break;case`beforeblur`:case`afterblur`:l=oo;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=io;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ao;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=_o;break;case dc:case fc:case pc:l=so;break;case _c:l=vo;break;case`scroll`:case`scrollend`:l=Ea;break;case`wheel`:l=yo;break;case`copy`:case`cut`:case`paste`:l=co;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ho;break;case`submit`:l=go;break;case`toggle`:case`beforetoggle`:l=bo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=da(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==ia&&(u=n.relatedTarget||n.fromElement)&&(gr(u)||u[cr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?gr(l):null)!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=io,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ho,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:vr(c),h=l==null?u:vr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,gr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ne(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?vr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=ds;else if(as(c)){if(fs)_=bs;else{_=ys;var v=vs}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Ti(r.elementType)&&(_=ds):_=A;if(_&&=_(e,r)){os(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?vr(r):window,e){case`focusin`:(as(v)||v.contentEditable===`true`)&&(nc=v,rc=r,ic=null);break;case`focusout`:ic=rc=nc=null;break;case`mousedown`:ac=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ac=!1,oc(s,n,i);break;case`selectionchange`:if(tc)break;case`keydown`:case`keyup`:oc(s,n,i)}var y;if(xo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else ts?Eo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Co&&n.locale!==`ko`&&(ts||b!==`onCompositionStart`?b===`onCompositionEnd`&&ts&&(y=va()):(ha=i,ga=`value`in ha?ha.value:ha.textContent,ts=!0)),v=h6(r,b),0<v.length&&(b=new lo(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=es(n))!==null)&&(b.data=y))),(y=k?ns(e,n):rs(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new lo(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=da(e,n))!=null&&r.unshift(m6(e,i,a)),(i=da(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=da(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=da(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||bi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&bi(e,``+r);else return;break;case`className`:ai(e,`class`,r);break;case`tabIndex`:ai(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ai(e,n,r);break;case`style`:Ci(e,r,o);return;case`data`:if(t!==`object`){ai(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=na(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=na(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ra);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=na(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ii(e,`popover`,r);break;case`xlinkActuate`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ii(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=ea.get(n)||n,ii(e,n,r);else return}T=!0}function S6(e,t,n,r,i,o){switch(n){case`style`:Ci(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)bi(e,r);else if(typeof r==`number`||typeof r==`bigint`)bi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ra);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Cr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[sr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}T=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ii(e,n,r)}return}T=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}hi(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&_i(e,!!r,n,!0):_i(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}yi(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(Ti(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(T=!0),o=m;break;case`name`:m!==f&&(T=!0),i=m;break;case`checked`:m!==f&&(T=!0),u=m;break;case`defaultChecked`:m!==f&&(T=!0),d=m;break;case`value`:m!==f&&(T=!0),s=m;break;case`defaultValue`:m!==f&&(T=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mi(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(T=!0),p=o;break;case`defaultValue`:o!==l&&(T=!0),c=o;break;case`multiple`:o!==l&&(T=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?_i(e,!!n,n?[]:``,!1):_i(e,!!n,t,!0)):_i(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(T=!0),p=i;break;case`defaultValue`:i!==o&&(T=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}vi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(T=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Ti(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[or]=r,n[sr]=t,C6(n,e,t),br(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[pr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:x({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return _(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return _(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=p(this._fragmentFiber);if(t===null)return!0;t=_(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){f(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=_(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=p(this._fragmentFiber);e!==null&&(e=_(e),(e=rb(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=_(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=_(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=_(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=_(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=p(this._fragmentFiber);return t===null?this:_(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=p(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=_(t);if(n.length===0){if(n=r,m(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=h(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=_(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=_(n[0]),i=_(n[n.length-1]);var a=m(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=gr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=p(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=ne(n,a,te))===null?t=!1:(f(t,!0,b,a,n),a=v,v=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=ne(r,a,te))===null?t=!1:(f(t,!0,ee,a,r),a=v,y=v=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];f(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=h(this._fragmentFiber);if((r=n?r[1]||r[0]||p(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=_(r),_8(e,n);return}if((r=_(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=_(i),_8(i,n)):_(i).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=_(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),hr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[pr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(a(452));return e;case`head`:if(!(e=t.head))throw Error(a(453));return e;case`body`:if(!(e=t.body))throw Error(a(454));return e;default:throw Error(a(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ra&&(e.onclick=null),hr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);hr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=C.d;C.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=_r(e);t!==null&&t.tag===5&&t.type===`form`?rg(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+pi(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pi(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pi(n.imageSizes)+`"]`)):i+=`[href="`+pi(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=x({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[mr]=!0,o.onload=o.onerror=function(){xr(o)}),br(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pi(r)+`"][href="`+pi(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=x({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),br(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=x({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=yr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=x({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);br(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=x({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=pi(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),br(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var i=(i=ot.current)?fx(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=yr(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=yr(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=yr(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function _x(e){return`href="`+pi(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[mr]){r.loading=1;return}}else t=e.createElement(`link`),t[mr]=!0,t.onload=t.onerror=xr.bind(null,t),C6(t,`link`,n),br(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+pi(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pi(n.href)+`"]`);if(r)return t.instance=r,br(r),r;var i=x({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),br(r),C6(r,`style`,i),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:i=_x(n.href);var o=e.querySelector(vx(i));if(o)return t.state.loading|=4,t.instance=o,br(o),o;r=yx(n),(i=ux.get(i))&&Tx(r,i),o=(e.ownerDocument||e).createElement(`link`),br(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(i=e.querySelector(Sx(o)))?(t.instance=i,br(i),i):(r=n,(i=ux.get(o))&&(r=x({},n),Ex(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),br(i),C6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[pr]||a[or]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,br(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),br(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sn(0),this.hiddenUpdates=Sn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ul(3,null,null,t),e.current=a,a.stateNode=e,t=cd(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},_f(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=cl:cl}(i),r.context===null?r.context=i:r.pendingContext=i,r=yf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=bf(e,r,t))!==null&&(i4(n,e,t),xf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=al(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=tr(t);var n=al(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=2,t7(e,t,n,r)}finally{C.p=a,S.T=i}}function e7(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=8,t7(e,t,n,r)}finally{C.p=a,S.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=_r(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=gn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-un(o);s.entanglements[1]|=c,o&=~c}x3(a),!(W&6)&&(m2=wt()+500,S3(0,!1))}}break;case 31:case 13:(s=al(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=aa(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=gr(e))!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=s(t))!==null)return e;e=null}else if(n===31){if((e=c(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Tt()){case Et:return 2;case en:return 8;case tn:case nn:return 32;case rn:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=_r(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=gr(e.target);if(t!==null){var n=o(t);if(n!==null){if((t=n.tag)===13){if((t=s(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===31){if((t=c(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ia=r,n.target.dispatchEvent(r),ia=null}else return(t=_r(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=_r(n);a!==null&&(e.splice(t,3),t-=3,tg(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[sr]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[sr]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[cr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=rr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(a(527,t9,`19.3.1`));C.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=u(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:S,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{sn=r9.inject(n9),cn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(a(299));var n=!1,r=``,i=wg,o=Tg,s=Eg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,i,o,s,T7),e[cr]=t.current,d6(e),new E7(t)}})),ta=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=ea()}))(),na=e=>e.replace(/\D/g,``),ra=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``);function ia(e,t){let n=``,r=0;for(let i of t){if(r>=e.length)break;n+=i===`#`?e[r++]:i}return n}var aa=e=>ia(na(e).slice(0,11),`###.###.###-##`),oa=e=>ia(ra(e).slice(0,14),`##.###.###/####-##`);function sa(e){let t=na(e);return t.length>11&&t.startsWith(`55`)&&(t=t.slice(2)),ia(t.slice(0,11),t.length>10?`(##) #####-####`:`(##) ####-####`)}var ca=e=>ia(na(e).slice(0,8),`#####-###`),la=e=>ia(ra(e).slice(0,7),`###-####`);function ua(e){let t=na(e);return t.length===11?`***.${t.slice(3,6)}.${t.slice(6,9)}-**`:``}function da(e){let t=na(e);if(t.length!==11||/^(\d)\1+$/.test(t))return!1;let n=e=>{let n=0;for(let r=0;r<e;r++)n+=Number(t[r])*(e+1-r);return n*10%11%10};return n(9)===Number(t[9])&&n(10)===Number(t[10])}function fa(e){let t=ra(e);if(!/^[A-Z0-9]{12}\d{2}$/.test(t)||/^(.)\1+$/.test(t))return!1;let n=e=>{let n=0;for(let r=0;r<e;r++)n+=(t.charCodeAt(r)-48)*((e-1-r)%8+2);let r=n%11;return r<2?0:11-r};return n(12)===Number(t[12])&&n(13)===Number(t[13])}var pa=e=>/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(ra(e)),ma=(e,t=0,n=t)=>e.toLocaleString(`pt-BR`,{minimumFractionDigits:t,maximumFractionDigits:n});function ha(e,t={}){let n=t.cents??!Number.isInteger(e);return`${e<0?`-`:``}R$ ${ma(Math.abs(e),n?2:0)}`}var ga=e=>e<1e3?`${ma(e)} kg`:`${ma(e/1e3,0,2)} t`,_a=e=>`${ma(e)} km`,va=(e,t=0)=>ma(e,t),ya=(e,t=0)=>`${ma(e,0,t)}%`;function ba(e){if(e instanceof Date)return e;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);return t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e)}var xa=e=>ba(e).toLocaleDateString(`pt-BR`);function Sa(e){let t=ba(e);return`${t.toLocaleDateString(`pt-BR`)} às ${t.toLocaleTimeString(`pt-BR`,{hour:`2-digit`,minute:`2-digit`})}`}function Ca(e,t=new Date){let n=Math.floor((t.getTime()-ba(e).getTime())/6e4);if(n<1)return`agora`;if(n<60)return`há ${n} min`;if(n<1440)return`há ${Math.floor(n/60)} h`;let r=Math.floor(n/1440);return r<=7?`há ${r} ${r===1?`dia`:`dias`}`:xa(e)}function wa(e,t=new Date){let n=ba(e);return Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}var Ta=(e,t,n=`${t}s`)=>`${ma(e)} ${e===1?t:n}`;function Ea(e){let t=e.trim().split(/\s+/).filter(e=>!/^(d[aeo]s?|e)$/i.test(e));return((t[0]?.[0]??``)+(t.length>1?t[t.length-1]?.[0]??``:``)).toUpperCase()}var eo=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().trim(),to={cpf:aa,cnpj:oa,telefone:sa,cep:ca,placa:la};function no(e){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function ro(e){let t=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(e.trim());if(!t)return``;let n=new Date(Number(t[3]),Number(t[2])-1,Number(t[1]));return n.getDate()===Number(t[1])&&n.getMonth()===Number(t[2])-1?no(n):``}var io=(e,t=`Sim`,n=`Não`)=>e==null?`Não informado`:e?t:n,ao=na,oo=e=>e.replace(/[^\p{L}\s]/gu,``);function so(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.lastIndexOf(` `);return`${(r>t*.6?n.slice(0,r):n).trimEnd()}…`}var co=(e,t=`Não informado`)=>e==null||e===``?t:String(e),lo=e=>e.toLocaleLowerCase(`pt-BR`).replace(/\S+/g,(e,t)=>t>0&&/^(d[aeo]s?|e)$/.test(e)?e:e.charAt(0).toLocaleUpperCase(`pt-BR`)+e.slice(1));function uo(e){let t=e.trim();return/^(https?:|mailto:|tel:)/i.test(t)||/^(\/(?![/\\])|#|\.{1,2}\/|\?)/.test(t)?t:`#`}var fo=e=>na(e).slice(0,44).replace(/(\d{4})(?=\d)/g,`$1 `);function po(e){let t=na(e);if(t.length!==44)return!1;let n=0;for(let e=0;e<43;e++)n+=Number(t[42-e])*(e%8+2);let r=n%11;return Number(t[43])===(r<2?0:11-r)}var mo=t((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),E=t(((e,t)=>{t.exports=mo()}))(),D=(...e)=>e.filter(Boolean).join(` `),ho=h.createContext(`a`);function go({link:e=`a`,children:t}){return E.jsx(ho.Provider,{value:e,children:t})}var _o=()=>h.useContext(ho);function vo(e,t,n){let r=h.useRef(n);h.useEffect(()=>{r.current=n}),h.useEffect(()=>{if(!t)return;let n=t=>{e.current?.contains(t.target)||r.current()},i=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),r.current())};return document.addEventListener(`pointerdown`,n),document.addEventListener(`keydown`,i,!0),()=>{document.removeEventListener(`pointerdown`,n),document.removeEventListener(`keydown`,i,!0)}},[t,e])}function yo(e,t,n){let[r,i]=h.useState(t);return[e===void 0?r:e,t=>{e===void 0&&i(t),n?.(t)}]}function bo({role:e,allow:t,fallback:n=null,children:r}){return E.jsx(E.Fragment,{children:(typeof e==`string`?[e]:e).some(e=>t.includes(e))?r:n})}function O({variant:e=`primary`,size:t=`md`,iconLeft:n,iconRight:r,iconOnly:i,loading:a,block:o,href:s,type:c=`button`,className:l,children:u,disabled:d,...f}){let p=_o(),m=D(`uc-btn`,`uc-btn--${e}`,`uc-btn--${t}`,i&&`uc-btn--icon`,o&&`uc-btn--block`,l),h=E.jsxs(E.Fragment,{children:[a?E.jsx(ln,{className:`uc-spin`,"aria-hidden":!0}):n,u,r]});return s&&!d?E.jsx(p,{href:s,className:m,"aria-label":f[`aria-label`],children:h}):E.jsx(`button`,{type:c,className:m,disabled:d||a,"aria-busy":a||void 0,...f,children:h})}function xo({id:e,label:t,hideLabel:n,hint:r,error:i,required:a,children:o,className:s}){return E.jsxs(`div`,{className:D(`uc-field`,s),children:[E.jsxs(`label`,{htmlFor:e,className:n?`uc-sr`:`uc-label`,children:[t,a&&E.jsx(`span`,{className:`uc-req`,"aria-hidden":!0,children:` *`})]}),o,i?E.jsx(`p`,{id:`${e}-msg`,className:`uc-error`,children:i}):r?E.jsx(`p`,{id:`${e}-msg`,className:`uc-hint`,children:r}):null]})}var So=(e,t)=>({id:e,"aria-invalid":t.error?!0:void 0,"aria-describedby":t.error||t.hint?`${e}-msg`:void 0});function k({label:e,hideLabel:t,hint:n,error:r,mask:i,prefix:a,suffix:o,className:s,id:c,onChange:l,...u}){let d=h.useId(),f=c??d,p=e=>{i&&(e.target.value=to[i](e.target.value)),l?.(e)},m=i&&i!==`placa`&&i!==`cnpj`;return E.jsx(xo,{label:e,hideLabel:t,hint:n,error:r,className:s,id:f,required:u.required,children:E.jsxs(`div`,{className:`uc-control`,children:[a&&E.jsx(`span`,{className:`uc-affix`,children:a}),E.jsx(`input`,{inputMode:m?`numeric`:void 0,...u,...So(f,{label:e,hint:n,error:r}),onChange:p}),o&&E.jsx(`span`,{className:`uc-affix`,children:o})]})})}function Co({label:e,hint:t,error:n,className:r,id:i,maxLength:a,onChange:o,rows:s=4,...c}){let l=h.useId(),u=i??l,[d,f]=h.useState(String(c.value??c.defaultValue??``).length);return E.jsx(xo,{label:e,error:n,className:r,id:u,required:c.required,hint:a?E.jsxs(`span`,{className:`uc-row-between`,children:[E.jsx(`span`,{children:t}),E.jsxs(`span`,{className:`uc-num`,children:[d,`/`,a]})]}):t,children:E.jsx(`textarea`,{className:`uc-control uc-textarea`,rows:s,maxLength:a,...c,...So(u,{label:e,hint:t??a,error:n}),onChange:e=>{f(e.target.value.length),o?.(e)}})})}function wo({label:e,options:t,placeholder:n,hideLabel:r,hint:i,error:a,className:o,id:s,...c}){let l=h.useId(),u=s??l;return E.jsx(xo,{label:e,hideLabel:r,hint:i,error:a,className:o,id:u,required:c.required,children:E.jsxs(`div`,{className:`uc-control uc-select`,children:[E.jsxs(`select`,{...c,...So(u,{label:e,hint:i,error:a}),children:[n&&E.jsx(`option`,{value:``,children:n}),t.map(e=>E.jsx(`option`,{value:e.value,disabled:e.disabled,children:e.label},e.value))]}),E.jsx(_e,{"aria-hidden":!0})]})})}function To({label:e,options:t,value:n,defaultValue:r=[],onChange:i,multiple:a,placeholder:o=`Digite para buscar`,hint:s,error:c,onSearch:l,loading:u,disabled:d}){let f=h.useId(),p=h.useRef(null),m=h.useRef(null),[g,_]=yo(n,r,i),[v,y]=h.useState(null),[b,ee]=h.useState(!1),[te,ne]=h.useState(0),x=()=>{ee(!1),y(null)};vo(p,b,x);let re=e=>t.find(t=>t.value===e)?.label??e,ie=eo(v??``),ae=l?t:t.filter(e=>eo(`${e.label} ${e.description??``}`).includes(ie)),oe=e=>{e&&!e.disabled&&(a?(_(g.includes(e.value)?g.filter(t=>t!==e.value):[...g,e.value]),y(``)):(_([e.value]),x()),m.current?.focus())};return E.jsx(xo,{label:e,hint:s,error:c,id:f,children:E.jsxs(`div`,{ref:p,className:`uc-combo`,onBlur:e=>{p.current?.contains(e.relatedTarget)||x()},children:[E.jsxs(`div`,{className:`uc-control uc-combo-control`,onClick:()=>{d||m.current?.focus()},children:[a&&g.map(e=>E.jsxs(`span`,{className:`uc-tag`,children:[re(e),E.jsx(`button`,{type:`button`,disabled:d,"aria-label":`Remover ${re(e)}`,onClick:t=>{t.stopPropagation(),_(g.filter(t=>t!==e))},children:E.jsx(Si,{"aria-hidden":!0})})]},e)),E.jsx(`input`,{ref:m,...So(f,{label:e,hint:s,error:c}),role:`combobox`,"aria-autocomplete":`list`,"aria-expanded":b,"aria-controls":`${f}-list`,"aria-activedescendant":b&&ae[te]?`${f}-${te}`:void 0,autoComplete:`off`,disabled:d,placeholder:a&&g.length?void 0:o,value:v??(!a&&g[0]?re(g[0]):``),onClick:()=>ee(!0),onChange:e=>{y(e.target.value),ee(!0),ne(0),l?.(e.target.value)},onKeyDown:e=>{if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!b)return ee(!0);let t=ae.length||1;ne((te+(e.key===`ArrowDown`?1:t-1))%t)}else e.key===`Enter`&&b?(e.preventDefault(),oe(ae[te])):e.key===`Backspace`&&a&&!v&&g.length&&_(g.slice(0,-1))}}),E.jsx(_e,{"aria-hidden":!0})]}),E.jsx(`ul`,{id:`${f}-list`,role:`listbox`,"aria-label":e,"aria-multiselectable":a||void 0,className:`uc-pop uc-listbox`,hidden:!b,children:b&&ae.map((e,t)=>E.jsxs(`li`,{id:`${f}-${t}`,role:`option`,"aria-selected":g.includes(e.value),"aria-disabled":e.disabled||void 0,className:D(`uc-option`,t===te&&`is-active`),onPointerMove:()=>ne(t),ref:t===te?e=>{e?.scrollIntoView?.({block:`nearest`})}:void 0,onPointerDown:e=>e.preventDefault(),onClick:()=>oe(e),children:[E.jsxs(`span`,{children:[e.label,e.description&&E.jsx(`small`,{children:e.description})]}),g.includes(e.value)&&E.jsx(he,{"aria-hidden":!0})]},e.value))}),b&&!ae.length&&E.jsx(`p`,{className:`uc-pop uc-combo-empty`,role:`status`,children:u?`Buscando…`:`Nenhuma opção encontrada`})]})})}function Eo({label:e,description:t,indeterminate:n,className:r,...i}){return E.jsxs(`label`,{className:D(`uc-check`,r),children:[E.jsx(`input`,{type:`checkbox`,...i,ref:e=>{e&&(e.indeterminate=!!n)}}),E.jsxs(`span`,{children:[e,t&&E.jsx(`small`,{children:t})]})]})}function es({label:e,options:t,value:n,defaultValue:r=``,onChange:i,cards:a,name:o}){let s=h.useId(),[c,l]=yo(n,r,i);return E.jsxs(`fieldset`,{className:D(`uc-fieldset`,a&&`uc-fieldset--cards`),children:[E.jsx(`legend`,{className:`uc-label`,children:e}),E.jsx(`div`,{children:t.map(e=>E.jsxs(`label`,{className:`uc-check`,children:[E.jsx(`input`,{type:`radio`,name:o??s,value:e.value,checked:c===e.value,disabled:e.disabled,onChange:()=>l(e.value)}),E.jsxs(`span`,{children:[e.label,e.description&&E.jsx(`small`,{children:e.description})]})]},e.value))})]})}function ts({label:e,description:t,checked:n,defaultChecked:r=!1,onChange:i,disabled:a}){let[o,s]=yo(n,r,i);return E.jsxs(`label`,{className:`uc-toggle`,children:[E.jsxs(`span`,{children:[e,t&&E.jsx(`small`,{children:t})]}),E.jsx(`input`,{type:`checkbox`,role:`switch`,checked:o,disabled:a,onChange:e=>s(e.target.checked)})]})}function ns({label:e,value:t,onChange:n,className:r,...i}){let[a,o]=yo(t,``,n),s=h.useRef(null);return E.jsxs(`div`,{className:D(`uc-control uc-search`,r),children:[E.jsx(vr,{"aria-hidden":!0}),E.jsx(`input`,{ref:s,type:`search`,"aria-label":e,placeholder:e,...i,value:a,onChange:e=>o(e.target.value)}),a&&E.jsx(`button`,{type:`button`,"aria-label":`Limpar busca`,onClick:()=>{o(``),s.current?.focus()},children:E.jsx(Si,{"aria-hidden":!0})})]})}function rs({label:e,options:t,value:n,defaultValue:r=[],onChange:i,single:a}){let[o,s]=yo(n,r,i);return E.jsx(`div`,{className:`uc-chips`,role:`group`,"aria-label":e,children:t.map(e=>{let t=o.includes(e.value);return E.jsx(`button`,{type:`button`,className:`uc-chip`,"aria-pressed":t,disabled:e.disabled,onClick:()=>s(a?[e.value]:t?o.filter(t=>t!==e.value):[...o,e.value]),children:e.label},e.value)})})}function is(e,t){return!t||t.split(`,`).map(e=>e.trim().toLowerCase()).some(t=>t.startsWith(`.`)?e.name.toLowerCase().endsWith(t):t.endsWith(`/*`)?e.type.startsWith(t.slice(0,-1)):e.type===t)}function as({label:e,accept:t,maxSizeMB:n=10,multiple:r,files:i,onChange:a,hint:o}){let s=h.useId(),[c,l]=yo(i,[],a),[u,d]=h.useState(``),[f,p]=h.useState(!1),m=e=>{let i=e.filter(e=>!is(e,t)||e.size>n*1048576),a=e.filter(e=>!i.includes(e));d(i.length?`${i.map(e=>e.name).join(`, `)}: envie arquivos ${t?`do tipo ${t} `:``}de até ${n} MB.`:``),a.length&&l(r?[...c,...a]:a.slice(0,1))};return E.jsxs(`div`,{className:`uc-field`,children:[E.jsx(`span`,{className:`uc-label`,id:`${s}-l`,children:e}),E.jsxs(`label`,{className:D(`uc-drop`,f&&`is-over`),onDragOver:e=>{e.preventDefault(),p(!0)},onDragLeave:()=>p(!1),onDrop:e=>{e.preventDefault(),p(!1),m([...e.dataTransfer.files])},children:[E.jsx(mi,{"aria-hidden":!0}),E.jsxs(`span`,{children:[E.jsxs(`b`,{children:[`Escolher `,r?`arquivos`:`arquivo`]}),` ou arrastar para cá`,E.jsx(`small`,{id:`${s}-h`,children:o??`Até ${n} MB`})]}),E.jsx(`input`,{className:`uc-sr`,type:`file`,accept:t,multiple:r,"aria-labelledby":`${s}-l`,"aria-describedby":`${s}-h`,onChange:e=>{m([...e.target.files??[]]),e.target.value=``}})]}),E.jsx(`p`,{className:`uc-error`,role:`alert`,children:u}),c.length>0&&E.jsx(`ul`,{className:`uc-files`,"aria-label":Ta(c.length,`arquivo escolhido`,`arquivos escolhidos`),children:c.map((e,t)=>E.jsxs(`li`,{children:[E.jsx(ht,{"aria-hidden":!0}),E.jsxs(`span`,{children:[e.name,E.jsxs(`small`,{children:[(e.size/1048576).toLocaleString(`pt-BR`,{maximumFractionDigits:1}),` MB`]})]}),E.jsx(O,{variant:`ghost`,size:`xs`,iconOnly:!0,"aria-label":`Remover ${e.name}`,onClick:()=>l(c.filter((e,n)=>n!==t)),children:E.jsx(ii,{"aria-hidden":!0})})]},`${e.name}-${t}`))})]})}var os={info:Tt,success:Ce,warning:ci,danger:Te,ai:Er};function ss({tone:e=`info`,title:t,children:n,action:r,onClose:i}){let a=os[e];return E.jsxs(`div`,{className:D(`uc-alert`,`uc-tone--${e}`),role:e===`danger`?`alert`:`status`,children:[E.jsx(a,{"aria-hidden":!0}),E.jsxs(`div`,{children:[t&&E.jsx(`strong`,{children:t}),n&&E.jsx(`div`,{children:n})]}),r,i&&E.jsx(`button`,{type:`button`,className:`uc-x`,"aria-label":`Fechar aviso`,onClick:i,children:E.jsx(Si,{"aria-hidden":!0})})]})}var cs=h.createContext(null);function ls({item:e,onClose:t}){let[n,r]=h.useState(!1),{id:i,tone:a=`success`,duration:o=a===`danger`?0:5e3}=e;h.useEffect(()=>{if(!o||n)return;let e=setTimeout(()=>t(i),o);return()=>clearTimeout(e)},[o,n,i,t]);let s=os[a];return E.jsxs(`div`,{className:D(`uc-toast`,`uc-toast--${a}`),role:a===`danger`?`alert`:`status`,onPointerEnter:()=>r(!0),onPointerLeave:()=>r(!1),onFocus:()=>r(!0),onBlur:()=>r(!1),children:[E.jsx(s,{"aria-hidden":!0}),E.jsx(`span`,{children:e.message}),e.action&&E.jsx(`button`,{type:`button`,className:`uc-toast-action`,onClick:()=>{e.action?.onClick(),t(i)},children:e.action.label}),E.jsx(`button`,{type:`button`,className:`uc-x`,"aria-label":`Fechar aviso`,onClick:()=>t(i),children:E.jsx(Si,{"aria-hidden":!0})})]})}function us({children:e}){let[t,n]=h.useState([]),r=h.useRef(0),i=h.useCallback((e,t)=>n(n=>[...n.slice(-3),{...t,message:e,id:r.current++}]),[]),a=h.useCallback(e=>n(t=>t.filter(t=>t.id!==e)),[]);return E.jsxs(cs.Provider,{value:i,children:[e,E.jsx(`div`,{className:`uc-toasts`,role:`region`,"aria-label":`Avisos`,"aria-live":`polite`,children:t.map(e=>E.jsx(ls,{item:e,onClose:a},e.id))})]})}function ds(){let e=h.useContext(cs);if(!e)throw Error(`useToast precisa estar dentro de <ToastProvider>.`);return e}function fs({open:e,onClose:t,title:n,description:r,children:i,footer:a,variant:o=`modal`,size:s=`md`}){let c=h.useRef(null),l=h.useId();return h.useEffect(()=>{let t=c.current;t&&(e&&!t.open&&(t.showModal(),t.querySelector(`[data-autofocus]`)?.focus()),!e&&t.open&&t.close())},[e]),E.jsx(`dialog`,{ref:c,className:D(`uc-modal`,`uc-modal--${o}`,`uc-modal--${s}`),"aria-labelledby":l,"aria-describedby":r?`${l}-d`:void 0,onCancel:e=>{e.target===c.current&&(e.preventDefault(),t())},onPointerDown:e=>{e.target===c.current&&t()},children:e&&E.jsxs(`div`,{className:`uc-modal-box`,children:[E.jsxs(`div`,{className:`uc-modal-head`,children:[E.jsxs(`div`,{children:[E.jsx(`h2`,{id:l,children:n}),r&&E.jsx(`p`,{id:`${l}-d`,children:r})]}),E.jsx(`button`,{type:`button`,className:`uc-x`,"aria-label":`Fechar`,onClick:t,children:E.jsx(Si,{"aria-hidden":!0})})]}),i&&E.jsx(`div`,{className:`uc-modal-body`,tabIndex:0,role:`group`,"aria-labelledby":l,children:i}),a&&E.jsx(`div`,{className:`uc-modal-foot`,children:a})]})})}function ps({open:e,title:t,children:n,confirmLabel:r,danger:i,loading:a,onConfirm:o,onClose:s}){return E.jsx(fs,{open:e,onClose:s,title:t,size:`sm`,footer:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,onClick:s,children:`Voltar`}),E.jsx(O,{variant:i?`danger`:`primary`,loading:a,onClick:o,children:r})]}),children:n})}function ms({content:e,children:t}){let n=h.useId(),[r,i]=h.useState(!1);return E.jsxs(`span`,{className:D(`uc-tip`,r&&`is-off`),onKeyDown:e=>{e.key===`Escape`&&i(!0)},onPointerEnter:()=>i(!1),onBlur:()=>i(!1),children:[h.cloneElement(t,{"aria-describedby":n}),E.jsx(`span`,{role:`tooltip`,id:n,children:e})]})}function hs({label:e=`Carregando`,block:t}){return E.jsxs(`span`,{className:D(`uc-spinner`,t&&`uc-spinner--block`),role:`status`,children:[E.jsx(ln,{className:`uc-spin`,"aria-hidden":!0}),e]})}function gs({lines:e=3,height:t}){return E.jsx(`div`,{className:`uc-skeleton`,role:`status`,"aria-label":`Carregando`,children:t?E.jsx(`i`,{style:{height:t}}):Array.from({length:e},(t,n)=>E.jsx(`i`,{style:{width:n===e-1?`60%`:`100%`}},n))})}function _s({kind:e=`empty`,title:t,children:n,action:r,icon:i}){let a={empty:null,error:E.jsx(Te,{"aria-hidden":!0}),offline:E.jsx(bi,{"aria-hidden":!0}),"not-found":E.jsx(`span`,{className:`uc-state-code`,children:`404`})}[e];return E.jsxs(`div`,{className:D(`uc-state`,`uc-state--${e}`),role:e===`error`?`alert`:void 0,children:[i??a,E.jsx(`strong`,{children:t}),n&&E.jsx(`p`,{children:n}),r]})}function vs({updatedAt:e,onRetry:t}){return E.jsxs(`div`,{className:`uc-offline`,role:`status`,children:[E.jsx(bi,{"aria-hidden":!0}),E.jsxs(`span`,{children:[`Sem conexão`,e&&`. Dados de ${e}`]}),t&&E.jsxs(`button`,{type:`button`,onClick:t,children:[E.jsx(ur,{"aria-hidden":!0}),`Tentar de novo`]})]})}function ys({policyHref:e,onDecide:t}){let[n,r]=h.useState(!1),[i,a]=h.useState({analytics:!1,marketing:!1}),o=h.useId(),s=h.useMemo(()=>({analytics:!0,marketing:!0}),[]);return E.jsxs(`section`,{className:`uc-cookies`,"aria-labelledby":o,children:[E.jsx(`h2`,{id:o,children:`Cookies no UBI Cargas`}),E.jsxs(`p`,{children:[`Usamos cookies necessários para manter sua sessão. Os demais só com sua autorização. `,E.jsx(`a`,{href:e,children:`Política de privacidade`})]}),n&&E.jsxs(`div`,{children:[E.jsx(ts,{label:`Necessários`,description:`Sessão e segurança`,checked:!0,disabled:!0}),E.jsx(ts,{label:`Medição de uso`,checked:i.analytics,onChange:e=>a({...i,analytics:e})}),E.jsx(ts,{label:`Marketing`,checked:i.marketing,onChange:e=>a({...i,marketing:e})})]}),E.jsx(`footer`,{children:n?E.jsx(O,{size:`sm`,onClick:()=>t(i),children:`Salvar escolhas`}):E.jsxs(E.Fragment,{children:[E.jsx(O,{size:`sm`,variant:`outline`,onClick:()=>t(s),children:`Aceitar todos`}),E.jsx(O,{size:`sm`,variant:`outline`,onClick:()=>t({analytics:!1,marketing:!1}),children:`Recusar opcionais`}),E.jsx(O,{size:`sm`,variant:`ghost`,onClick:()=>r(!0),children:`Escolher`})]})})]})}function A({title:e,subtitle:t,action:n,footer:r,flush:i,surface:a=`primary`,headingLevel:o=2,className:s,children:c}){let l=`h${o}`;return E.jsxs(`section`,{className:D(`uc-card`,`uc-card--${a}`,i&&`uc-card--flush`,s),children:[(e||n)&&E.jsxs(`header`,{children:[E.jsxs(`div`,{children:[e&&E.jsx(l,{children:e}),t&&E.jsx(`p`,{children:t})]}),n]}),c&&E.jsx(`div`,{className:`uc-card-body`,children:c}),r&&E.jsx(`footer`,{children:r})]})}function bs({src:e,srcOnDark:t,alt:n=`UBI Cargas`,height:r=34}){return E.jsxs(`span`,{className:`uc-logo`,children:[E.jsx(`img`,{src:e,alt:n,height:r}),t&&E.jsx(`img`,{src:t,alt:n,height:r})]})}function j({title:e,subtitle:t,actions:n,breadcrumb:r}){return E.jsxs(`div`,{className:`uc-page-header`,children:[r,E.jsxs(`div`,{children:[E.jsxs(`div`,{children:[E.jsx(`h1`,{children:e}),t&&E.jsx(`p`,{children:t})]}),n&&E.jsx(`div`,{className:`uc-actions`,children:n})]})]})}function xs({logo:e,items:t=[],end:n,tone:r=`light`}){let i=_o(),[a,o]=h.useState(!1),s=h.useId();return E.jsx(`header`,{className:D(`uc-topbar`,`uc-topbar--${r}`),children:E.jsxs(`div`,{children:[t.length>0&&E.jsx(`button`,{type:`button`,className:`uc-topbar-toggle`,"aria-expanded":a,"aria-controls":s,"aria-label":a?`Fechar menu`:`Abrir menu`,onClick:()=>o(!a),children:a?E.jsx(Si,{"aria-hidden":!0}):E.jsx(hn,{"aria-hidden":!0})}),e,t.length>0&&E.jsx(`nav`,{id:s,"aria-label":`Principal`,className:a?`is-open`:void 0,children:t.map(e=>E.jsxs(i,{href:e.href,"aria-current":e.active?`page`:void 0,onClick:()=>o(!1),children:[e.label,e.badge?E.jsxs(`span`,{className:`uc-count`,children:[e.badge,E.jsx(`span`,{className:`uc-sr`,children:` pendentes`})]}):null]},e.href))}),n&&E.jsx(`div`,{className:`uc-topbar-end`,children:n})]})})}function Ss({groups:e,label:t=`Seções`,collapsible:n}){let r=_o();return E.jsx(`nav`,{className:`uc-sidebar`,"aria-label":t,children:e.map(e=>{let t=E.jsx(`ul`,{children:e.items.map(e=>E.jsx(`li`,{children:E.jsxs(r,{href:e.href,"aria-current":e.active?`page`:void 0,children:[e.icon,E.jsx(`span`,{children:e.label}),e.badge?E.jsx(`span`,{className:`uc-count`,children:e.badge}):null]})},e.href))});return n?E.jsxs(`details`,{open:e.open??!0,children:[E.jsxs(`summary`,{children:[e.label,E.jsx(_e,{"aria-hidden":!0})]}),t]},e.label):E.jsxs(`div`,{children:[E.jsx(`p`,{children:e.label}),t]},e.label)})})}function Cs({items:e}){let t=_o();return E.jsx(`nav`,{className:`uc-bottomnav`,"aria-label":`Principal`,children:e.map(e=>E.jsxs(t,{href:e.href,"aria-current":e.active?`page`:void 0,children:[E.jsxs(`span`,{children:[e.icon,e.badge?E.jsx(`span`,{className:`uc-count`,children:e.badge}):null]}),e.label]},e.href))})}function ws({logo:e,groups:t=[],legal:n}){let r=_o();return E.jsxs(`footer`,{className:`uc-footer`,children:[E.jsxs(`div`,{children:[e,t.map(e=>E.jsxs(`div`,{children:[E.jsx(`strong`,{children:e.title}),E.jsx(`ul`,{children:e.links.map(e=>E.jsx(`li`,{children:E.jsx(r,{href:e.href,children:e.label})},e.href))})]},e.title))]}),E.jsx(`p`,{children:n})]})}function Ts({tabs:e,label:t,value:n,onChange:r}){let i=h.useId(),[a,o]=yo(n,e[0]?.id??``,r),s=e.find(e=>e.id===a)??e[0];return E.jsxs(`div`,{className:`uc-tabs`,children:[E.jsx(`div`,{role:`tablist`,"aria-label":t,onKeyDown:t=>{let n={ArrowRight:1,ArrowLeft:-1}[t.key],r=e.filter(e=>!e.disabled),a=r.findIndex(e=>e.id===s?.id),c=n?r[(a+n+r.length)%r.length]:t.key===`Home`?r[0]:t.key===`End`?r.at(-1):void 0;c&&(t.preventDefault(),o(c.id),document.getElementById(`${i}-t-${c.id}`)?.focus())},children:e.map(e=>E.jsxs(`button`,{type:`button`,role:`tab`,id:`${i}-t-${e.id}`,"aria-selected":e.id===s?.id,"aria-controls":`${i}-p`,tabIndex:e.id===s?.id?0:-1,disabled:e.disabled,onClick:()=>o(e.id),children:[e.label,e.count!==void 0&&E.jsx(`span`,{className:`uc-tab-count`,children:e.count})]},e.id))}),E.jsx(`div`,{role:`tabpanel`,id:`${i}-p`,"aria-labelledby":`${i}-t-${s?.id}`,tabIndex:0,children:s?.content})]})}function Es({items:e,single:t}){let n=h.useId();return E.jsx(`div`,{className:`uc-accordion`,children:e.map(e=>E.jsxs(`details`,{name:t?n:void 0,open:e.open,children:[E.jsxs(`summary`,{children:[e.title,E.jsx(_e,{"aria-hidden":!0})]}),E.jsx(`div`,{children:e.content})]},e.id))})}function ec({steps:e,current:t,compact:n}){return n?E.jsxs(`div`,{className:`uc-steps-compact`,children:[E.jsxs(`p`,{children:[`Etapa `,t+1,` de `,e.length]}),E.jsx(`strong`,{children:e[t]}),E.jsx(`div`,{role:`progressbar`,"aria-label":`Progresso do cadastro`,"aria-valuemin":1,"aria-valuemax":e.length,"aria-valuenow":t+1,children:E.jsx(`i`,{style:{width:`${(t+1)/e.length*100}%`}})})]}):E.jsx(`ol`,{className:`uc-steps`,children:e.map((e,n)=>E.jsxs(`li`,{className:n<t?`is-done`:void 0,"aria-current":n===t?`step`:void 0,children:[E.jsx(`span`,{"aria-hidden":!0,children:n+1}),E.jsx(`span`,{children:e}),n<t&&E.jsx(`span`,{className:`uc-sr`,children:` (concluída)`})]},e))})}function tc({items:e}){let t=_o();return E.jsx(`nav`,{className:`uc-breadcrumb`,"aria-label":`Você está em`,children:E.jsx(`ol`,{children:e.map((n,r)=>E.jsxs(`li`,{children:[r===0?E.jsx(Ct,{"aria-hidden":!0}):E.jsx(xe,{"aria-hidden":!0}),n.href&&r<e.length-1?E.jsx(t,{href:n.href,children:n.label}):E.jsx(`span`,{"aria-current":`page`,children:n.label})]},r))})})}function nc({trigger:e,items:t,buttonProps:n}){let r=h.useId(),i=h.useRef(null),[a,o]=h.useState(!1),s=()=>i.current?.querySelector(`[aria-haspopup]`),c=(e=!0)=>{o(!1),e&&s()?.focus()};vo(i,a,()=>c(!!i.current?.contains(document.activeElement)));let l=()=>[...i.current?.querySelectorAll(`[role=menuitem]:not(:disabled)`)??[]],u=h.useRef(null);return h.useLayoutEffect(()=>{let e=s()?.getBoundingClientRect(),t=u.current;a&&e&&t&&(t.classList.toggle(`is-end`,e.left+t.offsetWidth>window.innerWidth-8),t.classList.toggle(`is-up`,e.bottom+t.offsetHeight>window.innerHeight-8&&e.top>t.offsetHeight),l()[0]?.focus())},[a]),E.jsxs(`div`,{ref:i,className:`uc-menu`,onKeyDown:e=>{if(!a){e.key===`ArrowDown`&&(e.preventDefault(),o(!0));return}let t=l(),n=t.indexOf(document.activeElement),r={ArrowDown:(n+1)%t.length,ArrowUp:(n-1+t.length)%t.length,Home:0,End:t.length-1}[e.key];r!==void 0&&(e.preventDefault(),t[r]?.focus()),e.key===`Tab`&&o(!1)},children:[E.jsx(O,{variant:`outline`,...n,"aria-haspopup":`menu`,"aria-expanded":a,"aria-controls":a?r:void 0,onClick:()=>o(!a),children:e}),a&&E.jsx(`div`,{ref:u,id:r,role:`menu`,className:`uc-pop`,children:t.map((e,t)=>e===`separator`?E.jsx(`hr`,{},t):E.jsxs(`button`,{type:`button`,role:`menuitem`,tabIndex:-1,disabled:e.disabled,className:D(`uc-option`,e.danger&&`is-danger`),onClick:()=>{c(),e.onSelect()},children:[e.icon,e.label]},t))})]})}function rc(e,t){if(t<=7)return Array.from({length:t},(e,t)=>t+1);let n=Math.max(2,Math.min(e-1,t-4)),r=Math.min(t-1,Math.max(e+1,5)),i=Array.from({length:r-n+1},(e,t)=>n+t);return[1,...n>2?[0]:[],...i,...r<t-1?[0]:[],t]}function ic({page:e,pageSize:t,total:n,onPageChange:r,pageSizes:i,onPageSizeChange:a}){let o=Math.max(1,Math.ceil(n/t));return E.jsxs(`div`,{className:`uc-pagination`,children:[E.jsx(`p`,{children:n?`${va((e-1)*t+1)} a ${va(Math.min(e*t,n))} de ${va(n)}`:`Nenhum resultado`}),i&&a&&E.jsx(wo,{label:`Itens por página`,hideLabel:!0,value:String(t),options:i.map(e=>({value:String(e),label:`${e} por página`})),onChange:e=>a(Number(e.target.value))}),E.jsxs(`nav`,{"aria-label":`Paginação`,children:[E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Página anterior`,disabled:e<=1,onClick:()=>r(e-1),children:E.jsx(ye,{"aria-hidden":!0})}),rc(e,o).map((t,n)=>t?E.jsx(O,{size:`sm`,variant:t===e?`primary`:`ghost`,"aria-label":`Página ${t}`,"aria-current":t===e?`page`:void 0,onClick:()=>r(t),children:t},n):E.jsx(`span`,{"aria-hidden":!0,children:`…`},n)),E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Próxima página`,disabled:e>=o,onClick:()=>r(e+1),children:E.jsx(xe,{"aria-hidden":!0})})]})]})}function ac({options:e,value:t,ascending:n,onChange:r}){return E.jsxs(`div`,{className:`uc-sort`,children:[E.jsx(wo,{label:`Ordenar por`,hideLabel:!0,options:e,value:t,onChange:e=>r(e.target.value,n)}),E.jsx(O,{variant:`outline`,iconOnly:!0,"aria-label":n?`Ordem crescente. Inverter`:`Ordem decrescente. Inverter`,onClick:()=>r(t,!n),children:n?E.jsx(ae,{"aria-hidden":!0}):E.jsx(ee,{"aria-hidden":!0})})]})}function oc({items:e}){let t=_o();return E.jsx(`ul`,{className:`uc-linklist`,children:e.map(e=>E.jsx(`li`,{children:E.jsxs(t,{href:e.href,children:[e.icon,E.jsxs(`span`,{children:[e.label,e.description&&E.jsx(`small`,{children:e.description})]}),E.jsx(xe,{"aria-hidden":!0})]})},e.href))})}function sc(e){let t=h.useRef(e);h.useEffect(()=>{t.current=e}),h.useEffect(()=>{let e=e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),t.current())};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[])}function cc({items:e,onSelect:t,onClose:n,placeholder:r}){let i=h.useId(),[a,o]=h.useState(``),[s,c]=h.useState(0),l=eo(a),u=e.filter(e=>eo(`${e.label} ${e.group??``} ${e.description??``} ${e.keywords??``}`).includes(l)).sort((e,t)=>Number(eo(t.label).startsWith(l))-Number(eo(e.label).startsWith(l))).slice(0,12),d=e=>{let r=u[e];r&&(n(),t(r.id))};return E.jsxs(E.Fragment,{children:[E.jsxs(`div`,{className:`uc-control uc-search`,children:[E.jsx(vr,{"aria-hidden":!0}),E.jsx(`input`,{"data-autofocus":!0,role:`combobox`,"aria-label":r,placeholder:r,"aria-expanded":!0,"aria-controls":i,"aria-activedescendant":u[s]?`${i}-${s}`:void 0,value:a,onChange:e=>{o(e.target.value),c(0)},onKeyDown:e=>{let t={ArrowDown:1,ArrowUp:-1}[e.key];t&&u.length&&(e.preventDefault(),c((s+t+u.length)%u.length)),e.key===`Enter`&&(e.preventDefault(),d(s))}})]}),E.jsx(`ul`,{id:i,role:`listbox`,"aria-label":`Resultados`,children:u.map((e,t)=>E.jsxs(`li`,{id:`${i}-${t}`,role:`option`,"aria-selected":t===s,className:D(`uc-option`,t===s&&`is-active`),onPointerMove:()=>c(t),onClick:()=>d(t),ref:t===s?e=>{e?.scrollIntoView?.({block:`nearest`})}:void 0,children:[E.jsxs(`span`,{children:[e.label,e.description&&E.jsx(`small`,{children:e.description})]}),e.group&&E.jsx(`em`,{children:e.group})]},e.id))}),!u.length&&E.jsxs(`p`,{role:`status`,children:[`Nada encontrado para “`,a,`”`]})]})}function lc({open:e,onClose:t,items:n,onSelect:r,placeholder:i=`Buscar`}){return E.jsx(fs,{open:e,onClose:t,title:i,children:E.jsx(`div`,{className:`uc-command`,children:E.jsx(cc,{items:n,onSelect:r,onClose:t,placeholder:i})})})}function uc({items:e}){let[t,n]=h.useState(e[0]?.id),r=e.map(e=>e.id).join();return h.useEffect(()=>{let e=()=>{let e=r.split(`,`),t=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&window.scrollY>0;n(t?e.at(-1):e.filter(e=>(document.getElementById(e)?.getBoundingClientRect().top??1/0)<140).at(-1)??e[0])};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[r]),E.jsxs(`nav`,{className:`uc-toc`,"aria-label":`Nesta página`,children:[E.jsx(`p`,{children:`Nesta página`}),E.jsx(`ul`,{children:e.map(e=>E.jsx(`li`,{children:E.jsx(`button`,{type:`button`,"aria-current":t===e.id?`location`:void 0,onClick:()=>document.getElementById(e.id)?.scrollIntoView({block:`start`}),children:e.label})},e.id))})]})}function M({tone:e=`neutral`,icon:t,children:n}){return E.jsxs(`span`,{className:D(`uc-badge`,`uc-tone--${e}`),children:[t,n]})}function dc({name:e,src:t,detail:n,imageOnly:r,tone:i=`solid`}){let[a,o]=h.useState(!1);return E.jsxs(`span`,{className:D(`uc-avatar`,`uc-avatar--${i}`),children:[t&&!a?E.jsx(`img`,{src:t,alt:r?e:``,onError:()=>o(!0)}):E.jsx(`i`,{role:r?`img`:void 0,"aria-label":r?e:void 0,"aria-hidden":!r||void 0,children:Ea(e)}),!r&&E.jsxs(`span`,{children:[E.jsx(`b`,{children:e}),n&&E.jsx(`small`,{children:n})]})]})}function fc({caption:e,columns:t,rows:n,rowKey:r,selected:i,onSelectedChange:a,loading:o,empty:s,getChildren:c,columnPicker:l}){let[u,d]=h.useState([]),[f,p]=h.useState([]),m=h.useRef(null),[g,_]=h.useState(!1);vo(m,g,()=>_(!1));let v=t.filter(e=>!f.includes(e.key)),[y,b]=h.useState(null),te=t.find(e=>e.key===y?.key)?.sortValue,ne=e=>te?[...e].sort((e,t)=>{let n=te(e),r=te(t);return(typeof n==`string`?n.localeCompare(String(r),`pt-BR`,{numeric:!0}):n-Number(r))*(y?.asc?1:-1)}):e,x=(e,t)=>ne(e).flatMap(e=>{let n=c?.(e)??[];return[{row:e,level:t,kids:n.length>0},...u.includes(r(e))?x(n,t+1):[]]}),ie=n.map(r),oe=i?.filter(e=>ie.includes(e)).length??0;if(o)return E.jsx(gs,{lines:5});if(!n.length)return E.jsx(E.Fragment,{children:s??E.jsx(_s,{title:`Nenhum registro`,children:`Ajuste os filtros para ver mais resultados.`})});let se=E.jsx(`div`,{className:`uc-table`,tabIndex:0,role:`region`,"aria-label":e,children:E.jsxs(`table`,{children:[E.jsx(`caption`,{className:`uc-sr`,children:e}),E.jsx(`thead`,{children:E.jsxs(`tr`,{children:[i&&E.jsx(`th`,{className:`uc-cell-check`,children:E.jsx(`input`,{type:`checkbox`,"aria-label":`Selecionar todos`,checked:oe===ie.length,ref:e=>{e&&(e.indeterminate=oe>0&&oe<ie.length)},onChange:e=>a?.(e.target.checked?ie:[])})}),v.map(e=>{let t=y?.key===e.key;return E.jsx(`th`,{scope:`col`,"data-align":e.align,"aria-sort":t?y.asc?`ascending`:`descending`:void 0,children:e.sortValue?E.jsxs(`button`,{type:`button`,onClick:()=>b({key:e.key,asc:!t||!y.asc}),children:[e.header,t?y.asc?E.jsx(ae,{"aria-hidden":!0}):E.jsx(ee,{"aria-hidden":!0}):E.jsx(re,{"aria-hidden":!0})]}):e.header},e.key)})]})}),E.jsx(`tbody`,{children:x(n,0).map(({row:e,level:t,kids:n})=>{let o=r(e),s=i?.includes(o);return E.jsxs(`tr`,{"data-selected":s||void 0,children:[i&&E.jsx(`td`,{className:`uc-cell-check`,children:E.jsx(`input`,{type:`checkbox`,"aria-label":`Selecionar ${o}`,checked:s,onChange:e=>a?.(e.target.checked?[...i,o]:i.filter(e=>e!==o))})}),v.map((r,i)=>{let a=r.render?r.render(e):String(e[r.key]??``);return E.jsx(`td`,{"data-label":r.header,"data-align":r.align,"data-nowrap":r.nowrap||void 0,children:c&&i===0?E.jsxs(`span`,{className:`uc-branch`,style:{paddingLeft:t*22},children:[n?E.jsx(`button`,{type:`button`,"aria-expanded":u.includes(o),"aria-label":`Itens de ${o}`,onClick:()=>d(u.includes(o)?u.filter(e=>e!==o):[...u,o]),children:E.jsx(xe,{"aria-hidden":!0})}):E.jsx(`i`,{"aria-hidden":!0}),a]}):a},r.key)})]},o)})})]})});return l?E.jsxs(`div`,{className:`uc-table-wrap`,children:[E.jsxs(`div`,{ref:m,className:`uc-menu`,children:[E.jsx(O,{variant:`outline`,size:`sm`,iconLeft:E.jsx(C,{"aria-hidden":!0}),"aria-expanded":g,onClick:()=>_(!g),children:`Colunas`}),g&&E.jsx(`div`,{className:`uc-pop is-end`,role:`group`,"aria-label":`Colunas visíveis`,children:t.map(e=>E.jsx(Eo,{label:e.header,checked:!f.includes(e.key),disabled:v.length===1&&!f.includes(e.key),onChange:t=>p(t.target.checked?f.filter(t=>t!==e.key):[...f,e.key])},e.key))})]}),se]}):se}function pc({label:e,value:t,detail:n,aside:r,hero:i}){return E.jsxs(`div`,{className:D(`uc-kpi`,i&&`uc-kpi--hero`),children:[E.jsxs(`p`,{children:[e,r]}),E.jsx(`strong`,{children:t}),n&&E.jsx(`small`,{children:n})]})}var mc=({children:e})=>E.jsx(`div`,{className:`uc-kpis`,children:e});function hc({steps:e}){return E.jsx(`ol`,{className:`uc-funnel`,children:e.map((t,n)=>{let r=e[n-1]?.value;return E.jsxs(`li`,{children:[E.jsx(`span`,{children:t.label}),E.jsx(`strong`,{children:va(t.value)}),E.jsx(`small`,{children:r?`${ya(t.value/r*100)} da etapa anterior`:`Início`})]},t.label)})})}function gc({items:e}){return E.jsx(`ul`,{className:`uc-statuslist`,children:e.map(e=>E.jsxs(`li`,{children:[E.jsxs(`div`,{children:[E.jsxs(`p`,{children:[E.jsx(`b`,{children:e.title}),e.badge]}),e.description&&E.jsx(`small`,{children:e.description})]}),e.action]},e.id))})}function _c({items:e}){return E.jsx(`ol`,{className:`uc-timeline`,children:e.map(e=>E.jsxs(`li`,{className:`is-${e.state??`done`}`,"aria-current":e.state===`current`?`step`:void 0,children:[E.jsxs(`p`,{children:[E.jsx(`b`,{children:e.title}),e.time&&E.jsx(`time`,{children:e.time})]}),e.description&&E.jsx(`small`,{children:e.description})]},e.id))})}function vc({items:e}){let t=_o();return E.jsx(`ul`,{className:`uc-linklist`,children:e.map(e=>E.jsx(`li`,{children:E.jsxs(t,{href:e.href,download:!0,children:[E.jsx(ht,{"aria-hidden":!0}),E.jsxs(`span`,{children:[e.name,e.detail&&E.jsx(`small`,{children:e.detail})]}),E.jsx(nt,{"aria-hidden":!0})]})},e.href))})}var yc=e=>({"--c":`var(--chart-${e%4+1})`}),bc=({names:e})=>E.jsx(`ul`,{className:`uc-legend`,children:e.map((e,t)=>E.jsx(`li`,{style:yc(t),children:e},e))});function xc({label:e,series:t,data:n,highlight:r=n.length-1,format:i=e=>va(e)}){let a=e=>e.reduce((e,t)=>e+t,0),o=Math.max(1,...n.map(e=>a(e.values))),s=t.length===1;return E.jsxs(`figure`,{className:`uc-chart`,children:[E.jsxs(`table`,{className:`uc-columns`,"aria-label":e,children:[E.jsx(`thead`,{className:`uc-sr`,children:E.jsxs(`tr`,{children:[E.jsx(`th`,{scope:`col`,children:`Período`}),t.map(e=>E.jsx(`th`,{scope:`col`,children:e},e))]})}),E.jsx(`tbody`,{children:n.map((e,t)=>E.jsxs(`tr`,{className:s&&t!==r?`is-rest`:void 0,children:[E.jsx(`th`,{scope:`row`,children:e.label}),e.values.map((e,t)=>E.jsx(`td`,{style:{...yc(t),height:`calc((100% - 48px) * ${e/o})`},children:E.jsx(`span`,{className:s?void 0:`uc-sr`,children:i(e)})},t)),!s&&E.jsx(`td`,{className:`uc-columns-total`,"aria-hidden":!0,children:i(a(e.values))})]},e.label))})]}),!s&&E.jsx(bc,{names:t})]})}function Sc({label:e,data:t,limit:n=8,format:r=e=>va(e)}){let i=[...t].sort((e,t)=>t.value-e.value).slice(0,n),a=Math.max(1,i[0]?.value??1);return E.jsx(`ol`,{className:`uc-ranking`,"aria-label":e,children:i.map(e=>E.jsxs(`li`,{children:[E.jsx(`span`,{children:e.label}),E.jsx(`i`,{"aria-hidden":!0,children:E.jsx(`b`,{style:{width:`${e.value/a*100}%`}})}),E.jsx(`strong`,{children:r(e.value)})]},e.label))})}function Cc({label:e,parts:t}){let n=t.reduce((e,t)=>e+t.value,0)||1,r=e=>ya(e/n*100);return E.jsxs(`figure`,{className:`uc-chart`,children:[E.jsx(`div`,{className:`uc-proportion`,role:`img`,"aria-label":`${e}: ${t.map(e=>`${e.label} ${r(e.value)}`).join(`, `)}`,children:t.map((e,t)=>E.jsx(`i`,{style:{...yc(t),flexGrow:e.value}},e.label))}),E.jsx(`ul`,{className:`uc-legend`,"aria-hidden":!0,children:t.map((e,t)=>E.jsxs(`li`,{style:yc(t),children:[e.label,` `,E.jsx(`b`,{children:r(e.value)})]},e.label))})]})}function wc({label:e,data:t,format:n=e=>va(e)}){let[r,i]=h.useState(t.length-1),a=t.map(e=>e.value),o=Math.max(1,...a)*1.08,s=e=>t.length>1?e/(t.length-1)*100:50,c=e=>100-e/o*100,l=t.map((e,t)=>`${s(t)},${c(e.value)}`).join(` `),u=t[r];return E.jsxs(`figure`,{className:`uc-chart uc-line`,children:[u&&E.jsxs(`p`,{children:[E.jsx(`strong`,{children:n(u.value)}),` `,u.label]}),E.jsxs(`div`,{"aria-hidden":!0,onPointerLeave:()=>i(t.length-1),onPointerMove:e=>{let n=e.currentTarget.getBoundingClientRect();i(Math.max(0,Math.min(t.length-1,Math.round((e.clientX-n.left)/n.width*(t.length-1)))))},children:[E.jsxs(`svg`,{viewBox:`0 0 100 100`,preserveAspectRatio:`none`,children:[E.jsx(`polygon`,{points:`0,100 ${l} 100,100`}),E.jsx(`polyline`,{points:l,vectorEffect:`non-scaling-stroke`})]}),u&&E.jsx(`i`,{style:{left:`${s(r)}%`,top:`${c(u.value)}%`}})]}),E.jsxs(`figcaption`,{"aria-hidden":!0,children:[E.jsx(`span`,{children:t[0]?.label}),E.jsx(`span`,{children:t.at(-1)?.label})]}),E.jsxs(`table`,{className:`uc-sr`,children:[E.jsx(`caption`,{children:e}),E.jsx(`tbody`,{children:t.map(e=>E.jsxs(`tr`,{children:[E.jsx(`th`,{scope:`row`,children:e.label}),E.jsx(`td`,{children:n(e.value)})]},e.label))})]})]})}function Tc({label:e,from:t,to:n,max:r,lowerIsBetter:i,format:a=e=>va(e)}){let o=r??Math.max(t.value,n.value,1),s=n.value-t.value,c=s===0?`same`:s>0==!!i?`bad`:`good`,l=Math.min(t.value,n.value),u=e=>E.jsxs(`div`,{children:[E.jsx(`b`,{className:`uc-num`,children:a(e.value)}),E.jsx(`span`,{style:{height:`calc((100% - 38px) * ${e.value/o})`},children:e.value>l&&E.jsx(`i`,{style:{height:`${(e.value-l)/e.value*100}%`}})}),E.jsx(`small`,{children:e.label})]});return E.jsxs(`figure`,{className:D(`uc-variation`,`is-${c}`),children:[E.jsxs(`figcaption`,{children:[E.jsx(`b`,{children:e}),E.jsxs(`strong`,{className:`uc-num`,children:[s>0?`+`:s<0?`-`:``,a(Math.abs(s))]}),E.jsxs(`small`,{children:[t.value?`${s>0?`+`:``}${ya(s/t.value*100,1)}`:`sem base`,` de `,t.label,` a `,n.label]})]}),E.jsxs(`div`,{children:[u(t),u(n)]})]})}function Ec({messages:e,label:t}){return E.jsx(`div`,{className:`uc-chat`,role:`log`,"aria-label":t,tabIndex:0,children:e.map(e=>e.from===`system`?E.jsx(`p`,{className:`uc-chat-system`,children:e.text},e.id):E.jsxs(`div`,{className:D(`uc-bubble`,`uc-bubble--${e.from}`),children:[(e.author||e.from===`ai`)&&E.jsx(`b`,{children:e.author??`Assistente IA`}),E.jsx(`div`,{children:e.text}),(e.time||e.status)&&E.jsx(`small`,{className:e.status===`falhou`?`is-failed`:void 0,children:[e.time,e.status].filter(Boolean).join(` · `)})]},e.id))})}function el({onSend:e,suggestions:t=[],disabled:n}){let[r,i]=h.useState(``),a=h.useId();return E.jsxs(`form`,{className:`uc-composer`,onSubmit:t=>{t.preventDefault();let n=r.trim();n&&(e(n),i(``))},children:[t.length>0&&E.jsx(`div`,{role:`group`,"aria-label":`Sugestões da IA`,children:t.map(e=>E.jsx(`button`,{type:`button`,disabled:n,onClick:()=>{i(e),document.getElementById(a)?.focus()},children:e},e))}),E.jsxs(`div`,{children:[E.jsx(`textarea`,{id:a,rows:1,className:`uc-control uc-textarea`,"aria-label":`Mensagem`,placeholder:`Escreva uma mensagem`,value:r,disabled:n,onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&!e.shiftKey&&!e.nativeEvent.isComposing&&(e.preventDefault(),e.currentTarget.form?.requestSubmit())}}),E.jsx(O,{type:`submit`,variant:`whatsapp`,disabled:n||!r.trim(),iconLeft:E.jsx(br,{"aria-hidden":!0}),children:`Enviar`})]})]})}var tl={u:`M0 0H32V53Q32 70 52 70T72 53V0H104V58Q104 102 52 102T0 58Z`,pista:[`M3 99Q73 83 40 64H44Q86 84 20 105Z`,`M43 107Q91 86 49 64H53Q110 88 62 108Z`],b:`M116 0H178Q213 0 213 27Q213 42 199 48Q216 53 216 72Q216 100 181 100H116Z M148 23V39H171Q181 39 181 31T171 23Z M148 60V77H173Q184 77 184 68T173 60Z`,i:`M228 0H260V100H228Z`,cargas:[`M39.10 1.20Q28 1.20 20.25-2.65Q12.50-6.50 8.50-14.40Q4.50-22.30 4.50-34.40Q4.50-52.20 13.45-61.05Q22.40-69.90 39.10-69.90Q48.40-69.90 55.60-66.75Q62.80-63.60 66.85-57.35Q70.90-51.10 70.90-41.80L53.40-41.80Q53.40-46.20 51.65-49.35Q49.90-52.50 46.75-54.20Q43.60-55.90 39.10-55.90Q33.50-55.90 29.90-53.60Q26.30-51.30 24.60-47Q22.90-42.70 22.90-36.60L22.90-32.10Q22.90-26 24.60-21.65Q26.30-17.30 29.85-15.05Q33.40-12.80 39-12.80Q43.80-12.80 47.15-14.40Q50.50-16 52.25-19.15Q54-22.30 54-26.70L70.90-26.70Q70.90-17.40 66.95-11.20Q63-5 55.85-1.90Q48.70 1.20 39.10 1.20`,`M113.30 0L94.90 0L120.70-68.70L142.20-68.70L168 0L148.90 0L144.80-11.90L117.40-11.90L113.30 0M126.70-39.80L121.70-25.30L140.40-25.30L135.50-39.80Q135.10-40.90 134.55-42.55Q134-44.20 133.45-46.05Q132.90-47.90 132.40-49.80Q131.90-51.70 131.40-53.10L130.70-53.10Q130.30-51.20 129.60-48.80L128.10-44Q127.30-41.60 126.70-39.80`,`M214.10 0L196.20 0L196.20-68.70L236.10-68.70Q243.70-68.70 248.80-65.85Q253.90-63 256.45-58.05Q259-53.10 259-47Q259-40.40 255.95-35.25Q252.90-30.10 247.40-27.20L261.20 0L241.20 0L229.80-24.20L214.10-24.20L214.10 0M214.10-55.10L214.10-37.50L232.60-37.50Q236.30-37.50 238.55-39.95Q240.80-42.40 240.80-46.50Q240.80-49.20 239.80-51.10Q238.80-53 237-54.05Q235.20-55.10 232.60-55.10L214.10-55.10`,`M322.30 1.20Q305.70 1.20 297.05-7.60Q288.40-16.40 288.40-34.40Q288.40-46.30 292.65-54.15Q296.90-62 305.05-65.95Q313.20-69.90 324.70-69.90Q331.60-69.90 337.70-68.30Q343.80-66.70 348.50-63.55Q353.20-60.40 355.80-55.65Q358.40-50.90 358.40-44.50L340.80-44.50Q340.80-47.20 339.60-49.35Q338.40-51.50 336.25-52.95Q334.10-54.40 331.30-55.15Q328.50-55.90 325.40-55.90Q320.80-55.90 317.25-54.70Q313.70-53.50 311.40-51Q309.10-48.50 307.95-44.90Q306.80-41.30 306.80-36.50L306.80-32.10Q306.80-25.70 308.80-21.40Q310.80-17.10 314.85-14.95Q318.90-12.80 324.80-12.80Q329.40-12.80 333.05-14.20Q336.70-15.60 338.85-18.25Q341-20.90 341-24.60L341-25.10L322.50-25.10L322.50-37.70L358.40-37.70L358.40 0L348 0L346.30-7.20Q343.20-4.40 339.65-2.50Q336.10-0.60 331.85 0.30Q327.60 1.20 322.30 1.20`,`M404.20 0L385.80 0L411.60-68.70L433.10-68.70L458.90 0L439.80 0L435.70-11.90L408.30-11.90L404.20 0M417.60-39.80L412.60-25.30L431.30-25.30L426.40-39.80Q426-40.90 425.45-42.55Q424.90-44.20 424.35-46.05Q423.80-47.90 423.30-49.80Q422.80-51.70 422.30-53.10L421.60-53.10Q421.20-51.20 420.50-48.80L419-44Q418.20-41.60 417.60-39.80`,`M515.60 1.20Q509.10 1.20 503.40 0.05Q497.70-1.10 493.35-3.70Q489-6.30 486.50-10.55Q484-14.80 484-21L484-21.90Q484-22.40 484.10-22.70L501.40-22.70Q501.40-22.40 501.35-21.95Q501.30-21.50 501.30-21.20Q501.30-18 502.95-16.05Q504.60-14.10 507.60-13.25Q510.60-12.40 514.60-12.40Q516.80-12.40 518.70-12.60Q520.60-12.80 522.10-13.30Q523.60-13.80 524.75-14.55Q525.90-15.30 526.45-16.35Q527-17.40 527-18.80Q527-21.10 525.25-22.60Q523.50-24.10 520.55-25.10Q517.60-26.10 513.90-27Q510.20-27.90 506.20-28.90Q502.20-29.90 498.50-31.40Q494.80-32.90 491.85-35.20Q488.90-37.50 487.15-40.95Q485.40-44.40 485.40-49.30Q485.40-54.70 487.70-58.65Q490-62.60 494.05-65.10Q498.10-67.60 503.40-68.75Q508.70-69.90 514.70-69.90Q520.60-69.90 525.75-68.70Q530.90-67.50 534.90-64.95Q538.90-62.40 541.15-58.55Q543.40-54.70 543.50-49.30L543.50-48.10L526.30-48.10L526.30-48.80Q526.30-51.10 525.05-52.85Q523.80-54.60 521.30-55.65Q518.80-56.70 515.10-56.70Q511.40-56.70 508.85-56Q506.30-55.30 504.95-54Q503.60-52.70 503.60-50.90Q503.60-48.70 505.35-47.30Q507.10-45.90 510.10-44.90Q513.10-43.90 516.80-43.05Q520.50-42.20 524.45-41.25Q528.40-40.30 532.10-38.85Q535.80-37.40 538.80-35.15Q541.80-32.90 543.55-29.60Q545.30-26.30 545.30-21.60Q545.30-13.40 541.45-8.40Q537.60-3.40 530.85-1.10Q524.10 1.20 515.60 1.20`],cargasTransform:`translate(0 116) scale(0.4752218934911243 0.5063291139240506) translate(-4.5 69.9)`},nl={estrada:2600,montagem:2300,chegada:1700,revelacao:2500,letreiro:1900,foco:1900,carimbo:1200,tracado:3600,onda:0,farol:0,carregando:0,pulso:0};function rl({variant:e=`estrada`,tone:t=`auto`,height:n=80,loop:r,onFinish:i,label:a=`UBI Cargas`}){let o=h.useId().replace(/[^\w-]/g,``),[s,c]=h.useState(0),l=h.useRef(i);h.useEffect(()=>{l.current=i});let u=nl[e];h.useEffect(()=>{if(!u)return;let e=setTimeout(()=>l.current?.(),u),t=r?setTimeout(()=>c(e=>e+1),u+1100):void 0;return()=>{clearTimeout(e),clearTimeout(t)}},[u,r,s]);let d=e===`carregando`||e===`pulso`,f=tl.pista.map(e=>E.jsx(`path`,{d:e},e)),p=e=>E.jsxs(E.Fragment,{children:[E.jsx(`path`,{className:D(e,`uc-al-b`),style:{"--n":1},d:tl.b,fillRule:`evenodd`,pathLength:1}),E.jsx(`path`,{className:D(e,`uc-al-i`),style:{"--n":2},d:tl.i,pathLength:1})]}),m=e=>E.jsx(`g`,{transform:tl.cargasTransform,children:tl.cargas.map((t,n)=>E.jsx(`path`,{className:D(e,`uc-al-c`),style:{"--n":n+3,"--c":n},d:t,pathLength:1},n))});return E.jsx(`span`,{className:D(`uc-alogo`,`uc-alogo--${e}`,t===`dark`&&`uc-alogo--dark`),role:`img`,"aria-label":a,children:E.jsxs(`svg`,{viewBox:d?`-8 -8 124 120`:`0 0 268 152`,height:n,width:n*(d?124/120:268/152),"aria-hidden":!0,children:[E.jsxs(`defs`,{children:[E.jsx(`clipPath`,{id:`${o}u`,children:E.jsx(`path`,{d:tl.u})}),E.jsxs(`mask`,{id:`${o}m`,maskUnits:`userSpaceOnUse`,x:`-10`,y:`-10`,width:`130`,height:`130`,children:[E.jsx(`rect`,{x:`-10`,y:`-10`,width:`130`,height:`130`,fill:`white`}),E.jsx(`g`,{className:`uc-al-road`,fill:`black`,children:f})]})]}),e===`pulso`&&E.jsxs(E.Fragment,{children:[E.jsx(`circle`,{className:`uc-al-ring`,cx:`54`,cy:`52`,r:`50`}),E.jsx(`circle`,{className:`uc-al-ring`,style:{"--n":1},cx:`54`,cy:`52`,r:`50`})]}),E.jsxs(`g`,{className:`uc-al-all`,children:[E.jsxs(`g`,{transform:`translate(8 0) skewX(-7)`,children:[E.jsxs(`g`,{className:`uc-al-u`,children:[E.jsxs(`g`,{clipPath:`url(#${o}u)`,children:[E.jsx(`g`,{className:`uc-al-road uc-al-paint`,children:f}),E.jsx(`rect`,{className:`uc-al-ink`,x:`-5`,y:`-5`,width:`115`,height:`125`,mask:`url(#${o}m)`})]}),e===`tracado`&&E.jsx(`path`,{className:`uc-al-line`,d:tl.u,pathLength:1})]}),!d&&p(`uc-al-ink`)]}),!d&&m(`uc-al-ink`)]}),e===`farol`&&E.jsxs(`g`,{className:`uc-al-beam`,children:[E.jsxs(`g`,{transform:`translate(8 0) skewX(-7)`,children:[E.jsx(`path`,{d:tl.u}),p(``)]}),m(``)]})]},`${e}-${s}`)})}function il({open:e,progress:t,message:n=`Abrindo o UBI Cargas`,variant:r=`estrada`,contained:i}){let[a,o]=h.useState(e);return e&&!a&&o(!0),h.useEffect(()=>{if(e||!a)return;let t=setTimeout(()=>o(!1),350);return()=>clearTimeout(t)},[e,a]),a?E.jsxs(`div`,{className:D(`uc-splash`,!e&&`is-leaving`,i&&`uc-splash--contained`),role:`status`,children:[E.jsx(rl,{variant:r,tone:`dark`,height:120}),E.jsx(`div`,{className:D(`uc-splash-bar`,t===void 0&&`is-running`),children:E.jsx(`i`,{style:t===void 0?void 0:{width:`${Math.min(100,Math.max(0,t))}%`}})}),E.jsxs(`p`,{children:[n,t!==void 0&&E.jsxs(`span`,{className:`uc-num`,children:[` `,Math.round(t),`%`]})]})]}):null}function al({logo:e,name:t,description:n,href:r,stacked:i}){let a=_o(),o=E.jsxs(E.Fragment,{children:[e,E.jsxs(`span`,{children:[E.jsx(`b`,{children:t}),n&&E.jsx(`small`,{children:n})]})]}),s=D(`uc-sysbrand`,i&&`uc-sysbrand--stacked`);return r?E.jsx(a,{href:r,className:s,children:o}):E.jsx(`div`,{className:s,children:o})}function ol({label:e,items:t,perView:n=1,autoPlay:r}){let i=h.useRef(null),[a,o]=h.useState(0),[s,c]=h.useState(!1),[l,u]=h.useState(!1),d=Math.max(0,t.length-n),f=e=>{let t=e<0?d:e>d?0:e;o(t);let n=i.current,r=n?.children[t];n&&r&&n.scrollTo?.({left:r.offsetLeft-n.offsetLeft,behavior:`smooth`})},p=h.useRef(()=>{});return h.useEffect(()=>{p.current=()=>f(a+1)}),h.useEffect(()=>{if(!r||s||l)return;let e=setInterval(()=>p.current(),r);return()=>clearInterval(e)},[r,s,l]),E.jsxs(`section`,{className:`uc-carousel`,"aria-roledescription":`carrossel`,"aria-label":e,style:{"--per":n},onPointerEnter:()=>u(!0),onPointerLeave:()=>u(!1),onFocus:()=>u(!0),onBlur:()=>u(!1),children:[E.jsx(`ul`,{ref:i,tabIndex:0,"aria-label":`${e}, quadros`,onScroll:e=>{let t=e.currentTarget,n=t.children[0]?.offsetWidth;n&&o(Math.min(d,Math.round(t.scrollLeft/n)))},children:t.map((e,n)=>E.jsx(`li`,{"aria-label":`${n+1} de ${t.length}`,children:e.content},e.id))}),d>0&&E.jsxs(`div`,{className:`uc-carousel-nav`,children:[E.jsx(`div`,{"aria-hidden":!0,children:Array.from({length:d+1},(e,t)=>E.jsx(`i`,{className:t===a?`is-on`:void 0},t))}),r&&E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":s?`Continuar troca automática`:`Pausar troca automática`,onClick:()=>c(!s),children:s?E.jsx(ir,{"aria-hidden":!0}):E.jsx(Cn,{"aria-hidden":!0})}),E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Anterior`,onClick:()=>f(a-1),children:E.jsx(ye,{"aria-hidden":!0})}),E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Próximo`,onClick:()=>f(a+1),children:E.jsx(xe,{"aria-hidden":!0})})]})]})}function sl({items:e,label:t=`Comunicados`}){let n=_o(),[r,i]=h.useState(0),a=e[r]??e[0];if(!a)return null;let o=t=>i((r+t+e.length)%e.length);return E.jsxs(`section`,{className:`uc-notice`,"aria-label":t,children:[E.jsxs(`p`,{"aria-live":`polite`,children:[a.href?E.jsx(n,{href:a.href,children:a.text}):E.jsx(`b`,{children:a.text}),a.detail&&E.jsx(`small`,{children:a.detail})]}),e.length>1&&E.jsxs(`div`,{children:[E.jsxs(`span`,{className:`uc-num`,children:[r+1,` de `,e.length]}),E.jsx(`button`,{type:`button`,className:`uc-x`,"aria-label":`Aviso anterior`,onClick:()=>o(-1),children:E.jsx(ye,{"aria-hidden":!0})}),E.jsx(`button`,{type:`button`,className:`uc-x`,"aria-label":`Próximo aviso`,onClick:()=>o(1),children:E.jsx(xe,{"aria-hidden":!0})})]})]})}function cl({label:e,items:t,selected:n,onSelectedChange:r}){let[i,a]=h.useState(null),o=i===null?void 0:t[i],s=e=>a(n=>n===null?n:(n+e+t.length)%t.length);return E.jsxs(E.Fragment,{children:[E.jsx(`ul`,{className:`uc-gallery`,"aria-label":e,children:t.map((e,t)=>{let i=n?.includes(e.id);return E.jsxs(`li`,{"data-selected":i||void 0,children:[E.jsx(`button`,{type:`button`,"aria-label":`Ampliar ${e.title??e.alt}`,onClick:()=>a(t),children:E.jsx(`img`,{src:e.src,alt:``,loading:`lazy`})}),n&&E.jsx(`input`,{type:`checkbox`,"aria-label":`Selecionar ${e.title??e.alt}`,checked:i,onChange:t=>r?.(t.target.checked?[...n,e.id]:n.filter(t=>t!==e.id))}),e.title&&E.jsxs(`p`,{children:[E.jsx(`b`,{children:e.title}),e.detail&&E.jsx(`small`,{children:e.detail})]})]},e.id)})}),E.jsx(fs,{open:!!o,onClose:()=>a(null),size:`lg`,title:o?.title??o?.alt,description:o?`Foto ${(i??0)+1} de ${t.length}`:void 0,footer:t.length>1&&E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,iconLeft:E.jsx(ye,{"aria-hidden":!0}),onClick:()=>s(-1),children:`Anterior`}),E.jsx(O,{variant:`outline`,iconRight:E.jsx(xe,{"aria-hidden":!0}),onClick:()=>s(1),children:`Próxima`})]}),children:o&&E.jsx(`img`,{className:`uc-photo`,src:o.src,alt:o.alt})})]})}function ll(e){let t=t=>t.exec(e)?.[1],n=t(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);if(n)return{kind:`embed`,src:`https://www.youtube-nocookie.com/embed/${n}?autoplay=1&rel=0`};let r=t(/vimeo\.com\/(?:video\/)?(\d+)/);if(r)return{kind:`embed`,src:`https://player.vimeo.com/video/${r}?autoplay=1&dnt=1`};let i=t(/drive\.google\.com\/file\/d\/([\w-]+)/);return i?{kind:`embed`,src:`https://drive.google.com/file/d/${i}/preview`}:{kind:`file`,src:e}}function ul({src:e,title:t,poster:n,captions:r,duration:i}){let[a,o]=h.useState(!1),s=ll(e);return E.jsx(`div`,{className:`uc-video`,children:a?s.kind===`embed`?E.jsx(`iframe`,{src:s.src,title:t,allow:`autoplay; encrypted-media; picture-in-picture; fullscreen`,allowFullScreen:!0,referrerPolicy:`strict-origin-when-cross-origin`}):E.jsx(`video`,{src:s.src,controls:!0,autoPlay:!0,"aria-label":t,children:r&&E.jsx(`track`,{kind:`captions`,src:r,srcLang:`pt-BR`,label:`Português`,default:!0})}):E.jsxs(`button`,{type:`button`,onClick:()=>o(!0),"aria-label":`Assistir: ${t}`,children:[n&&E.jsx(`img`,{src:n,alt:``}),E.jsx(`span`,{"aria-hidden":!0,children:E.jsx(ir,{})}),E.jsxs(`b`,{"aria-hidden":!0,children:[t,i&&E.jsx(`small`,{className:`uc-num`,children:i})]})]})})}function dl({label:e,items:t}){let[n,r]=h.useState(null),i=t.find(e=>e.id===n);return E.jsxs(E.Fragment,{children:[E.jsx(`ul`,{className:`uc-gallery uc-gallery--video`,"aria-label":e,children:t.map(e=>E.jsxs(`li`,{children:[E.jsxs(`button`,{type:`button`,"aria-label":`Assistir: ${e.title}`,onClick:()=>r(e.id),children:[e.poster&&E.jsx(`img`,{src:e.poster,alt:``,loading:`lazy`}),E.jsx(`span`,{"aria-hidden":!0,children:E.jsx(ir,{})}),e.duration&&E.jsx(`em`,{className:`uc-num`,children:e.duration})]}),E.jsxs(`p`,{children:[E.jsx(`b`,{children:e.title}),e.detail&&E.jsx(`small`,{children:e.detail})]})]},e.id))}),E.jsx(fs,{open:!!i,onClose:()=>r(null),size:`lg`,title:i?.title,description:i?.detail,children:i&&E.jsx(ul,{src:i.src,title:i.title,poster:i.poster},i.id)})]})}function fl({items:e,headingLevel:t=3}){let n=_o(),r=`h${t}`;return E.jsx(`ul`,{className:`uc-news`,children:e.map(e=>E.jsxs(`li`,{children:[e.image&&E.jsx(`img`,{src:e.image,alt:``,loading:`lazy`}),E.jsxs(`div`,{children:[E.jsxs(`small`,{children:[E.jsx(`time`,{dateTime:e.date,children:xa(e.date)}),e.source&&`, ${e.source}`]}),E.jsx(r,{children:E.jsx(n,{href:e.href,children:e.title})}),e.summary&&E.jsx(`p`,{children:e.summary})]})]},e.id))})}function pl({title:e,description:t,href:n,icon:r,meta:i,featured:a,headingLevel:o=3}){let s=_o(),c=h.useId(),l=`h${o}`;return E.jsxs(`article`,{className:D(`uc-category`,a&&`uc-category--featured`),"aria-labelledby":c,children:[r&&E.jsx(`span`,{"aria-hidden":!0,children:r}),E.jsx(l,{id:c,children:E.jsx(s,{href:n,children:e})}),E.jsx(`p`,{children:t}),E.jsxs(`footer`,{children:[i&&E.jsx(`small`,{children:i}),E.jsx(ne,{"aria-hidden":!0})]})]})}var ml=[`dom`,`seg`,`ter`,`qua`,`qui`,`sex`,`sáb`],hl=[`domingo`,`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`],gl=(e,t)=>{let n=ba(e);return no(new Date(n.getFullYear(),n.getMonth(),n.getDate()+t))},_l=(e,t)=>{let n=ba(e),r=new Date(n.getFullYear(),n.getMonth()+t+1,0).getDate();return no(new Date(n.getFullYear(),n.getMonth()+t,Math.min(n.getDate(),r)))},vl=e=>ba(e).toLocaleDateString(`pt-BR`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}),yl=e=>{let t=ba(e).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`});return t.charAt(0).toUpperCase()+t.slice(1)},bl=()=>()=>{},xl=()=>h.useSyncExternalStore(bl,()=>no(new Date),()=>``);function Sl(e){let t=ba(e),n=new Date(t.getFullYear(),t.getMonth(),1),r=no(new Date(t.getFullYear(),t.getMonth(),1-n.getDay())),i=new Date(t.getFullYear(),t.getMonth()+1,0).getDate()+n.getDay();return Array.from({length:Math.ceil(i/7)},(e,t)=>Array.from({length:7},(e,n)=>gl(r,t*7+n)))}function Cl({value:e,from:t,to:n,min:r,max:i,today:a,onPick:o,autoFocus:s}){let[c,l]=h.useState(e||t||a),u=h.useRef(null),d=h.useRef(!!s);h.useEffect(()=>{d.current&&u.current?.querySelector(`[tabindex="0"]`)?.focus()},[c]);let f=c.slice(0,7),p=e=>r!==void 0&&e<r||i!==void 0&&e>i,m=e=>{d.current=!1,l(_l(c,e))};return E.jsxs(`div`,{className:`uc-cal`,children:[E.jsxs(`div`,{children:[E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Mês anterior`,onClick:()=>m(-1),children:E.jsx(ye,{"aria-hidden":!0})}),E.jsx(`b`,{"aria-live":`polite`,children:yl(c)}),E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Próximo mês`,onClick:()=>m(1),children:E.jsx(xe,{"aria-hidden":!0})})]}),E.jsxs(`table`,{ref:u,role:`grid`,"aria-label":yl(c),onKeyDown:e=>{let t={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],n=ba(c).getDay(),r=t?gl(c,t):e.key===`PageUp`?_l(c,-1):e.key===`PageDown`?_l(c,1):e.key===`Home`?gl(c,-n):e.key===`End`?gl(c,6-n):null;r&&(e.preventDefault(),d.current=!0,l(r))},children:[E.jsx(`thead`,{children:E.jsx(`tr`,{children:ml.map((e,t)=>E.jsx(`th`,{scope:`col`,abbr:hl[t],children:e},e))})}),E.jsx(`tbody`,{children:Sl(c).map(r=>E.jsx(`tr`,{children:r.map(r=>{let i=r===e||r===t||r===n;return E.jsx(`td`,{role:`gridcell`,"aria-selected":i||void 0,"data-between":t&&n&&r>t&&r<n||void 0,children:E.jsx(`button`,{type:`button`,tabIndex:r===c?0:-1,disabled:p(r),"aria-label":vl(r),"aria-current":r===a?`date`:void 0,className:D(i&&`is-on`,r.slice(0,7)!==f&&`is-out`),onClick:()=>o(r),children:Number(r.slice(8))})},r)})},r[0]))})]})]})}var wl=e=>{let t=e.replace(/\D/g,``).slice(0,8);return[t.slice(0,2),t.slice(2,4),t.slice(4)].filter(Boolean).join(`/`)};function Tl({label:e,value:t,defaultValue:n=``,onChange:r,min:i,max:a,hint:o,error:s,required:c,disabled:l}){let[u,d]=yo(t,n,r),[f,p]=h.useState(null),[m,g]=h.useState(!1),_=h.useRef(null);vo(_,m,()=>g(!1));let v=f?.length===10?ro(f)?i&&ro(f)<i?`A partir de ${xa(i)}`:a&&ro(f)>a?`Até ${xa(a)}`:void 0:`Essa data não existe`:void 0;return E.jsxs(`div`,{ref:_,className:`uc-date`,children:[E.jsx(k,{label:e,required:c,disabled:l,hint:o,error:s??v,inputMode:`numeric`,placeholder:`dd/mm/aaaa`,autoComplete:`off`,value:f??(u?xa(u):``),onChange:e=>{let t=wl(e.target.value);p(t);let n=ro(t);t?n&&!(i&&n<i)&&!(a&&n>a)&&d(n):d(``)},onBlur:()=>{v||p(null)},suffix:E.jsx(`button`,{type:`button`,className:`uc-x`,disabled:l,"aria-label":`Abrir calendário`,"aria-expanded":m,onClick:()=>g(!m),children:E.jsx(pe,{"aria-hidden":!0})})}),m&&E.jsx(`div`,{className:`uc-pop uc-date-pop`,role:`dialog`,"aria-label":`Escolher ${e.toLowerCase()}`,children:E.jsx(Cl,{autoFocus:!0,value:u,min:i,max:a,today:no(new Date),onPick:e=>{p(null),d(e),g(!1),_.current?.querySelector(`input`)?.focus()}})})]})}function El({label:e,value:t,defaultValue:n={from:``,to:``},onChange:r,min:i,max:a,today:o=no(new Date)}){let s=h.useId(),[c,l]=yo(t,n,r),[u,d]=h.useState(null),[f,p]=h.useState(!1),m=h.useRef(null),g=()=>{p(!1),d(null)};vo(m,f,g);let _=e=>{l(e),g(),m.current?.querySelector(`button`)?.focus()},v=[[`Hoje`,{from:o,to:o}],[`Últimos 7 dias`,{from:gl(o,-6),to:o}],[`Últimos 30 dias`,{from:gl(o,-29),to:o}],[`Este mês`,{from:`${o.slice(0,8)}01`,to:gl(_l(`${o.slice(0,8)}01`,1),-1)}]];return E.jsxs(`div`,{ref:m,className:`uc-date uc-field`,children:[E.jsx(`span`,{className:`uc-label`,id:`${s}l`,children:e}),E.jsxs(`button`,{type:`button`,className:`uc-control uc-date-range`,"aria-haspopup":`dialog`,"aria-expanded":f,"aria-labelledby":`${s}l ${s}v`,onClick:()=>f?g():p(!0),children:[E.jsx(`span`,{id:`${s}v`,className:`uc-num`,children:c.from?`${xa(c.from)} a ${xa(c.to)}`:`Escolher período`}),E.jsx(pe,{"aria-hidden":!0})]}),f&&E.jsxs(`div`,{className:`uc-pop uc-date-pop`,role:`dialog`,"aria-label":e,children:[E.jsx(`div`,{className:`uc-chips`,children:v.map(([e,t])=>E.jsx(`button`,{type:`button`,className:`uc-chip`,onClick:()=>_(t),children:e},e))}),E.jsx(`p`,{role:`status`,children:u?`Início em ${xa(u)}. Escolha o fim.`:`Escolha o início.`}),E.jsx(Cl,{autoFocus:!0,from:u??c.from,to:u?void 0:c.to,min:i,max:a,today:o,onPick:e=>{u?_(e<u?{from:e,to:u}:{from:u,to:e}):d(e)}})]})]})}function eu({label:e,events:t,defaultDate:n,defaultView:r=`month`,onEventClick:i}){let a=xl(),[o,s]=h.useState(n??``),c=o||a||`2000-01-01`,[l,u]=h.useState(r),d=e=>t.filter(t=>t.date===e).sort((e,t)=>(e.time??``).localeCompare(t.time??``)),f=l===`month`?Sl(c):[Array.from({length:7},(e,t)=>gl(c,t-ba(c).getDay()))],p=e=>s(l===`month`?_l(c,e):gl(c,e*7)),m=d(c);return E.jsxs(`section`,{className:`uc-events`,"aria-label":e,children:[E.jsxs(`header`,{children:[E.jsx(`b`,{"aria-live":`polite`,children:yl(c)}),E.jsxs(`div`,{children:[E.jsx(O,{variant:`outline`,size:`sm`,onClick:()=>s(a),children:`Hoje`}),E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Anterior`,onClick:()=>p(-1),children:E.jsx(ye,{"aria-hidden":!0})}),E.jsx(O,{variant:`outline`,size:`sm`,iconOnly:!0,"aria-label":`Próximo`,onClick:()=>p(1),children:E.jsx(xe,{"aria-hidden":!0})})]}),E.jsx(rs,{single:!0,label:`Visão`,value:[l],onChange:e=>u(e[0]??`month`),options:[{value:`month`,label:`Mês`},{value:`week`,label:`Semana`}]})]}),E.jsxs(`table`,{className:l===`week`?`is-week`:void 0,children:[E.jsx(`thead`,{children:E.jsx(`tr`,{children:ml.map((e,t)=>E.jsx(`th`,{scope:`col`,abbr:hl[t],children:e},e))})}),E.jsx(`tbody`,{children:f.map(e=>E.jsx(`tr`,{children:e.map(e=>{let t=d(e);return E.jsxs(`td`,{className:D(e===c&&`is-on`,l===`month`&&e.slice(0,7)!==c.slice(0,7)&&`is-out`),children:[E.jsx(`button`,{type:`button`,"aria-pressed":e===c,"aria-current":e===a?`date`:void 0,"aria-label":`${vl(e)}, ${t.length?`${t.length} ${t.length===1?`evento`:`eventos`}`:`sem eventos`}`,onClick:()=>s(e),children:Number(e.slice(8))}),t.length>0&&E.jsxs(`ul`,{"aria-hidden":!0,children:[t.slice(0,l===`month`?2:6).map(e=>E.jsxs(`li`,{className:`uc-tone--${e.tone??`brand`}`,children:[e.time&&E.jsxs(`span`,{className:`uc-num`,children:[e.time,` `]}),e.title]},e.id)),l===`month`&&t.length>2&&E.jsxs(`li`,{className:`is-more`,children:[`mais `,t.length-2]})]})]},e)})},e[0]))})]}),E.jsxs(`div`,{className:`uc-events-day`,children:[E.jsx(`p`,{children:E.jsx(`b`,{children:vl(c)})}),m.length?E.jsx(`ul`,{children:m.map(e=>E.jsxs(`li`,{className:`uc-tone--${e.tone??`brand`}`,children:[E.jsx(`span`,{className:`uc-num`,children:e.time??`Dia todo`}),E.jsxs(`div`,{children:[i?E.jsx(`button`,{type:`button`,onClick:()=>i(e),children:e.title}):E.jsx(`b`,{children:e.title}),e.detail&&E.jsx(`small`,{children:e.detail})]})]},e.id))}):E.jsx(`small`,{children:`Nada marcado neste dia.`})]})]})}function tu({items:e,label:t}){let n=[...e].sort((e,t)=>e.date.localeCompare(t.date)),r=[...new Set(n.map(e=>e.date.slice(0,7)))];return E.jsx(`div`,{className:`uc-daylist`,role:`group`,"aria-label":t,children:r.map(e=>{let t=n.filter(t=>t.date.startsWith(e));return E.jsxs(`section`,{children:[E.jsx(`p`,{children:yl(`${e}-01`)}),E.jsx(`ul`,{children:[...new Set(t.map(e=>e.date))].map(e=>E.jsxs(`li`,{children:[E.jsxs(`time`,{dateTime:e,children:[E.jsx(`b`,{children:e.slice(8)}),ml[ba(e).getDay()]]}),E.jsx(`ul`,{children:t.filter(t=>t.date===e).map(e=>E.jsxs(`li`,{children:[E.jsxs(`div`,{children:[E.jsx(`b`,{children:e.title}),e.detail&&E.jsx(`small`,{children:e.detail})]}),e.aside]},e.id))})]},e))})]},e)})})}var nu=`0 0 450 455`,ru=[{uf:`AC`,nome:`Acre`,x:38.1,y:171.7,d:`M78 175L76 174L74 174L69 172L66 170L61 168L58 165L55 162L52 160L48 157L45 154L40 153L33 153L30 152L23 151L21 151L16 151L13 149L3 146L2 145L3 148L1 149L0 148L1 150L0 151L2 153L3 153L3 154L3 155L4 157L5 160L8 161L7 163L10 165L11 166L11 167L12 168L10 171L9 172L15 172L17 173L19 173L20 175L20 176L21 177L21 179L30 179L32 179L33 177L34 177L36 175L39 172L40 172L39 174L40 176L39 177L39 180L39 184L39 187L39 191L40 190L41 191L42 191L44 191L46 190L49 190L52 190L54 190L58 191L60 191L60 192L62 192L64 191L66 190L68 187L70 187L72 187L73 185L76 183L78 183L80 182L81 180L84 178L82 177L78 175Z`},{uf:`AL`,nome:`Alagoas`,x:425.5,y:172.7,d:`M410 169L409 169L409 170L408 171L408 172L410 173L412 174L414 175L416 176L418 177L419 178L420 178L422 179L422 180L423 181L424 181L425 182L426 182L427 183L427 184L428 184L429 185L430 183L430 182L433 180L434 178L434 177L435 177L436 176L436 175L438 173L439 173L439 172L440 171L441 170L441 169L442 168L443 166L442 166L441 166L440 166L438 165L438 166L437 166L436 166L435 166L434 166L433 166L432 167L432 168L431 168L430 169L429 170L427 170L426 171L425 171L424 171L423 171L423 172L422 172L421 171L420 171L420 170L419 170L419 169L417 168L416 167L415 167L414 167L413 166L412 167L411 169L410 169Z`},{uf:`AP`,nome:`Amapá`,x:247.1,y:44.9,d:`M266 38L265 34L264 34L263 31L263 30L262 25L261 23L261 21L261 18L260 17L260 15L259 13L257 11L255 10L254 12L255 14L255 16L253 17L253 18L251 20L251 21L248 25L247 26L247 27L245 30L245 33L243 35L241 36L240 37L238 37L236 37L237 36L236 35L234 37L231 36L231 35L229 37L226 37L223 37L221 36L220 35L220 34L218 34L219 37L219 39L219 40L220 42L221 42L222 42L224 42L227 44L227 45L229 46L233 47L233 49L234 48L234 50L235 52L238 55L238 56L237 58L238 61L240 62L240 64L243 66L243 69L244 70L245 69L245 71L245 73L246 72L246 75L247 76L249 76L250 77L251 76L252 76L253 76L254 75L254 72L255 70L257 68L258 66L260 64L261 64L262 62L265 61L266 60L267 60L269 56L271 55L274 53L274 52L275 51L275 48L275 45L275 43L272 42L269 42L266 38ZM268 38L268 39L268 41L270 40L269 39L268 38Z`},{uf:`AM`,nome:`Amazonas`,x:108.8,y:100.7,d:`M181 148L180 146L179 144L177 143L177 142L178 140L179 138L184 128L190 115L194 105L195 104L196 102L196 100L201 91L200 91L201 89L203 88L204 86L203 87L200 88L199 88L197 89L197 88L197 86L195 86L193 85L193 84L191 83L190 83L187 81L186 81L186 80L183 79L182 78L183 76L182 76L181 77L179 76L178 75L177 73L175 71L174 70L174 68L172 67L173 64L172 63L172 60L168 60L166 60L159 60L157 64L155 69L156 71L154 72L153 73L152 73L151 73L150 71L149 69L146 69L143 70L142 72L142 74L142 75L141 78L141 79L142 79L143 81L141 80L139 79L138 79L137 76L135 75L134 74L132 72L131 72L131 71L133 71L134 70L133 69L135 67L134 66L134 65L133 64L133 63L132 62L132 60L132 58L131 58L131 55L132 54L132 52L131 50L130 46L128 45L128 44L128 43L129 40L127 39L125 39L124 38L122 38L121 37L121 38L119 38L116 40L114 40L113 40L113 43L110 46L109 47L109 45L108 46L107 47L105 48L103 48L102 50L101 50L101 52L99 52L98 55L96 55L96 54L97 53L96 51L94 51L92 52L92 53L89 54L88 54L81 48L79 49L79 46L79 43L78 41L77 41L75 37L74 38L73 39L71 39L69 42L67 41L67 40L66 40L65 42L67 43L53 43L51 42L50 43L47 43L47 50L49 50L53 50L54 51L55 53L55 54L56 55L53 56L52 54L50 55L49 55L48 56L45 56L45 62L45 65L46 67L47 67L50 69L51 70L50 72L51 74L52 74L52 76L52 79L50 91L47 106L46 112L45 114L44 113L43 113L42 112L42 111L40 111L39 112L37 111L36 112L35 114L31 114L28 114L27 115L25 115L24 115L23 116L20 118L19 119L18 120L16 121L13 123L13 124L12 127L12 129L10 131L9 134L10 137L9 139L7 139L4 141L3 144L2 145L3 146L13 149L16 151L21 151L23 151L30 152L33 153L40 153L45 154L48 157L52 160L55 162L58 165L61 168L66 170L69 172L74 174L76 174L78 175L82 177L84 175L85 175L87 173L87 172L89 172L92 172L93 174L94 174L95 173L96 172L98 173L98 171L100 171L101 173L102 172L104 170L103 169L105 167L107 168L107 167L110 167L112 167L112 164L114 164L115 162L114 161L115 160L115 159L116 160L117 158L118 156L127 156L129 157L129 158L130 159L131 160L133 160L133 162L133 163L134 163L135 163L135 165L136 165L137 166L138 166L139 164L140 164L142 165L155 165L170 165L177 165L179 164L177 164L178 163L178 162L179 160L179 157L178 154L179 153L180 151L180 150L181 148Z`},{uf:`BA`,nome:`Bahia`,x:367.2,y:209.3,d:`M395 162L394 163L392 163L391 165L389 165L389 167L388 168L386 169L385 168L384 168L384 172L383 172L380 173L379 173L380 170L378 168L378 167L377 166L375 165L375 164L373 164L372 164L372 165L370 167L368 168L366 170L366 171L364 170L362 171L361 171L359 173L358 173L357 174L356 175L354 173L354 172L353 172L351 172L350 172L348 171L347 171L346 172L344 173L344 174L344 176L346 177L345 178L346 180L345 180L344 183L343 184L342 184L341 186L340 187L338 185L336 187L335 186L334 187L334 188L332 189L331 190L330 189L328 189L326 187L325 185L326 184L325 183L324 182L324 180L322 181L323 182L322 183L321 184L318 186L317 188L316 189L316 190L315 190L313 194L313 195L314 197L315 197L318 198L315 198L316 199L315 199L315 200L315 201L316 202L315 203L315 206L316 207L316 208L317 208L316 209L316 211L315 213L318 213L316 215L315 217L316 218L318 217L316 219L317 219L316 221L317 221L317 222L316 225L317 226L317 227L319 228L320 230L319 231L319 233L319 236L320 237L318 240L320 239L322 239L324 237L327 235L328 234L330 234L330 233L332 233L333 231L334 231L336 230L337 229L339 229L341 229L342 229L344 230L343 232L343 233L345 234L347 235L348 235L350 233L351 233L354 234L355 234L358 237L359 237L362 239L363 238L364 239L365 239L367 238L368 239L371 242L372 243L372 245L372 246L375 246L378 245L379 246L380 245L380 246L382 246L383 247L385 247L386 248L388 249L389 249L389 250L389 252L387 253L386 254L386 256L384 256L384 257L384 259L383 259L382 259L381 262L381 264L381 265L382 266L383 268L384 268L385 269L385 271L385 272L389 274L391 276L392 275L393 272L396 270L397 268L397 266L397 262L398 259L397 258L398 257L398 254L399 253L399 252L400 250L401 247L400 246L400 245L399 242L399 238L399 235L398 234L399 232L399 230L399 228L400 224L399 224L399 222L400 221L400 220L400 219L400 218L400 216L401 216L403 214L404 214L405 214L407 213L410 209L412 207L413 205L414 203L416 199L418 196L415 197L414 197L413 197L412 196L411 195L410 195L411 193L410 193L409 191L408 190L408 188L408 187L409 187L410 187L411 188L413 187L413 186L413 185L412 184L413 183L413 182L413 181L413 180L413 179L412 178L410 178L410 174L410 173L408 172L408 171L407 169L407 167L406 168L405 167L405 166L404 165L403 167L402 166L401 165L400 165L398 164L396 164L396 163L395 162Z`},{uf:`CE`,nome:`Ceará`,x:392.8,y:126.4,d:`M383 95L382 95L381 96L379 96L375 97L373 96L373 97L373 98L373 100L371 102L373 102L373 103L372 104L372 106L373 106L373 108L374 109L374 110L375 111L375 113L375 114L374 115L373 116L374 117L374 119L373 119L375 121L375 122L377 123L377 126L377 127L377 128L377 130L378 132L377 133L378 134L378 135L379 137L379 138L379 140L380 140L382 141L383 142L383 143L382 145L382 147L382 148L383 148L384 148L385 148L386 149L389 148L391 148L392 149L393 150L394 150L394 151L395 151L396 152L397 153L398 153L398 154L399 154L400 153L402 151L403 151L404 148L404 147L403 147L403 146L403 145L402 144L402 143L403 142L403 141L403 140L403 139L404 137L404 136L404 135L405 134L406 133L407 133L408 133L409 132L410 130L409 129L410 128L412 127L413 125L413 124L413 123L414 122L415 120L416 120L417 120L418 119L419 119L418 117L416 117L415 116L413 114L412 114L409 110L408 109L406 107L405 106L404 106L403 106L401 104L400 103L398 102L397 101L396 100L395 100L393 99L391 98L388 96L385 95L383 95Z`},{uf:`DF`,nome:`Distrito Federal`,x:298.1,y:246.7,d:`M296 249L297 249L300 249L304 249L303 247L304 246L304 244L302 243L296 243L294 243L294 245L294 246L293 247L293 249L295 249L296 249Z`},{uf:`ES`,nome:`Espírito Santo`,x:376.4,y:291.2,d:`M373 295L372 298L371 298L369 298L368 298L367 298L367 299L366 300L367 300L367 301L367 303L366 304L367 304L367 305L368 305L368 306L368 308L369 309L370 309L371 309L373 310L375 310L377 310L377 309L378 307L379 305L380 305L381 304L383 302L384 299L385 298L385 296L386 295L387 293L389 292L390 291L391 287L391 285L390 280L391 278L391 276L389 274L385 272L383 271L382 271L380 272L378 272L377 272L379 273L376 274L374 276L375 277L374 277L376 277L376 278L376 279L377 280L377 282L376 282L375 281L374 281L373 282L375 282L375 283L376 284L377 285L377 286L377 287L377 289L377 290L374 292L374 293L374 294L373 295Z`},{uf:`GO`,nome:`Goiás`,x:283.1,y:247.7,d:`M294 245L294 243L296 243L302 243L304 244L304 246L303 247L304 249L306 248L308 248L310 247L309 244L308 244L309 242L310 242L309 241L309 240L309 238L309 237L312 238L313 238L313 235L313 234L316 235L316 236L317 237L319 236L319 233L319 231L320 230L319 228L317 227L317 226L316 225L317 222L317 221L316 221L317 219L316 219L318 217L316 218L315 217L316 215L318 213L315 214L314 212L314 213L314 214L312 214L311 214L309 215L303 217L301 215L300 216L301 218L300 219L299 218L297 218L296 217L294 217L295 216L291 217L291 216L290 218L290 215L289 214L286 212L285 213L284 212L282 213L281 216L281 217L275 214L271 213L270 212L271 209L271 208L272 207L270 208L269 210L268 212L267 214L267 218L266 219L265 220L264 222L264 227L263 227L262 230L263 232L261 236L259 238L259 237L258 237L256 238L255 239L254 243L253 244L253 245L252 247L251 247L251 248L248 248L247 250L245 250L245 251L243 252L244 255L242 256L243 256L241 258L240 258L240 259L239 259L239 261L238 262L237 264L237 266L237 267L237 269L238 269L239 272L238 273L238 276L241 276L242 276L241 277L240 278L240 279L241 280L242 280L245 280L246 281L247 282L249 282L250 283L251 283L252 284L254 285L256 285L257 286L261 287L263 289L264 289L264 287L265 286L266 285L267 285L268 283L270 281L271 280L273 280L273 279L276 280L276 279L277 279L279 278L281 279L282 279L282 278L283 277L284 277L285 276L286 276L287 276L289 276L293 276L294 276L296 277L297 278L298 277L299 277L300 276L301 276L301 275L303 274L305 273L304 270L305 268L304 267L302 267L302 266L302 265L302 264L302 265L304 262L306 261L306 260L305 259L305 257L304 256L303 256L303 254L304 251L304 249L300 249L297 249L296 249L295 249L293 249L293 247L294 246L294 245Z`},{uf:`MA`,nome:`Maranhão`,x:327.5,y:118.5,d:`M296 118L296 119L294 120L291 122L288 125L289 125L290 124L291 123L292 123L294 124L296 124L297 124L298 124L298 125L300 126L301 126L302 128L303 131L303 133L303 135L303 137L303 138L302 139L302 141L302 142L302 144L300 146L299 146L300 147L300 148L302 147L302 148L301 149L302 149L303 151L305 154L306 154L308 156L310 155L312 155L313 156L314 157L313 160L311 160L310 160L310 162L309 163L309 166L307 167L307 168L308 168L309 169L310 170L310 171L311 172L312 172L313 174L312 174L312 176L313 177L314 178L314 180L315 181L317 181L319 181L319 182L320 182L321 178L321 175L321 174L322 173L320 171L320 168L319 167L320 165L321 164L323 160L323 159L324 158L325 155L324 154L325 152L327 151L330 150L331 150L333 148L334 149L336 147L338 146L339 145L339 144L341 142L343 142L345 141L346 141L348 142L349 142L351 141L353 141L354 140L355 138L355 136L354 134L353 134L352 132L353 131L352 128L353 127L354 126L355 125L356 123L355 120L354 117L355 115L354 114L354 113L354 112L354 111L355 110L356 109L357 108L357 107L357 106L358 105L358 104L359 103L360 103L362 103L363 103L363 102L363 101L365 100L366 98L367 97L367 95L364 95L364 94L362 94L362 95L359 94L357 93L353 91L351 90L350 90L349 90L348 91L348 92L347 91L347 92L345 92L345 91L346 91L347 89L345 89L345 91L344 91L344 92L343 93L341 95L340 95L339 95L340 94L341 93L342 93L341 91L342 91L340 91L339 92L337 95L337 97L336 98L335 98L334 98L335 96L335 95L336 93L338 90L337 88L335 89L334 89L336 86L335 86L337 86L336 85L336 84L335 83L333 84L334 83L333 83L335 82L334 81L332 82L332 81L332 79L331 81L331 80L328 80L328 81L327 81L327 78L325 80L325 78L324 78L323 78L322 77L321 77L321 75L320 77L319 75L318 77L317 78L318 78L317 80L317 82L317 83L316 83L316 84L317 84L317 85L316 87L316 88L314 89L314 91L314 92L313 93L312 93L312 95L312 96L311 96L311 99L310 100L310 101L308 102L308 103L307 104L307 105L307 108L304 111L304 112L303 113L301 116L300 116L298 116L296 118ZM337 94L335 96L335 97L336 98L337 97L337 94ZM331 78L330 78L331 79L332 78L331 78Z`},{uf:`MT`,nome:`Mato Grosso`,x:208.5,y:218.6,d:`M202 172L198 172L197 172L196 170L194 170L193 170L193 169L191 167L189 166L189 165L187 165L187 162L186 161L186 158L184 155L184 152L182 149L181 148L180 150L180 151L179 153L178 154L179 157L179 160L178 162L178 163L177 164L179 164L177 165L170 165L155 165L142 165L143 167L142 169L142 170L141 170L141 171L142 173L143 175L142 176L142 177L142 179L142 180L142 183L143 184L143 188L142 191L143 191L148 191L154 191L155 192L160 192L160 193L161 195L160 196L158 197L158 201L160 201L160 203L161 204L161 205L162 206L160 209L159 210L158 213L158 214L157 215L156 217L155 218L155 219L152 221L152 222L154 223L154 225L155 226L154 227L154 229L156 233L157 238L153 238L157 243L158 252L166 252L173 252L177 253L179 252L178 255L177 256L177 260L178 261L178 263L180 265L182 266L184 266L185 267L186 268L186 269L187 270L189 271L189 270L192 270L194 268L194 267L195 267L197 264L200 264L202 263L205 262L205 263L210 265L211 266L213 267L215 268L218 268L219 267L222 266L225 268L226 268L227 268L228 266L230 264L232 263L231 268L230 269L229 271L231 272L232 272L234 273L235 272L237 272L239 272L238 269L237 269L237 267L237 266L237 264L238 262L239 261L239 259L240 259L240 258L241 258L243 256L242 256L244 255L243 252L245 251L245 250L247 250L248 248L251 248L251 247L252 247L253 245L253 244L254 243L255 239L256 238L258 237L257 237L258 237L259 237L259 238L261 236L263 232L262 230L263 227L264 227L264 222L265 220L266 219L267 218L267 214L268 212L267 212L266 210L266 208L266 205L266 202L266 201L265 199L266 197L265 197L266 194L267 191L266 190L267 188L267 187L267 186L268 184L269 183L269 181L270 179L271 177L264 177L259 176L248 176L244 175L238 175L233 175L227 174L221 174L217 173L207 172L203 172L202 172Z`},{uf:`MS`,nome:`Mato Grosso do Sul`,x:219.3,y:298.3,d:`M235 272L234 273L232 272L231 272L229 271L230 269L231 268L232 263L230 264L228 266L227 268L226 268L225 268L222 266L219 267L218 268L215 268L213 267L211 266L210 265L205 263L205 262L202 263L200 264L197 264L195 267L194 267L194 268L192 270L189 270L189 271L187 270L186 269L186 268L185 267L185 268L186 269L186 270L187 274L189 275L187 275L185 283L186 284L185 284L181 293L184 295L180 297L181 298L182 300L182 301L182 302L183 304L184 304L183 305L184 305L183 306L184 306L184 307L184 311L183 314L184 315L183 317L182 320L185 320L187 320L188 321L190 321L193 321L196 322L199 321L199 320L201 319L201 321L203 322L207 322L208 323L208 325L210 327L209 329L210 332L210 333L211 335L210 336L211 338L212 339L212 341L212 342L214 342L216 342L220 340L223 341L225 343L226 342L227 340L227 338L228 338L228 335L231 334L232 332L232 330L233 329L235 328L236 327L237 327L238 326L239 325L240 324L243 322L246 321L246 320L247 318L249 316L250 315L250 314L251 313L252 311L252 309L253 308L255 306L255 304L256 303L257 301L258 299L261 299L262 296L262 293L262 292L263 291L263 289L261 287L257 286L256 285L254 285L252 284L251 283L250 283L249 282L247 282L246 281L245 280L242 280L241 280L240 279L240 278L241 277L242 276L241 276L238 276L238 273L239 272L237 272L235 272Z`},{uf:`MG`,nome:`Minas Gerais`,x:328.8,y:283.4,d:`M300 276L299 277L298 277L297 278L296 277L294 276L293 276L289 276L287 276L286 276L285 276L284 277L283 277L282 278L282 279L281 279L279 278L277 279L276 279L276 280L273 279L273 280L271 280L270 281L268 283L267 285L266 285L265 286L264 287L264 289L263 289L263 291L262 292L262 293L262 296L263 295L264 295L266 294L267 294L267 293L268 293L270 294L272 294L273 294L275 295L276 294L278 294L280 295L282 295L282 297L282 298L283 299L284 298L284 297L285 297L285 300L286 300L287 300L286 299L287 297L288 297L289 297L290 297L291 297L294 297L294 296L296 297L297 296L298 297L298 296L298 295L299 295L301 296L302 295L304 297L305 298L305 299L304 300L305 301L306 302L307 303L306 304L305 305L306 306L306 307L306 309L307 310L308 311L308 312L309 312L310 311L312 311L312 312L313 313L313 314L313 315L312 315L312 316L311 317L312 319L311 320L312 320L312 321L311 321L311 322L312 323L312 324L313 324L314 325L314 326L315 326L314 327L315 328L315 329L317 329L319 329L320 328L321 329L322 328L321 327L323 326L322 326L323 325L323 326L324 326L325 325L326 326L328 326L329 325L329 324L331 324L332 324L333 323L334 323L336 322L337 322L338 322L339 322L340 321L342 320L345 319L346 320L347 319L348 319L349 319L350 319L351 319L352 319L352 320L353 319L354 318L357 317L358 317L360 316L362 315L361 314L362 313L362 312L362 311L362 310L363 309L363 308L364 307L363 307L365 306L366 305L366 304L367 303L367 301L367 300L366 300L367 299L367 298L368 298L369 298L371 298L372 298L373 295L374 294L374 293L374 292L377 290L377 289L377 287L377 286L377 285L376 284L375 283L375 282L373 282L374 281L375 281L376 282L377 282L377 280L376 279L376 278L376 277L374 277L375 277L374 276L376 274L379 273L377 272L378 272L380 272L382 271L383 271L385 272L385 271L385 269L384 268L383 268L382 266L381 265L381 264L381 262L382 259L383 259L384 259L384 257L384 256L386 256L386 254L387 253L389 252L389 250L389 249L388 249L386 248L385 247L383 247L382 246L380 246L380 245L379 246L378 245L375 246L372 246L372 245L372 243L371 242L368 239L367 238L365 239L364 239L363 238L362 239L359 237L358 237L355 234L354 234L351 233L350 233L348 235L347 235L345 234L343 233L343 232L344 230L342 229L341 229L339 229L337 229L336 230L334 231L333 231L332 233L330 233L330 234L328 234L327 235L324 237L322 239L320 239L318 240L320 237L319 236L317 237L316 236L316 235L313 234L313 235L313 238L312 238L309 237L309 238L309 240L309 241L310 242L309 242L308 244L309 244L310 247L308 248L306 248L304 249L304 251L303 254L303 256L304 256L305 257L305 259L306 260L306 261L304 262L302 265L302 264L302 265L302 266L302 267L304 267L305 268L304 270L305 273L303 274L301 275L301 276L300 276Z`},{uf:`PA`,nome:`Pará`,x:248.1,y:91.2,d:`M294 120L296 119L296 118L298 116L300 116L301 116L303 113L304 112L304 111L307 108L307 105L307 104L308 103L308 102L310 101L310 100L311 99L311 96L312 96L312 95L312 93L313 93L314 92L314 91L314 89L316 88L316 87L317 85L317 84L316 84L316 83L317 83L317 82L317 80L318 78L317 78L318 77L318 76L318 75L317 75L317 73L315 75L314 75L314 73L313 74L312 74L312 72L310 73L310 71L308 73L308 71L307 72L307 71L306 72L306 71L305 70L303 70L302 70L302 71L301 69L301 71L301 70L299 70L297 69L297 71L296 70L295 72L294 72L293 73L292 73L291 73L291 72L291 68L292 66L292 65L288 66L286 65L283 64L281 65L280 64L281 63L280 62L278 62L277 61L278 60L279 59L278 58L275 59L272 59L272 58L273 57L273 55L271 55L269 56L267 60L266 60L265 61L262 62L261 64L260 64L258 66L257 68L255 70L254 72L254 75L253 76L252 76L251 76L250 77L249 76L247 76L246 75L246 72L245 73L245 71L245 69L244 70L243 69L243 66L240 64L240 62L238 61L237 58L238 56L238 55L235 52L234 50L234 48L233 49L233 47L229 46L227 45L227 44L224 42L222 42L221 42L220 42L219 40L219 39L219 37L218 34L217 33L215 33L213 34L212 35L211 34L209 35L208 35L206 33L205 36L204 36L205 37L206 39L206 41L205 41L203 41L202 41L200 40L199 41L197 40L196 41L195 40L194 41L193 39L191 40L190 40L189 41L189 42L187 43L185 43L183 44L182 45L181 45L179 45L178 46L177 46L177 47L177 48L174 48L174 49L173 49L172 49L172 60L172 63L173 64L172 67L174 68L174 70L175 71L177 73L178 75L179 76L181 77L182 76L183 76L182 78L183 79L186 80L186 81L187 81L190 83L191 83L193 84L193 85L195 86L197 86L197 88L197 89L199 88L200 88L203 87L204 86L203 88L201 89L200 91L201 91L196 100L196 102L195 104L194 105L190 115L184 128L179 138L178 140L177 142L177 143L179 144L180 146L181 148L182 149L184 152L184 155L186 158L186 161L187 162L187 165L189 165L189 166L191 167L193 169L193 170L194 170L196 170L197 172L198 172L202 172L203 172L207 172L217 173L221 174L227 174L233 175L238 175L244 175L248 176L259 176L264 177L271 177L273 174L273 171L274 170L275 168L277 166L278 166L280 164L280 162L281 161L282 160L282 158L283 156L283 154L283 153L281 152L281 151L281 150L282 148L283 146L283 145L283 143L284 142L285 142L287 141L289 140L289 138L291 137L292 137L291 135L292 134L293 134L293 133L294 132L293 131L293 129L294 129L295 128L293 127L292 126L291 126L290 126L288 125L291 122L294 120Z`},{uf:`PB`,nome:`Paraíba`,x:423.1,y:145.2,d:`M415 150L416 149L417 148L418 148L419 147L420 148L421 149L422 149L422 150L421 150L420 152L420 153L418 155L420 156L420 157L420 158L422 159L423 159L424 158L425 158L426 157L427 155L428 155L429 154L430 154L431 153L432 153L433 154L434 153L435 153L436 153L437 152L438 152L439 152L439 150L440 150L440 149L441 149L443 149L445 150L446 150L446 151L447 149L447 147L446 145L446 144L446 143L445 141L445 140L445 138L443 138L443 139L442 139L441 139L440 139L440 138L438 138L437 138L436 138L435 138L434 138L432 137L431 138L430 137L430 136L429 136L427 137L427 138L428 139L428 140L427 140L427 141L427 142L427 143L426 143L425 143L425 142L424 141L423 141L422 142L422 141L421 141L420 142L419 142L419 141L418 141L416 141L417 139L417 138L417 137L418 136L419 135L420 134L420 133L419 133L417 134L416 134L415 135L414 135L413 135L412 136L411 137L410 138L409 139L408 138L407 138L406 138L405 137L405 136L404 137L403 139L403 140L403 141L403 142L402 143L402 144L403 145L403 146L403 147L404 147L404 148L403 151L402 151L404 153L405 153L406 152L407 153L408 154L409 153L409 154L410 153L411 153L412 152L413 152L413 151L415 150Z`},{uf:`PR`,nome:`Paraná`,x:257.5,y:348.5,d:`M284 350L283 350L281 350L281 348L282 347L282 346L281 344L281 343L279 342L279 341L278 340L279 339L278 338L278 336L278 334L277 332L276 331L275 331L274 330L273 329L272 330L271 330L270 330L270 329L268 329L267 329L266 329L265 330L264 329L263 328L262 328L260 327L259 326L258 326L257 326L256 327L255 326L254 326L252 326L250 325L249 325L249 326L247 326L246 326L245 326L244 325L242 326L240 325L239 326L238 326L237 327L236 327L235 328L233 329L232 330L232 332L231 334L228 335L228 338L227 338L227 340L226 342L225 343L224 344L225 346L225 347L224 349L224 350L224 351L223 354L223 355L223 356L221 359L221 360L223 361L225 360L226 360L228 360L230 362L230 364L230 365L231 366L232 367L232 368L234 368L235 368L237 369L238 369L239 369L240 369L242 369L243 369L243 370L244 370L245 370L246 370L249 371L250 371L253 372L256 372L258 373L259 372L260 372L259 370L259 369L260 369L261 368L262 368L263 368L266 367L266 366L267 365L269 366L271 366L274 365L275 366L277 367L278 368L279 367L280 367L281 367L282 365L285 365L286 365L289 365L290 365L290 363L291 362L292 360L293 359L294 359L295 357L294 353L293 354L292 353L290 354L290 353L290 350L287 350L286 350L284 350Z`},{uf:`PE`,nome:`Pernambuco`,x:412,y:158.9,d:`M372 164L373 164L375 164L375 165L377 166L378 167L378 168L380 170L379 173L380 173L383 172L384 172L384 168L385 168L386 169L388 168L389 167L389 165L391 165L392 163L394 163L395 162L396 163L396 164L398 164L400 165L401 165L402 166L403 167L404 165L405 166L405 167L406 168L407 167L407 169L408 171L409 170L409 169L410 169L411 169L412 167L413 166L414 167L415 167L416 167L417 168L419 169L419 170L420 170L420 171L421 171L422 172L423 172L423 171L424 171L425 171L426 171L427 170L429 170L430 169L431 168L432 168L432 167L433 166L434 166L435 166L436 166L437 166L438 166L438 165L440 166L441 166L442 166L443 166L443 165L444 164L444 163L445 160L445 158L446 158L446 156L447 155L446 154L446 152L446 151L446 150L445 150L443 149L441 149L440 149L440 150L439 150L439 152L438 152L437 152L436 153L435 153L434 153L433 154L432 153L431 153L430 154L429 154L428 155L427 155L426 157L425 158L424 158L423 159L422 159L420 158L420 157L420 156L418 155L420 153L420 152L421 150L422 150L422 149L421 149L420 148L419 147L418 148L417 148L416 149L415 150L413 151L413 152L412 152L411 153L410 153L409 154L409 153L408 154L407 153L406 152L405 153L404 153L402 151L400 153L399 154L398 154L398 153L397 153L396 152L395 151L394 151L394 150L393 150L392 149L391 148L389 148L386 149L385 148L384 148L383 148L382 148L381 149L380 149L379 150L381 152L380 153L381 154L381 155L381 156L381 157L379 159L378 160L377 161L376 160L374 162L374 163L372 164Z`},{uf:`PI`,nome:`Piauí`,x:355.4,y:144.7,d:`M379 159L381 157L381 156L381 155L381 154L380 153L381 152L379 150L380 149L381 149L382 148L382 147L382 145L383 143L383 142L382 141L380 140L379 140L379 138L379 137L378 135L378 134L377 133L378 132L377 130L377 128L377 127L377 126L377 123L375 122L375 121L373 119L374 119L374 117L373 116L374 115L375 114L375 113L375 111L374 110L374 109L373 108L373 106L372 106L372 104L373 103L373 102L371 102L373 100L373 98L373 97L371 97L369 96L367 95L367 97L366 98L365 100L363 101L363 102L363 103L362 103L360 103L359 103L358 104L358 105L357 106L357 107L357 108L356 109L355 110L354 111L354 112L354 113L354 114L355 115L354 117L355 120L356 123L355 125L354 126L353 127L352 128L353 131L352 132L353 134L354 134L355 136L355 138L354 140L353 141L351 141L349 142L348 142L346 141L345 141L343 142L341 142L339 144L339 145L338 146L336 147L334 149L333 148L331 150L330 150L327 151L325 152L324 154L325 155L324 158L323 159L323 160L321 164L320 165L319 167L320 168L320 171L322 173L321 174L321 175L321 178L320 182L319 182L320 183L320 182L322 182L322 181L324 180L324 182L325 183L326 184L325 185L326 187L328 189L330 189L331 190L332 189L334 188L334 187L335 186L336 187L338 185L340 187L341 186L342 184L343 184L344 183L345 180L346 180L345 178L346 177L344 176L344 174L344 173L346 172L347 171L348 171L350 172L351 172L353 172L354 172L354 173L356 175L357 174L358 173L359 173L361 171L362 171L364 170L366 171L366 170L368 168L370 167L372 165L372 164L374 163L374 162L376 160L377 161L378 160L379 159Z`},{uf:`RJ`,nome:`Rio de Janeiro`,x:352.3,y:320.7,d:`M335 329L333 330L333 332L332 333L334 335L335 334L336 334L335 332L334 333L334 331L336 331L338 329L338 331L340 331L342 330L343 329L344 329L347 331L350 330L352 329L350 328L351 327L353 327L352 329L352 330L353 330L357 330L360 329L362 330L364 329L365 328L365 327L365 326L365 325L367 323L368 322L370 321L375 320L376 319L376 318L376 314L375 313L377 310L375 310L373 310L371 309L370 309L369 309L368 308L368 306L368 305L367 305L367 304L366 304L366 305L365 306L363 307L364 307L363 308L363 309L362 310L362 311L362 312L362 313L361 314L362 315L360 316L358 317L357 317L354 318L353 319L352 320L352 319L351 319L350 319L349 319L348 319L347 319L346 320L345 319L342 320L340 321L339 322L338 322L337 322L336 322L334 323L333 323L334 325L335 326L337 326L338 326L338 325L339 326L340 326L338 328L336 328L335 329ZM338 333L340 332L339 331L338 332L338 333Z`},{uf:`RN`,nome:`Rio Grande do Norte`,x:424,y:133.7,d:`M427 137L429 136L430 136L430 137L431 138L432 137L434 138L435 138L436 138L437 138L438 138L440 138L440 139L441 139L442 139L443 139L443 138L445 138L444 136L444 135L443 134L443 132L443 131L442 130L442 128L442 127L441 125L440 124L439 123L438 122L436 122L434 122L433 122L432 122L430 122L429 122L425 122L423 121L422 120L420 120L419 120L419 119L418 119L417 120L416 120L415 120L414 122L413 123L413 124L413 125L412 127L410 128L409 129L410 130L409 132L408 133L407 133L406 133L405 134L404 135L404 136L404 137L405 136L405 137L406 138L407 138L408 138L409 139L410 138L411 137L412 136L413 135L414 135L415 135L416 134L417 134L419 133L420 133L420 134L419 135L418 136L417 137L417 138L417 139L416 141L418 141L419 141L419 142L420 142L421 141L422 141L422 142L423 141L424 141L425 142L425 143L426 143L427 143L427 142L427 141L427 140L428 140L428 139L427 138L427 137Z`},{uf:`RS`,nome:`Rio Grande do Sul`,x:241.1,y:410.1,d:`M229 434L231 436L232 438L232 439L234 441L237 443L239 442L240 441L242 440L243 439L241 439L243 437L244 437L243 439L244 440L244 442L243 445L241 446L239 444L238 444L237 447L236 448L236 447L234 449L235 452L234 453L233 455L235 455L242 450L244 448L245 445L246 442L247 439L250 437L249 434L248 433L248 432L249 431L250 431L251 430L251 429L252 427L253 427L255 426L255 425L256 425L257 424L257 423L257 422L258 422L258 419L259 419L259 417L261 417L260 415L258 414L259 412L260 414L261 415L262 416L263 417L263 415L266 415L267 414L267 415L267 417L265 416L266 417L266 420L265 421L263 422L263 423L260 425L260 427L259 429L258 429L257 429L255 432L253 433L252 433L250 433L251 434L250 437L253 434L257 431L260 429L264 425L265 425L270 417L271 415L271 414L272 413L272 411L273 410L273 409L274 407L276 405L277 404L276 403L275 403L274 402L272 403L273 404L272 403L272 402L273 402L274 401L274 399L274 397L275 397L276 395L277 396L277 394L276 394L274 393L273 394L269 393L267 393L266 392L265 391L264 389L262 388L262 387L259 385L257 384L256 383L255 382L254 382L253 383L252 382L251 381L250 381L248 381L248 380L247 380L246 380L246 379L245 380L243 380L242 379L241 379L240 379L239 378L237 379L236 379L236 378L235 378L234 379L233 379L231 379L230 379L229 379L227 380L226 380L226 381L225 382L223 381L223 382L221 382L221 383L220 383L219 383L218 385L217 386L216 387L214 387L213 388L212 389L208 391L209 392L209 393L207 393L207 394L205 394L205 395L203 397L202 398L202 399L200 401L198 401L198 403L196 405L194 407L192 409L191 409L190 410L190 411L189 413L187 414L187 415L189 415L191 415L192 413L196 413L198 414L199 416L200 416L201 417L202 418L203 419L203 420L205 421L205 424L207 424L209 423L210 421L212 423L213 424L214 426L216 427L218 428L220 428L221 429L223 430L223 431L227 434L229 434Z`},{uf:`RO`,nome:`Rondônia`,x:123.4,y:186.9,d:`M132 215L134 216L134 215L135 216L135 217L138 219L139 220L142 220L143 220L145 220L146 220L148 220L149 220L150 221L152 222L152 221L155 219L155 218L156 217L157 215L158 214L158 213L159 210L160 209L162 206L161 205L161 204L160 203L160 201L158 201L158 197L160 196L161 195L160 193L160 192L155 192L154 191L148 191L143 191L142 191L143 188L143 184L142 183L142 180L142 179L142 177L142 176L143 175L142 173L141 171L141 170L142 170L142 169L143 167L142 165L140 164L139 164L138 166L137 166L136 165L135 165L135 163L134 163L133 163L133 162L133 160L131 160L130 159L129 158L129 157L127 156L118 156L117 158L116 160L115 159L115 160L114 161L115 162L114 164L112 164L112 167L110 167L107 167L107 168L105 167L103 169L104 170L102 172L101 173L100 171L98 171L98 173L96 172L95 173L94 174L93 174L92 172L89 172L87 172L87 173L85 175L84 175L82 177L84 178L89 177L91 177L93 176L95 176L96 177L98 175L99 176L99 178L99 182L98 183L98 184L98 185L98 187L99 187L98 188L99 189L100 191L98 192L99 197L100 197L100 199L102 199L102 202L104 202L106 204L107 205L108 205L108 206L109 208L111 208L114 208L115 208L118 208L120 209L122 210L124 210L125 212L127 212L128 214L129 214L130 214L132 215Z`},{uf:`RR`,nome:`Roraima`,x:138.6,y:37.4,d:`M112 22L113 24L112 27L112 28L114 30L114 32L113 34L114 34L116 34L117 34L119 34L120 35L121 34L121 35L121 37L122 38L124 38L125 39L127 39L129 40L128 43L128 44L128 45L130 46L131 50L132 52L132 54L131 55L131 58L132 58L132 60L132 62L133 63L133 64L134 65L134 66L135 67L133 69L134 70L133 71L131 71L131 72L132 72L134 74L135 75L137 76L138 79L139 79L141 80L143 81L142 79L141 79L141 78L142 75L142 74L142 72L143 70L146 69L149 69L150 71L151 73L152 73L153 73L154 72L156 71L155 69L157 64L159 60L166 60L168 60L172 60L172 49L172 47L170 47L168 47L167 45L166 45L165 43L163 42L163 41L162 41L163 40L163 36L161 36L160 32L160 29L161 25L162 24L162 22L161 21L163 20L165 17L163 14L163 13L163 12L163 11L160 10L158 10L159 8L160 4L159 3L158 2L157 1L156 2L153 2L152 2L153 5L152 6L151 8L149 9L148 10L146 11L145 10L144 11L143 11L142 13L140 13L139 14L137 14L135 15L132 14L130 15L131 16L128 16L128 18L128 19L128 20L128 19L126 21L124 20L125 19L123 18L123 17L120 17L121 17L120 18L118 16L117 17L115 17L114 18L113 15L112 15L109 15L108 15L105 13L105 14L109 19L111 20L112 21L112 22Z`},{uf:`SC`,nome:`Santa Catarina`,x:262.6,y:379.8,d:`M246 370L245 370L244 370L243 370L243 369L242 369L240 369L239 369L238 369L237 369L235 368L234 368L232 368L232 370L231 371L231 372L231 374L232 375L232 376L231 377L230 379L231 379L233 379L234 379L235 378L236 378L236 379L237 379L239 378L240 379L241 379L242 379L243 380L245 380L246 379L246 380L247 380L248 380L248 381L250 381L251 381L252 382L253 383L254 382L255 382L256 383L257 384L259 385L262 387L262 388L264 389L265 391L266 392L267 393L269 393L273 394L274 393L276 394L277 394L277 396L276 395L275 397L274 397L274 399L274 401L273 402L272 402L272 403L273 404L272 403L274 402L275 403L276 403L277 404L278 403L279 401L281 399L282 399L283 398L287 396L288 394L288 392L289 390L289 388L290 387L290 386L292 382L292 381L290 381L290 380L290 379L291 379L291 378L290 378L290 377L289 376L289 375L289 374L289 373L289 372L289 371L290 370L291 368L290 367L290 365L289 365L286 365L285 365L282 365L281 367L280 367L279 367L278 368L277 367L275 366L274 365L271 366L269 366L267 365L266 366L266 367L263 368L262 368L261 368L260 369L259 369L259 370L260 372L259 372L258 373L256 372L253 372L250 371L249 371L246 370Z`},{uf:`SP`,nome:`São Paulo`,x:291.1,y:321.7,d:`M311 317L312 316L312 315L313 315L313 314L313 313L312 312L312 311L310 311L309 312L308 312L308 311L307 310L306 309L306 307L306 306L305 305L306 304L307 303L306 302L305 301L304 300L305 299L305 298L304 297L302 295L301 296L299 295L298 295L298 296L298 297L297 296L296 297L294 296L294 297L291 297L290 297L289 297L288 297L287 297L286 299L287 300L286 300L285 300L285 297L284 297L284 298L283 299L282 298L282 297L282 295L280 295L278 294L276 294L275 295L273 294L272 294L270 294L268 293L267 293L267 294L266 294L264 295L263 295L262 296L261 299L258 299L257 301L256 303L255 304L255 306L253 308L252 309L252 311L251 313L250 314L250 315L249 316L247 318L246 320L246 321L243 322L240 324L239 325L238 326L239 326L240 325L242 326L244 325L245 326L246 326L247 326L249 326L249 325L250 325L252 326L254 326L255 326L256 327L257 326L258 326L259 326L260 327L262 328L263 328L264 329L265 330L266 329L267 329L268 329L270 329L270 330L271 330L272 330L273 329L274 330L275 331L276 331L277 332L278 334L278 336L278 338L279 339L278 340L279 341L279 342L281 343L281 344L282 346L282 347L281 348L281 350L283 350L284 350L286 350L287 350L290 350L290 353L290 354L292 353L293 354L294 353L295 357L297 355L297 354L299 352L303 350L307 347L309 345L311 344L312 343L315 342L316 342L317 342L318 340L321 339L324 339L325 340L326 340L326 338L326 337L327 337L330 336L332 334L332 335L334 335L332 333L333 332L333 330L335 329L336 328L338 328L340 326L339 326L338 325L338 326L337 326L335 326L334 325L333 323L332 324L331 324L329 324L329 325L328 326L326 326L325 325L324 326L323 326L323 325L322 326L323 326L321 327L322 328L321 329L320 328L319 329L317 329L315 329L315 328L314 327L315 326L314 326L314 325L313 324L312 324L312 323L311 322L311 321L312 321L312 320L311 320L312 319L311 317ZM327 340L328 339L327 339L326 341L328 341L327 340Z`},{uf:`SE`,nome:`Sergipe`,x:416.7,y:184.8,d:`M423 181L422 180L422 179L420 178L419 178L418 177L416 176L414 175L412 174L410 173L410 174L410 178L412 178L413 179L413 180L413 181L413 182L413 183L412 184L413 185L413 186L413 187L411 188L410 187L409 187L408 187L408 188L408 190L409 191L410 193L411 193L410 195L411 195L412 196L413 197L414 197L415 197L418 196L419 194L420 193L421 190L423 188L426 186L428 185L429 185L428 184L427 184L427 183L426 182L425 182L424 181L423 181Z`},{uf:`TO`,nome:`Tocantins`,x:296,y:173.7,d:`M303 137L303 135L303 133L303 131L302 128L301 126L300 126L298 125L298 124L297 124L296 124L294 124L292 123L291 123L290 124L289 125L288 125L290 126L291 126L292 126L293 127L295 128L294 129L293 129L293 131L294 132L293 133L293 134L292 134L291 135L292 137L291 137L289 138L289 140L287 141L285 142L284 142L283 143L283 145L283 146L282 148L281 150L281 151L281 152L283 153L283 154L283 156L282 158L282 160L281 161L280 162L280 164L278 166L277 166L275 168L274 170L273 171L273 174L271 177L270 179L269 181L269 183L268 184L267 186L267 187L267 188L266 190L267 191L266 194L265 197L266 197L265 199L266 201L266 202L266 205L266 208L266 210L267 212L268 212L269 210L270 208L272 207L271 208L271 209L270 212L271 213L275 214L281 217L281 216L282 213L284 212L285 213L286 212L289 214L290 215L290 218L291 216L291 217L295 216L294 217L296 217L297 218L299 218L300 219L301 218L300 216L301 215L303 217L309 215L311 214L312 214L314 214L314 213L314 212L315 214L318 213L315 213L316 211L316 209L317 208L316 208L316 207L315 206L315 203L316 202L315 201L315 200L315 199L316 199L315 198L318 198L315 197L314 197L313 195L313 194L315 190L316 190L316 189L317 188L318 186L321 184L322 183L323 182L322 181L322 182L320 182L320 183L319 182L319 181L317 181L315 181L314 180L314 178L313 177L312 176L312 174L313 174L312 172L311 172L310 171L310 170L309 169L308 168L307 168L307 167L309 166L309 163L310 162L310 160L311 160L313 160L314 157L313 156L312 155L310 155L308 156L306 154L305 154L303 151L302 149L301 149L302 148L302 147L300 148L300 147L299 146L300 146L302 144L302 142L302 141L302 139L303 138L303 137Z`}];function iu({label:e,values:t={},format:n=e=>va(e),value:r,defaultValue:i=``,onChange:a,hideSelect:o}){let[s,c]=yo(r,i,a),l=Math.max(1,...Object.values(t)),u=ru.find(e=>e.uf===s),d=e=>t[e]===void 0?`sem dados`:n(t[e]);return E.jsxs(`figure`,{className:`uc-map`,children:[!o&&E.jsx(wo,{label:`Estado`,value:s,placeholder:`Todos os estados`,onChange:e=>c(e.target.value),options:ru.map(e=>({value:e.uf,label:e.nome}))}),E.jsxs(`svg`,{viewBox:nu,role:`img`,"aria-label":`${e}. ${ru.filter(e=>t[e.uf]!==void 0).map(e=>`${e.nome}: ${d(e.uf)}`).join(`, `)||`Sem dados`}`,children:[ru.map(e=>E.jsx(`path`,{d:e.d,className:D(t[e.uf]!==void 0&&`has-value`,e.uf===s&&`is-on`),style:t[e.uf]===void 0?void 0:{"--v":.22+.78*((t[e.uf]??0)/l)},onClick:()=>c(e.uf===s?``:e.uf),children:E.jsx(`title`,{children:`${e.nome}: ${d(e.uf)}`})},e.uf)),u&&E.jsx(`path`,{className:`is-outline`,d:u.d})]}),E.jsx(`figcaption`,{"aria-live":`polite`,children:u?E.jsxs(E.Fragment,{children:[E.jsx(`b`,{children:u.nome}),` `,d(u.uf)]}):`Escolha um estado no campo ou clique no mapa`})]})}function au({title:e,address:t,lat:n,lng:r,zoom:i=14}){let[a,o]=h.useState(!1),s=180/2**i,c=[r-s,n-s/2,r+s,n+s/2].map(e=>e.toFixed(5)).join(`%2C`);return E.jsxs(`div`,{className:`uc-location`,children:[a?E.jsx(`iframe`,{title:`Mapa de ${e}`,src:`https://www.openstreetmap.org/export/embed.html?bbox=${c}&layer=mapnik&marker=${n}%2C${r}`,loading:`lazy`}):E.jsxs(`div`,{className:`uc-location-cover`,children:[E.jsx(pn,{"aria-hidden":!0}),E.jsx(O,{variant:`outline`,size:`sm`,onClick:()=>o(!0),children:`Mostrar mapa`})]}),E.jsxs(`div`,{children:[E.jsxs(`p`,{children:[E.jsx(`b`,{children:e}),E.jsx(`small`,{children:t})]}),E.jsxs(`a`,{href:`https://www.google.com/maps/dir/?api=1&destination=${n},${r}`,target:`_blank`,rel:`noreferrer`,children:[`Traçar rota`,E.jsx(st,{"aria-hidden":!0}),E.jsx(`span`,{className:`uc-sr`,children:` (abre em nova aba)`})]})]})]})}function ou({label:e,items:t,onReorder:n}){let r=h.useRef(null),[i,a]=h.useState(null),[o,s]=h.useState(``),c=t.map(e=>e.id),l=(e,r)=>{let i=c.indexOf(e),a=Math.max(0,Math.min(c.length-1,r));if(i===a)return;let o=c.filter(t=>t!==e);o.splice(a,0,e),n(o),s(`${t[i]?.label}, posição ${a+1} de ${c.length}`)},u=h.useRef(l);return h.useEffect(()=>{u.current=l}),h.useEffect(()=>{if(!i)return;let e=e=>{let t=[...r.current?.children??[]].map(e=>e.getBoundingClientRect()),n=t.findIndex(t=>e.clientY<t.bottom);u.current(i,n<0?t.length-1:n)},t=()=>a(null);return window.addEventListener(`pointermove`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t)}},[i]),E.jsxs(E.Fragment,{children:[E.jsx(`ol`,{ref:r,className:`uc-sortable`,"aria-label":e,children:t.map((e,t)=>E.jsxs(`li`,{className:i===e.id?`is-dragging`:void 0,children:[E.jsx(`button`,{type:`button`,"aria-label":`Mover ${e.label}. Use as setas para cima e para baixo`,onKeyDown:n=>{let r={ArrowUp:-1,ArrowDown:1}[n.key];r&&(n.preventDefault(),l(e.id,t+r))},onPointerDown:()=>a(e.id),children:E.jsx(xt,{"aria-hidden":!0})}),E.jsx(`span`,{className:`uc-num`,children:t+1}),E.jsx(`div`,{children:e.content??e.label})]},e.id))}),E.jsx(`p`,{className:`uc-sr`,role:`status`,children:o})]})}function su({label:e,columns:t,onMove:n}){let[r,i]=h.useState(null),[a,o]=h.useState(``),s=(e,r)=>{let i=t.find(t=>t.items.some(t=>t.id===e));i&&i.id!==r&&(n(e,r),o(`${i.items.find(t=>t.id===e)?.label} foi para ${t.find(e=>e.id===r)?.title}`))};return E.jsxs(`div`,{className:`uc-kanban`,role:`group`,"aria-label":e,children:[t.map(e=>E.jsxs(`section`,{"aria-label":e.title,className:r===e.id?`is-over`:void 0,onDragOver:t=>{t.preventDefault(),i(e.id)},onDragLeave:()=>i(null),onDrop:t=>{t.preventDefault(),i(null),s(t.dataTransfer.getData(`text/plain`),e.id)},children:[E.jsxs(`p`,{children:[E.jsx(`b`,{children:e.title}),E.jsx(`span`,{className:`uc-tab-count`,children:e.items.length})]}),E.jsx(`ul`,{children:e.items.map(n=>E.jsxs(`li`,{draggable:!0,onDragStart:e=>{e.dataTransfer.setData(`text/plain`,n.id),e.dataTransfer.effectAllowed=`move`},children:[E.jsx(`div`,{children:n.content??n.label}),E.jsx(nc,{trigger:E.jsx(xn,{"aria-hidden":!0}),buttonProps:{variant:`ghost`,size:`xs`,iconOnly:!0,"aria-label":`Mover ${n.label}`},items:t.filter(t=>t.id!==e.id).map(e=>({label:e.title,onSelect:()=>s(n.id,e.id)}))})]},n.id))}),!e.items.length&&E.jsx(`small`,{children:`Nenhum item`})]},e.id)),E.jsx(`p`,{className:`uc-sr`,role:`status`,children:a})]})}function cu({label:e,nodes:t,defaultOpen:n=[],selected:r,onSelect:i}){let a=h.useRef(null),[o,s]=h.useState(n),[c,l]=h.useState(r??t[0]?.id),u=h.useRef(!1);h.useEffect(()=>{u.current&&(u.current=!1,a.current?.querySelector(`[tabindex="0"]`)?.focus())},[c]);let d=[],f=(e,t)=>e.forEach(e=>{d.push({node:e,parent:t}),e.children&&o.includes(e.id)&&f(e.children,e.id)});f(t);let p=e=>{e&&(u.current=!0,l(e))},m=e=>s(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),g=(e,t)=>e.map(e=>{let n=!!e.children?.length,a=o.includes(e.id);return E.jsxs(`li`,{role:`treeitem`,"aria-level":t,"aria-expanded":n?a:void 0,"aria-selected":e.id===r,tabIndex:e.id===c?0:-1,onClick:t=>{t.stopPropagation(),l(e.id),n&&m(e.id),i?.(e.id)},onKeyDown:t=>{if(t.target!==t.currentTarget)return;let r=d.findIndex(t=>t.node.id===e.id),o={ArrowDown:()=>p(d[r+1]?.node.id),ArrowUp:()=>p(d[r-1]?.node.id),Home:()=>p(d[0]?.node.id),End:()=>p(d.at(-1)?.node.id),ArrowRight:()=>n&&!a?m(e.id):n?p(e.children?.[0]?.id):void 0,ArrowLeft:()=>n&&a?m(e.id):p(d[r]?.parent),Enter:()=>{n&&m(e.id),i?.(e.id)}};o[` `]=o.Enter;let s=o[t.key];s&&(t.preventDefault(),s())},children:[E.jsxs(`div`,{className:e.id===r?`is-on`:void 0,children:[n?a?E.jsx(_e,{"aria-hidden":!0}):E.jsx(xe,{"aria-hidden":!0}):E.jsx(`i`,{"aria-hidden":!0}),e.icon,E.jsx(`span`,{children:e.label}),e.meta&&E.jsx(`small`,{children:e.meta})]}),n&&a&&E.jsx(`ul`,{role:`group`,children:g(e.children,t+1)})]},e.id)});return E.jsx(`ul`,{ref:a,className:`uc-tree`,role:`tree`,"aria-label":e,children:g(t,1)})}function N({label:e,root:t}){let n=(e,t)=>E.jsxs(`li`,{children:[E.jsxs(`div`,{className:D(t&&`is-top`),children:[E.jsx(`b`,{children:e.name}),e.role&&E.jsx(`small`,{children:e.role})]}),!!e.children?.length&&E.jsx(`ul`,{children:e.children.map(e=>n(e))})]},e.id);return E.jsx(`div`,{className:`uc-org`,role:`region`,"aria-label":e,tabIndex:0,children:E.jsx(`ul`,{children:n(t,!0)})})}var P={w:600,h:200};function lu({label:e,hint:t=`Assine com o dedo ou com o mouse`,onChange:n,error:r}){let i=h.useId(),a=h.useRef(null),[o,s]=h.useState([]),c=h.useRef(!1),l=e=>{let t=a.current.getBoundingClientRect();return`${Math.round((e.clientX-t.left)/(t.width||1)*P.w)} ${Math.round((e.clientY-t.top)/(t.height||1)*P.h)}`},u=()=>{c.current&&(c.current=!1,n?.(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P.w} ${P.h}"><path d="${o.join(``)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`))};return E.jsxs(`div`,{className:`uc-field uc-sign`,children:[E.jsx(`span`,{className:`uc-label`,id:`${i}l`,children:e}),E.jsxs(`svg`,{ref:a,viewBox:`0 0 ${P.w} ${P.h}`,preserveAspectRatio:`none`,role:`img`,"aria-labelledby":`${i}l`,"aria-describedby":`${i}h`,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId),c.current=!0;let t=l(e);s(e=>[...e,`M${t}L${t}`])},onPointerMove:e=>{if(!c.current)return;let t=l(e);s(e=>[...e.slice(0,-1),`${e.at(-1)}L${t}`])},onPointerUp:u,onPointerCancel:u,children:[E.jsx(`line`,{x1:`40`,x2:P.w-40,y1:`160`,y2:`160`}),E.jsx(`path`,{d:o.join(``)})]}),E.jsxs(`div`,{className:`uc-row-between`,children:[E.jsx(`p`,{id:`${i}h`,className:r?`uc-error`:`uc-hint`,children:r??t}),E.jsx(O,{variant:`ghost`,size:`xs`,iconLeft:E.jsx(at,{"aria-hidden":!0}),disabled:!o.length,onClick:()=>{s([]),n?.(null)},children:`Apagar`})]})]})}function uu({documents:e,onSign:t,consent:n=`Li os documentos e concordo em assinar`,loading:r}){let i=e.filter(e=>!e.signed),[a,o]=h.useState([]),[s,c]=h.useState(!1),l=a.filter(e=>i.some(t=>t.id===e));return E.jsxs(`div`,{className:`uc-signer`,children:[E.jsx(`ul`,{children:e.map(e=>E.jsxs(`li`,{children:[e.signed?E.jsx(lt,{"aria-hidden":!0}):E.jsx(`input`,{type:`checkbox`,"aria-label":`Selecionar ${e.name}`,checked:a.includes(e.id),onChange:t=>o(t.target.checked?[...a,e.id]:a.filter(t=>t!==e.id))}),E.jsxs(`div`,{children:[e.href?E.jsx(`a`,{href:uo(e.href),children:e.name}):E.jsx(`b`,{children:e.name}),e.detail&&E.jsx(`small`,{children:e.detail})]}),E.jsx(M,{tone:e.signed?`success`:`warning`,children:e.signed?`Assinado`:`Falta assinar`})]},e.id))}),i.length>0&&E.jsxs(`div`,{className:`uc-form-foot`,children:[E.jsx(Eo,{label:n,checked:s,onChange:e=>c(e.target.checked)}),E.jsx(O,{iconLeft:E.jsx(Tn,{"aria-hidden":!0}),loading:r,disabled:!l.length||!s,onClick:()=>t(l),children:l.length>1?`Assinar ${l.length} documentos`:`Assinar documento`})]})]})}function du({label:e,onDetect:t,formats:n=[`code_128`,`ean_13`,`qr_code`],validate:r}){let i=h.useRef(null),[a,o]=h.useState(!1),[s,c]=h.useState(``),[l,u]=h.useState(``),d=h.useRef({onDetect:t,validate:r,formats:n});h.useEffect(()=>{d.current={onDetect:t,validate:r,formats:n}});let f=e=>{let t=d.current.validate?.(e);return c(t??``),t||d.current.onDetect(e),!t};return h.useEffect(()=>{if(!a)return;let e,t,n=!0,r=window.BarcodeDetector,s=e=>{n&&(c(e),o(!1))};if(!r||!navigator.mediaDevices?.getUserMedia)s(`Este navegador não lê códigos pela câmera. Digite o código abaixo.`);else return navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`}}).then(async a=>{e=a;let s=i.current;if(!n||!s){a.getTracks().forEach(e=>e.stop());return}s.srcObject=a,await s.play();let c=new r({formats:d.current.formats}),l=async()=>{if(!n)return;let[e]=await c.detect(s).catch(()=>[]);e&&n&&f(e.rawValue)?(u(e.rawValue),o(!1)):t=setTimeout(l,250)};l()}).catch(()=>s(`Não foi possível abrir a câmera. Libere o acesso no navegador ou digite o código.`)),()=>{n=!1,clearTimeout(t),e?.getTracks().forEach(e=>e.stop())}},[a]),E.jsxs(`form`,{className:`uc-scanner`,onSubmit:e=>{e.preventDefault(),l.trim()&&f(l.trim())},children:[a&&E.jsxs(`div`,{className:`uc-scanner-view`,children:[E.jsx(`video`,{ref:i,muted:!0,playsInline:!0,"aria-label":`Imagem da câmera`}),E.jsx(`i`,{"aria-hidden":!0}),E.jsx(`p`,{children:`Aponte para o código`})]}),E.jsx(O,{variant:`outline`,iconLeft:E.jsx(gr,{"aria-hidden":!0}),onClick:()=>{c(``),o(!a)},children:a?`Fechar câmera`:`Ler com a câmera`}),E.jsxs(`div`,{children:[E.jsx(k,{label:e,value:l,error:s||void 0,inputMode:`numeric`,autoComplete:`off`,onChange:e=>{u(e.target.value),c(``)}}),E.jsx(O,{type:`submit`,disabled:!l.trim(),children:`Confirmar`})]})]})}var fu=new Set([`P`,`BR`,`STRONG`,`EM`,`U`,`UL`,`OL`,`LI`,`A`]),pu={B:`STRONG`,I:`EM`,DIV:`P`};function mu(e){if(typeof DOMParser>`u`)return``;let t=new DOMParser().parseFromString(e,`text/html`),n=(e,r)=>e.childNodes.forEach(e=>{if(e.nodeType===3&&r.appendChild(t.createTextNode(e.textContent??``)),e.nodeType!==1)return;let i=pu[e.nodeName]??e.nodeName;if(/^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(i))return;if(!fu.has(i))return n(e,r);let a=t.createElement(i);i===`A`&&(a.setAttribute(`href`,uo(e.getAttribute(`href`)??``)),a.setAttribute(`rel`,`noreferrer`)),n(e,a),r.appendChild(a)}),r=t.createElement(`div`);return n(t.body,r),r.textContent?.trim()?r.innerHTML:``}function hu({label:e,defaultValue:t=``,onChange:n,hint:r,error:i}){let a=h.useId(),o=h.useRef(null),[s,c]=h.useState(null),l=h.useRef(null),[u]=h.useState(t);h.useEffect(()=>{o.current&&(o.current.innerHTML=mu(u))},[u]);let d=()=>n?.(mu(o.current?.innerHTML??``)),f=(e,t)=>{o.current?.focus(),document.execCommand?.(e,!1,t),d()},p=[[`bold`,`Negrito`,E.jsx(nn,{"aria-hidden":!0},`b`)],[`italic`,`Itálico`,E.jsx(en,{"aria-hidden":!0},`i`)],[`underline`,`Sublinhado`,E.jsx(fi,{"aria-hidden":!0},`u`)],[`insertUnorderedList`,`Lista`,E.jsx(dn,{"aria-hidden":!0},`l`)],[`insertOrderedList`,`Lista numerada`,E.jsx(sn,{"aria-hidden":!0},`o`)]];return E.jsxs(`div`,{className:`uc-field`,children:[E.jsx(`span`,{className:`uc-label`,id:`${a}l`,children:e}),E.jsxs(`div`,{className:`uc-rich`,"data-invalid":i?!0:void 0,children:[E.jsxs(`div`,{role:`toolbar`,"aria-label":`Formatação de ${e.toLowerCase()}`,children:[p.map(([e,t,n])=>E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":t,title:t,onPointerDown:e=>e.preventDefault(),onClick:()=>f(e),children:n},e)),E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Link`,title:`Link`,"aria-expanded":s!==null,onPointerDown:e=>e.preventDefault(),onClick:()=>{let e=getSelection();l.current=e?.rangeCount?e.getRangeAt(0).cloneRange():null,c(s===null?``:null)},children:E.jsx(an,{"aria-hidden":!0})}),E.jsx(O,{variant:`ghost`,size:`sm`,iconOnly:!0,"aria-label":`Limpar formatação`,title:`Limpar formatação`,onPointerDown:e=>e.preventDefault(),onClick:()=>f(`removeFormat`),children:E.jsx(fr,{"aria-hidden":!0})})]}),s!==null&&E.jsxs(`div`,{className:`uc-rich-link`,children:[E.jsx(k,{label:`Endereço do link`,hideLabel:!0,placeholder:`https://`,value:s,onChange:e=>c(e.target.value)}),E.jsx(O,{size:`sm`,disabled:uo(s)===`#`,onClick:()=>{let e=getSelection();l.current&&e&&(o.current?.focus(),e.removeAllRanges(),e.addRange(l.current)),f(`createLink`,uo(s)),c(null)},children:`Aplicar`})]}),E.jsx(`div`,{ref:o,contentEditable:!0,suppressContentEditableWarning:!0,role:`textbox`,"aria-multiline":`true`,"aria-labelledby":`${a}l`,"aria-describedby":i||r?`${a}m`:void 0,"aria-invalid":i?!0:void 0,onInput:d,onPaste:e=>{e.preventDefault(),document.execCommand?.(`insertText`,!1,e.clipboardData.getData(`text/plain`))}})]}),(i??r)&&E.jsx(`p`,{id:`${a}m`,className:i?`uc-error`:`uc-hint`,children:i??r})]})}function gu({title:e,subtitle:t,actions:n,filters:r,moreFilters:i,onFilter:a,onClear:o,total:s,itemName:c=`resultado`,children:l}){let[u,d]=h.useState(!1);return E.jsxs(`div`,{className:`uc-searchpage`,children:[E.jsx(j,{title:e,subtitle:t,actions:n}),E.jsxs(`form`,{role:`search`,"aria-label":`Filtrar ${e.toLowerCase()}`,onSubmit:e=>{e.preventDefault(),a()},children:[E.jsx(`div`,{className:`uc-grid`,children:r}),u&&E.jsx(`div`,{className:`uc-grid`,children:i}),E.jsxs(`div`,{className:`uc-form-foot`,children:[i&&E.jsx(O,{variant:`ghost`,size:`sm`,iconLeft:E.jsx(wr,{"aria-hidden":!0}),"aria-expanded":u,onClick:()=>d(!u),children:u?`Menos filtros`:`Mais filtros`}),E.jsxs(`span`,{children:[o&&E.jsx(O,{variant:`outline`,size:`sm`,onClick:o,children:`Limpar`}),E.jsx(O,{type:`submit`,size:`sm`,children:`Filtrar`})]})]})]}),s!==void 0&&E.jsx(`p`,{role:`status`,children:s?`${Ta(s,c)} ${s===1?`encontrado`:`encontrados`}`:`Nada encontrado com esses filtros`}),l]})}var _u={pdf:{label:`PDF`,description:`Para imprimir ou enviar`},xlsx:{label:`Excel`,description:`Para filtrar e somar`},csv:{label:`CSV`,description:`Para importar em outro sistema`}};function vu({title:e,description:t,children:n,formats:r=[`pdf`,`xlsx`,`csv`],onGenerate:i,loading:a}){let[o,s]=h.useState(r[0]??`pdf`);return E.jsxs(`form`,{className:`uc-report`,"aria-label":e,onSubmit:e=>{e.preventDefault(),i(o)},children:[E.jsxs(`div`,{children:[E.jsx(`h2`,{children:e}),t&&E.jsx(`p`,{children:t})]}),n&&E.jsx(`div`,{className:`uc-grid`,children:n}),r.length>1&&E.jsx(es,{cards:!0,label:`Formato`,value:o,onChange:e=>s(e),options:r.map(e=>({value:e,..._u[e]}))}),E.jsx(`div`,{className:`uc-form-foot`,children:E.jsx(O,{type:`submit`,loading:a,iconLeft:E.jsx(cr,{"aria-hidden":!0}),children:`Gerar relatório`})})]})}function yu({contacts:e,label:t}){let[n,r]=h.useState(``),i=eo(n),a=e.filter(e=>eo(`${e.name} ${e.role??``} ${e.group}`).includes(i)||ao(n)!==``&&ao(e.phone).includes(ao(n)));return E.jsxs(`section`,{className:`uc-contacts`,"aria-label":t,children:[E.jsx(ns,{label:`Buscar por nome, setor ou telefone`,value:n,onChange:r}),[...new Set(a.map(e=>e.group))].map(e=>E.jsxs(`div`,{children:[E.jsx(`p`,{children:e}),E.jsx(`ul`,{children:a.filter(t=>t.group===e).map(e=>{let t=ao(e.phone);return E.jsxs(`li`,{children:[E.jsx(dc,{tone:`soft`,name:e.name,detail:e.role}),E.jsxs(`span`,{children:[E.jsxs(`a`,{href:`tel:+55${t}`,"aria-label":`Ligar para ${e.name}, ${sa(t)}`,children:[E.jsx(nr,{"aria-hidden":!0}),E.jsx(`span`,{className:`uc-num`,children:sa(t)})]}),e.whatsapp&&E.jsx(`a`,{className:`is-wpp`,href:`https://wa.me/55${t}`,target:`_blank`,rel:`noreferrer`,"aria-label":`Abrir WhatsApp de ${e.name}`,children:E.jsx(_n,{"aria-hidden":!0})})]})]},e.id)})})]},e)),!a.length&&E.jsx(_s,{title:`Ninguém encontrado`,children:`Confira a grafia ou busque pelo setor.`})]})}var bu=h.createContext(null);function xu({children:e}){let[t,n]=h.useState(null),r=h.useRef(void 0),i=h.useCallback(e=>new Promise(t=>{r.current?.(!1),r.current=t,n(e)}),[]),a=e=>{r.current?.(e),r.current=void 0,n(null)};return E.jsxs(bu.Provider,{value:i,children:[e,E.jsx(ps,{open:!!t,title:t?.title??``,confirmLabel:t?.confirmLabel??``,danger:t?.danger,onConfirm:()=>a(!0),onClose:()=>a(!1),children:t?.message})]})}function Su(){let e=h.useContext(bu);if(!e)throw Error(`useConfirm precisa estar dentro de <ConfirmProvider>.`);return e}var Cu=h.createContext(null);function wu({children:e}){let[t,n]=h.useState([]),[r,i]=h.useState(!1),a=h.useRef(0),o=t.length>0;h.useEffect(()=>{if(!o){i(!1);return}let e=setTimeout(()=>i(!0),300);return()=>clearTimeout(e)},[o]);let s=h.useCallback((e,t=`Carregando`)=>{let r=a.current++;return n(e=>[...e,{id:r,message:t}]),e.finally(()=>n(e=>e.filter(e=>e.id!==r)))},[]),c=h.useMemo(()=>({track:s,busy:o}),[s,o]);return E.jsxs(Cu.Provider,{value:c,children:[e,r&&o&&E.jsx(`div`,{className:`uc-busy`,children:E.jsx(hs,{label:t.at(-1)?.message})})]})}function Tu(){let e=h.useContext(Cu);if(!e)throw Error(`useLoading precisa estar dentro de <LoadingProvider>.`);return e}var Eu=h.createContext(null);function ed({user:e,onSignOut:t,children:n}){let r=h.useMemo(()=>({user:e,can:(...t)=>!!e&&t.some(t=>e.roles.includes(t)),signOut:t}),[e,t]);return E.jsx(Eu.Provider,{value:r,children:n})}function td(){let e=h.useContext(Eu);if(!e)throw Error(`useSession precisa estar dentro de <SessionProvider>.`);return e}function nd(e,t=0){h.useEffect(()=>{let n=document.title;return document.title=`${t>0?`(${t}) `:``}${e} · UBI Cargas`,()=>{document.title=n}},[e,t])}var rd=class extends Error{status;body;constructor(e,t,n){super(e),this.status=t,this.body=n,this.name=`ApiError`}},id={0:`Sem conexão. Confira a internet e tente de novo.`,400:`Alguma informação não foi aceita. Revise e tente de novo.`,401:`Sua sessão terminou. Entre de novo.`,403:`Seu perfil não tem acesso a isto.`,404:`Não encontramos esse registro. Ele pode ter sido excluído.`,409:`Este registro mudou enquanto você editava. Atualize a página.`,413:`O arquivo é grande demais.`,422:`Alguma informação não foi aceita. Revise e tente de novo.`,429:`Muitas tentativas seguidas. Aguarde um minuto.`};function ad({baseUrl:e,headers:t,onUnauthorized:n,timeout:r=2e4,fetch:i}){async function a(a,o,s,c){let l=new URLSearchParams(Object.entries(c??{}).flatMap(([e,t])=>t===void 0||t===``?[]:[[e,String(t)]])).toString(),u=typeof FormData<`u`&&s instanceof FormData,d;try{d=await(i??fetch)(`${e}${o}${l?`?${l}`:``}`,{method:a,signal:AbortSignal.timeout(r),headers:{Accept:`application/json`,...s!==void 0&&!u?{"Content-Type":`application/json`}:{},...t?.()},body:s===void 0?void 0:u?s:JSON.stringify(s)})}catch(e){throw new rd(e.name===`TimeoutError`?`O servidor demorou para responder. Tente de novo.`:id[0],0)}let f=await d.text(),p=f;try{p=f?JSON.parse(f):void 0}catch{}if(!d.ok)throw d.status===401&&n?.(),new rd(id[d.status]??(d.status>=500?`O servidor falhou. Tente de novo em instantes.`:`Não foi possível concluir.`),d.status,p);return p}return{get:(e,t)=>a(`GET`,e,void 0,t),post:(e,t)=>a(`POST`,e,t),put:(e,t)=>a(`PUT`,e,t),patch:(e,t)=>a(`PATCH`,e,t),delete:e=>a(`DELETE`,e)}}var od=[{nome:`Furgão (até 650 kg)`,grupo:`Leves`,eixos:2,capKg:650,svg:`<path d="M22 17h36l12 6 4 2v7H22V17Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M54 19h5l8 4H54v-4Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><line x1="50" y1="17" x2="50" y2="32" stroke="var(--vehicle-detail)" stroke-width="1.1"/><rect x="71" y="27.5" width="2.5" height="2" rx="0.5" fill="var(--vehicle-accent)"/><circle cx="34" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="34" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="62" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="62" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Picape aberta`,grupo:`Leves`,eixos:2,capKg:1750,svg:`<path d="M18 22h28v10H18V22Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M46 15h14l8 7h8v10H46V15Z" fill="var(--vehicle-body-2)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M49 17.5h9.5l5.5 4.5H49v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="73" y="27" width="2.5" height="2" rx="0.5" fill="var(--vehicle-accent)"/><circle cx="31" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="64" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="64" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`VUC`,grupo:`Leves`,eixos:2,capKg:3e3,svg:`<rect x="18" y="12" width="40" height="20" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><path d="M58 16h12l6 7v9H58V16Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M62 18.5h7l4 4.5H62v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="75" y="27" width="2.5" height="2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="32" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="32" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="68" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="68" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Van`,grupo:`Leves`,eixos:2,capKg:4e3,svg:`<path d="M16 12h48l10 8 4 3v9H16V12Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M56 14.5h6.5l7.5 6H56v-6Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><line x1="52" y1="12" x2="52" y2="32" stroke="var(--vehicle-detail)" stroke-width="1.1"/><rect x="75" y="27" width="2.5" height="2" rx="0.5" fill="var(--vehicle-accent)"/><circle cx="30" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="30" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="65" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="65" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`3/4`,grupo:`Leves`,eixos:2,capKg:4500,svg:`<rect x="14" y="11" width="46" height="21" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="28" y1="11" x2="28" y2="32" stroke="var(--vehicle-body-2)" stroke-width="1"/><line x1="44" y1="11" x2="44" y2="32" stroke="var(--vehicle-body-2)" stroke-width="1"/><path d="M60 16h12l6 7v9H60V16Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M64 18.5h7l4 4.5H64v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="77" y="27" width="2.5" height="2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="28" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="28" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="70" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="70" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Toco`,grupo:`Leves`,eixos:2,capKg:10500,svg:`<rect x="10" y="10" width="53" height="22" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="10" y1="25" x2="63" y2="25" stroke="var(--vehicle-detail)" stroke-width="1.1"/><path d="M63 16h12l6 7v9H63V16Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M67 18.5h7l4 4.5H67v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="80" y="27" width="2.5" height="2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="26" cy="33" r="3.4" fill="var(--vehicle-wheel)"/><circle cx="26" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="73" cy="33" r="3.4" fill="var(--vehicle-wheel)"/><circle cx="73" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Truck`,grupo:`Médios`,eixos:3,capKg:15e3,svg:`<rect x="8" y="10" width="57" height="22" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="8" y1="25" x2="65" y2="25" stroke="var(--vehicle-detail)" stroke-width="1.1"/><path d="M65 16h12l6 7v9H65V16Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M69 18.5h7l4 4.5H69v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="82" y="27" width="2.5" height="2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="20" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="20" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="28" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="28" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="75" cy="33" r="3.3" fill="var(--vehicle-wheel)"/><circle cx="75" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Bitruck`,grupo:`Médios`,eixos:4,capKg:22e3,svg:`<rect x="8" y="10" width="57" height="22" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="8" y1="25" x2="65" y2="25" stroke="var(--vehicle-detail)" stroke-width="1.1"/><path d="M65 16h12l6 7v9H65V16Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><path d="M69 18.5h7l4 4.5H69v-4.5Z" fill="var(--vehicle-glass)" stroke="var(--vehicle-line)" stroke-width="1.1"/><rect x="82" y="27" width="2.5" height="2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="19" cy="33" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="19" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="27" cy="33" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="27" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="68" cy="33" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="68" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="76" cy="33" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="76" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Carreta`,grupo:`Pesados`,eixos:5,capKg:26500,svg:`<rect x="6" y="10" width="64" height="20" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="6" y1="30" x2="88" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M72 11h11l5 7v14H72V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M75.5 14h6.5l3.8 5.2H75.5V14Z" fill="var(--vehicle-glass)"/><rect x="85.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="14" cy="33.5" r="3" fill="var(--vehicle-wheel)"/><circle cx="14" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="21" cy="33.5" r="3" fill="var(--vehicle-wheel)"/><circle cx="21" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="28" cy="33.5" r="3" fill="var(--vehicle-wheel)"/><circle cx="28" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="71" cy="33.5" r="3" fill="var(--vehicle-wheel)"/><circle cx="71" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="82" cy="33.5" r="3" fill="var(--vehicle-wheel)"/><circle cx="82" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Carreta LS`,grupo:`Pesados`,eixos:6,capKg:33e3,svg:`<rect x="5" y="10" width="66" height="20" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="5" y1="30" x2="89" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M73 11h11l5 7v14H73V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M76.5 14h6.5l3.8 5.2H76.5V14Z" fill="var(--vehicle-glass)"/><rect x="86.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="13" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="13" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="20" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="20" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="27" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="27" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="66" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="73" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="73" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="83" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="83" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Vanderléia`,grupo:`Pesados`,eixos:6,capKg:37e3,svg:`<rect x="5" y="10" width="66" height="20" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="5" y1="30" x2="89" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M73 11h11l5 7v14H73V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M76.5 14h6.5l3.8 5.2H76.5V14Z" fill="var(--vehicle-glass)"/><rect x="86.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="12" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="12" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="23" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="23" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="34" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="34" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="66" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="73" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="73" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="83" cy="33.5" r="2.9" fill="var(--vehicle-wheel)"/><circle cx="83" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Bitrem`,grupo:`Pesados`,eixos:7,capKg:4e4,svg:`<rect x="4" y="11" width="32" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><rect x="38" y="11" width="33" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="4" y1="30" x2="90" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M74 11h11l5 7v14H74V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M77.5 14h6.5l3.8 5.2H77.5V14Z" fill="var(--vehicle-glass)"/><rect x="87.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="11" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="11" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="18" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="18" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="43" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="43" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="50" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="50" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="67" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="67" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="74" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="74" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="84" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="84" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Carreta 4º eixo`,grupo:`Pesados`,eixos:7,capKg:41e3,svg:`<rect x="5" y="10" width="67" height="20" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="5" y1="30" x2="90" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M74 11h11l5 7v14H74V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M77.5 14h6.5l3.8 5.2H77.5V14Z" fill="var(--vehicle-glass)"/><rect x="87.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="11" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="11" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="18" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="18" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="25" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="25" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="34" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="34" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="67" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="67" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="74" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="74" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="84" cy="33.5" r="2.75" fill="var(--vehicle-wheel)"/><circle cx="84" cy="33.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Bitrenzão`,grupo:`Pesados`,eixos:9,capKg:5e4,svg:`<rect x="3" y="11" width="33" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><rect x="38" y="11" width="34" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="3" y1="30" x2="91" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M75 11h11l5 7v14H75V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M78.5 14h6.5l3.8 5.2H78.5V14Z" fill="var(--vehicle-glass)"/><rect x="88.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="9" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="9" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="15" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="15" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="21" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="21" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="43" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="43" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="49" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="49" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="55" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="55" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="68" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="68" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="74" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="74" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="85" cy="33.8" r="2.5" fill="var(--vehicle-wheel)"/><circle cx="85" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Rodotrem`,grupo:`Pesados`,eixos:9,capKg:5e4,svg:`<rect x="3" y="11" width="31" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="34" y1="26" x2="40" y2="26" stroke="var(--vehicle-line)" stroke-width="1.6"/><rect x="40" y="11" width="32" height="19" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="3" y1="30" x2="91" y2="30" stroke="var(--vehicle-line)" stroke-width="1.5"/><path d="M75 11h11l5 7v14H75V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.4" stroke-linejoin="round"/><path d="M78.5 14h6.5l3.8 5.2H78.5V14Z" fill="var(--vehicle-glass)"/><rect x="88.8" y="26.5" width="2.4" height="2.2" rx="0.6" fill="var(--vehicle-accent)"/><circle cx="9" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="9" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="15" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="15" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="29" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="29" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="36" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="36" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="46" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="46" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="52" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="52" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="68" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="68" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="74" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="74" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/><circle cx="85" cy="33.8" r="2.45" fill="var(--vehicle-wheel)"/><circle cx="85" cy="33.8" r="1.2" fill="var(--vehicle-hub)"/>`}],sd=[{nome:`Caçamba`,grupo:`Abertas`,svg:`<path d="M10 11h54l8 16H14L10 11Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><line x1="25" y1="11" x2="27" y2="27" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="42" y1="11" x2="44" y2="27" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="58" y1="11" x2="60" y2="27" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="12" y1="28.5" x2="76" y2="28.5" stroke="var(--vehicle-line)" stroke-width="1.6"/><circle cx="24" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="24" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="34" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="34" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Grade Baixa`,grupo:`Abertas`,svg:`<rect x="10" y="20" width="64" height="8" rx="1" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="26" y1="20" x2="26" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="42" y1="20" x2="42" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="58" y1="20" x2="58" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><path d="M10 20V14h3v6" fill="var(--vehicle-line)"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Graneleiro`,grupo:`Abertas`,svg:`<rect x="10" y="12" width="64" height="16" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="10" y1="20" x2="74" y2="20" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="26" y1="12" x2="26" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="42" y1="12" x2="42" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><line x1="58" y1="12" x2="58" y2="28" stroke="var(--vehicle-detail)" stroke-width="1.2"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Plataforma`,grupo:`Abertas`,svg:`<rect x="10" y="24" width="66" height="4.5" rx="1" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="10" y1="13" x2="10" y2="25" stroke="var(--vehicle-line)" stroke-width="2.2"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Prancha`,grupo:`Abertas`,svg:`<path d="M8 27h48l6-7h16v4H63l-6 7H8v-4Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="33" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="18" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="26" cy="33" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="26" cy="33" r="1.2" fill="var(--vehicle-hub)"/><circle cx="34" cy="33" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="34" cy="33" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Baú`,grupo:`Fechadas`,svg:`<rect x="10" y="9" width="64" height="19" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="15" y1="14" x2="69" y2="14" stroke="var(--vehicle-body-2)" stroke-width="1"/><line x1="15" y1="23" x2="69" y2="23" stroke="var(--vehicle-body-2)" stroke-width="1"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Baú Frigorífico`,grupo:`Fechadas`,svg:`<rect x="12" y="9" width="62" height="19" rx="1.5" fill="var(--info-bg)" stroke="var(--vehicle-line)" stroke-width="1.6"/><rect x="7" y="11" width="5" height="9" rx="1" fill="var(--vehicle-line)"/><path d="M43 13v10M38 18h10M39.5 14.5l7 7M46.5 14.5l-7 7" stroke="var(--info-solid)" stroke-width="1.3" stroke-linecap="round"/><circle cx="23" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="23" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="32" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="32" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Baú Refrigerado`,grupo:`Fechadas`,svg:`<rect x="12" y="9" width="62" height="19" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><rect x="7" y="11" width="5" height="8" rx="1" fill="var(--vehicle-detail)"/><circle cx="43" cy="18.5" r="4.2" stroke="var(--vehicle-detail)" stroke-width="1.3"/><path d="M43 15.5v6M40 18.5h6" stroke="var(--vehicle-detail)" stroke-width="1.2"/><circle cx="23" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="23" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="32" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="32" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Sider`,grupo:`Fechadas`,svg:`<rect x="10" y="9" width="64" height="19" rx="1.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><path d="M18 11v15M28 11v15M38 11v15M48 11v15M58 11v15M66 11v15" stroke="var(--vehicle-detail)" stroke-width="1.1" stroke-dasharray="2 1.5"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Apenas Cavalo`,grupo:`Especiais`,svg:`<line x1="18" y1="27" x2="54" y2="27" stroke="var(--vehicle-line)" stroke-width="2.2"/><path d="M26 24h12v3H26v-3Z" fill="var(--vehicle-detail)"/><path d="M50 11h14l6 8v9H50V11Z" fill="var(--vehicle-line)" stroke="var(--vehicle-line)" stroke-width="1.5" stroke-linejoin="round"/><path d="M54 14h8l4.5 5.5H54V14Z" fill="var(--vehicle-glass)"/><rect x="66.5" y="23" width="2.8" height="2" rx="0.5" fill="var(--vehicle-accent)"/><circle cx="26" cy="31.5" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="26" cy="31.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="36" cy="31.5" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="36" cy="31.5" r="1.2" fill="var(--vehicle-hub)"/><circle cx="62" cy="31.5" r="3.2" fill="var(--vehicle-wheel)"/><circle cx="62" cy="31.5" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Bug Porta Container`,grupo:`Especiais`,svg:`<rect x="12" y="10" width="60" height="15" rx="1" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.5" stroke-dasharray="3 2"/><rect x="10" y="25" width="66" height="3.5" rx="0.8" fill="var(--vehicle-line)"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="30" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="30" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Cavaqueira`,grupo:`Especiais`,svg:`<path d="M10 10h64v18H10V10Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><path d="M10 15h64M10 21h64M22 10v18M34 10v18M46 10v18M58 10v18" stroke="var(--vehicle-detail)" stroke-width="1"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Cegonheiro`,grupo:`Especiais`,svg:`<line x1="10" y1="27" x2="74" y2="27" stroke="var(--vehicle-line)" stroke-width="2"/><line x1="12" y1="16" x2="72" y2="16" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="14" y1="16" x2="14" y2="27" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="42" y1="16" x2="42" y2="27" stroke="var(--vehicle-line)" stroke-width="1.5"/><line x1="70" y1="16" x2="70" y2="27" stroke="var(--vehicle-line)" stroke-width="1.5"/><rect x="18" y="10" width="16" height="5" rx="2" fill="var(--vehicle-accent)" stroke="var(--vehicle-line)" stroke-width="1"/><rect x="48" y="10" width="16" height="5" rx="2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1"/><rect x="20" y="20" width="16" height="5" rx="2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1"/><circle cx="24" cy="32" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="24" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="33" cy="32" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="33" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="64" cy="32" r="2.8" fill="var(--vehicle-wheel)"/><circle cx="64" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Gaiola`,grupo:`Especiais`,svg:`<rect x="10" y="10" width="64" height="18" rx="1.2" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><path d="M18 10v18M26 10v18M34 10v18M42 10v18M50 10v18M58 10v18M66 10v18M10 19h64" stroke="var(--vehicle-detail)" stroke-width="1.1"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Hopper`,grupo:`Especiais`,svg:`<path d="M10 10h64v10l-12 8h-12l-8-6-8 6H22l-12-8V10Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6" stroke-linejoin="round"/><line x1="42" y1="10" x2="42" y2="22" stroke="var(--vehicle-detail)" stroke-width="1.2"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Munck`,grupo:`Especiais`,svg:`<rect x="10" y="22" width="46" height="6" rx="1" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><path d="M58 27V16l10-7 8 5" stroke="var(--vehicle-line)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="76" y1="14" x2="76" y2="20" stroke="var(--vehicle-accent)" stroke-width="1.8"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="64" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="64" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Silo`,grupo:`Especiais`,svg:`<path d="M12 13c0-3 4-4 8-4h44c4 0 8 1 8 4v6c0 3-4 4-8 4l-6 5H26l-6-5c-4 0-8-1-8-4v-6Z" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><line x1="30" y1="9" x2="30" y2="26" stroke="var(--vehicle-detail)" stroke-width="1.1"/><line x1="54" y1="9" x2="54" y2="26" stroke="var(--vehicle-detail)" stroke-width="1.1"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`},{nome:`Tanque`,grupo:`Especiais`,svg:`<rect x="10" y="11" width="64" height="15" rx="7.5" fill="var(--vehicle-body)" stroke="var(--vehicle-line)" stroke-width="1.6"/><rect x="30" y="8.5" width="6" height="2.5" rx="0.6" fill="var(--vehicle-line)"/><rect x="48" y="8.5" width="6" height="2.5" rx="0.6" fill="var(--vehicle-line)"/><line x1="14" y1="27.5" x2="70" y2="27.5" stroke="var(--vehicle-line)" stroke-width="1.5"/><circle cx="22" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="22" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="31" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="31" cy="32" r="1.2" fill="var(--vehicle-hub)"/><circle cx="66" cy="32" r="3" fill="var(--vehicle-wheel)"/><circle cx="66" cy="32" r="1.2" fill="var(--vehicle-hub)"/>`}],F={rascunho:{label:`Rascunho`,tone:`neutral`},ativa:{label:`Ativa`,tone:`success`},"expira-hoje":{label:`Expira hoje`,tone:`warning`},pausada:{label:`Pausada`,tone:`warning`},acordo:{label:`Acordo confirmado`,tone:`brand`},encerrada:{label:`Encerrada`,tone:`neutral`},expirada:{label:`Expirada`,tone:`danger`}};function cd({status:e}){let t=F[e];return E.jsx(M,{tone:t.tone,children:t.label})}function ld({origin:e,destination:t,originDetail:n,destinationDetail:r,horizontal:i}){return E.jsxs(`dl`,{className:D(`uc-route`,i&&`uc-route--h`),children:[E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`uc-sr`,children:`Coleta`}),E.jsx(`dd`,{children:e}),n&&E.jsx(`dd`,{children:n})]}),E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`uc-sr`,children:`Entrega`}),E.jsx(`dd`,{children:t}),r&&E.jsx(`dd`,{children:r})]})]})}function ud({value:e,advance:t,size:n=`md`}){return E.jsxs(`span`,{className:D(`uc-price`,`uc-price--${n}`),children:[E.jsx(`strong`,{children:e===null?`A combinar`:ha(e)}),t?E.jsxs(`small`,{children:[`Adiant. `,ya(t)]}):null]})}function dd({value:e,count:t}){return E.jsxs(`span`,{className:`uc-rating`,children:[E.jsx(ti,{"aria-hidden":!0}),E.jsxs(`b`,{children:[E.jsx(`span`,{className:`uc-sr`,children:`Nota `}),va(e,1)]}),t!==void 0&&E.jsxs(`small`,{children:[`(`,Ta(t,`avaliação`,`avaliações`),`)`]})]})}function fd({saved:e,onChange:t,label:n}){return E.jsx(`button`,{type:`button`,className:`uc-save`,"aria-pressed":e,"aria-label":`Salvar ${n}`,onClick:()=>t(!e),children:E.jsx(le,{"aria-hidden":!0})})}function pd({freight:e,view:t=`driver`,href:n,postedAt:r,saved:i,onSavedChange:a,footer:o,headingLevel:s=3}){let c=_o(),l=`h${s}`,u=E.jsx(l,{children:n?E.jsx(c,{href:n,children:e.cargo}):e.cargo}),d=t===`driver`;return E.jsxs(`article`,{className:D(`uc-freight`,`uc-freight--${t}`),children:[E.jsxs(`header`,{children:[d?E.jsx(ud,{value:e.price,advance:e.advance}):E.jsxs(`div`,{children:[E.jsxs(`p`,{children:[E.jsx(`b`,{className:`uc-freight-code`,children:e.code}),e.status&&E.jsx(cd,{status:e.status})]}),u]}),d?E.jsxs(`div`,{className:`uc-freight-meta`,children:[r&&E.jsx(`small`,{children:r}),a&&E.jsx(fd,{saved:!!i,onChange:a,label:`${e.cargo}, ${e.origin} a ${e.destination}`})]}):E.jsxs(`div`,{className:`uc-freight-value`,children:[E.jsx(ud,{value:e.price}),E.jsx(`small`,{children:ga(e.weightKg)})]})]}),E.jsx(ld,{origin:e.origin,destination:e.destination,originDetail:_a(e.distanceKm),destinationDetail:d?E.jsx(`b`,{children:ga(e.weightKg)}):e.pickupDate&&`Coleta ${xa(e.pickupDate)}`}),d&&u,!!e.specs?.length&&E.jsxs(`p`,{className:`uc-freight-specs`,children:[E.jsx(ui,{"aria-hidden":!0}),e.specs.join(` · `)]}),(o||d&&e.company)&&E.jsx(`footer`,{children:o??(e.company&&E.jsxs(E.Fragment,{children:[E.jsx(dc,{tone:`soft`,name:e.company.name}),e.company.rating!==void 0&&E.jsx(dd,{value:e.company.rating})]}))})]})}var md=new Map([...od.map(e=>[e.nome,{svg:e.svg,box:`0 0 96 42`}]),...sd.map(e=>[e.nome,{svg:e.svg,box:`0 0 88 40`}])]);function hd({name:e,width:t=84}){let n=md.get(e);return n?E.jsx(`svg`,{className:`uc-vehicle`,width:t,viewBox:n.box,fill:`none`,"aria-hidden":!0,dangerouslySetInnerHTML:{__html:n.svg}}):null}function gd({kind:e=`vehicle`,value:t,defaultValue:n=[],onChange:r}){let i=h.useId(),[a,o]=yo(t,n,r),s=e===`vehicle`?od:sd,c=[...new Set(s.map(e=>e.grupo))];return E.jsx(`div`,{className:`uc-picker`,children:c.map(e=>E.jsxs(`fieldset`,{children:[E.jsx(`legend`,{className:`uc-label`,children:e}),E.jsx(`div`,{children:s.filter(t=>t.grupo===e).map(e=>E.jsxs(`label`,{children:[E.jsx(`input`,{type:`checkbox`,name:i,checked:a.includes(e.nome),onChange:t=>o(t.target.checked?[...a,e.nome]:a.filter(t=>t!==e.nome))}),E.jsx(`span`,{className:`uc-picker-check`,"aria-hidden":!0,children:E.jsx(he,{})}),E.jsx(hd,{name:e.nome,width:78}),E.jsx(`b`,{children:e.nome.replace(` (até 650 kg)`,``)}),e.eixos&&e.capKg&&E.jsxs(`small`,{children:[e.eixos,` eixos · `,ga(e.capKg)]})]},e.nome))})]},e))})}function _d(e,t,n=30){let r=wa(e,t);return r<0?`vencido`:r<=n?`a-vencer`:`aprovado`}var vd={pendente:{label:`Falta enviar`,tone:`neutral`,Icon:dt},"em-analise":{label:`Em análise`,tone:`info`,Icon:dt},aprovado:{label:`Aprovado`,tone:`success`,Icon:lt},recusado:{label:`Recusado`,tone:`danger`,Icon:_t},"a-vencer":{label:`A vencer`,tone:`warning`,Icon:pt},vencido:{label:`Vencido`,tone:`danger`,Icon:_t}};function yd({name:e,state:t,expires:n,reason:r,action:i,now:a}){let{label:o,tone:s,Icon:c}=vd[t],l=n?wa(n,a):null,u=l===null||!n?null:l<0?`Venceu em ${xa(n)}`:l===0?`Vence hoje`:t===`a-vencer`?`Vence em ${Ta(l,`dia`)} (${xa(n)})`:`Válido até ${xa(n)}`;return E.jsxs(`div`,{className:D(`uc-doc`,`uc-tone--${s}`),children:[E.jsx(c,{"aria-hidden":!0}),E.jsxs(`div`,{children:[E.jsxs(`p`,{children:[E.jsx(`b`,{children:e}),E.jsx(M,{tone:s,children:o})]}),u&&E.jsx(`small`,{children:u}),r&&E.jsx(`small`,{children:r})]}),i]})}function bd({score:e,count:t,verified:n}){return E.jsxs(`div`,{className:`uc-reputation`,children:[E.jsxs(`div`,{children:[E.jsx(`strong`,{children:va(e,1)}),E.jsx(`span`,{className:`uc-stars`,role:`img`,"aria-label":`Nota ${va(e,1)} de 5`,children:E.jsx(`i`,{style:{width:`${e/5*100}%`}})}),E.jsx(`small`,{children:Ta(t,`avaliação`,`avaliações`)})]}),n&&E.jsxs(`span`,{className:`uc-verified`,children:[E.jsx(he,{"aria-hidden":!0}),`Verificado`]})]})}function xd({price:e,advance:t,action:n}){return E.jsxs(`div`,{className:`uc-pricebar`,children:[E.jsxs(`div`,{children:[E.jsx(`span`,{children:`Valor do frete`}),E.jsx(ud,{value:e,advance:t,size:`lg`})]}),n]})}var Sd=n({Accordion:()=>Es,Alert:()=>ss,AnimatedLogo:()=>rl,ApiError:()=>rd,Avatar:()=>dc,BODYWORKS:()=>sd,BRAZIL_STATES:()=>ru,Badge:()=>M,BarcodeScanner:()=>du,BottomNav:()=>Cs,BrazilMap:()=>iu,Breadcrumb:()=>tc,Button:()=>O,Card:()=>A,Carousel:()=>ol,CategoryCard:()=>pl,ChatComposer:()=>el,ChatThread:()=>Ec,Checkbox:()=>Eo,ChipGroup:()=>rs,ColumnChart:()=>xc,Combobox:()=>To,CommandSearch:()=>lc,ConfirmDialog:()=>ps,ConfirmProvider:()=>xu,ContactList:()=>yu,CookieBanner:()=>ys,DataTable:()=>fc,DatePicker:()=>Tl,DateRangePicker:()=>El,DayList:()=>tu,DocumentCard:()=>yd,DocumentSigner:()=>uu,DownloadList:()=>vc,DropdownMenu:()=>nc,EventCalendar:()=>eu,FREIGHT_STATUS:()=>F,FileUpload:()=>as,Footer:()=>ws,FreightCard:()=>pd,FreightStatusBadge:()=>cd,Funnel:()=>hc,Input:()=>k,KanbanBoard:()=>su,KpiCard:()=>pc,KpiGrid:()=>mc,LOGO_ANIMATIONS:()=>nl,LineChart:()=>wc,LinkList:()=>oc,LoadingProvider:()=>wu,LocationMap:()=>au,Logo:()=>bs,MASKS:()=>to,Modal:()=>fs,NewsList:()=>fl,NoticeBar:()=>sl,OfflineBar:()=>vs,OnThisPage:()=>uc,OrgChart:()=>N,PageHeader:()=>j,Pagination:()=>ic,PhotoGallery:()=>cl,Price:()=>ud,PriceBar:()=>xd,ProportionBar:()=>Cc,RadioGroup:()=>es,RankingChart:()=>Sc,Rating:()=>dd,ReportForm:()=>vu,Reputation:()=>bd,RichTextEditor:()=>hu,RoleGate:()=>bo,RouteLine:()=>ld,SaveButton:()=>fd,SearchInput:()=>ns,SearchPage:()=>gu,Select:()=>wo,SessionProvider:()=>ed,Sidebar:()=>Ss,SignaturePad:()=>lu,Skeleton:()=>gs,SortControl:()=>ac,SortableList:()=>ou,Spinner:()=>hs,Splash:()=>il,StateBox:()=>_s,StatusList:()=>gc,Steps:()=>ec,SystemBrand:()=>al,Tabs:()=>Ts,Textarea:()=>Co,Timeline:()=>_c,ToastProvider:()=>us,Toggle:()=>ts,Tooltip:()=>ms,Topbar:()=>xs,TreeView:()=>cu,UbiProvider:()=>go,VEHICLES:()=>od,VariationChart:()=>Tc,VehicleIcon:()=>hd,VehiclePicker:()=>gd,VideoGallery:()=>dl,VideoPlayer:()=>ul,createApi:()=>ad,daysUntil:()=>wa,documentStateFromExpiry:()=>_d,formatAccessKey:()=>fo,formatBoolean:()=>io,formatCEP:()=>ca,formatCNPJ:()=>oa,formatCPF:()=>aa,formatDate:()=>xa,formatDateTime:()=>Sa,formatDistance:()=>_a,formatMoney:()=>ha,formatNumber:()=>va,formatPercent:()=>ya,formatPhone:()=>sa,formatPlate:()=>la,formatRelative:()=>Ca,formatWeight:()=>ga,initials:()=>Ea,isValidAccessKey:()=>po,isValidCNPJ:()=>fa,isValidCPF:()=>da,isValidPlate:()=>pa,maskCPF:()=>ua,monthWeeks:()=>Sl,normalizeText:()=>eo,onlyDigits:()=>ao,onlyLetters:()=>oo,orElse:()=>co,pageWindow:()=>rc,parseBRDate:()=>ro,parseDate:()=>ba,plural:()=>Ta,properName:()=>lo,safeUrl:()=>uo,sanitizeHtml:()=>mu,toISODate:()=>no,truncateText:()=>so,useCommandShortcut:()=>sc,useConfirm:()=>Su,useDismiss:()=>vo,useLoading:()=>Tu,usePageTitle:()=>nd,useSession:()=>td,useToast:()=>ds,videoSource:()=>ll}),Cd={name:`@ubi-cargas/components`,version:`0.2.0`,private:!0,description:`Biblioteca de componentes React do UBI Cargas`,type:`module`,sideEffects:[`*.css`],files:[`dist`,`tokens`],exports:{".":{types:`./dist/types/index.d.ts`,import:`./dist/index.js`},"./format":{types:`./dist/types/format.d.ts`,import:`./dist/format.js`},"./tokens":{types:`./dist/types/tokens.d.ts`,import:`./dist/tokens.js`},"./styles.css":`./dist/styles.css`,"./tokens.css":`./dist/tokens.css`,"./tailwind.css":`./dist/tailwind.css`,"./marca/*":`./dist/marca/*`},scripts:{dev:`vite`,tokens:`node scripts/build-tokens.mjs`,typecheck:`tsc --noEmit`,test:`vitest run`,build:`npm run tokens && vite build --config vite.lib.config.ts && tsc -p tsconfig.build.json && node scripts/copy-css.mjs`,package:`npm run build && npm pack`,"build:docs":`npm run tokens && vite build`,"build:prototipo":`npm run tokens && vite build --mode prototipo && node scripts/prototipo.mjs`,check:`npm run tokens && npm run typecheck && npm run test`},peerDependencies:{react:`>=18.3`,"react-dom":`>=18.3`},dependencies:{"lucide-react":`^1.96.0`},devDependencies:{"@fontsource/inter":`^5.3.2`,"@testing-library/react":`^16.3.3`,"@testing-library/user-event":`^14.6.15`,"@types/node":`^26.6.12`,"@types/react":`^19.3.4`,"@types/react-dom":`^19.3.0`,"@vitejs/plugin-react":`^6.4.0`,"axe-core":`^4.14.1`,jsdom:`^31.3.0`,react:`^19.3.1`,"react-dom":`^19.3.1`,typescript:`^7.1.2`,vite:`^8.4.5`,vitest:`^5.1.2`}},wd=n({DateBasic:()=>Td,DaysBasic:()=>tf,EventsBasic:()=>ef,LocationBasic:()=>rf,MapStates:()=>nf,RangeBasic:()=>Ed});function Td(){let[e,t]=h.useState(`2026-12-28`);return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(Tl,{required:!0,label:`Data de coleta`,value:e,onChange:t,hint:`Digite ou escolha no calendário`}),E.jsx(Tl,{label:`Entrega até`,min:e,hint:`Não aceita data antes da coleta`})]})}function Ed(){let[e,t]=h.useState({from:`2026-12-01`,to:`2026-12-23`});return E.jsx(`div`,{style:{maxWidth:320},children:E.jsx(El,{label:`Período do relatório`,value:e,onChange:t})})}function ef(){let[e,t]=h.useState(``);return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(eu,{label:`Agenda de coletas`,defaultDate:`2026-12-28`,onEventClick:e=>t(e.title),events:[{id:`1`,title:`Coleta UBI-4829`,date:`2026-12-28`,time:`07:00`,detail:`Soja, Dourados a Paranaguá`},{id:`2`,title:`Coleta UBI-4840`,date:`2026-12-28`,time:`13:30`,detail:`Milho, Maracaju a Santos`},{id:`3`,title:`CNH de João vence`,date:`2026-12-30`,tone:`warning`},{id:`4`,title:`Entrega UBI-4831`,date:`2026-12-24`,time:`16:00`,tone:`success`},{id:`5`,title:`Coleta cancelada`,date:`2026-12-10`,time:`08:00`,tone:`danger`}]}),e&&E.jsxs(`p`,{role:`status`,children:[`Aberto: `,e]})]})}function tf(){return E.jsx(tu,{label:`Documentos a vencer`,items:[{id:`1`,date:`2026-12-30`,title:`João Pereira`,detail:`CNH`,aside:E.jsx(M,{tone:`warning`,children:`7 dias`})},{id:`2`,date:`2026-12-30`,title:`Bitrem ABC-1D23`,detail:`CRLV-e`,aside:E.jsx(M,{tone:`warning`,children:`7 dias`})},{id:`3`,date:`2027-01-08`,title:`Ana Lima`,detail:`RNTRC`},{id:`4`,date:`2027-01-21`,title:`Carlos Souza`,detail:`CNH`}]})}function nf(){let[e,t]=h.useState(`MS`);return E.jsx(iu,{label:`Fretes por estado de coleta`,value:e,onChange:t,format:e=>Ta(e,`frete`),values:{MS:142,MT:188,PR:97,SP:121,GO:76,RS:54,SC:38,MG:61,BA:33,TO:18,MA:12}})}function rf(){return E.jsx(`div`,{style:{maxWidth:520},children:E.jsx(au,{title:`Porto de Paranaguá`,address:`Paranaguá, PR`,lat:-25.5025,lng:-48.5158})})}var af=n({LogoAnimatedOnce:()=>cf,LogoAnimations:()=>sf,LogoAsSpinner:()=>lf,SplashBasic:()=>uf,SystemBrands:()=>df}),of={estrada:[`Estrada`,`A pista sobe pelo U até o horizonte e o nome chega em seguida.`,`Abertura, login`],montagem:[`Montagem`,`Cada letra entra por um lado e CARGAS sobe uma a uma.`,`Abertura, vídeo`],chegada:[`Chegada`,`A marca entra em velocidade e freia, como um caminhão no pátio.`,`Frete aceito, topo do site`],revelacao:[`Revelação`,`O U aparece grande no centro, vai para o lugar e revela o nome.`,`Abertura, vídeo`],letreiro:[`Letreiro`,`As letras caem uma a uma, com um pequeno quique.`,`Topo do sistema`],foco:[`Foco`,`A marca sai do desfoque enquanto as letras se juntam.`,`Abertura, vídeo`],carimbo:[`Carimbo`,`A marca desce e se fixa com um tremor curto.`,`Acordo confirmado, comprovante`],tracado:[`Traçado`,`O contorno é desenhado e depois recebe a cor.`,`Apresentação`],onda:[`Onda`,`Uma onda passa pelas letras, sem perder a leitura.`,`Espera longa`],farol:[`Farol`,`Uma luz amarela cruza a marca de tempos em tempos.`,`Carregando dados`],carregando:[`Carregando`,`Só o símbolo. A pista corre sem parar dentro do U.`,`No lugar do giro comum`],pulso:[`Pulso`,`O símbolo pulsa e solta duas ondas.`,`Conectando, sincronizando`]};function sf(){let[e,t]=h.useState(0),[n,r]=h.useState([`loop`]),[i,a]=h.useState([`claro`]),o=i[0]===`verde`;return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{size:`sm`,iconLeft:E.jsx(mr,{"aria-hidden":!0}),onClick:()=>t(e+1),children:`Reproduzir todas`}),E.jsx(rs,{single:!0,label:`Repetição`,value:n,onChange:r,options:[{value:`loop`,label:`Em loop`},{value:`uma`,label:`Uma vez`}]}),E.jsx(rs,{single:!0,label:`Fundo`,value:i,onChange:a,options:[{value:`claro`,label:`Do tema`},{value:`verde`,label:`Verde`}]})]}),E.jsx(`div`,{className:`uc-grid`,children:Object.keys(nl).map(t=>E.jsx(A,{headingLevel:3,title:of[t][0],subtitle:of[t][1],footer:E.jsxs(`small`,{children:[of[t][2],` · `,nl[t]?`${(nl[t]/1e3).toLocaleString(`pt-BR`)} s`:`contínua`]}),children:E.jsx(`div`,{style:{display:`grid`,placeItems:`center`,height:150,borderRadius:8,overflow:`hidden`,background:o?`var(--surface-institutional)`:`var(--surface-secondary)`},children:E.jsx(rl,{variant:t,tone:o?`dark`:`auto`,height:86,loop:n[0]===`loop`},`${e}-${n[0]}`)})},t))})]})}function cf(){let[e,t]=h.useState(!1);return E.jsxs(`div`,{className:`uc-row`,style:{gap:24},children:[E.jsx(rl,{variant:`chegada`,height:64,onFinish:()=>t(!0)}),E.jsx(`span`,{role:`status`,children:e?`Animação concluída`:`Animando`})]})}function lf(){return E.jsxs(`div`,{className:`uc-row`,style:{gap:32},children:[E.jsx(rl,{variant:`carregando`,height:56,label:`Carregando fretes`}),E.jsx(rl,{variant:`pulso`,height:56,label:`Conectando ao WhatsApp`}),E.jsx(rl,{variant:`carregando`,height:24,label:`Enviando`})]})}function uf(){let[e,t]=h.useState(!0),[n,r]=h.useState(0);return h.useEffect(()=>{if(!e)return;if(n>=100){let e=setTimeout(()=>t(!1),700);return()=>clearTimeout(e)}let i=setTimeout(()=>r(n+4),130);return()=>clearTimeout(i)},[e,n]),E.jsxs(`div`,{style:{position:`relative`,height:340,borderRadius:10,overflow:`hidden`,display:`grid`,placeItems:`center`,background:`var(--surface-primary)`},children:[E.jsx(O,{variant:`outline`,onClick:()=>{r(0),t(!0)},children:`Abrir de novo`}),E.jsx(il,{contained:!0,open:e,progress:n,message:`Buscando seus fretes`})]})}function df(){let e=E.jsx(bs,{src:`./marca/SVG/principal.svg`,srcOnDark:`./marca/SVG/branca.svg`,height:44});return E.jsxs(`div`,{className:`uc-row`,style:{gap:48,alignItems:`flex-start`},children:[E.jsx(al,{logo:e,name:`Admin`,description:`Cadastros e auditoria`}),E.jsx(al,{logo:e,name:`Financeiro`}),E.jsx(al,{stacked:!0,logo:E.jsx(rl,{variant:`letreiro`,height:84}),name:`Portal da transportadora`,description:`Entre para publicar fretes`})]})}var ff=n({AvatarBasic:()=>mf,BadgeTones:()=>pf,ChatBasic:()=>tp,ColumnsBasic:()=>Cf,ColumnsStacked:()=>wf,DownloadBasic:()=>Sf,FunnelBasic:()=>yf,KpiBasic:()=>vf,LineBasic:()=>ep,ProportionBasic:()=>Ef,RankingBasic:()=>Tf,StatusListBasic:()=>bf,TableBasic:()=>gf,TableStates:()=>_f,TimelineBasic:()=>xf});function pf(){return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(M,{children:`Rascunho`}),E.jsx(M,{tone:`brand`,children:`Acordo confirmado`}),E.jsx(M,{tone:`accent`,children:`Destaque`}),E.jsx(M,{tone:`success`,children:`Ativa`}),E.jsx(M,{tone:`warning`,children:`A vencer`}),E.jsx(M,{tone:`danger`,children:`Vencido`}),E.jsx(M,{tone:`info`,children:`Em análise`}),E.jsx(M,{tone:`whatsapp`,children:`WhatsApp`}),E.jsx(M,{tone:`ai`,children:`Gerado por IA`})]})}function mf(){return E.jsxs(`div`,{className:`uc-row`,style:{gap:24},children:[E.jsx(dc,{name:`João Pereira`,detail:`Motorista, Dourados`}),E.jsx(dc,{tone:`soft`,name:`AgroSul Logística`}),E.jsx(dc,{imageOnly:!0,name:`Marina Souza`})]})}var hf=[{codigo:`UBI-4829`,carga:`Soja a granel`,rota:`Dourados, MS a Paranaguá, PR`,coleta:`2026-12-28`,valor:15800,situacao:`ativa`},{codigo:`UBI-4831`,carga:`Fertilizante`,rota:`Paranaguá, PR a Rondonópolis, MT`,coleta:`2026-12-23`,valor:18200,situacao:`expira-hoje`},{codigo:`UBI-4836`,carga:`Celulose`,rota:`Três Lagoas, MS a Santos, SP`,coleta:`2027-01-04`,valor:9400,situacao:`acordo`}];function gf(){let[e,t]=h.useState([]);return E.jsx(A,{flush:!0,children:E.jsx(fc,{caption:`Fretes publicados`,rows:hf,rowKey:e=>e.codigo,selected:e,onSelectedChange:t,columns:[{key:`codigo`,header:`Código`,nowrap:!0,sortValue:e=>e.codigo},{key:`carga`,header:`Carga`,sortValue:e=>e.carga},{key:`rota`,header:`Rota`},{key:`coleta`,header:`Coleta`,sortValue:e=>e.coleta,render:e=>xa(e.coleta)},{key:`situacao`,header:`Situação`,render:e=>E.jsx(cd,{status:e.situacao})},{key:`valor`,header:`Valor`,align:`right`,nowrap:!0,sortValue:e=>e.valor,render:e=>ha(e.valor)}]})})}function _f(){return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(fc,{caption:`Carregando`,loading:!0,rows:[],columns:[],rowKey:()=>``}),E.jsx(fc,{caption:`Sem fretes`,rows:[],columns:[],rowKey:()=>``})]})}function vf(){return E.jsxs(mc,{children:[E.jsx(pc,{hero:!0,label:`Fretes fechados no mês`,value:`38`,detail:`6 a mais que em novembro`}),E.jsx(pc,{label:`Ativos`,value:`24`,detail:`3 expiram hoje`}),E.jsx(pc,{label:`Tempo até o primeiro interesse`,value:`42 min`,detail:`Média de 30 dias`,aside:E.jsx(oi,{"aria-hidden":!0})})]})}function yf(){return E.jsx(hc,{steps:[{label:`Visualizaram`,value:1240},{label:`Abriram`,value:412},{label:`Interessados`,value:96},{label:`Acordos`,value:38}]})}function bf(){return E.jsx(gc,{items:[{id:`1`,title:`João Pereira`,description:`CNH enviada há 2 h`,badge:E.jsx(M,{tone:`info`,children:`Em análise`}),action:E.jsx(O,{size:`sm`,variant:`outline`,children:`Analisar`})},{id:`2`,title:`Transportes Aurora`,description:`RNTRC conferido`,badge:E.jsx(M,{tone:`success`,children:`Aprovado`})}]})}function xf(){return E.jsx(_c,{items:[{id:`1`,title:`Acordo confirmado`,time:`22/12, 09:10`,description:`AgroSul Logística e João Pereira`},{id:`2`,title:`Carregamento concluído`,time:`23/12, 14:25`},{id:`3`,title:`Em viagem`,time:`agora`,description:`Perto de Londrina, PR`,state:`current`},{id:`4`,title:`Entrega em Paranaguá`,time:`previsão 25/12`,state:`pending`}]})}function Sf(){return E.jsx(vc,{items:[{name:`Contrato de frete UBI-4829`,detail:`PDF, 240 KB`,href:`#/contrato`},{name:`Comprovante de entrega`,detail:`PDF, 1,1 MB`,href:`#/comprovante`}]})}function Cf(){return E.jsx(xc,{label:`Fretes fechados por mês`,series:[`Fretes`],data:[{label:`jul`,values:[22]},{label:`ago`,values:[27]},{label:`set`,values:[25]},{label:`out`,values:[31]},{label:`nov`,values:[32]},{label:`dez`,values:[38]}]})}function wf(){return E.jsx(xc,{label:`Fretes por canal`,series:[`App`,`WhatsApp`,`Web`],data:[{label:`set`,values:[12,9,4]},{label:`out`,values:[15,10,6]},{label:`nov`,values:[17,9,6]},{label:`dez`,values:[21,11,6]}]})}function Tf(){return E.jsx(Sc,{label:`Rotas com mais fretes`,data:[{label:`Dourados a Paranaguá`,value:142},{label:`Três Lagoas a Santos`,value:97},{label:`Campo Grande a São Paulo`,value:88},{label:`Rondonópolis a Santos`,value:61}]})}function Ef(){return E.jsx(Cc,{label:`Origem dos interessados`,parts:[{label:`App`,value:55},{label:`WhatsApp`,value:29},{label:`Web`,value:16}]})}function ep(){return E.jsx(wc,{label:`Valor médio por frete`,format:e=>ha(e),data:[{label:`jul`,value:11200},{label:`ago`,value:11900},{label:`set`,value:11500},{label:`out`,value:12800},{label:`nov`,value:13100},{label:`dez`,value:14300}]})}function tp(){let[e,t]=h.useState([{id:`1`,from:`system`,text:`Conversa sobre o frete UBI-4829`},{id:`2`,from:`in`,author:`João Pereira`,text:`Boa tarde! Ainda precisa de graneleiro para segunda?`,time:`14:02`},{id:`3`,from:`ai`,text:`Precisa sim. O carregamento é das 7h às 16h. Você já tem lona?`,time:`14:02`,status:`lida`}]);return E.jsxs(A,{flush:!0,children:[E.jsx(Ec,{label:`Conversa com João Pereira`,messages:e}),E.jsx(el,{suggestions:[`Confirmar horário de carregamento`,`Pedir foto do CRLV-e`],onSend:n=>t([...e,{id:String(e.length+1),from:`out`,text:n,time:`14:05`,status:`enviada`}])})]})}var np=n({AlertAction:()=>ip,AlertTones:()=>rp,ConfirmBasic:()=>cp,CookieBasic:()=>hp,ModalBasic:()=>op,ModalVariants:()=>sp,OfflineBasic:()=>mp,SkeletonBasic:()=>dp,SpinnerBasic:()=>up,StateEmpty:()=>fp,StateOthers:()=>pp,ToastBasic:()=>ap,TooltipBasic:()=>lp});function rp(){return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(ss,{tone:`info`,title:`Frete em análise`,children:`A publicação leva até 10 minutos.`}),E.jsx(ss,{tone:`success`,title:`Documento aprovado`,children:`Sua CNH vale até 14/08/2029.`}),E.jsx(ss,{tone:`warning`,title:`CRLV-e vence em 12 dias`,children:`Envie o novo documento para não perder fretes.`}),E.jsx(ss,{tone:`danger`,title:`Não foi possível publicar`,children:`Informe a cidade de entrega e tente de novo.`}),E.jsx(ss,{tone:`ai`,title:`Texto sugerido por IA`,children:`Revise antes de publicar.`})]})}function ip(){let[e,t]=h.useState(!0);return e?E.jsx(ss,{tone:`warning`,title:`3 fretes expiram hoje`,action:E.jsx(O,{size:`sm`,variant:`outline`,children:`Renovar`}),onClose:()=>t(!1)}):E.jsx(O,{size:`sm`,variant:`ghost`,onClick:()=>t(!0),children:`Mostrar aviso de novo`})}function ap(){let e=ds();return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`outline`,onClick:()=>e(`Frete UBI-4829 publicado`),children:`Sucesso`}),E.jsx(O,{variant:`outline`,onClick:()=>e(`Frete pausado`,{action:{label:`Desfazer`,onClick:()=>e(`Frete ativo de novo`)}}),children:`Com ação`}),E.jsx(O,{variant:`outline`,onClick:()=>e(`Não foi possível salvar. Confira a conexão.`,{tone:`danger`}),children:`Erro`})]})}function op(){let[e,t]=h.useState(!1);return E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,onClick:()=>t(!0),children:`Ajustar valor`}),E.jsx(fs,{open:e,onClose:()=>t(!1),title:`Ajustar valor do frete`,description:`Os interessados serão avisados.`,footer:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,onClick:()=>t(!1),children:`Cancelar`}),E.jsx(O,{onClick:()=>t(!1),children:`Salvar valor`})]}),children:E.jsx(k,{label:`Novo valor`,prefix:`R$`,defaultValue:`15.800`,inputMode:`numeric`})})]})}function sp(){let[e,t]=h.useState(null);return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`outline`,onClick:()=>t(`drawer`),children:`Gaveta lateral (painel)`}),E.jsx(O,{variant:`outline`,onClick:()=>t(`sheet`),children:`Folha inferior (app)`}),E.jsx(fs,{open:e!==null,variant:e??`drawer`,onClose:()=>t(null),title:`Filtros`,footer:E.jsx(O,{onClick:()=>t(null),children:`Ver 24 fretes`}),children:E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(k,{label:`Origem`}),E.jsx(k,{label:`Destino`})]})})]})}function cp(){let[e,t]=h.useState(!1),n=ds();return E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`danger-outline`,onClick:()=>t(!0),children:`Encerrar frete`}),E.jsx(ps,{danger:!0,open:e,title:`Encerrar o frete UBI-4829?`,confirmLabel:`Encerrar frete`,onClose:()=>t(!1),onConfirm:()=>{t(!1),n(`Frete encerrado`)},children:`Os 8 motoristas interessados serão avisados. Não dá para reabrir.`})]})}function lp(){return E.jsx(ms,{content:`Percentual pago antes da viagem`,children:E.jsx(O,{variant:`ghost`,iconOnly:!0,"aria-label":`O que é adiantamento`,children:E.jsx(Tt,{"aria-hidden":!0})})})}function up(){return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(hs,{label:`Buscando fretes`}),E.jsx(O,{loading:!0,children:`Publicando`})]})}function dp(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(gs,{lines:4}),E.jsx(gs,{height:92})]})}function fp(){return E.jsx(_s,{icon:E.jsx(hd,{name:`Carreta LS`,width:120}),title:`Nenhum frete nesta rota`,action:E.jsx(O,{variant:`outline`,children:`Limpar filtros`}),children:`Amplie a região ou ative o aviso para receber novas cargas.`})}function pp(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(_s,{kind:`error`,title:`Não foi possível carregar os fretes`,action:E.jsx(O,{size:`sm`,variant:`outline`,iconLeft:E.jsx(ur,{"aria-hidden":!0}),children:`Tentar de novo`})}),E.jsx(_s,{kind:`offline`,title:`Você está sem internet`,children:`Os fretes salvos continuam disponíveis.`}),E.jsx(_s,{kind:`not-found`,title:`Página não encontrada`,action:E.jsx(O,{size:`sm`,href:`#/`,children:`Ir para o início`})})]})}function mp(){return E.jsx(vs,{updatedAt:`14:32`,onRetry:()=>void 0})}function hp(){let[e,t]=h.useState(``);return e?E.jsx(`p`,{role:`status`,children:e}):E.jsx(ys,{policyHref:`#/`,onDecide:e=>t(`Medição: ${e.analytics?`sim`:`não`}. Marketing: ${e.marketing?`sim`:`não`}.`)})}var gp=n({ButtonDestructive:()=>om,ButtonSizes:()=>I,ButtonStates:()=>L,ButtonVariants:()=>_p,CheckboxBasic:()=>R,ChipsBasic:()=>rm,ComboboxMultiple:()=>Tp,ComboboxSingle:()=>wp,InputBasic:()=>vp,InputError:()=>bp,InputMasks:()=>yp,RadioBasic:()=>Ep,RadioCards:()=>em,SearchBasic:()=>nm,SelectBasic:()=>Sp,TextareaBasic:()=>xp,ToggleBasic:()=>tm,UploadBasic:()=>im,UploadMultiple:()=>am});function _p(){return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{children:`Publicar frete`}),E.jsx(O,{variant:`outline`,children:`Salvar rascunho`}),E.jsx(O,{variant:`ghost`,children:`Cancelar`}),E.jsx(O,{variant:`accent`,children:`Destacar frete`}),E.jsx(O,{variant:`whatsapp`,iconLeft:E.jsx(_n,{"aria-hidden":!0}),children:`Chamar no WhatsApp`}),E.jsx(O,{variant:`danger-outline`,children:`Encerrar`}),E.jsx(O,{variant:`danger`,children:`Encerrar frete`})]})}function I(){return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{size:`xs`,children:`Extra pequeno`}),E.jsx(O,{size:`sm`,children:`Pequeno`}),E.jsx(O,{children:`Médio`}),E.jsx(O,{size:`lg`,children:`Grande (app)`})]})}function L(){let[e,t]=h.useState(!1);return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{iconLeft:E.jsx(or,{"aria-hidden":!0}),children:`Novo frete`}),E.jsx(O,{variant:`outline`,iconRight:E.jsx(ne,{"aria-hidden":!0}),children:`Continuar`}),E.jsx(O,{variant:`outline`,iconOnly:!0,"aria-label":`Editar frete`,children:E.jsx(er,{"aria-hidden":!0})}),E.jsx(O,{loading:e,onClick:()=>{t(!0),setTimeout(()=>t(!1),1800)},children:`Salvar`}),E.jsx(O,{disabled:!0,children:`Indisponível`})]})}function vp(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(k,{label:`Cidade de coleta`,placeholder:`Campo Grande, MS`,required:!0}),E.jsx(k,{label:`Valor do frete`,prefix:`R$`,inputMode:`numeric`,hint:`Deixe vazio para “A combinar”`}),E.jsx(k,{label:`Distância`,suffix:`km`,inputMode:`numeric`,defaultValue:`1.014`}),E.jsx(k,{label:`Data de coleta`,type:`date`})]})}function yp(){let[e,t]=h.useState(`12.ABC.345/01DE-35`);return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(k,{label:`CNPJ`,mask:`cnpj`,value:e,onChange:e=>t(e.target.value),error:e&&!fa(e)?`Confira o CNPJ: os dígitos finais não batem`:void 0,hint:`Aceita o formato com letras`}),E.jsx(k,{label:`CPF`,mask:`cpf`,placeholder:`000.000.000-00`}),E.jsx(k,{label:`WhatsApp`,mask:`telefone`,placeholder:`(67) 00000-0000`}),E.jsx(k,{label:`CEP`,mask:`cep`,placeholder:`00000-000`}),E.jsx(k,{label:`Placa`,mask:`placa`,placeholder:`ABC-1D23`})]})}function bp(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(k,{label:`E-mail`,type:`email`,defaultValue:`contato@`,error:`Complete o e-mail, como nome@empresa.com.br`}),E.jsx(k,{label:`Código do frete`,value:`UBI-4829`,disabled:!0,hint:`Gerado na publicação`})]})}function xp(){return E.jsx(Co,{label:`Observações da carga`,maxLength:280,hint:`Horário de carregamento, exigências do pátio`,defaultValue:`Carregamento das 7h às 16h. Apresentar CNH e CRLV na portaria.`})}function Sp(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(wo,{label:`Tipo de carga`,placeholder:`Selecione`,options:[{value:`graos`,label:`Grãos`},{value:`fertilizante`,label:`Fertilizante`},{value:`refrigerada`,label:`Refrigerada`}]}),E.jsx(wo,{label:`Forma de pagamento`,placeholder:`Selecione`,required:!0,error:`Escolha como o motorista será pago`,options:[{value:`pix`,label:`Pix`},{value:`conta`,label:`Depósito em conta`}]})]})}var Cp=[{value:`cgr`,label:`Campo Grande, MS`},{value:`dou`,label:`Dourados, MS`},{value:`tls`,label:`Três Lagoas, MS`},{value:`ron`,label:`Rondonópolis, MT`},{value:`sts`,label:`Santos, SP`},{value:`png`,label:`Paranaguá, PR`}];function wp(){return E.jsx(To,{label:`Cidade de entrega`,options:Cp,placeholder:`Digite a cidade`,hint:`A busca ignora acentos`})}function Tp(){let[e,t]=h.useState([`cgr`,`dou`]);return E.jsx(To,{multiple:!0,label:`Cidades de interesse`,options:Cp,value:e,onChange:t})}function R(){let[e,t]=h.useState([`lona`]),n=[{id:`lona`,nome:`Lona`},{id:`rastreador`,nome:`Rastreador`},{id:`cintas`,nome:`Cintas`}];return E.jsxs(`div`,{children:[E.jsx(Eo,{label:`Todas as exigências`,checked:e.length===n.length,indeterminate:e.length>0&&e.length<n.length,onChange:e=>t(e.target.checked?n.map(e=>e.id):[])}),n.map(n=>E.jsx(Eo,{label:n.nome,checked:e.includes(n.id),onChange:r=>t(r.target.checked?[...e,n.id]:e.filter(e=>e!==n.id))},n.id))]})}function Ep(){return E.jsx(es,{label:`Quem paga o pedágio?`,defaultValue:`empresa`,options:[{value:`empresa`,label:`Transportadora`},{value:`motorista`,label:`Motorista`,description:`Informe no anúncio`}]})}function em(){return E.jsx(es,{cards:!0,label:`Tipo de carga`,defaultValue:`completa`,options:[{value:`completa`,label:`Carga completa`,description:`Ocupa o veículo inteiro`},{value:`complemento`,label:`Complemento`,description:`Divide espaço com outra carga`}]})}function tm(){let[e,t]=h.useState(!0);return E.jsxs(`div`,{children:[E.jsx(ts,{label:`Receber fretes no WhatsApp`,description:`Só cargas compatíveis com seu veículo`,checked:e,onChange:t}),E.jsx(ts,{label:`Mostrar meu telefone`,description:`Liberado depois do acordo`,disabled:!0})]})}function nm(){let[e,t]=h.useState(`soja`);return E.jsx(ns,{label:`Buscar por carga, rota ou código`,value:e,onChange:t})}function rm(){return E.jsx(rs,{label:`Filtrar fretes`,defaultValue:[`compativel`],options:[{value:`compativel`,label:`Compatíveis`},{value:`perto`,label:`Perto de mim`},{value:`adiantamento`,label:`Com adiantamento`},{value:`hoje`,label:`Coleta hoje`}]})}function im(){return E.jsx(as,{label:`CRLV-e do cavalo`,accept:`.pdf,image/*`,hint:`PDF ou foto, até 10 MB`})}function am(){return E.jsx(as,{multiple:!0,label:`Fotos do veículo`,accept:`image/*`,maxSizeMB:5,hint:`Frente, laterais e traseira, até 5 MB cada`})}function om(){return E.jsx(O,{variant:`danger-outline`,size:`sm`,iconLeft:E.jsx(ii,{"aria-hidden":!0}),children:`Excluir rascunho`})}var sm=n({DocumentsAll:()=>ym,FreightCompany:()=>lm,FreightDriver:()=>cm,PickerBodywork:()=>vm,PickerVehicle:()=>_m,PriceBarBasic:()=>xm,PriceBasic:()=>pm,RatingBasic:()=>mm,ReputationBasic:()=>bm,RoleBasic:()=>Sm,RouteHorizontal:()=>fm,RouteVertical:()=>dm,SaveBasic:()=>hm,StatusAll:()=>um,VehicleIcons:()=>gm}),z={code:`UBI-4829`,cargo:`Soja a granel`,origin:`Dourados, MS`,destination:`Paranaguá, PR`,distanceKm:1014,weightKg:37e3,price:15800,advance:70,specs:[`Bitrem`,`Graneleiro`,`Lona`],status:`ativa`,pickupDate:`2026-12-28`,company:{name:`AgroSul Logística`,rating:4.8}};function cm(){let[e,t]=h.useState(!0);return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(pd,{freight:z,href:`#/frete/UBI-4829`,postedAt:`há 14 min`,saved:e,onSavedChange:t,headingLevel:4}),E.jsx(pd,{freight:{...z,code:`UBI-4836`,cargo:`Celulose em fardos`,origin:`Três Lagoas, MS`,destination:`Santos, SP`,distanceKm:690,price:null,advance:void 0,specs:[`Carreta LS`,`Sider`],company:{name:`Transportes Aurora`,rating:4.6}},href:`#/frete/UBI-4836`,postedAt:`há 2 h`,headingLevel:4})]})}function lm(){return E.jsx(`div`,{className:`uc-grid`,children:E.jsx(pd,{view:`company`,freight:z,href:`#/frete/UBI-4829`,headingLevel:4,footer:E.jsxs(E.Fragment,{children:[E.jsx(dc,{tone:`soft`,name:`Marina Souza`}),E.jsx(O,{size:`xs`,variant:`outline`,children:`8 interessados`})]})})})}function um(){return E.jsx(`div`,{className:`uc-row`,children:Object.keys(F).map(e=>E.jsx(cd,{status:e},e))})}function dm(){return E.jsx(ld,{origin:`Dourados, MS`,destination:`Paranaguá, PR`,originDetail:`1.014 km`,destinationDetail:`Coleta 28/12/2026`})}function fm(){return E.jsx(ld,{horizontal:!0,origin:`Dourados, MS`,destination:`Paranaguá, PR`})}function pm(){return E.jsxs(`div`,{className:`uc-row`,style:{gap:28},children:[E.jsx(ud,{value:15800,advance:70}),E.jsx(ud,{value:null}),E.jsx(ud,{size:`lg`,value:9450.5})]})}function mm(){return E.jsxs(`div`,{className:`uc-row`,style:{gap:28},children:[E.jsx(dd,{value:4.8,count:214}),E.jsx(dd,{value:5,count:1})]})}function hm(){let[e,t]=h.useState(!1);return E.jsx(fd,{saved:e,onChange:t,label:`Soja, Dourados a Paranaguá`})}function gm(){return E.jsx(`div`,{className:`uc-row`,style:{gap:22},children:od.slice(3,11).map(e=>E.jsxs(`figure`,{style:{textAlign:`center`},children:[E.jsx(hd,{name:e.nome}),E.jsx(`figcaption`,{children:e.nome})]},e.nome))})}function _m(){let[e,t]=h.useState([`Bitrem`]);return E.jsx(gd,{value:e,onChange:t})}function vm(){return E.jsx(gd,{kind:`bodywork`,defaultValue:[`Graneleiro`]})}function ym(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(yd,{name:`CNH`,state:`aprovado`,expires:`2029-08-14`}),E.jsx(yd,{name:`CRLV-e`,state:_d(`2027-01-04`,new Date(2026,11,23)),expires:`2027-01-04`,now:new Date(2026,11,23),action:E.jsx(O,{size:`sm`,variant:`outline`,children:`Atualizar`})}),E.jsx(yd,{name:`RNTRC`,state:`em-analise`}),E.jsx(yd,{name:`Comprovante de residência`,state:`recusado`,reason:`Foto cortada. Envie a página inteira.`,action:E.jsx(O,{size:`sm`,variant:`outline`,children:`Reenviar`})})]})}function bm(){return E.jsx(`div`,{style:{maxWidth:420},children:E.jsx(bd,{score:4.8,count:214,verified:!0})})}function xm(){return E.jsx(`div`,{style:{maxWidth:390},children:E.jsx(xd,{price:15800,advance:70,action:E.jsx(O,{size:`lg`,block:!0,variant:`whatsapp`,children:`Tenho interesse`})})})}function Sm(){let[e,t]=h.useState(`operador`);return E.jsxs(`div`,{className:`uc-row`,children:[E.jsxs(O,{variant:`outline`,onClick:()=>t(e===`admin`?`operador`:`admin`),children:[`Perfil: `,e]}),E.jsx(bo,{role:e,allow:[`admin`],fallback:`Sem acesso à exclusão`,children:E.jsx(O,{variant:`danger-outline`,children:`Excluir transportadora`})})]})}var Cm=n({AccordionBasic:()=>oh,BottomNavBasic:()=>rh,BreadcrumbBasic:()=>lh,CardBasic:()=>wm,CommandBasic:()=>mh,FooterBasic:()=>ih,LinkListBasic:()=>ph,LogoBasic:()=>Em,MenuBasic:()=>uh,PageHeaderBasic:()=>Tm,PageHeaderSimple:()=>gh,PaginationBasic:()=>dh,SidebarBasic:()=>nh,SortBasic:()=>fh,StepsBasic:()=>sh,StepsCompact:()=>ch,TabsBasic:()=>ah,TocBasic:()=>hh,TopbarInstitutional:()=>th,TopbarLight:()=>eh});function wm(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(A,{headingLevel:4,title:`Contato do frete`,subtitle:`Visível após o interesse`,action:E.jsx(O,{size:`xs`,variant:`ghost`,children:`Editar`}),footer:E.jsx(`small`,{children:`Atualizado há 14 min`}),children:`Marina Souza, (67) 99999-0000`}),E.jsx(A,{headingLevel:4,surface:`secondary`,title:`Bloco recuado`,children:`Para agrupar dentro de outro cartão.`}),E.jsx(A,{headingLevel:4,surface:`attention`,title:`Pendência`,children:`Falta enviar o comprovante de residência.`})]})}function Tm(){return E.jsx(j,{title:`Meus fretes`,subtitle:`24 ativos, 3 expiram hoje`,breadcrumb:E.jsx(tc,{items:[{label:`Painel`,href:`#/`},{label:`Meus fretes`}]}),actions:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,children:`Importar planilha`}),E.jsx(O,{children:`Publicar frete`})]})})}function Em(){return E.jsxs(`div`,{className:`uc-row`,style:{gap:24},children:[E.jsx(bs,{src:`./marca/SVG/principal.svg`,srcOnDark:`./marca/SVG/branca.svg`}),E.jsx(`div`,{style:{background:`var(--surface-institutional)`,padding:14,borderRadius:8},children:E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`})})]})}function eh(){return E.jsx(xs,{logo:E.jsx(bs,{src:`./marca/SVG/principal.svg`,srcOnDark:`./marca/SVG/branca.svg`}),items:[{label:`Painel`,href:`#/a`,active:!0},{label:`Fretes`,href:`#/b`},{label:`Interessados`,href:`#/c`,badge:8}],end:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`ghost`,iconOnly:!0,"aria-label":`Avisos`,children:E.jsx(se,{"aria-hidden":!0})}),E.jsx(dc,{imageOnly:!0,name:`Marina Souza`})]})})}function th(){return E.jsx(xs,{tone:`institutional`,logo:E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`}),items:[{label:`Visão geral`,href:`#/a`,active:!0},{label:`Motoristas`,href:`#/b`}]})}function nh(){return E.jsx(`div`,{style:{maxWidth:240},children:E.jsx(Ss,{label:`Menu do admin`,groups:[{label:`Operação`,items:[{label:`Visão geral`,href:`#/a`,icon:E.jsx(Ct,{"aria-hidden":!0}),active:!0},{label:`Fretes`,href:`#/b`,icon:E.jsx(ui,{"aria-hidden":!0})},{label:`Documentos`,href:`#/c`,icon:E.jsx(ht,{"aria-hidden":!0}),badge:12}]},{label:`Cadastros`,items:[{label:`Motoristas`,href:`#/d`,icon:E.jsx(vi,{"aria-hidden":!0})},{label:`Transportadoras`,href:`#/e`,icon:E.jsx(de,{"aria-hidden":!0})}]}]})})}function rh(){return E.jsx(`div`,{style:{maxWidth:390},children:E.jsx(Cs,{items:[{label:`Fretes`,href:`#/a`,icon:E.jsx(vr,{"aria-hidden":!0}),active:!0},{label:`Salvos`,href:`#/b`,icon:E.jsx(le,{"aria-hidden":!0})},{label:`Avisos`,href:`#/c`,icon:E.jsx(se,{"aria-hidden":!0}),badge:3},{label:`Perfil`,href:`#/d`,icon:E.jsx(gi,{"aria-hidden":!0})}]})})}function ih(){return E.jsx(ws,{logo:E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`,height:56}),legal:`UBI Cargas. Todos os direitos reservados.`,groups:[{title:`Motorista`,links:[{label:`Buscar fretes`,href:`#/a`},{label:`Baixar o app`,href:`#/b`}]},{title:`Transportadora`,links:[{label:`Publicar frete`,href:`#/c`},{label:`Planos`,href:`#/d`}]}]})}function ah(){return E.jsx(Ts,{label:`Situação dos fretes`,tabs:[{id:`ativos`,label:`Ativos`,count:24,content:`Fretes visíveis para motoristas.`},{id:`pausados`,label:`Pausados`,count:2,content:`Fretes fora da busca até você reativar.`},{id:`encerrados`,label:`Encerrados`,content:`Histórico dos últimos 12 meses.`}]})}function oh(){return E.jsx(Es,{single:!0,items:[{id:`1`,title:`Quando recebo o adiantamento?`,content:`Depois do carregamento, conforme o combinado no anúncio.`,open:!0},{id:`2`,title:`Quais documentos preciso enviar?`,content:`CNH com EAR, CRLV-e de cada veículo e RNTRC ativo.`},{id:`3`,title:`Posso cancelar um acordo?`,content:`Sim. Avise a transportadora pelo app antes da coleta.`}]})}function sh(){return E.jsx(ec,{current:1,steps:[`Carga`,`Rota`,`Veículo`,`Valor`,`Revisão`]})}function ch(){return E.jsx(`div`,{style:{maxWidth:340},children:E.jsx(ec,{compact:!0,current:2,steps:[`Dados pessoais`,`CNH`,`Veículo`,`Regiões`]})})}function lh(){return E.jsx(tc,{items:[{label:`Painel`,href:`#/`},{label:`Fretes`,href:`#/fretes`},{label:`UBI-4829`}]})}function uh(){return E.jsx(nc,{trigger:E.jsx(w,{"aria-hidden":!0}),buttonProps:{iconOnly:!0,"aria-label":`Ações do frete UBI-4829`},items:[{label:`Duplicar`,icon:E.jsx(et,{"aria-hidden":!0}),onSelect:()=>void 0},{label:`Pausar`,icon:E.jsx(Cn,{"aria-hidden":!0}),onSelect:()=>void 0},`separator`,{label:`Encerrar`,icon:E.jsx(ii,{"aria-hidden":!0}),danger:!0,onSelect:()=>void 0}]})}function dh(){let[e,t]=h.useState(6),[n,r]=h.useState(10);return E.jsx(ic,{page:e,pageSize:n,total:248,onPageChange:t,pageSizes:[10,25,50],onPageSizeChange:e=>{r(e),t(1)}})}function fh(){let[e,t]=h.useState({by:`valor`,asc:!1});return E.jsx(ac,{value:e.by,ascending:e.asc,onChange:(e,n)=>t({by:e,asc:n}),options:[{value:`valor`,label:`Valor do frete`},{value:`distancia`,label:`Distância`},{value:`coleta`,label:`Data de coleta`}]})}function ph(){return E.jsx(oc,{items:[{label:`Meus veículos`,description:`2 cadastrados`,href:`#/a`,icon:E.jsx(ui,{"aria-hidden":!0})},{label:`Documentos`,description:`1 a vencer`,href:`#/b`,icon:E.jsx(ht,{"aria-hidden":!0})},{label:`Preferências`,href:`#/c`,icon:E.jsx(Sr,{"aria-hidden":!0})}]})}function mh(){let[e,t]=h.useState(!1),[n,r]=h.useState(``);return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`outline`,iconLeft:E.jsx(vr,{"aria-hidden":!0}),onClick:()=>t(!0),children:`Buscar no painel`}),n,E.jsx(lc,{open:e,onClose:()=>t(!1),placeholder:`Buscar frete, motorista ou página`,onSelect:e=>r(`Abrir: ${e}`),items:[{id:`UBI-4829`,label:`UBI-4829`,description:`Soja, Dourados a Paranaguá`,group:`Frete`},{id:`motoristas`,label:`Motoristas`,group:`Página`},{id:`documentos`,label:`Documentos em análise`,group:`Página`,keywords:`cnh crlv`}]})]})}function hh(){return E.jsx(`div`,{style:{maxWidth:220},children:E.jsx(uc,{items:[{id:`toc-carga`,label:`Carga`},{id:`toc-rota`,label:`Rota`},{id:`toc-valor`,label:`Valor`}]})})}function gh(){return E.jsx(j,{title:`Documentos`,subtitle:`Envie e acompanhe a validade`,actions:E.jsx(O,{variant:`outline`,iconLeft:E.jsx(ee,{"aria-hidden":!0}),children:`Baixar todos`})})}var _h=n({CarouselAuto:()=>xh,CarouselCards:()=>bh,CarouselImages:()=>yh,CategoryBasic:()=>tg,NewsBasic:()=>eg,NoticeBasic:()=>Sh,PhotosBasic:()=>Ch,PhotosSelect:()=>wh,VideoBasic:()=>Th,VideosBasic:()=>Eh}),vh=[{id:`1`,src:`./exemplos/foto-1.svg`,alt:`Bitrem na estrada`,title:`Lateral direita`,detail:`Enviada em 22/12`},{id:`2`,src:`./exemplos/foto-2.svg`,alt:`Carreta LS na estrada`,title:`Lateral esquerda`,detail:`Enviada em 22/12`},{id:`3`,src:`./exemplos/foto-3.svg`,alt:`Truck na estrada`,title:`Frente`,detail:`Enviada em 21/12`},{id:`4`,src:`./exemplos/foto-4.svg`,alt:`Rodotrem na estrada`,title:`Traseira`,detail:`Enviada em 21/12`}];function yh(){return E.jsx(ol,{label:`Fotos do veículo`,items:vh.map(e=>({id:e.id,content:E.jsx(`img`,{src:e.src,alt:e.alt,style:{aspectRatio:`16 / 7`}})}))})}function bh(){return E.jsx(ol,{perView:3,label:`Dicas para o motorista`,items:[`Complete seu perfil`,`Envie o CRLV-e`,`Ative os avisos`,`Informe suas regiões`,`Peça avaliação`].map((e,t)=>({id:e,content:E.jsx(A,{headingLevel:3,title:e,subtitle:`Dica ${t+1} de 5`,children:`Perfis completos recebem mais propostas.`})}))})}function xh(){return E.jsx(ol,{autoPlay:4e3,label:`Destaques`,items:vh.slice(0,3).map(e=>({id:e.id,content:E.jsx(`img`,{src:e.src,alt:e.alt,style:{aspectRatio:`16 / 6`}})}))})}function Sh(){return E.jsx(sl,{items:[{id:`1`,text:`Manutenção no domingo, das 2h às 4h`,detail:`O app do motorista continua funcionando`},{id:`2`,text:`Novo: ajuste o valor sem republicar o frete`,detail:`Disponível no portal`,href:`#/novidade`},{id:`3`,text:`CNPJ com letras já é aceito no cadastro`}]})}function Ch(){return E.jsx(cl,{label:`Fotos do veículo`,items:vh})}function wh(){let[e,t]=h.useState([`2`]);return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(cl,{label:`Fotos para excluir`,items:vh,selected:e,onSelectedChange:t}),E.jsx(`div`,{children:E.jsxs(O,{variant:`danger-outline`,size:`sm`,disabled:!e.length,children:[`Excluir `,Ta(e.length,`foto`)]})})]})}function Th(){return E.jsx(`div`,{style:{maxWidth:560},children:E.jsx(ul,{src:`https://www.youtube.com/watch?v=aqz-KE-bpKQ`,title:`Vídeo de demonstração (Big Buck Bunny, Blender)`,poster:`./exemplos/foto-1.svg`,duration:`10:34`})})}function Eh(){return E.jsx(dl,{label:`Ajuda em vídeo`,items:[`Como publicar um frete`,`Como enviar documentos`,`Como conectar o WhatsApp`].map((e,t)=>({id:e,title:e,src:`https://youtu.be/aqz-KE-bpKQ`,detail:`Demonstração`,duration:[`2:40`,`1:55`,`3:10`][t],poster:`./exemplos/foto-${t+4}.svg`}))})}function eg(){return E.jsx(fl,{items:[{id:`1`,title:`Safra aumenta a procura por graneleiros em Dourados`,summary:`Fretes para Paranaguá lideram as buscas da semana.`,date:`2026-12-21`,href:`#/noticia/1`,image:`./exemplos/foto-1.svg`,source:`UBI Cargas`},{id:`2`,title:`Como preparar o caminhão para a viagem de fim de ano`,summary:`Pneus, freios e documentos que valem a conferência.`,date:`2026-12-18`,href:`#/noticia/2`,image:`./exemplos/foto-2.svg`}]})}function tg(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(pl,{featured:!0,title:`Buscar fretes`,description:`Cargas compatíveis com seu veículo e sua região.`,href:`#/fretes`,icon:E.jsx(ui,{}),meta:`1.240 abertos`}),E.jsx(pl,{title:`Documentos`,description:`CNH, CRLV-e e RNTRC, com aviso de vencimento.`,href:`#/documentos`,icon:E.jsx(ht,{}),meta:`1 a vencer`}),E.jsx(pl,{title:`Transportadoras`,description:`Empresas verificadas e avaliadas.`,href:`#/empresas`,icon:E.jsx(vi,{}),meta:`86 empresas`})]})}var ng=n({ContactsBasic:()=>gg,KanbanBasic:()=>ig,OrgBasic:()=>og,ReportBasic:()=>hg,RichBasic:()=>ug,ScannerBasic:()=>lg,SearchPageBasic:()=>mg,SignatureBasic:()=>sg,SignerBasic:()=>cg,SortableBasic:()=>rg,TableColumns:()=>pg,TableTree:()=>fg,TreeBasic:()=>ag,TreeIcons:()=>_g,VariationBasic:()=>dg});function rg(){let[e,t]=h.useState([{id:`a`,label:`Dourados, MS`},{id:`b`,label:`Maringá, PR`},{id:`c`,label:`Ponta Grossa, PR`},{id:`d`,label:`Paranaguá, PR`}]);return E.jsx(`div`,{style:{maxWidth:420},children:E.jsx(ou,{label:`Paradas da rota`,items:e,onReorder:n=>t(n.map(t=>e.find(e=>e.id===t)))})})}function ig(){let[e,t]=h.useState({João:`novos`,Ana:`novos`,Carlos:`conversa`,Rita:`acordo`});return E.jsx(su,{label:`Negociações do frete`,onMove:(n,r)=>t({...e,[n]:r}),columns:[{id:`novos`,title:`Interessados`},{id:`conversa`,title:`Em conversa`},{id:`acordo`,title:`Acordo`}].map(t=>({...t,items:Object.keys(e).filter(n=>e[n]===t.id).map(e=>({id:e,label:e,content:E.jsxs(E.Fragment,{children:[E.jsx(`b`,{children:e}),E.jsx(`small`,{children:`Bitrem graneleiro`})]})}))}))})}function ag(){let[e,t]=h.useState(`ms`);return E.jsx(`div`,{style:{maxWidth:380},children:E.jsx(cu,{label:`Regiões de atuação`,selected:e,onSelect:t,defaultOpen:[`co`],nodes:[{id:`co`,label:`Centro-Oeste`,icon:E.jsx(yt,{"aria-hidden":!0}),meta:`406`,children:[{id:`ms`,label:`Mato Grosso do Sul`,meta:`142`},{id:`mt`,label:`Mato Grosso`,meta:`188`},{id:`go`,label:`Goiás`,meta:`76`}]},{id:`sul`,label:`Sul`,icon:E.jsx(yt,{"aria-hidden":!0}),meta:`189`,children:[{id:`pr`,label:`Paraná`,meta:`97`},{id:`rs`,label:`Rio Grande do Sul`,meta:`54`},{id:`sc`,label:`Santa Catarina`,meta:`38`}]}]})})}function og(){return E.jsx(N,{label:`Equipe da transportadora`,root:{id:`1`,name:`Marina Souza`,role:`Diretora`,children:[{id:`2`,name:`Paulo Reis`,role:`Operação`,children:[{id:`4`,name:`Bia Nunes`,role:`Publicação`},{id:`5`,name:`Leo Castro`,role:`Atendimento`}]},{id:`3`,name:`Carla Dias`,role:`Financeiro`}]}})}function sg(){let[e,t]=h.useState(!1);return E.jsxs(`div`,{style:{maxWidth:520},children:[E.jsx(lu,{label:`Assinatura de quem recebeu a carga`,onChange:e=>t(!!e)}),E.jsx(`p`,{role:`status`,children:e?`Assinatura registrada`:`Sem assinatura`})]})}function cg(){let[e,t]=h.useState([{id:`1`,name:`Contrato de frete UBI-4829`,detail:`PDF, 240 KB`,href:`#/contrato`},{id:`2`,name:`Termo de responsabilidade`,detail:`PDF, 90 KB`,href:`#/termo`},{id:`3`,name:`Cadastro do veículo`,detail:`Assinado em 20/12`,href:`#/cadastro`,signed:!0}]);return E.jsx(uu,{documents:e,onSign:n=>t(e.map(e=>n.includes(e.id)?{...e,signed:!0,detail:`Assinado agora`}:{...e,signed:!!e.signed}))})}function lg(){let[e,t]=h.useState(``);return E.jsxs(`div`,{className:`uc-stack`,style:{maxWidth:560},children:[E.jsx(du,{label:`Chave do CT-e`,onDetect:t,validate:e=>po(e)?void 0:`A chave tem 44 números e termina com um dígito que confere os outros`}),e&&E.jsxs(`p`,{role:`status`,children:[`Lida: `,E.jsx(`b`,{className:`uc-num`,children:fo(e)})]})]})}function ug(){return E.jsx(hu,{label:`Descrição da vaga`,hint:`Negrito, listas e links. O resto é removido ao colar.`,defaultValue:`<p>Carga <strong>paletizada</strong>, com:</p><ul><li>Lona obrigatória</li><li>Rastreador ativo</li></ul>`})}function dg(){return E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(Tc,{label:`Fretes fechados`,max:40,from:{label:`nov`,value:32},to:{label:`dez`,value:38}}),E.jsx(Tc,{label:`Cancelamentos`,max:40,lowerIsBetter:!0,from:{label:`nov`,value:9},to:{label:`dez`,value:5}}),E.jsx(Tc,{label:`Publicados`,max:40,from:{label:`nov`,value:36},to:{label:`dez`,value:31}})]})}function fg(){return E.jsx(A,{flush:!0,children:E.jsx(fc,{caption:`Fretes por transportadora`,rows:[{nome:`AgroSul Logística`,peso:111e3,valor:47400,itens:[{nome:`UBI-4829`,peso:37e3,valor:15800},{nome:`UBI-4840`,peso:74e3,valor:31600}]},{nome:`Transportes Aurora`,peso:28e3,valor:9400,itens:[{nome:`UBI-4836`,peso:28e3,valor:9400}]}],rowKey:e=>e.nome,getChildren:e=>e.itens,columns:[{key:`nome`,header:`Transportadora`,sortValue:e=>e.nome},{key:`peso`,header:`Peso`,align:`right`,sortValue:e=>e.peso,render:e=>ga(e.peso)},{key:`valor`,header:`Valor`,align:`right`,sortValue:e=>e.valor,render:e=>ha(e.valor)}]})})}function pg(){return E.jsx(fc,{columnPicker:!0,caption:`Motoristas`,rowKey:e=>e.nome,rows:[{nome:`João Pereira`,veiculo:`Bitrem`,cidade:`Dourados, MS`,nota:`4,9`},{nome:`Ana Lima`,veiculo:`Carreta LS`,cidade:`Maringá, PR`,nota:`4,7`}],columns:[{key:`nome`,header:`Nome`},{key:`veiculo`,header:`Veículo`},{key:`cidade`,header:`Cidade`},{key:`nota`,header:`Nota`,align:`right`}]})}function mg(){let[e,t]=h.useState(``),[n,r]=h.useState(``),i=[{nome:`João Pereira`,cidade:`Dourados, MS`},{nome:`Ana Lima`,cidade:`Maringá, PR`},{nome:`Carlos Souza`,cidade:`Campo Grande, MS`}].filter(e=>e.nome.toLowerCase().includes(n.toLowerCase()));return E.jsxs(gu,{title:`Motoristas`,subtitle:`Cadastros da sua região`,total:i.length,itemName:`motorista`,actions:E.jsx(O,{variant:`outline`,children:`Exportar`}),filters:E.jsxs(E.Fragment,{children:[E.jsx(k,{label:`Nome`,value:e,onChange:e=>t(e.target.value)}),E.jsx(wo,{label:`Situação`,placeholder:`Todas`,options:[{value:`ok`,label:`Aprovado`},{value:`an`,label:`Em análise`}]})]}),moreFilters:E.jsxs(E.Fragment,{children:[E.jsx(k,{label:`Cidade`}),E.jsx(Tl,{label:`Cadastrado desde`})]}),onFilter:()=>r(e),onClear:()=>{t(``),r(``)},children:[i.length?E.jsx(A,{flush:!0,children:E.jsx(fc,{caption:`Motoristas`,rows:i,rowKey:e=>e.nome,columns:[{key:`nome`,header:`Nome`},{key:`cidade`,header:`Cidade`}]})}):E.jsx(_s,{title:`Nenhum motorista com esse nome`}),E.jsx(ic,{page:1,pageSize:10,total:i.length,onPageChange:()=>void 0})]})}function hg(){let e=ds(),[t,n]=h.useState(!1);return E.jsxs(vu,{title:`Fretes fechados`,description:`Valores, rotas e motoristas do período.`,loading:t,onGenerate:t=>{n(!0),setTimeout(()=>{n(!1),e(`Relatório em ${t.toUpperCase()} pronto`)},1200)},children:[E.jsx(Tl,{label:`De`,defaultValue:`2026-12-01`}),E.jsx(Tl,{label:`Até`,defaultValue:`2026-12-23`})]})}function gg(){return E.jsx(yu,{label:`Contatos da operação`,contacts:[{id:`1`,name:`Bia Nunes`,role:`Publicação de fretes`,group:`Operação`,phone:`6733330001`},{id:`2`,name:`Leo Castro`,role:`Atendimento`,group:`Operação`,phone:`67999990002`,whatsapp:!0},{id:`3`,name:`Carla Dias`,role:`Pagamentos`,group:`Financeiro`,phone:`6733330003`}]})}function _g(){return E.jsx(`div`,{style:{maxWidth:380},children:E.jsx(cu,{label:`Cadastros`,defaultOpen:[`e`],nodes:[{id:`e`,label:`AgroSul Logística`,icon:E.jsx(de,{"aria-hidden":!0}),children:[{id:`m`,label:`João Pereira`,icon:E.jsx(gi,{"aria-hidden":!0}),children:[{id:`v`,label:`Bitrem ABC-1D23`,icon:E.jsx(ui,{"aria-hidden":!0})}]}]}]})})}var vg=n({ApiClient:()=>Tg,ConfirmHook:()=>bg,DateFormats:()=>n_,DocumentFormats:()=>e_,LoadingHook:()=>Sg,SessionHook:()=>wg,TextFormats:()=>r_,TitleHook:()=>Eg,ValueFormats:()=>t_});function yg(){let e=Su(),[t,n]=h.useState(``);return E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`danger-outline`,onClick:async()=>n(await e({title:`Encerrar o frete UBI-4829?`,message:`Os interessados serão avisados.`,confirmLabel:`Encerrar frete`,danger:!0})?`Encerrado`:`Mantido`),children:`Encerrar frete`}),E.jsx(`span`,{role:`status`,children:t})]})}function bg(){return E.jsx(xu,{children:E.jsx(yg,{})})}function xg(){let{track:e,busy:t}=Tu();return E.jsx(O,{variant:`outline`,disabled:t,onClick:()=>e(new Promise(e=>setTimeout(e,2e3)),`Sincronizando fretes`),children:t?`Sincronizando`:`Sincronizar`})}function Sg(){return E.jsx(wu,{children:E.jsx(xg,{})})}function Cg(){let{user:e,can:t,signOut:n}=td();return e?E.jsxs(`div`,{className:`uc-row`,children:[E.jsxs(`span`,{children:[e.name,`, `,e.company]}),t(`admin`)&&E.jsx(O,{size:`sm`,variant:`outline`,children:`Gerenciar equipe`}),E.jsx(O,{size:`sm`,variant:`ghost`,onClick:n,children:`Sair`})]}):E.jsx(`span`,{role:`status`,children:`Sessão encerrada`})}function wg(){let[e,t]=h.useState(!0);return E.jsx(ed,{user:e?{id:`1`,name:`Marina Souza`,company:`AgroSul Logística`,roles:[`admin`]}:null,onSignOut:()=>t(!1),children:E.jsx(Cg,{})})}function Tg(){let[e,t]=h.useState(`403`),[n,r]=h.useState(``);return E.jsxs(`div`,{className:`uc-stack`,style:{maxWidth:420},children:[E.jsx(wo,{label:`O servidor responde`,value:e,onChange:e=>t(e.target.value),options:[[`200`,`200, tudo certo`],[`401`,`401, sessão vencida`],[`403`,`403, sem acesso`],[`404`,`404, não existe`],[`409`,`409, mudou no meio`],[`500`,`500, falha`]].map(([e,t])=>({value:e,label:t}))}),E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{onClick:async()=>{let t=ad({baseUrl:`/api`,fetch:async()=>new Response(`{"fretes":24}`,{status:Number(e)})});try{r(`Resposta: ${(await t.get(`/resumo`)).fretes} fretes`)}catch(e){r(e.message)}},children:`Chamar`}),E.jsx(`span`,{role:`status`,children:n})]})]})}function Eg(){let[e,t]=h.useState(0);return nd(`Interessados`,e),E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`outline`,onClick:()=>t(e+1),children:`Chegou um interessado`}),E.jsxs(`span`,{children:[`Veja o título da aba: `,e?`(${e}) `:``,`Interessados · UBI Cargas`]})]})}function e_(){let[e,t]=h.useState(`52998224725`),n=[[`formatCPF`,aa(e),da(e)],[`maskCPF`,ua(e)||`precisa de 11 números`,null],[`formatCNPJ`,oa(e),fa(e)],[`formatPlate`,la(e),pa(e)],[`formatAccessKey`,fo(e),po(e)]];return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(k,{label:`Digite um documento`,value:e,onChange:e=>t(e.target.value),hint:`CPF, CNPJ com ou sem letras, placa ou chave de CT-e`}),E.jsx(`ul`,{className:`uc-statuslist`,children:n.map(([e,t,n])=>E.jsx(`li`,{children:E.jsxs(`div`,{children:[E.jsx(`p`,{children:E.jsx(`b`,{children:t})}),E.jsxs(`small`,{children:[e,n===null?``:n?`, válido`:`, não é válido`]})]})},e))})]})}function t_(){let[e,t]=h.useState(`15800`),n=Number(ao(e))||0;return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(k,{label:`Digite um número`,value:e,inputMode:`numeric`,onChange:e=>t(e.target.value)}),E.jsx(`ul`,{className:`uc-statuslist`,children:[[`formatMoney`,ha(n)],[`formatWeight`,ga(n)],[`formatDistance`,_a(n)],[`plural(n, 'frete')`,Ta(n,`frete`)],[`formatPhone`,sa(e)],[`formatCEP`,ca(e)]].map(([e,t])=>E.jsx(`li`,{children:E.jsxs(`div`,{children:[E.jsx(`p`,{children:E.jsx(`b`,{children:t})}),E.jsx(`small`,{children:e})]})},e))})]})}function n_(){let e=new Date(2026,11,23,16,40);return E.jsx(`ul`,{className:`uc-statuslist`,children:[[`formatDate('2026-12-28')`,xa(`2026-12-28`)],[`formatDateTime(agora)`,Sa(e)],[`formatRelative, 14 minutos antes`,Ca(new Date(2026,11,23,16,26),e)],[`formatRelative, ontem`,Ca(new Date(2026,11,22,16,0),e)],[`daysUntil('2027-01-04')`,`${wa(`2027-01-04`,e)} dias`]].map(([e,t])=>E.jsx(`li`,{children:E.jsxs(`div`,{children:[E.jsx(`p`,{children:E.jsx(`b`,{children:t})}),E.jsx(`small`,{children:e})]})},e))})}function r_(){let[e,t]=h.useState(`JOÃO DA SILVA 3º, motorista de bitrem graneleiro`);return E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(k,{label:`Digite um texto`,value:e,onChange:e=>t(e.target.value)}),E.jsx(`ul`,{className:`uc-statuslist`,children:[[`properName`,lo(e)],[`truncateText(texto, 24)`,so(e,24)],[`onlyLetters`,oo(e)],[`onlyDigits`,ao(e)],[`orElse`,co(e)],[`formatBoolean(texto !== "")`,io(e!==``)],[`safeUrl`,uo(e)]].map(([e,t])=>E.jsx(`li`,{children:E.jsxs(`div`,{children:[E.jsx(`p`,{children:E.jsx(`b`,{children:t||`(vazio)`})}),E.jsx(`small`,{children:e})]})},e))})]})}var i_=n({AgendaERelatorios:()=>p_,AppDoMotorista:()=>c_,CentralDeConversas:()=>f_,DetalheDoFrete:()=>u_,ListaDeFretes:()=>o_,Login:()=>l_,PublicarFrete:()=>s_,SitePublico:()=>d_}),a_=[{code:`UBI-4829`,cargo:`Soja a granel`,origin:`Dourados, MS`,destination:`Paranaguá, PR`,distanceKm:1014,weightKg:37e3,price:15800,advance:70,specs:[`Bitrem`,`Graneleiro`],status:`ativa`,pickupDate:`2026-12-28`,company:{name:`AgroSul Logística`,rating:4.8}},{code:`UBI-4831`,cargo:`Fertilizante ensacado`,origin:`Paranaguá, PR`,destination:`Rondonópolis, MT`,distanceKm:1690,weightKg:32e3,price:18200,advance:60,specs:[`Carreta LS`,`Grade baixa`],status:`expira-hoje`,pickupDate:`2026-12-24`,company:{name:`Nutrisafra`,rating:4.5}},{code:`UBI-4836`,cargo:`Celulose em fardos`,origin:`Três Lagoas, MS`,destination:`Santos, SP`,distanceKm:690,weightKg:28e3,price:null,specs:[`Carreta LS`,`Sider`],status:`pausada`,pickupDate:`2027-01-04`,company:{name:`Transportes Aurora`,rating:4.6}}];function o_(){let[e,t]=h.useState(``),[n,r]=h.useState([`todas`]),i=a_.filter(t=>eo(`${t.code} ${t.cargo} ${t.origin} ${t.destination}`).includes(eo(e))&&(n[0]===`todas`||t.status===n[0]));return E.jsxs(`div`,{children:[E.jsx(xs,{logo:E.jsx(bs,{src:`./marca/SVG/principal.svg`,srcOnDark:`./marca/SVG/branca.svg`}),end:E.jsx(dc,{name:`Marina Souza`,detail:`AgroSul Logística`}),items:[{label:`Painel`,href:`#/p1`},{label:`Fretes`,href:`#/p2`,active:!0},{label:`Interessados`,href:`#/p3`,badge:8}]}),E.jsxs(`div`,{className:`uc-stack`,style:{padding:20},children:[E.jsx(j,{title:`Meus fretes`,subtitle:`24 ativos, 3 expiram hoje`,actions:E.jsx(O,{iconLeft:E.jsx(or,{"aria-hidden":!0}),children:`Publicar frete`})}),E.jsxs(mc,{children:[E.jsx(pc,{hero:!0,label:`Fechados no mês`,value:`38`,detail:`6 a mais que em novembro`}),E.jsx(pc,{label:`Interessados sem resposta`,value:`8`,detail:`O mais antigo há 2 h`}),E.jsx(pc,{label:`Expiram hoje`,value:`3`,detail:`Renove até as 18h`})]}),E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(`div`,{style:{flex:`1 1 260px`},children:E.jsx(ns,{label:`Buscar por carga, rota ou código`,value:e,onChange:t})}),E.jsx(rs,{single:!0,label:`Situação`,value:n,onChange:r,options:[{value:`todas`,label:`Todas`},{value:`ativa`,label:`Ativas`},{value:`pausada`,label:`Pausadas`}]})]}),i.length?E.jsx(`div`,{className:`uc-grid`,children:i.map(e=>E.jsx(pd,{view:`company`,freight:e,href:`#/frete/${e.code}`,headingLevel:2,footer:E.jsxs(E.Fragment,{children:[E.jsx(dc,{tone:`soft`,name:`Marina Souza`}),E.jsx(O,{size:`xs`,variant:`outline`,children:`Interessados`})]})},e.code))}):E.jsx(_s,{title:`Nenhum frete encontrado`,action:E.jsx(O,{variant:`outline`,onClick:()=>{t(``),r([`todas`])},children:`Limpar filtros`})}),E.jsx(ic,{page:1,pageSize:3,total:24,onPageChange:()=>void 0})]})]})}function s_(){let[e,t]=h.useState(0),n=[`Carga`,`Rota`,`Veículo`];return E.jsxs(`div`,{className:`uc-stack`,style:{padding:20,maxWidth:780,margin:`0 auto`},children:[E.jsx(j,{title:`Publicar frete`}),E.jsx(ec,{steps:n,current:e}),E.jsxs(A,{title:n[e],footer:E.jsxs(`div`,{className:`uc-row-between`,children:[E.jsx(O,{variant:`outline`,disabled:!e,onClick:()=>t(e-1),children:`Voltar`}),E.jsx(O,{onClick:()=>t((e+1)%n.length),children:e===2?`Publicar frete`:`Continuar`})]}),children:[e===0&&E.jsxs(`div`,{className:`uc-stack`,children:[E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(k,{label:`O que será transportado`,required:!0,defaultValue:`Soja a granel`}),E.jsx(k,{label:`Peso`,suffix:`t`,inputMode:`decimal`,defaultValue:`37`})]}),E.jsx(es,{cards:!0,label:`Tipo de carga`,defaultValue:`completa`,options:[{value:`completa`,label:`Carga completa`},{value:`complemento`,label:`Complemento`}]}),E.jsx(Co,{label:`Observações`,maxLength:280})]}),e===1&&E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(k,{label:`Cidade de coleta`,required:!0}),E.jsx(k,{label:`Cidade de entrega`,required:!0}),E.jsx(k,{label:`Data de coleta`,type:`date`}),E.jsx(wo,{label:`Pagamento`,placeholder:`Selecione`,options:[{value:`pix`,label:`Pix`},{value:`conta`,label:`Depósito em conta`}]})]}),e===2&&E.jsx(gd,{defaultValue:[`Bitrem`]})]})]})}function c_(){let[e,t]=h.useState([`UBI-4829`]);return E.jsxs(`div`,{style:{maxWidth:390,margin:`20px auto`,border:`1px solid var(--border-default)`,borderRadius:16,overflow:`hidden`,background:`var(--surface-canvas)`},children:[E.jsx(xs,{tone:`institutional`,logo:E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`})}),E.jsxs(`div`,{className:`uc-stack`,style:{padding:14},children:[E.jsx(j,{title:`Fretes para você`,subtitle:`Bitrem graneleiro, a partir de Dourados`}),E.jsx(rs,{label:`Filtros`,defaultValue:[`compativel`],options:[{value:`compativel`,label:`Compatíveis`},{value:`perto`,label:`Perto de mim`}]}),a_.slice(0,2).map((n,r)=>E.jsx(pd,{freight:n,href:`#/frete/${n.code}`,headingLevel:2,postedAt:r?`há 2 h`:`há 14 min`,saved:e.includes(n.code),onSavedChange:r=>t(r?[...e,n.code]:e.filter(e=>e!==n.code))},n.code))]}),E.jsx(Cs,{items:[{label:`Fretes`,href:`#/m1`,icon:E.jsx(vr,{"aria-hidden":!0}),active:!0},{label:`Salvos`,href:`#/m2`,icon:E.jsx(le,{"aria-hidden":!0})},{label:`Avisos`,href:`#/m3`,icon:E.jsx(se,{"aria-hidden":!0}),badge:3},{label:`Perfil`,href:`#/m4`,icon:E.jsx(gi,{"aria-hidden":!0})}]})]})}function l_(){let[e,t]=h.useState(``);return E.jsx(`div`,{style:{display:`grid`,placeItems:`center`,minHeight:560,padding:20,background:`var(--surface-institutional)`},children:E.jsx(`div`,{style:{width:`min(100%, 400px)`},children:E.jsx(A,{children:E.jsxs(`form`,{className:`uc-stack`,onSubmit:e=>{e.preventDefault(),t(`E-mail ou senha não conferem. Tente de novo ou recupere a senha.`)},children:[E.jsxs(`div`,{style:{display:`grid`,justifyItems:`center`,gap:14,padding:`8px 0`},children:[E.jsx(rl,{variant:`estrada`,height:76}),E.jsx(j,{title:`Entrar no portal`})]}),E.jsx(k,{label:`E-mail`,type:`email`,autoComplete:`username`,required:!0}),E.jsx(k,{label:`Senha`,type:`password`,autoComplete:`current-password`,required:!0,error:e||void 0}),E.jsxs(`div`,{className:`uc-row-between`,style:{alignItems:`center`},children:[E.jsx(Eo,{label:`Continuar conectado`}),E.jsx(O,{variant:`ghost`,size:`sm`,href:`#/recuperar`,children:`Esqueci a senha`})]}),E.jsx(O,{type:`submit`,size:`lg`,block:!0,children:`Entrar`}),E.jsx(O,{variant:`outline`,block:!0,href:`#/cadastro`,children:`Cadastrar transportadora`})]})})})})}function u_(){let e=a_[0];return E.jsxs(`div`,{className:`uc-stack`,style:{padding:20},children:[E.jsx(j,{breadcrumb:E.jsx(tc,{items:[{label:`Fretes`,href:`#/fretes`},{label:e.code}]}),title:e.cargo,subtitle:`${e.code}, publicado há 14 min por Marina Souza`,actions:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`outline`,children:`Pausar`}),E.jsx(O,{children:`Ajustar valor`})]})}),E.jsx(A,{children:E.jsxs(`div`,{className:`uc-stack`,children:[E.jsxs(`div`,{className:`uc-row-between`,style:{alignItems:`center`},children:[E.jsx(cd,{status:`ativa`}),E.jsx(ud,{size:`lg`,value:e.price,advance:e.advance})]}),E.jsx(ld,{horizontal:!0,origin:e.origin,destination:e.destination})]})}),E.jsx(Ts,{label:`Frete`,tabs:[{id:`geral`,label:`Visão geral`,content:E.jsxs(`div`,{className:`uc-stack`,children:[E.jsx(hc,{steps:[{label:`Visualizaram`,value:1240},{label:`Abriram`,value:412},{label:`Interessados`,value:96}]}),E.jsxs(`div`,{className:`uc-grid`,children:[E.jsxs(A,{title:`Requisitos`,children:[e.specs?.join(`, `),`, `,ga(e.weightKg)]}),E.jsx(A,{title:`Documentos do motorista`,children:E.jsx(yd,{name:`CNH`,state:`aprovado`,expires:`2029-08-14`})})]}),E.jsx(au,{title:`Coleta`,address:`Armazém 4, Dourados, MS`,lat:-22.2231,lng:-54.812})]})},{id:`interessados`,label:`Interessados`,count:2,content:E.jsx(gc,{items:[{id:`1`,title:`João Pereira`,description:`Bitrem graneleiro, Dourados`,badge:E.jsx(dd,{value:4.9,count:214}),action:E.jsx(O,{size:`sm`,variant:`whatsapp`,children:`Conversar`})},{id:`2`,title:`Ana Lima`,description:`Rodotrem, Maringá`,badge:E.jsx(dd,{value:4.7,count:96}),action:E.jsx(O,{size:`sm`,variant:`whatsapp`,children:`Conversar`})}]})},{id:`viagem`,label:`Viagem`,content:E.jsx(_c,{items:[{id:`1`,title:`Publicado`,time:`hoje, 14:20`},{id:`2`,title:`Negociação`,time:`agora`,state:`current`},{id:`3`,title:`Coleta`,time:`28/12`,state:`pending`}]})}]})]})}function d_(){let e=E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`,height:40});return E.jsxs(`div`,{children:[E.jsx(xs,{tone:`institutional`,logo:e,items:[{label:`Motorista`,href:`#/s1`},{label:`Transportadora`,href:`#/s2`},{label:`Notícias`,href:`#/s3`}],end:E.jsx(O,{variant:`accent`,size:`sm`,href:`#/entrar`,children:`Entrar`})}),E.jsxs(`div`,{style:{background:`var(--surface-institutional)`,color:`var(--on-brand-primary)`,padding:`56px 24px`,display:`grid`,gap:18,justifyItems:`start`},children:[E.jsx(`p`,{style:{margin:0,fontSize:`clamp(28px, 5vw, 46px)`,fontWeight:700,lineHeight:1.1,letterSpacing:`-0.03em`,maxWidth:`16ch`},children:`Frete certo para o seu caminhão`}),E.jsx(`p`,{style:{margin:0,fontSize:16,maxWidth:`46ch`},children:`Veja o valor antes de ligar e negocie direto com a transportadora pelo WhatsApp.`}),E.jsx(O,{variant:`accent`,size:`lg`,children:`Buscar fretes`})]}),E.jsxs(`div`,{className:`uc-stack`,style:{padding:24,gap:28},children:[E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(pl,{featured:!0,headingLevel:2,title:`Sou motorista`,description:`Encontre cargas compatíveis com seu veículo.`,href:`#/motorista`,icon:E.jsx(ui,{}),meta:`1.240 fretes abertos`}),E.jsx(pl,{headingLevel:2,title:`Sou transportadora`,description:`Publique e receba interessados no mesmo dia.`,href:`#/transportadora`,icon:E.jsx(vi,{})}),E.jsx(pl,{headingLevel:2,title:`Documentos`,description:`Saiba o que enviar e por quanto tempo vale.`,href:`#/ajuda`,icon:E.jsx(ht,{})})]}),E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(A,{title:`Notícias`,children:E.jsx(fl,{headingLevel:3,items:[{id:`1`,title:`Safra aumenta a procura por graneleiros`,date:`2026-12-21`,href:`#/noticia/1`,image:`./exemplos/foto-1.svg`},{id:`2`,title:`Como preparar o caminhão para o fim de ano`,date:`2026-12-18`,href:`#/noticia/2`,image:`./exemplos/foto-2.svg`}]})}),E.jsx(A,{title:`Dúvidas`,children:E.jsx(Es,{single:!0,items:[{id:`1`,title:`Quanto custa para o motorista?`,content:`Buscar e negociar fretes é gratuito.`,open:!0},{id:`2`,title:`Como sei se a empresa é confiável?`,content:`Veja o selo de verificada e a nota de outros motoristas.`}]})})]})]}),E.jsx(ws,{logo:e,legal:`UBI Cargas. Todos os direitos reservados.`,groups:[{title:`Produto`,links:[{label:`App do motorista`,href:`#/app`},{label:`Portal`,href:`#/portal`}]},{title:`Ajuda`,links:[{label:`Falar com o suporte`,href:`#/suporte`}]}]})]})}function f_(){let[e,t]=h.useState(`João Pereira`),[n,r]=h.useState([]);return E.jsxs(`div`,{className:`uc-grid`,style:{padding:20,alignItems:`start`},children:[E.jsx(A,{title:`Conversas`,subtitle:`Seu WhatsApp`,children:E.jsx(gc,{items:[{nome:`João Pereira`,frete:`UBI-4829`,aviso:!0},{nome:`Ana Lima`,frete:`UBI-4829`},{nome:`Carlos Souza`,frete:`UBI-4831`}].map(n=>({id:n.nome,title:n.nome,description:n.frete,badge:n.aviso?E.jsx(M,{tone:`warning`,children:`Aguarda você`}):void 0,action:E.jsx(O,{size:`xs`,variant:e===n.nome?`primary`:`outline`,"aria-pressed":e===n.nome,onClick:()=>{t(n.nome),r([])},children:`Abrir`})}))})}),E.jsxs(A,{flush:!0,title:e,subtitle:`Bitrem graneleiro, Dourados, MS`,children:[E.jsx(Ec,{label:`Conversa com ${e}`,messages:[{id:`1`,from:`in`,author:e,text:`Boa tarde! O frete ainda está aberto?`,time:`16:40`},{id:`2`,from:`ai`,text:`Está sim. Você tem lona e rastreador?`,time:`16:40`,status:`lida`},{id:`3`,from:`system`,text:`Assistente IA pausada. A conversa aguarda você.`},...n]}),E.jsx(el,{suggestions:[`Confirmar a coleta às 7h`,`Pedir foto do CRLV-e`],onSend:e=>r([...n,{id:`e${n.length}`,from:`out`,text:e,time:`16:52`,status:`enviada`}])})]})]})}function p_(){let e=ds();return E.jsxs(`div`,{className:`uc-stack`,style:{padding:20},children:[E.jsx(j,{title:`Agenda e relatórios`,subtitle:`Dezembro de 2026`}),E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(Tc,{label:`Fretes fechados`,max:40,from:{label:`nov`,value:32},to:{label:`dez`,value:38}}),E.jsx(Tc,{label:`Cancelamentos`,max:40,lowerIsBetter:!0,from:{label:`nov`,value:9},to:{label:`dez`,value:5}})]}),E.jsx(eu,{label:`Coletas`,defaultDate:`2026-12-28`,events:[{id:`1`,title:`Coleta UBI-4829`,date:`2026-12-28`,time:`07:00`,detail:`Dourados a Paranaguá`},{id:`2`,title:`Entrega UBI-4831`,date:`2026-12-24`,time:`16:00`,tone:`success`}]}),E.jsxs(vu,{title:`Fretes do período`,description:`Valores, rotas e motoristas.`,onGenerate:t=>e(`Relatório em ${t.toUpperCase()} pronto`),children:[E.jsx(Tl,{label:`De`,defaultValue:`2026-12-01`}),E.jsx(Tl,{label:`Até`,defaultValue:`2026-12-23`})]})]})}var m_=[{value:`a`,label:`Grãos`},{value:`b`,label:`Fertilizante`},{value:`c`,label:`Refrigerada`}],h_={Button:{component:O,props:{children:`Publicar frete`,variant:`primary`,size:`md`,loading:!1,block:!1,disabled:!1},only:[`children`,`variant`,`size`,`loading`,`block`,`disabled`]},Input:{component:k,props:{label:`CPF`,mask:`cpf`,placeholder:`000.000.000-00`,hint:`Só números`,error:``,hideLabel:!1,disabled:!1},only:[`label`,`mask`,`placeholder`,`hint`,`error`,`hideLabel`,`disabled`]},Textarea:{component:Co,props:{label:`Observações`,hint:`Exigências do pátio`,error:``}},Select:{component:wo,props:{label:`Tipo de carga`,options:m_,placeholder:`Selecione`,hint:``,error:``,hideLabel:!1}},Combobox:{component:To,props:{label:`Tipo de carga`,options:m_,multiple:!1,placeholder:`Digite para buscar`,hint:``,error:``,disabled:!1},only:[`label`,`multiple`,`placeholder`,`hint`,`error`,`disabled`]},Checkbox:{component:Eo,props:{label:`Lona`,description:`Obrigatória para grãos`,indeterminate:!1},only:[`label`,`description`,`indeterminate`]},RadioGroup:{component:es,props:{label:`Tipo de carga`,options:m_,defaultValue:`a`,cards:!1},only:[`label`,`cards`]},Toggle:{component:ts,props:{label:`Receber avisos`,description:`No WhatsApp`,disabled:!1},only:[`label`,`description`,`disabled`]},FileUpload:{component:as,props:{label:`CRLV-e`,hint:`PDF ou foto`,multiple:!1,maxSizeMB:10},only:[`label`,`hint`,`multiple`,`maxSizeMB`]},DatePicker:{component:Tl,props:{label:`Data de coleta`,hint:``,error:``,required:!1,disabled:!1},only:[`label`,`hint`,`error`,`required`,`disabled`]},SignaturePad:{component:lu,props:{label:`Assinatura`,hint:`Assine com o dedo ou com o mouse`,error:``}},Alert:{component:ss,props:{tone:`warning`,title:`CRLV-e vence em 12 dias`,children:`Envie o novo documento.`},only:[`tone`,`title`,`children`]},Spinner:{component:hs,props:{label:`Buscando fretes`,block:!1}},Skeleton:{component:gs,props:{lines:3},only:[`lines`]},StateBox:{component:_s,props:{kind:`empty`,title:`Nenhum frete nesta rota`,children:`Amplie a região.`},only:[`kind`,`title`,`children`]},OfflineBar:{component:vs,props:{updatedAt:`14:32`}},Card:{component:A,props:{title:`Contato do frete`,subtitle:`Visível após o interesse`,surface:`primary`,flush:!1,children:`Marina Souza`},only:[`title`,`subtitle`,`surface`,`flush`,`children`]},PageHeader:{component:j,props:{title:`Meus fretes`,subtitle:`24 ativos`}},Steps:{component:ec,props:{steps:[`Carga`,`Rota`,`Veículo`,`Valor`],current:1,compact:!1}},CategoryCard:{component:pl,props:{title:`Buscar fretes`,description:`Cargas compatíveis com seu veículo.`,href:`#/fretes`,meta:`1.240 abertos`,featured:!1},only:[`title`,`description`,`meta`,`featured`]},Badge:{component:M,props:{tone:`success`,children:`Ativa`}},Avatar:{component:dc,props:{name:`João Pereira`,detail:`Motorista`,tone:`solid`,imageOnly:!1},only:[`name`,`detail`,`tone`,`imageOnly`]},KpiCard:{component:pc,props:{label:`Fretes fechados`,value:`38`,detail:`6 a mais que em novembro`,hero:!0}},VariationChart:{component:Tc,props:{label:`Fretes fechados`,from:{label:`nov`,value:32},to:{label:`dez`,value:38},max:40,lowerIsBetter:!1}},RouteLine:{component:ld,props:{origin:`Dourados, MS`,destination:`Paranaguá, PR`,originDetail:`1.014 km`,destinationDetail:`37 t`,horizontal:!1}},Price:{component:ud,props:{value:15800,advance:70,size:`md`}},Rating:{component:dd,props:{value:4.8,count:214}},Reputation:{component:bd,props:{score:4.8,count:214,verified:!0}},FreightStatusBadge:{component:cd,props:{status:`ativa`}},DocumentCard:{component:yd,props:{name:`CNH`,state:`a-vencer`,expires:`2027-01-04`,reason:``},only:[`name`,`state`,`expires`,`reason`]},AnimatedLogo:{component:rl,props:{variant:`estrada`,tone:`auto`,height:120,loop:!0},only:[`variant`,`tone`,`height`,`loop`]},SystemBrand:{component:al,props:{logo:null,name:`Admin`,description:`Cadastros e auditoria`,stacked:!1},only:[`name`,`description`,`stacked`]},VideoPlayer:{component:ul,props:{src:`https://youtu.be/aqz-KE-bpKQ`,title:`Vídeo de demonstração`,duration:`10:34`},only:[`src`,`title`,`duration`]}},g_=[`Frete`,`Marca`,`Formulários`,`Retorno`,`Estrutura`,`Navegação`,`Dados`,`Mídia`,`Agenda e mapas`,`Serviços`],B=(e,t,n,r,i,a,o=[`${t}Props`])=>({slug:t.replace(/([a-z])([A-Z])/g,`$1-$2`).toLowerCase(),name:t,category:e,api:o,summary:n,examples:r,use:i,avoid:a,play:h_[t]}),__=[B(`Formulários`,`Button`,`Dispara uma ação. Vira link quando recebe href.`,[[`Variações`,_p],[`Tamanhos`,I],[`Ícones e estados`,L],[`Ação destrutiva`,om]],[`Escreva a ação e o objeto: “Publicar frete”.`,`Use um único primary por área da tela.`,`Use o verde do WhatsApp só para abrir conversa.`],[`Rótulos vagos como “OK” e “Clique aqui”.`,`Botão desabilitado sem dizer o que falta.`]),B(`Formulários`,`Input`,`Campo de texto com rótulo, ajuda, erro e máscaras brasileiras.`,[[`Básico`,vp],[`Máscaras`,yp],[`Erro e desabilitado`,bp]],[`Mantenha o rótulo sempre visível.`,`No erro, diga o que corrigir.`,`Para data, use type="date".`],[`Usar o placeholder no lugar do rótulo.`,`Validar antes de a pessoa terminar de digitar.`]),B(`Formulários`,`Textarea`,`Texto longo, com contador quando há limite.`,[[`Com limite`,xp]],[`Use para observações e descrições.`],[`Dados que têm campo próprio, como valor e data.`]),B(`Formulários`,`Select`,`Escolha única em lista curta. Usa o seletor nativo do aparelho.`,[[`Básico e com erro`,Sp]],[`De 4 a 15 opções conhecidas.`],[`Listas longas: use Combobox.`,`Duas ou três opções: use RadioGroup.`]),B(`Formulários`,`Combobox`,`Escolha com busca, única ou múltipla.`,[[`Uma opção`,wp],[`Várias opções`,Tp]],[`Cidades, clientes e listas longas.`,`Com onSearch, a busca acontece no servidor.`],[`Listas com menos de 5 opções.`]),B(`Formulários`,`Checkbox`,`Marca itens independentes, com estado parcial.`,[[`Selecionar todos`,R]],[`Várias escolhas ou um aceite.`],[`Ligar algo na hora: use Toggle.`]),B(`Formulários`,`RadioGroup`,`Uma escolha entre poucas, todas visíveis.`,[[`Lista`,Ep],[`Cartões`,em]],[`Use cartões quando a escolha muda o resto do formulário.`],[`Mais de 5 opções.`]),B(`Formulários`,`Toggle`,`Liga ou desliga com efeito imediato.`,[[`Básico`,tm]],[`Preferências que valem na hora.`],[`Formulários com botão Salvar: use Checkbox.`]),B(`Formulários`,`SearchInput`,`Busca com botão de limpar.`,[[`Básico`,nm]],[`Diga no texto o que dá para buscar.`],[`Usar como campo de cadastro.`]),B(`Formulários`,`ChipGroup`,`Filtros rápidos que ligam e desligam.`,[[`Filtros`,rm]],[`Até 6 filtros mais usados.`,`Use single para alternar entre visões.`],[`Mostrar situação: use Badge.`]),B(`Formulários`,`FileUpload`,`Envio por toque, clique ou arraste, com checagem de tipo e tamanho.`,[[`Um arquivo`,im],[`Vários arquivos`,am]],[`Diga formato, limite e como fotografar.`,`Repita a validação no servidor.`],[`Pedir vários documentos diferentes no mesmo campo.`]),B(`Retorno`,`Alert`,`Aviso fixo dentro da página.`,[[`Significados`,rp],[`Com ação`,ip]],[`Coloque perto do que causou o aviso.`,`Ofereça o próximo passo.`],[`Mais de um aviso do mesmo tipo empilhado.`]),B(`Retorno`,`Toast`,`Confirmação rápida que some sozinha. Erros ficam até serem fechados.`,[[`Tipos`,ap]],[`Confirmar o que acabou de acontecer.`,`Oferecer Desfazer.`,`Coloque ToastProvider uma vez na raiz.`],[`Informação que a pessoa vai precisar reler.`],[`ToastOptions`]),B(`Retorno`,`Modal`,`Janela sobre a tela, como modal, gaveta ou folha inferior.`,[[`Modal`,op],[`Gaveta e folha`,sp]],[`Tarefa curta que não perde o contexto.`,`Gaveta no painel, folha no app.`],[`Formulário longo: use uma página.`,`Abrir um modal a partir de outro.`]),B(`Retorno`,`ConfirmDialog`,`Pede confirmação antes de algo difícil de desfazer.`,[[`Ação destrutiva`,cp]],[`Cite o item e a consequência.`,`Repita o verbo no botão.`],[`Confirmar ações reversíveis: use Toast com Desfazer.`]),B(`Retorno`,`Tooltip`,`Dica curta ao passar o mouse ou focar.`,[[`Básico`,lp]],[`Explicar um ícone ou termo.`],[`Informação essencial: no toque a dica não aparece.`]),B(`Retorno`,`Spinner`,`Espera curta, sem previsão.`,[[`Básico`,up]],[`Diga o que está carregando.`],[`Carregamento de página: use Skeleton.`]),B(`Retorno`,`Skeleton`,`Ocupa o lugar do conteúdo enquanto carrega.`,[[`Texto e bloco`,dp]],[`Listas, cartões e tabelas.`],[`Esperas com menos de 300 ms.`]),B(`Retorno`,`StateBox`,`Tela vazia, erro, sem internet e 404.`,[[`Vazio`,fp],[`Erro, offline e 404`,pp]],[`Diga o motivo e dê uma saída.`],[`Deixar uma área em branco.`]),B(`Retorno`,`OfflineBar`,`Faixa de conexão perdida, com a hora dos dados.`,[[`Básico`,mp]],[`Mantenha o conteúdo salvo visível.`],[`Bloquear a tela inteira.`]),B(`Retorno`,`CookieBanner`,`Consentimento de cookies, com aceitar e recusar no mesmo peso.`,[[`Básico`,hp]],[`Carregue medição e marketing só depois do aceite.`],[`Destacar “Aceitar” e esconder “Recusar”.`]),B(`Estrutura`,`Card`,`Agrupa um assunto, com cabeçalho e rodapé opcionais.`,[[`Superfícies`,wm]],[`Um assunto por cartão.`,`flush para tabelas e listas.`],[`Cartão dentro de cartão: use surface="secondary".`]),B(`Estrutura`,`PageHeader`,`Título da página, contexto e ações.`,[[`Completo`,Tm],[`Simples`,gh]],[`Um por página, com o único h1.`],[`Mais de uma ação primária.`]),B(`Estrutura`,`Topbar`,`Cabeçalho do sistema. Recolhe o menu conforme a largura.`,[[`Painel`,eh],[`Institucional`,th]],[`Claro no painel, institucional no app e no admin.`],[`Mais de 7 itens: use Sidebar.`]),B(`Estrutura`,`Sidebar`,`Menu lateral em grupos.`,[[`Admin`,nh]],[`Sistemas com muitas seções.`],[`Sites públicos e app.`]),B(`Estrutura`,`BottomNav`,`Navegação principal do app.`,[[`App`,rh]],[`De 3 a 5 destinos.`],[`Colocar ações como “Publicar”.`]),B(`Estrutura`,`Footer`,`Rodapé institucional.`,[[`Básico`,ih]],[`Site público e landing pages.`],[`Dentro do painel e do app.`]),B(`Estrutura`,`Tabs`,`Alterna conteúdos do mesmo assunto.`,[[`Com contagem`,ah]],[`De 2 a 5 abas curtas.`],[`Etapas em ordem: use Steps.`]),B(`Estrutura`,`Accordion`,`Perguntas ou detalhes que abrem sob demanda.`,[[`Um por vez`,oh]],[`Dúvidas frequentes e detalhes secundários.`],[`Esconder algo que todos precisam ler.`]),B(`Estrutura`,`Steps`,`Progresso em um processo com etapas.`,[[`Web`,sh],[`App`,ch]],[`De 3 a 6 etapas.`,`compact em telas estreitas.`],[`Processos sem ordem fixa.`]),B(`Navegação`,`Breadcrumb`,`Mostra o caminho até a página.`,[[`Básico`,lh]],[`A partir do segundo nível.`],[`No app do motorista.`]),B(`Navegação`,`DropdownMenu`,`Ações secundárias atrás de um botão.`,[[`Ações do frete`,uh]],[`Ações menos usadas. A destrutiva por último.`],[`Esconder a ação principal.`]),B(`Navegação`,`Pagination`,`Divide listas longas em páginas.`,[[`Com itens por página`,dh]],[`Tabelas e listas do painel.`],[`Feed do app: carregue mais ao rolar.`]),B(`Navegação`,`SortControl`,`Escolhe critério e direção da ordem.`,[[`Básico`,fh]],[`Listas em cartões.`],[`Tabelas: ordene pelo cabeçalho.`]),B(`Navegação`,`LinkList`,`Lista de destinos com descrição.`,[[`Perfil`,ph]],[`Menus de perfil e configurações.`],[`Menu principal.`]),B(`Navegação`,`CommandSearch`,`Busca geral aberta com Ctrl+K.`,[[`Básico`,mh]],[`Ligue o atalho com useCommandShortcut.`],[`Única forma de chegar a uma página.`]),B(`Navegação`,`OnThisPage`,`Índice que acompanha a rolagem.`,[[`Básico`,hh]],[`Páginas longas com mais de 3 seções.`],[`Páginas que cabem na tela.`]),B(`Dados`,`Badge`,`Etiqueta de situação.`,[[`Tons`,pf]],[`Texto curto que faça sentido sem a cor.`],[`Botões e filtros: use Button ou ChipGroup.`]),B(`Dados`,`Avatar`,`Pessoa ou empresa, com foto ou iniciais.`,[[`Variações`,mf]],[`tone="soft" para empresas em listas.`],[`Só a imagem quando o nome não aparece por perto.`]),B(`Dados`,`DataTable`,`Tabela com ordenação, seleção, linhas em árvore e escolha de colunas. No celular, cada linha vira um bloco.`,[[`Fretes`,gf],[`Linhas em árvore`,fg],[`Escolha de colunas`,pg],[`Carregando e vazia`,_f]],[`Números alinhados à direita.`,`Com paginação no servidor, ordene no servidor.`],[`Mais de 7 colunas.`]),B(`Dados`,`KpiCard`,`Número importante com contexto.`,[[`Grupo`,vf]],[`Um hero por grupo.`,`Diga o período ou a comparação.`],[`Número sem unidade ou sem referência.`]),B(`Dados`,`Funnel`,`Passagem entre etapas, com a taxa de cada uma.`,[[`Conversão`,yf]],[`De 3 a 5 etapas em ordem.`],[`Grupos que não derivam um do outro.`]),B(`Dados`,`StatusList`,`Itens com situação e ação.`,[[`Análise de cadastro`,bf]],[`Filas curtas de trabalho.`],[`Muitas colunas: use DataTable.`]),B(`Dados`,`Timeline`,`Histórico e próximos passos em ordem.`,[[`Viagem`,xf]],[`Acompanhamento da viagem.`],[`Itens sem data ou ordem.`]),B(`Dados`,`DownloadList`,`Arquivos para baixar.`,[[`Básico`,Sf]],[`Informe formato e tamanho.`],[`Links para páginas: use LinkList.`]),B(`Dados`,`ColumnChart`,`Compara períodos. Várias séries são empilhadas.`,[[`Uma série`,Cf],[`Empilhado`,wf]],[`Até 12 períodos.`,`Até 4 séries.`],[`Nomes longos: use RankingChart.`]),B(`Dados`,`LineChart`,`Evolução de um valor no tempo.`,[[`Valor médio`,ep]],[`Muitos pontos em sequência.`],[`Categorias sem ordem.`]),B(`Dados`,`RankingChart`,`Ordena do maior para o menor.`,[[`Rotas`,Tf]],[`Rotas, cidades e clientes.`],[`Datas.`]),B(`Dados`,`ProportionBar`,`Partes de um total.`,[[`Canais`,Ef]],[`De 2 a 4 partes.`],[`Pizza com muitas fatias.`]),B(`Dados`,`Chat`,`Conversa com pessoas e com a IA, no padrão do atendimento por WhatsApp.`,[[`Conversa`,tp]],[`Marque sempre o que foi escrito pela IA.`,`A sugestão preenche o campo e a pessoa revisa.`],[`Enviar a sugestão da IA sem revisão.`],[`ChatThreadProps`,`ChatComposerProps`]),B(`Frete`,`FreightCard`,`O frete em lista. Para o motorista, começa pelo valor. Para a empresa, pelo código.`,[[`Motorista`,cm],[`Transportadora`,lm]],[`Use sempre este cartão para listar fretes.`],[`Criar outra ordem de informações.`],[`FreightCardProps`,`Freight`]),B(`Frete`,`FreightStatusBadge`,`Nome e cor oficiais de cada situação.`,[[`Todas`,um]],[`Fonte única: FREIGHT_STATUS.`],[`Escrever a situação à mão.`]),B(`Frete`,`RouteLine`,`Coleta e entrega. Quadrado é origem, círculo dourado é destino.`,[[`Vertical`,dm],[`Horizontal`,fm]],[`Cidade e UF, sempre.`],[`Inverter as formas ou as cores.`]),B(`Frete`,`Price`,`Valor do frete. Sem valor, mostra “A combinar”.`,[[`Variações`,pm]],[`Passe null quando não houver valor.`],[`Mostrar R$ 0.`]),B(`Frete`,`PriceBar`,`Valor e ação fixos no rodapé do detalhe.`,[[`App`,xm]],[`Uma única ação.`],[`Telas de lista.`]),B(`Frete`,`SaveButton`,`Salva um frete.`,[[`Básico`,hm]],[`O marcador significa salvo.`],[`Usar estrela para salvar.`]),B(`Frete`,`Rating`,`Nota em uma linha.`,[[`Básico`,mm]],[`A estrela significa reputação.`],[`Mostrar nota sem avaliações.`]),B(`Frete`,`Reputation`,`Reputação em destaque no perfil.`,[[`Perfil`,bm]],[`Topo do perfil.`],[`Listas: use Rating.`]),B(`Frete`,`VehicleIcon`,`Silhuetas de 15 veículos e 18 carrocerias.`,[[`Veículos`,gm]],[`Escreva o nome junto.`],[`Trocar por emoji ou ícone genérico.`]),B(`Frete`,`VehiclePicker`,`Escolha de veículos ou carrocerias, por grupo.`,[[`Veículos`,_m],[`Carrocerias`,vm]],[`Cadastro do motorista e requisitos do frete.`],[`Digitação livre do tipo de veículo.`]),B(`Frete`,`DocumentCard`,`Documento com situação, validade e ação.`,[[`Situações`,ym]],[`Calcule a situação com documentStateFromExpiry.`,`Na recusa, diga o motivo.`],[`Mostrar só a cor.`]),B(`Marca`,`Logo`,`Marca do UBI, que troca para a versão branca no tema escuro.`,[[`Claro e escuro`,Em]],[`Use os arquivos oficiais.`,`Sobre o verde, use a negativa. Em outros fundos escuros, a branca.`],[`Esticar, recolorir ou redesenhar.`]),B(`Marca`,`AnimatedLogo`,`A marca em 12 animações, para abertura, espera e momentos de conquista. Sempre termina no desenho oficial.`,[[`Variações`,sf],[`No lugar do giro comum`,lf],[`Aviso ao terminar`,cf]],[`Uma animação por tela.`,`Uma vez só em aberturas. Em loop, só enquanto algo carrega.`,`Quem pediu menos movimento no aparelho vê a marca parada.`],[`Animar a marca do topo o tempo todo.`,`Usar mais de uma variação na mesma tela.`,`Criar movimento que gire ou deforme a marca parada.`]),B(`Marca`,`Splash`,`Tela de abertura com a marca animada e o avanço.`,[[`Com avanço`,uf]],[`Mostre só até o sistema responder.`,`Diga o que está acontecendo.`],[`Segurar a abertura para a animação terminar.`]),B(`Marca`,`SystemBrand`,`A marca ao lado do nome do sistema.`,[[`Lado a lado e empilhado`,df]],[`Admin, portal e sistemas internos.`],[`Escrever o nome do sistema dentro da marca.`]),B(`Formulários`,`DatePicker`,`Data digitada ou escolhida no calendário.`,[[`Com limite`,Td]],[`Aceita digitar: é mais rápido para data de nascimento.`,`O valor é sempre AAAA-MM-DD.`],[`Calendário para datas muito distantes.`]),B(`Formulários`,`DateRangePicker`,`Período com atalhos.`,[[`Relatório`,Ed]],[`Filtros e relatórios.`],[`Uma data só: use DatePicker.`]),B(`Formulários`,`RichTextEditor`,`Texto com negrito, itálico, listas e links.`,[[`Básico`,ug]],[`Descrições longas publicadas no site.`,`Limpe o HTML no servidor também.`],[`Observação curta: use Textarea.`]),B(`Formulários`,`SignaturePad`,`Assinatura com o dedo ou o mouse.`,[[`Comprovante de entrega`,sg]],[`Entrega e vistoria.`,`Guarde junto o nome, a data e o local.`],[`Contratos que exigem certificado digital.`]),B(`Formulários`,`DocumentSigner`,`Escolha e aceite de vários documentos para assinar.`,[[`Contrato e termos`,cg]],[`Ligue onSign ao provedor de assinatura.`],[`Tratar o aceite como assinatura com validade jurídica.`]),B(`Formulários`,`BarcodeScanner`,`Lê código de barras ou QR pela câmera, com digitação como alternativa.`,[[`Chave do CT-e`,lg]],[`Mantenha a digitação: nem todo navegador lê pela câmera.`,`Confira o código com validate.`],[`Pedir a câmera antes de a pessoa tocar no botão.`]),B(`Estrutura`,`SearchPage`,`Página de busca pronta: título, filtros, resultados e páginas.`,[[`Motoristas`,mg]],[`Toda listagem com filtro do painel e do admin.`],[`Mais de 4 filtros visíveis: use moreFilters.`]),B(`Estrutura`,`ReportForm`,`Filtros e formato para gerar um relatório.`,[[`PDF, Excel e CSV`,hg]],[`Relatórios que viram arquivo.`],[`Consulta rápida na tela: use SearchPage.`]),B(`Estrutura`,`CategoryCard`,`Entrada para uma seção, com ícone e resumo.`,[[`Com destaque`,tg]],[`Página inicial e portais.`,`Um featured por grupo.`],[`Listar registros.`]),B(`Retorno`,`NoticeBar`,`Faixa com um aviso por vez.`,[[`Vários avisos`,Sh]],[`Comunicados gerais.`,`A pessoa troca quando quiser.`],[`Erro que impede o uso: use Alert.`]),B(`Navegação`,`TreeView`,`Itens dentro de itens, com teclado.`,[[`Regiões`,ag],[`Com ícones`,_g]],[`Regiões, categorias e pastas.`],[`Dois níveis fixos: use Sidebar ou Accordion.`],[`TreeViewProps`,`TreeNode`]),B(`Dados`,`VariationChart`,`Dois períodos lado a lado, com a diferença em destaque.`,[[`Mês a mês`,dg]],[`Use o mesmo max em cartões vizinhos.`,`lowerIsBetter quando cair é bom.`],[`Mais de dois períodos: use ColumnChart.`]),B(`Dados`,`SortableList`,`Lista que se reordena arrastando ou pelas setas do teclado.`,[[`Paradas da rota`,rg]],[`Paradas, prioridades e etapas.`],[`Ordenar por um critério: use SortControl.`]),B(`Dados`,`KanbanBoard`,`Cartões que andam entre colunas.`,[[`Negociações`,ig]],[`De 3 a 5 etapas.`,`No toque e no teclado, o botão de mover faz o mesmo que arrastar.`],[`Muitos cartões por coluna: use DataTable.`]),B(`Dados`,`OrgChart`,`Estrutura de equipe.`,[[`Transportadora`,og]],[`Até 4 níveis.`],[`Estruturas grandes: use TreeView.`],[`OrgChartProps`,`OrgNode`]),B(`Dados`,`ContactList`,`Contatos por setor, com busca, ligação e WhatsApp.`,[[`Operação`,gg]],[`Contatos internos e de suporte.`],[`Expor telefone pessoal sem autorização.`]),B(`Mídia`,`Carousel`,`Quadros que deslizam: fotos, cartões ou textos.`,[[`Fotos`,yh],[`Cartões`,bh],[`Troca automática`,xh]],[`Conteúdo complementar.`,`Com autoPlay, o botão de pausa aparece sozinho.`],[`Esconder algo importante no terceiro quadro.`]),B(`Mídia`,`PhotoGallery`,`Fotos em grade, com ampliação e seleção.`,[[`Ampliar`,Ch],[`Selecionar`,wh]],[`Fotos do veículo, da carga e da entrega.`,`Descreva cada foto em alt.`],[`Documentos: use DocumentCard.`]),B(`Mídia`,`VideoPlayer`,`YouTube, Vimeo, Google Drive ou arquivo próprio.`,[[`Vídeo`,Th]],[`Só carrega depois do clique.`,`Vídeo próprio precisa de legenda.`],[`Tocar sozinho com som.`]),B(`Mídia`,`VideoGallery`,`Vídeos em grade, que abrem na mesma página.`,[[`Ajuda`,Eh]],[`Tutoriais e treinamentos.`],[`Um vídeo só: use VideoPlayer.`]),B(`Mídia`,`NewsList`,`Notícias com data, resumo e imagem.`,[[`Notícias`,eg]],[`Blog e página inicial.`],[`Avisos do sistema: use NoticeBar.`]),B(`Agenda e mapas`,`EventCalendar`,`Agenda por mês ou semana, com os eventos do dia.`,[[`Coletas`,ef]],[`Coletas, entregas e vencimentos.`],[`Poucos itens: use DayList.`],[`EventCalendarProps`,`CalendarEvent`]),B(`Agenda e mapas`,`DayList`,`Itens agrupados por mês e dia.`,[[`Vencimentos`,tf]],[`Vencimentos, aniversários e próximas coletas.`],[`Itens sem data.`]),B(`Agenda e mapas`,`BrazilMap`,`Mapa dos estados, colorido por valor e clicável.`,[[`Fretes por estado`,nf]],[`Comparar estados.`,`O campo de escolha garante o uso pelo teclado.`],[`Comparar valores exatos: use RankingChart.`]),B(`Agenda e mapas`,`LocationMap`,`Um endereço no mapa, com atalho para a rota.`,[[`Porto`,rf]],[`Coleta e entrega.`,`O mapa só carrega depois do clique.`],[`Rastreamento ao vivo.`]),B(`Serviços`,`useConfirm`,`Pergunta antes de agir, em uma linha de código.`,[[`Encerrar frete`,bg]],[`Coloque ConfirmProvider uma vez na raiz.`],[`Confirmar algo reversível: use Toast com Desfazer.`],[`ConfirmOptions`]),B(`Serviços`,`useLoading`,`Espera global para tarefas demoradas.`,[[`Sincronizar`,Sg]],[`Só aparece depois de 300 ms.`,`Diga o que está acontecendo.`],[`Carregar uma lista: use Skeleton.`],[`LoadingApi`]),B(`Serviços`,`useSession`,`Quem está usando e o que pode fazer.`,[[`Menu da conta`,wg]],[`Combine com RoleGate.`],[`Confiar só nisto: o servidor confere tudo.`],[`SessionApi`,`SessionUser`]),B(`Serviços`,`createApi`,`Cliente HTTP com tempo limite e erros em português.`,[[`Erros prontos`,Tg]],[`Um cliente por sistema.`,`Mostre error.message em um Toast ou Alert.`],[`Guardar token no código.`],[`ApiOptions`]),B(`Serviços`,`usePageTitle`,`Título da aba, com contagem de pendências.`,[[`Com contagem`,Eg]],[`Uma vez por página.`],[`No Next.js com metadata estático.`],[]),B(`Serviços`,`RoleGate`,`Mostra o conteúdo conforme o perfil.`,[[`Por perfil`,Sm]],[`Esconder ações que o perfil não tem.`],[`Usar como segurança: o servidor precisa checar também.`]),B(`Serviços`,`Documentos`,`Formatar e validar CPF, CNPJ, placa e chave de CT-e.`,[[`Teste com o seu`,e_]],[`Valide de novo no servidor.`],[`Mostrar CPF completo: use maskCPF.`],[]),B(`Serviços`,`Valores`,`Dinheiro, peso, distância, telefone e CEP.`,[[`Teste com o seu`,t_]],[`Todo número na tela passa por aqui.`],[`Montar "R$" à mão.`],[]),B(`Serviços`,`Datas`,`Data, hora, tempo relativo e dias que faltam.`,[[`Formatos`,n_]],[`Guarde datas em AAAA-MM-DD.`],[`new Date("2026-12-28"): muda o dia por causa do fuso.`],[]),B(`Serviços`,`Textos`,`Nome próprio, corte, só letras, só números, valor ausente e link seguro.`,[[`Teste com o seu`,r_]],[`safeUrl em todo link vindo de usuário.`],[`Cortar texto sem jeito de ler o resto.`],[])],v_=[{slug:`lista-de-fretes`,name:`Lista de fretes`,summary:`Painel da transportadora: indicadores, busca, filtros e cartões.`,component:o_},{slug:`publicar-frete`,name:`Publicar frete`,summary:`Formulário em etapas.`,component:s_},{slug:`app-do-motorista`,name:`App do motorista`,summary:`Busca de fretes no celular.`,component:c_},{slug:`login`,name:`Login`,summary:`Entrada do portal, com a marca animada.`,component:l_},{slug:`detalhe-do-frete`,name:`Detalhe do frete`,summary:`Rota, requisitos, interessados e acompanhamento.`,component:u_},{slug:`site-publico`,name:`Site público`,summary:`Página inicial com chamada, seções, notícias e rodapé.`,component:d_},{slug:`central-de-conversas`,name:`Central de conversas`,summary:`Lista de conversas, mensagens e dados do motorista.`,component:f_},{slug:`agenda-e-relatorios`,name:`Agenda e relatórios`,summary:`Coletas do mês, variação e geração de arquivo.`,component:p_}],y_=[{slug:`comecar`,name:`Começar`},{slug:`regras`,name:`Regras do padrão`},{slug:`produto`,name:`Regras de produto`},{slug:`cores`,name:`Cores`},{slug:`tipografia`,name:`Tipografia`},{slug:`espaco-e-forma`,name:`Espaço e forma`},{slug:`marca-e-icones`,name:`Marca e ícones`},{slug:`formatadores`,name:`Formatadores`},{slug:`para-ias`,name:`Para IAs`},{slug:`novidades`,name:`Novidades`}];function b_({code:e}){let[t,n]=h.useState(!1),r=e.split(/(\/\/.*|'[^'\n]*'|"[^"\n]*"|<\/?[A-Z]\w*|\b(?:import|from|export|function|return|const|type)\b)/g);return E.jsxs(`div`,{className:`code`,children:[E.jsxs(`button`,{type:`button`,onClick:()=>navigator.clipboard.writeText(e).then(()=>{n(!0),setTimeout(()=>n(!1),1600)},()=>void 0),children:[t?E.jsx(he,{"aria-hidden":!0}):E.jsx(et,{"aria-hidden":!0}),t?`Copiado`:`Copiar`]}),E.jsx(`pre`,{tabIndex:0,"aria-label":`Código`,children:r.map((e,t)=>t%2?E.jsx(`span`,{className:/^\/\//.test(e)?`c`:/^['"]/.test(e)?`s`:e.startsWith(`<`)?`t`:`k`,children:e},t):e)})]})}var x_={$description:`Fonte única dos tokens do UBI Cargas. Edite aqui e rode: npm run tokens`,color:{"brand-primary":{light:`#164b35`,dark:`#2a7a55`,use:`Ação principal, cabeçalhos`},"brand-primary-hover":{light:`#103928`,dark:`#23694a`,use:`Hover da ação principal`},"brand-primary-deep":{light:`#0c2b1e`,dark:`#0a1f16`,use:`Fundo institucional profundo`},"brand-primary-soft":{light:`#e7f2ec`,dark:`#1d3a2d`,use:`Fundo suave de marca`},"brand-primary-border":{light:`#c2dacd`,dark:`#2f5a46`,use:`Borda de elementos de marca`},"brand-secondary":{light:`#287d50`,dark:`#2a7a55`,use:`Estados positivos`},"brand-secondary-hover":{light:`#1f6540`,dark:`#23694a`,use:`Hover do secundário`},"brand-accent":{light:`#f2bd38`,dark:`#f2bd38`,use:`Item ativo, reputação e salvos`},"brand-accent-hover":{light:`#dfaa24`,dark:`#dfaa24`,use:`Hover do destaque`},"brand-accent-soft":{light:`#fdf6df`,dark:`#3a3016`,use:`Fundo suave de destaque`},"on-brand-primary":{light:`#ffffff`,dark:`#ffffff`,use:`Texto sobre verde`},"on-brand-accent":{light:`#222b26`,dark:`#222b26`,use:`Texto sobre amarelo`},"logo-ink":{light:`#164b35`,dark:`#ffffff`,use:`Marca desenhada na tela, como na logo animada`},"surface-canvas":{light:`#edf0eb`,dark:`#0f1a15`,use:`1. Fundo geral`},"surface-primary":{light:`#ffffff`,dark:`#16241d`,use:`2. Cards e painéis`},"surface-secondary":{light:`#f5f7f3`,dark:`#1b2b23`,use:`3. Sub-blocos recuados`},"surface-contextual":{light:`#e2ebe3`,dark:`#21362b`,use:`4. Contexto e destaque suave`},"surface-interactive":{light:`#eef5f0`,dark:`#1f3329`,use:`5. Hover`},"surface-selected":{light:`#e4efe7`,dark:`#234132`,use:`6. Selecionado`},"surface-attention":{light:`#f8f0d9`,dark:`#372e17`,use:`7. Atenção documental`},"surface-institutional":{light:`#164b35`,dark:`#12382a`,use:`Cabeçalho institucional`},"border-subtle":{light:`#e3e9e1`,dark:`#263a30`,use:`Divisórias internas`},"border-default":{light:`#d7dfd6`,dark:`#30483c`,use:`Contorno de cards`},"border-control":{light:`#7d8d83`,dark:`#6f8a7c`,use:`Contorno de campos (3:1)`},"text-primary":{light:`#222b26`,dark:`#e8efe9`,use:`Texto principal`},"text-secondary":{light:`#46534c`,dark:`#bccac1`,use:`Texto de apoio`},"text-muted":{light:`#596760`,dark:`#9bada3`,use:`Metadados`},"text-brand":{light:`#164b35`,dark:`#93d3b3`,use:`Links, preços e item ativo`},"success-bg":{light:`#e7f5ed`,dark:`#17382a`,use:`Sucesso`},"success-border":{light:`#9fd5b6`,dark:`#2f6a4c`,use:`Sucesso`},"success-text":{light:`#135234`,dark:`#9bdcb8`,use:`Sucesso`},"success-solid":{light:`#287d50`,dark:`#4bb380`,use:`Sucesso`},"warning-bg":{light:`#fdf5dc`,dark:`#3a3016`,use:`Atenção`},"warning-border":{light:`#e5c15d`,dark:`#7a6326`,use:`Atenção`},"warning-text":{light:`#704900`,dark:`#f3d27c`,use:`Atenção`},"warning-solid":{light:`#b47300`,dark:`#e0a62f`,use:`Atenção`},"danger-bg":{light:`#fcecec`,dark:`#421f1f`,use:`Erro`},"danger-border":{light:`#eeb4b4`,dark:`#7d3a3a`,use:`Erro`},"danger-text":{light:`#961b1b`,dark:`#f7b3b3`,use:`Erro`},"danger-solid":{light:`#b91c1c`,dark:`#c93b3b`,use:`Erro e ação destrutiva`},"danger-solid-hover":{light:`#961b1b`,dark:`#b13030`,use:`Hover destrutivo`},"info-bg":{light:`#e8f1fa`,dark:`#18304a`,use:`Informação`},"info-border":{light:`#a5c6e8`,dark:`#35597d`,use:`Informação`},"info-text":{light:`#154975`,dark:`#a9d0f5`,use:`Informação`},"info-solid":{light:`#1e629c`,dark:`#5a9bd6`,use:`Informação`},"wpp-bg":{light:`#e6f6ed`,dark:`#17382a`,use:`WhatsApp`},"wpp-border":{light:`#8cd2ab`,dark:`#2f6a4c`,use:`WhatsApp`},"wpp-text":{light:`#105532`,dark:`#9bdcb8`,use:`WhatsApp`},"wpp-solid":{light:`#197a42`,dark:`#1f8049`,use:`Botão WhatsApp`},"wpp-solid-hover":{light:`#136134`,dark:`#1a6d3e`,use:`Hover WhatsApp`},"ai-bg":{light:`#f2effb`,dark:`#2b2345`,use:`Conteúdo gerado por IA`},"ai-border":{light:`#c9bde8`,dark:`#55458a`,use:`Conteúdo gerado por IA`},"ai-text":{light:`#4b2e8a`,dark:`#cdbff5`,use:`Conteúdo gerado por IA`},"ai-solid":{light:`#5a3a9e`,dark:`#9a82dc`,use:`Conteúdo gerado por IA`},"chart-1":{light:`#164b35`,dark:`#4bb380`,use:`Gráfico: série principal`},"chart-2":{light:`#f2bd38`,dark:`#f2bd38`,use:`Gráfico: 2ª série`},"chart-3":{light:`#7fb598`,dark:`#b5dcc7`,use:`Gráfico: 3ª série`},"chart-4":{light:`#1e629c`,dark:`#5a9bd6`,use:`Gráfico: 4ª série`},"chart-rest":{light:`#d3e2d8`,dark:`#2c4739`,use:`Gráfico: contexto e trilho`},"vehicle-line":{light:`#164b35`,dark:`#93d3b3`,use:`Silhuetas`},"vehicle-body":{light:`#e4efe7`,dark:`#234132`,use:`Silhuetas`},"vehicle-body-2":{light:`#d7e7dc`,dark:`#2c4f3d`,use:`Silhuetas`},"vehicle-glass":{light:`#ffffff`,dark:`#0f1a15`,use:`Silhuetas`},"vehicle-detail":{light:`#287d50`,dark:`#4bb380`,use:`Silhuetas`},"vehicle-accent":{light:`#f2bd38`,dark:`#f2bd38`,use:`Silhuetas`},"vehicle-wheel":{light:`#222b26`,dark:`#e8efe9`,use:`Silhuetas`},"vehicle-hub":{light:`#edf0eb`,dark:`#16241d`,use:`Silhuetas`}},space:{1:4,2:8,3:12,4:16,5:20,6:24,8:32,10:40,12:48},radius:{badge:5,control:8,card:10,sheet:16,pill:999},text:{xs:12,sm:13,base:14,md:16,lg:18,xl:22,"2xl":28},touch:{min:44,app:48},font:`'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,shadow:{card:`0 1px 3px rgba(16, 40, 28, 0.05)`,raised:`0 10px 26px rgba(15, 36, 26, 0.14)`,modal:`0 20px 48px rgba(15, 36, 26, 0.22)`}},S_=[{version:`0.2.0`,date:`2026-12-23`,title:`Marca animada e 37 itens novos`,items:[[`Marca`,[`AnimatedLogo, com 12 animações`,`Splash`,`SystemBrand`]],[`Mídia`,[`Carousel`,`PhotoGallery`,`VideoPlayer`,`VideoGallery`,`NewsList`]],[`Agenda e mapas`,[`EventCalendar`,`DayList`,`BrazilMap`,`LocationMap`]],[`Formulários`,[`DatePicker`,`DateRangePicker`,`RichTextEditor`,`SignaturePad`,`DocumentSigner`,`BarcodeScanner`]],[`Dados e navegação`,[`VariationChart`,`SortableList`,`KanbanBoard`,`TreeView`,`OrgChart`,`ContactList`,`Linhas em árvore e escolha de colunas no DataTable`]],[`Estrutura e retorno`,[`SearchPage`,`ReportForm`,`CategoryCard`,`NoticeBar`]],[`Serviços`,[`useConfirm`,`useLoading`,`useSession`,`usePageTitle`,`createApi`,`Chave de CT-e, nome próprio, corte de texto e link seguro`]],[`Documentação`,[`Aba Testar, com os parâmetros ao vivo`,`Aba Prompt para IA`,`Cinco modelos de tela`]]]},{version:`0.1.0`,date:`2026-12-22`,title:`Primeira versão`,items:[[`Base`,[`63 componentes, tokens, formatadores e guia do padrão`,`Marca Serra adiante 1.0`]]]}],C_=[[`Marca`,/brand|logo/],[`Superfícies`,/^surface/],[`Texto`,/^text/],[`Bordas`,/^border/],[`Significado`,/^(success|warning|danger|info|wpp|ai)-/],[`Gráficos`,/^chart/],[`Silhuetas`,/^vehicle/]],w_=[[`Procure antes de criar`,`Se o componente existe aqui, use. Se falta algo, amplie a biblioteca em vez de criar uma versão no produto.`],[`Só tokens`,`Nenhuma cor, raio ou sombra fixa no código do produto. Use var(--token) ou a classe do Tailwind.`],[`Uma ação principal`,`Um botão primary por área. As demais são outline ou ghost.`],[`Cada cor tem um papel`,`Verde é ação. Amarelo é item ativo, destino, reputação e salvos. Roxo é conteúdo de IA. Vermelho é erro ou exclusão.`],[`Cor nunca fala sozinha`,`Toda situação tem texto. Todo botão só com ícone tem aria-label.`],[`Símbolos fixos`,`Quadrado é coleta, círculo dourado é entrega. Marcador é salvo. Estrela é reputação.`],[`Todos os estados`,`Toda tela com dados prevê carregando, vazio, erro e sem internet.`],[`Teclado e toque`,`Tudo funciona por teclado, com foco visível. No app, alvos de 48 px.`],[`Texto direto`,`Fale com “você”, comece pelo verbo e use frase normal, sem caixa alta. No erro, diga como resolver.`],[`Formato brasileiro`,`Valor, peso, data e documento passam pelos formatadores. Sem valor é “A combinar”, nunca R$ 0.`]],T_=[{nome:`Principal`,uso:`Fundo branco ou claro uniforme`,arquivo:`principal`,fundo:`#fff`},{nome:`Negativa`,uso:`Sobre o verde institucional #164B35`,arquivo:`negativa`,fundo:`#164b35`},{nome:`Uma cor`,uso:`Impressão com uma tinta`,arquivo:`mono`,fundo:`#f2bd38`},{nome:`Branca`,uso:`Fundos escuros, com a pista vazada`,arquivo:`branca`,fundo:`#0c2b1e`}],E_=[[`Fretes da empresa`,[`Todos da empresa veem os fretes.`,`Só quem publicou edita, pausa ou encerra.`,`Quem publicou ou o administrador pode excluir. A exclusão é lógica e preserva o histórico.`]],[`WhatsApp individual`,[`Cada pessoa conecta o próprio número em Minha conta > Meu WhatsApp, sem credenciais técnicas.`,`Cada pessoa vê só as próprias conversas.`]],[`Mensagens`,[`Recebida do motorista: à esquerda, fundo branco.`,`Resposta da IA: à direita, marcada como Assistente IA.`,`Enviada pelo responsável: à direita, verde suave.`,`Quando a IA pausa, avise que a conversa aguarda atenção.`]],[`Peso no app do motorista`,[`Mostre só o peso anunciado, sem saldo restante nem etiqueta de negociação parcial.`]],[`Páginas do portal web`,[`O frete tem página própria, com Visão geral, Interessados e Negociações.`,`Conversas de outros usuários ficam privadas.`,`Minha conta separa Minha conta, Empresa e Ajuda na navegação lateral.`]],[`Movimento`,[`Transições de 120 a 200 ms, respeitando quem reduz animações no aparelho.`]]],e1={comecar:function(){return E.jsxs(E.Fragment,{children:[E.jsx(`h2`,{children:`1. Instale`}),E.jsxs(`p`,{children:[`O pacote ainda não foi publicado. Rode `,E.jsx(`code`,{children:`npm run package`}),` neste projeto e instale o arquivo gerado no produto.`]}),E.jsx(b_,{code:`npm install ../ubi-cargas-components/ubi-cargas-components-0.2.0.tgz`}),E.jsx(`h2`,{children:`2. Ligue ao Next.js`}),E.jsxs(`p`,{children:[`No `,E.jsx(`code`,{children:`globals.css`}),`:`]}),E.jsx(b_,{code:`@import 'tailwindcss';
@import '@ubi-cargas/components/styles.css';
@import '@ubi-cargas/components/tailwind.css';`}),E.jsxs(`p`,{children:[`No `,E.jsx(`code`,{children:`layout.tsx`}),`, a fonte Inter precisa estar carregada. Um arquivo cliente liga os links e os avisos:`]}),E.jsx(b_,{code:`'use client';
import Link from 'next/link';
import { ToastProvider, UbiProvider } from '@ubi-cargas/components';

export function Providers({ children }) {
  return (
    <UbiProvider link={Link}>
      <ToastProvider>{children}</ToastProvider>
    </UbiProvider>
  );
}`}),E.jsx(b_,{code:`import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// <html lang="pt-BR" className={inter.variable} style={{ '--font-body': 'var(--font-inter)' }}>
//   <body className="uc-root"><Providers>{children}</Providers></body>`}),E.jsx(`h2`,{children:`3. Use`}),E.jsx(b_,{code:`import { Button, FreightCard } from '@ubi-cargas/components';

<FreightCard freight={frete} href={\`/fretes/\${frete.code}\`} />
<Button>Publicar frete</Button>`}),E.jsx(`h2`,{children:`App em React Native`}),E.jsx(`p`,{children:`Os componentes são para web. No Expo, use os mesmos tokens e formatadores e construa a tela com os componentes nativos.`}),E.jsx(b_,{code:`import { ubiColors, ubiRadius, ubiSpacing } from '@ubi-cargas/components/tokens';
import { formatMoney } from '@ubi-cargas/components/format';`}),E.jsx(`h2`,{children:`Tema`}),E.jsxs(`p`,{children:[`Claro é o padrão. Para o escuro, defina `,E.jsx(`code`,{children:`data-mode="dark"`}),` no `,E.jsx(`code`,{children:`html`}),`, ou `,E.jsx(`code`,{children:`"auto"`}),` para seguir o sistema.`]})]})},cores:function(){return E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Verde institucional para agir, amarelo para destacar. Cada token muda sozinho entre claro e escuro.`}),E.jsx(ss,{tone:`info`,title:`O tema escuro é uma proposta`,children:`O design system do UBI define só o tema claro. Aprove os tons escuros antes de usar em produção.`}),C_.map(([e,t])=>E.jsxs(`section`,{children:[E.jsx(`h2`,{children:e}),E.jsx(`ul`,{className:`swatches`,children:Object.entries(x_.color).filter(([e])=>t.test(e)).map(([e,t])=>E.jsxs(`li`,{children:[E.jsx(`i`,{style:{background:`var(--${e})`}}),E.jsxs(`div`,{children:[E.jsxs(`code`,{children:[`--`,e]}),E.jsx(`small`,{children:t.use}),E.jsxs(`small`,{children:[t.light,` / `,t.dark]})]})]},e))})]},e))]})},tipografia:function(){return E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Inter em quatro pesos: 400 para texto, 500 para apoio, 600 para títulos de bloco e 700 para títulos e valores. Números usam largura fixa.`}),E.jsx(A,{flush:!0,children:Object.entries(x_.text).reverse().map(([e,t])=>E.jsxs(`div`,{className:`type-row`,children:[E.jsxs(`code`,{children:[`--text-`,e,E.jsxs(`small`,{children:[t,`px`]})]}),E.jsx(`span`,{style:{fontSize:t,fontWeight:t>16?700:t>14?600:400},children:`Dourados a Paranaguá, 37 t`})]},e))})]})},"espaco-e-forma":function(){return E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Espaços em múltiplos de 4 px. Raios contidos: 8 px em controles, 10 px em cartões.`}),E.jsx(`h2`,{children:`Espaço`}),E.jsx(`ul`,{className:`spaces`,children:Object.entries(x_.space).map(([e,t])=>E.jsxs(`li`,{children:[E.jsxs(`code`,{children:[`--space-`,e]}),E.jsx(`i`,{style:{width:t*3}}),E.jsxs(`small`,{children:[t,`px`]})]},e))}),E.jsx(`h2`,{children:`Raio`}),E.jsx(`ul`,{className:`shapes`,children:Object.entries(x_.radius).map(([e,t])=>E.jsxs(`li`,{children:[E.jsx(`i`,{style:{borderRadius:t}}),E.jsxs(`code`,{children:[`--radius-`,e]}),E.jsxs(`small`,{children:[t,`px`]})]},e))}),E.jsx(`h2`,{children:`Sombra`}),E.jsx(`ul`,{className:`shapes`,children:Object.keys(x_.shadow).map(e=>E.jsxs(`li`,{children:[E.jsx(`i`,{style:{boxShadow:`var(--shadow-${e})`}}),E.jsxs(`code`,{children:[`--shadow-`,e]})]},e))})]})},"marca-e-icones":function(){return E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Marca “Serra adiante”, versão 1.0: a curva da rodovia vista da cabine, na base do U.`}),E.jsx(`ul`,{className:`versoes`,children:T_.map(e=>E.jsxs(`li`,{children:[E.jsx(`div`,{className:`logo-box`,style:{background:e.fundo},children:E.jsx(`img`,{src:`./marca/SVG/${e.arquivo}.svg`,alt:`Logo UBI Cargas, versão ${e.nome.toLowerCase()}`,height:84})}),E.jsx(`b`,{children:e.nome}),E.jsx(`small`,{children:e.uso})]},e.nome))}),E.jsx(`h2`,{children:`Símbolo`}),E.jsx(`p`,{children:`Use no ícone do app e no avatar. No primeiro contato com o público, mostre o nome completo. Em 16 px, use o desenho simplificado.`}),E.jsxs(`div`,{className:`uc-row`,style:{gap:20,alignItems:`flex-end`},children:[E.jsx(`img`,{src:`./marca/SVG/simbolo.svg`,alt:`Símbolo do UBI`,width:112,style:{borderRadius:25}}),E.jsx(`img`,{src:`./marca/SVG/simbolo.svg`,alt:`Símbolo em avatar redondo`,width:64,style:{borderRadius:`50%`}}),E.jsx(`img`,{src:`./marca/SVG/icone-16.svg`,alt:`Ícone simplificado`,width:16})]}),E.jsx(`h2`,{children:`Como usar`}),E.jsxs(`ul`,{className:`bullets`,children:[E.jsx(`li`,{children:`No topo do sistema, 34 px de altura no componente Logo.`}),E.jsx(`li`,{children:`Deixe em volta pelo menos a largura da haste esquerda do U.`}),E.jsx(`li`,{children:`Redimensione pela altura. Não estique, gire, contorne nem troque as cores da pista.`}),E.jsx(`li`,{children:`Use os SVGs como imagem externa.`})]}),E.jsx(vc,{items:[{name:`Manual de identidade visual`,detail:`PDF, 5 páginas`,href:`./marca/Manual-UBI-Cargas.pdf`},{name:`Logo principal`,detail:`SVG`,href:`./marca/SVG/principal.svg`},{name:`Símbolo`,detail:`SVG`,href:`./marca/SVG/simbolo.svg`}]}),E.jsx(`h2`,{children:`Ícones`}),E.jsx(`p`,{children:`Família Lucide, traço padrão, herdando a cor do texto. Alguns têm significado reservado:`}),E.jsx(`ul`,{className:`icons`,children:[[le,`Salvo`],[ti,`Reputação`],[Er,`Gerado por IA`],[_n,`WhatsApp`],[ui,`Veículo`],[ht,`Documento`],[pn,`Local`],[vr,`Busca`]].map(([e,t])=>E.jsxs(`li`,{children:[E.jsx(e,{"aria-hidden":!0}),t]},t))})]})},formatadores:function(){let e=[[`formatMoney(15800)`,ha(15800)],[`formatWeight(37000)`,ga(37e3)],[`formatDistance(1014)`,_a(1014)],[`formatDate('2026-12-28')`,xa(`2026-12-28`)],[`formatCNPJ('12ABC34501DE35')`,oa(`12ABC34501DE35`)],[`formatCPF('52998224725')`,aa(`52998224725`)],[`maskCPF('52998224725')`,ua(`52998224725`)],[`formatPhone('67999990000')`,sa(`67999990000`)],[`formatCEP('79002000')`,ca(`79002000`)],[`formatPlate('abc1d23')`,la(`abc1d23`)],[`plural(3, 'frete')`,Ta(3,`frete`)]].map(([e,t])=>({call:e,result:t}));return E.jsxs(E.Fragment,{children:[E.jsxs(`p`,{children:[`Funções puras em `,E.jsx(`code`,{children:`@ubi-cargas/components/format`}),`. Funcionam no navegador, no servidor e no React Native.`]}),E.jsx(A,{flush:!0,children:E.jsx(fc,{caption:`Formatadores`,rows:e,rowKey:e=>e.call,columns:[{key:`call`,header:`Chamada`,render:e=>E.jsx(`code`,{children:e.call})},{key:`result`,header:`Resultado`}]})}),E.jsxs(`p`,{children:[`Para validar: `,E.jsx(`code`,{children:`isValidCNPJ`}),`, `,E.jsx(`code`,{children:`isValidCPF`}),` e `,E.jsx(`code`,{children:`isValidPlate`}),`. O CNPJ aceita o formato com letras.`]})]})},"para-ias":function(){return E.jsxs(E.Fragment,{children:[E.jsxs(`p`,{children:[`Cole este contexto no início da conversa, ou no arquivo `,E.jsx(`code`,{children:`AGENTS.md`}),` do projeto. Ele é gerado do catálogo, então está sempre atualizado. Para um componente só, use a aba Prompt para IA da página dele.`]}),E.jsx(b_,{code:`Você vai desenvolver para o UBI Cargas, plataforma que liga motoristas de caminhão a transportadoras.
Use a biblioteca @ubi-cargas/components. Não crie botão, campo, cartão, tabela, modal ou gráfico próprios.

Regras:
${w_.map(([e,t],n)=>`${n+1}. ${e}: ${t}`).join(`
`)}

Componentes e serviços:
${__.map(e=>`- ${e.name}: ${e.summary}`).join(`
`)}

Se faltar um componente, diga qual e proponha na biblioteca, em vez de criar no produto.`})]})},novidades:function(){return E.jsxs(E.Fragment,{children:[E.jsxs(`p`,{children:[`Hoje são `,__.length,` componentes e serviços e `,v_.length,` modelos de tela.`]}),S_.map(e=>E.jsxs(`section`,{children:[E.jsxs(`h2`,{children:[e.version,`: `,e.title]}),E.jsx(`p`,{children:E.jsx(`small`,{children:xa(e.date)})}),e.items.map(([e,t])=>E.jsxs(`div`,{children:[E.jsx(`b`,{children:e}),E.jsx(`ul`,{className:`bullets`,children:t.map(e=>E.jsx(`li`,{children:e},e))})]},e))]},e.version))]})},produto:()=>E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Padrões operacionais do UBI, válidos para portal, apps e admin.`}),E_.map(([e,t])=>E.jsxs(`section`,{children:[E.jsx(`h2`,{children:e}),E.jsx(`ul`,{className:`bullets`,children:t.map(e=>E.jsx(`li`,{children:e},e))})]},e))]}),regras:()=>E.jsxs(E.Fragment,{children:[E.jsx(`p`,{children:`Valem para qualquer tela do UBI, feita por pessoa ou por IA.`}),E.jsx(`ol`,{className:`rules`,children:w_.map(([e,t])=>E.jsxs(`li`,{children:[E.jsx(`h2`,{children:e}),E.jsx(`p`,{children:t})]},e))})]})};function t1({slug:e,title:t}){let n=e1[e];return E.jsxs(`article`,{className:`prose`,children:[E.jsx(j,{title:t,breadcrumb:E.jsx(tc,{items:[{label:`Componentes`,href:`#/`},{label:`Fundamentos`},{label:t}]})}),n&&E.jsx(n,{})]})}var n1=Object.values([`import { useState } from 'react';
import { Badge, BrazilMap, DatePicker, DateRangePicker, DayList, EventCalendar, LocationMap, plural, type DateRange, type Uf } from '@ubi-cargas/components';

export function DateBasic() {
  const [coleta, setColeta] = useState('2026-12-28');
  return <div className="uc-grid"><DatePicker required label="Data de coleta" value={coleta} onChange={setColeta} hint="Digite ou escolha no calendário" /><DatePicker label="Entrega até" min={coleta} hint="Não aceita data antes da coleta" /></div>;
}

export function RangeBasic() {
  const [periodo, setPeriodo] = useState<DateRange>({ from: '2026-12-01', to: '2026-12-23' });
  return <div style={{ maxWidth: 320 }}><DateRangePicker label="Período do relatório" value={periodo} onChange={setPeriodo} /></div>;
}

export function EventsBasic() {
  const [aberto, setAberto] = useState('');
  return (
    <div className="uc-stack">
      <EventCalendar label="Agenda de coletas" defaultDate="2026-12-28" onEventClick={(e) => setAberto(e.title)} events={[
        { id: '1', title: 'Coleta UBI-4829', date: '2026-12-28', time: '07:00', detail: 'Soja, Dourados a Paranaguá' },
        { id: '2', title: 'Coleta UBI-4840', date: '2026-12-28', time: '13:30', detail: 'Milho, Maracaju a Santos' },
        { id: '3', title: 'CNH de João vence', date: '2026-12-30', tone: 'warning' },
        { id: '4', title: 'Entrega UBI-4831', date: '2026-12-24', time: '16:00', tone: 'success' },
        { id: '5', title: 'Coleta cancelada', date: '2026-12-10', time: '08:00', tone: 'danger' },
      ]} />
      {aberto && <p role="status">Aberto: {aberto}</p>}
    </div>
  );
}

export function DaysBasic() {
  return <DayList label="Documentos a vencer" items={[
    { id: '1', date: '2026-12-30', title: 'João Pereira', detail: 'CNH', aside: <Badge tone="warning">7 dias</Badge> }, { id: '2', date: '2026-12-30', title: 'Bitrem ABC-1D23', detail: 'CRLV-e', aside: <Badge tone="warning">7 dias</Badge> },
    { id: '3', date: '2027-01-08', title: 'Ana Lima', detail: 'RNTRC' }, { id: '4', date: '2027-01-21', title: 'Carlos Souza', detail: 'CNH' },
  ]} />;
}

export function MapStates() {
  const [uf, setUf] = useState<Uf | ''>('MS');
  return <BrazilMap label="Fretes por estado de coleta" value={uf} onChange={setUf} format={(v) => plural(v, 'frete')} values={{ MS: 142, MT: 188, PR: 97, SP: 121, GO: 76, RS: 54, SC: 38, MG: 61, BA: 33, TO: 18, MA: 12 }} />;
}

export function LocationBasic() {
  return <div style={{ maxWidth: 520 }}><LocationMap title="Porto de Paranaguá" address="Paranaguá, PR" lat={-25.5025} lng={-48.5158} /></div>;
}
`,`import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { AnimatedLogo, Button, Card, ChipGroup, LOGO_ANIMATIONS, Logo, Splash, SystemBrand, type LogoAnimation } from '@ubi-cargas/components';

const USO = {
  estrada: ['Estrada', 'A pista sobe pelo U até o horizonte e o nome chega em seguida.', 'Abertura, login'], montagem: ['Montagem', 'Cada letra entra por um lado e CARGAS sobe uma a uma.', 'Abertura, vídeo'],
  chegada: ['Chegada', 'A marca entra em velocidade e freia, como um caminhão no pátio.', 'Frete aceito, topo do site'], revelacao: ['Revelação', 'O U aparece grande no centro, vai para o lugar e revela o nome.', 'Abertura, vídeo'],
  letreiro: ['Letreiro', 'As letras caem uma a uma, com um pequeno quique.', 'Topo do sistema'], foco: ['Foco', 'A marca sai do desfoque enquanto as letras se juntam.', 'Abertura, vídeo'],
  carimbo: ['Carimbo', 'A marca desce e se fixa com um tremor curto.', 'Acordo confirmado, comprovante'], tracado: ['Traçado', 'O contorno é desenhado e depois recebe a cor.', 'Apresentação'],
  onda: ['Onda', 'Uma onda passa pelas letras, sem perder a leitura.', 'Espera longa'], farol: ['Farol', 'Uma luz amarela cruza a marca de tempos em tempos.', 'Carregando dados'],
  carregando: ['Carregando', 'Só o símbolo. A pista corre sem parar dentro do U.', 'No lugar do giro comum'], pulso: ['Pulso', 'O símbolo pulsa e solta duas ondas.', 'Conectando, sincronizando'],
};

export function LogoAnimations() {
  const [rodada, setRodada] = useState(0);
  const [modo, setModo] = useState(['loop']);
  const [fundo, setFundo] = useState(['claro']);
  const escuro = fundo[0] === 'verde';
  return (
    <div className="uc-stack">
      <div className="uc-row">
        <Button size="sm" iconLeft={<RotateCcw aria-hidden />} onClick={() => setRodada(rodada + 1)}>Reproduzir todas</Button>
        <ChipGroup single label="Repetição" value={modo} onChange={setModo} options={[{ value: 'loop', label: 'Em loop' }, { value: 'uma', label: 'Uma vez' }]} />
        <ChipGroup single label="Fundo" value={fundo} onChange={setFundo} options={[{ value: 'claro', label: 'Do tema' }, { value: 'verde', label: 'Verde' }]} />
      </div>
      <div className="uc-grid">
        {(Object.keys(LOGO_ANIMATIONS) as LogoAnimation[]).map((v) => (
          <Card key={v} headingLevel={3} title={USO[v][0]} subtitle={USO[v][1]} footer={<small>{USO[v][2]} · {LOGO_ANIMATIONS[v] ? \`\${(LOGO_ANIMATIONS[v] / 1000).toLocaleString('pt-BR')} s\` : 'contínua'}</small>}>
            <div style={{ display: 'grid', placeItems: 'center', height: 150, borderRadius: 8, overflow: 'hidden', background: escuro ? 'var(--surface-institutional)' : 'var(--surface-secondary)' }}>
              <AnimatedLogo key={\`\${rodada}-\${modo[0]}\`} variant={v} tone={escuro ? 'dark' : 'auto'} height={86} loop={modo[0] === 'loop'} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function LogoAnimatedOnce() {
  const [fim, setFim] = useState(false);
  return <div className="uc-row" style={{ gap: 24 }}><AnimatedLogo variant="chegada" height={64} onFinish={() => setFim(true)} /><span role="status">{fim ? 'Animação concluída' : 'Animando'}</span></div>;
}

export function LogoAsSpinner() {
  return <div className="uc-row" style={{ gap: 32 }}><AnimatedLogo variant="carregando" height={56} label="Carregando fretes" /><AnimatedLogo variant="pulso" height={56} label="Conectando ao WhatsApp" /><AnimatedLogo variant="carregando" height={24} label="Enviando" /></div>;
}

export function SplashBasic() {
  const [aberto, setAberto] = useState(true);
  const [avanco, setAvanco] = useState(0);
  useEffect(() => {
    if (!aberto) return;
    if (avanco >= 100) { const t = setTimeout(() => setAberto(false), 700); return () => clearTimeout(t); }
    const t = setTimeout(() => setAvanco(avanco + 4), 130);
    return () => clearTimeout(t);
  }, [aberto, avanco]);
  return (
    <div style={{ position: 'relative', height: 340, borderRadius: 10, overflow: 'hidden', display: 'grid', placeItems: 'center', background: 'var(--surface-primary)' }}>
      <Button variant="outline" onClick={() => { setAvanco(0); setAberto(true); }}>Abrir de novo</Button>
      <Splash contained open={aberto} progress={avanco} message="Buscando seus fretes" />
    </div>
  );
}

export function SystemBrands() {
  const logo = <Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" height={44} />;
  return (
    <div className="uc-row" style={{ gap: 48, alignItems: 'flex-start' }}>
      <SystemBrand logo={logo} name="Admin" description="Cadastros e auditoria" />
      <SystemBrand logo={logo} name="Financeiro" />
      <SystemBrand stacked logo={<AnimatedLogo variant="letreiro" height={84} />} name="Portal da transportadora" description="Entre para publicar fretes" />
    </div>
  );
}
`,`import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Avatar, Badge, Button, Card, ChatComposer, ChatThread, ColumnChart, DataTable, DownloadList, FreightStatusBadge, Funnel, KpiCard, KpiGrid, LineChart, ProportionBar, RankingChart, StatusList, Timeline, formatDate, formatMoney, type ChatMessage, type FreightStatus } from '@ubi-cargas/components';

export function BadgeTones() {
  return (
    <div className="uc-row">
      <Badge>Rascunho</Badge><Badge tone="brand">Acordo confirmado</Badge><Badge tone="accent">Destaque</Badge><Badge tone="success">Ativa</Badge>
      <Badge tone="warning">A vencer</Badge><Badge tone="danger">Vencido</Badge><Badge tone="info">Em análise</Badge><Badge tone="whatsapp">WhatsApp</Badge><Badge tone="ai">Gerado por IA</Badge>
    </div>
  );
}

export function AvatarBasic() {
  return <div className="uc-row" style={{ gap: 24 }}><Avatar name="João Pereira" detail="Motorista, Dourados" /><Avatar tone="soft" name="AgroSul Logística" /><Avatar imageOnly name="Marina Souza" /></div>;
}

const FRETES: { codigo: string; carga: string; rota: string; coleta: string; valor: number; situacao: FreightStatus }[] = [
  { codigo: 'UBI-4829', carga: 'Soja a granel', rota: 'Dourados, MS a Paranaguá, PR', coleta: '2026-12-28', valor: 15800, situacao: 'ativa' },
  { codigo: 'UBI-4831', carga: 'Fertilizante', rota: 'Paranaguá, PR a Rondonópolis, MT', coleta: '2026-12-23', valor: 18200, situacao: 'expira-hoje' },
  { codigo: 'UBI-4836', carga: 'Celulose', rota: 'Três Lagoas, MS a Santos, SP', coleta: '2027-01-04', valor: 9400, situacao: 'acordo' },
];

export function TableBasic() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Card flush>
      <DataTable caption="Fretes publicados" rows={FRETES} rowKey={(f) => f.codigo} selected={selected} onSelectedChange={setSelected} columns={[
        { key: 'codigo', header: 'Código', nowrap: true, sortValue: (f) => f.codigo },
        { key: 'carga', header: 'Carga', sortValue: (f) => f.carga },
        { key: 'rota', header: 'Rota' },
        { key: 'coleta', header: 'Coleta', sortValue: (f) => f.coleta, render: (f) => formatDate(f.coleta) },
        { key: 'situacao', header: 'Situação', render: (f) => <FreightStatusBadge status={f.situacao} /> },
        { key: 'valor', header: 'Valor', align: 'right', nowrap: true, sortValue: (f) => f.valor, render: (f) => formatMoney(f.valor) },
      ]} />
    </Card>
  );
}

export function TableStates() {
  return (
    <div className="uc-stack">
      <DataTable caption="Carregando" loading rows={[]} columns={[]} rowKey={() => ''} />
      <DataTable caption="Sem fretes" rows={[]} columns={[]} rowKey={() => ''} />
    </div>
  );
}

export function KpiBasic() {
  return (
    <KpiGrid>
      <KpiCard hero label="Fretes fechados no mês" value="38" detail="6 a mais que em novembro" />
      <KpiCard label="Ativos" value="24" detail="3 expiram hoje" />
      <KpiCard label="Tempo até o primeiro interesse" value="42 min" detail="Média de 30 dias" aside={<TrendingUp aria-hidden />} />
    </KpiGrid>
  );
}

export function FunnelBasic() {
  return <Funnel steps={[{ label: 'Visualizaram', value: 1240 }, { label: 'Abriram', value: 412 }, { label: 'Interessados', value: 96 }, { label: 'Acordos', value: 38 }]} />;
}

export function StatusListBasic() {
  return <StatusList items={[
    { id: '1', title: 'João Pereira', description: 'CNH enviada há 2 h', badge: <Badge tone="info">Em análise</Badge>, action: <Button size="sm" variant="outline">Analisar</Button> },
    { id: '2', title: 'Transportes Aurora', description: 'RNTRC conferido', badge: <Badge tone="success">Aprovado</Badge> },
  ]} />;
}

export function TimelineBasic() {
  return <Timeline items={[
    { id: '1', title: 'Acordo confirmado', time: '22/12, 09:10', description: 'AgroSul Logística e João Pereira' },
    { id: '2', title: 'Carregamento concluído', time: '23/12, 14:25' },
    { id: '3', title: 'Em viagem', time: 'agora', description: 'Perto de Londrina, PR', state: 'current' },
    { id: '4', title: 'Entrega em Paranaguá', time: 'previsão 25/12', state: 'pending' },
  ]} />;
}

export function DownloadBasic() {
  return <DownloadList items={[{ name: 'Contrato de frete UBI-4829', detail: 'PDF, 240 KB', href: '#/contrato' }, { name: 'Comprovante de entrega', detail: 'PDF, 1,1 MB', href: '#/comprovante' }]} />;
}

export function ColumnsBasic() {
  return <ColumnChart label="Fretes fechados por mês" series={['Fretes']} data={[{ label: 'jul', values: [22] }, { label: 'ago', values: [27] }, { label: 'set', values: [25] }, { label: 'out', values: [31] }, { label: 'nov', values: [32] }, { label: 'dez', values: [38] }]} />;
}

export function ColumnsStacked() {
  return <ColumnChart label="Fretes por canal" series={['App', 'WhatsApp', 'Web']} data={[{ label: 'set', values: [12, 9, 4] }, { label: 'out', values: [15, 10, 6] }, { label: 'nov', values: [17, 9, 6] }, { label: 'dez', values: [21, 11, 6] }]} />;
}

export function RankingBasic() {
  return <RankingChart label="Rotas com mais fretes" data={[{ label: 'Dourados a Paranaguá', value: 142 }, { label: 'Três Lagoas a Santos', value: 97 }, { label: 'Campo Grande a São Paulo', value: 88 }, { label: 'Rondonópolis a Santos', value: 61 }]} />;
}

export function ProportionBasic() {
  return <ProportionBar label="Origem dos interessados" parts={[{ label: 'App', value: 55 }, { label: 'WhatsApp', value: 29 }, { label: 'Web', value: 16 }]} />;
}

export function LineBasic() {
  return <LineChart label="Valor médio por frete" format={(v) => formatMoney(v)} data={[{ label: 'jul', value: 11200 }, { label: 'ago', value: 11900 }, { label: 'set', value: 11500 }, { label: 'out', value: 12800 }, { label: 'nov', value: 13100 }, { label: 'dez', value: 14300 }]} />;
}

export function ChatBasic() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', from: 'system', text: 'Conversa sobre o frete UBI-4829' },
    { id: '2', from: 'in', author: 'João Pereira', text: 'Boa tarde! Ainda precisa de graneleiro para segunda?', time: '14:02' },
    { id: '3', from: 'ai', text: 'Precisa sim. O carregamento é das 7h às 16h. Você já tem lona?', time: '14:02', status: 'lida' },
  ]);
  return (
    <Card flush>
      <ChatThread label="Conversa com João Pereira" messages={messages} />
      <ChatComposer suggestions={['Confirmar horário de carregamento', 'Pedir foto do CRLV-e']}
        onSend={(text) => setMessages([...messages, { id: String(messages.length + 1), from: 'out', text, time: '14:05', status: 'enviada' }])} />
    </Card>
  );
}
`,`import { useState } from 'react';
import { Info, RefreshCw } from 'lucide-react';
import { Alert, Button, ConfirmDialog, CookieBanner, Input, Modal, OfflineBar, Skeleton, Spinner, StateBox, Tooltip, VehicleIcon, useToast } from '@ubi-cargas/components';

export function AlertTones() {
  return (
    <div className="uc-stack">
      <Alert tone="info" title="Frete em análise">A publicação leva até 10 minutos.</Alert>
      <Alert tone="success" title="Documento aprovado">Sua CNH vale até 14/08/2029.</Alert>
      <Alert tone="warning" title="CRLV-e vence em 12 dias">Envie o novo documento para não perder fretes.</Alert>
      <Alert tone="danger" title="Não foi possível publicar">Informe a cidade de entrega e tente de novo.</Alert>
      <Alert tone="ai" title="Texto sugerido por IA">Revise antes de publicar.</Alert>
    </div>
  );
}

export function AlertAction() {
  const [open, setOpen] = useState(true);
  return open
    ? <Alert tone="warning" title="3 fretes expiram hoje" action={<Button size="sm" variant="outline">Renovar</Button>} onClose={() => setOpen(false)} />
    : <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>Mostrar aviso de novo</Button>;
}

export function ToastBasic() {
  const toast = useToast();
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => toast('Frete UBI-4829 publicado')}>Sucesso</Button>
      <Button variant="outline" onClick={() => toast('Frete pausado', { action: { label: 'Desfazer', onClick: () => toast('Frete ativo de novo') } })}>Com ação</Button>
      <Button variant="outline" onClick={() => toast('Não foi possível salvar. Confira a conexão.', { tone: 'danger' })}>Erro</Button>
    </div>
  );
}

export function ModalBasic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Ajustar valor</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Ajustar valor do frete" description="Os interessados serão avisados."
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={() => setOpen(false)}>Salvar valor</Button></>}>
        <Input label="Novo valor" prefix="R$" defaultValue="15.800" inputMode="numeric" />
      </Modal>
    </>
  );
}

export function ModalVariants() {
  const [variant, setVariant] = useState<'drawer' | 'sheet' | null>(null);
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => setVariant('drawer')}>Gaveta lateral (painel)</Button>
      <Button variant="outline" onClick={() => setVariant('sheet')}>Folha inferior (app)</Button>
      <Modal open={variant !== null} variant={variant ?? 'drawer'} onClose={() => setVariant(null)} title="Filtros"
        footer={<Button onClick={() => setVariant(null)}>Ver 24 fretes</Button>}>
        <div className="uc-stack"><Input label="Origem" /><Input label="Destino" /></div>
      </Modal>
    </div>
  );
}

export function ConfirmBasic() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  return (
    <>
      <Button variant="danger-outline" onClick={() => setOpen(true)}>Encerrar frete</Button>
      <ConfirmDialog danger open={open} title="Encerrar o frete UBI-4829?" confirmLabel="Encerrar frete" onClose={() => setOpen(false)}
        onConfirm={() => { setOpen(false); toast('Frete encerrado'); }}>
        Os 8 motoristas interessados serão avisados. Não dá para reabrir.
      </ConfirmDialog>
    </>
  );
}

export function TooltipBasic() {
  return <Tooltip content="Percentual pago antes da viagem"><Button variant="ghost" iconOnly aria-label="O que é adiantamento"><Info aria-hidden /></Button></Tooltip>;
}

export function SpinnerBasic() {
  return <div className="uc-row"><Spinner label="Buscando fretes" /><Button loading>Publicando</Button></div>;
}

export function SkeletonBasic() {
  return <div className="uc-grid"><Skeleton lines={4} /><Skeleton height={92} /></div>;
}

export function StateEmpty() {
  return (
    <StateBox icon={<VehicleIcon name="Carreta LS" width={120} />} title="Nenhum frete nesta rota" action={<Button variant="outline">Limpar filtros</Button>}>
      Amplie a região ou ative o aviso para receber novas cargas.
    </StateBox>
  );
}

export function StateOthers() {
  return (
    <div className="uc-grid">
      <StateBox kind="error" title="Não foi possível carregar os fretes" action={<Button size="sm" variant="outline" iconLeft={<RefreshCw aria-hidden />}>Tentar de novo</Button>} />
      <StateBox kind="offline" title="Você está sem internet">Os fretes salvos continuam disponíveis.</StateBox>
      <StateBox kind="not-found" title="Página não encontrada" action={<Button size="sm" href="#/">Ir para o início</Button>} />
    </div>
  );
}

export function OfflineBasic() {
  return <OfflineBar updatedAt="14:32" onRetry={() => undefined} />;
}

export function CookieBasic() {
  const [msg, setMsg] = useState('');
  return msg ? <p role="status">{msg}</p> : <CookieBanner policyHref="#/" onDecide={(c) => setMsg(\`Medição: \${c.analytics ? 'sim' : 'não'}. Marketing: \${c.marketing ? 'sim' : 'não'}.\`)} />;
}
`,`import { useState } from 'react';
import { ArrowRight, MessageCircle, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button, Checkbox, ChipGroup, Combobox, FileUpload, Input, RadioGroup, SearchInput, Select, Textarea, Toggle, isValidCNPJ } from '@ubi-cargas/components';

export function ButtonVariants() {
  return (
    <div className="uc-row">
      <Button>Publicar frete</Button>
      <Button variant="outline">Salvar rascunho</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="accent">Destacar frete</Button>
      <Button variant="whatsapp" iconLeft={<MessageCircle aria-hidden />}>Chamar no WhatsApp</Button>
      <Button variant="danger-outline">Encerrar</Button>
      <Button variant="danger">Encerrar frete</Button>
    </div>
  );
}

export function ButtonSizes() {
  return (
    <div className="uc-row">
      <Button size="xs">Extra pequeno</Button>
      <Button size="sm">Pequeno</Button>
      <Button>Médio</Button>
      <Button size="lg">Grande (app)</Button>
    </div>
  );
}

export function ButtonStates() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="uc-row">
      <Button iconLeft={<Plus aria-hidden />}>Novo frete</Button>
      <Button variant="outline" iconRight={<ArrowRight aria-hidden />}>Continuar</Button>
      <Button variant="outline" iconOnly aria-label="Editar frete"><Pencil aria-hidden /></Button>
      <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}>Salvar</Button>
      <Button disabled>Indisponível</Button>
    </div>
  );
}

export function InputBasic() {
  return (
    <div className="uc-grid">
      <Input label="Cidade de coleta" placeholder="Campo Grande, MS" required />
      <Input label="Valor do frete" prefix="R$" inputMode="numeric" hint="Deixe vazio para “A combinar”" />
      <Input label="Distância" suffix="km" inputMode="numeric" defaultValue="1.014" />
      <Input label="Data de coleta" type="date" />
    </div>
  );
}

export function InputMasks() {
  const [cnpj, setCnpj] = useState('12.ABC.345/01DE-35');
  return (
    <div className="uc-grid">
      <Input label="CNPJ" mask="cnpj" value={cnpj} onChange={(e) => setCnpj(e.target.value)}
        error={cnpj && !isValidCNPJ(cnpj) ? 'Confira o CNPJ: os dígitos finais não batem' : undefined}
        hint="Aceita o formato com letras" />
      <Input label="CPF" mask="cpf" placeholder="000.000.000-00" />
      <Input label="WhatsApp" mask="telefone" placeholder="(67) 00000-0000" />
      <Input label="CEP" mask="cep" placeholder="00000-000" />
      <Input label="Placa" mask="placa" placeholder="ABC-1D23" />
    </div>
  );
}

export function InputError() {
  return (
    <div className="uc-grid">
      <Input label="E-mail" type="email" defaultValue="contato@" error="Complete o e-mail, como nome@empresa.com.br" />
      <Input label="Código do frete" value="UBI-4829" disabled hint="Gerado na publicação" />
    </div>
  );
}

export function TextareaBasic() {
  return <Textarea label="Observações da carga" maxLength={280} hint="Horário de carregamento, exigências do pátio" defaultValue="Carregamento das 7h às 16h. Apresentar CNH e CRLV na portaria." />;
}

export function SelectBasic() {
  return (
    <div className="uc-grid">
      <Select label="Tipo de carga" placeholder="Selecione" options={[
        { value: 'graos', label: 'Grãos' }, { value: 'fertilizante', label: 'Fertilizante' }, { value: 'refrigerada', label: 'Refrigerada' },
      ]} />
      <Select label="Forma de pagamento" placeholder="Selecione" required error="Escolha como o motorista será pago" options={[
        { value: 'pix', label: 'Pix' }, { value: 'conta', label: 'Depósito em conta' },
      ]} />
    </div>
  );
}

const CIDADES = [
  { value: 'cgr', label: 'Campo Grande, MS' }, { value: 'dou', label: 'Dourados, MS' }, { value: 'tls', label: 'Três Lagoas, MS' },
  { value: 'ron', label: 'Rondonópolis, MT' }, { value: 'sts', label: 'Santos, SP' }, { value: 'png', label: 'Paranaguá, PR' },
];

export function ComboboxSingle() {
  return <Combobox label="Cidade de entrega" options={CIDADES} placeholder="Digite a cidade" hint="A busca ignora acentos" />;
}

export function ComboboxMultiple() {
  const [regioes, setRegioes] = useState(['cgr', 'dou']);
  return <Combobox multiple label="Cidades de interesse" options={CIDADES} value={regioes} onChange={setRegioes} />;
}

export function CheckboxBasic() {
  const [sel, setSel] = useState(['lona']);
  const itens = [{ id: 'lona', nome: 'Lona' }, { id: 'rastreador', nome: 'Rastreador' }, { id: 'cintas', nome: 'Cintas' }];
  return (
    <div>
      <Checkbox label="Todas as exigências" checked={sel.length === itens.length} indeterminate={sel.length > 0 && sel.length < itens.length}
        onChange={(e) => setSel(e.target.checked ? itens.map((i) => i.id) : [])} />
      {itens.map((i) => (
        <Checkbox key={i.id} label={i.nome} checked={sel.includes(i.id)}
          onChange={(e) => setSel(e.target.checked ? [...sel, i.id] : sel.filter((s) => s !== i.id))} />
      ))}
    </div>
  );
}

export function RadioBasic() {
  return <RadioGroup label="Quem paga o pedágio?" defaultValue="empresa" options={[
    { value: 'empresa', label: 'Transportadora' }, { value: 'motorista', label: 'Motorista', description: 'Informe no anúncio' },
  ]} />;
}

export function RadioCards() {
  return <RadioGroup cards label="Tipo de carga" defaultValue="completa" options={[
    { value: 'completa', label: 'Carga completa', description: 'Ocupa o veículo inteiro' },
    { value: 'complemento', label: 'Complemento', description: 'Divide espaço com outra carga' },
  ]} />;
}

export function ToggleBasic() {
  const [on, setOn] = useState(true);
  return (
    <div>
      <Toggle label="Receber fretes no WhatsApp" description="Só cargas compatíveis com seu veículo" checked={on} onChange={setOn} />
      <Toggle label="Mostrar meu telefone" description="Liberado depois do acordo" disabled />
    </div>
  );
}

export function SearchBasic() {
  const [busca, setBusca] = useState('soja');
  return <SearchInput label="Buscar por carga, rota ou código" value={busca} onChange={setBusca} />;
}

export function ChipsBasic() {
  return <ChipGroup label="Filtrar fretes" defaultValue={['compativel']} options={[
    { value: 'compativel', label: 'Compatíveis' }, { value: 'perto', label: 'Perto de mim' }, { value: 'adiantamento', label: 'Com adiantamento' }, { value: 'hoje', label: 'Coleta hoje' },
  ]} />;
}

export function UploadBasic() {
  return <FileUpload label="CRLV-e do cavalo" accept=".pdf,image/*" hint="PDF ou foto, até 10 MB" />;
}

export function UploadMultiple() {
  return <FileUpload multiple label="Fotos do veículo" accept="image/*" maxSizeMB={5} hint="Frente, laterais e traseira, até 5 MB cada" />;
}

export function ButtonDestructive() {
  return <Button variant="danger-outline" size="sm" iconLeft={<Trash2 aria-hidden />}>Excluir rascunho</Button>;
}
`,`import { useState } from 'react';
import { Avatar, Button, DocumentCard, FREIGHT_STATUS, FreightCard, FreightStatusBadge, Price, PriceBar, Rating, Reputation, RoleGate, RouteLine, SaveButton, VEHICLES, VehicleIcon, VehiclePicker, documentStateFromExpiry, type Freight, type FreightStatus } from '@ubi-cargas/components';

const SOJA: Freight = {
  code: 'UBI-4829', cargo: 'Soja a granel', origin: 'Dourados, MS', destination: 'Paranaguá, PR', distanceKm: 1014, weightKg: 37000,
  price: 15800, advance: 70, specs: ['Bitrem', 'Graneleiro', 'Lona'], status: 'ativa', pickupDate: '2026-12-28', company: { name: 'AgroSul Logística', rating: 4.8 },
};

export function FreightDriver() {
  const [saved, setSaved] = useState(true);
  return (
    <div className="uc-grid">
      <FreightCard freight={SOJA} href="#/frete/UBI-4829" postedAt="há 14 min" saved={saved} onSavedChange={setSaved} headingLevel={4} />
      <FreightCard freight={{ ...SOJA, code: 'UBI-4836', cargo: 'Celulose em fardos', origin: 'Três Lagoas, MS', destination: 'Santos, SP', distanceKm: 690, price: null, advance: undefined, specs: ['Carreta LS', 'Sider'], company: { name: 'Transportes Aurora', rating: 4.6 } }} href="#/frete/UBI-4836" postedAt="há 2 h" headingLevel={4} />
    </div>
  );
}

export function FreightCompany() {
  return <div className="uc-grid"><FreightCard view="company" freight={SOJA} href="#/frete/UBI-4829" headingLevel={4} footer={<><Avatar tone="soft" name="Marina Souza" /><Button size="xs" variant="outline">8 interessados</Button></>} /></div>;
}

export function StatusAll() {
  return <div className="uc-row">{(Object.keys(FREIGHT_STATUS) as FreightStatus[]).map((s) => <FreightStatusBadge key={s} status={s} />)}</div>;
}

export function RouteVertical() {
  return <RouteLine origin="Dourados, MS" destination="Paranaguá, PR" originDetail="1.014 km" destinationDetail="Coleta 28/12/2026" />;
}

export function RouteHorizontal() {
  return <RouteLine horizontal origin="Dourados, MS" destination="Paranaguá, PR" />;
}

export function PriceBasic() {
  return <div className="uc-row" style={{ gap: 28 }}><Price value={15800} advance={70} /><Price value={null} /><Price size="lg" value={9450.5} /></div>;
}

export function RatingBasic() {
  return <div className="uc-row" style={{ gap: 28 }}><Rating value={4.8} count={214} /><Rating value={5} count={1} /></div>;
}

export function SaveBasic() {
  const [saved, setSaved] = useState(false);
  return <SaveButton saved={saved} onChange={setSaved} label="Soja, Dourados a Paranaguá" />;
}

export function VehicleIcons() {
  return <div className="uc-row" style={{ gap: 22 }}>{VEHICLES.slice(3, 11).map((v) => <figure key={v.nome} style={{ textAlign: 'center' }}><VehicleIcon name={v.nome} /><figcaption>{v.nome}</figcaption></figure>)}</div>;
}

export function PickerVehicle() {
  const [veiculos, setVeiculos] = useState(['Bitrem']);
  return <VehiclePicker value={veiculos} onChange={setVeiculos} />;
}

export function PickerBodywork() {
  return <VehiclePicker kind="bodywork" defaultValue={['Graneleiro']} />;
}

export function DocumentsAll() {
  return (
    <div className="uc-grid">
      <DocumentCard name="CNH" state="aprovado" expires="2029-08-14" />
      <DocumentCard name="CRLV-e" state={documentStateFromExpiry('2027-01-04', new Date(2026, 11, 23))} expires="2027-01-04" now={new Date(2026, 11, 23)} action={<Button size="sm" variant="outline">Atualizar</Button>} />
      <DocumentCard name="RNTRC" state="em-analise" />
      <DocumentCard name="Comprovante de residência" state="recusado" reason="Foto cortada. Envie a página inteira." action={<Button size="sm" variant="outline">Reenviar</Button>} />
    </div>
  );
}

export function ReputationBasic() {
  return <div style={{ maxWidth: 420 }}><Reputation score={4.8} count={214} verified /></div>;
}

export function PriceBarBasic() {
  return <div style={{ maxWidth: 390 }}><PriceBar price={15800} advance={70} action={<Button size="lg" block variant="whatsapp">Tenho interesse</Button>} /></div>;
}

export function RoleBasic() {
  const [perfil, setPerfil] = useState('operador');
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => setPerfil(perfil === 'admin' ? 'operador' : 'admin')}>Perfil: {perfil}</Button>
      <RoleGate role={perfil} allow={['admin']} fallback="Sem acesso à exclusão"><Button variant="danger-outline">Excluir transportadora</Button></RoleGate>
    </div>
  );
}
`,`import { useState } from 'react';
import { ArrowDown, Bell, Bookmark, Building2, Copy, FileText, House, MoreHorizontal, Pause, Search, Settings, Truck, Trash2, UserRound, Users } from 'lucide-react';
import { Accordion, Avatar, BottomNav, Breadcrumb, Button, Card, CommandSearch, DropdownMenu, Footer, LinkList, Logo, OnThisPage, PageHeader, Pagination, Sidebar, SortControl, Steps, Tabs, Topbar } from '@ubi-cargas/components';

export function CardBasic() {
  return (
    <div className="uc-grid">
      <Card headingLevel={4} title="Contato do frete" subtitle="Visível após o interesse" action={<Button size="xs" variant="ghost">Editar</Button>} footer={<small>Atualizado há 14 min</small>}>
        Marina Souza, (67) 99999-0000
      </Card>
      <Card headingLevel={4} surface="secondary" title="Bloco recuado">Para agrupar dentro de outro cartão.</Card>
      <Card headingLevel={4} surface="attention" title="Pendência">Falta enviar o comprovante de residência.</Card>
    </div>
  );
}

export function PageHeaderBasic() {
  return <PageHeader title="Meus fretes" subtitle="24 ativos, 3 expiram hoje"
    breadcrumb={<Breadcrumb items={[{ label: 'Painel', href: '#/' }, { label: 'Meus fretes' }]} />}
    actions={<><Button variant="outline">Importar planilha</Button><Button>Publicar frete</Button></>} />;
}

export function LogoBasic() {
  return (
    <div className="uc-row" style={{ gap: 24 }}>
      <Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />
      <div style={{ background: 'var(--surface-institutional)', padding: 14, borderRadius: 8 }}><Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" /></div>
    </div>
  );
}

export function TopbarLight() {
  return <Topbar logo={<Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />}
    items={[{ label: 'Painel', href: '#/a', active: true }, { label: 'Fretes', href: '#/b' }, { label: 'Interessados', href: '#/c', badge: 8 }]}
    end={<><Button variant="ghost" iconOnly aria-label="Avisos"><Bell aria-hidden /></Button><Avatar imageOnly name="Marina Souza" /></>} />;
}

export function TopbarInstitutional() {
  return <Topbar tone="institutional" logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" />}
    items={[{ label: 'Visão geral', href: '#/a', active: true }, { label: 'Motoristas', href: '#/b' }]} />;
}

export function SidebarBasic() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Sidebar label="Menu do admin" groups={[
        { label: 'Operação', items: [{ label: 'Visão geral', href: '#/a', icon: <House aria-hidden />, active: true }, { label: 'Fretes', href: '#/b', icon: <Truck aria-hidden /> }, { label: 'Documentos', href: '#/c', icon: <FileText aria-hidden />, badge: 12 }] },
        { label: 'Cadastros', items: [{ label: 'Motoristas', href: '#/d', icon: <Users aria-hidden /> }, { label: 'Transportadoras', href: '#/e', icon: <Building2 aria-hidden /> }] },
      ]} />
    </div>
  );
}

export function BottomNavBasic() {
  return (
    <div style={{ maxWidth: 390 }}>
      <BottomNav items={[
        { label: 'Fretes', href: '#/a', icon: <Search aria-hidden />, active: true }, { label: 'Salvos', href: '#/b', icon: <Bookmark aria-hidden /> },
        { label: 'Avisos', href: '#/c', icon: <Bell aria-hidden />, badge: 3 }, { label: 'Perfil', href: '#/d', icon: <UserRound aria-hidden /> },
      ]} />
    </div>
  );
}

export function FooterBasic() {
  return <Footer logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" height={56} />} legal="UBI Cargas. Todos os direitos reservados."
    groups={[{ title: 'Motorista', links: [{ label: 'Buscar fretes', href: '#/a' }, { label: 'Baixar o app', href: '#/b' }] }, { title: 'Transportadora', links: [{ label: 'Publicar frete', href: '#/c' }, { label: 'Planos', href: '#/d' }] }]} />;
}

export function TabsBasic() {
  return <Tabs label="Situação dos fretes" tabs={[
    { id: 'ativos', label: 'Ativos', count: 24, content: 'Fretes visíveis para motoristas.' },
    { id: 'pausados', label: 'Pausados', count: 2, content: 'Fretes fora da busca até você reativar.' },
    { id: 'encerrados', label: 'Encerrados', content: 'Histórico dos últimos 12 meses.' },
  ]} />;
}

export function AccordionBasic() {
  return <Accordion single items={[
    { id: '1', title: 'Quando recebo o adiantamento?', content: 'Depois do carregamento, conforme o combinado no anúncio.', open: true },
    { id: '2', title: 'Quais documentos preciso enviar?', content: 'CNH com EAR, CRLV-e de cada veículo e RNTRC ativo.' },
    { id: '3', title: 'Posso cancelar um acordo?', content: 'Sim. Avise a transportadora pelo app antes da coleta.' },
  ]} />;
}

export function StepsBasic() {
  return <Steps current={1} steps={['Carga', 'Rota', 'Veículo', 'Valor', 'Revisão']} />;
}

export function StepsCompact() {
  return <div style={{ maxWidth: 340 }}><Steps compact current={2} steps={['Dados pessoais', 'CNH', 'Veículo', 'Regiões']} /></div>;
}

export function BreadcrumbBasic() {
  return <Breadcrumb items={[{ label: 'Painel', href: '#/' }, { label: 'Fretes', href: '#/fretes' }, { label: 'UBI-4829' }]} />;
}

export function MenuBasic() {
  return <DropdownMenu trigger={<MoreHorizontal aria-hidden />} buttonProps={{ iconOnly: true, 'aria-label': 'Ações do frete UBI-4829' }} items={[
    { label: 'Duplicar', icon: <Copy aria-hidden />, onSelect: () => undefined }, { label: 'Pausar', icon: <Pause aria-hidden />, onSelect: () => undefined },
    'separator', { label: 'Encerrar', icon: <Trash2 aria-hidden />, danger: true, onSelect: () => undefined },
  ]} />;
}

export function PaginationBasic() {
  const [page, setPage] = useState(6);
  const [size, setSize] = useState(10);
  return <Pagination page={page} pageSize={size} total={248} onPageChange={setPage} pageSizes={[10, 25, 50]} onPageSizeChange={(s) => { setSize(s); setPage(1); }} />;
}

export function SortBasic() {
  const [sort, setSort] = useState({ by: 'valor', asc: false });
  return <SortControl value={sort.by} ascending={sort.asc} onChange={(by, asc) => setSort({ by, asc })} options={[{ value: 'valor', label: 'Valor do frete' }, { value: 'distancia', label: 'Distância' }, { value: 'coleta', label: 'Data de coleta' }]} />;
}

export function LinkListBasic() {
  return <LinkList items={[
    { label: 'Meus veículos', description: '2 cadastrados', href: '#/a', icon: <Truck aria-hidden /> },
    { label: 'Documentos', description: '1 a vencer', href: '#/b', icon: <FileText aria-hidden /> },
    { label: 'Preferências', href: '#/c', icon: <Settings aria-hidden /> },
  ]} />;
}

export function CommandBasic() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  return (
    <div className="uc-row">
      <Button variant="outline" iconLeft={<Search aria-hidden />} onClick={() => setOpen(true)}>Buscar no painel</Button>{msg}
      <CommandSearch open={open} onClose={() => setOpen(false)} placeholder="Buscar frete, motorista ou página" onSelect={(id) => setMsg(\`Abrir: \${id}\`)} items={[
        { id: 'UBI-4829', label: 'UBI-4829', description: 'Soja, Dourados a Paranaguá', group: 'Frete' },
        { id: 'motoristas', label: 'Motoristas', group: 'Página' }, { id: 'documentos', label: 'Documentos em análise', group: 'Página', keywords: 'cnh crlv' },
      ]} />
    </div>
  );
}

export function TocBasic() {
  return <div style={{ maxWidth: 220 }}><OnThisPage items={[{ id: 'toc-carga', label: 'Carga' }, { id: 'toc-rota', label: 'Rota' }, { id: 'toc-valor', label: 'Valor' }]} /></div>;
}

export function PageHeaderSimple() {
  return <PageHeader title="Documentos" subtitle="Envie e acompanhe a validade" actions={<Button variant="outline" iconLeft={<ArrowDown aria-hidden />}>Baixar todos</Button>} />;
}
`,`import { useState } from 'react';
import { FileText, Truck, Users } from 'lucide-react';
import { Button, Card, Carousel, CategoryCard, NewsList, NoticeBar, PhotoGallery, VideoGallery, VideoPlayer, plural } from '@ubi-cargas/components';

const FOTOS = [
  { id: '1', src: './exemplos/foto-1.svg', alt: 'Bitrem na estrada', title: 'Lateral direita', detail: 'Enviada em 22/12' },
  { id: '2', src: './exemplos/foto-2.svg', alt: 'Carreta LS na estrada', title: 'Lateral esquerda', detail: 'Enviada em 22/12' },
  { id: '3', src: './exemplos/foto-3.svg', alt: 'Truck na estrada', title: 'Frente', detail: 'Enviada em 21/12' },
  { id: '4', src: './exemplos/foto-4.svg', alt: 'Rodotrem na estrada', title: 'Traseira', detail: 'Enviada em 21/12' },
];

export function CarouselImages() {
  return <Carousel label="Fotos do veículo" items={FOTOS.map((f) => ({ id: f.id, content: <img src={f.src} alt={f.alt} style={{ aspectRatio: '16 / 7' }} /> }))} />;
}

export function CarouselCards() {
  return <Carousel perView={3} label="Dicas para o motorista" items={['Complete seu perfil', 'Envie o CRLV-e', 'Ative os avisos', 'Informe suas regiões', 'Peça avaliação'].map((t, i) => ({ id: t, content: <Card headingLevel={3} title={t} subtitle={\`Dica \${i + 1} de 5\`}>Perfis completos recebem mais propostas.</Card> }))} />;
}

export function CarouselAuto() {
  return <Carousel autoPlay={4000} label="Destaques" items={FOTOS.slice(0, 3).map((f) => ({ id: f.id, content: <img src={f.src} alt={f.alt} style={{ aspectRatio: '16 / 6' }} /> }))} />;
}

export function NoticeBasic() {
  return <NoticeBar items={[
    { id: '1', text: 'Manutenção no domingo, das 2h às 4h', detail: 'O app do motorista continua funcionando' },
    { id: '2', text: 'Novo: ajuste o valor sem republicar o frete', detail: 'Disponível no portal', href: '#/novidade' },
    { id: '3', text: 'CNPJ com letras já é aceito no cadastro' },
  ]} />;
}

export function PhotosBasic() {
  return <PhotoGallery label="Fotos do veículo" items={FOTOS} />;
}

export function PhotosSelect() {
  const [marcadas, setMarcadas] = useState(['2']);
  return <div className="uc-stack"><PhotoGallery label="Fotos para excluir" items={FOTOS} selected={marcadas} onSelectedChange={setMarcadas} /><div><Button variant="danger-outline" size="sm" disabled={!marcadas.length}>Excluir {plural(marcadas.length, 'foto')}</Button></div></div>;
}

export function VideoBasic() {
  return <div style={{ maxWidth: 560 }}><VideoPlayer src="https://www.youtube.com/watch?v=aqz-KE-bpKQ" title="Vídeo de demonstração (Big Buck Bunny, Blender)" poster="./exemplos/foto-1.svg" duration="10:34" /></div>;
}

export function VideosBasic() {
  return <VideoGallery label="Ajuda em vídeo" items={['Como publicar um frete', 'Como enviar documentos', 'Como conectar o WhatsApp'].map((title, i) => ({ id: title, title, src: 'https://youtu.be/aqz-KE-bpKQ', detail: 'Demonstração', duration: ['2:40', '1:55', '3:10'][i], poster: \`./exemplos/foto-\${i + 4}.svg\` }))} />;
}

export function NewsBasic() {
  return <NewsList items={[
    { id: '1', title: 'Safra aumenta a procura por graneleiros em Dourados', summary: 'Fretes para Paranaguá lideram as buscas da semana.', date: '2026-12-21', href: '#/noticia/1', image: './exemplos/foto-1.svg', source: 'UBI Cargas' },
    { id: '2', title: 'Como preparar o caminhão para a viagem de fim de ano', summary: 'Pneus, freios e documentos que valem a conferência.', date: '2026-12-18', href: '#/noticia/2', image: './exemplos/foto-2.svg' },
  ]} />;
}

export function CategoryBasic() {
  return (
    <div className="uc-grid">
      <CategoryCard featured title="Buscar fretes" description="Cargas compatíveis com seu veículo e sua região." href="#/fretes" icon={<Truck />} meta="1.240 abertos" />
      <CategoryCard title="Documentos" description="CNH, CRLV-e e RNTRC, com aviso de vencimento." href="#/documentos" icon={<FileText />} meta="1 a vencer" />
      <CategoryCard title="Transportadoras" description="Empresas verificadas e avaliadas." href="#/empresas" icon={<Users />} meta="86 empresas" />
    </div>
  );
}
`,`import { useState } from 'react';
import { Building2, Folder, Truck, UserRound } from 'lucide-react';
import { BarcodeScanner, Card, ContactList, DataTable, DocumentSigner, KanbanBoard, OrgChart, ReportForm, RichTextEditor, SearchPage, SignaturePad, SortableList, StateBox, TreeView, VariationChart, formatAccessKey, formatMoney, formatWeight, isValidAccessKey, useToast, DatePicker, Input, Pagination, Select, Button } from '@ubi-cargas/components';

export function SortableBasic() {
  const [paradas, setParadas] = useState([{ id: 'a', label: 'Dourados, MS' }, { id: 'b', label: 'Maringá, PR' }, { id: 'c', label: 'Ponta Grossa, PR' }, { id: 'd', label: 'Paranaguá, PR' }]);
  return <div style={{ maxWidth: 420 }}><SortableList label="Paradas da rota" items={paradas} onReorder={(ids) => setParadas(ids.map((id) => paradas.find((p) => p.id === id)!))} /></div>;
}

export function KanbanBasic() {
  const [lugar, setLugar] = useState<Record<string, string>>({ João: 'novos', Ana: 'novos', Carlos: 'conversa', Rita: 'acordo' });
  const colunas = [{ id: 'novos', title: 'Interessados' }, { id: 'conversa', title: 'Em conversa' }, { id: 'acordo', title: 'Acordo' }];
  return <KanbanBoard label="Negociações do frete" onMove={(nome, coluna) => setLugar({ ...lugar, [nome]: coluna })} columns={colunas.map((c) => ({ ...c, items: Object.keys(lugar).filter((n) => lugar[n] === c.id).map((n) => ({ id: n, label: n, content: <><b>{n}</b><small>Bitrem graneleiro</small></> })) }))} />;
}

export function TreeBasic() {
  const [escolhido, setEscolhido] = useState('ms');
  return <div style={{ maxWidth: 380 }}><TreeView label="Regiões de atuação" selected={escolhido} onSelect={setEscolhido} defaultOpen={['co']} nodes={[
    { id: 'co', label: 'Centro-Oeste', icon: <Folder aria-hidden />, meta: '406', children: [{ id: 'ms', label: 'Mato Grosso do Sul', meta: '142' }, { id: 'mt', label: 'Mato Grosso', meta: '188' }, { id: 'go', label: 'Goiás', meta: '76' }] },
    { id: 'sul', label: 'Sul', icon: <Folder aria-hidden />, meta: '189', children: [{ id: 'pr', label: 'Paraná', meta: '97' }, { id: 'rs', label: 'Rio Grande do Sul', meta: '54' }, { id: 'sc', label: 'Santa Catarina', meta: '38' }] },
  ]} /></div>;
}

export function OrgBasic() {
  return <OrgChart label="Equipe da transportadora" root={{ id: '1', name: 'Marina Souza', role: 'Diretora', children: [
    { id: '2', name: 'Paulo Reis', role: 'Operação', children: [{ id: '4', name: 'Bia Nunes', role: 'Publicação' }, { id: '5', name: 'Leo Castro', role: 'Atendimento' }] },
    { id: '3', name: 'Carla Dias', role: 'Financeiro' },
  ] }} />;
}

export function SignatureBasic() {
  const [assinado, setAssinado] = useState(false);
  return <div style={{ maxWidth: 520 }}><SignaturePad label="Assinatura de quem recebeu a carga" onChange={(svg) => setAssinado(!!svg)} /><p role="status">{assinado ? 'Assinatura registrada' : 'Sem assinatura'}</p></div>;
}

export function SignerBasic() {
  const [docs, setDocs] = useState([{ id: '1', name: 'Contrato de frete UBI-4829', detail: 'PDF, 240 KB', href: '#/contrato' }, { id: '2', name: 'Termo de responsabilidade', detail: 'PDF, 90 KB', href: '#/termo' }, { id: '3', name: 'Cadastro do veículo', detail: 'Assinado em 20/12', href: '#/cadastro', signed: true }]);
  return <DocumentSigner documents={docs} onSign={(ids) => setDocs(docs.map((d) => (ids.includes(d.id) ? { ...d, signed: true, detail: 'Assinado agora' } : { ...d, signed: !!d.signed })))} />;
}

export function ScannerBasic() {
  const [chave, setChave] = useState('');
  return <div className="uc-stack" style={{ maxWidth: 560 }}><BarcodeScanner label="Chave do CT-e" onDetect={setChave} validate={(c) => (isValidAccessKey(c) ? undefined : 'A chave tem 44 números e termina com um dígito que confere os outros')} />{chave && <p role="status">Lida: <b className="uc-num">{formatAccessKey(chave)}</b></p>}</div>;
}

export function RichBasic() {
  return <RichTextEditor label="Descrição da vaga" hint="Negrito, listas e links. O resto é removido ao colar." defaultValue="<p>Carga <strong>paletizada</strong>, com:</p><ul><li>Lona obrigatória</li><li>Rastreador ativo</li></ul>" />;
}

export function VariationBasic() {
  return <div className="uc-grid"><VariationChart label="Fretes fechados" max={40} from={{ label: 'nov', value: 32 }} to={{ label: 'dez', value: 38 }} /><VariationChart label="Cancelamentos" max={40} lowerIsBetter from={{ label: 'nov', value: 9 }} to={{ label: 'dez', value: 5 }} /><VariationChart label="Publicados" max={40} from={{ label: 'nov', value: 36 }} to={{ label: 'dez', value: 31 }} /></div>;
}

export function TableTree() {
  type Linha = { nome: string; peso: number; valor: number; itens?: Linha[] };
  const linhas: Linha[] = [
    { nome: 'AgroSul Logística', peso: 111000, valor: 47400, itens: [{ nome: 'UBI-4829', peso: 37000, valor: 15800 }, { nome: 'UBI-4840', peso: 74000, valor: 31600 }] },
    { nome: 'Transportes Aurora', peso: 28000, valor: 9400, itens: [{ nome: 'UBI-4836', peso: 28000, valor: 9400 }] },
  ];
  return <Card flush><DataTable caption="Fretes por transportadora" rows={linhas} rowKey={(l) => l.nome} getChildren={(l) => l.itens} columns={[{ key: 'nome', header: 'Transportadora', sortValue: (l) => l.nome }, { key: 'peso', header: 'Peso', align: 'right', sortValue: (l) => l.peso, render: (l) => formatWeight(l.peso) }, { key: 'valor', header: 'Valor', align: 'right', sortValue: (l) => l.valor, render: (l) => formatMoney(l.valor) }]} /></Card>;
}

export function TableColumns() {
  return <DataTable columnPicker caption="Motoristas" rowKey={(m) => m.nome} rows={[{ nome: 'João Pereira', veiculo: 'Bitrem', cidade: 'Dourados, MS', nota: '4,9' }, { nome: 'Ana Lima', veiculo: 'Carreta LS', cidade: 'Maringá, PR', nota: '4,7' }]} columns={[{ key: 'nome', header: 'Nome' }, { key: 'veiculo', header: 'Veículo' }, { key: 'cidade', header: 'Cidade' }, { key: 'nota', header: 'Nota', align: 'right' }]} />;
}

export function SearchPageBasic() {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('');
  const todos = [{ nome: 'João Pereira', cidade: 'Dourados, MS' }, { nome: 'Ana Lima', cidade: 'Maringá, PR' }, { nome: 'Carlos Souza', cidade: 'Campo Grande, MS' }];
  const linhas = todos.filter((t) => t.nome.toLowerCase().includes(filtro.toLowerCase()));
  return (
    <SearchPage title="Motoristas" subtitle="Cadastros da sua região" total={linhas.length} itemName="motorista" actions={<Button variant="outline">Exportar</Button>}
      filters={<><Input label="Nome" value={busca} onChange={(e) => setBusca(e.target.value)} /><Select label="Situação" placeholder="Todas" options={[{ value: 'ok', label: 'Aprovado' }, { value: 'an', label: 'Em análise' }]} /></>}
      moreFilters={<><Input label="Cidade" /><DatePicker label="Cadastrado desde" /></>} onFilter={() => setFiltro(busca)} onClear={() => { setBusca(''); setFiltro(''); }}>
      {linhas.length ? <Card flush><DataTable caption="Motoristas" rows={linhas} rowKey={(l) => l.nome} columns={[{ key: 'nome', header: 'Nome' }, { key: 'cidade', header: 'Cidade' }]} /></Card> : <StateBox title="Nenhum motorista com esse nome" />}
      <Pagination page={1} pageSize={10} total={linhas.length} onPageChange={() => undefined} />
    </SearchPage>
  );
}

export function ReportBasic() {
  const toast = useToast();
  const [gerando, setGerando] = useState(false);
  return <ReportForm title="Fretes fechados" description="Valores, rotas e motoristas do período." loading={gerando} onGenerate={(formato) => { setGerando(true); setTimeout(() => { setGerando(false); toast(\`Relatório em \${formato.toUpperCase()} pronto\`); }, 1200); }}><DatePicker label="De" defaultValue="2026-12-01" /><DatePicker label="Até" defaultValue="2026-12-23" /></ReportForm>;
}

export function ContactsBasic() {
  return <ContactList label="Contatos da operação" contacts={[
    { id: '1', name: 'Bia Nunes', role: 'Publicação de fretes', group: 'Operação', phone: '6733330001' }, { id: '2', name: 'Leo Castro', role: 'Atendimento', group: 'Operação', phone: '67999990002', whatsapp: true }, { id: '3', name: 'Carla Dias', role: 'Pagamentos', group: 'Financeiro', phone: '6733330003' },
  ]} />;
}

export function TreeIcons() {
  return <div style={{ maxWidth: 380 }}><TreeView label="Cadastros" defaultOpen={['e']} nodes={[{ id: 'e', label: 'AgroSul Logística', icon: <Building2 aria-hidden />, children: [{ id: 'm', label: 'João Pereira', icon: <UserRound aria-hidden />, children: [{ id: 'v', label: 'Bitrem ABC-1D23', icon: <Truck aria-hidden /> }] }] }]} /></div>;
}
`,`import { useState } from 'react';
import { ApiError, Button, ConfirmProvider, Input, LoadingProvider, Select, SessionProvider, createApi, daysUntil, formatAccessKey, formatBoolean, formatCEP, formatCNPJ, formatCPF, formatDate, formatDateTime, formatDistance, formatMoney, formatPhone, formatPlate, formatRelative, formatWeight, isValidAccessKey, isValidCNPJ, isValidCPF, isValidPlate, maskCPF, onlyDigits, onlyLetters, orElse, plural, properName, safeUrl, truncateText, useConfirm, useLoading, usePageTitle, useSession } from '@ubi-cargas/components';

function BotaoEncerrar() {
  const confirm = useConfirm();
  const [msg, setMsg] = useState('');
  return <div className="uc-row"><Button variant="danger-outline" onClick={async () => setMsg((await confirm({ title: 'Encerrar o frete UBI-4829?', message: 'Os interessados serão avisados.', confirmLabel: 'Encerrar frete', danger: true })) ? 'Encerrado' : 'Mantido')}>Encerrar frete</Button><span role="status">{msg}</span></div>;
}

export function ConfirmHook() {
  return <ConfirmProvider><BotaoEncerrar /></ConfirmProvider>;
}

function BotaoSincronizar() {
  const { track, busy } = useLoading();
  return <Button variant="outline" disabled={busy} onClick={() => track(new Promise((r) => setTimeout(r, 2000)), 'Sincronizando fretes')}>{busy ? 'Sincronizando' : 'Sincronizar'}</Button>;
}

export function LoadingHook() {
  return <LoadingProvider><BotaoSincronizar /></LoadingProvider>;
}

function MenuDaConta() {
  const { user, can, signOut } = useSession();
  return user ? <div className="uc-row"><span>{user.name}, {user.company}</span>{can('admin') && <Button size="sm" variant="outline">Gerenciar equipe</Button>}<Button size="sm" variant="ghost" onClick={signOut}>Sair</Button></div> : <span role="status">Sessão encerrada</span>;
}

export function SessionHook() {
  const [dentro, setDentro] = useState(true);
  return <SessionProvider user={dentro ? { id: '1', name: 'Marina Souza', company: 'AgroSul Logística', roles: ['admin'] } : null} onSignOut={() => setDentro(false)}><MenuDaConta /></SessionProvider>;
}

export function ApiClient() {
  const [status, setStatus] = useState('403');
  const [msg, setMsg] = useState('');
  const testar = async () => {
    // Em produção, remova "fetch": aqui ele só simula a resposta do servidor.
    const api = createApi({ baseUrl: '/api', fetch: async () => new Response('{"fretes":24}', { status: Number(status) }) });
    try { setMsg(\`Resposta: \${(await api.get<{ fretes: number }>('/resumo')).fretes} fretes\`); } catch (e) { setMsg((e as ApiError).message); }
  };
  return <div className="uc-stack" style={{ maxWidth: 420 }}><Select label="O servidor responde" value={status} onChange={(e) => setStatus(e.target.value)} options={[['200', '200, tudo certo'], ['401', '401, sessão vencida'], ['403', '403, sem acesso'], ['404', '404, não existe'], ['409', '409, mudou no meio'], ['500', '500, falha']].map(([value, label]) => ({ value: value!, label: label! }))} /><div className="uc-row"><Button onClick={testar}>Chamar</Button><span role="status">{msg}</span></div></div>;
}

export function TitleHook() {
  const [n, setN] = useState(0);
  usePageTitle('Interessados', n);
  return <div className="uc-row"><Button variant="outline" onClick={() => setN(n + 1)}>Chegou um interessado</Button><span>Veja o título da aba: {n ? \`(\${n}) \` : ''}Interessados · UBI Cargas</span></div>;
}

export function DocumentFormats() {
  const [v, setV] = useState('52998224725');
  const linhas = [['formatCPF', formatCPF(v), isValidCPF(v)], ['maskCPF', maskCPF(v) || 'precisa de 11 números', null], ['formatCNPJ', formatCNPJ(v), isValidCNPJ(v)], ['formatPlate', formatPlate(v), isValidPlate(v)], ['formatAccessKey', formatAccessKey(v), isValidAccessKey(v)]] as const;
  return <div className="uc-stack"><Input label="Digite um documento" value={v} onChange={(e) => setV(e.target.value)} hint="CPF, CNPJ com ou sem letras, placa ou chave de CT-e" /><ul className="uc-statuslist">{linhas.map(([n, r, ok]) => <li key={n}><div><p><b>{r}</b></p><small>{n}{ok === null ? '' : ok ? ', válido' : ', não é válido'}</small></div></li>)}</ul></div>;
}

export function ValueFormats() {
  const [v, setV] = useState('15800');
  const n = Number(onlyDigits(v)) || 0;
  return <div className="uc-stack"><Input label="Digite um número" value={v} inputMode="numeric" onChange={(e) => setV(e.target.value)} /><ul className="uc-statuslist">{[['formatMoney', formatMoney(n)], ['formatWeight', formatWeight(n)], ['formatDistance', formatDistance(n)], ["plural(n, 'frete')", plural(n, 'frete')], ['formatPhone', formatPhone(v)], ['formatCEP', formatCEP(v)]].map(([f, r]) => <li key={f}><div><p><b>{r}</b></p><small>{f}</small></div></li>)}</ul></div>;
}

export function DateFormats() {
  const agora = new Date(2026, 11, 23, 16, 40);
  return <ul className="uc-statuslist">{[["formatDate('2026-12-28')", formatDate('2026-12-28')], ['formatDateTime(agora)', formatDateTime(agora)], ['formatRelative, 14 minutos antes', formatRelative(new Date(2026, 11, 23, 16, 26), agora)], ['formatRelative, ontem', formatRelative(new Date(2026, 11, 22, 16, 0), agora)], ["daysUntil('2027-01-04')", \`\${daysUntil('2027-01-04', agora)} dias\`]].map(([f, r]) => <li key={f}><div><p><b>{r}</b></p><small>{f}</small></div></li>)}</ul>;
}

export function TextFormats() {
  const [v, setV] = useState('JOÃO DA SILVA 3º, motorista de bitrem graneleiro');
  return <div className="uc-stack"><Input label="Digite um texto" value={v} onChange={(e) => setV(e.target.value)} /><ul className="uc-statuslist">{[['properName', properName(v)], ['truncateText(texto, 24)', truncateText(v, 24)], ['onlyLetters', onlyLetters(v)], ['onlyDigits', onlyDigits(v)], ['orElse', orElse(v)], ['formatBoolean(texto !== "")', formatBoolean(v !== '')], ['safeUrl', safeUrl(v)]].map(([f, r]) => <li key={f}><div><p><b>{r || '(vazio)'}</b></p><small>{f}</small></div></li>)}</ul></div>;
}
`,`import { useState } from 'react';
import { Bell, Bookmark, FileText, Plus, Search, Truck, UserRound, Users } from 'lucide-react';
import { Accordion, AnimatedLogo, Avatar, Badge, BottomNav, Breadcrumb, Button, Card, CategoryCard, ChatComposer, ChatThread, Checkbox, ChipGroup, DatePicker, DocumentCard, EventCalendar, Footer, FreightCard, FreightStatusBadge, Funnel, Input, KpiCard, KpiGrid, LocationMap, Logo, NewsList, PageHeader, Pagination, Price, RadioGroup, Rating, ReportForm, RouteLine, SearchInput, Select, StateBox, StatusList, Steps, Tabs, Textarea, Timeline, Topbar, VariationChart, VehiclePicker, formatWeight, normalizeText, useToast, type ChatMessage, type Freight } from '@ubi-cargas/components';

const FRETES: Freight[] = [
  { code: 'UBI-4829', cargo: 'Soja a granel', origin: 'Dourados, MS', destination: 'Paranaguá, PR', distanceKm: 1014, weightKg: 37000, price: 15800, advance: 70, specs: ['Bitrem', 'Graneleiro'], status: 'ativa', pickupDate: '2026-12-28', company: { name: 'AgroSul Logística', rating: 4.8 } },
  { code: 'UBI-4831', cargo: 'Fertilizante ensacado', origin: 'Paranaguá, PR', destination: 'Rondonópolis, MT', distanceKm: 1690, weightKg: 32000, price: 18200, advance: 60, specs: ['Carreta LS', 'Grade baixa'], status: 'expira-hoje', pickupDate: '2026-12-24', company: { name: 'Nutrisafra', rating: 4.5 } },
  { code: 'UBI-4836', cargo: 'Celulose em fardos', origin: 'Três Lagoas, MS', destination: 'Santos, SP', distanceKm: 690, weightKg: 28000, price: null, specs: ['Carreta LS', 'Sider'], status: 'pausada', pickupDate: '2027-01-04', company: { name: 'Transportes Aurora', rating: 4.6 } },
];

export function ListaDeFretes() {
  const [busca, setBusca] = useState('');
  const [situacao, setSituacao] = useState(['todas']);
  const lista = FRETES.filter((f) => normalizeText(\`\${f.code} \${f.cargo} \${f.origin} \${f.destination}\`).includes(normalizeText(busca)) && (situacao[0] === 'todas' || f.status === situacao[0]));
  return (
    <div>
      <Topbar logo={<Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />} end={<Avatar name="Marina Souza" detail="AgroSul Logística" />}
        items={[{ label: 'Painel', href: '#/p1' }, { label: 'Fretes', href: '#/p2', active: true }, { label: 'Interessados', href: '#/p3', badge: 8 }]} />
      <div className="uc-stack" style={{ padding: 20 }}>
        <PageHeader title="Meus fretes" subtitle="24 ativos, 3 expiram hoje" actions={<Button iconLeft={<Plus aria-hidden />}>Publicar frete</Button>} />
        <KpiGrid>
          <KpiCard hero label="Fechados no mês" value="38" detail="6 a mais que em novembro" />
          <KpiCard label="Interessados sem resposta" value="8" detail="O mais antigo há 2 h" />
          <KpiCard label="Expiram hoje" value="3" detail="Renove até as 18h" />
        </KpiGrid>
        <div className="uc-row">
          <div style={{ flex: '1 1 260px' }}><SearchInput label="Buscar por carga, rota ou código" value={busca} onChange={setBusca} /></div>
          <ChipGroup single label="Situação" value={situacao} onChange={setSituacao} options={[{ value: 'todas', label: 'Todas' }, { value: 'ativa', label: 'Ativas' }, { value: 'pausada', label: 'Pausadas' }]} />
        </div>
        {lista.length ? <div className="uc-grid">{lista.map((f) => <FreightCard key={f.code} view="company" freight={f} href={\`#/frete/\${f.code}\`} headingLevel={2} footer={<><Avatar tone="soft" name="Marina Souza" /><Button size="xs" variant="outline">Interessados</Button></>} />)}</div>
          : <StateBox title="Nenhum frete encontrado" action={<Button variant="outline" onClick={() => { setBusca(''); setSituacao(['todas']); }}>Limpar filtros</Button>} />}
        <Pagination page={1} pageSize={3} total={24} onPageChange={() => undefined} />
      </div>
    </div>
  );
}

export function PublicarFrete() {
  const [etapa, setEtapa] = useState(0);
  const etapas = ['Carga', 'Rota', 'Veículo'];
  return (
    <div className="uc-stack" style={{ padding: 20, maxWidth: 780, margin: '0 auto' }}>
      <PageHeader title="Publicar frete" />
      <Steps steps={etapas} current={etapa} />
      <Card title={etapas[etapa]} footer={
        <div className="uc-row-between">
          <Button variant="outline" disabled={!etapa} onClick={() => setEtapa(etapa - 1)}>Voltar</Button>
          <Button onClick={() => setEtapa((etapa + 1) % etapas.length)}>{etapa === 2 ? 'Publicar frete' : 'Continuar'}</Button>
        </div>}>
        {etapa === 0 && <div className="uc-stack">
          <div className="uc-grid"><Input label="O que será transportado" required defaultValue="Soja a granel" /><Input label="Peso" suffix="t" inputMode="decimal" defaultValue="37" /></div>
          <RadioGroup cards label="Tipo de carga" defaultValue="completa" options={[{ value: 'completa', label: 'Carga completa' }, { value: 'complemento', label: 'Complemento' }]} />
          <Textarea label="Observações" maxLength={280} />
        </div>}
        {etapa === 1 && <div className="uc-grid"><Input label="Cidade de coleta" required /><Input label="Cidade de entrega" required /><Input label="Data de coleta" type="date" /><Select label="Pagamento" placeholder="Selecione" options={[{ value: 'pix', label: 'Pix' }, { value: 'conta', label: 'Depósito em conta' }]} /></div>}
        {etapa === 2 && <VehiclePicker defaultValue={['Bitrem']} />}
      </Card>
    </div>
  );
}

export function AppDoMotorista() {
  const [salvos, setSalvos] = useState(['UBI-4829']);
  return (
    <div style={{ maxWidth: 390, margin: '20px auto', border: '1px solid var(--border-default)', borderRadius: 16, overflow: 'hidden', background: 'var(--surface-canvas)' }}>
      <Topbar tone="institutional" logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" />} />
      <div className="uc-stack" style={{ padding: 14 }}>
        <PageHeader title="Fretes para você" subtitle="Bitrem graneleiro, a partir de Dourados" />
        <ChipGroup label="Filtros" defaultValue={['compativel']} options={[{ value: 'compativel', label: 'Compatíveis' }, { value: 'perto', label: 'Perto de mim' }]} />
        {FRETES.slice(0, 2).map((f, i) => <FreightCard key={f.code} freight={f} href={\`#/frete/\${f.code}\`} headingLevel={2} postedAt={i ? 'há 2 h' : 'há 14 min'} saved={salvos.includes(f.code)}
          onSavedChange={(on) => setSalvos(on ? [...salvos, f.code] : salvos.filter((s) => s !== f.code))} />)}
      </div>
      <BottomNav items={[{ label: 'Fretes', href: '#/m1', icon: <Search aria-hidden />, active: true }, { label: 'Salvos', href: '#/m2', icon: <Bookmark aria-hidden /> }, { label: 'Avisos', href: '#/m3', icon: <Bell aria-hidden />, badge: 3 }, { label: 'Perfil', href: '#/m4', icon: <UserRound aria-hidden /> }]} />
    </div>
  );
}

export function Login() {
  const [erro, setErro] = useState('');
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 560, padding: 20, background: 'var(--surface-institutional)' }}>
      <div style={{ width: 'min(100%, 400px)' }}>
        <Card>
          <form className="uc-stack" onSubmit={(e) => { e.preventDefault(); setErro('E-mail ou senha não conferem. Tente de novo ou recupere a senha.'); }}>
            <div style={{ display: 'grid', justifyItems: 'center', gap: 14, padding: '8px 0' }}><AnimatedLogo variant="estrada" height={76} /><PageHeader title="Entrar no portal" /></div>
            <Input label="E-mail" type="email" autoComplete="username" required />
            <Input label="Senha" type="password" autoComplete="current-password" required error={erro || undefined} />
            <div className="uc-row-between" style={{ alignItems: 'center' }}><Checkbox label="Continuar conectado" /><Button variant="ghost" size="sm" href="#/recuperar">Esqueci a senha</Button></div>
            <Button type="submit" size="lg" block>Entrar</Button>
            <Button variant="outline" block href="#/cadastro">Cadastrar transportadora</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export function DetalheDoFrete() {
  const f = FRETES[0]!;
  return (
    <div className="uc-stack" style={{ padding: 20 }}>
      <PageHeader breadcrumb={<Breadcrumb items={[{ label: 'Fretes', href: '#/fretes' }, { label: f.code }]} />} title={f.cargo} subtitle={\`\${f.code}, publicado há 14 min por Marina Souza\`} actions={<><Button variant="outline">Pausar</Button><Button>Ajustar valor</Button></>} />
      <Card><div className="uc-stack"><div className="uc-row-between" style={{ alignItems: 'center' }}><FreightStatusBadge status="ativa" /><Price size="lg" value={f.price} advance={f.advance} /></div><RouteLine horizontal origin={f.origin} destination={f.destination} /></div></Card>
      <Tabs label="Frete" tabs={[
        { id: 'geral', label: 'Visão geral', content: <div className="uc-stack"><Funnel steps={[{ label: 'Visualizaram', value: 1240 }, { label: 'Abriram', value: 412 }, { label: 'Interessados', value: 96 }]} /><div className="uc-grid"><Card title="Requisitos">{f.specs?.join(', ')}, {formatWeight(f.weightKg)}</Card><Card title="Documentos do motorista"><DocumentCard name="CNH" state="aprovado" expires="2029-08-14" /></Card></div><LocationMap title="Coleta" address="Armazém 4, Dourados, MS" lat={-22.2231} lng={-54.812} /></div> },
        { id: 'interessados', label: 'Interessados', count: 2, content: <StatusList items={[{ id: '1', title: 'João Pereira', description: 'Bitrem graneleiro, Dourados', badge: <Rating value={4.9} count={214} />, action: <Button size="sm" variant="whatsapp">Conversar</Button> }, { id: '2', title: 'Ana Lima', description: 'Rodotrem, Maringá', badge: <Rating value={4.7} count={96} />, action: <Button size="sm" variant="whatsapp">Conversar</Button> }]} /> },
        { id: 'viagem', label: 'Viagem', content: <Timeline items={[{ id: '1', title: 'Publicado', time: 'hoje, 14:20' }, { id: '2', title: 'Negociação', time: 'agora', state: 'current' }, { id: '3', title: 'Coleta', time: '28/12', state: 'pending' }]} /> },
      ]} />
    </div>
  );
}

export function SitePublico() {
  const marca = <Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" height={40} />;
  return (
    <div>
      <Topbar tone="institutional" logo={marca} items={[{ label: 'Motorista', href: '#/s1' }, { label: 'Transportadora', href: '#/s2' }, { label: 'Notícias', href: '#/s3' }]} end={<Button variant="accent" size="sm" href="#/entrar">Entrar</Button>} />
      <div style={{ background: 'var(--surface-institutional)', color: 'var(--on-brand-primary)', padding: '56px 24px', display: 'grid', gap: 18, justifyItems: 'start' }}>
        <p style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 46px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: '16ch' }}>Frete certo para o seu caminhão</p>
        <p style={{ margin: 0, fontSize: 16, maxWidth: '46ch' }}>Veja o valor antes de ligar e negocie direto com a transportadora pelo WhatsApp.</p>
        <Button variant="accent" size="lg">Buscar fretes</Button>
      </div>
      <div className="uc-stack" style={{ padding: 24, gap: 28 }}>
        <div className="uc-grid"><CategoryCard featured headingLevel={2} title="Sou motorista" description="Encontre cargas compatíveis com seu veículo." href="#/motorista" icon={<Truck />} meta="1.240 fretes abertos" /><CategoryCard headingLevel={2} title="Sou transportadora" description="Publique e receba interessados no mesmo dia." href="#/transportadora" icon={<Users />} /><CategoryCard headingLevel={2} title="Documentos" description="Saiba o que enviar e por quanto tempo vale." href="#/ajuda" icon={<FileText />} /></div>
        <div className="uc-grid"><Card title="Notícias"><NewsList headingLevel={3} items={[{ id: '1', title: 'Safra aumenta a procura por graneleiros', date: '2026-12-21', href: '#/noticia/1', image: './exemplos/foto-1.svg' }, { id: '2', title: 'Como preparar o caminhão para o fim de ano', date: '2026-12-18', href: '#/noticia/2', image: './exemplos/foto-2.svg' }]} /></Card>
          <Card title="Dúvidas"><Accordion single items={[{ id: '1', title: 'Quanto custa para o motorista?', content: 'Buscar e negociar fretes é gratuito.', open: true }, { id: '2', title: 'Como sei se a empresa é confiável?', content: 'Veja o selo de verificada e a nota de outros motoristas.' }]} /></Card></div>
      </div>
      <Footer logo={marca} legal="UBI Cargas. Todos os direitos reservados." groups={[{ title: 'Produto', links: [{ label: 'App do motorista', href: '#/app' }, { label: 'Portal', href: '#/portal' }] }, { title: 'Ajuda', links: [{ label: 'Falar com o suporte', href: '#/suporte' }] }]} />
    </div>
  );
}

export function CentralDeConversas() {
  const [quem, setQuem] = useState('João Pereira');
  const [enviadas, setEnviadas] = useState<ChatMessage[]>([]);
  const pessoas = [{ nome: 'João Pereira', frete: 'UBI-4829', aviso: true }, { nome: 'Ana Lima', frete: 'UBI-4829' }, { nome: 'Carlos Souza', frete: 'UBI-4831' }];
  return (
    <div className="uc-grid" style={{ padding: 20, alignItems: 'start' }}>
      <Card title="Conversas" subtitle="Seu WhatsApp"><StatusList items={pessoas.map((p) => ({ id: p.nome, title: p.nome, description: p.frete, badge: p.aviso ? <Badge tone="warning">Aguarda você</Badge> : undefined, action: <Button size="xs" variant={quem === p.nome ? 'primary' : 'outline'} aria-pressed={quem === p.nome} onClick={() => { setQuem(p.nome); setEnviadas([]); }}>Abrir</Button> }))} /></Card>
      <Card flush title={quem} subtitle="Bitrem graneleiro, Dourados, MS">
        <ChatThread label={\`Conversa com \${quem}\`} messages={[{ id: '1', from: 'in', author: quem, text: 'Boa tarde! O frete ainda está aberto?', time: '16:40' }, { id: '2', from: 'ai', text: 'Está sim. Você tem lona e rastreador?', time: '16:40', status: 'lida' }, { id: '3', from: 'system', text: 'Assistente IA pausada. A conversa aguarda você.' }, ...enviadas]} />
        <ChatComposer suggestions={['Confirmar a coleta às 7h', 'Pedir foto do CRLV-e']} onSend={(text) => setEnviadas([...enviadas, { id: \`e\${enviadas.length}\`, from: 'out', text, time: '16:52', status: 'enviada' }])} />
      </Card>
    </div>
  );
}

export function AgendaERelatorios() {
  const toast = useToast();
  return (
    <div className="uc-stack" style={{ padding: 20 }}>
      <PageHeader title="Agenda e relatórios" subtitle="Dezembro de 2026" />
      <div className="uc-grid"><VariationChart label="Fretes fechados" max={40} from={{ label: 'nov', value: 32 }} to={{ label: 'dez', value: 38 }} /><VariationChart label="Cancelamentos" max={40} lowerIsBetter from={{ label: 'nov', value: 9 }} to={{ label: 'dez', value: 5 }} /></div>
      <EventCalendar label="Coletas" defaultDate="2026-12-28" events={[{ id: '1', title: 'Coleta UBI-4829', date: '2026-12-28', time: '07:00', detail: 'Dourados a Paranaguá' }, { id: '2', title: 'Entrega UBI-4831', date: '2026-12-24', time: '16:00', tone: 'success' }]} />
      <ReportForm title="Fretes do período" description="Valores, rotas e motoristas." onGenerate={(f) => toast(\`Relatório em \${f.toUpperCase()} pronto\`)}><DatePicker label="De" defaultValue="2026-12-01" /><DatePicker label="Até" defaultValue="2026-12-23" /></ReportForm>
    </div>
  );
}
`]),r1=Object.values([`import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { formatDate, parseBRDate, parseDate, toISODate } from '../format';
import { cx, useControlled, useDismiss, type Tone } from '../util';
import { Button, ChipGroup, Input } from './forms';

const WEEK = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const WEEK_FULL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const addDays = (iso: string, n: number) => { const d = parseDate(iso); return toISODate(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
const addMonths = (iso: string, n: number) => {
  const d = parseDate(iso);
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return toISODate(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)));
};
const longDate = (iso: string) => parseDate(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const monthName = (iso: string) => { const s = parseDate(iso).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); };

const still = () => () => {};
/** Hoje, só depois de chegar ao navegador: a página gerada no servidor pode ter dias de idade. */
const useToday = () => useSyncExternalStore(still, () => toISODate(new Date()), () => '');

/** Semanas que cobrem o mês da data, começando no domingo. */
export function monthWeeks(iso: string): string[][] {
  const d = parseDate(iso);
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const start = toISODate(new Date(d.getFullYear(), d.getMonth(), 1 - first.getDay()));
  const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() + first.getDay();
  return Array.from({ length: Math.ceil(days / 7) }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));
}

interface CalendarProps { value?: string; from?: string; to?: string; min?: string; max?: string; today: string; onPick: (iso: string) => void; autoFocus?: boolean }

function Calendar({ value, from, to, min, max, today, onPick, autoFocus }: CalendarProps) {
  const [cursor, setCursor] = useState(value || from || today);
  const grid = useRef<HTMLTableElement>(null);
  const moved = useRef(!!autoFocus);
  useEffect(() => { if (moved.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); }, [cursor]);
  const month = cursor.slice(0, 7);
  const blocked = (d: string) => (min !== undefined && d < min) || (max !== undefined && d > max);
  const turn = (n: number) => { moved.current = false; setCursor(addMonths(cursor, n)); };
  return (
    <div className="uc-cal">
      <div><Button variant="ghost" size="sm" iconOnly aria-label="Mês anterior" onClick={() => turn(-1)}><ChevronLeft aria-hidden /></Button><b aria-live="polite">{monthName(cursor)}</b><Button variant="ghost" size="sm" iconOnly aria-label="Próximo mês" onClick={() => turn(1)}><ChevronRight aria-hidden /></Button></div>
      <table ref={grid} role="grid" aria-label={monthName(cursor)} onKeyDown={(e) => {
        const go = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        const wd = parseDate(cursor).getDay();
        const to = go ? addDays(cursor, go) : e.key === 'PageUp' ? addMonths(cursor, -1) : e.key === 'PageDown' ? addMonths(cursor, 1) : e.key === 'Home' ? addDays(cursor, -wd) : e.key === 'End' ? addDays(cursor, 6 - wd) : null;
        if (to) { e.preventDefault(); moved.current = true; setCursor(to); }
      }}>
        <thead><tr>{WEEK.map((w, i) => <th key={w} scope="col" abbr={WEEK_FULL[i]}>{w}</th>)}</tr></thead>
        <tbody>{monthWeeks(cursor).map((w) => <tr key={w[0]}>{w.map((d) => {
          const on = d === value || d === from || d === to;
          return <td key={d} role="gridcell" aria-selected={on || undefined} data-between={(from && to && d > from && d < to) || undefined}>
            <button type="button" tabIndex={d === cursor ? 0 : -1} disabled={blocked(d)} aria-label={longDate(d)} aria-current={d === today ? 'date' : undefined} className={cx(on && 'is-on', d.slice(0, 7) !== month && 'is-out')} onClick={() => onPick(d)}>{Number(d.slice(8))}</button></td>;
        })}</tr>)}</tbody>
      </table>
    </div>
  );
}

const maskDate = (v: string) => { const d = v.replace(/\\D/g, '').slice(0, 8); return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/'); };

export interface DatePickerProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Data em AAAA-MM-DD. Vazio quando não há data. */
  value?: string;
  /** Data inicial, sem controle externo. */
  defaultValue?: string;
  /** Recebe a data em AAAA-MM-DD, ou vazio. */
  onChange?: (value: string) => void;
  /** Primeira data permitida. */
  min?: string;
  /** Última data permitida. */
  max?: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. */
  error?: string;
  /** Campo obrigatório. */
  required?: boolean;
  disabled?: boolean;
}

export function DatePicker({ label, value, defaultValue = '', onChange, min, max, hint, error, required, disabled }: DatePickerProps) {
  const [date, setDate] = useControlled(value, defaultValue, onChange);
  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useDismiss(box, open, () => setOpen(false));
  const own = draft?.length === 10 ? (!parseBRDate(draft) ? 'Essa data não existe' : min && parseBRDate(draft) < min ? \`A partir de \${formatDate(min)}\` : max && parseBRDate(draft) > max ? \`Até \${formatDate(max)}\` : undefined) : undefined;
  return (
    <div ref={box} className="uc-date">
      <Input label={label} required={required} disabled={disabled} hint={hint} error={error ?? own} inputMode="numeric" placeholder="dd/mm/aaaa" autoComplete="off" value={draft ?? (date ? formatDate(date) : '')}
        onChange={(e) => { const t = maskDate(e.target.value); setDraft(t); const iso = parseBRDate(t); if (!t) setDate(''); else if (iso && !(min && iso < min) && !(max && iso > max)) setDate(iso); }} onBlur={() => { if (!own) setDraft(null); }}
        suffix={<button type="button" className="uc-x" disabled={disabled} aria-label="Abrir calendário" aria-expanded={open} onClick={() => setOpen(!open)}><CalendarIcon aria-hidden /></button>} />
      {open && <div className="uc-pop uc-date-pop" role="dialog" aria-label={\`Escolher \${label.toLowerCase()}\`}><Calendar autoFocus value={date} min={min} max={max} today={toISODate(new Date())} onPick={(d) => { setDraft(null); setDate(d); setOpen(false); box.current?.querySelector('input')?.focus(); }} /></div>}
    </div>
  );
}

export interface DateRange { from: string; to: string }

export interface DateRangePickerProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Período \`{ from, to }\` em AAAA-MM-DD. */
  value?: DateRange;
  /** Período inicial, sem controle externo. */
  defaultValue?: DateRange;
  /** Recebe o período completo. */
  onChange?: (value: DateRange) => void;
  /** Primeira data permitida. */
  min?: string;
  /** Última data permitida. */
  max?: string;
  /** Data de referência dos atalhos, para testes. O padrão é hoje. */
  today?: string;
}

export function DateRangePicker({ label, value, defaultValue = { from: '', to: '' }, onChange, min, max, today = toISODate(new Date()) }: DateRangePickerProps) {
  const id = useId();
  const [range, setRange] = useControlled(value, defaultValue, onChange);
  const [start, setStart] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); setStart(null); };
  useDismiss(box, open, close);
  const done = (r: DateRange) => { setRange(r); close(); box.current?.querySelector('button')?.focus(); };
  const presets: [string, DateRange][] = [['Hoje', { from: today, to: today }], ['Últimos 7 dias', { from: addDays(today, -6), to: today }], ['Últimos 30 dias', { from: addDays(today, -29), to: today }], ['Este mês', { from: \`\${today.slice(0, 8)}01\`, to: addDays(addMonths(\`\${today.slice(0, 8)}01\`, 1), -1) }]];
  return (
    <div ref={box} className="uc-date uc-field">
      <span className="uc-label" id={\`\${id}l\`}>{label}</span>
      <button type="button" className="uc-control uc-date-range" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={\`\${id}l \${id}v\`} onClick={() => (open ? close() : setOpen(true))}><span id={\`\${id}v\`} className="uc-num">{range.from ? \`\${formatDate(range.from)} a \${formatDate(range.to)}\` : 'Escolher período'}</span><CalendarIcon aria-hidden /></button>
      {open && <div className="uc-pop uc-date-pop" role="dialog" aria-label={label}>
        <div className="uc-chips">{presets.map(([n, r]) => <button key={n} type="button" className="uc-chip" onClick={() => done(r)}>{n}</button>)}</div>
        <p role="status">{start ? \`Início em \${formatDate(start)}. Escolha o fim.\` : 'Escolha o início.'}</p>
        <Calendar autoFocus from={start ?? range.from} to={start ? undefined : range.to} min={min} max={max} today={today} onPick={(d) => { if (!start) setStart(d); else done(d < start ? { from: d, to: start } : { from: start, to: d }); }} />
      </div>}
    </div>
  );
}

export interface CalendarEvent {
  id: string;
  title: string;
  /** AAAA-MM-DD */
  date: string;
  /** 08:30 */
  time?: string;
  tone?: Tone;
  detail?: string;
}

export interface EventCalendarProps {
  /** Nome da agenda para leitores de tela. */
  label: string;
  /** Eventos \`{ id, title, date, time, tone, detail }\`. */
  events: readonly CalendarEvent[];
  /** Dia aberto no início, em AAAA-MM-DD. O padrão é hoje. */
  defaultDate?: string;
  /** Visão inicial. */
  defaultView?: 'month' | 'week';
  /** Recebe o evento clicado. */
  onEventClick?: (event: CalendarEvent) => void;
}

export function EventCalendar({ label, events, defaultDate, defaultView = 'month', onEventClick }: EventCalendarProps) {
  const today = useToday();
  const [picked, setDay] = useState(defaultDate ?? '');
  const day = picked || today || '2000-01-01';
  const [view, setView] = useState<string>(defaultView);
  const of = (d: string) => events.filter((e) => e.date === d).sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
  const weeks = view === 'month' ? monthWeeks(day) : [Array.from({ length: 7 }, (_, i) => addDays(day, i - parseDate(day).getDay()))];
  const move = (n: number) => setDay(view === 'month' ? addMonths(day, n) : addDays(day, n * 7));
  const list = of(day);
  return (
    <section className="uc-events" aria-label={label}>
      <header><b aria-live="polite">{monthName(day)}</b><div>
        <Button variant="outline" size="sm" onClick={() => setDay(today)}>Hoje</Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Próximo" onClick={() => move(1)}><ChevronRight aria-hidden /></Button></div>
        <ChipGroup single label="Visão" value={[view]} onChange={(v) => setView(v[0] ?? 'month')} options={[{ value: 'month', label: 'Mês' }, { value: 'week', label: 'Semana' }]} /></header>
      <table className={view === 'week' ? 'is-week' : undefined}><thead><tr>{WEEK.map((w, i) => <th key={w} scope="col" abbr={WEEK_FULL[i]}>{w}</th>)}</tr></thead>
        <tbody>{weeks.map((w) => <tr key={w[0]}>{w.map((d) => {
          const l = of(d);
          return <td key={d} className={cx(d === day && 'is-on', view === 'month' && d.slice(0, 7) !== day.slice(0, 7) && 'is-out')}>
            <button type="button" aria-pressed={d === day} aria-current={d === today ? 'date' : undefined} aria-label={\`\${longDate(d)}, \${l.length ? \`\${l.length} \${l.length === 1 ? 'evento' : 'eventos'}\` : 'sem eventos'}\`} onClick={() => setDay(d)}>{Number(d.slice(8))}</button>
            {l.length > 0 && <ul aria-hidden>{l.slice(0, view === 'month' ? 2 : 6).map((e) => <li key={e.id} className={\`uc-tone--\${e.tone ?? 'brand'}\`}>{e.time && <span className="uc-num">{e.time} </span>}{e.title}</li>)}{view === 'month' && l.length > 2 && <li className="is-more">mais {l.length - 2}</li>}</ul>}
          </td>;
        })}</tr>)}</tbody></table>
      <div className="uc-events-day"><p><b>{longDate(day)}</b></p>{list.length ? <ul>{list.map((e) => <li key={e.id} className={\`uc-tone--\${e.tone ?? 'brand'}\`}><span className="uc-num">{e.time ?? 'Dia todo'}</span><div>{onEventClick ? <button type="button" onClick={() => onEventClick(e)}>{e.title}</button> : <b>{e.title}</b>}{e.detail && <small>{e.detail}</small>}</div></li>)}</ul> : <small>Nada marcado neste dia.</small>}</div>
    </section>
  );
}

export interface DayListProps {
  /** Itens \`{ id, date, title, detail, aside }\`. São agrupados por mês e dia. */
  items: readonly { id: string; date: string; title: string; detail?: string; aside?: ReactNode }[];
  /** Nome da lista para leitores de tela. */
  label: string;
}

export function DayList({ items, label }: DayListProps) {
  const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const months = [...new Set(sorted.map((i) => i.date.slice(0, 7)))];
  return (
    <div className="uc-daylist" role="group" aria-label={label}>{months.map((m) => {
      const inMonth = sorted.filter((i) => i.date.startsWith(m));
      return <section key={m}><p>{monthName(\`\${m}-01\`)}</p><ul>{[...new Set(inMonth.map((i) => i.date))].map((d) => (
        <li key={d}><time dateTime={d}><b>{d.slice(8)}</b>{WEEK[parseDate(d).getDay()]}</time><ul>{inMonth.filter((i) => i.date === d).map((i) => <li key={i.id}><div><b>{i.title}</b>{i.detail && <small>{i.detail}</small>}</div>{i.aside}</li>)}</ul></li>
      ))}</ul></section>;
    })}</div>
  );
}
`,`import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cx, useLink } from '../util';
import { BRAND } from './brand-paths';

/** Duração de cada animação em ms. Zero é contínua. */
export const LOGO_ANIMATIONS = {
  estrada: 2600, montagem: 2300, chegada: 1700, revelacao: 2500, letreiro: 1900, foco: 1900, carimbo: 1200, tracado: 3600,
  onda: 0, farol: 0, carregando: 0, pulso: 0,
} as const;
export type LogoAnimation = keyof typeof LOGO_ANIMATIONS;

export interface AnimatedLogoProps {
  /** Animação. \`carregando\` e \`pulso\` usam só o símbolo. */
  variant?: LogoAnimation;
  /** Fundo em que a marca está: segue o tema, ou sempre escuro (verde institucional, foto). */
  tone?: 'auto' | 'dark';
  /** Altura em px. */
  height?: number;
  /** Repete sem parar. Fora de telas de espera, prefira uma vez só. */
  loop?: boolean;
  /** Chamado quando a animação termina. Não vale para as contínuas. */
  onFinish?: () => void;
  /** Texto para leitores de tela. */
  label?: string;
}

export function AnimatedLogo({ variant = 'estrada', tone = 'auto', height = 80, loop, onFinish, label = 'UBI Cargas' }: AnimatedLogoProps) {
  const id = useId().replace(/[^\\w-]/g, '');
  const [run, setRun] = useState(0);
  const finish = useRef(onFinish);
  useEffect(() => { finish.current = onFinish; });
  const duration = LOGO_ANIMATIONS[variant];
  useEffect(() => {
    if (!duration) return;
    const end = setTimeout(() => finish.current?.(), duration);
    const again = loop ? setTimeout(() => setRun((r) => r + 1), duration + 1100) : undefined;
    return () => { clearTimeout(end); clearTimeout(again); };
  }, [duration, loop, run]);
  const symbol = variant === 'carregando' || variant === 'pulso';
  const road = BRAND.pista.map((d) => <path key={d} d={d} />);
  const letters = (cls: string) => <>
    <path className={cx(cls, 'uc-al-b')} style={{ '--n': 1 } as CSSProperties} d={BRAND.b} fillRule="evenodd" pathLength={1} />
    <path className={cx(cls, 'uc-al-i')} style={{ '--n': 2 } as CSSProperties} d={BRAND.i} pathLength={1} /></>;
  const cargas = (cls: string) => <g transform={BRAND.cargasTransform}>{BRAND.cargas.map((d, n) => <path key={n} className={cx(cls, 'uc-al-c')} style={{ '--n': n + 3, '--c': n } as CSSProperties} d={d} pathLength={1} />)}</g>;
  return (
    <span className={cx('uc-alogo', \`uc-alogo--\${variant}\`, tone === 'dark' && 'uc-alogo--dark')} role="img" aria-label={label}>
      <svg key={\`\${variant}-\${run}\`} viewBox={symbol ? '-8 -8 124 120' : '0 0 268 152'} height={height} width={height * (symbol ? 124 / 120 : 268 / 152)} aria-hidden>
        {/* A pista é sempre recortada do U. No fundo claro, a tinta amarela aparece por trás. */}
        <defs>
          <clipPath id={\`\${id}u\`}><path d={BRAND.u} /></clipPath>
          <mask id={\`\${id}m\`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="130" height="130"><rect x="-10" y="-10" width="130" height="130" fill="white" /><g className="uc-al-road" fill="black">{road}</g></mask>
        </defs>
        {variant === 'pulso' && <><circle className="uc-al-ring" cx="54" cy="52" r="50" /><circle className="uc-al-ring" style={{ '--n': 1 } as CSSProperties} cx="54" cy="52" r="50" /></>}
        <g className="uc-al-all">
          <g transform="translate(8 0) skewX(-7)">
            <g className="uc-al-u">
              <g clipPath={\`url(#\${id}u)\`}><g className="uc-al-road uc-al-paint">{road}</g><rect className="uc-al-ink" x="-5" y="-5" width="115" height="125" mask={\`url(#\${id}m)\`} /></g>
              {variant === 'tracado' && <path className="uc-al-line" d={BRAND.u} pathLength={1} />}
            </g>
            {!symbol && letters('uc-al-ink')}
          </g>
          {!symbol && cargas('uc-al-ink')}
        </g>
        {variant === 'farol' && <g className="uc-al-beam"><g transform="translate(8 0) skewX(-7)"><path d={BRAND.u} />{letters('')}</g>{cargas('')}</g>}
      </svg>
    </span>
  );
}

export interface SplashProps {
  /** Mostra a abertura. Passe \`false\` quando o sistema estiver pronto: ela sai com uma transição. */
  open: boolean;
  /** Avanço de 0 a 100. Sem ele, a barra corre sem medida. */
  progress?: number;
  /** O que está acontecendo. */
  message?: string;
  /** Animação da marca. */
  variant?: LogoAnimation;
  /** Preenche só o elemento pai, em vez da tela toda. */
  contained?: boolean;
}

export function Splash({ open, progress, message = 'Abrindo o UBI Cargas', variant = 'estrada', contained }: SplashProps) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    const t = setTimeout(() => setMounted(false), 350);
    return () => clearTimeout(t);
  }, [open, mounted]);
  if (!mounted) return null;
  return (
    <div className={cx('uc-splash', !open && 'is-leaving', contained && 'uc-splash--contained')} role="status">
      <AnimatedLogo variant={variant} tone="dark" height={120} />
      <div className={cx('uc-splash-bar', progress === undefined && 'is-running')}><i style={progress === undefined ? undefined : { width: \`\${Math.min(100, Math.max(0, progress))}%\` }} /></div>
      <p>{message}{progress !== undefined && <span className="uc-num"> {Math.round(progress)}%</span>}</p>
    </div>
  );
}

export interface SystemBrandProps {
  /** Marca, com \`Logo\` ou \`AnimatedLogo\`. */
  logo: ReactNode;
  /** Nome do sistema: Admin, Portal, Financeiro. */
  name: string;
  /** Frase curta abaixo do nome. */
  description?: string;
  /** Página inicial do sistema. */
  href?: string;
  /** Nome embaixo da marca, para login e abertura. */
  stacked?: boolean;
}

export function SystemBrand({ logo, name, description, href, stacked }: SystemBrandProps) {
  const Link = useLink();
  const body = <>{logo}<span><b>{name}</b>{description && <small>{description}</small>}</span></>;
  const cls = cx('uc-sysbrand', stacked && 'uc-sysbrand--stacked');
  return href ? <Link href={href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>;
}
`,`import { Bold, Eraser, FileCheck2, Italic, Link2, List, ListOrdered, PenLine, RemoveFormatting, ScanBarcode, Underline } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { safeUrl } from '../format';
import { Button, Checkbox, Input } from './forms';
import { Badge } from './data';

export interface SignaturePadProps {
  /** De quem é a assinatura. */
  label: string;
  /** Orientação curta. */
  hint?: ReactNode;
  /** Recebe a assinatura em SVG, ou \`null\` quando é apagada. */
  onChange?: (svg: string | null) => void;
  /** Mensagem de erro. */
  error?: string;
}

const PAD = { w: 600, h: 200 };

export function SignaturePad({ label, hint = 'Assine com o dedo ou com o mouse', onChange, error }: SignaturePadProps) {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const drawing = useRef(false);
  const point = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return \`\${Math.round(((e.clientX - r.left) / (r.width || 1)) * PAD.w)} \${Math.round(((e.clientY - r.top) / (r.height || 1)) * PAD.h)}\`;
  };
  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    onChange?.(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${PAD.w} \${PAD.h}"><path d="\${lines.join('')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>\`);
  };
  return (
    <div className="uc-field uc-sign">
      <span className="uc-label" id={\`\${id}l\`}>{label}</span>
      <svg ref={svg} viewBox={\`0 0 \${PAD.w} \${PAD.h}\`} preserveAspectRatio="none" role="img" aria-labelledby={\`\${id}l\`} aria-describedby={\`\${id}h\`}
        onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); drawing.current = true; const p = point(e); setLines((l) => [...l, \`M\${p}L\${p}\`]); }}
        onPointerMove={(e) => { if (!drawing.current) return; const p = point(e); setLines((l) => [...l.slice(0, -1), \`\${l.at(-1)}L\${p}\`]); }} onPointerUp={end} onPointerCancel={end}>
        <line x1="40" x2={PAD.w - 40} y1="160" y2="160" /><path d={lines.join('')} /></svg>
      <div className="uc-row-between"><p id={\`\${id}h\`} className={error ? 'uc-error' : 'uc-hint'}>{error ?? hint}</p>
        <Button variant="ghost" size="xs" iconLeft={<Eraser aria-hidden />} disabled={!lines.length} onClick={() => { setLines([]); onChange?.(null); }}>Apagar</Button></div>
    </div>
  );
}

export interface DocumentSignerProps {
  /** Documentos \`{ id, name, detail, href, signed }\`. */
  documents: readonly { id: string; name: string; detail?: string; href?: string; signed?: boolean }[];
  /** Assina os documentos marcados. */
  onSign: (ids: string[]) => void;
  /** Texto do aceite. */
  consent?: string;
  /** Mostra o giro enquanto assina. */
  loading?: boolean;
}

/** Escolhe e confirma. A assinatura com validade jurídica acontece no provedor que você chamar em \`onSign\`. */
export function DocumentSigner({ documents, onSign, consent = 'Li os documentos e concordo em assinar', loading }: DocumentSignerProps) {
  const open = documents.filter((d) => !d.signed);
  const [sel, setSel] = useState<string[]>([]);
  const [ok, setOk] = useState(false);
  const picked = sel.filter((s) => open.some((d) => d.id === s));
  return (
    <div className="uc-signer">
      <ul>{documents.map((d) => (
        <li key={d.id}>{d.signed ? <FileCheck2 aria-hidden /> : <input type="checkbox" aria-label={\`Selecionar \${d.name}\`} checked={sel.includes(d.id)} onChange={(e) => setSel(e.target.checked ? [...sel, d.id] : sel.filter((s) => s !== d.id))} />}
          <div>{d.href ? <a href={safeUrl(d.href)}>{d.name}</a> : <b>{d.name}</b>}{d.detail && <small>{d.detail}</small>}</div><Badge tone={d.signed ? 'success' : 'warning'}>{d.signed ? 'Assinado' : 'Falta assinar'}</Badge></li>
      ))}</ul>
      {open.length > 0 && <div className="uc-form-foot"><Checkbox label={consent} checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <Button iconLeft={<PenLine aria-hidden />} loading={loading} disabled={!picked.length || !ok} onClick={() => onSign(picked)}>{picked.length > 1 ? \`Assinar \${picked.length} documentos\` : 'Assinar documento'}</Button></div>}
    </div>
  );
}

interface Detector { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> }
type DetectorClass = new (o: { formats: string[] }) => Detector;

export interface BarcodeScannerProps {
  /** O que ler: "Chave do CT-e", "Etiqueta do volume". */
  label: string;
  /** Recebe o código lido ou digitado. */
  onDetect: (code: string) => void;
  /** Formatos aceitos pela câmera. O CT-e usa \`code_128\` e \`qr_code\`. */
  formats?: string[];
  /** Confere o código antes de aceitar. Devolva a mensagem de erro, ou nada. */
  validate?: (code: string) => string | undefined;
}

export function BarcodeScanner({ label, onDetect, formats = ['code_128', 'ean_13', 'qr_code'], validate }: BarcodeScannerProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const cb = useRef({ onDetect, validate, formats });
  useEffect(() => { cb.current = { onDetect, validate, formats }; });
  const accept = (code: string) => {
    const problem = cb.current.validate?.(code);
    setError(problem ?? '');
    if (!problem) cb.current.onDetect(code);
    return !problem;
  };
  useEffect(() => {
    if (!on) return;
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let live = true;
    const Class = (window as unknown as { BarcodeDetector?: DetectorClass }).BarcodeDetector;
    const fail = (m: string) => { if (live) { setError(m); setOn(false); } };
    if (!Class || !navigator.mediaDevices?.getUserMedia) { fail('Este navegador não lê códigos pela câmera. Digite o código abaixo.'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(async (s) => {
      stream = s;
      const v = video.current;
      if (!live || !v) { s.getTracks().forEach((t) => t.stop()); return; }
      v.srcObject = s;
      await v.play();
      const detector = new Class({ formats: cb.current.formats });
      const look = async () => {
        if (!live) return;
        const [hit] = await detector.detect(v).catch(() => []);
        if (hit && live && accept(hit.rawValue)) { setText(hit.rawValue); setOn(false); return; }
        timer = setTimeout(look, 250);
      };
      look();
    }).catch(() => fail('Não foi possível abrir a câmera. Libere o acesso no navegador ou digite o código.'));
    return () => { live = false; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()); };
  }, [on]);
  return (
    <form className="uc-scanner" onSubmit={(e) => { e.preventDefault(); if (text.trim()) accept(text.trim()); }}>
      {on && <div className="uc-scanner-view"><video ref={video} muted playsInline aria-label="Imagem da câmera" /><i aria-hidden /><p>Aponte para o código</p></div>}
      <Button variant="outline" iconLeft={<ScanBarcode aria-hidden />} onClick={() => { setError(''); setOn(!on); }}>{on ? 'Fechar câmera' : 'Ler com a câmera'}</Button>
      <div><Input label={label} value={text} error={error || undefined} inputMode="numeric" autoComplete="off" onChange={(e) => { setText(e.target.value); setError(''); }} /><Button type="submit" disabled={!text.trim()}>Confirmar</Button></div>
    </form>
  );
}

const ALLOWED = new Set(['P', 'BR', 'STRONG', 'EM', 'U', 'UL', 'OL', 'LI', 'A']);
const RENAME: Record<string, string> = { B: 'STRONG', I: 'EM', DIV: 'P' };

/** Deixa só texto, negrito, itálico, sublinhado, listas e links seguros. Repita a limpeza no servidor. */
export function sanitizeHtml(html: string): string {
  if (typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const clean = (from: Node, to: Node) => from.childNodes.forEach((n) => {
    if (n.nodeType === 3) to.appendChild(doc.createTextNode(n.textContent ?? ''));
    if (n.nodeType !== 1) return;
    const tag = RENAME[n.nodeName] ?? n.nodeName;
    if (/^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(tag)) return;
    if (!ALLOWED.has(tag)) return clean(n, to);
    const el = doc.createElement(tag);
    if (tag === 'A') { el.setAttribute('href', safeUrl((n as Element).getAttribute('href') ?? '')); el.setAttribute('rel', 'noreferrer'); }
    clean(n, el);
    to.appendChild(el);
  });
  const out = doc.createElement('div');
  clean(doc.body, out);
  return out.textContent?.trim() ? out.innerHTML : '';
}

export interface RichTextEditorProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Texto inicial em HTML. */
  defaultValue?: string;
  /** Recebe o HTML já limpo. */
  onChange?: (html: string) => void;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. */
  error?: string;
}

export function RichTextEditor({ label, defaultValue = '', onChange, hint, error }: RichTextEditorProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [link, setLink] = useState<string | null>(null);
  const range = useRef<Range | null>(null);
  const [initial] = useState(defaultValue);
  useEffect(() => { if (box.current) box.current.innerHTML = sanitizeHtml(initial); }, [initial]);
  const emit = () => onChange?.(sanitizeHtml(box.current?.innerHTML ?? ''));
  const run = (command: string, value?: string) => { box.current?.focus(); document.execCommand?.(command, false, value); emit(); };
  const tools: [string, string, ReactNode][] = [['bold', 'Negrito', <Bold key="b" aria-hidden />], ['italic', 'Itálico', <Italic key="i" aria-hidden />], ['underline', 'Sublinhado', <Underline key="u" aria-hidden />], ['insertUnorderedList', 'Lista', <List key="l" aria-hidden />], ['insertOrderedList', 'Lista numerada', <ListOrdered key="o" aria-hidden />]];
  return (
    <div className="uc-field">
      <span className="uc-label" id={\`\${id}l\`}>{label}</span>
      <div className="uc-rich" data-invalid={error ? true : undefined}>
        <div role="toolbar" aria-label={\`Formatação de \${label.toLowerCase()}\`}>
          {tools.map(([c, n, icon]) => <Button key={c} variant="ghost" size="sm" iconOnly aria-label={n} title={n} onPointerDown={(e) => e.preventDefault()} onClick={() => run(c)}>{icon}</Button>)}
          <Button variant="ghost" size="sm" iconOnly aria-label="Link" title="Link" aria-expanded={link !== null} onPointerDown={(e) => e.preventDefault()} onClick={() => { const s = getSelection(); range.current = s?.rangeCount ? s.getRangeAt(0).cloneRange() : null; setLink(link === null ? '' : null); }}><Link2 aria-hidden /></Button>
          <Button variant="ghost" size="sm" iconOnly aria-label="Limpar formatação" title="Limpar formatação" onPointerDown={(e) => e.preventDefault()} onClick={() => run('removeFormat')}><RemoveFormatting aria-hidden /></Button>
        </div>
        {link !== null && <div className="uc-rich-link"><Input label="Endereço do link" hideLabel placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} />
          <Button size="sm" disabled={safeUrl(link) === '#'} onClick={() => { const s = getSelection(); if (range.current && s) { box.current?.focus(); s.removeAllRanges(); s.addRange(range.current); } run('createLink', safeUrl(link)); setLink(null); }}>Aplicar</Button></div>}
        <div ref={box} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-labelledby={\`\${id}l\`} aria-describedby={error || hint ? \`\${id}m\` : undefined} aria-invalid={error ? true : undefined} onInput={emit}
          onPaste={(e) => { e.preventDefault(); document.execCommand?.('insertText', false, e.clipboardData.getData('text/plain')); }} />
      </div>
      {(error ?? hint) && <p id={\`\${id}m\`} className={error ? 'uc-error' : 'uc-hint'}>{error ?? hint}</p>}
    </div>
  );
}

`,`import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight, Columns3, Download, FileText, Send } from 'lucide-react';
import { useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { formatNumber, formatPercent, initials } from '../format';
import { cx, useDismiss, useLink, type Tone } from '../util';
import { Button, Checkbox } from './forms';
import { Skeleton, StateBox } from './feedback';

export interface BadgeProps {
  /** Significado da cor. O texto precisa bastar sozinho. */
  tone?: Tone;
  /** Ícone antes do texto. */
  icon?: ReactNode;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', icon, children }: BadgeProps) {
  return <span className={cx('uc-badge', \`uc-tone--\${tone}\`)}>{icon}{children}</span>;
}

export interface AvatarProps {
  /** Nome da pessoa ou empresa. Gera as iniciais. */
  name: string;
  /** Foto. Sem ela, mostra as iniciais. */
  src?: string;
  /** Segunda linha, como cargo ou empresa. */
  detail?: ReactNode;
  /** Mostra só a imagem, sem o nome ao lado. */
  imageOnly?: boolean;
  /** Cor do quadro das iniciais. */
  tone?: 'solid' | 'soft';
}

export function Avatar({ name, src, detail, imageOnly, tone = 'solid' }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={cx('uc-avatar', \`uc-avatar--\${tone}\`)}>
      {src && !broken ? <img src={src} alt={imageOnly ? name : ''} onError={() => setBroken(true)} /> : <i role={imageOnly ? 'img' : undefined} aria-label={imageOnly ? name : undefined} aria-hidden={imageOnly ? undefined : true}>{initials(name)}</i>}
      {!imageOnly && <span><b>{name}</b>{detail && <small>{detail}</small>}</span>}
    </span>
  );
}

export interface Column<T> {
  key: string;
  header: string;
  /** Conteúdo da célula. Sem ela, usa \`row[key]\`. */
  render?: (row: T) => ReactNode;
  /** Valor para ordenar. Liga a ordenação da coluna. */
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'right';
  /** Não quebra a linha: códigos, datas e valores. */
  nowrap?: boolean;
}

export interface DataTableProps<T> {
  /** Nome da tabela para leitores de tela. */
  caption: string;
  /** Colunas \`{ key, header, render, sortValue, align, nowrap }\`. */
  columns: readonly Column<T>[];
  /** Linhas. */
  rows: readonly T[];
  /** Identificador único da linha. */
  rowKey: (row: T) => string;
  /** Linhas marcadas. Liga as caixas de seleção. */
  selected?: string[];
  /** Recebe as linhas marcadas. */
  onSelectedChange?: (keys: string[]) => void;
  /** Mostra linhas de espera. */
  loading?: boolean;
  /** Conteúdo quando não há linhas. */
  empty?: ReactNode;
  /** Linhas filhas. Liga a tabela em árvore, com botão para abrir cada linha. */
  getChildren?: (row: T) => readonly T[] | undefined;
  /** Mostra o botão para escolher as colunas visíveis. */
  columnPicker?: boolean;
}

export function DataTable<T>({ caption, columns, rows, rowKey, selected, onSelectedChange, loading, empty, getChildren, columnPicker }: DataTableProps<T>) {
  const [open, setOpen] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const picker = useRef<HTMLDivElement>(null);
  const [choosing, setChoosing] = useState(false);
  useDismiss(picker, choosing, () => setChoosing(false));
  const shown = columns.filter((c) => !hidden.includes(c.key));
  const [sort, setSort] = useState<{ key: string; asc: boolean } | null>(null);
  const by = columns.find((c) => c.key === sort?.key)?.sortValue;
  const order = (l: readonly T[]) => (by ? [...l].sort((a, b) => {
    const x = by(a), y = by(b);
    return (typeof x === 'string' ? x.localeCompare(String(y), 'pt-BR', { numeric: true }) : x - Number(y)) * (sort?.asc ? 1 : -1);
  }) : l);
  const flat = (l: readonly T[], level: number): { row: T; level: number; kids: boolean }[] => order(l).flatMap((row) => {
    const kids = getChildren?.(row) ?? [];
    return [{ row, level, kids: kids.length > 0 }, ...(open.includes(rowKey(row)) ? flat(kids, level + 1) : [])];
  });
  const keys = rows.map(rowKey);
  const marked = selected?.filter((k) => keys.includes(k)).length ?? 0;
  if (loading) return <Skeleton lines={5} />;
  if (!rows.length) return <>{empty ?? <StateBox title="Nenhum registro">Ajuste os filtros para ver mais resultados.</StateBox>}</>;
  const table = (
    <div className="uc-table" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption className="uc-sr">{caption}</caption>
        <thead><tr>
          {selected && <th className="uc-cell-check"><input type="checkbox" aria-label="Selecionar todos" checked={marked === keys.length} ref={(el) => { if (el) el.indeterminate = marked > 0 && marked < keys.length; }} onChange={(e) => onSelectedChange?.(e.target.checked ? keys : [])} /></th>}
          {shown.map((c) => {
            const on = sort?.key === c.key;
            return <th key={c.key} scope="col" data-align={c.align} aria-sort={on ? (sort.asc ? 'ascending' : 'descending') : undefined}>
              {c.sortValue ? <button type="button" onClick={() => setSort({ key: c.key, asc: on ? !sort.asc : true })}>{c.header}{on ? (sort.asc ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />) : <ArrowUpDown aria-hidden />}</button> : c.header}</th>;
          })}
        </tr></thead>
        <tbody>{flat(rows, 0).map(({ row: r, level, kids }) => {
          const k = rowKey(r);
          const on = selected?.includes(k);
          return <tr key={k} data-selected={on || undefined}>
            {selected && <td className="uc-cell-check"><input type="checkbox" aria-label={\`Selecionar \${k}\`} checked={on} onChange={(e) => onSelectedChange?.(e.target.checked ? [...selected, k] : selected.filter((x) => x !== k))} /></td>}
            {shown.map((c, n) => {
              const cell = c.render ? c.render(r) : String((r as Record<string, unknown>)[c.key] ?? '');
              return <td key={c.key} data-label={c.header} data-align={c.align} data-nowrap={c.nowrap || undefined}>{getChildren && n === 0 ? <span className="uc-branch" style={{ paddingLeft: level * 22 }}>{kids ? <button type="button" aria-expanded={open.includes(k)} aria-label={\`Itens de \${k}\`} onClick={() => setOpen(open.includes(k) ? open.filter((x) => x !== k) : [...open, k])}><ChevronRight aria-hidden /></button> : <i aria-hidden />}{cell}</span> : cell}</td>;
            })}
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
  if (!columnPicker) return table;
  return <div className="uc-table-wrap"><div ref={picker} className="uc-menu"><Button variant="outline" size="sm" iconLeft={<Columns3 aria-hidden />} aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>Colunas</Button>
    {choosing && <div className="uc-pop is-end" role="group" aria-label="Colunas visíveis">{columns.map((c) => <Checkbox key={c.key} label={c.header} checked={!hidden.includes(c.key)} disabled={shown.length === 1 && !hidden.includes(c.key)} onChange={(e) => setHidden(e.target.checked ? hidden.filter((h) => h !== c.key) : [...hidden, c.key])} />)}</div>}</div>{table}</div>;
}

export interface KpiCardProps {
  /** O que é medido. */
  label: string;
  /** Número já formatado. */
  value: ReactNode;
  /** Contexto: período, meta ou comparação. */
  detail?: ReactNode;
  /** Ícone ou etiqueta no canto. */
  aside?: ReactNode;
  /** Indicador mais importante da tela. Só um por grupo. */
  hero?: boolean;
}

export function KpiCard({ label, value, detail, aside, hero }: KpiCardProps) {
  return <div className={cx('uc-kpi', hero && 'uc-kpi--hero')}><p>{label}{aside}</p><strong>{value}</strong>{detail && <small>{detail}</small>}</div>;
}

/** Grade responsiva para indicadores. */
export const KpiGrid = ({ children }: { children: ReactNode }) => <div className="uc-kpis">{children}</div>;

export interface FunnelProps {
  /** Etapas em ordem \`{ label, value }\`. */
  steps: readonly { label: string; value: number }[];
}

export function Funnel({ steps }: FunnelProps) {
  return (
    <ol className="uc-funnel">{steps.map((s, i) => {
      const prev = steps[i - 1]?.value;
      return <li key={s.label}><span>{s.label}</span><strong>{formatNumber(s.value)}</strong><small>{prev ? \`\${formatPercent((s.value / prev) * 100)} da etapa anterior\` : 'Início'}</small></li>;
    })}</ol>
  );
}

export interface StatusListProps {
  /** Itens \`{ id, title, description, badge, action }\`. */
  items: readonly { id: string; title: ReactNode; description?: ReactNode; badge?: ReactNode; action?: ReactNode }[];
}

export function StatusList({ items }: StatusListProps) {
  return <ul className="uc-statuslist">{items.map((i) => <li key={i.id}><div><p><b>{i.title}</b>{i.badge}</p>{i.description && <small>{i.description}</small>}</div>{i.action}</li>)}</ul>;
}

export interface TimelineProps {
  /** Eventos em ordem \`{ id, title, time, description, state }\`. */
  items: readonly { id: string; title: ReactNode; time?: ReactNode; description?: ReactNode; state?: 'done' | 'current' | 'pending' }[];
}

export function Timeline({ items }: TimelineProps) {
  return <ol className="uc-timeline">{items.map((i) => <li key={i.id} className={\`is-\${i.state ?? 'done'}\`} aria-current={i.state === 'current' ? 'step' : undefined}><p><b>{i.title}</b>{i.time && <time>{i.time}</time>}</p>{i.description && <small>{i.description}</small>}</li>)}</ol>;
}

export interface DownloadListProps {
  /** Arquivos \`{ name, href, detail }\`. */
  items: readonly { name: string; href: string; detail?: string }[];
}

export function DownloadList({ items }: DownloadListProps) {
  const Link = useLink();
  return <ul className="uc-linklist">{items.map((i) => <li key={i.href}><Link href={i.href} download><FileText aria-hidden /><span>{i.name}{i.detail && <small>{i.detail}</small>}</span><Download aria-hidden /></Link></li>)}</ul>;
}

const tint = (n: number) => ({ '--c': \`var(--chart-\${(n % 4) + 1})\` }) as CSSProperties;
const Legend = ({ names }: { names: readonly string[] }) => <ul className="uc-legend">{names.map((n, i) => <li key={n} style={tint(i)}>{n}</li>)}</ul>;

export interface ColumnChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Nomes das séries, na ordem dos valores. */
  series: readonly string[];
  /** Colunas \`{ label, values }\`. Várias séries são empilhadas. */
  data: readonly { label: string; values: readonly number[] }[];
  /** Coluna em destaque quando há uma série. O padrão é a última. */
  highlight?: number;
  /** Formata os números. */
  format?: (v: number) => string;
}

export function ColumnChart({ label, series, data, highlight = data.length - 1, format = (v) => formatNumber(v) }: ColumnChartProps) {
  const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...data.map((d) => sum(d.values)));
  const one = series.length === 1;
  return (
    <figure className="uc-chart">
      <table className="uc-columns" aria-label={label}>
        <thead className="uc-sr"><tr><th scope="col">Período</th>{series.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
        <tbody>{data.map((d, i) => (
          <tr key={d.label} className={one && i !== highlight ? 'is-rest' : undefined}>
            <th scope="row">{d.label}</th>
            {d.values.map((v, s) => <td key={s} style={{ ...tint(s), height: \`calc((100% - 48px) * \${v / max})\` }}><span className={one ? undefined : 'uc-sr'}>{format(v)}</span></td>)}
            {!one && <td className="uc-columns-total" aria-hidden>{format(sum(d.values))}</td>}
          </tr>
        ))}</tbody>
      </table>
      {!one && <Legend names={series} />}
    </figure>
  );
}

export interface RankingChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Itens \`{ label, value }\`. São ordenados do maior para o menor. */
  data: readonly { label: string; value: number }[];
  /** Quantos mostrar. */
  limit?: number;
  /** Formata os números. */
  format?: (v: number) => string;
}

export function RankingChart({ label, data, limit = 8, format = (v) => formatNumber(v) }: RankingChartProps) {
  const top = [...data].sort((a, b) => b.value - a.value).slice(0, limit);
  const max = Math.max(1, top[0]?.value ?? 1);
  return <ol className="uc-ranking" aria-label={label}>{top.map((d) => <li key={d.label}><span>{d.label}</span><i aria-hidden><b style={{ width: \`\${(d.value / max) * 100}%\` }} /></i><strong>{format(d.value)}</strong></li>)}</ol>;
}

export interface ProportionBarProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Partes \`{ label, value }\`. De 2 a 4. */
  parts: readonly { label: string; value: number }[];
}

export function ProportionBar({ label, parts }: ProportionBarProps) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const pct = (v: number) => formatPercent((v / total) * 100);
  return (
    <figure className="uc-chart">
      <div className="uc-proportion" role="img" aria-label={\`\${label}: \${parts.map((p) => \`\${p.label} \${pct(p.value)}\`).join(', ')}\`}>{parts.map((p, i) => <i key={p.label} style={{ ...tint(i), flexGrow: p.value }} />)}</div>
      <ul className="uc-legend" aria-hidden>{parts.map((p, i) => <li key={p.label} style={tint(i)}>{p.label} <b>{pct(p.value)}</b></li>)}</ul>
    </figure>
  );
}

export interface LineChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Pontos em ordem \`{ label, value }\`. */
  data: readonly { label: string; value: number }[];
  /** Formata os números. */
  format?: (v: number) => string;
}

export function LineChart({ label, data, format = (v) => formatNumber(v) }: LineChartProps) {
  const [at, setAt] = useState(data.length - 1);
  const vals = data.map((d) => d.value);
  const max = Math.max(1, ...vals) * 1.08;
  const x = (i: number) => (data.length > 1 ? (i / (data.length - 1)) * 100 : 50);
  const y = (v: number) => 100 - (v / max) * 100;
  const line = data.map((d, i) => \`\${x(i)},\${y(d.value)}\`).join(' ');
  const cur = data[at];
  return (
    <figure className="uc-chart uc-line">
      {cur && <p><strong>{format(cur.value)}</strong> {cur.label}</p>}
      <div aria-hidden onPointerLeave={() => setAt(data.length - 1)} onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setAt(Math.max(0, Math.min(data.length - 1, Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)))));
      }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points={\`0,100 \${line} 100,100\`} /><polyline points={line} vectorEffect="non-scaling-stroke" /></svg>
        {cur && <i style={{ left: \`\${x(at)}%\`, top: \`\${y(cur.value)}%\` }} />}
      </div>
      <figcaption aria-hidden><span>{data[0]?.label}</span><span>{data.at(-1)?.label}</span></figcaption>
      <table className="uc-sr"><caption>{label}</caption><tbody>{data.map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{format(d.value)}</td></tr>)}</tbody></table>
    </figure>
  );
}

export interface VariationChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Período anterior \`{ label, value }\`. */
  from: { label: string; value: number };
  /** Período atual \`{ label, value }\`. */
  to: { label: string; value: number };
  /** Topo da escala. Use o mesmo em cartões vizinhos, para comparar. */
  max?: number;
  /** Cair é bom, como em tempo de espera ou cancelamentos. */
  lowerIsBetter?: boolean;
  /** Formata os números. */
  format?: (v: number) => string;
}

export function VariationChart({ label, from, to, max, lowerIsBetter, format = (v) => formatNumber(v) }: VariationChartProps) {
  const top = max ?? Math.max(from.value, to.value, 1);
  const diff = to.value - from.value;
  const good = diff === 0 ? 'same' : diff > 0 !== !!lowerIsBetter ? 'good' : 'bad';
  const base = Math.min(from.value, to.value);
  const bar = (p: { label: string; value: number }) => <div><b className="uc-num">{format(p.value)}</b><span style={{ height: \`calc((100% - 38px) * \${p.value / top})\` }}>{p.value > base && <i style={{ height: \`\${((p.value - base) / p.value) * 100}%\` }} />}</span><small>{p.label}</small></div>;
  return (
    <figure className={cx('uc-variation', \`is-\${good}\`)}>
      <figcaption><b>{label}</b><strong className="uc-num">{diff > 0 ? '+' : diff < 0 ? '-' : ''}{format(Math.abs(diff))}</strong><small>{from.value ? \`\${diff > 0 ? '+' : ''}\${formatPercent((diff / from.value) * 100, 1)}\` : 'sem base'} de {from.label} a {to.label}</small></figcaption>
      <div>{bar(from)}{bar(to)}</div>
    </figure>
  );
}

export interface ChatMessage {
  id: string;
  /** Recebida, enviada por pessoa, enviada pela IA ou aviso do sistema. */
  from: 'in' | 'out' | 'ai' | 'system';
  text: ReactNode;
  author?: string;
  time?: string;
  /** Situação do envio. */
  status?: 'enviada' | 'entregue' | 'lida' | 'falhou';
}

export interface ChatThreadProps {
  /** Mensagens em ordem \`{ id, from, text, author, time, status }\`. */
  messages: readonly ChatMessage[];
  /** Nome da conversa para leitores de tela. */
  label: string;
}

export function ChatThread({ messages, label }: ChatThreadProps) {
  return (
    <div className="uc-chat" role="log" aria-label={label} tabIndex={0}>{messages.map((m) => m.from === 'system' ? <p key={m.id} className="uc-chat-system">{m.text}</p> : (
      <div key={m.id} className={cx('uc-bubble', \`uc-bubble--\${m.from}\`)}>
        {(m.author || m.from === 'ai') && <b>{m.author ?? 'Assistente IA'}</b>}
        <div>{m.text}</div>
        {(m.time || m.status) && <small className={m.status === 'falhou' ? 'is-failed' : undefined}>{[m.time, m.status].filter(Boolean).join(' · ')}</small>}
      </div>
    ))}</div>
  );
}

export interface ChatComposerProps {
  /** Envia o texto. */
  onSend: (text: string) => void;
  /** Respostas sugeridas pela IA. Preenchem o campo e a pessoa revisa. */
  suggestions?: readonly string[];
  disabled?: boolean;
}

export function ChatComposer({ onSend, suggestions = [], disabled }: ChatComposerProps) {
  const [text, setText] = useState('');
  const id = useId();
  return (
    <form className="uc-composer" onSubmit={(e) => { e.preventDefault(); const t = text.trim(); if (t) { onSend(t); setText(''); } }}>
      {suggestions.length > 0 && <div role="group" aria-label="Sugestões da IA">{suggestions.map((s) => <button key={s} type="button" disabled={disabled} onClick={() => { setText(s); document.getElementById(id)?.focus(); }}>{s}</button>)}</div>}
      <div><textarea id={id} rows={1} className="uc-control uc-textarea" aria-label="Mensagem" placeholder="Escreva uma mensagem" value={text} disabled={disabled} onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
        <Button type="submit" variant="whatsapp" disabled={disabled || !text.trim()} iconLeft={<Send aria-hidden />}>Enviar</Button></div>
    </form>
  );
}
`,`import { AlertTriangle, CircleCheck, CircleX, Info, LoaderCircle, RefreshCw, Sparkles, WifiOff, X } from 'lucide-react';
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../util';
import { Button, Toggle } from './forms';

type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'ai';
const ICONS = { info: Info, success: CircleCheck, warning: AlertTriangle, danger: CircleX, ai: Sparkles };

export interface AlertProps {
  /** Significado: informação, sucesso, atenção, erro ou conteúdo de IA. */
  tone?: AlertTone;
  /** Resumo em uma linha. */
  title?: ReactNode;
  /** Explicação. */
  children?: ReactNode;
  /** Botão ou link para resolver. */
  action?: ReactNode;
  /** Mostra o X e avisa ao fechar. */
  onClose?: () => void;
}

export function Alert({ tone = 'info', title, children, action, onClose }: AlertProps) {
  const Icon = ICONS[tone];
  return (
    <div className={cx('uc-alert', \`uc-tone--\${tone}\`)} role={tone === 'danger' ? 'alert' : 'status'}>
      <Icon aria-hidden />
      <div>{title && <strong>{title}</strong>}{children && <div>{children}</div>}</div>
      {action}
      {onClose && <button type="button" className="uc-x" aria-label="Fechar aviso" onClick={onClose}><X aria-hidden /></button>}
    </div>
  );
}

export interface ToastOptions {
  /** Significado do aviso. */
  tone?: AlertTone;
  /** Tempo na tela em ms. Erros ficam até serem fechados. */
  duration?: number;
  /** Ação curta, como Desfazer. */
  action?: { label: string; onClick: () => void };
}
type ToastFn = (message: string, options?: ToastOptions) => void;
interface ToastItem extends ToastOptions { id: number; message: string }
const ToastContext = createContext<ToastFn | null>(null);

function ToastView({ item, onClose }: { item: ToastItem; onClose: (id: number) => void }) {
  const [hold, setHold] = useState(false);
  const { id, tone = 'success', duration = tone === 'danger' ? 0 : 5000 } = item;
  useEffect(() => {
    if (!duration || hold) return;
    const t = setTimeout(() => onClose(id), duration);
    return () => clearTimeout(t);
  }, [duration, hold, id, onClose]);
  const Icon = ICONS[tone];
  return (
    <div className={cx('uc-toast', \`uc-toast--\${tone}\`)} role={tone === 'danger' ? 'alert' : 'status'} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <Icon aria-hidden /><span>{item.message}</span>
      {item.action && <button type="button" className="uc-toast-action" onClick={() => { item.action?.onClick(); onClose(id); }}>{item.action.label}</button>}
      <button type="button" className="uc-x" aria-label="Fechar aviso" onClick={() => onClose(id)}><X aria-hidden /></button>
    </div>
  );
}

/** Coloque uma vez na raiz do app. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(0);
  const toast = useCallback<ToastFn>((message, options) => setItems((l) => [...l.slice(-3), { ...options, message, id: next.current++ }]), []);
  const close = useCallback((id: number) => setItems((l) => l.filter((i) => i.id !== id)), []);
  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="uc-toasts" role="region" aria-label="Avisos" aria-live="polite">{items.map((i) => <ToastView key={i.id} item={i} onClose={close} />)}</div>
    </ToastContext.Provider>
  );
}

/** \`const toast = useToast(); toast('Frete publicado')\` */
export function useToast(): ToastFn {
  const t = useContext(ToastContext);
  if (!t) throw new Error('useToast precisa estar dentro de <ToastProvider>.');
  return t;
}

export interface ModalProps {
  /** Controla a abertura. */
  open: boolean;
  /** Chamado por X, Esc e clique no fundo. */
  onClose: () => void;
  /** Título da janela. */
  title: ReactNode;
  /** Frase de apoio abaixo do título. */
  description?: ReactNode;
  /** Conteúdo com rolagem própria. Marque com \`data-autofocus\` o campo que recebe o foco. */
  children?: ReactNode;
  /** Ações. A principal fica à direita. */
  footer?: ReactNode;
  /** \`modal\` no centro, \`drawer\` na lateral, \`sheet\` no rodapé (app). */
  variant?: 'modal' | 'drawer' | 'sheet';
  /** Largura máxima do modal. */
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ open, onClose, title, description, children, footer, variant = 'modal', size = 'md' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cx('uc-modal', \`uc-modal--\${variant}\`, \`uc-modal--\${size}\`)} aria-labelledby={id} aria-describedby={description ? \`\${id}-d\` : undefined}
      onCancel={(e) => { if (e.target === ref.current) { e.preventDefault(); onClose(); } }}
      onPointerDown={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <div className="uc-modal-box">
          <div className="uc-modal-head"><div><h2 id={id}>{title}</h2>{description && <p id={\`\${id}-d\`}>{description}</p>}</div>
            <button type="button" className="uc-x" aria-label="Fechar" onClick={onClose}><X aria-hidden /></button></div>
          {children && <div className="uc-modal-body" tabIndex={0} role="group" aria-labelledby={id}>{children}</div>}
          {footer && <div className="uc-modal-foot">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

export interface ConfirmDialogProps {
  /** Controla a abertura. */
  open: boolean;
  /** Pergunta com o nome do item: "Encerrar o frete UBI-4829?". */
  title: string;
  /** Consequência da ação. */
  children?: ReactNode;
  /** Verbo da ação, igual ao do botão que abriu. */
  confirmLabel: string;
  /** Ação destrutiva: botão vermelho. */
  danger?: boolean;
  /** Mostra o giro enquanto processa. */
  loading?: boolean;
  /** Confirma. */
  onConfirm: () => void;
  /** Desiste. */
  onClose: () => void;
}

export function ConfirmDialog({ open, title, children, confirmLabel, danger, loading, onConfirm, onClose }: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm"
      footer={<><Button variant="outline" onClick={onClose}>Voltar</Button><Button variant={danger ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>{confirmLabel}</Button></>}>
      {children}
    </Modal>
  );
}

export interface TooltipProps {
  /** Texto curto. Nada essencial, porque no toque ele não aparece. */
  content: string;
  /** Um único elemento focável. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const [off, setOff] = useState(false);
  return (
    <span className={cx('uc-tip', off && 'is-off')} onKeyDown={(e) => { if (e.key === 'Escape') setOff(true); }} onPointerEnter={() => setOff(false)} onBlur={() => setOff(false)}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id}>{content}</span>
    </span>
  );
}

export interface SpinnerProps {
  /** O que está carregando. */
  label?: string;
  /** Ocupa a área toda, centralizado. */
  block?: boolean;
}

export function Spinner({ label = 'Carregando', block }: SpinnerProps) {
  return <span className={cx('uc-spinner', block && 'uc-spinner--block')} role="status"><LoaderCircle className="uc-spin" aria-hidden />{label}</span>;
}

export interface SkeletonProps {
  /** Quantidade de linhas de texto. */
  lines?: number;
  /** Altura fixa em px, para blocos. */
  height?: number;
}

export function Skeleton({ lines = 3, height }: SkeletonProps) {
  return (
    <div className="uc-skeleton" role="status" aria-label="Carregando">
      {height ? <i style={{ height }} /> : Array.from({ length: lines }, (_, i) => <i key={i} style={{ width: i === lines - 1 ? '60%' : '100%' }} />)}
    </div>
  );
}

export interface StateBoxProps {
  /** Situação da área: sem dados, erro, sem internet ou página inexistente. */
  kind?: 'empty' | 'error' | 'offline' | 'not-found';
  /** O que aconteceu. */
  title: string;
  /** O que a pessoa pode fazer. */
  children?: ReactNode;
  /** Botão que resolve. */
  action?: ReactNode;
  /** Ícone ou ilustração, no lugar do padrão. */
  icon?: ReactNode;
}

export function StateBox({ kind = 'empty', title, children, action, icon }: StateBoxProps) {
  const fallback = { empty: null, error: <CircleX aria-hidden />, offline: <WifiOff aria-hidden />, 'not-found': <span className="uc-state-code">404</span> }[kind];
  return (
    <div className={cx('uc-state', \`uc-state--\${kind}\`)} role={kind === 'error' ? 'alert' : undefined}>
      {icon ?? fallback}<strong>{title}</strong>{children && <p>{children}</p>}{action}
    </div>
  );
}

export interface OfflineBarProps {
  /** Hora dos dados exibidos. */
  updatedAt?: string;
  /** Tenta conectar de novo. */
  onRetry?: () => void;
}

export function OfflineBar({ updatedAt, onRetry }: OfflineBarProps) {
  return (
    <div className="uc-offline" role="status"><WifiOff aria-hidden /><span>Sem conexão{updatedAt && \`. Dados de \${updatedAt}\`}</span>
      {onRetry && <button type="button" onClick={onRetry}><RefreshCw aria-hidden />Tentar de novo</button>}</div>
  );
}

export interface CookieBannerProps {
  /** Endereço da política de privacidade. */
  policyHref: string;
  /** Recebe a escolha. Guarde-a e não carregue scripts opcionais antes disso. */
  onDecide: (choice: { analytics: boolean; marketing: boolean }) => void;
}

export function CookieBanner({ policyHref, onDecide }: CookieBannerProps) {
  const [custom, setCustom] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  const title = useId();
  const all = useMemo(() => ({ analytics: true, marketing: true }), []);
  return (
    <section className="uc-cookies" aria-labelledby={title}>
      <h2 id={title}>Cookies no UBI Cargas</h2>
      <p>Usamos cookies necessários para manter sua sessão. Os demais só com sua autorização. <a href={policyHref}>Política de privacidade</a></p>
      {custom && <div>
        <Toggle label="Necessários" description="Sessão e segurança" checked disabled />
        <Toggle label="Medição de uso" checked={choice.analytics} onChange={(analytics) => setChoice({ ...choice, analytics })} />
        <Toggle label="Marketing" checked={choice.marketing} onChange={(marketing) => setChoice({ ...choice, marketing })} />
      </div>}
      <footer>
        {custom ? <Button size="sm" onClick={() => onDecide(choice)}>Salvar escolhas</Button> : <>
          <Button size="sm" variant="outline" onClick={() => onDecide(all)}>Aceitar todos</Button>
          <Button size="sm" variant="outline" onClick={() => onDecide({ analytics: false, marketing: false })}>Recusar opcionais</Button>
          <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>Escolher</Button></>}
      </footer>
    </section>
  );
}
`,`import { Check, ChevronDown, FileText, LoaderCircle, Search, Trash2, Upload, X } from 'lucide-react';
import { useId, useRef, useState, type ButtonHTMLAttributes, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { MASKS, normalizeText, plural, type MaskName } from '../format';
import { cx, useControlled, useDismiss, useLink } from '../util';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Peso visual. Use um único \`primary\` por área da tela. */
  variant?: 'primary' | 'outline' | 'ghost' | 'accent' | 'whatsapp' | 'danger' | 'danger-outline';
  /** \`md\` na web, \`lg\` (48px) no app do motorista. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Ícone antes do texto. */
  iconLeft?: ReactNode;
  /** Ícone depois do texto. */
  iconRight?: ReactNode;
  /** Botão quadrado só com ícone. Exige \`aria-label\`. */
  iconOnly?: boolean;
  /** Mostra o giro e bloqueia novos cliques. */
  loading?: boolean;
  /** Ocupa toda a largura. */
  block?: boolean;
  /** Vira um link com aparência de botão. */
  href?: string;
  /** Tipo nativo. O padrão é \`button\`, para não enviar formulários sem querer. */
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ variant = 'primary', size = 'md', iconLeft, iconRight, iconOnly, loading, block, href, type = 'button', className, children, disabled, ...rest }: ButtonProps) {
  const Link = useLink();
  const cls = cx('uc-btn', \`uc-btn--\${variant}\`, \`uc-btn--\${size}\`, iconOnly && 'uc-btn--icon', block && 'uc-btn--block', className);
  const inner = (
    <>
      {loading ? <LoaderCircle className="uc-spin" aria-hidden /> : iconLeft}
      {children}
      {iconRight}
    </>
  );
  if (href && !disabled) return <Link href={href} className={cls} aria-label={rest['aria-label']}>{inner}</Link>;
  return <button type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>{inner}</button>;
}

interface FieldBase {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Esconde o rótulo só visualmente (continua para leitor de tela). */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

function FieldShell({ id, label, hideLabel, hint, error, required, children, className }: FieldBase & { id: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cx('uc-field', className)}>
      <label htmlFor={id} className={hideLabel ? 'uc-sr' : 'uc-label'}>
        {label}{required && <span className="uc-req" aria-hidden> *</span>}
      </label>
      {children}
      {error ? <p id={\`\${id}-msg\`} className="uc-error">{error}</p> : hint ? <p id={\`\${id}-msg\`} className="uc-hint">{hint}</p> : null}
    </div>
  );
}
const aria = (id: string, p: FieldBase) => ({
  id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? \`\${id}-msg\` : undefined,
});

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Esconde o rótulo só visualmente. */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
  /** Formata durante a digitação. */
  mask?: MaskName;
  /** Texto ou ícone fixo à esquerda, como \`R$\`. */
  prefix?: ReactNode;
  /** Texto ou ícone fixo à direita, como \`km\`. */
  suffix?: ReactNode;
}

export function Input({ label, hideLabel, hint, error, mask, prefix, suffix, className, id, onChange, ...rest }: InputProps) {
  const auto = useId();
  const fid = id ?? auto;
  const change = (e: ChangeEvent<HTMLInputElement>) => {
    if (mask) e.target.value = MASKS[mask](e.target.value);
    onChange?.(e);
  };
  const numeric = mask && mask !== 'placa' && mask !== 'cnpj';
  return (
    <FieldShell {...{ label, hideLabel, hint, error, className }} id={fid} required={rest.required}>
      <div className="uc-control">
        {prefix && <span className="uc-affix">{prefix}</span>}
        <input inputMode={numeric ? 'numeric' : undefined} {...rest} {...aria(fid, { label, hint, error })} onChange={change} />
        {suffix && <span className="uc-affix">{suffix}</span>}
      </div>
    </FieldShell>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

export function Textarea({ label, hint, error, className, id, maxLength, onChange, rows = 4, ...rest }: TextareaProps) {
  const auto = useId();
  const fid = id ?? auto;
  const [count, setCount] = useState(String(rest.value ?? rest.defaultValue ?? '').length);
  return (
    <FieldShell {...{ label, error, className }} id={fid} required={rest.required}
      hint={maxLength ? <span className="uc-row-between"><span>{hint}</span><span className="uc-num">{count}/{maxLength}</span></span> : hint}>
      <textarea className="uc-control uc-textarea" rows={rows} maxLength={maxLength} {...rest} {...aria(fid, { label, hint: hint ?? maxLength, error })}
        onChange={(e) => { setCount(e.target.value.length); onChange?.(e); }} />
    </FieldShell>
  );
}

export interface Option {
  value: string;
  label: string;
  /** Texto de apoio. */
  description?: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Lista de opções \`{ value, label }\`. */
  options: readonly Option[];
  /** Primeira opção vazia, como "Selecione". */
  placeholder?: string;
  /** Esconde o rótulo só visualmente. */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

export function Select({ label, options, placeholder, hideLabel, hint, error, className, id, ...rest }: SelectProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell {...{ label, hideLabel, hint, error, className }} id={fid} required={rest.required}>
      <div className="uc-control uc-select">
        <select {...rest} {...aria(fid, { label, hint, error })}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
        </select>
        <ChevronDown aria-hidden />
      </div>
    </FieldShell>
  );
}

export interface ComboboxProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Opções pesquisáveis. A busca ignora acentos. */
  options: readonly Option[];
  /** Valor selecionado; lista quando \`multiple\`. */
  value?: string[];
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string[];
  /** Recebe a lista de valores selecionados. */
  onChange?: (value: string[]) => void;
  /** Permite várias escolhas, mostradas como etiquetas. */
  multiple?: boolean;
  /** Texto do campo vazio. */
  placeholder?: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
  /** Busca remota: avisa a cada digitação. */
  onSearch?: (query: string) => void;
  /** Mostra que as opções estão carregando. */
  loading?: boolean;
  disabled?: boolean;
}

export function Combobox({ label, options, value, defaultValue = [], onChange, multiple, placeholder = 'Digite para buscar', hint, error, onSearch, loading, disabled }: ComboboxProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useControlled(value, defaultValue, onChange);
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const close = () => { setOpen(false); setQuery(null); };
  useDismiss(box, open, close);

  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v;
  const q = normalizeText(query ?? '');
  const list = onSearch ? options : options.filter((o) => normalizeText(\`\${o.label} \${o.description ?? ''}\`).includes(q));
  const pick = (o: Option | undefined) => {
    if (!o || o.disabled) return;
    if (multiple) {
      setSelected(selected.includes(o.value) ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
      setQuery('');
    } else { setSelected([o.value]); close(); }
    input.current?.focus();
  };
  return (
    <FieldShell {...{ label, hint, error }} id={id}>
      <div ref={box} className="uc-combo" onBlur={(e) => { if (!box.current?.contains(e.relatedTarget)) close(); }}>
        <div className="uc-control uc-combo-control" onClick={() => { if (!disabled) input.current?.focus(); }}>
          {multiple && selected.map((v) => (
            <span key={v} className="uc-tag">{labelOf(v)}
              <button type="button" disabled={disabled} aria-label={\`Remover \${labelOf(v)}\`} onClick={(e) => { e.stopPropagation(); setSelected(selected.filter((x) => x !== v)); }}><X aria-hidden /></button>
            </span>
          ))}
          <input ref={input} {...aria(id, { label, hint, error })} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={\`\${id}-list\`}
            aria-activedescendant={open && list[active] ? \`\${id}-\${active}\` : undefined} autoComplete="off" disabled={disabled}
            placeholder={multiple && selected.length ? undefined : placeholder}
            value={query ?? (!multiple && selected[0] ? labelOf(selected[0]) : '')}
            onClick={() => setOpen(true)}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); onSearch?.(e.target.value); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!open) return setOpen(true);
                const n = list.length || 1;
                setActive((active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n);
              } else if (e.key === 'Enter' && open) { e.preventDefault(); pick(list[active]); }
              else if (e.key === 'Backspace' && multiple && !query && selected.length) setSelected(selected.slice(0, -1));
            }} />
          <ChevronDown aria-hidden />
        </div>
        <ul id={\`\${id}-list\`} role="listbox" aria-label={label} aria-multiselectable={multiple || undefined} className="uc-pop uc-listbox" hidden={!open}>
          {open && list.map((o, i) => (
            <li key={o.value} id={\`\${id}-\${i}\`} role="option" aria-selected={selected.includes(o.value)} aria-disabled={o.disabled || undefined}
              className={cx('uc-option', i === active && 'is-active')} onPointerMove={() => setActive(i)}
              ref={i === active ? (el) => { el?.scrollIntoView?.({ block: 'nearest' }); } : undefined}
              onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              <span>{o.label}{o.description && <small>{o.description}</small>}</span>
              {selected.includes(o.value) && <Check aria-hidden />}
            </li>
          ))}
        </ul>
        {open && !list.length && <p className="uc-pop uc-combo-empty" role="status">{loading ? 'Buscando…' : 'Nenhuma opção encontrada'}</p>}
      </div>
    </FieldShell>
  );
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Texto clicável ao lado da caixa. */
  label: ReactNode;
  /** Explicação abaixo do texto. */
  description?: ReactNode;
  /** Estado parcial, para "selecionar todos". */
  indeterminate?: boolean;
}

export function Checkbox({ label, description, indeterminate, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx('uc-check', className)}>
      <input type="checkbox" {...rest} ref={(el) => { if (el) el.indeterminate = !!indeterminate; }} />
      <span>{label}{description && <small>{description}</small>}</span>
    </label>
  );
}

export interface RadioGroupProps {
  /** Pergunta ou título do grupo. */
  label: string;
  /** Alternativas \`{ value, label, description }\`. */
  options: readonly Option[];
  /** Valor selecionado. */
  value?: string;
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string;
  /** Recebe o valor escolhido. */
  onChange?: (value: string) => void;
  /** Cada alternativa vira um cartão clicável. */
  cards?: boolean;
  /** Nome enviado no formulário. */
  name?: string;
}

export function RadioGroup({ label, options, value, defaultValue = '', onChange, cards, name }: RadioGroupProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  return (
    <fieldset className={cx('uc-fieldset', cards && 'uc-fieldset--cards')}>
      <legend className="uc-label">{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value} className="uc-check">
            <input type="radio" name={name ?? id} value={o.value} checked={sel === o.value} disabled={o.disabled} onChange={() => setSel(o.value)} />
            <span>{o.label}{o.description && <small>{o.description}</small>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export interface ToggleProps {
  /** O que o interruptor liga ou desliga. */
  label: ReactNode;
  /** Explicação do efeito. */
  description?: ReactNode;
  /** Estado ligado. */
  checked?: boolean;
  /** Estado inicial, sem controle externo. */
  defaultChecked?: boolean;
  /** Recebe o novo estado. O efeito é imediato, sem botão Salvar. */
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ label, description, checked, defaultChecked = false, onChange, disabled }: ToggleProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  return (
    <label className="uc-toggle">
      <span>{label}{description && <small>{description}</small>}</span>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={(e) => setOn(e.target.checked)} />
    </label>
  );
}

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  /** Nome da busca para leitores de tela. */
  label: string;
  /** Texto da busca. */
  value?: string;
  /** Recebe o texto a cada digitação. */
  onChange?: (value: string) => void;
}

export function SearchInput({ label, value, onChange, className, ...rest }: SearchInputProps) {
  const [v, setV] = useControlled(value, '', onChange);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className={cx('uc-control uc-search', className)}>
      <Search aria-hidden />
      <input ref={ref} type="search" aria-label={label} placeholder={label} {...rest} value={v} onChange={(e) => setV(e.target.value)} />
      {v && <button type="button" aria-label="Limpar busca" onClick={() => { setV(''); ref.current?.focus(); }}><X aria-hidden /></button>}
    </div>
  );
}

export interface ChipGroupProps {
  /** Nome do conjunto de filtros. */
  label: string;
  /** Filtros \`{ value, label }\`. */
  options: readonly Option[];
  /** Filtros ativos. */
  value?: string[];
  /** Filtros ativos no início, sem controle externo. */
  defaultValue?: string[];
  /** Recebe os filtros ativos. */
  onChange?: (value: string[]) => void;
  /** Só um filtro por vez. */
  single?: boolean;
}

export function ChipGroup({ label, options, value, defaultValue = [], onChange, single }: ChipGroupProps) {
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  return (
    <div className="uc-chips" role="group" aria-label={label}>
      {options.map((o) => {
        const on = sel.includes(o.value);
        return (
          <button key={o.value} type="button" className="uc-chip" aria-pressed={on} disabled={o.disabled}
            onClick={() => setSel(single ? [o.value] : on ? sel.filter((v) => v !== o.value) : [...sel, o.value])}>{o.label}</button>
        );
      })}
    </div>
  );
}

export interface FileUploadProps {
  /** Documento pedido. */
  label: string;
  /** Tipos aceitos, como \`.pdf,image/*\`. */
  accept?: string;
  /** Tamanho máximo por arquivo, em MB. */
  maxSizeMB?: number;
  /** Aceita vários arquivos. */
  multiple?: boolean;
  /** Arquivos já escolhidos. */
  files?: File[];
  /** Recebe a lista válida após cada mudança. */
  onChange?: (files: File[]) => void;
  /** Orientação, como "Frente e verso, sem reflexo". */
  hint?: ReactNode;
}

function accepts(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(',').map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}

export function FileUpload({ label, accept, maxSizeMB = 10, multiple, files, onChange, hint }: FileUploadProps) {
  const id = useId();
  const [list, setList] = useControlled<File[]>(files, [], onChange);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const add = (incoming: File[]) => {
    const bad = incoming.filter((f) => !accepts(f, accept) || f.size > maxSizeMB * 1048576);
    const ok = incoming.filter((f) => !bad.includes(f));
    setError(bad.length ? \`\${bad.map((f) => f.name).join(', ')}: envie arquivos \${accept ? \`do tipo \${accept} \` : ''}de até \${maxSizeMB} MB.\` : '');
    if (ok.length) setList(multiple ? [...list, ...ok] : ok.slice(0, 1));
  };
  return (
    <div className="uc-field">
      <span className="uc-label" id={\`\${id}-l\`}>{label}</span>
      <label className={cx('uc-drop', over && 'is-over')} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add([...e.dataTransfer.files]); }}>
        <Upload aria-hidden />
        <span><b>Escolher {multiple ? 'arquivos' : 'arquivo'}</b> ou arrastar para cá<small id={\`\${id}-h\`}>{hint ?? \`Até \${maxSizeMB} MB\`}</small></span>
        <input className="uc-sr" type="file" accept={accept} multiple={multiple} aria-labelledby={\`\${id}-l\`} aria-describedby={\`\${id}-h\`}
          onChange={(e) => { add([...(e.target.files ?? [])]); e.target.value = ''; }} />
      </label>
      <p className="uc-error" role="alert">{error}</p>
      {list.length > 0 && (
        <ul className="uc-files" aria-label={plural(list.length, 'arquivo escolhido', 'arquivos escolhidos')}>
          {list.map((f, i) => (
            <li key={\`\${f.name}-\${i}\`}><FileText aria-hidden /><span>{f.name}<small>{(f.size / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB</small></span>
              <Button variant="ghost" size="xs" iconOnly aria-label={\`Remover \${f.name}\`} onClick={() => setList(list.filter((_, x) => x !== i))}><Trash2 aria-hidden /></Button></li>
          ))}
        </ul>
      )}
    </div>
  );
}
`,`import { ChevronDown, ChevronRight, House, Menu as MenuIcon, X } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cx, useControlled, useLink } from '../util';

export interface CardProps {
  /** Título do cartão. */
  title?: ReactNode;
  /** Frase de apoio abaixo do título. */
  subtitle?: ReactNode;
  /** Link ou botão no canto do cabeçalho. */
  action?: ReactNode;
  /** Rodapé separado por linha. */
  footer?: ReactNode;
  /** Sem espaço interno, para tabelas e listas. */
  flush?: boolean;
  /** Superfície: branca, recuada ou de atenção. */
  surface?: 'primary' | 'secondary' | 'attention';
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
}

export function Card({ title, subtitle, action, footer, flush, surface = 'primary', headingLevel = 2, className, children }: CardProps) {
  const H = \`h\${headingLevel}\` as 'h2';
  return (
    <section className={cx('uc-card', \`uc-card--\${surface}\`, flush && 'uc-card--flush', className)}>
      {(title || action) && <header><div>{title && <H>{title}</H>}{subtitle && <p>{subtitle}</p>}</div>{action}</header>}
      {children && <div className="uc-card-body">{children}</div>}
      {footer && <footer>{footer}</footer>}
    </section>
  );
}

export interface LogoProps {
  /** Arquivo oficial para o fundo do tema claro: \`principal\` ou, sobre o verde, \`negativa\`. */
  src: string;
  /** Versão branca, usada no tema escuro. */
  srcOnDark?: string;
  /** Texto alternativo. */
  alt?: string;
  /** Altura em px. */
  height?: number;
}

export function Logo({ src, srcOnDark, alt = 'UBI Cargas', height = 34 }: LogoProps) {
  return <span className="uc-logo"><img src={src} alt={alt} height={height} />{srcOnDark && <img src={srcOnDark} alt={alt} height={height} />}</span>;
}

export interface PageHeaderProps {
  /** Título da página (h1). */
  title: ReactNode;
  /** Contexto em uma frase. */
  subtitle?: ReactNode;
  /** Ações da página. No máximo uma primária. */
  actions?: ReactNode;
  /** Trilha de navegação acima do título. */
  breadcrumb?: ReactNode;
}

export function PageHeader({ title, subtitle, actions, breadcrumb }: PageHeaderProps) {
  return (
    <div className="uc-page-header">{breadcrumb}
      <div><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{actions && <div className="uc-actions">{actions}</div>}</div>
    </div>
  );
}

export interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  /** Contador ao lado do nome. */
  badge?: number;
  /** Página atual. */
  active?: boolean;
}

export interface TopbarProps {
  /** Logo, já dentro de um link para o início. */
  logo: ReactNode;
  /** Itens do menu \`{ label, href, badge, active }\`. */
  items?: readonly NavItem[];
  /** Área do usuário, à direita. */
  end?: ReactNode;
  /** Verde institucional no lugar do branco. */
  tone?: 'light' | 'institutional';
}

export function Topbar({ logo, items = [], end, tone = 'light' }: TopbarProps) {
  const Link = useLink();
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <header className={cx('uc-topbar', \`uc-topbar--\${tone}\`)}>
      <div>
        {items.length > 0 && <button type="button" className="uc-topbar-toggle" aria-expanded={open} aria-controls={id} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X aria-hidden /> : <MenuIcon aria-hidden />}</button>}
        {logo}
        {items.length > 0 && <nav id={id} aria-label="Principal" className={open ? 'is-open' : undefined}>
          {items.map((i) => <Link key={i.href} href={i.href} aria-current={i.active ? 'page' : undefined} onClick={() => setOpen(false)}>{i.label}{i.badge ? <span className="uc-count">{i.badge}<span className="uc-sr"> pendentes</span></span> : null}</Link>)}
        </nav>}
        {end && <div className="uc-topbar-end">{end}</div>}
      </div>
    </header>
  );
}

export interface SidebarProps {
  /** Grupos \`{ label, items, open }\`. Com \`collapsible\`, \`open: false\` começa fechado. */
  groups: readonly { label: string; items: readonly NavItem[]; open?: boolean }[];
  /** Nome do menu para leitores de tela. */
  label?: string;
  /** Grupos podem ser recolhidos. */
  collapsible?: boolean;
}

export function Sidebar({ groups, label = 'Seções', collapsible }: SidebarProps) {
  const Link = useLink();
  return (
    <nav className="uc-sidebar" aria-label={label}>
      {groups.map((g) => {
        const list = <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href} aria-current={i.active ? 'page' : undefined}>{i.icon}<span>{i.label}</span>{i.badge ? <span className="uc-count">{i.badge}</span> : null}</Link></li>)}</ul>;
        return collapsible
          ? <details key={g.label} open={g.open ?? true}><summary>{g.label}<ChevronDown aria-hidden /></summary>{list}</details>
          : <div key={g.label}><p>{g.label}</p>{list}</div>;
      })}
    </nav>
  );
}

export interface BottomNavProps {
  /** De 3 a 5 destinos \`{ label, href, icon, badge, active }\`. */
  items: readonly NavItem[];
}

export function BottomNav({ items }: BottomNavProps) {
  const Link = useLink();
  return <nav className="uc-bottomnav" aria-label="Principal">{items.map((i) => <Link key={i.href} href={i.href} aria-current={i.active ? 'page' : undefined}><span>{i.icon}{i.badge ? <span className="uc-count">{i.badge}</span> : null}</span>{i.label}</Link>)}</nav>;
}

export interface FooterProps {
  /** Logo na versão clara. */
  logo: ReactNode;
  /** Colunas de links \`{ title, links }\`. */
  groups?: readonly { title: string; links: readonly { label: string; href: string }[] }[];
  /** Razão social, CNPJ e direitos. */
  legal: ReactNode;
}

export function Footer({ logo, groups = [], legal }: FooterProps) {
  const Link = useLink();
  return (
    <footer className="uc-footer"><div>{logo}{groups.map((g) => <div key={g.title}><strong>{g.title}</strong><ul>{g.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>)}</div><p>{legal}</p></footer>
  );
}

export interface TabsProps {
  /** Abas \`{ id, label, content, count }\`. */
  tabs: readonly { id: string; label: ReactNode; content: ReactNode; count?: number; disabled?: boolean }[];
  /** Nome do conjunto para leitores de tela. */
  label: string;
  /** Aba aberta. */
  value?: string;
  /** Recebe o \`id\` da aba escolhida. */
  onChange?: (id: string) => void;
}

export function Tabs({ tabs, label, value, onChange }: TabsProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, tabs[0]?.id ?? '', onChange);
  const current = tabs.find((t) => t.id === sel) ?? tabs[0];
  return (
    <div className="uc-tabs">
      <div role="tablist" aria-label={label} onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        const on = tabs.filter((t) => !t.disabled);
        const at = on.findIndex((t) => t.id === current?.id);
        const to = step ? on[(at + step + on.length) % on.length] : e.key === 'Home' ? on[0] : e.key === 'End' ? on.at(-1) : undefined;
        if (!to) return;
        e.preventDefault();
        setSel(to.id);
        document.getElementById(\`\${id}-t-\${to.id}\`)?.focus();
      }}>
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" id={\`\${id}-t-\${t.id}\`} aria-selected={t.id === current?.id} aria-controls={\`\${id}-p\`} tabIndex={t.id === current?.id ? 0 : -1} disabled={t.disabled} onClick={() => setSel(t.id)}>
            {t.label}{t.count !== undefined && <span className="uc-tab-count">{t.count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={\`\${id}-p\`} aria-labelledby={\`\${id}-t-\${current?.id}\`} tabIndex={0}>{current?.content}</div>
    </div>
  );
}

export interface AccordionProps {
  /** Itens \`{ id, title, content }\`. */
  items: readonly { id: string; title: ReactNode; content: ReactNode; open?: boolean }[];
  /** Abrir um fecha os outros. */
  single?: boolean;
}

export function Accordion({ items, single }: AccordionProps) {
  const name = useId();
  return <div className="uc-accordion">{items.map((i) => <details key={i.id} name={single ? name : undefined} open={i.open}><summary>{i.title}<ChevronDown aria-hidden /></summary><div>{i.content}</div></details>)}</div>;
}

export interface StepsProps {
  /** Nomes das etapas, em ordem. */
  steps: readonly string[];
  /** Etapa atual, começando em 0. */
  current: number;
  /** Uma linha com barra, para o app. */
  compact?: boolean;
}

export function Steps({ steps, current, compact }: StepsProps) {
  if (compact) return (
    <div className="uc-steps-compact"><p>Etapa {current + 1} de {steps.length}</p><strong>{steps[current]}</strong>
      <div role="progressbar" aria-label="Progresso do cadastro" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1}><i style={{ width: \`\${((current + 1) / steps.length) * 100}%\` }} /></div></div>
  );
  return (
    <ol className="uc-steps">{steps.map((s, i) => (
      <li key={s} className={i < current ? 'is-done' : undefined} aria-current={i === current ? 'step' : undefined}><span aria-hidden>{i + 1}</span><span>{s}</span>{i < current && <span className="uc-sr"> (concluída)</span>}</li>
    ))}</ol>
  );
}

export interface BreadcrumbProps {
  /** Caminho até a página. O último item é a página atual. */
  items: readonly { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const Link = useLink();
  return (
    <nav className="uc-breadcrumb" aria-label="Você está em"><ol>{items.map((i, n) => (
      <li key={n}>{n === 0 ? <House aria-hidden /> : <ChevronRight aria-hidden />}{i.href && n < items.length - 1 ? <Link href={i.href}>{i.label}</Link> : <span aria-current="page">{i.label}</span>}</li>
    ))}</ol></nav>
  );
}
`,`import { ExternalLink, MapPin } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { formatNumber } from '../format';
import { cx, useControlled } from '../util';
import { BRAZIL_VIEWBOX, STATES, type Uf } from './brazil';
import { Button, Select } from './forms';

export { STATES as BRAZIL_STATES, type Uf };

export interface BrazilMapProps {
  /** Nome do mapa para leitores de tela. */
  label: string;
  /** Valor por estado, como \`{ MS: 142, PR: 97 }\`. Quanto maior, mais escuro. */
  values?: Partial<Record<Uf, number>>;
  /** Formata o valor. */
  format?: (v: number) => string;
  /** Estado escolhido. Vazio quando não há. */
  value?: Uf | '';
  /** Estado escolhido no início, sem controle externo. */
  defaultValue?: Uf | '';
  /** Recebe a sigla do estado, ou vazio. */
  onChange?: (uf: Uf | '') => void;
  /** Esconde o campo de escolha. Só faça isso se houver outro jeito de escolher pelo teclado. */
  hideSelect?: boolean;
}

export function BrazilMap({ label, values = {}, format = (v) => formatNumber(v), value, defaultValue = '', onChange, hideSelect }: BrazilMapProps) {
  const [uf, setUf] = useControlled<Uf | ''>(value, defaultValue, onChange);
  const max = Math.max(1, ...Object.values(values));
  const cur = STATES.find((s) => s.uf === uf);
  const text = (s: Uf) => (values[s] === undefined ? 'sem dados' : format(values[s]));
  return (
    <figure className="uc-map">
      {!hideSelect && <Select label="Estado" value={uf} placeholder="Todos os estados" onChange={(e) => setUf(e.target.value as Uf | '')} options={STATES.map((s) => ({ value: s.uf, label: s.nome }))} />}
      <svg viewBox={BRAZIL_VIEWBOX} role="img" aria-label={\`\${label}. \${STATES.filter((s) => values[s.uf] !== undefined).map((s) => \`\${s.nome}: \${text(s.uf)}\`).join(', ') || 'Sem dados'}\`}>
        {STATES.map((s) => <path key={s.uf} d={s.d} className={cx(values[s.uf] !== undefined && 'has-value', s.uf === uf && 'is-on')} style={values[s.uf] === undefined ? undefined : { '--v': 0.22 + 0.78 * ((values[s.uf] ?? 0) / max) } as CSSProperties} onClick={() => setUf(s.uf === uf ? '' : s.uf)}><title>{\`\${s.nome}: \${text(s.uf)}\`}</title></path>)}
        {cur && <path className="is-outline" d={cur.d} />}
      </svg>
      <figcaption aria-live="polite">{cur ? <><b>{cur.nome}</b> {text(cur.uf)}</> : 'Escolha um estado no campo ou clique no mapa'}</figcaption>
    </figure>
  );
}

export interface LocationMapProps {
  /** Nome do lugar. */
  title: string;
  /** Endereço por extenso. */
  address: string;
  /** Latitude. */
  lat: number;
  /** Longitude. */
  lng: number;
  /** Aproximação, de 1 (mundo) a 18 (rua). */
  zoom?: number;
}

/** O mapa (OpenStreetMap) só carrega depois do clique. Antes disso, nada é enviado a terceiros. */
export function LocationMap({ title, address, lat, lng, zoom = 14 }: LocationMapProps) {
  const [on, setOn] = useState(false);
  const d = 180 / 2 ** zoom;
  const box = [lng - d, lat - d / 2, lng + d, lat + d / 2].map((n) => n.toFixed(5)).join('%2C');
  return (
    <div className="uc-location">
      {on ? <iframe title={\`Mapa de \${title}\`} src={\`https://www.openstreetmap.org/export/embed.html?bbox=\${box}&layer=mapnik&marker=\${lat}%2C\${lng}\`} loading="lazy" />
        : <div className="uc-location-cover"><MapPin aria-hidden /><Button variant="outline" size="sm" onClick={() => setOn(true)}>Mostrar mapa</Button></div>}
      <div><p><b>{title}</b><small>{address}</small></p><a href={\`https://www.google.com/maps/dir/?api=1&destination=\${lat},\${lng}\`} target="_blank" rel="noreferrer">Traçar rota<ExternalLink aria-hidden /><span className="uc-sr"> (abre em nova aba)</span></a></div>
    </div>
  );
}
`,`import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { formatDate } from '../format';
import { cx, useLink } from '../util';
import { Button } from './forms';
import { Modal } from './feedback';

export interface CarouselProps {
  /** Nome do conjunto para leitores de tela. */
  label: string;
  /** Conteúdo de cada quadro. */
  items: readonly { id: string; content: ReactNode }[];
  /** Quadros visíveis por vez no computador. No celular é sempre um. */
  perView?: 1 | 2 | 3 | 4;
  /** Troca sozinho a cada tantos ms. Mostra um botão de pausa. Use com moderação. */
  autoPlay?: number;
}

export function Carousel({ label, items, perView = 1, autoPlay }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const last = Math.max(0, items.length - perView);
  const go = (n: number) => {
    const to = n < 0 ? last : n > last ? 0 : n;
    setAt(to);
    const t = track.current;
    const slide = t?.children[to] as HTMLElement | undefined;
    if (t && slide) t.scrollTo?.({ left: slide.offsetLeft - t.offsetLeft, behavior: 'smooth' });
  };
  const next = useRef(() => {});
  useEffect(() => { next.current = () => go(at + 1); });
  useEffect(() => {
    if (!autoPlay || paused || hold) return;
    const t = setInterval(() => next.current(), autoPlay);
    return () => clearInterval(t);
  }, [autoPlay, paused, hold]);
  return (
    <section className="uc-carousel" aria-roledescription="carrossel" aria-label={label} style={{ '--per': perView } as CSSProperties}
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <ul ref={track} tabIndex={0} aria-label={\`\${label}, quadros\`} onScroll={(e) => {
        const t = e.currentTarget;
        const w = (t.children[0] as HTMLElement | undefined)?.offsetWidth;
        if (w) setAt(Math.min(last, Math.round(t.scrollLeft / w)));
      }}>{items.map((i, n) => <li key={i.id} aria-label={\`\${n + 1} de \${items.length}\`}>{i.content}</li>)}</ul>
      {last > 0 && <div className="uc-carousel-nav">
        <div aria-hidden>{Array.from({ length: last + 1 }, (_, n) => <i key={n} className={n === at ? 'is-on' : undefined} />)}</div>
        {autoPlay && <Button variant="ghost" size="sm" iconOnly aria-label={paused ? 'Continuar troca automática' : 'Pausar troca automática'} onClick={() => setPaused(!paused)}>{paused ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
        <Button variant="outline" size="sm" iconOnly aria-label="Anterior" onClick={() => go(at - 1)}><ChevronLeft aria-hidden /></Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Próximo" onClick={() => go(at + 1)}><ChevronRight aria-hidden /></Button>
      </div>}
    </section>
  );
}

export interface NoticeBarProps {
  /** Nome da faixa para leitores de tela. */
  label?: string;
  /** Avisos \`{ id, text, detail, href }\`. Um por vez, sem troca automática. */
  items: readonly { id: string; text: string; detail?: string; href?: string }[];
}

export function NoticeBar({ items, label = 'Comunicados' }: NoticeBarProps) {
  const Link = useLink();
  const [at, setAt] = useState(0);
  const cur = items[at] ?? items[0];
  if (!cur) return null;
  const move = (n: number) => setAt((at + n + items.length) % items.length);
  return (
    <section className="uc-notice" aria-label={label}>
      <p aria-live="polite">{cur.href ? <Link href={cur.href}>{cur.text}</Link> : <b>{cur.text}</b>}{cur.detail && <small>{cur.detail}</small>}</p>
      {items.length > 1 && <div><span className="uc-num">{at + 1} de {items.length}</span>
        <button type="button" className="uc-x" aria-label="Aviso anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
        <button type="button" className="uc-x" aria-label="Próximo aviso" onClick={() => move(1)}><ChevronRight aria-hidden /></button></div>}
    </section>
  );
}

export interface PhotoGalleryProps {
  /** Nome da galeria para leitores de tela. */
  label: string;
  /** Fotos \`{ id, src, alt, title, detail }\`. */
  items: readonly { id: string; src: string; alt: string; title?: string; detail?: string }[];
  /** Fotos marcadas. Liga a seleção. */
  selected?: string[];
  /** Recebe as fotos marcadas. */
  onSelectedChange?: (ids: string[]) => void;
}

export function PhotoGallery({ label, items, selected, onSelectedChange }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const cur = open === null ? undefined : items[open];
  const move = (n: number) => setOpen((o) => (o === null ? o : (o + n + items.length) % items.length));
  return (
    <>
      <ul className="uc-gallery" aria-label={label}>{items.map((p, n) => {
        const on = selected?.includes(p.id);
        return (
          <li key={p.id} data-selected={on || undefined}>
            <button type="button" aria-label={\`Ampliar \${p.title ?? p.alt}\`} onClick={() => setOpen(n)}><img src={p.src} alt="" loading="lazy" /></button>
            {selected && <input type="checkbox" aria-label={\`Selecionar \${p.title ?? p.alt}\`} checked={on} onChange={(e) => onSelectedChange?.(e.target.checked ? [...selected, p.id] : selected.filter((i) => i !== p.id))} />}
            {p.title && <p><b>{p.title}</b>{p.detail && <small>{p.detail}</small>}</p>}
          </li>
        );
      })}</ul>
      <Modal open={!!cur} onClose={() => setOpen(null)} size="lg" title={cur?.title ?? cur?.alt} description={cur ? \`Foto \${(open ?? 0) + 1} de \${items.length}\` : undefined}
        footer={items.length > 1 && <><Button variant="outline" iconLeft={<ChevronLeft aria-hidden />} onClick={() => move(-1)}>Anterior</Button><Button variant="outline" iconRight={<ChevronRight aria-hidden />} onClick={() => move(1)}>Próxima</Button></>}>
        {cur && <img className="uc-photo" src={cur.src} alt={cur.alt} />}
      </Modal>
    </>
  );
}

/** Descobre como tocar um endereço de vídeo: YouTube, Vimeo, Google Drive ou arquivo. */
export function videoSource(url: string): { kind: 'embed' | 'file'; src: string } {
  const id = (re: RegExp) => re.exec(url)?.[1];
  const yt = id(/(?:youtube(?:-nocookie)?\\.com\\/(?:watch\\?(?:.*&)?v=|embed\\/|shorts\\/)|youtu\\.be\\/)([\\w-]{6,})/);
  if (yt) return { kind: 'embed', src: \`https://www.youtube-nocookie.com/embed/\${yt}?autoplay=1&rel=0\` };
  const vimeo = id(/vimeo\\.com\\/(?:video\\/)?(\\d+)/);
  if (vimeo) return { kind: 'embed', src: \`https://player.vimeo.com/video/\${vimeo}?autoplay=1&dnt=1\` };
  const drive = id(/drive\\.google\\.com\\/file\\/d\\/([\\w-]+)/);
  if (drive) return { kind: 'embed', src: \`https://drive.google.com/file/d/\${drive}/preview\` };
  return { kind: 'file', src: url };
}

export interface VideoPlayerProps {
  /** Endereço do YouTube, Vimeo, Google Drive ou de um arquivo MP4. */
  src: string;
  /** Título do vídeo. */
  title: string;
  /** Imagem de capa. */
  poster?: string;
  /** Legendas em arquivo VTT, para vídeos próprios. */
  captions?: string;
  /** Duração, como "2:40". */
  duration?: string;
}

/** Só carrega o player depois do clique: a página abre mais rápido e nada é enviado a terceiros antes disso. */
export function VideoPlayer({ src, title, poster, captions, duration }: VideoPlayerProps) {
  const [on, setOn] = useState(false);
  const v = videoSource(src);
  return (
    <div className="uc-video">
      {!on ? <button type="button" onClick={() => setOn(true)} aria-label={\`Assistir: \${title}\`}>{poster && <img src={poster} alt="" />}<span aria-hidden><Play /></span><b aria-hidden>{title}{duration && <small className="uc-num">{duration}</small>}</b></button>
        : v.kind === 'embed' ? <iframe src={v.src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <video src={v.src} controls autoPlay aria-label={title}>{captions && <track kind="captions" src={captions} srcLang="pt-BR" label="Português" default />}</video>}
    </div>
  );
}

export interface VideoGalleryProps {
  /** Nome da galeria para leitores de tela. */
  label: string;
  /** Vídeos \`{ id, src, title, detail, poster, duration }\`. */
  items: readonly { id: string; src: string; title: string; detail?: string; poster?: string; duration?: string }[];
}

export function VideoGallery({ label, items }: VideoGalleryProps) {
  const [cur, setCur] = useState<string | null>(null);
  const v = items.find((i) => i.id === cur);
  return (
    <>
      <ul className="uc-gallery uc-gallery--video" aria-label={label}>{items.map((i) => (
        <li key={i.id}><button type="button" aria-label={\`Assistir: \${i.title}\`} onClick={() => setCur(i.id)}>{i.poster && <img src={i.poster} alt="" loading="lazy" />}<span aria-hidden><Play /></span>{i.duration && <em className="uc-num">{i.duration}</em>}</button><p><b>{i.title}</b>{i.detail && <small>{i.detail}</small>}</p></li>
      ))}</ul>
      <Modal open={!!v} onClose={() => setCur(null)} size="lg" title={v?.title} description={v?.detail}>{v && <VideoPlayer key={v.id} src={v.src} title={v.title} poster={v.poster} />}</Modal>
    </>
  );
}

export interface NewsListProps {
  /** Notícias \`{ id, title, summary, date, href, image, source }\`. */
  items: readonly { id: string; title: string; summary?: string; date: string; href: string; image?: string; source?: string }[];
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function NewsList({ items, headingLevel = 3 }: NewsListProps) {
  const Link = useLink();
  const H = \`h\${headingLevel}\` as 'h3';
  return <ul className="uc-news">{items.map((n) => (
    <li key={n.id}>{n.image && <img src={n.image} alt="" loading="lazy" />}<div><small><time dateTime={n.date}>{formatDate(n.date)}</time>{n.source && \`, \${n.source}\`}</small><H><Link href={n.href}>{n.title}</Link></H>{n.summary && <p>{n.summary}</p>}</div></li>
  ))}</ul>;
}

export interface CategoryCardProps {
  /** Nome da seção. */
  title: string;
  /** O que a pessoa encontra ali. */
  description: string;
  /** Destino. O cartão inteiro é clicável. */
  href: string;
  /** Ícone da seção. */
  icon?: ReactNode;
  /** Informação curta no rodapé, como "24 fretes". */
  meta?: string;
  /** Destaque em verde institucional. Um por grupo. */
  featured?: boolean;
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function CategoryCard({ title, description, href, icon, meta, featured, headingLevel = 3 }: CategoryCardProps) {
  const Link = useLink();
  const id = useId();
  const H = \`h\${headingLevel}\` as 'h3';
  return <article className={cx('uc-category', featured && 'uc-category--featured')} aria-labelledby={id}>{icon && <span aria-hidden>{icon}</span>}<H id={id}><Link href={href}>{title}</Link></H><p>{description}</p><footer>{meta && <small>{meta}</small>}<ArrowRight aria-hidden /></footer></article>;
}
`,`import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { formatNumber, normalizeText } from '../format';
import { cx, useDismiss, useLink } from '../util';
import { Button, Select, type ButtonProps } from './forms';
import { Modal } from './feedback';

export interface DropdownMenuProps {
  /** Conteúdo do botão que abre o menu. */
  trigger: ReactNode;
  /** Ações \`{ label, icon, onSelect, danger }\`. \`'separator'\` cria uma divisória. */
  items: readonly ({ label: string; icon?: ReactNode; onSelect: () => void; danger?: boolean; disabled?: boolean } | 'separator')[];
  /** Propriedades do botão, como \`variant\` e \`aria-label\`. */
  buttonProps?: ButtonProps;
}

export function DropdownMenu({ trigger, items, buttonProps }: DropdownMenuProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const btn = () => box.current?.querySelector<HTMLElement>('[aria-haspopup]');
  const close = (refocus = true) => { setOpen(false); if (refocus) btn()?.focus(); };
  useDismiss(box, open, () => close(!!box.current?.contains(document.activeElement)));
  const entries = () => [...(box.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)') ?? [])];
  const pop = useRef<HTMLDivElement>(null);
  // Abre para o lado que tem espaço na janela.
  useLayoutEffect(() => {
    const b = btn()?.getBoundingClientRect();
    const p = pop.current;
    if (!open || !b || !p) return;
    p.classList.toggle('is-end', b.left + p.offsetWidth > window.innerWidth - 8);
    p.classList.toggle('is-up', b.bottom + p.offsetHeight > window.innerHeight - 8 && b.top > p.offsetHeight);
    entries()[0]?.focus();
  }, [open]);
  return (
    <div ref={box} className="uc-menu" onKeyDown={(e) => {
      if (!open) { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } return; }
      const l = entries();
      const at = l.indexOf(document.activeElement as HTMLElement);
      const to = { ArrowDown: (at + 1) % l.length, ArrowUp: (at - 1 + l.length) % l.length, Home: 0, End: l.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); l[to]?.focus(); }
      if (e.key === 'Tab') setOpen(false);
    }}>
      <Button variant="outline" {...buttonProps} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>{trigger}</Button>
      {open && <div ref={pop} id={id} role="menu" className="uc-pop">
        {items.map((i, n) => i === 'separator' ? <hr key={n} /> : (
          <button key={n} type="button" role="menuitem" tabIndex={-1} disabled={i.disabled} className={cx('uc-option', i.danger && 'is-danger')} onClick={() => { close(); i.onSelect(); }}>{i.icon}{i.label}</button>
        ))}
      </div>}
    </div>
  );
}

export interface PaginationProps {
  /** Página atual, começando em 1. */
  page: number;
  /** Itens por página. */
  pageSize: number;
  /** Total de itens. */
  total: number;
  /** Recebe a nova página. */
  onPageChange: (page: number) => void;
  /** Opções de itens por página. */
  pageSizes?: readonly number[];
  /** Recebe o novo tamanho. Volte para a página 1. */
  onPageSizeChange?: (size: number) => void;
}

/** Páginas visíveis, com \`0\` no lugar das reticências. */
export function pageWindow(page: number, pages: number): number[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, pages - 4));
  const to = Math.min(pages - 1, Math.max(page + 1, 5));
  const mid = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return [1, ...(from > 2 ? [0] : []), ...mid, ...(to < pages - 1 ? [0] : []), pages];
}

export function Pagination({ page, pageSize, total, onPageChange, pageSizes, onPageSizeChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="uc-pagination">
      <p>{total ? \`\${formatNumber((page - 1) * pageSize + 1)} a \${formatNumber(Math.min(page * pageSize, total))} de \${formatNumber(total)}\` : 'Nenhum resultado'}</p>
      {pageSizes && onPageSizeChange && <Select label="Itens por página" hideLabel value={String(pageSize)} options={pageSizes.map((s) => ({ value: String(s), label: \`\${s} por página\` }))} onChange={(e) => onPageSizeChange(Number(e.target.value))} />}
      <nav aria-label="Paginação">
        <Button variant="outline" size="sm" iconOnly aria-label="Página anterior" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeft aria-hidden /></Button>
        {pageWindow(page, pages).map((p, i) => p ? <Button key={i} size="sm" variant={p === page ? 'primary' : 'ghost'} aria-label={\`Página \${p}\`} aria-current={p === page ? 'page' : undefined} onClick={() => onPageChange(p)}>{p}</Button> : <span key={i} aria-hidden>…</span>)}
        <Button variant="outline" size="sm" iconOnly aria-label="Próxima página" disabled={page >= pages} onClick={() => onPageChange(page + 1)}><ChevronRight aria-hidden /></Button>
      </nav>
    </div>
  );
}

export interface SortControlProps {
  /** Critérios \`{ value, label }\`. */
  options: readonly { value: string; label: string }[];
  /** Critério ativo. */
  value: string;
  /** Do menor para o maior. */
  ascending: boolean;
  /** Recebe o critério e a direção. */
  onChange: (value: string, ascending: boolean) => void;
}

export function SortControl({ options, value, ascending, onChange }: SortControlProps) {
  return (
    <div className="uc-sort"><Select label="Ordenar por" hideLabel options={options} value={value} onChange={(e) => onChange(e.target.value, ascending)} />
      <Button variant="outline" iconOnly aria-label={ascending ? 'Ordem crescente. Inverter' : 'Ordem decrescente. Inverter'} onClick={() => onChange(value, !ascending)}>{ascending ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />}</Button></div>
  );
}

export interface LinkListProps {
  /** Links \`{ label, href, description, icon }\`. */
  items: readonly { label: string; href: string; description?: string; icon?: ReactNode }[];
}

export function LinkList({ items }: LinkListProps) {
  const Link = useLink();
  return <ul className="uc-linklist">{items.map((i) => <li key={i.href}><Link href={i.href}>{i.icon}<span>{i.label}{i.description && <small>{i.description}</small>}</span><ChevronRight aria-hidden /></Link></li>)}</ul>;
}

export interface CommandSearchProps {
  /** Controla a abertura. */
  open: boolean;
  /** Fecha a busca. */
  onClose: () => void;
  /** Itens pesquisáveis \`{ id, label, group, keywords }\`. */
  items: readonly { id: string; label: string; group?: string; description?: string; keywords?: string }[];
  /** Recebe o \`id\` escolhido. */
  onSelect: (id: string) => void;
  /** Texto do campo. */
  placeholder?: string;
}

/** Abre a busca com Ctrl+K (ou Cmd+K). */
export function useCommandShortcut(onOpen: () => void) {
  const cb = useRef(onOpen);
  useEffect(() => { cb.current = onOpen; });
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cb.current(); } };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
}

function CommandList({ items, onSelect, onClose, placeholder }: Omit<CommandSearchProps, 'open'>) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const q = normalizeText(query);
  const found = items.filter((i) => normalizeText(\`\${i.label} \${i.group ?? ''} \${i.description ?? ''} \${i.keywords ?? ''}\`).includes(q))
    .sort((a, b) => Number(normalizeText(b.label).startsWith(q)) - Number(normalizeText(a.label).startsWith(q))).slice(0, 12);
  const pick = (i: number) => { const f = found[i]; if (f) { onClose(); onSelect(f.id); } };
  return (
    <>
      <div className="uc-control uc-search"><Search aria-hidden />
        <input data-autofocus role="combobox" aria-label={placeholder} placeholder={placeholder} aria-expanded aria-controls={id} aria-activedescendant={found[active] ? \`\${id}-\${active}\` : undefined} value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (step && found.length) { e.preventDefault(); setActive((active + step + found.length) % found.length); }
            if (e.key === 'Enter') { e.preventDefault(); pick(active); }
          }} /></div>
      <ul id={id} role="listbox" aria-label="Resultados">{found.map((f, i) => (
        <li key={f.id} id={\`\${id}-\${i}\`} role="option" aria-selected={i === active} className={cx('uc-option', i === active && 'is-active')} onPointerMove={() => setActive(i)} onClick={() => pick(i)}
          ref={i === active ? (el) => { el?.scrollIntoView?.({ block: 'nearest' }); } : undefined}><span>{f.label}{f.description && <small>{f.description}</small>}</span>{f.group && <em>{f.group}</em>}</li>
      ))}</ul>
      {!found.length && <p role="status">Nada encontrado para “{query}”</p>}
    </>
  );
}

export function CommandSearch({ open, onClose, items, onSelect, placeholder = 'Buscar' }: CommandSearchProps) {
  return <Modal open={open} onClose={onClose} title={placeholder}><div className="uc-command"><CommandList {...{ items, onSelect, onClose, placeholder }} /></div></Modal>;
}

export interface OnThisPageProps {
  /** Seções \`{ id, label }\`. O \`id\` é o do elemento na página. */
  items: readonly { id: string; label: string }[];
}

export function OnThisPage({ items }: OnThisPageProps) {
  const [active, setActive] = useState(items[0]?.id);
  const key = items.map((i) => i.id).join();
  useEffect(() => {
    const scroll = () => {
      const ids = key.split(',');
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0;
      setActive(end ? ids.at(-1) : ids.filter((i) => (document.getElementById(i)?.getBoundingClientRect().top ?? Infinity) < 140).at(-1) ?? ids[0]);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, [key]);
  return (
    <nav className="uc-toc" aria-label="Nesta página"><p>Nesta página</p><ul>{items.map((i) => (
      <li key={i.id}><button type="button" aria-current={active === i.id ? 'location' : undefined} onClick={() => document.getElementById(i.id)?.scrollIntoView({ block: 'start' })}>{i.label}</button></li>
    ))}</ul></nav>
  );
}
`,`import { ChevronDown, ChevronRight, GripVertical, MoveRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../util';
import { DropdownMenu } from './navigation';

export interface SortableListProps {
  /** Nome da lista para leitores de tela. */
  label: string;
  /** Itens \`{ id, label, content }\`, na ordem atual. \`label\` é o nome falado; \`content\` é o que aparece. */
  items: readonly { id: string; label: string; content?: ReactNode }[];
  /** Recebe os \`id\` na nova ordem. */
  onReorder: (ids: string[]) => void;
}

export function SortableList({ label, items, onReorder }: SortableListProps) {
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [said, setSaid] = useState('');
  const ids = items.map((i) => i.id);
  const move = (id: string, to: number) => {
    const from = ids.indexOf(id);
    const n = Math.max(0, Math.min(ids.length - 1, to));
    if (from === n) return;
    const next = ids.filter((i) => i !== id);
    next.splice(n, 0, id);
    onReorder(next);
    setSaid(\`\${items[from]?.label}, posição \${n + 1} de \${ids.length}\`);
  };
  // Escuta a janela, e não o botão: quando a lista se reorganiza, o navegador solta o botão no meio do gesto.
  const latest = useRef(move);
  useEffect(() => { latest.current = move; });
  useEffect(() => {
    if (!drag) return;
    const onMove = (e: PointerEvent) => {
      const rows = [...(list.current?.children ?? [])].map((c) => c.getBoundingClientRect());
      const over = rows.findIndex((r) => e.clientY < r.bottom);
      latest.current(drag, over < 0 ? rows.length - 1 : over);
    };
    const end = () => setDrag(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); };
  }, [drag]);
  return (
    <>
      <ol ref={list} className="uc-sortable" aria-label={label}>{items.map((i, n) => (
        <li key={i.id} className={drag === i.id ? 'is-dragging' : undefined}>
          <button type="button" aria-label={\`Mover \${i.label}. Use as setas para cima e para baixo\`}
            onKeyDown={(e) => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); move(i.id, n + d); } }}
            onPointerDown={() => setDrag(i.id)}><GripVertical aria-hidden /></button>
          <span className="uc-num">{n + 1}</span><div>{i.content ?? i.label}</div>
        </li>
      ))}</ol>
      <p className="uc-sr" role="status">{said}</p>
    </>
  );
}

export interface KanbanBoardProps {
  /** Nome do quadro para leitores de tela. */
  label: string;
  /** Colunas \`{ id, title, items }\`. Cada item tem \`{ id, label, content }\`. */
  columns: readonly { id: string; title: string; items: readonly { id: string; label: string; content?: ReactNode }[] }[];
  /** Recebe o item movido e a coluna de destino. */
  onMove: (itemId: string, columnId: string) => void;
}

export function KanbanBoard({ label, columns, onMove }: KanbanBoardProps) {
  const [over, setOver] = useState<string | null>(null);
  const [said, setSaid] = useState('');
  const move = (item: string, col: string) => {
    const from = columns.find((c) => c.items.some((i) => i.id === item));
    if (!from || from.id === col) return;
    onMove(item, col);
    setSaid(\`\${from.items.find((i) => i.id === item)?.label} foi para \${columns.find((c) => c.id === col)?.title}\`);
  };
  return (
    <div className="uc-kanban" role="group" aria-label={label}>{columns.map((c) => (
      <section key={c.id} aria-label={c.title} className={over === c.id ? 'is-over' : undefined} onDragOver={(e) => { e.preventDefault(); setOver(c.id); }} onDragLeave={() => setOver(null)}
        onDrop={(e) => { e.preventDefault(); setOver(null); move(e.dataTransfer.getData('text/plain'), c.id); }}>
        <p><b>{c.title}</b><span className="uc-tab-count">{c.items.length}</span></p>
        <ul>{c.items.map((i) => (
          <li key={i.id} draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', i.id); e.dataTransfer.effectAllowed = 'move'; }}><div>{i.content ?? i.label}</div>
            <DropdownMenu trigger={<MoveRight aria-hidden />} buttonProps={{ variant: 'ghost', size: 'xs', iconOnly: true, 'aria-label': \`Mover \${i.label}\` }} items={columns.filter((x) => x.id !== c.id).map((x) => ({ label: x.title, onSelect: () => move(i.id, x.id) }))} /></li>
        ))}</ul>
        {!c.items.length && <small>Nenhum item</small>}
      </section>
    ))}<p className="uc-sr" role="status">{said}</p></div>
  );
}

export interface TreeNode {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Informação curta à direita. */
  meta?: string;
  children?: readonly TreeNode[];
}

export interface TreeViewProps {
  /** Nome da árvore para leitores de tela. */
  label: string;
  /** Itens \`{ id, label, icon, meta, children }\`. */
  nodes: readonly TreeNode[];
  /** Ramos abertos no início. */
  defaultOpen?: string[];
  /** Item escolhido. */
  selected?: string;
  /** Recebe o \`id\` do item escolhido. */
  onSelect?: (id: string) => void;
}

export function TreeView({ label, nodes, defaultOpen = [], selected, onSelect }: TreeViewProps) {
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const [focus, setFocus] = useState(selected ?? nodes[0]?.id);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) { moved.current = false; root.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); } }, [focus]);
  const flat: { node: TreeNode; parent?: string }[] = [];
  const walk = (l: readonly TreeNode[], parent?: string) => l.forEach((node) => { flat.push({ node, parent }); if (node.children && open.includes(node.id)) walk(node.children, node.id); });
  walk(nodes);
  const go = (id?: string) => { if (id) { moved.current = true; setFocus(id); } };
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const render = (l: readonly TreeNode[], level: number): ReactNode => l.map((n) => {
    const kids = !!n.children?.length;
    const isOpen = open.includes(n.id);
    return (
      <li key={n.id} role="treeitem" aria-level={level} aria-expanded={kids ? isOpen : undefined} aria-selected={n.id === selected} tabIndex={n.id === focus ? 0 : -1}
        onClick={(e) => { e.stopPropagation(); setFocus(n.id); if (kids) toggle(n.id); onSelect?.(n.id); }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const at = flat.findIndex((f) => f.node.id === n.id);
          const act: Record<string, () => void> = {
            ArrowDown: () => go(flat[at + 1]?.node.id), ArrowUp: () => go(flat[at - 1]?.node.id), Home: () => go(flat[0]?.node.id), End: () => go(flat.at(-1)?.node.id),
            ArrowRight: () => (kids && !isOpen ? toggle(n.id) : kids ? go(n.children?.[0]?.id) : undefined), ArrowLeft: () => (kids && isOpen ? toggle(n.id) : go(flat[at]?.parent)),
            Enter: () => { if (kids) toggle(n.id); onSelect?.(n.id); },
          };
          act[' '] = act.Enter!;
          const run = act[e.key];
          if (run) { e.preventDefault(); run(); }
        }}>
        <div className={n.id === selected ? 'is-on' : undefined}>{kids ? (isOpen ? <ChevronDown aria-hidden /> : <ChevronRight aria-hidden />) : <i aria-hidden />}{n.icon}<span>{n.label}</span>{n.meta && <small>{n.meta}</small>}</div>
        {kids && isOpen && <ul role="group">{render(n.children!, level + 1)}</ul>}
      </li>
    );
  });
  return <ul ref={root} className="uc-tree" role="tree" aria-label={label}>{render(nodes, 1)}</ul>;
}

export interface OrgNode {
  id: string;
  /** Nome da pessoa ou do setor. */
  name: string;
  /** Cargo ou função. */
  role?: string;
  /** Quem responde a esta pessoa. */
  children?: readonly OrgNode[];
}

export interface OrgChartProps {
  /** Nome do organograma para leitores de tela. */
  label: string;
  /** Topo da estrutura \`{ id, name, role, children }\`. */
  root: OrgNode;
}

export function OrgChart({ label, root }: OrgChartProps) {
  const render = (n: OrgNode, top?: boolean): ReactNode => <li key={n.id}><div className={cx(top && 'is-top')}><b>{n.name}</b>{n.role && <small>{n.role}</small>}</div>{!!n.children?.length && <ul>{n.children.map((c) => render(c))}</ul>}</li>;
  return <div className="uc-org" role="region" aria-label={label} tabIndex={0}><ul>{render(root, true)}</ul></div>;
}
`,`import { MessageCircle, Phone, Printer, SlidersHorizontal } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { formatPhone, normalizeText, onlyDigits, plural } from '../format';
import { Avatar } from './data';
import { StateBox } from './feedback';
import { Button, RadioGroup, SearchInput } from './forms';
import { PageHeader } from './layout';

export interface SearchPageProps {
  /** Título da página (h1). */
  title: string;
  /** Contexto em uma frase. */
  subtitle?: string;
  /** Ações da página, como Publicar e Exportar. */
  actions?: ReactNode;
  /** Filtros sempre visíveis. */
  filters: ReactNode;
  /** Filtros extras, atrás de "Mais filtros". */
  moreFilters?: ReactNode;
  /** Aplica os filtros. */
  onFilter: () => void;
  /** Limpa os filtros. */
  onClear?: () => void;
  /** Total encontrado. */
  total?: number;
  /** Nome do que é listado, no singular: "frete". */
  itemName?: string;
  /** Resultados: tabela ou cartões, com a paginação. */
  children: ReactNode;
}

export function SearchPage({ title, subtitle, actions, filters, moreFilters, onFilter, onClear, total, itemName = 'resultado', children }: SearchPageProps) {
  const [more, setMore] = useState(false);
  return (
    <div className="uc-searchpage">
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      <form role="search" aria-label={\`Filtrar \${title.toLowerCase()}\`} onSubmit={(e) => { e.preventDefault(); onFilter(); }}>
        <div className="uc-grid">{filters}</div>
        {more && <div className="uc-grid">{moreFilters}</div>}
        <div className="uc-form-foot">{moreFilters && <Button variant="ghost" size="sm" iconLeft={<SlidersHorizontal aria-hidden />} aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Menos filtros' : 'Mais filtros'}</Button>}
          <span>{onClear && <Button variant="outline" size="sm" onClick={onClear}>Limpar</Button>}<Button type="submit" size="sm">Filtrar</Button></span></div>
      </form>
      {total !== undefined && <p role="status">{total ? \`\${plural(total, itemName)} \${total === 1 ? 'encontrado' : 'encontrados'}\` : 'Nada encontrado com esses filtros'}</p>}
      {children}
    </div>
  );
}

export type ReportFormat = 'pdf' | 'xlsx' | 'csv';

export interface ReportFormProps {
  /** Nome do relatório. */
  title: string;
  /** O que ele traz. */
  description?: string;
  /** Filtros do relatório. */
  children?: ReactNode;
  /** Formatos oferecidos. */
  formats?: readonly ReportFormat[];
  /** Gera o arquivo no formato escolhido. */
  onGenerate: (format: ReportFormat) => void;
  /** Mostra o giro enquanto gera. */
  loading?: boolean;
}

const FORMATS: Record<ReportFormat, { label: string; description: string }> = {
  pdf: { label: 'PDF', description: 'Para imprimir ou enviar' }, xlsx: { label: 'Excel', description: 'Para filtrar e somar' }, csv: { label: 'CSV', description: 'Para importar em outro sistema' },
};

export function ReportForm({ title, description, children, formats = ['pdf', 'xlsx', 'csv'], onGenerate, loading }: ReportFormProps) {
  const [format, setFormat] = useState<ReportFormat>(formats[0] ?? 'pdf');
  return (
    <form className="uc-report" aria-label={title} onSubmit={(e) => { e.preventDefault(); onGenerate(format); }}>
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {children && <div className="uc-grid">{children}</div>}
      {formats.length > 1 && <RadioGroup cards label="Formato" value={format} onChange={(v) => setFormat(v as ReportFormat)} options={formats.map((f) => ({ value: f, ...FORMATS[f] }))} />}
      <div className="uc-form-foot"><Button type="submit" loading={loading} iconLeft={<Printer aria-hidden />}>Gerar relatório</Button></div>
    </form>
  );
}

export interface ContactListProps {
  /** Contatos \`{ id, name, role, group, phone, whatsapp }\`. */
  contacts: readonly { id: string; name: string; role?: string; group: string; phone: string; whatsapp?: boolean }[];
  /** Nome da lista. */
  label: string;
}

export function ContactList({ contacts, label }: ContactListProps) {
  const [q, setQ] = useState('');
  const n = normalizeText(q);
  const found = contacts.filter((c) => normalizeText(\`\${c.name} \${c.role ?? ''} \${c.group}\`).includes(n) || (onlyDigits(q) !== '' && onlyDigits(c.phone).includes(onlyDigits(q))));
  return (
    <section className="uc-contacts" aria-label={label}>
      <SearchInput label="Buscar por nome, setor ou telefone" value={q} onChange={setQ} />
      {[...new Set(found.map((c) => c.group))].map((g) => <div key={g}><p>{g}</p><ul>{found.filter((c) => c.group === g).map((c) => {
        const d = onlyDigits(c.phone);
        return <li key={c.id}><Avatar tone="soft" name={c.name} detail={c.role} /><span><a href={\`tel:+55\${d}\`} aria-label={\`Ligar para \${c.name}, \${formatPhone(d)}\`}><Phone aria-hidden /><span className="uc-num">{formatPhone(d)}</span></a>
          {c.whatsapp && <a className="is-wpp" href={\`https://wa.me/55\${d}\`} target="_blank" rel="noreferrer" aria-label={\`Abrir WhatsApp de \${c.name}\`}><MessageCircle aria-hidden /></a>}</span></li>;
      })}</ul></div>)}
      {!found.length && <StateBox title="Ninguém encontrado">Confira a grafia ou busque pelo setor.</StateBox>}
    </section>
  );
}
`,`import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ConfirmDialog, Spinner } from './feedback';

export interface ConfirmOptions {
  /** Pergunta com o nome do item: "Encerrar o frete UBI-4829?". */
  title: string;
  /** Consequência da ação. */
  message?: ReactNode;
  /** Verbo da ação. */
  confirmLabel: string;
  /** Ação destrutiva: botão vermelho. */
  danger?: boolean;
}
const ConfirmContext = createContext<((o: ConfirmOptions) => Promise<boolean>) | null>(null);

/** Coloque uma vez na raiz do app. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [ask, setAsk] = useState<ConfirmOptions | null>(null);
  const answer = useRef<(v: boolean) => void>(undefined);
  const confirm = useCallback((o: ConfirmOptions) => new Promise<boolean>((resolve) => { answer.current?.(false); answer.current = resolve; setAsk(o); }), []);
  const close = (v: boolean) => { answer.current?.(v); answer.current = undefined; setAsk(null); };
  return <ConfirmContext.Provider value={confirm}>{children}<ConfirmDialog open={!!ask} title={ask?.title ?? ''} confirmLabel={ask?.confirmLabel ?? ''} danger={ask?.danger} onConfirm={() => close(true)} onClose={() => close(false)}>{ask?.message}</ConfirmDialog></ConfirmContext.Provider>;
}

/** \`const confirm = useConfirm(); if (await confirm({ title, confirmLabel })) …\` */
export function useConfirm() {
  const c = useContext(ConfirmContext);
  if (!c) throw new Error('useConfirm precisa estar dentro de <ConfirmProvider>.');
  return c;
}

export interface LoadingApi {
  /** Mostra a espera enquanto a promessa não termina e devolve o resultado dela. */
  track: <T>(work: Promise<T>, message?: string) => Promise<T>;
  /** Há algo em andamento. */
  busy: boolean;
}
const LoadingContext = createContext<LoadingApi | null>(null);

/** Espera global. Só aparece se a tarefa passar de 300 ms. */
export function LoadingProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<{ id: number; message: string }[]>([]);
  const [shown, setShown] = useState(false);
  const next = useRef(0);
  const busy = jobs.length > 0;
  useEffect(() => {
    if (!busy) { setShown(false); return; }
    const t = setTimeout(() => setShown(true), 300);
    return () => clearTimeout(t);
  }, [busy]);
  const track = useCallback(<T,>(work: Promise<T>, message = 'Carregando') => {
    const id = next.current++;
    setJobs((j) => [...j, { id, message }]);
    return work.finally(() => setJobs((j) => j.filter((x) => x.id !== id)));
  }, []);
  const api = useMemo(() => ({ track, busy }), [track, busy]);
  return <LoadingContext.Provider value={api}>{children}{shown && busy && <div className="uc-busy"><Spinner label={jobs.at(-1)?.message} /></div>}</LoadingContext.Provider>;
}

export function useLoading(): LoadingApi {
  const c = useContext(LoadingContext);
  if (!c) throw new Error('useLoading precisa estar dentro de <LoadingProvider>.');
  return c;
}

export interface SessionUser {
  id: string;
  name: string;
  /** Perfis: motorista, operador, admin. */
  roles: readonly string[];
  /** Empresa da pessoa. */
  company?: string;
}
export interface SessionApi {
  /** Quem está usando, ou \`null\`. */
  user: SessionUser | null;
  /** A pessoa tem ao menos um dos perfis. */
  can: (...roles: string[]) => boolean;
  /** Encerra a sessão. */
  signOut: () => void;
}
const SessionContext = createContext<SessionApi | null>(null);

/** Distribui quem está logado. O login em si é do produto, e o servidor confere tudo de novo. */
export function SessionProvider({ user, onSignOut, children }: { user: SessionUser | null; onSignOut: () => void; children: ReactNode }) {
  const api = useMemo(() => ({ user, can: (...roles: string[]) => !!user && roles.some((r) => user.roles.includes(r)), signOut: onSignOut }), [user, onSignOut]);
  return <SessionContext.Provider value={api}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionApi {
  const c = useContext(SessionContext);
  if (!c) throw new Error('useSession precisa estar dentro de <SessionProvider>.');
  return c;
}

/** Título da aba: "Fretes · UBI Cargas". Conta pendências quando passadas: "(8) Interessados · UBI Cargas". */
export function usePageTitle(title: string, count = 0) {
  useEffect(() => {
    const before = document.title;
    document.title = \`\${count > 0 ? \`(\${count}) \` : ''}\${title} · UBI Cargas\`;
    return () => { document.title = before; };
  }, [title, count]);
}

/** Falha de rede ou do servidor, com mensagem pronta para mostrar. */
export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly body?: unknown) { super(message); this.name = 'ApiError'; }
}
const HTTP: Record<number, string> = {
  0: 'Sem conexão. Confira a internet e tente de novo.', 400: 'Alguma informação não foi aceita. Revise e tente de novo.', 401: 'Sua sessão terminou. Entre de novo.', 403: 'Seu perfil não tem acesso a isto.',
  404: 'Não encontramos esse registro. Ele pode ter sido excluído.', 409: 'Este registro mudou enquanto você editava. Atualize a página.', 413: 'O arquivo é grande demais.', 422: 'Alguma informação não foi aceita. Revise e tente de novo.', 429: 'Muitas tentativas seguidas. Aguarde um minuto.',
};

export interface ApiOptions {
  /** Endereço base, como \`/api\`. */
  baseUrl: string;
  /** Cabeçalhos de toda chamada. Pode buscar o token na hora. */
  headers?: () => Record<string, string>;
  /** Chamado no 401, para levar ao login. */
  onUnauthorized?: () => void;
  /** Tempo máximo em ms. */
  timeout?: number;
  /** Substitui o \`fetch\`, em testes. */
  fetch?: typeof fetch;
}

/** Cliente HTTP com JSON, tempo limite e erros em português. */
export function createApi({ baseUrl, headers, onUnauthorized, timeout = 20000, fetch: f }: ApiOptions) {
  async function request<T>(method: string, path: string, body?: unknown, query?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const qs = new URLSearchParams(Object.entries(query ?? {}).flatMap(([k, v]) => (v === undefined || v === '' ? [] : [[k, String(v)]]))).toString();
    const form = typeof FormData !== 'undefined' && body instanceof FormData;
    let res: Response;
    try {
      res = await (f ?? fetch)(\`\${baseUrl}\${path}\${qs ? \`?\${qs}\` : ''}\`, {
        method, signal: AbortSignal.timeout(timeout), headers: { Accept: 'application/json', ...(body !== undefined && !form ? { 'Content-Type': 'application/json' } : {}), ...headers?.() },
        body: body === undefined ? undefined : form ? body : JSON.stringify(body),
      });
    } catch (e) {
      throw new ApiError((e as Error).name === 'TimeoutError' ? 'O servidor demorou para responder. Tente de novo.' : HTTP[0]!, 0);
    }
    const text = await res.text();
    let data: unknown = text;
    try { data = text ? JSON.parse(text) : undefined; } catch { /* resposta sem JSON */ }
    if (!res.ok) {
      if (res.status === 401) onUnauthorized?.();
      throw new ApiError(HTTP[res.status] ?? (res.status >= 500 ? 'O servidor falhou. Tente de novo em instantes.' : 'Não foi possível concluir.'), res.status, data);
    }
    return data as T;
  }
  return {
    get: <T,>(path: string, query?: Record<string, string | number | boolean | undefined>) => request<T>('GET', path, undefined, query),
    post: <T,>(path: string, body?: unknown) => request<T>('POST', path, body), put: <T,>(path: string, body?: unknown) => request<T>('PUT', path, body),
    patch: <T,>(path: string, body?: unknown) => request<T>('PATCH', path, body), delete: <T,>(path: string) => request<T>('DELETE', path),
  };
}
`,`import { Bookmark, Check, FileCheck2, FileClock, FileWarning, FileX2, Star, Truck } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { daysUntil, formatDate, formatDistance, formatMoney, formatNumber, formatPercent, formatWeight, plural } from '../format';
import { Badge, Avatar } from '../components/data';
import { cx, useControlled, useLink, type Tone } from '../util';
import { BODYWORKS, VEHICLES, type BodyworkName, type VehicleName } from './vectors';

export { BODYWORKS, VEHICLES, type BodyworkName, type VehicleName };

export type FreightStatus = 'rascunho' | 'ativa' | 'expira-hoje' | 'pausada' | 'acordo' | 'encerrada' | 'expirada';
/** Nome e cor oficiais de cada situação de frete. */
export const FREIGHT_STATUS: Record<FreightStatus, { label: string; tone: Tone }> = {
  rascunho: { label: 'Rascunho', tone: 'neutral' },
  ativa: { label: 'Ativa', tone: 'success' },
  'expira-hoje': { label: 'Expira hoje', tone: 'warning' },
  pausada: { label: 'Pausada', tone: 'warning' },
  acordo: { label: 'Acordo confirmado', tone: 'brand' },
  encerrada: { label: 'Encerrada', tone: 'neutral' },
  expirada: { label: 'Expirada', tone: 'danger' },
};

export interface FreightStatusBadgeProps {
  /** Situação do frete. */
  status: FreightStatus;
}
export function FreightStatusBadge({ status }: FreightStatusBadgeProps) {
  const s = FREIGHT_STATUS[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

export interface RouteLineProps {
  /** Cidade/UF de coleta. */
  origin: string;
  /** Cidade/UF de entrega. */
  destination: string;
  /** Informação à direita da origem, como a distância. */
  originDetail?: ReactNode;
  /** Informação à direita do destino, como o peso. */
  destinationDetail?: ReactNode;
  /** Linha única deitada, para resumos. */
  horizontal?: boolean;
}

export function RouteLine({ origin, destination, originDetail, destinationDetail, horizontal }: RouteLineProps) {
  return (
    <dl className={cx('uc-route', horizontal && 'uc-route--h')}>
      <div><dt className="uc-sr">Coleta</dt><dd>{origin}</dd>{originDetail && <dd>{originDetail}</dd>}</div>
      <div><dt className="uc-sr">Entrega</dt><dd>{destination}</dd>{destinationDetail && <dd>{destinationDetail}</dd>}</div>
    </dl>
  );
}

export interface PriceProps {
  /** Valor em reais. \`null\` mostra "A combinar". */
  value: number | null;
  /** Percentual de adiantamento, de 0 a 100. */
  advance?: number;
  /** \`lg\` no rodapé do detalhe. */
  size?: 'md' | 'lg';
}

export function Price({ value, advance, size = 'md' }: PriceProps) {
  return <span className={cx('uc-price', \`uc-price--\${size}\`)}><strong>{value === null ? 'A combinar' : formatMoney(value)}</strong>{advance ? <small>Adiant. {formatPercent(advance)}</small> : null}</span>;
}

export interface RatingProps {
  /** Nota de 0 a 5. */
  value: number;
  /** Total de avaliações. */
  count?: number;
}

export function Rating({ value, count }: RatingProps) {
  return <span className="uc-rating"><Star aria-hidden /><b><span className="uc-sr">Nota </span>{formatNumber(value, 1)}</b>{count !== undefined && <small>({plural(count, 'avaliação', 'avaliações')})</small>}</span>;
}

export interface SaveButtonProps {
  /** Frete salvo. */
  saved: boolean;
  /** Recebe o novo estado. */
  onChange: (saved: boolean) => void;
  /** O que está sendo salvo, para leitores de tela. */
  label: string;
}

export function SaveButton({ saved, onChange, label }: SaveButtonProps) {
  return <button type="button" className="uc-save" aria-pressed={saved} aria-label={\`Salvar \${label}\`} onClick={() => onChange(!saved)}><Bookmark aria-hidden /></button>;
}

export interface Freight {
  code: string;
  cargo: string;
  origin: string;
  destination: string;
  distanceKm: number;
  /** Peso anunciado, em kg. */
  weightKg: number;
  /** \`null\` = a combinar. */
  price: number | null;
  /** Adiantamento, de 0 a 100. */
  advance?: number;
  /** Exigências: veículo, carroceria, rastreador, lona. */
  specs?: readonly string[];
  status?: FreightStatus;
  pickupDate?: string;
  company?: { name: string; rating?: number };
}

export interface FreightCardProps {
  /** Dados do frete. */
  freight: Freight;
  /** \`driver\` abre pelo preço; \`company\` abre pelo código e situação. */
  view?: 'driver' | 'company';
  /** Página do detalhe. O cartão inteiro vira clicável. */
  href?: string;
  /** Tempo de publicação, como "há 14 min". */
  postedAt?: string;
  /** Frete salvo pelo motorista. */
  saved?: boolean;
  /** Liga o botão de salvar. */
  onSavedChange?: (saved: boolean) => void;
  /** Rodapé: interessados, responsável, menu. */
  footer?: ReactNode;
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function FreightCard({ freight: f, view = 'driver', href, postedAt, saved, onSavedChange, footer, headingLevel = 3 }: FreightCardProps) {
  const Link = useLink();
  const H = \`h\${headingLevel}\` as 'h3';
  const title = <H>{href ? <Link href={href}>{f.cargo}</Link> : f.cargo}</H>;
  const driver = view === 'driver';
  return (
    <article className={cx('uc-freight', \`uc-freight--\${view}\`)}>
      <header>
        {driver ? <Price value={f.price} advance={f.advance} /> : <div><p><b className="uc-freight-code">{f.code}</b>{f.status && <FreightStatusBadge status={f.status} />}</p>{title}</div>}
        {driver ? <div className="uc-freight-meta">{postedAt && <small>{postedAt}</small>}{onSavedChange && <SaveButton saved={!!saved} onChange={onSavedChange} label={\`\${f.cargo}, \${f.origin} a \${f.destination}\`} />}</div>
          : <div className="uc-freight-value"><Price value={f.price} /><small>{formatWeight(f.weightKg)}</small></div>}
      </header>
      <RouteLine origin={f.origin} destination={f.destination} originDetail={formatDistance(f.distanceKm)}
        destinationDetail={driver ? <b>{formatWeight(f.weightKg)}</b> : f.pickupDate && \`Coleta \${formatDate(f.pickupDate)}\`} />
      {driver && title}
      {!!f.specs?.length && <p className="uc-freight-specs"><Truck aria-hidden />{f.specs.join(' · ')}</p>}
      {(footer || (driver && f.company)) && <footer>{footer ?? (f.company && <><Avatar tone="soft" name={f.company.name} />{f.company.rating !== undefined && <Rating value={f.company.rating} />}</>)}</footer>}
    </article>
  );
}

export interface VehicleIconProps {
  /** Um dos 15 veículos ou das 18 carrocerias oficiais. */
  name: VehicleName | BodyworkName;
  /** Largura em px. */
  width?: number;
}

const DRAWINGS = new Map<string, { svg: string; box: string }>([
  ...VEHICLES.map((v) => [v.nome, { svg: v.svg, box: '0 0 96 42' }] as const),
  ...BODYWORKS.map((b) => [b.nome, { svg: b.svg, box: '0 0 88 40' }] as const),
]);

export function VehicleIcon({ name, width = 84 }: VehicleIconProps) {
  const d = DRAWINGS.get(name);
  // O SVG é constante do pacote (vectors.ts), nunca texto do usuário.
  return d ? <svg className="uc-vehicle" width={width} viewBox={d.box} fill="none" aria-hidden dangerouslySetInnerHTML={{ __html: d.svg }} /> : null;
}

export interface VehiclePickerProps {
  /** Lista de veículos ou de carrocerias. */
  kind?: 'vehicle' | 'bodywork';
  /** Nomes selecionados. */
  value?: string[];
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string[];
  /** Recebe os nomes selecionados. */
  onChange?: (names: string[]) => void;
}

export function VehiclePicker({ kind = 'vehicle', value, defaultValue = [], onChange }: VehiclePickerProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  const items: readonly { nome: string; grupo: string; eixos?: number; capKg?: number }[] = kind === 'vehicle' ? VEHICLES : BODYWORKS;
  const groups = [...new Set(items.map((i) => i.grupo))];
  return (
    <div className="uc-picker">{groups.map((g) => (
      <fieldset key={g}><legend className="uc-label">{g}</legend><div>
        {items.filter((i) => i.grupo === g).map((i) => (
          <label key={i.nome}>
            <input type="checkbox" name={id} checked={sel.includes(i.nome)} onChange={(e) => setSel(e.target.checked ? [...sel, i.nome] : sel.filter((s) => s !== i.nome))} />
            <span className="uc-picker-check" aria-hidden><Check /></span>
            <VehicleIcon name={i.nome as VehicleName} width={78} />
            <b>{i.nome.replace(' (até 650 kg)', '')}</b>
            {i.eixos && i.capKg && <small>{i.eixos} eixos · {formatWeight(i.capKg)}</small>}
          </label>
        ))}
      </div></fieldset>
    ))}</div>
  );
}

export type DocumentState = 'pendente' | 'em-analise' | 'aprovado' | 'recusado' | 'a-vencer' | 'vencido';
/** Situação do documento pela validade. Avisa 30 dias antes. */
export function documentStateFromExpiry(expires: string, now?: Date, warnDays = 30): DocumentState {
  const d = daysUntil(expires, now);
  return d < 0 ? 'vencido' : d <= warnDays ? 'a-vencer' : 'aprovado';
}

export interface DocumentCardProps {
  /** Nome do documento: CNH, CRLV-e, RNTRC. */
  name: string;
  /** Situação. */
  state: DocumentState;
  /** Validade (AAAA-MM-DD). */
  expires?: string;
  /** Motivo da recusa ou orientação. */
  reason?: ReactNode;
  /** Botão para enviar ou atualizar. */
  action?: ReactNode;
  /** Data de referência, para testes. O padrão é hoje. */
  now?: Date;
}

const DOC = {
  pendente: { label: 'Falta enviar', tone: 'neutral', Icon: FileClock },
  'em-analise': { label: 'Em análise', tone: 'info', Icon: FileClock },
  aprovado: { label: 'Aprovado', tone: 'success', Icon: FileCheck2 },
  recusado: { label: 'Recusado', tone: 'danger', Icon: FileX2 },
  'a-vencer': { label: 'A vencer', tone: 'warning', Icon: FileWarning },
  vencido: { label: 'Vencido', tone: 'danger', Icon: FileX2 },
} as const;

export function DocumentCard({ name, state, expires, reason, action, now }: DocumentCardProps) {
  const { label, tone, Icon } = DOC[state];
  const days = expires ? daysUntil(expires, now) : null;
  const validity = days === null || !expires ? null
    : days < 0 ? \`Venceu em \${formatDate(expires)}\` : days === 0 ? 'Vence hoje' : state === 'a-vencer' ? \`Vence em \${plural(days, 'dia')} (\${formatDate(expires)})\` : \`Válido até \${formatDate(expires)}\`;
  return (
    <div className={cx('uc-doc', \`uc-tone--\${tone}\`)}><Icon aria-hidden /><div><p><b>{name}</b><Badge tone={tone}>{label}</Badge></p>{validity && <small>{validity}</small>}{reason && <small>{reason}</small>}</div>{action}</div>
  );
}

export interface ReputationProps {
  /** Nota média, de 0 a 5. */
  score: number;
  /** Total de avaliações. */
  count: number;
  /** Cadastro verificado. */
  verified?: boolean;
}

export function Reputation({ score, count, verified }: ReputationProps) {
  return (
    <div className="uc-reputation"><div><strong>{formatNumber(score, 1)}</strong>
      <span className="uc-stars" role="img" aria-label={\`Nota \${formatNumber(score, 1)} de 5\`}><i style={{ width: \`\${(score / 5) * 100}%\` }} /></span>
      <small>{plural(count, 'avaliação', 'avaliações')}</small></div>{verified && <span className="uc-verified"><Check aria-hidden />Verificado</span>}</div>
  );
}

export interface PriceBarProps {
  /** Valor em reais. \`null\` mostra "A combinar". */
  price: number | null;
  /** Percentual de adiantamento. */
  advance?: number;
  /** Botão principal, em tamanho \`lg\`. */
  action: ReactNode;
}

export function PriceBar({ price, advance, action }: PriceBarProps) {
  return <div className="uc-pricebar"><div><span>Valor do frete</span><Price value={price} advance={advance} size="lg" /></div>{action}</div>;
}
`,`import { createContext, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ComponentType, type ReactNode, type RefObject } from 'react';

export type Tone = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'whatsapp' | 'ai';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type LinkLike = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> | 'a';
const LinkContext = createContext<LinkLike>('a');

/** Liga os links da biblioteca ao roteador do app: <UbiProvider link={Link}> no Next.js. */
export function UbiProvider({ link = 'a', children }: { link?: LinkLike; children: ReactNode }) {
  return <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
}
export const useLink = () => useContext(LinkContext);

/** Chama o callback em clique fora do elemento ou na tecla Esc. */
export function useDismiss(ref: RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  const cb = useRef(onDismiss);
  useEffect(() => { cb.current = onDismiss; });
  useEffect(() => {
    if (!active) return;
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) cb.current(); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cb.current(); } };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true); };
  }, [active, ref]);
}

/** Estado que pode ser controlado por prop ou interno. */
export function useControlled<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState(initial);
  const set = (v: T) => { if (value === undefined) setInner(v); onChange?.(v); };
  return [value === undefined ? inner : value, set] as const;
}

export interface RoleGateProps {
  /** Perfil ou perfis da pessoa. */
  role: string | readonly string[];
  /** Perfis que podem ver. */
  allow: readonly string[];
  /** O que mostrar para os demais. */
  fallback?: ReactNode;
  children: ReactNode;
}

/** Mostra o conteúdo só para os perfis permitidos. Não substitui a checagem no servidor. */
export function RoleGate({ role, allow, fallback = null, children }: RoleGateProps) {
  const roles = typeof role === 'string' ? [role] : role;
  return <>{roles.some((r) => allow.includes(r)) ? children : fallback}</>;
}
`]).map(e=>e.replace(/\r/g,``)),i1=new Map(Object.values([wd,af,ff,np,gp,sm,Cm,_h,ng,vg,i_]).flatMap(e=>Object.entries(e).map(([e,t])=>[t,e])));function a1(e){let t=i1.get(e);if(!t)return``;for(let e of n1){let n=e.replace(/\r/g,``),r=n.indexOf(`export function ${t}(`);if(r<0)continue;let i=n.slice(r,n.indexOf(`
}
`,r)+2);for(let e of n.matchAll(/^(?:const ([A-Z]+)\b[\s\S]*?^(?:\];|\};)|function (\w+)\([\s\S]*?^\})$/gm))RegExp(`\\b${e[1]??e[2]}\\b`).test(i)&&(i=`${e[0]}

${i}`);let a=e=>RegExp(`\\b${e}\\b`).test(i),o=(/import \{ (.+) \} from 'lucide-react'/.exec(n)?.[1]??``).split(`, `).filter(e=>e&&a(e)),s=[...(/import \{ (.+) \} from '@ubi/.exec(n)?.[1]??``).matchAll(/type (\w+)/g)].map(e=>e[1]??``).filter(a).map(e=>`type ${e}`),c=[...Object.keys(Sd).filter(a).sort(),...s];return[/\buse(State|Effect)\b/.test(i)&&`import { ${[`useEffect`,`useState`].filter(a).join(`, `)} } from 'react';`,o.length&&`import { ${o.join(`, `)} } from 'lucide-react';`,`import { ${c.join(`, `)} } from '@ubi-cargas/components';`,``,i].filter(e=>e!==!1&&e!==0).join(`
`)}return``}function o1(e){for(let t of r1){let n=RegExp(`export interface ${e}\\b[^{]*(?:\\{ children[^}]*\\}[^{]*)?\\{\\n([\\s\\S]*?)\\n\\}`).exec(t)?.[1];if(!n)continue;let r=RegExp(`function ${e.replace(/Props$/,``)}(?:<\\w+>)?\\(\\{([^)]*?)\\}: ${e}`).exec(t)?.[1]??``,i=[],a=``;for(let e of n.split(`
`)){let t=/^\s*\/\*\* (.+) \*\/$/.exec(e);if(t){a=t[1]??``;continue}let n=/^ {2}'?([\w-]+)'?(\?)?: (.+);$/.exec(e);if(!n?.[1])continue;let o=RegExp(`\\b${n[1]} = ('[^']*'|[\\w.\\[\\]]+(?: - 1)?)`).exec(r)?.[1];i.push({name:n[1],type:n[3]??``,required:!n[2],description:a,default:o}),a=``}return i}return[]}function s1(e){let t=r1.join(`
`),n=/^[A-Z]\w+$/.test(e)?RegExp(`export type ${e} = ([^;]+);`).exec(t)?.[1]:void 0,r=/^keyof typeof (\w+)$/.exec(n??``)?.[1];if(r)return Object.keys(Sd[r]);let i=n??e;return/^'[^']*'( \| '[^']*')*$/.test(i)?[...i.matchAll(/'([^']*)'/g)].map(e=>e[1]??``):/^\d+( \| \d+)+$/.test(i)?i.split(` | `):[]}var c1=e=>e.replace(/`/g,``),l1=e=>typeof e==`string`||typeof e==`number`;function u1({e,play:t}){let[n,r]=h.useState(t.props),[i,a]=h.useState(0),o=[...o1(e.api[0]??``),{name:`children`,type:`ReactNode`,required:!1,description:`Conteúdo.`},{name:`disabled`,type:`boolean`,required:!1,description:`Bloqueia o uso.`},{name:`placeholder`,type:`string`,required:!1,description:`Exemplo dentro do campo vazio.`}].filter((e,n,r)=>r.findIndex(t=>t.name===e.name)===n&&e.name in t.props&&(t.only??Object.keys(t.props)).includes(e.name)),s=(e,t)=>r({...n,[e]:t}),c=Object.fromEntries(Object.entries(n).filter(([,e])=>e!==``&&e!==!1&&e!=null)),{children:l,...u}=c,d=Object.entries(u).map(([e,t])=>t===!0?e:typeof t==`string`?`${e}="${t}"`:`${e}={${JSON.stringify(t)}}`),f=[e.name,...d].join(d.join(` `).length>70?`
  `:` `),p=`import { ${e.name} } from '@ubi-cargas/components';

<${f}${l===void 0?` />`:`>${d.join(` `).length>70?`
  `:``}${String(l)}${d.join(` `).length>70?`
`:``}</${e.name}>`}`;return E.jsxs(`div`,{className:`play`,children:[E.jsxs(`div`,{children:[E.jsx(`div`,{className:`stage play-stage`,children:h.createElement(t.component,{key:i,...c,...e.name===`SystemBrand`?{logo:E.jsx(`img`,{src:`./marca/SVG/principal.svg`,alt:`UBI Cargas`,height:44})}:{}})}),E.jsx(b_,{code:p})]}),E.jsx(A,{headingLevel:2,title:`Parâmetros`,action:E.jsx(O,{variant:`ghost`,size:`sm`,iconLeft:E.jsx(mr,{"aria-hidden":!0}),onClick:()=>{r(t.props),a(i+1)},children:`Voltar ao início`}),children:E.jsx(`div`,{className:`uc-stack`,children:o.map(e=>{let t=n[e.name],r=s1(e.type);return r.length?E.jsx(wo,{label:e.name,hint:c1(e.description),value:String(t??``),options:r.map(e=>({value:e,label:e})),onChange:n=>s(e.name,typeof t==`number`?Number(n.target.value):n.target.value)},e.name):e.type===`boolean`?E.jsx(Eo,{label:e.name,description:c1(e.description),checked:!!t,onChange:t=>s(e.name,t.target.checked)},e.name):/number/.test(e.type)?E.jsx(k,{type:`number`,label:e.name,hint:c1(e.description),value:l1(t)?String(t):``,onChange:t=>s(e.name,t.target.value===``?void 0:Number(t.target.value))},e.name):typeof t==`string`?E.jsx(k,{label:e.name,hint:c1(e.description),value:t,onChange:t=>s(e.name,t.target.value)},e.name):null})})})]})}function d1(e){let t=e.api.map(e=>`${e}:
${o1(e).map(e=>`- ${e.name}${e.required?` (obrigatória)`:``}: ${e.type}${e.default?`, padrão ${e.default}`:``}. ${e.description}`).join(`
`)}`).join(`

`),n=e.examples[0]?a1(e.examples[0][1]):``;return`Use ${e.name}, da biblioteca @ubi-cargas/components, para o que descrevo no fim.

O que é: ${e.summary}
Use para: ${e.use.join(` `)}
Evite: ${e.avoid.join(` `)}

${t?`${t}

`:``}Exemplo que funciona:
\`\`\`tsx
${n}
\`\`\`

Regras: não crie um componente próprio para isso. Cores, raios e sombras só por token. Valor, peso, data e documento passam por @ubi-cargas/components/format. Preveja carregando, vazio e erro. Textos em português, com "você", começando pelo verbo.

O que preciso: `}function f1({e}){return E.jsxs(`div`,{className:`uc-stack prompt`,children:[E.jsx(ss,{tone:`ai`,title:`Cole no seu assistente`,children:`O texto leva a API real deste componente, para a IA não inventar propriedades. Escreva o pedido no fim.`}),E.jsx(b_,{code:d1(e)})]})}var p1=e=>`#/componente/${e.slug}`;function m1(){let[e,t]=h.useState([`Todos`]),[n,r]=h.useState(``),i=__.filter(t=>(e[0]===`Todos`||t.category===e[0])&&eo(`${t.name} ${t.summary} ${t.category}`).includes(eo(n))),a=g_.filter(e=>i.some(t=>t.category===e));return E.jsxs(E.Fragment,{children:[E.jsx(`section`,{className:`hero`,children:E.jsxs(`div`,{children:[E.jsxs(`div`,{children:[E.jsx(`h1`,{children:`O padrão de interface do UBI Cargas`}),E.jsxs(`p`,{children:[__.length,` componentes e serviços, `,v_.length,` modelos de tela, tokens e regras para o painel, o admin e o app usarem a mesma linguagem.`]}),E.jsxs(`div`,{className:`uc-row`,children:[E.jsx(O,{variant:`accent`,size:`lg`,href:`#/fundamentos/comecar`,children:`Começar a usar`}),E.jsx(`a`,{href:`#/fundamentos/regras`,children:`Ler as regras`})]})]}),E.jsx(`div`,{className:`hero-demo`,inert:!0,children:E.jsx(pd,{postedAt:`há 14 min`,saved:!0,onSavedChange:()=>void 0,headingLevel:2,freight:{code:`UBI-4829`,cargo:`Soja a granel`,origin:`Dourados, MS`,destination:`Paranaguá, PR`,distanceKm:1014,weightKg:37e3,price:15800,advance:70,specs:[`Bitrem`,`Graneleiro`,`Lona`],company:{name:`AgroSul Logística`,rating:4.8}}})})]})}),E.jsxs(`main`,{id:`conteudo`,className:`wrap`,children:[E.jsxs(`div`,{className:`filters`,children:[E.jsx(ns,{label:`Filtrar componentes`,value:n,onChange:r}),E.jsx(rs,{single:!0,label:`Categoria`,value:e,onChange:t,options:[`Todos`,...g_].map(e=>({value:e,label:e}))})]}),E.jsx(`h2`,{className:`count`,role:`status`,children:Ta(i.length,`item`,`itens`)}),i.length?a.map(e=>E.jsxs(`section`,{children:[a.length>1&&E.jsx(`h2`,{children:e}),E.jsx(`ul`,{className:`gallery`,children:i.filter(t=>t.category===e).map(e=>{let t=e.examples[0]?.[1];return E.jsxs(`li`,{children:[E.jsx(`div`,{className:`thumb`,inert:!0,children:E.jsx(`div`,{children:t&&E.jsx(t,{})})}),E.jsxs(`div`,{children:[E.jsx(`h3`,{children:E.jsx(`a`,{href:p1(e),children:e.name})}),E.jsx(`p`,{children:e.summary})]})]},e.slug)})})]},e)):E.jsx(_s,{title:`Nenhum componente encontrado`,action:E.jsx(O,{variant:`outline`,onClick:()=>{r(``),t([`Todos`])},children:`Limpar filtros`})}),E.jsx(`h2`,{children:`Modelos de tela`}),E.jsx(`ul`,{className:`gallery`,children:v_.map(e=>E.jsxs(`li`,{children:[E.jsx(`div`,{className:`thumb thumb--page`,inert:!0,children:E.jsx(`div`,{children:E.jsx(e.component,{})})}),E.jsxs(`div`,{children:[E.jsx(`h3`,{children:E.jsx(`a`,{href:`#/modelos/${e.slug}`,children:e.name})}),E.jsx(`p`,{children:e.summary})]})]},e.slug))}),E.jsx(`h2`,{children:`Protótipos do produto`}),E.jsx(oc,{items:[[`web`,`Portal web`],[`mobile`,`App do motorista`],[`company-mobile`,`App empresarial`],[`admin`,`Admin`]].map(([e,t])=>({label:t,href:`index.html?env=${e}`}))})]})]})}function h1({title:e,id:t,component:n,bare:r}){return E.jsxs(`section`,{id:t,className:`example`,children:[E.jsx(`h2`,{children:e}),E.jsx(`div`,{className:r?`stage stage--bare`:`stage`,children:E.jsx(n,{})}),E.jsxs(`details`,{children:[E.jsx(`summary`,{children:`Ver código`}),E.jsx(b_,{code:a1(n)})]})]})}function g1({e}){return E.jsx(`div`,{className:`uc-stack`,children:e.api.map(e=>E.jsx(A,{flush:!0,title:e.replace(/Props$/,``),children:E.jsx(fc,{caption:`Propriedades de ${e}`,rows:o1(e),rowKey:e=>e.name,columns:[{key:`name`,header:`Propriedade`,render:e=>E.jsxs(E.Fragment,{children:[E.jsx(`code`,{children:e.name}),e.required&&E.jsx(`small`,{children:` obrigatória`})]})},{key:`type`,header:`Tipo`,render:e=>E.jsx(`code`,{className:`type`,children:e.type})},{key:`default`,header:`Padrão`,render:e=>e.default?E.jsx(`code`,{children:e.default}):``},{key:`description`,header:`Descrição`,render:e=>E.jsx(`span`,{children:e.description.split("`").map((e,t)=>t%2?E.jsx(`code`,{children:e},t):e)})}]})},e))})}function _1({e}){let[t,n]=h.useState(`exemplos`),r=e.examples.map(([e],t)=>({id:`ex-${t}`,label:e}));return E.jsxs(`div`,{className:`with-toc`,children:[E.jsxs(`article`,{children:[E.jsx(j,{breadcrumb:E.jsx(tc,{items:[{label:`Componentes`,href:`#/`},{label:e.category},{label:e.name}]}),title:e.name,subtitle:e.summary}),E.jsx(Ts,{label:`Documentação`,value:t,onChange:n,tabs:[{id:`exemplos`,label:`Exemplos`,content:e.examples.map(([e,t],n)=>E.jsx(h1,{id:`ex-${n}`,title:e,component:t},e))},...e.play?[{id:`testar`,label:`Testar`,content:E.jsx(u1,{e,play:e.play})}]:[],...e.api.length?[{id:`api`,label:`API`,content:E.jsx(g1,{e})}]:[],{id:`uso`,label:`Quando usar`,content:E.jsxs(`div`,{className:`uc-grid`,children:[E.jsx(A,{title:`Use`,children:E.jsx(`ul`,{className:`bullets`,children:e.use.map(e=>E.jsx(`li`,{children:e},e))})}),E.jsx(A,{title:`Evite`,children:E.jsx(`ul`,{className:`bullets`,children:e.avoid.map(e=>E.jsx(`li`,{children:e},e))})})]})},{id:`ia`,label:`Prompt para IA`,content:E.jsx(f1,{e})}]})]}),t===`exemplos`&&r.length>1&&E.jsx(`aside`,{children:E.jsx(uc,{items:r})})]})}function V(){let[e,t]=h.useState(location.hash);return h.useEffect(()=>{let e=()=>t(location.hash);return addEventListener(`hashchange`,e),()=>removeEventListener(`hashchange`,e)},[]),e}ta.createRoot(document.getElementById(`app`)).render(E.jsx(function(){let[,e=``,t=``]=V().split(`/`),[n,r]=h.useState(!1),[i,a]=h.useState(document.documentElement.dataset.mode??`light`);sc(()=>r(!0));let o=e===`componente`?__.find(e=>e.slug===t):void 0,s=e===`modelos`?v_.find(e=>e.slug===t):void 0,c=e===`fundamentos`?y_.find(e=>e.slug===t):void 0,l=(o??s??c)?.name,u=!e||!!l;h.useEffect(()=>{document.title=l?`${l} · UBI Cargas Components`:`UBI Cargas Components`,u&&scrollTo(0,0)},[l,u]),h.useEffect(()=>{document.documentElement.dataset.mode=i;try{localStorage.setItem(`ubi-mode`,i)}catch{}},[i]);let d=[...__.map(e=>({id:p1(e),label:e.name,description:e.summary,group:e.category})),...y_.map(e=>({id:`#/fundamentos/${e.slug}`,label:e.name,group:`Fundamentos`})),...v_.map(e=>({id:`#/modelos/${e.slug}`,label:e.name,group:`Modelo`}))],f=[{label:`Fundamentos`,open:!!c,items:y_.map(e=>({label:e.name,href:`#/fundamentos/${e.slug}`,active:e===c}))},{label:`Modelos`,open:!!s,items:v_.map(e=>({label:e.name,href:`#/modelos/${e.slug}`,active:e===s}))},...g_.map(e=>({label:e,open:o?.category===e,items:__.filter(t=>t.category===e).map(e=>({label:e.name,href:p1(e),active:e===o}))}))];return E.jsxs(us,{children:[E.jsx(`a`,{className:`skip`,href:`#conteudo`,onClick:e=>{e.preventDefault();let t=document.getElementById(`conteudo`);t?.setAttribute(`tabindex`,`-1`),t?.focus()},children:`Ir para o conteúdo`}),E.jsx(`div`,{className:`top`,children:E.jsx(xs,{tone:`institutional`,logo:E.jsxs(`a`,{className:`brand`,href:`#/`,children:[E.jsx(bs,{src:`./marca/SVG/negativa.svg`,srcOnDark:`./marca/SVG/branca.svg`}),E.jsx(`b`,{children:`Components`}),E.jsx(`small`,{children:Cd.version})]}),items:[{label:`Componentes`,href:`#/`,active:!e||!!o},{label:`Fundamentos`,href:`#/fundamentos/comecar`,active:!!c},{label:`Modelos`,href:`#/modelos/lista-de-fretes`,active:!!s}],end:E.jsxs(E.Fragment,{children:[E.jsx(O,{variant:`ghost`,iconOnly:!0,"aria-label":`Buscar (Ctrl+K)`,onClick:()=>r(!0),children:E.jsx(vr,{"aria-hidden":!0})}),E.jsx(O,{variant:`ghost`,iconOnly:!0,"aria-label":i===`dark`?`Usar tema claro`:`Usar tema escuro`,onClick:()=>a(i===`dark`?`light`:`dark`),children:i===`dark`?E.jsx(T,{"aria-hidden":!0}):E.jsx(yn,{"aria-hidden":!0})})]})})}),e?E.jsxs(`div`,{className:`shell`,children:[E.jsx(`div`,{className:`side`,children:E.jsx(Ss,{collapsible:!0,label:`Documentação`,groups:f})}),E.jsx(`main`,{id:`conteudo`,children:o?E.jsx(_1,{e:o},o.slug):s?E.jsxs(`article`,{children:[E.jsx(j,{breadcrumb:E.jsx(tc,{items:[{label:`Componentes`,href:`#/`},{label:`Modelos`},{label:s.name}]}),title:s.name,subtitle:s.summary}),E.jsx(h1,{id:`modelo`,title:`Tela`,component:s.component,bare:!0})]},s.slug):c?E.jsx(t1,{slug:c.slug,title:c.name}):E.jsx(_s,{kind:`not-found`,title:`Página de exemplo`,action:E.jsxs(E.Fragment,{children:[E.jsx(O,{onClick:()=>history.back(),children:`Voltar`}),E.jsx(O,{variant:`outline`,href:`#/`,children:`Ver componentes`})]}),children:`Este link só existe dentro do exemplo.`})})]}):E.jsx(m1,{}),E.jsx(lc,{open:n,onClose:()=>r(!1),items:d,onSelect:e=>{location.hash=e},placeholder:`Buscar componente ou regra`})]})},{}));