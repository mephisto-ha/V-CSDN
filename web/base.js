window.__go=function(){(()=>{var yi=Object.create,D1=Object.defineProperty,xi=Object.getOwnPropertyDescriptor,vi=Object.getOwnPropertyNames,wi=Object.getPrototypeOf,Ei=Object.prototype.hasOwnProperty,bi=(e,t,a)=>t in e?D1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a,_=(e,t,a)=>()=>{if(a)throw a[0];try{return e&&(t=e(e=0)),t}catch(r){throw a=[r],r}},D0=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Ya=(e,t)=>{for(var a in t)D1(e,a,{get:t[a],enumerable:!0})},ki=(e,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of vi(t))!Ei.call(e,i)&&i!==a&&D1(e,i,{get:()=>t[i],enumerable:!(r=xi(t,i))||r.enumerable});return e},J=(e,t,a)=>(a=e!=null?yi(wi(e)):{},ki(t||!e||!e.__esModule?D1(a,"default",{value:e,enumerable:!0}):a,e)),de=(e,t,a)=>bi(e,typeof t!="symbol"?t+"":t,a),ee=D0((e,t)=>{E(),t.exports=window.React}),l,E=_(()=>{l=J(ee())}),$i=D0((e,t)=>{E(),t.exports=window.ReactDOM}),Ci=D0((e,t)=>{E(),t.exports=window.__D.content}),Za={};Ya(Za,{default:()=>Ja});var Ja,Ni=_(()=>{E(),Ja=null}),zi=D0((e,t)=>{E(),t.exports=window.__D.labs}),Si=D0((e,t)=>{E(),t.exports=window.__D.exam}),Di=_(()=>{E()}),M0,M1,A1,$l,Cl,Qa,me,er,Nl,tr=_(()=>{E(),M0=globalThis,M1=M0.ShadowRoot&&(M0.ShadyCSS===void 0||M0.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,A1=Symbol(),$l=new WeakMap,Cl=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==A1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(M1&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=$l.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&$l.set(t,e))}return e}toString(){return this.cssText}},Qa=e=>new Cl(typeof e=="string"?e:e+"",void 0,A1),me=(e,...t)=>{let a=e.length===1?e[0]:t.reduce((r,i,n)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new Cl(a,e,A1)},er=(e,t)=>{if(M1)e.adoptedStyleSheets=t.map(a=>a instanceof CSSStyleSheet?a:a.styleSheet);else for(let a of t){let r=document.createElement("style"),i=M0.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=a.cssText,e.appendChild(r)}},Nl=M1?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let a="";for(let r of t.cssRules)a+=r.cssText;return Qa(a)})(e):e}),lr,ar,rr,nr,ir,sr,_t,zl,cr,or,e0,A0,P1,Sl,jt,O1=_(()=>{E(),tr(),tr(),{is:lr,defineProperty:ar,getOwnPropertyDescriptor:rr,getOwnPropertyNames:nr,getOwnPropertySymbols:ir,getPrototypeOf:sr}=Object,_t=globalThis,zl=_t.trustedTypes,cr=zl?zl.emptyScript:"",or=_t.reactiveElementPolyfillSupport,e0=(e,t)=>e,A0={toAttribute(e,t){switch(t){case Boolean:e=e?cr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=e!==null;break;case Number:a=e===null?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch{a=null}}return a}},P1=(e,t)=>!lr(e,t),Sl={attribute:!0,type:String,converter:A0,reflect:!1,useDefault:!1,hasChanged:P1},Symbol.metadata??(Symbol.metadata=Symbol("metadata")),_t.litPropertyMetadata??(_t.litPropertyMetadata=new WeakMap),jt=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Sl){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),r=this.getPropertyDescriptor(e,a,t);r!==void 0&&ar(this.prototype,e,r)}}static getPropertyDescriptor(e,t,a){let{get:r,set:i}=rr(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:r,set(n){let s=r?.call(this);i?.call(this,n),this.requestUpdate(e,s,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Sl}static _$Ei(){if(this.hasOwnProperty(e0("elementProperties")))return;let e=sr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(e0("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(e0("properties"))){let t=this.properties,a=[...nr(t),...ir(t)];for(let r of a)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,r]of t)this.elementProperties.set(a,r)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let r=this._$Eu(t,a);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let r of a)t.unshift(Nl(r))}else e!==void 0&&t.push(Nl(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return er(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,a);if(r!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:A0).toAttribute(t,a.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let a=this.constructor,r=a._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=a.getPropertyOptions(r),n=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:A0;this._$Em=r;let s=n.fromAttribute(t,i.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,a,r=!1,i){if(e!==void 0){let n=this.constructor;if(r===!1&&(i=this[e]),a??(a=n.getPropertyOptions(e)),!((a.hasChanged??P1)(i,t)||a.useDefault&&a.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:r,wrapped:i},n){a&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??t??this[e]),i!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[r,i]of a){let{wrapped:n}=i,s=this[r];n!==!0||this._$AL.has(r)||s===void 0||this.C(r,void 0,i,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}},jt.elementStyles=[],jt.shadowRootOptions={mode:"open"},jt[e0("elementProperties")]=new Map,jt[e0("finalized")]=new Map,or?.({ReactiveElement:jt}),(_t.reactiveElementVersions??(_t.reactiveElementVersions=[])).push("2.1.2")});function hr(e,t){if(!R1(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ml!==void 0?Ml.createHTML(t):t}function t0(e,t,a=e,r){if(t===it)return t;let i=r!==void 0?a._$Co?.[r]:a._$Cl,n=a0(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(e),i._$AT(e,a,r)),r!==void 0?(a._$Co??(a._$Co=[]))[r]=i:a._$Cl=i),i!==void 0&&(t=t0(e,i._$AS(e,t.values),i,r)),t}var P0,Dl,O0,Ml,Al,nt,Pl,dr,ft,l0,a0,R1,mr,_1,r0,Ol,Rl,gt,_l,jl,Fl,j1,T,H,Mi,it,$e,Il,yt,pr,F1,ur,I1,R0,fr,gr,yr,xr,vr,wr,_0=_(()=>{E(),P0=globalThis,Dl=e=>e,O0=P0.trustedTypes,Ml=O0?O0.createPolicy("lit-html",{createHTML:e=>e}):void 0,Al="$lit$",nt=`lit$${Math.random().toFixed(9).slice(2)}$`,Pl="?"+nt,dr=`<${Pl}>`,ft=document,l0=()=>ft.createComment(""),a0=e=>e===null||typeof e!="object"&&typeof e!="function",R1=Array.isArray,mr=e=>R1(e)||typeof e?.[Symbol.iterator]=="function",_1=`[ 	
\f\r]`,r0=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ol=/-->/g,Rl=/>/g,gt=RegExp(`>|${_1}(?:([^\\s"'>=/]+)(${_1}*=${_1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_l=/'/g,jl=/"/g,Fl=/^(?:script|style|textarea|title)$/i,j1=e=>(t,...a)=>({_$litType$:e,strings:t,values:a}),T=j1(1),H=j1(2),Mi=j1(3),it=Symbol.for("lit-noChange"),$e=Symbol.for("lit-nothing"),Il=new WeakMap,yt=ft.createTreeWalker(ft,129),pr=(e,t)=>{let a=e.length-1,r=[],i,n=t===2?"<svg>":t===3?"<math>":"",s=r0;for(let c=0;c<a;c++){let h=e[c],d,o,m=-1,u=0;for(;u<h.length&&(s.lastIndex=u,o=s.exec(h),o!==null);)u=s.lastIndex,s===r0?o[1]==="!--"?s=Ol:o[1]!==void 0?s=Rl:o[2]!==void 0?(Fl.test(o[2])&&(i=RegExp("</"+o[2],"g")),s=gt):o[3]!==void 0&&(s=gt):s===gt?o[0]===">"?(s=i??r0,m=-1):o[1]===void 0?m=-2:(m=s.lastIndex-o[2].length,d=o[1],s=o[3]===void 0?gt:o[3]==='"'?jl:_l):s===jl||s===_l?s=gt:s===Ol||s===Rl?s=r0:(s=gt,i=void 0);let p=s===gt&&e[c+1].startsWith("/>")?" ":"";n+=s===r0?h+dr:m>=0?(r.push(d),h.slice(0,m)+Al+h.slice(m)+nt+p):h+nt+(m===-2?c:p)}return[hr(e,n+(e[a]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},F1=class fi{constructor({strings:t,_$litType$:a},r){let i;this.parts=[];let n=0,s=0,c=t.length-1,h=this.parts,[d,o]=pr(t,a);if(this.el=fi.createElement(d,r),yt.currentNode=this.el.content,a===2||a===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=yt.nextNode())!==null&&h.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(Al)){let u=o[s++],p=i.getAttribute(m).split(nt),f=/([.?@])?(.*)/.exec(u);h.push({type:1,index:n,name:f[2],strings:p,ctor:f[1]==="."?fr:f[1]==="?"?gr:f[1]==="@"?yr:R0}),i.removeAttribute(m)}else m.startsWith(nt)&&(h.push({type:6,index:n}),i.removeAttribute(m));if(Fl.test(i.tagName)){let m=i.textContent.split(nt),u=m.length-1;if(u>0){i.textContent=O0?O0.emptyScript:"";for(let p=0;p<u;p++)i.append(m[p],l0()),yt.nextNode(),h.push({type:2,index:++n});i.append(m[u],l0())}}}else if(i.nodeType===8)if(i.data===Pl)h.push({type:2,index:n});else{let m=-1;for(;(m=i.data.indexOf(nt,m+1))!==-1;)h.push({type:7,index:n}),m+=nt.length-1}n++}}static createElement(t,a){let r=ft.createElement("template");return r.innerHTML=t,r}},ur=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,r=(e?.creationScope??ft).importNode(t,!0);yt.currentNode=r;let i=yt.nextNode(),n=0,s=0,c=a[0];for(;c!==void 0;){if(n===c.index){let h;c.type===2?h=new I1(i,i.nextSibling,this,e):c.type===1?h=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(h=new xr(i,this,e)),this._$AV.push(h),c=a[++s]}n!==c?.index&&(i=yt.nextNode(),n++)}return yt.currentNode=ft,r}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},I1=class gi{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,a,r,i){this.type=2,this._$AH=$e,this._$AN=void 0,this._$AA=t,this._$AB=a,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,a=this._$AM;return a!==void 0&&t?.nodeType===11&&(t=a.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,a=this){t=t0(this,t,a),a0(t)?t===$e||t==null||t===""?(this._$AH!==$e&&this._$AR(),this._$AH=$e):t!==this._$AH&&t!==it&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):mr(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==$e&&a0(this._$AH)?this._$AA.nextSibling.data=t:this.T(ft.createTextNode(t)),this._$AH=t}$(t){let{values:a,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=F1.createElement(hr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(a);else{let n=new ur(i,this),s=n.u(this.options);n.p(a),this.T(s),this._$AH=n}}_$AC(t){let a=Il.get(t.strings);return a===void 0&&Il.set(t.strings,a=new F1(t)),a}k(t){R1(this._$AH)||(this._$AH=[],this._$AR());let a=this._$AH,r,i=0;for(let n of t)i===a.length?a.push(r=new gi(this.O(l0()),this.O(l0()),this,this.options)):r=a[i],r._$AI(n),i++;i<a.length&&(this._$AR(r&&r._$AB.nextSibling,i),a.length=i)}_$AR(t=this._$AA.nextSibling,a){for(this._$AP?.(!1,!0,a);t!==this._$AB;){let r=Dl(t).nextSibling;Dl(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},R0=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,r,i){this.type=1,this._$AH=$e,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=$e}_$AI(e,t=this,a,r){let i=this.strings,n=!1;if(i===void 0)e=t0(this,e,t,0),n=!a0(e)||e!==this._$AH&&e!==it,n&&(this._$AH=e);else{let s=e,c,h;for(e=i[0],c=0;c<i.length-1;c++)h=t0(this,s[a+c],t,c),h===it&&(h=this._$AH[c]),n||(n=!a0(h)||h!==this._$AH[c]),h===$e?e=$e:e!==$e&&(e+=(h??"")+i[c+1]),this._$AH[c]=h}n&&!r&&this.j(e)}j(e){e===$e?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},fr=class extends R0{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$e?void 0:e}},gr=class extends R0{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$e)}},yr=class extends R0{constructor(e,t,a,r,i){super(e,t,a,r,i),this.type=5}_$AI(e,t=this){if((e=t0(this,e,t,0)??$e)===it)return;let a=this._$AH,r=e===$e&&a!==$e||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,i=e!==$e&&(a===$e||r);r&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},xr=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){t0(this,e)}},vr=P0.litHtmlPolyfillSupport,vr?.(F1,I1),(P0.litHtmlVersions??(P0.litHtmlVersions=[])).push("3.3.3"),wr=(e,t,a)=>{let r=a?.renderBefore??t,i=r._$litPart$;if(i===void 0){let n=a?.renderBefore??null;r._$litPart$=i=new I1(t.insertBefore(l0(),n),n,void 0,a??{})}return i._$AI(e),i}}),j0,G,Er,Ai=_(()=>{E(),O1(),O1(),_0(),_0(),j0=globalThis,G=class extends jt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=wr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return it}},G._$litElement$=!0,G.finalized=!0,j0.litElementHydrateSupport?.({LitElement:G}),Er=j0.litElementPolyfillSupport,Er?.({LitElement:G}),(j0.litElementVersions??(j0.litElementVersions=[])).push("4.2.2")}),Pi=_(()=>{E()}),W=_(()=>{E(),O1(),_0(),Ai(),Pi()}),q,Oi=_(()=>{E(),q=e=>(t,a)=>{a!==void 0?a.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)}});function $(e){return(t,a)=>typeof a=="object"?kr(e,t,a):((r,i,n)=>{let s=i.hasOwnProperty(n);return i.constructor.createProperty(n,r),s?Object.getOwnPropertyDescriptor(i,n):void 0})(e,t,a)}var br,kr,$r=_(()=>{E(),O1(),br={attribute:!0,type:String,converter:A0,reflect:!1,hasChanged:P1},kr=(e=br,t,a)=>{let{kind:r,metadata:i}=a,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),r==="setter"&&((e=Object.create(e)).wrapped=!0),n.set(a.name,e),r==="accessor"){let{name:s}=a;return{set(c){let h=t.get.call(this);t.set.call(this,c),this.requestUpdate(s,h,e,!0,c)},init(c){return c!==void 0&&this.C(s,void 0,e,c),c}}}if(r==="setter"){let{name:s}=a;return function(c){let h=this[s];t.call(this,c),this.requestUpdate(s,h,e,!0,c)}}throw Error("Unsupported decorator location: "+r)}}),Ri=_(()=>{E(),$r()}),_i=_(()=>{E()}),Bl,F0=_(()=>{E(),Bl=(e,t,a)=>(a.configurable=!0,a.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,a),a)});function I0(e,t){return(a,r,i)=>{let n=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:c}=typeof r=="object"?a:i??(()=>{let h=Symbol();return{get(){return this[h]},set(d){this[h]=d}}})();return Bl(a,r,{get(){let h=s.call(this);return h===void 0&&(h=n(this),(h!==null||this.hasUpdated)&&c.call(this,h)),h}})}return Bl(a,r,{get(){return n(this)}})}}var ji=_(()=>{E(),F0()}),Fi=_(()=>{E(),F0()}),Ii=_(()=>{E(),F0()}),Bi=_(()=>{E(),F0()}),Ti=_(()=>{E(),F0()}),X=_(()=>{E(),Oi(),$r(),Ri(),_i(),ji(),Fi(),Ii(),Bi(),Ti()}),xt=_(()=>{E()}),Ye,Be,Li=_(()=>{E(),W(),X(),xt(),Ye=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Be=class extends G{constructor(){super(...arguments),this.color="red",this.offColor="#444",this.background="black",this.digits=1,this.colon=!1,this.colonValue=!1,this.pins="top",this.values=[0,0,0,0,0,0,0,0]}get pinInfo(){let e=t=>{let{startX:a,cols:r,bottomY:i}=this.pinPositions,n=(t-1)%r,s=1-Math.floor((t-1)/r),c=a+1.27+(s?n:r-n-1)*2.54,h=this.pins==="top"?s?i+1:1:s?i+2:0;return{number:t,x:c*3.78,y:h*3.78}};switch(this.digits){case 4:return[{name:"A",...e(13),signals:[],description:"Segment A"},{name:"B",...e(9),signals:[],description:"Segment B"},{name:"C",...e(4),signals:[],description:"Segment C"},{name:"D",...e(2),signals:[],description:"Segment D"},{name:"E",...e(1),signals:[],description:"Segment E"},{name:"F",...e(12),signals:[],description:"Segment F"},{name:"G",...e(5),signals:[],description:"Segment G"},{name:"DP",...e(3),signals:[],description:"Decimal Point"},{name:"DIG1",...e(14),signals:[],description:"Digit 1 Common"},{name:"DIG2",...e(11),signals:[],description:"Digit 2 Common"},{name:"DIG3",...e(10),signals:[],description:"Digit 3 Common"},{name:"DIG4",...e(6),signals:[],description:"Digit 4 Common"},{name:"COM",...e(7),signals:[],description:"Common pin"},{name:"CLN",...e(8),signals:[],description:"Colon"}];case 3:return[{name:"A",...e(11),signals:[],description:"Segment A"},{name:"B",...e(7),signals:[],description:"Segment B"},{name:"C",...e(4),signals:[],description:"Segment C"},{name:"D",...e(2),signals:[],description:"Segment D"},{name:"E",...e(1),signals:[],description:"Segment E"},{name:"F",...e(10),signals:[],description:"Segment F"},{name:"G",...e(5),signals:[],description:"Segment G"},{name:"DP",...e(3),signals:[],description:"Decimal Point"},{name:"DIG1",...e(12),signals:[],description:"Digit 1 Common"},{name:"DIG2",...e(9),signals:[],description:"Digit 2 Common"},{name:"DIG3",...e(8),signals:[],description:"Digit 3 Common"}];case 2:return[{name:"DIG1",...e(8),signals:[],description:"Digit 1 Common"},{name:"DIG2",...e(7),signals:[],description:"Digit 2 Common"},{name:"A",...e(10),signals:[],description:"Segment A"},{name:"B",...e(9),signals:[],description:"Segment B"},{name:"C",...e(1),signals:[],description:"Segment C"},{name:"D",...e(4),signals:[],description:"Segment D"},{name:"E",...e(3),signals:[],description:"Segment E"},{name:"F",...e(6),signals:[],description:"Segment F"},{name:"G",...e(5),signals:[],description:"Segment G"},{name:"DP",...e(2),signals:[],description:"Decimal Point"}];default:return[{name:"COM.1",...e(3),signals:[],description:"Common"},{name:"COM.2",...e(8),signals:[],description:"Common"},{name:"A",...e(7),signals:[],description:"Segment A"},{name:"B",...e(6),signals:[],description:"Segment B"},{name:"C",...e(4),signals:[],description:"Segment C"},{name:"D",...e(2),signals:[],description:"Segment D"},{name:"E",...e(1),signals:[],description:"Segment E"},{name:"F",...e(9),signals:[],description:"Segment F"},{name:"G",...e(10),signals:[],description:"Segment G"},{name:"DP",...e(5),signals:[],description:"Decimal Point"}]}}static get styles(){return me`
      polygon {
        transform: scale(0.9);
        transform-origin: 50% 50%;
        transform-box: fill-box;
      }
    `}get pinPositions(){let{digits:e}=this,t=Math.ceil((e===4?14:e===3?12:10)/2);return{startX:(12.55*e-t*2.54)/2,bottomY:this.pins==="extend"?21:18,cols:t}}get yOffset(){return this.pins==="extend"?2:0}update(e){(e.has("digits")||e.has("pins"))&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}renderDigit(e,t){let a=r=>this.values[t+r]?this.color:this.offColor;return H`
      <g transform="skewX(-8) translate(${e}, ${this.yOffset+2.4}) scale(0.81)">
        <polygon points="2 0 8 0 9 1 8 2 2 2 1 1" fill="${a(0)}" />
        <polygon points="10 2 10 8 9 9 8 8 8 2 9 1" fill="${a(1)}" />
        <polygon points="10 10 10 16 9 17 8 16 8 10 9 9" fill="${a(2)}" />
        <polygon points="8 18 2 18 1 17 2 16 8 16 9 17" fill="${a(3)}" />
        <polygon points="0 16 0 10 1 9 2 10 2 16 1 17" fill="${a(4)}" />
        <polygon points="0 8 0 2 1 1 2 2 2 8 1 9" fill=${a(5)} />
        <polygon points="2 8 8 8 9 9 8 10 2 10 1 9" fill=${a(6)} />
      </g>
      <circle cx="${e+7.4}" cy="${this.yOffset+16}" r="0.89" fill="${a(7)}" />
    `}renderColon(){let{yOffset:e}=this,t=1.5+12.7*Math.round(this.digits/2),a=this.colonValue?this.color:this.offColor;return H`
      <g transform="skewX(-8)"  fill="${a}">
        <circle cx="${t}" cy="${e+5.75}" r="0.89" />
        <circle cx="${t}" cy="${e+13.25}" r="0.89" />
      </g>
    `}renderPins(){let{cols:e,bottomY:t,startX:a}=this.pinPositions;return H`
      <g fill="url(#pin-pattern)" transform="translate(${a}, 0)">
        <rect height="2" width=${e*2.54} />
        <rect height="2" width=${e*2.54} transform="translate(0, ${t})" />
      </g>
    `}render(){let{digits:e,colon:t,pins:a,yOffset:r}=this,i=12.55*e,n=a==="extend"?23:22,s=[];for(let c=0;c<e;c++)s.push(this.renderDigit(3.5+c*12.7,c*8));return T`
      <svg
        width="${i}mm"
        height="${n}mm"
        version="1.1"
        viewBox="0 0 ${i} ${n}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            ${a==="extend"?H`<rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />`:H`<circle cx="1.27" cy="1" r="0.5" fill="#aaa" />`}
          </pattern>
        </defs>
        <rect x="0" y="${r}" width="${i}" height="20.5" />
        ${s}<!-- -->
        ${t?this.renderColon():null}<!-- -->
        ${a!=="none"?this.renderPins():null}
      </svg>
    `}},Ye([$()],Be.prototype,"color",void 0),Ye([$()],Be.prototype,"offColor",void 0),Ye([$()],Be.prototype,"background",void 0),Ye([$({type:Number})],Be.prototype,"digits",void 0),Ye([$({type:Boolean})],Be.prototype,"colon",void 0),Ye([$({type:Boolean})],Be.prototype,"colonValue",void 0),Ye([$()],Be.prototype,"pins",void 0),Ye([$({type:Array})],Be.prototype,"values",void 0),Be=Ye([q("wokwi-7segment")],Be)}),U,ue,te,Ce,Ne,ze,ie=_(()=>{E(),U=e=>({type:"analog",channel:e}),ue=(e,t=0)=>({type:"i2c",signal:e,bus:t}),te=(e,t=0)=>({type:"spi",signal:e,bus:t}),Ce=(e,t=0)=>({type:"usart",signal:e,bus:t}),Ne=()=>({type:"power",signal:"GND"}),ze=e=>({type:"power",signal:"VCC",voltage:e})});function Gi(){return typeof navigator=="object"?navigator.userAgent:""}function Vi(){return Gi().indexOf("Macintosh")>=0}function Cr(e){return Vi()?e.metaKey:e.ctrlKey}var Se,st=_(()=>{E(),Se=[" ","Spacebar"]}),n0,vt,Hi=_(()=>{E(),W(),X(),ie(),st(),n0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},vt=class extends G{constructor(){super(...arguments),this.xValue=0,this.yValue=0,this.pressed=!1,this.pinInfo=[{name:"VCC",x:33,y:115.8,signals:[ze()]},{name:"VERT",x:42.6012,y:115.8,signals:[U(0)]},{name:"HORZ",x:52.2024,y:115.8,signals:[U(1)]},{name:"SEL",x:61.8036,y:115.8,signals:[]},{name:"GND",x:71.4048,y:115.8,signals:[Ne()]}]}static get styles(){return me`
      #knob {
        transition: transform 0.3s;
      }

      #knob:hover {
        fill: #222;
      }

      #knob:focus {
        outline: none;
        stroke: #4d90fe;
        stroke-width: 0.5;
      }

      .controls {
        opacity: 0;
        transition: opacity 0.3s;
        cursor: pointer;
      }

      #knob:focus ~ .controls,
      #knob:hover ~ .controls {
        opacity: 1;
      }

      .controls:hover {
        opacity: 1;
      }

      .controls path {
        pointer-events: none;
      }

      .controls .region {
        pointer-events: fill;
        fill: none;
      }

      .controls .region:hover + path {
        fill: #fff;
      }

      .controls circle:hover {
        stroke: #fff;
      }

      .controls circle.pressed {
        fill: #fff;
      }
    `}render(){let{xValue:e,yValue:t}=this;return T`
      <svg
        width="27.2mm"
        height="31.8mm"
        viewBox="0 0 27.2 31.8"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="noise" primitiveUnits="objectBoundingBox">
            <feTurbulence baseFrequency="2 2" type="fractalNoise" />
            <feColorMatrix
              values=".1 0 0 0 .1
                      .1 0 0 0 .1
                      .1 0 0 0 .1
                      0 0 0 0 1"
            />
            <feComposite in2="SourceGraphic" operator="lighter" />
            <feComposite result="body" in2="SourceAlpha" operator="in" />
          </filter>
          <radialGradient id="g-knob" cx="13.6" cy="13.6" r="10.6" gradientUnits="userSpaceOnUse">
            <stop offset="0" />
            <stop offset="0.9" />
            <stop stop-color="#777" offset="1" />
          </radialGradient>
          <radialGradient
            id="g-knob-base"
            cx="13.6"
            cy="13.6"
            r="13.6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" />
            <stop stop-color="#444" offset=".8" />
            <stop stop-color="#555" offset=".9" />
            <stop offset="1" />
          </radialGradient>
          <path
            id="pin"
            fill="silver"
            stroke="#a2a2a2"
            stroke-width=".024"
            d="M8.726 29.801a.828.828 0 00-.828.829.828.828 0 00.828.828.828.828 0 00.829-.828.828.828 0 00-.829-.829zm-.004.34a.49.49 0 01.004 0 .49.49 0 01.49.489.49.49 0 01-.49.49.49.49 0 01-.489-.49.49.49 0 01.485-.49z"
          />
        </defs>
        <path
          d="M1.3 0v31.7h25.5V0zm2.33.683a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.5 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-20.5 26.8a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm20.4 0a1.87 1.87 0 01.009 0 1.87 1.87 0 011.87 1.87 1.87 1.87 0 01-1.87 1.87 1.87 1.87 0 01-1.87-1.87 1.87 1.87 0 011.87-1.87zm-12.7 2.66a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.57 0a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm2.49.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.489.489.489 0 01.485-.489zm-7.62.007a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488zm10.2.013a.489.489 0 01.004 0 .489.489 0 01.489.489.489.489 0 01-.489.489.489.489 0 01-.489-.49.489.489 0 01.485-.488z"
          fill="#bd1e34"
        />
        <g fill="#fff" font-family="sans-serif" stroke-width=".03">
          <text text-anchor="middle" font-size="1.2" letter-spacing=".053">
            <tspan x="4.034" y="25.643">Analog</tspan>
            <tspan x="4.061" y="27.159">Joystick</tspan>
          </text>
          <text transform="rotate(-90)" text-anchor="start" font-size="1.2">
            <tspan x="-29.2" y="9.2">VCC</tspan>
            <tspan x="-29.2" y="11.74">VERT</tspan>
            <tspan x="-29.2" y="14.28">HORZ</tspan>
            <tspan x="-29.2" y="16.82">SEL</tspan>
            <tspan x="-29.2" y="19.36">GND</tspan>
          </text>
        </g>
        <ellipse cx="13.6" cy="13.7" rx="13.6" ry="13.7" fill="url(#g-knob-base)" />
        <path
          d="M48.2 65.5s.042.179-.093.204c-.094.017-.246-.077-.322-.17-.094-.115-.082-.205-.009-.285.11-.122.299-.075.299-.075s-.345-.303-.705-.054c-.32.22-.228.52.06.783.262.237.053.497-.21.463-.18-.023-.252-.167-.21-.256.038-.076.167-.122.167-.122s-.149-.06-.324.005c-.157.06-.286.19-.276.513v1.51s.162-.2.352-.403c.214-.229.311-.384.53-.366.415.026.714-.159.918-.454.391-.569.085-1.2-.178-1.29"
          fill="#fff"
        />
        <circle
          id="knob"
          cx="13.6"
          cy="13.6"
          transform="translate(${2.5*-e}, ${2.5*-t})"
          r="10.6"
          fill="url(#g-knob)"
          filter="url(#noise)"
          tabindex="0"
          @keyup=${a=>this.keyup(a)}
          @keydown=${a=>this.keydown(a)}
        />
        <g fill="none" stroke="#fff" stroke-width=".142">
          <path
            d="M7.8 31.7l-.383-.351v-1.31l.617-.656h1.19l.721.656.675-.656h1.18l.708.656.662-.656h1.25l.643.656.63-.656h1.21l.695.656.636-.656h1.17l.753.656v1.3l-.416.39"
          />
          <path
            d="M9.5 31.7l.381-.344.381.331M12.1 31.7l.381-.344.381.331M14.7 31.7l.381-.344.381.331M17.2 31.7l.381-.344.381.331"
            stroke-linecap="square"
            stroke-linejoin="bevel"
          />
        </g>
        <g class="controls" stroke-width="0.6" stroke-linejoin="bevel" fill="#aaa">
          <rect
            class="region"
            y="8.5"
            x="1"
            height="10"
            width="7"
            @mousedown=${a=>this.mousedown(a,1,0)}
            @mouseup=${()=>this.mouseup(!0,!1)}
          />
          <path d="m 7.022,11.459 -3.202,2.497 3.202,2.497" />

          <rect
            class="region"
            y="1.38"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${a=>this.mousedown(a,0,1)}
            @mouseup=${()=>this.mouseup(!1,!0)}
          />
          <path d="m 16.615,7.095 -2.497,-3.202 -2.497,3.202" />

          <rect
            class="region"
            y="8.5"
            x="18"
            height="10"
            width="7"
            @mousedown=${a=>this.mousedown(a,-1,0)}
            @mouseup=${()=>this.mouseup(!0,!1)}
          />
          <path d="m 19.980,16.101 3.202,-2.497 -3.202,-2.497" />

          <rect
            class="region"
            y="17"
            x="7.9"
            height="7"
            width="10"
            @mousedown=${a=>this.mousedown(a,0,-1)}
            @mouseup=${()=>this.mouseup(!1,!0)}
          />
          <path d="m 11.620,20.112 2.497,3.202 2.497,-3.202" />

          <circle
            cx="13.6"
            cy="13.6"
            r="3"
            stroke="#aaa"
            class=${this.pressed?"pressed":""}
            @mousedown=${a=>this.press(a)}
            @mouseup=${()=>this.release()}
          />
        </g>
        <use xlink:href="#pin" x="0" />
        <use xlink:href="#pin" x="2.54" />
        <use xlink:href="#pin" x="5.08" />
        <use xlink:href="#pin" x="7.62" />
        <use xlink:href="#pin" x="10.16" />
      </svg>
    `}keydown(e){switch(e.key){case"ArrowUp":this.yValue=1,this.valueChanged();break;case"ArrowDown":this.yValue=-1,this.valueChanged();break;case"ArrowLeft":this.xValue=1,this.valueChanged();break;case"ArrowRight":this.xValue=-1,this.valueChanged();break}Se.includes(e.key)&&this.press()}keyup(e){switch(e.key){case"ArrowUp":case"ArrowDown":this.yValue=0,this.valueChanged();break;case"ArrowLeft":case"ArrowRight":this.xValue=0,this.valueChanged();break}Se.includes(e.key)&&this.release()}mousedown(e,t,a){t&&(this.xValue=t),a&&(this.yValue=a),this.valueChanged(),this.knob?.focus(),e.preventDefault()}mouseup(e,t){e&&(this.xValue=0),t&&(this.yValue=0),this.valueChanged(),this.knob?.focus()}press(e){this.pressed=!0,this.dispatchEvent(new InputEvent("button-press")),this.knob?.focus(),e?.preventDefault()}release(){this.pressed=!1,this.dispatchEvent(new InputEvent("button-release")),this.knob?.focus()}valueChanged(){this.dispatchEvent(new InputEvent("input"))}},n0([$({type:Number})],vt.prototype,"xValue",void 0),n0([$({type:Number})],vt.prototype,"yValue",void 0),n0([$()],vt.prototype,"pressed",void 0),n0([I0("#knob")],vt.prototype,"knob",void 0),vt=n0([q("wokwi-analog-joystick")],vt)}),B0,B1=_(()=>{E(),W(),B0=H`
  <pattern id="pins-female" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="2.54" height="2.54" fill="#333"></rect>
    <rect x="1.079" y="0.896" width="0.762" height="0.762" style="fill: #191919"></rect>
    <path
      transform="translate(1.079, 1.658) rotate(180 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.25"
    ></path>
    <path
      transform="translate(1.841, 1.658) rotate(90 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.3; fill: #fff"
    ></path>
    <path
      transform="translate(1.841, 0.896)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.15; fill: #fff"
    ></path>
    <path
      transform="translate(1.079, 0.896) rotate(270 0 0)"
      d="m 0 0 v 0.762 l 0.433,0.433 c 0.046,-0.046 0.074,-0.109 0.074,-0.179 v -1.27 c 0,-0.070 -0.028,-0.133 -0.074,-0.179 z"
      style="opacity: 0.35"
    ></path>
  </pattern>
`}),wt,Ze,qi=_(()=>{E(),W(),X(),B1(),ie(),st(),wt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Ze=class extends G{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:"SCL",x:90,y:9,signals:[ue("SCL")]},{name:"SDA",x:100,y:9,signals:[ue("SDA")]},{name:"AREF",x:109,y:9,signals:[]},{name:"GND.1",x:119,y:9,signals:[{type:"power",signal:"GND"}]},{name:"13",x:129,y:9,signals:[{type:"pwm"}]},{name:"12",x:138,y:9,signals:[{type:"pwm"}]},{name:"11",x:148,y:9,signals:[{type:"pwm"}]},{name:"10",x:157.5,y:9,signals:[{type:"pwm"}]},{name:"9",x:167.5,y:9,signals:[{type:"pwm"}]},{name:"8",x:177,y:9,signals:[{type:"pwm"}]},{name:"7",x:190,y:9,signals:[{type:"pwm"}]},{name:"6",x:200,y:9,signals:[{type:"pwm"}]},{name:"5",x:209.5,y:9,signals:[{type:"pwm"}]},{name:"4",x:219,y:9,signals:[{type:"pwm"}]},{name:"3",x:228.5,y:9,signals:[{type:"pwm"}]},{name:"2",x:238,y:9,signals:[{type:"pwm"}]},{name:"1",x:247.5,y:9,signals:[Ce("TX")]},{name:"0",x:257.5,y:9,signals:[Ce("RX")]},{name:"14",x:270.5,y:9,signals:[Ce("TX",3)]},{name:"15",x:280,y:9,signals:[Ce("RX",3)]},{name:"16",x:289.5,y:9,signals:[Ce("TX",2)]},{name:"17",x:299,y:9,signals:[Ce("RX",2)]},{name:"18",x:308.5,y:9,signals:[Ce("TX",1)]},{name:"19",x:318.5,y:9,signals:[Ce("RX",1)]},{name:"20",x:328,y:9,signals:[ue("SDA")]},{name:"21",x:337.5,y:9,signals:[ue("SCL")]},{name:"5V.1",x:361,y:8,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"5V.2",x:371,y:8,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"22",x:361,y:17.5,signals:[]},{name:"23",x:371,y:17.5,signals:[]},{name:"24",x:361,y:27.25,signals:[]},{name:"25",x:371,y:27.25,signals:[]},{name:"26",x:361,y:36.75,signals:[]},{name:"27",x:371,y:36.75,signals:[]},{name:"28",x:361,y:46.25,signals:[]},{name:"29",x:371,y:46.25,signals:[]},{name:"30",x:361,y:56,signals:[]},{name:"31",x:371,y:56,signals:[]},{name:"32",x:361,y:65.5,signals:[]},{name:"33",x:371,y:65.5,signals:[]},{name:"34",x:361,y:75,signals:[]},{name:"35",x:371,y:75,signals:[]},{name:"36",x:361,y:84.5,signals:[]},{name:"37",x:371,y:84.5,signals:[]},{name:"38",x:361,y:94.25,signals:[]},{name:"39",x:371,y:94.25,signals:[]},{name:"40",x:361,y:103.75,signals:[]},{name:"41",x:371,y:103.75,signals:[]},{name:"42",x:361,y:113.5,signals:[]},{name:"43",x:371,y:113.5,signals:[]},{name:"44",x:361,y:123,signals:[{type:"pwm"}]},{name:"45",x:371,y:123,signals:[{type:"pwm"}]},{name:"46",x:361,y:132.75,signals:[{type:"pwm"}]},{name:"47",x:371,y:132.75,signals:[]},{name:"48",x:361,y:142.25,signals:[]},{name:"49",x:371,y:142.25,signals:[]},{name:"50",x:361,y:152,signals:[te("MISO")]},{name:"51",x:371,y:152,signals:[te("MOSI")]},{name:"52",x:361,y:161.5,signals:[te("SCK")]},{name:"53",x:371,y:161.5,signals:[]},{name:"GND.4",x:361,y:171.25,signals:[{type:"power",signal:"GND"}]},{name:"GND.5",x:371,y:171.25,signals:[{type:"power",signal:"GND"}]},{name:"IOREF",x:136,y:184.5,signals:[]},{name:"RESET",x:145.5,y:184.5,signals:[]},{name:"3.3V",x:155,y:184.5,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"5V",x:164.5,y:184.5,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"GND.2",x:174.25,y:184.5,signals:[{type:"power",signal:"GND"}]},{name:"GND.3",x:183.75,y:184.5,signals:[{type:"power",signal:"GND"}]},{name:"VIN",x:193.5,y:184.5,signals:[{type:"power",signal:"VCC"}]},{name:"A0",x:208.5,y:184.5,signals:[U(0)]},{name:"A1",x:218,y:184.5,signals:[U(1)]},{name:"A2",x:227.5,y:184.5,signals:[U(2)]},{name:"A3",x:237.25,y:184.5,signals:[U(3)]},{name:"A4",x:246.75,y:184.5,signals:[U(4)]},{name:"A5",x:256.25,y:184.5,signals:[U(5)]},{name:"A6",x:266,y:184.5,signals:[U(6)]},{name:"A7",x:275.5,y:184.5,signals:[U(7)]},{name:"A8",x:290.25,y:184.5,signals:[U(8)]},{name:"A9",x:300,y:184.5,signals:[U(9)]},{name:"A10",x:309.5,y:184.5,signals:[U(10)]},{name:"A11",x:319.25,y:184.5,signals:[U(11)]},{name:"A12",x:328.75,y:184.5,signals:[U(12)]},{name:"A13",x:338.5,y:184.5,signals:[U(13)]},{name:"A14",x:348,y:184.5,signals:[U(14)]},{name:"A15",x:357.75,y:184.5,signals:[U(15)]}]}static get styles(){return me`
      text {
        font-size: 2px;
        font-family: monospace;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:a,ledTX:r}=this;return T`
      <svg
        width="102.66mm"
        height="50.80mm"
        version="1.1"
        viewBox="-4 0 102.66 50.80"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${B0}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <!-- PCB -->
        <path
          d="M2.105.075v50.653h94.068v-1.206l2.412-2.412V14.548l-2.412-2.413V2.487L93.785.075zm14.443.907a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.505 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0116.548.982zm71.154 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.505 1.505 1.505 0 01-1.505 1.506 1.505 1.505 0 01-1.506-1.506A1.505 1.505 0 0187.702.982zM64.818 15.454a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm0 26.532a1.505 1.505 0 011.504 1.506 1.505 1.505 0 01-1.504 1.505 1.505 1.505 0 01-1.506-1.505 1.505 1.505 0 011.506-1.506zm-49.476 4.825a1.505 1.505 0 01.03 0 1.505 1.505 0 011.505 1.504 1.505 1.505 0 01-1.506 1.506 1.505 1.505 0 01-1.505-1.506 1.505 1.505 0 011.476-1.504zm78.39 0a1.505 1.505 0 01.03 0 1.505 1.505 0 011.504 1.504 1.505 1.505 0 01-1.504 1.506 1.505 1.505 0 01-1.506-1.506 1.505 1.505 0 011.476-1.504z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect
          transform="rotate(269.81)"
          x="-28.046"
          y="68.977"
          width="6.2151"
          height="6.0268"
          fill="#9b9b9b"
        />
        <g fill="#e6e6e6">
          <rect transform="rotate(269.81)" x="-29.725" y="69.518" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.741" y="71.4" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-29.764" y="73.425" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.831" y="73.59" width="1.695" height=".84994" />
          <rect transform="rotate(269.81)" x="-21.854" y="69.517" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          transform="rotate(269.81)"
          cx="-24.9"
          cy="72.092"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${()=>this.down()}
          @touchstart=${()=>this.down()}
          @mouseup=${()=>this.up()}
          @mouseleave=${()=>this.leave()}
          @touchend=${()=>this.leave()}
          @keydown=${i=>Se.includes(i.key)&&this.down()}
          @keyup=${i=>Se.includes(i.key)&&this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black" transform="translate(0 -4)">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(18.4 1.07)">
          <rect width="${.38+2.54*10}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.81 1.07)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(66 1.07)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(27.93 47.5)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.63 47.5)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(71.34 47.5)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(90.1 0.8)">
          <rect width="${.38+2.54*2}" height="${2.54*18}" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <rect x="43" y="17.55" fill="#000" width="13.5" height="13.5" rx="0.5" />

        <!-- Programming Headers -->
        <g transform="translate(61.5 21.09)">
          <rect width="4.80" height="7" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(72.20 15.58)">
          <use xlink:href="#led-body" />
          ${e&&H`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="68" y="16.75">PWR</tspan>
        </text>

        <g transform="translate(26 13.86)">
          <use xlink:href="#led-body" />
          ${t&&H`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 18.52)">
          <use xlink:href="#led-body" />
          ${r&&H`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26 20.75)">
          <use xlink:href="#led-body" />
          ${a&&H`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="29.4" y="15">L</tspan>
          <tspan x="29.4" y="19.8">TX</tspan>
          <tspan x="29.4" y="22">RX</tspan>
          <tspan x="26.5" y="20"></tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="7.6" width="31.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.8">PWM</tspan>
        </text>

        <rect x="60.5" y="11.8" width="25.4" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="65" y="14.2">COMMUNICATION</tspan>
        </text>

        <text
          transform="translate(22.6 3.4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">11</tspan>
          <tspan x="0" dy="2.54">10</tspan>
          <tspan x="0" dy="2.54">9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">6</tspan>
          <tspan x="0" dy="2.54">5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→ 1</tspan>
          <tspan x="0" dy="2.54">RX← 0</tspan>
          <tspan x="0" dy="3.34">TX3 14</tspan>
          <tspan x="0" dy="2.54">RX3 15</tspan>
          <tspan x="0" dy="2.54">TX2 16</tspan>
          <tspan x="0" dy="2.54">RX2 17</tspan>
          <tspan x="0" dy="2.54">TX1 18</tspan>
          <tspan x="0" dy="2.54">RX1 19</tspan>
          <tspan x="0" dy="2.54">SDA 20</tspan>
          <tspan x="0" dy="2.54">SCL 21</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="36" y="41.46" width="12.44" height="0.16" fill="#fff"></rect>
        <rect x="50" y="41.46" width="39" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="39" y="40.96">POWER</tspan>
          <tspan x="65" y="40.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(30.19 47) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="3.74">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
          <tspan x="0" dy="2.54">A6</tspan>
          <tspan x="0" dy="2.54">A7</tspan>
          <tspan x="0" dy="3.74">A8</tspan>
          <tspan x="0" dy="2.54">A9</tspan>
          <tspan x="0" dy="2.54">A10</tspan>
          <tspan x="0" dy="2.54">A11</tspan>
          <tspan x="0" dy="2.54">A12</tspan>
          <tspan x="0" dy="2.54">A13</tspan>
          <tspan x="0" dy="1.84">A14</tspan>
          <tspan x="0" dy="1.84">A15</tspan>
          <tspan x="0" dy="2.54"></tspan>
        </text>

        <!-- Logo -->
        <text x="51.85" y="36" style="font-size:4px;font-weight:bold;line-height:1.25;fill:#fff">
          Arduino MEGA
        </text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke="#333",this.dispatchEvent(new CustomEvent("button-press",{detail:"reset"})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke="",this.dispatchEvent(new CustomEvent("button-release",{detail:"reset"})))}leave(){this.resetButton.blur(),this.up()}},wt([$()],Ze.prototype,"led13",void 0),wt([$()],Ze.prototype,"ledRX",void 0),wt([$()],Ze.prototype,"ledTX",void 0),wt([$()],Ze.prototype,"ledPower",void 0),wt([$()],Ze.prototype,"resetPressed",void 0),wt([I0("#reset-button")],Ze.prototype,"resetButton",void 0),Ze=wt([q("wokwi-arduino-mega")],Ze)}),Et,Je,Ui=_(()=>{E(),W(),X(),ie(),st(),Et=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Je=class extends G{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:"12",x:19.7,y:4.8,signals:[te("MISO")]},{name:"11",x:29.3,y:4.8,signals:[te("MOSI"),{type:"pwm"}]},{name:"10",x:38.9,y:4.8,signals:[te("SS"),{type:"pwm"}]},{name:"9",x:48.5,y:4.8,signals:[{type:"pwm"}]},{name:"8",x:58.1,y:4.8,signals:[]},{name:"7",x:67.7,y:4.8,signals:[]},{name:"6",x:77.3,y:4.8,signals:[{type:"pwm"}]},{name:"5",x:86.9,y:4.8,signals:[{type:"pwm"}]},{name:"4",x:96.5,y:4.8,signals:[]},{name:"3",x:106.1,y:4.8,signals:[{type:"pwm"}]},{name:"2",x:115.7,y:4.8,signals:[]},{name:"GND.2",x:125.3,y:4.8,signals:[{type:"power",signal:"GND"}]},{name:"RESET.2",x:134.9,y:4.8,signals:[]},{name:"0",x:144.5,y:4.8,signals:[Ce("TX")]},{name:"1",x:154.1,y:4.8,signals:[Ce("RX")]},{name:"13",x:19.7,y:62.4,signals:[te("SCK")]},{name:"3.3V",x:29.3,y:62.4,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"AREF",x:38.9,y:62.4,signals:[]},{name:"A0",x:48.5,y:62.4,signals:[U(0)]},{name:"A1",x:58.1,y:62.4,signals:[U(1)]},{name:"A2",x:67.7,y:62.4,signals:[U(2)]},{name:"A3",x:77.3,y:62.4,signals:[U(3)]},{name:"A4",x:86.9,y:62.4,signals:[U(4),ue("SDA")]},{name:"A5",x:96.5,y:62.4,signals:[U(5),ue("SCL")]},{name:"A6",x:106.1,y:62.4,signals:[U(6)]},{name:"A7",x:115.7,y:62.4,signals:[U(7)]},{name:"5V",x:125.3,y:62.4,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"RESET",x:134.9,y:62.4,signals:[]},{name:"GND.1",x:144.5,y:62.4,signals:[{type:"power",signal:"GND"}]},{name:"VIN",x:154.1,y:62.4,signals:[{type:"power",signal:"VCC"}]},{name:"12.2",x:163.7,y:43.2,signals:[te("MISO")],noBreadboard:!0},{name:"5V.2",x:154.1,y:43.2,signals:[{type:"power",signal:"VCC",voltage:5}],noBreadboard:!0},{name:"13.2",x:163.7,y:33.6,signals:[te("SCK")],noBreadboard:!0},{name:"11.2",x:154.1,y:33.6,signals:[te("MOSI"),{type:"pwm"}],noBreadboard:!0},{name:"RESET.3",x:163.7,y:24,signals:[],noBreadboard:!0},{name:"GND.3",x:154.1,y:24,signals:[{type:"power",signal:"GND"}],noBreadboard:!0}]}static get styles(){return me`
      text {
        font-size: 1px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:a,ledTX:r}=this;return T`
      <svg
        width="44.9mm"
        height="17.8mm"
        viewBox="-1.4 0 44.9 17.8"
        font-weight="bold"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <filter id="solderPlate" style="color-interpolation-filters:sRGB;">
            <feTurbulence result="r0" type="fractalNoise" baseFrequency="1" numOctaves="1" />
            <feComposite
              result="r1"
              in="r0"
              in2="SourceGraphic"
              operator="arithmetic"
              k1=".6"
              k2=".6"
              k3="1.2"
              k4=".25"
            />
            <feBlend result="r2" in="r1" in2="SourceGraphic" mode="luminosity" />
            <feComposite result="r3" in="r2" in2="SourceGraphic" operator="in" />
          </filter>
          <pattern id="pins-tqfp-0.5mm" width="1" height=".5" patternUnits="userSpaceOnUse">
            <rect fill="#333" width="1" height=".2" y=".17" />
          </pattern>
          <pattern id="pins-pth-0.75" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".375" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <pattern id="pins-pth-1.00" width="2.54" height="2.54" patternUnits="userSpaceOnUse">
            <circle r=".75" cx="1.27" cy="1.27" fill="#333" filter="url(#solderPlate)" />
            <g stroke="#333" stroke-width=".05" paint-order="stroke fill">
              <circle r=".5" cx="1.27" cy="1.27" fill="#eee" />
            </g>
          </pattern>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#333" filter="url(#solderPlate)" />
            <rect x=".6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width=".05" />
          </g>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
            <feGaussianBlur stdDeviation=".5" />
          </filter>
        </defs>

        <!-- PCB -->
        <g id="pcb" fill="#fff">
          <rect width="43.5" height="17.8" x="0" y="0" fill="#1b7e84" />
          <circle cx="1" cy="1" r=".889" />
          <circle cx="42.42" cy="1" r=".889" />
          <circle cx="42.42" cy="16.6" r=".889" />
          <circle cx="1" cy="16.6" r=".889" />
        </g>

        <!-- silkscreen -->
        <g id="silkscreen" fill="#eee" text-anchor="middle">
          <rect x="30.48" y="0" width="2.54" height="3.2" />
          <rect x="35.56" y="14.6" width="2.54" height="3.2" />
          <g fill="#1b7e84" transform="translate(1.27 1.27)">
            <circle r=".85" cx="30.48" />
            <circle r=".85" cx="35.56" cy="15.24" />
          </g>
          <g transform="translate(1.27 3)">
            <text x="2.54">D12</text>
            <text x="5.08">D11</text>
            <text x="7.62">D10</text>
            <text x="10.16">D9</text>
            <text x="12.7">D8</text>
            <text x="15.24">D7</text>
            <text x="17.78">D6</text>
            <text x="20.32">D5</text>
            <text x="22.86">D4</text>
            <text x="25.4">D3</text>
            <text x="27.94">D2</text>
            <text x="30.48" fill="#1b7e84">GND</text>
            <text x="33.02">RST</text>
            <text x="35.56" font-size="200%">↓</text>
            <text x="35.56" y="1">RX0</text>
            <text x="38.1" font-size="200%">↑</text>
            <text x="38.1" y="1">TX1</text>
          </g>
          <g transform="translate(1.27 15.5)">
            <text x="2.54">D13</text>
            <text x="5.08">3V3</text>
            <text x="7.62">AREF</text>
            <text x="10.16">A0</text>
            <text x="12.7">A1</text>
            <text x="15.24">A2</text>
            <text x="17.78">A3</text>
            <text x="20.32">A4</text>
            <text x="22.86">A5</text>
            <text x="25.4">A6</text>
            <text x="27.94">A7</text>
            <text x="30.48">5V</text>
            <text x="33.02">RST</text>
            <text x="35.56" fill="#1b7e84">GND</text>
            <text x="38.1">VIN</text>
          </g>
          <g transform="rotate(90)">
            <text x="8.7" y="-22.5">RESET</text>
            <text x="5.6" y="-32.2">TX</text>
            <text x="5.6" y="-30.7" font-size="200%">↓</text>
            <text x="7.6" y="-32.2">RX</text>
            <text x="7.6" y="-30.7" font-size="200%">↑</text>
            <text x="9.6" y="-30.7">ON</text>
            <text x="11.6" y="-30.7">L</text>
          </g>
        </g>

        <!-- MCU -->
        <g id="mcu" transform="rotate(45 -2.978 23.39)">
          <g fill="url(#pins-tqfp-0.5mm)" filter="url(#solderPlate)">
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" />
            <rect x="-2.65" y="-1.975" width="5.3" height="3.95" transform="rotate(90)" />
          </g>
          <rect x="-2.275" y="-2.275" width="4.55" height="4.55" fill="#444" />
          <circle transform="rotate(45)" cx=".012" cy="-2.5" r=".35" fill="#222" />
        </g>

        <!-- pins -->
        <g id="pins" fill="url(#pins-pth-0.75)">
          <g id="pins-pin1" fill="#333" filter="url(#solderPlate)">
            <rect x="${15.5*2.54-.875}" y="${.5*2.54-.875}" width="1.75" height="1.75" />
            <rect x="${15.5*2.54-.875}" y="${6.5*2.54-.875}" width="1.75" height="1.75" />
          </g>
          <rect x="2.54" width="${15*2.54}" height="2.54" />
          <rect x="2.54" y="${6*2.54}" width="${15*2.54}" height="2.54" />
        </g>

        <!-- programming header -->
        <g id="pgm-header" fill="url(#pins-pth-1.00)" stroke="#eee" stroke-width=".1">
          <g id="pgm-pin1" stroke="none" fill="#333" filter="url(#solderPlate)">
            <rect x="${16.5*2.54-.875}" y="${4.5*2.54-.875}" width="1.75" height="1.75" />
          </g>
          <rect x="${15*2.54}" y="${2*2.54}" width="${2*2.54}" height="${3*2.54}" />
        </g>

        <!-- USB mini type B -->
        <g id="usb-mini-b" stroke-width=".1" paint-order="stroke fill">
          <g fill="#333" filter="url(#solderPlate)">
            <rect x=".3" y="3.8" width="1.6" height="9.8" />
            <rect x="5.5" y="3.8" width="1.6" height="9.8" />
            <rect x="7.3" y="7.07" width="1.1" height=".48" />
            <rect x="7.3" y="7.82" width="1.1" height=".48" />
            <rect x="7.3" y="8.58" width="1.1" height=".48" />
            <rect x="7.3" y="9.36" width="1.1" height=".48" />
            <rect x="7.3" y="10.16" width="1.1" height=".48" />
          </g>
          <rect x="-1.4" y="4.8" width="8.9" height="7.8" fill="#999" stroke-width=".26" />
          <rect x="-1.25" y="5" width="8.6" height="7.4" fill="#ccc" stroke="#bbb" />
          <g fill="none" stroke="#333" stroke-width=".26" stroke-linecap="round">
            <path d="m2.6 5.9h-3.3v0.9h3.3m0 3.7h-3.3v0.9h3.3M-0.6 7.6l4.3 0.3v1.5l-4.3 0.3" />
            <path d="m3.3 7.9v1.5" stroke-width="1" stroke-linecap="butt" />
            <path d="m6 6.4v4.5" stroke-width=".35" />
          </g>
        </g>

        <!-- LEDs -->
        <g transform="translate(27.7 5)">
          <use xlink:href="#led-body" />
          ${r&&H`<circle cx="1.3" cy=".55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 7)">
          <use xlink:href="#led-body" />
          ${a&&H`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 9)">
          <use xlink:href="#led-body" />
          ${e&&H`<circle cx="1.3" cy=".55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>
        <g transform="translate(27.7 11)">
          <use xlink:href="#led-body" />
          ${t&&H`<circle cx="1.3" cy=".55" r="1.3" fill="#ffff80" filter="url(#ledFilter)" />`}
        </g>

        <!-- reset button -->
        <g stroke-width=".1" paint-order="fill stroke">
          <rect x="24.3" y="6.3" width="1" height="4.8" filter="url(#solderPlate)" fill="#333" />
          <rect x="23.54" y="6.8" width="2.54" height="3.8" fill="#ccc" stroke="#888" />
          <circle
            id="reset-button"
            cx="24.8"
            cy="8.7"
            r="1"
            fill="#eeb"
            stroke="#777"
            tabindex="0"
            @mousedown=${()=>this.down()}
            @touchstart=${()=>this.down()}
            @mouseup=${()=>this.up()}
            @mouseleave=${()=>this.leave()}
            @touchend=${()=>this.leave()}
            @keydown=${i=>Se.includes(i.key)&&this.down()}
            @keyup=${i=>Se.includes(i.key)&&this.up()}
          />
        </g>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke="#333",this.dispatchEvent(new CustomEvent("button-press",{detail:"reset"})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke="",this.dispatchEvent(new CustomEvent("button-release",{detail:"reset"})))}leave(){this.resetButton.blur(),this.up()}},Et([$()],Je.prototype,"led13",void 0),Et([$()],Je.prototype,"ledRX",void 0),Et([$()],Je.prototype,"ledTX",void 0),Et([$()],Je.prototype,"ledPower",void 0),Et([$()],Je.prototype,"resetPressed",void 0),Et([I0("#reset-button")],Je.prototype,"resetButton",void 0),Je=Et([q("wokwi-arduino-nano")],Je)}),bt,Qe,Wi=_(()=>{E(),W(),X(),B1(),ie(),st(),bt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Qe=class extends G{constructor(){super(...arguments),this.led13=!1,this.ledRX=!1,this.ledTX=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:"A5.2",x:87,y:9,signals:[U(5),ue("SCL")]},{name:"A4.2",x:97,y:9,signals:[U(4),ue("SDA")]},{name:"AREF",x:106,y:9,signals:[]},{name:"GND.1",x:115.5,y:9,signals:[{type:"power",signal:"GND"}]},{name:"13",x:125,y:9,signals:[te("SCK")]},{name:"12",x:134.5,y:9,signals:[te("MISO")]},{name:"11",x:144,y:9,signals:[te("MOSI"),{type:"pwm"}]},{name:"10",x:153.5,y:9,signals:[te("SS"),{type:"pwm"}]},{name:"9",x:163,y:9,signals:[{type:"pwm"}]},{name:"8",x:173,y:9,signals:[]},{name:"7",x:189,y:9,signals:[]},{name:"6",x:198.5,y:9,signals:[{type:"pwm"}]},{name:"5",x:208,y:9,signals:[{type:"pwm"}]},{name:"4",x:217.5,y:9,signals:[]},{name:"3",x:227,y:9,signals:[{type:"pwm"}]},{name:"2",x:236.5,y:9,signals:[]},{name:"1",x:246,y:9,signals:[Ce("TX")]},{name:"0",x:255.5,y:9,signals:[Ce("RX")]},{name:"IOREF",x:131,y:191.5,signals:[]},{name:"RESET",x:140.5,y:191.5,signals:[]},{name:"3.3V",x:150,y:191.5,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"5V",x:160,y:191.5,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"GND.2",x:169.5,y:191.5,signals:[{type:"power",signal:"GND"}]},{name:"GND.3",x:179,y:191.5,signals:[{type:"power",signal:"GND"}]},{name:"VIN",x:188.5,y:191.5,signals:[{type:"power",signal:"VCC"}]},{name:"A0",x:208,y:191.5,signals:[U(0)]},{name:"A1",x:217.5,y:191.5,signals:[U(1)]},{name:"A2",x:227,y:191.5,signals:[U(2)]},{name:"A3",x:236.5,y:191.5,signals:[U(3)]},{name:"A4",x:246,y:191.5,signals:[U(4),ue("SDA")]},{name:"A5",x:255.5,y:191.5,signals:[U(5),ue("SCL")]}]}static get styles(){return me`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }

      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: white;
        outline: none;
      }
    `}render(){let{ledPower:e,led13:t,ledRX:a,ledTX:r}=this;return T`
      <svg
        width="72.58mm"
        height="53.34mm"
        version="1.1"
        viewBox="-4 0 72.58 53.34"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <g id="led-body" fill="#eee">
            <rect x="0" y="0" height="1.2" width="2.6" fill="#c6c6c6" />
            <rect x="0.6" y="-0.1" width="1.35" height="1.4" stroke="#aaa" stroke-width="0.05" />
          </g>
        </defs>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${B0}

        <pattern id="pin-male" width="2.54" height="4.80" patternUnits="userSpaceOnUse">
          <rect ry="0.3" rx="0.3" width="2.12" height="4.80" fill="#565656" />
          <ellipse cx="1" cy="1.13" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
          <ellipse cx="1" cy="3.67" rx="0.5" ry="0.5" fill="#aaa"></ellipse>
        </pattern>

        <pattern id="mcu-leads" width="2.54" height="0.508" patternUnits="userSpaceOnUse">
          <path
            d="M 0.254,0 C 0.114,0 0,0.114 0,0.254 v 0 c 0,0.139 0,0.253 0,0.253 h 1.523 c 0,0 0,-0.114 0,-0.253 v 0 C 1.523,0.114 1.409,0 1.269,0 Z"
            fill="#ddd"
          />
        </pattern>

        <!-- PCB -->
        <path
          d="m0.999 0a1 1 0 0 0-0.999 0.999v51.34a1 1 0 0 0 0.999 0.999h64.04a1 1 0 0 0 0.999-0.999v-1.54l2.539-2.539v-32.766l-2.539-2.539v-11.43l-1.524-1.523zm14.078 0.835h0.325l0.212 0.041h0l0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.017 0.042 0.097 0.234 0.01 0.023 0.050 0.252 0.013 0.066v0.325l-0.063 0.318-0.040 0.097-0.083 0.202-0 0.001-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.106-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.001-0.083-0.202-0.040-0.097-0.063-0.318v-0.325l0.013-0.066 0.050-0.252 0.01-0.023 0.097-0.234 0.017-0.042 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm50.799 15.239h0.325l0.212 0.042 0.105 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.180 0.270 0.014 0.035 0.110 0.264 0.01 0.051 0.053 0.267v0.325l-0.03 0.152-0.033 0.166-0.037 0.089-0.079 0.191-0 0.020-0.180 0.270-0.229 0.229-0.270 0.180-0.071 0.029-0.228 0.094-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.106-0.021-0.228-0.094-0.071-0.029-0.270-0.180-0.229-0.229-0.180-0.270-0 -0.020-0.079-0.191-0.036-0.089-0.033-0.166-0.030-0.152v-0.325l0.053-0.267 0.010-0.051 0.109-0.264 0.014-0.035 0.180-0.270 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021zm0 27.94h0.325l0.180 0.036 0.138 0.027 0.212 0.087 0.058 0.024 0.029 0.012 0.270 0.180 0.229 0.229 0.180 0.270 0.124 0.300 0.063 0.319v0.325l-0.063 0.318-0.124 0.300-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.021-0.212 0.042h-0.325l-0.212-0.042-0.105-0.021-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.124-0.300-0.063-0.318v-0.325l0.063-0.319 0.124-0.300 0.180-0.270 0.229-0.229 0.270-0.180 0.029-0.012 0.058-0.024 0.212-0.087 0.137-0.027zm-52.07 5.080h0.325l0.212 0.041 0.106 0.021 0.300 0.124 0.270 0.180 0.229 0.229 0.121 0.182 0.058 0.087h0l0.114 0.275 0.01 0.023 0.063 0.318v0.325l-0.035 0.179-0.027 0.139-0.01 0.023-0.114 0.275h-0l-0.180 0.270-0.229 0.229-0.270 0.180-0.300 0.124-0.106 0.020-0.212 0.042h-0.325l-0.212-0.042-0.105-0.020-0.300-0.124-0.270-0.180-0.229-0.229-0.180-0.270-0.114-0.275-0.01-0.023-0.027-0.139-0.036-0.179v-0.325l0.063-0.318 0.01-0.023 0.114-0.275 0.058-0.087 0.121-0.182 0.229-0.229 0.270-0.180 0.300-0.124 0.105-0.021z"
          fill="#2b6b99"
        />

        <!-- reset button -->
        <rect x="3.816" y="1.4125" width="6.2151" height="6.0268" fill="#9b9b9b" />
        <g fill="#e6e6e6">
          <rect x="2.1368" y="1.954" width="1.695" height=".84994" />
          <rect x="2.121" y="3.8362" width="1.695" height=".84994" />
          <rect x="2.0974" y="5.8608" width="1.695" height=".84994" />
          <rect x="10.031" y="6.0256" width="1.695" height=".84994" />
          <rect x="10.008" y="1.9528" width="1.695" height=".84994" />
        </g>
        <circle
          id="reset-button"
          cx="6.9619"
          cy="4.5279"
          r="1.5405"
          fill="#960000"
          stroke="#777"
          stroke-width="0.15"
          tabindex="0"
          @mousedown=${()=>this.down()}
          @touchstart=${()=>this.down()}
          @mouseup=${()=>this.up()}
          @mouseleave=${()=>this.leave()}
          @touchend=${()=>this.leave()}
          @keydown=${i=>Se.includes(i.key)&&this.down()}
          @keyup=${i=>Se.includes(i.key)&&this.up()}
        />

        <!-- USB Connector -->
        <g style="fill:#b3b2b2;stroke:#b3b2b2;stroke-width:0.010">
          <ellipse cx="3.84" cy="9.56" rx="1.12" ry="1.03" />
          <ellipse cx="3.84" cy="21.04" rx="1.12" ry="1.03" />
          <g fill="#000">
            <rect width="11" height="11.93" x="-0.05" y="9.72" rx="0.2" ry="0.2" opacity="0.24" />
          </g>
          <rect x="-4" y="9.37" height="11.85" width="14.46" />
          <rect x="-4" y="9.61" height="11.37" width="14.05" fill="#706f6f" />
          <rect x="-4" y="9.71" height="11.17" width="13.95" fill="#9d9d9c" />
        </g>

        <!-- Power jack -->
        <g stroke-width=".254" fill="black">
          <path
            d="m-2.58 48.53v2.289c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-2.289z"
            fill="#252728"
            opacity=".3"
          />
          <path
            d="m11.334 42.946c0-0.558-0.509-1.016-1.132-1.016h-10.043v9.652h10.043c0.622 0 1.132-0.457 1.132-1.016z"
            opacity=".3"
          />
          <path
            d="m-2.072 40.914c-0.279 0-0.507 0.204-0.507 0.454v8.435c0 0.279 0.228 0.507 0.507 0.507h1.722c0.279 0 0.507-0.228 0.507-0.507v-8.435c0-0.249-0.228-0.454-0.507-0.454z"
          />
          <path
            d="m-2.58 48.784v1.019c0 0.279 0.228 0.508 0.508 0.508h1.722c0.279 0 0.508-0.228 0.508-0.508v-1.019z"
            opacity=".3"
          />
          <path
            d="m11.334 43.327c0.139 0 0.254 0.114 0.254 0.254v4.064c0 0.139-0.114 0.254-0.254 0.254"
          />
          <path
            d="m11.334 42.438c0-0.558-0.457-1.016-1.016-1.016h-10.16v8.382h10.16c0.558 0 1.016-0.457 1.016-1.016z"
          />
          <path
            d="m10.064 49.804h-9.906v-8.382h1.880c-1.107 0-1.363 1.825-1.363 3.826 0 1.765 1.147 3.496 3.014 3.496h6.374z"
            opacity=".3"
          />
          <rect x="10.064" y="41.422" width=".254" height="8.382" fill="#ffffff" opacity=".2" />
          <path
            d="m10.318 48.744v1.059c0.558 0 1.016-0.457 1.016-1.016v-0.364c0 0.313-1.016 0.320-1.016 0.320z"
            opacity=".3"
          />
        </g>

        <!-- Pin Headers -->
        <g transform="translate(17.497 1.27)">
          <rect width="${.38+2.54*10}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(44.421 1.27)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(26.641 49.53)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)"></rect>
        </g>
        <g transform="translate(49.501 49.53)">
          <rect width="${.38+2.54*6}" height="2.54" fill="url(#pins-female)"></rect>
        </g>

        <!-- MCU -->
        <g>
          <path
            d="m64.932 41.627h-36.72c-0.209 0-0.379-0.170-0.379-0.379v-8.545c0-0.209 0.170-0.379 0.379-0.379h36.72c0.209 0 0.379 0.170 0.379 0.379v8.545c0 0.209-0.169 0.379-0.379 0.379z"
            fill="#292c2d"
          />
          <path
            d="m65.019 40.397c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.025-0.507-0.254v-6.338c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            opacity=".3"
          />
          <path
            d="m65.019 40.016c0 0.279-0.228 0.508-0.508 0.508h-35.879c-0.279 0-0.507 0.448-0.507-0.508v-6.084c0-0.279 0.228-0.508 0.507-0.508h35.879c0.279 0 0.508 0.228 0.508 0.508z"
            fill="#3c4042"
          />
          <rect
            transform="translate(29.205, 32.778)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <rect
            transform="translate(29.205, 41.159) scale(1 -1)"
            fill="url(#mcu-leads)"
            height="0.508"
            width="35.56"
          ></rect>
          <g fill="#252728">
            <circle cx="33.269" cy="36.847" r="1" />
            <circle cx="59.939" cy="36.847" r="1" />
            <path d="M65 38.05a1.13 1.13 0 010-2.26v2.27z" />
          </g>
        </g>

        <!-- Programming Headers -->
        <g transform="translate(14.1 4.4)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <g transform="translate(63 27.2) rotate(270 0 0)">
          <rect width="7" height="4.80" fill="url(#pin-male)" />
        </g>

        <!-- LEDs -->
        <g transform="translate(57.3, 16.21)">
          <use xlink:href="#led-body" />
          ${e&&H`<circle cx="1.3" cy="0.55" r="1.3" fill="#80ff80" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff">
          <tspan x="60.88" y="17.5">ON</tspan>
        </text>

        <g transform="translate(26.87,11.69)">
          <use xlink:href="#led-body" />
          ${t&&H`<circle cx="1.3" cy="0.55" r="1.3" fill="#ff8080" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 16.2)">
          <use xlink:href="#led-body" />
          ${r&&H`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <g transform="translate(26.9, 18.5)">
          <use xlink:href="#led-body" />
          ${a&&H`<circle cx="0.975" cy="0.55" r="1.3" fill="yellow" filter="url(#ledFilter)" />`}
        </g>

        <text fill="#fff" style="text-anchor: end">
          <tspan x="26.5" y="13">L</tspan>
          <tspan x="26.5" y="17.5">TX</tspan>
          <tspan x="26.5" y="19.8">RX</tspan>
          <tspan x="26.5" y="20">&#160;</tspan>
        </text>

        <!-- Pin Labels -->
        <rect x="28.27" y="10.34" width="36.5" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="40.84" y="9.48">DIGITAL (PWM ~)</tspan>
        </text>
        <text
          transform="translate(22.6 4) rotate(270 0 0)"
          fill="#fff"
          style="font-size: 2px; text-anchor: end; font-family: monospace"
        >
          <tspan x="0" dy="2.54">AREF</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">13</tspan>
          <tspan x="0" dy="2.54">12</tspan>
          <tspan x="0" dy="2.54">~11</tspan>
          <tspan x="0" dy="2.54">~10</tspan>
          <tspan x="0" dy="2.54">~9</tspan>
          <tspan x="0" dy="2.54">8</tspan>
          <tspan x="0" dy="4.08">7</tspan>
          <tspan x="0" dy="2.54">~6</tspan>
          <tspan x="0" dy="2.54">~5</tspan>
          <tspan x="0" dy="2.54">4</tspan>
          <tspan x="0" dy="2.54">~3</tspan>
          <tspan x="0" dy="2.54">2</tspan>
          <tspan x="0" dy="2.54">TX→1</tspan>
          <tspan x="0" dy="2.54">RX←0</tspan>
          <tspan x="0" dy="2.54">&#160;</tspan>
        </text>

        <rect x="33.90" y="42.76" width="12.84" height="0.16" fill="#fff"></rect>
        <rect x="49.48" y="42.76" width="14.37" height="0.16" fill="#fff"></rect>
        <text fill="#fff" style="font-weight: 900">
          <tspan x="41" y="44.96">POWER</tspan>
          <tspan x="53.5" y="44.96">ANALOG IN</tspan>
        </text>
        <text transform="translate(29.19 49) rotate(270 0 0)" fill="#fff" style="font-weight: 700">
          <tspan x="0" dy="2.54">IOREF</tspan>
          <tspan x="0" dy="2.54">RESET</tspan>
          <tspan x="0" dy="2.54">3.3V</tspan>
          <tspan x="0" dy="2.54">5V</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">GND</tspan>
          <tspan x="0" dy="2.54">Vin</tspan>
          <tspan x="0" dy="4.54">A0</tspan>
          <tspan x="0" dy="2.54">A1</tspan>
          <tspan x="0" dy="2.54">A2</tspan>
          <tspan x="0" dy="2.54">A3</tspan>
          <tspan x="0" dy="2.54">A4</tspan>
          <tspan x="0" dy="2.54">A5</tspan>
        </text>

        <!-- Logo -->
        <path
          style="fill:none;stroke:#fff;stroke-width:1.03"
          d="m 34.21393,12.01079 c -1.66494,-0.13263 -3.06393,1.83547 -2.37559,3.36182 0.66469,1.65332 3.16984,2.10396 4.36378,0.77797 1.15382,-1.13053 1.59956,-2.86476 3.00399,-3.75901 1.43669,-0.9801 3.75169,-0.0547 4.02384,1.68886 0.27358,1.66961 -1.52477,3.29596 -3.15725,2.80101 -1.20337,-0.27199 -2.06928,-1.29866 -2.56193,-2.37788 -0.6046,-1.0328 -1.39499,-2.13327 -2.62797,-2.42367 -0.2191,-0.0497 -0.44434,-0.0693 -0.66887,-0.0691 z"
        />
        <path
          style="fill:none;stroke:#fff;stroke-width:0.56"
          d="m 39.67829,14.37519 h 1.75141 m -0.89321,-0.8757 v 1.7514 m -7.30334,-0.8757 h 2.10166"
        />
        <text x="31" y="20.2" style="font-size:2.8px;font-weight:bold;line-height:1.25;fill:#fff">
          ARDUINO
        </text>

        <rect
          style="fill:none;stroke:#fff;stroke-width:0.1;stroke-dasharray:0.1, 0.1"
          width="11"
          height="5.45"
          x="45.19"
          y="11.83"
          rx="1"
          ry="1"
        />

        <text x="46.5" y="16" style="font-size:5px; line-height:1.25" fill="#fff">UNO</text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke="#333",this.dispatchEvent(new CustomEvent("button-press",{detail:"reset"})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke="",this.dispatchEvent(new CustomEvent("button-release",{detail:"reset"})))}leave(){this.resetButton.blur(),this.up()}},bt([$()],Qe.prototype,"led13",void 0),bt([$()],Qe.prototype,"ledRX",void 0),bt([$()],Qe.prototype,"ledTX",void 0),bt([$()],Qe.prototype,"ledPower",void 0),bt([$()],Qe.prototype,"resetPressed",void 0),bt([I0("#reset-button")],Qe.prototype,"resetButton",void 0),Qe=bt([q("wokwi-arduino-uno")],Qe)}),et,Nr,zr,T0,L0,Tl,Ll,Te,Xi=_(()=>{E(),W(),X(),xt(),et=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Nr=60,zr=77,T0=9,L0=4.7,Tl=9,Ll=5,Te=class extends G{constructor(){super(...arguments),this.outerHandLength=30,this.outerHandAngle=0,this.outerHandColor="gold",this.outerHandShape="plain",this.innerHandLength=30,this.innerHandAngle=0,this.innerHandColor="silver",this.innerHandShape="plain",this.handMap={outerPlainHand:e=>({xOff:T0,yOff:T0,path:`m 0 0 c 0 5 4 9 9 9 c 3.3 0 6.1 -1.7 7.7 -4.3 h 24.9 h ${e} c 1.4 -1.5 1.9 -3.6 1.8 -4.7 c 0 -1.4 -0.4 -3.2 -1.9 -4.6 h -${e} h -24.8 c -1.6 -2.7 -4.5 -4.4 -7.8 -4.4 c -5 0 -9 4.1 -9 9 z m 3.5 0 c 0 -3 2.4 -5.4 5.5 -5.4 s 5.5 2.4 5.5 5.4 s -2.5 5.4 -5.5 5.4 s -5.5 -2.4 -5.5 -5.4 z`}),outerArrowHand:e=>({xOff:T0,yOff:T0,path:`m 0 0 c 0 5 4 9 9 9 c 3.89 0 7.16 -2.42 8.43 -5.85 c 0.3 -0.58 0.78 -1.16 1.27 -1.45 c 0.6 -0.3 1.29 -0.4 1.99 -0.2 c 0 0 0 0 0 0 h 0.01 l 0.9 3.3 h 20 l ${e} -4.7 l -${e} -4.9 h -20.138 l -0.9 3.3 c -0.7 0.2 -1.4 0.1 -2 -0.2 c -0.6 -0.3 -1.1 -0.8 -1.3 -1.5 c 0 0 -0.01 0.02 -0.02 0.02 c -1.38 -3.72 -4.38 -5.72 -8.38 -5.72 c -5 0 -9 4 -9 9 z m 3.5 0 c 0 -3.1 2.5 -5.5 5.5 -5.5 s 5.5 2.5 5.5 5.5 s -2.5 5.5 -5.5 5.5 s -5.5 -2.5 -5.5 -5.5 z`}),outerOrnateHand:()=>({xOff:Tl,yOff:Tl,path:"m 0 0 c 0 5 4 9 9 9 c 4.951 0.028 9.683 -3.101 9.6 -7.6 c 0 0 1.1 1.4 3.3 1.2 c -0.2 1 0.3 1.2 0.3 1.2 c 0.6 -1.5 6.4 -6.3 8.6 -0.3 c -3.1 -0.3 -1.8 3.8 0.5 1.6 c 0 0 0.9 2.3 4 2.1 c -0.8 1.7 3.1 2.1 1.7 -0.4 c 0 0 2.7 -1 2.3 -3.9 c 0 0 0.8 0.6 2.6 0.6 c 2.7 0.2 6.2 -3.7 16 -2.9 l 0.6 -0.7 l -0.6 -0.8 c -8.9 0.7 -13 -2.3 -16 -3 c -1.9 0 -2.5 0.8 -2.5 0.8 c 0 0 0.3 -2.6 -2.5 -4.1 c 0.8 -0.8 0 -1.6 -0.8 -1.6 c -0.5 0 -1 0.4 -0.8 1.5 c 0 0 -2.8 -0.8 -4 2.1 c 0 0 -1.4 -2 -2.5 0.3 c 0.2 0.5 0 0.9 0.8 1.2 c 0.2 0.3 1.2 -0.2 1.2 -0.2 c 0 0 -0.6 3.2 -3.9 3 c 0 0 -2.7 0.1 -4.8 -3.3 c -0.3 0.5 -0.3 0.7 -0.3 0.7 v 0.7 c 0 0 -2.1 -0.4 -3.4 1.2 c -0.06 -4.37 -4.449 -7.347 -9.41 -7.385 c -5 0 -9 4 -9 9 z m 44 -2.2 c 2.1 1.2 4.1 1.5 4.1 1.5 c -0.4 0.7 -0.5 0.7 0 1.6 c 0 0 -2.6 0.2 -4.1 1.4 c 0 0 0.2 -1.7 -0.6 -2.2 c 1 -0.6 0.6 -2.2 0.6 -2.2 z m -2.3 -0.5 c 1.3 0.1 1.6 1.1 1.6 1.1 c 0.1 0.4 -1.2 0.8 -1.1 1.1 l 0.3 0.5 l -0.2 0.6 c 0 0.3 0.6 0.4 1.2 1 c -0.5 0.6 -0.5 1.3 -2.1 1.3 c -1.1 0 -3.1 -2.5 -4.2 -2.9 c 1.1 -0.1 2.5 -2.8 4.5 -2.8 z m -10.8 0.9 c 0.5 1 2 1.9 2 1.9 c -1.4 0.7 -2 1.7 -2 1.7 c -1 -1.2 -2.2 -1.9 -2.2 -1.9 c 1.3 -0.6 2.2 -1.8 2.2 -1.8 z m -10.1 0.4 c 1.4 0 1.5 1.1 3.656 1.552 c -2 0.3 -2.4 1.5 -3.6 1.4 c -1.5 -0.1 -1.6 -1.3 -1.6 -1.3 c 0 0 -0.2 -1.5 1.6 -1.6 c 0 0 0 0 0.1 0 z m 14.1 2.1 c 3.1 0.1 3.1 3.2 3.1 3.2 c -0.3 1.7 -2.5 2.6 -2.5 2.6 c -2.5 0.2 -3.3 -1.5 -3.3 -1.5 c 0 0 1.4 0.6 1.8 -1 c -0.4 -2 -2.2 -0.8 -2.2 -0.8 c 0.3 -2.3 3 -2.5 3 -2.5 z"}),innerPlainHand:e=>({xOff:L0,yOff:L0,path:`m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.3 0 1.3 0 2.4 -0.4 h 2 h 27.7 h ${e} c 1.2 -1.2 1.8 -3.3 1.8 -4.3 c 0 -1 -0.7 -3.3 -1.9 -4.2 h -${e} h -27.7 h -1.9 c -0.2 0 -1.3 -0.5 -2.6 -0.5 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z`}),innerArrowHand:e=>({xOff:L0,yOff:L0,path:`m 0 0 c 0 2.6 2.1 4.7 4.7 4.7 c 1.37 0 2.59 -0.59 3.44 -1.52 c 0.7 -0.7 1.5 -1.2 2.5 -1.5 s 2 -0.3 2.9 -0.1 l 0.46 3.37 l ${e}.44 -4.96 l -${e}.34 -5.03 l -0.75 3.53 c -0.81 0.1 -1.81 0.1 -2.71 -0.2 c -1 -0.3 -1.8 -0.8 -2.5 -1.5 c -0.86 -0.93 -2.08 -1.52 -3.44 -1.52 c -2.6 0 -4.7 2.1 -4.7 4.7 z m 2.7 0 c 0 -1.1 0.9 -2 2 -2 s 2 0.9 2 2 s -0.9 2 -2 2 s -2 -0.9 -2 -2 z`}),innerOrnateHand:()=>({xOff:Ll,yOff:Ll,path:"m 0 0 c 0 5 5 5 5 5 c 5 0 4.6565 -5.696 5 -2.6 l 0.028 1.101 l 1.4525 0.016 l 0.55 -1.5 c 0 0 1.05 1.55 3.3 1.75 c 2.35 0.05 3.2 -0.85 3.2 -0.85 l 0.05 0.75 l 0.95 -0.05 l -0.05 1 l 4 -2.4 c 0.4 1.35 1.75 1.5 1.75 1.5 c 0.65 0.1 1.85 -0.95 1.85 -0.95 l 0.7 1.45 l 1 -1.75 l 1 1 l 0.35 -1.45 c 2.4 1.45 4.15 1.2 4.15 1.2 c 2.95 -0.1 3.9 -1.05 6.6 -1.95 c 4.85 -0.7 10.3 -0.1 10.3 -0.1 l -0.25 1.65 l 3.85 -1.45 l 15.2 -0.3 l 0.45 -0.4 l -0.55 -0.4 l -15.4 -0.25 l -3.6 -1.55 l 0.4 1.8 c 0 0 -4.75 -0.85 -10.1 -0.25 l -0.25 -1.05 l -1.05 0.85 c 0 0 0.45 -2.2 0.25 -3.8 c -1.15 2.55 -1.95 6.25 -6.45 6.3 c -4.4 -0.35 -5.7 -4.05 -5.7 -4.05 l -0.45 1 l -0.5 -0.5 l -0.55 0.75 c 0 0 -0.85 -0.6 -2.35 -0.75 c -1.85 0.15 -2.35 0.45 -2.35 0.45 l -0.25 -1.45 l -1.2 1.25 l -0.5 -0.8 l -1.05 1.05 l -0.6 -0.85 c -0.6 -0.45 -1.15 -0.55 -1.75 -0.3 c 0 0 -0.6 0.25 -0.8 0.75 c 0 0 -0.45 -0.7 -1.2 -0.85 c -0.75 -0.05 -2.3 1.3 -2.3 1.3 l -0.6175 -2.289 l -1.469 -0.032 l -0.0165 1.2265 c -0.3785 2.4515 0.0485 -3.212 -5.036 -3.228 c -4 0 -5.004 2.518 -5 5 z m 13.25 -1.2 c 0 0 0.15 1.3 1.05 1.3 c 0 0 0.5 -0.25 0.7 -0.8 c 0 0 0.35 0.85 0.75 0.9 c 0.9 -0.1 0.85 -1.25 1.15 -1.3 c 0 0 0.9 0.35 0.9 2.15 c 0 0 -0.6 1.7 -3 1.65 c 0 0 -2.05 -0.15 -2.55 -1.95 c 0 0 -0.15 -1.5 0.95 -2 z m 10.5 0.55 c 1.05 0 1.4 0.25 1.4 0.25 c 0.75 0.45 1 1.2 1 1.2 c 0.05 1.6 -0.85 1.55 -1.65 1.6 c 0 0 -0.95 -0.35 -1.3 -1.35 l -3.1 1.75 c 0 0 0.45 -2.5 2.8 -3.45 c 0.35 -0.05 0.6 -0.05 0.85 -0.05 z"})}}get pinInfo(){let e=t=>({x:45,y:(28.9+t*2.54)*3.78});return[{name:"A1-",...e(0),number:1,signals:[]},{name:"A1+",...e(1),number:2,signals:[]},{name:"B1+",...e(2),number:3,signals:[]},{name:"B1-",...e(3),number:4,signals:[]},{name:"A2-",...e(4),number:5,signals:[]},{name:"A2+",...e(5),number:6,signals:[]},{name:"B2+",...e(6),number:7,signals:[]},{name:"B2-",...e(7),number:8,signals:[]}]}cap(e){return e.charAt(0).toUpperCase()+e.slice(1)}constrain(e,t,a){return Math.max(t,Math.min(e,a))}handPath(e,t,a){let r=this.handMap[e+this.cap(t)+"Hand"];return r===void 0&&(r=this.handMap[e+"PlainHand"]),r(a)}render(){let e=this.constrain(this.innerHandLength,20,70),t=this.constrain(this.outerHandLength,20,70),a=this.handPath("inner",this.innerHandShape,e),r=this.handPath("outer",this.outerHandShape,t),i=Nr,n=zr;return T` <svg
      xmlns="http://www.w3.org/2000/svg"
      width="56mm"
      height="67.5mm"
      viewBox="0 0 212 255"
    >
      <defs>
        <style>
          .cls-1 {
            fill: #939598;
          }
          .cls-2 {
            fill: #d2d2d2;
          }
          .cls-3 {
            fill: #808285;
          }
          .cls-4 {
            fill: #ed1f24;
          }
          .cls-5 {
            fill: #70bf44;
          }
          .cls-6 {
            fill: #414042;
          }
          .cls-h {
            fill: 'blue';
            stroke: #000;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 0.1px;
            transform-box: fill-box;
          }
        </style>
        <linearGradient id="hole-gradient">
          <stop stop-color="#4f4f4f" offset="-25%" />
          <stop stop-color="grey" offset="75%" />
        </linearGradient>
      </defs>
      <g transform="translate(45 30)">
        <!-- pins - translate to top of base, between holes -->
        <g transform="scale(${3.78}) translate(2 20.5) ">
          <path id="pin-1" class="cls-3" d="m 0 0 h -2 c -0.5 0.5 -0.5 0.5 0 1 h 2 z" />
          <use href="#pin-1" y="2.54" />
          <use href="#pin-1" y="5.08" />
          <use href="#pin-1" y="7.62" />
          <use href="#pin-1" y="10.16" />
          <use href="#pin-1" y="12.70" />
          <use href="#pin-1" y="15.24" />
          <use href="#pin-1" y="17.78" />
        </g>

        <!-- scaled body -->
        <g>
          <!-- base -->
          <path
            class="cls-6"
            d="m 42.81 0 c -21.15 6.64 -37 25.23 -39.61 47.87 c -1.87 1.6 -3.08 3.95 -3.08 6.61 c 0 2.67 1.21 5.01 3.08 6.61 c 0.33 2.84 0.89 5.6 1.63 8.31 l 0 88.29 c -0.69 2.57 -1.23 5.2 -1.56 7.89 c -1.97 1.6 -3.27 4.01 -3.27 6.76 c 0 2.75 1.25 5.09 3.19 6.69 c 2.49 22.4 17.95 40.81 38.68 47.73 l 36.12 0 c 20.57 -6.87 35.96 -25.09 38.63 -47.27 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -0.35 -2.91 -0.93 -5.73 -1.71 -8.49 l 0 -87.35 c 0.77 -2.76 1.35 -5.59 1.71 -8.49 c 2.08 -1.6 3.44 -4.08 3.44 -6.89 c 0 -2.81 -1.36 -5.31 -3.44 -6.89 c -2.72 -22.52 -18.52 -40.96 -39.57 -47.59 l -34.23 0 z"
          />

          <!-- ribs -->
          <g>
            <path
              class="cls-3"
              d="M 62.89 0.01 l -5.96 0 l 0 29.99 c -1.17 0.25 -2.26 0.67 -3.32 1.17 l -13.17 -16.82 c -1.008 -1.717 -2.824 -3.461 -4.943 -2.697 c -1.398 0.505 -1.946 1.096 -1.423 4.207 l 0.006 0.01 l 14.77 18.86 c -1.36 1.51 -2.4 3.27 -3.06 5.22 l -39.71 -4.28 c -0.67 1.89 -1.24 3.82 -1.69 5.8 l 40.6 4.37 c 0.06 1.19 0.28 2.33 0.61 3.43 l -40.79 22.6 l 0 6.81 l 18.6 -10.32 l 0 42.07 l -18.6 0 l 0 5.96 l 18.6 0 l 0 41.9 l -18.58 -10.36 l 0 6.82 l 40.81 22.72 c -0.36 1.13 -0.59 2.32 -0.67 3.54 l -40.64 4.56 c 0.46 1.98 1.03 3.91 1.7 5.8 l 39.7 -4.45 c 0.64 1.91 1.64 3.61 2.94 5.11 l -14.06 18.38 l 0.04 0.04 c -0.34 0.51 -0.58 1.1 -0.58 1.75 c 0 1.77 1.44 3.2 3.2 3.2 c 1.6 0 2.88 -1.2 3.1 -2.75 l 13 -17 c 1.12 0.56 2.3 1.03 3.56 1.3 l 0 29.53 l 5.96 0 l 0 -29.44 c 1.35 -0.24 2.63 -0.68 3.83 -1.27 l 13.25 16.92 c 0.24 1.52 1.51 2.71 3.11 2.71 c 1.77 0 3.2 -1.44 3.2 -3.2 c 0 -1.05 -0.53 -1.95 -1.32 -2.52 l 0.13 -0.11 l -13.6 -17.37 c 1.31 -1.47 2.34 -3.16 3 -5.04 l 39.34 4.24 c 0.66 -1.89 1.24 -3.83 1.69 -5.8 l -40.17 -4.33 c -0.07 -1.4 -0.34 -2.74 -0.76 -4.02 l 40.33 -22.37 l 0 -6.81 l -18.8 10.42 l 0 -90.26 l 18.8 10.46 l 0 -6.81 l -40.27 -22.41 c 0.34 -1.08 0.56 -2.22 0.66 -3.39 l 40.22 -4.51 c -0.45 -1.97 -1.04 -3.9 -1.69 -5.8 l -39.25 4.4 c -0.7 -2.12 -1.82 -4.05 -3.31 -5.65 l 13 -17.01 c 1.16 -0.48 1.99 -1.63 1.99 -2.96 c 0 -1.78 -1.44 -3.2 -3.2 -3.2 c -1.08 0 -1.99 0.57 -2.58 1.38 l -0.02 -0.02 l -14.02 18.33 c -1.12 -0.51 -2.32 -0.89 -3.56 -1.12 l 0 -29.91 z m 27.27 116.38 l 0 45.41 l -18.53 10.28 c -2.23 -2.57 -5.27 -4.4 -8.75 -5.03 l 0 -38.57 c 6.17 -1.12 11.05 -5.93 12.24 -12.09 z m -45 0 c 1.16 6 5.81 10.74 11.77 12.01 l 0 38.72 c -3.37 0.72 -6.28 2.59 -8.42 5.13 l -18.66 -10.38 l 0 -45.5 l 15.31 0 z m -15.31 -5.96 l 0 -45.63 l 18.51 -10.27 c 2.15 2.64 5.12 4.58 8.57 5.31 l 0 2.56 c -7.02 1.37 -12.33 7.55 -12.33 14.97 c 0 7.43 5.31 13.62 12.33 14.98 l 0 6.2 c -5.9 1.26 -10.56 5.93 -11.76 11.88 z m 45.26 0 c -1.24 -6.1 -6.1 -10.84 -12.23 -11.95 l 0 -6.13 c 6.99 -1.4 12.27 -7.58 12.27 -14.98 c 0 -7.4 -5.27 -13.57 -12.27 -14.97 l 0 -2.49 c 3.57 -0.66 6.67 -2.56 8.91 -5.23 l 18.36 10.23 l 0 45.52 l -15.06 0 z"
            />
          </g>

          <!-- holes -->
          <g>
            <g>
              <circle cx="4" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="4" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="4" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="54.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="54.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
            <g>
              <circle cx="115" cy="172.25" r="6.5" class="cls-1" />
              <circle cx="115" cy="172.25" r="3.25" fill="url(#hole-gradient)" />
            </g>
          </g>

          <!-- outer ('hours') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                translate(${i} ${n+r.yOff})   
                rotate(${270+this.outerHandAngle}) 
                translate(-${r.xOff}, -${r.yOff})"
              fill="${this.outerHandColor}"
              d="${r.path}"
            />
          </g>

          <!-- inner ('minutes') hand -->
          <g>
            <path
              class="cls-h"
              transform="
                  translate(${i} ${n+a.yOff})
                  rotate(${270+this.innerHandAngle}) 
                  translate(-${a.xOff}, -${a.yOff})"
              fill="${this.innerHandColor}"
              d="${a.path}"
            />
          </g>
        </g>
      </g>
    </svg>`}},et([$()],Te.prototype,"outerHandLength",void 0),et([$({type:Number})],Te.prototype,"outerHandAngle",void 0),et([$()],Te.prototype,"outerHandColor",void 0),et([$()],Te.prototype,"outerHandShape",void 0),et([$()],Te.prototype,"innerHandLength",void 0),et([$({type:Number})],Te.prototype,"innerHandAngle",void 0),et([$()],Te.prototype,"innerHandColor",void 0),et([$()],Te.prototype,"innerHandShape",void 0),Te=et([q("wokwi-biaxial-stepper")],Te)}),T1,i0,Ki=_(()=>{E(),W(),X(),ie(),T1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},i0=class extends G{constructor(){super(...arguments),this.led1=!1,this.led2=!1,this.pinInfo=[{name:"AOUT",y:11,x:0,number:1,signals:[]},{name:"GND",y:20.5,x:0,number:2,signals:[Ne()]},{name:"VCC",y:30.5,x:0,number:3,signals:[ze()]},{name:"DOUT",y:40.5,x:0,number:4,signals:[]}]}render(){let{led2:e,led1:t}=this;return T`
      <svg
        width="37.056mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 140 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 0h-113v50.4h113zm-84.3 16.8c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />
        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />

        <!-- Chip -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <!-- Potentiometer -->
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LED2 -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&H`<circle cx="56" cy="4" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${t&&H`<circle cx="56" cy="47" r="5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
        </text>

        <text
          transform="rotate(90 92.4 -43.2)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="3.60"
        >
          L2
        </text>

        <text
          transform="rotate(90 92.4 -.394)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.72px"
          x="137.13"
          y="46.38"
        >
          L1
        </text>

        <!-- Microphone -->
        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 27.8c0-0.622-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="29.3" r="1.14" fill="#3b3838" />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <path
          d="m118 19.2c0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66v3.03c0 0.621 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686 0.622 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66z"
          fill="#f8f3e9"
        />
        <circle cx="115" cy="20.7" r="1.14" fill="#3b3838" />
        <path
          d="m139 9.6h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04v28.8c0 0.391 0.155 0.766 0.432 1.04 0.276 0.277 0.651 0.432 1.04 0.432h16.2z"
          fill="#e1e0da"
        />
        <rect x="139" y="9.6" width="1.55" height="31.8" fill="#3b3838" />
        <path
          d="m121 29.3 17.7-3.26v-16.5h-16.2c-0.391 0-0.766 0.155-1.04 0.431-0.277 0.277-0.432 0.652-0.432 1.04z"
          fill="#f3f0f4"
        />
        <path
          d="m121 28.5h-4.93c-0.21 0-0.411 0.083-0.56 0.232-0.148 0.148-0.231 0.349-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m121 20h-4.93c-0.21 0-0.411 0.084-0.56 0.232-0.148 0.148-0.231 0.35-0.231 0.559v0.022c0 0.21 0.083 0.411 0.231 0.559 0.149 0.149 0.35 0.232 0.56 0.232h4.93z"
          fill="#afafaf"
        />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `}},T1([$()],i0.prototype,"led1",void 0),T1([$()],i0.prototype,"led2",void 0),i0=T1([q("wokwi-big-sound-sensor")],i0)}),Gl,G0,Yi=_(()=>{E(),W(),X(),Gl=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},G0=class extends G{constructor(){super(...arguments),this.hasSignal=!1,this.pinInfo=[{name:"1",x:27,y:84,signals:[]},{name:"2",x:37,y:84,signals:[]}]}static get styles(){return me`
      :host {
        display: inline-block;
      }

      .buzzer-container {
        display: flex;
        flex-direction: column;
        width: 75px;
      }

      .music-note {
        position: relative;
        left: 40px;
        animation-duration: 1.5s;
        animation-name: animate-note;
        animation-iteration-count: infinite;
        animation-timing-function: linear;
        transform: scale(1.5);
        fill: blue;
        offset-path: path(
          'm0 0c-0.9-0.92-1.8-1.8-2.4-2.8-0.56-0.92-0.78-1.8-0.58-2.8 0.2-0.92 0.82-1.8 1.6-2.8 0.81-0.92 1.8-1.8 2.6-2.8 0.81-0.92 1.4-1.8 1.6-2.8 0.2-0.92-0.02-1.8-0.58-2.8-0.56-0.92-1.5-1.8-2.4-2.8'
        );
        offset-rotate: 0deg;
      }

      @keyframes animate-note {
        0% {
          offset-distance: 0%;
          opacity: 0;
        }
        10% {
          offset-distance: 10%;
          opacity: 1;
        }
        75% {
          offset-distance: 75%;
          opacity: 1;
        }
        100% {
          offset-distance: 100%;
          opacity: 0;
        }
      }
    `}renderSVG(){return T`<svg
      width="17mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 17 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m7.23 16.5v3.5" fill="none" stroke="#000" stroke-width=".5" />
      <path d="m9.77 16.5v3.5" fill="#f00" stroke="#f00" stroke-width=".5" />
      <g stroke="#000">
        <g>
          <ellipse cx="8.5" cy="8.5" rx="8.15" ry="8.15" fill="#1a1a1a" stroke-width=".7" />
          <circle
            cx="8.5"
            cy="8.5"
            r="6.3472"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
          <circle
            cx="8.5"
            cy="8.5"
            r="4.3488"
            fill="none"
            stroke-width=".3"
            style="paint-order:normal"
          />
        </g>
        <circle cx="8.5" cy="8.5" r="1.3744" fill="#ccc" stroke-width=".25" />
      </g>
    </svg>`}render(){let e=this.hasSignal;return T`
      <div class="buzzer-container">
        <svg
          class="music-note"
          style="visibility: ${e?"":"hidden"}"
          xmlns="http://www.w3.org/2000/svg"
          width="8"
          height="8"
          viewBox="0 0 8 8"
        >
          <path
            d="M8 0c-5 0-6 1-6 1v4.09c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-3.97c.73-.23 1.99-.44 4-.5v2.06c-.15-.05-.33-.09-.5-.09-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5v-5.5z"
          />
        </svg>
        ${this.renderSVG()}
      </div>
    `}},Gl([$()],G0.prototype,"hasSignal",void 0),G0=Gl([q("wokwi-buzzer")],G0)}),Sr,L1,Zi=_(()=>{E(),W(),X(),Sr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},L1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"VCC",x:15,y:114.9,signals:[{type:"power",signal:"VCC"}],number:1},{name:"SDA",x:24.5,y:114.9,signals:[],number:2},{name:"NC",x:34.1,y:114.9,signals:[],number:3},{name:"GND",x:43.8,y:114.9,signals:[{type:"power",signal:"GND"}],number:4}]}render(){return T`
      <svg
        width="15.1mm"
        height="30.885mm"
        version="1.1"
        viewBox="0 0 15.1 30.885"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="3.57" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="6.11" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="8.65" y="23.885" width=".75" height="7" rx=".2" />
          <rect x="11.19" y="23.885" width=".75" height="7" rx=".2" />
        </g>
        <path
          d="M15.05 23.995V5.033m0 0c0-.107-1.069-4.962-2.662-4.96L2.803.09C1.193.09.05 4.926.05 5.033v18.962c0 .107.086.192.192.192h14.616a.192.192 0 00.192-.192M7.615.948h.004c1.08 0 1.956.847 1.956 1.892s-.876 1.892-1.956 1.892-1.956-.847-1.956-1.892c0-1.044.873-1.89 1.952-1.892zM4.967 8.66H5.9a.21.21 0 01.211.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.212-.21V8.87a.21.21 0 01.212-.211zm2.168 0h.934a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.934a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm2.152 0h.935a.21.21 0 01.21.21v.935a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21V8.87a.21.21 0 01.21-.211zm5.757 0v1.356m0 0h-3.217a.553.553 0 01-.554-.554v-.249a.55.55 0 01.554-.553h3.217M.05 8.66h3.282c.307 0 .554.247.554.553v.25a.552.552 0 01-.554.553H.05m0 1.054h3.282c.307 0 .554.247.554.554v.249a.552.552 0 01-.554.554H.05m4.917-1.357H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.212-.21v-.935a.21.21 0 01.212-.21zm2.168 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.211.211h-.934a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.153 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.211h-.934a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.539 0h3.217v1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553zM.05 13.547h3.282c.307 0 .553.247.553.554v.249a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm2.169 0h.933a.21.21 0 01.212.211v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.935a.21.21 0 01.21-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.935a.21.21 0 01.21-.21zm5.757 1.356h-3.217a.552.552 0 01-.554-.553v-.25c0-.306.247-.553.554-.553h3.217m0 3.791h-3.218a.553.553 0 01-.553-.554v-.249c0-.306.247-.553.553-.553h3.218m-14.994 0h3.282c.307 0 .553.247.553.553v.25a.552.552 0 01-.553.553H.05m4.916-1.356H5.9a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zm2.169 0h.934a.21.21 0 01.21.211v.934a.21.21 0 01-.21.21h-.934a.21.21 0 01-.211-.21v-.934a.21.21 0 01.211-.21zm2.152 0h.934a.21.21 0 01.211.211v.934a.21.21 0 01-.21.21h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.21zM.05 18.362h3.282c.307 0 .553.247.553.554v.25a.552.552 0 01-.553.552H.05m4.916-1.355H5.9a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm2.169 0h.933a.21.21 0 01.212.21v.934a.21.21 0 01-.212.211h-.933a.21.21 0 01-.211-.21v-.934a.21.21 0 01.21-.211zm2.152 0h.934a.21.21 0 01.211.21v.934a.21.21 0 01-.21.211h-.935a.21.21 0 01-.21-.21v-.934a.21.21 0 01.21-.211zm5.757 1.355h-3.218a.552.552 0 01-.553-.553v-.25c0-.306.247-.552.553-.552h3.218M10.49 5.056V7.31a.192.192 0 01-.193.193h-.85a.192.192 0 01-.193-.193V5.056H8.23v2.286a.192.192 0 01-.192.192h-.851a.192.192 0 01-.193-.192V5.056H5.94v2.286a.192.192 0 01-.193.192h-.85a.192.192 0 01-.193-.192V5.056C.033 5.025.05 5.033.05 5.033m15 0l-4.56.023v0"
          fill="#f2f2f2"
          stroke="#000"
          stroke-linecap="round"
          stroke-width=".1"
        />
        <text
          x="3.7415893"
          y="22.863354"
          fill="#000000"
          font-family="sans-serif"
          font-size="2.2px"
          stroke-width=".05"
          style="line-height:1.25"
        >
          DHT22
        </text>
      </svg>
    `}},L1=Sr([q("wokwi-dht22")],L1)}),Vl,V0,Ji=_(()=>{E(),W(),X(),Vl=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},V0=class extends G{constructor(){super(...arguments),this.values=[0,0,0,0,0,0,0,0],this.pinInfo=[{name:"1a",number:1,y:51.3,x:8.1,signals:[]},{name:"2a",number:2,y:51.3,x:17.7,signals:[]},{name:"3a",number:3,y:51.3,x:27.3,signals:[]},{name:"4a",number:4,y:51.3,x:36.9,signals:[]},{name:"5a",number:5,y:51.3,x:46.5,signals:[]},{name:"6a",number:6,y:51.3,x:56.1,signals:[]},{name:"7a",number:7,y:51.3,x:65.7,signals:[]},{name:"8a",number:8,y:51.3,x:75.3,signals:[]},{name:"8b",number:9,y:3,x:75.3,signals:[]},{name:"7b",number:10,y:3,x:65.7,signals:[]},{name:"6b",number:11,y:3,x:56.1,signals:[]},{name:"5b",number:12,y:3,x:46.5,signals:[]},{name:"4b",number:13,y:3,x:36.9,signals:[]},{name:"3b",number:14,y:3,x:27.3,signals:[]},{name:"2b",number:15,y:3,x:17.7,signals:[]},{name:"1b",number:16,y:3,x:8.1,signals:[]}]}toggleSwitch(e){this.values[e]=this.values[e]?0:1,this.dispatchEvent(new InputEvent("switch-change",{detail:e})),this.requestUpdate()}onKeyDown(e){e.stopPropagation();let t=["1","2","3","4","5","6","7","8"].indexOf(e.key);t!==-1&&this.toggleSwitch(t)}drawSwitch(e,t){return H` 
        <rect
        @click=${()=>this.toggleSwitch(e)}
        x="${t+4.693}"
        y="21.2"
        width="5.8168"
        height="13"
      />
      <use
        @click=${()=>this.toggleSwitch(e)}
        xlink:href="#switch"
        x="${t}"
        y=${this.values[e]?-7.2:0}
      />`}preventTextSelection(e){e.detail>1&&e.preventDefault()}render(){return T`
      <svg
        tabindex="0"
        @keydown=${this.onKeyDown}
        @mousedown=${this.preventTextSelection}
        width="82.87"
        height="55.355"
        version="1.1"
        viewBox="0 0 82.87 55.355"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="switch"
            transform="translate(-66.856 -41.367)"
            fill="#fffef4"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width=".77094"
            d="m72.096 69.764s1.3376 0.38247 2.1066 0.39196c0.76893 0.0095 2.44-0.39196 2.44-0.39196 0.39596-0.06361 0.72389 0.32286 0.72389 0.72389v4.3678c0 0.40104-0.52337 0.72389-0.72389 0.72389s-1.6592-0.41225-2.4288-0.40316c-0.76958 0.0091-2.1177 0.40316-2.1177 0.40316-0.39396 0.075-0.72389-0.32286-0.72389-0.72389v-4.3678c0-0.40104 0.32286-0.72389 0.72389-0.72389z"
          />
        </defs>

        <!-- Pins -->
        <g
          transform="translate(-66.856 -41.367)"
          fill="#454837"
          fill-opacity=".49194"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width=".76744"
        >
          <rect x="73" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="87" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="87" width="2" height="6.5" rx=".7" ry=".7" />

          <rect x="73" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="82.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="92.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="101.8" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="111.4" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="121" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="130.6" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
          <rect x="140.2" y="44.4" width="2" height="6.5" rx=".7" ry=".7" />
        </g>

        <!-- Board -->
        <rect x="0" y="8.5" width="90.5" height="38.0831" fill="#d72c2c" />

        <!-- Text -->
        <text fill="#fffef4" font-family="sans-serif" font-size="7.66px" style="line-height:1.25">
          <tspan x="6.340" y="18.03">ON</tspan>
          <tspan x="4.35" y="43.28">1</tspan>
          <tspan x="14.485" y="43.28">2</tspan>
          <tspan x="23.956" y="43.28">3</tspan>
          <tspan x="33.57" y="43.28">4</tspan>
          <tspan x="43.05" y="43.28">5</tspan>
          <tspan x="52.36" y="43.28">6</tspan>
          <tspan x="62.45" y="43.28">7</tspan>
          <tspan x="71.92" y="43.28">8</tspan>
        </text>

        <!-- Switches -->
        <g fill="#917c6f" stroke-width=".77094">
          ${this.drawSwitch(0,0)}<!-- -->
          ${this.drawSwitch(1,9.6)}<!-- -->
          ${this.drawSwitch(2,19.4)}<!-- -->
          ${this.drawSwitch(3,29.1)}<!-- -->
          ${this.drawSwitch(4,38.5)}<!-- -->
          ${this.drawSwitch(5,48.1)}<!-- -->
          ${this.drawSwitch(6,57.7)}<!-- -->
          ${this.drawSwitch(7,67.3)}<!-- -->
        </g>
      </svg>
    `}},Vl([$({type:Array})],V0.prototype,"values",void 0),V0=Vl([q("wokwi-dip-switch-8")],V0)}),Dr,G1,Qi=_(()=>{E(),W(),X(),ie(),Dr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},G1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",y:15,x:9.5,number:1,signals:[Ne()]},{name:"5V",y:25,x:9.5,number:2,signals:[ze(5)]},{name:"SDA",y:34.5,x:9.5,number:3,signals:[ue("SDA")]},{name:"SCL",y:44,x:9.5,number:4,signals:[ue("SCL")]},{name:"SQW",y:54,x:9.5,number:5,signals:[]}]}render(){return T`
      <svg
        width="25.8mm"
        height="22.212mm"
        version="1.1"
        viewBox="0 0 25.8 22.212"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m2.961 0c-1.6405 0-2.961 1.3207-2.961 2.9611v16.29c0 1.6405 1.3206 2.961 2.961 2.961h19.878c1.6405 0 2.961-1.3206 2.961-2.961v-2.1407c-2.4623-2.4996-2.4864-1.3794-2.4996-5.5588-0.01319-4.1794 0.11192-2.4623 2.4996-5.5961v-2.9945c0-1.6405-1.3206-2.9611-2.961-2.9611zm20.214 1.5792h1.04e-4c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.67598-1.6e-5 1.224 0.54798 1.224 1.224 1.5e-5 0.67598-0.54798 1.224-1.224 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224-3.4e-5 -0.67241 0.54238-1.2189 1.2148-1.224zm-20.564 1.9405c0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291 2.4e-5 0.29985-0.24306 0.54294-0.54291 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291-2.4e-5 -0.29985 0.24306-0.54294 0.54291-0.54291zm-0.02958 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54283-0.54291 0.54281-0.29977-3.2e-5 -0.54278-0.24304-0.54281-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02632 2.5062h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm0.02652 2.5853c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29977 3.2e-5 0.54278 0.24304 0.54281 0.54281 2.4e-5 0.29981-0.243 0.54288-0.54281 0.54291-0.29985 2.4e-5 -0.54294-0.24306-0.54291-0.54291 2.7e-5 -0.29858 0.24117-0.5411 0.53975-0.54281zm-0.02652 2.5325h1.04e-4c0.0011-3e-6 0.0021-3e-6 0.0032 0 0.29985-2.4e-5 0.54294 0.24306 0.54291 0.54291-3.2e-5 0.29981-0.2431 0.54284-0.54291 0.54281-0.29981 2.4e-5 -0.54288-0.243-0.54291-0.54281-2.9e-5 -0.29858 0.24107-0.54114 0.53965-0.54291zm-0.02663 4.4895c3e-3 -1.1e-5 0.0061-1.1e-5 0.0091 0 0.6759 4.2e-5 1.2238 0.54795 1.2238 1.2238 1.5e-5 0.67594-0.54791 1.2239-1.2238 1.224-0.67598 1.5e-5 -1.224-0.54798-1.224-1.224 2.2e-5 -0.67241 0.54248-1.2189 1.2149-1.2238z"
          fill="#015abe"
        />
        <g fill="#ffe680">
          <path
            d="m2.6116 3.0997a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.5853 5.685a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 8.1911a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.638 10.776a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
          <path
            d="m2.6116 13.309a0.97608 0.96289 0 0 0-0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606 0.9629 0.97608 0.96289 0 0 0 0.97606-0.9629 0.97608 0.96289 0 0 0-0.97606-0.9629zm-0.01316 0.40897a0.52761 0.5408 0 0 1 0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761 0.54077 0.52761 0.5408 0 0 1-0.52761-0.54077 0.52761 0.5408 0 0 1 0.52761-0.54077z"
          />
        </g>
        <text transform="rotate(90)" font-size="1.3px" fill="#e6e6e6">
          <tspan x="0.78" y="-3.81">GND</tspan>
          <tspan x="5.75" y="-0.43">5V</tspan>
          <tspan x="7.89" y="-3.81">SDA</tspan>
          <tspan x="10.45" y="-0.49">SCL</tspan>
          <tspan x="13" y="-3.97">SQW</tspan>
        </text>
        <g fill="#999">
          <rect x="6.5174" y="9.8" width=".62" height="1.971" rx=".2" ry=".2" />
          <rect x="6.5174" y="4.29" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="7.8138" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="4.26" width=".62" height="1.97" rx=".2" ry=".2" />
          <rect x="9.0674" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="10.321" y="9.77" width=".621" height="1.97" rx=".2" ry=".2" />
          <rect x="8.8304" y="13" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="18.56" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="5.0064" y="13.02" width="1.38" height="1.43" rx=".2" ry=".2" />
          <rect x="8.8118" y="18.57" width="1.38" height="1.43" rx=".2" ry=".2" />
        </g>
        <rect x="6.2656" y="6.1049" width="5.1111" height="3.8244" fill="#1a1a1a" />
        <rect x="5.9653" y="12.746" width="3.173" height="7.7357" fill="#1a1a1a" />
        <text fill="#e6e6e6">
          <tspan x="10.5" y="19.8" font-size="2.1px">RTC</tspan>
          <tspan x="10.1" y="21.5" font-size="1.38px">DS1307</tspan>
        </text>
        <path
          d="m23.105 6.4546-0.093544 11.038h-7.6239l-1.4032-2.666-0.14032-7.2965 1.1514-1.1171z"
          fill="#e7d652"
        />
        <path
          transform="scale(.26458)"
          d="m65.771 8.0801c-0.74122-0.056466-0.96289 0.40508-0.96289 0.99805v10.564h-7.7773l-11.018 11.018v26.67l11.191 11.193 7.0625-0.029297v11.404c0.030992 0.86246 0.40014 1.3613 1.3613 1.3613h9.8711c0.79548 0 1.1738-0.34656 1.1738-1.0801v-10.686h7.377s-0.091892-1.0897 0.49805-1.2539c4.3436-1.2091 5.1203-2.5601 5.7949-4.0449 2.0727-4.5618-6.7065-7.6884-6.1094-21.266 0.5971-13.577 7.9939-12.227 6.2988-18.801-0.48161-1.8679-2.1495-3.113-5.6328-3.3926-0.48254-0.038702-0.44922-0.99414-0.44922-0.99414h-7.5781v-10.717c0.00373-0.74652-0.24336-0.94531-1.0918-0.94531h-10.01zm-1.5918 16.668a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355zm0 24.707a7.937 7.937 0 0 1 0.14844 0 7.937 7.937 0 0 1 7.9375 7.9355 7.937 7.937 0 0 1-7.9375 7.9375 7.937 7.937 0 0 1-7.9355-7.9375 7.937 7.937 0 0 1 7.7871-7.9355z"
          fill="#e6e6e6"
        />
        <path
          d="m2.5877 17.819a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m23.181 1.1802a1.6229 1.6229 0 0 0-1.6198 1.6229 1.6229 1.6229 0 0 0 1.6228 1.6228 1.6229 1.6229 0 0 0 1.6229-1.6228 1.6229 1.6229 0 0 0-1.6229-1.6229 1.6229 1.6229 0 0 0-0.0031 0zm0.0031 0.43845a1.1471 1.1471 0 0 1 1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471 1.1471 1.1471 1.1471 0 0 1-1.1471-1.1471 1.1471 1.1471 0 0 1 1.1471-1.1471z"
          fill="#e7e3c4"
        />
        <path
          d="m15.049 3.0132c-0.14489 0.02316-0.26986-0.0058-0.27922-0.06459-0.0094-0.05874 0.1005-0.1251 0.24541-0.1481 0.14481-0.023 0.26976 0.0058 0.27913 0.06451 0.0094 0.05874-0.1004 0.12518-0.24531 0.14818m-0.1376 0.60509c-0.05307 0.027-0.1501-0.05691-0.21671-0.18746-0.06668-0.13072-0.07782-0.2587-0.02468-0.2857 0.0529-0.02693 0.14978 0.05697 0.21654 0.18761 0.06668 0.13054 0.0779 0.25845 0.02485 0.28555m-0.57077-0.24323c-0.10363 0.10379-0.22167 0.1538-0.26376 0.11171-0.04214-0.04199 0.0078-0.16022 0.1114-0.26399 0.10354-0.10394 0.22158-0.15395 0.26384-0.11189 0.04206 0.04201-0.0078 0.1603-0.11148 0.26416m-0.39663-0.72272c0.02685-0.05307 0.15476-0.04201 0.2853 0.02443 0.13079 0.06645 0.21504 0.16341 0.18802 0.21638-0.027 0.05289-0.15476 0.04209-0.28545-0.02435-0.13072-0.06643-0.21487-0.16341-0.18786-0.21646m0.75238-0.38413c0.05882 0.0091 0.0879 0.13424 0.06492 0.27913-0.0227 0.14491-0.08873 0.25478-0.14762 0.24556-0.05866-0.0093-0.08784-0.13425-0.06509-0.27905 0.02285-0.14491 0.08896-0.25485 0.1478-0.24564m1.8552 0.39655c-0.01218-0.07703-0.05401-0.09906-0.15492-0.13127-0.07663-0.02462-0.58986-0.18811-0.58986-0.18811s-0.35776-0.1352-0.62286 0.05595c-0.03575 0.02579-0.07278 0.05512-0.10988 0.08638 0.03118-0.03718 0.06051-0.07413 0.08625-0.10987 0.19057-0.26551 0.05482-0.62311 0.05482-0.62311s-0.16438-0.51284-0.18915-0.5896c-0.03245-0.10067-0.05449-0.14251-0.1316-0.15445-0.07724-0.01225-0.1109 0.0207-0.17278 0.1066-0.04713 0.06524-0.36128 0.5029-0.36128 0.5029s-0.23885 0.29846-0.13922 0.6098c0.01352 0.04176 0.02998 0.08607 0.04834 0.13112-0.02582-0.0412-0.05193-0.08053-0.07798-0.11598-0.19371-0.26314-0.5755-0.24479-0.5755-0.24479s-0.53864-0.0021-0.61911-0.0022c-0.10594-3.55e-4 -0.15243 0.0079-0.18784 0.07734-0.03543 0.06949-0.01451 0.11194 0.04809 0.19723 0.04751 0.06501 0.3668 0.4989 0.3668 0.4989s0.20998 0.3196 0.53673 0.32088c0.04391 2.18e-4 0.09096-0.0018 0.13928-0.0053a1.9307 1.9307 0 0 0-0.13406 0.03824c-0.31025 0.1029-0.4105 0.47187-0.4105 0.47187s-0.16847 0.51163-0.19363 0.58824c-0.03285 0.1005-0.03951 0.14722 0.01563 0.20228 0.0552 0.0553 0.10202 0.04847 0.20252 0.01532 0.07653-0.02508 0.58791-0.19459 0.58791-0.19459s0.36858-0.10106 0.47076-0.41146c0.01388-0.04166 0.02645-0.08704 0.03816-0.13383-0.0035 0.04824-0.0053 0.09521-0.0049 0.13912 0.0018 0.32683 0.32169 0.53625 0.32169 0.53625s0.43436 0.31815 0.49943 0.36576c0.08559 0.06228 0.12791 0.08319 0.19748 0.0477 0.0694-0.03543 0.07751-0.08192 0.07701-0.18786-1.97e-4 -0.08048-0.0035-0.61911-0.0035-0.61911s0.01794-0.38188-0.24564-0.5751c-0.03543-0.02596-0.07463-0.05201-0.11579-0.07765 0.04495 0.0181 0.08902 0.03454 0.13102 0.04768 0.31134 0.09929 0.60947-0.14018 0.60947-0.14018s0.43694-0.31486 0.50226-0.36199c0.08575-0.06203 0.11852-0.09609 0.10634-0.17311"
          fill="#fff"
        />
        <text fill="#fff" font-size="2.5px" font-weight="bold">
          <tspan x="12.6" y="12.7">+</tspan>
        </text>
      </svg>
    `}},G1=Dr([q("wokwi-ds1307")],G1)}),V1,s0,es=_(()=>{E(),W(),X(),ie(),V1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},s0=class extends G{constructor(){super(...arguments),this.led1=!1,this.ledPower=!1,this.pinInfo=[{name:"VIN",x:5,y:158.5,signals:[{type:"power",signal:"VCC"}]},{name:"GND.2",x:5,y:149,signals:[{type:"power",signal:"GND"}]},{name:"D13",x:5,y:139.5,signals:[te("MOSI",0),{type:"pwm"}]},{name:"D12",x:5,y:130.4,signals:[te("MISO",0),{type:"pwm"}]},{name:"D14",x:5,y:120,signals:[te("SCK",0),{type:"pwm"}]},{name:"D27",x:5,y:110.8,signals:[{type:"pwm"}]},{name:"D26",x:5,y:101,signals:[{type:"pwm"}]},{name:"D25",x:5,y:91.3,signals:[{type:"pwm"}]},{name:"D33",x:5,y:81.7,signals:[{type:"pwm"}]},{name:"D32",x:5,y:72.2,signals:[{type:"pwm"}]},{name:"D35",x:5,y:62.9,signals:[]},{name:"D34",x:5,y:53.1,signals:[]},{name:"VN",x:5,y:44,signals:[]},{name:"VP",x:5,y:34,signals:[]},{name:"EN",x:5,y:24,signals:[]},{name:"3V3",x:101.3,y:158.5,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"GND.1",x:101.3,y:149,signals:[{type:"power",signal:"GND"}]},{name:"D15",x:101.3,y:139.5,signals:[te("SS",0),{type:"pwm"}]},{name:"D2",x:101.3,y:130.4,signals:[{type:"pwm"}]},{name:"D4",x:101.3,y:120,signals:[{type:"pwm"}]},{name:"RX2",x:101.3,y:110.8,signals:[Ce("RX",2),{type:"pwm"}]},{name:"TX2",x:101.3,y:101,signals:[Ce("TX",2),{type:"pwm"}]},{name:"D5",x:101.3,y:91.3,signals:[te("SS",1),{type:"pwm"}]},{name:"D18",x:101.3,y:81.7,signals:[te("SCK",1),{type:"pwm"}]},{name:"D19",x:101.3,y:72.2,signals:[te("MISO",1),{type:"pwm"}]},{name:"D21",x:101.3,y:62.9,signals:[ue("SDA"),{type:"pwm"}]},{name:"RX0",x:101.3,y:53.1,signals:[Ce("RX",0),{type:"pwm"}]},{name:"TX0",x:101.3,y:44,signals:[Ce("TX",0),{type:"pwm"}]},{name:"D22",x:101.3,y:34,signals:[ue("SCL"),{type:"pwm"}]},{name:"D23",x:101.3,y:24,signals:[te("MOSI",1),{type:"pwm"}]}]}render(){let{ledPower:e,led1:t}=this;return T`
      <svg
        width="28.2mm"
        height="54.053mm"
        version="1.1"
        viewBox="0 0 107 201"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="4.6" width="5" patternUnits="userSpaceOnUse">
            <path
              d="m3.5 2.85c0.268 1.82e-4 0.525-0.106 0.716-0.296 0.187-0.19 0.296-0.445 0.297-0.713l5.7e-4 -0.836c1.82e-4 -0.268-0.109-0.525-0.296-0.716-0.19-0.19-0.447-0.296-0.715-0.297l-3.5-0.0024-0.0019 2.85z"
              fill="#d1c479"
              stroke-width="3.11"
            />
          </pattern>
          <pattern id="small-pin-pattern" height="4.6" width="2.5" patternUnits="userSpaceOnUse">
            <path
              d="m1.4 1.32c0-0.138-0.0547-0.271-0.153-0.37-0.098-0.0965-0.23-0.153-0.368-0.153h-0.432c-0.138 0-0.271 0.0563-0.37 0.153-0.098 0.098-0.153 0.231-0.153 0.37v1.81h1.47z"
              fill="#f5f9f0"
              stroke-width="1.61"
            />
          </pattern>
          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        <!-- Board -->
        <path
          d="m7.56 0c-4.19 0-7.56 3.37-7.56 7.56v181c0 4.19 3.37 7.56 7.56 7.56h91.5c4.19 0 7.56-3.37 7.56-7.56v-181c0-4.19-3.37-7.56-7.56-7.56zm1.11 2.5a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.9 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm3.75 15.8a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 0.438a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.15a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.8 0.344a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.27a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 9.24a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0.0762 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.6 0.0371a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 0.422a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.115a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.4 9.54a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.0391a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.5 9.7a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.5 0.346a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.6 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm0 9.58a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.23a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.35a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.8 9.51a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.154a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm96.7 9.43a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm-96.7 0.152a3.4 3.4 0 0 1 3.4 3.4 3.4 3.4 0 0 1-3.4 3.4 3.4 3.4 0 0 1-3.4-3.4 3.4 3.4 0 0 1 3.4-3.4zm3.79 24.7a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24zm88.7 0.217a6.24 6.24 0 0 1 6.24 6.24 6.24 6.24 0 0 1-6.24 6.24 6.24 6.24 0 0 1-6.24-6.24 6.24 6.24 0 0 1 6.24-6.24z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- ESP32 Chip -->
        <rect transform="translate(85,34)" width="4.8" height="55" fill="url(#pin-pattern)"></rect>
        <rect
          transform="translate(20.5,87) rotate(180)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect
          transform="translate(80,98) rotate(90)"
          width="4.8"
          height="55"
          fill="url(#pin-pattern)"
        ></rect>
        <rect x="20" y="24.8" width="65.6" height="73.3" fill="#808080" fill-rule="evenodd" />

        <!-- Regulator -->
        <g fill="#ececec" fill-rule="evenodd">
          <rect x="19.3" y="143" width="7.21" height="11.5" />
          <rect x="39.8" y="139" width="6.59" height="3.07" />
          <rect x="40" y="147" width="6.59" height="3.07" />
          <rect x="40.2" y="156" width="6.59" height="3.07" />
        </g>
        <rect x="26.3" y="137" width="14" height="24.7" fill="#4d4d4d" fill-rule="evenodd" />

        <!-- Buttons -->
        <g stroke-width="1.24">
          <rect x="77.6" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="83.2" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m80.7 190h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m80.7 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="81" y="190" width="5.23" height="2.59" />
            <rect x="81" y="173" width="5.23" height="2.59" />
            <path
              d="m84.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m81.8 190c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>
        <g stroke-width="1.24">
          <rect x="17.7" y="177" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="23.3" cy="182" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m20.8 189h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m20.8 175h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="21" y="189" width="5.23" height="2.59" />
            <rect x="21" y="172" width="5.23" height="2.59" />
            <path
              d="m24.5 175c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m21.9 189c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358-0.0955-0.0955-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- USB Connection -->
        <path
          d="m66.4 197 1.06 2.24c0.0651 0.142 0.0731 0.302 0.0207 0.448-0.0525 0.147-0.16 0.266-0.301 0.332-0.14 0.0665-0.302 0.0744-0.448 0.022-0.146-0.0525-0.266-0.16-0.332-0.301l-0.724-1.54-3e-3 0.207c-6e-3 0.488-0.206 0.955-0.556 1.3-0.35 0.342-0.821 0.529-1.31 0.522l-22.2-0.29c-0.489-6e-3 -0.955-0.206-1.3-0.556-0.341-0.35-0.529-0.821-0.522-1.31l3e-3 -0.207-0.764 1.52c-0.0701 0.14-0.192 0.244-0.34 0.292-0.147 0.0486-0.307 0.0365-0.446-0.0336l-1e-3 -1e-5c-0.138-0.0701-0.244-0.192-0.292-0.34-0.0486-0.147-0.0365-0.307 0.0336-0.447l1.11-2.21-0.602-8e-3 0.269-20.6 28.2 0.369-0.269 20.6z"
          fill="#cecccb"
          stroke-width="1.26"
        />
        <path
          d="m60.7 177-0.0236 1.8c-7.9e-4 0.0607 0.0301 0.116 0.0802 0.148 0.522 0.329 3.38 2.12 3.38 2.12l-0.0217 1.66-1.74-0.0227-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.66-0.0217 0.0413-3.16c2e-3 -0.136-0.0496-0.265-0.143-0.361-0.0948-0.096-0.223-0.151-0.357-0.152l-1.58-0.0207-0.0172 1.31-6.46-0.0845 0.0172-1.31-1.58-0.0207c-0.134-2e-3 -0.264 0.0496-0.36 0.143-0.0973 0.0936-0.152 0.221-0.154 0.357l-0.0413 3.16-1.66-0.0217-0.0156 1.19-2.63-0.0344 0.0156-1.19-1.74-0.0228 0.0217-1.66s2.91-1.73 3.43-2.03c0.0522-0.0309 0.0833-0.0848 0.0841-0.146l0.0236-1.8z"
          fill="#989898"
          stroke-width="1.26"
        />

        <!-- LEDs -->
        <g stroke-width="1.44">
          <rect x="35" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="35" y="111" width="3.83" height="5.31" fill="#f5ecde" />
          ${e&&H`<circle cx="37" cy="112.5" r="4" fill="red" filter="url(#ledFilter)" />`}

          <rect x="69.5" y="108" width="3.83" height="9.3" fill="#e5e5e5" />
          <rect x="69.5" y="110" width="3.83" height="5.31" fill="#f5ecde" />
          ${t&&H`<circle cx="71.5" cy="112.5" r="4" fill="blue" filter="url(#ledFilter)" />`}
        </g>

        <!-- Small Chip-->
        <rect
          transform="translate(69,137)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(82.8,160.5) rotate(180)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(87.2,142) rotate(90)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect
          transform="translate(64,155.8) rotate(270)"
          width="13.9"
          height="3"
          fill="url(#small-pin-pattern)"
        ></rect>
        <rect x="66.9" y="140" width="17.4" height="17.4" fill="#333" stroke-width="1.61" />

        <!-- Texts -->
        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px" transform="rotate(270)">
          <tspan x="-162.21" y="12.285">VIN</tspan>
          <tspan x="-153.37" y="12.317">GND</tspan>
          <tspan x="-143.03" y="12.269">D13</tspan>
          <tspan x="-132.81" y="12.130">D12</tspan>
          <tspan x="-123.10" y="12.514">D14</tspan>
          <tspan x="-113.82" y="12.481">D27</tspan>
          <tspan x="-103.55" y="12.580">D26</tspan>
          <tspan x="-94.204" y="12.509">D25</tspan>
          <tspan x="-84.482" y="12.632">D33</tspan>
          <tspan x="-74.139" y="12.294">D32</tspan>
          <tspan x="-64.263" y="12.750">D35</tspan>
          <tspan x="-54.385" y="12.631">D34</tspan>
          <tspan x="-44.529" y="12.468">VN</tspan>
          <tspan x="-35.205" y="12.546">VP</tspan>
          <tspan x="-25.439" y="12.846">EN</tspan>
          <tspan x="-163.01" y="95.712">3V3</tspan>
          <tspan x="-153.64" y="95.392">GND</tspan>
          <tspan x="-142.86" y="95.431">D15</tspan>
          <tspan x="-131.36" y="95.296">D2</tspan>
          <tspan x="-122.53" y="95.505">D4</tspan>
          <tspan x="-114.75" y="95.613">RX2</tspan>
          <tspan x="-104.84" y="95.442">TX2</tspan>
          <tspan x="-93.899" y="95.430">D5</tspan>
          <tspan x="-85.460" y="95.585">D18</tspan>
          <tspan x="-75.415" y="95.747">D19</tspan>
          <tspan x="-65.796" y="95.687">D21</tspan>
          <tspan x="-55.802" y="95.818">RX0</tspan>
          <tspan x="-45.850" y="95.613">TX0</tspan>
          <tspan x="-36.582" y="96.012">D22</tspan>
          <tspan x="-26.250" y="95.903">D23</tspan>
        </text>
        <text x="30" y="59" fill="#cecccb" font-family="sans-serif" font-size="15px">ESP32</text>

        <!-- Antenna -->
        <path
          d="m24.3 22.1v-18.8h8v11.5h10.2v-11h8.5v10.5h10v-10.5h17.8v20.2"
          fill="none"
          stroke="#4f4c48"
          stroke-width="1px"
        />
        <path d="m69.7 4.16v19.5" fill="none" stroke="#4f4c48" stroke-width="1px" />
      </svg>
    `}},V1([$()],s0.prototype,"led1",void 0),V1([$()],s0.prototype,"ledPower",void 0),s0=V1([q("wokwi-esp32-devkit-v1")],s0)}),H1,c0,ts=_(()=>{E(),W(),X(),ie(),H1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},c0=class extends G{constructor(){super(...arguments),this.ledPower=!1,this.ledSignal=!1,this.pinInfo=[{name:"VCC",y:14.6,x:199,number:1,signals:[ze()]},{name:"GND",y:24.3,x:199,number:2,signals:[Ne()]},{name:"DOUT",y:34,x:199,number:3,signals:[]},{name:"AOUT",y:43.7,x:199,number:4,signals:[]}]}render(){let{ledPower:e,ledSignal:t}=this;return T`
      <svg
        width="52.904mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 200 61.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m180 1.49e-7h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />
        <rect
          x="45.5"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="51.1" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="51.1" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m51.1 25.7c0-0.199-0.079-0.39-0.219-0.53-0.141-0.141-0.332-0.22-0.53-0.22h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.219 0.14-0.141 0.219-0.332 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m51.1 36.7c0-0.198-0.079-0.389-0.219-0.53-0.141-0.14-0.332-0.219-0.53-0.219h-13.2v1.5h13.2c0.198 0 0.389-0.079 0.53-0.22 0.14-0.14 0.219-0.331 0.219-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m35.2 20.1h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          fill="#29261c"
        />
        <clipPath id="c">
          <path
            d="m35.18 20.14h-25.2c-5.49 0-9.94 4.45-9.94 9.94v1e-3c0 5.49 4.45 9.94 9.94 9.94h25.2z"
          />
        </clipPath>
        <g clip-path="url(#c)">
          <path
            d="m37.68 21.94c-12.6 0-25.1-0.227-37.7 0.917-0.196 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <rect x="32.6" y="17.9" width="5.06" height="25.7" fill="#29261c" />
        <clipPath id="b">
          <rect x="32.68" y="17.94" width="5.06" height="25.7" />
        </clipPath>
        <g clip-path="url(#b)">
          <path
            d="m51.98 20.84c-12.6 0-25.1-0.228-37.7 0.916-0.195 0.018 0 4.25 0 4.25 12.8-1.41 25-1.08 37.7-0.669z"
            fill="#47434d"
          />
        </g>
        <g fill="none" stroke-width="1.08px">
          <g stroke="#fff">
            <path d="m70.2 32.4h-7.47v9.67h7.47" />
            <path d="m136 10.4v-7.47h-9.67v7.47" />
            <path d="m155 12.8h7.47v-9.67h-7.47" />
            <path d="m155 55.8h7.47v-9.67h-7.47" />
            <path d="m136 43v-7.47h-9.67v7.47" />
            <path d="m70.2 45.2h-7.47v9.67h7.47" />
            <path d="m75.1 32.4h7.47v9.67h-7.47" />
            <path d="m136 15.2v7.47h-9.67v-7.47" />
            <path d="m151 12.8h-7.47v-9.67h7.47" />
            <path d="m151 55.8h-7.47v-9.67h7.47" />
            <path d="m136 47.9v7.47h-9.67v-7.47" />
            <path d="m75.1 45.2h7.47v9.67h-7.47" />
            <path
              d="m75.1 20h4.46c2.67 0 4.83 2.16 4.83 4.84v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m75.1 6.62h4.46c2.67 0 4.83 2.16 4.83 4.83v1e-3c0 2.67-2.16 4.84-4.83 4.84h-4.46"
            />
            <path
              d="m70.2 20h-4.46c-2.67 0-4.83 2.16-4.83 4.84v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
            <path
              d="m70.2 6.62h-4.46c-2.67 0-4.83 2.16-4.83 4.83v1e-3c0 2.67 2.16 4.84 4.83 4.84h4.46"
            />
          </g>
          <ellipse cx="51.1" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="51.1" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <g stroke="#fff">
            <path d="m50.6 44.7v4.75" />
            <path d="m50.6 12.1v4.75" />
            <path d="m53 14.5h-4.75" />
          </g>
        </g>
        <g fill="#dae3eb">
          <rect x="64.3" y="8.69" width="16.7" height="5.52" />
          <rect x="64.3" y="22" width="16.7" height="5.52" />
          <rect x="64.3" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="68.4" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m134 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 17v-8.43h-5.9v8.43z" fill="#29261c" />

        <!-- LEDs -->
        <rect x="145" y="5.23" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="5.04" width="8.43" height="5.9" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&H`<circle cx="153.2" cy="7.5" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}
        <rect x="145" y="48.3" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="149" y="48.1" width="8.43" height="5.9" fill="#fffefe" />
        ${t&&H`<circle cx="153.2" cy="51.3" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <path d="m134 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m134 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="64.3" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="68.4" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="68.4" y="47.3" width="8.43" height="5.9" fill="#29261c" />
        <g fill="#dae3eb">
          <path
            d="m99.2 34.6h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 40.4h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 46.2h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m99.2 52h-9.67c-0.406 0-0.796 0.162-1.08 0.449-0.288 0.287-0.449 0.677-0.449 1.08v1e-3c0 0.406 0.161 0.796 0.449 1.08 0.287 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m111 55.1h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 49.3h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m111 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.287-0.288 0.448-0.678 0.448-1.08v-1e-3c0-0.406-0.161-0.796-0.448-1.08-0.288-0.287-0.678-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="97.6" y="33.2" width="16.1" height="23.3" fill="#29261c" />
        <rect x="89.4" width="32.1" height="32.1" fill="#466fb5" />
        <g fill="none" stroke="#2e60aa" stroke-width="1.63px">
          <path d="m95.6 7.35 13.9 17.1" />
          <path d="m112 8.62-14.9 13.2" />
          <path d="m114 12.7-19.2 5.13" />
          <path d="m114 17.3-19.5-4.06" />
          <path d="m113 21.8-5.14-4.58" />
          <path d="m105 27.6v-9.83" />
          <path d="m100 24.7 3.14-5.18" />
        </g>
        <circle cx="105" cy="16" r="6.56" fill="#bcc2d5" />
        <clipPath id="a">
          <circle cx="105.08" cy="16.04" r="6.56" />
        </clipPath>
        <g clip-path="url(#a)" fill="none" stroke="#3f3c40" stroke-width="2.5px">
          <path d="m105.08 6.74v18.6" />
          <path d="m115.08 16.04h-18.6" />
        </g>
        <path
          d="m149 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />
        <path
          d="m169.1 10.2v38.6h8.39v-38.6z"
          fill="#1c2546"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m170 40.75v6.55h6.55v-6.55z" />
          <path d="m170 31.05v6.55h6.55v-6.55z" />
          <path d="m170 21.25v6.55h6.55v-6.55z" />
          <path d="m170 11.55v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m173 42.55c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 32.85c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.271-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
          <path
            d="m173 23.15c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />

          <path
            d="m173 13.45c-0.382 0-0.748 0.152-1.02 0.422-0.271 0.27-0.422 0.637-0.422 1.02s0.151 0.749 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.189-0.424-0.423-0.424h-26.1z"
          />
        </g>
        <text fill="#fffefe" font-family="sans-serif" font-size="8px">
          <tspan x="171" y="10">+</tspan>
          <tspan x="164.3" y="26.5">-</tspan>
          <tspan x="162.5" y="36.9">D</tspan>
          <tspan x="171" y="56">A</tspan>
        </text>
      </svg>
    `}},H1([$()],c0.prototype,"ledPower",void 0),H1([$()],c0.prototype,"ledSignal",void 0),c0=H1([q("wokwi-flame-sensor")],c0)}),o0,kt,ls=_(()=>{E(),W(),X(),B1(),ie(),st(),o0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},kt=class extends G{constructor(){super(...arguments),this.led1=!1,this.ledPower=!1,this.resetPressed=!1,this.pinInfo=[{name:"GND.1",x:218.5,y:23.3,signals:[{type:"power",signal:"GND"}]},{name:"VCC.1",x:218.5,y:32.9,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"PB4",x:218.5,y:42.5,signals:[U(2),{type:"pwm"}]},{name:"PB5",x:218.5,y:52.2,signals:[U(0)]},{name:"PB3",x:218.5,y:61.7,signals:[U(3)]},{name:"PB2",x:218.5,y:71.2,signals:[te("SCK"),ue("SCL"),U(1)]},{name:"PB1",x:218.5,y:80.9,signals:[te("MISO"),{type:"pwm"}]},{name:"PB0",x:218.5,y:90.5,signals:[te("MOSI"),ue("SDA"),{type:"pwm"}]},{name:"VIN",x:132.7,y:8.1,signals:[{type:"power",signal:"VCC"}]},{name:"GND.2",x:142.9,y:8.1,signals:[{type:"power",signal:"GND"}]},{name:"VCC.2",x:153,y:8.1,signals:[{type:"power",signal:"VCC",voltage:5}]}]}static get styles(){return me`
      text {
        font-size: 2px;
        font-family: monospace;
        user-select: none;
      }
      circle[tabindex]:hover,
      circle[tabindex]:focus {
        stroke: #eee;
        outline: none;
      }
    `}render(){let{ledPower:e,led1:t}=this;return T`
      <svg
        width="64mm"
        height="30mm"
        version="1.1"
        viewBox="0 0 64 30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="ledFilter" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>

        ${B0}

        <!-- PCB -->
        <path
          d="M63.1 0H12.5v30h50.6V0zM22.2 25.9a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0122.2 25.9zm38.4 0a1.57 1.57 0 11-.002 3.138A1.57 1.57 0 0160.6 25.9zM22.2 1a1.57 1.57 0 110 3.14 1.57 1.57 0 010-3.14zm38.4 0a1.57 1.57 0 11-.002 3.142A1.57 1.57 0 0160.6 1z"
          fill="#2c8240"
        />

        <!-- Holes -->
        <g fill="#e6e6e6">
          <path
            d="M30.6 3.3a.752.752 0 10-1.503 0v1.46a.752.752 0 001.503 0V3.3zM26.3 3.3a.752.752 0 00-1.504 0v1.46a.752.752 0 001.504 0V3.3z"
          />
          <path
            d="M48.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 6.44a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM54.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748zM48.2 2.09a.748.748 0 00-.748-.748h-1.41a.748.748 0 000 1.496h1.41a.748.748 0 00.748-.748z"
          />
        </g>

        <g fill="#848400">
          <circle cx="15.4" cy="20.8" r="1.57" />
          <circle cx="15.4" cy="9.28" r="1.57" />
          <circle cx="29.2" cy="7.69" r=".94" />
          <circle cx="21.7" cy="7.69" r=".94" />
          <circle cx="21.7" cy="10.5" r=".94" />
          <circle cx="29.2" cy="10.5" r=".94" />
          <circle cx="36.7" cy="10.6" r=".94" />
          <circle cx="33.6" cy="10.6" r=".94" />
          <circle cx="36.7" cy="20.5" r=".94" />
          <circle cx="33.6" cy="20.5" r=".94" />
          <circle cx="20.6" cy="22.7" r=".94" />
          <circle cx="21.8" cy="19.8" r=".94" />
          <circle cx="29.3" cy="19.8" r=".94" />
          <circle cx="30.6" cy="16.9" r=".94" />
          <circle cx="20.6" cy="16.9" r=".94" />
          <circle cx="30.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="11.7" r=".94" />
          <circle cx="17.8" cy="13.9" r=".94" />
          <circle cx="20.6" cy="13.9" r=".94" />
          <circle cx="17.8" cy="16.1" r=".94" />
          <circle cx="17.8" cy="18.3" r=".94" />
          <circle cx="30.6" cy="22.7" r=".94" />
          <circle cx="33.6" cy="27" r=".94" />
          <circle cx="33.6" cy="24.8" r=".94" />
          <circle cx="38.4" cy="27" r=".94" />
          <circle cx="38.4" cy="24.8" r=".94" />
        </g>

        <g fill="#fff">
          <circle cx="15.4" cy="20.8" r="1.05" />
          <circle cx="15.4" cy="9.28" r="1.05" />
          <circle cx="29.2" cy="7.69" r=".52" />
          <circle cx="21.7" cy="7.69" r=".52" />
          <circle cx="21.7" cy="10.5" r=".52" />
          <circle cx="29.2" cy="10.5" r=".52" />
          <circle cx="36.7" cy="10.6" r=".52" />
          <circle cx="33.6" cy="10.6" r=".52" />
          <circle cx="36.7" cy="20.5" r=".52" />
          <circle cx="33.6" cy="20.5" r=".52" />
          <circle cx="20.6" cy="22.7" r=".52" />
          <circle cx="21.8" cy="19.8" r=".52" />
          <circle cx="29.3" cy="19.8" r=".52" />
          <circle cx="30.6" cy="16.9" r=".52" />
          <circle cx="20.6" cy="16.9" r=".52" />
          <circle cx="30.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="11.7" r=".52" />
          <circle cx="17.8" cy="13.9" r=".52" />
          <circle cx="20.6" cy="13.9" r=".52" />
          <circle cx="17.8" cy="16.1" r=".52" />
          <circle cx="17.8" cy="18.3" r=".52" />
          <circle cx="30.6" cy="22.7" r=".52" />
          <circle cx="33.6" cy="27" r=".52" />
          <circle cx="33.6" cy="24.8" r=".52" />
          <circle cx="38.4" cy="27" r=".52" />
          <circle cx="38.4" cy="24.8" r=".52" />
        </g>

        <!-- USB Connector -->
        <g fill="#b2b2b2">
          <path d="M15.6 11h1.02v1.53H15.6zM16.6 11.5h1.38v.45H16.6z" />
          <path d="M15.6 13.2h1.02v1.53H15.6zM16.6 13.7h1.38v.45H16.6z" />
          <path d="M15.6 15.3h1.02v1.53H15.6zM16.6 15.9h1.38v.45H16.6z" />
          <path d="M15.6 17.5h1.02v1.53H15.6zM16.6 18.1h1.38v.45H16.6z" />
        </g>

        <path d="M-.145 9.97h15.8v10.1h-15.8z" fill="#999" />
        <path d="M-.147 9.97h15v9.24h-15z" fill="#ccc" />
        <path
          d="M11.4 14.6h.682v.877H11.4zM2.45 16.3h1.41v2.08H2.45zM2.45 11.1h1.41v2.08H2.45z"
          fill="#999"
        />

        <!-- Pin Headers -->
        <g transform="translate(59.1 4.7) rotate(90 0 0)">
          <rect width="${.38+2.54*8}" height="2.54" fill="url(#pins-female)" />
        </g>

        <!-- Pin Labels -->
        <text fill="#fff">
          <tspan x="59.5" dy="6.54">GND</tspan>
          <tspan x="59.5" dy="2.54">VCC</tspan>
          <tspan x="60.5" dy="2.54">5</tspan>
          <tspan x="60.5" dy="2.54">4</tspan>
          <tspan x="60.5" dy="2.54">3</tspan>
          <tspan x="60.5" dy="2.54">2</tspan>
          <tspan x="60.5" dy="2.54">1</tspan>
          <tspan x="60.5" dy="2.54">0</tspan>
        </text>

        <!-- Pin Bar -->
        <path d="M41.8 1.37l-.588-.588h-1.53l-.587.588v1.53l.587.587h1.53l.588-.587V2.22z" />
        <path d="M39.2 1.37l-.588-.587h-1.53l-.588.587v1.53l.588.587h1.53l.588-.587V2.22z" />
        <path d="M34.4 3.48h1.53l.588-.587v-1.53l-.588-.587H34.4l-.587.587v1.53l.587.587z" />

        <g fill="#8c8663">
          <path d="M40.1 1.7h.863v.864H40.1z" />
          <path d="M37.4 1.7h.863v.864H37.4z" />
          <path d="M34.7 1.7h.863v.864H34.7z" />
        </g>

        <text transform="translate(33.1 6) rotate(270 0 0)" fill="#fff" style="font-size: 1.4">
          <tspan x="0" dy="2.5">VIN</tspan>
          <tspan x="0" dy="2.5">GND</tspan>
          <tspan x="0" dy="2.5">VCC</tspan>
        </text>

        <!-- MCU -->
        <path
          d="M52.6 17.7h1.22v.873H52.6zM50.2 17.7h1.22v.873H50.2zM47.8 17.7h1.22v.873H47.8zM45.3 17.7h1.22v.873H45.3zM45.3 10.6h1.22v.858H45.3zM47.8 10.6h1.22v.858H47.8zM50.2 10.6h1.22v.858H50.2zM52.6 10.6h1.22v.858H52.6z"
          fill="#b2b2b2"
        />
        <path d="M44.7 11.5h9.77v6.28H44.7z" fill="#313131" />

        <g fill="#212121">
          <path d="M54.4 15.7a1.13 1.13 0 010-2.26v2.27z" />
          <circle cx="53.3" cy="12.6" r=".52" />
        </g>

        <text x="45.14" y="13.4" fill="olive" style="font-family: sans-serif; font-size: 1.6">
          <tspan x="45.14" y="13.4">ATTINY85</tspan>
        </text>

        <!-- LED Silk -->
        <path
          d="M34.6 27.65a2.003 2.003 0 001.01-1.74m.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.341-3.32a2.01 2.01 0 00-.723 1.54m7.79 1.74a2.003 2.003 0 001.01-1.74m-.001 0a2 2 0 00-.711-1.53m-3.31 1.53c0 .741.41 1.42 1.06 1.77m-.342-3.32a2.008 2.008 0 00-.723 1.54"
          fill="none"
          stroke="#fff"
          stroke-width=".25"
        />

        <!-- Power LED -->
        <g fill="#00d300">
          <circle cx="33.6" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="33.6" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${e&&H`<circle cx="33.6" cy="25.9" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}

        <!-- LED1 -->
        <g fill="#d8e208">
          <circle cx="38.35" cy="25.9" r="1.6" fill-opacity=".64" />
          <circle cx="38.35" cy="25.9" r="1.2" fill-opacity=".92" />
        </g>
        ${t&&H`<circle cx="38.35" cy="25.9" r="1.8" fill="#fcfd00" filter="url(#ledFilter)" />`}

        <g fill="#fff">
          <text x="32.5" dy="23.4">ON</text>
          <text x="36.3" dy="23.4">LED1</text>
        </g>

        <!-- Capacitors -->
        <circle cx="41" cy="9.6" r="2.7" />
        <circle cx="41" cy="9.6" r="1.74" fill="#b2b2b2" />
        <path
          d="M41.1 11.3c-.429.003-.664-.089-1.1-.35l-.288 1.01c.396.226.842.349 1.3.356a2.84 2.84 0 001.4-.375l-.256-1.02c-.425.26-.555.371-1.06.375z"
          fill="#fff"
        />

        <ellipse cx="34.7" cy="7.91" rx="2.68" ry="1.13" fill="#f60" />
        <ellipse cx="34.7" cy="7.5" rx="1.25" ry=".413" />

        <!-- Diodes -->
        <g fill="#b2b2b2">
          <path
            d="M29.55 7.69a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.55 10.5a.357.357 0 00-.356-.357h-7.5a.356.356 0 000 .713h7.5c.196 0 .356-.16.356-.356z"
          />
          <path
            d="M29.65 19.8a.357.357 0 00-.356-.356h-7.5a.357.357 0 100 .713h7.5c.196 0 .356-.16.356-.357z"
          />
        </g>

        <g fill="#ff2a2a">
          <path d="M23.2 8.88h4.47c.135 0 .111-2.38 0-2.38H23.2c-.145 0-.157 2.38 0 2.38z" />
          <path d="M27.7 11.7h-4.47c-.135 0-.112-2.38 0-2.38h4.47c.145 0 .157 2.38 0 2.38z" />
          <path d="M27.7 21h-4.47c-.134 0-.111-2.38 0-2.38h4.47c.145 0 .158 2.38 0 2.38z" />
        </g>

        <g fill="#fff" fill-opacity=".74">
          <path d="M24.1 9.32h.563v2.38H24.1z" />
          <path d="M24 18.6h.563v2.38H24z" />
          <path d="M26.4 6.5h.563v2.38H26.4z" />
        </g>

        <g fill-opacity=".4">
          <path
            d="M23.2 6.5c.205-.005.406 0 .609 0h3.86c.026 0 .057.24.052.24h-4.59c-.006 0 .025-.239.066-.24z"
          />
          <path
            d="M27.7 9.32c-.206-.005-.407 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.024-.238-.065-.239z"
          />
          <path
            d="M27.7 18.6c-.205-.005-.406 0-.609 0h-3.86c-.026 0-.057.239-.052.239h4.59c.006 0-.025-.238-.066-.239z"
          />
        </g>

        <!-- Resistors -->
        <g fill="#b2b2b2">
          <path
            d="M31 13.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .712h10.1A.356.356 0 0031 13.9z"
          />
          <path
            d="M31 16.9a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M31 22.7a.356.356 0 00-.356-.356h-10.1a.356.356 0 100 .713h10.1c.197 0 .356-.16.356-.357z"
          />
          <path
            d="M33.6 10.2a.356.356 0 00-.356.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.357-.356z"
          />
          <path
            d="M36.7 10.2a.356.356 0 00-.357.356v9.98a.356.356 0 00.713 0v-9.98a.356.356 0 00-.356-.356z"
          />
        </g>

        <g fill="#d9b477">
          <path
            d="M23.8 15.8a1.369 1.369 0 00-.477-.103h-.69a.253.253 0 00-.25.25v1.86c0 .138.113.25.25.25h.69c.138 0 .352-.047.477-.102l.025-.013c.152-.062.314-.097.478-.102h2.49c.138 0 .352.047.477.102l.026.013c.124.057.339.102.477.102h.689c.138 0 .25-.112.251-.25v-1.86a.252.252 0 00-.251-.25h-.689a1.42 1.42 0 00-.477.103l-.026.012a1.369 1.369 0 01-.477.103h-2.49c-.138 0-.353-.048-.478-.103L23.8 15.8z"
          />
          <path
            d="M23.7 12.8a1.351 1.351 0 00-.477-.103h-.69a.252.252 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.047.477-.102l.025-.012c.125-.058.34-.103.477-.103h2.49c.138 0 .353.048.478.103l.025.012c.125.057.34.102.477.102h.69c.137 0 .25-.113.25-.25v-1.86a.252.252 0 00-.25-.25h-.69a1.42 1.42 0 00-.477.103l-.025.012a1.357 1.357 0 01-.478.103h-2.49a1.42 1.42 0 01-.477-.103L23.7 12.8z"
          />
          <path
            d="M23.8 21.6a1.373 1.373 0 00-.477-.102h-.69a.25.25 0 00-.25.25v1.86c0 .138.112.25.25.25h.69c.137 0 .352-.048.477-.103l.025-.012c.125-.057.34-.102.477-.102h2.49c.138 0 .353.047.477.102l.026.012c.125.058.339.103.477.103h.69c.137 0 .25-.113.25-.25v-1.86a.251.251 0 00-.25-.25h-.69c-.138 0-.352.047-.477.102l-.026.013a1.368 1.368 0 01-.477.102h-2.49a1.42 1.42 0 01-.477-.102L23.8 21.6z"
          />
          <path
            d="M34.7 13.8c.058-.125.103-.34.103-.477v-.69a.252.252 0 00-.25-.25h-1.86a.25.25 0 00-.25.25v.69c0 .137.047.352.102.477l.013.025c.057.125.102.34.102.477v2.49c0 .138-.047.353-.102.477l-.013.026a1.373 1.373 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.252.252 0 00.25-.25v-.69c0-.138-.048-.352-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.137.048-.352.103-.477l.012-.025z"
          />
          <path
            d="M37.7 13.7c.058-.124.103-.339.103-.477v-.69a.253.253 0 00-.25-.25h-1.86a.252.252 0 00-.25.25v.69c0 .138.047.353.102.477l.012.026c.058.124.103.339.103.477v2.49c0 .138-.047.352-.103.477l-.012.026a1.346 1.346 0 00-.102.477v.69c0 .138.112.25.25.25h1.86a.253.253 0 00.25-.25v-.69a1.41 1.41 0 00-.103-.477l-.012-.026a1.369 1.369 0 01-.103-.477v-2.49c0-.138.048-.353.103-.477l.012-.026z"
          />
        </g>

        <path d="M24.6 21.71h.642v1.92H24.6z" fill="#008000" />

        <g fill="#00f">
          <path
            d="M23.9 12.85a.809.809 0 01-.107-.04l-.025-.013a1.378 1.378 0 00-.478-.102h-.03v2.36h.03c.138 0 .353-.047.478-.103l.025-.012a.688.688 0 01.107-.04V12.9z"
          />
          <path
            d="M23.9 15.85a.822.822 0 01-.108-.04l-.025-.013a1.373 1.373 0 00-.477-.102h-.03v2.36h.03c.137 0 .352-.047.477-.102l.025-.013a.7.7 0 01.108-.04V15.9z"
          />
        </g>

        <g fill="#8a3d06">
          <path
            d="M24 21.66a.696.696 0 01-.108-.039l-.025-.013a1.397 1.397 0 00-.477-.103h-.03v2.36h.03c.137 0 .352-.048.477-.103l.025-.012a.583.583 0 01.108-.04V21.7z"
          />
          <path
            d="M34.64 13.9c.013-.04.025-.077.04-.107l.013-.026c.057-.124.102-.339.102-.477v-.03h-2.36v.03c0 .138.047.353.103.477l.012.026c.015.03.028.067.04.107h2.05z"
          />
          <path
            d="M37.65 13.9a.822.822 0 01.04-.108l.013-.025c.057-.125.102-.34.102-.477v-.03h-2.36v.03c0 .137.047.352.102.477l.012.025c.016.03.028.068.04.108h2.05z"
          />
        </g>

        <g fill="#ad9f4e">
          <path d="M27.8 12.7h.244v2.36H27.8z" />
          <path d="M27.9 15.7h.244v2.36H27.9z" />
          <path d="M35.5 17.8h2.36v.244H35.5z" />
          <path d="M27.8 21.5h.244v2.36H27.8z" />
          <path d="M32.4 17.8h2.36v.244H32.4z" />
        </g>

        <g fill="#b3b3b3">
          <path d="M24.5 12.9h.642v1.92H24.5z" />
          <path d="M24.5 15.9h.642v1.92H24.5z" />
        </g>

        <g fill="#c40808">
          <path d="M25.9 21.72h.642v1.92H25.9z" />
          <path d="M32.65 15.8h1.92v.642H32.6z" />
          <path d="M35.65 15.8h1.92v.642H35.7z" />
        </g>

        <g fill="#1a1a1a">
          <path d="M25.8 12.9h.642v1.92H25.8z" />
          <path d="M25.8 15.9h.642v1.92H25.8z" />
          <path d="M32.65 14.5h1.92v.642H32.6z" />
          <path d="M35.65 14.5h1.92v.642H35.7z" />
        </g>

        <!-- Regulator -->
        <ellipse cx="27.7" cy="2.93" rx="2.31" ry="2.3" fill="#1a1a1a" />
        <path d="M25.4 2.93h4.61v2.3H25.4z" />

        <!-- Reset Button  -->
        <path
          d="M46.1 6.1h1.17v.69H46.1zM52.2 6.1h1.17v.69H52.2zM52.2 1.74h1.17v.69H52.2zM46.1 1.74h1.17v.69H46.1z"
          fill="#b2b2b2"
        />
        <path
          d="M52.5 2.16a.535.535 0 00-.534-.535h-4.49a.535.535 0 00-.534.535v4.28c0 .295.239.535.534.535h4.49c.295 0 .534-.24.534-.535V2.16z"
          fill="#999"
        />

        <circle cx="47.8" cy="6.18" r=".4" />
        <circle cx="51.7" cy="6.18" r=".4" />
        <circle cx="51.7" cy="2.42" r=".4" />
        <circle cx="47.8" cy="2.42" r=".4" />

        <g stroke-width=".1" paint-order="fill stroke">
          <circle
            id="reset-button"
            cx="49.7"
            cy="4.3"
            r="1.4"
            fill="#000"
            stroke="#3f3f3f"
            tabindex="0"
            @mousedown=${()=>this.down()}
            @touchstart=${()=>this.down()}
            @mouseup=${()=>this.up()}
            @mouseleave=${()=>this.leave()}
            @touchend=${()=>this.leave()}
            @keydown=${a=>Se.includes(a.key)&&this.down()}
            @keyup=${a=>Se.includes(a.key)&&this.up()}
          />
        </g>

        <!-- Logo -->
        <g fill="#fff">
          <path d="M55.5 25.1h-3.54v2.42h3.54V25.1zm-.174.174v2.07h-3.19v-2.07h3.19z" />
          <path
            d="M56 23.6a.514.514 0 00-.514-.514h-14a.514.514 0 00-.514.514v1.03c0 .283.23.514.514.514h14A.515.515 0 0056 24.63V23.6z"
          />
        </g>
        <text
          x="41.14"
          y="24.9"
          fill="#2c8240"
          style="font-family: sans-serif; font-weight: bold; font-size: 2.15"
        >
          FRANZININHO
        </text>
        <text
          x="52.2"
          y="26.95"
          fill="#fff"
          style="font-family: sans-serif; font-weight: bold; font-size: 1.78"
        >
          DIY
        </text>
      </svg>
    `}down(){this.resetPressed||(this.resetPressed=!0,this.resetButton.style.stroke="#333",this.dispatchEvent(new CustomEvent("button-press",{detail:"reset"})))}up(){this.resetPressed&&(this.resetPressed=!1,this.resetButton.style.stroke="",this.dispatchEvent(new CustomEvent("button-release",{detail:"reset"})))}leave(){this.resetButton.blur(),this.up()}},o0([$()],kt.prototype,"led1",void 0),o0([$()],kt.prototype,"ledPower",void 0),o0([$()],kt.prototype,"resetPressed",void 0),o0([I0("#reset-button")],kt.prototype,"resetButton",void 0),kt=o0([q("wokwi-franzininho")],kt)}),q1,h0,as=_(()=>{E(),W(),X(),ie(),q1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},h0=class extends G{constructor(){super(...arguments),this.ledPower=!1,this.ledD0=!1,this.pinInfo=[{name:"AOUT",y:16.5,x:137,number:1,signals:[]},{name:"DOUT",y:26.4,x:137,number:2,signals:[]},{name:"GND",y:36.5,x:137,number:3,signals:[Ne()]},{name:"VCC",y:46.2,x:137,number:4,signals:[ze()]}]}render(){let{ledPower:e,ledD0:t}=this;return T`
      <svg
        width="36.232mm"
        height="16.617mm"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 137 59.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="a" width="4.1" height="4.1" patternUnits="userSpaceOnUse">
            <path
              d="m0 0v4.09h0.4v-0.85l0.42 0.381v0.469h0.4v-0.0996l0.109 0.0996h0.711v-0.799l0.42 0.379v0.42h0.398v-0.0488l0.0547 0.0488h0.766v-0.75l0.42 0.381v0.369h0.4v-4.09h-0.4v0.311l-0.334-0.311h-0.598l0.111 0.0996v0.9l-0.42-0.379v-0.621h-0.398v0.25l-0.277-0.25h-0.6l0.0566 0.0508v0.9l-0.42-0.381v-0.57h-0.4v0.201l-0.223-0.201zm0.4 0.359 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.391v0.889l-0.42-0.379zm1.64 0.0605 0.42 0.379v0.891l-0.42-0.381zm-2.46 0.639 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.381v0.898l-0.42-0.379zm-2.46 0.641 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381zm1.64 0.0508 0.42 0.379v0.9l-0.42-0.379zm-2.46 0.65 0.42 0.379v0.9l-0.42-0.379zm1.64 0.0488 0.42 0.381v0.9l-0.42-0.381z"
              fill="#949392"
            />
          </pattern>
          <g id="pin">
            <path
              fill="#c6bf95"
              d="m29 4.6c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-1e-3c0-0.382-0.152-0.748-0.422-1.02s-0.636-0.422-1.02-0.422h-26.1c-0.234 0-0.423 0.189-0.423 0.423v2.04c0 0.234 0.189 0.423 0.423 0.423h26.1z"
            />
            <rect x="0" y="0" width="6.9" height="6.9" />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m113 0h-113v59.5h113zm-1.6 53.2c0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74s4.74 2.12 4.74 4.74zm-110 0c0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74-2.62 0-4.74 2.12-4.74 4.74zm105-51.6c2.62 0 4.74 2.12 4.74 4.74 0 2.62-2.12 4.74-4.74 4.74s-4.74-2.12-4.74-4.74c0-2.62 2.12-4.74 4.74-4.74zm-101 0c-2.62 0-4.74 2.12-4.74 4.74 0 2.62 2.12 4.74 4.74 4.74 2.62 0 4.74-2.12 4.74-4.74 0-2.62-2.12-4.74-4.74-4.74z"
          fill="#0664af"
        />

        <!-- Pins -->
        <use xlink:href="#pin" x="107" y="12" />
        <use xlink:href="#pin" x="107" y="21.3" />
        <use xlink:href="#pin" x="107" y="31.1" />
        <use xlink:href="#pin" x="107" y="40.9" />

        <!-- Sensor -->
        <circle cx="47.7" cy="29.8" r="31.2" fill="none" stroke="#fff" stroke-width=".4px" />
        <circle cx="47.7" cy="29.8" r="28.8" fill="#dedede" />
        <circle cx="47.7" cy="29.8" r="25.8" fill="#d0ccc4" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="#bab3ad" />
        <circle cx="47.7" cy="29.8" r="21.4" fill="url(#a)" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="94.656" y="16.729">AOUT</tspan>
          <tspan x="94.656" y="26.098">DOUT</tspan>
          <tspan x="94.656" y="35.911">GND</tspan>
          <tspan x="94.656" y="45.696">VCC</tspan>
        </text>

        <!-- LEDs -->

        <rect
          style="opacity:1;fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17"
          width="8.5262499"
          height="3.8281121"
          x="81.321793"
          y="5.8179226"
        />
        <rect
          style="opacity:1;fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18"
          width="4.8444595"
          height="3.8281121"
          x="83.162689"
          y="5.8179226"
        />
        ${e&&H`<circle cx="85.5" cy="8" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <rect
          style="fill:#999999;stroke-width:1.5747;paint-order:stroke markers fill"
          id="rect17-9"
          width="8.5262499"
          height="3.8281121"
          x="81.018036"
          y="48.700188"
        />
        <rect
          style="fill:#e6e6e6;stroke-width:2.05589;paint-order:stroke markers fill"
          id="rect18-0"
          width="4.8444595"
          height="3.8281121"
          x="82.858932"
          y="48.700188"
        />
        ${t&&H`<circle cx="85" cy="50" r="1.8" fill="#03f704" filter="url(#ledFilter)" />`}
        <text fill="#ffffff" font-family="sans-serif" font-size="3px">
          <tspan x="80.213432" y="4.7265162">PWR LED</tspan>
          <tspan x="80.463821" y="55.852409">D0 LED</tspan>
        </text>
      </svg>
    `}},q1([$()],h0.prototype,"ledPower",void 0),q1([$()],h0.prototype,"ledD0",void 0),h0=q1([q("wokwi-gas-sensor")],h0)}),Mr,U1,rs=_(()=>{E(),W(),X(),Mr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},U1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"VCC",x:71.3,y:94.5,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"TRIG",x:81.3,y:94.5,signals:[]},{name:"ECHO",x:91.3,y:94.5,signals:[]},{name:"GND",x:101.3,y:94.5,signals:[{type:"power",signal:"GND"}]}]}render(){return T`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 45 25"
        height="25mm"
        width="45mm"
        font-family="monospace"
      >
        <defs>
          <pattern patternUnits="userSpaceOnUse" width="2" height="2" id="checkerboard">
            <path d="M0 0h1v1H0zM1 1h1v1H1z" />
          </pattern>
          <radialGradient id="grad1" cx="8.96" cy="10.04" r="3.58" gradientUnits="userSpaceOnUse">
            <stop stop-color="#777" offset="0" />
            <stop stop-color="#b9b9b9" offset="1" />
          </radialGradient>
          <g id="sensor-unit">
            <circle cx="8.98" cy="10" r="8.61" fill="#dcdcdc" />
            <circle cx="8.98" cy="10" r="7.17" fill="#222" />
            <circle cx="8.98" cy="10" r="5.53" fill="#777" fill-opacity=".992" />
            <circle cx="8.98" cy="10" r="3.59" fill="url(#grad1)" />
            <circle cx="8.99" cy="10" r=".277" fill="#777" fill-opacity=".818" />
            <circle cx="8.98" cy="10" r="5.53" fill="url(#checkerboard)" opacity=".397" />
          </g>
        </defs>
        <path
          d="M0 0v20.948h45V0zm1.422.464a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zM1.422 18.484a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1zm41.956 0a1 1 0 01.004 0 1 1 0 011 1 1 1 0 01-1 1 1 1 0 01-1-1 1 1 0 01.996-1z"
          fill="#456f93"
        />
        <path
          d="M15.293 5.888l2.934-2.934v3.124l2.944 2.943v10.143M23.269 19.037v-2.473l-.966-.965v-12.5l2.577 1.488 4.741 4.741"
          fill="none"
          stroke="#355a7c"
          stroke-width=".858"
        />
        <use xlink:href="#sensor-unit" />
        <use xlink:href="#sensor-unit" x="27.12" />
        <g fill="none" stroke="#505132" stroke-width=".368">
          <circle cx="43.4" cy="1.46" r="1" />
          <circle cx="43.4" cy="19.5" r="1" />
          <circle cx="1.43" cy="1.46" r="1" />
          <circle cx="1.43" cy="19.5" r="1" />
        </g>
        <rect
          ry="2.07"
          y=".626"
          x="17.111"
          height="4.139"
          width="10.272"
          fill="#878787"
          stroke="#424242"
          stroke-width=".368"
        />
        <g fill="black">
          <rect x="17.87" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="20.41" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="22.95" y="18" ry=".568" width="2.25" height="2.271" />
          <rect x="25.49" y="18" ry=".568" width="2.25" height="2.271" />
        </g>
        <g fill="#ccc" stroke-linecap="round" stroke-width=".21">
          <rect x="18.61" y="19" width=".75" height="7" rx=".2" />
          <rect x="21.15" y="19" width=".75" height="7" rx=".2" />
          <rect x="23.69" y="19" width=".75" height="7" rx=".2" />
          <rect x="26.23" y="19" width=".75" height="7" rx=".2" />
        </g>
        <text font-weight="400" font-size="2.2" fill="#e6e6e6" stroke-width=".055">
          <tspan y="8" x="17.6">HC-SR04</tspan>
        </text>
        <text
          transform="rotate(-90)"
          font-weight="400"
          font-size="1.55"
          fill="#e6e6e6"
          stroke-width=".039"
        >
          <tspan x="-17.591" y="19.561">VCC</tspan>
          <tspan x="-17.591" y="22.101">TRIG</tspan>
          <tspan x="-17.591" y="24.641">ECHO</tspan>
          <tspan x="-17.591" y="27.181">GND</tspan>
        </text>
      </svg>
    `}},U1=Mr([q("wokwi-hc-sr04")],U1)}),Ar,W1,ns=_(()=>{E(),W(),X(),ie(),Ar=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},W1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",y:17.8,x:87,number:1,signals:[Ne()]},{name:"VCC",y:27.5,x:87,number:2,signals:[ze()]},{name:"OUT",y:37.5,x:87,number:3,signals:[]}]}render(){return T`
      <svg
        width="23.4mm"
        height="20.943mm"
        version="1.1"
        viewBox="0 0 88.4 79.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-62.6 41.4c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79zm0-36.7c2.65 0 4.79 2.15 4.79 4.79 0 2.64-2.15 4.79-4.79 4.79-2.64 0-4.79-2.15-4.79-4.79 0-2.65 2.15-4.79 4.79-4.79z"
          fill="#19365e"
        />
        <g transform="rotate(-90 31 151)">
          <text
            x="132.20599"
            y="184.995"
            fill="#fffefe"
            font-family="sans-serif"
            font-size="10.3px"
          >
            s
          </text>
        </g>
        <circle cx="22.6" cy="46.9" r="3.23" fill="#bbb9b9" />
        <circle cx="33.4" cy="46.9" r="3.23" fill="#bbb9b9" />
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g
          transform="translate(-6.88 -4.2)"
          fill="#0e0f0d"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.83px"
        >
          <circle cx="29.8" cy="22.6" r="2.59" />
          <circle cx="29.8" cy="12.2" r="2.59" />
          <circle cx="29.8" cy="41.3" r="2.59" />
          <circle cx="39.9" cy="22.6" r="2.59" />
          <circle cx="39.9" cy="12.2" r="2.59" />
          <circle cx="39.9" cy="41.3" r="2.59" />
        </g>
        <circle
          cx="8.58"
          cy="9.42"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <circle
          cx="8.58"
          cy="46.2"
          r="4.79"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.1px"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="26.5" y="59.8" width="16.4" height="20.9" fill="#d3d9de" />
          <circle cx="34.8" cy="64.3" r="2.37" fill="#a8b2c8" />
          <path
            d="m40.7 62.8h-2.75v19.2c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h1e-3c0.364 0 0.714-0.144 0.971-0.402 0.258-0.258 0.403-0.607 0.403-0.971v-19.2z"
            fill="#b9c5de"
          />
          <rect x="37.9" y="62.8" width="2.75" height="17.9" fill="#a8b2c8" />
          <path
            d="m32.4 69.5h-2.75v12.5c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.607 0.402 0.972 0.402s0.714-0.144 0.972-0.402c0.257-0.258 0.402-0.607 0.402-0.971v-12.5z"
            fill="#b9c5de"
          />
          <g fill="#a8b2c8">
            <rect x="29.6" y="69.5" width="2.75" height="11.2" />
            <path
              d="m35.5 72.2c0.142 0 0.277-0.056 0.377-0.156 0.101-0.1 0.157-0.236 0.157-0.377v-1.68c0-0.142-0.056-0.277-0.157-0.377-0.1-0.1-0.235-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.971 0.403-0.258 0.257-0.403 0.607-0.403 0.971v1e-3c0 0.364 0.145 0.713 0.403 0.971 0.257 0.258 0.607 0.402 0.971 0.402h3.97z"
            />
            <path
              d="m38.8 65.5c0.141 0 0.277-0.056 0.377-0.156s0.157-0.236 0.157-0.377v-1.68c0-0.142-0.057-0.277-0.157-0.377-0.1-0.101-0.236-0.157-0.377-0.157h-3.97c-0.364 0-0.714 0.145-0.972 0.403-0.257 0.257-0.402 0.607-0.402 0.971v1e-3c0 0.364 0.145 0.713 0.402 0.971 0.258 0.258 0.608 0.402 0.972 0.402h3.97z"
            />
          </g>
        </g>
        <path
          d="m31.8 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <path
          d="m21.7 15h2.49v-6.79c0-0.33-0.131-0.647-0.365-0.88-0.233-0.234-0.55-0.365-0.88-0.365h-1e-3c-0.33 0-0.647 0.131-0.88 0.365-0.234 0.233-0.365 0.55-0.365 0.88z"
          fill="#d2d2d2"
        />
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="29.2" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="29" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <rect x="47" y="20" width="13.4" height="4.43" fill="#bbb9b9" />
          <rect x="50.3" y="19.9" width="6.77" height="4.74" fill="#29261c" />
        </g>
        <path
          d="m38.9 23.3h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m38.9 14.1h15.9v7.76h-15.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".6px"
        />
        <path
          d="m37.4 15.4h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z"
          fill="#fdfefe"
        />
        <clipPath id="c">
          <path d="m44.3 19.6h-19v19.1c0 5.24 4.24 9.48 9.48 9.48 5.24 0 9.48-4.24 9.48-9.48z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#c)">
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#fff"
          />
        </g>
        <path
          d="m35.4 15.4h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          fill="#d5d5d5"
        />
        <clipPath id="b">
          <path
            d="m42.3 19.6h-15v18.8c0 1.98 0.789 3.89 2.19 5.29 1.4 1.4 3.31 2.19 5.29 2.19s3.89-0.788 5.29-2.19c1.4-1.4 2.19-3.31 2.19-5.29z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <g fill="#b1b1b1">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" />
            <path d="m41.3 30.4-3.18-3.2v-7.56h3.18z" />
          </g>
          <path
            d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            fill="#e2e2e2"
          />
          <clipPath id="a">
            <path
              d="m30.6 18.1c0 8.12-1.48 16.2-0.263 24.3 0.388 2.58 1.14 4.94 2.59 7.11 0.478 0.718 0.956 1.5 1.51 2.16 0.201 0.236 0.416 0.375 0.672 0.529 0.102 0.061 0.438 0.157 0.319 0.157-3.1 0-5.53-2.5-7.49-4.64-4.21-4.59-5.36-8.3-5.88-14.5-0.078-0.921-0.402-1.9-0.353-2.81 0.073-1.36 0.578-2.79 0.921-4.11 0.564-2.16 1.08-4.18 2.51-5.92 0.417-0.508 0.545-1.27 1.08-1.69 0.624-0.494 2.43-0.722 3.1-0.28 0.189 0.124 0.829 0.279 0.829 0.56"
            />
          </clipPath>
          <g clip-path="url(#a)">
            <path d="m31.4 29.6v-10h-3.02v13.7h12.9l-3.67-3.65z" fill="#c7c7c7" />
          </g>
        </g>
        <rect x="17.3" y="11.7" width="21.3" height="3.68" fill="#fdfefe" />
        <path
          d="m64 9.39h-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
      </svg>
    `}},W1=Ar([q("wokwi-heart-beat-sensor")],W1)}),Hl,H0,is=_(()=>{E(),W(),X(),ie(),Hl=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},H0=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"VCC",y:55,x:7,number:1,signals:[ze()]},{name:"DT",y:36.3,x:7,number:2,signals:[]},{name:"SCK",y:46.2,x:7,number:3,signals:[]},{name:"GND",y:26.5,x:7,number:4,signals:[Ne()]}]}get dimension(){switch(this.type){case"50kg":return{width:580,height:430};case"5kg":return{width:507,height:269};case"gauge":return{width:509,height:200};default:return{width:580,height:430}}}static get styles(){return me`
      text {
        user-select: none;
      }
    `}renderSensor(){switch(this.type){case"gauge":return H`
       <!-- Gauge Pressure Sensor -->
       <g
         transform="translate(412.5 99.5) scale(-1 1) translate(-94.5 -56.5)">
         <path d="m53.5 56.5l135-56" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 56.5l133-33" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m52.5 56.5l133-7" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m51.5 56.5l136 18" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <path
           d="m50.5 113c-14.636 0-26.5-25.296-26.5-56.5s11.864-56.5 26.5-56.5 26.5 25.296 26.5 56.5-11.864 56.5-26.5 56.5zm-1-88c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7zm0 77c3.5899 0 6.5-3.134 6.5-7s-2.9101-7-6.5-7-6.5 3.134-6.5 7 2.9101 7 6.5 7z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m0 54.1l33-5.1v17l-33-5.1v-6.8z" fill="#D8D8D8" stroke="#979797" />
         <circle cx="50" cy="57" r="20" fill="#D8D8D8" stroke="#979797" />
         <text
           transform="translate(50 56.5) scale(-1 1) translate(-50 -56.5)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="16"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="38.4414062" y="62">GP</tspan>
         </text>
       </g>`;case"5kg":return H`
       <!-- 5kg Load Sensor -->
       <g
         transform="translate(413 133.5) scale(-1 1) translate(-94 -133.5)">
         <path
           d="m0.5 0.5v266h62v-266h-62zm31 123c-12.698 0-23-9.8445-23-22 0-12.155 10.302-22 23-22s23 9.8445 23 22c0 12.155-10.302 22-23 22zm0 57c-12.698 0-23-9.8445-23-22s10.302-22 23-22 23 9.8445 23 22-10.302 22-23 22z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <path d="m53.5 51.5l133-10" stroke="#F01919" stroke-linecap="square" stroke-width="3" />
         <path d="m54.5 57.5l131 8" stroke="#000" stroke-linecap="square" stroke-width="3" />
         <path d="m55.5 64.5l130 27" stroke="#C8C8C8" stroke-linecap="square" stroke-width="3" />
         <path d="m56.5 71.5l131 43" stroke="#24C22B" stroke-linecap="square" stroke-width="3" />
         <rect x="3.5" y="43.5" width="57" height="33" rx="11" fill="url(#e)" stroke="#979797" />
         <text
           transform="translate(28.5 245) scale(-1 1) translate(-28.5 -245)"
           fill="#FBFBFB"
           font-family="Arial-ItalicMT, Arial"
           font-size="14"
           font-style="italic"
         >
           <tspan x="17.2138672" y="250">5kg</tspan>
         </text>
       </g>`;default:return H`
       <!-- 50kg Load Sensor -->
       <g
         transform="translate(448 212) scale(-1 1) translate(-131 -212)"
       >
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 106)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path
           d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
           fill="#D8D8D8"
           stroke="#979797"
         />
         <g transform="translate(18 17)" fill="#D8D8D8">
           <path
             d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
           />
           <rect x="61" y="24" width="13" height="24" />
           <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
         </g>
         <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
         <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
         <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
         <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <g transform="translate(0 212)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <g transform="translate(0 318)">
           <path
             d="m30 0.5c-16.292 0-29.5 13.208-29.5 29.5v46c0 16.292 13.208 29.5 29.5 29.5h46c16.292 0 29.5-13.208 29.5-29.5v-46c0-16.292-13.208-29.5-29.5-29.5h-46zm-3 9h40c9.1127 0 16.5 7.3873 16.5 16.5v54c0 9.1127-7.3873 16.5-16.5 16.5h-40c-9.1127 0-16.5-7.3873-16.5-16.5v-54c0-9.1127 7.3873-16.5 16.5-16.5z"
             fill="#D8D8D8"
             stroke="#979797"
           />
           <g transform="translate(18 17)" fill="#D8D8D8">
             <path
               d="m63 48h-36c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36c0 7.1797-5.8203 13-13 13h-37c-7.1797 0-13-5.8203-13-13v-43c-8.7926e-16 -7.1797 5.8203-13 13-13h37c6.8432 0 12.451 5.2876 12.962 12h0.03789v1c0-0.33647-0.012783-0.66996-0.03789-1h-35.962c-2.7614 0-5 2.2386-5 5s2.2386 5 5 5h36v24z"
             />
             <rect x="61" y="24" width="13" height="24" />
             <rect x="30.5" y=".5" width="32" height="72" rx="11" stroke="#979797" />
           </g>
           <circle cx="64.5" cy="53.5" r="7.5" fill="url(#b)" />
           <ellipse cx="64.5" cy="25" rx="4.5" ry="4" fill="#737373" />
           <ellipse cx="64.5" cy="82" rx="4.5" ry="4" fill="#737373" />
           <path d="m106.5 48.25h21" stroke="#979797" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 53.25h21" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
           <path d="m106.5 58.25h21" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         </g>
         <path d="m128.5 53.5h82" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 68.5h60" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5h50" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 94.5h48" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5h36" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 371.25h94" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m225.5 118.5v253" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 265.25h83" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m213.5 96.5v169" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m201.5 71.5v88" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m211.5 44.5v9" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m128.5 159.25h71" stroke="#FF7F7F" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.5v212" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m147.25 58v212" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m162.25 48v317.5" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.25 154.5v104" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m129 376.23h6" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m136.5 164.15h-8" stroke="#D3D1D1" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 58.15h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 48.208h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 154.1h-52" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m180.5 260.2h-51" stroke="#999B7D" stroke-linecap="square" stroke-width="3" />
         <path d="m161.5 366.2h-34" stroke="#8A8198" stroke-linecap="square" stroke-width="3" />
         <path d="m146.5 270.25h-18" stroke="#EFEFEF" stroke-linecap="square" stroke-width="3" />
         <text
           transform="translate(94.5 265) scale(-1 1) translate(-94.5 -265)"
           fill="#FBFBFB"
           font-family="Arial-BoldItalicMT, Arial"
           font-size="14"
           font-style="italic"
           font-weight="bold"
         >
           <tspan x="87.1137695" y="270">A-</tspan>
           <tspan x="87.5" y="164">E-</tspan>
           <tspan x="85.7431641" y="57">E+</tspan>
           <tspan x="86.2431641" y="377">A+</tspan>
         </text>
       </g>`}}render(){let{width:e,height:t}=this.dimension;return T`
      <svg
        width="${+e/10}mm"
        height="${+t/10}mm"
        viewBox="0 0 ${e} ${t}"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <path
            id="f"
            d="m317 74c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 23c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0 24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-120c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm-298 98c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-25c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm0-24c-3.866 0-7-3.134-7-7s3.134-7 7-7 7 3.134 7 7-3.134 7-7 7zm9.5 115c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm0-156c-6.3513 0-11.5-5.1487-11.5-11.5s5.1487-11.5 11.5-11.5 11.5 5.1487 11.5 11.5-5.1487 11.5-11.5 11.5zm-28.5-34h340v200h-340v-200z"
          />
          <path id="d" d="m0 0h340v200h-340v-200z" />
          <mask id="g" x="0" y="0" width="340" height="200" fill="white">
            <use xlink:href="#d" />
          </mask>
          <linearGradient id="a" y1="50%" y2="50%">
            <stop stop-color="#767676" offset="0" />
            <stop stop-color="#FFFEDF" offset="1" />
          </linearGradient>
          <radialGradient id="b" r="100%">
            <stop stop-color="#8A8A8A" offset="0" />
            <stop offset="1" />
          </radialGradient>
          <radialGradient
            id="e"
            r="100%"
            gradientTransform="translate(.5 .5) scale(.58621 1) rotate(90) translate(-.5 -.5)"
          >
            <stop stop-color="#fff" offset="0" />
            <stop stop-color="#E7E7E7" offset="1" />
          </radialGradient>
        </defs>
        <g fill="none" fill-rule="evenodd">
          <mask id="c" fill="white">
            <use xlink:href="#f" />
          </mask>
          <g
            fill="#1C8944"
            mask="url(#c)"
            stroke="#ADA216"
            stroke-dasharray="1,1"
            stroke-opacity=".53643"
            stroke-width="4"
          >
            <use mask="url(#g)" xlink:href="#d" />
          </g>
          <g fill="#D2CDC3" mask="url(#c)">
            <g transform="translate(10 34)">
              <rect y="25" width="17" height="18" />
              <rect x="298" width="17" height="18" />
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(6 27)">
              <rect x="298" y="1" width="26" height="147" stroke="#fff" stroke-width="2" />
              <rect x="1" y="25" width="25" height="102" stroke="#fff" stroke-width="2" />
              <text
                font-family="Arial-BoldItalicMT, Arial"
                font-size="14"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="28.4448242" y="45" fill="#FBFBFB">GND</tspan>
                <tspan x="28.1689453" y="69" fill="#FBFBFB">DT</tspan>
                <tspan x="27.2207031" y="94" fill="#FBFBFB">SCK</tspan>
                <tspan x="28.2207031" y="119" fill="#FBFBFB">VCC</tspan>
                <tspan x="274" y="45" fill="#FBFBFB">E-</tspan>
                <tspan x="274.492188" y="18" fill="#FBFBFB">E+</tspan>
                <tspan x="274.058594" y="117" fill="#FBFBFB">B-</tspan>
                <tspan x="274.050781" y="140" fill="#FBFBFB">B+</tspan>
                <tspan x="274.058594" y="69" fill="#FBFBFB">A-</tspan>
                <tspan x="274.050781" y="94" fill="#FBFBFB">A+</tspan>
                <tspan x="98.2929688" y="160" fill="#FBFBFB">Load Cell Amp</tspan>
                <tspan x="126.132812" y="140" fill="#FBFBFB">HX711</tspan>
              </text>
            </g>
          </g>
          <g mask="url(#c)">
            <g transform="translate(122 28)">
              <rect
                x="14.5"
                y=".5"
                width="36"
                height="98"
                fill="#434341"
                fill-rule="evenodd"
                stroke="#3B3939"
              />
              <rect x="51" y="2" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="15" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="27" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="40" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="52" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="65" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="77" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect x="51" y="90" width="14" height="6" fill="url(#a)" fill-rule="evenodd" />
              <rect
                transform="translate(7 5) scale(-1 1) translate(-7 -5)"
                y="2"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 18) scale(-1 1) translate(-7 -18)"
                y="15"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 31) scale(-1 1) translate(-7 -31)"
                y="28"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 43) scale(-1 1) translate(-7 -43)"
                y="40"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 56) scale(-1 1) translate(-7 -56)"
                y="53"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 68) scale(-1 1) translate(-7 -68)"
                y="65"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 80) scale(-1 1) translate(-7 -80)"
                y="77"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <rect
                transform="translate(7 93) scale(-1 1) translate(-7 -93)"
                y="90"
                width="14"
                height="6"
                fill="url(#a)"
                fill-rule="evenodd"
              />
              <circle
                cx="20"
                cy="5"
                r="3"
                fill="#211919"
                fill-opacity=".54978"
                fill-rule="evenodd"
                stroke="#000"
              />
              <text
                transform="translate(27 52) rotate(-90) translate(-27 -52)"
                fill="none"
                font-family="Arial-BoldItalicMT, Arial"
                font-size="12"
                font-style="italic"
                font-weight="bold"
              >
                <tspan x="9.09960938" y="56" fill="#BBBBBB">HX711</tspan>
              </text>
            </g>
          </g>
          ${this.renderSensor()}
        </g>
      </svg>
    `}},Hl([$()],H0.prototype,"type",void 0),H0=Hl([q("wokwi-hx711")],H0)}),X1,d0,ss=_(()=>{E(),W(),X(),ie(),X1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},d0=class extends G{constructor(){super(...arguments),this.screenWidth=240,this.screenHeight=320,this.flipHorizontal=!1,this.flipVertical=!1,this.pinInfo=[{name:"VCC",x:48.3,y:287.2,signals:[{type:"power",signal:"VCC"}]},{name:"GND",x:57.9012,y:287.2,signals:[{type:"power",signal:"GND"}]},{name:"CS",x:67.5024,y:287.2,signals:[te("SS")]},{name:"RST",x:77.1036,y:287.2,signals:[]},{name:"D/C",x:86.7048,y:287.2,signals:[]},{name:"MOSI",x:96.306,y:287.2,signals:[te("MOSI")]},{name:"SCK",x:105.9072,y:287.2,signals:[te("SCK")]},{name:"LED",x:115.5084,y:287.2,signals:[]},{name:"MISO",x:125.1096,y:287.2,signals:[te("MISO")]}]}static get styles(){return me`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 8px;
        top: 28px;
        width: 159px;
        height: 212px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `}get canvas(){return this.shadowRoot?.querySelector("canvas")}firstUpdated(){this.dispatchEvent(new CustomEvent("canvas-ready"))}renderSVG(){return T`<svg
      width="46.5mm"
      height="77.6mm"
      version="1.1"
      viewBox="0 0 46.5 77.6"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <!-- Board -->
      <path
        d="m8.8e-7 3.37e-6v77.6h46.5v-77.6zm43.1 1.78a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm0 70.7a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm39.4 0.0946a1.8 1.8 0 0 1 1.8 1.8 1.8 1.8 0 0 1-1.8 1.8 1.8 1.8 0 0 1-1.8-1.8 1.8 1.8 0 0 1 1.8-1.8zm-31 2.68h1.41v1.34h-1.41zm2.53 0h1.41v1.34h-1.41zm2.56 0h1.41v1.34h-1.41zm2.54 0h1.41v1.34h-1.41zm12.7 0h1.41v1.34h-1.41zm-10.1 0.0119h1.41v1.34h-1.41zm2.54 0.0119h1.41v1.34h-1.41zm5.08 0h1.41v1.34h-1.41zm-2.53 0.0114h1.41v1.34h-1.41z"
        fill="#931917"
        stroke-width="0"
      />

      <!-- LCD Panel -->
      <path d="m0.17 5.65v64.6h46.1v-64.6zm6.46 62.9h34.7v1.7h-34.7z" fill="#f6e1f1" />
      <rect
        x="11.2"
        y="66.7"
        width="24.2"
        height="6.24"
        rx="1"
        ry="1"
        fill="#bdab16"
        opacity=".4"
      />
      <rect x="1.62" y="6.79" width="43.3" height="61.9" />
      <rect
        x="10.8"
        y="74.6"
        width="24.2"
        height="2.83"
        fill="none"
        stroke="#fff"
        stroke-width=".27"
      />

      <!-- Pins -->
      <g fill="#ccc">
        <path
          d="m11.8 75v1.99h1.98v-1.99zm0.988 0.397a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <path
          id="round-pin"
          d="m15.3 75a1 1 0 0 0-0.987 1 1 1 0 0 0 1 1 1 1 0 0 0 1-1 1 1 0 0 0-1-1 1 1 0 0 0-0.0134 0zm0.0093 0.4a0.6 0.6 0 0 1 0.0041 0 0.6 0.6 0 0 1 0.6 0.6 0.6 0.6 0 0 1-0.6 0.6 0.6 0.6 0 0 1-0.6-0.6 0.6 0.6 0 0 1 0.596-0.6z"
        />
        <use xlink:href="#round-pin" x="2.54" />
        <use xlink:href="#round-pin" x="5.08" />
        <use xlink:href="#round-pin" x="7.62" />
        <use xlink:href="#round-pin" x="10.16" />
        <use xlink:href="#round-pin" x="12.7" />
        <use xlink:href="#round-pin" x="15.24" />
        <use xlink:href="#round-pin" x="17.78" />
      </g>
      <text font-family="monospace" font-size="3.5px" fill="#fff">
        <tspan x="8.2" y="76.9">1</tspan>
        <tspan x="35.6" y="76.9">9</tspan>
        <tspan x="14.2" y="4.3" font-size="4.6px">ILI9341</tspan>
      </text>
    </svg>`}render(){let{screenWidth:e,screenHeight:t,flipHorizontal:a,flipVertical:r}=this,i=a||r?`transform: scaleX(${a?-1:1}) scaleY(${r?-1:1});`:"";return T`
      <div class="container">
        ${this.renderSVG()}
        <canvas
          width="${e}"
          height="${t}"
          class="pixelated"
          style=${i}
        ></canvas>
      </div>
    `}},X1([$()],d0.prototype,"flipHorizontal",void 0),X1([$()],d0.prototype,"flipVertical",void 0),d0=X1([q("wokwi-ili9341")],d0)}),Pr,K1,cs=_(()=>{E(),W(),X(),ie(),Pr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},K1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",y:87.75,x:20.977,number:1,signals:[Ne()]},{name:"VCC",y:87.75,x:30.578,number:2,signals:[ze()]},{name:"DAT",y:87.75,x:40.18,number:3,signals:[]}]}render(){return T`
      <svg
        version="1.1"
        viewBox="0 0 61.1 88.7"
        width="16.178mm"
        height="23.482mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#171514">
          <path
            d="m61.1 4.85c0-2.68-2.17-4.85-4.85-4.85h-51.4c-2.68 0-4.85 2.17-4.85 4.85v61c0 2.68 2.17 4.85 4.85 4.85h51.4c2.68 0 4.85-2.17 4.85-4.85zm-7.43 53.3c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14s-4.14-1.86-4.14-4.14c0-2.29 1.85-4.14 4.14-4.14zm-46.3 0c2.29 0 4.14 1.86 4.14 4.14 0 2.28-1.85 4.14-4.14 4.14-2.29 0-4.14-1.86-4.14-4.14 0-2.29 1.85-4.14 4.14-4.14z"
            stroke-width=".987"
          />
          <rect x="16.5" y="58.2" width="28.2" height="8.28" stroke="#fff" stroke-width=".888px" />
          <rect x="14.2" y="23" width="11.3" height="4.66" stroke="#fff" stroke-width=".888px" />
        </g>
        <rect x="15.2" y="23.7" width="9.44" height="3.23" fill="#a19e9e" stroke-width=".987" />
        <g fill="#171514" stroke="#fff" stroke-width=".888px">
          <rect x="14.2" y="33" width="11.3" height="4.66" />
          <rect x="31.6" y="23" width="11.3" height="4.66" />
          <rect x="31.6" y="33" width="11.3" height="4.66" />
        </g>
        <g fill="#433b38" stroke-width=".987">
          <rect x="17.7" y="59.1" width="6.47" height="6.47" />
          <rect x="27.3" y="59.1" width="6.47" height="6.47" />
          <rect x="37" y="59.1" width="6.47" height="6.47" />
        </g>
        <g fill="#9f9f9f" stroke-width=".987">
          <path
            d="m22.4 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m32 62.5c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
          />
          <path
            d="m41.6 62.5c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
          />
        </g>
        <text transform="rotate(90)" fill="#ffffff" font-size="5px">
          <tspan x="45.369" y="-37.601">DAT</tspan>
          <tspan x="45.609" y="-28.801">VCC</tspan>
          <tspan x="45.359" y="-20.2">GND</tspan>
          <text font-size="5.71px">
            <tspan
              x="16.234 18.076 22.422 24.263 28.608 32.018 35.112 36.639 40.05 43.144 46.553"
              y="-52.266"
            >
              IR Reciever
            </tspan>
          </text>
        </text>
        <g fill="none" stroke="#fff">
          <path
            d="m56.3 6.32c-0.654 0.514-1.48 0.82-2.37 0.82-0.895 0-1.72-0.306-2.37-0.82"
            stroke-width=".316px"
          />
          <path
            d="m57.4 7.97c-0.949 0.745-2.14 1.19-3.44 1.19-1.3 0-2.49-0.445-3.44-1.19"
            stroke-width=".395px"
          />
          <path
            d="m58.9 9.32c-1.38 1.08-3.11 1.73-5 1.73s-3.62-0.646-5-1.73"
            stroke-width=".395px"
          />
        </g>
        <path
          d="m20.4 10.2h-6.13c-0.382 0-0.691 0.309-0.691 0.691v6.2c0 0.382 0.309 0.691 0.691 0.691h13c0.931 0.0563 1.88 0.0563 2.81 0h12.7c0.381 0 0.691-0.309 0.691-0.691v-6.2c0-0.382-0.31-0.691-0.691-0.691h-5.88c-1.39-3.12-4.55-5.31-8.23-5.31-3.68 0-6.84 2.19-8.23 5.31zm0.463 0.691c1.18-3.1 4.21-5.31 7.77-5.31 3.55 0 6.59 2.21 7.76 5.31h6.35v6.2h-12.7c-0.914 0.0563-1.85 0.0563-2.77 0h-13v-6.2z"
          fill="#fff"
          stroke-width=".987"
        />
        <path
          d="m28.6 6.32c4.01 0 7.27 3.26 7.27 7.27 0 4.01-14.5 4.01-14.5 0 0-4.01 3.26-7.27 7.27-7.27z"
          fill="#2d2624"
          stroke-width=".987"
        />
        <clipPath id="b">
          <path
            d="m37.2 14.5c4.06 0 7.36 3.3 7.36 7.36 0 4.06-14.7 4.06-14.7 0 0-4.06 3.3-7.36 7.36-7.36z"
          />
        </clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#b)">
          <path
            d="m37.2 12.3c-0.069 0.303 0.377 0.714 0.536 0.965 0.504 0.799 0.744 1.43 1.07 2.3 1.01 2.7 0.775 5.41 0.775 8.2 0 0.121 0.155-0.196 0.262-0.254 0.233-0.126 0.484-0.232 0.724-0.345 0.727-0.341 1.47-0.602 2.24-0.833 2.84-0.852 4.9-0.521 6.1-3.77 0.26-0.704 0.404-1.57 0.22-2.31-0.225-0.9-2.44-3.28-3.27-3.7-1.35-0.675-3.05-0.667-4.43-1.01-1.3-0.326-3.08-0.498-4.11 0.524"
            fill="#483f3c"
          />
        </g>
        <rect x="19.1" y="11" width="19.1" height="5.51" fill="#2d2624" stroke-width=".987" />
        <clipPath id="a"><rect x="27.6" y="19.3" width="19.3" height="5.58" /></clipPath>
        <g transform="matrix(.987 0 0 .987 -8.13 -8.03)" clip-path="url(#a)">
          <path
            d="m38.1 18.8c0.144 0.284 0.197 0.749 0.286 1.07 0.466 1.68 0.509 3.53 0.399 5.27-0.041 0.653-0.374 1.31-0.374 1.96 0 0.041 0.076-0.032 0.116-0.043 0.154-0.042 0.14-0.034 0.29-0.06 0.375-0.063 0.754-0.104 1.13-0.153 0.884-0.115 1.77-0.241 2.66-0.34 2.32-0.26 5.58 0.4 6.53-2.44 0.185-0.557 0.236-1.13 0.289-1.72 0.054-0.587 0.14-1.38-0.037-1.95-0.922-3-4.9-1.81-7.22-1.81-0.773 0-1.54 0.084-2.3 0.236-0.055 0.011-0.659 0.108-0.659 0.114"
            fill="#483f3c"
          />
        </g>
        <g fill="#a19e9e" stroke-width=".987">
          <circle cx="16.5" cy="14" r="1.44" />
          <circle cx="40.5" cy="14" r="1.44" />
          <rect x="15.2" y="33.7" width="9.44" height="3.23" />
          <rect x="32.5" y="23.7" width="9.44" height="3.23" />
          <rect x="32.5" y="33.7" width="9.44" height="3.23" />
        </g>
        <g stroke-width=".987">
          <rect x="17.9" y="23.7" width="3.93" height="3.23" fill="#8e7147" />
          <rect x="34.8" y="24.1" width="4.88" height="2.44" fill="#171514" />
          <rect x="34.8" y="34.1" width="4.88" height="2.44" fill="#171514" />
          <text fill="#ffffff" font-size="2.2px" stroke-width=".987">
            <tspan x="35.267719 36.591557 37.915394" y="26.1">103</tspan>
            <tspan x="35.267719 36.591557 37.915394" y="36.12">102</tspan>
          </text>
          <rect x="17.9" y="33.7" width="3.93" height="3.23" fill="#ccf9f9" />
        </g>
      </svg>
    `}},K1=Pr([q("wokwi-ir-receiver")],K1)}),Or,Rr,_r,Y1,os=_(()=>{E(),W(),X(),st(),Or=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Rr={power:162,menu:226,test:34,plus:2,back:194,prev:224,play:168,next:144,0:104,minus:152,c:176,1:48,2:24,3:122,4:16,5:56,6:90,7:66,8:74,9:82},_r={o:"power",m:"menu",t:"test","+":"plus",b:"back",arrowleft:"prev",p:"play",arrowright:"next",0:"0","-":"minus",c:"c",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9"},Y1=class extends G{static get styles(){return me`
      use {
        fill: #fff;
      }

      use.red {
        fill: #e6252e;
      }

      use.black {
        fill: #121115;
      }

      use[tabindex] {
        cursor: pointer;
      }

      use.active {
        fill: #8c8;
      }

      use.red.active,
      use.black.active {
        fill: green;
      }

      use:focus {
        --circle-stroke-color: cyan;
        outline: none;
      }
    `}eventHandler(e,t,a){e.focus();let r=Rr[t];switch(a){case"up":e.classList.remove("active"),this.dispatchEvent(new CustomEvent("button-release",{detail:{key:t,irCode:r}}));break;case"down":e.classList.add("active"),this.dispatchEvent(new CustomEvent("button-press",{detail:{key:t,irCode:r}}));break}}buttonEvent(e,t){let a=e.target;if(!(a instanceof SVGElement))return null;let r=a.dataset.btn??"";r!=null&&(e.preventDefault(),this.eventHandler(a,r,t))}keyboardEvent(e,t){Se.includes(e.key)&&this.buttonEvent(e,t);let a=e.target,r=_r[e.key.toLowerCase()];if(!(a instanceof SVGElement)||r==null)return;let i=this.shadowRoot?.querySelector(`use[data-btn="${r}"]`);i&&i instanceof SVGElement&&this.eventHandler(i,r,t)}render(){return T`
      <svg
        version="1.1"
        viewBox="0 0 151 316"
        width="40mm"
        height="83.653mm"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @mousedown=${e=>this.buttonEvent(e,"down")}
        @mouseup=${e=>this.buttonEvent(e,"up")}
        @touchstart=${e=>this.buttonEvent(e,"down")}
        @touchend=${e=>this.buttonEvent(e,"up")}
        @keydown=${e=>this.keyboardEvent(e,"down")}
        @keyup=${e=>this.keyboardEvent(e,"up")}
      >
        <defs>
          <g id="button" stroke-width="1.29">
            <path
              fill="#272726"
              d="m0 -17.5c-9.73 0-17.6 7.9-17.6 17.6 0 9.73 7.9 17.6 17.6 17.6 9.73 0 17.6-7.9 17.6-17.6 0-9.73-7.9-17.6-17.6-17.6zm0 1.29c9.01 0 16.3 7.32 16.3 16.3 0 9.01-7.32 16.3-16.3 16.3-9.02 0-16.3-7.32-16.3-16.3 0-9.02 7.32-16.3 16.3-16.3z"
            />
            <circle r="16.3" style="stroke: var(--circle-stroke-color)" />
          </g>
          <circle id="button2" r="16.3" style="stroke: var(--circle-stroke-color)" />
        </defs>
        <path
          d="m149 21.3c0-10.5-8.52-19-19-19h-109c-10.5 0-19 8.52-19 19v274c0 10.5 8.52 19 19 19h109c10.5 0 19-8.52 19-19z"
          fill="#fff"
          stroke="#272726"
          stroke-width="4.53px"
        />
        <use xlink:href="#button2" x="29.6" y="37.9" data-btn="power" class="red" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="37.9" data-btn="menu" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="75.2" data-btn="test" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="75.2" data-btn="plus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="75.2" data-btn="back" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="29.6" y="113" data-btn="prev" class="black" tabindex="0" />
        <use xlink:href="#button" x="75.5" y="113" data-btn="play" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="121.4" y="113" data-btn="next" class="black" tabindex="0" />
        <use xlink:href="#button" x="29.6" y="152" data-btn="0" tabindex="0" fill="#fff" />
        <use xlink:href="#button2" x="75.5" y="152" data-btn="minus" class="black" tabindex="0" />
        <use xlink:href="#button" x="121.4" y="152" data-btn="c" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="190" data-btn="1" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="190" data-btn="2" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="190" data-btn="3" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="228" data-btn="4" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="228" data-btn="5" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="228" data-btn="6" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="29.6" y="266" data-btn="7" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="75.5" y="266" data-btn="8" tabindex="0" fill="#fff" />
        <use xlink:href="#button" x="121.4" y="266" data-btn="9" tabindex="0" fill="#fff" />
        <g style="pointer-events: none">
          <g fill="none" stroke="#fff" stroke-width="1.94px">
            <path
              d="m33.5 33c2.05 1.28 3.42 3.56 3.42 6.16 0 4.01-3.26 7.26-7.26 7.26-4.01 0-7.26-3.25-7.26-7.26 0-2.49 1.26-4.69 3.17-6"
            />
            <path d="m29.6 29.3v7.41" />
          </g>
          <path d="m80.9 113-9.58 4.79v-9.58z" fill="#121115" stroke-width="1.29" />
          <path d="m123.4 113-9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 113-8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m129.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <path d="m27.9 113 9.58 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m21.8 113 8.95 4.79v-9.58z" fill="#fff" stroke-width="1.29" />
          <path d="m22.4 109v9.58" fill="none" stroke="#fff" stroke-width="1.29" />
          <text fill="#e6252e" font-size="9.72px" font-weight="700" stroke-width="1.29">
            <tspan x="106.892 115.469 122.432 129.931" y="41.288">MENU</tspan>
            <tspan x="16.488 22.904 29.866 36.829" y="78.679">TEST</tspan>
          </text>
          <g fill="none" stroke="#fff" stroke-width="1.29">
            <path d="m67.7 152h15.5" />
            <path d="m67.7 75.2h15.5M75.5 67.4v15.5" />
          </g>
          <g fill="#121115" stroke-width="1.29">
            <path
              d="m119.4 70.7v -3.25l-6.95 4.84 6.71 4.45 0.111-2.2s6.65-0.357 7.05 3.15c0.397 3.51-6.66 5.21-6.66 5.21s10.9-2.33 10.7-6.82c-0.276-5.4-10.9-5.39-10.9-5.39z"
            />
            <text font-size="13.9px" font-weight="700">
              <tspan x="25.312" y="156.434">0</tspan>
              <tspan x="116.973" y="156.498">C</tspan>
              <tspan x="25.312" y="194.685">1</tspan>
              <tspan x="71.776" y="194.685">2</tspan>
              <tspan x="118.06" y="194.6">3</tspan>
              <tspan x="25.312" y="232.851">4</tspan>
              <tspan x="71.776" y="232.679">5</tspan>
              <tspan x="118.199" y="232.767">6</tspan>
              <tspan x="25.312" y="270.931">7</tspan>
              <tspan x="71.776" y="270.931">8</tspan>
              <tspan x="118.124" y="270.931">9</tspan>
            </text>
          </g>
          <g fill="#fff" stroke-width="1.29">
            <path
              d="m18 28.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0828 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-0.0078 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0479 0.097 0.0608 0.145 0.0298 0.0479-0.0323 0.0621-0.097 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.146 0.0453 0.0362 0.11 0.0298 0.146-0.0155z"
            />
            <path
              d="m64 65.5c0.687-0.757 1.5-1.41 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-0.0078 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0479 0.0957 0.0621 0.145 0.0298 0.0479-0.031 0.0608-0.0957 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m18 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.0323 0.0478 0.097 0.0621 0.145 0.0297 0.0479-0.031 0.0621-0.0957 0.0298-0.145-0.846-1.45-1.96-2.62-3.27-3.53-0.894-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.543-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.21 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0298 0.111 0.0155 0.147 0.0453 0.0362 0.11 0.0285 0.146-0.0168z"
            />
            <path
              d="m110.4 104c0.687-0.757 1.5-1.42 2.39-1.99 1.26-0.814 2.7-1.43 4.22-1.87 0.974-0.281 1.98-0.481 3-0.607 0.673-0.0815 1.35-0.129 2.03-0.147 0.68-0.0181 1.36-8e-3 2.03 0.044 1.02 0.0776 2.03 0.242 3 0.51 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0478 0.0957 0.0621 0.145 0.0297 0.0479-0.031 0.0608-0.0957 0.0298-0.145-0.847-1.45-1.97-2.62-3.27-3.53-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.433-2.45-0.709-3.73-0.828-0.545-0.0504-1.09-0.0698-1.64-0.0582-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.46-3.16 0.839-0.772 0.288-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.0453-0.0285 0.111 0.0155 0.147 0.0453 0.0362 0.111 0.0285 0.147-0.0168z"
            />
            <path
              d="m64 142c0.687-0.758 1.5-1.42 2.39-1.99 1.26-0.815 2.7-1.43 4.22-1.87 0.974-0.279 1.98-0.481 3-0.605 0.673-0.0828 1.35-0.129 2.03-0.147 0.679-0.0181 1.36-9e-3 2.03 0.0427 1.02 0.0789 2.03 0.243 3 0.511 2.48 0.686 4.72 2.02 6.31 4.19 0.031 0.0491 0.0957 0.0621 0.145 0.031 0.0479-0.0323 0.0608-0.097 0.0297-0.145-0.847-1.45-1.97-2.62-3.27-3.54-0.892-0.623-1.87-1.12-2.91-1.5-1.19-0.435-2.45-0.71-3.73-0.829-0.545-0.0504-1.09-0.0698-1.64-0.0569-0.728 0.0155-1.46 0.0841-2.18 0.202-1.08 0.177-2.14 0.459-3.16 0.838-0.772 0.29-1.51 0.632-2.22 1.03-1.7 0.965-3.16 2.22-4.22 3.7-0.0362 0.044-0.0285 0.11 0.0155 0.146 0.0453 0.0362 0.111 0.0284 0.147-0.0155z"
            />
          </g>
        </g>
      </svg>
    `}},Y1=Or([q("wokwi-ir-remote")],Y1)}),jr,q0,U0,ql,Ul,Wl,Xl,Z1,hs=_(()=>{E(),W(),X(),jr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},q0=5.1,U0=32.7,ql=5.5,Ul=25,Wl=45,Xl=74,Z1=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"NO2",x:ql,y:q0,signals:[],number:8},{name:"NC2",x:Ul,y:q0,signals:[],number:6},{name:"P2",x:Wl,y:q0,signals:[],number:4},{name:"COIL2",x:Xl,y:q0,signals:[{type:"power",signal:"GND"}],number:1},{name:"NO1",x:ql,y:U0,signals:[],number:9},{name:"NC1",x:Ul,y:U0,signals:[],number:11},{name:"P1",x:Wl,y:U0,signals:[],number:13},{name:"COIL1",x:Xl,y:U0,signals:[],number:16}]}render(){return T`
      <svg
        width="21mm"
        height="10mm"
        version="1.1"
        viewBox="0 0 21 10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke-width=".4" fill="#f7b93c" stroke="#dda137">
          <rect x=".20" y=".20" width="20.6" height="9.61" ry=".58" />
          <rect x="20.2" y="4.5" width=".40" height="1" fill="#dda137" />
        </g>
        <g fill="none" stroke="#dda137" stroke-width=".47">
          <ellipse cx="1.6" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="1.35" rx=".76" ry=".76" />
          <ellipse cx="1.6" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="6.68" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="11.76" cy="8.65" rx=".76" ry=".76" />
          <ellipse cx="19.38" cy="8.65" rx=".76" ry=".76" />
        </g>
        <text fill="#4a3510" font-family="sans-serif" font-size="2.8222px">
          <tspan x="1.07" y="6.03">KS2E-M-DC5</tspan>
        </text>
      </svg>
    `}},Z1=jr([q("wokwi-ks2e-m-dc5")],Z1)}),W0,Ft,ds=_(()=>{E(),W(),X(),ie(),W0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Ft=class extends G{constructor(){super(...arguments),this.angle=0,this.stepSize=18,this.pressed=!1,this.arrowTimer=null,this.pinInfo=[{name:"CLK",y:7.9,x:116,number:1,signals:[]},{name:"DT",y:17.4,x:116,number:2,signals:[]},{name:"SW",y:27,x:116,number:3,signals:[]},{name:"VCC",y:36.3,x:116,number:4,signals:[ze()]},{name:"GND",y:45.5,x:116,number:5,signals:[Ne()]}]}static get styles(){return me`
      svg {
        user-select: none;
      }

      .arrow-container {
        cursor: pointer;
      }

      svg:hover .arrow {
        fill: #666;
        stroke: #666;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .arrow-container:hover .arrow {
        fill: white;
      }

      svg:hover .handle:hover {
        stroke: #ccc;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      svg:hover .handle.active {
        fill: white;
        stroke: white;
        stroke-width: 1.5px;
        transition: stroke-width 0.3s;
      }

      .handle {
        cursor: pointer;
      }

      g[tabindex]:focus {
        outline: none;
      }

      g[tabindex]:focus + .focus-indicator {
        opacity: 1;
      }
    `}render(){return T`
      <svg
        width="30.815mm"
        height="18.63mm"
        version="1.1"
        viewBox="0 0 116 70.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x1="158"
            x2="170"
            y1="86.5"
            y2="86.5"
            gradientTransform="translate(-75.1 -60.1)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#4d4d4d" offset="0" />
            <stop stop-color="#4d4d4d" stop-opacity="0" offset="1" />
          </linearGradient>
        </defs>

        <!-- Board -->
        <path
          d="m0 0v70.4h99v-70.4zm18 56.5a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5zm63.8 0.213a6.5 6.5 0 0 1 6.5 6.5 6.5 6.5 0 0 1-6.5 6.5 6.5 6.5 0 0 1-6.5-6.5 6.5 6.5 0 0 1 6.5-6.5z"
          fill="#1a1a1a"
          fill-rule="evenodd"
        />

        <!-- Rotator -->
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="9.05" y="17.4" width="6.95" height="2.47" rx=".756" />
          <rect x="9.15" y="26.5" width="6.95" height="2.47" rx=".756" />
          <rect x="9.05" y="36.1" width="6.95" height="2.47" rx=".756" />
        </g>

        <g tabindex="0" @keydown=${this.keydown} @keyup=${this.keyup}>
          <rect x="12.2" y="8.05" width="48.4" height="41" rx="7.12" fill="#e6e6e6" />

          <circle cx="36.6" cy="28.5" r="13.5" fill="#666" />
          <rect x="32.5" y="7.87" width="7.42" height="41.5" fill="#666" />

          <!-- Handle -->
          <path
            transform="rotate(${this.angle}, 36.244, 28.5)"
            d="m36.3 21.4a7.03 7.14 0 0
              0-3.74 1.1v12.1a7.03 7.14 0 0 0 3.74 1.1 7.03 7.14 0 0 0 7.03-7.14 7.03 7.14 0 0
              0-7.03-7.14z"
            fill="#ccc"
            stroke="#060606"
            stroke-width=".3"
            class="handle ${this.pressed?"active":""}"
            @mousedown=${this.press}
            @mouseup=${this.release}
            @mouseleave=${this.release}
          />

          <!-- Counter Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.counterClockwiseStep}
            @mousedown=${this.counterclockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="43" r="12" fill="red" opacity="0" />
            <path
              d="m21 44.5c-5.17-1.78-7.55-5.53-6.6-11.2 0.0662-0.327 0.107-0.938 0.272-1.06 0.204-0.137 0.312-0.116 0.39-0.1 0.0775 0.0152 0.139 0.0274 0.189 0.102 0.846 3.81 3.13 6.84 6.57 7.59 0.304-0.787 0.461-3.32 0.826-3.24 0.428 0.0848 4.31 5.73 4.93 6.65-0.978 0.839-6.07 4.44-6.95 4.28 0 0 0.206-2.19 0.362-2.96z"
              fill="#b3b3b3"
              stroke="#000"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>

          <!-- Clockwise Arrow -->
          <g
            class="arrow-container"
            @click=${this.clockwiseStep}
            @mousedown=${this.clockwiseArrowPress}
            @mouseup=${this.arrowRelease}
            @mouseleave=${this.arrowRelease}
          >
            <circle cx="20" cy="15" r="12" fill="red" opacity="0" />
            <path
              d="m21.2 12.1c-5.17 1.78-7.55 5.53-6.6 11.2 0.0662 0.327 0.107 0.938 0.272 1.06 0.204 0.137 0.312 0.116 0.39 0.1 0.0775-0.0152 0.139-0.0274 0.189-0.102 0.846-3.81 3.13-6.84 6.57-7.59 0.304 0.787 0.461 3.32 0.826 3.24 0.428-0.0848 4.31-5.73 4.93-6.65-0.978-0.839-6.07-4.44-6.95-4.28 0 0 0.206 2.19 0.362 2.96z"
              fill="#b3b3b3"
              stroke="#022"
              stroke-width=".0625px"
              class="arrow"
            />
          </g>
        </g>

        <!-- Focus indicator for the group above-->
        <rect
          class="focus-indicator"
          x="10.2"
          y="6.05"
          width="52.4"
          height="45"
          rx="7.12"
          stroke="white"
          stroke-width="2"
          fill="none"
          opacity="0"
        />

        <!-- Chip Pins -->
        <rect
          x="83"
          y="1.72"
          width="10.9"
          height="49.2"
          fill="url(#a)"
          fill-rule="evenodd"
          opacity=".65"
          stroke="#fff"
          stroke-width="1.16"
        />
        <g fill="#ccc" fill-rule="evenodd">
          <rect x="86.9" y="6.54" width="28.9" height="2.47" rx=".877" />
          <rect x="86.8" y="15.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="25.6" width="28.9" height="2.47" rx=".877" />
          <rect x="87.1" y="34.9" width="28.9" height="2.47" rx=".877" />
          <rect x="87.6" y="44.1" width="28.9" height="2.47" rx=".877" />
        </g>
        <g fill="#ffffff" font-family="sans-serif" letter-spacing="0px" word-spacing="0px">
          <text x="65.55" y="12.13" font-size="7.29px" fill="#ffffff" stroke-width=".182">CLK</text>
          <text x="65.02" y="21.93" font-size="7.44px" fill="#ffffff">DT</text>
          <text x="65.29" y="31.26" font-size="7.54px" fill="#ffffff">SW</text>
          <text x="70.42" y="39.99" font-size="6.82px" fill="#ffffff">+</text>
          <text x="64.31" y="49.74" font-size="7.59px" fill="#ffffff">GND</text>
        </g>
      </svg>
    `}clockwiseStep(){this.angle=(this.angle+this.stepSize)%360,this.dispatchEvent(new InputEvent("rotate-cw"))}counterClockwiseStep(){this.angle=(this.angle-this.stepSize+360)%360,this.dispatchEvent(new InputEvent("rotate-ccw"))}press(){this.pressed||(this.dispatchEvent(new InputEvent("button-press")),this.pressed=!0)}release(){this.pressed&&(this.dispatchEvent(new InputEvent("button-release")),this.pressed=!1)}counterclockwiseArrowPress(){this.arrowTimer=setInterval(()=>{this.counterClockwiseStep()},300)}clockwiseArrowPress(){this.arrowTimer=setInterval(()=>{this.clockwiseStep()},300)}arrowRelease(){this.arrowTimer!=null&&(clearInterval(this.arrowTimer),this.arrowTimer=null)}keydown(e){switch(e.key){case"ArrowUp":case"ArrowRight":this.clockwiseStep(),e.preventDefault();break;case"ArrowDown":case"ArrowLeft":this.counterClockwiseStep(),e.preventDefault();break;case" ":this.press(),e.preventDefault();break}}keyup(e){e.key===" "&&(e.preventDefault(),this.release())}},W0([$()],Ft.prototype,"angle",void 0),W0([$()],Ft.prototype,"stepSize",void 0),W0([$()],Ft.prototype,"pressed",void 0),Ft=W0([q("wokwi-ky-040")],Ft)}),Kl,Fr=_(()=>{E(),Kl=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,4,4,4,0,0,4,0,10,10,10,0,0,0,0,0,10,10,31,10,31,10,10,0,4,30,5,14,20,15,4,0,3,19,8,4,2,25,24,0,6,9,5,2,21,9,22,0,6,4,2,0,0,0,0,0,8,4,2,2,2,4,8,0,2,4,8,8,8,4,2,0,0,4,21,14,21,4,0,0,0,4,4,31,4,4,0,0,0,0,0,0,6,4,2,0,0,0,0,31,0,0,0,0,0,0,0,0,0,6,6,0,0,16,8,4,2,1,0,0,14,17,25,21,19,17,14,0,4,6,4,4,4,4,14,0,14,17,16,8,4,2,31,0,31,8,4,8,16,17,14,0,8,12,10,9,31,8,8,0,31,1,15,16,16,17,14,0,12,2,1,15,17,17,14,0,31,17,16,8,4,4,4,0,14,17,17,14,17,17,14,0,14,17,17,30,16,8,6,0,0,6,6,0,6,6,0,0,0,6,6,0,6,4,2,0,8,4,2,1,2,4,8,0,0,0,31,0,31,0,0,0,2,4,8,16,8,4,2,0,14,17,16,8,4,0,4,0,14,17,16,22,21,21,14,0,14,17,17,17,31,17,17,0,15,17,17,15,17,17,15,0,14,17,1,1,1,17,14,0,7,9,17,17,17,9,7,0,31,1,1,15,1,1,31,0,31,1,1,15,1,1,1,0,14,17,1,29,17,17,30,0,17,17,17,31,17,17,17,0,14,4,4,4,4,4,14,0,28,8,8,8,8,9,6,0,17,9,5,3,5,9,17,0,1,1,1,1,1,1,31,0,17,27,21,21,17,17,17,0,17,17,19,21,25,17,17,0,14,17,17,17,17,17,14,0,15,17,17,15,1,1,1,0,14,17,17,17,21,9,22,0,15,17,17,15,5,9,17,0,30,1,1,14,16,16,15,0,31,4,4,4,4,4,4,0,17,17,17,17,17,17,14,0,17,17,17,17,17,10,4,0,17,17,17,21,21,21,10,0,17,17,10,4,10,17,17,0,17,17,17,10,4,4,4,0,31,16,8,4,2,1,31,0,7,1,1,1,1,1,7,0,17,10,31,4,31,4,4,0,14,8,8,8,8,8,14,0,4,10,17,0,0,0,0,0,0,0,0,0,0,0,31,0,2,4,8,0,0,0,0,0,0,0,14,16,30,17,30,0,1,1,13,19,17,17,15,0,0,0,14,1,1,17,14,0,16,16,22,25,17,17,30,0,0,0,14,17,31,1,14,0,12,18,2,7,2,2,2,0,0,30,17,17,30,16,14,0,1,1,13,19,17,17,17,0,4,0,6,4,4,4,14,0,8,0,12,8,8,9,6,0,1,1,9,5,3,5,9,0,6,4,4,4,4,4,14,0,0,0,11,21,21,17,17,0,0,0,13,19,17,17,17,0,0,0,14,17,17,17,14,0,0,0,15,17,15,1,1,0,0,0,22,25,30,16,16,0,0,0,13,19,1,1,1,0,0,0,14,1,14,16,15,0,2,2,7,2,2,18,12,0,0,0,17,17,17,25,22,0,0,0,17,17,17,10,4,0,0,0,17,21,21,21,10,0,0,0,17,10,4,10,17,0,0,0,17,17,30,16,14,0,0,0,31,8,4,2,31,0,8,4,4,2,4,4,8,0,4,4,4,4,4,4,4,0,2,4,4,8,4,4,2,0,0,4,8,31,8,4,0,0,0,4,2,31,2,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,7,5,7,0,28,4,4,4,0,0,0,0,0,0,0,4,4,4,7,0,0,0,0,0,1,2,4,0,0,0,0,6,6,0,0,0,0,31,16,31,16,8,4,0,0,0,31,16,12,4,2,0,0,0,8,4,6,5,4,0,0,0,4,31,17,16,12,0,0,0,31,4,4,4,31,0,0,0,8,31,12,10,9,0,0,0,2,31,18,10,2,0,0,0,0,14,8,8,31,0,0,0,15,8,15,8,15,0,0,0,0,21,21,16,12,0,0,0,0,31,0,0,0,0,31,16,20,12,4,4,2,0,16,8,4,6,5,4,4,0,4,31,17,17,16,8,4,0,0,31,4,4,4,4,31,0,8,31,8,12,10,9,8,0,2,31,18,18,18,18,9,0,4,31,4,31,4,4,4,0,0,30,18,17,16,8,6,0,2,30,9,8,8,8,4,0,0,31,16,16,16,16,31,0,10,31,10,10,8,4,2,0,0,3,16,19,16,8,7,0,0,31,16,8,4,10,17,0,2,31,18,10,2,2,28,0,0,17,17,18,16,8,6,0,0,30,18,21,24,8,6,0,8,7,4,31,4,4,2,0,0,21,21,21,16,8,4,0,14,0,31,4,4,4,2,0,2,2,2,6,10,2,2,0,4,4,31,4,4,2,1,0,0,14,0,0,0,0,31,0,0,31,16,10,4,10,1,0,4,31,8,4,14,21,4,0,8,8,8,8,8,4,2,0,0,4,8,17,17,17,17,0,1,1,31,1,1,1,30,0,0,31,16,16,16,8,6,0,0,2,5,8,16,16,0,0,4,31,4,4,21,21,4,0,0,31,16,16,10,4,8,0,0,14,0,14,0,14,16,0,0,4,2,1,17,31,16,0,0,16,16,10,4,10,1,0,0,31,2,31,2,2,28,0,2,2,31,18,10,2,2,0,0,14,8,8,8,8,31,0,0,31,16,31,16,16,31,0,14,0,31,16,16,8,4,0,9,9,9,9,8,4,2,0,0,4,5,5,21,21,13,0,0,1,1,17,9,5,3,0,0,31,17,17,17,17,31,0,0,31,17,17,16,8,4,0,0,3,0,16,16,8,7,0,4,9,2,0,0,0,0,0,7,5,7,0,0,0,0,0,0,0,18,21,9,9,22,0,10,0,14,16,30,17,30,0,0,0,14,17,15,17,15,1,0,0,14,1,6,17,14,0,0,0,17,17,17,25,23,1,0,0,30,5,9,17,14,0,0,0,12,18,17,17,15,1,0,0,30,17,17,17,30,16,0,0,28,4,4,5,2,0,0,8,11,8,0,0,0,0,8,0,12,8,8,8,8,8,0,5,2,5,0,0,0,0,0,4,14,5,21,14,4,0,2,2,7,2,7,2,30,0,14,0,13,19,17,17,17,0,10,0,14,17,17,17,14,0,0,0,13,19,17,17,15,1,0,0,22,25,17,17,30,16,0,14,17,31,17,17,14,0,0,0,0,26,21,11,0,0,0,0,14,17,17,10,27,0,10,0,17,17,17,17,25,22,31,1,2,4,2,1,31,0,0,0,31,10,10,10,25,0,31,0,17,10,4,10,17,0,0,0,17,17,17,17,30,16,0,16,15,4,31,4,4,0,0,0,31,2,30,18,17,0,0,0,31,21,31,17,17,0,0,4,0,31,0,4,0,0,0,0,0,0,0,0,0,0,31,31,31,31,31,31,31,31])}),Oe,Yl,Zl,J1,Me,Ir=_(()=>{E(),W(),X(),Fr(),ie(),xt(),Oe=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Yl=3.55,Zl=5.95,J1={green:"#6cb201",blue:"#000eff"},Me=class extends G{constructor(){super(...arguments),this.color="black",this.background="green",this.characters=new Uint8Array(32),this.font=Kl,this.cursor=!1,this.blink=!1,this.cursorX=0,this.cursorY=0,this.backlight=!0,this.pins="full",this.screenOnly=!1,this.numCols=16,this.numRows=2}get text(){return Array.from(this.characters).map(e=>String.fromCharCode(e)).join("")}set text(e){this.characters=new Uint8Array(e.split("").map(t=>t.charCodeAt(0)))}static get styles(){return me`
      .cursor-blink {
        animation: cursor-blink;
      }

      @keyframes cursor-blink {
        from {
          opacity: 0;
        }
        25% {
          opacity: 1;
        }
        75% {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
    `}get panelHeight(){return this.rows*5.75}get pinInfo(){let{panelHeight:e}=this,t=87.5+e*3.78;return this.pins==="i2c"?[{name:"GND",x:4,y:32,number:1,signals:[{type:"power",signal:"GND"}]},{name:"VCC",x:4,y:41.5,number:2,signals:[{type:"power",signal:"VCC"}]},{name:"SDA",x:4,y:51,number:3,signals:[ue("SDA")]},{name:"SCL",x:4,y:60.5,number:4,signals:[ue("SCL")]}]:[{name:"VSS",x:32,y:t,number:1,signals:[{type:"power",signal:"GND"}]},{name:"VDD",x:41.5,y:t,number:2,signals:[{type:"power",signal:"VCC"}]},{name:"V0",x:51.5,y:t,number:3,signals:[]},{name:"RS",x:60.5,y:t,number:4,signals:[]},{name:"RW",x:70.5,y:t,number:5,signals:[]},{name:"E",x:80,y:t,number:6,signals:[]},{name:"D0",x:89.5,y:t,number:7,signals:[]},{name:"D1",x:99.5,y:t,number:8,signals:[]},{name:"D2",x:109,y:t,number:9,signals:[]},{name:"D3",x:118.5,y:t,number:10,signals:[]},{name:"D4",x:128,y:t,number:11,signals:[]},{name:"D5",x:137.5,y:t,number:12,signals:[]},{name:"D6",x:147,y:t,number:13,signals:[]},{name:"D7",x:156.5,y:t,number:14,signals:[]},{name:"A",x:166.5,y:t,number:15,signals:[]},{name:"K",x:176,y:t,number:16,signals:[]}]}get cols(){return this.numCols}get rows(){return this.numRows}update(e){e.has("pins")&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}path(e){let t=[],{cols:a}=this;for(let r=0;r<e.length;r++){let i=r%a*Yl,n=Math.floor(r/a)*Zl;for(let s=0;s<8;s++){let c=this.font[e[r]*8+s];for(let h=0;h<5;h++)if(c&1<<h){let d=(i+h*.6).toFixed(2),o=(n+s*.7).toFixed(2);t.push(`M ${d} ${o}h0.55v0.65h-0.55Z`)}}}return t.join(" ")}renderCursor(){let{cols:e,rows:t,cursor:a,cursorX:r,cursorY:i,blink:n,color:s}=this,c=12.45+r*Yl,h=12.55+i*Zl;if(r<0||r>=e||i<0||i>=t)return null;let d=[];if(n&&d.push(H`
        <rect x="${c}" y="${h}" width="2.95" height="5.55" fill="${s}">
          <animate
            attributeName="opacity"
            values="0;0;0;0;1;1;0;0;0;0"
            dur="1s"
            fill="freeze"
            repeatCount="indefinite"
          />
        </rect>
      `),a){let o=h+4.8999999999999995;d.push(H`<rect x="${c}" y="${o}" width="2.95" height="0.65" fill="${s}" />`)}return d}renderI2CPins(){return H`
      <rect x="7.55" y="-2.5" height="2.5" width="10.16" fill="url(#pins)" transform="rotate(90)" />
      <text fill="white" font-size="1.5px" font-family= "monospace">
      <tspan y="6.8" x="0.7" fill="white">1</tspan>
      <tspan y="8.9" x="2.3" fill="white">GND</tspan>
      <tspan y="11.4" x="2.3" fill="white">VCC</tspan>
      <tspan y="14" x="2.3" fill="white">SDA</tspan>
      <tspan y="16.6" x="2.3" fill="white">SCL</tspan>
      </text>
    `}renderPins(e){let t=e+21.1;return H`
      <g transform="translate(0, ${t})">
        <rect x="7.55" y="1" height="2.5" width="40.64" fill="url(#pins)" />
        <text fill="white" font-size="1.5px" font-family= "monospace">
          <tspan x="6" y="2.7">1</tspan>
          <tspan x="7.2" y="0.7">VSS</tspan>
          <tspan x="9.9" y="0.7">VDD</tspan>
          <tspan x="12.7" y="0.7">V0</tspan>
          <tspan x="15.2" y="0.7">RS</tspan>
          <tspan x="17.8" y="0.7">RW</tspan>
          <tspan x="20.8" y="0.7">E</tspan>
          <tspan x="22.7" y="0.7">D0</tspan>
          <tspan x="25.3" y="0.7">D1</tspan>
          <tspan x="27.9" y="0.7">D2</tspan>
          <tspan x="30.4" y="0.7">D3</tspan>
          <tspan x="33" y="0.7">D4</tspan>
          <tspan x="35.6" y="0.7">D5</tspan>
          <tspan x="38.2" y="0.7">D6</tspan>
          <tspan x="40.8" y="0.7">D7</tspan>
          <tspan x="43.6" y="0.7">A</tspan>
          <tspan x="46.2" y="0.7">K</tspan>
          <tspan x="48" y="2.7">16</tspan>
        </text>
      </g>
    `}render(){let{color:e,characters:t,background:a,pins:r,panelHeight:i,cols:n}=this,s=this.backlight?0:.5,c=a in J1?J1[a]:J1,h=n*3.5125,d=this.screenOnly?h:h+23.8,o=this.screenOnly?i:i+24.5,m=12.45,u=12.55,p=this.screenOnly?`${m} ${u} ${h} ${i}`:`0 0 ${d} ${o}`;return T`
      <svg
        width="${d}mm"
        height="${o}mm"
        version="1.1"
        viewBox="${p}"
        style="font-size: 1.5px; font-family: monospace"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="characters"
            width="3.55"
            height="5.95"
            patternUnits="userSpaceOnUse"
            x="12.45"
            y="12.55"
          >
            <rect width="2.95" height="5.55" fill-opacity="0.05" />
          </pattern>
          <pattern id="pins" width="2.54" height="3.255" patternUnits="userSpaceOnUse" y="1.1">
            <path
              fill="#92926d"
              d="M0,0.55c0,0 0.21,-0.52 0.87,-0.52 0.67,0 0.81,0.51 0.81,0.51v1.81h-1.869z"
            />
            <circle r="0.45" cx="0.827" cy="0.9" color="black" />
          </pattern>
        </defs>
        <rect width="${d}" height="${o}" fill="#087f45" />
        <rect x="4.95" y="5.7" width="${h+15}" height="${i+13.7}" />
        <rect
          x="7.55"
          y="10.3"
          width="${h+9.8}"
          height="${i+4.5}"
          rx="1.5"
          ry="1.5"
          fill="${c}"
        />
        <rect
          x="7.55"
          y="10.3"
          width="${h+9.8}"
          height="${i+4.5}"
          rx="1.5"
          ry="1.5"
          opacity="${s}"
        />
        ${r==="i2c"?this.renderI2CPins():null}
        ${r==="full"?this.renderPins(i):null}
        <rect
          x="${m}"
          y="${u}"
          width="${h}"
          height="${i}"
          fill="url(#characters)"
        />
        <path
          d="${this.path(t)}"
          transform="translate(${m}, ${u})"
          fill="${e}"
        />
        ${this.renderCursor()}
      </svg>
    `}},Oe([$()],Me.prototype,"color",void 0),Oe([$()],Me.prototype,"background",void 0),Oe([$({type:Array})],Me.prototype,"characters",void 0),Oe([$()],Me.prototype,"font",void 0),Oe([$()],Me.prototype,"cursor",void 0),Oe([$()],Me.prototype,"blink",void 0),Oe([$()],Me.prototype,"cursorX",void 0),Oe([$()],Me.prototype,"cursorY",void 0),Oe([$()],Me.prototype,"backlight",void 0),Oe([$()],Me.prototype,"pins",void 0),Oe([$()],Me.prototype,"screenOnly",void 0),Oe([$()],Me.prototype,"text",null),Me=Oe([q("wokwi-lcd1602")],Me)}),Br,ms=_(()=>{E(),Br=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,6,14,30,14,6,2,0,8,12,14,15,14,12,8,0,18,9,27,0,0,0,0,0,27,18,9,0,0,0,0,0,4,14,31,0,4,14,31,0,31,14,4,0,31,14,4,0,0,14,31,31,31,14,0,0,16,16,20,18,31,2,4,0,4,14,21,4,4,4,4,0,4,4,4,4,21,14,4,0,0,4,8,31,8,4,0,0,0,4,2,31,2,4,0,0,8,4,2,4,8,0,31,0,2,4,8,4,2,0,31,0,0,4,4,14,14,31,0,0,0,31,14,14,4,4,0,0,0,0,0,0,0,0,0,0,4,4,4,4,0,0,4,0,10,10,10,0,0,0,0,0,10,10,31,10,31,10,10,0,4,30,5,14,20,15,4,0,3,19,8,4,2,25,24,0,6,9,5,2,21,9,22,0,6,4,2,0,0,0,0,0,8,4,2,2,2,4,8,0,2,4,8,8,8,4,2,0,0,4,21,14,21,4,0,0,0,4,4,31,4,4,0,0,0,0,0,0,6,4,2,0,0,0,0,31,0,0,0,0,0,0,0,0,0,6,6,0,0,16,8,4,2,1,0,0,14,17,25,21,19,17,14,0,4,6,4,4,4,4,14,0,14,17,16,8,4,2,31,0,31,8,4,8,16,17,14,0,8,12,10,9,31,8,8,0,31,1,15,16,16,17,14,0,12,2,1,15,17,17,14,0,31,17,16,8,4,4,4,0,14,17,17,14,17,17,14,0,14,17,17,30,16,8,6,0,0,6,6,0,6,6,0,0,0,6,6,0,6,4,2,0,8,4,2,1,2,4,8,0,0,0,31,0,31,0,0,0,2,4,8,16,8,4,2,0,14,17,16,8,4,0,4,0,14,17,16,22,21,21,14,0,4,10,17,17,31,17,17,0,15,17,17,15,17,17,15,0,14,17,1,1,1,17,14,0,7,9,17,17,17,9,7,0,31,1,1,15,1,1,31,0,31,1,1,15,1,1,1,0,14,17,1,29,17,17,30,0,17,17,17,31,17,17,17,0,14,4,4,4,4,4,14,0,28,8,8,8,8,9,6,0,17,9,5,3,5,9,17,0,1,1,1,1,1,1,31,0,17,27,21,21,17,17,17,0,17,17,19,21,25,17,17,0,14,17,17,17,17,17,14,0,15,17,17,15,1,1,1,0,14,17,17,17,21,9,22,0,15,17,17,15,5,9,17,0,14,17,1,14,16,17,14,0,31,4,4,4,4,4,4,0,17,17,17,17,17,17,14,0,17,17,17,17,17,10,4,0,17,17,17,21,21,21,10,0,17,17,10,4,10,17,17,0,17,17,17,10,4,4,4,0,31,16,8,4,2,1,31,0,14,2,2,2,2,2,14,0,0,1,2,4,8,16,0,0,14,8,8,8,8,8,14,0,4,10,17,0,0,0,0,0,0,0,0,0,0,0,31,0,2,4,8,0,0,0,0,0,0,0,14,16,30,17,30,0,1,1,13,19,17,17,15,0,0,0,14,1,1,17,14,0,16,16,22,25,17,17,30,0,0,0,14,17,31,1,14,0,12,18,2,7,2,2,2,0,0,0,30,17,30,16,14,0,1,1,13,19,17,17,17,0,4,0,4,6,4,4,14,0,8,0,12,8,8,9,6,0,1,1,9,5,3,5,9,0,6,4,4,4,4,4,14,0,0,0,11,21,21,21,21,0,0,0,13,19,17,17,17,0,0,0,14,17,17,17,14,0,0,0,15,17,15,1,1,0,0,0,22,25,30,16,16,0,0,0,13,19,1,1,1,0,0,0,14,1,14,16,15,0,2,2,7,2,2,18,12,0,0,0,17,17,17,25,22,0,0,0,17,17,17,10,4,0,0,0,17,17,21,21,10,0,0,0,17,10,4,10,17,0,0,0,17,17,30,16,14,0,0,0,31,8,4,2,31,0,8,4,4,2,4,4,8,0,4,4,4,4,4,4,4,0,2,4,4,8,4,4,2,0,0,0,0,22,9,0,0,0,4,10,17,17,17,31,0,0,31,17,1,15,17,17,15,30,20,20,18,17,31,17,17,0,21,21,21,14,21,21,21,0,15,16,16,12,16,16,15,0,17,17,25,21,19,17,17,10,4,17,17,25,21,19,17,0,30,20,20,20,20,21,18,0,31,17,17,17,17,17,17,0,17,17,17,10,4,2,1,0,17,17,17,17,17,31,16,0,17,17,17,30,16,16,16,0,0,21,21,21,21,21,31,0,21,21,21,21,21,31,16,0,3,2,2,14,18,18,14,0,17,17,17,19,21,21,19,0,14,17,20,26,16,17,14,0,0,0,18,21,9,9,22,0,4,12,20,20,4,7,7,0,31,17,1,1,1,1,1,0,0,0,31,10,10,10,25,0,31,1,2,4,2,1,31,0,0,0,30,9,9,9,6,12,20,28,20,20,23,27,24,0,0,16,14,5,4,4,8,0,4,14,14,14,31,4,0,0,14,17,17,31,17,17,14,0,0,14,17,17,17,10,27,0,12,18,4,10,17,17,14,0,0,0,26,21,11,0,0,0,0,10,31,31,31,14,4,0,0,0,14,1,6,17,14,0,14,17,17,17,17,17,17,0,27,27,27,27,27,27,27,0,4,0,0,4,4,4,4,0,4,14,5,5,21,14,4,0,12,2,2,7,2,18,13,0,0,17,14,10,14,17,0,0,17,10,31,4,31,4,4,0,4,4,4,0,4,4,4,0,12,18,4,10,4,9,6,0,8,20,4,31,4,5,2,0,31,17,21,29,21,17,31,0,14,16,30,17,30,0,31,0,0,20,10,5,10,20,0,0,9,21,21,23,21,21,9,0,30,17,17,30,20,18,17,0,31,17,21,17,25,21,31,0,4,2,6,0,0,0,0,6,9,9,9,6,0,0,0,0,4,4,31,4,4,0,31,6,9,4,2,15,0,0,0,7,8,6,8,7,0,0,0,7,9,7,1,9,29,9,24,0,17,17,17,25,23,1,1,0,30,25,25,30,24,24,24,0,0,0,0,6,6,0,0,0,0,0,10,17,21,21,10,2,3,2,2,7,0,0,0,0,14,17,17,17,14,0,31,0,0,5,10,20,10,5,0,17,9,5,10,13,10,30,8,17,9,5,10,21,16,8,28,3,2,3,18,27,20,28,16,0,4,0,4,2,1,17,14,2,4,4,10,17,31,17,17,8,4,4,10,17,31,17,17,4,10,0,14,17,31,17,17,22,9,0,14,17,31,17,17,10,0,4,10,17,31,17,17,4,10,4,14,17,31,17,17,0,28,6,5,29,7,5,29,14,17,1,1,17,14,8,12,2,4,0,31,1,15,1,31,8,4,0,31,1,15,1,31,4,10,0,31,1,15,1,31,0,10,0,31,1,15,1,31,2,4,0,14,4,4,4,14,8,4,0,14,4,4,4,14,4,10,0,14,4,4,4,14,0,10,0,14,4,4,4,14,0,14,18,18,23,18,18,14,22,9,0,17,19,21,25,17,2,4,14,17,17,17,17,14,8,4,14,17,17,17,17,14,4,10,0,14,17,17,17,14,22,9,0,14,17,17,17,14,10,0,14,17,17,17,17,14,0,0,17,10,4,10,17,0,0,14,4,14,21,14,4,14,2,4,17,17,17,17,17,14,8,4,17,17,17,17,17,14,4,10,0,17,17,17,17,14,10,0,17,17,17,17,17,14,8,4,17,10,4,4,4,4,3,2,14,18,18,14,2,7,0,12,18,18,14,18,18,13,2,4,0,14,16,30,17,30,8,4,0,14,16,30,17,30,4,10,0,14,16,30,17,30,22,9,0,14,16,30,17,30,0,10,0,14,16,30,17,30,4,10,4,14,16,30,17,30,0,0,11,20,30,5,21,10,0,0,14,1,17,14,4,6,2,4,0,14,17,31,1,14,8,4,0,14,17,31,1,14,4,10,0,14,17,31,1,14,0,10,0,14,17,31,1,14,2,4,0,4,6,4,4,14,8,4,0,4,6,4,4,14,4,10,0,4,6,4,4,14,0,10,0,4,6,4,4,14,0,5,2,5,8,30,17,14,22,9,0,13,19,17,17,17,2,4,0,14,17,17,17,14,8,4,0,14,17,17,17,14,0,4,10,0,14,17,17,14,0,22,9,0,14,17,17,14,0,10,0,14,17,17,17,14,0,0,4,0,31,0,4,0,0,8,4,14,21,14,4,2,2,4,0,17,17,17,25,22,8,4,0,17,17,17,25,22,4,10,0,17,17,17,25,22,0,10,0,17,17,17,25,22,0,8,4,17,17,30,16,14,0,6,4,12,20,12,4,14,0,10,0,17,17,30,16,14])}),Tr,Q1,ps=_(()=>{E(),X(),Ir(),Tr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Q1=class extends Me{constructor(){super(...arguments),this.numCols=20,this.numRows=4}},Q1=Tr([q("wokwi-lcd2004")],Q1)}),X0,Lr,fe,Ve,He,m0,Gr,K0,It,Y0,Vr,Bt,us=_(()=>{E(),W(),X(),xt(),X0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Lr=[0,1,2,3,4,5,6,7,8,9],fe=3.78,Ve=1.27*fe,He=8.83*fe,m0="#9eff3c",Gr="#2c95fa",K0="#6cf9dc",It="#f1d73c",Y0="#dc012d",Vr={GYR:[m0,m0,m0,m0,m0,It,It,It,Y0,Y0],BCYR:[Gr,K0,K0,K0,K0,It,It,It,Y0,Y0]},Bt=class extends G{constructor(){super(...arguments),this.color="red",this.offColor="#444",this.pinInfo=[{name:"A1",x:Ve,y:1.27*fe,number:1,description:"Anode 1",signals:[]},{name:"A2",x:Ve,y:3.81*fe,number:2,description:"Anode 2",signals:[]},{name:"A3",x:Ve,y:6.35*fe,number:3,description:"Anode 3",signals:[]},{name:"A4",x:Ve,y:8.89*fe,number:4,description:"Anode 4",signals:[]},{name:"A5",x:Ve,y:11.43*fe,number:5,description:"Anode 5",signals:[]},{name:"A6",x:Ve,y:13.97*fe,number:6,description:"Anode 6",signals:[]},{name:"A7",x:Ve,y:16.51*fe,number:7,description:"Anode 7",signals:[]},{name:"A8",x:Ve,y:19.05*fe,number:8,description:"Anode 8",signals:[]},{name:"A9",x:Ve,y:21.59*fe,number:9,description:"Anode 9",signals:[]},{name:"A10",x:Ve,y:24.13*fe,number:10,description:"Anode 10",signals:[]},{name:"C1",x:He,y:1.27*fe,number:20,description:"Cathode 1",signals:[]},{name:"C2",x:He,y:3.81*fe,number:19,description:"Cathode 2",signals:[]},{name:"C3",x:He,y:6.35*fe,number:18,description:"Cathode 3",signals:[]},{name:"C4",x:He,y:8.89*fe,number:17,description:"Cathode 4",signals:[]},{name:"C5",x:He,y:11.43*fe,number:16,description:"Cathode 5",signals:[]},{name:"C6",x:He,y:13.97*fe,number:15,description:"Cathode 6",signals:[]},{name:"C7",x:He,y:16.51*fe,number:14,description:"Cathode 7",signals:[]},{name:"C8",x:He,y:19.05*fe,number:13,description:"Cathode 8",signals:[]},{name:"C9",x:He,y:21.59*fe,number:12,description:"Cathode 9",signals:[]},{name:"C10",x:He,y:24.13*fe,number:11,description:"Cathode 10",signals:[]}],this.values=[0,0,0,0,0,0,0,0,0,0]}render(){let{values:e,color:t,offColor:a}=this,r=Vr[t];return T`
      <svg
        width="10.1mm"
        height="25.5mm"
        version="1.1"
        viewBox="0 0 10.1 25.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern id="pin-pattern" height="2.54" width="10.1" patternUnits="userSpaceOnUse">
          <circle cx="1.27" cy="1.27" r="0.5" fill="#aaa" />
          <circle cx="8.83" cy="1.27" r="0.5" fill="#aaa" />
        </pattern>
        <path d="m1.4 0h8.75v25.5h-10.1v-24.2z" />
        <rect width="10.1" height="25.4" fill="url(#pin-pattern)" />
        ${Lr.map(i=>H`<rect x="2.5" y="${.4+i*2.54}" width="5" height="1.74" fill="${e[i]?r?.[i]??t:a}"/>`)}
      </svg>
    `}},X0([$()],Bt.prototype,"color",void 0),X0([$()],Bt.prototype,"offColor",void 0),X0([$({type:Array})],Bt.prototype,"values",void 0),Bt=X0([q("wokwi-led-bar-graph")],Bt)}),$t,Hr,tt,fs=_(()=>{E(),W(),X(),$t=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Hr={red:"#ff8080",green:"#80ff80",blue:"#8080ff",yellow:"#ffff80",orange:"#ffcf80",white:"#ffffff",purple:"#ff80ff"},tt=class extends G{constructor(){super(...arguments),this.value=!1,this.brightness=1,this.color="red",this.lightColor=null,this.label="",this.flip=!1}get pinInfo(){let e=this.flip?15:25,t=this.flip?25:15;return[{name:"A",x:e,y:42,signals:[],description:"Anode"},{name:"C",x:t,y:42,signals:[],description:"Cathode"}]}static get styles(){return me`
      :host {
        display: inline-block;
      }

      .led-container {
        display: flex;
        flex-direction: column;
        width: 40px;
      }

      .led-label {
        font-size: 10px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -8px;
      }
    `}update(e){e.has("flip")&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}renderSVG(){let{color:e,lightColor:t,flip:a}=this,r=t||Hr[e?.toLowerCase()]||e,i=this.brightness?.3+this.brightness*.7:0,n=this.value&&this.brightness>Number.EPSILON;return T`<svg
      width="40"
      height="50"
      transform="scale(${a?-1:1} 1)"
      version="1.2"
      viewBox="-10 -5 35.456 39.618"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="light1" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <rect x="2.5099" y="20.382" width="2.1514" height="9.8273" fill="#8c8c8c" />
      <path
        d="m12.977 30.269c0-1.1736-0.86844-2.5132-1.8916-3.4024-0.41616-0.3672-1.1995-1.0015-1.1995-1.4249v-5.4706h-2.1614v5.7802c0 1.0584 0.94752 1.8785 1.9462 2.7482 0.44424 0.37584 1.3486 1.2496 1.3486 1.7694"
        fill="#8c8c8c"
      />

      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        opacity=".3"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="#e6e6e6"
        opacity=".5"
      />
      <path
        d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
        fill="#d1d1d1"
        opacity=".9"
      />
      <g>
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          opacity=".7"
        />
        <path
          d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
          opacity=".25"
        />
        <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
      </g>
      <polygon
        points="2.2032 16.107 3.1961 16.107 3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648"
        fill="#666666"
      />
      <polygon
        points="11.215 9.0338 7.4117 13.095 11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241"
        fill="#666666"
      />
      <path
        d="m14.173 13.001v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
        fill="${e}"
        opacity=".65"
      />
      <g fill="#ffffff">
        <path
          d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
          opacity=".5"
        />
        <path
          d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
          opacity=".5"
        />
        <path
          d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
          opacity=".5"
        />
      </g>
      <g class="light" style="display: ${n?"":"none"}">
        <ellipse
          cx="8"
          cy="10"
          rx="10"
          ry="10"
          fill="${r}"
          filter="url(#light2)"
          style="opacity: ${i}"
        ></ellipse>
        <ellipse cx="8" cy="10" rx="2" ry="2" fill="white" filter="url(#light1)"></ellipse>
        <ellipse
          cx="8"
          cy="10"
          rx="3"
          ry="3"
          fill="white"
          filter="url(#light1)"
          style="opacity: ${i}"
        ></ellipse>
      </g>
    </svg> `}render(){return T`
      <div class="led-container">
        ${this.renderSVG()}
        <span class="led-label">${this.label}</span>
      </div>
    `}},$t([$()],tt.prototype,"value",void 0),$t([$()],tt.prototype,"brightness",void 0),$t([$()],tt.prototype,"color",void 0),$t([$()],tt.prototype,"lightColor",void 0),$t([$()],tt.prototype,"label",void 0),$t([$({type:Boolean})],tt.prototype,"flip",void 0),tt=$t([q("wokwi-led")],tt)}),p0,el,Z0,Ct,gs=_(()=>{E(),W(),X(),xt(),p0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},el=3,Z0=6,Ct=class extends G{constructor(){super(...arguments),this.pixels=16,this.pixelSpacing=0,this.background="#363",this.animation=!1,this.pixelElements=null,this.animationFrame=null,this.animateStep=()=>{let e=new Date().getTime(),{pixels:t}=this,a=r=>r%2e3>1e3?1-r%1e3/1e3:r%1e3/1e3;for(let r=0;r<t;r++)this.setPixel(r,{r:a(r*100+e),g:a(r*100+e+200),b:a(r*100+e+400)});this.animationFrame=requestAnimationFrame(this.animateStep)}}get radius(){return(this.pixelSpacing+5)*this.pixels/2/Math.PI+Z0}get pinInfo(){let{radius:e}=this,t=2.54,a=(e*2+el)*3.78,r=e*3.78,i=t*3.78;return[{name:"GND",x:r-1.5*i,y:a,signals:[{type:"power",signal:"GND"}]},{name:"VCC",x:r-.5*i,y:a,signals:[{type:"power",signal:"VCC"}]},{name:"DIN",x:r+.5*i,y:a,signals:[]},{name:"DOUT",x:r+1.5*i,y:a,signals:[]}]}getPixelElements(){return this.shadowRoot?(this.pixelElements||(this.pixelElements=Array.from(this.shadowRoot.querySelectorAll("rect.pixel"))),this.pixelElements):null}setPixel(e,{r:t,g:a,b:r}){let i=this.getPixelElements();i&&(e<0||e>=i.length||(i[e].style.fill=`rgb(${t*255},${a*255},${r*255})`))}reset(){let e=this.getPixelElements();for(let t of e??[])t.style.fill=""}update(e){(e.has("pixels")||e.has("pixelSpacing"))&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}updated(){this.animation&&!this.animationFrame?this.animationFrame=requestAnimationFrame(this.animateStep):!this.animation&&this.animationFrame&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}render(){let{pixels:e,radius:t,background:a}=this,r=[],i=t*2,n=t*2+el;for(let s=0;s<e;s++){let c=s/e*360;r.push(H`<rect
          class="pixel"
          x="${t-2.5}"
          y="${Z0/2-2.5}"
          width="5"
          height="5"
          fill="white"
          stroke="black"
          stroke-width="0.25"
          transform="rotate(${c} ${t} ${t})"/>`)}return this.pixelElements=null,T`
      <svg
        width="${i}mm"
        height="${n}mm"
        version="1.1"
        viewBox="0 0 ${i} ${n}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2" width="2.54" patternUnits="userSpaceOnUse">
            <rect x="1.02" y="0" height="2" width="0.5" fill="#aaa" />
          </pattern>
        </defs>
        <rect
          fill="url(#pin-pattern)"
          height="${el+1}"
          width=${4*2.54}
          transform="translate(${t-4*2.54/2}, ${t*2-1})"
        />
        <circle
          cx="${t}"
          cy="${t}"
          r="${t-Z0/2}"
          fill="transparent"
          stroke-width="${Z0}"
          stroke="${a}"
        />
        ${r}
      </svg>
    `}},p0([$()],Ct.prototype,"pixels",void 0),p0([$({type:Number})],Ct.prototype,"pixelSpacing",void 0),p0([$()],Ct.prototype,"background",void 0),p0([$()],Ct.prototype,"animation",void 0),Ct=p0([q("wokwi-led-ring")],Ct)});function ys(e){return!isNaN(parseFloat(e))}var J0,qr,Ur,Tt,xs=_(()=>{E(),W(),X(),B1(),st(),J0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},qr=[10.7,25,39.3,53.6],Ur=[7,22,37,52],Tt=class extends G{constructor(){super(...arguments),this.columns="4",this.connector=!1,this.keys=["1","2","3","A","4","5","6","B","7","8","9","C","*","0","#","D"],this.pressedKeys=new Set}get pinInfo(){return this.columns==="3"?[{name:"R1",x:76.5,y:338,signals:[]},{name:"R2",x:86,y:338,signals:[]},{name:"R3",x:95.75,y:338,signals:[]},{name:"R4",x:105.25,y:338,signals:[]},{name:"C1",x:115,y:338,signals:[]},{name:"C2",x:124.5,y:338,signals:[]},{name:"C3",x:134,y:338,signals:[]}]:[{name:"R1",x:100,y:338,signals:[]},{name:"R2",x:110,y:338,signals:[]},{name:"R3",x:119.5,y:338,signals:[]},{name:"R4",x:129,y:338,signals:[]},{name:"C1",x:138.5,y:338,signals:[]},{name:"C2",x:148,y:338,signals:[]},{name:"C3",x:157.75,y:338,signals:[]},{name:"C4",x:167.5,y:338,signals:[]}]}static get styles(){return me`
      text {
        fill: #dfe2e5;
        user-select: none;
      }

      g[tabindex] {
        cursor: pointer;
      }

      g[tabindex]:focus,
      g[tabindex]:active {
        stroke: white;
        outline: none;
      }

      .blue-key:focus,
      .red-key:focus {
        filter: url(#shadow);
      }

      .blue-key:active,
      .blue-key.pressed {
        fill: #4e50d7;
      }

      .red-key:active,
      .red-key.pressed {
        fill: #ab040b;
      }

      g[tabindex]:focus text {
        stroke: none;
      }

      g[tabindex]:active text,
      .blue-key.pressed text,
      .red-key.pressed text {
        fill: white;
        stroke: none;
      }
    `}update(e){e.has("columns")&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}renderKey(e,t){let a=this.keys[e*4+t]??"",r=ys(a)?"blue-key":"red-key",i=a.toUpperCase();return H`<g
      transform="translate(${Ur[t]} ${qr[e]})"
      tabindex="0"
      class=${r}
      data-key-name=${i}
      @blur=${n=>{this.up(a,n.currentTarget)}}
      @mousedown=${()=>this.down(a)}
      @mouseup=${()=>this.up(a)}
      @touchstart=${()=>this.down(a)}
      @touchend=${()=>this.up(a)}
      @keydown=${n=>Se.includes(n.key)&&this.down(a,n.currentTarget)}
      @keyup=${n=>Se.includes(n.key)&&this.up(a,n.currentTarget)}
    >
      <rect width="11.2" height="11" rx="1.4" ry="1.4" stroke="#b1b5b9" stroke-width=".75" />
      <text x="5.6" y="8.1">${a}</text>
    </g>`}render(){let{connector:e}=this,t=this.columns==="4",a=15,r=2.54,i=t?70.336:70.336-a,n=t?r*8:r*7,s=76+(e?15:0);return T`
      <svg
        width="${i}mm"
        height="${s}mm"
        version="1.1"
        viewBox="0 0 ${i} ${s}"
        font-family="sans-serif"
        font-size="8.2px"
        text-anchor="middle"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        @keydown=${c=>this.keyStrokeDown(c.key)}
        @keyup=${c=>this.keyStrokeUp(c.key)}
      >
        <defs>
          <pattern id="wires" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect width="2.54" height="8" fill="#eee" />
            <rect x="0.77" width="1" height="6" fill="#d9d5bc" />
            <circle cx="1.27" cy="6" r="0.75" fill="#d9d5bc" />
            <rect x="0.52" y="6" width="1.5" height="2" fill="#d9d5bc" />
          </pattern>
          <pattern id="wires-marks" width="2.54" height="8" patternUnits="userSpaceOnUse">
            <rect x="0.52" y="6" width="1.5" height="2" fill="#746d41" />
          </pattern>
          ${B0}
          <filter id="shadow">
            <feDropShadow dx="0" dy="0" stdDeviation="0.5" flood-color="#ffff99" />
          </filter>
        </defs>

        <!-- Keypad outline -->
        <rect x="0" y="0" width="${i}" height="76" rx="5" ry="5" fill="#454449" />
        <rect
          x="2.78"
          y="3.25"
          width="${t?65:65-a}"
          height="68.6"
          rx="3.5"
          ry="3.5"
          fill="none"
          stroke="#b1b5b9"
          stroke-width="1"
        />

        <!-- Connector -->
        ${e?H`
            <g transform="translate(${(i-n)/2}, 76)">
              <rect width="${n}" height="8" fill="url(#wires)" />
              <rect width="10.16" height="8" fill="url(#wires-marks)" />
              <rect y="8" width="${n}" height="7" fill="#333" />
              <rect transform="translate(0, 12)" width="${n}" height="2.54" fill="url(#pins-female)" />
            </g>
          `:null}

        <!-- Blue keys -->
        <g fill="#4e90d7">
          <g>${this.renderKey(0,0)}</g>
          <g>${this.renderKey(0,1)}</g>
          <g>${this.renderKey(0,2)}</g>
          <g>${this.renderKey(1,0)}</g>
          <g>${this.renderKey(1,1)}</g>
          <g>${this.renderKey(1,2)}</g>
          <g>${this.renderKey(2,0)}</g>
          <g>${this.renderKey(2,1)}</g>
          <g>${this.renderKey(2,2)}</g>
          <g>${this.renderKey(3,1)}</g>
        </g>

        <!-- Red keys -->
        <g fill="#e94541">
          <g>${this.renderKey(3,0)}</g>
          <g>${this.renderKey(3,2)}</g>
          ${t&&H`
              <g>${this.renderKey(0,3)}</g>
              <g>${this.renderKey(1,3)}</g>
              <g>${this.renderKey(2,3)}</g>
              <g>${this.renderKey(3,3)}</g>
          `}
        </g>
      </svg>
    `}keyIndex(e){let t=this.keys.indexOf(e);return{row:Math.floor(t/4),column:t%4}}down(e,t){this.pressedKeys.has(e)||(t&&t.classList.add("pressed"),this.pressedKeys.add(e),this.dispatchEvent(new CustomEvent("button-press",{detail:{key:e,...this.keyIndex(e)}})))}up(e,t){this.pressedKeys.has(e)&&(t&&t.classList.remove("pressed"),this.pressedKeys.delete(e),this.dispatchEvent(new CustomEvent("button-release",{detail:{key:e,...this.keyIndex(e)}})))}keyStrokeDown(e){let t=e.toUpperCase(),a=this.shadowRoot?.querySelector(`[data-key-name="${t}"]`);a&&this.down(t,a)}keyStrokeUp(e){let t=e.toUpperCase(),a=this.shadowRoot?.querySelector(`[data-key-name="${t}"]`),r=this.shadowRoot?.querySelectorAll(".pressed");e==="Shift"&&r?.forEach(i=>{let n=i.dataset.keyName;n&&this.up(n,i)}),a&&this.up(t,a)}},J0([$()],Tt.prototype,"columns",void 0),J0([$()],Tt.prototype,"connector",void 0),J0([$({type:Array})],Tt.prototype,"keys",void 0),Tt=J0([q("wokwi-membrane-keypad")],Tt)}),Wr,tl,vs=_(()=>{E(),W(),X(),ie(),Wr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},tl=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"CD",x:76.734,y:9.3744,signals:[]},{name:"DO",x:76.734,y:18.8622,signals:[te("MISO")]},{name:"GND",x:76.734,y:28.4634,signals:[{type:"power",signal:"GND"}]},{name:"SCK",x:76.734,y:38.178,signals:[te("SCK")]},{name:"VCC",x:76.734,y:47.628,signals:[{type:"power",signal:"VCC"}]},{name:"DI",x:76.734,y:57.456,signals:[te("MOSI")]},{name:"CS",x:76.734,y:66.906,signals:[te("SS")]}]}render(){return T`
      <svg
        width="21.6mm"
        height="20.4mm"
        version="1.1"
        viewBox="0 0 21.6 20.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Board -->
        <rect width="21.6" height="20.4" fill="#a1111b" />

        <!-- Card and socket -->
        <rect
          x="1.32"
          y="4.59"
          width="3.13"
          height="8.06"
          fill="#262626"
          stroke="#d5b7b5"
          stroke-width=".232"
        />
        <rect x="4.08" y=".0367" width="10.7" height="17.8" rx=".772" ry=".772" fill="#262626" />
        <path
          d="m3.79 2.49-1.62 0.0292v1.38c0.474 0.0438 0.486 0.0027 0.489 0.197 0.0026 0.194-0.0698 0.237-1.2 0.257v0.939c0.388 0.0184 0.665-0.0702 0.679 0.211l0.176 3.66-0.413 0.434 0.0207 0.733 0.103 0.114 1.15 0.031 0.114-0.114-0.031-0.764-0.361-0.403 0.0413-3.62c0.0103-0.258 0.176-0.283 0.176-0.283h0.34c0.109 0 0.197 0.0689 0.197 0.154v5.29c0 0.0856-0.088 0.154-0.197 0.154h-1.99v6.96h5.2c-0.0402-1.41-0.191-5.31-0.0968-6 0.0155-0.114 0.263-0.0662 0.272-0.0303 0.0551 0.222 0.0216 2.55 0.234 5.65 0.431 0.234 0.17-0.655 0.423-0.635 0.242 0.0186-0.0802 0.81 0.394 0.635 0.384-4 0.0656-5.8 0.365-5.71 0.299 0.0904-0.204 5.36 0.0438 6.09h4.18s-0.17-4.16-0.285-5.96c-0.0099-0.155 0.473-0.156 0.467 0-0.0653 1.63 0.0803 5.67 0.0803 5.67 0.533 0.0657 0.168-0.755 0.46-0.745 0.279 0.0104-0.0511 0.854 0.387 0.745 0 0 0.218-4.08 0.226-5.69 7.07e-4 -0.146 0.375-0.139 0.372 0.0073-0.0227 1.42-0.131 5.97-0.131 5.97h1.01l-0.0656-14.3s-0.24-0.0383-0.352 0.0012c-3.96 1.4-7.81 1.06-10.7-0.0304-0.175-0.212-0.146-0.993-0.146-0.993z"
          fill="#dbded9"
        />
        <rect
          x="5.84"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <rect
          x="10.4"
          y="6.42"
          width="3.97"
          height="1.97"
          rx=".3"
          ry=".3"
          fill="#262626"
          stroke="#ebebeb"
          stroke-width=".08"
        />
        <path
          d="m4.08 1.21s2.37 0.327 5.27 0.327c2.9 0 5.42-0.327 5.42-0.327v0.57s-0.949 0.331-5.42 0.327c-4.47-0.0037-5.27-0.327-5.27-0.327z"
          fill="#020202"
          stroke="#000"
          stroke-width=".027"
        />
        <g fill="#fcfff9">
          <rect x="1.19" y="10.9" width=".275" height="6.95" />
          <rect x="1.19" y="4.36" width=".275" height=".945" />
          <rect x="1.84" y="2.52" width=".33" height="1.38" />
        </g>

        <!-- Pins & labels -->
        <text font-family="sans-serif" fill="#ffffff" font-size="1.6px" stroke-width=".0327">
          <tspan x="16.61" y="2.90">CD</tspan>
          <tspan x="16.45" y="5.45">DO</tspan>
          <tspan x="15.39" y="7.98">GND</tspan>
          <tspan x="15.65" y="10.62">SCK</tspan>
          <tspan x="15.68" y="13.06">VCC</tspan>
          <tspan x="16.88" y="15.57">DI</tspan>
          <tspan x="16.67" y="18.24">CS</tspan>
        </text>
        <g fill="#fff" stroke="#d9cb97" stroke-width=".381">
          <ellipse cx="20.3" cy="2.48" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="4.99" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="7.53" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="10.1" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="12.6" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="15.2" rx=".814" ry=".814" />
          <ellipse cx="20.3" cy="17.7" rx=".814" ry=".814" />
        </g>
      </svg>
    `}},tl=Wr([q("wokwi-microsd-card")],tl)}),Jl,Q0,ws=_(()=>{E(),W(),X(),ie(),Jl=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Q0=class extends G{constructor(){super(...arguments),this.led1=!1,this.pinInfo=[{name:"INT",x:7.28,y:5.78,signals:[]},{name:"AD0",x:16.9,y:5.78,signals:[]},{name:"XCL",x:26.4,y:5.78,signals:[]},{name:"XDA",x:36,y:5.78,signals:[]},{name:"SDA",x:45.6,y:5.78,signals:[ue("SDA")]},{name:"SCL",x:55.2,y:5.78,signals:[ue("SCL")]},{name:"GND",x:64.8,y:5.78,signals:[Ne()]},{name:"VCC",x:74.4,y:5.78,signals:[ze()]}]}render(){let{led1:e}=this;return T`
      <svg
        width="21.6mm"
        height="16.2mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 81.6 61.2"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pin-pattern" height="2.1" width="14" patternUnits="userSpaceOnUse">
            <path
              d=" m2.09 1.32c0.124 0 0.243-0.049 0.331-0.137 0.086-0.086 0.137-0.206 0.137-0.33v-0.387c0-0.124-0.050-0.242-0.137-0.33-0.087-0.087-0.207-0.137-0.331-0.137h-1.62v1.32z"
              fill="#f5f9f0"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m81.6 0h-81.6v61.2h81.6zm-10 44.9c3.8 0 6.88 3.08 6.88 6.88 0 3.8-3.08 6.89-6.88 6.89-3.8 0-6.89-3.09-6.89-6.89 0-3.8 3.09-6.88 6.89-6.88zm-61.6 0c3.8 0 6.89 3.08 6.89 6.88 0 3.8-3.09 6.89-6.89 6.89-3.8 0-6.88-3.09-6.88-6.89 0-3.8 3.08-6.88 6.88-6.88zm-2.74-41.9c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8-2.8-1.26-2.8-2.8 1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm-9.58 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm19.2 0c1.55 0 2.81 1.26 2.81 2.81s-1.26 2.8-2.81 2.8c-1.55 0-2.8-1.26-2.8-2.8s1.26-2.81 2.8-2.81zm9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8-2.81-1.26-2.81-2.8 1.26-2.81 2.81-2.81zm-9.58 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81zm19.2 0c1.55 0 2.8 1.26 2.8 2.81s-1.26 2.8-2.8 2.8c-1.55 0-2.81-1.26-2.81-2.8s1.26-2.81 2.81-2.81z"
          fill="#16619d"
        />

        <!-- Right Chip -->
        <g fill="#fefdf4">
          <rect x="74.5" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="33" width="2.01" height="4.81" />
          <rect x="71.2" y="23.1" width="2.01" height="4.81" />
          <rect x="67.8" y="23.1" width="2.01" height="4.81" />
          <rect x="74.5" y="33" width="2.01" height="4.81" />
        </g>
        <g fill="#31322e">
          <rect x="74.5" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="33" width="2.01" height="2.4" />
          <rect x="71.2" y="25.5" width="2.01" height="2.4" />
          <rect x="67.8" y="25.5" width="2.01" height="2.4" />
          <rect x="74.5" y="33" width="2.01" height="2.4" />
        </g>

        <!-- Resistors -->
        <g fill="#e5e5e5">
          <rect x="12" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="21.3" width="3.83" height="9.3" />
          <rect x="56.5" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="21.3" width="3.83" height="9.3" />
          <rect x="17.7" y="35.6" width="3.83" height="9.3" />
          <rect x="23.3" y="21.3" width="3.83" height="9.3" />
          <rect x="62.2" y="21.3" width="3.83" height="9.3" />
          <rect x="51.2" y="35.8" width="3.83" height="9.3" />
          <rect x="56.9" y="35.8" width="3.83" height="9.3" />
        </g>
        <path d="m76 42.6v-3.13h-7.59v3.13z" fill="#fefdf4" />
        <rect x="23.1" y="35.6" width="3.83" height="9.3" fill="#e5e5e5" />

        <g fill="#26232b">
          <rect x="17.7" y="23.4" width="3.83" height="5.31" />
          <rect x="56.5" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="23.4" width="3.83" height="5.31" />
          <rect x="17.7" y="37.7" width="3.83" height="5.31" />
        </g>
        <g fill="#d8c18d">
          <rect x="23.3" y="23.4" width="3.83" height="5.31" />
          <rect x="62.2" y="23.4" width="3.83" height="5.31" />
          <rect x="51.2" y="37.8" width="3.83" height="5.31" />
          <rect x="56.9" y="37.8" width="3.83" height="5.31" />
          <path d="m74.3 42.6v-3.13h-4.33v3.13z" />
        </g>
        <g>
          <rect x="23.1" y="37.7" width="3.83" height="5.31" fill="#a06352" />
          <rect x="31.8" y="47.1" width="15.6" height="6.03" fill="#f3c338" />
          <rect x="67.3" y="27.9" width="9.76" height="5.28" fill="#010303" />
        </g>

        <!-- MPU6050 Chip -->
        <rect transform="translate(47,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(32.3,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(46.5,40.7) rotate(90)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(32.3,26) rotate(270)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />
        <rect x="31.8" y="25.4" width="15.6" height="15.6" />

        <!-- LED -->
        <rect x="12" y="23.4" width="3.83" height="5.31" fill="#f5ecde" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&H`<circle cx="13.9" cy="25.5" r="3.5" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- PCB Pins-->
        <g fill="none" stroke="#d0ae88" stroke-width=".648px">
          <circle cx="64.8" cy="5.78" r="2.81" />
          <circle cx="55.2" cy="5.78" r="2.81" />
          <circle cx="45.6" cy="5.78" r="2.81" />
          <circle cx="36" cy="5.78" r="2.81" />
          <circle cx="26.4" cy="5.78" r="2.81" />
          <circle cx="16.9" cy="5.78" r="2.81" />
          <circle cx="7.28" cy="5.78" r="2.81" />
          <circle cx="74.4" cy="5.78" r="2.81" />
        </g>

        <!-- Text -->
        <text
          transform="rotate(90)"
          fill="#ffffff"
          font-family="sans-serif"
          font-size="3.6px"
          x="10.056"
        >
          <tspan x="10.056" y="-6">INT</tspan>
          <tspan x="10.056" y="-15.5">AD0</tspan>
          <tspan x="10.056" y="-25.157">XCL</tspan>
          <tspan x="10.056" y="-34.5">XDA</tspan>
          <tspan x="10.056" y="-44.38">SDA</tspan>
          <tspan x="9.911" y="-54">SCL</tspan>
          <tspan x="10.057" y="-63.54">GND</tspan>
          <tspan x="10.057" y="-73">VCC</tspan>
        </text>
      </svg>
    `}},Jl([$()],Q0.prototype,"led1",void 0),Q0=Jl([q("wokwi-mpu6050")],Q0)}),Lt,ct,Es=_(()=>{E(),W(),X(),ie(),Lt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},ct=class extends G{constructor(){super(...arguments),this.ledRed=0,this.ledGreen=0,this.ledBlue=0,this.ledBuiltIn=!1,this.ledPower=!1,this.pinInfo=[{name:"D12",x:20.1,y:1,signals:[te("MISO"),{type:"pwm"}],description:"GPIO04"},{name:"D11",x:29.8,y:1,signals:[te("MOSI"),{type:"pwm"}],description:"GPIO07"},{name:"D10",x:39.3,y:1,signals:[{type:"pwm"}],description:"GPIO05"},{name:"D9",x:48.9,y:1,signals:[{type:"pwm"}],description:"GPIO21"},{name:"D8",x:58.5,y:1,signals:[{type:"pwm"}],description:"GPIO20"},{name:"D7",x:68.1,y:1,signals:[{type:"pwm"}],description:"GPIO19"},{name:"D6",x:77.7,y:1,signals:[{type:"pwm"}],description:"GPIO18"},{name:"D5",x:87.3,y:1,signals:[{type:"pwm"}],description:"GPIO17"},{name:"D4",x:96.9,y:1,signals:[{type:"pwm"}],description:"GPIO16"},{name:"D3",x:106.5,y:1,signals:[{type:"pwm"}],description:"GPIO15"},{name:"D2",x:116.1,y:1,signals:[{type:"pwm"}],description:"GPIO25"},{name:"GND.1",x:125.2,y:1,signals:[{type:"power",signal:"GND"}]},{name:"RESET",x:135.3,y:1,signals:[]},{name:"RX",x:153.9,y:1,signals:[Ce("RX")],description:"GPIO1"},{name:"TX",x:144.5,y:1,signals:[Ce("TX")],description:"GPIO0"},{name:"D13",x:20.1,y:67.5,signals:[te("SCK")],description:"GPIO6"},{name:"3.3V",x:29.7,y:67.5,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"AREF",x:39.3,y:67.5,signals:[]},{name:"A0",x:48.8,y:67.5,signals:[U(0)],description:"GPIO26"},{name:"A1",x:58.5,y:67.5,signals:[U(1)],description:"GPIO27"},{name:"A2",x:68,y:67.5,signals:[U(2)],description:"GPIO28"},{name:"A3",x:77.6,y:67.5,signals:[U(3)],description:"GPIO29"},{name:"A4",x:87.3,y:67.5,signals:[U(4)],description:"GPIO12"},{name:"A5",x:96.9,y:67.5,signals:[U(5)],description:"GPIO13"},{name:"A6",x:106.5,y:67.5,signals:[U(6)]},{name:"A7",x:116.1,y:67.5,signals:[U(7)]},{name:"5V",x:125.5,y:67.5,signals:[{type:"power",signal:"VCC",voltage:5}]},{name:"RESET.2",x:134.9,y:67.5,signals:[]},{name:"GND.2",x:145.3,y:67.5,signals:[{type:"power",signal:"GND"}]},{name:"VIN",x:154.1,y:67.5,signals:[{type:"power",signal:"VCC"}]}]}render(){let{ledPower:e,ledBuiltIn:t,ledRed:a,ledGreen:r,ledBlue:i}=this,n=Math.max(a,r,i),s=n?.3+n*.7:0;return T`
      <svg
        width="44.573mm"
        height="17.956mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 168 67.9"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pad-pattern" height="10" width="9.58" patternUnits="userSpaceOnUse">
            <path
              d="m5.88 0.00992v5.57c0 1.63-1.32 2.95-2.94 2.95h-0.0025c-1.63 0-2.94-1.32-2.94-2.95v-5.57h0.805c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm-2.95 7.65c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
              fill="#ffdc8e"
              stroke-width="1.24"
            />
          </pattern>
          <pattern id="pin-pattern" height="10" width="1.3" patternUnits="userSpaceOnUse">
            <path
              d="m0.5 0c-0.205 0-0.37 0.165-0.37 0.37v1.08h0.739v-1.08c0-0.205-0.165-0.37-0.37-0.37z"
              fill="#eaecec"
            />
          </pattern>
        </defs>

        <!-- Board -->
        <path
          d="m156 0h12.2v67.9h-12.2c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.3c0-1.18-0.959-2.14-2.14-2.14-1.18 0-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-5.29c0-1.18-0.96-2.14-2.14-2.14s-2.14 0.96-2.14 2.14h-12.2v-67.9h12.2v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.3v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.959 2.14 2.14 2.14 1.18 0 2.14-0.96 2.14-2.14v-0.00992h5.29v0.00992c0 1.18 0.96 2.14 2.14 2.14s2.14-0.96 2.14-2.14zm7.38 58.8c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm67 1.42c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm76.6 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-67.1 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.959 2.14-2.14 2.14c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14zm47.9 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm-28.8 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm86.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm9.58 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-19.2 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.959-2.14 2.14-2.14zm38.3 0c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14-2.14-0.96-2.14-2.14 0.96-2.14 2.14-2.14zm-144-58.3c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm153 0c1.97 0 3.56 1.6 3.56 3.56 0 1.97-1.6 3.56-3.56 3.56-1.97 0-3.56-1.6-3.56-3.56 0-1.97 1.6-3.56 3.56-3.56zm-28.1 5.71c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-28.8 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm67.1 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm9.57 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-57.5 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-19.2 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm76.7 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14zm-86.3 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.959 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.959-2.14 2.14-2.14c1.18 0 2.14 0.96 2.14 2.14s-0.96 2.14-2.14 2.14zm-9.58 0c-1.18 0-2.14-0.96-2.14-2.14s0.96-2.14 2.14-2.14 2.14 0.96 2.14 2.14-0.96 2.14-2.14 2.14z"
          fill="#1a466b"
        />
        <path
          d="m148 67.9v-5.57c0-1.9-1.54-3.44-3.44-3.44h-2e-3c-1.9 0-3.44 1.54-3.44 3.44v5.57h-1.47v-9.55h9.88v9.55zm-0.756-6.78 7e-3 0.0161c-0.459-1.03-1.49-1.75-2.69-1.75h-2e-3c-0.661 0-1.27 0.218-1.76 0.587 0.492-0.368 1.1-0.587 1.76-0.587h2e-3c1.19 0 2.22 0.712 2.68 1.73zm-4.55-1.07c0.0186-0.0161 0.0372-0.031 0.0558-0.0459-0.0186 0.0149-0.0372 0.0298-0.0558 0.0459zm-0.0942 0.0794c0.0124-0.0112 0.026-0.0236 0.0397-0.0347l0.0136-0.0112c-0.0186 0.0149-0.036 0.031-0.0533 0.0459zm-0.343 0.36c0.0744-0.0918 0.154-0.18 0.239-0.263-0.0856 0.0831-0.165 0.171-0.239 0.263zm-0.0967 0.129c0.0236-0.0347 0.0496-0.0682 0.0756-0.1-0.026 0.0322-0.0521 0.0657-0.0756 0.1zm-0.0409 0.057c9e-3 -0.0124 0.0174-0.0248 0.026-0.036-9e-3 0.0112-0.0174 0.0236-0.026 0.036zm-0.18 0.301v-0.0012 0.0012l-7e-3 0.0124zm5.56 6.93v-5.57c0-0.423-0.0893-0.825-0.25-1.19 0.161 0.365 0.25 0.766 0.25 1.19zm-5.82-6.24c5e-3 -0.0223 0.01-0.0446 0.0161-0.067-6e-3 0.0223-0.0112 0.0446-0.0161 0.067zm-4e-3 0.0136v0.0037z"
          fill="#fff"
        />

        <!-- Flash memory chip -->
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m59.9 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m63 14.4c0-0.394-0.32-0.714-0.715-0.714h-0.738c-0.394 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m66 14.4c0-0.394-0.32-0.714-0.714-0.714h-0.739c-0.394 0-0.714 0.32-0.714 0.714v0.0012h2.17z"
          fill="#1d1d1b"
        />
        <path
          d="m68.9 14.4c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012h2.17z"
          fill="#eaecec"
        />
        <path
          d="m68.9 14.4v-0.0012c0-0.394-0.321-0.714-0.715-0.714h-0.738c-0.396 0-0.715 0.32-0.715 0.714v0.0012z"
          fill="#1d1d1b"
        />
        <path
          d="m66.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m68.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m63.8 32.1c0 0.394 0.32 0.714 0.714 0.714h0.739c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m66 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m60.7 32.1c0 0.394 0.321 0.714 0.715 0.714h0.738c0.396 0 0.715-0.32 0.715-0.714z"
          fill="#eaecec"
        />
        <path
          d="m62.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.227-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <path
          d="m57.8 32.1c0 0.394 0.32 0.714 0.715 0.714h0.738c0.394 0 0.714-0.32 0.714-0.714z"
          fill="#eaecec"
        />
        <path
          d="m59.9 32.2c-0.0384 0.206-0.165 0.379-0.339 0.482 0.113-0.169 0.226-0.331 0.339-0.482z"
          fill="#1d1d1b"
        />
        <rect x="56.7" y="14.1" width="13.3" height="18.4" fill="#3b3838" />

        <!-- Mounting holes -->
        <g fill="none" stroke="#ffdc8e" stroke-width=".496px">
          <circle cx="10.4" cy="62.4" r="3.56" />
          <circle cx="163.5" cy="62.4" r="3.56" />
          <circle cx="10.2" cy="5.52" r="3.56" />
          <circle cx="163" cy="5.52" r="3.56" />
        </g>

        <!-- Pads -->
        <rect transform="translate(17, 0)" width="142" height="9.5" fill="url(#pad-pattern)" />
        <rect
          transform="translate(17, 68) scale(1,-1)"
          width="142"
          height="9.5"
          fill="url(#pad-pattern)"
        />

        <!-- RP2040 -->
        <rect
          transform="translate(79,37.8) scale(1,-1)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect transform="translate(79,12.5)" width="19.5" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(102.3,15.5) rotate(90)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(75.5,34.5) rotate(270)"
          width="19.5"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Accelerometer chip -->
        <rect transform="translate(90,42)" width="3.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(90,57.5) scale(1,-1)"
          width="3.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(100,47.5) rotate(90)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />
        <rect
          transform="translate(84,52.5) rotate(270)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <!-- Crypto chip -->
        <rect transform="translate(104,40)" width="4.8" height="2" fill="url(#pin-pattern)" />
        <rect
          transform="translate(104,57) scale(1,-1)"
          width="4.8"
          height="2"
          fill="url(#pin-pattern)"
        />

        <rect x="85.3" y="43.7" width="13.4" height="12.4" fill="#3b3838" stroke-width="1.24" />

        <rect x="76.9" y="14.1" width="23.8" height="22.2" fill="#3b3838" />

        <!-- Microphone -->
        <g stroke-width="1.24">
          <path d="m52.7 25.8v-11.7h-16.1v11.7z" fill="#3b3838" />
          <circle cx="46.7" cy="19.9" r="2.77" fill="#3b3838" />
          <path
            d="m46.7 17.1c1.53 0 2.78 1.24 2.78 2.78 0 1.53-1.24 2.78-2.78 2.78-1.53 0-2.78-1.24-2.78-2.78 0-1.53 1.24-2.78 2.78-2.78zm0 3.72c-0.523 0-0.949-0.425-0.949-0.949s0.425-0.949 0.949-0.949 0.949 0.425 0.949 0.949-0.425 0.949-0.949 0.949z"
            fill="#ffdc8e"
          />
        </g>

        <path d="m111 55.5v-14h-9.03v14z" fill="#3b3838" />

        <!-- WiFi module -->
        <rect x="112" y="10.1" width="56" height="45.4" fill="#418e54" />
        <path
          d="m160 53.6h-3.05v-41.9h11.3v41.9h-2.36c0-0.764-0.308-1.38-0.687-1.38-0.378 0-0.686 0.619-0.686 1.38h-3.17c0-0.764-0.308-1.38-0.687-1.38s-0.687 0.619-0.687 1.38z"
          fill="#cecccb"
        />
        <rect x="115" y="11.7" width="41.9" height="41.9" fill="#e4e4e4" />
        <path d="m157 11.7h-41.9v41.9h41.9zm-0.868 0.868v40.2h-40.2v-40.2z" fill="#ffdc8e" />
        <path
          d="m165 11.2h-3.86v35.3c0 0.0868 0.0347 0.171 0.0967 0.233s0.146 0.098 0.234 0.098h3.19c0.0868 0 0.171-0.036 0.233-0.098s0.098-0.146 0.098-0.233v-35.3z"
          fill="#448f53"
        />

        <!-- USB connector -->
        <path
          d="m3.2 47.5-2.18 1.07c-0.138 0.0657-0.295 0.0756-0.439 0.026-0.145-0.0496-0.263-0.154-0.33-0.291-0.067-0.136-0.0769-0.295-0.0273-0.439s0.154-0.263 0.291-0.33l1.5-0.73h-0.203c-0.479 0-0.939-0.19-1.28-0.529-0.34-0.339-0.529-0.799-0.529-1.28v-21.8c0-0.48 0.19-0.939 0.529-1.28 0.339-0.339 0.799-0.529 1.28-0.529h0.203l-1.5-0.73c-0.138-0.067-0.242-0.185-0.291-0.33-0.0496-0.144-0.0397-0.301 0.0273-0.438v-0.0012c0.067-0.136 0.185-0.242 0.33-0.291 0.144-0.0496 0.301-0.0397 0.439 0.0273l2.18 1.06v-0.591h20.2v27.7h-20.2z"
          fill="#cecccb"
        />
        <path
          d="m23.4 41.7h-1.77c-0.0595 0-0.113 0.031-0.144 0.0806-0.316 0.516-2.04 3.34-2.04 3.34h-1.63v-1.71h-1.17v-2.58h1.17v-1.63h3.1c0.133 0 0.259-0.0521 0.352-0.145 0.093-0.0942 0.145-0.221 0.145-0.352v-1.55h-1.29v-6.34h1.29v-1.55c0-0.131-0.0521-0.258-0.145-0.351-0.093-0.0942-0.219-0.146-0.352-0.146h-3.1v-1.63h-1.17v-2.58h1.17v-1.71h1.63s1.73 2.83 2.04 3.34c0.031 0.0508 0.0843 0.0806 0.144 0.0806h1.77z"
          fill="#989898"
        />

        <!-- Reset button -->
        <g stroke-width="1.24">
          <rect x="42.9" y="32.7" width="11.1" height="9.96" fill="#cecccb" />
          <circle cx="48.5" cy="37.7" r="3.48" fill="#ffdc8e" />
          <g fill="#cecccb">
            <path d="m46 44.9h-1.34v1.64c0 0.734 0.595 1.33 1.33 1.33h0.0099z" />
            <path d="m46 30.7h-1.34v-1.64c0-0.734 0.595-1.33 1.33-1.33h0.0099z" />
            <rect x="46.2" y="45.2" width="5.23" height="2.59" />
            <rect x="46.2" y="27.7" width="5.23" height="2.59" />
            <path
              d="m49.7 30.6c0.062 0 0.122 0.0248 0.166 0.0682 0.0434 0.0446 0.0682 0.104 0.0682 0.167 0 0.134 0.0533 0.263 0.149 0.358 0.0955 0.0942 0.224 0.148 0.358 0.148h0.0236c0.141 0 0.277-0.0558 0.376-0.155s0.155-0.234 0.155-0.374v-0.564h2.16v3.09h-1.69v0.744h-2.16v-0.392h-1.87v0.392h-2.16v-0.744h-1.69v-3.09h2.16v0.564c0 0.14 0.0558 0.275 0.155 0.374s0.234 0.155 0.376 0.155h0.0236c0.135 0 0.263-0.0533 0.358-0.148 0.0955-0.0955 0.149-0.224 0.149-0.358 0-0.0632 0.0248-0.123 0.0682-0.167 0.0446-0.0434 0.104-0.0682 0.167-0.0682z"
            />
            <path
              d="m47.1 44.9c-0.0632 0-0.123-0.0248-0.167-0.0694-0.0434-0.0434-0.0682-0.103-0.0682-0.166 0-0.134-0.0533-0.263-0.149-0.358s-0.223-0.149-0.358-0.149h-0.0236c-0.141 0-0.277 0.0558-0.376 0.156-0.0992 0.0992-0.155 0.234-0.155 0.374v0.564h-2.16v-3.09h1.69v-0.745h2.16v0.393h1.87v-0.393h2.16v0.745h1.69v3.09h-2.16v-0.564c0-0.14-0.0558-0.275-0.155-0.374-0.0992-0.1-0.234-0.156-0.376-0.156h-0.0236c-0.134 0-0.263 0.0533-0.358 0.149s-0.149 0.224-0.149 0.358c0 0.0632-0.0248 0.123-0.0682 0.166-0.0446 0.0446-0.104 0.0694-0.166 0.0694z"
            />
          </g>
        </g>

        <!-- Arduino Logo -->
        <path
          d="m135 33.7c-0.911 0.472-2.46 1.57-3.14 2.23-0.718 0.699-1.3 1.49-1.5 2.49-0.219 1.13-0.187 2.26 0.207 3.35 0.642 1.77 2.29 3.03 4.09 3.09 1.95 0.0707 3.7-0.982 4.44-2.8 0.851-2.08 0.553-4.05-0.885-5.8-0.885-1.08-2.05-1.84-3.2-2.57m-0.0223-3.06c1.35-0.861 2.68-1.72 3.58-3.06 1.05-1.54 1.24-3.22 0.656-4.98-0.624-1.86-2.27-3.09-4.2-3.15-1.9-0.0583-3.48 1.03-4.28 2.68-0.391 0.808-0.495 1.67-0.505 2.55-0.0149 1.26 0.384 2.36 1.23 3.29 0.998 1.11 2.26 1.87 3.52 2.67m2.43 1.5c0.605 0.49 1.2 0.934 1.76 1.43 1.45 1.29 2.44 2.85 2.78 4.77 0.541 3.09-0.298 5.73-2.83 7.66-3.65 2.79-8.84 1.41-10.8-2.83-1.25-2.77-1.04-6.6 1.76-9.15 0.627-0.572 1.33-1.06 2-1.59 0.114-0.0905 0.239-0.167 0.403-0.28-0.186-0.13-0.336-0.238-0.49-0.341-1.01-0.686-1.96-1.44-2.73-2.41-1.21-1.51-1.72-3.24-1.66-5.17 0.0533-1.62 0.494-3.12 1.48-4.41 1.65-2.17 3.84-3.24 6.57-2.9 2.85 0.345 4.86 1.96 5.85 4.63 1.19 3.17 0.508 6.06-1.76 8.56-0.593 0.653-1.34 1.17-2.01 1.75-0.112 0.0955-0.238 0.174-0.379 0.275"
          fill-rule="nonzero"
        />
        <path d="m137 22.3v4.51h-1.44v-4.51z" />
        <path
          d="m137 37.4v1.34h1.34v1.62h-1.34v1.36h-1.62v-1.34h-1.35v-1.64h1.34v-1.35z"
          fill-rule="nonzero"
        />

        <!-- LEDs -->
        <g stroke-width="1.24">
          <rect x="8.47" y="12.6" width="11.9" height="4.06" fill="#a19e9e" />
          <rect x="8.47" y="50.9" width="11.9" height="4.06" fill="#a19e9e" />

          <!-- LED BUILTIN -->
          <rect x="11.9" y="12.6" width="4.94" height="4.06" fill="#f1d99f" />

          <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
            <feGaussianBlur stdDeviation="2" />
          </filter>

          ${t&&H`<circle cx="14.5" cy="14.5" r="3" fill="red" filter="url(#ledFilter)" />`}

          <!-- LED POWER -->
          <rect x="11.9" y="50.9" width="4.94" height="4.06" fill="#f1d99f" />
          ${e&&H`<circle cx="14.5" cy="53" r="3" fill="#80ff80" filter="url(#ledFilter)" />`}

          <!-- LED RGB -->
          <g fill="#ffdc8e">
            <rect x="33.4" y="23.6" width="1.25" height="1.25" />
            <rect x="30.2" y="23.6" width="1.25" height="1.25" />
            <rect x="33.4" y="26.8" width="1.25" height="1.25" />
            <rect x="30.2" y="26.8" width="1.25" height="1.25" />
          </g>
          <rect x="30.8" y="24.1" width="3.4" height="3.4" fill="#cecccb" />

          <circle
            cx="32.4"
            cy="25.4"
            r="3"
            fill="rgb(${a*255}, ${r*255}, ${i*255})"
            filter="url(#ledFilter)"
            opacity="${s}"
          />

          <path
            d="m122 0.00992v5.57c0 1.9 1.54 3.44 3.44 3.44h1e-3c1.9 0 3.44-1.54 3.44-3.44v-5.57h1.47v9.55h-9.88v-9.55zm0.756 6.78-7e-3 -0.0161c0.459 1.03 1.49 1.75 2.69 1.75h1e-3c0.661 0 1.27-0.218 1.76-0.587-0.491 0.368-1.1 0.587-1.76 0.587h-1e-3c-1.2 0-2.22-0.712-2.69-1.73zm4.55 1.07c-0.0186 0.0161-0.0384 0.031-0.057 0.0459 0.0186-0.0149 0.0384-0.0298 0.057-0.0459zm0.0942-0.0794c-0.0136 0.0112-0.0273 0.0236-0.0397 0.0347l-0.0136 0.0112c0.0174-0.0149 0.036-0.031 0.0533-0.0459zm0.342-0.36c-0.0744 0.0918-0.154 0.18-0.239 0.263 0.0856-0.0831 0.165-0.171 0.239-0.263zm0.098-0.129c-0.0248 0.0347-0.0496 0.0682-0.0756 0.1 0.026-0.0322 0.0508-0.0657 0.0756-0.1zm0.0397-0.057c-9e-3 0.0124-0.0161 0.0248-0.0248 0.036 9e-3 -0.0112 0.0161-0.0236 0.0248-0.036zm0.181-0.301-1e-3 0.00124 1e-3 -0.00124 6e-3 -0.0124zm-5.56-6.93v5.57c0 0.424 0.0893 0.826 0.25 1.19-0.161-0.365-0.25-0.766-0.25-1.19zm5.82 6.24c-5e-3 0.0223-0.01 0.0446-0.0161 0.067 6e-3 -0.0223 0.0112-0.0446 0.0161-0.067zm4e-3 -0.0136 1e-3 -0.00372z"
            fill="#fff"
          />
        </g>
      </svg>
    `}},Lt([$()],ct.prototype,"ledRed",void 0),Lt([$()],ct.prototype,"ledGreen",void 0),Lt([$()],ct.prototype,"ledBlue",void 0),Lt([$()],ct.prototype,"ledBuiltIn",void 0),Lt([$()],ct.prototype,"ledPower",void 0),ct=Lt([q("wokwi-nano-rp2040-connect")],ct)}),e1,Gt,bs=_(()=>{E(),W(),X(),ie(),e1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Gt=class extends G{constructor(){super(...arguments),this.r=0,this.g=0,this.b=0,this.pinInfo=[{name:"VDD",y:3.5,x:1,number:1,signals:[ze()]},{name:"DOUT",y:14,x:1,number:2,signals:[]},{name:"VSS",y:14,x:21,number:3,signals:[{type:"power",signal:"GND"}]},{name:"DIN",y:3.5,x:21,number:4,signals:[Ne()]}]}render(){let{r:e,g:t,b:a}=this,r=y=>y>.001?.7+y*.3:0,i=Math.max(e,t,a),n=Math.min(e,t,a),s=i-n,c=Math.max(1,2-s*20),h=.1+Math.max(i*2-s*5,0),d=y=>y>.005?.1+y*.9:0,o=y=>y>.005?h+y*(1-h):0,m=y=>i?Math.floor(Math.min(d(y/i)*c,1)*255):255,u=`rgb(${m(e)}, ${m(t)}, ${m(a)})`,p=242-(i>.1&&s<.2?Math.floor(i*50*(1-s/.2)):0),f=`rgb(${p}, ${p}, ${p})`;return T`
      <svg
        width="5.6631mm"
        height="5mm"
        version="1.1"
        viewBox="0 0 5.6631 5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="light1" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="${Math.max(.1,i)}" />
        </filter>
        <filter id="light2" x="-0.8" y="-0.8" height="2.2" width="2.8">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
        <rect x=".33308" y="0" width="5" height="5" fill="${f}" />
        <rect x="0" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="0" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y="3.1" width=".35" height=".9" fill="#c3c2c3" />
        <rect x="5.3" y=".5" width=".35" height=".9" fill="#c3c2c3" />
        <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
        <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
        <g fill="#bfbfbf">
          <path
            d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
          />
          <path
            d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
          />
          <path
            d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
          />
          <path
            d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
          />
        </g>
        <path
          d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
          fill="#666"
        />
        <ellipse
          cx="2.5"
          cy="2.3"
          rx="0.3"
          ry="0.3"
          fill="red"
          opacity=${r(e)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.5"
          cy="3.2"
          rx="0.3"
          ry="0.3"
          fill="green"
          opacity=${r(t)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3.3"
          cy="1.45"
          rx="0.3"
          ry="0.3"
          fill="blue"
          opacity=${r(a)}
          filter="url(#light1)"
        ></ellipse>
        <ellipse
          cx="3"
          cy="2.5"
          rx="2.2"
          ry="2.2"
          opacity="${o(i)}"
          fill="${u}"
          filter="url(#light2)"
        ></ellipse>
      </svg>
    `}},e1([$()],Gt.prototype,"r",void 0),e1([$()],Gt.prototype,"g",void 0),e1([$()],Gt.prototype,"b",void 0),Gt=e1([q("wokwi-neopixel")],Gt)}),Nt,t1,l1,lt,ks=_(()=>{E(),W(),X(),ie(),xt(),Nt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},t1=5.66,l1=5,lt=class extends G{constructor(){super(...arguments),this.rows=8,this.cols=8,this.rowSpacing=1,this.colSpacing=1,this.blurLight=!1,this.animation=!1,this.pixelElements=null,this.animationFrame=null,this.animateStep=()=>{let e=new Date().getTime(),{rows:t,cols:a}=this,r=i=>i%2e3>1e3?1-i%1e3/1e3:i%1e3/1e3;for(let i=0;i<t;i++)for(let n=0;n<a;n++){let s=Math.sqrt((i-t/2+.5)**2+(n-a/2+.5)**2);this.setPixel(i,n,{r:r(s*100+e),g:r(s*100+e+200),b:r(s*100+e+400)})}this.animationFrame=requestAnimationFrame(this.animateStep)}}get pinInfo(){let{cols:e,rows:t,rowSpacing:a,colSpacing:r}=this,i=2.54*3.78,n=e*(r+t1)/2*3.78,s=t*(a+l1)*3.78;return[{name:"GND",x:n-1.5*i,y:s,signals:[Ne()]},{name:"VCC",x:n-.5*i,y:s,signals:[ze()]},{name:"DIN",x:n+.5*i,y:s,signals:[]},{name:"DOUT",x:n+1.5*i,y:s,signals:[]}]}static get styles(){return me`
      :host {
        display: flex;
      }
    `}getPixelElements(){return this.shadowRoot?(this.pixelElements||(this.pixelElements=Array.from(this.shadowRoot.querySelectorAll("g.pixel")).map(e=>Array.from(e.querySelectorAll("ellipse")))),this.pixelElements):null}reset(){let e=this.getPixelElements();if(e)for(let[t,a,r,i]of e)t.style.opacity="0",a.style.opacity="0",r.style.opacity="0",i.style.opacity="0"}setPixel(e,t,a){let r=this.getPixelElements();if(e<0||t<0||e>=this.rows||t>=this.cols||!r)return null;let{r:i,g:n,b:s}=a,c=S=>S>.001?.7+S*.3:0,h=Math.max(i,n,s),d=Math.min(i,n,s),o=h-d,m=Math.max(1,2-o*20),u=.1+Math.max(h*2-o*5,0),p=S=>S>.005?.1+S*.9:0,f=S=>S>.005?u+S*(1-u):0,y=S=>h?Math.floor(Math.min(p(S/h)*m,1)*255):255,x=`rgb(${y(i)}, ${y(n)}, ${y(s)})`,g=r[e*this.cols+t],[w,z,D,C]=g;w.style.opacity=c(i).toFixed(2),z.style.opacity=c(n).toFixed(2),D.style.opacity=c(s).toFixed(2),C.style.opacity=f(h).toFixed(2),C.style.fill=x}update(e){(e.has("rows")||e.has("cols")||e.has("rowSpacing")||e.has("colSpacing"))&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}updated(){this.animation&&!this.animationFrame?this.animationFrame=requestAnimationFrame(this.animateStep):!this.animation&&this.animationFrame&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}renderPixels(){let e=[],{cols:t,rows:a,colSpacing:r,rowSpacing:i}=this,n=t1+r,s=l1+i;for(let c=0;c<a;c++)for(let h=0;h<t;h++)e.push(H`
        <g transform="translate(${n*h}, ${s*c})" class="pixel">
          <ellipse cx="2.5" cy="2.3" rx="0.3" ry="0.3" fill="red" opacity="0" />
          <ellipse cx="3.5" cy="3.2" rx="0.3" ry="0.3" fill="green" opacity="0" />
          <ellipse cx="3.3" cy="1.45" rx="0.3" ry="0.3" fill="blue" opacity="0" />
          <ellipse cx="3" cy="2.5" rx="2.2" ry="2.2" opacity="0" />
        </g>`);return this.pixelElements=null,e}render(){let{cols:e,rows:t,rowSpacing:a,colSpacing:r,blurLight:i}=this,n=t1+r,s=l1+a,c=t1*e+r*(e-1),h=l1*t+a*(t-1);return T`
      <svg
        width="${c}mm"
        height="${h}mm"
        version="1.1"
        viewBox="0 0 ${c} ${h}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="blurLight" x="-0.8" y="-0.8" height="2.8" width="2.8">
          <feGaussianBlur stdDeviation="0.3" />
        </filter>

        <pattern id="pixel" width="${n}" height="${s}" patternUnits="userSpaceOnUse">
          <rect x=".33308" y="0" width="5" height="5" fill="#fff" />
          <rect x=".016709" y=".4279" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="0" y="3.6518" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y="3.6351" width=".35114" height=".9" fill="#eaeaea" />
          <rect x="5.312" y=".3945" width=".35114" height=".9" fill="#eaeaea" />
          <circle cx="2.8331" cy="2.5" r="2.1" fill="#ddd" />
          <circle cx="2.8331" cy="2.5" r="1.7325" fill="#e6e6e6" />
          <g fill="#bfbfbf">
            <path
              d="m4.3488 3.3308s-0.0889-0.087-0.0889-0.1341c0-0.047-6e-3 -1.1533-6e-3 -1.1533s-0.0591-0.1772-0.2008-0.1772c-0.14174 0-0.81501 0.012-0.81501 0.012s-0.24805 0.024-0.23624 0.3071c0.0118 0.2835 0.032 2.0345 0.032 2.0345 0.54707-0.046 1.0487-0.3494 1.3146-0.8888z"
            />
            <path
              d="m4.34 1.6405h-1.0805s-0.24325 0.019-0.26204-0.2423l6e-3 -0.6241c0.57782 0.075 1.0332 0.3696 1.3366 0.8706z"
            />
            <path
              d="m2.7778 2.6103-0.17127 0.124-0.8091-0.012c-0.17122-0.019-0.17062-0.2078-0.17062-0.2078-1e-3 -0.3746 1e-3 -0.2831-9e-3 -0.8122l-0.31248-0.018s0.43453-0.9216 1.4786-0.9174c-1.1e-4 0.6144-4e-3 1.2289-6e-3 1.8434z"
            />
            <path
              d="m2.7808 3.0828-0.0915-0.095h-0.96857l-0.0915 0.1447-3e-3 0.1127c0 0.065-0.12108 0.08-0.12108 0.08h-0.20909c0.55906 0.9376 1.4867 0.9155 1.4867 0.9155 1e-3 -0.3845-2e-3 -0.7692-2e-3 -1.1537z"
            />
          </g>
          <path
            d="m4.053 1.8619c-0.14174 0-0.81494 0.013-0.81494 0.013s-0.24797 0.024-0.23616 0.3084c3e-3 0.077 5e-3 0.3235 9e-3 0.5514h1.247c-2e-3 -0.33-4e-3 -0.6942-4e-3 -0.6942s-0.0593-0.1781-0.20102-0.1781z"
            fill="#666"
          />
        </pattern>
        <rect width="${c}" height="${h}" fill="url(#pixel)"></rect>
        <g style="${i?"filter: url(#blurLight)":""}">${this.renderPixels()}</g>
      </svg>
    `}},Nt([$()],lt.prototype,"rows",void 0),Nt([$()],lt.prototype,"cols",void 0),Nt([$({attribute:"rowspacing"})],lt.prototype,"rowSpacing",void 0),Nt([$({attribute:"colspacing"})],lt.prototype,"colSpacing",void 0),Nt([$()],lt.prototype,"blurLight",void 0),Nt([$()],lt.prototype,"animation",void 0),lt=Nt([q("wokwi-neopixel-matrix")],lt)}),Xr,ll,$s=_(()=>{E(),W(),X(),ie(),Xr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},ll=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",y:26.2,x:135,number:1,signals:[Ne()]},{name:"VCC",y:35.8,x:135,number:2,signals:[ze()]},{name:"OUT",y:45.5,x:135,number:3,signals:[U(0)]}]}render(){return T`
      <svg
        width="35.826mm"
        height="19mm"
        version="1.1"
        viewBox="0 0 135.4 71.782"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="a">
            <path
              d="m15.336 49.725c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
            />
          </clipPath>
        </defs>
        <path
          d="m115.3 0h-90.421v71.782h90.421zm-66.145 56.313c3.27 0 5.925 2.608 5.925 5.878s-2.655 5.924-5.925 5.924-5.925-2.654-5.925-5.924 2.655-5.878 5.925-5.878zm16.013-7.96c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 1.324c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.635c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-11.4-8.143c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-1.811c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm0-15.974c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm14.816-3.203c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-14.816-9.601c3.27 0 5.925 2.654 5.925 5.924s-2.655 5.925-5.925 5.925-5.924-2.655-5.924-5.925 2.654-5.924 5.924-5.924zm-33.698 2.228c2.29 0 4.149 1.859 4.149 4.148 0 2.29-1.859 4.149-4.149 4.149-2.289 0-4.148-1.859-4.148-4.149 0-2.289 1.859-4.148 4.148-4.148zm59.914 0.288c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698zm-48.154-5.701c0-1.635 2.963-4.729 5.925-4.729s5.925 3.094 5.925 4.729c0 3.27-2.655 7.121-5.925 7.121s-5.925-3.851-5.925-7.121z"
          fill="#0f3661"
        />
        <path
          d="m104.45 21.602v28.578h8.389v-28.578z"
          fill="none"
          stroke="#fff"
          stroke-width=".9px"
        />
        <g fill="#29261c">
          <path d="m105.37 42.328v6.554h6.554v-6.554z" />
          <path d="m105.37 32.604v6.554h6.554v-6.554z" />
          <path d="m105.37 22.865v6.554h6.554v-6.554z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m108.85 44.165c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 34.441c-0.382 0-0.749 0.151-1.019 0.422-0.27 0.27-0.422 0.636-0.422 1.018v1e-3c0 0.382 0.152 0.748 0.422 1.018s0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.189 0.424-0.423v-2.035c0-0.234-0.19-0.423-0.424-0.423h-26.131z"
          />
          <path
            d="m108.85 24.701c-0.382 0-0.749 0.152-1.019 0.422-0.27 0.271-0.422 0.637-0.422 1.019s0.152 0.749 0.422 1.019 0.637 0.422 1.019 0.422h26.131c0.234 0 0.424-0.19 0.424-0.423v-2.035c0-0.234-0.19-0.424-0.424-0.424h-26.131z"
          />
        </g>
        <path d="m96.494 43.126v-14.495h-4.787v14.495z" fill="#bbb9b9" />
        <path d="m96.661 39.537v-7.317h-5.121v7.317z" fill="#29261c" />
        <g fill="none" stroke="#bbb9b9" stroke-linejoin="miter">
          <circle cx="31.465" cy="17.956" r="4.149" stroke-width="2.5px" />
          <circle cx="31.465" cy="53.825" r="4.149" stroke-width="2.5px" />
          <circle cx="65.163" cy="54.277" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="17.504" r="5.925" stroke-width=".95px" />
          <circle cx="65.163" cy="28.082" r="3.698" stroke-width="2.23px" />
          <circle cx="65.163" cy="44.056" r="3.698" stroke-width="2.23px" />
          <circle cx="49.15" cy="62.191" r="5.925" stroke-width=".75px" />
          <circle cx="49.15" cy="9.591" r="5.925" stroke-width=".75px" />
        </g>
        <ellipse cx="48.82" cy="25.397" rx="6.375" ry="4.839" fill="#bababa" />
        <ellipse cx="48.82" cy="46.384" rx="6.375" ry="4.839" fill="#bbb9b9" />
        <circle cx="48.82" cy="25.397" r="2.612" fill="#eceee9" />
        <circle cx="48.82" cy="46.384" r="2.612" fill="#eceee9" />
        <path
          d="m48.82 25.397c-8.828 4.288-19.813 9.008-38 11.393"
          fill="none"
          stroke="#d6d8d4"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m48.82 45.922c-9.482-5.223-20.452-6.013-38-4.789"
          fill="none"
          stroke="#d8d8d3"
          stroke-linejoin="miter"
          stroke-width=".95px"
        />
        <path
          d="m9.023 43.72c-0.945 0.682-2.127 1.088-3.411 1.088-3.104 0-5.612-2.374-5.612-5.281s2.508-5.281 5.612-5.281c1.038 0 2.009 0.266 2.842 0.728 2.108 0.79 3.314 1.004 5.699 0.917 0 0-2.134 1.335-1.968 2.97 0.149 1.458 3.053 2.494 3.053 2.494-2.438 0.388-4.177 1.403-6.215 2.365z"
          fill="#151312"
        />
        <g transform="translate(-6.313,-6.005)" clip-path="url(#a)">
          <path
            d="m16.648 41.782c-0.617 0-1.284-0.077-1.895 0-2.276 0.284-4.755 1.806-6.429 3.282-0.732 0.645-1.351 1.332-1.854 2.171-0.172 0.287-0.363 0.562-0.527 0.852-8e-3 0.012-0.215 0.396-0.248 0.362-0.152-0.151-0.044-0.995-0.044-1.151 0-1.394 0.015-2.694 0.341-4.059 0.435-1.827 0.867-4.205 2.407-5.497 0.593-0.497 1.419-0.714 2.138-0.941 0.989-0.311 2.096-0.55 3.145-0.406 1.754 0.241 3.113 2.109 3.428 3.768 0.08 0.421-0.08 0.892-0.08 1.31"
            fill="#615a59"
          />
        </g>
        <g r="3.698" fill="none" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="2.23px">
          <circle cx="91.379" cy="17.794" />
          <circle cx="91.379" cy="54.01" />
        </g>

        <path
          d="m79.979 41.028c3.519 0 6.375 2.168 6.375 4.839 0 2.67-2.856 4.839-6.375 4.839-3.518 0-6.375-2.169-6.375-4.839 0-2.671 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m79.979 20.04c3.519 0 6.375 2.169 6.375 4.839 0 2.671-2.856 4.839-6.375 4.839-3.518 0-6.375-2.168-6.375-4.839 0-2.67 2.857-4.839 6.375-4.839zm0 1.141c2.041 0 3.698 1.657 3.698 3.698s-1.657 3.698-3.698 3.698-3.698-1.657-3.698-3.698 1.657-3.698 3.698-3.698z"
          fill="#bbb9b9"
        />
        <path
          d="m89.905 44.462v-17.142h8.391v17.142z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".65px"
        />
        <text fill="#fffefe" font-family="sans-serif" transform="rotate(-90)">
          <tspan x="-39.297 -37.036 -34.776" y="95.418" font-size="3.735px">103</tspan>
          <tspan x="-61.485" y="111.57" font-size="9.778px">S</tspan>
          <tspan x="-15.512" y="111.573" font-size="15.828px">-</tspan>
        </text>
      </svg>
    `}},ll=Xr([q("wokwi-ntc-temperature-sensor")],ll)}),al,u0,Cs=_(()=>{E(),W(),X(),ie(),al=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},u0=class extends G{constructor(){super(...arguments),this.ledDO=!1,this.ledPower=!1,this.pinInfo=[{name:"VCC",x:172,y:16,signals:[ze()]},{name:"GND",x:172,y:26,signals:[Ne()]},{name:"DO",x:172,y:35.8,signals:[]},{name:"AO",x:172,y:45.5,signals:[U(0)]}]}render(){let{ledPower:e,ledDO:t}=this;return T`
      <svg
        width="45.95mm"
        height="16.267mm"
        version="1.1"
        viewBox="0 0 174 61.5"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <!-- board -->
        <path
          d="m153 0h-136v61.5h136zm-129 52c1.9 0 3.44 1.5 3.44 3.34s-1.54 3.34-3.44 3.34-3.44-1.5-3.44-3.34 1.54-3.34 3.44-3.34zm98.3-29.8c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55zm-98.3-19.4c1.9 0 3.44 1.5 3.44 3.34 0 1.84-1.54 3.34-3.44 3.34s-3.44-1.5-3.44-3.34c0-1.84 1.54-3.34 3.44-3.34z"
          fill="#1c2546"
        />

        <!--Photo sensor-->
        <rect
          x="18.9"
          y="20.1"
          width="11.2"
          height="22.2"
          fill="none"
          stroke="#fff"
          stroke-width="1.08px"
        />
        <circle cx="24.5" cy="25.6" r="3.14" fill="#dae3eb" />
        <circle cx="24.5" cy="36.8" r="3.14" fill="#dae3eb" />
        <path
          d="m24.5 25.7c0-0.199-0.079-0.39-0.22-0.53-0.14-0.141-0.331-0.22-0.529-0.22h-23c-0.199 0-0.389 0.079-0.53 0.22-0.14 0.14-0.219 0.331-0.219 0.53 0 0.198 0.079 0.389 0.219 0.53 0.141 0.14 0.331 0.219 0.53 0.219h23c0.198 0 0.389-0.079 0.529-0.219 0.141-0.141 0.22-0.332 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m24.5 36.7c0-0.198-0.079-0.389-0.22-0.53-0.14-0.14-0.331-0.219-0.529-0.219h-23c-0.199 0-0.389 0.079-0.53 0.219-0.14 0.141-0.219 0.332-0.219 0.53 0 0.199 0.079 0.39 0.219 0.53 0.141 0.141 0.331 0.22 0.53 0.22h23c0.198 0 0.389-0.079 0.529-0.22 0.141-0.14 0.22-0.331 0.22-0.53z"
          fill="#a8b6ba"
        />
        <path
          d="m8.64 22.8c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          fill="#cc4247"
        />
        <clipPath>
          <path
            d="m27.9 29c0-0.375-0.304-0.679-0.679-0.679h-6.14c-0.375 0-0.679 0.304-0.679 0.679v16.8c0 0.375 0.304 0.679 0.679 0.679h6.14c0.375 0 0.679-0.304 0.679-0.679v-16.8z"
          />
        </clipPath>

        <!-- Holes -->
        <g fill="none" stroke-width="1.08px">
          <ellipse cx="24.5" cy="6.11" rx="3.43" ry="3.34" stroke="#a8b6ba" />
          <ellipse cx="24.5" cy="55.4" rx="3.43" ry="3.34" stroke="#a8b6ba" />

          <!-- +/- -->
          <g stroke="#fff">
            <path d="m24 44.7v4.75" />
            <path d="m24 12.1v4.75" />
            <path d="m26.4 14.5h-4.75" />
          </g>
        </g>

        <!-- Resistors -->
        <g fill="#dae3eb">
          <rect x="37.7" y="8.69" width="16.7" height="5.52" />
          <rect x="37.7" y="22" width="16.7" height="5.52" />
          <rect x="37.7" y="34.5" width="16.7" height="5.52" />
        </g>
        <rect x="41.9" y="34.3" width="8.43" height="5.9" fill="#29261c" />
        <path d="m108 21.2v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 17v-8.43h-5.9v8.43z" fill="#29261c" />
        <path d="m108 53.8v-16.7h-5.52v16.7z" fill="#dae3eb" />
        <path d="m108 49.7v-8.43h-5.9v8.43z" fill="#29261c" />
        <rect x="37.7" y="47.5" width="16.7" height="5.52" fill="#dae3eb" />
        <rect x="41.9" y="8.5" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="21.8" width="8.43" height="5.9" fill="#907463" />
        <rect x="41.9" y="47.3" width="8.43" height="5.9" fill="#29261c" />

        <!-- LEDs -->
        <rect x="118" y="4.77" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="4.62" width="6.55" height="4.59" fill="#fffefe" />
        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&H`<circle cx="124.5" cy="7" r="4" fill="green" filter="url(#ledFilter)" />`}

        <rect x="118" y="52.6" width="13" height="4.29" fill="#dae3eb" />
        <rect x="121" y="52.5" width="6.55" height="4.59" fill="#fffefe" />
        ${t&&H`<circle cx="124.5" cy="55" r="4" fill="red" filter="url(#ledFilter)" />`}

        <!-- Chip -->
        <g fill="#dae3eb">
          <path
            d="m72.7 34.6h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 40.4h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.287 0.677 0.448 1.08 0.448h9.67z"
          />
          <path
            d="m72.7 46.2h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m72.7 52h-9.67c-0.407 0-0.796 0.162-1.08 0.449-0.287 0.287-0.448 0.677-0.448 1.08v1e-3c0 0.406 0.161 0.796 0.448 1.08 0.288 0.288 0.677 0.449 1.08 0.449h9.67z"
          />
          <path
            d="m84.4 55.1h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 49.3h9.67c0.406 0 0.796-0.161 1.08-0.449 0.288-0.287 0.449-0.677 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 43.5h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
          <path
            d="m84.4 37.7h9.67c0.406 0 0.796-0.161 1.08-0.448 0.288-0.288 0.449-0.678 0.449-1.08v-1e-3c0-0.406-0.161-0.796-0.449-1.08-0.287-0.287-0.677-0.449-1.08-0.449h-9.67z"
          />
        </g>
        <rect x="70.3" y="33.2" width="16.1" height="23.3" fill="#29261c" />

        <!-- Decorations -->
        <rect x="62.8" y="7.63e-9" width="32.1" height="32.1" fill="#466fb5" />
        <circle cx="78.9" cy="16" r="6.56" fill="#bcc2d5" />
        <path d="m78.9 6.72v18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path d="m88.2 16h-18.6" fill="none" stroke="#3f3c40" stroke-width="2.5px" />
        <path
          d="m123 19.8c5.5 0 9.96 4.46 9.96 9.96s-4.46 9.96-9.96 9.96-9.96-4.46-9.96-9.96 4.46-9.96 9.96-9.96zm0 2.4c4.17 0 7.55 3.38 7.55 7.55 0 4.17-3.38 7.55-7.55 7.55s-7.55-3.38-7.55-7.55c0-4.17 3.38-7.55 7.55-7.55z"
          fill="#d4d0d1"
        />

        <!-- Text -->
        <text fill="#fffefe" font-size="4.4px" font-family="sans-serif">
          <tspan x="117.46" y="13.90">PWR</tspan>
          <tspan x="117.46" y="18.41">LED</tspan>
          <tspan x="133.16" y="17.37">VCC</tspan>
          <tspan x="133.16" y="26.87">GND</tspan>
          <tspan x="135.42" y="36.55">DO</tspan>
          <tspan x="135.42" y="46.359">AO</tspan>
          <tspan x="117.44" y="45.53">DO</tspan>
          <tspan x="117.44" y="50.036">LED</tspan>
        </text>

        <!-- Board pins -->
        <path
          d="m143 11.7v38h8.39v-38z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="round"
          stroke-width=".4px"
        />
        <g fill="#433b38">
          <path d="m144 42.1v6.55h6.55v-6.55z" />
          <path d="m144 32.3v6.55h6.55v-6.55z" />
          <path d="m144 22.6v6.55h6.55v-6.55z" />
          <path d="m144 12.9v6.55h6.55v-6.55z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m147 43.9c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 34.2c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.271 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 24.4c-0.382 0-0.748 0.151-1.02 0.422-0.27 0.27-0.421 0.636-0.421 1.02v1e-3c0 0.382 0.151 0.748 0.421 1.02 0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.423v-2.04c0-0.234-0.19-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m147 14.7c-0.382 0-0.748 0.152-1.02 0.422-0.27 0.27-0.421 0.637-0.421 1.02s0.151 0.749 0.421 1.02c0.271 0.27 0.637 0.422 1.02 0.422h26.1c0.233 0 0.423-0.19 0.423-0.424v-2.03c0-0.234-0.19-0.424-0.423-0.424h-26.1z"
          />
        </g>
      </svg>
    `}},al([$()],u0.prototype,"ledDO",void 0),al([$()],u0.prototype,"ledPower",void 0),u0=al([q("wokwi-photoresistor-sensor")],u0)}),Kr,rl,Ns=_(()=>{E(),W(),X(),ie(),Kr=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},rl=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"VCC",y:92,x:36.178,number:1,signals:[ze()]},{name:"OUT",y:92,x:45.9175,number:2,signals:[]},{name:"GND",y:92,x:55.6415,number:3,signals:[Ne()]}]}render(){return T`
      <svg
        width="24mm"
        height="24.448mm"
        version="1.1"
        viewBox="0 0 90.7 92.4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="#c6bf95">
          <path
            d="m54.2 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m44.5 91c0 0.383 0.151 0.749 0.422 1.02 0.27 0.27 0.636 0.422 1.02 0.422h1e-3c0.382 0 0.748-0.152 1.02-0.422s0.422-0.636 0.422-1.02v-26.1c0-0.234-0.189-0.423-0.423-0.423h-2.04c-0.234 0-0.423 0.189-0.423 0.423v26.1z"
          />
          <path
            d="m34.7 91c0 0.383 0.152 0.749 0.422 1.02s0.637 0.422 1.02 0.422 0.749-0.152 1.02-0.422 0.422-0.636 0.422-1.02v-26.1c0-0.234-0.19-0.423-0.424-0.423h-2.03c-0.234 0-0.424 0.189-0.424 0.423v26.1z"
          />
        </g>
        <path
          d="m90.7 0h-90.7v74.3h90.7zm-5.38 32.1c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78zm-77.1 0c2.09 0 3.78 1.7 3.78 3.78s-1.7 3.78-3.78 3.78c-2.09 0-3.78-1.7-3.78-3.78s1.7-3.78 3.78-3.78z"
          fill="#253674"
        />
        <rect x="14.3" y="1.28" width="65.5" height="65.5" fill="#dde5e3" />
        <rect x="17.1" y="4.14" width="59.8" height="59.8" fill="#d1dfe1" />
        <circle cx="46.7" cy="33.8" r="31" fill="#d3d5d6" />
        <circle cx="46.7" cy="33.8" r="28.2" fill="#d9e1e1" />
        <clipPath id="a">
          <circle cx="52.5" cy="39.2" r="28.2" />
        </clipPath>
        <g transform="translate(-5.81 -5.45)" clip-path="url(#a)" fill="#fbfcfb">
          <path
            d="m52.8 13.7c11.2 2.94 21.3 18.3 21.8 30.5 0 0 6.16-8.84-2.25-20.6-7.05-9.89-19.5-9.87-19.5-9.87z"
          />
          <path
            d="m52.2 64.8c-7.37 0.013-19.8-6.53-22.1-14 0 0-0.102 4.33 6.99 10.2 5.95 4.94 15.1 3.75 15.1 3.75z"
          />
          <g fill="none" stroke="#d2d8d8" stroke-width=".4px">
            <path d="m32.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m32.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m41.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m49.3 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m49.3 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m57.4 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m65.6 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m65.6 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m73.8 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />

            <path d="m81.9 18-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 27.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 36.9-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 46.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 55.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m81.9 65.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 13.3-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 22.7-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 32.1-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 41.6-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 51-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
            <path d="m90.1 60.4-2.72 4.71h-5.44l-2.72-4.71 2.72-4.71h5.44z" />
          </g>
        </g>
        <text fill="#ffffff" font-family="sans-serif">
          <tspan x="33.293" y="73.864" font-size="9.88px">+</tspan>
          <tspan x="43.531" y="72.609" font-size="6.38px">D</tspan>
        </text>
        <path d="m57.9 70.8h-4.67v-0.81h4.67z" fill="#fff" />
      </svg>
    `}},rl=Kr([q("wokwi-pir-motion-sensor")],rl)}),Ql,ea,ta,Yr=_(()=>{E(),Ql={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ea=e=>(...t)=>({_$litDirective$:e,values:t}),ta=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this._$Ct=e,this._$AM=t,this._$Ci=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}}),la,Zr,aa,zs=_(()=>{E(),_0(),Yr(),la="important",Zr=" !"+la,aa=ea(class extends ta{constructor(e){if(super(e),e.type!==Ql.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,a)=>{let r=e[a];return r==null?t:t+`${a=a.includes("-")?a:a.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){let{style:a}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?a.removeProperty(r):a[r]=null);for(let r in t){let i=t[r];if(i!=null){this.ft.add(r);let n=typeof i=="string"&&i.endsWith(Zr);r.includes("-")||n?a.setProperty(r,n?i.slice(0,-11):i,n?la:""):a[r]=i}}return it}})}),Jr=_(()=>{E(),zs()}),a1,Qr=_(()=>{E(),a1=(e,t,a)=>{let r=Math.min(a,t);return Math.max(r,e)}});function Ss(e,t){let a=t.transformPoint({x:e.left,y:e.top}),r=t.transformPoint({x:e.right,y:e.top}),i=t.transformPoint({x:e.left,y:e.bottom}),n=t.transformPoint({x:e.right,y:e.bottom}),s=Math.min(a.x,r.x,i.x,n.x),c=Math.min(a.y,r.y,i.y,n.y),h=Math.max(a.x,r.x,i.x,n.x),d=Math.max(a.y,r.y,i.y,n.y);return new DOMRect(s,c,h-s,d-c)}var Ds=_(()=>{E()});function en(e,t,a){let{userAgent:r}=navigator;if(r.indexOf("Epiphany")>=0||r.indexOf("Safari")>=0){let i=e.getCTM(),n=t?.getCTM(),s=t?.getBoundingClientRect(),c=t?.ownerSVGElement?.getBoundingClientRect();if(!s||!c||!n||!i)return null;let h=c.x+c.width/2,d=c.y+c.height/2,o=h-(s.x+s.width/2),m=d-(s.y+s.height/2),u=Math.atan2(m,o)/Math.PI*180,p=new DOMMatrix().rotate(u),f=Ss(a,p),y=f.width/s.width,x=f.height/s.height,g=n.inverse().multiply(i);return p.inverse().translate(f.left,f.top).multiply(g.inverse()).scale(y,x).translate(-s.left,-s.top)}else return e.getScreenCTM()?.inverse()||null}var tn=_(()=>{E(),Ds()}),zt,r1,at,Ms=_(()=>{E(),W(),X(),Jr(),ie(),Qr(),tn(),zt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},r1={x:9.91,y:8.18},at=class extends G{constructor(){super(...arguments),this.min=0,this.max=1023,this.value=0,this.step=1,this.startDegree=-135,this.endDegree=135,this.pressed=!1,this.pageToKnobMatrix=null,this.pinInfo=[{name:"GND",x:29,y:68.5,number:1,signals:[{type:"power",signal:"GND"}]},{name:"SIG",x:39,y:68.5,number:2,signals:[U(0)]},{name:"VCC",x:49,y:68.5,number:3,signals:[{type:"power",signal:"VCC"}]}]}static get styles(){return me`
      #rotating {
        transform-origin: 10px 8px;
        transform: rotate(var(--knob-angle, 0deg));
      }

      svg text {
        font-size: 1px;
        line-height: 1.25;
        letter-spacing: 0px;
        word-spacing: 0px;
        fill: #ffffff;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #knob {
        stroke: #ccdae3;
        filter: url(#outline);
      }
    `}mapToMinMax(e,t,a){return e*(a-t)+t}percentFromMinMax(e,t,a){return(e-t)/(a-t)}renderSVG(){let e=a1(0,1,this.percentFromMinMax(this.value,this.min,this.max)),t=(this.endDegree-this.startDegree)*e+this.startDegree;return T`<svg
      role="slider"
      width="20mm"
      height="20mm"
      version="1.1"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      @click="${this.focusInput}"
      @mousedown=${this.down}
      @mousemove=${this.move}
      @mouseup=${this.up}
      @touchstart=${this.down}
      @touchmove=${this.move}
      @touchend=${this.up}
      style=${aa({"--knob-angle":t+"deg"})}
    >
      <defs>
        <filter id="outline">
          <feDropShadow id="glow" dx="0" dy="0" stdDeviation="0.5" flood-color="cyan" />
        </filter>
      </defs>
      <rect
        x=".15"
        y=".15"
        width="19.5"
        height="19.5"
        ry="1.23"
        fill="#045881"
        stroke="#045881"
        stroke-width=".30"
      />
      <rect x="5.4" y=".70" width="9.1" height="1.9" fill="#ccdae3" stroke-width=".15" />
      <ellipse
        id="knob"
        cx=${r1.x}
        cy=${r1.y}
        rx="7.27"
        ry="7.43"
        fill="#e4e8eb"
        stroke-width=".15"
      />
      <rect x="6" y="17" width="8" height="2" fill-opacity="0" stroke="#fff" stroke-width=".30" />
      <g stroke-width=".15">
        <text x="6.21" y="16.6">GND</text>
        <text x="9.2" y="16.63">SIG</text>
        <text x="11.5" y="16.59">VCC</text>
      </g>
      <g fill="#fff" stroke-width=".15">
        <ellipse cx="1.68" cy="1.81" rx=".99" ry=".96" />
        <ellipse cx="1.48" cy="18.37" rx=".99" ry=".96" />
        <ellipse cx="17.97" cy="18.47" rx=".99" ry=".96" />
        <ellipse cx="18.07" cy="1.91" rx=".99" ry=".96" />
      </g>
      <g fill="#b3b1b0" stroke-width=".15">
        <ellipse cx="7.68" cy="18" rx=".61" ry=".63" />
        <ellipse cx="10.22" cy="18" rx=".61" ry=".63" />
        <ellipse cx="12.76" cy="18" rx=".61" ry=".63" />
      </g>
      <ellipse cx="9.95" cy="8.06" rx="6.60" ry="6.58" fill="#c3c2c3" stroke-width=".15" />
      <rect id="rotating" x="10" y="2" width=".42" height="3.1" stroke-width=".15" />
      <rect x="0" y="9.5" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`}render(){return T`
      <input
        tabindex="0"
        type="range"
        class="hide-input"
        max="${this.max}"
        min="${this.min}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `}focusInput(){this.shadowRoot?.querySelector(".hide-input")?.focus()}onValueChange(e){let t=e.target;this.updateValue(parseFloat(t.value))}down(e){(e.button===0||window.navigator.maxTouchPoints)&&(this.pressed=!0,e.stopPropagation(),e.preventDefault(),this.updateKnobMatrix())}move(e){let{pressed:t}=this;t&&this.rotateHandler(e)}up(){this.pressed=!1}updateKnobMatrix(){let e=this.shadowRoot?.querySelector("#knob"),t=this.shadowRoot?.querySelector("#firefox-workaround");this.pageToKnobMatrix=e&&t?en(e,t,new DOMRect(0,9.5,1,1)):null}rotateHandler(e){if(e.stopPropagation(),e.preventDefault(),!this.pageToKnobMatrix)return;let t=e.type==="touchmove",a=t?e.touches[0].pageX:e.pageX,r=t?e.touches[0].pageY:e.pageY,i=new DOMPointReadOnly(a,r).matrixTransform(this.pageToKnobMatrix),n=r1.x-i.x,s=r1.y-i.y,c=Math.round(Math.atan2(s,n)*180/Math.PI);c<0&&(c+=360),c-=90,n>0&&s<=0&&c>0&&(c-=360),c=a1(this.startDegree,this.endDegree,c);let h=this.percentFromMinMax(c,this.startDegree,this.endDegree),d=this.mapToMinMax(h,this.min,this.max);this.updateValue(d)}updateValue(e){let t=a1(this.min,this.max,e),a=Math.round(t/this.step)*this.step;this.value=Math.round(a*100)/100,this.dispatchEvent(new InputEvent("input",{detail:this.value}))}},zt([$({type:Number})],at.prototype,"min",void 0),zt([$({type:Number})],at.prototype,"max",void 0),zt([$()],at.prototype,"value",void 0),zt([$()],at.prototype,"step",void 0),zt([$()],at.prototype,"startDegree",void 0),zt([$()],at.prototype,"endDegree",void 0),at=zt([q("wokwi-potentiometer")],at)}),f0,ra,nl,St,As=_(()=>{E(),W(),X(),st(),f0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},St=(nl=class extends G{constructor(){super(),this.color="red",this.pressed=!1,this.label="",this.xray=!1,this.pinInfo=[{name:"1.l",x:0,y:2.2,signals:[]},{name:"2.l",x:0,y:21,signals:[]},{name:"1.r",x:28,y:2.2,signals:[]},{name:"2.r",x:28,y:21,signals:[]}],this.uniqueId="pushbutton"+ra.pushbuttonCounter++}static get styles(){return me`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `}renderSVG(){let{color:e,uniqueId:t,xray:a}=this,r=this.pressed?`url(#grad-down-${t})`:`url(#grad-up-${t})`;return T`<svg
      width="7.4129977mm"
      height="6mm"
      version="1.1"
      viewBox="-3 0 7.4954476 6"
      id="svg17"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:svg="http://www.w3.org/2000/svg"
    >
      <defs id="defs8">
        <linearGradient id="grad-up-${t}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" id="stop1" />
          <stop stop-color="${e}" offset="0.3" id="stop2" />
          <stop stop-color="${e}" offset="0.5" id="stop3" />
          <stop offset="1" id="stop4" />
        </linearGradient>
        <linearGradient
          id="grad-down-${t}"
          x1="9.8219995"
          x2="2.178"
          y1="9.8219995"
          y2="2.178"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#ffffff" offset="0" id="stop5" />
          <stop stop-color="${e}" offset="0.3" id="stop6" />
          <stop stop-color="${e}" offset="0.5" id="stop7" />
          <stop offset="1" id="stop8" />
        </linearGradient>
      </defs>
      <rect
        x="-2.2698734"
        y="-0.033367086"
        width="6.0667338"
        height="6.0667338"
        rx="0.22244692"
        ry="0.22244692"
        fill="#464646"
        id="rect8"
        style="stroke-width:0.505561"
      />
      <rect
        x="-1.8907025"
        y="0.3458038"
        width="5.3083925"
        height="5.3083925"
        rx="0.1066734"
        ry="0.1066734"
        fill="#eaeaea"
        id="rect9"
        style="stroke-width:0.505561"
      />
      <g
        class="clickable-element"
        id="g17"
        transform="matrix(0.50556117,0,0,0.50556117,-2.2698734,-0.03336708)"
      >
        <circle cx="6" cy="6" r="3.822" fill="${r}" id="circle15" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${t})"
          id="circle16"
          style="fill:url(#grad-down-$%7BuniqueId%7D)"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9000001"
          fill="${e}"
          stroke="#2f2f2f"
          stroke-opacity="0.47"
          stroke-width="0.08"
          id="circle17"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.72987;paint-order:stroke markers fill"
          id="rect18"
          width="1.455145"
          height="0.85429525"
          x="-1.4441905"
          y="0.59993488"
          rx="0.014974313"
        />
        ${a?H`
             <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7"
       width="12.124171"
       height="0.51113945"
       x="-0.047361366"
       y="0.90351838"
       rx="0.12476496" />
    <rect
       style="opacity:0.3;fill:#b3b3b3;stroke-width:3.86235;paint-order:stroke markers fill"
       id="rect18-7-4"
                width="12.124171"
                height="0.51113945"
                x="-0.098103404"
                y="10.614529"
                rx="0.12476496"
              />
            `:""}
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-5"
          width="1.3927531"
          height="0.85429525"
          x="-1.3971666"
          y="10.694777"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0"
          width="1.3927531"
          height="0.85429525"
          x="11.989052"
          y="0.59516686"
          rx="0.014332262"
        />
        <rect
          style="fill:#b3b3b3;stroke-width:1.69238;paint-order:stroke markers fill"
          id="rect18-0-4"
          width="1.3927531"
          height="0.85429525"
          x="11.985411"
          y="10.744086"
          rx="0.014332262"
        />
      </g>
    </svg>`}render(){let{color:e,label:t}=this;return T`
      <button
        aria-label="${t} ${e} pushbutton 6mm"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.up}
        @keydown=${a=>Se.includes(a.key)&&this.down()}
        @keyup=${a=>Se.includes(a.key)&&this.up(a)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `}down(){this.pressed||(this.pressed=!0,this.dispatchEvent(new Event("button-press")))}up(e){this.pressed&&!Cr(e)&&(this.pressed=!1,this.dispatchEvent(new Event("button-release")))}},ra=nl,nl.pushbuttonCounter=0,nl),f0([$()],St.prototype,"color",void 0),f0([$()],St.prototype,"pressed",void 0),f0([$()],St.prototype,"label",void 0),f0([$({type:Boolean,attribute:"xray"})],St.prototype,"xray",void 0),St=ra=f0([q("wokwi-pushbutton-6mm")],St)}),g0,na,il,Dt,Ps=_(()=>{E(),W(),X(),st(),g0=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Dt=(il=class extends G{constructor(){super(),this.color="red",this.pressed=!1,this.label="",this.xray=!1,this.sticky=!1,this.pinInfo=[{name:"1.l",x:0,y:13,signals:[]},{name:"2.l",x:0,y:32,signals:[]},{name:"1.r",x:67,y:13,signals:[]},{name:"2.r",x:67,y:32,signals:[]}],this.uniqueId="pushbutton"+na.pushbuttonCounter++}static get styles(){return me`
      :host {
        display: inline-flex;
        flex-direction: column;
      }

      button {
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-decoration: none;
        -webkit-appearance: none;
        -moz-appearance: none;
      }

      .button-active-circle {
        opacity: 0;
      }

      button:active .button-active-circle {
        opacity: 1;
      }

      .clickable-element {
        cursor: pointer;
      }

      .label {
        width: 0;
        min-width: 100%;
        font-size: 12px;
        text-align: center;
        color: gray;
        position: relative;
        line-height: 1;
        top: -2px;
      }
    `}renderSVG(){let{color:e,uniqueId:t,xray:a}=this,r=this.pressed?`url(#grad-down-${t})`:`url(#grad-up-${t})`;return T`<svg
      width="17.802mm"
      height="12mm"
      version="1.1"
      viewBox="-3 0 18 12"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient id="grad-up-${t}" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${e}" offset="0.3" />
          <stop stop-color="${e}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
        <linearGradient id="grad-down-${t}" x1="1" x2="0" y1="1" y2="0">
          <stop stop-color="#ffffff" offset="0" />
          <stop stop-color="${e}" offset="0.3" />
          <stop stop-color="${e}" offset="0.5" />
          <stop offset="1" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="12" height="12" rx=".44" ry=".44" fill="#464646" />
      <rect x=".75" y=".75" width="10.5" height="10.5" rx=".211" ry=".211" fill="#eaeaea" />
      ${a?H`
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.563001;paint-order:stroke markers fill"
        id="rect17"
        width="12.087865"
        height="1.0371729"
        x="-0.00075517414"
        y="2.9106798"
      />
      <rect
        style="opacity:0.3;fill:#999999;stroke-width:0.534365;paint-order:stroke markers fill"
        id="rect17-3"
        width="12.087865"
        height="0.93434691"
        x="-0.071111664"
        y="8.0458994"
      />
    `:""}
      <g fill="#1b1b1">
        <circle cx="1.767" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="1.7916" r=".37" />
        <circle cx="10.161" cy="10.197" r=".37" />
        <circle cx="1.767" cy="10.197" r=".37" />
      </g>
      <g fill="#999" stroke-width="1.0154">
        <path
          d="m12.365 2.426c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m12.365 7.5c0.06012 0 0.10849 0.0469 0.1085 0.10522v0.38698h2.2173c0.12023 0 0.217 0.0938 0.217 0.21045v0.50721c0 0.1166-0.09677 0.21045-0.217 0.21045h-2.2173v0.40101c0 0.0583-0.0484 0.10528-0.1085 0.10528h-0.36835v-1.9266z"
        />
        <path
          d="m-0.35085 4.3526c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
        <path
          d="m-0.35085 9.4266c-0.06012 0-0.10849-0.0469-0.1085-0.10522v-0.38698h-2.2173c-0.12023 0-0.217-0.0938-0.217-0.21045v-0.50721c0-0.1166 0.09677-0.21045 0.217-0.21045h2.2173v-0.40101c0-0.0583 0.0484-0.10528 0.1085-0.10528h0.36835v1.9266z"
        />
      </g>
      <g class="clickable-element">
        <circle cx="6" cy="6" r="3.822" fill="${r}" />
        <circle
          class="button-active-circle"
          cx="6"
          cy="6"
          r="3.822"
          fill="url(#grad-down-${t})"
        />
        <circle
          cx="6"
          cy="6"
          r="2.9"
          fill="${e}"
          stroke="#2f2f2f"
          stroke-opacity=".47"
          stroke-width=".08"
        />
      </g>
    </svg>`}render(){let{color:e,label:t}=this;return T`
      <button
        aria-label="${t} ${e} pushbutton"
        @mousedown=${this.down}
        @mouseup=${this.up}
        @touchstart=${this.down}
        @touchend=${this.up}
        @pointerleave=${this.leave}
        @keydown=${a=>Se.includes(a.key)&&this.down()}
        @keyup=${a=>Se.includes(a.key)&&this.up(a)}
      >
        ${this.renderSVG()}
      </button>
      <span class="label">${this.label}</span>
    `}down(){this.pressed||(this.pressed=!0,this.dispatchEvent(new Event("button-press")))}up(e){this.pressed&&(Cr(e)?this.sticky=!0:(this.sticky=!1,this.pressed=!1,this.dispatchEvent(new Event("button-release"))))}leave(e){this.sticky||this.up(e)}},na=il,il.pushbuttonCounter=0,il),g0([$()],Dt.prototype,"color",void 0),g0([$()],Dt.prototype,"pressed",void 0),g0([$()],Dt.prototype,"label",void 0),g0([$({type:Boolean,attribute:"xray"})],Dt.prototype,"xray",void 0),Dt=na=g0([q("wokwi-pushbutton")],Dt)}),ia,sl,n1,Os=_(()=>{E(),W(),X(),ia=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},sl={[-2]:"#C3C7C0",[-1]:"#F1D863",0:"#000000",1:"#8F4814",2:"#FB0000",3:"#FC9700",4:"#FCF800",5:"#00B800",6:"#0000FF",7:"#A803D6",8:"#808080",9:"#FCFCFC"},n1=class extends G{constructor(){super(...arguments),this.value="1000",this.pinInfo=[{name:"1",x:0,y:5.65,signals:[]},{name:"2",x:58.8,y:5.65,signals:[]}]}static get styles(){return me`
      :host {
        display: flex;
      }
    `}breakValue(e){let t=e>=1e10?9:e>=1e9?8:e>=1e8?7:e>=1e7?6:e>=1e6?5:e>=1e5?4:e>=1e4?3:e>=1e3?2:e>=100?1:e>=10?0:e>=1?-1:-2,a=Math.round(e/10**t);return e===0?[0,0]:[Math.round(a%100),t]}render(){let{value:e}=this,t=parseFloat(e),[a,r]=this.breakValue(t),i=sl[Math.floor(a/10)],n=sl[a%10],s=sl[r];return T`
      <svg
        width="15.645mm"
        height="3mm"
        version="1.1"
        viewBox="0 0 15.645 3"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <linearGradient
            id="a"
            x2="0"
            y1="22.332"
            y2="38.348"
            gradientTransform="matrix(.14479 0 0 .14479 -23.155 -4.0573)"
            gradientUnits="userSpaceOnUse"
            spreadMethod="reflect"
          >
            <stop stop-color="#323232" offset="0" />
            <stop stop-color="#fff" stop-opacity=".42268" offset="1" />
          </linearGradient>
        </defs>
        <rect y="1.1759" width="15.558" height=".63826" fill="#aaa" />
        <g stroke-width=".14479" fill="#d5b597">
          <path
            id="body"
            d="m4.6918 0c-1.0586 0-1.9185 0.67468-1.9185 1.5022 0 0.82756 0.85995 1.4978 1.9185 1.4978 0.4241 0 0.81356-0.11167 1.1312-0.29411h4.0949c0.31802 0.18313 0.71075 0.29411 1.1357 0.29411 1.0586 0 1.9185-0.67015 1.9185-1.4978 0-0.8276-0.85995-1.5022-1.9185-1.5022-0.42499 0-0.81773 0.11098-1.1357 0.29411h-4.0949c-0.31765-0.18244-0.7071-0.29411-1.1312-0.29411z"
          />
          <use xlink:href="#body" fill="url(#a)" opacity=".44886" />
          <rect x="4" y="0" width="1" height="3" fill="${i}" clip-path="url(#g)" />

          <path d="m6 0.29411v2.4117h0.96v-2.4117z" fill="${n}" />
          <path d="m7.8 0.29411v2.4117h0.96v-2.4117z" fill="${s}" />

          <rect x="10.69" y="0" width="1" height="3" fill="#F1D863" clip-path="url(#g)" />
          <clippath id="g">
            <use xlink:href="#body" />
          </clippath>
        </g>
      </svg>
    `}},ia([$()],n1.prototype,"value",void 0),n1=ia([q("wokwi-resistor")],n1)}),i1,Vt,Rs=_(()=>{E(),W(),X(),i1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Vt=class extends G{constructor(){super(...arguments),this.ledRed=0,this.ledGreen=0,this.ledBlue=0,this.pinInfo=[{name:"R",x:8.5,y:44,signals:[]},{name:"COM",x:18,y:54,signals:[]},{name:"G",x:26.4,y:44,signals:[]},{name:"B",x:35.7,y:44,signals:[]}]}render(){let{ledRed:e,ledGreen:t,ledBlue:a}=this,r=Math.max(e,t,a),i=r?.2+r*.6:0;return T`
      <svg
        width="42.129"
        height="72.582"
        version="1.2"
        viewBox="-17 -10 37.3425 57.5115"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- LED Legs -->
        <g fill="none" stroke="#9D9999" stroke-linecap="round" stroke-width="1.5px">
          <path d="m4.1 15.334 3.0611 9.971" />
          <path d="m8 14.4 5.9987 4.0518 1.1777 6.5679" stroke-linejoin="round" />
          <path d="m-4.3 14.184-5.0755 5.6592-0.10206 6.1694" stroke-linejoin="round" />
          <path d="m-1.1 15.607-0.33725 18.4" />
        </g>

        <!-- LED Body -->
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          opacity=".3"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="#e6e6e6"
          opacity=".5"
        />
        <path
          d="m8.3435 5.65v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
          fill="#d1d1d1"
          opacity=".9"
        />
        <g transform="translate(-5.8295 -7.351)">
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v4.6296c1.4738 1.6517 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586l-4e-5 -1.5235c-7e-4 -1.1419-0.4744-2.2032-1.283-3.1054z"
            opacity=".7"
          />
          <path
            d="m14.173 13.001v3.1054c0 2.7389-3.1658 4.9651-7.0855 4.9651-3.9125 2e-5 -7.0877-2.219-7.0877-4.9651v3.1054c1.4738 1.6502 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8586-7.4e-4 -1.1412-0.47444-2.2025-1.283-3.1047z"
            opacity=".25"
          />
          <ellipse cx="7.0877" cy="16.106" rx="7.087" ry="4.9608" opacity=".25" />
        </g>
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="3.1961 13.095 6.0156 13.095 10.012 8.8049 3.407 8.8049 2.2032 9.648 2.2032 16.107 3.1961 16.107"
          fill="#666"
        />
        <polygon
          transform="translate(-5.8295 -7.351)"
          points="11.06 13.095 11.06 16.107 11.974 16.107 11.974 8.5241 10.778 8.5241 11.215 9.0338 7.4117 13.095"
          fill="#666"
        />
        <path
          d="m8.3435 5.65v-5.9126c0-3.9132-3.168-7.0884-7.0855-7.0884-3.9125 0-7.0877 3.1694-7.0877 7.0884v13.649c1.4738 1.651 4.0968 2.7526 7.0877 2.7526 4.6195 0 8.3686-2.6179 8.3686-5.8594v-1.5235c-7.4e-4 -1.1426-0.47444-2.2039-1.283-3.1061z"
          fill="white"
          opacity=".65"
        />
        <g transform="translate(-5.8295 -7.351)" fill="#fff">
          <path
            d="m10.388 3.7541 1.4364-0.2736c-0.84168-1.1318-2.0822-1.9577-3.5417-2.2385l0.25416 1.0807c0.76388 0.27072 1.4068 0.78048 1.8511 1.4314z"
            opacity=".5"
          />
          <path
            d="m0.76824 19.926v1.5199c0.64872 0.5292 1.4335 0.97632 2.3076 1.3169v-1.525c-0.8784-0.33624-1.6567-0.78194-2.3076-1.3118z"
            opacity=".5"
          />
          <path
            d="m11.073 20.21c-0.2556 0.1224-0.52992 0.22968-0.80568 0.32976-0.05832 0.01944-0.11736 0.04032-0.17784 0.05832-0.56376 0.17928-1.1614 0.31896-1.795 0.39456-0.07488 0.0094-0.1512 0.01872-0.22464 0.01944-0.3204 0.03024-0.64368 0.05832-0.97056 0.05832-0.14832 0-0.30744-0.01512-0.4716-0.02376-1.2002-0.05688-2.3306-0.31464-3.2976-0.73944l-2e-5 -8.3895v-4.8254c0-1.471 0.84816-2.7295 2.0736-3.3494l-0.02232-0.05328-1.2478-1.512c-1.6697 1.003-2.79 2.8224-2.79 4.9118v11.905c-0.04968-0.04968-0.30816-0.30888-0.48024-0.52992l-0.30744 0.6876c1.4011 1.4818 3.8088 2.4617 6.5426 2.4617 1.6798 0 3.2371-0.37368 4.5115-1.0022l-0.52704-0.40896-0.01006 0.0072z"
            opacity=".5"
          />
        </g>

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="ledFilterRed" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${e*3}" />
        </filter>
        <filter id="ledFilterGreen" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${t*3}" />
        </filter>
        <filter id="ledFilterBlue" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="${a*3}" />
        </filter>

        <circle
          cx="1.7"
          cy="3"
          r="${e*5+2}"
          fill="rgb(255, 0, 0)"
          opacity="${Math.min(e*20,.3)}"
          filter="url(#ledFilterRed)"
        />
        <circle
          cx="2.7"
          cy="5"
          r="${t*5+2}"
          fill="rgb(0, 255, 0)"
          opacity="${Math.min(t*20,.3)}"
          filter="url(#ledFilterGreen)"
        />
        <circle
          cx="0.7"
          cy="5"
          r="${a*5+2}"
          fill="rgb(1,85,253)"
          opacity="${Math.min(a*20,.3)}"
          filter="url(#ledFilterBlue)"
        />

        <circle
          cx="1.7"
          cy="4"
          r="10"
          fill="rgb(${e*255}, ${t*255+a*90}, ${a*255})"
          filter="url(#ledFilter)"
          opacity="${i}"
        />

        <!-- Grey hollow around the LED -->
        <circle
          cx="1.7"
          cy="4"
          r="13"
          stroke="#666"
          stroke-width="1"
          fill="none"
          filter="url(#ledFilter)"
          opacity="${i}"
        />
      </svg>
    `}},i1([$()],Vt.prototype,"ledRed",void 0),i1([$()],Vt.prototype,"ledGreen",void 0),i1([$()],Vt.prototype,"ledBlue",void 0),Vt=i1([q("wokwi-rgb-led")],Vt)}),ln,_s=_(()=>{E(),_0(),Yr(),ln=ea(class extends ta{constructor(e){if(super(e),e.type!==Ql.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in t)t[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(t)}let a=e.element.classList;for(let r of this.st)r in t||(a.remove(r),this.st.delete(r));for(let r in t){let i=!!t[r];i===this.st.has(r)||this.nt?.has(r)||(i?(a.add(r),this.st.add(r)):(a.remove(r),this.st.delete(r)))}return it}})}),js=_(()=>{E(),_s()}),an,cl,Fs=_(()=>{E(),W(),X(),js(),Jr(),ie(),an=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},cl=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",x:122,y:286,signals:[Ne()]},{name:"DIAL",x:131.6,y:286,signals:[]},{name:"PULSE",x:141.2,y:286,signals:[]}],this.digit="",this.stylesMapping={},this.classes={"rotate-path":!0},this.degrees=[320,56,87,115,143,173,204,232,260,290]}static get styles(){return me`
      .text {
        cursor: grab;
        user-select: none;
      }
      input:focus + svg #container {
        stroke: #4e50d7;
        stroke-width: 3;
      }
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      .rotate-path {
        transform-origin: 133px 133px;
        transition: transform 1000ms ease-in;
      }
      .dialer-anim {
        transform: rotate(var(--angle));
      }
    `}removeDialerAnim(){this.classes={...this.classes,"dialer-anim":!1},this.stylesMapping={"--angle":0},this.requestUpdate()}dial(e){this.digit=e,this.addDialerAnim(e)}onValueChange(e){let t=e.target;this.digit=parseInt(t.value),this.dial(this.digit),t.value=""}addDialerAnim(e){requestAnimationFrame(()=>{this.dispatchEvent(new CustomEvent("dial-start",{detail:{digit:this.digit}})),this.classes={...this.classes,"dialer-anim":!0};let t=this.degrees[e];this.stylesMapping={"--angle":t+"deg"},this.requestUpdate()})}focusInput(){this.shadowRoot?.querySelector(".hide-input")?.focus()}renderSVG(){return T`<svg
      width="266"
      height="286"
      @click="${this.focusInput}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Pins -->
      <g fill="#9f9f9f" stroke-width=".987">
        <path
          d="m123.4 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m133 266c0-0.377-0.149-0.739-0.416-1.01-0.268-0.267-0.629-0.417-1.01-0.417-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.418 0.419h2.01c0.231 0 0.418-0.188 0.418-0.419v-25.8z"
        />
        <path
          d="m142.6 266c0-0.377-0.15-0.739-0.417-1.01s-0.629-0.417-1.01-0.417c-0.377 0-0.739 0.15-1.01 0.417s-0.417 0.629-0.417 1.01v25.8c0 0.231 0.188 0.419 0.419 0.419h2.01c0.231 0 0.419-0.188 0.419-0.419v-25.8z"
        />
      </g>
      <g transform="translate(1 1)">
        <circle stroke="#979797" stroke-width="3" fill="#1F1F1F" cx="133" cy="133" r="131" />
        <circle stroke="#fff" stroke-width="2" fill="#D8D8D8" cx="133" cy="133" r="72" />
        <path
          class=${ln(this.classes)}
          @transitionstart="${()=>{this.classes["dialer-anim"]||this.dispatchEvent(new CustomEvent("dial",{detail:{digit:this.digit}}))}}"
          @transitionend="${()=>{this.classes["dialer-anim"]||this.dispatchEvent(new CustomEvent("dial-end",{detail:{digit:this.digit}})),this.removeDialerAnim()}}"
          d="M133.5,210 C146.478692,210 157,220.521308 157,233.5 C157,246.478692 146.478692,257 133.5,257 C120.521308,257 110,246.478692 110,233.5 C110,220.521308 120.521308,210 133.5,210 Z M83.5,197 C96.4786916,197 107,207.521308 107,220.5 C107,233.478692 96.4786916,244 83.5,244 C70.5213084,244 60,233.478692 60,220.5 C60,207.521308 70.5213084,197 83.5,197 Z M45.5,163 C58.4786916,163 69,173.521308 69,186.5 C69,199.478692 58.4786916,210 45.5,210 C32.5213084,210 22,199.478692 22,186.5 C22,173.521308 32.5213084,163 45.5,163 Z M32.5,114 C45.4786916,114 56,124.521308 56,137.5 C56,150.478692 45.4786916,161 32.5,161 C19.5213084,161 9,150.478692 9,137.5 C9,124.521308 19.5213084,114 32.5,114 Z M234.5,93 C247.478692,93 258,103.521308 258,116.5 C258,129.478692 247.478692,140 234.5,140 C221.521308,140 211,129.478692 211,116.5 C211,103.521308 221.521308,93 234.5,93 Z M41.5,64 C54.4786916,64 65,74.5213084 65,87.5 C65,100.478692 54.4786916,111 41.5,111 C28.5213084,111 18,100.478692 18,87.5 C18,74.5213084 28.5213084,64 41.5,64 Z M214.5,46 C227.478692,46 238,56.5213084 238,69.5 C238,82.4786916 227.478692,93 214.5,93 C201.521308,93 191,82.4786916 191,69.5 C191,56.5213084 201.521308,46 214.5,46 Z M76.5,26 C89.4786916,26 100,36.5213084 100,49.5 C100,62.4786916 89.4786916,73 76.5,73 C63.5213084,73 53,62.4786916 53,49.5 C53,36.5213084 63.5213084,26 76.5,26 Z M173.5,15 C186.478692,15 197,25.5213084 197,38.5 C197,51.4786916 186.478692,62 173.5,62 C160.521308,62 150,51.4786916 150,38.5 C150,25.5213084 160.521308,15 173.5,15 Z M123.5,7 C136.478692,7 147,17.5213084 147,30.5 C147,43.4786916 136.478692,54 123.5,54 C110.521308,54 100,43.4786916 100,30.5 C100,17.5213084 110.521308,7 123.5,7 Z"
          id="slots"
          stroke="#fff"
          fill-opacity="0.5"
          fill="#D8D8D8"
          style=${aa(this.stylesMapping)}
        ></path>
      </g>
      <circle id="container" fill-opacity=".5" fill="#070707" cx="132.5" cy="132.5" r="132.5" />
      <g class="text" font-family="Marker Felt, monospace" font-size="21" fill="#FFF">
        <text @mouseup=${()=>this.dial(0)} x="129" y="243">0</text>
        <text @mouseup=${()=>this.dial(9)} x="78" y="230">9</text>
        <text @mouseup=${()=>this.dial(8)} x="40" y="194">8</text>
        <text @mouseup=${()=>this.dial(7)} x="28" y="145">7</text>
        <text @mouseup=${()=>this.dial(6)} x="35" y="97">6</text>
        <text @mouseup=${()=>this.dial(5)} x="72" y="58">5</text>
        <text @mouseup=${()=>this.dial(4)} x="117" y="41">4</text>
        <text @mouseup=${()=>this.dial(3)} x="168" y="47">3</text>
        <text @mouseup=${()=>this.dial(2)} x="210" y="79">2</text>
        <text @mouseup=${()=>this.dial(1)} x="230" y="126">1</text>
      </g>
      <path
        d="M182.738529,211.096297 L177.320119,238.659185 L174.670528,252.137377 L188.487742,252.137377 L182.738529,211.096297 Z"
        stroke="#979797"
        fill="#D8D8D8"
        transform="translate(181.562666, 230.360231) rotate(-22.000000) translate(-181.562666, -230.360231)"
      ></path>
    </svg>`}render(){return T`
      <input
        tabindex="0"
        type="number"
        class="hide-input"
        value="${this.digit}"
        @input="${this.onValueChange}"
      />
      ${this.renderSVG()}
    `}},cl=an([q("wokwi-rotary-dialer")],cl)}),s1,Ht,Is=_(()=>{E(),W(),X(),s1=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},Ht=class extends G{constructor(){super(...arguments),this.angle=0,this.horn="single",this.hornColor="#ccc",this.pinInfo=[{name:"GND",x:0,y:50,signals:[{type:"power",signal:"GND"}]},{name:"V+",x:0,y:59.5,signals:[{type:"power",signal:"VCC"}]},{name:"PWM",x:0,y:69,signals:[{type:"pwm"}]}]}hornPath(){switch(this.horn){case"cross":return"m119.54 50.354h-18.653v-18.653a8.4427 8.4427 0 0 0-8.4427-8.4427h-1.9537a8.4427 8.4427 0 0 0-8.4427 8.4427v18.653h-18.653a8.4427 8.4427 0 0 0-8.4427 8.4427v1.9537a8.4427 8.4427 0 0 0 8.4427 8.4427h18.653v18.653a8.4427 8.4427 0 0 0 8.4427 8.4427h1.9537a8.4427 8.4427 0 0 0 8.4427-8.4427v-18.653h18.653a8.4427 8.4427 0 0 0 8.4426-8.4427v-1.9537a8.4427 8.4427 0 0 0-8.4426-8.4427zm-57.447 12.136a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7119-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm20.621-34.813a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 8.7543a2.7165 2.7165 0 1 1-2.7165 2.7165 2.7165 2.7165 0 0 1 2.7165-2.7165zm0 55.438a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm0-8.7543a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm5.9215-17.42a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843zm14.704-3.205a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165zm8.7543 0a2.7165 2.7165 0 1 1 2.7165-2.7165 2.7165 2.7165 0 0 1-2.7165 2.7165z";case"double":return"m101.63 57.808c-0.0768-0.48377-0.16978-0.8838-0.23258-1.1629l-4.112-51.454c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.1004 51.447c-0.07443 0.28607-0.16746 0.69774-0.24421 1.1629a12.473 12.473 0 0 0 0 3.9306c0.07675 0.48377 0.16978 0.8838 0.24421 1.1629l4.1004 51.461c0 2.8654 2.6026 5.1912 5.8145 5.1912s5.8145-2.3258 5.8145-5.1912l4.1004-51.447c0.0744-0.28607 0.16746-0.69774 0.23258-1.1629a12.473 12.473 0 0 0 0.0116-3.9376zm-4.2376 7.8868a8.3426 8.3426 0 0 1-3.5375 2.1072c-0.25816 0.07443-0.52098 0.13955-0.7838 0.19072a8.7217 8.7217 0 0 1-1.1978 0.1442c-0.26747 0.01163-0.53726 0.01163-0.80473 0a8.7217 8.7217 0 0 1-1.1978-0.1442c-0.26282-0.05117-0.52563-0.11629-0.78379-0.19072a8.3729 8.3729 0 0 1 0-16.048c0.25816-0.07675 0.52098-0.13955 0.78379-0.19072a8.7217 8.7217 0 0 1 1.1978-0.1442c0.26747-0.01163 0.53726-0.01163 0.80473 0a8.7217 8.7217 0 0 1 1.1978 0.1442c0.26282 0.05117 0.52563 0.11396 0.7838 0.19072a8.3729 8.3729 0 0 1 3.5375 13.955zm-5.9215-54.996a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 72.565a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.3729a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791zm0-8.6055a2.791 2.791 0 1 1 2.791-2.791 2.791 2.791 0 0 1-2.791 2.791z";default:return"m101.6 59.589-4.3167-54.166c0-2.8654-2.6026-5.1912-5.8145-5.1912s-5.8145 2.3258-5.8145 5.1912l-4.3167 54.166a8.3264 8.3264 0 0 0-0.10234 1.2792c0 5.047 4.5818 9.1381 10.234 9.1381s10.234-4.0911 10.234-9.1381a8.3264 8.3264 0 0 0-0.10233-1.2792zm-10.131-48.658a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.3729a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm0 8.6055a2.791 2.791 0 1 1-2.791 2.791 2.791 2.791 0 0 1 2.791-2.791zm5.9215 29.412a8.3729 8.3729 0 1 1 0-11.843 8.3729 8.3729 0 0 1 0 11.843z"}}render(){return T`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        width="45mm"
        height="31.63mm"
        version="1.1"
        viewBox="0 0 170.08 119.55"
      >
        <defs>
          <g id="pin">
            <rect x="0" y="-1.91" width="3.72" height="3.71" />
            <path d="m2.026 -1.91h13.532l-13.425 0.51865z" />
            <path d="m2.026 1.80h13.532l-13.425-0.50702z" />
            <rect fill="#ccc" x="0.33" y="-1.23" width="3.04" height="2.46" rx=".15" />
          </g>
        </defs>
        <g stroke-width="2.7" fill="none">
          <path
            stroke="#b44200"
            d="m 83.32,56.6 c0,0 -32.99,0.96 -43.32,0 -6.20,-0.58 -10.60,-6.20 -14.87,-6.31"
          />
          <path stroke="#ff2300" d="m83.326 59.6h-62.971" />
          <path
            stroke="#f47b00"
            d="m 83.32,62.6 c0,0 -32.60,-0.61 -43.33,-0.15 -6.87,0.29 -12.01,6.82 -14.77,6.73"
          />
        </g>
        <rect fill="#666" y="45.5" width="25.71" height="28" rx="1.14" />
        <use xlink:href="#pin" x="4.7" y="50.06" />
        <use xlink:href="#pin" x="4.7" y="59.66" />
        <use xlink:href="#pin" x="4.7" y="69.26" />
        <path
          fill="#4d4d4d"
          d="m163.92 66.867a7.09 7.09 0 1 1 5.8145-11.136 0.18 0.18 0 0 0 0.33-0.10234v-14.346h-17.664v36.98h17.676v-14.346a0.18 0.18 0 0 0-0.333-0.107 7.08 7.08 0 0 1-5.83 3.06z"
        />
        <path
          fill="#4d4d4d"
          d="m55.068 66.75a7.09 7.09 0 1 0-5.8261-11.136 0.18 0.18 0 0 1-0.33-0.10234v-14.346h17.676v36.98h-17.676v-14.346a0.18 0.18 0 0 1 0.333-0.107 7.08 7.08 0 0 0 5.83 3.06z"
        />
        <rect fill="#666" x="64.255" y="37.911" width="90.241" height="43.725" rx="5.3331" />
        <path fill="gray" d="m110.07 50.005h-14.42v19.537h14.42a9.7684 9.7684 0 0 0 0-19.537z" />
        <circle fill="#999" cx="91.467" cy="59.773" r="18.606" />
        <path
          fill=${this.hornColor}
          transform="translate(91.467 59.773) rotate(${this.angle??0}) translate(-91.467 -59.773)"
          d="${this.hornPath()}"
        />
        <circle fill="gray" cx="91.467" cy="59.773" r="8.3729" />
        <circle fill="#ccc" cx="91.467" cy="59.773" r="6.2494" />
        <path
          fill="#666"
          d="m94.911 62.543-2.3839-2.4165a0.42562 0.42562 0 0 1 0-0.60471l2.4281-2.3863a0.64657 0.64657 0 0 0 0.06512-0.8652 0.62797 0.62797 0 0 0-0.93032-0.05117l-2.4351 2.4049a0.4326 0.4326 0 0 1-0.60703 0l-2.3863-2.4165a0.6489 0.6489 0 0 0-0.8652-0.06512 0.63262 0.63262 0 0 0-0.05117 0.93032l2.4049 2.4328a0.42795 0.42795 0 0 1 0 0.60703l-2.4142 2.3863a0.65122 0.65122 0 0 0-0.06745 0.8652 0.63029 0.63029 0 0 0 0.93032 0.05117l2.4351-2.4049a0.42562 0.42562 0 0 1 0.60471 0l2.3863 2.4398a0.63262 0.63262 0 0 0 0.93032-0.04186 0.64657 0.64657 0 0 0-0.04419-0.8652z"
        />
      </svg>
    `}},s1([$()],Ht.prototype,"angle",void 0),s1([$()],Ht.prototype,"horn",void 0),s1([$()],Ht.prototype,"hornColor",void 0),Ht=s1([q("wokwi-servo")],Ht)}),qt,ot,Bs=_(()=>{E(),W(),X(),ie(),Qr(),tn(),xt(),qt=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},ot=class extends G{constructor(){super(...arguments),this.travelLength=30,this.value=0,this.min=0,this.max=100,this.step=2,this.isPressed=!1,this.zoom=1,this.pageToLocalTransformationMatrix=null,this.up=()=>{this.isPressed&&(this.isPressed=!1)},this.mouseMove=e=>{this.isPressed&&this.updateValueFromXCoordinate(new DOMPointReadOnly(e.pageX,e.pageY))}}get pinInfo(){return[{name:"VCC",x:1,y:43,number:1,signals:[{type:"power",signal:"VCC"}]},{name:"SIG",x:1,y:63,number:2,signals:[U(0)]},{name:"GND",x:93.6+this.travelLength*3.78,y:43,number:3,signals:[{type:"power",signal:"GND"}]}]}static get styles(){return me`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      input:focus + svg #tip {
        /* some style to add when the element has focus */
        filter: url(#outline);
      }
    `}update(e){e.has("travelLength")&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}renderSVG(){let{value:e,min:t,max:a,travelLength:r}=this,i=e/(a-t)*r+-15;return T`<svg
      width="${r+25}mm"
      height="29mm"
      version="1.1"
      viewBox="0 0 ${r+25} 29"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <filter id="outline">
          <feDropShadow dx="0" dy="0" stdDeviation="1" flood-color="#4faaff" />
        </filter>
        <linearGradient
          id="tipGradient"
          x1="36.482"
          x2="50.447"
          y1="91.25"
          y2="91.25"
          gradientTransform="matrix(.8593 0 0 1.1151 -14.849 -92.256)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#1a1a1a" offset="0" />
          <stop stop-color="#595959" offset=".4" />
          <stop stop-color="#595959" offset=".6" />
          <stop stop-color="#1a1a1a" offset="1" />
        </linearGradient>
        <radialGradient
          id="bodyGradient"
          cx="62.59"
          cy="65.437"
          r="22.5"
          gradientTransform="matrix(1.9295 3.7154e-8 0 .49697 -98.268 -23.02)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#d2d2d2" offset="0" />
          <stop stop-color="#7a7a7a" offset="1" />
        </radialGradient>
        <g id="screw">
          <circle cx="0" cy="0" r="1" fill="#858585" stroke="#000" stroke-width=".05" />
          <path d="m0 1 0-2" fill="none" stroke="#000" stroke-width=".151" />
        </g>
      </defs>
      <!-- pins -->
      <g fill="#ccc">
        <rect x="0" y="11" width="5" height="0.75" />
        <rect x="${r+20}" y="11" width="5" height="0.75" />
        <rect x="0" y="16.25" width="5" height="0.75" />
      </g>
      <g transform="translate(5 5)">
        <!-- Body -->
        <rect
          id="sliderCase"
          x="0"
          y="5"
          width="${r+15}"
          height="9"
          rx=".2"
          ry=".2"
          fill="url(#bodyGradient)"
          fill-rule="evenodd"
        />
        <rect
          x="3.25"
          y="8"
          width="${r+8.5}"
          height="3"
          rx=".1"
          ry=".1"
          fill="#3f1e1e"
        />
        <!-- Screw Left -->
        <g transform="translate(1.625 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Screw Right -->
        <g transform="translate(${r+13.375} 9.5) rotate(45)">
          <use href="#screw" />
        </g>
        <!-- Tip -->
        <g
          id="tip"
          transform="translate(${i} 0)"
          @mousedown=${this.down}
          @touchstart=${this.down}
          @touchmove=${this.touchMove}
          @touchend=${this.up}
          @keydown=${this.down}
          @keyup=${this.up}
          @click="${this.focusInput}"
        >
          <rect x="19.75" y="8.6" width="5.5" height="1.8" />
          <rect
            x="16.5"
            y="0"
            width="12"
            height="19"
            fill="url(#tipGradient)"
            stroke-width="2.6518"
            rx=".1"
            ry=".1"
          />
          <rect x="22.2" y="0" width=".6" height="19" fill="#efefef" />
        </g>
      </g>
      <rect x="0" y="14" width="1" height="1" fill="none" id="firefox-workaround" />
    </svg>`}render(){return T`
      <input
        tabindex="0"
        type="range"
        min="${this.min}"
        max="${this.max}"
        value="${this.value}"
        step="${this.step}"
        aria-valuemin="${this.min}"
        aria-valuenow="${this.value}"
        aria-valuemax="${this.max}"
        @input="${this.onInputValueChange}"
        class="hide-input"
      />
      ${this.renderSVG()}
    `}connectedCallback(){super.connectedCallback(),window.addEventListener("mouseup",this.up),window.addEventListener("mousemove",this.mouseMove),window.addEventListener("mouseleave",this.up)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mouseup",this.up),window.removeEventListener("mousemove",this.mouseMove),window.removeEventListener("mouseleave",this.up)}focusInput(){this.shadowRoot?.querySelector(".hide-input")?.focus()}down(){this.isPressed||this.updateCaseDisplayProperties(),this.isPressed=!0}updateCaseDisplayProperties(){let e=this.shadowRoot?.querySelector("#sliderCase"),t=this.shadowRoot?.querySelector("#firefox-workaround");e&&t&&(this.pageToLocalTransformationMatrix=en(e,t,new DOMRect(0,14,1,1)));let a=getComputedStyle(window.document.body)?.zoom;a!==void 0?this.zoom=Number(a):this.zoom=1}onInputValueChange(e){let t=e.target;t.value&&this.updateValue(Number(t.value))}touchMove(e){if(this.isPressed&&e.targetTouches.length>0){let t=e.targetTouches[0];this.updateValueFromXCoordinate(new DOMPointReadOnly(t.pageX,t.pageY))}}updateValueFromXCoordinate(e){if(this.pageToLocalTransformationMatrix){let t=new DOMPointReadOnly(e.x/this.zoom,e.y/this.zoom);t=t.matrixTransform(this.pageToLocalTransformationMatrix);let a=t.x-7.5,r=this.travelLength/(this.max-this.min);this.updateValue(Math.round(a/r))}}updateValue(e){this.value=a1(this.min,this.max,e),this.dispatchEvent(new InputEvent("input",{detail:this.value}))}},qt([$({type:Number})],ot.prototype,"travelLength",void 0),qt([$({type:Number})],ot.prototype,"value",void 0),qt([$({type:Number})],ot.prototype,"min",void 0),qt([$({type:Number})],ot.prototype,"max",void 0),qt([$({type:Number})],ot.prototype,"step",void 0),ot=qt([q("wokwi-slide-potentiometer")],ot)}),sa,c1,Ts=_(()=>{E(),W(),X(),sa=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},c1=class extends G{constructor(){super(...arguments),this.value=0,this.pinInfo=[{name:"1",number:1,y:34,x:6.5,signals:[]},{name:"2",number:2,y:34,x:16,signals:[]},{name:"3",number:3,y:34,x:25.5,signals:[]}]}static get styles(){return me`
      .hide-input {
        position: absolute;
        clip: rect(0 0 0 0);
        width: 1px;
        height: 1px;
        margin: -1px;
      }
      svg #handle {
        transition: transform 0.2s linear;
      }
      input:checked + svg #handle {
        transform: translate(2px, 0);
      }
      input:focus + svg #handle {
        stroke-width: 0.4px;
        stroke: #8080ff;
      }
    `}onClick(){let e=this.shadowRoot?.querySelector(".hide-input");e&&(e.checked=!e.checked,this.onValueChange(e),e?.focus())}onValueChange(e){this.value=e.checked?1:0,this.dispatchEvent(new InputEvent("input",{detail:this.value}))}renderSVG(){return T`<svg
      width="8.5mm"
      height="9.23mm"
      version="1.1"
      viewBox="0 0 8.5 9.23"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      @click="${this.onClick}"
    >
      <defs>
        <radialGradient
          id="a"
          cx="9.33"
          cy="122"
          r="4.25"
          gradientTransform="matrix(1.75 -.511 .28 .959 -41.2 8.15)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#808080" offset="0" />
          <stop stop-color="#b5b5b5" offset="1" />
        </radialGradient>
      </defs>
      <g fill="#aaa" stroke-width=".0673">
        <rect x="4" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="1.54" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
        <rect x="6.5" y="5" width=".5" height="4.2" rx=".25" ry=".25" />
      </g>
      <path
        id="handle"
        d="m2.74 0.128 0.145-0.128 0.177 0.0725 0.174-0.0725 0.151 0.0725 0.154-0.0725 0.151 0.0725 0.128-0.0725 0.134 0.0725 0.123-0.0725 0.145 0.128 2e-5 2h-1.48z"
        stroke-width=".0623"
      />
      <rect x="0" y="2.06" width="8.5" height="3.48" fill="url(#a)" stroke-width=".0548" />
      <rect x=".0322" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="6.95" y="4.74" width="1.55" height=".805" stroke-width=".0637" />
      <rect x="2.55" y="4.74" width="3.47" height=".805" stroke-width=".0955" />
    </svg>`}render(){let{value:e}=this;return T`
      <input
        tabindex="0"
        type="checkbox"
        class="hide-input"
        .checked=${e}
        @input="${t=>this.onValueChange(t.target)}"
      />
      ${this.renderSVG()}
    `}},sa([$()],c1.prototype,"value",void 0),c1=sa([q("wokwi-slide-switch")],c1)}),ol,y0,Ls=_(()=>{E(),W(),X(),ie(),ol=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},y0=class extends G{constructor(){super(...arguments),this.ledPower=!1,this.ledSignal=!1,this.pinInfo=[{name:"AOUT",y:11,x:0,number:1,signals:[]},{name:"GND",y:20.5,x:0,number:2,signals:[Ne()]},{name:"VCC",y:30.5,x:0,number:3,signals:[ze()]},{name:"DOUT",y:40.5,x:0,number:4,signals:[]}]}render(){let{ledPower:e,ledSignal:t}=this;return T`
      <svg
        width="35.211mm"
        height="13.346mm"
        clip-rule="evenodd"
        fill-rule="evenodd"
        version="1.1"
        viewBox="0 0 133 50.4"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <pattern id="pin-pattern" height="3.6" width="14" patternUnits="userSpaceOnUse">
            <path
              d="m5.09 1.3c0-0.618-0.502-1.12-1.12-1.12h-3.97v2.6h3.97c0.618 0 1.12-0.502 1.12-1.12z"
              fill="#eaecec"
            />
            <path
              d="m5.09 1.3c0-0.297-0.118-0.582-0.328-0.792-0.211-0.21-0.496-0.328-0.793-0.328h-1.14v2.6h1.14c0.297 0 0.582-0.118 0.793-0.328 0.21-0.21 0.328-0.495 0.328-0.793z"
              fill="#adafb0"
            />
          </pattern>
          <g id="header-pin">
            <path d="m3.4 1.8v-6.55h-6.55v6.55z" fill="#433b38" />
            <path
              d="m0 0c0.382 0 0.748-0.152 1.02-0.422 0.27-0.27 0.421-0.637 0.421-1.02s-0.151-0.748-0.421-1.02c-0.271-0.27-0.637-0.422-1.02-0.422h-26.1c-0.233 0-0.423 0.19-0.423 0.424v2.04c0 0.233 0.19 0.423 0.423 0.423h26.1z"
              fill="#9f9f9f"
            />
          </g>
        </defs>

        <!-- Board -->
        <path
          d="m133 8.69v-8.69h-113v50.4h113v-8.69h-10.9c-0.444 0-0.804-0.36-0.804-0.804v-31.5c0-0.444 0.36-0.804 0.804-0.804zm-84.3 8.1c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#931917"
        />

        <!-- Chip  -->
        <rect transform="translate(87,26)" width="5" height="14.5" fill="url(#pin-pattern)" />
        <rect
          transform="translate(74,40) rotate(180)"
          width="5"
          height="14.5"
          fill="url(#pin-pattern)"
        />

        <rect x="73.5" y="25.2" width="13.9" height="15.6" fill="#3b3838" />
        <path
          d="m88.7 40.9v3.24h-6.63c0-1.02-0.721-1.85-1.61-1.85s-1.61 0.827-1.61 1.85h-6.62v-3.24"
          fill="none"
          stroke="#fff"
          stroke-width=".4px"
        />
        <path d="m72.2 25.2v-1.74h16.5v1.74" fill="none" stroke="#fff" stroke-width=".4px" />

        <!-- PCB pins -->
        <path d="m31 44.6v-38h-8.39v38z" fill="none" stroke="#fff" stroke-width=".4px" />
        <use xlink:href="#header-pin" x="26.6" y="12.4" />
        <use xlink:href="#header-pin" x="26.6" y="22.1" />
        <use xlink:href="#header-pin" x="26.6" y="31.9" />
        <use xlink:href="#header-pin" x="26.6" y="41.6" />

        <path
          d="m48.8 13.9c6.24 0 11.3 5.07 11.3 11.3 0 6.24-5.07 11.3-11.3 11.3s-11.3-5.07-11.3-11.3c0-6.24 5.07-11.3 11.3-11.3zm0 2.88c4.65 0 8.43 3.78 8.43 8.43 0 4.65-3.78 8.43-8.43 8.43s-8.43-3.78-8.43-8.43c0-4.65 3.78-8.43 8.43-8.43z"
          fill="#d6d6d2"
        />
        <rect x="65.3" y="2.76" width="28.2" height="14.2" fill="#4875ce" />
        <path
          d="m94.9 2.1c0-0.221-0.179-0.4-0.4-0.4h-30.1c-0.221 0-0.4 0.179-0.4 0.4v15.5c0 0.221 0.179 0.4 0.4 0.4h30.1c0.221 0 0.4-0.179 0.4-0.4zm-0.4 0h-30.1v15.5h30.1z"
          fill="#fff"
        />
        <circle cx="69.9" cy="6.54" r="2.31" fill="#f1d99f" />
        <path
          d="m69.3 4.34c0.196-0.066 0.405-0.096 0.622-0.096 0.216 0 0.426 0.03 0.622 0.096v4.42c-0.196 0.066-0.406 0.096-0.622 0.096-0.217 0-0.426-0.03-0.622-0.096z"
          fill="#a4987a"
        />

        <!-- LEDs -->
        <rect
          x="50.5"
          y="1.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="2.12" width="3.98" height="3.28" fill="#f1d99f" />

        <filter id="ledFilter" x="-0.8" y="-0.8" height="5.2" width="5.8">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        ${e&&H`<circle cx="56" cy="4" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <rect
          x="50.5"
          y="44.4"
          width="11.5"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="51.5" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="54.3" y="45.1" width="3.98" height="3.28" fill="#f1d99f" />

        ${t&&H`<circle cx="56" cy="47" r="7" fill="#80ff80" filter="url(#ledFilter)" />`}

        <!-- Resistors -->
        <rect
          x="32.3"
          y="1.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="2.12" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="2.52" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="1.92"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="2.64" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="3.05" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="43.9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="44.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="45" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="9"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="9.72" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="10.1" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="97.1"
          y="36.8"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="98.1" y="37.6" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="101" y="38" width="3.97" height="2.47" fill="#171514" />
        <rect
          x="32.3"
          y="44.4"
          width="11.4"
          height="4.72"
          fill="#171514"
          stroke="#fff"
          stroke-width=".4px"
        />
        <rect x="33.2" y="45.1" width="9.56" height="3.28" fill="#a19e9e" />
        <rect x="36" y="45.5" width="3.97" height="2.47" fill="#171514" />

        <text fill="#ffffff" font-family="sans-serif" font-size="3.72px">
          <tspan x="33.049" y="12.085">AO</tspan>
          <tspan x="33.049" y="41.951">DO</tspan>
          <tspan x="33.049" y="22.067">G</tspan>
          <tspan x="32.964001" y="32.418999" font-size="5.25px">+</tspan>
          <tspan x="52.675778" y="9.31008">PWR</tspan>
          <tspan x="52.675778" y="13.100851">LED</tspan>
          <tspan x="52.675778" y="40">DO</tspan>
          <tspan x="52.675778" y="43.4">LED</tspan>
        </text>

        <path
          d="m110 24.7c0-1.29-1.05-2.34-2.34-2.34h-1e-3c-1.29 0-2.34 1.05-2.34 2.34v0.989c0 1.3 1.05 2.34 2.34 2.34h1e-3c1.29 0 2.34-1.05 2.34-2.34v-0.989z"
          fill="#f8f3e9"
        />
        <circle cx="108" cy="25.2" r="1.14" fill="#3b3838" />
        <path
          d="m115 6.29c1.29 0 2.34-1.05 2.34-2.34v-1e-3c0-1.29-1.05-2.34-2.34-2.34h-0.99c-1.29 0-2.34 1.05-2.34 2.34v1e-3c0 1.29 1.05 2.34 2.34 2.34h0.99z"
          fill="#f8f3e9"
        />
        <path
          d="m116 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 47.7c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66 0-0.621-0.247-1.22-0.686-1.66-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66 0 0.622 0.247 1.22 0.687 1.66 0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m128 45.4c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.513-1.14-1.14 0.512-1.14 1.14-1.14 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m129 6.29c0.621 0 1.22-0.247 1.66-0.687 0.439-0.439 0.686-1.04 0.686-1.66v-1e-3c0-0.621-0.247-1.22-0.686-1.66-0.44-0.439-1.04-0.686-1.66-0.686h-3.03c-0.621 0-1.22 0.247-1.66 0.686-0.44 0.44-0.687 1.04-0.687 1.66v1e-3c0 0.621 0.247 1.22 0.687 1.66 0.439 0.44 1.04 0.687 1.66 0.687z"
          fill="#f8f3e9"
        />
        <path
          d="m128 3.95c0 0.631-0.513 1.14-1.14 1.14s-1.14-0.512-1.14-1.14c0-0.632 0.512-1.14 1.14-1.14s1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
        <path
          d="m117 41.4c0.621 0 1.22-0.247 1.66-0.686 0.439-0.44 0.686-1.04 0.686-1.66s-0.247-1.22-0.686-1.66c-0.44-0.44-1.04-0.687-1.66-0.687h-3.03c-0.621 0-1.22 0.247-1.66 0.687-0.44 0.439-0.687 1.04-0.687 1.66s0.247 1.22 0.687 1.66c0.439 0.439 1.04 0.686 1.66 0.686z"
          fill="#dddcdb"
        />
        <path
          d="m117 9.6c0.621 0 1.22 0.247 1.66 0.686 0.439 0.44 0.686 1.04 0.686 1.66 0 0.621-0.247 1.22-0.686 1.66-0.44 0.44-1.04 0.687-1.66 0.687h-3.03c-0.621 0-1.22-0.247-1.66-0.687-0.44-0.439-0.687-1.04-0.687-1.66 0-0.622 0.247-1.22 0.687-1.66 0.439-0.439 1.04-0.686 1.66-0.686z"
          fill="#f8f3e9"
        />
        <path
          d="m114 11.9c0-0.631-0.512-1.14-1.14-1.14-0.631 0-1.14 0.513-1.14 1.14s0.512 1.14 1.14 1.14c0.632 0 1.14-0.512 1.14-1.14z"
          fill="#3b3838"
        />
        <circle cx="122" cy="23.7" r="11.3" fill="#d6d6d2" />
        <circle cx="122" cy="23.7" r="10.2" fill="#3b3838" />
        <path
          d="m114 39.1c0 0.631-0.512 1.14-1.14 1.14-0.631 0-1.14-0.513-1.14-1.14s0.512-1.14 1.14-1.14c0.632 0 1.14 0.512 1.14 1.14z"
          fill="#3b3838"
        />
      </svg>
    `}},ol([$()],y0.prototype,"ledPower",void 0),ol([$()],y0.prototype,"ledSignal",void 0),y0=ol([q("wokwi-small-sound-sensor")],y0)}),ca,o1,Gs=_(()=>{E(),W(),X(),ie(),ca=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},o1=class extends G{static get styles(){return me`
      .container {
        position: relative;
      }

      .container > canvas {
        position: absolute;
        left: 11.5px;
        top: 27px;
      }

      .pixelated {
        image-rendering: crisp-edges; /* firefox */
        image-rendering: pixelated; /* chrome/webkit */
      }
    `}constructor(){super(),this.width=150,this.height=116,this.screenWidth=128,this.screenHeight=64,this.canvas=void 0,this.ctx=null,this.pinInfo=[{name:"DATA",x:36.5,y:12.5,signals:[ue("SDA")]},{name:"CLK",x:45.5,y:12.5,signals:[ue("SCL")]},{name:"DC",x:54.5,y:12.5,signals:[]},{name:"RST",x:64.5,y:12.5,signals:[]},{name:"CS",x:74.5,y:12.5,signals:[]},{name:"3V3",x:83.5,y:12.5,signals:[{type:"power",signal:"VCC",voltage:3.3}]},{name:"VIN",x:93.5,y:12.5,signals:[{type:"power",signal:"VCC"}]},{name:"GND",x:103.5,y:12,signals:[{type:"power",signal:"GND"}]}],this.imageData=new ImageData(this.screenWidth,this.screenHeight)}redraw(){this.ctx?.putImageData(this.imageData,0,0)}initContext(){this.canvas=this.shadowRoot?.querySelector("canvas"),this.ctx=this.canvas?.getContext("2d")}firstUpdated(){this.initContext(),this.ctx?.putImageData(this.imageData,0,0)}updated(){this.imageData&&this.redraw()}renderSVG(){let{width:e,height:t,screenWidth:a,screenHeight:r}=this;return T`<svg width="${e}" height="${t}" xmlns="http://www.w3.org/2000/svg">
      <rect stroke="#BE9B72" fill="#025CAF" x=".5" y=".5" width="148" height="114" rx="13" />

      <g transform="translate(6 6)" fill="#59340A" stroke="#BE9B72" stroke-width="0.6px">
        <circle cx="130" cy="6" r="5.5" />
        <circle cx="6" cy="6" r="5.5" />
        <circle cx="130" cy="96" r="5.5" />
        <circle cx="6" cy="96" r="5.5" />
      </g>

      <!-- 128 x 64 screen -->
      <rect x="11.4" y="26" fill="#1A1A1A" width="${a}" height="${r}" />

      <!-- All texts -->
      <text
        fill="#FFF"
        text-anchor="middle"
        font-size="5"
        font-weight="300"
        font-family="monospace"
      >
        <tspan x="37" y="8">Data</tspan>
        <tspan x="56" y="8">SA0</tspan>
        <tspan x="78" y="8">CS</tspan>
        <tspan x="97" y="8">Vin</tspan>
        <tspan x="41" y="23">C1k</tspan>
        <tspan x="53" y="23">DC</tspan>
        <tspan x="64" y="23">Rst</tspan>
        <tspan x="80" y="23">3v3</tspan>
        <tspan x="99" y="23">Gnd</tspan>
      </text>

      <!-- Star -->
      <path
        fill="#FFF"
        d="M115.5 10.06l-1.59 2.974-3.453.464 2.495 2.245-.6 3.229 3.148-1.528 3.148 1.528-.6-3.23 2.495-2.244-3.453-.464-1.59-2.974z"
        stroke="#FFF"
      />

      <!-- PINS -->
      <g transform="translate(33 9)" fill="#9D9D9A" stroke-width="0.4">
        <circle stroke="#262626" cx="70.5" cy="3.5" r="3.5" />
        <circle stroke="#007ADB" cx="60.5" cy="3.5" r="3.5" />
        <circle stroke="#9D5B96" cx="50.5" cy="3.5" r="3.5" />
        <circle stroke="#009E9B" cx="41.5" cy="3.5" r="3.5" />
        <circle stroke="#E8D977" cx="31.5" cy="3.5" r="3.5" />
        <circle stroke="#C08540" cx="21.5" cy="3.5" r="3.5" />
        <circle stroke="#B4AEAB" cx="12.5" cy="3.5" r="3.5" />
        <circle stroke="#E7DBDB" cx="3.5" cy="3.5" r="3.5" />
      </g>
    </svg>`}render(){let{screenWidth:e,screenHeight:t}=this;return T` <div class="container">
      ${this.renderSVG()}
      <canvas width="${e}" height="${t}" class="pixelated"></canvas>
    </div>`}},ca([$()],o1.prototype,"imageData",void 0),o1=ca([q("wokwi-ssd1306")],o1)}),Ut,hl,ht,Vs=_(()=>{E(),W(),X(),xt(),Ut=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},hl=23,ht=class extends G{constructor(){super(...arguments),this.angle=0,this.arrow="",this.value="",this.units="",this.size=hl,this.nemaSpecMap={8:{id:8,frameSize:20.4,holeRadius:.5,shaftRadius:3.5,cornerRadius:2.5,cornerOffset:2.5,bodyRadius:7.7,textSize:10,valueYPosition:16.5,unitsYPosition:19.7},11:{id:11,frameSize:28.2,holeRadius:1.25,shaftRadius:5,cornerRadius:2.5,cornerOffset:2.5,bodyRadius:11,textSize:12,valueYPosition:21.5,unitsYPosition:24},14:{id:14,frameSize:35.2,holeRadius:1.5,shaftRadius:5,cornerRadius:4.5,cornerOffset:4.5,bodyRadius:11,textSize:14,valueYPosition:26,unitsYPosition:32},17:{id:17,frameSize:42.3,holeRadius:1.5,shaftRadius:5,cornerRadius:5,cornerOffset:5.5,bodyRadius:14,textSize:16,valueYPosition:30.5,unitsYPosition:33.7},23:{id:23,frameSize:57.3,holeRadius:2.5,shaftRadius:6.35,cornerRadius:5,cornerOffset:5.5,bodyRadius:19.5,textSize:24,valueYPosition:41,unitsYPosition:46},34:{id:34,frameSize:86,holeRadius:3.25,shaftRadius:14,cornerRadius:3.25,cornerOffset:8.4,bodyRadius:36.5,textSize:32,valueYPosition:68,unitsYPosition:75}}}get pinInfo(){let e=this.nemaSpecMap[this.size]??this.nemaSpecMap[hl],t=(e.frameSize/2-3.75)*3.78+1,a=(e.frameSize+5)*3.78;return[{name:"A-",y:a,x:t,number:1,signals:[]},{name:"A+",y:a,x:t+2.54*3.78,number:2,signals:[]},{name:"B+",y:a,x:t+5.08*3.78,number:3,signals:[]},{name:"B-",y:a,x:t+7.62*3.78,number:4,signals:[]}]}update(e){e.has("size")&&this.dispatchEvent(new CustomEvent("pininfo-change")),super.update(e)}render(){let e=this.nemaSpecMap[this.size]??this.nemaSpecMap[hl],t=e.cornerRadius,a=e.holeRadius,r=e.shaftRadius,i=e.frameSize,n=e.cornerOffset,s=e.bodyRadius,c=r/2,h=i/2,d=a*.9,o=a*1.1,m=Math.sqrt(.75*Math.pow(r,2));return T`<svg
      width="${i+1}mm"
      height="${i+5}mm"
      version="1.1"
      viewBox="0 0 ${(1+i)*3.78} ${(5+i)*3.78}"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
    >
      <defs>
        <linearGradient
          id="frame-gradient"
          x1="-${i*.2}"
          x2="${i*2}"
          y1="${i}"
          y2="${i}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#666" offset="0" />
          <stop stop-color="#fff" offset="1" />
        </linearGradient>
        <linearGradient
          id="shaft-gradient"
          x1="0"
          x2="0"
          y1="-5"
          y2="5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#9d9d9d" stop-opacity="0" offset="1" />
        </linearGradient>
        <linearGradient
          id="body-gradient"
          x1="${i*.1}"
          x2="${i*.7}"
          y1="${i}"
          y2="${i}"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#9d9d9d" offset="0" />
          <stop stop-color="#fdfafa" offset=".29501" />
          <stop offset="1" stop-color="#2a2a2a" />
        </linearGradient>
      </defs>
      <!-- Body -->
      <g transform="translate(1,1)">
        <g transform="scale(${3.78})">
          <!-- Pins -->
          <path
            id="pin"
            transform="translate(${h-3.75} ${i})"
            fill="#9f9f9f"
            d="m 0 0 c .5 0 .5 0 .5 .5 v 4.55 c -.5 .5 -.5 .5 -1 0 v -4.5 c 0 -.5 0 -.5 .5 -.5"
          />
          <use xlink:href="#pin" x="2.54" />
          <use xlink:href="#pin" x="5.08" />
          <use xlink:href="#pin" x="7.62" />

          <g stroke-linecap="round" stroke-linejoin="round">
            <rect
              width="${i}"
              height="${i}"
              rx="${t}"
              ry="${t}"
              fill="url(#frame-gradient)"
              stroke="#000"
              stroke-width=".3245"
            />
            <circle cx="${n}" cy="${n}" r="${o}" fill="#666" />
            <circle
              cx="${n}"
              cy="${n}"
              r="${d}"
              fill="#e6e6e6"
            />
            <circle
              cx="${i-n}"
              cy="${n}"
              r="${o}"
              fill="#666"
            />
            <circle
              cx="${i-n}"
              cy="${n}"
              r="${d}"
              fill="#e6e6e6"
            />
            <circle
              cx="${n}"
              cy="${i-n}"
              r="${o}"
              fill="#666"
            />
            <circle
              cx="${n}"
              cy="${i-n}"
              r="${d}"
              fill="#e6e6e6"
            />
            <circle
              cx="${i-n}"
              cy="${i-n}"
              r="${o}"
              fill="#666"
            />
            <circle
              cx="${i-n}"
              cy="${i-n}"
              r="${d}"
              fill="#e6e6e6"
            />
          </g>

          <!-- motor body -->
          <circle
            cx="${h}"
            cy="${h}"
            r="${s}"
            fill="#868686"
            fill-opacity=".89602"
            opacity=".73"
            stroke="url(#body-gradient)"
            stroke-width="1.41429"
          />
          <!-- Rotator -->
          <g>
            <path
              id="arrow-path"
              transform="
                rotate(${this.angle}, ${h},${h}) 
                translate(${h} ${h})"
              fill="${this.arrow||"transparent"}"
              d="m 0 0 l -${r} 0 l ${r} 
                -${h-3} l ${r} ${h-3} z"
            />
            <path
              id="shaft-path"
              transform="
                translate(${h}, ${h}) 
                rotate(${this.angle}) 
                translate(0, 0)"
              d="m -${c} -${m} a ${r} ${r} 0 1 0 ${r} 0 z"
              fill="#4d4d4d"
              stroke="url(#shaft-gradient)"
              stroke-width=".57968"
            />
          </g>

          <!-- Text -->
          <text font-family="arial" font-size="14.667px" text-align="center" text-anchor="middle">
            <tspan
              x="${h}"
              y="${e.valueYPosition}"
              font-size="${e.textSize/3.78}px"
            >
              ${this.value}
            </tspan>
            <tspan
              x="${h}"
              y="${e.unitsYPosition}"
              font-size="${.7*e.textSize/3.78}px"
            >
              ${this.units}
            </tspan>
          </text>
        </g>
      </g>
    </svg>`}},Ut([$({type:Number})],ht.prototype,"angle",void 0),Ut([$()],ht.prototype,"arrow",void 0),Ut([$()],ht.prototype,"value",void 0),Ut([$()],ht.prototype,"units",void 0),Ut([$()],ht.prototype,"size",void 0),ht=Ut([q("wokwi-stepper-motor")],ht)}),rn,dl,Hs=_(()=>{E(),W(),X(),ie(),rn=function(e,t,a,r){var i=arguments.length,n=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,a):r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(e,t,a,r);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(n=(i<3?s(n):i>3?s(t,a,n):s(t,a))||n);return i>3&&n&&Object.defineProperty(t,a,n),n},dl=class extends G{constructor(){super(...arguments),this.pinInfo=[{name:"GND",y:18,x:88,number:1,signals:[Ne()]},{name:"VCC",y:27.8,x:88,number:2,signals:[ze()]},{name:"OUT",y:37.5,x:88,number:3,signals:[]}]}render(){return T`
      <svg
        width="23.4mm"
        height="14.7mm"
        version="1.1"
        viewBox="0 0 88.4 55.6"
        font-family="sans-serif"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="m71.2 0h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          fill="#19365e"
        />
        <clipPath id="g">
          <path
            d="m78.1 4.2h-71.2v55.6h71.2zm-54.1 43.8c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96zm13.8-3.78c2.03 0 3.68 1.7 3.68 3.78s-1.65 3.78-3.68 3.78-3.68-1.7-3.68-3.78 1.65-3.78 3.68-3.78zm0-31.5c2.03 0 3.68 1.7 3.68 3.78 0 2.09-1.65 3.78-3.68 3.78s-3.68-1.7-3.68-3.78c0-2.09 1.65-3.78 3.68-3.78zm-13.8-6.6c2.66 0 4.82 2.22 4.82 4.96s-2.16 4.96-4.82 4.96-4.82-2.22-4.82-4.96 2.16-4.96 4.82-4.96z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#g)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#1b2f4c"
          />
        </g>
        <text
          transform="rotate(-90 31 151)"
          x="132.20"
          y="184.995"
          fill="#fffefe"
          font-size="10.3px"
        >
          s
        </text>
        <g fill="#bbb9b9">
          <ellipse cx="18.5" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="18.5" rx="5.21" ry="3.44" />
          <ellipse cx="18.5" cy="37.2" rx="5.21" ry="3.44" />
          <ellipse cx="42.3" cy="37.2" rx="5.21" ry="3.44" />
        </g>
        <path d="m57.5 13.5v28.6h8.39v-28.6z" fill="none" stroke="#fff" stroke-width=".9px" />
        <g fill="#29261c">
          <path d="m58.4 34.2v6.55h6.55v-6.55z" />
          <path d="m58.4 24.5v6.55h6.55v-6.55z" />
          <path d="m58.4 14.8v6.56h6.55v-6.56z" />
        </g>
        <g fill="#9f9f9f">
          <path
            d="m61.9 36.1c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 26.3c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.637-0.422 1.02 0.152 0.748 0.422 1.02c0.27 0.27 0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.19 0.423-0.424v-2.04c0-0.233-0.189-0.423-0.423-0.423h-26.1z"
          />
          <path
            d="m61.9 16.6c-0.382 0-0.748 0.152-1.02 0.422s-0.422 0.636-0.422 1.02v1e-3c0 0.382 0.152 0.748 0.422 1.02s0.636 0.422 1.02 0.422h26.1c0.234 0 0.423-0.189 0.423-0.423v-2.04c0-0.234-0.189-0.423-0.423-0.423h-26.1z"
          />
        </g>
        <g fill="#0e0f0d" stroke="#bbb9b9" stroke-linejoin="miter" stroke-width="1.83px" r="2.59">
          <circle cx="42.2" cy="18.4" />
          <circle cx="18.4" cy="18.4" />
          <circle cx="18.4" cy="37.1" />
          <circle cx="42.2" cy="37.1" />
        </g>
        <ellipse
          cx="17.1"
          cy="48.7"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m30.8 39.6c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          fill="#bbb9b9"
        />
        <clipPath id="f">
          <path
            d="m37.7 43.8c-2.26 0-4.1 1.88-4.1 4.21 0 2.33 1.84 4.21 4.1 4.21s4.1-1.88 4.1-4.21c0-2.33-1.84-4.21-4.1-4.21zm0 0.855c1.8 0 3.25 1.51 3.25 3.36s-1.45 3.36-3.25 3.36-3.25-1.51-3.25-3.36 1.45-3.36 3.25-3.36z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#f)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#8e8e8e"
          />
        </g>
        <ellipse
          cx="30.8"
          cy="12.3"
          rx="3.68"
          ry="3.78"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width=".86px"
        />
        <ellipse
          cx="17.1"
          cy="6.86"
          rx="4.82"
          ry="4.96"
          fill="none"
          stroke="#bbb9b9"
          stroke-linejoin="miter"
          stroke-width="1.12px"
        />
        <path
          d="m24.6 33.6-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          fill="#d2d2d2"
        />
        <clipPath id="e">
          <path
            d="m31.5 37.8-1.62-1.89s-3.45 2.95-5.16 4.41c-0.251 0.215-0.407 0.521-0.432 0.85-0.026 0.329 0.08 0.655 0.295 0.906v1e-3c0.215 0.25 0.521 0.406 0.85 0.431 0.329 0.026 0.655-0.08 0.906-0.295 1.72-1.47 5.16-4.42 5.16-4.42z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#e)">
          <path
            d="m31 36.9c-0.189 0.025-0.301 0.185-0.449 0.294-0.418 0.309-0.808 0.635-1.19 0.985-1 0.927-2.03 1.82-3.05 2.73-0.259 0.231-0.576 0.388-0.836 0.617-0.587 0.517-1.13 1.14-1.91 1.35-0.089 0.025-0.25 0.124-0.334 0.124-0.057 0 0.112-6e-3 0.168 0 0.093 9e-3 0.179 0.032 0.275 0.037 0.342 0.017 0.701 0.016 1.04-5e-3 0.994-0.062 2.05-0.419 3.01-0.675 1.54-0.411 2.9-1.01 4.09-2.12 0.52-0.486 0.938-1.08 1.38-1.64 0.582-0.723 1.1-1.47 1.41-2.35 0.018-0.052-0.326-0.106-0.365-0.114-0.472-0.095-0.911-0.123-1.4-0.123-0.655 0-1.44 0.626-2 0.894-0.412 0.196-1.25 0.443-1.56 0.866"
            fill="#ececec"
          />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 33.8v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <path d="m56.5 36.5v5.5h3.85v-5.5z" fill="#29261c" />
        </g>
        <g transform="translate(-6.88 -4.2)">
          <path d="m56.6 19.7v10.9h3.6v-10.9z" fill="#bbb9b9" />
          <clipPath id="d">
            <path d="m56.6 19.7v10.9h3.6v-10.9z" />
          </clipPath>
          <g clip-path="url(#d)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
              fill="#9c9b9b"
            />
          </g>
          <path d="m56.5 22.4v5.5h3.85v-5.5z" fill="#29261c" />
          <clipPath id="c">
            <path d="m56.5 22.4v5.5h3.85v-5.5z" />
          </clipPath>
          <g clip-path="url(#c)">
            <path
              d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            />
          </g>
        </g>
        <path
          d="m54.7 28.6v12.9h-6.3v-12.9z"
          fill="none"
          stroke="#fff"
          stroke-linejoin="miter"
          stroke-width=".49px"
        />
        <path d="m48.2 14.3v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" fill="#fff" />
        <clipPath id="b">
          <path d="m55 18.5v13.4h6.79v-13.4zm0.489 5.11v-4.62h5.81v4.62 7.76h-5.81z" />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#b)">
          <path
            d="m49.8 12.7c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.255 0.299 0.705 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.255 0.334-0.705 0.079-1-1.83-2.14-8.55-9.99-10.4-12.1z"
            fill="#d4d4d4"
          />
        </g>
        <path
          d="m61.6 10.4v-4.68"
          fill="none"
          stroke="#fffefe"
          stroke-linejoin="miter"
          stroke-width=".85px"
        />
        <g fill="#a19e9e">
          <circle cx="4.64" cy="41.4" r="2.88" />
          <circle cx="4.64" cy="14.2" r="2.88" />
          <circle cx="51.4" cy="8.74" r="2.88" />
          <circle cx="51.4" cy="45.6" r="2.88" />
        </g>
        <g fill="#29261c">
          <circle cx="51.4" cy="45.6" r="1.47" />
          <circle cx="4.64" cy="41.4" r="1.47" />
          <circle cx="4.64" cy="14.2" r="1.47" />
          <circle cx="51.4" cy="8.74" r="1.47" />
        </g>
        <path
          d="m45.4 12.3 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          fill="#d2d2d2"
        />
        <clipPath id="a">
          <path
            d="m52.2 16.5 1.65 1.86s3.4-3 5.09-4.5c0.247-0.219 0.397-0.527 0.417-0.857 0.02-0.329-0.091-0.653-0.31-0.901h-1e-3c-0.218-0.247-0.527-0.398-0.856-0.418-0.33-0.02-0.654 0.092-0.901 0.311-1.69 1.5-5.09 4.5-5.09 4.5z"
          />
        </clipPath>
        <g transform="translate(-6.88 -4.2)" clip-path="url(#a)">
          <path
            d="m52.8 17.4c0.188-0.028 0.297-0.19 0.444-0.302 0.413-0.316 0.797-0.648 1.17-1 0.986-0.943 2-1.86 3-2.78 0.255-0.235 0.569-0.398 0.825-0.63 0.579-0.527 1.11-1.16 1.89-1.38 0.088-0.026 0.248-0.127 0.332-0.129 0.057-1e-3 -0.112 8e-3 -0.168 3e-3 -0.093-7e-3 -0.18-0.03-0.276-0.033-0.342-0.011-0.701-4e-3 -1.04 0.023-0.993 0.079-2.04 0.453-2.99 0.725-1.53 0.437-2.89 1.06-4.05 2.19-0.512 0.494-0.92 1.1-1.36 1.66-0.569 0.733-1.08 1.49-1.37 2.37-0.017 0.053 0.328 0.101 0.367 0.108 0.474 0.088 0.913 0.107 1.4 0.099 0.654-0.011 1.42-0.649 1.98-0.927"
            fill="#ececec"
          />
        </g>
        <path
          d="m42.2 6.32c-0.256-0.299-0.705-0.334-1-0.078-3.3 2.82-20.7 17.7-24 20.5-0.299 0.255-0.334 0.705-0.078 1 1.83 2.14 8.55 9.99 10.4 12.1 0.256 0.299 0.706 0.334 1 0.078 3.3-2.82 20.7-17.7 24-20.5 0.299-0.256 0.334-0.705 0.078-1-1.83-2.14-8.55-9.99-10.4-12.1z"
          fill="#4a91ce"
        />
      </svg>
    `}},dl=rn([q("wokwi-tilt-switch")],dl)}),nn={};Ya(nn,{AnalogJoystickElement:()=>vt,ArduinoMegaElement:()=>Ze,ArduinoNanoElement:()=>Je,ArduinoUnoElement:()=>Qe,BiaxialStepperElement:()=>Te,BigSoundSensorElement:()=>i0,BuzzerElement:()=>G0,Dht22Element:()=>L1,DipSwitch8Element:()=>V0,Ds1307Element:()=>G1,ESP32DevkitV1Element:()=>s0,FlameSensorElement:()=>c0,FranzininhoElement:()=>kt,GasSensorElement:()=>h0,HCSR04Element:()=>U1,HX711Element:()=>H0,HeartBeatSensorElement:()=>W1,ILI9341Element:()=>d0,IRReceiverElement:()=>K1,IRRemoteElement:()=>Y1,KS2EMDC5Element:()=>Z1,KY040Element:()=>Ft,LCD1602Element:()=>Me,LCD2004Element:()=>Q1,LEDElement:()=>tt,LEDRingElement:()=>Ct,LedBarGraphElement:()=>Bt,MPU6050Element:()=>Q0,MembraneKeypadElement:()=>Tt,MicrosdCardElement:()=>tl,NTCTemperatureSensorElement:()=>ll,NanoRP2040ConnectElement:()=>ct,NeoPixelElement:()=>Gt,NeopixelMatrixElement:()=>lt,PIRMotionSensorElement:()=>rl,PhotoresistorSensorElement:()=>u0,PotentiometerElement:()=>at,Pushbutton6mmElement:()=>St,PushbuttonElement:()=>Dt,RGBLedElement:()=>Vt,ResistorElement:()=>n1,RotaryDialerElement:()=>cl,SSD1306Element:()=>o1,ServoElement:()=>Ht,SevenSegmentElement:()=>Be,SlidePotentiometerElement:()=>ot,SlideSwitchElement:()=>c1,SmallSoundSensorElement:()=>y0,StepperMotorElement:()=>ht,TiltSwitchElement:()=>dl,fontA00:()=>Kl,fontA02:()=>Br});var qs=_(()=>{E(),Di(),Li(),Hi(),qi(),Ui(),Wi(),Xi(),Ki(),Yi(),Zi(),Ji(),Qi(),es(),ts(),ls(),as(),rs(),ns(),is(),ss(),cs(),os(),hs(),ds(),Ir(),Fr(),ms(),ps(),us(),fs(),gs(),xs(),vs(),ws(),Es(),bs(),ks(),$s(),Cs(),Ns(),Ms(),As(),Ps(),Os(),Rs(),Fs(),Is(),Bs(),Ts(),Ls(),Gs(),Vs(),Hs()});E();var Us=J($i()),x0=J(ee());E();var sn=J(ee());E();var Ws=J(Ci()),L=Ws.default,Fe=new Map(L.articles.map(e=>[e.id,e])),h1=new Map(L.columns.map(e=>[e.id,e])),oa=new Map(L.terms.map(e=>[e.id,e])),ha=e=>L.articles.filter(t=>t.column===e),da={tutorial:"教程",example:"范例工程",note:"知识点",case:"项目拆解"},dt=e=>(e.kind==="example"?"/x/":"/a/")+e.id;E();var cn=J(ee()),on=(0,cn.createContext)(null);function Le(){let e=(0,cn.useContext)(on);if(!e)throw new Error("缺少 NavContext");return e}function F(e){let{Link:t}=Le();return l.createElement(t,{...e})}E();var ma=J(ee()),pa=new EventTarget;function hn(e,t){try{let a=localStorage.getItem("vckb:"+e);return a?JSON.parse(a):t}catch{return t}}function pe(e,t){let[a,r]=(0,ma.useState)(t);(0,ma.useEffect)(()=>{let n=()=>r(hn(e,t));return n(),pa.addEventListener(e,n),()=>pa.removeEventListener(e,n)},[e]);let i=(0,ma.useCallback)(n=>{let s=typeof n=="function"?n(hn(e,t)):n;r(s);try{localStorage.setItem("vckb:"+e,JSON.stringify(s))}catch{}pa.dispatchEvent(new Event(e))},[e]);return[a,i]}var v0=()=>pe("done",{});E();var Mt=J(ee());E();var dn=J(ee());async function ua(e,t){let a;try{a=await fetch(e,t)}catch{throw new Error("连不上服务器，请检查后端是否已经启动")}if(a.ok)return a.json();let r=await a.json().catch(()=>null);throw new Error(typeof r?.detail=="string"?r.detail:a.status===422?"有内容不符合要求，请检查长度和必填项":`服务器返回了 ${a.status}`)}var mn=e=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),Xs={full:!0,submit:async e=>{await ua("/api/entries",mn(e))},published:()=>ua("/api/entries"),three:()=>Promise.resolve().then(()=>(Ni(),Za)),need:()=>Promise.resolve(),pic:e=>`/pics/${e}`,shot:e=>`/shots/${e}.webp`,labCode:async()=>(await Promise.resolve().then(()=>J(zi()))).default,exam:async()=>(await Promise.resolve().then(()=>J(Si()))).default,compose:e=>ua("/api/compose",mn({task:e}))},pn=(0,dn.createContext)(Xs),ve=()=>(0,dn.useContext)(pn);E();var un=J(ee());async function fn(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}function ye({text:e,children:t="复制",className:a="btn"}){let[r,i]=(0,un.useState)(""),n=(0,un.useRef)(void 0);return l.createElement("button",{type:"button",className:a,onClick:async()=>{i(await fn(typeof e=="function"?e():e)?"ok":"no"),clearTimeout(n.current),n.current=setTimeout(()=>i(""),1800)}},l.createElement("span",{"aria-live":"polite"},r==="ok"?"已复制":r==="no"?"没能复制，请手动选中":t))}function rt({title:e,lead:t}){return l.createElement("header",{className:"card phead"},l.createElement("h1",null,e),l.createElement("p",null,t))}E();var Hc=[{id:"cents",lv:"入门",t:"金额相加不出错",d:"输入一组以元为单位的字符串，返回总和，保留两位小数的字符串。不能用浮点数直接相加。",fn:"total",start:`function total(list) {
  // 例如 total(["0.1", "0.2"]) 应该得到 "0.30"
}`,tests:[[[["0.1","0.2"]],"0.30"],[[["1204.50","33.8","99"]],"1337.30"],[[[]],"0.00"],[[["0.07","0.01"]],"0.08"]],hint:"先全部换算成整数分。Math.round 能修掉乘 100 时的误差。",sol:`function total(list) {
  const cents = list.reduce((s, x) => s + Math.round(Number(x) * 100), 0);
  return (cents / 100).toFixed(2);
}`,why:"0.1 + 0.2 在电脑里不等于 0.3。所有和钱有关的程序都用整数分。"},{id:"dedupe",lv:"入门",t:"去重并保持顺序",d:"输入对象数组，按 id 去重，保留第一次出现的那个，顺序不变。",fn:"unique",start:`function unique(rows) {

}`,tests:[[[[{id:1,n:"a"},{id:2,n:"b"},{id:1,n:"c"}]],[{id:1,n:"a"},{id:2,n:"b"}]],[[[]],[]],[[[{id:"1"},{id:1}]],[{id:"1"},{id:1}]]],hint:"用一个 Set 记住见过的 id。",sol:`function unique(rows) {
  const seen = new Set();
  return rows.filter((r) => !seen.has(r.id) && seen.add(r.id));
}`,why:"两层循环是平方级，一万条就要一亿次；用 Set 只走一遍。"},{id:"group",lv:"入门",t:"按类别汇总",d:"输入 {type, amount} 数组，返回每类的合计，按合计从大到小排成 [类别, 合计]；合计相同按类别名称排序。",fn:"summary",start:`function summary(rows) {

}`,tests:[[[[{type:"吃",amount:30},{type:"行",amount:50},{type:"吃",amount:40}]],[["吃",70],["行",50]]],[[[{type:"b",amount:1},{type:"a",amount:1}]],[["a",1],["b",1]]],[[[]],[]]],hint:"先用 Map 累加，再排序。排序函数要处理相等的情况。",sol:`function summary(rows) {
  const m = new Map();
  for (const r of rows) m.set(r.type, (m.get(r.type) ?? 0) + r.amount);
  return [...m].sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
}`,why:"排序不处理相等，结果就会时对时错，测试也会偶尔失败。"},{id:"brackets",lv:"进阶",t:"括号是否配对",d:"判断字符串里的 ()[]{} 是否正确配对，其他字符忽略。",fn:"balanced",start:`function balanced(s) {

}`,tests:[[["a(b[c]{d})"],!0],[["(]"],!1],[["(()"],!1],[[""],!0],[["}{"],!1]],hint:"遇到左括号入栈，遇到右括号看栈顶是不是对应的那个。",sol:`function balanced(s) {
  const pair = { ')': '(', ']': '[', '}': '{' }, stack = [];
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (pair[c] && stack.pop() !== pair[c]) return false;
  }
  return stack.length === 0;
}`,why:"最后一行最容易漏：左括号多了，循环里发现不了。"},{id:"page",lv:"进阶",t:"算出要显示哪些页码",d:'当前第 cur 页，共 all 页。始终显示首页、末页、当前页和它左右各一页，中间断开处放 "…"。',fn:"pages",start:`function pages(cur, all) {
  // pages(5, 10) → [1, "…", 4, 5, 6, "…", 10]
}`,tests:[[[5,10],[1,"…",4,5,6,"…",10]],[[1,1],[1]],[[2,5],[1,2,3,"…",5]],[[3,5],[1,2,3,4,5]],[[10,10],[1,"…",9,10]]],hint:"先收集要显示的页码并排序，再看相邻两个是不是差 1。",sol:`function pages(cur, all) {
  const set = [...new Set([1, cur - 1, cur, cur + 1, all])].filter((p) => p >= 1 && p <= all).sort((a, b) => a - b), out = [];
  set.forEach((p, i) => { if (i && p - set[i - 1] > 1) out.push('…'); out.push(p); });
  return out;
}`,why:"边界全在首尾两端。先收集再处理，比写一堆 if 不容易错。"},{id:"retry",lv:"进阶",t:"重试的等待时间",d:"第 n 次失败后（从 1 开始）等 first × 2^(n−1) 毫秒，不超过 most。返回前 times 次的等待时间。",fn:"waits",start:`function waits(first, most, times) {

}`,tests:[[[100,1e3,5],[100,200,400,800,1e3]],[[500,500,3],[500,500,500]],[[1,1e6,0],[]]],hint:"Math.min 封顶。",sol:`function waits(first, most, times) {
  return Array.from({ length: times }, (_, i) => Math.min(first * 2 ** i, most));
}`,why:"不封顶，第 20 次要等一百多小时；不加倍，刚恢复的服务会再次被压垮。真实系统还要加一点随机。"},{id:"lru",lv:"深入",t:"最近最少使用缓存",d:'写一个函数，输入容量和操作列表 ["put",键,值] 或 ["get",键]，返回每次 get 的结果，没有则为 null。满了淘汰最久没用的，读取也算使用。',fn:"lru",start:`function lru(size, ops) {

}`,tests:[[[2,[["put","a",1],["put","b",2],["get","a"],["put","c",3],["get","b"],["get","a"],["get","c"]]],[1,null,1,3]],[[1,[["put","a",1],["put","a",2],["get","a"]]],[2]],[[2,[["get","x"]]],[null]]],hint:"JavaScript 的 Map 会记住插入顺序。先删再插，就排到了最后。",sol:`function lru(size, ops) {
  const m = new Map(), out = [];
  for (const [op, k, v] of ops) {
    if (op === 'get') {
      if (!m.has(k)) { out.push(null); continue; }
      const x = m.get(k); m.delete(k); m.set(k, x); out.push(x);
    } else {
      m.delete(k); m.set(k, v);
      if (m.size > size) m.delete(m.keys().next().value);
    }
  }
  return out;
}`,why:"更新已有的键也要移到最后，这是最常漏掉的一种情况。"},{id:"topo",lv:"深入",t:"排出任务顺序",d:"输入任务数 n 和依赖 [先, 后] 列表，返回一个可行顺序；有多个可选时选编号小的。有循环返回 []。",fn:"plan",start:`function plan(n, deps) {
  // 任务编号 0 到 n-1
}`,tests:[[[3,[[0,1],[1,2]]],[0,1,2]],[[3,[[2,0]]],[1,2,0]],[[2,[[0,1],[1,0]]],[]],[[1,[]],[0]]],hint:"每次取入度为 0 的最小编号，取走后把它指向的任务入度减 1。",sol:`function plan(n, deps) {
  const indeg = Array(n).fill(0), next = Array.from({ length: n }, () => []), out = [];
  for (const [a, b] of deps) { next[a].push(b); indeg[b]++; }
  const ready = indeg.map((d, i) => (d ? -1 : i)).filter((i) => i >= 0);
  while (ready.length) {
    ready.sort((a, b) => a - b);
    const x = ready.shift(); out.push(x);
    for (const y of next[x]) if (--indeg[y] === 0) ready.push(y);
  }
  return out.length === n ? out : [];
}`,why:"排不满 n 个就说明有环。软件构建、课程先修、本站的排期工具都用它。"},{id:"fix-page",bug:!0,lv:"入门",t:"修缺陷：最后一页总是少数据",d:"返回第 page 页（从 1 开始）的内容和总页数。用户反馈：25 条数据、每页 10 条时，看不到第 3 页。",fn:"paginate",start:`function paginate(rows, page, size) {
  const pages = Math.floor(rows.length / size);
  const start = page * size;
  return { pages, rows: rows.slice(start, start + size) };
}`,tests:[[[[1,2,3,4,5],1,2],{pages:3,rows:[1,2]}],[[[1,2,3,4,5],3,2],{pages:3,rows:[5]}],[[[],1,10],{pages:0,rows:[]}],[[[1,2],1,2],{pages:1,rows:[1,2]}]],hint:"两处：页数该向上还是向下取整？第 1 页应该从下标几开始？",sol:`function paginate(rows, page, size) {
  const pages = Math.ceil(rows.length / size);
  const start = (page - 1) * size;
  return { pages, rows: rows.slice(start, start + size) };
}`,why:"从 0 开始还是从 1 开始，是最常见的缺陷来源。接口文档里要写明。"},{id:"fix-sort",bug:!0,lv:"入门",t:"修缺陷：价格排序乱了",d:"按价格从低到高排序，不要改动传进来的数组。用户反馈：100 元排在 9 元前面，而且刷新后原列表也乱了。",fn:"byPrice",start:`function byPrice(list) {
  return list.sort();
}`,tests:[[[[9,100,25]],[9,25,100]],[[[3]],[3]],[[[10,9,2,33]],[2,9,10,33]]],hint:"sort 默认按文字比较。另外它会直接改原数组。",sol:`function byPrice(list) {
  return [...list].sort((a, b) => a - b);
}`,why:'默认按字符串排，"100" 小于 "9"。直接改传进来的数据，会在别处引发很难查的问题。'},{id:"fix-stock",bug:!0,lv:"进阶",t:"修缺陷：退款金额不对",d:"订单由多件商品组成，用了一张满减券。退其中一件时，按比例分摊优惠，返回该退多少分（四舍五入）。用户反馈：退款退多了。",fn:"refund",start:`function refund(items, coupon, i) {
  // items: [{ price: 单价(分), n: 数量 }]，coupon: 优惠(分)，i: 退第几种(全部数量)
  return items[i].price - coupon;
}`,tests:[[[[{price:1e3,n:1},{price:3e3,n:1}],400,0],900],[[[{price:1e3,n:2}],500,0],1500],[[[{price:999,n:1},{price:1,n:1}],0,1],1],[[[{price:500,n:3},{price:500,n:1}],200,1],450]],hint:"先算这种商品的小计（单价乘数量），再按它占总价的比例分摊优惠。",sol:`function refund(items, coupon, i) {
  const total = items.reduce((s, x) => s + x.price * x.n, 0);
  const part = items[i].price * items[i].n;
  return Math.round(part - (coupon * part) / total);
}`,why:"漏了数量，也漏了分摊。涉及钱的代码，先用两三个手算的例子当测试。"},{id:"fix-async",bug:!0,lv:"进阶",t:"修缺陷：缓存返回了别人的数据",d:'给函数加缓存：同样的参数只算一次。返回 [结果列表, 实际计算次数]。用户反馈：("1","23") 和 ("12","3") 得到了同一个结果。',fn:"cached",start:`function cached(calls) {
  let n = 0;
  const slow = (a, b) => { n++; return a + '-' + b; };
  const memo = {};
  const f = (a, b) => {
    const key = a + b;
    if (!memo[key]) memo[key] = slow(a, b);
    return memo[key];
  };
  return [calls.map(([a, b]) => f(a, b)), n];
}`,tests:[[[[["1","23"],["12","3"]]],[["1-23","12-3"],2]],[[[["a","b"],["a","b"]]],[["a-b","a-b"],1]],[[[["","x"],["x",""]]],[["-x","x-"],2]]],hint:"两组不同的参数拼成了同一个键。",sol:`function cached(calls) {
  let n = 0;
  const slow = (a, b) => { n++; return a + '-' + b; };
  const memo = new Map();
  const f = (a, b) => {
    const key = JSON.stringify([a, b]);
    if (!memo.has(key)) memo.set(key, slow(a, b));
    return memo.get(key);
  };
  return [calls.map(([a, b]) => f(a, b)), n];
}`,why:"缓存键必须能唯一代表参数。真实系统里漏了用户编号，就会把甲的数据给乙看。"},{id:"fix-date",bug:!0,lv:"进阶",t:"修缺陷：会员到期日算错",d:"从 [年, 月, 日] 加 n 个月，月份从 1 开始。如果那个月没有这一天，就取月底。用户反馈：1 月 31 日开通一个月，到期日变成了 3 月 3 日。",fn:"addMonths",start:`function addMonths([y, m, d], n) {
  const t = new Date(Date.UTC(y, m - 1 + n, d));
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
}`,tests:[[[[2026,1,31],1],[2026,2,28]],[[[2028,1,31],1],[2028,2,29]],[[[2026,11,15],3],[2027,2,15]],[[[2026,3,31],1],[2026,4,30]]],hint:"先算出目标月有多少天：下个月的第 0 天就是这个月的最后一天。",sol:`function addMonths([y, m, d], n) {
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  const t = new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)));
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
}`,why:"日期里藏着闰年、月底、时区。能用成熟的库就不要自己写，但要知道坑在哪。"},{id:"merge",lv:"进阶",t:"合并时间段",d:"输入若干 [开始, 结束]，把有重叠或首尾相接的合并，按开始时间排序。",fn:"merge",start:`function merge(list) {

}`,tests:[[[[[1,3],[2,6],[8,10]]],[[1,6],[8,10]]],[[[[5,6],[1,5]]],[[1,6]]],[[[]],[]],[[[[1,10],[2,3]]],[[1,10]]]],hint:"先按开始排序，再和结果里最后一段比较。结束时间要取较大的那个。",sol:`function merge(list) {
  const out = [];
  for (const [a, b] of [...list].sort((x, y) => x[0] - y[0])) {
    const t = out[out.length - 1];
    if (t && a <= t[1]) t[1] = Math.max(t[1], b);
    else out.push([a, b]);
  }
  return out;
}`,why:"最常漏的是后一段被前一段完全包住。会议室预定、日志去重都用得上。"},{id:"window",lv:"进阶",t:"最长不重复子串",d:"返回字符串里最长的、没有重复字符的一段有多长。",fn:"longest",start:`function longest(s) {

}`,tests:[[["abcabcbb"],3],[["bbbb"],1],[[""],0],[["abba"],2],[["pwwkew"],3]],hint:"用左右两个位置围成窗口。遇到重复字符时，左边只能往右走，不能往回退。",sol:`function longest(s) {
  const at = new Map(); let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (at.has(s[r])) l = Math.max(l, at.get(s[r]) + 1);
    at.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,why:'"abba" 专门抓左边界往回退的错误。'},{id:"debounce",lv:"进阶",t:"限流：每个用户每分钟最多几次",d:"输入上限 max 和按时间排好的请求 [[用户, 秒], ...]，返回每个请求是否放行。窗口是最近 60 秒（不含整 60 秒之前的那次），被拒绝的不计数。",fn:"limit",start:`function limit(max, reqs) {

}`,tests:[[[2,[["a",0],["a",10],["a",20],["b",20],["a",60],["a",61]]],[!0,!0,!1,!0,!0,!1]],[[1,[]],[]],[[1,[["a",0],["a",59],["a",60]]],[!0,!1,!0]]],hint:"每个用户存一个放行时间的列表，先去掉 60 秒之前的，再看还剩几个。",sol:`function limit(max, reqs) {
  const seen = new Map();
  return reqs.map(([u, t]) => {
    const q = (seen.get(u) ?? []).filter((x) => x > t - 60);
    const ok = q.length < max;
    if (ok) q.push(t);
    seen.set(u, q);
    return ok;
  });
}`,why:"固定按整分钟清零的写法，会在分钟交界处放过两倍的请求。"},{id:"path",lv:"进阶",t:"整理路径",d:"把含有 . 和 .. 的绝对路径化简。不能跳出根目录。",fn:"clean",start:`function clean(path) {
  // clean("/a/./b/../c") → "/a/c"
}`,tests:[[["/a/./b/../c"],"/a/c"],[["/../../x"],"/x"],[["/"],"/"],[["/a//b/"],"/a/b"],[["/a/.."],"/"]],hint:"按 / 切开，用栈：普通名字入栈，.. 出栈，空和 . 跳过。",sol:`function clean(path) {
  const s = [];
  for (const x of path.split('/')) {
    if (x === '..') s.pop();
    else if (x && x !== '.') s.push(x);
  }
  return '/' + s.join('/');
}`,why:"文件下载接口不做这一步，就可能被人用 ../../ 读到系统文件。"},{id:"diff",lv:"深入",t:"找出两份列表的差别",d:"比较旧、新两个对象数组，按 id 返回 { added, removed, changed }，都只放 id，按各自在数组里的顺序。内容用 JSON 比较。",fn:"compare",start:`function compare(before, after) {

}`,tests:[[[[{id:1,v:"a"},{id:2,v:"b"}],[{id:2,v:"B"},{id:3,v:"c"}]],{added:[3],removed:[1],changed:[2]}],[[[],[]],{added:[],removed:[],changed:[]}],[[[{id:1,v:1}],[{id:1,v:1}]],{added:[],removed:[],changed:[]}]],hint:"把旧列表放进 Map。遍历新列表时能判断新增和修改，剩下的就是删除。",sol:`function compare(before, after) {
  const old = new Map(before.map((x) => [x.id, x])), now = new Set(after.map((x) => x.id)), added = [], changed = [];
  for (const x of after) {
    if (!old.has(x.id)) added.push(x.id);
    else if (JSON.stringify(old.get(x.id)) !== JSON.stringify(x)) changed.push(x.id);
  }
  return { added, removed: before.filter((x) => !now.has(x.id)).map((x) => x.id), changed };
}`,why:"界面更新、数据同步、配置下发，核心都是这一步。"},{id:"schedule",lv:"深入",t:"最少需要几间会议室",d:"输入若干会议 [开始, 结束]，返回同一时刻最多有几场。一场结束的时刻可以立刻开始下一场。",fn:"rooms",start:`function rooms(list) {

}`,tests:[[[[[0,30],[5,10],[15,20]]],2],[[[[1,2],[2,3]]],1],[[[]],0],[[[[1,5],[1,5],[1,5]]],3]],hint:"把开始记作 +1，结束记作 −1，按时间排。时间相同时，结束要排在前面。",sol:`function rooms(list) {
  const ev = list.flatMap(([a, b]) => [[a, 1], [b, -1]]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let now = 0, best = 0;
  for (const [, d] of ev) { now += d; best = Math.max(best, now); }
  return best;
}`,why:"同一时刻先处理结束还是开始，答案会差一。这就是要先写边界测试的原因。"},{id:"template",lv:"深入",t:"安全地填充模板",d:'把 "你好 {name}" 里的占位符换成数据，并对 & < > " 转义。数据里没有的保留原样。',fn:"render",start:`function render(tpl, data) {

}`,tests:[[["你好 {name}",{name:"小林"}],"你好 小林"],[["{x}",{x:'<b>&"'}],"&lt;b&gt;&amp;&quot;"],[["{a}{b}",{a:0}],"0{b}"],[["{a}",{a:"{b}",b:1}],"{b}"],[["{toString}",{}],"{toString}"]],hint:"用一次 replace 加函数处理，不要循环替换，否则数据里的占位符会被再次替换。判断有没有这个键要用 Object.hasOwn。",sol:`function render(tpl, data) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return tpl.replace(/\\{(\\w+)\\}/g, (m, k) => Object.hasOwn(data, k) ? String(data[k]).replace(/[&<>"]/g, (c) => map[c]) : m);
}`,why:"五个测试对应五个真实漏洞：不转义会被注入脚本，二次替换和 toString 会泄露不该出现的东西。"},{id:"graph",lv:"深入",t:"改了这个文件，要重新测试哪些",d:"输入依赖 { 文件: [它用到的文件] } 和改动的文件，返回所有受影响的文件（含自己），按字母排序。依赖可能有环。",fn:"affected",start:`function affected(deps, changed) {

}`,tests:[[[{app:["ui","api"],ui:["core"],api:["core"],core:[]},"core"],["api","app","core","ui"]],[[{a:["b"],b:["a"]},"a"],["a","b"]],[[{a:[],b:[]},"a"],["a"]]],hint:"先把箭头反过来：谁用到了我。再从改动的文件出发广度优先，记住走过的。",sol:`function affected(deps, changed) {
  const used = {};
  for (const [f, l] of Object.entries(deps)) for (const d of l) (used[d] ??= []).push(f);
  const seen = new Set([changed]), q = [changed];
  while (q.length) for (const f of used[q.shift()] ?? []) if (!seen.has(f)) { seen.add(f); q.push(f); }
  return [...seen].sort();
}`,why:"大公司的自动测试靠它省下九成时间。不记住走过的点，遇到环就停不下来。"},{id:"csv",lv:"深入",t:"解析一行 CSV",d:"按逗号切开一行，支持双引号包住的字段，里面可以有逗号，两个双引号表示一个双引号。",fn:"csv",start:`function csv(line) {
  // 1,"a,b","他说""好""" → ["1", "a,b", "他说\\"好\\""]
}`,tests:[[["a,b,c"],["a","b","c"]],[['1,"a,b",2'],["1","a,b","2"]],[['"他说""好"""'],['他说"好"']],[["a,,"],["a","",""]],[[""],[""]]],hint:"逐个字符走，用一个变量记住现在是不是在引号里。引号里遇到两个连着的双引号，当成一个。",sol:`function csv(line) {
  const out = ['']; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c !== '"') out[out.length - 1] += c; else if (line[i + 1] === '"') { out[out.length - 1] += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ',') out.push('');
    else out[out.length - 1] += c;
  }
  return out;
}`,why:'直接 split(",") 是数据导入出错的头号原因。'}],Ks=e=>e.replace(/(\bfor\s*\((?:[^()]|\([^()]*\))*\)|\bwhile\s*\((?:[^()]|\([^()]*\))*\)|\bdo)\s*\{/g,"$1{__tick();"),qc=(e,t)=>JSON.stringify(e)===JSON.stringify(t);E();function fa({id:e,onTerm:t,net:a=!0}){let r=oa.get(e),{shot:i}=ve();return l.createElement("div",{className:"term"},l.createElement("p",{className:"term-h"},l.createElement("b",null,r.n),l.createElement("span",null,r.c)),l.createElement("p",null,r.d,"。"),r.p?l.createElement("dl",{className:"plain"},l.createElement("dt",null,"生活里像什么"),l.createElement("dd",null,r.p.like,"。"),l.createElement("dt",null,"它其实是什么"),l.createElement("dd",null,r.p.real,"。"),l.createElement("dt",null,"在哪里能看到"),l.createElement("dd",null,r.p.see,"。",r.p.img&&l.createElement("img",{src:i(r.p.img),alt:r.n+"的实际样子",loading:"lazy"})),l.createElement("dt",null,"常见误解"),l.createElement("dd",null,r.p.wrong,"。")):l.createElement("p",{className:"more"},r.m,"。"),r.al.length>0&&l.createElement("p",{className:"hint"},"也叫：",r.al.join("、")),l.createElement("div",{className:"chips"},l.createElement("span",null,"相关"),r.r.map(n=>l.createElement("button",{key:n,onClick:()=>t(n)},oa.get(n).n))),r.arts.length>0&&l.createElement("ul",{className:"term-a"},r.arts.slice(0,3).map(n=>l.createElement("li",{key:n},l.createElement(F,{to:dt(Fe.get(n))},Fe.get(n).title)))),a&&l.createElement(F,{to:"/graph/"+e,className:"all"},"在概念网络里看"))}function ga({html:e}){let{shot:t,pic:a}=ve(),{go:r,href:i}=Le(),[n,s]=(0,Mt.useState)(null),c=(0,Mt.useRef)(null),[h,d]=(0,Mt.useState)(null),o=(0,Mt.useMemo)(()=>({__html:e.replace(/href="(\/(?:[axl]\/|c\/|lab|hw|sim|prompts|plan|career|exam|code|graph|mind|atlas|feed|learn)[^"]*)"/g,(y,x)=>`href="${i(x)}" data-to="${x}"`).replace(/data-l="([\w.]+)"/g,(y,x)=>`src="${a(x)}" tabindex="0"`).replace(/data-shot="(\w+)"/g,(y,x)=>`src="${t(x)}" tabindex="0" role="button"`)}),[e,i,t,a]),m=(0,Mt.useMemo)(()=>l.createElement("div",{className:"md",dangerouslySetInnerHTML:o}),[o]),u=(y=!1)=>d(x=>(y&&x?.from.focus(),null)),p=y=>{let x=y.getBoundingClientRect(),g=c.current.getBoundingClientRect(),w=Math.min(340,g.width);d({id:y.dataset.t,x:Math.max(0,Math.min(x.left-g.left,g.width-w)),y:x.bottom-g.top+6,from:y})},f=async y=>{let x=y.target,g=x.closest("a[data-to]"),w=x.closest(".cp"),z=x.closest(".tm"),D=x.closest(".rn");if(D){let C=D.closest(".code"),S=Ys(d1(C.querySelector("pre").innerHTML));C.querySelector(".rn-out")?.remove();let b=document.createElement("div");b.className="rn-out"+(S.bad?" bad":""),b.setAttribute("role","status"),b.textContent=S.text,C.appendChild(b);return}if(x.tagName==="IMG"){s({src:x.src,alt:x.alt});return}if(z){h?.from===z?u():p(z);return}if(g&&!y.metaKey&&!y.ctrlKey&&(y.preventDefault(),r(g.dataset.to)),w){let C=w.closest(".code").querySelector("pre"),S=await fn(C.querySelector(".ln")?d1(C.innerHTML):C.textContent);w.textContent=S?"已复制":"请手动选中",setTimeout(()=>{w.textContent="复制"},1600)}};return(0,Mt.useEffect)(()=>{if(!h)return;let y=g=>{let w=g.target;!w.closest(".pop")&&!w.closest(".tm")&&u()},x=g=>{g.key==="Escape"&&u(!0)};return addEventListener("pointerdown",y),addEventListener("keydown",x),()=>{removeEventListener("pointerdown",y),removeEventListener("keydown",x)}},[h]),l.createElement("div",{className:"prose",ref:c,onClick:f,onKeyDown:y=>{let x=y.target;x.classList.contains("tm")&&(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),p(x))}},m,n&&l.createElement(ya,{...n,close:()=>s(null)}),h&&l.createElement("div",{className:"pop",role:"dialog","aria-label":"名词解释",style:{left:h.x,top:h.y}},l.createElement(fa,{id:h.id,onTerm:y=>d({...h,id:y})}),l.createElement("button",{className:"x","aria-label":"关闭",onClick:()=>u(!0)},"×")))}function Ys(e){let t=window,a=[],r=0,i=h=>{if(typeof h=="string")return h;try{return typeof h=="function"||h instanceof Error?String(h):JSON.stringify(h,(d,o)=>typeof o=="bigint"?o+"n":o===void 0?"undefined":o)??String(h)}catch{return String(h)}},n=(...h)=>{a.length<200&&a.push(h.map(i).join(" "))};t.__tick=()=>{if(++r>2e5)throw new Error("循环次数太多，已停下")},t.__con={log:n,info:n,warn:n,error:n,table:n,dir:n,debug:n,assert:(h,...d)=>{h||n("断言失败",...d)},time(){},timeEnd(){},group:n,groupEnd(){},count:n,clear(){},trace:n},t.__say=h=>n(h),t.__e=null;let s=e.split(`
`).map(h=>{let d=h.match(/^([\w$'"\[(!+\-~`.][^\n]*?);?\s*(\/\/.*)?$/);return!d||/^(var|let|const|if|for|while|do|switch|function|class|return|throw|try|import|export|async|else|case|break|continue|console|alert|delete|debugger)\b/.test(h)||/[{,(\[&|?:+*/=.]$/.test(d[1])||/^[^'"`(]*[^=!<>]=[^=>]/.test(d[1])||(d[1].match(/[([{]/g)?.length??0)!==(d[1].match(/[)\]}]/g)?.length??0)?h:`console.log(${d[1]})`}).join(`
`),c=h=>{t.__e=null,a.length=0,r=0;let d=document.createElement("script");d.textContent=`try{(function(console,alert,confirm,prompt,__tick){${Ks(h)}
})(window.__con,window.__say,()=>true,()=>null,window.__tick)}catch(e){window.__e=e}`;let o=m=>{t.__e??(t.__e=m.error??m.message),m.preventDefault()};addEventListener("error",o),document.head.appendChild(d),d.remove(),removeEventListener("error",o)};return c(s),t.__e&&String(t.__e).includes("Syntax")&&c(e),t.__e&&a.push("报错："+String(t.__e?.message??t.__e)),{text:a.join(`
`)||"运行完毕，没有输出。在最后加一行 console.log(变量名) 看看",bad:!!t.__e}}function ya({src:e,alt:t,close:a}){let r=(0,Mt.useRef)(null);return(0,Mt.useEffect)(()=>{r.current?.showModal()},[]),l.createElement("dialog",{className:"zoomer",ref:r,onClose:a,onClick:i=>{i.target===r.current&&r.current.close()}},l.createElement("img",{src:e,alt:t}),l.createElement("p",null,t),l.createElement("button",{className:"btn",onClick:()=>r.current.close()},"关闭"))}function d1(e){let t=document.createElement("template");return t.innerHTML=e,[...t.content.querySelectorAll(".ln")].map(a=>a.textContent===" "?"":a.textContent).join(`
`)}E();var xa=J(ee());function Zs({i:e,title:t,repo:a}){let{shot:r,full:i}=ve(),[n,s]=(0,xa.useState)(0),[c,h]=(0,xa.useState)(!1),[d,o]=(0,xa.useState)(!1),m=i&&!e.live.includes("github.com");return l.createElement("section",{className:"case-p","aria-label":"项目参数"},l.createElement("p",{className:"case-w"},e.what),l.createElement("div",{className:"chips"},e.kw.map(u=>l.createElement("span",{key:u,className:"kwd"},u))),l.createElement("div",{className:"case-g"},l.createElement("dl",null,[["前端",e.front],["后端",e.back],["数据",e.data],["部署",e.deploy],["最难的地方",e.hard]].map(([u,p])=>l.createElement("div",{key:u},l.createElement("dt",null,u),l.createElement("dd",null,p))),l.createElement("div",null,l.createElement("dt",null,"跑起来"),l.createElement("dd",null,l.createElement("code",null,e.run),l.createElement(ye,{className:"link",text:e.run})))),l.createElement("div",{className:"win"},l.createElement("div",{className:"win-bar"},l.createElement("span",null,e.live.replace("https://","")),m&&l.createElement("button",{onClick:()=>o(!d)},d?"看截图":"载入真实网站"),e.shot.length>0&&!d&&l.createElement("button",{onClick:()=>h(!0)},"放大"),l.createElement("a",{href:e.live,target:"_blank",rel:"noreferrer"},"打开网站")),d?l.createElement("iframe",{src:e.live,title:t,loading:"lazy",sandbox:"allow-scripts allow-same-origin allow-pointer-lock"}):e.shot.length?l.createElement("button",{className:"win-img",onClick:()=>h(!0),"aria-label":"放大效果图"},l.createElement("img",{src:r(e.shot[n]),alt:t+"的运行效果"})):l.createElement("div",{className:"win-none"},l.createElement("p",null,e.note),l.createElement("a",{className:"btn main",href:e.live,target:"_blank",rel:"noreferrer"},"去官网看效果")),e.shot.length>1&&!d&&l.createElement("div",{className:"win-t"},e.shot.map((u,p)=>l.createElement("button",{key:u,"aria-pressed":p===n,onClick:()=>s(p)},l.createElement("img",{src:r(u),alt:`第 ${p+1} 张`})))),l.createElement("p",{className:"cred"},d?"如果是空白，说明对方不允许被嵌入，请点“打开网站”。":e.note+"。",a&&l.createElement(l.Fragment,null," ",l.createElement("a",{className:"lk",href:a,target:"_blank",rel:"noreferrer"},"源码仓库"))))),c&&l.createElement(ya,{src:r(e.shot[n]),alt:t+"。"+e.note,close:()=>h(!1)}))}E();var va=J(ee()),qe=168,At=52,m1=26,wa=78,w0=18,p1=30,Js=e=>[...e].reduce((t,a)=>t+(a.charCodeAt(0)>255?13:7.2),0),gn=(e,t)=>{let a=0,r="";for(let i of e){if(a+=i.charCodeAt(0)>255?14:7.8,a>t)return r+"…";r+=i}return r};function Qs(e){let t=Math.max(...e.rows.map(d=>d.nodes.length))*(qe+m1)-m1+w0*2,a=new Map;e.rows.forEach((d,o)=>{let m=d.nodes.length*(qe+m1)-m1,u=(t-m)/2;d.nodes.forEach((p,f)=>a.set(p.id,{x:u+f*(qe+m1),y:o*(p1+At+w0+wa)+p1,row:o,i:f}))});let r=e.rows.length*(p1+At+w0+wa)-wa,i=new Map,n=d=>{let o=a.get(d.a),m=a.get(d.b);return o.row===m.row?["s","s"]:o.row<m.row?["b","t"]:["t","b"]};e.edges.forEach((d,o)=>n(d).forEach((m,u)=>{let p=(u?d.b:d.a)+m;i.set(p,[...i.get(p)??[],o])})),i.forEach((d,o)=>d.sort((m,u)=>{let p=f=>{let y=e.edges[f],x=o.slice(0,-1);return a.get(y.a===x?y.b:y.a).x};return p(m)-p(u)}));let s=(d,o,m)=>{let u=i.get(d+o);return a.get(d).x+qe*(u.indexOf(m)+1)/(u.length+1)},c=[...a.values()].map(d=>[d.x-2,d.y-2,d.x+qe+2,d.y+At+2]),h=e.edges.map((d,o)=>{let m=a.get(d.a),u=a.get(d.b),p;if(m.row===u.row){let g=s(d.a,"s",o),w=s(d.b,"s",o),z=m.y+At,D=26+Math.min(18,Math.abs(m.i-u.i)*9);p=[g,z,g,z+D,w,z+D,w,z]}else{let g=m.row<u.row,w=s(d.a,g?"b":"t",o),z=s(d.b,g?"t":"b",o),D=g?m.y+At:m.y,C=g?u.y:u.y+At,S=(C-D)*.5;p=[w,D,w,D+S,z,C-S,z,C]}let f=(g,w)=>(1-g)**3*p[w]+3*(1-g)**2*g*p[w+2]+3*(1-g)*g*g*p[w+4]+g**3*p[w+6],y=Js(d.t)+8,x=null;if(d.t)for(let g of[.5,.38,.62,.28,.72,.2,.8,.14,.86]){let w=Math.max(y/2,Math.min(t-y/2,f(g,0))),z=f(g,1),D=[w-y/2,z-9,w+y/2,z+9];if(!c.some(C=>C[0]<D[2]&&D[0]<C[2]&&C[1]<D[3]&&D[1]<C[3])){c.push(D),x={x:w,y:z,w:y};break}}return{e:d,d:`M${p[0]} ${p[1]}C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}`,lab:x}});return{W:t,H:r+14,at:a,edges:h}}function yn({d:e,name:t,onOpen:a,repo:r}){let i=(0,va.useMemo)(()=>Qs(e),[e]),n=(0,va.useMemo)(()=>e.rows.flatMap(m=>m.nodes),[e]),[s,c]=(0,va.useState)(n[0].id),h=n.find(m=>m.id===s),d=e.edges.filter(m=>m.a===s||m.b===s),o=m=>n.find(u=>u.id===m).label;return l.createElement("section",{className:"dia","aria-label":"架构图"},l.createElement("h2",{id:"dia"},"架构图"),l.createElement("details",{className:"howread"},l.createElement("summary",null,"这张图怎么读"),l.createElement("p",null,"横条是一层，方块是一个文件或服务，箭头从“发起的人”指向“被找的人”。从最上面的方块开始，沿一条红线走到底，先不管其他线。点任意方块，会标出和它有关的线，下方说明它负责什么。虚线是可选或间接的关系。")),l.createElement("div",{className:"dia-in"},l.createElement("svg",{viewBox:`0 0 ${i.W} ${i.H}`,style:{minWidth:Math.min(i.W,1100)*.82,maxWidth:i.W},role:"group","aria-label":t+"的架构图"},l.createElement("defs",null,["","on"].map(m=>l.createElement("marker",{key:m,id:"ar"+m,viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"8",markerHeight:"8",orient:"auto"},l.createElement("path",{className:"ah "+m,d:"M0 .5L7.5 4 0 7.5z"})))),e.rows.map((m,u)=>{let p=m.nodes.map(y=>i.at.get(y.id)),f=Math.min(...p.map(y=>y.x))-w0;return l.createElement("g",{key:m.name},l.createElement("rect",{className:"band c"+u%6,x:f+2,y:p[0].y-p1+1,width:Math.max(...p.map(y=>y.x))+qe+w0-f-4,height:p1+At+w0-4,rx:"6"}),l.createElement("text",{className:"bn c"+u%6,x:f+14,y:p[0].y-10},m.name))}),i.edges.map(({e:m,d:u},p)=>{let f=m.a===s||m.b===s;return l.createElement("path",{key:p,className:"eg"+(f?" on":"")+(m.o?" opt":""),d:u,markerEnd:`url(#ar${f?"on":""})`})}),i.edges.map(({e:m,lab:u},p)=>u&&l.createElement("g",{key:p,className:"el"+(m.a===s||m.b===s?" on":"")},l.createElement("rect",{x:u.x-u.w/2,y:u.y-9,width:u.w,height:"18",rx:"3"}),l.createElement("text",{x:u.x,y:u.y+4.5},m.t))),e.rows.map((m,u)=>m.nodes.map(p=>{let f=i.at.get(p.id);return l.createElement("g",{key:p.id,className:"nd c"+u%6+(p.id===s?" on":""),role:"button",tabIndex:0,"aria-pressed":p.id===s,"aria-label":p.label+"，"+p.note,onClick:()=>c(p.id),onKeyDown:y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),c(p.id))}},l.createElement("rect",{x:f.x,y:f.y,width:qe,height:At,rx:"5"}),l.createElement("text",{className:"t",x:f.x+qe/2,y:f.y+22},gn(p.label,qe-16)),l.createElement("text",{className:"p",x:f.x+qe/2,y:f.y+40},gn(p.path.split("/").slice(-2).join("/"),qe-18)))})))),l.createElement("div",{className:"dia-say","aria-live":"polite"},l.createElement("p",null,l.createElement("b",null,h.label),l.createElement("code",null,h.path)),l.createElement("p",null,h.note),l.createElement("ul",null,d.map((m,u)=>l.createElement("li",{key:u},m.a===s?l.createElement(l.Fragment,null,"去往 ",l.createElement("button",{onClick:()=>c(m.b)},o(m.b))):l.createElement(l.Fragment,null,"来自 ",l.createElement("button",{onClick:()=>c(m.a)},o(m.a))),m.t&&l.createElement("span",null,m.t)))),a&&l.createElement("button",{className:"btn",onClick:()=>a(h.path)},"看这个文件的代码"),r&&l.createElement("a",{className:"btn",href:`${r}/${h.path.endsWith("/")?"tree":"blob"}/HEAD/${h.path.replace(/\/$/,"")}`,target:"_blank",rel:"noreferrer"},"在 GitHub 打开")))}E();function e2({id:e,questions:t}){let[a,r]=pe("quiz:"+e,{}),i=Object.keys(a).length,n=t.filter((s,c)=>a[c]===s.a).length;return l.createElement("section",{className:"quiz","aria-labelledby":"quiz"},l.createElement("h2",{id:"quiz"},"自测题"),l.createElement("p",{className:"hint","aria-live":"polite"},i?`已答 ${i} / ${t.length}，答对 ${n} 道。`:"选一个答案，马上看到解释。建议先做题再回头看正文。",i>0&&l.createElement("button",{className:"link",onClick:()=>r({})},"重做")),l.createElement("ol",null,t.map((s,c)=>{let h=a[c],d=h!==void 0;return l.createElement("li",{key:c},l.createElement("fieldset",{disabled:d},l.createElement("legend",null,s.q),s.o.map((o,m)=>l.createElement("label",{key:m,className:d?m===s.a?"yes":m===h?"no":"":""},l.createElement("input",{type:"radio",name:`${e}-${c}`,checked:h===m,onChange:()=>r(u=>({...u,[c]:m}))}),l.createElement("span",null,String.fromCharCode(65+m),". ",o)))),d&&l.createElement("p",{className:"why",role:"status"},l.createElement("b",null,h===s.a?"答对了。":`正确答案是 ${String.fromCharCode(65+s.a)}。`),s.w))})))}E();var Ea=J(ee());E();var t2=Editorial.Force94,xn=Editorial.groupOf94;function l2(e){let t=L.terms.filter(s=>!e.off?.has(xn(s.c))),a=new Set(t.map(s=>s.id)),r=t.map(s=>({id:s.id,label:s.n,kind:"term",g:xn(s.c)})),i=new Map,n=(s,c)=>{let h=s<c?s+" "+c:c+" "+s;i.has(h)||i.set(h,[s,c])};if(t.forEach(s=>s.r.forEach(c=>a.has(c)&&n(s.id,c))),e.arts){let s=new Set;t.forEach(c=>c.arts.forEach(h=>{let d="@"+h;s.has(h)||(s.add(h),r.push({id:d,label:Fe.get(h).title.split("：")[0],kind:"art",g:-1})),n(c.id,d)}))}return{nodes:r,links:[...i.values()]}}function a2(e,t,a){let r=new Map;e.links.forEach(([s,c])=>{r.set(s,[...r.get(s)??[],c]),r.set(c,[...r.get(c)??[],s])});let i=new Set(t),n=t;for(let s=0;s<a;s++)n=n.flatMap(c=>r.get(c)??[]).filter(c=>!i.has(c)),n.forEach(c=>i.add(c));return{nodes:e.nodes.filter(s=>i.has(s.id)),links:e.links.filter(([s,c])=>i.has(s)&&i.has(c))}}function r2({id:e,terms:t}){let{go:a}=Le(),[r,i]=(0,Ea.useState)(!1),[n,s]=(0,Ea.useState)(""),c=(0,Ea.useMemo)(()=>a2(l2({arts:!1}),t,1),[t]);return l.createElement("section",{className:"rel","aria-label":"本文概念"},l.createElement("h2",null,"本文涉及的概念"),l.createElement("div",{className:"chips"},t.map(h=>l.createElement("button",{key:h,"aria-pressed":n===h,onClick:()=>s(n===h?"":h)},oa.get(h).n))),n&&l.createElement("div",{className:"rel-card"},l.createElement(fa,{id:n,onTerm:s})),l.createElement("button",{className:"btn","aria-expanded":r,onClick:()=>i(!r)},r?"收起关系图":"看这些概念的关系图"),r&&l.createElement(l.Fragment,null,l.createElement(t2,{key:e,net:c,sel:n,onPick:s,wheel:!1}),l.createElement("p",{className:"hint"},"点圆点看解释，按住 Ctrl 滚动可缩放。",l.createElement("button",{className:"link",onClick:()=>a("/graph")},"打开完整的概念网络"))),!r&&l.createElement(F,{to:"/graph",className:"all"},"完整的概念网络"))}E();var Wt=J(ee()),vn=e=>e?/^(ide_|w_|hw_)/.test(e)?"图：Arduino 官方文档，CC BY-SA 4.0":e.startsWith("ws_")?"实际截图：Wireshark，抓的是本站的范例程序":e.startsWith("gd_")?"图：Godot 官方文档，CC BY 3.0":/^(sch|erc|pcb|t_menu)/.test(e)?"实际截图：KiCad 及其自带示例工程":e.startsWith("bl_")?"实际截图：Blender":e.startsWith("dsh")?"实际截图：DeepSeek Harness 预览版":"实际截图":"本站实际运行的输出";function ba({s:e,big:t}){let{shot:a}=ve();if(e.term)return l.createElement("pre",{className:"tty",tabIndex:0,"aria-label":e.t+"的终端输出"},e.term.split(`
`).map((i,n)=>l.createElement("span",{key:n,className:i.startsWith("$ ")?"cmd":/^(FAILED|E |.*(Error|ERROR|error:|undefined reference))/.test(i)?"bad":""},i||" ")));let r=l.createElement("img",{src:a(e.img),alt:e.t+"。"+e.cap,loading:"lazy"});return t?l.createElement("button",{className:"pic",onClick:t,"aria-label":"放大："+e.t},r):r}function n2({s:e,close:t}){let a=(0,Wt.useRef)(null);return(0,Wt.useEffect)(()=>{a.current?.showModal()},[]),l.createElement("dialog",{className:"zoomer",ref:a,onClose:t,onClick:r=>{r.target===a.current&&a.current.close()}},l.createElement(ba,{s:e}),l.createElement("p",null,l.createElement("b",null,e.t),e.cap),l.createElement("button",{className:"btn",onClick:()=>a.current.close()},"关闭"))}function wn({steps:e,now:t,toc:a}){let r=(0,Wt.useMemo)(()=>new Map(a.map((o,m)=>[o.id,m])),[a]),[i,n]=(0,Wt.useState)(0),[s,c]=(0,Wt.useState)(!1),h=(0,Wt.useRef)("");(0,Wt.useEffect)(()=>{if(!t||t===h.current)return;h.current=t;let o=r.get(t)??0,m=e.findIndex(u=>u.s===t);m<0&&e.forEach((u,p)=>{(r.get(u.s??"")??0)<=o&&(m=p)}),m>=0&&n(m)},[t,e,r]);let d=e[i];return l.createElement("section",{className:"dock","aria-label":"操作配图"},l.createElement("h2",null,"操作图 ",i+1," / ",e.length),l.createElement("p",{className:"dock-t"},l.createElement("b",null,d.t)),l.createElement(ba,{s:d,big:()=>c(!0)}),l.createElement("p",{className:"dock-c"},d.cap,"。"),l.createElement("p",{className:"cred"},vn(d.img)),l.createElement("div",{className:"dock-b"},l.createElement("button",{className:"btn",disabled:!i,onClick:()=>n(i-1)},"上一步"),l.createElement("button",{className:"btn",disabled:i===e.length-1,onClick:()=>n(i+1)},"下一步"),d.s&&l.createElement("button",{className:"link",onClick:()=>document.getElementById(d.s)?.scrollIntoView()},"到对应正文")),s&&l.createElement(n2,{s:d,close:()=>c(!1)}))}function En({steps:e}){return l.createElement("details",{className:"mtoc steps"},l.createElement("summary",null,"操作配图（",e.length," 张）"),l.createElement("ol",null,e.map((t,a)=>l.createElement("li",{key:a},l.createElement("b",null,a+1,". ",t.t),l.createElement(ba,{s:t}),l.createElement("p",null,t.cap,"。"),l.createElement("p",{className:"cred"},vn(t.img))))))}E();var bn=J(ee());function i2({how:e,onOpen:t}){return l.createElement("section",{className:"how"},l.createElement("h2",null,"从零开始，按什么顺序写"),l.createElement("ol",null,e.map(([a,r,i],n)=>l.createElement("li",{key:n},l.createElement("b",null,a),l.createElement("button",{className:"link",onClick:()=>t(r)},r),l.createElement("p",null,i,"。")))))}function s2({w:e,repo:t}){let[a,r]=(0,bn.useState)(0),[i,n]=(0,bn.useState)(0),s=e.files[a],c=s.notes[i],h=s.start+s.rows.length-1,d=o=>{r(o),n(0)};return l.createElement("section",{className:"walk"},l.createElement("h2",{id:"order"},"如果让你来写，按什么顺序"),l.createElement("ol",{className:"order"},e.order.map(([o,m])=>l.createElement("li",{key:o},l.createElement("b",null,o),l.createElement("p",null,m,"。")))),l.createElement("h2",{id:"lines"},"逐行读关键源码"),l.createElement("p",{className:"hint"},"选了 ",e.files.length," 段最能说明设计思路的代码。点右边的解释，左边会标出对应的行；也可以直接点代码行。"),l.createElement("div",{className:"tabs2",role:"tablist","aria-label":"源码片段"},e.files.map((o,m)=>l.createElement("button",{key:m,role:"tab","aria-selected":m===a,onClick:()=>d(m)},o.path.split("/").pop(),l.createElement("span",null,o.start," 到 ",o.start+o.rows.length-1," 行")))),l.createElement("p",{className:"idea"},l.createElement("b",null,"这一段的思路："),s.idea),l.createElement("div",{className:"wk"},l.createElement("div",{className:"wk-code"},l.createElement("p",{className:"wk-path"},s.path,t&&l.createElement("a",{href:`${t}/blob/HEAD/${s.path}`,target:"_blank",rel:"noreferrer"},"完整文件")),l.createElement("pre",{tabIndex:0},s.rows.map((o,m)=>{let u=s.start+m,p=s.notes.findIndex(([y,x])=>u>=y&&u<=x),f=u>=c[0]&&u<=c[1];return l.createElement("span",{key:m,className:"wl"+(f?" on":"")+(p>=0?" has":""),onClick:()=>{p>=0&&n(p)}},l.createElement("i",null,u),l.createElement("span",{dangerouslySetInnerHTML:{__html:o||" "}}))}))),l.createElement("ol",{className:"wk-note","aria-label":"逐行解释"},s.notes.map(([o,m,u],p)=>l.createElement("li",{key:p},l.createElement("button",{"aria-pressed":p===i,onClick:()=>n(p)},l.createElement("b",null,o===m?`第 ${o} 行`:`${o} 到 ${m} 行`),u))))),l.createElement("div",{className:"pager"},l.createElement("button",{disabled:!a&&!i,onClick:()=>i?n(i-1):(r(a-1),n(e.files[a-1].notes.length-1))},"上一条"),l.createElement("span",null,i+1," / ",s.notes.length),l.createElement("button",{disabled:a===e.files.length-1&&i===s.notes.length-1,onClick:()=>i<s.notes.length-1?n(i+1):d(a+1)},"下一条")),l.createElement("p",{className:"hint"},"源码第 ",s.start," 到 ",h," 行，",e.license,"。其余部分请看原项目。"))}E();var he=J(ee());E();var Q=J(ee());E();var ml=(e,t)=>{let a=e[0]?.[1]??1;for(let[r,i]of e){if(r>t)break;a=i}return a};function c2(e,t){let a=1e6/t,r=[[0,1]],i=[],n=a*2;for(let s of e){let c=s.charCodeAt(0)&255;r.push([n,0]),i.push({at:n,end:n+a,t:"起始"}),n+=a;for(let h=0;h<8;h++){let d=c>>h&1;r.push([n,d]),i.push({at:n,end:n+a,t:String(d)}),n+=a}r.push([n,1]),i.push({at:n,end:n+a,t:"停止"}),n+=a}return{w:r,marks:i,end:n+a*2}}function o2(e,t,a){let r=1e6/t,i=[],n=0;for(let s=0;s<64;s++){let c=e.find(([m,u],p)=>m>=n&&u===0&&(p===0||e[p-1][1]===1));if(!c||c[0]>a)break;let h=Array.from({length:9},(m,u)=>c[0]+r*(u+1.5)),d=h.slice(0,8).reduce((m,u,p)=>m|ml(e,u)<<p,0),o=ml(e,h[8])===1;i.push({c:d>=32&&d<127?String.fromCharCode(d):"□",ok:o,at:h}),n=h[8]}return i}function h2(e){let t=[[0,1]],a=[[0,1]],r=[],i=10,n=5;if(e.pull==="none")return{sda:[[0,0]],scl:[[0,0]],marks:[],end:120,result:"两根线一直是低电平，主机以为总线被占用",ok:!1};let s=f=>{t.push([i,f]),a.push([i+n,1],[i+n*3,0]),i+=n*4},c=f=>{f!=="起始"&&(t.push([i,1]),a.push([i+n,1]),i+=n*2),t.push([i,0]),a.push([i+n,0]),r.push({at:i-n,end:i+n*2,t:f}),i+=n*2},h=(f,y,x)=>{let g=i;for(let z=7;z>=0;z--)s(f>>z&1);r.push({at:g,end:i,t:y});let w=i;return s(x?0:1),r.push({at:w,end:i,t:x?"应答":"无应答",bad:!x}),x},d=()=>{t.push([i,0]),a.push([i+n,1]),t.push([i+n*2,1]),r.push({at:i,end:i+n*3,t:"停止"}),i+=n*4},o=f=>"0x"+f.toString(16).toUpperCase().padStart(2,"0"),m=e.ask===e.real;if(c("起始"),!h(e.ask<<1,`地址 ${o(e.ask)} 写`,m))return d(),{sda:t,scl:a,marks:r,end:i,result:`没有设备应答 ${o(e.ask)}，读取失败`,ok:!1};h(e.reg,`寄存器 ${o(e.reg)}`,!0),c("重新起始"),h(e.ask<<1|1,`地址 ${o(e.ask)} 读`,!0);let u=i;for(let f=7;f>=0;f--)s(e.data>>f&1);r.push({at:u,end:i,t:`数据 ${o(e.data)}`});let p=i;return s(1),r.push({at:p,end:i,t:"不再读"}),d(),{sda:t,scl:a,marks:r,end:i,result:e.pull==="weak"?"上升沿太慢，高速时会偶尔读错":`读到 ${o(e.data)}`,ok:e.pull==="ok"}}function kn(e,t,a){let r=a,i=()=>(r=r*16807%2147483647)/2147483647,n=[[0,1]];for(let[s,c]of[[e,0],[t,1]]){let h=s;for(let d=0;d<3+Math.floor(i()*4);d++)n.push([h,c]),h+=.4+i()*1.6,n.push([h,1-c]),h+=.3+i()*1.2;n.push([h,c])}return n}function $n(e){let t=0;for(let a=1;a<e.length;a++)e[a][1]===0&&e[a-1][1]===1&&t++;return t}function Cn(e,t,a){let r=[[0,e[0][1]]],i=e[0][1];return e.forEach(([n,s],c)=>{let h=e[c+1]?.[0]??a;s!==i&&h-n>=t&&(i=s,r.push([n+t,s]))}),r}var d2=e=>[...e].sort((t,a)=>t-a)[Math.floor(e.length/2)],m2=e=>e.reduce((t,a)=>t+a,0)/e.length,p2=e=>Math.max(0,Math.min(180,(e-500)/2e3*180)),u2=e=>e*58;function f2(e,t,a,r){return e&&t||a&&r?"short":e&&r?"forward":a&&t?"back":t&&r||e&&a?"brake":"coast"}function g2(e,t,a,r,i,n){return e.state==="ok"?t>=r?{state:"pending",since:a}:e:e.state==="pending"?t<r?{state:"ok",since:a}:a-e.since>=n?{state:"alarm",since:a}:e:t<=i?{state:"ok",since:a}:e}var ka=[{id:"power",n:"电源没有接上",fix:"所有点都是 0 伏，问题在最前面"},{id:"wire",n:"引脚到电阻的线断了",fix:"B 有电而 C 没有，断在它们之间"},{id:"pin",n:"引脚没有设为输出，或程序没有运行",fix:"A 有电，B 没有，供电正常但引脚没有输出高电平"},{id:"res",n:"电阻虚焊",fix:"C 有电而 D 没有，电压到不了灯"},{id:"rev",n:"发光二极管装反了",fix:"没有电流，电阻上没有压降，所以 C 和 D 都是 3.3 伏，而 E 是 0 伏"},{id:"gnd",n:"灯的负极没有接地",fix:"没有回路就没有电流，C 和 D 都是电源电压。E 本该是 0 伏，却量到了电压"}];function Nn(e,t){return{none:[3.3,3.28,3.28,2.02,0],power:[0,0,0,0,0],pin:[3.3,0,0,0,0],wire:[3.3,3.3,0,0,0],res:[3.3,3.3,3.3,0,0],rev:[3.3,3.3,3.3,3.3,0],gnd:[3.3,3.3,3.3,3.3,1.6]}[e]["ABCDE".indexOf(t)]}E();var $a=J(ee()),E0=86,Ca=700,pl=74;function mt({traces:e,end:t,unit:a,marks:r=[],dots:i=[],now:n,label:s}){let c=p=>E0+p/t*Ca,h=e.length*pl+44+(r.length?26:0),d=r.length?34:10,o=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4,5e4].find(p=>t/p<=8)??t,m=Array.from({length:Math.floor(t/o)+1},(p,f)=>f*o),u=(p,f)=>{let y=p.max??1,x=z=>f+50-Math.max(0,Math.min(y,z))/y*42;if(p.pts)return p.pts.map(([z,D],C)=>`${C?"L":"M"}${c(z).toFixed(1)} ${x(D).toFixed(1)}`).join("");let g=p.wave,w=`M${E0} ${x(g[0][1]*y)}`;return g.forEach(([z,D],C)=>{if(!C||z>t)return;let S=Math.min(g[C+1]?.[0]??t,t);if(p.slow&&D)for(let b=0;b<=8;b++){let M=(S-z)*b/8;w+=`L${c(z+M).toFixed(1)} ${x(y*(1-Math.exp(-M/p.slow))).toFixed(1)}`}else w+=`H${c(z).toFixed(1)}V${x(D*y)}`}),w+`H${c(t)}`};return l.createElement(l.Fragment,null,l.createElement("div",{className:"scope"},l.createElement("svg",{viewBox:`0 0 800 ${h}`,role:"img","aria-label":s},m.map(p=>l.createElement("g",{key:p,className:"gr"},l.createElement("path",{d:`M${c(p)} ${d}V${d+e.length*pl-14}`}),l.createElement("text",{x:c(p),y:h-8},p))),l.createElement("text",{className:"gu",x:"8",y:h-8},a),r.map((p,f)=>{let y=c(p.end)-c(p.at);return l.createElement("g",{key:f,className:"mk"+(p.bad?" bad":"")+(n!==void 0&&n>=p.at&&n<p.end?" on":"")},l.createElement("rect",{x:c(p.at)+1,y:4,width:Math.max(2,y-2),height:22,rx:"2"}),y>p.t.length*8&&l.createElement("text",{x:c(p.at)+y/2,y:20},p.t))}),e.map((p,f)=>{let y=d+f*pl;return l.createElement("g",{key:p.n},l.createElement("text",{className:"tn",x:"8",y:y+26},p.n),n!==void 0&&p.wave&&l.createElement("text",{className:"tv",x:"8",y:y+44},ml(p.wave,n)?"高":"低"),p.at?.map((x,g)=>l.createElement("g",{key:x.t,className:"th"},l.createElement("path",{d:`M${E0} ${y+50-x.v/(p.max??1)*42}H${E0+Ca}`}),l.createElement("text",{className:g%2?"lt":"",x:g%2?E0+6:E0+Ca-4,y:y+46-x.v/(p.max??1)*42},x.t))),l.createElement("path",{className:"tr "+(p.c??"ca"),d:u(p,y)}))}),i.map((p,f)=>p<t&&l.createElement("circle",{key:f,className:"sd",cx:c(p),cy:d+(e[0].wave&&ml(e[0].wave,p)?8:50),r:"3.5"})),n!==void 0&&l.createElement("path",{className:"nw",d:`M${c(n)} ${d-4}V${d+e.length*pl-14}`}))),l.createElement("details",{className:"howread"},l.createElement("summary",null,"这张图怎么读"),l.createElement("p",null,"横着是时间，竖着是电压高低，像心电图一样从左往右看。先找节奏最规律的那条（时钟），它每跳一下，就看另一条此刻是高还是低。上方的色块已经把每一段翻译成了文字。")))}function u1(e){let[t,a]=(0,$a.useState)(0),r=(0,$a.useRef)(0);return(0,$a.useEffect)(()=>{if(!e)return;let i=0;r.current=0;let n=s=>{r.current&&a(c=>c+Math.min(100,s-r.current)),r.current=s,i=requestAnimationFrame(n)};return i=requestAnimationFrame(n),()=>cancelAnimationFrame(i)},[e]),t}function Xt({name:e,value:t,set:a,items:r}){return l.createElement("div",{className:"ctl"},l.createElement("span",null,e),l.createElement("div",{className:"seg",role:"group","aria-label":e},r.map(([i,n])=>l.createElement("button",{key:i,"aria-pressed":i===t,onClick:()=>a(i)},n))))}function pt({name:e,value:t,set:a,min:r,max:i,step:n=1,show:s}){return l.createElement("label",{className:"ctl"},l.createElement("span",null,e),l.createElement("input",{type:"range",min:r,max:i,step:n,value:t,onChange:c=>a(+c.target.value)}),l.createElement("b",null,s))}var Ue=({children:e,bad:t})=>l.createElement("p",{className:"say"+(t?" bad":""),"aria-live":"polite"},e),f1=({on:e,set:t})=>l.createElement("button",{className:"btn",onClick:()=>t(!e)},e?"暂停":"播放");function y2(){let[e,t]=(0,Q.useState)(40),[a,r]=(0,Q.useState)(1e3),[i,n]=(0,Q.useState)(!0),s=u1(i&&a<10),c=1e3/a,h=a<10?+(s%c<c*e/100):(e/100)**.6,d=[[0,0]];if(e)for(let o=0;o<4;o++)d.push([o*c,1]),e<100&&d.push([o*c+c*e/100,0]);return l.createElement(l.Fragment,null,l.createElement(pt,{name:"占空比",value:e,set:t,min:0,max:100,show:e+"%"}),l.createElement(Xt,{name:"频率",value:a,set:r,items:[[2,"2 赫兹"],[100,"100 赫兹"],[1e3,"1000 赫兹"]]}),l.createElement("svg",{className:"sch",viewBox:"0 0 800 150",role:"img","aria-label":"引脚经电阻接发光二极管再接地"},l.createElement("rect",{className:"chip",x:"40",y:"35",width:"130",height:"80",rx:"4"}),l.createElement("text",{x:"105",y:"70"},"单片机"),l.createElement("text",{className:"s",x:"105",y:"92"},"PWM 引脚"),l.createElement("path",{className:"w",d:"M170 75H290M390 75H500M560 75H680V115"}),l.createElement("rect",{className:"part",x:"290",y:"60",width:"100",height:"30",rx:"2"}),l.createElement("text",{x:"340",y:"80"},"330 Ω"),l.createElement("circle",{className:"glow",cx:"530",cy:"75",r:"46",style:{opacity:h*.55}}),l.createElement("circle",{className:"led",cx:"530",cy:"75",r:"26",style:{opacity:.25+h*.75}}),l.createElement("path",{className:"w",d:"M660 115H700M667 122H693M674 129H686"})),l.createElement(mt,{label:"PWM 波形",unit:(c>=100,"毫秒"),end:c*4,traces:[{n:"引脚电压",max:3.3,wave:d,at:[{v:3.3*e/100,t:`平均 ${(3.3*e/100).toFixed(2)} V`}]}]}),l.createElement(Ue,null,a<10?"频率太低，眼睛能看出在闪。":a===100?"肉眼看着是稳定的，但相机拍会有条纹。":"开关得足够快，看到的是平均亮度。","引脚只有高和低两种电压，变化的是通电时间的比例。",a<10&&l.createElement(f1,{on:i,set:n})))}function x2(){let[e,t]=(0,Q.useState)(7),[a,r]=(0,Q.useState)(20),[i,n]=(0,Q.useState)({raw:0,ok:0}),s=(0,Q.useMemo)(()=>kn(20,95,e),[e]),c=a?Cn(s,a,160):s;return l.createElement(l.Fragment,null,l.createElement("div",{className:"ctl"},l.createElement("button",{className:"big-key",onClick:()=>{let h=e+13,d=kn(20,95,h);t(h),n(o=>({raw:o.raw+$n(d),ok:o.ok+$n(a?Cn(d,a,160):d)}))}},"按一下"),l.createElement("b",null,"不消抖：",i.raw," 次"),l.createElement("b",null,"消抖后：",i.ok," 次"),i.raw>0&&l.createElement("button",{className:"link",onClick:()=>n({raw:0,ok:0})},"清零")),l.createElement(pt,{name:"稳定多久才承认",value:a,set:h=>{r(h),n({raw:0,ok:0})},min:0,max:50,show:a+" 毫秒"}),l.createElement(mt,{label:"按键抖动波形",unit:"毫秒",end:160,traces:[{n:"引脚原始",wave:s},{n:"程序认为",wave:c,c:"cb"}]}),l.createElement(Ue,{bad:a<6},a<6?"等待太短，抖动会被当成多次按下。":a>35?"抖动都滤掉了，但按下后要等一会儿才有反应，手会觉得迟钝。":"抖动被滤掉，每次按下只算一次。","金属触点碰到一起会弹跳几下，所以一次按下在引脚上是好几个脉冲。"))}var zn=[[4800,"4800"],[9600,"9600"],[19200,"19200"],[115200,"115200"]];function v2(){let[e,t]=(0,Q.useState)("Hi"),[a,r]=(0,Q.useState)(9600),[i,n]=(0,Q.useState)(9600),s=c2(e||" ",a),c=o2(s.w,i,s.end),h=c.map(o=>o.c).join(""),d=h===e&&c.every(o=>o.ok);return l.createElement(l.Fragment,null,l.createElement("label",{className:"ctl"},l.createElement("span",null,"发送内容"),l.createElement("input",{value:e,maxLength:3,onChange:o=>t(o.target.value.replace(/[^ -~]/g,""))})),l.createElement(Xt,{name:"发送方波特率",value:a,set:r,items:zn}),l.createElement(Xt,{name:"接收方波特率",value:i,set:n,items:zn}),l.createElement(mt,{label:"串口波形和接收方的采样点",unit:"微秒",end:s.end,marks:s.marks,dots:c.flatMap(o=>o.at),traces:[{n:"TX 线",wave:s.w}]}),l.createElement(Ue,{bad:!d},"接收方在圆点处读电平，得到“",h||"什么都没有","”。",d?"两边速度一致，圆点正好落在每一位的中间。":`两边速度不同，圆点落在了错误的位上${c.some(o=>!o.ok)?"，停止位也不对，硬件会报帧错误":""}。这就是乱码的来历。`))}function w2(){let[e,t]=(0,Q.useState)("ok"),[a,r]=(0,Q.useState)(118),[i,n]=(0,Q.useState)(0),s=(0,Q.useMemo)(()=>h2({ask:a,real:118,pull:e,reg:208,data:88}),[a,e]),c=Math.min(i,s.end),h=s.marks.find(o=>c>=o.at&&c<o.end),d={起始:"SCL 为高时，SDA 由高变低，告诉所有设备“要开始了”",重新起始:"不放开总线，直接改成读方向",应答:"第 9 个时钟，对方把 SDA 拉低，表示收到",无应答:"第 9 个时钟 SDA 还是高，说明没有设备认领这个地址",不再读:"主机读够了，故意不应答",停止:"SCL 为高时，SDA 由低变高，总线放开"};return l.createElement(l.Fragment,null,l.createElement(Xt,{name:"上拉电阻",value:e,set:o=>{t(o),n(0)},items:[["ok","4.7 kΩ"],["weak","100 kΩ，太大"],["none","没接"]]}),l.createElement(Xt,{name:"访问的地址",value:a,set:o=>{r(o),n(0)},items:[[118,"0x76，正确"],[119,"0x77，错误"]]}),l.createElement(mt,{label:"I2C 两根线的波形",unit:"微秒",end:s.end,marks:s.marks,now:e==="none"?void 0:c,traces:[{n:"SCL 时钟",wave:s.scl,slow:e==="weak"?5:0},{n:"SDA 数据",wave:s.sda,slow:e==="weak"?5:0,c:"cb"}]}),e!=="none"&&l.createElement(pt,{name:"移动光标",value:c,set:n,min:0,max:Math.floor(s.end),show:h?.t??"空闲"}),l.createElement(Ue,{bad:!s.ok},s.result,"。",h?(d[h.t]??(h.t.startsWith("数据")?"设备把寄存器的内容一位位放到 SDA 上，高位在前":"SCL 每来一个脉冲，读一位 SDA，高位在前"))+"。":"",e==="none"?"设备只能把线拉低，不能推高。没有上拉电阻，线就永远回不到高电平。":e==="weak"?"电阻太大，给线上的寄生电容充电很慢，上升沿变成斜坡。":""))}function E2(){let[e,t]=(0,Q.useState)(80),[a,r]=(0,Q.useState)(!0),[i,n]=(0,Q.useState)(!0),s=u1(i),c=e>400,h=u2(e),d=2600,o=s%d/d,m=130+Math.min(e,450)*1.35,u=o*2<=1?130+(m-130)*o*2:m-(m-130)*(o*2-1);return l.createElement(l.Fragment,null,l.createElement(pt,{name:"障碍物距离",value:e,set:t,min:3,max:450,show:e+" 厘米"}),l.createElement(Xt,{name:"ECHO 接法",value:a?1:0,set:p=>r(!!p),items:[[1,"经过分压"],[0,"直接接 3.3 V 引脚"]]}),l.createElement("svg",{className:"sch",viewBox:"0 0 800 150",role:"img","aria-label":`声波往返，距离 ${e} 厘米`},l.createElement("rect",{className:"chip",x:"30",y:"40",width:"90",height:"70",rx:"4"}),l.createElement("circle",{className:"part",cx:"58",cy:"75",r:"17"}),l.createElement("circle",{className:"part",cx:"96",cy:"75",r:"17"}),l.createElement("rect",{className:"wall",x:m,y:"15",width:"16",height:"120"}),!(c&&o>.5)&&[0,12,24].map(p=>l.createElement("path",{key:p,className:"snd",d:o<.5?`M${u-p} 45Q${u-p+14} 75 ${u-p} 105`:`M${u+p} 45Q${u+p-14} 75 ${u+p} 105`,style:{opacity:1-p/34}})),l.createElement("path",{className:"dim",d:`M130 135H${m}`}),l.createElement("text",{x:(130+m)/2,y:"131"},e," cm")),l.createElement(mt,{label:"触发和回波",unit:"微秒",end:3e4,traces:[{n:"TRIG",wave:[[0,0],[300,1],[600,0]]},{n:"ECHO",max:a?3.3:5,wave:c?[[0,0]]:[[0,0],[900,1],[900+h,0]],c:"cb",at:a?[]:[{v:3.6,t:"3.3 V 引脚的承受上限约 3.6 V"}]}]}),l.createElement(Ue,{bad:c||!a},c?"超出量程，没有回波。程序必须设超时，并把结果当作“没测到”，不能当成 0 厘米。":`回波宽度 ${h.toLocaleString("en-US")} 微秒 ÷ 58 = ${e} 厘米。声音走了一个来回，所以要除以 2。`,!a&&"注意：模块输出 5 伏，直接接会损坏引脚，要用 1 kΩ 和 2 kΩ 分压。"," ",l.createElement(f1,{on:i,set:n})))}function b2(){let[e,t]=(0,Q.useState)(1500),a=p2(e),r=(180-a)*Math.PI/180;return l.createElement(l.Fragment,null,l.createElement(pt,{name:"高电平时间",value:e,set:t,min:500,max:2500,step:10,show:(e/1e3).toFixed(2)+" 毫秒"}),l.createElement("svg",{className:"sch",viewBox:"0 0 800 170",role:"img","aria-label":`舵机转到 ${Math.round(a)} 度`},l.createElement("rect",{className:"chip",x:"340",y:"110",width:"120",height:"50",rx:"4"}),l.createElement("text",{x:"400",y:"140"},"舵机"),l.createElement("path",{className:"arc",d:"M310 110A90 90 0 0 1 490 110"}),l.createElement("path",{className:"arm",d:`M400 110L${400+82*Math.cos(r)} ${110-82*Math.sin(r)}`}),l.createElement("circle",{className:"part",cx:"400",cy:"110",r:"10"}),l.createElement("text",{x:"290",y:"115"},"0°"),l.createElement("text",{x:"515",y:"115"},"180°"),l.createElement("text",{x:"600",y:"60",className:"n"},Math.round(a),"°")),l.createElement(mt,{label:"舵机控制脉冲",unit:"毫秒",end:40,traces:[{n:"信号",wave:[[0,0],[1,1],[1+e/1e3,0],[21,1],[21+e/1e3,0]]}]}),l.createElement(Ue,null,"每 20 毫秒发一个脉冲，舵机只看脉冲有多宽，不看占空比。",e<700||e>2300?"已经接近极限。多数便宜舵机到不了这里，会顶住外壳嗡嗡响并发热。":"停止发脉冲，它就不再用力保持角度。"))}function k2(){let[e,t]=(0,Q.useState)([!0,!1,!1,!0]),[a,r]=(0,Q.useState)(!0),i=u1(a),n=f2(e[0],e[1],e[2],e[3]),s=n==="forward"?1:n==="back"?-1:0,c=(0,Q.useRef)(0),h=(0,Q.useRef)(0);c.current+=s*(i-h.current)*.35,h.current=i;let d=[["前进",[!0,!1,!1,!0]],["后退",[!1,!0,!0,!1]],["滑行",[!1,!1,!1,!1]],["刹车",[!1,!0,!1,!0]]],o={forward:"M300 20V95H500V170",back:"M500 20V95H300V170",brake:"M300 95H500V150H300V95",short:e[0]&&e[1]?"M300 20V170":"M500 20V170",coast:""}[n],m={forward:"左上和右下导通，电流从左往右流过电机，正转。",back:"右上和左下导通，电流反过来，反转。",coast:"全部断开，电机靠惯性慢慢停。",brake:"电机两端接在一起，自己发的电又拖住自己，停得很快。",short:"同一侧上下同时导通，电源直接接地！几毫秒内就会烧坏。驱动芯片内部有保护，自己搭的电路必须避免。"}[n];return l.createElement(l.Fragment,null,l.createElement("div",{className:"ctl"},l.createElement("span",null,"常用状态"),l.createElement("div",{className:"seg"},d.map(([u,p])=>l.createElement("button",{key:u,"aria-pressed":p.join()===e.join(),onClick:()=>t(p)},u)))),l.createElement("div",{className:"ctl"},l.createElement("span",null,"单独控制开关"),["左上","左下","右上","右下"].map((u,p)=>l.createElement("label",{key:u,className:"inl"},l.createElement("input",{type:"checkbox",checked:e[p],onChange:()=>t(e.map((f,y)=>y===p?!f:f))}),u))),l.createElement("svg",{className:"sch",viewBox:"0 0 800 195",role:"img","aria-label":"H 桥，"+m},l.createElement("path",{className:"w",d:"M240 20H560M240 170H560M300 20V40M300 80V110M300 150V170M500 20V40M500 80V110M500 150V170M300 95H370M430 95H500"}),l.createElement("text",{x:"215",y:"25"},"电源"),l.createElement("text",{x:"215",y:"175"},"地"),[[300,40,0],[300,110,1],[500,40,2],[500,110,3]].map(([u,p,f])=>l.createElement("path",{key:f,className:"sw"+(e[f]?" on":""),d:e[f]?`M${u} ${p}V${p+40}`:`M${u} ${p}V${p+6}L${u+18} ${p+34}M${u} ${p+36}V${p+40}`})),o&&l.createElement("path",{className:"flow"+(n==="short"?" bad":""),d:o,style:{strokeDashoffset:-(i/22)%24}}),l.createElement("circle",{className:"chip",cx:"400",cy:"95",r:"30"}),l.createElement("path",{className:"arm",d:"M400 95L400 72",transform:`rotate(${c.current%360} 400 95)`})),l.createElement(Ue,{bad:n==="short"},m," ",l.createElement(f1,{on:a,set:r})))}function $2(){let[e,t]=(0,Q.useState)(1.6),[a,r]=(0,Q.useState)(.15),[i,n]=(0,Q.useState)(!0),[s,c]=(0,Q.useState)(!0),h=u1(s),d=Math.floor(h/120),o=(0,Q.useRef)([]),m=(0,Q.useRef)(-1);if(m.current!==d){m.current=d;let f=y=>{let x=Math.sin(y*127.1)*43758.5453;return x-Math.floor(x)};o.current=[...o.current,Math.max(0,Math.min(3.3,e+(f(d)-.5)*2*a+(i&&d%17===9?1.4:0)))].slice(-80)}let u=o.current,p=f=>u.map((y,x)=>[x,f(u.slice(Math.max(0,x-4),x+1))]);return l.createElement(l.Fragment,null,l.createElement(pt,{name:"真实电压",value:e,set:t,min:.2,max:3,step:.05,show:e.toFixed(2)+" V"}),l.createElement(pt,{name:"噪声",value:a,set:r,min:0,max:.6,step:.05,show:"±"+a.toFixed(2)+" V"}),l.createElement("div",{className:"ctl"},l.createElement("label",{className:"inl"},l.createElement("input",{type:"checkbox",checked:i,onChange:f=>n(f.target.checked)}),"偶尔出现毛刺"),l.createElement(f1,{on:s,set:c})),l.createElement(mt,{label:"原始读数与两种滤波",unit:"第几次",end:80,traces:[{n:"原始",max:3.3,pts:u.map((f,y)=>[y,f])},{n:"5 次平均",max:3.3,pts:p(m2),c:"cb"},{n:"5 次中位数",max:3.3,pts:p(d2),c:"cc"}]}),l.createElement(Ue,null,"突然拖动“真实电压”，看三条线谁跟得快。平均能压低细碎的噪声，但一个毛刺会拖累后面好几次；中位数会把毛刺整个丢掉。实际常常先取中位数，再做平均。"))}function C2(){let[e,t]=(0,Q.useState)(26),[a,r]=(0,Q.useState)(!0),[i,n]=(0,Q.useState)(!0),s=u1(i),c=Math.floor(s/200),h=(0,Q.useRef)({s:{state:"ok",since:0},seen:-1,box:0,hist:[]}),d=h.current;d.seen!==c&&(d.seen=c,d.s=g2(d.s,e,c,30,28,10),d.hist=[...d.hist,[c,e]].slice(-60),c%2===0&&d.box++,a&&c%6===0&&(d.box=0));let o=d.hist[0]?.[0]??0,m=(u,p,f)=>l.createElement("g",{className:"fs"+(d.s.state===p?" on "+p:"")},l.createElement("rect",{x:u,y:"52",width:"130",height:"50",rx:"25"}),l.createElement("text",{x:u+65,y:"83"},f));return l.createElement(l.Fragment,null,l.createElement(pt,{name:"温度",value:e,set:t,min:20,max:38,step:.5,show:e.toFixed(1)+" °C"}),l.createElement("div",{className:"ctl"},l.createElement("label",{className:"inl"},l.createElement("input",{type:"checkbox",checked:a,onChange:u=>r(u.target.checked)}),"网络正常"),l.createElement("b",null,"待发送：",d.box," 条"),l.createElement(f1,{on:i,set:n})),l.createElement("svg",{className:"sch",viewBox:"0 0 800 150",role:"img","aria-label":"报警状态机，当前 "+d.s.state},m(60,"ok","正常"),m(335,"pending","待确认"),m(610,"alarm","报警"),["M190 66H335","M465 77H610","M335 90H190","M675 102C675 152 125 152 125 104"].map(u=>l.createElement("path",{key:u,className:"ar",d:u,markerEnd:"url(#sa)"})),l.createElement("defs",null,l.createElement("marker",{id:"sa",viewBox:"0 0 8 8",refX:"7",refY:"4",markerWidth:"8",markerHeight:"8",orient:"auto"},l.createElement("path",{d:"M0 0L8 4 0 8z"}))),l.createElement("text",{className:"s",x:"262",y:"58"},"到 30°"),l.createElement("text",{className:"s",x:"262",y:"108"},"回落"),l.createElement("text",{className:"s",x:"537",y:"69"},"持续 10 秒"),l.createElement("text",{className:"s",x:"400",y:"128"},"降到 28°"),d.s.state==="pending"&&l.createElement("text",{className:"s",x:"400",y:"44"},"已经 ",c-d.s.since," 秒")),l.createElement(mt,{label:"最近一分钟的温度",unit:"秒",end:60,traces:[{n:"温度",max:20,pts:d.hist.map(([u,p])=>[u-o,p-20]),at:[{v:10,t:"30° 触发"},{v:8,t:"28° 解除"}]}]}),l.createElement(Ue,{bad:d.s.state==="alarm"},d.s.state==="alarm"?"正在报警。把温度降到 29 度，它不会停，要到 28 度。这段差距叫回差，防止在临界点反复响。":d.s.state==="pending"?"超过 30 度了，先等 10 秒确认，避免一阵热风就误报。":"把温度拖到 30 度以上试试。",!a&&"断网时读数先存在本机，恢复后一次补发。"))}function N2(){let[e,t]=(0,Q.useState)(10),[a,r]=(0,Q.useState)(1),i=e*a,n=1e3/(2*Math.PI*i),s=i*6;return l.createElement(l.Fragment,null,l.createElement(pt,{name:"电阻",value:e,set:t,min:1,max:100,show:e+" kΩ"}),l.createElement(Xt,{name:"电容",value:a,set:r,items:[[.1,"0.1 μF"],[1,"1 μF"],[10,"10 μF"],[100,"100 μF"]]}),l.createElement(mt,{label:"电容充电曲线",unit:"毫秒",end:s,traces:[{n:"电容电压",max:3.3,pts:Array.from({length:61},(c,h)=>[s*h/60,3.3*(1-Math.exp(-h/10))]),at:[{v:3.3*.632,t:"63.2%，用时 1τ"},{v:3.3*.95,t:"95%，用时 3τ"}]}]}),l.createElement(Ue,null,"τ = ",e," kΩ × ",a," μF = ",+i.toFixed(2)," 毫秒，大约 ",+(i*5).toFixed(1)," 毫秒充满。用作低通滤波时，截止频率约 ",n>=10?n.toFixed(0):n.toFixed(2)," 赫兹，比它快的变化会被削弱。"))}var z2=[["A",90,"电源脚"],["B",235,"引脚"],["C",360,"电阻前"],["D",505,"灯正极"],["E",640,"灯负极"]];function S2(){let e=f=>{let y=ka.filter(x=>x.id!==f);return y[Math.floor(Math.random()*y.length)].id},[t,a]=(0,Q.useState)("wire"),[r,i]=(0,Q.useState)([]),[n,s]=(0,Q.useState)(""),[c,h]=(0,Q.useState)({n:0,ok:0});(0,Q.useEffect)(()=>{a(e())},[]);let d=ka.find(f=>f.id===t),o=r[r.length-1],m=o?Nn(t,o):null,u=n===t,p=()=>{a(e(t)),i([]),s("")};return l.createElement("div",null,l.createElement("svg",{className:"sch",viewBox:"0 0 800 210",role:"group","aria-label":"不亮的指示灯电路，有五个测量点"},l.createElement("rect",{className:"chip",x:"60",y:"40",width:"150",height:"80",rx:"4"}),l.createElement("text",{x:"135",y:"75"},"单片机"),l.createElement("text",{className:"s",x:"135",y:"97"},"程序让引脚输出高"),l.createElement("path",{className:"w",d:"M210 80H385M475 80H545M595 80H690V120"}),l.createElement("rect",{className:"part",x:"385",y:"65",width:"90",height:"30",rx:"2"}),l.createElement("text",{x:"430",y:"85"},"330 Ω"),l.createElement("path",{className:"led off",d:"M550 62V98L590 80zM590 62V98"}),l.createElement("path",{className:"w",d:"M670 120H710M677 127H703M684 134H696"}),z2.map(([f,y,x])=>{let g=f==="A"?40:80;return l.createElement("g",{key:f,className:"pt"+(o===f?" on":""),role:"button",tabIndex:0,"aria-label":`量 ${f}，${x}`,onClick:()=>i(w=>[...w,f]),onKeyDown:w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),i(z=>[...z,f]))}},l.createElement("circle",{cx:y,cy:g,r:"13"}),l.createElement("text",{x:y,y:g+5},f),l.createElement("text",{className:"s",x:y,y:g+(f==="A"?-20:34)},x))}),l.createElement("g",{className:"dmm"},l.createElement("rect",{x:"300",y:"140",width:"200",height:"60",rx:"6"}),l.createElement("text",{x:"400",y:"180"},m===null?"----":m.toFixed(2)+" V"))),l.createElement("p",{className:"hint"},"灯应该亮，但是没亮。黑表笔已经接地，点 A 到 E 测电压。已测 ",r.length," 次",r.length>0&&"："+[...new Set(r)].map(f=>`${f}=${Nn(t,f).toFixed(2)}`).join("，")),l.createElement("fieldset",{className:"guess",disabled:!!n},l.createElement("legend",null,"故障是什么？"),ka.map(f=>l.createElement("button",{key:f.id,className:"btn"+(n&&f.id===t?" yes":n===f.id?" no":""),onClick:()=>{s(f.id),h(y=>({n:y.n+1,ok:y.ok+ +(f.id===t)}))}},f.n))),n&&l.createElement(Ue,{bad:!u},u?`对了，用了 ${r.length} 次测量。`:`不对，是“${d.n}”。`,d.fix,"。",u&&r.length>4&&"试试先量中间的 C 点，一次就能排除一半。"," ",l.createElement("button",{className:"btn main",onClick:p},"换一个故障")),c.n>0&&l.createElement("p",{className:"hint"},"做了 ",c.n," 题，对 ",c.ok," 题。"))}var ul=[{id:"pwm",n:"PWM 调光",one:"用开和关的比例控制亮度",C:y2,link:"hw-modules",code:`from machine import Pin, PWM

led = PWM(Pin(2), freq=1000)
led.duty_u16(65535 * 40 // 100)   # 占空比 40%`},{id:"button",n:"按键消抖",one:"为什么按一次会触发好几次",C:x2,link:"hw-modules",code:`# 电平一变就重新计时，稳定超过 25 毫秒才承认
if v != self.last:
    self.last, self.at = v, now
elif v != self.stable and time.ticks_diff(now, self.at) > 25:
    self.stable = v
    return v == 0`},{id:"uart",n:"串口",one:"波特率不一致为什么会乱码",C:v2,link:"exam-mcu",code:`from machine import UART

u = UART(1, baudrate=9600, tx=17, rx=16)   # 两边 TX 和 RX 要交叉接
u.write("Hi")`},{id:"i2c",n:"I2C 总线",one:"看清地址、应答和上拉电阻",C:w2,link:"hw-modules",code:`from machine import I2C, Pin

i2c = I2C(0, scl=Pin(22), sda=Pin(21), freq=100_000)
print([hex(a) for a in i2c.scan()])          # 第一步永远是扫地址
print(i2c.readfrom_mem(0x76, 0xD0, 1))   # BMP280 的编号寄存器，应读到 0x58`},{id:"sonar",n:"超声波测距",one:"声音的来回时间变成距离",C:E2,link:"arduino-car",code:`us = time_pulse_us(echo, 1, 30000)      # 必须给超时
cm = us / 58 if us > 0 else None        # 没有回波不能当成 0`},{id:"servo",n:"舵机",one:"脉冲宽度决定角度",C:b2,link:"hw-modules",code:`servo = PWM(Pin(13), freq=50)
servo.duty_ns(1_500_000)      # 1.5 毫秒，中间位置`},{id:"bridge",n:"H 桥驱动电机",one:"四个开关怎样让电机正反转",C:k2,link:"arduino-car",code:`digitalWrite(IN1, speed > 0);   // 方向
digitalWrite(IN2, speed < 0);
analogWrite(PWM_PIN, abs(speed)); // 速度`},{id:"filter",n:"读数滤波",one:"平均和中位数各适合什么",C:$2,link:"esp32-station",code:`self.buf.append(x)
if len(self.buf) > 5:
    self.buf.pop(0)
return sorted(self.buf)[len(self.buf) // 2]`},{id:"station",n:"报警状态机",one:"延时确认、回差和断网补发",C:C2,link:"esp32-station",code:`if self.state == self.OK and temp >= self.high:
    self.state, self.since = self.PENDING, now
elif self.state == self.ALARM and temp <= self.low:
    self.state = self.OK`},{id:"rc",n:"RC 充电与滤波",one:"时间常数和截止频率",C:N2,link:"exam-mcu",code:`τ = R × C
V(t) = Vcc × (1 − e^(−t/τ))
f = 1 ÷ (2π R C)`}];function D2({id:e}){let t=ul.find(i=>i.id===e)??ul[0],{go:a}=Le(),r=Fe.get(t.link);return l.createElement("div",{className:"full"},l.createElement("header",{className:"card phead"},l.createElement("h1",null,"信号实验"),l.createElement("p",null,"固件与接线编辑请使用",l.createElement(F,{to:"/sim"},"仿真台"),"。本页按协议生成信号波形，支持串口与 I2C 解码。")),l.createElement("div",{className:"desk sim"},l.createElement("div",{className:"desk-list"},l.createElement("label",{className:"desk-pick"},"选择实验",l.createElement("select",{value:t.id,onChange:i=>a("/sim/"+i.target.value)},ul.map(i=>l.createElement("option",{key:i.id,value:i.id},i.n)))),l.createElement("div",{className:"desk-nav"},l.createElement("ul",null,ul.map(i=>l.createElement("li",{key:i.id},l.createElement("button",{"aria-current":i.id===t.id?"page":void 0,onClick:()=>a("/sim/"+i.id)},i.n)))))),l.createElement("section",{className:"sim-main","aria-label":t.n},l.createElement("h2",null,t.n,l.createElement("span",null,t.one)),l.createElement(t.C,{key:t.id}),l.createElement("div",{className:"sim-code"},l.createElement("p",null,l.createElement("b",null,t.id==="fault"?"排查顺序":t.id==="rc"?"公式":"对应的代码"),l.createElement(ye,{className:"link",text:t.code})),l.createElement("pre",null,t.code)),l.createElement("p",null,"详细讲解：",l.createElement(F,{to:(r.kind==="example"?"/x/":"/a/")+r.id,className:"lk"},r.title)))))}var Na=["浏览器","后端","数据库","后端","浏览器"],M2={none:{at:99,code:"200",user:"已发送"},net:{at:0,code:"没有状态码",user:"网络断开了。内容已保留，恢复后点这里重试"},auth:{at:1,code:"403",user:"你没有权限在这里留言，请换一个账号"},db:{at:2,code:"500",user:"服务器暂时出错，留言没有保存，请稍后再试"}};function A2(){let[e,t]=(0,he.useState)("none"),[a,r]=(0,he.useState)(-1),i=(0,he.useRef)(void 0),n=M2[e],s=a>=0&&a===n.at,c=a>=4;return(0,he.useEffect)(()=>()=>clearTimeout(i.current),[]),l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("button",{className:"btn",onClick:()=>{clearTimeout(i.current);let h=d=>{r(d),d<4&&d!==n.at&&(i.current=setTimeout(()=>h(d+1),520))};h(0)}},"发送一条留言"),l.createElement("div",{className:"seg",role:"group","aria-label":"模拟故障"},[["none","一切正常"],["net","断网"],["auth","没有权限"],["db","数据库出错"]].map(([h,d])=>l.createElement("button",{key:h,"aria-pressed":e===h,onClick:()=>{clearTimeout(i.current),t(h),r(-1)}},d)))),l.createElement("ol",{className:"trip"},Na.map((h,d)=>l.createElement("li",{key:d,className:d===a&&s?"bad":d<=a?"lit":""},l.createElement("b",null,h),l.createElement("span",null,["打包请求","检查权限","写入数据","组织响应","更新页面"][d])))),l.createElement("p",{className:"demo-say","aria-live":"polite"},a<0?"点发送，看这条留言走到哪里。":s?l.createElement(l.Fragment,null,"停在",Na[a],"。状态码：",n.code,"。用户应该看到：“",n.user,"”。"):c?l.createElement(l.Fragment,null,"走完全程。状态码：200。用户看到：“已发送”。"):`正在经过${Na[a]}……`))}var fl={lin:{n:"匀速",f:e=>e,say:"每格距离相同，看不出重量，像被传送带拖着走。"},io:{n:"缓入缓出",f:e=>e*e*(3-2*e),say:"两头密、中间疏，像有质量的东西启动再停下。"},out:{n:"快出慢停",f:e=>1-(1-e)**3,say:"开头疏、结尾密，反应干脆，适合界面里的进入动作。"},over:{n:"冲过头再回来",f:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,say:"越过终点再收回来，显得有弹性，用多了会轻浮。"}};function P2(){let[e,t]=(0,he.useState)("io"),[a,r]=(0,he.useState)(12),[i,n]=(0,he.useState)(0),s=(0,he.useRef)(0),c=(0,he.useMemo)(()=>Array.from({length:a+1},(o,m)=>fl[e].f(m/a)),[e,a]),h=o=>40+o*480,d=()=>{cancelAnimationFrame(s.current);let o=performance.now(),m=u=>{let p=Math.floor((u-o)/1e3*12);n(Math.min(a,p)),p<a&&(s.current=requestAnimationFrame(m))};s.current=requestAnimationFrame(m)};return(0,he.useEffect)(()=>()=>cancelAnimationFrame(s.current),[]),l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("button",{className:"btn",onClick:d},"播放"),l.createElement("div",{className:"seg",role:"group","aria-label":"间距类型"},Object.entries(fl).map(([o,m])=>l.createElement("button",{key:o,"aria-pressed":e===o,onClick:()=>{t(o),n(0)}},m.n))),l.createElement("label",{className:"slide"},"张数 ",a,l.createElement("input",{type:"range",min:4,max:24,value:a,onChange:o=>{r(+o.target.value),n(0)}}))),l.createElement("svg",{viewBox:"0 0 600 130",className:"demo-svg",role:"img","aria-label":`${fl[e].n}的间距图`},l.createElement("line",{x1:"40",x2:"560",y1:"100",y2:"100",className:"ax"}),c.map((o,m)=>l.createElement("g",{key:m},l.createElement("circle",{cx:h(o),cy:"55",r:"20",className:"ghost"}),l.createElement("line",{x1:h(o),x2:h(o),y1:"94",y2:"106",className:"ax"}))),l.createElement("circle",{cx:h(c[Math.min(i,a)]),cy:"55",r:"20",className:"ball"})),l.createElement("p",{className:"demo-say"},fl[e].say,"按每秒 12 张播放，刻度越稀，动得越快。"))}var Sn={a:{n:"只靠色相区分",bg:"#c98a78",sub:"#7fa06b",main:"#7c93c9"},b:{n:"明度也拉开",bg:"#e9dccb",sub:"#9fb08d",main:"#24386b"}};function O2(){let[e,t]=(0,he.useState)("a"),[a,r]=(0,he.useState)(!1),i=Sn[e];return l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("div",{className:"seg",role:"group","aria-label":"配色方案"},["a","b"].map(n=>l.createElement("button",{key:n,"aria-pressed":e===n,onClick:()=>t(n)},Sn[n].n))),l.createElement("label",{className:"tick"},l.createElement("input",{type:"checkbox",checked:a,onChange:n=>r(n.target.checked)}),"去掉颜色")),l.createElement("svg",{viewBox:"0 0 600 220",className:"demo-svg",style:{filter:a?"grayscale(1)":"none"},role:"img","aria-label":"山坡上的小屋和人物"},l.createElement("rect",{width:"600",height:"220",fill:i.bg}),l.createElement("path",{d:"M0 170 L140 80 L260 150 L390 70 L600 165 V220 H0Z",fill:i.sub}),l.createElement("g",{fill:i.main},l.createElement("path",{d:"M388 128l44-34 44 34v46h-88z"}),l.createElement("circle",{cx:"300",cy:"140",r:"9"}),l.createElement("path",{d:"M291 150h18l5 34h-28z"}))),l.createElement("p",{className:"demo-say"},a?e==="a"?"去色后，小屋和人融进了山里。明度没有拉开，颜色再漂亮也托不住主角。":"去色后主角依然清楚。明暗关系已经把画面立住了。":"先勾选“去掉颜色”，再比较两种配色。"))}function R2(){let[e,t]=(0,he.useState)(20),[a,r]=(0,he.useState)(!1),[i,n]=(0,he.useState)(1),s=(0,he.useMemo)(()=>{let o=i*9301+49297,m=()=>(o=o*16807%2147483647)/2147483647;return m(),m(),Array.from({length:200},()=>Array.from({length:e},m))},[e,i]),c=a?.05/e:.05,h=s.filter(o=>o.some(m=>m<c)).length,d=Math.round(h/200*100);return l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("button",{className:"btn",onClick:()=>n(o=>o+1)},"重做 200 次实验"),l.createElement("label",{className:"slide"},"每次检验 ",e," 个指标",l.createElement("input",{type:"range",min:1,max:40,value:e,onChange:o=>t(+o.target.value)})),l.createElement("label",{className:"tick"},l.createElement("input",{type:"checkbox",checked:a,onChange:o=>r(o.target.checked)}),"做多重比较校正")),l.createElement("div",{className:"noise",role:"img","aria-label":`200 次实验中有 ${h} 次出现假阳性`},s.map((o,m)=>l.createElement("i",{key:m,className:o.some(u=>u<c)?"hot":""}))),l.createElement("p",{className:"demo-say"},"这里的所有指标其实都没有真实差别，但 ",d,"% 的实验至少碰出了一个“显著”。",a?"校正之后，误报回到了 5% 左右。":"指标越多，越容易碰巧。试试勾选校正。"))}function _2(){let[e,t]=(0,he.useState)(5),[a,r]=(0,he.useState)(10),[i,n]=(0,he.useState)(20),s=e/(a+i),c=s*i,h=s*s*a,d=c>3.3;return l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("label",{className:"slide"},"输入 ",e.toFixed(1)," V",l.createElement("input",{type:"range",min:3,max:12,step:.5,value:e,onChange:o=>t(+o.target.value)})),l.createElement("label",{className:"slide"},"上电阻 ",a," kΩ",l.createElement("input",{type:"range",min:1,max:50,value:a,onChange:o=>r(+o.target.value)})),l.createElement("label",{className:"slide"},"下电阻 ",i," kΩ",l.createElement("input",{type:"range",min:1,max:50,value:i,onChange:o=>n(+o.target.value)}))),l.createElement("svg",{viewBox:"0 0 600 170",className:"demo-svg",role:"img","aria-label":`输出电压 ${c.toFixed(2)} 伏`},l.createElement("g",{className:"wire"},l.createElement("path",{d:"M60 40H230M290 40H350V60M350 110V130H60"}),l.createElement("rect",{x:"230",y:"30",width:"60",height:"20"}),l.createElement("rect",{x:"340",y:"60",width:"20",height:"50"}),l.createElement("path",{d:"M350 50H470"})),l.createElement("circle",{cx:"350",cy:"50",r:"4",className:"dot"}),l.createElement("text",{x:"60",y:"28"},e.toFixed(1)," V"),l.createElement("text",{x:"235",y:"20"},a," kΩ"),l.createElement("text",{x:"372",y:"90"},i," kΩ"),l.createElement("text",{x:"482",y:"56",className:d?"hot":""},c.toFixed(2)," V"),l.createElement("text",{x:"60",y:"152"},"地")),l.createElement("p",{className:"demo-say"},"电流 ",s.toFixed(2)," mA，上电阻发热 ",h.toFixed(2)," mW。",d?"输出超过 3.3 V，会损坏多数 3.3 V 单片机的引脚。把下电阻调小。":"输出在 3.3 V 以内，可以接到 3.3 V 单片机的模拟引脚。"))}function j2(){let{three:e}=ve(),t=(0,he.useRef)(null),a=(0,he.useRef)(null),[r,i]=(0,he.useState)({n:200,inst:!1,light:!0,loop:!1}),[n,s]=(0,he.useState)({calls:0,frames:0}),[c,h]=(0,he.useState)("");(0,he.useEffect)(()=>{let o=!1,m=()=>{};return e().then(u=>{if(o||!t.current)return;let p=t.current,f;try{f=new u.WebGLRenderer({antialias:!0})}catch{h("这台设备打不开三维画面，不影响阅读正文。");return}f.setPixelRatio(Math.min(devicePixelRatio,2)),p.appendChild(f.domElement);let y=new u.Scene,x=new u.PerspectiveCamera(45,2,.1,100),g=new u.BoxGeometry(.5,.5,.5),w=new u.MeshStandardMaterial({color:"#2f6fed"});y.background=new u.Color("#eef1f5");let z=new u.DirectionalLight("#ffffff",2),D=new u.HemisphereLight("#ffffff","#8d99ae",1.2);z.position.set(3,5,2),y.add(z,D);let C=new u.Group,S=.6,b=0,M=0,j=!1,A=null;y.add(C);let V=()=>{b=0,M++,x.position.set(Math.sin(S)*9,5.5,Math.cos(S)*9),x.lookAt(0,0,0),f.render(y,x),s({calls:f.info.render.calls,frames:M}),j&&P()},P=()=>{b||(b=requestAnimationFrame(V))},B=(ne,v)=>[(ne%v-(v-1)/2)*.8,0,(Math.floor(ne/v)-(v-1)/2)*.8];a.current={set(ne){y.remove(C),C.traverse(k=>{k.isInstancedMesh&&k.dispose()}),C=new u.Group;let v=Math.ceil(Math.sqrt(ne.n));if(ne.inst){let k=new u.InstancedMesh(g,w,ne.n),R=new u.Matrix4;for(let O=0;O<ne.n;O++)k.setMatrixAt(O,R.makeTranslation(...B(O,v)));C.add(k)}else for(let k=0;k<ne.n;k++){let R=new u.Mesh(g,w);R.position.set(...B(k,v)),C.add(R)}C.scale.setScalar(Math.min(1,9/(v*.8))),y.add(C),z.visible=D.visible=ne.light,j=ne.loop,P()}};let Y=new ResizeObserver(()=>{let ne=p.clientWidth,v=p.clientHeight;!ne||!v||(f.setSize(ne,v),x.aspect=ne/v,x.updateProjectionMatrix(),P())});Y.observe(p);let ke=f.domElement;ke.onpointerdown=ne=>{A=ne.clientX,ke.setPointerCapture(ne.pointerId)},ke.onpointermove=ne=>{A!==null&&(S-=(ne.clientX-A)*.01,A=ne.clientX,P())},ke.onpointerup=ke.onpointercancel=()=>{A=null},a.current.set(r),m=()=>{j=!1,cancelAnimationFrame(b),Y.disconnect(),g.dispose(),w.dispose(),f.dispose(),ke.remove(),a.current=null}}).catch(()=>h("三维库没有加载成功，请检查网络后刷新。")),()=>{o=!0,m()}},[e]);let d=o=>{let m={...r,...o};i(m),a.current?.set(m)};return l.createElement("div",null,l.createElement("div",{className:"demo-ctl"},l.createElement("label",{className:"slide"},"方块数量 ",r.n,l.createElement("input",{type:"range",min:1,max:1e3,value:r.n,onChange:o=>d({n:+o.target.value})})),l.createElement("label",{className:"tick"},l.createElement("input",{type:"checkbox",checked:r.inst,onChange:o=>d({inst:o.target.checked})}),"使用 InstancedMesh"),l.createElement("label",{className:"tick"},l.createElement("input",{type:"checkbox",checked:r.light,onChange:o=>d({light:o.target.checked})}),"开灯"),l.createElement("label",{className:"tick"},l.createElement("input",{type:"checkbox",checked:r.loop,onChange:o=>d({loop:o.target.checked})}),"不停重画")),c?l.createElement("p",{className:"demo-say"},c):l.createElement("div",{className:"stage",ref:t,role:"img","aria-label":"可以左右拖动旋转的方块阵列"}),l.createElement("p",{className:"demo-say"},"每帧绘制 ",n.calls," 次，已画 ",n.frames," 帧。勾选 InstancedMesh，看绘制次数怎样变化；关灯会全黑；勾选“不停重画”，画面没变，帧数却一直涨。"))}var F2={request:A2,animate:P2,value:O2,stats:R2,circuit:_2,three:j2,fault:S2};function Dn({id:e,body:t}){let a=Fe.get(e),r=h1.get(a.column),i=ha(a.column),n=i.findIndex(x=>x.id===e),s=i[n-1],c=i[n+1],[h,d]=v0(),[o,m]=(0,sn.useState)(""),u=t.demo?F2[t.demo]:void 0,p=[...t.diagram?[{id:"dia",level:2,text:"架构图"}]:[],...t.toc,...t.walk?[{id:"order",level:2,text:"按什么顺序写"},{id:"lines",level:2,text:"逐行读关键源码"}]:[],...t.quiz?[{id:"quiz",level:2,text:`自测题（${t.quiz.length} 道）`}]:[]];(0,sn.useEffect)(()=>{let x=()=>{let g="";for(let w of document.querySelectorAll("#dia,.md h2[id],.md h3[id],#order,#lines,#quiz"))w.getBoundingClientRect().top<110&&(g=w.id);m(g||t.toc[0]?.id||"")};return x(),addEventListener("scroll",x,{passive:!0}),()=>removeEventListener("scroll",x)},[e,t.toc]);let f=x=>{document.getElementById(x)?.scrollIntoView(),m(x)},y=()=>l.createElement("ul",null,p.map(x=>l.createElement("li",{key:x.id,className:"t"+x.level},l.createElement("button",{"aria-current":o===x.id?"location":void 0,onClick:()=>f(x.id)},x.text))));return l.createElement("div",{className:"cols art"+(t.steps?" withsteps":"")},l.createElement("aside",{className:"side left"},l.createElement("div",{className:"card stick"},l.createElement("h2",null,l.createElement(F,{to:"/c/"+r.id},r.name)),l.createElement("ul",null,i.map(x=>l.createElement("li",{key:x.id},l.createElement(F,{to:dt(x),"aria-current":x.id===e?"page":void 0},x.title)))))),l.createElement("article",{className:"card post"},l.createElement("h1",null,a.title),l.createElement("div",{className:"info"},l.createElement("span",{className:"kind"},da[a.kind]),l.createElement("span",null,"更新于 ",t.updated),l.createElement("span",null,a.words," 字"),a.kind==="tutorial"&&l.createElement("span",null,"难度：",a.level),l.createElement("span",null,"专栏：",l.createElement(F,{to:"/c/"+r.id},r.name))),a.kind==="tutorial"&&l.createElement("p",{className:"abs"},l.createElement("b",null,"摘要："),a.summary),l.createElement("details",{className:"mtoc"},l.createElement("summary",null,"文章目录"),l.createElement(y,null)),t.steps&&l.createElement(En,{steps:t.steps}),u&&l.createElement("section",{className:"demo","aria-label":"互动演示"},l.createElement("h2",null,"动手试试"),l.createElement(u,null)),t.info&&l.createElement(Zs,{i:t.info,title:a.title,repo:t.sources[0]?.u}),t.diagram&&l.createElement(yn,{d:t.diagram,name:a.title,repo:t.sources[0]?.u}),l.createElement(ga,{html:t.html}),t.walk&&l.createElement(s2,{w:t.walk,repo:t.sources[0]?.u}),t.terms&&t.terms.length>2&&l.createElement(r2,{id:e,terms:t.terms}),t.quiz&&l.createElement(e2,{id:e,questions:t.quiz}),t.sources.length>0&&l.createElement("section",{className:"src"},l.createElement("h2",null,"参考来源"),l.createElement("p",null,"本文由以下资料归纳改写，代码另行编写。"),l.createElement("ul",null,t.sources.map(x=>l.createElement("li",{key:x.u},l.createElement("a",{href:x.u,target:"_blank",rel:"noreferrer"},x.n),l.createElement("span",null,"许可：",x.l),l.createElement("span",null,"用途：",x.w))))),l.createElement("div",{className:"end"},l.createElement("button",{className:h[e]?"btn":"btn main",onClick:()=>d(x=>({...x,[e]:!x[e]}))},h[e]?"已学完，点此取消":"标记为学完")),l.createElement("nav",{className:"pn","aria-label":"前后文章"},s?l.createElement(F,{to:dt(s)},l.createElement("span",null,"上一篇"),s.title):l.createElement("i",null),c?l.createElement(F,{to:dt(c)},l.createElement("span",null,"下一篇"),c.title):l.createElement("i",null))),l.createElement("aside",{className:"side right"},l.createElement("div",{className:"card stick"},t.steps&&l.createElement(wn,{steps:t.steps,now:o,toc:t.toc}),l.createElement("h2",null,"目录"),l.createElement(y,null))))}E();var Re=J(ee());E();var I2=e=>e.charCodeAt(0)>255?15:8.4,za=e=>e.kind==="choice"?`${e.text}：${e.options?.[e.pick??0]?.name??"未定"}`:e.text;function B2(e){let t=[],a="",r=0,i=0;for(let n of e.match(/[A-Za-z0-9.+#/-]+|\s|./gu)??[""]){let s=[...n].reduce((c,h)=>c+I2(h),0);r+s>190&&a&&!/^[，。、：；）]$/.test(n)&&(t.push(a),i=Math.max(i,r),a="",r=0),!(!a&&n===" ")&&(a+=n,r+=s)}return t.push(a),i=Math.max(i,r),{lines:t,w:Math.ceil(i)+26,h:t.length*21+13}}function T2(e,t,a=!1){let r=[],i=new Map,n=(g,w,z,D)=>{let C={node:g,x:0,y:0,...B2(za(g)),depth:w,side:z,dir:1,parent:D,hidden:0};return r.push(C),t[g.id]?C.hidden=Sa(g)-1:i.set(C,g.children.map((S,b)=>n(S,w+1,w?z:b,C))),C},s=n(e,0,0),c=g=>{let w=i.get(g)??[];return w.length?Math.max(g.h,w.reduce((z,D)=>z+c(D)+10,0)):g.h},h=i.get(s)??[];if(a&&h.length>2){let g=h.reduce((D,C)=>D+c(C),0),w=0,z=D=>{D.dir=-1,(i.get(D)??[]).forEach(z)};h.forEach((D,C)=>{let S=c(D);C&&w+S/2>g/2&&z(D),w+=S})}let d=(g,w)=>{let z=[];r.forEach(b=>{b.depth&&b.dir===w&&(z[b.depth]=Math.max(z[b.depth]??0,b.w))});let D=[0,s.w+50];for(let b=2;b<=z.length;b++)D[b]=D[b-1]+(z[b-1]??0)+46;let C=0,S=b=>{b.x=w===1?D[b.depth]:s.w-D[b.depth]-b.w;let M=i.get(b)??[],j=C;if(M.length){if(M.forEach(S),b.y=(M[0].y+M[M.length-1].y+M[M.length-1].h)/2-b.h/2,b.y<j){let A=j-b.y,V=P=>{P.y+=A,(i.get(P)??[]).forEach(V)};M.forEach(V),b.y=j,C+=A}}else b.y=C;C=Math.max(C,b.y+b.h+10)+(b.depth===1?14:0)};return g.forEach(S),C},o=h.filter(g=>g.dir===1),m=h.filter(g=>g.dir===-1),u=d(o,1),p=d(m,-1),f=Math.max(u,p,s.h)/2;r.forEach(g=>{g.depth&&(g.y+=f-(g.dir===1?u:p)/2)}),s.y=f-s.h/2;let y=Math.min(...r.map(g=>g.x)),x=Math.min(...r.map(g=>g.y));return r.forEach(g=>{g.x-=y,g.y-=x}),{nodes:r,w:Math.max(...r.map(g=>g.x+g.w)),h:Math.max(...r.map(g=>g.y+g.h))}}var Sa=e=>1+e.children.reduce((t,a)=>t+Sa(a),0);function g1(e,t){if(e.id===t)return e;for(let a of e.children){let r=g1(a,t);if(r)return r}}function Mn(e,t,a){return e.id===t?a(e):{...e,children:e.children.map(r=>Mn(r,t,a)).filter(Boolean)}}function L2(e){let t=[`# ${e.title}`,"",e.one,""],a=(r,i)=>r.children.forEach(n=>{let s=n.kind==="choice"?n.options?.[n.pick??0]:void 0;t.push(`${"  ".repeat(i)}- ${n.kind==="limit"?"注意：":""}${za(n)}${s?.why?`（${s.why}）`:""}${n.note?`：${n.note}`:""}`),a(n,i+1)});return a(e.root,0),t.join(`
`)}function G2(e){let t=[],a=[],r=[],i=(n,s)=>n.children.forEach(c=>{if(c.kind==="choice"){let h=c.options?.[c.pick??0];t.push(`- ${c.text}：${h?.name}。理由：${h?.why}。没有选：${c.options?.filter(d=>d!==h).map(d=>d.name).join("、")||"无"}`)}else if(c.kind==="limit")a.push(`- ${c.text}`);else if(!s.length){let h=c.children.filter(d=>d.kind==="node").map(d=>d.text);h.length&&r.push(`- ${c.text}：${h.join("、")}`)}i(c,[...s,c.text])});return i(e.root,[]),[`我要做：${e.title}。${e.one}。`,"","模块",...r,"","已定的技术选择",...t.length?t:["- 还没有，请先给我三个方案比较"],"","现实约束，方案必须逐条回应",...a.length?a:["- 还没有列出，请先帮我找出最可能忽略的五条"],"","请按这个顺序来：","1. 先指出这张架构里矛盾、缺失或过度设计的地方，不要写代码。","2. 向我提问，直到能写出三条验收标准和明确不做的事。","3. 选出最小的一条完整流程作为第一片，说明它经过哪些模块。","4. 我确认后，只实现这一片，并用运行结果证明它满足验收标准。"].join(`
`)}var Ge=(e,t,a="node",r=[])=>({id:e,text:t,kind:a,children:r}),V2={id:"blank",title:"我的工程",group:"我的",one:"从空白开始，先写目标，再长出模块",root:Ge("r","我的工程","root",[Ge("r-0","目标","node",[Ge("r-0-0","给谁用"),Ge("r-0-1","怎样算做好"),Ge("r-0-2","明确不做")]),Ge("r-1","界面"),Ge("r-2","数据"),Ge("r-3","规则"),Ge("r-4","上线与维护"),Ge("r-5","现实特点","node",[Ge("r-5-0","写下最可能出事的三件事","limit")])])},y1=[...L.maps,V2],An=[...new Set(y1.map(e=>e.group))];function H2({id:e}){let t=y1.find(a=>a.id===e)??y1[0];return l.createElement("div",{className:"full"},l.createElement(rt,{title:"工程选型图",lead:"选择工程类型，查看各模块的依赖和可替换方案。"}),l.createElement(q2,{key:t.id,base:t}))}function q2({base:e}){let{go:t}=Le(),[a,r]=pe("atlas:"+e.id,null),i=a??e.root,n={...e,title:i.text,root:i},[s,c]=(0,Re.useState)("r"),[h,d]=(0,Re.useState)({}),[o,m]=(0,Re.useState)("map"),[u,p]=(0,Re.useState)(!1),f=g1(i,s)??i,y=(g,w)=>{let z=Mn(i,g,w);z&&r(z)},x=g=>{let w=f.id+"-n"+Date.now().toString(36);y(f.id,z=>({...z,children:[...z.children,Ge(w,g==="limit"?"新的约束":"新节点",g)]})),d(z=>({...z,[f.id]:!1})),c(w)};return l.createElement("div",{className:"desk"},l.createElement("div",{className:"desk-list"},l.createElement("label",{className:"desk-pick"},"选择工程",l.createElement("select",{value:e.id,onChange:g=>t("/atlas/"+g.target.value)},An.map(g=>l.createElement("optgroup",{key:g,label:g},y1.filter(w=>w.group===g).map(w=>l.createElement("option",{key:w.id,value:w.id},w.title)))))),l.createElement("div",{className:"desk-nav"},An.map(g=>l.createElement("div",{key:g},l.createElement("h2",null,g),l.createElement("ul",null,y1.filter(w=>w.group===g).map(w=>l.createElement("li",{key:w.id},l.createElement("button",{"aria-current":w.id===e.id?"page":void 0,onClick:()=>t("/atlas/"+w.id)},w.title)))))))),l.createElement("section",{className:"desk-main","aria-label":n.title},l.createElement("div",{className:"desk-bar"},l.createElement("p",null,l.createElement("b",null,n.title),l.createElement("span",null,e.one)),l.createElement("div",{className:"seg",role:"group","aria-label":"显示方式"},l.createElement("button",{"aria-pressed":o==="map",onClick:()=>m("map")},"导图"),l.createElement("button",{"aria-pressed":o==="list",onClick:()=>m("list")},"大纲"))),o==="map"?l.createElement(Pn,{root:i,sel:s,setSel:c,fold:h,setFold:d}):l.createElement("div",{className:"outline"},l.createElement(Da,{n:i,sel:s,setSel:c})),l.createElement("ul",{className:"legend"},l.createElement("li",{className:"k-choice"},"需要你选择"),l.createElement("li",{className:"k-limit"},"现实约束"),l.createElement("li",{className:"k-node"},"组成部分，点小圆点收起"))),l.createElement("aside",{className:"desk-side","aria-label":"节点详情"},l.createElement("label",{className:"field"},"名称",l.createElement("input",{value:f.text,onChange:g=>y(f.id,w=>({...w,text:g.target.value}))})),f.kind==="choice"&&l.createElement("fieldset",{className:"opts"},l.createElement("legend",null,"选一个，理由会写进导出的提示词"),f.options?.map((g,w)=>l.createElement("label",{key:w,className:(f.pick??0)===w?"on":""},l.createElement("input",{type:"radio",name:"o"+f.id,checked:(f.pick??0)===w,onChange:()=>y(f.id,z=>({...z,pick:w}))}),l.createElement("span",null,l.createElement("b",null,g.name),g.why)))),f.kind==="limit"&&l.createElement("p",{className:"hint"},"这是现实约束，导出的提示词会要求 AI 逐条回应它。"),f.kind!=="choice"&&l.createElement("label",{className:"field"},"说明",l.createElement("textarea",{rows:3,value:f.note??"",placeholder:"为什么需要它，有什么要注意",onChange:g=>y(f.id,w=>({...w,note:g.target.value}))})),l.createElement("div",{className:"acts"},l.createElement("button",{className:"btn",onClick:()=>x("node")},"加下级"),l.createElement("button",{className:"btn",onClick:()=>x("limit")},"加约束"),f.id!=="r"&&l.createElement("button",{className:"btn",onClick:()=>{let g=f.id.slice(0,f.id.lastIndexOf("-"));y(f.id,()=>null),c(g1(i,g)?g:"r")}},"删除",f.children.length?`（含 ${Sa(f)-1} 个下级）`:"")),l.createElement("div",{className:"export"},l.createElement("h2",null,"导出"),l.createElement(ye,{className:"btn main",text:()=>G2(n)},"复制为提示词"),l.createElement(ye,{className:"btn",text:()=>L2(n)},"复制为 Markdown"),a&&(u?l.createElement("p",{className:"hint"},"会丢掉你的全部改动。",l.createElement("button",{className:"link",onClick:()=>{r(null),p(!1),c("r")}},"确定恢复"),l.createElement("button",{className:"link",onClick:()=>p(!1)},"不恢复")):l.createElement("button",{className:"link",onClick:()=>p(!0)},"恢复原图")),l.createElement("p",{className:"hint"},"改动自动保存在这台设备上。"))))}function Da({n:e,sel:t,setSel:a}){return l.createElement(l.Fragment,null,l.createElement("button",{className:"ol k-"+e.kind,"aria-pressed":t===e.id,onClick:()=>a(e.id)},za(e),e.note&&l.createElement("span",null,e.note)),e.children.length>0&&l.createElement("ul",null,e.children.map(r=>l.createElement("li",{key:r.id},l.createElement(Da,{n:r,sel:t,setSel:a})))))}function Pn({root:e,sel:t,setSel:a,fold:r,setFold:i}){let[n,s]=(0,Re.useState)(!0),{nodes:c,w:h,h:d}=(0,Re.useMemo)(()=>T2(e,r,n),[e,r,n]),o=(0,Re.useRef)(null),[m,u]=(0,Re.useState)({x:24,y:24,k:1}),p=(0,Re.useRef)(new Map),f=(0,Re.useRef)(0),[y,x]=(0,Re.useState)(!1),g=()=>{let b=o.current;if(!b)return;let M=b.getBoundingClientRect();if(!M.width)return;let j=Math.min((M.width-56)/h,(M.height-48)/d,1.15),A=Math.max(j,M.width<640?.8:.6),V=c[0],P=h*A<=M.width-40?(M.width-h*A)/2:n?M.width/2-(V.x+V.w/2)*A:18,B=d*A<=M.height-40?(M.height-d*A)/2:M.height/2-(V.y+V.h/2)*A;u({k:A,x:P,y:B})};(0,Re.useEffect)(()=>{let b=new ResizeObserver(([M])=>{let j=M.contentRect.width>=700;s(j),x(!0)});return b.observe(o.current),()=>b.disconnect()},[]),(0,Re.useEffect)(()=>{y&&g()},[y,n]);let w=(b,M,j)=>u(A=>{let V=o.current.getBoundingClientRect(),P=M??V.width/2,B=j??V.height/2,Y=Math.min(2,Math.max(.25,A.k*b));return{k:Y,x:P-(P-A.x)*Y/A.k,y:B-(B-A.y)*Y/A.k}});(0,Re.useEffect)(()=>{let b=o.current,M=j=>{if(!j.ctrlKey&&!j.metaKey)return;j.preventDefault();let A=b.getBoundingClientRect();w(Math.exp(-j.deltaY*.01),j.clientX-A.left,j.clientY-A.top)};return b.addEventListener("wheel",M,{passive:!1}),()=>b.removeEventListener("wheel",M)},[]);let z=b=>{p.current.set(b.pointerId,{x:b.clientX,y:b.clientY}),f.current=0},D=b=>{let M=p.current,j=M.get(b.pointerId);if(!j)return;let A={x:b.clientX,y:b.clientY},V=o.current.getBoundingClientRect();if(M.size===2){let P=[...M.entries()].find(([ke])=>ke!==b.pointerId)[1],B=Math.hypot(j.x-P.x,j.y-P.y),Y=Math.hypot(A.x-P.x,A.y-P.y);B>0&&w(Y/B,(A.x+P.x)/2-V.left,(A.y+P.y)/2-V.top)}else{let P=A.x-j.x,B=A.y-j.y;if(f.current+=Math.abs(P)+Math.abs(B),f.current>4){try{o.current.setPointerCapture(b.pointerId)}catch{}u(Y=>({...Y,x:Y.x+P,y:Y.y+B}))}}M.set(b.pointerId,A)},C=b=>{p.current.delete(b.pointerId)},S=b=>`mn k-${b.node.kind} dp${Math.min(b.depth,3)} ${b.dir===-1?" left":""}`;return l.createElement("div",{className:"canvas",ref:o,onPointerDown:z,onPointerMove:D,onPointerUp:C,onPointerCancel:C},l.createElement("div",{className:"plane",style:{transform:`translate(${m.x}px,${m.y}px) scale(${m.k})`,width:h,height:d}},l.createElement("svg",{width:h,height:d,"aria-hidden":"true"},c.map(b=>{let M=b.parent;if(!M)return null;let j=b.dir,A=j===1?M.x+M.w:M.x,V=M.y+M.h/2,P=j===1?b.x:b.x+b.w,B=b.y+b.h/2,Y=P-23*j;return l.createElement("path",{key:b.node.id,className:`e${Math.min(b.depth,3)}`,d:`M${A} ${V}H${Y-12*j}C${Y} ${V} ${Y} ${B} ${P} ${B}`})})),c.map(b=>l.createElement("div",{key:b.node.id,className:S(b),style:{left:b.x,top:b.y,width:b.w,height:b.h}},l.createElement("button",{"aria-pressed":t===b.node.id,onClick:()=>{f.current<=4&&a(b.node.id)}},b.lines.map((M,j)=>l.createElement("span",{key:j},M))),b.node.children.length>0&&b.depth>0&&l.createElement("button",{className:"fold","aria-label":r[b.node.id]?"展开":"收起",onClick:()=>i(M=>({...M,[b.node.id]:!M[b.node.id]}))},b.hidden||"")))),l.createElement("div",{className:"zoom",onPointerDown:b=>b.stopPropagation()},l.createElement("button",{"aria-label":"缩小",onClick:()=>w(.8)},"−"),l.createElement("button",{onClick:g},"适应"),l.createElement("button",{"aria-label":"放大",onClick:()=>w(1.25)},"+")))}E(),E();var Uc=J(ee());function On({a:e,done:t,showColumn:a=!0}){let{shot:r}=ve();return l.createElement("li",{className:"item"+(e.cover?" pic-r":"")},e.cover&&l.createElement(F,{to:dt(e),className:"cov"},l.createElement("img",{src:r(e.cover),alt:e.title,loading:"lazy"})),l.createElement("h3",null,l.createElement(F,{to:dt(e)},e.title)),l.createElement("p",null,e.summary),l.createElement("div",{className:"meta"},a&&l.createElement(F,{to:"/c/"+e.column},h1.get(e.column).name),(e.kind==="tutorial"||e.kind==="example")&&l.createElement("span",null,e.level),l.createElement("span",null,e.lines?`${e.lines} 行代码`:`${e.words} 字`),e.tags.map(i=>l.createElement("span",{className:"tag",key:i},i)),t&&l.createElement("span",{className:"ok"},"已学完")))}function U2({id:e}){let[t]=v0(),a=e?h1.get(e):void 0;if(!a)return l.createElement("div",{className:"narrow"},l.createElement(rt,{title:"全部专栏",lead:"技术与创作文章索引。"}),l.createElement("ul",{className:"columns"},L.columns.map(i=>{let n=ha(i.id);return l.createElement("li",{className:"card",key:i.id},l.createElement("h2",null,l.createElement(F,{to:"/c/"+i.id},i.name)),l.createElement("p",null,i.brief),l.createElement("ul",null,n.slice(0,4).map(s=>l.createElement("li",{key:s.id},l.createElement(F,{to:dt(s)},s.title)))),l.createElement(F,{className:"all",to:"/c/"+i.id},"全部 ",n.length," 篇"))})));let r=ha(a.id);return l.createElement("div",{className:"cols col"},l.createElement("aside",{className:"card side"},l.createElement("h2",null,"专栏"),l.createElement("ul",null,L.columns.map(i=>l.createElement("li",{key:i.id},l.createElement(F,{to:"/c/"+i.id,"aria-current":i.id===a.id?"page":void 0},i.name))))),l.createElement("div",null,l.createElement(rt,{title:a.name,lead:a.brief}),l.createElement(Editorial.Strip,{D:F,id:a.id}),["tutorial","example","case","note"].map(i=>{let n=r.filter(s=>s.kind===i);return n.length>0&&l.createElement("section",{className:"card block",key:i},l.createElement("h2",null,da[i]),l.createElement("ul",{className:"list"},n.map(s=>l.createElement(On,{key:s.id,a:s,done:t[s.id],showColumn:!1}))))})))}E();var x1=J(ee()),Rn={domain:"web",title:"",one:"",l1:"",l2:"",l3:"",check:"",prompt:"",breaks:"",source:"",author:""},_n=[{k:"title",n:"主题名称",ph:"表单校验",min:2,max:40},{k:"one",n:"一句话说明",ph:"让错误在提交之前就被发现",min:4,max:80},{k:"l1",n:"先弄懂",ph:"用打比方或日常经验，说清它是什么",min:10,max:1200,rows:3},{k:"l2",n:"怎么选、怎么定",ph:"什么情况下选什么，理由是什么",min:10,max:1200,rows:3},{k:"l3",n:"出了问题怎么查",ph:"出问题时先看哪里，常见的错在哪",min:10,max:1200,rows:3},{k:"check",n:"过关标准",ph:"学会的人能做到什么",min:4,max:200},{k:"prompt",n:"需求说明",ph:"做一个……",min:10,max:1200,rows:3},{k:"breaks",n:"故意弄坏哪里",ph:"绕过前端，直接请求接口",min:4,max:300},{k:"source",n:"资料来源（选填）",ph:"官方文档或论文的链接",min:0,max:500},{k:"author",n:"署名（选填）",ph:"不填则显示匿名",min:0,max:40}],W2=e=>["- id: 请起一个英文编号",...[["title",e.title],["one",e.one],["l1",e.l1],["l2",e.l2],["l3",e.l3],["pass",e.check]].map(([t,a])=>`  ${t}: ${JSON.stringify(a)}`),"  vc:",`    name: ${JSON.stringify(e.title+"示例")}`,`    prompt: ${JSON.stringify(e.prompt)}`,`    break: ${JSON.stringify(e.breaks)}`,"  next: []",`# 专栏 ${e.domain}  来源 ${e.source||"未填"}  作者 ${e.author||"匿名"}`].join(`
`);function Wc(){let e=ve(),[t,a]=pe("entry",Rn),[r,i]=(0,x1.useState)(!1),[n,s]=(0,x1.useState)(""),[c,h]=(0,x1.useState)(""),[d,o]=(0,x1.useState)([]);(0,x1.useEffect)(()=>{e.published().then(o).catch(()=>o([]))},[e]);let m=p=>{let f=t[p.k].trim().length;return f<p.min?f?`再写 ${p.min-f} 个字`:"这一项必填":f>p.max?`超出 ${f-p.max} 个字`:""},u=async()=>{i(!0),h("");let p=_n.find(m);if(p){document.getElementById("f-"+p.k)?.focus();return}s("run");try{await e.submit({...t,author:t.author.trim()||"匿名"}),s("ok"),a(Rn),i(!1)}catch(f){s(""),h(f.message)}};return l.createElement("div",{className:"narrow"},l.createElement(rt,{title:"投稿",lead:"按固定格式写一个知识点。提交后先审核再发布。"}),d.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"已发布的投稿"),l.createElement("ul",{className:"pub"},d.map(p=>l.createElement("li",{key:p.id},l.createElement("details",null,l.createElement("summary",null,l.createElement("b",null,p.title),l.createElement("span",null,p.one)),l.createElement("h3",null,"先弄懂"),l.createElement("p",null,p.l1),l.createElement("h3",null,"怎么选、怎么定"),l.createElement("p",null,p.l2),l.createElement("h3",null,"出了问题怎么查"),l.createElement("p",null,p.l3),l.createElement("p",{className:"hint"},p.author,p.source&&`，来源：${p.source}`)))))),l.createElement("div",{className:"card pad form"},l.createElement("label",{className:"field"},"专栏",l.createElement("select",{value:t.domain,onChange:p=>a(f=>({...f,domain:p.target.value}))},L.columns.filter(p=>p.id!=="cases").map(p=>l.createElement("option",{key:p.id,value:p.id},p.name)))),_n.map(p=>{let f=r?m(p):"",y={id:"f-"+p.k,value:t[p.k],placeholder:p.ph,"aria-invalid":!!f,"aria-describedby":f?"e-"+p.k:void 0,onChange:x=>{s(""),a(g=>({...g,[p.k]:x.target.value}))}};return l.createElement("label",{className:"field",key:p.k},p.n,p.rows?l.createElement("textarea",{rows:p.rows,...y}):l.createElement("input",{...y}),f&&l.createElement("span",{className:"err",id:"e-"+p.k},f))}),l.createElement("div",{className:"acts"},e.full&&l.createElement("button",{className:"btn main",onClick:u,disabled:n==="run"},n==="run"?"正在提交":"提交审核"),l.createElement(ye,{className:e.full?"btn":"btn main",text:()=>W2(t)},"复制为内容文件")),l.createElement("p",{className:"hint","aria-live":"polite"},n==="ok"?"已提交，审核通过后会出现在这一页。":e.full?"草稿自动保存在这台设备上，提交后由管理员审核。":"这是预览版，草稿只保存在这台设备上。部署完整版后，投稿会进入审核队列。"),c&&l.createElement("p",{className:"err",role:"alert"},c)))}E();var Xc=J(ee());E();function jn(e){let t=new Map(e.map(s=>[s.id,s])),a=[],r=new Map,i="",n=s=>{if(!(i||r.get(s.id)===2)){if(r.get(s.id)===1){i=`“${s.n}”绕了一圈又依赖自己`;return}r.set(s.id,1);for(let c of s.dep){let h=t.get(c);h?n(h):i||(i=`“${s.n}”依赖了不存在的任务 ${c}`)}r.set(s.id,2),a.push(s)}};return e.forEach(n),i?{err:i}:{ok:a}}function Ma(e,t){let a=new Map,r=new Map;for(let s of e){let c=Math.max(0,...s.dep.map(h=>r.get(h)));a.set(s.id,c),r.set(s.id,c+t(s))}let i=Math.max(0,...r.values()),n=new Map;for(let s of[...e].reverse())n.set(s.id,Math.min(i,...e.filter(c=>c.dep.includes(s.id)).map(c=>n.get(c.id)-t(c))));return{end:i,rows:e.map(s=>({t:s,s:a.get(s.id),e:r.get(s.id),slack:Math.round((n.get(s.id)-r.get(s.id))*100)/100}))}}function X2(e,t){let{a,m:r,b:i}=e;if(i<=a)return a;let n=(r-a)/(i-a);return t<n?a+Math.sqrt(t*(i-a)*(r-a)):i-Math.sqrt((1-t)*(i-a)*(i-r))}function K2(e,t,a=5e3){let r=[],i=new Map;for(let s=0;s<a;s++){let c=new Map(e.map(d=>[d.id,X2(d,t())])),h=Ma(e,d=>c.get(d.id));r.push(h.end),h.rows.forEach(d=>{d.slack<1e-6&&i.set(d.t.id,(i.get(d.t.id)??0)+1)})}r.sort((s,c)=>s-c);let n=s=>r[Math.min(a-1,Math.floor(s*a))];return{p50:n(.5),p80:n(.8),p95:n(.95),within:s=>r.filter(c=>c<=s).length/a,crit:new Map([...i].map(([s,c])=>[s,c/a])),ends:r}}function Kc(e){let t=e.price*e.margin,a=e.churn>0?t/e.churn:1/0;return{gross:t,ltv:a,ratio:e.cac>0?a/e.cac:1/0,payback:t>0?e.cac/t:1/0,breakeven:t>0?Math.ceil(e.fixed/t):1/0}}E();var Yc=J(ee());E();function v1(e){let t=e>>>0,a=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296},r=(i,n)=>i+Math.floor(a()*(n-i+1));return{int:r,pick:i=>i[r(0,i.length-1)],shuffle:i=>{let n=[...i];for(let s=n.length-1;s>0;s--){let c=r(0,s);[n[s],n[c]]=[n[c],n[s]]}return n}}}function _e(e,t,a,r=""){let i=new Set([t]);for(let s of a)i.size<4&&Number.isFinite(s)&&s>=0&&i.add(Math.round(s*100)/100);for(let s=1;i.size<4;s++)i.add(t+s),i.size<4&&t-s>=0&&i.add(t-s);let n=e.shuffle([...i]);return{o:n.map(s=>`${s}${r}`),a:n.indexOf(t)}}var Pt=e=>[24,16,8,0].map(t=>e>>>t&255).join(".");function Fn(e,t,a=0){let r=new Map(e.map(d=>[d.name,d.run])),i=[],n=[...e].sort((d,o)=>d.at-o.at),s=(d,o,m)=>{let u=i[i.length-1];u&&u[0]===d&&u[2]===o?u[2]=m:i.push([d,o,m])},c=0;if(t==="rr"){let d=[],o=[...n];for(;o.length||d.length;){for(d.length||(c=Math.max(c,o[0].at));o.length&&o[0].at<=c;)d.push(o.shift());let m=d.shift(),u=Math.min(a,r.get(m.name));for(s(m.name,c,c+u),c+=u,r.set(m.name,r.get(m.name)-u);o.length&&o[0].at<=c;)d.push(o.shift());r.get(m.name)&&d.push(m)}}else for(;[...r.values()].some(Boolean);){let d=n.filter(p=>p.at<=c&&r.get(p.name));if(!d.length){c++;continue}let o=p=>t==="fcfs"?p.at:r.get(p.name),m=d.reduce((p,f)=>o(f)<o(p)?f:p),u=t==="srtf"?1:m.run;s(m.name,c,c+u),c+=u,r.set(m.name,r.get(m.name)-u)}let h=e.map(d=>{let o=Math.max(...i.filter(m=>m[0]===d.name).map(m=>m[2]));return{...d,end:o,turn:o-d.at,wait:o-d.at-d.run}});return{gantt:i,rows:h,turn:h.reduce((d,o)=>d+o.turn,0)/e.length,wait:h.reduce((d,o)=>d+o.wait,0)/e.length}}function w1(e,t,a){let r=[],i=0,n=[];return e.forEach((s,c)=>{let h=r.indexOf(s);if(h>=0){a==="lru"&&(r.splice(h,1),r.push(s)),n.push(`${s} 命中`);return}if(i++,r.length===t){let d=0;if(a==="opt"){let o=m=>{let u=e.indexOf(m,c+1);return u<0?1/0:u};r.forEach((m,u)=>{o(m)>o(r[d])&&(d=u)})}n.push(`${s} 换出 ${r.splice(d,1)[0]}`)}else n.push(`${s} 装入`);r.push(s)}),{n:i,steps:n}}function Y2(e,t,a){let r=Array(e).fill(1/0),i=new Set,n=[];for(r[a]=0;;){let s=-1;for(let c=0;c<e;c++)!i.has(c)&&r[c]<1/0&&(s<0||r[c]<r[s])&&(s=c);if(s<0)return{d:r,rows:n};i.add(s);for(let[c,h,d]of t)c===s&&r[s]+d<r[h]&&(r[h]=r[s]+d);n.push({u:s,d:[...r]})}}function Z2(e){let t=[...e],a=[],r=0;for(;t.length>1;){t.sort((s,c)=>s-c);let i=t.shift(),n=t.shift();a.push(`${i}+${n}=${i+n}`),r+=i+n,t.push(i+n)}return{sum:r,steps:a}}var In=(e,t,a,r)=>{let i=new Set;for(;i.size<t;)i.add(e.int(a,r));return[...i]},gl={"exam-ds":[e=>{let t=In(e,5,2,20),a=Z2(t);return{k:"树",q:`用权值 ${t.join("、")} 构造哈夫曼树，带权路径长度是`,..._e(e,a.sum,[a.sum-t.reduce((r,i)=>r+i,0),a.sum+Math.min(...t),t.reduce((r,i)=>r+i,0)*2]),w:`每次合并最小的两个：${a.steps.join("，")}，把和相加。`}},e=>{let t=e.int(10,40),a=e.int(0,t-1),r=e.int(1,t-2),i=(a+r)%t;return{k:"栈与队列",q:`循环队列用数组 A[0..${t-1}] 存放，front 指向队头元素，rear 指向队尾的下一个位置。当 front=${a}，rear=${i} 时，元素个数是`,..._e(e,r,[Math.abs(i-a),r+1,t-r]),w:`(rear − front + ${t}) % ${t} = ${r}。`}},e=>{let t=e.int(5,40),a=e.int(1,30);return{k:"树",q:`一棵二叉树度为 2 的结点有 ${t} 个，度为 1 的结点有 ${a} 个，结点总数是`,..._e(e,2*t+1+a,[2*t+a,t+a,2*t+a+2]),w:`叶子数 = ${t}+1，总数 = ${t+1}+${t}+${a}。`}},e=>{let t=e.int(20,1200),a=Math.floor(Math.log2(t))+1;return{k:"树",q:`有 ${t} 个结点的完全二叉树，高度是（根为第 1 层）`,..._e(e,a,[a-1,a+1,a+2]),w:`⌊log₂${t}⌋ + 1 = ${a}。`}}],"exam-co":[e=>{let t=e.pick([28,30,32]),a=e.pick([5,6,7]),r=e.pick([4,5,6]),i=e.pick([1,2,3]),n=10+r-a-i,s=t-n-a;return{k:"Cache",q:`主存地址 ${t} 位，按字节编址。Cache 数据区 ${2**r} KB，块大小 ${2**a} B，${2**i} 路组相联，标记字段的位数是`,..._e(e,s,[s-i,s+i,n]),w:`块内 ${a} 位；共 2^${10+r-a} 块，分成 2^${n} 组，组号 ${n} 位；标记 ${t}−${n}−${a}=${s}。`}},e=>{let t=e.int(4,7),a=e.int(1,5),r=e.pick([20,50,100,200]);return{k:"流水线",q:`${t} 段流水线，每段 ${a} ns，连续执行 ${r} 条指令，没有停顿，总时间是`,..._e(e,(t+r-1)*a,[r*a,t*r*a,(t+r)*a]," ns"),w:`(${t}+${r}−1)×${a} = ${(t+r-1)*a} ns。`}},e=>{let t=e.pick([90,92,95,98]),a=e.int(1,5),r=e.pick([50,80,100]),i=Math.round((a+(100-t)*r/100)*100)/100;return{k:"Cache",q:`Cache 命中率 ${t}%，访问 Cache 需 ${a} ns，访问主存需 ${r} ns，先访问 Cache、不命中再访问主存，平均访问时间是`,..._e(e,i,[(t*a+(100-t)*r)/100,t*r/100,a+r]," ns"),w:`${a} + ${100-t}% × ${r} = ${i} ns。`}},e=>{let t=-e.int(2,127),a=s=>s.toString(16).toUpperCase().padStart(2,"0")+"H",r=a(256+t),i=[...new Set([a(-t),a(255+t),a(128-t),a((257+t)%256)])].filter(s=>s!==r);for(;i.length<3;)i.push(a(e.int(1,254)));let n=e.shuffle([r,...new Set(i.filter(s=>s!==r))].slice(0,4));return n.length===4&&new Set(n).size===4?{k:"数据表示",q:`8 位机器中，${t} 的补码是`,o:n,a:n.indexOf(r),w:`256 − ${-t} = ${256+t}，即 ${r}。`}:gl["exam-co"][1](e)}],"exam-os":[e=>{let t=e.pick([1,2,4]),a=e.int(1,7),r=e.int(1,t*1024-1),i=e.int(8,30),n=a*t*1024+r,s=i*t*1024+r;return{k:"内存",q:`页大小 ${t} KB，逻辑地址 ${n}（十进制），页表中第 ${a} 页对应页框 ${i}，物理地址是`,..._e(e,s,[i*t*1024,n+i,(i+1)*t*1024+r]),w:`${n} ÷ ${t*1024} = ${a} 余 ${r}，${i}×${t*1024}+${r} = ${s}。`}},e=>{let t=e.int(3,6),a=e.int(2,5);return{k:"死锁",q:`${t} 个进程共享同类资源，每个进程最多需要 ${a} 个，要保证不死锁，资源总数至少为`,..._e(e,t*(a-1)+1,[t*(a-1),t*a,t*a-1]),w:`${t}×(${a}−1)+1 = ${t*(a-1)+1}。`}},e=>{let t=Array.from({length:10},()=>e.int(1,5)),a=3,r=e.pick(["lru","fifo"]),i=w1(t,a,r);return{k:"内存",q:`页面访问序列 ${t.join(" ")}，分配 ${a} 个页框（开始为空），采用 ${r==="lru"?"LRU":"FIFO"}，缺页次数是`,..._e(e,i.n,[w1(t,a,r==="lru"?"fifo":"lru").n,w1(t,a,"opt").n,i.n+1]),w:i.steps.join("，")+"。"}},e=>{let t=e.pick([5400,6e3,7200,1e4,15e3]),a=Math.round(3e4/t*100)/100;return{k:"文件与磁盘",q:`磁盘转速 ${t} 转/分，平均旋转延迟约为`,..._e(e,a,[a*2,6e4/t/4,a+1]," ms"),w:`一圈 60000÷${t} ms，平均等半圈。`}}],"exam-net":[e=>{let t=e.int(25,29),a=2**(32-t),r=e.int(1,254),i=(192<<24|168<<16|e.int(0,200)<<8)>>>0,n=i+Math.floor(r/a)*a,s=Pt(n+a-1),c=e.shuffle([s,Pt(n),Pt(n+a),Pt(i+255)===s?Pt(n+a-2):Pt(i+255)]);return new Set(c).size===4?{k:"网络层",q:`主机地址 ${Pt(i+r)}/${t}，它所在子网的广播地址是`,o:c,a:c.indexOf(s),w:`每个子网 ${a} 个地址，网络地址 ${Pt(n)}，最后一个是广播地址。`}:gl["exam-net"][1](e)},e=>{let t=e.int(1,90)*100,a=e.int(2,14)*100,r=e.int(2,14)*100;return{k:"传输层",q:`主机甲向乙连续发送两个 TCP 段，序号分别为 ${t} 和 ${t+a}，第二段携带 ${r} 字节数据。乙正确收到两段后，返回的确认号是`,..._e(e,t+a+r,[t+a,t+a+r-1,t+r]),w:`${t+a}+${r} = ${t+a+r}，表示期望收到的下一个字节。`}},e=>{let t=e.pick([1,2,5]),a=e.pick([10,100]),r=2*(t*1e3)/2e8*a*1e6;return{k:"链路层",q:`长 ${t} km 的电缆，传播速度 2×10⁸ m/s，速率 ${a} Mbps，采用 CSMA/CD，最短帧长为`,..._e(e,r,[r/2,r*2,r/8]," 比特"),w:`2 × ${t*5} μs × ${a} Mbps = ${r} 比特。`}},e=>{let t=e.pick([1e3,2e3,4e3]),a=e.pick([10,20,50]),r=e.pick([50,100,200]),i=t/a,n=Math.ceil((i+2*r)/i);return{k:"链路层",q:`数据帧长 ${t} 比特，信道速率 ${a} kbps，单向传播时延 ${r} ms，忽略确认帧长度。要使信道利用率达到 100%，发送窗口至少为`,..._e(e,n,[n-1,Math.ceil((i+r)/i),n*2]),w:`发送一帧 ${i} ms，往返共 ${i+2*r} ms，⌈${i+2*r}÷${i}⌉ = ${n}。`}}]},Bn=e=>e.map(([t,a,r])=>`${t}[${a}–${r}]`).join(" "),Ae=e=>String(Math.round(e*100)/100),J2={"exam-ds":[e=>{let t=[];for(let i=0;i<5;i++)t.push([i,i+1,e.int(1,9)]),i<4&&t.push([i,i+2,e.int(2,12)]);t.push([0,3,e.int(8,18)]);let a=Y2(6,t,0),r=i=>i===1/0?"∞":i;return{k:"图",q:`带权有向图有顶点 0 到 5，边（起点→终点:权值）为：
${t.map(([i,n,s])=>`${i}→${n}:${s}`).join("，")}。
用 Dijkstra 算法求从顶点 0 到其余各顶点的最短路径。`,parts:[{q:"列表写出每一轮选中的顶点和更新后的距离",p:6,a:a.rows.map(i=>`选 ${i.u}：`+i.d.map((n,s)=>`${s}=${r(n)}`).slice(1).join("  ")).join(`
`)},{q:"写出到各顶点的最短距离",p:2,a:a.d.map((i,n)=>`到 ${n}：${r(i)}`).slice(1).join("，")},{q:"说明该算法为什么不能用于有负权边的图",p:2,a:"每轮选中距离最小的顶点后就不再修改。有负权边时，之后可能出现更短的路径，已经确定的结果就错了。"}]}},e=>{let t=e.pick([11,13]),a=In(e,8,10,99),r=Array(t).fill(null),i=[],n=[];for(let d of a){let o=d%t,m=1;for(;r[o]!==null;)o=(o+1)%t,m++;r[o]=d,i.push(m),n.push(`${d}：${d}%${t}=${d%t}，放在 ${o}，比较 ${m} 次`)}let s=Array.from({length:t},(d,o)=>{let m=1,u=o;for(;r[u]!==null;)u=(u+1)%t,m++;return m}),c=i.reduce((d,o)=>d+o,0),h=s.reduce((d,o)=>d+o,0);return{k:"查找",q:`散列表长度 ${t}，散列函数 H(key)=key mod ${t}，用线性探测法处理冲突，依次插入 ${a.join("、")}。`,parts:[{q:"画出散列表，写出每个关键字的比较次数",p:5,a:n.join(`
`)+`
表：`+r.map((d,o)=>`[${o}]${d??"空"}`).join(" ")},{q:"求等概率下查找成功的平均查找长度",p:2,a:`${c}/8 = ${Ae(c/8)}`},{q:"求等概率下查找失败的平均查找长度",p:3,a:`从地址 0 到 ${t-1} 依次为 ${s.join("、")}，共 ${h}，${h}/${t} = ${Ae(h/t)}`}]}}],"exam-co":[e=>{let t=e.pick([5,6]),a=e.pick([3,4,5]),r=e.pick([1,2]),i=e.pick([20,24]),n=10+a-t-r,s=i-n-t,c=e.int(2**(i-2),2**i-1),h=2**t,d=e.pick([64,128]),o=h/4;return{k:"Cache",q:`某计算机主存地址 ${i} 位，按字节编址。Cache 数据区 ${2**a} KB，块大小 ${h} B，采用 ${2**r} 路组相联，LRU 替换，回写方式。int 型占 4 B，数组 a[${d}][${d}] 按行优先存放，起始地址按块对齐，Cache 初始为空。`,parts:[{q:"主存地址中标记、组号、块内地址各占几位",p:3,a:`块内 ${t} 位；共 ${2**(10+a-t)} 块、${2**n} 组，组号 ${n} 位；标记 ${i}−${n}−${t} = ${s} 位`},{q:`主存地址 ${c.toString(16).toUpperCase()}H 映射到哪一组，标记是多少（十六进制）`,p:3,a:`组号 = 地址右移 ${t} 位后取低 ${n} 位 = ${c>>t&2**n-1}；标记 = ${(c>>t+n).toString(16).toUpperCase()}H`},{q:"按行依次读取整个数组一遍，命中率是多少",p:3,a:`每块 ${o} 个元素，只有第一个不命中，命中率 = ${o-1}/${o} = ${Ae((o-1)/o*100)}%`},{q:"每行 Cache 除数据外还要保存哪些信息，总容量至少增加多少位",p:4,a:`有效位 1、脏位 1、LRU ${r} 位、标记 ${s} 位，共 ${2+r+s} 位；${2**(10+a-t)} 行 × ${2+r+s} = ${2**(10+a-t)*(2+r+s)} 位`}]}},e=>{let t=e.pick([1,2,4]),a=e.pick([[50,20,10,20],[40,30,10,20],[45,25,15,15]]),r=[1,e.int(4,6),e.int(3,4),e.int(2,3)],i=a.reduce((c,h,d)=>c+h*r[d]/100,0),n=r[1]-e.int(1,2),s=i-a[1]*(r[1]-n)/100;return{k:"性能",q:`某处理器主频 ${t} GHz，程序共执行 10⁹ 条指令，各类指令的比例和 CPI 如下：
运算 ${a[0]}%，CPI ${r[0]}；取数 ${a[1]}%，CPI ${r[1]}；存数 ${a[2]}%，CPI ${r[2]}；转移 ${a[3]}%，CPI ${r[3]}。`,parts:[{q:"求平均 CPI 和 MIPS",p:3,a:`CPI = ${a.map((c,h)=>`${c/100}×${r[h]}`).join(" + ")} = ${Ae(i)}；MIPS = ${t*1e3}/${Ae(i)} ≈ ${Ae(t*1e3/i)}`},{q:"求程序的执行时间",p:2,a:`10⁹ × ${Ae(i)} ÷ (${t}×10⁹) = ${Ae(i/t)} 秒`},{q:`改进后取数指令的 CPI 降为 ${n}，整个程序的加速比是多少`,p:3,a:`新的 CPI = ${Ae(s)}，加速比 = ${Ae(i)}/${Ae(s)} ≈ ${Ae(i/s)}`}]}}],"exam-os":[e=>{let t=["P1","P2","P3","P4"].map((n,s)=>({name:n,at:s?s+e.int(0,2):0,run:e.int(2,8)}));t.forEach((n,s)=>{s&&n.at<=t[s-1].at&&(n.at=t[s-1].at+1)});let a=e.pick([2,3]),r=Fn(t,"srtf"),i=Fn(t,"rr",a);return{k:"调度",q:`有 4 个进程，到达时间和运行时间如下：
${t.map(n=>`${n.name}：到达 ${n.at}，运行 ${n.run}`).join("；")}。
时间片用完的同时有新进程到达时，新到达的先进入就绪队列。`,parts:[{q:"采用最短剩余时间优先，画出甘特图，求平均周转时间",p:4,a:`${Bn(r.gantt)}
周转：${r.rows.map(n=>`${n.name}=${n.turn}`).join("，")}，平均 ${Ae(r.turn)}`},{q:`采用时间片为 ${a} 的轮转调度，画出甘特图，求平均等待时间`,p:4,a:`${Bn(i.gantt)}
等待：${i.rows.map(n=>`${n.name}=${n.wait}`).join("，")}，平均 ${Ae(i.wait)}`}]}},e=>{let t=Array.from({length:12},()=>e.int(1,6)),a=e.pick([3,4]),r=w1(t,a,"lru"),i=w1(t,a,"opt"),n=e.pick([90,95]),s=e.pick([100,200]);return{k:"内存",q:`某进程的页面访问序列为 ${t.join("、")}，系统分配 ${a} 个页框，开始时都为空。`,parts:[{q:"采用 LRU，写出过程和缺页次数",p:3,a:`${r.steps.join("，")}
共 ${r.n} 次，缺页率 ${Ae(r.n/12*100)}%`},{q:"采用最佳置换，缺页次数是多少",p:2,a:`${i.steps.join("，")}
共 ${i.n} 次`},{q:`若使用一级页表，内存访问 ${s} ns，快表访问 10 ns、命中率 ${n}%，忽略缺页，求有效访问时间`,p:3,a:`${n}%×(10+${s}) + ${100-n}%×(10+2×${s}) = ${Ae((n*(10+s)+(100-n)*(10+2*s))/100)} ns`}]}}],"exam-net":[e=>{let t=e.int(10,200),a=[e.int(65,120),e.int(33,60),e.int(17,29)],r=a.map(c=>Math.ceil(Math.log2(c+2))),i=0,n=r.map(c=>{let h=i;return i+=2**c,{p:32-c,net:`202.118.${t}.${h}`,first:h+1,last:h+2**c-2,cast:h+2**c-1}}),s=n[1].first+e.int(1,10);return{k:"网络层",q:`某单位分到地址块 202.118.${t}.0/24，要分给三个部门：甲 ${a[0]} 台，乙 ${a[1]} 台，丙 ${a[2]} 台主机。`,parts:[{q:"给出划分方案：每个部门的网络地址、前缀长度、可用地址范围",p:5,a:["甲","乙","丙"].map((c,h)=>`${c}：${n[h].net}/${n[h].p}，可用 .${n[h].first} 到 .${n[h].last}，广播 .${n[h].cast}`).join(`
`)},{q:`主机 202.118.${t}.${s} 属于哪个部门？它发给外网的分组，首先要用哪个协议得到什么地址`,p:2,a:"属于乙。用 ARP 得到默认网关的 MAC 地址。"},{q:"路由器在对外通告时，应该通告几条路由",p:2,a:`一条：202.118.${t}.0/24。对外聚合，内部再按更长的前缀区分。`}]}},e=>{let t=e.pick([8,16]),a=t+e.int(2,6),r=[],i=Math.floor(a/2),n=1;for(;r.length<40&&(r.push(n),!(n>=a));)n=n<t?Math.min(n*2,t):n+1;let s=[];for(n=1;s.length<7;)s.push(n),n=n<i?Math.min(n*2,i):n+1;return{k:"传输层",q:`TCP 连接的拥塞窗口初始为 1 个 MSS，慢开始门限为 ${t} 个 MSS，接收窗口足够大。当拥塞窗口增大到 ${a} 时发生超时。`,parts:[{q:"写出超时之前每个往返时间的拥塞窗口",p:3,a:r.join("、")},{q:"超时后新的门限是多少，写出之后 7 个往返的拥塞窗口",p:4,a:`门限 ${i}；${s.join("、")}`},{q:`如果在窗口为 ${a} 时收到的是三个重复确认，窗口会变成多少`,p:2,a:`门限和窗口都变为 ${i}，然后每个往返加 1（快恢复）。`}]}}]};E();var Ot={"exam-ds":"数据结构","exam-co":"计算机组成原理","exam-os":"操作系统","exam-net":"计算机网络","exam-db":"数据库","exam-se":"软件工程","exam-ml":"机器学习","exam-security":"信息安全","exam-mcu":"单片机与电路","exam-web":"Web 开发","exam-graphics":"计算机图形学"},E1=["exam-ds","exam-co","exam-os","exam-net"],Aa={"exam-ds":{c:10,b:["gen","static"]},"exam-co":{c:12,b:["gen","gen"]},"exam-os":{c:10,b:["gen","static"]},"exam-net":{c:8,b:["gen"]}};function Tn(e,t,a){let r=v1(a),i=[],n=[],s=(d,o)=>{let m=r.shuffle(gl[d]??[]),u=m.slice(0,Math.min(m.length,Math.ceil(o/3))).map(f=>f(r)),p=r.shuffle(e[d]?.choice??[]);r.shuffle([...u,...p.slice(0,o-u.length)]).forEach(f=>i.push({...c(f),s:d}))},c=d=>{let o=r.shuffle(d.o);return{...d,o,a:o.indexOf(d.o[d.a])}},h=(d,o)=>{let m=r.shuffle(J2[d]??[]),u=r.shuffle(e[d]?.big??[]);o.forEach(p=>{let f=p==="gen"?m.shift()?.(r):u.shift();f&&n.push({...f,s:d})})};return t==="408"?(E1.forEach(d=>s(d,Aa[d].c)),E1.forEach(d=>h(d,Aa[d].b)),{id:t,name:"408 全真模拟",seed:a,minutes:180,choices:i,bigs:n}):(s(t,E1.includes(t)?15:8),E1.includes(t)&&h(t,Aa[t].b),{id:t,name:`${Ot[t]} 单科卷`,seed:a,minutes:E1.includes(t)?60:15,choices:i,bigs:n})}var Pa=e=>e.parts.reduce((t,a)=>t+a.p,0),Ln=e=>e.choices.length*2+e.bigs.reduce((t,a)=>t+Pa(a),0);function Q2(e,t){let a=e.choices.map((c,h)=>t.pick[h]===c.a),r=a.filter(Boolean).length*2,i=e.bigs.reduce((c,h,d)=>c+h.parts.reduce((o,m,u)=>o+(t.got[`${d}-${u}`]??0),0),0),n=new Map,s=(c,h,d,o)=>{let m=c+h,u=n.get(m)??{s:c,k:h,got:0,full:0};u.got+=d,u.full+=o,n.set(m,u)};return e.choices.forEach((c,h)=>s(c.s,c.k,a[h]?2:0,2)),e.bigs.forEach((c,h)=>s(c.s,c.k,c.parts.reduce((d,o,m)=>d+(t.got[`${h}-${m}`]??0),0),Pa(c))),{choice:r,big:i,total:r+i,full:Ln(e),right:a,topics:[...n.values()].sort((c,h)=>c.got/c.full-h.got/h.full)}}var Zc=10,Jc=()=>new Date().toLocaleDateString("sv-SE"),Qc=()=>new Date(Date.now()-864e5).toLocaleDateString("sv-SE");function e3(e,t){let a=v1(t),r=a.shuffle(Object.entries(e).flatMap(([o,m])=>m.choice.map(u=>{let p=a.shuffle(u.o);return{k:"quiz",s:o,q:u.q,o:p,a:p.indexOf(u.o[u.a]),w:u.w}}))),i=L.terms.filter(o=>o.p),n=a.shuffle(i.map(o=>({k:"plain",t:o,o:a.shuffle([o,...a.shuffle(i.filter(m=>m!==o)).slice(0,2)])}))),s=a.shuffle(L.labs.map(o=>({k:"lab",l:o}))),c=a.shuffle(L.photos.flatMap(o=>(o.spots??[]).map((m,u)=>({k:"spot",p:o,i:u})))),h=[],d=[n,r,c,r,s];for(;r.length;)d.forEach(o=>{let m=o.shift();m&&h.push(m)});return h}E();var Gn=J(ee());function e4({p:e}){let{shot:t}=ve(),[a,r]=(0,Gn.useState)(0),[i,n]=(0,Gn.useState)({}),s=e.spots;return l.createElement("section",{className:"hot"},l.createElement("h2",null,e.t),l.createElement("p",{className:"howto"},l.createElement("b",null,"怎么看："),e.read),l.createElement("div",{className:"hot-in"},l.createElement("div",null,l.createElement("figure",{className:"hot-pic"},l.createElement("img",{src:t(e.img),alt:e.t}),s?.map(([c,h,d],o)=>l.createElement("button",{key:o,style:{left:c+"%",top:h+"%"},"aria-label":d,"aria-pressed":o===a,onClick:()=>r(o)},o+1))),l.createElement("p",{className:"cred"},"图：",e.credit,"，标注为本站所加")),l.createElement("div",null,s&&l.createElement("ol",{className:"hot-l"},s.map(([,,c,h],d)=>l.createElement("li",{key:d},l.createElement("button",{"aria-pressed":d===a,onClick:()=>r(d)},l.createElement("b",null,d+1,". ",c),l.createElement("span",null,h))))),e.steps&&l.createElement(l.Fragment,null,l.createElement("h3",null,"跟着接，做完一步勾一步"),l.createElement("ol",{className:"wire"},e.steps.map((c,h)=>l.createElement("li",{key:h},l.createElement("label",null,l.createElement("input",{type:"checkbox",checked:!!i[h],onChange:()=>n(d=>({...d,[h]:!d[h]}))}),l.createElement("span",null,c)))))))),e.code&&l.createElement("div",{className:"sim-code"},l.createElement("p",null,l.createElement("b",null,"接好后运行这段"),l.createElement(ye,{className:"link",text:e.code})),l.createElement("pre",null,e.code)),e.bad&&l.createElement("p",{className:"say bad"},l.createElement("b",null,"接不通时："),e.bad))}function t4({id:e}){let t=L.photos.find(i=>i.id===e)??L.photos[0],{go:a}=Le(),{shot:r}=ve();return l.createElement("div",{className:"narrow wide"},l.createElement("header",{className:"card phead"},l.createElement("h1",null,"实物图册"),l.createElement("p",null,"开发板与接线图。每个零件都标出名字和用途。接线步骤根据官方资料整理，本站没有逐一实测，通电前请对照你手上模块的说明。")),l.createElement("div",{className:"thumbs card"},L.photos.map(i=>l.createElement("button",{key:i.id,"aria-pressed":i.id===t.id,onClick:()=>a("/hw/"+i.id)},l.createElement("img",{src:r(i.img),alt:"",loading:"lazy"}),l.createElement("span",null,i.t)))),l.createElement("div",{className:"card pad"},l.createElement(e4,{key:t.id,p:t})),l.createElement("div",{className:"card pad more-l"},l.createElement("h2",null,"接下来"),l.createElement("p",null,"信号看不见，去",l.createElement(F,{to:"/sim"},"仿真台"),"看波形。不知道买哪块板，看",l.createElement(F,{to:"/a/hw-boards"},"选板指南"),"。接好了不工作，按",l.createElement(F,{to:"/a/hw-debug"},"排错顺序"),"一步步量。")))}E();var b0=J(ee()),l4=e=>`我要复现并扩展一个小实验：${e.t}。
问题：${e.q}？
假设：${e.h}。
设计：${e.d}。
已知结果：${e.r}。
局限：${e.lim}。

下一步我想做：${e.next}。
请先不要写代码：
1. 说出什么结果会推翻新的假设
2. 列出自变量、因变量、对照、重复次数
3. 指出最可能出错的一处实现细节，以及怎样用小例子检查它
我确认后再写代码，并先用假数据测试。`;function a4({id:e}){let t=L.labs.find(a=>a.id===e);return t?l.createElement(n4,{key:t.id,l:t}):l.createElement(r4,null)}function r4(){let{shot:e}=ve(),t=(0,b0.useMemo)(()=>[...new Set(L.labs.map(n=>n.f))],[]),[a,r]=(0,b0.useState)(""),i=L.labs.filter(n=>!a||n.f===a);return l.createElement("div",{className:"narrow wide"},l.createElement(rt,{title:"科研项目",lead:"20 个能在普通电脑上跑完的小研究。每个都有问题、假设、对照、真实结果、局限和论文写法。结果图全部由本站代码运行得到，规模用来学方法，不能直接当论文。"}),l.createElement("div",{className:"card pad labhow"},l.createElement("b",null,"怎么用："),"先遮住结果猜一猜，再看图；读懂局限；最后做“下一步”。想先补方法，看",l.createElement(F,{to:"/a/experiment-method"},"实验怎么设计"),"、",l.createElement(F,{to:"/a/matplotlib-guide"},"科研画图"),"、",l.createElement(F,{to:"/a/paper-writing"},"论文写作"),"、",l.createElement(F,{to:"/a/cs-frontier"},"前沿方向"),"。",l.createElement("label",{className:"inl"},"领域",l.createElement("select",{value:a,onChange:n=>r(n.target.value)},l.createElement("option",{value:""},"全部"),t.map(n=>l.createElement("option",{key:n},n))))),l.createElement("div",{className:"tiles"},i.map(n=>l.createElement(F,{key:n.id,to:"/lab/"+n.id,className:"tile card"},l.createElement("img",{src:e("lab_"+n.id),alt:"",loading:"lazy"}),l.createElement("span",{className:"kind"},n.f),l.createElement("b",null,n.t),l.createElement("p",null,n.q,"？")))))}function n4({l:e}){let{shot:t,labCode:a}=ve(),[r,i]=(0,b0.useState)(!0),[n,s]=(0,b0.useState)(!1),[c,h]=(0,b0.useState)(""),d=L.labs.indexOf(e),o=L.labs[(d+1)%L.labs.length];return(0,b0.useEffect)(()=>{a().then(m=>h(m[e.id]))},[e.id,a]),l.createElement("div",{className:"narrow"},l.createElement("article",{className:"card post lab"},l.createElement("p",{className:"crumb"},l.createElement(F,{to:"/lab"},"科研项目")," / ",e.f),l.createElement("h1",null,e.t),l.createElement("h2",null,"一、问题和假设"),l.createElement("p",null,l.createElement("b",null,"研究问题　"),e.q,"？"),l.createElement("p",null,l.createElement("b",null,"待检验的假设　"),e.h,"。"),l.createElement("h2",null,"二、怎么做"),l.createElement("p",null,e.d,"。"),l.createElement("h2",null,"三、结果"),r?l.createElement(l.Fragment,null,l.createElement("figure",{className:"fg"},l.createElement("img",{src:t("lab_"+e.id),alt:e.t+"的实验结果图",onClick:()=>s(!0)}),l.createElement("figcaption",null,"原站实验文件 ",e.file," · 点击放大")),l.createElement("p",{className:"say"},e.r,"。")):null,r&&l.createElement(l.Fragment,null,l.createElement("h2",null,"四、这个实验说明不了什么"),l.createElement("p",null,e.lim,"。"),l.createElement("h2",null,"五、结果表述"),l.createElement("blockquote",null,l.createElement("p",null,e.paper,"。")),l.createElement("p",{className:"hint"},"只写数据支持的部分，不要把小实验的结论推广到大系统。"),l.createElement("h2",null,"六、AI 辅助分析"),l.createElement("p",null,e.ai,"。"),l.createElement("h2",null,"七、延伸问题"),l.createElement("p",null,e.next,"。"),l.createElement(ye,{className:"btn main",text:l4(e)},"复制扩展实验的提示词")),l.createElement("h2",null,"源码"),l.createElement("p",{className:"hint"},e.file," 里的一个函数，共 ",e.lines," 行。下方仅收录核心函数。"),l.createElement("div",{className:"code"},l.createElement("div",{className:"code-bar"},l.createElement("span",null,"python"),l.createElement(ye,{className:"cp",text:()=>d1(c)})),l.createElement("pre",{tabIndex:0,dangerouslySetInnerHTML:{__html:c||" "}})),l.createElement("nav",{className:"pn"},l.createElement(F,{to:"/lab"},l.createElement("span",null,"返回"),"全部项目"),l.createElement(F,{to:"/lab/"+o.id},l.createElement("span",null,"下一个"),o.t))),n&&l.createElement(ya,{src:t("lab_"+e.id),alt:e.t,close:()=>s(!1)}))}E();var Oa=J(ee());E();var t3=[{id:"coupon",t:"领取优惠券的接口",ctx:"每人限领一张，总量 1000 张。活动开始时会有很多人同时点。",code:`app.post('/coupon', async (req, res) => {
  const userId = req.body.userId;
  const used = await db.get('SELECT count(*) AS n FROM claims');
  if (used.n >= 1000) return res.status(409).json({ msg: '领完了' });
  const mine = await db.get('SELECT 1 FROM claims WHERE user_id = ?', [userId]);
  if (mine) return res.status(409).json({ msg: '已领过' });
  await db.run('INSERT INTO claims(user_id, at) VALUES(?, ?)', [userId, Date.now()]);
  res.json({ ok: true });
});`,bad:[[2,"用户编号由客户端传来，谁都能替别人领。应该从登录状态里取"],[3,"先查再插入，中间有空隙。同时来 100 个请求会一起通过检查，超发。要放进事务，或用唯一约束加条件更新"],[5,"同样的空隙：同一个人连点两下会领两张。应该给 user_id 加唯一约束"]],ok:[[7,"用了参数占位，没有注入问题"]]},{id:"upload",t:"头像上传",ctx:"保存用户上传的图片，再返回地址。",code:`import os, shutil
from flask import request

SAVE = "/var/www/avatars"

def upload():
    f = request.files["file"]
    path = os.path.join(SAVE, f.filename)
    f.save(path)
    os.system("convert " + path + " -resize 200x200 " + path)
    print("uploaded", f.filename, request.headers.get("Authorization"))
    return {"url": "/avatars/" + f.filename}`,bad:[[8,"直接用客户端给的文件名，写成 ../../ 就能覆盖别处的文件，重名也会互相覆盖。应该自己生成名字"],[9,"没有检查大小和类型。有人能传一个几 GB 的文件，或者传一个网页脚本"],[10,"把文件名拼进命令行，名字里带分号就能执行任意命令。改用图片库，或把参数放进列表"],[11,"把登录令牌写进了日志，能看日志的人就能冒充用户"]]},{id:"cache",t:"给用户主页加缓存",ctx:"主页接口很慢，这个改动给它加了 10 分钟缓存。主页上有余额和昵称。",code:`const cache = new Map();

async function home(req) {
  const key = req.path;
  if (cache.has(key)) return cache.get(key).data;
  const data = await buildHome(req.user.id);
  cache.set(key, { data, at: Date.now() });
  return data;
}

async function rename(req) {
  await db.updateName(req.user.id, req.body.name);
  return { ok: true };
}`,bad:[[4,"缓存键里没有用户编号。第二个人打开主页，会看到第一个人的余额"],[5,"取出来时没有检查 at，说好的 10 分钟过期根本没有实现"],[7,"只进不出，内存会一直涨。要有上限和淘汰"],[12,"改了昵称却没有清掉缓存，用户会以为没改成功"]]},{id:"test",t:"修复支付重复扣款，并附测试",ctx:"说明写着：修复网络重试导致的重复扣款，测试全部通过。",code:`def pay(order_id, amount, key):
    if key in done:
        return done[key]
    result = gateway.charge(order_id, amount)
    done[key] = result
    return result

def test_retry():
    try:
        pay("o1", 100, "k1")
        pay("o1", 100, "k1")
        assert gateway.count == 1
    except Exception:
        pass

@skip("偶尔失败，先跳过")
def test_two_users_same_time():
    ...`,bad:[[4,"扣款成功、但还没记下结果时程序崩溃，重试就会再扣一次。要先登记“处理中”，并把编号一起传给支付平台"],[13,"把所有异常都吞掉了，断言失败也算通过。这个测试永远不会红"],[16,"最关键的并发测试被跳过，说明里却写全部通过"],[2,"done 只在内存里，重启或多台机器时就失效了"]]},{id:"loop",t:"订单列表加上商品名",ctx:"后台订单页要显示商品名，每页 50 单。",code:`async function orders(page: number) {
  const list = await db.all('SELECT * FROM orders ORDER BY id DESC LIMIT 50 OFFSET ?', [page * 50]);
  for (const o of list) {
    o.product = await db.get('SELECT name FROM products WHERE id = ?', [o.product_id]);
  }
  const total = (await db.all('SELECT * FROM orders')).length;
  return { list, pages: Math.ceil(total / 50) };
}`,bad:[[4,"每一单都单独查一次数据库，50 单就是 50 次。改成一次关联查询，或收集编号后一次取回"],[6,"为了数个数，把整张表都读进了内存。用 SELECT count(*)"]],ok:[[2,"分页和排序写法没问题。数据量很大时翻到后面会慢，但后台页面可以接受"],[7,"向上取整是对的"]]}],l3=[{id:"pool",t:"周五 18:20，下单接口大量超时",log:`18:02 发布 v2.31（新增：下单后发送短信）
18:15 [warn] db pool: 48/50 in use
18:19 [error] POST /orders 504 upstream timeout (30.0s)
18:19 [warn] db pool: 50/50 in use, 212 waiting
18:20 [info] sms provider: avg latency 28.4s (normal 0.3s)
18:20 [info] db cpu 9%, slow queries 0
18:21 [info] GET /products 504 upstream timeout`,qs:[["第一步做什么？",["开始看 v2.31 的全部代码","关掉短信功能或回滚到上一版，同时告诉大家正在处理","把数据库连接池调到 500","重启数据库"],1,"先止血，再查原因。18:02 刚发布，回滚代价最小"],["最可能的根本原因是？",["数据库太慢","在事务里等短信接口返回，连接一直被占着","用户太多","商品接口有缺陷"],1,"数据库处理器只有 9%，也没有慢查询，却没有空闲连接，说明连接被别的事占着。短信变慢的时间正好吻合"],["为什么商品接口也超时了？",["商品接口也发短信","它和下单共用同一个连接池，拿不到连接","网络断了","缓存过期"],1,"一个地方占满共用资源，会拖垮无关的功能"],["长期怎样避免？",["换更快的短信商","事务里不做外部调用，提交后放进队列再发，并设置超时","增加服务器","禁止周五发布"],1,"外部服务一定会有变慢的一天。隔离和超时才能保证它慢时你不倒"]]},{id:"disk",t:"凌晨 3:10，网站全部返回 500",log:`03:09 [error] write failed: No space left on device
03:10 [error] session store: read-only file system
$ df -h
/dev/sda1   100G  100G     0  100% /
$ df -i
/dev/sda1   6.5M  0.4M  6.1M    7% /
$ du -xh / | sort -rh | head -4
71G  /var/log/app/debug.log
12G  /var/lib/postgresql
 6G  /usr
 2G  /home`,qs:[["最先做什么最安全？",["删掉 /var/lib/postgresql 腾出地方","把 debug.log 清空（truncate），释放空间","重装系统","重启服务器"],1,"数据库目录绝对不能动。日志可以清"],["有人直接用 rm 删了 debug.log，空间却没有释放，为什么？",["硬盘坏了","程序还打开着这个文件，要重启程序或改用清空","要等一天","没有权限"],1,"文件名没了，内容要等最后一个打开它的程序关闭才释放"],["哪条信息说明不是“小文件太多”的问题？",["df -h 显示 100%","df -i 只用了 7%","数据库占 12G","时间是凌晨"],1,"inode 还剩很多，说明文件个数没到上限，是体积满了"],["事后最应该加的是？",["人工每天登录看一次","日志自动切割和保留期限，硬盘到 80% 就报警","换更大的硬盘","把日志全部关掉"],1,"换大硬盘只是晚一点再出同样的事"]]},{id:"data",t:"客服反馈：几个用户的余额变成了负数",log:`14:02 [info] withdraw user=881 amount=500 balance=500 -> 0
14:02 [info] withdraw user=881 amount=500 balance=500 -> 0
14:03 [warn] reconcile user=881 expected=0 actual=-500
$ grep -c "reconcile" today.log
17
代码片段：
  bal = SELECT balance FROM accounts WHERE id = :id
  if bal >= amount:
      UPDATE accounts SET balance = balance - :amount WHERE id = :id`,qs:[["日志里哪个细节说明是并发问题？",["金额都是 500","两次提现都读到余额 500，时间相同","有 17 条对账警告","用户编号是 881"],1,"第二次读到的应该是 0。两个请求同时读到旧值"],["最小而正确的修复是？",["前端把按钮变灰","更新时加条件 AND balance >= :amount，并检查影响的行数","每次提现前等 1 秒","把余额改成不能为负的数字类型就完事"],1,"判断和扣减在同一条语句里就没有空隙。数据库约束可以再加一道保险，但要处理报错"],["17 个受影响的用户怎么处理？",["直接在生产库里改成 0","先备份，写一个能重复执行的脚本，核对清单后由两个人确认再执行，并通知用户","不告诉用户","等他们来投诉"],1,"涉及钱的数据修复，要留记录、可复核、可撤回"],["复盘报告里，根本原因应该写？",["某某写代码不认真","提现的检查和扣减不是原子操作，而且缺少并发测试","用户手速太快","数据库不够好"],1,"写系统缺了什么，才能防止下一次"]]}],i4=[e=>{let t=[e.int(2,5),e.int(3,8),e.int(2,6),e.int(4,9),e.int(1,4)],a=[["A",[]],["B",["A"]],["C",["A"]],["D",["B"]],["E",["C","D"]]].map(([n,s],c)=>({id:n,n,dep:s,a:t[c],m:t[c],b:t[c]})),r=jn(a),i=Ma("ok"in r?r.ok:[],n=>n.m);return{q:`任务 A 要 ${t[0]} 天；B（${t[1]} 天）和 C（${t[2]} 天）都要等 A；D（${t[3]} 天）要等 B；E（${t[4]} 天）要等 C 和 D。人手足够，最快几天完成？`,ans:i.end,tol:0,unit:"天",how:`最长的一条是 A→B→D→E：${t[0]}+${t[1]}+${t[3]}+${t[4]}=${i.end}。C 有余量，早点晚点不影响`}},e=>{let t=e.pick([.7,.8,.9]),a=e.int(3,6),r=Math.round(t**a*100);return{q:`${a} 个任务同时进行，每个都有 ${t*100}% 的把握按时。全部按时的把握是百分之几？（四舍五入）`,ans:r,tol:1,unit:"%",how:`${t} 的 ${a} 次方约等于 ${r}%。所以并行越多，越要给汇合点留余量`}},e=>{let t=e.pick([20,50,80,200]),a=e.pick([10,20,30]),r=e.pick([5,8,10]),i=Math.round(t*1e4*a/86400*r);return{q:`每天 ${t} 万活跃用户，每人平均 ${a} 次请求，高峰是平均的 ${r} 倍。高峰每秒大约多少次请求？`,ans:i,tol:Math.max(2,i*.1),unit:"次/秒",how:`${t} 万 × ${a} ÷ 86400 × ${r} ≈ ${i}。误差一成以内都算对，规划要的是数量级`}},e=>{let t=e.int(2,5),a=t+e.int(1,4),r=a+e.int(5,12),i=Math.round((t+4*a+r)/6*10)/10;return{q:`一个任务顺利 ${t} 天，一般 ${a} 天，倒霉 ${r} 天。用（顺利 + 4×一般 + 倒霉）÷ 6 估算，是几天？（保留一位小数）`,ans:i,tol:.1,unit:"天",how:`(${t}+${4*a}+${r})÷6=${i}。注意它比“一般”要大，因为坏情况拖得更久`}},e=>{let t=[[e.int(2,9)*10,e.int(1,5)],[e.int(2,9)*10,e.int(1,5)],[e.int(2,9)*10,e.int(1,5)]],a=t.map(([i,n])=>i/n),r=a.indexOf(Math.max(...a));return a.filter(i=>i===a[r]).length>1&&(t[r][0]+=5),{q:`三个功能，每晚一周上线分别损失 ${t[0][0]}、${t[1][0]}、${t[2][0]} 万元，分别要做 ${t[0][1]}、${t[1][1]}、${t[2][1]} 周。只有一个小组，先做第几个？（填 1、2 或 3）`,ans:r+1,tol:0,unit:"号",how:`用每周损失除以工期：${t.map(([i,n])=>Math.round(i/n*10)/10).join("、")}。先做比值最大的，总损失最小`}},e=>{let t=e.int(4,8),a=e.pick([10,15,20]),r=e.pick([.6,.7,.75]),i=Math.round(t*a*r);return{q:`${t} 个人，${a} 个工作日。开会、请假、救火平均占掉 ${Math.round((1-r)*100)}% 的时间。能排进去多少人天的任务？`,ans:i,tol:1,unit:"人天",how:`${t}×${a}×${r}=${i}。按满负荷 ${t*a} 人天去排，一定延期`}},e=>{let t=e.int(3,5)*100,a=t+e.int(2,6)*100,r=e.pick([10,20,25]),i=0,n=t;for(;n<a;)n*=1+r/100,i++;return{q:`现在的服务器能撑每秒 ${a} 次请求，目前高峰是 ${t} 次，每月增长 ${r}%。第几个月会撑不住？`,ans:i,tol:0,unit:"个月",how:`每月乘以 ${1+r/100}，第 ${i} 个月达到或超过 ${a}。扩容要提前动手，别等到那天`}}],s4=[["项目最不确定的是“识别准确率能不能到 90%”。第一周应该做什么？",["搭好登录和页面，让进展看得见","用最简陋的方式，拿 50 条真实数据测准确率","招人","写详细设计"],1,"先做最可能推翻计划的事"],["离上线还有两周，发现第三方审核要三周。你最应该？",["先不说，想办法催","当天说明影响，给出“延期、换方案、先上不需要审核的部分”三个选择","让团队加班","降低质量"],1,"审核时间加班也压不短，早说才有选择"],["两个方案，一个快但换不回来，一个慢两周但随时能退。涉及全部用户的数据。选哪个？",["快的，时间就是金钱","能退的。不可逆的决定值得多花时间","抛硬币","两个都做"],1,"按“能不能反悔”决定花多少时间"],["有人说这个项目很重要，要求排到最前面。你先问？",["为什么不早说","晚一个月会损失什么，谁会受影响","领导同意了吗","要多少人"],1,"用延误的代价排序，而不是看谁声音大"],["任务已经花了三个月，数据显示没有人用。沉没的三个月应该怎样影响决定？",["再坚持三个月，不然白做了","不影响。只看从现在起继续投入值不值","加大推广","换个名字"],1,"花掉的时间收不回来，不应该进入计算"],["计划里没有写停止条件，最大的风险是？",["格式不规范","出现坏信号时，每个人都能找到继续做的理由","看起来不专业","没有风险"],1,"停止条件要在还没有感情时写好"],["给大型活动扩容，你有两种估算：按平均流量、按去年高峰乘以增长。用哪个？",["平均，省钱","去年高峰乘以增长，再留余量，并准备好降级开关","取中间","不用估"],1,"系统是在高峰时倒下的，不是在平均时"],["评审时大家都没意见。最该做什么？",["通过","指定一个人专门找它会怎样失败","散会","再开一次"],1,"没有意见常常说明没人认真想过"]];function a3(e){let t=v1(e);return{num:t.shuffle(i4).slice(0,4).map(a=>a(t)),judge:t.shuffle(s4).slice(0,4).map(([a,r,i,n])=>{let s=t.shuffle(r);return{q:a,o:s,a:s.indexOf(r[i]),w:n}})}}var r3=(e,t)=>{let a=Number(t.replace(/[，,\s%天]/g,""));return t.trim()!==""&&Number.isFinite(a)&&Math.abs(a-e.ans)<=e.tol+1e-9};function n3(e,t){let a=new Set(e.bad.map(n=>n[0])),r=t.filter(n=>a.has(n)).length,i=t.length-r;return Math.max(0,Math.round((r-i*.5)/a.size*100))}function i3(e){let t=e.filter(i=>i.real!==null&&i.hi>0),a=t.length;if(!a)return{n:a,hit:0,over:0,k:1};let r=t.map(i=>i.real/Math.max(.1,(i.lo+i.hi)/2)).sort((i,n)=>i-n);return{n:a,hit:t.filter(i=>i.real>=i.lo&&i.real<=i.hi).length/a,over:t.filter(i=>i.real>i.hi).length/a,k:Math.round((a%2?r[(a-1)/2]:(r[a/2-1]+r[a/2])/2)*10)/10}}var c4=[{id:"fix",n:"周一：修缺陷",d:"读懂别人的代码，找出并修好一个真实缺陷",pass:100},{id:"build",n:"周二：写功能",d:"按需求写一个函数，过全部测试",pass:100},{id:"review",n:"周三：审代码",d:"在同事的改动里找出真问题，不乱报",pass:70},{id:"incident",n:"周四：处理故障",d:"看日志，止血、定位、修复、复盘",pass:75},{id:"plan",n:"周五：做规划",d:"算数量级、排顺序、做取舍。专家线 85 分",pass:75}],o4=e=>c4.every(t=>(e[t.id]??0)>=t.pass),h4={name:"团购接龙整理工具",who:"每周要整理三次以上接龙的小区团长",why:"访谈 5 人，4 人上周刚整理过，平均 40 分钟，2 人出过漏单",stop:"上线 4 周后，每周使用的人少于 3 个就停",days:14,tasks:[{id:"1",n:"收集 50 条真实接龙并标好答案",dep:[],a:1,m:2,b:4},{id:"2",n:"提取功能，准确率达到 90%",dep:["1"],a:2,m:4,b:9},{id:"3",n:"页面：粘贴、核对、修改",dep:["1"],a:2,m:3,b:6},{id:"4",n:"登录和保存",dep:["3"],a:1,m:2,b:6},{id:"5",n:"导出订单表",dep:["2","3"],a:1,m:1,b:3},{id:"6",n:"请 5 位团长试用并修改",dep:["4","5"],a:3,m:4,b:8}],risks:[{r:"短信服务审核超过一周，登录会晚上线",p:2,i:3,now:"今天提交审核，同时准备邮箱登录",who:"我"},{r:"老人写法太乱，提取准确率上不去",p:2,i:3,now:"先测 50 条，低于 70% 就改成固定格式",who:"我"}]};function s3(){return l.createElement("div",{className:"narrow wide"},l.createElement(rt,{title:"立项工作台",lead:"项目范围、任务依赖、排期与风险估算。"}),l.createElement(d4,null))}function d4(){let[e,t]=pe("plan",h4),a=(0,Oa.useMemo)(()=>jn(e.tasks),[e.tasks]),r="ok"in a?a.ok:null,i=(0,Oa.useMemo)(()=>{if(!r?.length)return null;let p=v1(7);return K2(r,()=>p.int(0,999999)/1e6,3e3)},[r]),n=(0,Oa.useMemo)(()=>r?Ma(r,p=>p.m):null,[r]),s=(p,f)=>t(y=>({...y,[p]:f})),c=(p,f)=>s("tasks",e.tasks.map((y,x)=>x===p?{...y,...f}:y)),h=(p,f)=>s("risks",e.risks.map((y,x)=>x===p?{...y,...f}:y)),d=p=>Math.max(0,Math.min(400,Number(p)||0)),o=i?i.within(e.days):0,m=p=>(Math.round(p*10)/10).toString(),u=()=>[`# 立项书：${e.name}`,`给谁：${e.who}`,`证据：${e.why}`,`停止条件：${e.stop}`,"","## 时间",i?`计划 ${e.days} 个工作日，按时完成的把握约 ${Math.round(o*100)}%。五成把握要 ${m(i.p50)} 天，八成要 ${m(i.p80)} 天，九成五要 ${m(i.p95)} 天。`:"","","| 任务 | 依赖 | 顺利 / 一般 / 倒霉（天） | 拖期风险 |","|---|---|---|---|",...e.tasks.map(p=>`| ${p.id}. ${p.n} | ${p.dep.join("、")||"无"} | ${p.a} / ${p.m} / ${p.b} | ${i?Math.round((i.crit.get(p.id)??0)*100):"-"}% |`),"","## 风险","| 如果发生 | 可能性 | 影响 | 现在就做 | 负责人 |","|---|---|---|---|---|",...e.risks.map(p=>`| ${p.r} | ${"低中高"[p.p-1]} | ${"低中高"[p.i-1]} | ${p.now} | ${p.who} |`),"","拖期风险：模拟中该任务落在关键路径上的比例。"].join(`
`);return l.createElement(l.Fragment,null,l.createElement("section",{className:"card pad plan"},l.createElement("h2",null,"一页纸"),l.createElement("div",{className:"pf"},l.createElement("label",{className:"field"},"项目",l.createElement("input",{value:e.name,onChange:p=>s("name",p.target.value)})),l.createElement("label",{className:"field"},"给谁用",l.createElement("input",{value:e.who,onChange:p=>s("who",p.target.value)})),l.createElement("label",{className:"field"},"凭什么认为有人要（写过去发生的事）",l.createElement("textarea",{rows:2,value:e.why,onChange:p=>s("why",p.target.value)})),l.createElement("label",{className:"field"},"什么情况下停",l.createElement("textarea",{rows:2,value:e.stop,onChange:p=>s("stop",p.target.value)})))),l.createElement("section",{className:"card pad plan"},l.createElement("h2",null,"任务和估时"),l.createElement("p",{className:"hint"},"每个任务要能判断做没做完。估三个数：顺利、一般、倒霉（十次里碰到一次的情况），单位是工作日。"),l.createElement("div",{className:"tb"},l.createElement("table",null,l.createElement("thead",null,l.createElement("tr",null,l.createElement("th",null,"号"),l.createElement("th",null,"任务"),l.createElement("th",null,"要先做完"),l.createElement("th",null,"顺利"),l.createElement("th",null,"一般"),l.createElement("th",null,"倒霉"),l.createElement("th",null))),l.createElement("tbody",null,e.tasks.map((p,f)=>l.createElement("tr",{key:p.id},l.createElement("td",null,p.id),l.createElement("td",null,l.createElement("input",{"aria-label":"任务",value:p.n,onChange:y=>c(f,{n:y.target.value})})),l.createElement("td",null,l.createElement("input",{"aria-label":"依赖的编号",className:"sm",placeholder:"如 1,2",defaultValue:p.dep.join(","),onBlur:y=>c(f,{dep:y.target.value.split(/[,，、\s]+/).filter(Boolean)})})),["a","m","b"].map(y=>l.createElement("td",{key:y},l.createElement("input",{"aria-label":{a:"顺利",m:"一般",b:"倒霉"}[y],className:"xs",type:"number",min:0,step:.5,value:p[y],onChange:x=>c(f,{[y]:d(x.target.value)})}))),l.createElement("td",null,l.createElement("button",{className:"link",onClick:()=>s("tasks",e.tasks.filter(y=>y.id!==p.id).map(y=>({...y,dep:y.dep.filter(x=>x!==p.id)})))},"删除"))))))),l.createElement("button",{className:"btn",onClick:()=>s("tasks",[...e.tasks,{id:String(Math.max(0,...e.tasks.map(p=>+p.id||0))+1),n:"新任务",dep:[],a:1,m:2,b:4}])},"加一个任务"),"err"in a&&l.createElement("p",{className:"say bad"},a.err,"，请改一下依赖。"),e.tasks.some(p=>!(p.a<=p.m&&p.m<=p.b))&&l.createElement("p",{className:"say bad"},"有任务的三个数不是从小到大。")),i&&n&&l.createElement("section",{className:"card pad plan"},l.createElement("h2",null,"多久能做完"),l.createElement("div",{className:"odds"},l.createElement("p",{className:o<.5?"low":""},l.createElement("b",null,Math.round(o*100),"%"),"按时的把握"),l.createElement("label",{className:"ctl"},l.createElement("span",null,"计划工作日"),l.createElement("input",{type:"range",min:1,max:Math.ceil(i.p95*1.4),value:e.days,onChange:p=>s("days",+p.target.value)}),l.createElement("b",null,e.days," 天"))),l.createElement(m4,{ends:i.ends,days:e.days}),l.createElement("p",{className:"say"},"如果只把“一般”加起来，会以为 ",m(n.end)," 天能完。实际上五成把握要 ",m(i.p50)," 天，八成 ",m(i.p80)," 天，九成五 ",m(i.p95)," 天。",o<.5?"现在的计划多半会延期：加时间、减范围，或者先解决最不确定的任务。":"对外承诺时，用八成把握的那个数。"),l.createElement("h3",null,"先后关系"),l.createElement("p",{className:"hint"},"怎么读：横向是时间。红色的在关键路径上，晚一天全体就晚一天；灰色虚线是可以拖的余量。"),l.createElement(p4,{s:n})),l.createElement("section",{className:"card pad plan"},l.createElement("h2",null,"风险"),l.createElement("div",{className:"tb"},l.createElement("table",null,l.createElement("thead",null,l.createElement("tr",null,l.createElement("th",null,"如果……就会……"),l.createElement("th",null,"可能性"),l.createElement("th",null,"影响"),l.createElement("th",null,"现在就做"),l.createElement("th",null,"负责人"),l.createElement("th",null))),l.createElement("tbody",null,e.risks.map((p,f)=>l.createElement("tr",{key:f},l.createElement("td",null,l.createElement("input",{"aria-label":"风险",value:p.r,onChange:y=>h(f,{r:y.target.value})})),["p","i"].map(y=>l.createElement("td",{key:y},l.createElement("select",{"aria-label":y==="p"?"可能性":"影响",value:p[y],onChange:x=>h(f,{[y]:+x.target.value})},["低","中","高"].map((x,g)=>l.createElement("option",{key:x,value:g+1},x))))),l.createElement("td",null,l.createElement("input",{"aria-label":"现在就做",value:p.now,onChange:y=>h(f,{now:y.target.value})})),l.createElement("td",null,l.createElement("input",{"aria-label":"负责人",className:"sm",value:p.who,onChange:y=>h(f,{who:y.target.value})})),l.createElement("td",null,l.createElement("button",{className:"link",onClick:()=>s("risks",e.risks.filter((y,x)=>x!==f))},"删除"))))))),l.createElement("button",{className:"btn",onClick:()=>s("risks",[...e.risks,{r:"",p:2,i:2,now:"",who:""}])},"加一条风险")),l.createElement("section",{className:"card pad plan"},l.createElement("h2",null,"交出去"),l.createElement(ye,{className:"btn main",text:u},"复制立项书"),l.createElement(ye,{className:"btn",text:()=>`你是预算有限、倾向于否决的审批人。请逐条挑这份立项书的毛病：哪个判断没有证据，哪个任务估得太乐观，哪个风险没写。最后给出通过、补材料或不通过。

`+u()},"复制给 AI 挑毛病"),l.createElement("p",{className:"hint"},"内容自动保存在这台设备。概率由 3000 次随机模拟得到，准不准取决于你估的三个数。")))}function m4({ends:e,days:t}){let a=Math.floor(e[0]),r=Math.ceil(e[e.length-1])+1,i=Math.min(40,Math.max(8,r-a)),n=(r-a)/i,s=Array(i).fill(0);e.forEach(d=>s[Math.min(i-1,Math.floor((d-a)/n))]++);let c=Math.max(...s),h=d=>20+(d-a)/(r-a)*760;return l.createElement("svg",{className:"hist",viewBox:"0 0 800 170",role:"img","aria-label":"完工天数的分布"},s.map((d,o)=>l.createElement("rect",{key:o,className:a+(o+.5)*n<=t?"in":"",x:h(a+o*n)+1,width:760/i-2,y:132-d/c*116,height:d/c*116})),Array.from({length:7},(d,o)=>a+(r-a)*o/6).map(d=>l.createElement("text",{key:d,x:h(d),y:"154"},Math.round(d))),t>=a&&t<=r&&l.createElement("path",{d:`M${h(t)} 8V134`}),l.createElement("text",{className:"u",x:"780",y:"168"},"工作日"))}function p4({s:e}){let t=e.rows.length*30+26,a=r=>210+r/(e.end||1)*570;return l.createElement("div",{className:"tb"},l.createElement("svg",{className:"gantt",viewBox:`0 0 800 ${t}`,style:{minWidth:560},role:"img","aria-label":"甘特图"},e.rows.map((r,i)=>l.createElement("g",{key:r.t.id},l.createElement("text",{x:"4",y:i*30+21},r.t.id,". ",r.t.n.slice(0,13),r.t.n.length>13?"…":""),r.slack>0&&l.createElement("path",{d:`M${a(r.e)} ${i*30+16}H${a(r.e+r.slack)}`}),l.createElement("rect",{className:r.slack?"":"cr",x:a(r.s),y:i*30+6,width:Math.max(3,a(r.e)-a(r.s)),height:"20",rx:"2"}))),[0,.25,.5,.75,1].map(r=>l.createElement("text",{key:r,className:"u",x:a(e.end*r),y:t-4},Math.round(e.end*r*10)/10," 天"))))}E();var u4=L.maps2;function c3(){return l.createElement("div",{className:"narrow"},l.createElement("header",{className:"lrn-h"},l.createElement("h1",null,"名校公开课对照表"),l.createElement("p",null,"按这些课的主题，找到本站对应的内容。这里只列主题，不含原课的讲义和录像，看原课请去原作者的账号。")),u4.map(e=>l.createElement("section",{key:e.n,className:"card pad mp"},l.createElement("h2",null,e.n),l.createElement("p",{className:"hint"},e.note,"。"),l.createElement("ul",null,e.rows.map(([t,...a])=>l.createElement("li",{key:t},l.createElement("b",null,t),l.createElement("span",null,a.map(r=>{let i=r.startsWith("/learn/")?L.course.tracks.find(c=>c.id===r.slice(7)):void 0,n=L.articles.find(c=>c.id===r),s=r.startsWith("/lab/")?L.labs.find(c=>c.id===r.slice(5)):void 0;return l.createElement(F,{key:r,to:i||s?r:(n?.kind==="example"?"/x/":"/a/")+r,className:"lk"},i?i.n+" 课程":s?s.t:n.title.split("：")[0])}))))))))}E();var o3=J(ee());E();var Kt=e=>e.stages.flatMap(t=>t.l);function k0(e){let[t,a]=e.split("."),r=L.course.tracks.find(s=>s.id===t),i=+a;if(!r||!i)return null;let n=0;for(let s=0;s<r.stages.length;s++)for(let c=0;c<r.stages[s].l.length;c++)if(++n===i)return{t:r,s,i:c,n:i,id:r.stages[s].l[c]};return null}function We(e){if(e[0]==="@"){let a=Fe.get(e.slice(1));return{title:a.title,kind:a.kind==="example"?"工程":"本站",words:a.words,pics:a.cover?1:0,code:0,lines:a.lines}}let t=L.course.meta[e];return{title:t.t,kind:"教程",words:t.w,pics:t.n,code:t.c}}var Ra=e=>Math.max(1,Math.round(Kt(e).reduce((t,a)=>t+(We(a).lines?We(a).lines/6:We(a).words/320+We(a).code*1.5+5),0)/60)),_a={c:"hw_uno",cpp:"w_motor",python:"jupyter",js:"todo",ts:"lamp",rust:"lab_probing",java:"docs1",linux:"ws_list",sec:"ws_all",webdev:"board",db:"docs2",hw:"hw_s3",ml:"lab_reduce_dim",aiapp:"dsh_after",anim:"bl_curve",game:"gd_editor",art:"uiTasks",eng:"pcb3d",csbase:"lab_quicksort",research:"lab_double_descent",career:"p_fullstack",biz:"lab_peeking",mathai:"lab_label_noise",dl:"lab_diffusion",llm:"lab_ngram",mlsys:"lab_matmul",pyweb:"ws_all",app:"p_excalidraw",unity:"unity_scene",ue:"bl_const"};E();var f4=80,g4=.8,y4=30,h3=40;function x4(e,t){return e.must.map(a=>{let[r,i]=String(a).split(":"),n=t.find(c=>c.id===r),s=i?.split(",").map(Number);return{t:n,ids:n.stages.filter((c,h)=>!s||s.includes(h+1)).flatMap(c=>c.l)}})}function d3(e,t,a){let r=v1(a),i=(m,u,p,f,y)=>{let x=r.shuffle(u);return{q:m,o:x,a:x.indexOf(u[p]),w:f,s:y}},n=e.qs.map(([m,u,p,f])=>i(m,u.map(String),p,f,"role")),s=new Set,c=[],h=e.pool,d=0,o=0;for(;n.length+c.length<y4&&o<200;){let m=h[d++%h.length],u=t[m].choice,p=gl[m]??[],f=p.length&&r.int(0,2)===0?r.pick(p)(r):r.pick(u);if(s.has(f.q)){o++;continue}s.add(f.q),c.push(i(f.q,f.o,f.a,f.w,m))}return r.shuffle([...n,...c])}var m3=(e,t)=>Math.round(e.filter((a,r)=>t[r]===a.a).length/e.length*100),v4={role:"",best:{},work:{},name:"",date:{}},{roles:p3,course:w4}=L;function E4(){return pe("grad",v4)}function b4(e,t,a,r={}){let i=o4(r),n=x4(e,w4.tracks),s=[...new Set(n.flatMap(u=>u.ids))],c=s.filter(u=>t[u]||t[u.slice(1)]).length,h=e.work.filter((u,p)=>(a.work[`${e.id}${p}`]??"").trim().length>3).length,d=c>=s.length*g4,o=(a.best[e.id]??0)>=f4,m=h===e.work.length;return{req:n,ids:s,ok:c,works:h,a:d,b:o,c:m,all:d&&o&&m&&i,wk:i}}E();var b1=J(ee());E();var Vn=["入门","进阶","深入"],Hn=[["先查授权","只能改编许可证允许的资料，并写明名称、链接、许可证、用了哪部分。没有写许可的，默认不能搬。"],["先说生活里像什么","抽象概念先给一个日常类比，再说它其实是什么、在哪里能亲眼看到。"],["从搭环境开始","技术类文章第一次出现的工具，要写清怎么装、怎样算装好。"],["例子真的跑过","每段代码都要自己运行过，把真实输出或报错贴进来。没跑过就写“未运行”。"],["有图","至少一张实际截图、实物照或真实结果图，并说明这张图怎么读。不要用 AI 生成的示意图冒充实物。"],["写出什么时候不适用","每个办法都有代价。只讲优点的稿子会被退回。"],["能检验","结尾给出 3 到 6 条能自己勾选的检查项。"],["说人话","短句，先结论后理由。不用排比，不喊口号，不写“赋能”“抓手”“在当今时代”。"]];function qn(e){return`请为中文知识库写一篇教程。主题：${e.topic||"______"}。读者：${e.who||"会用电脑但没学过这个的人"}。

先做这三件事，等我确认后再写正文：
1. 列出你打算参考的资料，每份写名称、链接、许可证。许可证不允许改编的只能放链接，不能改写它的内容。你没有亲自打开确认过的，标“未确认”。
2. 列出小节标题，每节用一句话说明读者学完能做什么。
3. 说出这个主题最常见的三个误解。

写正文时遵守：
${Hn.map(([t,a],r)=>`${r+1}. ${t}。${a}`).join(`
`)}

格式要求（程序会检查，不符合会被退回）：
- 整篇是一个 Markdown 文件，开头是这样的信息块：
---
title: 不超过 40 个字，说清读者能得到什么
column: ${e.column}
level: ${e.level}
tags: [两到四个词]
summary: 30 到 160 字，写具体内容，不写“本文将介绍”
sources:
- {n: 资料名称, u: "https://...", l: 许可证, w: 用了哪部分}
---
- 小节用“## 一、”“## 二、”编号，至少 4 节；不要用一级标题
- 正文 800 字以上，或 400 字加 30 行代码；技术类至少一段标明语言的代码或一张表格
- 图片写成 ![这张图说明什么](shot:图片名)，图片另存为 webp，放到 content/shots/
- 结尾有“## 检查”一节，用“- [ ] ”列出检查项
- 不写“首先/其次/最后/综上所述”，不用感叹号，不夸自己

${e.src?`可以使用的资料：
${e.src}

`:""}全部写完后做两件事：
1. 把每段代码实际运行一遍，贴出输出。你没有运行环境就明说，由我来跑。
2. 自己逐条对照上面的要求，列出不符合的地方并改掉。不确定的事实单独列出来，不要写进正文。
文件名：（用英文小写和连字符起一个文件名，例如 redis-basics）`}function k4(e){let t=e.replace(/\r\n/g,`
`).trim().match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/),a=t?.[1]??"",r=t?.[2]??e,i=f=>a.match(new RegExp(`^${f}:\\s*(.+)$`,"m"))?.[1].trim()??"",n=r.replace(/```[\s\S]*?```/g,""),s=n.replace(/[\s#>*`|\-[\]()]/g,"").length,c=(n.match(/^## /gm)??[]).length,h=a.match(/^\s*-\s*\{.*\}/gm)??[],d=(r.match(/^```/gm)??[]).length,o=[...r.matchAll(/^```(\S*)/gm)].filter((f,y)=>y%2===0),m=i("summary").length,u=(r.match(/```[\s\S]*?```/g)??[]).reduce((f,y)=>f+y.split(`
`).length-2,0),p=[...new Set(n.match(/赋能|抓手|在当今时代|综上所述|随着.{2,12}的发展|本文将介绍|众所周知|不言而喻/g)??[])];return[{n:"有开头信息块",ok:!!t,must:!0,fix:"文件最前面要有用 --- 包起来的 title、column 等信息"},{n:"标题 4 到 40 字",ok:i("title").length>=4&&i("title").length<=40,must:!0,fix:`现在是 ${i("title").length} 个字`},{n:"难度是入门、进阶或深入",ok:Vn.includes(i("level")),must:!0,fix:"改 level 那一行"},{n:"摘要 30 到 160 字",ok:m>=30&&m<=160,must:!0,fix:`现在是 ${m} 个字`},{n:"标签 2 到 4 个",ok:(()=>{let f=i("tags").replace(/[[\]]/g,"").split(/[,，]/).filter(y=>y.trim()).length;return f>=2&&f<=4})(),must:!0,fix:"写成 tags: [甲, 乙]"},{n:"每个来源都有链接和许可证",ok:h.length>0&&h.every(f=>/u:\s*"?https?:/.test(f)&&/\bl:\s*[^,}]+/.test(f)),must:!0,fix:'写成 - {n: 名称, u: "https://...", l: 许可证, w: 用了哪部分}'},{n:"至少 4 个小节",ok:c>=4,must:!0,fix:`现在有 ${c} 个`},{n:"正文 800 字以上，或 400 字加 30 行代码",ok:s>=800||s>=400&&u>=30,must:!0,fix:`现在约 ${s} 字，${u} 行代码`},{n:"有代码或表格",ok:d>=2||/^\|.+\|\s*\n\|[\s:|-]+\|/m.test(r),must:!1,fix:"技术类文章加一段能运行的代码，或一张对比表"},{n:"代码块成对并标明语言",ok:d%2===0&&o.every(f=>f[1]),must:!0,fix:"写成 ```python，结尾单独一行 ```"},{n:"没有一级标题",ok:!/^# /m.test(n),must:!0,fix:"标题写在信息块里，正文从 ## 开始"},{n:"有检查清单",ok:(r.match(/^- \[ \] /gm)??[]).length>=3,must:!1,fix:"结尾加 3 到 6 条 - [ ] 检查项"},{n:"有配图",ok:/!\[[^\]]+\]\((shot:\w+|https?:)/.test(r),must:!1,fix:"加一张实际截图或结果图"},{n:"写了代价或不适用的情况",ok:/(代价|缺点|不适合|不适用|局限|什么时候不|注意|陷阱|误解|风险)/.test(n),must:!1,fix:"加一段说明什么时候不该用"},{n:"没有套话",ok:p.length===0,must:!1,fix:"删掉："+p.join("、")}]}function $4(e){let t={id:"",n:"",d:"",stages:[]};for(let a of e.split(`
`).map(r=>r.trim()))if(/^# /.test(a)){let[r,i=""]=a.slice(2).split(/[|｜]/).map(n=>n.trim());t.n=r,t.d=i}else/^## /.test(a)?t.stages.push({n:a.slice(3).trim(),l:[]}):/^[-*]\s+/.test(a)&&t.stages.length&&t.stages[t.stages.length-1].l.push(a.replace(/^[-*]\s+/,""));return t.id="my-"+[...t.n].reduce((a,r)=>a*31+r.charCodeAt(0)>>>0,7).toString(36).slice(0,5),t.n&&t.stages.some(a=>a.l.length)?t:null}var Un=(e,t)=>`${e.id}-${String(t+1).padStart(2,"0")}`;function Wn(e){let t=0;return`# ${e.id} | ${e.n} | 共建 | ${e.d||e.n} | gear
`+e.stages.map((a,r)=>`## ${r+1} ${a.n.replace(/^\d+\s*/,"")}
`+a.l.map(()=>"@"+Un(e,t++)).join(`
`)).join(`
`)}function C4(e){let t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),a=s=>t(s).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/!\[([^\]]*)\]\(shot:\w+\)/g,"<em>［配图：$1］</em>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>').replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,"$1"),r=[],i=e.replace(/\r\n/g,`
`).replace(/^---\n[\s\S]*?\n---\n/,"").split(`
`),n=0;for(;n<i.length;){let s=i[n];if(/^```/.test(s)){let c=[];for(n++;n<i.length&&!/^```/.test(i[n]);)c.push(i[n++]);n++,r.push(`<pre class="mdout">${t(c.join(`
`))}</pre>`);continue}if(/^#{2,4} /.test(s)){let c=s.match(/^#+/)[0].length;r.push(`<h${c}>${a(s.slice(c+1))}</h${c}>`),n++;continue}if(/^\|/.test(s)&&/^\|[\s:|-]+\|?$/.test(i[n+1]??"")){let c=o=>o.replace(/^\||\|$/g,"").split("|").map(m=>a(m.trim())),h=c(s);n+=2;let d=[];for(;/^\|/.test(i[n]??"");)d.push("<tr>"+c(i[n++]).map(o=>`<td>${o}</td>`).join("")+"</tr>");r.push(`<div class="tb"><table><thead><tr>${h.map(o=>`<th>${o}</th>`).join("")}</tr></thead><tbody>${d.join("")}</tbody></table></div>`);continue}if(/^([-*]|\d+\.) /.test(s)){let c=/^\d/.test(s),h=[];for(;/^([-*]|\d+\.) /.test(i[n]??"");)h.push(`<li>${a(i[n++].replace(/^([-*]|\d+\.) (\[ \] )?/,""))}</li>`);r.push(c?`<ol>${h.join("")}</ol>`:`<ul>${h.join("")}</ul>`);continue}if(/^> /.test(s)){r.push(`<blockquote><p>${a(s.slice(2))}</p></blockquote>`),n++;continue}s.trim()&&r.push(`<p>${a(s)}</p>`),n++}return r.join("")}var N4=`# Redis 入门 | 从安装到做一个排行榜
## 搭环境
- 安装 Redis，并确认能连上
## 基本用法
- 字符串和过期时间
- 哈希、列表、集合
## 项目
- 做一个实时排行榜`;function u3({id:e}){let[t,a]=(0,b1.useState)(["write","check","course"].includes(e??"")?e:"write");return(0,b1.useEffect)(()=>{["write","check","course"].includes(e??"")&&a(e)},[e]),l.createElement("div",{className:"narrow make"},l.createElement("header",{className:"lrn-h"},l.createElement("h1",null,"一起写这个知识库"),l.createElement("p",null,"可以用 AI 帮忙，但标准不降。复制要求给它，写完贴回来检查，通过了再交。")),l.createElement("div",{className:"card pad tabline"},l.createElement("div",{className:"seg",role:"group","aria-label":"步骤"},[["write","1 复制写稿要求"],["check","2 检查和预览"],["course","3 搭一门新课"]].map(([r,i])=>l.createElement("button",{key:r,"aria-pressed":t===r,onClick:()=>a(r)},i))),l.createElement("p",null,"只想分享一个小知识点，用",l.createElement(F,{to:"/contribute"},"简短投稿"),"。")),t==="write"?l.createElement(S4,null):t==="check"?l.createElement(D4,null):l.createElement(M4,null))}function z4({file:e}){let t=[["先把上面的要求存成文件",`mkdir -p content/articles && nano ${e}`],["Claude Code",`claude -p "$(cat ${e})" > draft.md`],["Codex",`codex exec "$(cat ${e})" > draft.md`],["检查格式","python scripts/kb.py check draft.md"],["检查通过后入库","python scripts/kb.py add draft.md 文件名"],["重建网站数据","python scripts/build_content.py"]];return l.createElement("div",{className:"cli"},l.createElement("h3",null,"喜欢用命令行"),l.createElement("p",{className:"hint"},"在源码包的根目录运行。其他编程智能体同理，把文件内容交给它即可。第一稿之后，要自己读一遍、跑一遍代码。"),t.map(([a,r])=>l.createElement("div",{key:a},l.createElement("span",null,a),l.createElement("code",null,r),l.createElement(ye,{className:"link",text:r}))))}function S4(){let[e,t]=pe("make",{topic:"",who:"",column:"eng",level:"入门",src:""}),a=i=>n=>t(s=>({...s,[i]:n.target.value})),r=qn(e);return l.createElement(l.Fragment,null,l.createElement("section",{className:"card pad"},l.createElement("h2",null,"八条标准"),l.createElement("ol",{className:"rules"},Hn.map(([i,n])=>l.createElement("li",{key:i},l.createElement("b",null,i),n)))),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"填几项，得到给 AI 的要求"),l.createElement("div",{className:"pf"},l.createElement("label",{className:"field"},"主题",l.createElement("input",{value:e.topic,placeholder:"例如：用 Redis 做排行榜",onChange:a("topic")})),l.createElement("label",{className:"field"},"写给谁",l.createElement("input",{value:e.who,placeholder:"例如：会写 Python，没用过 Redis 的人",onChange:a("who")})),l.createElement("label",{className:"field"},"专栏",l.createElement("select",{value:e.column,onChange:a("column")},L.columns.map(i=>l.createElement("option",{key:i.id,value:i.id},i.name)))),l.createElement("label",{className:"field"},"难度",l.createElement("select",{value:e.level,onChange:a("level")},Vn.map(i=>l.createElement("option",{key:i},i))))),l.createElement("label",{className:"field"},"你确认过授权的资料（选填，一行一个）",l.createElement("textarea",{rows:3,value:e.src,placeholder:"名称，链接，许可证",onChange:a("src")})),l.createElement("pre",{className:"mdout tall"},r),l.createElement(ye,{className:"btn main",text:r},"复制写稿要求"),l.createElement(z4,{file:"prompt.md"})))}function D4(){let[e,t]=pe("draft",""),[a,r]=pe("drafts",[]),[i,n]=(0,b1.useState)(!1),s=(0,b1.useMemo)(()=>k4(e),[e]),c=s.filter(m=>!m.ok),h=c.filter(m=>m.must),d=e.match(/^title:\s*(.+)$/m)?.[1]??"没有标题",o=(0,b1.useMemo)(()=>i?C4(e):"",[i,e]);return l.createElement(l.Fragment,null,l.createElement("section",{className:"card pad"},l.createElement("h2",null,"把稿子贴进来"),l.createElement("textarea",{className:"dr","aria-label":"稿件",rows:14,spellCheck:!1,value:e,placeholder:`---
title: ……
---
## 一、……`,onChange:m=>t(m.target.value)}),e.trim()?l.createElement(l.Fragment,null,l.createElement("p",{className:"say"+(h.length?" bad":"")},h.length?`还有 ${h.length} 项必须改。`:c.length?`格式合格。建议再改 ${c.length} 处。`:"全部通过。交之前，找一个新手照着做一遍。"),l.createElement("ul",{className:"pck-l"},s.map(m=>l.createElement("li",{key:m.n,className:m.ok?"ok":"no"},l.createElement("b",null,m.ok?"通过":m.must?"必须改":"建议改","　",m.n),!m.ok&&l.createElement("span",null,m.fix)))),l.createElement("div",{className:"acts"},l.createElement("button",{className:"btn",onClick:()=>n(!i)},i?"收起预览":"预览"),l.createElement("button",{className:"btn",disabled:h.length>0,onClick:()=>r(m=>[{id:String(Date.now()),t:d,md:e,at:new Date().toLocaleDateString("zh-CN")},...m].slice(0,30))},"存到我的稿件"),h.length>0&&l.createElement(ye,{className:"btn main",text:`这篇稿子没有通过检查，请逐条修改，只改有问题的地方，改完把全文给我：
${c.map((m,u)=>`${u+1}. ${m.n}：${m.fix}`).join(`
`)}

${e}`},"复制给 AI 修改"),!h.length&&l.createElement(ye,{className:"btn main",text:e},"复制全文去提交"))):l.createElement("p",{className:"hint"},"程序只检查格式和有没有写到，不判断对错。事实、授权和代码要你自己核对。")),i&&l.createElement("section",{className:"card post"},l.createElement("h1",null,d),l.createElement("div",{className:"md",dangerouslySetInnerHTML:{__html:o}})),a.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"我的稿件（只在这台设备）"),l.createElement("ul",{className:"req"},a.map(m=>l.createElement("li",{key:m.id},l.createElement("button",{onClick:()=>{t(m.md),n(!0),scrollTo(0,0)}},l.createElement("b",null,m.t),l.createElement("span",null,m.at)),l.createElement("button",{className:"link",onClick:()=>r(u=>u.filter(p=>p.id!==m.id))},"删除"))))))}function M4(){let[e,t]=pe("outline",N4),[a]=pe("make",{topic:"",who:"",column:"eng",level:"入门",src:""}),r=$4(e),i=0;return l.createElement("section",{className:"card pad"},l.createElement("h2",null,"先写大纲"),l.createElement("p",null,"“# 课名 | 一句话说明”，“## 阶段”，“- 一课”。第一个阶段请从搭环境开始。"),l.createElement("textarea",{className:"dr","aria-label":"课程大纲",rows:10,value:e,onChange:n=>t(n.target.value)}),r?l.createElement(l.Fragment,null,l.createElement("p",{className:"say"},r.n,"：",r.stages.length," 个阶段，",r.stages.reduce((n,s)=>n+s.l.length,0)," 课。"),l.createElement("ol",{className:"crs"},r.stages.map((n,s)=>l.createElement("li",{key:s},l.createElement("b",null,n.n),l.createElement("ul",null,n.l.map(c=>{let h=Un(r,i++);return l.createElement("li",{key:h},l.createElement("span",null,c,l.createElement("small",null,h,".md")),l.createElement(ye,{className:"link",text:qn({...a,topic:`${c}（《${r.n}》第 ${i} 课，文件名用 ${h}）`})},"复制这一课的要求"))}))))),l.createElement("h3",null,"写完以后"),l.createElement("p",null,"把每一课存成对应的文件名，放进 content/articles，再把下面这段加到 content/learn/curriculum.txt 末尾，重建后就会出现在“课程”里，带进度和搜索。"),l.createElement("pre",{className:"mdout"},Wn(r)),l.createElement(ye,{className:"btn main",text:Wn(r)},"复制课程表")):l.createElement("p",{className:"say bad"},"还读不出一门课：需要一个 # 课名、至少一个 ## 阶段和一个 - 课。"))}E();var Xn=J(ee());E();var ja=J(ee()),yl={days:{},refs:{}},Yt=(e=new Date)=>e.toLocaleDateString("sv-SE"),Fa=5,$0=e=>Object.values(e??{}).reduce((t,a)=>t+a,0);function A4(e){let[,t,a]=e.split("/");return t==="l"?a.split(".")[0]:t==="learn"&&a?a:{sim:"仿真台",exam:"考试",job:"岗位",work:"工作",top:"论文",plan:"规划",code:"工程",career:"岗位",feed:"刷一刷",lab:"科研",x:"工程",a:"文章",hw:"硬件图册",lib:"书库",read:"书库",eyes:"眼界库",studio:"工作室",kit:"工作室"}[t]??""}function P4(e){let[,t]=pe("time",yl);(0,ja.useEffect)(()=>{let a=Date.now(),r=()=>{a=Date.now()},i=["pointermove","pointerdown","keydown","scroll","touchstart"];i.forEach(s=>addEventListener(s,r,{passive:!0}));let n=setInterval(()=>{let s=A4(e);!s||document.hidden||Date.now()-a>12e4||t(c=>{let h=Yt(),d={...c.days?.[h]??{}};d[s]=(d[s]??0)+Fa;let o={...c.refs??{}};return e.startsWith("/l/")&&(o[e.slice(3)]=(o[e.slice(3)]??0)+Fa),{days:{...c.days??{},[h]:d},refs:o}})},Fa*1e3);return()=>{clearInterval(n),i.forEach(s=>removeEventListener(s,r))}},[e,t])}var C0=e=>e<60?"不到 1 分钟":e<3600?Math.floor(e/60)+" 分钟":`${Math.floor(e/3600)} 小时${Math.floor(e/60)%60?` ${Math.floor(e/60)%60} 分`:""}`;function O4(){let[e,t]=pe("pomo",{end:0,k:"work",n:0}),[a,r]=(0,ja.useState)(0);(0,ja.useEffect)(()=>{if(r(Date.now()),!e.end)return;let n=setInterval(()=>r(Date.now()),1e3);return()=>clearInterval(n)},[e.end]);let i=e.end?Math.max(0,Math.round((e.end-a)/1e3)):0;return{p:e,left:i,over:e.end>0&&a>0&&i===0,start:(n,s)=>{t(c=>({end:Date.now()+s*6e4,k:n,n:c.n})),r(Date.now())},stop:(n=!1)=>t(s=>({...s,end:0,n:s.n+(n&&s.k==="work"?1:0)}))}}var Kn=["sources7","cwork","cfree","cstep","cpass","want","planform","rd","mine","own","boards","done","time","goal","grad","feed","pass","exam:log","exam:wrong","ask","plan","code","ino","unit","ghp","pomo","week","rebuild","est","solo","peek","drafts","outline","make"];function R4(){let[e,t]=pe("time",yl),[a]=v0(),[r]=E4(),[i]=pe("week",{}),[n]=pe("goal",60),[s,c]=(0,Xn.useState)(""),h=e.days??{},d=new Date,o=(d.getDay()+6)%7,m=20,u=Array.from({length:m*7},(P,B)=>{let Y=new Date(d);return Y.setDate(d.getDate()-((m-1)*7+o)+B),{k:Yt(Y),f:Y>d}}),p=Object.values(h).reduce((P,B)=>P+$0(B),0),f=u.slice(-7).reduce((P,B)=>P+$0(h[B.k]),0),y={};Object.values(h).forEach(P=>Object.entries(P).forEach(([B,Y])=>{y[B]=(y[B]??0)+Y}));let x=Object.entries(y).sort((P,B)=>B[1]-P[1]).slice(0,10),g=Math.max(1,...x.map(P=>P[1])),w=P=>L.course.tracks.find(B=>B.id===P)?.n??P,z=0;for(let P=u.findIndex(B=>B.k===Yt());P>=0;P--)if($0(h[u[P].k])>=300)z++;else if(u[P].k!==Yt())break;let D=L.roles.find(P=>P.id===r.role),C=D&&b4(D,a,r,i),S=Object.values(a).filter(Boolean).length,b=Object.entries(e.refs??{}).slice(-6).reverse().map(([P,B])=>({s:k0(P),v:B,k:P})).filter(P=>P.s),M=()=>{let P=Object.fromEntries(Kn.map(B=>[B,localStorage.getItem("vckb:"+B)]).filter(([,B])=>B));return JSON.stringify({v:1,at:Yt(),data:P})},j=P=>{try{let B=JSON.parse(P);if(B.v!==1||typeof B.data!="object")throw 0;for(let Y of Kn)typeof B.data[Y]=="string"&&(JSON.parse(B.data[Y]),localStorage.setItem("vckb:"+Y,B.data[Y]));c("已恢复，正在刷新……"),setTimeout(()=>location.reload(),600)}catch{c("这段文字不是本站导出的记录，没有做任何改动")}},[A,V]=(0,Xn.useState)("");return l.createElement("div",{className:"narrow me"},l.createElement("header",{className:"lrn-h"},l.createElement("h1",null,"学习记录"),l.createElement("p",null,"学习时间、进度、课内修改稿和项目笔记保存在当前浏览器，没有上传。")),l.createElement("section",{className:"card pad nums"},l.createElement("p",null,l.createElement("b",null,C0($0(h[Yt()]))),"今天，目标 ",n," 分钟"),l.createElement("p",null,l.createElement("b",null,C0(f)),"本周"),l.createElement("p",null,l.createElement("b",null,C0(p)),"一共"),l.createElement("p",null,l.createElement("b",null,z," 天"),"连续学习（每天 5 分钟以上）"),l.createElement("p",null,l.createElement("b",null,S),"学完的课和文章")),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"最近 ",m," 周"),l.createElement("div",{className:"heat",role:"img","aria-label":`最近 ${m} 周的学习热力图`},u.map(P=>{let B=$0(h[P.k])/60;return l.createElement("i",{key:P.k,title:`${P.k}：${Math.round(B)} 分钟`,className:P.f?"f":"h"+(B<1?0:B<n*.34?1:B<n*.67?2:B<n?3:4)})})),l.createElement("p",{className:"hint"},"一列是一周，从周一到周日。颜色越深学得越久，最深表示达到了每日目标。")),x.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"时间花在哪里"),l.createElement("ul",{className:"spent"},x.map(([P,B])=>l.createElement("li",{key:P},l.createElement("span",null,w(P)),l.createElement("i",{style:{width:B/g*100+"%"}}),l.createElement("b",null,C0(B)))))),b.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"最近学的课"),l.createElement("ul",{className:"req"},b.map(P=>l.createElement("li",{key:P.k},l.createElement(F,{to:"/l/"+P.k},l.createElement("b",null,We(P.s.id).title),l.createElement("span",null,P.s.t.n)),l.createElement("em",null,C0(P.v)))))),l.createElement(Editorial.Backup,{clearTime:()=>t(yl)}))}E();var Ie=J(ee()),_4={pick:{},text:{},got:{},flag:{}},Ia="ABCD",j4=e=>[Math.floor(e/3600),Math.floor(e/60)%60,Math.floor(e)%60].map(t=>String(t).padStart(2,"0")).join(":");function F4(){let{exam:e}=ve(),[t,a]=(0,Ie.useState)(null),[r,i]=(0,Ie.useState)(!1),[n,s]=pe("exam:run",null),[c,h]=pe("exam:log",[]),[d,o]=pe("exam:wrong",{});(0,Ie.useEffect)(()=>{e().then(a,()=>i(!0))},[e]);let m=(0,Ie.useMemo)(()=>t&&n?Tn(t,n.id,n.seed):null,[t,n?.id,n?.seed]);if(r)return l.createElement("div",{className:"narrow card pad"},l.createElement("h1",null,"题库没有加载出来"),l.createElement("p",null,"请刷新页面再试。"));if(!t)return l.createElement("div",{className:"narrow card pad"},l.createElement("p",null,"正在读取题库……"));let u=(f,y=Math.floor(Math.random()*9e5)+1e5)=>{let x=Tn(t,f,y);s({id:f,seed:y,left:x.minutes*60,at:Date.now(),ans:_4,done:!1}),scrollTo(0,0)};if(!n||!m)return l.createElement(I4,{start:u,log:c,wrong:d});if(n.done)return l.createElement(T4,{p:m,run:n,setRun:s,log:c,setLog:h,again:()=>u(n.id)});let p=f=>{s(y=>({...y,left:f,at:null,done:!0})),o(y=>{let x={...y};return m.choices.forEach((g,w)=>{let z=`${g.s}|${g.k}`;n.ans.pick[w]!==g.a?x[z]=(x[z]??0)+1:x[z]&&x[z]--}),Object.fromEntries(Object.entries(x).filter(([,g])=>g>0))}),scrollTo(0,0)};return l.createElement(B4,{key:n.seed,p:m,run:n,setRun:s,submit:p})}function I4({start:e,log:t,wrong:a}){let[r,i]=(0,Ie.useState)(""),[n,s]=(0,Ie.useState)("408"),c=Object.entries(a).sort((h,d)=>d[1]-h[1]).slice(0,6);return l.createElement("div",{className:"narrow exam-home"},l.createElement(rt,{title:"模拟考试",lead:"限时试卷包含单项选择题和综合题。交卷后可查阅逐题解析和给分依据。"}),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"408 全真模拟"),l.createElement("p",null,"题量、分值和时间与考研大纲相同：单选 40 道共 80 分，综合题 7 道共 70 分，限时 180 分钟。题目由本站编写，不是历年真题。"),l.createElement("button",{className:"btn main",onClick:()=>e("408")},"开始 408 模拟")),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"单科卷"),l.createElement("ul",{className:"subj"},Object.entries(Ot).map(([h,d],o)=>l.createElement("li",{key:h},l.createElement("button",{onClick:()=>e(h)},l.createElement("b",null,d),l.createElement("span",null,o<4?"15 道单选加综合题，60 分钟":"8 道单选，15 分钟")))))),c.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"你常错的章节"),l.createElement("ul",{className:"weak"},c.map(([h,d])=>{let[o,m]=h.split("|");return l.createElement("li",{key:h},l.createElement(F,{to:"/a/"+o},Ot[o],"：",m),l.createElement("span",null,"累计错 ",d," 道"))}))),t.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"考试记录"),l.createElement("div",{className:"tb"},l.createElement("table",null,l.createElement("thead",null,l.createElement("tr",null,l.createElement("th",null,"时间"),l.createElement("th",null,"试卷"),l.createElement("th",null,"得分"),l.createElement("th",null,"用时"),l.createElement("th",null,"试卷编号"))),l.createElement("tbody",null,t.slice(0,10).map((h,d)=>l.createElement("tr",{key:d},l.createElement("td",null,h.when),l.createElement("td",null,h.id==="408"?"408 全真模拟":Ot[h.id]),l.createElement("td",null,h.got," / ",h.full),l.createElement("td",null,h.mins," 分钟"),l.createElement("td",null,l.createElement("button",{className:"link",onClick:()=>e(h.id,h.seed)},h.seed,"，重做")))))))),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"和同学考同一份"),l.createElement("p",null,"试卷编号相同，题目就完全相同。"),l.createElement("div",{className:"ctl"},l.createElement("select",{"aria-label":"试卷",value:n,onChange:h=>s(h.target.value)},l.createElement("option",{value:"408"},"408 全真模拟"),Object.entries(Ot).map(([h,d])=>l.createElement("option",{key:h,value:h},d))),l.createElement("input",{"aria-label":"试卷编号",inputMode:"numeric",placeholder:"例如 520131",value:r,onChange:h=>i(h.target.value.replace(/\D/g,"").slice(0,6))}),l.createElement("button",{className:"btn",disabled:!r,onClick:()=>e(n,+r)},"按编号开始"))))}function B4({p:e,run:t,setRun:a,submit:r}){let[,i]=(0,Ie.useState)(0),[n,s]=(0,Ie.useState)(!1),c=Math.max(0,t.left-(t.at?(Date.now()-t.at)/1e3:0)),h=(0,Ie.useRef)(!1),d=t.ans,o=!t.at;(0,Ie.useEffect)(()=>{let x=setInterval(()=>i(g=>g+1),1e3);return()=>clearInterval(x)},[]),(0,Ie.useEffect)(()=>{c<=0&&!h.current&&(h.current=!0,r(0))});let m=x=>a(g=>g&&{...g,ans:x(g.ans)}),u=Object.keys(d.pick).length,p=new Set(Object.entries(d.text).filter(([,x])=>x.trim()).map(([x])=>x.split("-")[0])).size,f=x=>{let g=document.getElementById(x);g?.scrollIntoView(),g?.focus({preventScroll:!0})},y="";return l.createElement("div",{className:"cols exam"},l.createElement("div",{className:"card post"},l.createElement("h1",null,e.name),l.createElement("p",{className:"hint"},"试卷编号 ",e.seed,"，满分 ",Ln(e)," 分，限时 ",e.minutes," 分钟。答案自动保存，刷新或关闭页面后可以继续。"),o?l.createElement("div",{className:"paused"},l.createElement("p",null,"考试已暂停，题目先收起来了。"),l.createElement("button",{className:"btn main",onClick:()=>a(x=>x&&{...x,at:Date.now()})},"继续考试")):l.createElement(l.Fragment,null,l.createElement("h2",null,"一、单项选择题（每题 2 分）"),l.createElement("ol",{className:"qs"},e.choices.map((x,g)=>{let w=x.s!==y&&e.id==="408"?l.createElement("h3",null,Ot[y=x.s]):null;return l.createElement("li",{key:g,id:"q"+g,tabIndex:-1},w,l.createElement("fieldset",null,l.createElement("legend",null,g+1,". ",x.q),x.o.map((z,D)=>l.createElement("label",{key:D,className:d.pick[g]===D?"on":""},l.createElement("input",{type:"radio",name:"q"+g,checked:d.pick[g]===D,onChange:()=>m(C=>({...C,pick:{...C.pick,[g]:D}}))}),l.createElement("span",null,Ia[D],". ",z)))),l.createElement("label",{className:"inl"},l.createElement("input",{type:"checkbox",checked:!!d.flag[g],onChange:z=>m(D=>({...D,flag:{...D.flag,[g]:z.target.checked}}))}),"标记，稍后再看"))})),e.bigs.length>0&&l.createElement(l.Fragment,null,l.createElement("h2",null,"二、综合应用题"),l.createElement("p",{className:"hint"},"像考场上一样写出步骤。也可以写在纸上，交卷后对照给分点自己打分。"),l.createElement("ol",{className:"qs"},e.bigs.map((x,g)=>l.createElement("li",{key:g,id:"b"+g,tabIndex:-1},l.createElement("p",{className:"stem"},l.createElement("b",null,e.choices.length+g+1,". （",Pa(x)," 分，",Ot[x.s],"）"),x.q.trim()),x.parts.map((w,z)=>l.createElement("label",{key:z,className:"field"},"（",z+1,"）",w.q,"（",w.p," 分）",l.createElement("textarea",{rows:w.p>6?9:4,value:d.text[`${g}-${z}`]??"",onChange:D=>{let C=D.target.value;m(S=>({...S,text:{...S.text,[`${g}-${z}`]:C}}))}}))))))),l.createElement("div",{className:"end"},l.createElement("button",{className:"btn main",onClick:()=>{s(!0),f("sheet")}},"交卷")))),l.createElement("aside",{className:"side sheet",id:"sheet",tabIndex:-1},l.createElement("div",{className:"card stick pad"},l.createElement("p",{className:"clock"+(c<600?" low":""),role:"timer","aria-label":"剩余时间"},j4(c)),!o&&l.createElement("button",{className:"btn",onClick:()=>a(x=>x&&{...x,left:c,at:null})},"暂停"),l.createElement("h2",null,"答题卡"),l.createElement("div",{className:"cells"},e.choices.map((x,g)=>l.createElement("button",{key:g,className:(d.pick[g]!==void 0?"fill":"")+(d.flag[g]?" flag":""),"aria-label":`第 ${g+1} 题，${d.pick[g]!==void 0?"已答":"未答"}${d.flag[g]?"，已标记":""}`,onClick:()=>f("q"+g)},g+1))),e.bigs.length>0&&l.createElement("div",{className:"cells big"},e.bigs.map((x,g)=>l.createElement("button",{key:g,className:Object.keys(d.text).some(w=>w.startsWith(g+"-")&&d.text[w].trim())?"fill":"","aria-label":`综合题第 ${e.choices.length+g+1} 题`,onClick:()=>f("b"+g)},e.choices.length+g+1))),l.createElement("p",{className:"hint"},"单选已答 ",u," / ",e.choices.length,e.bigs.length>0&&`，综合题已写 ${p} / ${e.bigs.length}`),n?l.createElement("div",{className:"confirm"},l.createElement("p",null,u<e.choices.length?`还有 ${e.choices.length-u} 道单选没答。`:"单选都答完了。","交卷后不能再改。"),l.createElement("button",{className:"btn main",onClick:()=>r(c)},"确定交卷"),l.createElement("button",{className:"btn",onClick:()=>s(!1)},"再检查一下")):l.createElement("button",{className:"btn main",onClick:()=>s(!0)},"交卷"),l.createElement("button",{className:"link",onClick:()=>a(()=>null)},"放弃这份试卷"))))}function T4({p:e,run:t,setRun:a,log:r,setLog:i,again:n}){let s=t.ans,c=(0,Ie.useMemo)(()=>Q2(e,s),[e,s]),[h,d]=(0,Ie.useState)(!0),o=Math.max(1,Math.round((e.minutes*60-t.left)/60)),m=e.bigs.every((g,w)=>g.parts.every((z,D)=>s.got[`${w}-${D}`]!==void 0)),u=r[0]?.seed===e.seed&&r[0]?.got===c.total,p=(g,w)=>a(z=>z&&{...z,ans:{...z.ans,got:{...z.ans.got,[g]:w}}}),f=()=>{let g=new Date,w=`${g.getMonth()+1}月${g.getDate()}日 ${String(g.getHours()).padStart(2,"0")}:${String(g.getMinutes()).padStart(2,"0")}`;i(z=>[{id:e.id,seed:e.seed,when:w,got:c.total,full:c.full,mins:o},...z].slice(0,30))},y=c.right.filter(g=>!g).length,x=()=>["我刚做完一份模拟卷，请按给分点批改我的综合题。","要求：先逐问给分并说明扣分原因；只指出第一处错误，不要直接给完整答案；最后总结我最该补的一个知识点。",...e.bigs.map((g,w)=>[`
【第 ${e.choices.length+w+1} 题】${g.q.trim()}`,...g.parts.map((z,D)=>`（${D+1}）${z.q}（${z.p} 分）
我的作答：${s.text[`${w}-${D}`]?.trim()||"（空）"}
参考答案：${z.a}`)].join(`
`))].join(`
`);return l.createElement("div",{className:"narrow exam-rep"},l.createElement("header",{className:"card phead"},l.createElement("h1",null,e.name,"：成绩"),l.createElement("p",{className:"score"},l.createElement("b",null,c.total)," / ",c.full," 分"),l.createElement("p",null,"单选 ",c.choice," / ",e.choices.length*2,e.bigs.length>0&&`，综合题 ${c.big} / ${c.full-e.choices.length*2}${m?"":"（还没有打完分）"}`,"。用时 ",o," 分钟，试卷编号 ",e.seed,"。"),l.createElement("div",{className:"acts"},l.createElement("button",{className:"btn main",disabled:u,onClick:f},u?"已记入考试记录":"记入考试记录"),l.createElement("button",{className:"btn",onClick:n},"换一份再考"),l.createElement("button",{className:"btn",onClick:()=>a(null)},"回到考试首页"))),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"先补哪里"),l.createElement("p",{className:"hint"},"按得分率从低到高排列。"),l.createElement("ul",{className:"topics"},c.topics.slice(0,12).map(g=>l.createElement("li",{key:g.s+g.k},l.createElement(F,{to:"/a/"+g.s},Ot[g.s],"：",g.k),l.createElement("meter",{min:0,max:g.full,low:g.full*.6,high:g.full*.85,optimum:g.full,value:g.got},g.got,"/",g.full),l.createElement("span",null,g.got," / ",g.full))))),e.bigs.length>0&&l.createElement("section",{className:"card pad"},l.createElement("h2",null,"综合题：对照给分点打分"),l.createElement("p",{className:"hint"},"步骤对、结果错，可以给一半。对自己严一点，考试时老师不会猜你的意思。"),l.createElement(ye,{className:"btn",text:x},"复制给 AI 批改"),l.createElement("ol",{className:"qs"},e.bigs.map((g,w)=>l.createElement("li",{key:w},l.createElement("p",{className:"stem"},l.createElement("b",null,e.choices.length+w+1,". "),g.q.trim()),g.parts.map((z,D)=>{let C=`${w}-${D}`;return l.createElement("div",{key:D,className:"ref"},l.createElement("p",null,l.createElement("b",null,"（",D+1,"）",z.q)),l.createElement("p",{className:"mine"},l.createElement("span",null,"你的作答"),s.text[C]?.trim()||"没有作答"),l.createElement("div",{className:"key"},l.createElement("span",null,"参考答案"),l.createElement("pre",null,z.a)),l.createElement(L4,{p:z.p,v:s.got[C],set:S=>p(C,S)}))}))))),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"单选讲解"),l.createElement("div",{className:"seg",role:"group","aria-label":"显示范围"},l.createElement("button",{"aria-pressed":h,onClick:()=>d(!0)},"只看错题（",y,"）"),l.createElement("button",{"aria-pressed":!h,onClick:()=>d(!1)},"全部")),h&&!y&&l.createElement("p",null,"单选全对。"),l.createElement("ol",{className:"qs"},e.choices.map((g,w)=>h&&c.right[w]?null:l.createElement("li",{key:w},l.createElement("fieldset",{disabled:!0},l.createElement("legend",null,w+1,". ",g.q),g.o.map((z,D)=>l.createElement("label",{key:D,className:D===g.a?"yes":s.pick[w]===D?"no":""},l.createElement("input",{type:"radio",readOnly:!0,checked:s.pick[w]===D}),l.createElement("span",null,Ia[D],". ",z)))),l.createElement("p",{className:"why"},l.createElement("b",null,s.pick[w]===void 0?"没有作答，":c.right[w]?"答对了。":"",c.right[w]?"":`正确答案是 ${Ia[g.a]}。`),g.w,l.createElement(F,{to:"/a/"+g.s,className:"lk"},Fe.get(g.s).title.split("：")[0])))))))}function L4({p:e,v:t,set:a}){return l.createElement("div",{className:"ctl give"},l.createElement("span",null,"给自己"),l.createElement("div",{className:"seg",role:"group","aria-label":"得分"},[...new Set([0,Math.round(e/2),e])].map(r=>l.createElement("button",{key:r,"aria-pressed":t===r,onClick:()=>a(r)},r," 分"))),e>3&&l.createElement("input",{type:"number","aria-label":"其他分数",min:0,max:e,value:t??"",placeholder:"其他",onChange:r=>a(Math.max(0,Math.min(e,Math.round(+r.target.value))))}))}E();var Ba=J(ee());function G4(e,t){return[`mkdir -p ${e} && cd ${e}`,...t.map(a=>`${a.path.includes("/")?`mkdir -p '${a.path.slice(0,a.path.lastIndexOf("/"))}' && `:""}cat > '${a.path}' <<'__EOF__'
${d1(a.html)}
__EOF__`)].join(`
`)+`
`}function Yn({id:e,body:t}){let a=Fe.get(e),r=t.files,[i,n]=(0,Ba.useState)("read"),[s,c]=(0,Ba.useState)(0),h=r[s],d=(0,Ba.useMemo)(()=>{let m=new Map;return r.forEach((u,p)=>{let f=u.path.lastIndexOf("/"),y=f<0?"":u.path.slice(0,f);m.set(y,[...m.get(y)??[],{i:p,name:u.path.slice(f+1)}])}),[...m].sort((u,p)=>u[0].localeCompare(p[0]))},[r]),o=m=>{let u=r.findIndex(p=>p.path===m);u>=0&&(c(u),n("code"),scrollTo(0,0))};return l.createElement("div",{className:"narrow wide"},l.createElement("header",{className:"card phead"},l.createElement("p",{className:"crumb"},l.createElement(F,{to:"/x"},"范例工程")," / ",l.createElement(F,{to:"/c/"+a.column},h1.get(a.column).name)),l.createElement("h1",null,a.title),l.createElement("div",{className:"info"},l.createElement("span",null,r.length," 个文件，",a.lines," 行"),l.createElement("span",null,"难度：",a.level),l.createElement("span",null,a.tags.join("、"))),l.createElement("div",{className:"seg",role:"group","aria-label":"切换内容"},l.createElement("button",{"aria-pressed":i==="read",onClick:()=>n("read")},"架构讲解"),l.createElement("button",{"aria-pressed":i==="code",onClick:()=>n("code")},"全部代码"))),i==="read"?l.createElement("div",{className:"exread"+(t.steps?"":" one")},l.createElement("article",{className:"card post"},t.steps&&l.createElement(En,{steps:t.steps}),t.diagram&&l.createElement(yn,{d:t.diagram,name:a.title,onOpen:o}),t.how&&l.createElement(i2,{how:t.how,onOpen:o}),l.createElement(ga,{html:t.html}),l.createElement("div",{className:"end"},l.createElement("button",{className:"btn main",onClick:()=>{n("code"),scrollTo(0,0)}},"开始读代码"))),t.steps&&l.createElement("aside",{className:"side right"},l.createElement("div",{className:"card stick"},l.createElement(wn,{steps:t.steps,now:"",toc:t.toc})))):l.createElement("div",{className:"ide card"},l.createElement("nav",{className:"tree","aria-label":"文件"},l.createElement("p",{className:"hint"},"数字是建议的阅读顺序"),d.map(([m,u])=>l.createElement("div",{key:m},m&&l.createElement("p",null,m,"/"),l.createElement("ul",null,u.map(p=>l.createElement("li",{key:p.i,className:m?"in":""},l.createElement("button",{"aria-current":p.i===s?"true":void 0,onClick:()=>c(p.i)},l.createElement("i",null,p.i+1),p.name)))))),l.createElement(ye,{className:"btn",text:()=>G4(e,r)},"复制整个工程"),l.createElement("p",{className:"hint"},"粘贴到 macOS、Linux 或 WSL 的终端，会自动建好所有文件。")),l.createElement("section",{className:"view","aria-label":h.path},l.createElement("label",{className:"pick"},"文件",l.createElement("select",{value:s,onChange:m=>c(+m.target.value)},r.map((m,u)=>l.createElement("option",{key:m.path,value:u},u+1,". ",m.path)))),l.createElement("div",{className:"view-top"},l.createElement("p",null,l.createElement("b",null,h.path),l.createElement("span",null,h.note)),l.createElement(ye,{key:h.path,className:"btn",text:()=>d1(h.html)})),l.createElement("div",{className:"code"},l.createElement("pre",{tabIndex:0,dangerouslySetInnerHTML:{__html:h.html}})),l.createElement("div",{className:"pager"},l.createElement("button",{disabled:!s,onClick:()=>c(s-1)},"上一个文件"),l.createElement("button",{disabled:s===r.length-1,onClick:()=>c(s+1)},"下一个文件")))))}function V4(){let e=L.articles.filter(t=>t.kind==="example");return l.createElement("div",{className:"narrow"},l.createElement(rt,{title:"范例工程",lead:`${e.length} 个可以运行的多文件项目，共 ${e.reduce((t,a)=>t+(a.lines??0),0).toLocaleString("en-US")} 行带注释的代码。先看架构讲解，再按顺序读代码。`}),l.createElement("section",{className:"card"},l.createElement("ul",{className:"list"},e.map(t=>l.createElement(On,{key:t.id,a:t})))))}E();var xl=J(ee()),Zn=[...new Set(L.minds.map(e=>e.group))];function H4({id:e}){let t=L.minds.find(r=>r.id===e)??L.minds[0],{go:a}=Le();return l.createElement("div",{className:"full"},l.createElement("header",{className:"card phead"},l.createElement("h1",null,"思维导图"),l.createElement("p",null,"按技术栈查看知识点与开发顺序。技术方案见",l.createElement(F,{to:"/atlas"},"工程选型图"),"，模块关系见",l.createElement(F,{to:"/x"},"范例工程"),"。")),l.createElement("div",{className:"desk"},l.createElement("div",{className:"desk-list"},l.createElement("label",{className:"desk-pick"},"选择技术栈",l.createElement("select",{value:t.id,onChange:r=>a("/mind/"+r.target.value)},Zn.map(r=>l.createElement("optgroup",{key:r,label:r},L.minds.filter(i=>i.group===r).map(i=>l.createElement("option",{key:i.id,value:i.id},i.title)))))),l.createElement("div",{className:"desk-nav"},Zn.map(r=>l.createElement("div",{key:r},l.createElement("h2",null,r),l.createElement("ul",null,L.minds.filter(i=>i.group===r).map(i=>l.createElement("li",{key:i.id},l.createElement("button",{"aria-current":i.id===t.id?"page":void 0,onClick:()=>a("/mind/"+i.id)},i.title)))))))),l.createElement(q4,{key:t.id,m:t})))}function q4({m:e}){let[t,a]=(0,xl.useState)("r"),[r,i]=(0,xl.useState)(""),[n,s]=(0,xl.useState)({}),[c,h]=(0,xl.useState)("map"),d=g1(e.root,t)??e.root,o=m=>{a(m),i(g1(e.root,m)?.t??"")};return l.createElement(l.Fragment,null,l.createElement("section",{className:"desk-main","aria-label":e.title},l.createElement("div",{className:"desk-bar"},l.createElement("p",null,l.createElement("b",null,e.title),l.createElement("span",null,e.one)),l.createElement("div",{className:"seg",role:"group","aria-label":"显示方式"},l.createElement("button",{"aria-pressed":c==="map",onClick:()=>h("map")},"导图"),l.createElement("button",{"aria-pressed":c==="list",onClick:()=>h("list")},"大纲"))),c==="map"?l.createElement(Pn,{root:e.root,sel:t,setSel:o,fold:n,setFold:s}):l.createElement("div",{className:"outline"},l.createElement(Da,{n:e.root,sel:t,setSel:o}))),l.createElement("aside",{className:"desk-side","aria-label":"节点说明"},l.createElement("p",{className:"mind-n"},l.createElement("b",null,d.text)),d.note&&l.createElement("p",{className:"mind-d"},d.note,"。"),d.children.length>0&&l.createElement("ul",{className:"mind-c"},d.children.map(m=>l.createElement("li",{key:m.id},l.createElement("button",{onClick:()=>o(m.id)},l.createElement("b",null,m.text),m.note&&l.createElement("span",null,m.note))))),r&&l.createElement(fa,{id:r,onTerm:i}),!r&&!d.note&&!d.children.length&&l.createElement("p",{className:"hint"},"这一项在下面的教程里有详细讲解。"),l.createElement("h2",{className:"mind-h"},"学这个技术栈看这些"),l.createElement("ul",{className:"term-a"},e.links.map(m=>l.createElement("li",{key:m},l.createElement(F,{to:dt(Fe.get(m))},Fe.get(m).title))))))}E();var Ta=J(ee());E();function U4(e){let t=a=>a.test(e);return[{n:"目标",ok:e.trim().length>7&&t(/(帮我|请|实现|写|做|分析|修|整理|生成|检查|审查|翻译|设计|解释|列出|比较|改)/),why:"模型不知道要交付什么，就会给一篇泛泛的介绍",add:"目标：交付______，用来______"},{n:"背景",ok:t(/(背景|现在|目前|因为|正在|用户是|我是|面向|给.{1,12}(看|用|讲)|场景|读者)/),why:"缺少读者和场景，只能按最普通的情况写",add:"背景：给______用，目前______"},{n:"范围和不做",ok:t(/(不要|不能|不用|只(要|改|处理|报|写|看)|仅|除了|无需|禁止|不许|范围)/),why:"没写不做什么，它会顺手多做，改动就难审查",add:"只改______，不要动______"},{n:"验收标准",ok:t(/(\d+\s*(字|条|个|段|行|秒|步|%|项|次|句|分钟)|通过|测试|标准|必须|满足|等于|不超过|至少)/),why:"“写好一点”没法判断做到没有",add:"做到这些算完成：1.______ 2.______（写成能检查的）"},{n:"输出格式",ok:t(/(格式|表格|JSON|json|列表|markdown|Markdown|分点|按.{1,8}(排|输出)|每(条|段|行)|先.{1,20}再)/),why:"没有形状，每次结果长得都不一样",add:"输出格式：先______，再______"},{n:"例子",ok:t(/(例如|比如|示例|例子|像这样|→|=>|输入[:：]|样例)/),why:"一个好例子胜过三句形容",add:"例子：输入______ → 输出______；边界情况：______"},{n:"不确定时怎么办",ok:t(/(不确定|不知道|没有.{0,6}(就|则|时)|缺少|先问|问我|找不到|停下|拿不准|说明原因)/),why:"不说明，它会自己编一个补上",add:"信息不够时先问我，最多三个问题；资料里没有的，写“没有找到”"},{n:"怎样证明做对了",ok:t(/(运行|测试|依据|来源|引用|证据|核对|验证|命令|出处|自查|检查)/),why:"只听它说“完成了”不可靠",add:"完成后给出验证方法：运行______，应看到______"}]}var W4=e=>[...new Set(e.match(/世界顶级|资深专家|完美|高质量|尽可能好|认真|仔细|好一点|专业一点|高级感|大气|优化一下|随便|你懂的|等等/g)??[])],Jn=[{k:"goal",n:"要做什么",ph:"一个记录猫咪体重的网页",miss:"还没说要做什么",need:!0},{k:"who",n:"给谁用，在什么场景",ph:"我和家人，用手机在宠物医院门口记",miss:"没写给谁用",need:!0},{k:"must",n:"必须能做到",ph:"一行写一条",miss:"没写必须有的功能",need:!0,area:!0},{k:"done",n:"验收标准",ph:`刷新后数据还在
体重输入负数会被拦下`,miss:"没有验收标准，做完说不清对不对",need:!0,area:!0},{k:"not",n:"明确不做",ph:`不做登录
不做多人共享`,miss:"没写不做什么，AI 容易多做",need:!0,area:!0},{k:"stack",n:"技术与环境（选填）",ph:"不懂可以留空",miss:"",need:!1}],X4=e=>(e??"").split(`
`).map(t=>t.trim()).filter(Boolean);function K4(e){let t=[`我要做：${e.goal?.trim()||"______"}`,`使用者和场景：${e.who?.trim()||"______"}`],a=(r,i)=>{let n=X4(i);t.push("",r,...n.length?n.map((s,c)=>`${c+1}. ${s}`):["1. ______"])};return a("必须能做到",e.must),a("验收标准，每条都要能当场验证",e.done),a("明确不做",e.not),t.push("",e.stack?.trim()?`技术与环境：${e.stack.trim()}`:"技术方案：请给出两种真正不同的方案，比较难度、维护和费用，等我选定。"),t.push("","工作方式","1. 先复述你的理解，列出不确定的地方和打算采用的假设，等我确认。","2. 每次只做一个能单独验证的小步，做完给出运行结果作为证据。","3. 不许为了通过检查而修改检查本身。","4. 遇到需要我决定的事就停下来问。"),t.join(`
`)}function f3(){let[e,t]=pe("prompt",{}),a=ve(),r=Jn.filter(c=>c.need&&!e[c.k]?.trim()),i=K4(e),n=Object.values(e).some(c=>c?.trim()),s=["好看","高级","简单","快一点","智能","大气"].filter(c=>Object.values(e).join("").includes(c));return l.createElement("div",{className:"narrow"},l.createElement(rt,{title:"需求说明生成器",lead:"左边填，右边自动生成可以直接发给 AI 的任务说明。内容只保存在这台设备上。"}),l.createElement(Z4,null),l.createElement("div",{className:"maker"},l.createElement("section",{className:"card pad"},l.createElement("h2",null,"填写"),Jn.map(c=>l.createElement("label",{className:"field",key:c.k},c.n,"area"in c?l.createElement("textarea",{rows:3,value:e[c.k]??"",placeholder:c.ph,onChange:h=>t(d=>({...d,[c.k]:h.target.value}))}):l.createElement("input",{value:e[c.k]??"",placeholder:c.ph,onChange:h=>t(d=>({...d,[c.k]:h.target.value}))})))),l.createElement("section",{className:"card pad"},l.createElement("h2",null,"生成结果"),l.createElement("pre",{className:"out",tabIndex:0},i),l.createElement("div",{className:"acts"},l.createElement(ye,{className:"btn main",text:i})),n&&l.createElement("ul",{className:"lint","aria-live":"polite"},r.map(c=>l.createElement("li",{key:c.k},c.miss)),s.map(c=>l.createElement("li",{key:c},"“",c,"”没法验收，换成能看见或能测量的说法")),!r.length&&!s.length&&l.createElement("li",{className:"fine"},"可以发出去了")),a.full&&l.createElement(Y4,{text:i,ready:!r.length}),l.createElement("p",{className:"hint"},"写法说明见",l.createElement(F,{to:"/a/write-spec"},"《需求说明怎么写》"),"，其他场景见",l.createElement(F,{to:"/a/prompt-recipes"},"《常用提示词十条》"),"。"))))}function Y4({text:e,ready:t}){let a=ve(),[r,i]=(0,Ta.useState)(""),[n,s]=(0,Ta.useState)(""),[c,h]=(0,Ta.useState)(null);return l.createElement("div",{className:"compose"},l.createElement("button",{className:"btn",disabled:!t||r==="run",onClick:async()=>{i("run"),s("");try{h(await a.compose(e)),i("")}catch(d){i("err"),s(d.message)}}},r==="run"?"正在起草、审查、修订……":"让模型出方案"),r==="err"&&l.createElement("p",{className:"err",role:"alert"},n),c&&l.createElement("div",null,l.createElement("h3",null,"修订后的方案"),l.createElement("pre",{className:"out"},c.final),l.createElement("details",null,l.createElement("summary",null,"初稿"),l.createElement("pre",{className:"out"},c.draft)),l.createElement("details",null,l.createElement("summary",null,"审查意见"),l.createElement("pre",{className:"out"},c.review))))}function Z4(){let[e,t]=pe("pcheck",""),a=U4(e),r=a.filter(n=>!n.ok),i=W4(e);return l.createElement("section",{className:"card pad pck"},l.createElement("h2",null,"提示词体检"),l.createElement("p",null,"把你平时写的提示词贴进来，看缺了哪几样。方法见",l.createElement(F,{to:"/a/prompt-patterns",className:"lk"},"二十种提示词写法"),"。"),l.createElement("textarea",{"aria-label":"你的提示词",rows:5,value:e,placeholder:"例如：帮我写一个登录页面，好看一点",onChange:n=>t(n.target.value)}),e.trim()?l.createElement(l.Fragment,null,l.createElement("p",{className:"say"+(r.length>3?" bad":"")},"写到了 ",a.length-r.length," / ",a.length," 项。",r.length===0?"该有的都有了。接下来拿 20 个真实例子试，比继续改措辞有用。":r.length>3?"太简单了，模型只能猜。先补下面前两项。":"不错，再补一两处。",i.length>0&&`“${i.join("、")}”基本不起作用，可以删掉。`),l.createElement("ul",{className:"pck-l"},a.map(n=>l.createElement("li",{key:n.n,className:n.ok?"ok":"no"},l.createElement("b",null,n.ok?"有":"缺","　",n.n),!n.ok&&l.createElement("span",null,n.why,"。")))),r.length>0&&l.createElement(ye,{className:"btn main",text:e.trim()+`

`+r.map(n=>n.add).join(`
`)},"复制补全后的骨架"),l.createElement("p",{className:"hint"},"只检查有没有写到，不判断写得好不好。简单的小事不需要八项全有。")):l.createElement("p",{className:"hint"},"贴入后立刻出结果，内容只留在你的浏览器里。"))}E();var La=J(ee()),J4=e=>e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+" 万":e.toLocaleString("en-US"),Q4=L.resources.reduce((e,t)=>e+t.items.length,0);function g3(){let[e,t]=(0,La.useState)(""),[a,r]=(0,La.useState)(""),i=(0,La.useMemo)(()=>L.resources.filter(n=>!e||n.id===e).map(n=>({...n,items:n.items.filter(s=>(s.name+s.d+(s.repo??"")).toLowerCase().includes(a.trim().toLowerCase()))})).filter(n=>n.items.length),[e,a]);return l.createElement("div",{className:"narrow"},l.createElement(rt,{title:"开源资源",lead:`${Q4} 个工具、素材库和科研平台。星标和许可证取自 ${L.synced} 的 GitHub 数据，使用前请再看一眼原页面。`}),l.createElement("div",{className:"card pad"},l.createElement("div",{className:"filter"},l.createElement("div",{className:"chips",role:"group","aria-label":"分类"},l.createElement("button",{"aria-pressed":!e,onClick:()=>t("")},"全部"),L.resources.map(n=>l.createElement("button",{key:n.id,"aria-pressed":e===n.id,onClick:()=>t(n.id)},n.name))),l.createElement("input",{value:a,onChange:n=>r(n.target.value),placeholder:"按名称或用途筛选","aria-label":"筛选资源"})),!i.length&&l.createElement("p",{className:"hint"},"没有符合条件的资源，换个词试试。"),i.map(n=>l.createElement("section",{key:n.id,className:"res"},l.createElement("h2",null,n.name),l.createElement("div",{className:"tb"},l.createElement("table",null,l.createElement("thead",null,l.createElement("tr",null,l.createElement("th",null,"名称"),l.createElement("th",null,"用途"),l.createElement("th",null,"许可证"),l.createElement("th",null,"星标"))),l.createElement("tbody",null,n.items.map(s=>l.createElement("tr",{key:s.url},l.createElement("td",null,l.createElement("a",{href:s.url,target:"_blank",rel:"noreferrer"},s.name)),l.createElement("td",null,s.d),l.createElement("td",null,s.lic),l.createElement("td",null,s.stars?J4(s.stars):"")))))))),l.createElement("p",{className:"hint"},"标着“逐件不同”的素材库，每次下载都要看那一件的授权。")))}E();var Xe=J(ee());E();var vl=J(ee()),Qn=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function y3(){let{path:e}=Le();P4(e);let[t]=pe("time",yl),[a,r]=pe("goal",60),[i,n]=(0,vl.useState)(!1),s=(0,vl.useRef)(null),{p:c,left:h,over:d,start:o,stop:m}=O4(),u=$0(t.days?.[Yt()]);return(0,vl.useEffect)(()=>n(!1),[e]),(0,vl.useEffect)(()=>{if(!i)return;let p=y=>{s.current?.contains(y.target)||n(!1)},f=y=>{y.key==="Escape"&&n(!1)};return addEventListener("pointerdown",p),addEventListener("keydown",f),()=>{removeEventListener("pointerdown",p),removeEventListener("keydown",f)}},[i]),l.createElement("div",{className:"chip-w",ref:s},l.createElement("button",{className:"clock-chip"+(d?" over":""),"aria-expanded":i,"aria-label":"学习计时",onClick:()=>n(!i)},l.createElement("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},l.createElement("circle",{cx:"12",cy:"13",r:"8"}),l.createElement("path",{d:"M12 9v4l3 2M9 2h6"})),c.end?d?c.k==="work"?"休息一下":"继续学":Qn(h):Math.floor(u/60)+" 分"),i&&l.createElement("div",{className:"chip-pop",role:"dialog","aria-label":"学习计时"},l.createElement("p",null,l.createElement("b",null,"今天学了 ",C0(u))),l.createElement("div",{className:"bar"},l.createElement("i",{style:{width:Math.min(100,u/60/a*100)+"%"}})),l.createElement("label",null,"每日目标 ",l.createElement("input",{type:"number",min:5,max:600,step:5,value:a,onChange:p=>r(Math.max(5,Math.min(600,+p.target.value||60)))})," 分钟"),l.createElement("div",{className:"acts"},c.end?l.createElement(l.Fragment,null,l.createElement("b",{className:"clock"},d?"到时间了":Qn(h)),d?l.createElement("button",{className:"btn main",onClick:()=>{m(!0),c.k==="work"&&o("rest",5)}},c.k==="work"?"休息 5 分钟":"好"):l.createElement("button",{className:"btn",onClick:()=>m()},"停止")):l.createElement(l.Fragment,null,l.createElement("button",{className:"btn main",onClick:()=>o("work",25)},"专注 25 分钟"),l.createElement("button",{className:"btn",onClick:()=>o("work",50)},"50 分钟"))),l.createElement("p",{className:"hint"},"专注了 ",c.n," 次。离开页面或两分钟没操作，不计时。"),l.createElement(F,{to:"/me",className:"all"},"查看学习记录")))}var ec=[{n:"首页",to:"/"},{n:"课程",to:"/learn"},{n:"仿真台",to:"/sim"},{n:"刷一刷",to:"/feed"},{n:"项目",sub:[["/x","范例工程","14 个多文件示例与源码"],["/top","学生论文","本科生与研究生的会议论文"],["/oss","开源项目","40 个项目的代码阅读线索"],["/c/cases","开源拆解","架构、参数与源码注释"],["/design","商业设计案例","品牌、海报与数字产品"],["/art","商业视觉与产品设计","界面插画、素材交付与视觉规范"]]},{n:"硬件",sub:[["/hw","实物图册","标注过的板子和接线步骤"],["/sim/lab","信号实验","串口、I2C、滤波的波形"]]},{n:"图谱",sub:[["/mind","思维导图","按技术栈查看知识点"],["/graph","概念网络","概念、课程与工程之间的联系"],["/atlas","工程选型图","比较技术方案与依赖"]]},{n:"练习",sub:[["/exam","模拟试题","408 与单科试题"]]},{n:"工作流",to:"/now"},{n:"工具",sub:[["/kb","知识库","按技术栈、问题、文件检索"],["/kb/ai","Agent 接入","课程索引与本机 CLI"],["/job","岗位参考","岗位要求和对应工程"],["/me","记录与备份","本机学习数据与恢复"]]}];function tc(){return(0,Xe.useMemo)(()=>{let e=L.articles.map(t=>({title:t.title,sub:t.summary,tag:`${da[t.kind]}，${h1.get(t.column).name}`,to:dt(t),hay:[t.title,t.summary,...t.tags,...t.heads].join(" ").toLowerCase(),w:t.kind==="tutorial"?2:t.kind==="example"?1:0}));return L.course.tracks.forEach(t=>{e.push({title:t.n+" 课程",sub:t.d,tag:"课程",to:"/learn/"+t.id,hay:(t.n+t.d+"课程").toLowerCase(),w:5});let a=0;t.stages.forEach(r=>r.l.forEach(i=>{a++;let n=L.course.meta[i];n&&e.push({title:n.t,sub:`${t.n}，${r.n}`,tag:"课",to:`/l/${t.id}.${a}`,hay:(n.t+" "+t.n).toLowerCase(),w:2})}))}),e.push(...Editorial.index()),L.roles.forEach(t=>e.push({title:t.n,tag:"岗位",to:"/job",sub:"岗位与工程参考",hay:(t.n+"岗位").toLowerCase(),w:3})),L.photos.forEach(t=>e.push({title:t.t,sub:t.read,tag:"实物图",to:"/hw/"+t.id,hay:[t.t,t.read,...(t.spots??[]).map(a=>a[2])].join(" ").toLowerCase(),w:1})),e},[])}function lc(){let e=tc(),{go:t}=Le(),[a,r]=(0,Xe.useState)(""),[i,n]=(0,Xe.useState)(!1),[s,c]=(0,Xe.useState)(0),h=(0,Xe.useRef)(null),d=(0,Xe.useMemo)(()=>{let u=a.trim().toLowerCase().split(/\s+/).filter(Boolean);return u.length?e.filter(p=>u.every(f=>p.hay.includes(f))).map(p=>({h:p,s:p.w+u.reduce((f,y)=>f+(p.title.toLowerCase().includes(y)?6:0)+(p.sub.toLowerCase().includes(y)?2:0),0)})).sort((p,f)=>f.s-p.s).slice(0,8).map(p=>p.h):[]},[a,e]);(0,Xe.useEffect)(()=>{let u=p=>{h.current?.contains(p.target)||n(!1)};return addEventListener("pointerdown",u),()=>removeEventListener("pointerdown",u)},[]);let o=u=>{u&&(n(!1),r(""),u.to?t(u.to):window.open(u.url,"_blank","noopener"))},m=i&&!!a.trim();return l.createElement("div",{className:"search",ref:h,role:"search",onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||n(!1)}},l.createElement("input",{value:a,placeholder:"搜索教程、知识点、工具","aria-label":"搜索",role:"combobox","aria-expanded":m,"aria-controls":"hits","aria-activedescendant":m&&d[s]?"hit"+s:void 0,autoComplete:"off",onFocus:()=>n(!0),onChange:u=>{r(u.target.value),c(0),n(!0)},onKeyDown:u=>{u.nativeEvent.isComposing||(u.key==="ArrowDown"&&(u.preventDefault(),c(p=>Math.min(d.length-1,p+1))),u.key==="ArrowUp"&&(u.preventDefault(),c(p=>Math.max(0,p-1))),u.key==="Enter"&&o(d[s]),u.key==="Escape"&&n(!1))}}),l.createElement("button",{type:"button",className:"search-go",onClick:()=>o(d[s])},"搜索"),m&&l.createElement("ul",{className:"hits",id:"hits",role:"listbox"},d.map((u,p)=>l.createElement("li",{key:p,id:"hit"+p,role:"option","aria-selected":p===s,onPointerEnter:()=>c(p),onClick:()=>o(u)},l.createElement("b",null,u.title),l.createElement("em",null,u.tag),l.createElement("span",null,u.sub))),!d.length&&l.createElement("li",{className:"none"},"没有找到“",a.trim(),"”，换个词试试")))}function ac(){let{shot:e}=ve();return l.createElement("img",{className:"face",src:e("avatar"),alt:""})}function rc({n:e,sub:t,on:a}){let[r,i]=(0,Xe.useState)(!1),n=(0,Xe.useRef)(null),{path:s}=Le();return(0,Xe.useEffect)(()=>i(!1),[s]),(0,Xe.useEffect)(()=>{if(!r)return;let c=d=>{n.current?.contains(d.target)||i(!1)},h=d=>{d.key==="Escape"&&i(!1)};return addEventListener("pointerdown",c),addEventListener("keydown",h),()=>{removeEventListener("pointerdown",c),removeEventListener("keydown",h)}},[r]),l.createElement("div",{className:"menu",ref:n},l.createElement("button",{"aria-expanded":r,"aria-current":a?"page":void 0,onClick:()=>i(!r)},e),r&&l.createElement("ul",null,t.map(([c,h,d])=>l.createElement("li",{key:c},l.createElement(F,{to:c},l.createElement("b",null,h),l.createElement("span",null,d))))))}function nc({children:e}){let{path:t}=Le(),a=t.split("/")[1],r=i=>i==="/c"?!1:t===i||i==="/learn"&&a==="l"||i!=="/"&&t.startsWith(i+"/")&&!(i==="/sim"&&t==="/sim/lab");return l.createElement("div",{className:t==="/"?"on-land":""},l.createElement("a",{className:"skip",href:"#main",onClick:i=>{i.preventDefault(),document.getElementById("main")?.focus()}},"跳到正文"),l.createElement("header",{className:"top"},l.createElement("div",{className:"top-in"},l.createElement(F,{to:"/",className:"logo"},l.createElement(ac,null),"V-CSDN"),l.createElement("nav",{"aria-label":"主导航"},ec.map(i=>i.to?l.createElement(F,{key:i.n,to:i.to,"aria-current":r(i.to)?"page":void 0},i.n):l.createElement(rc,{key:i.n,n:i.n,sub:i.sub,on:i.sub.some(([n])=>t===n||t.startsWith(n+"/"))}))),l.createElement(lc,null),l.createElement(Editorial.AccountChip,{D:F}))),l.createElement("main",{id:"main",tabIndex:-1,className:"main"},e),l.createElement("footer",{className:"foot"},l.createElement("p",null,"V-CSDN 是个人学习项目，与 CSDN、OpenAI 无关。头像由站主提供，来自小红书用户 9449095784 的水印图片。教程根据开源资料归纳改写，来源和许可证写在每篇文末。开源项目数据更新于 ",L.synced,"。",window.__WEB&&l.createElement("a",{href:Editorial.offlineUrl,download:"V-CSDN.html"},"下载离线版"),l.createElement(F,{to:"/kb"},"知识库"),l.createElement(F,{to:"/graph"},"知识网络"))))}E();var we=J(ee());E();var wl=[{id:"bluepill-analog",n:"STM32 Blue Pill analogRead()",one:"旋钮的电压变成数字，再去控制灯的亮度",kind:"bluepill",bx:60,by:60,parts:[{id:"pot",type:"potentiometer",x:330,y:70,pins:{GND:"GND.1",SIG:"PA0",VCC:"3V3.1"},a:{value:.35}},{id:"led",type:"led",x:480,y:90,pins:{A:"PA8",C:"GND.2"},a:{color:"red"},label:"串 220Ω"}],why:["旋钮两端接 3.3V 和 GND，中间脚的电压就在 0 到 3.3 伏之间变化","PA0 能读模拟电压，PA8 能输出 PWM","不能接 5V：Blue Pill 的模拟脚承受不了"],tryit:["转动旋钮，看串口数字和灯的亮度","把 10 位改成 12 位：在 setup 里加 analogReadResolution(12)，再把 1023 改成 4095","把 PA0 改成 PA1，看悬空引脚读到什么"],src:`// 旋钮接 PA0，灯接 PA8
const int POT = PA0;
const int LED = PA8;

void setup() {
  Serial.begin(115200);
  pinMode(POT, INPUT_ANALOG);
  pinMode(LED, OUTPUT);
}

void loop() {
  int value = analogRead(POT);              // 0 到 1023
  float volts = value * 3.3 / 1023;
  analogWrite(LED, map(value, 0, 1023, 0, 255));

  Serial.print("analogRead = ");
  Serial.print(value);
  Serial.print("   ");
  Serial.print(volts);
  Serial.println(" V");
  delay(200);
}
`},{id:"uno-blink",n:"Arduino UNO 闪灯",one:"第一个程序。证明供电、下载、时钟都正常",kind:"uno",bx:40,by:70,parts:[{id:"led",type:"led",x:400,y:80,pins:{A:"12",C:"GND.1"},a:{color:"green"},label:"串 220Ω"}],why:["长脚（正极）接 12 号引脚，短脚接 GND","真实接线一定要串一个 220 欧左右的电阻，否则灯和引脚都会过流"],tryit:["把 500 改成 100，看闪得多快","把两个 delay 改成不一样","把 12 改成 LED_BUILTIN，看板子上的 L 灯"],src:`const int LED = 12;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
}
`},{id:"uno-button",n:"按键开关灯（消抖）",one:"按一下亮，再按一下灭，而且只认一次",kind:"uno",bx:40,by:70,parts:[{id:"btn",type:"pushbutton",x:390,y:220,pins:{"1.l":"2","2.l":"GND.2"},a:{color:"blue"}},{id:"led",type:"led",x:420,y:70,pins:{A:"12",C:"GND.1"},a:{color:"yellow"},label:"串 220Ω"}],why:["按键一端接 2 号引脚，另一端接 GND","用 INPUT_PULLUP，松开时引脚被内部电阻拉到高电平，按下变低","所以代码里“按下”是 LOW，不是 HIGH"],tryit:["把 INPUT_PULLUP 改成 INPUT，不碰按键看灯会怎样","按住按键不放，看它会不会一直切换"],src:`const int BTN = 2;
const int LED = 12;
bool on = false;
int stable = HIGH, last = HIGH;
unsigned long changedAt = 0;

void setup() {
  pinMode(BTN, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BTN);
  if (now != last) {            // 电平一变就重新计时
    last = now;
    changedAt = millis();
  }
  if (now != stable && millis() - changedAt > 25) {
    stable = now;               // 稳定 25 毫秒才承认
    if (stable == LOW) {
      on = !on;
      digitalWrite(LED, on);
      Serial.println(on ? "ON" : "OFF");
    }
  }
}
`},{id:"uno-traffic",n:"红绿灯（状态机）",one:"用状态机写，按键能申请过马路",kind:"uno",bx:40,by:70,parts:[{id:"r",type:"led",x:400,y:30,pins:{A:"13",C:"GND.1"},a:{color:"red"}},{id:"y",type:"led",x:455,y:30,pins:{A:"12",C:"GND.1"},a:{color:"yellow"}},{id:"g",type:"led",x:510,y:30,pins:{A:"11",C:"GND.1"},a:{color:"green"}},{id:"btn",type:"pushbutton",x:420,y:230,pins:{"1.l":"2","2.l":"GND.2"},a:{color:"black"}}],why:["三盏灯各占一个引脚，负极都接到同一个 GND","每盏灯各串一个 220 欧电阻，不要三盏共用一个"],tryit:["绿灯时按按键，看它是不是提前变黄","加一个黄灯闪烁的夜间状态"],src:`enum State { GREEN, YELLOW, RED };
State state = GREEN;
unsigned long since = 0;
bool asked = false;

const int R = 13, Y = 12, G = 11, BTN = 2;

void enter(State s) {
  state = s;
  since = millis();
  digitalWrite(R, s == RED);
  digitalWrite(Y, s == YELLOW);
  digitalWrite(G, s == GREEN);
  Serial.println(s == RED ? "RED" : s == YELLOW ? "YELLOW" : "GREEN");
}

void setup() {
  Serial.begin(9600);
  pinMode(R, OUTPUT); pinMode(Y, OUTPUT); pinMode(G, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  enter(GREEN);
}

void loop() {
  unsigned long spent = millis() - since;
  if (digitalRead(BTN) == LOW) asked = true;

  switch (state) {
    case GREEN:                       // 有人按键，至少亮 1 秒后就让行
      if (spent > 6000 || (asked && spent > 1000)) enter(YELLOW);
      break;
    case YELLOW:
      if (spent > 1000) { asked = false; enter(RED); }
      break;
    case RED:
      if (spent > 4000) enter(GREEN);
      break;
  }
}
`},{id:"uno-servo",n:"旋钮控制舵机",one:"转多少，舵机就跟多少",kind:"uno",bx:40,by:70,parts:[{id:"pot",type:"potentiometer",x:390,y:260,pins:{GND:"GND.3",SIG:"A0",VCC:"5V"},a:{value:.5}},{id:"sv",type:"servo",x:400,y:50,pins:{GND:"GND.1","V+":"5V",PWM:"9"},a:{horn:"single"}}],why:["舵机三根线：棕色地，红色电源，橙色信号","信号接带波浪号的 9 号引脚","真实项目里舵机要单独供电，并和 UNO 共地"],tryit:["让舵机反着转：把 0, 180 改成 180, 0","只在角度变化超过 2 度时才转，减少抖动"],src:`#include <Servo.h>

Servo arm;

void setup() {
  arm.attach(9);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(A0);
  int angle = map(raw, 0, 1023, 0, 180);
  arm.write(angle);
  Serial.println(angle);
  delay(30);
}
`},{id:"uno-sonar",n:"超声波倒车雷达",one:"越近响得越快",kind:"uno",bx:40,by:80,parts:[{id:"us",type:"hc-sr04",x:400,y:20,pins:{VCC:"5V",TRIG:"8",ECHO:"7",GND:"GND.1"},a:{cm:60}},{id:"bz",type:"buzzer",x:420,y:210,pins:{1:"4",2:"GND.2"}}],why:["TRIG 由板子发出，ECHO 由模块返回","HC-SR04 用 5 伏，UNO 也是 5 伏，可以直接接；ESP32 要分压"],tryit:["拖动距离，听感节奏的变化","把距离拖到 400 以上，看 0 是怎么处理的"],src:`const int TRIG = 8, ECHO = 7, BUZZ = 4;

long readCm() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);   // 一定要给超时
  return us / 58;                          // 0 表示没测到
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  long cm = readCm();
  Serial.print(cm);
  Serial.println(" cm");
  if (cm == 0 || cm > 100) {               // 没测到或很远，不响
    noTone(BUZZ);
    delay(100);
    return;
  }
  tone(BUZZ, 880);
  delay(40);
  noTone(BUZZ);
  delay(cm * 6);                           // 越近，停得越短
}
`},{id:"uno-lcd",n:"温湿度显示屏",one:"DHT22 读数，显示在 LCD1602 上",kind:"uno",bx:40,by:230,parts:[{id:"dht",type:"dht22",x:420,y:300,pins:{VCC:"5V",SDA:"2",GND:"GND.3"},a:{temp:26.5,hum:58}},{id:"lcd",type:"lcd1602",x:60,y:15,pins:{GND:"GND.1",VCC:"5V",SDA:"A4",SCL:"A5"},a:{pins:"i2c"}}],why:["屏幕背后有 I2C 转接板，只要四根线","UNO 的 SDA 是 A4，SCL 是 A5","DHT22 两次读取至少隔 2 秒"],tryit:["拖动温度到 30 以上，第二行出现 HOT","地址不对时屏幕没有字，真实模块常见 0x27 和 0x3F"],src:`#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(2, DHT22);

void setup() {
  lcd.init();
  lcd.backlight();
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();

  if (isnan(t)) {
    lcd.setCursor(0, 0);
    lcd.print("Sensor error    ");
    delay(2000);
    return;
  }
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(t, 1);
  lcd.print(" C   ");
  lcd.setCursor(0, 1);
  lcd.print("Hum:  ");
  lcd.print(h, 0);
  lcd.print(" %  ");
  lcd.print(t > 30 ? "HOT " : "    ");
  delay(2000);
}
`},{id:"uno-ring",n:"彩虹灯环",one:"一根数据线控制 16 颗彩灯",kind:"uno",bx:40,by:80,parts:[{id:"ring",type:"led-ring",x:400,y:60,pins:{GND:"GND.1",VCC:"5V",DIN:"6"},a:{pixels:16}}],why:["每颗灯收到数据后留下自己的，再传给下一颗，所以只要一根线","16 颗全亮白色约 1 安，真实项目要单独供电"],tryit:["把 256 改大，彩虹转得更快","改成只亮一颗，绕圈跑"],src:`#include <Adafruit_NeoPixel.h>

const int N = 16;
Adafruit_NeoPixel ring(N, 6, NEO_GRB + NEO_KHZ800);
long hue = 0;

void setup() {
  ring.begin();
  ring.setBrightness(160);
}

void loop() {
  for (int i = 0; i < N; i++) {
    ring.setPixelColor(i, ring.ColorHSV(hue + i * 65536L / N));
  }
  ring.show();
  hue += 256;
  delay(10);
}
`},{id:"esp32-oled",n:"ESP32 + OLED 光线曲线",one:"把光线强弱画成滚动的曲线",kind:"esp32",bx:70,by:60,parts:[{id:"ldr",type:"photoresistor-sensor",x:300,y:260,pins:{VCC:"3V3",GND:"GND.1",AO:"D34"},a:{value:.5}},{id:"oled",type:"ssd1306",x:320,y:30,pins:{GND:"GND.1",VIN:"3V3",CLK:"D22",DATA:"D21"}}],why:["ESP32 的 I2C 默认是 D21 数据、D22 时钟","光线接 D34：它属于 ADC1，开了 Wi-Fi 也能用"],tryit:["慢慢拖动光线，看曲线跟着走","在曲线上加一条报警线"],src:`#include <Wire.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 oled(128, 64, &Wire, -1);
int history[128];

void setup() {
  Serial.begin(115200);
  oled.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  oled.setTextColor(SSD1306_WHITE);
}

void loop() {
  int raw = analogRead(34);                 // ESP32 是 0 到 4095
  int percent = map(raw, 0, 4095, 0, 100);

  for (int i = 0; i < 127; i++) history[i] = history[i + 1];
  history[127] = map(percent, 0, 100, 63, 20);

  oled.clearDisplay();
  oled.setTextSize(2);
  oled.setCursor(0, 0);
  oled.print("Light ");
  oled.print(percent);
  oled.print("%");
  for (int x = 1; x < 128; x++) {
    oled.drawLine(x - 1, history[x - 1], x, history[x], SSD1306_WHITE);
  }
  oled.display();
  delay(30);
}
`},{id:"esp32-alarm",n:"ESP32 温度报警器",one:"带延时确认和回差，不会误报也不会反复响",kind:"esp32",bx:70,by:60,parts:[{id:"dht",type:"dht22",x:320,y:60,pins:{VCC:"3V3",SDA:"D15",GND:"GND.1"},a:{temp:26,hum:45}},{id:"led",type:"led",x:460,y:80,pins:{A:"D4",C:"GND.1"},a:{color:"red"},label:"串 220Ω"},{id:"bz",type:"buzzer",x:440,y:240,pins:{1:"D5",2:"GND.1"}}],why:["DHT22 的数据脚要接 10 千欧上拉到 3.3V，很多模块板上已经焊好","蜂鸣器如果很响，说明电流大，要加三极管"],tryit:["把温度拖到 32，等 3 秒看报警","再降到 29，它不会停；降到 27 才停"],src:`#include <DHT.h>

DHT dht(15, DHT22);
const int LED = 4, BUZZ = 5;

const float HIGH_T = 30.0;    // 到 30 度开始确认
const float LOW_T = 28.0;     // 降到 28 度才解除
bool alarmOn = false;
unsigned long hotSince = 0;

void setup() {
  Serial.begin(115200);
  pinMode(LED, OUTPUT);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();

  if (!alarmOn) {
    if (t < HIGH_T) hotSince = 0;
    else if (hotSince == 0) hotSince = millis();
    else if (millis() - hotSince > 3000) alarmOn = true;
  } else if (t <= LOW_T) {
    alarmOn = false;
    hotSince = 0;
  }

  digitalWrite(LED, alarmOn);
  if (alarmOn) tone(BUZZ, 1200);
  else noTone(BUZZ);

  Serial.print(t, 1);
  Serial.println(alarmOn ? "  ALARM" : hotSince ? "  checking" : "  ok");
  delay(500);
}
`},{id:"uno-serial",n:"串口命令行",one:"在串口里打字，控制灯",kind:"uno",bx:40,by:70,parts:[{id:"led",type:"led",x:420,y:80,pins:{A:"9",C:"GND.1"},a:{color:"white"},label:"串 220Ω"}],why:["灯接 9 号引脚，因为它支持 PWM，能调亮度","串口占用 0 和 1 号引脚，不要接别的东西"],tryit:["在串口框里输入 on、off、120 再回车","加一条 blink 命令"],src:`const int LED = 9;

void setup() {
  Serial.begin(9600);
  pinMode(LED, OUTPUT);
  Serial.println("Type: on, off, or 0-255");
}

void loop() {
  if (!Serial.available()) return;
  String cmd = Serial.readStringUntil('\\n');
  cmd.trim();

  if (cmd == "on") analogWrite(LED, 255);
  else if (cmd == "off") analogWrite(LED, 0);
  else if (cmd.length() > 0 && isDigit(cmd[0])) {
    int v = constrain(cmd.toInt(), 0, 255);
    analogWrite(LED, v);
    Serial.print("brightness ");
    Serial.println(v);
    return;
  } else {
    Serial.println("? " + cmd);
    return;
  }
  Serial.println("ok");
}
`}];E(),E();var ae=class extends Error{constructor(e,t){super(e),de(this,"line"),this.line=t}},Rt={void:"void",int:"int",short:"int",word:"int",long:"long",float:"float",double:"float",bool:"bool",boolean:"bool",byte:"byte",char:"char",String:"str",size_t:"long",int8_t:"int",int16_t:"int",uint16_t:"long",int32_t:"long",uint32_t:"long",uint8_t:"byte",auto:"float"},Ga=["Servo","LiquidCrystal_I2C","DHT","Adafruit_NeoPixel","Adafruit_SSD1306"],ei=new Set(["const","static","unsigned","signed","volatile","constexpr","inline"]),ic=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","::"],sc={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},cc=new Set(["delay","delayMicroseconds","pulseIn"]),oc={analogRead:"int",digitalRead:"int",millis:"long",micros:"long",map:"long",random:"long",pulseIn:"long",sqrt:"float",pow:"float",sin:"float",cos:"float",tan:"float",log:"float",exp:"float",fabs:"float",isnan:"bool",floor:"float",ceil:"float",round:"long"},ti={readTemperature:"float",readHumidity:"float",available:"int",read:"int",parseInt:"long",parseFloat:"float",readString:"str",readStringUntil:"str",length:"int",toInt:"long",toFloat:"float",indexOf:"int",substring:"str",startsWith:"bool",endsWith:"bool",equals:"bool",charAt:"char",Color:"long",ColorHSV:"long",numPixels:"int",begin:"bool"};function li(e){let t=[],a=new Map,r=0,i=1,n=(s,c)=>t.push({t:s,v:c,l:i});for(;r<e.length;){let s=e[r];if(s===`
`){i++,r++;continue}if(/\s/.test(s)){r++;continue}if(e.startsWith("//",r)){for(;r<e.length&&e[r]!==`
`;)r++;continue}if(e.startsWith("/*",r)){let o=e.indexOf("*/",r);if(o<0)throw new ae("注释没有结束，缺少 */",i);i+=e.slice(r,o).split(`
`).length-1,r=o+2;continue}if(s==="#"){let o=e.indexOf(`
`,r);o<0&&(o=e.length);let m=e.slice(r,o).replace(/\/\/.*$/,"").match(/^#\s*(\w+)\s*(.*)$/);if(m?.[1]==="define"){let u=m[2].match(/^(\w+)(\(?)\s*(.*)$/);if(!u)throw new ae("#define 写错了",i);if(u[2])throw new ae("仿真器不支持带参数的宏，请改成函数",i);a.set(u[1],li(u[3]).map(p=>({...p,l:i})))}r=o;continue}let c,h=e.slice(r,r+400);if(c=h.match(/^(0[xX][\da-fA-F]+|0b[01]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)[uUlLfF]*/)){n("num",c[1]),r+=c[0].length;continue}if(c=h.match(/^[A-Za-z_]\w*/)){let o=a.get(c[0]);o?o.forEach(m=>t.push({...m,l:i})):n("id",c[0]),r+=c[0].length;continue}if(c=h.match(/^"((?:[^"\\\n]|\\.)*)"/)){n("str",c[1]),r+=c[0].length;continue}if(c=h.match(/^'((?:[^'\\]|\\.))'/)){n("chr",c[1]),r+=c[0].length;continue}if(s==='"')throw new ae("字符串少了右边的双引号",i);let d=ic.find(o=>e.startsWith(o,r))??("+-*/%=<>!&|^~?:;,.(){}[]".includes(s)?s:"");if(!d)throw new ae(/[，。；：（）“”‘’]/.test(s)?`这里用了中文标点“${s}”，请换成英文的`:`认不出的字符 ${s}`,i);n("op",d),r+=d.length}return t}function hc(e,t=!0){let a=li(e);a.push({t:"end",v:"文件末尾",l:e.split(`
`).length});let r=0,i=0,n=[new Map],s=new Map,c=new Set,h=[],d=()=>a[r],o=(v=1)=>a[Math.min(r+v,a.length-1)],m=v=>d().v===v&&d().t!=="str"&&d().t!=="chr",u=v=>m(v)?(r++,!0):!1,p=v=>{if(!u(v)){let k=v===";"?a[Math.max(0,r-1)]:d();throw new ae(v===";"?"这一行末尾少了分号 ;":`这里应该是 ${v}，却看到了 ${d().v}`,k.l)}},f=()=>{if(d().t!=="id")throw new ae(`这里应该是一个名字，却看到了 ${d().v}`,d().l);return a[r++].v},y=v=>{for(let k=n.length-1;k>=0;k--){let R=n[k].get(v);if(R)return R}},x=(v,k)=>{n[n.length-1].set(v,k)},g=v=>v.t==="id"&&(v.v in Rt||ei.has(v.v)||Ga.includes(v.v)||c.has(v.v)),w=()=>{let v,k,R=!1,O=!1,I=d().l;for(;;){let K=d().v;if(d().t!=="id")break;if(K==="static"&&(R=!0),K==="unsigned"&&(O=!0),ei.has(K)){r++;continue}if(K in Rt&&!(v&&K!=="long"&&K!=="int")){v=v==="long"?"long":Rt[K],r++;continue}if(!v&&!k&&Ga.includes(K)){k=K,v="obj",r++;break}if(!v&&c.has(K)){v="int",r++;break}break}if(O&&(!v||v==="int")&&(v="long"),m("*")||m("&"))throw new ae("仿真器不支持指针和引用",I);return{ty:v??"int",cls:k,st:R}},z=(v,k)=>{switch(k){case"int":return t?`A.i16(${v.js})`:v.ty==="float"?`Math.trunc(${v.js})`:v.js;case"long":return v.ty==="float"?`Math.trunc(${v.js})`:v.js;case"byte":return`((${v.js})&255)`;case"bool":return`+!!(${v.js})`;case"char":return v.js;case"str":return v.ty==="str"?v.js:`A.str(${v.js},"${v.ty}")`;default:return v.js}},D=(v,k)=>v==="float"||k==="float"?"float":v==="long"||k==="long"?"long":"int",C=()=>{let v=[];if(u(")"))return v;do v.push(A());while(u(","));return p(")"),v},S=()=>{let v=a[r++];if(v.t==="num")return{js:v.v,ty:/^0[xXb]/.test(v.v)?"long":/[.eE]/.test(v.v)?"float":+v.v>32767?"long":"int"};if(v.t==="str"){let k=v.v;for(;d().t==="str";)k+=a[r++].v;return{js:`"${k}"`,ty:"str"}}if(v.t==="chr")return{js:String(JSON.parse(`"${v.v==='"'?'\\"':v.v==="\\'"?"'":v.v.replace("\\0","\\u0000")}"`).charCodeAt(0)),ty:"char"};if(v.v==="("){if(g(d())){let R=w();p(")");let O=M();return{js:`(${z({...O,js:`(${O.js})`},R.ty)})`,ty:R.ty}}let k=A();return p(")"),{js:`(${k.js})`,ty:k.ty}}if(v.t==="id"){let k=v.v;if(k==="true")return{js:"1",ty:"bool"};if(k==="false")return{js:"0",ty:"bool"};if(k==="sizeof"){p("(");let O=g(d())?(w(),{js:"0"}):A();return p(")"),{js:`A.size(${O.js})`,ty:"int"}}if(k in Rt&&m("(")){r++;let O=C();return{js:`(${z(O[0],Rt[k])})`,ty:Rt[k]}}let R=y(k);if(m("(")&&!R){r++;let O=C();return k==="F"?O[0]:s.has(k)?{js:`(yield* ${k}(${O.map(I=>I.js).join(",")}))`,ty:s.get(k)}:["min","max","abs","constrain","sq"].includes(k)?{js:`A.${k}(${O.map(I=>I.js).join(",")})`,ty:O.reduce((I,K)=>D(I,K.ty),"int")}:k==="attachInterrupt"?{js:`A.attachInterrupt(${O.map(I=>I.js).join(",")})`,ty:"void"}:{js:cc.has(k)?`(yield* A.call("${k}",${v.l},[${O.map(I=>I.js).join(",")}]))`:`A.call("${k}",${v.l},[${O.map(I=>I.js).join(",")}])`,ty:oc[k]??"int"}}return R?{js:R.js,ty:R.ty,lv:!0}:s.has(k)?{js:k,ty:"void"}:{js:`A.get("${k}",${v.l})`,ty:k==="Serial"||k==="Serial1"||k==="Wire"||k==="WiFi"?"obj":"int"}}throw new ae(v.t==="end"?"代码没有写完，检查大括号和小括号是不是成对":`这里不应该出现 ${v.v}`,v.l)},b=()=>{let v=S();for(;;)if(u("[")){let k=A();p("]"),v=v.ty==="str"?{js:`(${v.js}.charCodeAt(${k.js})||0)`,ty:"char"}:{js:`${v.js}[A.idx(${v.js},${k.js},${d().l})]`,ty:v.ty,lv:!0}}else if(u(".")){let k=d().l,R=f();if(!m("("))throw new ae(`仿真器不支持成员 ${R}`,k);r++;let O=C(),I=O.map(K=>K.js);if(v.ty==="str")if(["trim","toUpperCase","toLowerCase"].includes(R))v={js:`(${v.js}=${v.js}.${R}())`,ty:"str"};else if(R==="length")v={js:`${v.js}.length`,ty:"int"};else if(R==="toInt")v={js:`(parseInt(${v.js})||0)`,ty:"long"};else if(R==="toFloat")v={js:`(parseFloat(${v.js})||0)`,ty:"float"};else if(R==="equals")v={js:`+(${v.js}===${I[0]})`,ty:"bool"};else if(R==="charAt")v={js:`(${v.js}.charCodeAt(${I[0]})||0)`,ty:"char"};else if(["indexOf","substring","startsWith","endsWith"].includes(R))v={js:`${v.js}.${R}(${O.map(K=>K.ty==="char"?`String.fromCharCode(${K.js})`:K.js).join(",")})`,ty:ti[R]};else throw new ae(`String 没有 ${R} 这个方法`,k);else(R==="print"||R==="println")&&O.length&&I.splice(0,O.length,`A.str(${O[0].js},"${O[0].ty}"${O[1]?","+O[1].js:""})`),v={js:`A.on(${v.js},"${R}",${k})(${I.join(",")})`,ty:ti[R]??"int"}}else if(m("++")||m("--")){if(!v.lv)throw new ae("++ 和 -- 只能用在变量上",d().l);v={js:`(${v.js}${a[r++].v})`,ty:v.ty}}else return v},M=()=>{let v=d();if(v.t==="op"){if(m("!"))return r++,{js:`+!(${M().js})`,ty:"bool"};if(m("-")||m("~")||m("+")){r++;let k=M();return{js:`(${v.v}(${k.js}))`,ty:k.ty==="byte"?"int":k.ty}}if(m("++")||m("--")){r++;let k=M();return{js:`(${v.v}${k.js})`,ty:k.ty}}if(m("&")&&o().t==="id"&&o().v==="Wire")return r++,b();if(m("&")||m("*"))throw new ae("仿真器不支持指针",v.l)}return b()},j=v=>{let k=M();for(;;){let R=d(),O=R.t==="op"?sc[R.v]:void 0;if(!O||O<v)return k;r++;let I=j(O+1),K=R.v;if(K==="&&"||K==="||")k={js:`+(!!(${k.js})${K}!!(${I.js}))`,ty:"bool"};else if(O===6||O===7)k={js:`+(${k.js}${K==="=="?"===":K==="!="?"!==":K}${I.js})`,ty:"bool"};else if(K==="+"&&(k.ty==="str"||I.ty==="str"))k={js:`(${z(k,"str")}+${z(I,"str")})`,ty:"str"};else{let xe=D(k.ty,I.ty);K==="/"?k={js:xe==="float"?`(${k.js}/${I.js})`:`A.div(${k.js},${I.js},${R.l})`,ty:xe}:k={js:`(${k.js}${K}${I.js})`,ty:xe}}}},A=()=>{let v=j(1);if(u("?")){let R=A();p(":");let O=A();return{js:`(${v.js}?${R.js}:${O.js})`,ty:R.ty==="str"?"str":D(R.ty,O.ty)}}let k=d().v;if(d().t==="op"&&/^([+\-*/%&|^]|<<|>>)?=$/.test(k)){if(!v.lv)throw new ae("等号左边必须是变量。判断相等要用两个等号 ==",d().l);let R=d().l;r++;let O=A();if(k==="=")return{js:`(${v.js}=${z(O,v.ty)})`,ty:v.ty};let I=k.slice(0,-1);if(v.ty==="str")return{js:`(${v.js}+=${z(O,"str")})`,ty:"str"};let K=D(v.ty,O.ty);return{js:`(${v.js}=${z({js:I==="/"&&K!=="float"?`A.div(${v.js},${O.js},${R})`:`(${v.js}${I}${O.js})`,ty:K},v.ty)})`,ty:v.ty}}return v},V=v=>{if(u("{")){let k=[];for(;!m("}")&&(k.push(V(v)),!!u(",")););return p("}"),`[${k.join(",")}]`}return z(A(),v)},P=v=>{let k=w(),R=[];do{if(m("*")||m("&"))throw new ae("仿真器不支持指针和引用",d().l);let O=d().l,I=f(),K=k.st&&!v?`${I}$${i++}`:v?I:`${I}_`;if(v&&y(I))throw new ae(`${I} 重复定义了`,O);let xe,je=[];for(;u("[");)je.push(m("]")?"":A().js),p("]");if(k.cls)xe=`A.make("${k.cls}",[${u("(")?C().map(S0=>S0.js).join(","):""}])`;else if(je.length)if(u("="))xe=k.ty==="char"&&d().t==="str"?S().js:V(k.ty),je[0]&&(xe=`A.pad(${xe},${je[0]})`);else{if(je.some(S0=>!S0))throw new ae(`数组 ${I} 要写明大小`,O);xe=`A.zeros([${je.join(",")}],${k.ty==="str"?'""':0})`}else u("=")?xe=V(k.ty):m("(")?(r++,xe=z(C()[0]??{js:"0",ty:"int"},k.ty)):xe=k.ty==="str"?'""':"0";x(I,{js:K,ty:je.length&&k.ty==="char"&&xe[0]==='"'?"str":k.ty,arr:je.length>0}),k.st&&!v?h.push(`let ${K}=${xe};`):R.push(`let ${K}=${xe};`)}while(u(","));return p(";"),R.join("")},B=()=>{p("{"),n.push(new Map);let v="";for(;!m("}");){if(d().t==="end")throw new ae("大括号没有成对，少了一个 }",d().l);v+=Y()}return r++,n.pop(),`{${v}}`},Y=()=>{let v=d(),k=`yield ${v.l};`;if(m("{"))return B();if(u(";"))return"";if(v.t==="id"){if(u("if")){p("(");let O=A();p(")");let I=Y();return`${k}if(${O.js}){${I}}`+(u("else")?`else{${Y()}}`:"")}if(u("while")){p("(");let O=A();return p(")"),`while(${O.js}){${k}${Y()}}`}if(u("do")){let O=Y();if(!u("while"))throw new ae("do 后面要有 while",d().l);p("(");let I=A();return p(")"),p(";"),`do{${k}${O}}while(${I.js});`}if(u("for")){p("("),n.push(new Map);let O=m(";")?(r++,""):g(d())?P(!1):(()=>{let je=A().js;for(;u(",");)je+=","+A().js;return p(";"),je+";"})(),I=m(";")?"1":A().js;p(";");let K="";if(!m(")"))for(K=A().js;u(",");)K+=","+A().js;p(")");let xe=Y();return n.pop(),`${k}{${O}for(;${I};${K}){${k}${xe}}}`}if(u("switch")){p("(");let O=A();p(")"),p("{");let I="";for(n.push(new Map);!m("}");)if(u("case")){let K=j(1);p(":"),I+=`case ${K.js}:`}else if(m("default"))r++,p(":"),I+="default:";else{if(d().t==="end")throw new ae("switch 少了右边的大括号",v.l);I+=Y()}return r++,n.pop(),`${k}switch(${O.js}){${I}}`}if(u("break"))return p(";"),"break;";if(u("continue"))return p(";"),`{${k}continue;}`;if(u("return")){let O=m(";")?"":A().js;return p(";"),`${k}return ${O};`}if(g(v)&&!(v.v in Rt&&o().v==="("))return k+P(!1)}let R=A().js;for(;u(",");)R+=","+A().js;return p(";"),`${k}${R};`};{let v=[];for(let k of a)if(k.t==="op"&&(k.v==="{"&&v.push(k.l),k.v==="}"&&!v.pop()))throw new ae("多了一个右大括号 }",k.l);if(v.length)throw new ae("这个左大括号 { 没有配对的 }",v.pop())}for(let v=0,k=0;v<a.length;v++){let R=a[v].v;if(R==="{"&&k++,R==="}"&&k--,!k&&a[v].t==="id"&&a[v+1]?.v==="("&&g(a[v-1]??a[v])&&!Ga.includes(a[v-1].v)){let O=v+1,I=0;do a[O].v==="("&&I++,a[O].v===")"&&I--,O++;while(I&&O<a.length);(a[O]?.v==="{"||a[O]?.v===";"&&(a[v+2].v===")"||g(a[v+2])))&&s.set(R,Rt[a[v-1].v]??"int")}}let ke="",ne=["setup","loop"].filter(v=>!s.has(v));if(ne.length)throw new ae(`缺少 ${ne.join(" 和 ")} 函数`,1);for(;d().t!=="end";){if(u(";"))continue;if(u("enum")){if(d().v==="class")throw new ae("仿真器不支持 enum class，去掉 class 即可",d().l);d().t==="id"&&c.add(f()),u(":")&&w(),p("{");let R=0;for(;!m("}");){let O=f();if(u("=")&&(R=+A().js),x(O,{js:String(R),ty:"int"}),R++,!u(","))break}p("}"),p(";");continue}if(m("struct")||m("class")||m("template"))throw new ae(`仿真器不支持 ${d().v}`,d().l);if(!g(d()))throw new ae(`这里应该是变量或函数的定义，却看到了 ${d().v}${d().v==="}"?"，前面多了一个大括号":""}`,d().l);let v=r;w();let k=f();if(m("(")&&s.has(k)){r++,n.push(new Map);let R=[];if(!u(")")){do{if(m("void")&&o().v===")"){r++;break}let O=w(),I=f();u("[")&&p("]"),x(I,{js:I+"_",ty:O.ty}),R.push(I+"_")}while(u(","));p(")")}if(u(";")){n.pop();continue}ke+=`function* ${k}(${R.join(",")})${B()}
`,n.pop()}else r=v,ke+=P(!0)+`
`}return{js:`"use strict";return function(A){${h.length,""}${ke}${h.join("")}return{setup,loop}}`,lines:e.split(`
`).length}}var k1={uno:{n:"Arduino UNO R3",v:5,adc:10,led:"13",avr:!0,mhz:16},esp32:{n:"ESP32 DevKit V1",v:3.3,adc:12,led:"D2",avr:!1,mhz:240},bluepill:{n:"STM32 Blue Pill",v:3.3,adc:12,led:"PC13",avr:!1,mhz:72}};function dc(e,t){return e==="uno"?t<14?String(t):"A"+(t-14):e==="bluepill"?"P"+"ABC"[t>>4]+(t&15):{36:"VP",39:"VN",16:"RX2",17:"TX2",1:"TX0",3:"RX0"}[t]??"D"+t}var ai={HIGH:1,LOW:0,INPUT:0,OUTPUT:1,INPUT_PULLUP:2,INPUT_ANALOG:3,INPUT_PULLDOWN:4,DEC:10,HEX:16,BIN:2,OCT:8,PI:Math.PI,DHT22:22,DHT11:11,NEO_GRB:0,NEO_KHZ800:0,SSD1306_WHITE:1,SSD1306_BLACK:0,WHITE:1,BLACK:0,SSD1306_SWITCHCAPVCC:2,CHANGE:1,FALLING:2,RISING:3,SERIAL_8N1:0,NAN:NaN},mc=class{constructor(e,t,a,r){de(this,"kind"),de(this,"parts"),de(this,"t",0),de(this,"line",0),de(this,"serial",""),de(this,"rx",[]),de(this,"pins",new Map),de(this,"servo",new Map),de(this,"tone",new Map),de(this,"lcd",null),de(this,"oled",null),de(this,"pix",[]),de(this,"input",{}),de(this,"err",""),de(this,"log",[]),de(this,"bauds",0),de(this,"gen"),de(this,"wait",0),de(this,"irq",new Map),de(this,"seed",12345),de(this,"lastLv",new Map),de(this,"steps",0),de(this,"res",0),this.kind=e,this.parts=a,a.forEach(n=>{var s,c,h,d,o,m;let u=n.a??{};u.value!==void 0&&(this.input[n.id]=+u.value),n.type==="dht22"&&((s=this.input)[c=n.id+".t"]??(s[c]=+(u.temp??24)),(h=this.input)[d=n.id+".h"]??(h[d]=+(u.hum??50))),n.type==="hc-sr04"&&((o=this.input)[m=n.id]??(o[m]=+(u.cm??60)))});let i=r(hc(t,k1[e].avr).js)(this.api());this.gen=(function*(){for(yield*i.setup();;)yield*i.loop(),yield 0})()}get b(){return k1[this.kind]}pin(e){let t=this.pins.get(e);return t||this.pins.set(e,t={mode:0,out:0,pwm:null,hi:0,since:0}),t}ext(e){let t=this.b.v,a=r=>/^GND/.test(r)?0:/^(5V|VIN)/.test(r)?5:/^(3V3|3\.3V|3\.3)/.test(r)?3.3:null;for(let r of this.parts)for(let[i,n]of Object.entries(r.pins))if(n===e){if(r.type==="pushbutton"){if(this.input[r.id]){let s=Object.entries(r.pins).find(([h])=>h!==i)?.[1]??"",c=a(s);if(c!==null)return Math.min(c,t)}if(r.a?.pull==="down")return 0;if(r.a?.pull==="up")return t}if(r.type==="potentiometer"&&i==="SIG"||r.type==="photoresistor-sensor"&&i==="AO")return(this.input[r.id]??0)*t}return null}read(e){let t=this.pin(e);if(t.mode===1)return t.out;let a=this.ext(e);return a!==null?+(a>this.b.v/2):t.mode===2?1:t.mode===4?0:+(this.rnd()>.5)}rnd(){return this.seed=this.seed*48271%2147483647,this.seed/2147483647}set(e,t,a){let r=this.pin(e);r.pwm===null&&r.out&&(r.hi+=this.t-r.since),r.since=this.t,(r.out!==t||r.pwm!==a)&&(this.log.push({t:this.t,p:e,v:a??t}),this.log.length>400&&this.log.shift()),r.out=t,r.pwm=a}level(e,t){let a=this.pin(e);if(a.pwm!==null)return a.pwm;let r=a.hi+(a.out?this.t-a.since:0);return a.hi=0,a.since=this.t,t>0?Math.min(1,r/t):a.out}run(e,t=4e4){let a=this.t,r=a+e,i=0;try{for(;this.t<r&&i<t&&!this.err;){if(this.wait>0){let s=Math.min(this.wait,r-this.t,this.irq.size?1e3:1/0);this.t+=s,this.wait-=s,this.irq.size&&this.poll();continue}let n=this.gen.next();i++,this.steps++,typeof n.value=="number"?(n.value&&(this.line=n.value),this.t+=this.b.avr?4:1):n.value&&(this.wait=n.value.us),this.irq.size&&i%16===0&&this.poll()}}catch(n){this.err=n instanceof ae?`第 ${n.line} 行：${n.message}`:n instanceof RangeError?"函数互相调用太深，可能是无限递归":`第 ${this.line} 行：${n.message}`}return this.t-a}poll(){for(let[e,t]of this.irq){let a=this.read(e),r=this.lastLv.get(e)??a;if(this.lastLv.set(e,a),a!==r&&(t.m===1||t.m===2&&!a||t.m===3&&a)){let i=t.f(),n=0;for(;!i.next().done&&n++<5e3;);}}}api(){let e=this,t=o=>dc(e.kind,o),a=(o,m,u)=>m==="str"?String(o):m==="char"?String.fromCharCode(o):m==="float"?Number.isNaN(o)?"nan":o.toFixed(u??2):u&&u!==10?Math.trunc(o).toString(u).toUpperCase():String(Math.trunc(Number(o))),r=o=>{e.serial=(e.serial+o).slice(-6e3),e.t+=o.length*(e.b.avr?12:3)},i={$:"Serial",begin:o=>(e.bauds=o,1),print:(o="")=>r(o),println:(o="")=>r(o+`
`),available:()=>e.rx.length,read:()=>e.rx.shift()??-1,peek:()=>e.rx[0]??-1,flush:()=>0,setTimeout:()=>0,write:o=>r(String.fromCharCode(o)),readString:()=>{let o=String.fromCharCode(...e.rx);return e.rx=[],o},readStringUntil:o=>{let m="";for(;e.rx.length;){let u=e.rx.shift();if(u===o)break;m+=String.fromCharCode(u)}return m},parseInt:()=>{let o="";for(;e.rx.length&&/[\s,]/.test(String.fromCharCode(e.rx[0]));)e.rx.shift();for(;e.rx.length&&/[-\d]/.test(String.fromCharCode(e.rx[0]));)o+=String.fromCharCode(e.rx.shift());return parseInt(o)||0}},n={pinMode:(o,m)=>{e.pin(t(o)).mode=m},digitalWrite:(o,m)=>e.set(t(o),+!!m,null),digitalRead:o=>e.read(t(o)),analogReadResolution:o=>{e.res=o},analogWriteResolution:()=>0,analogRead:o=>{let m=e.kind==="uno"&&o<6?"A"+o:t(o),u=e.ext(m),p=e.res||(e.kind==="bluepill"?10:e.b.adc),f=2**p-1;return e.t+=e.b.avr?112:10,u===null?Math.floor(f*(.3+e.rnd()*.3)):Math.max(0,Math.min(f,Math.round(u/e.b.v*f+(e.rnd()-.5)*(p>10?6:1.4))))},analogWrite:(o,m)=>e.set(t(o),+(m>0),Math.max(0,Math.min(1,m/255))),ledcAttach:()=>1,ledcWrite:(o,m)=>e.set(t(o),+(m>0),Math.max(0,Math.min(1,m/255))),millis:()=>Math.floor(e.t/1e3),micros:()=>Math.floor(e.t),map:(o,m,u,p,f)=>Math.trunc((o-m)*(f-p)/(u-m)+p),random:(o,m)=>m===void 0?Math.floor(e.rnd()*o):o+Math.floor(e.rnd()*(m-o)),randomSeed:o=>{e.seed=Math.abs(o)+1},tone:(o,m)=>{e.tone.set(t(o),m)},noTone:o=>{e.tone.delete(t(o))},digitalPinToInterrupt:o=>o,isnan:o=>+Number.isNaN(o),sqrt:Math.sqrt,pow:Math.pow,sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log,exp:Math.exp,fabs:Math.abs,floor:Math.floor,ceil:Math.ceil,round:Math.round,bitRead:(o,m)=>o>>m&1,bit:o=>1<<o,isDigit:o=>+(o>47&&o<58),noInterrupts:()=>0,interrupts:()=>0},s={delay:o=>({us:Math.max(0,o)*1e3}),delayMicroseconds:o=>({us:Math.max(0,o)}),pulseIn:(o,m,u=1e6)=>{let p=e.parts.find(x=>x.type==="hc-sr04"&&x.pins.ECHO===t(o));if(!p)return{us:u,r:0};let f=e.input[p.id],y=Math.round(f*58.2);return f>400||y>u?{us:Math.min(u,38e3),r:0}:{us:y+450,r:y}}},c=function*(o,m){let u=s[o](...m);return yield{us:u.us},u.r??0},h=(o,m)=>{if(o==="Servo"){let C="";return{$:o,attach:S=>{C=t(S),e.servo.set(C,90)},write:S=>{if(!C)throw new Error("舵机还没有 attach 到引脚");e.servo.set(C,Math.max(0,Math.min(180,S)))},read:()=>e.servo.get(C)??0,detach:()=>{C=""},writeMicroseconds:S=>e.servo.set(C,Math.max(0,Math.min(180,(S-544)/1856*180)))}}if(o==="LiquidCrystal_I2C"){let C=m[1]??16,S=m[2]??2,b=0,M=0,j=()=>e.lcd??(e.lcd={rows:Array(S).fill(" ".repeat(C)),light:!1}),A=V=>{let P=j();for(let B of V)b<C&&M<S&&(P.rows[M]=P.rows[M].slice(0,b)+B+P.rows[M].slice(b+1)),b++};return{$:o,init:()=>j(),begin:()=>(j(),1),backlight:()=>{j().light=!0},noBacklight:()=>{j().light=!1},clear:()=>{j().rows=Array(S).fill(" ".repeat(C)),b=M=0},home:()=>{b=M=0},setCursor:(V,P)=>{b=V,M=P},print:A,write:V=>A(String.fromCharCode(V))}}if(o==="DHT"){let C=()=>e.parts.find(b=>b.type==="dht22"&&b.pins.SDA===t(m[0])),S=!1;return{$:o,begin:()=>(S=!0,1),readTemperature:()=>S&&C()?e.input[C().id+".t"]:NaN,readHumidity:()=>S&&C()?e.input[C().id+".h"]:NaN}}if(o==="Adafruit_NeoPixel"){let C=m[0],S=255,b=Array(C).fill(0),M=(j,A,V)=>(j&255)<<16|(A&255)<<8|V&255;return{$:o,begin:()=>1,show:()=>{e.pix=b.map(j=>M((j>>16)*S/255,(j>>8&255)*S/255,(j&255)*S/255)),e.t+=C*30},clear:()=>{b=Array(C).fill(0)},setBrightness:j=>{S=j},numPixels:()=>C,Color:M,setPixelColor:(j,A,V,P)=>{j>=0&&j<C&&(b[j]=V===void 0?A:M(A,V,P))},ColorHSV:(j,A=255,V=255)=>{let P=(j%65536+65536)%65536/65536*6,B=Y=>{let ke=(Y+P)%6;return Math.round(V-V*A/255*Math.max(0,Math.min(ke,4-ke,1)))};return M(B(5),B(3),B(1))}}}let u=m[0]??128,p=m[1]??64,f=new Uint8Array(u*p),y=0,x=0,g=1,w=(C,S,b=1)=>{C=Math.round(C),S=Math.round(S),C>=0&&S>=0&&C<u&&S<p&&(f[S*u+C]=b)},z=C=>{for(let S of C){if(S===`
`){y=0,x+=8*g;continue}let b=ri[S]??ri["?"];for(let M=0;M<5;M++)for(let j=0;j<7;j++)if(b[M]>>j&1)for(let A=0;A<g;A++)for(let V=0;V<g;V++)w(y+M*g+A,x+j*g+V);y+=6*g}},D=(C,S,b,M,j=1)=>{let A=Math.max(Math.abs(b-C),Math.abs(M-S),1);for(let V=0;V<=A;V++)w(C+(b-C)*V/A,S+(M-S)*V/A,j)};return{$:o,begin:()=>1,clearDisplay:()=>{f=new Uint8Array(u*p)},display:()=>{e.oled=f.slice(),e.t+=2e4},setTextSize:C=>{g=C},setTextColor:()=>0,setCursor:(C,S)=>{y=C,x=S},print:z,println:(C="")=>z(C+`
`),drawPixel:w,drawLine:D,drawRect:(C,S,b,M,j=1)=>{D(C,S,C+b-1,S,j),D(C,S+M-1,C+b-1,S+M-1,j),D(C,S,C,S+M-1,j),D(C+b-1,S,C+b-1,S+M-1,j)},fillRect:(C,S,b,M,j=1)=>{for(let A=0;A<M;A++)D(C,S+A,C+b-1,S+A,j)},drawCircle:(C,S,b,M=1)=>{for(let j=0;j<90;j++)w(C+b*Math.cos(j/14.3),S+b*Math.sin(j/14.3),M)}}},d=(o,m)=>o.length>1?Array.from({length:o[0]},()=>d(o.slice(1),m)):Array(o[0]).fill(m);return{get:(o,m)=>{if(o in ai)return ai[o];if(o==="Serial")return i;if(o==="Wire")return{$:"Wire",begin:()=>1,setClock:()=>0};if(o==="LED_BUILTIN")return e.kind==="uno"?13:e.kind==="esp32"?2:45;let u=o.match(/^A(\d)$/);if(u&&e.kind==="uno")return 14+ +u[1];let p=o.match(/^P([ABC])(\d+)$/);if(p&&e.kind==="bluepill")return"ABC".indexOf(p[1])*16+ +p[2];throw new ae(`没有定义过 ${o}`,m)},call:(o,m,u)=>{if(o in s)return c(o,u);let p=n[o];if(!p)throw new ae(`仿真器不认识函数 ${o}`,m);return p(...u)},on:(o,m,u)=>{let p=o?.[m];if(typeof p!="function")throw new ae(`${o?.$??"它"} 没有 ${m} 这个方法，或仿真器还不支持`,u);return p},make:h,str:a,zeros:d,pad:(o,m)=>Array.isArray(o)?[...o,...Array(Math.max(0,m-o.length)).fill(0)]:o,size:o=>Array.isArray(o)?o.length:1,idx:(o,m,u)=>{if(m<0||m>=o.length)throw new ae(`数组越界：下标 ${m}，但只有 ${o.length} 个元素。真实的板子不会提醒你，会读到乱七八糟的内容`,u);return m},i16:o=>Math.trunc(o)<<16>>16,div:(o,m,u)=>{if(!m)throw new ae("除数是 0",u);return Math.trunc(o/m)},min:Math.min,max:Math.max,abs:Math.abs,sq:o=>o*o,constrain:(o,m,u)=>Math.min(u,Math.max(m,o)),attachInterrupt:(o,m,u)=>{let p=t(o);e.irq.set(p,{f:m,m:u}),e.lastLv.set(p,e.read(p))}}}},ri=Object.fromEntries('  0,0,0,0,0;! 0,0,95,0,0;" 0,7,0,7,0;# 20,127,20,127,20;% 35,19,8,100,98;( 0,28,34,65,0;) 0,65,34,28,0;* 20,8,62,8,20;+ 8,8,62,8,8;- 8,8,8,8,8;. 0,96,96,0,0;/ 32,16,8,4,2;0 62,81,73,69,62;1 0,66,127,64,0;2 66,97,81,73,70;3 33,65,69,75,49;4 24,20,18,127,16;5 39,69,69,69,57;6 60,74,73,73,48;7 1,113,9,5,3;8 54,73,73,73,54;9 6,73,73,41,30;: 0,54,54,0,0;< 8,20,34,65,0;= 20,20,20,20,20;> 0,65,34,20,8;? 2,1,81,9,6;A 126,17,17,17,126;B 127,73,73,73,54;C 62,65,65,65,34;D 127,65,65,34,28;E 127,73,73,73,65;F 127,9,9,9,1;G 62,65,73,73,122;H 127,8,8,8,127;I 0,65,127,65,0;J 32,64,65,63,1;K 127,8,20,34,65;L 127,64,64,64,64;M 127,2,12,2,127;N 127,4,8,16,127;O 62,65,65,65,62;P 127,9,9,9,6;Q 62,65,81,33,94;R 127,9,25,41,70;S 70,73,73,73,49;T 1,1,127,1,1;U 63,64,64,64,63;V 31,32,64,32,31;W 63,64,56,64,63;X 99,20,8,20,99;Y 7,8,112,8,7;Z 97,81,73,69,67;a 32,84,84,84,120;b 127,72,68,68,56;c 56,68,68,68,32;d 56,68,68,72,127;e 56,84,84,84,24;f 8,126,9,1,2;g 12,82,82,82,62;h 127,8,4,4,120;i 0,68,125,64,0;j 32,64,68,61,0;k 127,16,40,68,0;l 0,65,127,64,0;m 124,4,24,4,120;n 124,8,4,4,120;o 56,68,68,68,56;p 124,20,20,20,8;q 8,20,20,24,124;r 124,8,4,4,8;s 72,84,84,84,32;t 4,63,68,64,32;u 60,64,64,32,124;v 28,32,64,32,28;w 60,64,48,64,60;x 68,40,16,40,68;y 12,80,80,80,60;z 68,100,84,76,68'.split(";").map(e=>[e[0],e.slice(2).split(",").map(Number)])),Va=660,Ha=470,ni=["VBAT","PC13","PC14","PC15","PA0","PA1","PA2","PA3","PA4","PA5","PA6","PA7","PB0","PB1","PB10","PB11","RST","3V3.2","GND.2","GND.3"],ii=["3V3.1","GND.1","5V","PB9","PB8","PB7","PB6","PB5","PB4","PB3","PA15","PA12","PA11","PA10","PA9","PA8","PB15","PB14","PB13","PB12"],pc=e=>{let t=window;t.__ino=null;let a=document.createElement("script");return a.textContent=`window.__ino=(function(){${e}})()`,document.head.appendChild(a),a.remove(),t.__ino};function uc(){let e=document.createElement("div"),t=r=>16+r*11.2;e.style.cssText="width:106px;height:250px";let a=(r,i,n,s)=>r.map((c,h)=>`<rect x="${i-3.4}" y="${t(h)-3.4}" width="6.800" height="6.800" fill="#d8b64a"/><circle cx="${i}" cy="${t(h)}" r="1.900" fill="#333"/><text x="${n}" y="${t(h)+2.4}" text-anchor="${s}">${c.replace(/^P/,"").replace(/\.\d$/,"")}</text>`).join("");return e.innerHTML=`<svg width="106" height="250" viewBox="0 0 106 250" style="display:block;font:6.400px sans-serif;fill:#fff"><rect width="106" height="250" rx="5" fill="#1f5fae"/>${a(ni,7,13,"start")}${a(ii,99,93,"end")}<rect x="33" y="96" width="40" height="40" rx="2" fill="#23262b" transform="rotate(45 53 116)"/><text x="53" y="114" text-anchor="middle">STM32</text><text x="53" y="122" text-anchor="middle">F103C8</text><rect x="42" y="231" width="22" height="19" rx="2" fill="#c9cdd3"/><rect x="38" y="28" width="30" height="9" fill="#efe9c8"/><circle cx="53" cy="205" r="6" fill="#ddd"/><circle cx="53" cy="205" r="3.500" fill="#555"/><rect x="36" y="60" width="7" height="4" fill="#7a1f1f"/><text x="36" y="58">PWR</text><rect class="l13" x="62" y="60" width="7" height="4" fill="#3b4a3b"/><text x="60" y="58">PC13</text></svg>`,e.pinInfo=[...ni.map((r,i)=>({name:r,x:7,y:t(i)})),...ii.map((r,i)=>({name:r,x:99,y:t(i)}))],e}var fc={uno:"wokwi-arduino-uno",esp32:"wokwi-esp32-devkit-v1",bluepill:""},si=["#1f8f3a","#1b66d2","#e08a00","#8a3fc0","#0a9aa6","#b5651d"],gc=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(#\w+)|\b(void|int|long|float|double|bool|boolean|byte|char|const|static|unsigned|volatile|enum|if|else|for|while|do|switch|case|default|break|continue|return|true|false|String|HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|INPUT_ANALOG|Servo|DHT|LiquidCrystal_I2C|Adafruit_\w+)\b|\b(\d[\w.]*)\b|\b(\w+)(?=\()/g,(t,a,r,i,n,s,c)=>`<i class="${a?"c":r?"q":i?"p":n?"k":s?"n":"f"}">${t}</i>`);function yc({id:e}){let t=wl.find(a=>a.id===e)??wl[0];return l.createElement(xc,{key:t.id,b:t})}function xc({b:e}){let{go:t}=Le(),[a,r]=pe("ino",{}),i=a[e.id]??e.src,n=(0,we.useRef)(null),s=(0,we.useRef)(null),c=(0,we.useRef)(new Map),h=(0,we.useRef)(null),d=(0,we.useRef)(null),[o,m]=(0,we.useState)(!1),[u,p]=(0,we.useState)(null),[f,y]=(0,we.useState)({t:0,sp:100,serial:"",line:0}),[x,g]=(0,we.useState)(""),[w,z]=(0,we.useState)(!1),[D,C]=(0,we.useState)(1),[S,b]=(0,we.useState)([]),[M,j]=(0,we.useState)(""),[A,V]=(0,we.useState)("code"),[P,B]=(0,we.useState)({}),[Y,ke]=(0,we.useState)(!1),ne=(0,we.useRef)(null),v=(0,we.useMemo)(()=>{let N=0;return e.parts.flatMap(Z=>Object.entries(Z.pins).map(([se,De])=>({k:Z.id+se,p:Z,a:se,to:De,c:/^GND/.test(De)?"#222":/^(5V|3V3|3\.3|VIN)/.test(De)?"#d02b20":si[N++%si.length]})))},[e]);(0,we.useEffect)(()=>{let N=!0,Z=n.current,se=c.current;Promise.resolve().then(()=>(qs(),nn)).then(async()=>{if(!N)return;Z.replaceChildren(),se.clear();let re=(le,oe,Ee,be)=>{oe.style.position="absolute",oe.style.left=Ee+"px",oe.style.top=be+"px",Z.appendChild(oe),se.set(le,oe)};re("$",e.kind==="bluepill"?uc():document.createElement(fc[e.kind]),e.bx,e.by);for(let le of e.parts){let oe=document.createElement("wokwi-"+le.type);for(let[Ee,be]of Object.entries(le.a??{}))["value","temp","hum","cm","pull"].includes(Ee)||(oe[Ee]=be);le.type==="potentiometer"&&(oe.min=0,oe.max=1023,oe.value=Math.round(+(le.a?.value??0)*1023),oe.addEventListener("input",Ee=>k(le.id,+Ee.detail/1023))),le.type==="pushbutton"&&(oe.addEventListener("button-press",()=>k(le.id,1)),oe.addEventListener("button-release",()=>k(le.id,0))),re(le.id,oe,le.x,le.y)}if(await Promise.all([...se.values()].map(le=>le.updateComplete)),!N)return;let ge={},ce=(le,oe)=>{let Ee=se.get(le),be=Ee.pinInfo.find(Jt=>Jt.name===oe);if(!be)throw new Error(`${le} 没有引脚 ${oe}`);return[parseFloat(Ee.style.left)+be.x,parseFloat(Ee.style.top)+be.y]};b(v.map((le,oe)=>{let[Ee,be]=ce("$",le.to),[Jt,Qt]=ce(le.p.id,le.a),Gc=e.kind==="uno"||e.kind==="esp32"?201:250,pi=be<e.by+Gc/2,Wa=e.kind==="uno"?pi?"t":"b":Ee>e.bx+50?"r":"l",N1=ge[Wa]=(ge[Wa]??0)+1,Vc=7,ui=le.p.type==="lcd1602"?-1:0,Xa=Math.max(e.bx+(e.kind==="uno"?274:106)+8+oe*Vc,0),kl=!ui&&Qt>(se.get(le.p.id).offsetHeight||60)*.55+le.p.y,z1;if(ui){let S1=be-10-N1*5;z1=`M${Ee} ${be}V${S1}H${Jt-8-oe*6}V${Qt}H${Jt}`}else{let S1=kl?Qt+10+oe%5*6:Qt;if(e.kind==="uno"){let Ka=pi?be-8-N1*6:be+8+N1*6;z1=`M${Ee} ${be}V${Ka}H${Xa}V${S1}H${Jt}`+(kl?`V${Qt}`:"")}else if(Wa==="r")z1=`M${Ee} ${be}H${Xa}V${S1}H${Jt}`+(kl?`V${Qt}`:"");else{let Ka=e.by-10-N1*6;z1=`M${Ee} ${be}H${Ee-8-N1*6}V${Ka}H${Xa}V${S1}H${Jt}`+(kl?`V${Qt}`:"")}}return{d:z1,c:le.c,k:le.k}})),ke(!0)});let De={};e.parts.forEach(re=>{re.type==="dht22"&&(De[re.id+".t"]=+(re.a?.temp??24),De[re.id+".h"]=+(re.a?.hum??50)),re.type==="hc-sr04"&&(De[re.id]=+(re.a?.cm??60)),(re.type==="photoresistor-sensor"||re.type==="potentiometer")&&(De[re.id]=+(re.a?.value??0))}),B(De);let Pe=new ResizeObserver(()=>{s.current&&C(Math.min(1.35,s.current.clientWidth/Va))});return Pe.observe(s.current),()=>{N=!1,Pe.disconnect(),h.current=null,d.current?.c.close(),d.current=null}},[e]);let k=(N,Z)=>{h.current&&(h.current.input[N]=Z),B(se=>({...se,[N]:Z}))},R=()=>{try{let N=new mc(e.kind,i,e.parts,pc);Object.assign(N.input,P),h.current=N,p(null),m(!0),y({t:0,sp:100,serial:"",line:0})}catch(N){h.current=null,m(!1),p({l:N instanceof ae?N.line:0,m:N.message})}},O=()=>{m(!1),h.current=null,K(null,0),I()},I=()=>{d.current&&(d.current.g.gain.value=0)},K=(N,Z)=>{let se=c.current.get("$");if(!se)return;let De=k1[e.kind].led,Pe=N?N.level(De,Z):0;e.kind==="uno"?(se.ledPower=!!N,se.led13=Pe>.3):e.kind==="esp32"?(se.ledPower=!!N,se.led1=Pe>.3):se.querySelector(".l13")?.setAttribute("fill",N&&!Pe&&N.pin("PC13").mode===1?"#66ff7a":"#3b4a3b");for(let re of e.parts){let ge=c.current.get(re.id);if(re.type==="led"){let ce=N?re.pins.A===De?Pe:N.level(re.pins.A,Z):0;ge.value=ce>.01,ge.brightness=Math.min(1,.15+ce*.85)}if(re.type==="servo"&&(ge.angle=N?.servo.get(re.pins.PWM)??0),re.type==="buzzer"&&(ge.hasSignal=!!N?.tone.has(re.pins[1])),re.type==="lcd1602"&&(ge.text=N?.lcd?N.lcd.rows.join(`
`):"",ge.backlight=!!N?.lcd?.light),re.type==="led-ring"&&(N?.pix.length?N.pix:Array(16).fill(0)).forEach((ce,le)=>ge.setPixel?.(le,{r:(ce>>16)/255,g:(ce>>8&255)/255,b:(ce&255)/255})),re.type==="ssd1306"){let ce=new ImageData(128,64);N?.oled&&N.oled.forEach((le,oe)=>{ce.data.set(le?[170,225,255,255]:[0,0,0,255],oe*4)}),ge.imageData=ce,ge.redraw?.()}re.type==="photoresistor-sensor"&&(ge.ledPower=!!N)}};(0,we.useEffect)(()=>{if(!o)return;let N=0,Z=performance.now(),se=0,De=0,Pe=0,re=ge=>{let ce=h.current;if(!ce)return;let le=Math.min(60,ge-Z);Z=ge;let oe=ce.run(le*1e3);K(ce,oe),De+=oe,Pe+=le;let Ee=[...ce.tone.values()][0];if(d.current&&(d.current.g.gain.value=Ee?.04:0,Ee&&(d.current.o.frequency.value=Ee)),ge-se>90&&(y({t:ce.t/1e6,sp:Pe?Math.round(De/10/Pe):100,serial:ce.serial,line:ce.line}),se=ge,Pe>1500&&(De*=.5,Pe*=.5)),ce.err){let be=ce.err.match(/^第 (\d+) 行：(.*)$/);p({l:be?+be[1]:0,m:be?be[2]:ce.err}),y({t:ce.t/1e6,sp:0,serial:ce.serial,line:ce.line}),m(!1),I();return}N=requestAnimationFrame(re)};return N=requestAnimationFrame(re),()=>cancelAnimationFrame(N)},[o]),(0,we.useEffect)(()=>{ne.current&&(ne.current.scrollTop=ne.current.scrollHeight)},[f.serial]);let xe=N=>{r(Z=>({...Z,[e.id]:N})),p(null)},je=i.split(`
`).length,S0=u?.l||(o?f.line:0),Tc=N=>`${String(Math.floor(N/60)).padStart(2,"0")}:${(N%60).toFixed(2).padStart(5,"0")}`,Lc=()=>{if(w){I(),z(!1);return}if(!d.current){let N=new AudioContext,Z=N.createOscillator(),se=N.createGain();Z.type="square",se.gain.value=0,Z.connect(se).connect(N.destination),Z.start(),d.current={c:N,o:Z,g:se}}z(!0)},C1=(N,Z,se,De,Pe,re,ge=1)=>l.createElement("label",{key:N,className:"knob"},l.createElement("span",null,Z),l.createElement("input",{type:"range",min:se,max:De,step:Pe,value:(P[N]??0)*ge,onChange:ce=>{k(N,+ce.target.value/ge);let le=c.current.get(N);le&&e.parts.find(oe=>oe.id===N)?.type==="potentiometer"&&(le.value=Math.round(+ce.target.value/ge*1023))}}),l.createElement("b",null,Math.round((P[N]??0)*ge*10)/10,re));return l.createElement("div",{className:"bench"},l.createElement("header",{className:"bn-top"},l.createElement("label",null,l.createElement("span",null,"项目"),l.createElement("select",{value:e.id,onChange:N=>t("/sim/"+N.target.value)},["bluepill","uno","esp32"].map(N=>l.createElement("optgroup",{key:N,label:k1[N].n},wl.filter(Z=>Z.kind===N).map(Z=>l.createElement("option",{key:Z.id,value:Z.id},Z.n)))))),l.createElement("p",null,e.one),l.createElement(F,{to:"/sim",className:"btn"},"固件仿真台"),l.createElement(F,{to:"/sim/lab",className:"btn"},"信号实验")),l.createElement("div",{className:"bn-main"},l.createElement("section",{className:"bn-l","aria-label":"代码"},l.createElement("div",{className:"bn-tabs",role:"tablist"},[["code","sketch.ino"],["wire","接线表"],["try","参数说明"]].map(([N,Z])=>l.createElement("button",{key:N,role:"tab","aria-selected":A===N,onClick:()=>V(N)},Z)),a[e.id]!==void 0&&a[e.id]!==e.src&&l.createElement("button",{className:"rst",onClick:()=>{r(N=>{let Z={...N};return delete Z[e.id],Z}),p(null)}},"还原代码")),A==="code"&&l.createElement("div",{className:"ed"},l.createElement("pre",{className:"gut","aria-hidden":"true"},Array.from({length:je},(N,Z)=>Z+1).join(`
`)),l.createElement("div",{className:"ed-in",style:{height:je*21+24}},S0>0&&l.createElement("i",{className:u?"ln-bad":"ln-now",style:{top:(S0-1)*21+10}}),l.createElement("pre",{"aria-hidden":"true",dangerouslySetInnerHTML:{__html:gc(i)+`
`}}),l.createElement("textarea",{"aria-label":"Arduino 代码",spellCheck:!1,wrap:"off",value:i,onChange:N=>xe(N.target.value),onKeyDown:N=>{if(N.key==="Tab"&&!N.shiftKey){N.preventDefault();let Z=N.currentTarget,se=Z.selectionStart;xe(i.slice(0,se)+"  "+i.slice(Z.selectionEnd)),requestAnimationFrame(()=>Z.setSelectionRange(se+2,se+2))}N.key==="Enter"&&(N.ctrlKey||N.metaKey)&&(N.preventDefault(),R())}}))),A==="wire"&&l.createElement("div",{className:"bn-doc"},l.createElement("p",null,"把鼠标放到一行上，右边对应的线会变粗。先接地，再接电源，最后接信号。"),l.createElement("table",null,l.createElement("thead",null,l.createElement("tr",null,l.createElement("th",null,"元件"),l.createElement("th",null,"脚"),l.createElement("th",null,"接到板子"),l.createElement("th",null,"线色"))),l.createElement("tbody",null,v.map(N=>l.createElement("tr",{key:N.k,className:M===N.k?"on":"",onPointerEnter:()=>j(N.k),onPointerLeave:()=>j("")},l.createElement("td",null,vc[N.p.type],N.p.a?.color?`（${wc[String(N.p.a.color)]??""}）`:""),l.createElement("td",null,Ec[N.a]??N.a),l.createElement("td",null,l.createElement("b",null,N.to.replace(/\.\d$/,""))),l.createElement("td",null,l.createElement("i",{style:{background:N.c}})))))),l.createElement("h3",null,"为什么这样接"),l.createElement("ul",null,e.why.map(N=>l.createElement("li",{key:N},N)))),A==="try"&&l.createElement("div",{className:"bn-doc"},l.createElement("h3",null,"改一改，再点运行"),l.createElement("ol",null,e.tryit.map(N=>l.createElement("li",{key:N},N))),l.createElement(ye,{className:"btn",text:`这是我在仿真器里的 Arduino 代码（${k1[e.kind].n}）。我想做到：${e.tryit[0]}。
请先不要给完整代码，告诉我要改哪一行、为什么，再给我一个能验证的办法。

${i}`},"复制给 AI 陪练"),l.createElement("p",{className:"hint"},"支持变量、数组、函数、循环、switch、enum、String 和常用库；不支持指针、struct 和自己写的类。时间按语句估算，不是逐条指令仿真，微秒级的时序以真板子为准。")),u&&l.createElement("p",{className:"bn-err",role:"alert"},u.l?l.createElement("button",{onClick:()=>{V("code")}},"第 ",u.l," 行"):null,u.m)),l.createElement("section",{className:"bn-r","aria-label":"仿真"},l.createElement("div",{className:"bn-bar"},o?l.createElement(l.Fragment,null,l.createElement("button",{className:"run stop",onClick:O,"aria-label":"停止"},l.createElement("i",null)),l.createElement("button",{className:"run re",onClick:R,"aria-label":"重新开始"},"↻")):l.createElement("button",{className:"run",onClick:R,disabled:!Y,"aria-label":"运行"},l.createElement("i",null)),l.createElement("span",{className:"clk",role:"timer"},o||f.t?Tc(f.t):"点绿色按钮运行"),o&&l.createElement("span",{className:"sp"},Math.min(100,f.sp),"%"),e.parts.some(N=>N.type==="buzzer")&&l.createElement("button",{className:"link","aria-pressed":w,onClick:Lc},w?"关掉声音":"打开声音")),l.createElement("div",{className:"bstage",ref:s,style:{height:Ha*D}},l.createElement("div",{style:{width:Va,height:Ha,transform:`scale(${D})`,transformOrigin:"0 0",position:"relative"}},l.createElement("div",{ref:n}),l.createElement("svg",{className:"wires",width:Va,height:Ha,"aria-hidden":"true"},S.map(N=>l.createElement("g",{key:N.k,className:M===N.k?"on":""},l.createElement("path",{d:N.d,stroke:"#fff",strokeWidth:"5"}),l.createElement("path",{d:N.d,stroke:N.c,strokeWidth:"2.600"})))),e.parts.filter(N=>N.label).map(N=>l.createElement("span",{key:N.id,className:"plab",style:{left:N.x-14,top:N.y-18}},N.label)))),e.parts.some(N=>["dht22","hc-sr04","photoresistor-sensor","potentiometer"].includes(N.type))&&l.createElement("div",{className:"knobs"},e.parts.flatMap(N=>N.type==="dht22"?[C1(N.id+".t","温度",-10,50,.5,"°C"),C1(N.id+".h","湿度",0,100,1,"%")]:N.type==="hc-sr04"?[C1(N.id,"障碍物距离",2,450,1," cm")]:N.type==="photoresistor-sensor"?[C1(N.id,"光线",0,100,1,"%",100)]:N.type==="potentiometer"?[C1(N.id,"旋钮",0,100,1,"%",100)]:[])),l.createElement("div",{className:"ser"},l.createElement("p",null,l.createElement("b",null,"串口监视器"),f.serial&&l.createElement("button",{className:"link",onClick:()=>{h.current&&(h.current.serial=""),y(N=>({...N,serial:""}))}},"清空")),l.createElement("pre",{ref:ne,tabIndex:0,"aria-live":"off"},f.serial||(o?"":"Serial.println 打印的内容会出现在这里")),l.createElement("div",{className:"ser-in"},l.createElement("input",{"aria-label":"发送到串口",value:x,placeholder:"输入后回车发送",onChange:N=>g(N.target.value),onKeyDown:N=>{N.key==="Enter"&&h.current&&x&&(h.current.rx.push(...[...x+`
`].map(Z=>Z.charCodeAt(0)&255)),g(""))}}))))))}var vc={led:"发光二极管",pushbutton:"按键",potentiometer:"旋钮",servo:"舵机",buzzer:"蜂鸣器",dht22:"DHT22 温湿度","hc-sr04":"HC-SR04 超声波",lcd1602:"LCD1602 屏幕",ssd1306:"OLED 屏幕","led-ring":"彩色灯环","photoresistor-sensor":"光敏模块"},wc={red:"红",green:"绿",yellow:"黄",white:"白",blue:"蓝",black:"黑"},Ec={A:"长脚（正极）",C:"短脚（负极）","1.l":"左上脚","2.l":"左下脚",1:"正极",2:"负极",AO:"模拟输出 AO",SIG:"中间脚 SIG",DATA:"DATA（SDA）",CLK:"CLK（SCL）"};E();var Ke=J(ee()),{tracks:qa}=L.course,bc=qa.reduce((e,t)=>e+Kt(t).length,0),N0=[{img:"hw_uno",cap:"Arduino UNO 开发板",to:"/hw/uno",key:"white"},{img:"lab_reduce_dim",cap:"手写数字的降维投影",to:"/lab/reduce_dim",key:"white"},{img:"uiDash",cap:"shadcn/ui 经营看板",to:"/l/art.9",key:"none"},{img:"uiTasks",cap:"任务列表的状态与配色",to:"/l/art.5",key:"none"}],kc=[{v:"clip_traffic",h:"Arduino 交通灯控制",p:"信号灯的切换顺序与程序中的引脚状态、延时参数相对应。",to:"/sim/uno-traffic",go:"查看控制程序"},{v:"clip_oled",h:"ESP32 与 OLED 显示",p:"开发板读取光照传感器的采样值。显示屏上的曲线随输入变化。",to:"/sim/esp32-oled",go:"查看接线与程序"},{v:"clip_game",h:"Canvas 平台跳跃",p:"范例工程中可以查看按键输入、碰撞检测、运动更新和画面绘制的实现。",to:"/x/canvas-game",go:"查看游戏源码"}],$c=`attribute vec3 a;attribute vec3 ca;attribute vec3 b;attribute vec3 cb;attribute float r;uniform float m,t,px,asp;uniform vec2 p;uniform float hold,ox;varying vec3 c;varying float al;
void main(){float d=clamp(m*1.7-r*.7,0.,1.);d=d*d*(3.-2.*d);vec3 q=mix(a,b,d);float s=sin(3.14159*d);float g=r*6.283+t*.25;q.xy+=s*vec2(cos(g+q.y*3.),sin(g*1.3+q.x*3.))*(.16+.5*r);q.z+=s*(r-.5)*1.6;q.z+=sin(t*.6+q.x*2.2+r*6.)*.02;
float yw=p.x*.22,pt=-p.y*.16;q.xz=mat2(cos(yw),-sin(yw),sin(yw),cos(yw))*q.xz;q.yz=mat2(cos(pt),-sin(pt),sin(pt),cos(pt))*q.yz;float w=1./(2.1-q.z);vec2 o=q.xy*w*2.1;o.x+=ox;vec2 e=o*vec2(1.,1.)-p*vec2(asp,1.);float l=length(e);o+=normalize(e+1e-4)*hold*.16*exp(-l*l*9.);
gl_Position=vec4(o.x/asp,o.y,0.,1.);gl_PointSize=px*w*2.1*(1.+s*1.4);c=mix(ca,cb,d);al=1.-s*.35;}`,Cc="precision mediump float;varying vec3 c;varying float al;void main(){vec2 u=gl_PointCoord-.5;float d=dot(u,u);if(d>.25)discard;gl_FragColor=vec4(c,al*smoothstep(.25,.12,d));}";async function ci(e,t,a){let r=new Image;r.src=e,await r.decode();let i=340,n=Math.round(r.height/r.width*i),s=document.createElement("canvas");s.width=i,s.height=n;let c=s.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0,i,n);let h=c.getImageData(0,0,i,n).data,d=[];for(let f=0;f<i*n;f++){let y=h[f*4],x=h[f*4+1],g=h[f*4+2],w=Math.max(y,x,g),z=Math.min(y,x,g);(t==="white"?z<226||w-z>22:w>14)&&d.push(f)}let o=new Float32Array(a*6),m=1.62/Math.max(n,i*.62),u=7,p=()=>(u=u*16807%2147483647)/2147483647;for(let f=0;f<a;f++){let y=d[Math.floor((f+p())/a*d.length)]??0,x=y%i,g=y/i|0,w=h[y*4]/255,z=h[y*4+1]/255,D=h[y*4+2]/255,C=w*.3+z*.59+D*.11,S=1+Math.max(0,.42-C)*1.5;o.set([(x+p()-i/2)*m,-(g+p()-n/2)*m,(C-.5)*.34,Math.min(1,w*S+.03),Math.min(1,z*S+.03),Math.min(1,D*S+.04)],f*6)}return o}function Nc({scene:e,onReady:t}){let a=(0,Ke.useRef)(null),r=(0,Ke.useRef)(e),{shot:i}=ve();return r.current=e,(0,Ke.useEffect)(()=>{let n=a.current,s=n.getContext("webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1});if(!s){t(!1);return}let c=!0,h=0,d=innerWidth<760,o=d?16e3:38e3,m=matchMedia("(prefers-reduced-motion: reduce)").matches,u=new AbortController;return Promise.all(N0.map(p=>ci(i(p.img),p.key,o))).then(p=>{if(!c)return;let f=(R,O)=>{let I=s.createShader(R);return s.shaderSource(I,O),s.compileShader(I),I},y=s.createProgram();if(s.attachShader(y,f(s.VERTEX_SHADER,$c)),s.attachShader(y,f(s.FRAGMENT_SHADER,Cc)),s.linkProgram(y),!s.getProgramParameter(y,s.LINK_STATUS)){t(!1);return}s.useProgram(y);let x=p.map(R=>{let O=s.createBuffer();return s.bindBuffer(s.ARRAY_BUFFER,O),s.bufferData(s.ARRAY_BUFFER,R,s.STATIC_DRAW),O}),g=s.createBuffer(),w=R=>s.getAttribLocation(y,R),z=R=>s.getUniformLocation(y,R);s.bindBuffer(s.ARRAY_BUFFER,g),s.bufferData(s.ARRAY_BUFFER,Float32Array.from({length:o},()=>Math.random()),s.STATIC_DRAW),s.enableVertexAttribArray(w("r")),s.vertexAttribPointer(w("r"),1,s.FLOAT,!1,0,0);let D=(R,O,I)=>{s.bindBuffer(s.ARRAY_BUFFER,x[R]);for(let[K,xe]of[[O,0],[I,12]])s.enableVertexAttribArray(w(K)),s.vertexAttribPointer(w(K),3,s.FLOAT,!1,24,xe)};s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA);let C=0,S=0,b=m?1:0,M=0,j=0,A=0,V=0,P=0,B=0,Y=performance.now(),ke=0;D(1,"a","ca"),C=1,D(0,"b","cb");let ne=()=>{let R=Math.min(devicePixelRatio||1,2);n.width=n.clientWidth*R,n.height=n.clientHeight*R,s.viewport(0,0,n.width,n.height)},v=new ResizeObserver(ne);v.observe(n),u.signal.addEventListener("abort",()=>v.disconnect(),{once:!0}),ne(),addEventListener("pointermove",R=>{let O=n.getBoundingClientRect();M=(R.clientX-O.left)/O.width*2-1,j=-((R.clientY-O.top)/O.height*2-1),B=R.pointerType==="mouse"&&Math.abs(j)<1?1:0},{signal:u.signal}),t(!0);let k=R=>{if(h=requestAnimationFrame(k),n.getBoundingClientRect().bottom<0||document.hidden){Y=R;return}let O=Math.min(.05,(R-Y)/1e3);Y=R,ke+=m?0:O,b>=1&&r.current!==S&&(C=S,S=r.current,D(C,"a","ca"),D(S,"b","cb"),b=0),b=m?1:Math.min(1,b+O/1.9),A+=(M-A)*.06,V+=(j-V)*.06,P+=(B-P)*.08;let I=n.width/n.height;s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.uniform1f(z("m"),b),s.uniform1f(z("t"),ke),s.uniform1f(z("asp"),I),s.uniform1f(z("ox"),I>1.25?I*.4:0),s.uniform1f(z("px"),n.height/178*(d?1.15:1)),s.uniform2f(z("p"),A,V),s.uniform1f(z("hold"),m?0:P),s.drawArrays(s.POINTS,0,o)};h=requestAnimationFrame(k)}).catch(()=>c&&t(!1)),()=>{c=!1,cancelAnimationFrame(h),u.abort(),s.getExtension("WEBGL_lose_context")?.loseContext()}},[]),l.createElement("canvas",{ref:a,className:"dust","aria-hidden":"true"})}function zc({c:e,i:t}){let{shot:a}=ve(),r=(0,Ke.useRef)(null),i=(0,Ke.useRef)(null);return(0,Ke.useEffect)(()=>{let n=r.current,s=matchMedia("(prefers-reduced-motion: reduce)").matches,c=new IntersectionObserver(([m])=>{i.current&&(m.isIntersecting&&!s?i.current.play().catch(()=>{}):i.current.pause())},{threshold:.25});if(c.observe(n),s)return()=>c.disconnect();let h=0,d=()=>{h=0;let m=n.getBoundingClientRect(),u=Math.max(0,Math.min(1,1-(m.top-innerHeight*.12)/(innerHeight*.85)));n.style.setProperty("--k",String(u))},o=()=>{h||(h=requestAnimationFrame(d))};return d(),addEventListener("scroll",o,{passive:!0}),()=>{c.disconnect(),removeEventListener("scroll",o),cancelAnimationFrame(h)}},[]),l.createElement("section",{className:"clip"+(t%2?" flip":""),ref:r},l.createElement("div",{className:"clip-v"},l.createElement("video",{ref:i,src:a(e.v),muted:!0,loop:!0,playsInline:!0,preload:"auto","aria-label":e.h+"的实际录屏"})),l.createElement("div",{className:"clip-t"},l.createElement("h2",null,e.h),l.createElement("p",null,e.p),l.createElement(F,{to:e.to},e.go)))}function Sc(){let{shot:e}=ve(),[t,a]=(0,Ke.useState)(0),[r,i]=(0,Ke.useState)(null),[n,s]=(0,Ke.useState)(""),c=(0,Ke.useRef)(null);return(0,Ke.useEffect)(()=>{if(r===null||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let h=setTimeout(()=>a(d=>(d+1)%N0.length),5600);return()=>clearTimeout(h)},[t,r]),l.createElement("div",{className:"land"},l.createElement("section",{className:"l-hero"},r!==!1&&l.createElement(Nc,{scene:t,onReady:i}),r===!1&&l.createElement(Editorial.SoftLanding,{scene:t,items:N0,shot:e,sample:ci}),l.createElement("div",{className:"l-t"},l.createElement("h1",null,"V-CSDN"),l.createElement("p",null,qa.length," 个方向 · ",bc," 课 · ",L.articles.filter(h=>h.kind==="example").length," 个范例工程"),l.createElement("div",null,l.createElement(F,{to:"/learn",className:"l-b"},"看全部课程"),l.createElement(F,{to:"/sim",className:"l-b line2"},"打开仿真台"),l.createElement(F,{to:"/columns",className:"l-b line2"},"专栏索引"))),l.createElement("div",{className:"l-cap"},l.createElement(F,{to:N0[t].to},N0[t].cap),l.createElement("div",{role:"group","aria-label":"切换画面"},N0.map((h,d)=>l.createElement("button",{key:d,"aria-label":h.cap,"aria-pressed":d===t,onClick:()=>a(d)}))))),kc.map((h,d)=>l.createElement(zc,{key:h.v,c:h,i:d})),l.createElement(Editorial.LandingShelf,{D:F}),l.createElement("section",{className:"l-list",onPointerMove:h=>{c.current&&(c.current.style.transform=`translate(${h.clientX}px,${h.clientY}px)`)},onPointerLeave:()=>s("")},l.createElement("h2",null,"课程目录"),l.createElement("ul",null,qa.map(h=>l.createElement("li",{key:h.id,onPointerEnter:()=>s(h.id)},l.createElement(F,{to:"/learn/"+h.id},l.createElement("b",null,h.n),l.createElement("span",null,h.stages[0].n.replace(/^\d+ /,"")),l.createElement("em",null,Kt(h).length," 课 / ",Ra(h)," 小时"))))),l.createElement("div",{className:"l-pre"+(n?" on":""),ref:c,"aria-hidden":"true"},n&&l.createElement("img",{src:e(_a[n]),alt:""}))),l.createElement("section",{className:"l-end"},l.createElement(F,{to:"/feed",className:"l-b"},"浏览文章"),l.createElement(F,{to:"/columns",className:"l-b line2"},"专栏索引")))}E();var $1=J(ee()),{tracks:Zt,src:ut}=L.course,Dc=[...new Set(Zt.map(e=>e.g))],Mc=Zt.reduce((e,t)=>e+Kt(t).length,0);function Ac({id:e}){let t=Zt.find(a=>a.id===e);return t?l.createElement(Oc,{key:t.id,id:t.id}):l.createElement(Pc,null)}function oi(e){let{need:t}=ve(),[a,r]=(0,$1.useState)(!1);return(0,$1.useEffect)(()=>{let i=!0;return r(!1),t(e).then(()=>i&&r(!0)),()=>{i=!1}},[e,t]),a}var El=(e,t)=>t.filter(a=>e[a]||e[a.slice(1)]).length;function Pc(){let{shot:e}=ve(),[t]=v0();return l.createElement("div",{className:"lrn"},l.createElement("header",{className:"lrn-h"},l.createElement("h1",null,"全部课程"),l.createElement("p",null,Zt.length," 个方向 · ",Mc-38," 节常规课程 · 38 节项目与研究案例")),l.createElement(Editorial.FocusMap,{D:F,tracks:Zt}),l.createElement(Editorial.Preview7,{D:F,shot:e}),Dc.map(a=>l.createElement("section",{key:a},l.createElement("h2",null,a),l.createElement("div",{className:"trk"},Zt.filter(r=>r.g===a).map(r=>{let i=Kt(r),n=El(t,i);return l.createElement(F,{key:r.id,to:"/learn/"+r.id,className:"tk"},l.createElement("img",{src:e(_a[r.id]),alt:"",loading:"lazy"}),l.createElement("div",null,l.createElement("b",null,r.n),l.createElement("p",null,r.d),l.createElement("ol",null,r.stages.slice(0,7).map(s=>l.createElement("li",{key:s.n},s.n.replace(/^\d+ /,"")))),l.createElement("span",null,i.length," 课，约 ",Ra(r)," 小时",n>0&&`，学完 ${n}`),n>0&&l.createElement("i",{style:{width:n/i.length*100+"%"}})))})))))}function Oc({id:e}){let t=Zt.find(m=>m.id===e),{shot:a,pic:r}=ve(),i=oi(e),[n]=v0(),s=Kt(t),c=El(n,s),h=s.findIndex(m=>!n[m]&&!n[m.slice(1)]),d=[...new Set(s.filter(m=>m[0]!=="@").map(m=>L.course.meta[m].s))],o=0;return l.createElement("div",{className:"lrn trk-p"},l.createElement("header",{className:"tr-h"},l.createElement("div",null,l.createElement("p",{className:"crumb"},l.createElement(F,{to:"/learn"},"全部课程")," / ",t.g),l.createElement("h1",null,t.n),l.createElement("p",null,t.d),l.createElement("p",{className:"nums2"},l.createElement("b",null,t.stages.length)," 个阶段 ",l.createElement("b",null,s.length)," 课 约 ",l.createElement("b",null,Ra(t))," 小时",c>0&&l.createElement(l.Fragment,null," 已学完 ",l.createElement("b",null,c))),l.createElement(F,{className:"btn main big",to:`/l/${t.id}.${Math.max(0,h)+1}`},c?"接着学第 "+(h+1)+" 课":"从第一课开始")),l.createElement("img",{src:a(_a[t.id]),alt:""})),l.createElement(Editorial.TrackPlan,{t,D:F}),l.createElement(Editorial.Track7,{D:F,id:e}),l.createElement("nav",{className:"stg","aria-label":"阶段"},t.stages.map((m,u)=>{let p=El(n,m.l);return l.createElement("a",{key:u,href:"#st"+u,className:p===m.l.length?"full":"",onClick:f=>{f.preventDefault(),document.getElementById("st"+u)?.scrollIntoView({behavior:"smooth"})}},l.createElement("b",null,m.n),l.createElement("span",null,p," / ",m.l.length))})),t.stages.map((m,u)=>l.createElement("section",{key:u,id:"st"+u,className:"st"},l.createElement("h2",null,m.n),m.d&&l.createElement("p",null,m.d+"。"),l.createElement(Editorial.StageHead,{t,i:u}),l.createElement("ol",null,m.l.map(p=>{let f=We(p),y=++o,x=L.course.meta[p]?.i,g=p[0]==="@"?Fe.get(p.slice(1)).cover:void 0;return l.createElement("li",{key:p,className:n[p]||n[p.slice(1)]?"ok":y===h+1?"now":""},l.createElement(F,{to:`/l/${t.id}.${y}`},l.createElement("em",null,y),l.createElement("span",{className:"lt"},l.createElement("b",null,f.title),l.createElement("small",null,p.startsWith("ref7-")?"课内研读 · "+L.course.meta[p].tabCount+" 项":f.kind==="工程"?`完整工程，${f.lines} 行代码`:l.createElement(l.Fragment,null,f.words.toLocaleString("en-US")," 字",f.code>0&&`，${f.code} 段例子`,f.pics>0&&`，${f.pics} 张图`))),(x&&i||g)&&l.createElement("img",{src:x?r(x):a(g),alt:"",loading:"lazy"})))})))),d.length>0&&l.createElement("section",{className:"st from"},l.createElement("h2",null,"教程来源"),l.createElement("p",null,"公开教程及许可见下表。外链资料的访问条件见原站。"),l.createElement("ul",null,d.map(m=>l.createElement("li",{key:m},l.createElement("a",{href:ut[m].u,target:"_blank",rel:"noreferrer"},ut[m].n),l.createElement("span",null,ut[m].l),ut[m].mt&&l.createElement("span",null,"中文由上游机器翻译"),ut[m].en&&l.createElement("span",null,"英文"))))))}function Rc({at:e,body:t,lesson:a}){let r=k0(e),[i,n]=v0(),s=Kt(r.t),c=r.id[0]==="@"?r.id.slice(1):r.id,[h,d]=(0,$1.useState)(!1),o=oi(r.t.id),m=0,u=a&&["js"].includes(a.s),p=(0,$1.useMemo)(()=>a?u?a.html.replace(/<span>(?:js|javascript)<\/span>/g,'<span>JavaScript</span><button type="button" class="rn">运行</button>'):a.html:"",[a,u]);(0,$1.useEffect)(()=>{document.querySelector(".syl [aria-current]")?.scrollIntoView({block:"nearest"}),Editorial.prefetch(s[r.n])},[e]);let f=l.createElement("nav",{className:"ls-n","aria-label":"课程翻页"},r.n>1?l.createElement(F,{to:`/l/${r.t.id}.${r.n-1}`},l.createElement("span",null,"上一课"),We(s[r.n-2]).title):l.createElement("i",null),l.createElement("button",{className:i[c]?"btn":"btn main",onClick:()=>n(y=>({...y,[c]:!y[c]}))},i[c]?"已学完，点此取消":"学完了"),r.n<s.length?l.createElement(F,{to:`/l/${r.t.id}.${r.n+1}`},l.createElement("span",null,"下一课"),We(s[r.n]).title):l.createElement(F,{to:"/learn/"+r.t.id},l.createElement("span",null,"这个方向学完了"),"回到目录"));return f=l.createElement(l.Fragment,null,l.createElement(Editorial.Next93,{D:F,key:e,track:r.t,stage:r.s,at:e,title:a?.t||We(r.id).title}),f),a?.reading7||(f=l.createElement(l.Fragment,null,l.createElement(Editorial.Clip,{at:e,title:a?.t||We(r.id).title,D:F}),l.createElement(Editorial.Related7,{D:F,at:e}),f)),l.createElement("div",{className:"ls"},l.createElement("aside",{className:"syl"+(h?" open":"")},l.createElement("button",{className:"syl-b","aria-expanded":h,onClick:()=>d(!h)},"目录：第 ",r.n," / ",s.length," 课"),l.createElement("div",null,l.createElement(F,{to:"/learn/"+r.t.id,className:"syl-t"},r.t.n),l.createElement("div",{className:"bar"},l.createElement("i",{style:{width:El(i,s)/s.length*100+"%"}})),r.t.stages.map((y,x)=>l.createElement("div",{key:x},l.createElement("h3",null,y.n),l.createElement("ol",null,y.l.map(g=>{let w=++m;return l.createElement("li",{key:g},l.createElement(F,{to:`/l/${r.t.id}.${w}`,"aria-current":w===r.n?"page":void 0,className:i[g]||i[g.slice(1)]?"ok":""},We(g).title.split("：")[0]))})))))),l.createElement("div",{className:"ls-m"},l.createElement(Editorial.Lesson93,{t:r.t,i:r.s,D:F,at:e,key:"path"+e}),r.t.id==="art"?l.createElement(l.Fragment,null,l.createElement(Editorial.Evidence,{at:e,D:F,key:e}),e==="art.10"&&l.createElement("div",{className:"card rv7-article"},l.createElement(Editorial.Reading7,{D:F,at:e,key:e})),l.createElement("div",{className:"card ls-w"},f)):a?.reading7?l.createElement("div",{className:"card rv7-article"},l.createElement(Editorial.Reading7,{D:F,at:e,key:e}),f):a?l.createElement("article",{className:"card post"},l.createElement("p",{className:"crumb"},r.t.n," / ",r.t.stages[r.s].n),l.createElement("h1",null,a.t),l.createElement("p",{className:"ls-src"},"来自 ",l.createElement("a",{href:a.o,target:"_blank",rel:"noreferrer"},ut[a.s].n),"，",ut[a.s].l,ut[a.s].mt&&"，中文由上游机器翻译，个别句子不通顺时请看原文",ut[a.s].en&&"，英文原文，没有授权清楚的中文版",u&&"。代码可以直接点“运行”",a.html.includes("rn-out real")&&"。标着“真实输出”的例子由本站实际运行得到"),a.toc.length>2&&l.createElement("details",{className:"ls-toc"},l.createElement("summary",null,"本课目录"),l.createElement("ul",null,a.toc.map(y=>l.createElement("li",{key:y.id,className:"t"+y.level},l.createElement("button",{onClick:()=>document.getElementById(y.id)?.scrollIntoView()},y.text))))),l.createElement(ga,{key:o?1:0,html:p}),f):t&&l.createElement(l.Fragment,null,t.files?l.createElement(Yn,{id:c,body:t}):l.createElement(Dn,{id:c,body:t}),l.createElement("div",{className:"card ls-w"},f))))}var bl=window.__D,x3=bl.exam,v3=bl.labs,_c=bl.lessons,z0=bl.articles,Ua=e=>"#"+(e==="/"?"home":e.slice(1).replace("/","-")),hi=e=>{let t=e.replace(/^#/,"");return!t||t==="home"?"/":"/"+t.replace("-","/")},di=new Map;function jc(e){let t=di.get(e);return t||(t=Promise.all(Array.from({length:0},(r,i)=>new Promise(n=>{let s=document.createElement("script");s.src=`packs/${e}-${i+1}.js`,s.onload=s.onerror=()=>n(),document.head.appendChild(s)}))).then(()=>{}),di.set(e,t)),t}var mi=()=>Promise.reject(new Error("预览版没有后端")),w3,E3=()=>Promise.resolve(window.THREE),Fc={full:!1,submit:mi,published:()=>Promise.resolve([]),compose:mi,three:()=>Editorial.three(),shot:e=>e==="unity_scene"?window.__PICS["295fa13ee7.avif"]:e==="uiTasks"?window.__MODERN?.["ui-tasks-light.png"]||"assets/modern/ui-tasks-light.png":e==="uiDash"?window.__MODERN?.["ui-dashboard-light.png"]||"assets/modern/ui-dashboard-light.png":window.__SHOTS[e],pic:e=>window.__PICS[e]??"",need:e=>jc(e),exam:()=>Editorial.part("exam"),labCode:()=>Editorial.part("labs")};function Ic({to:e,...t}){return l.createElement("a",{href:Ua(e),...t})}function Bc(){let[e,t]=(0,x0.useState)(()=>hi(location.hash));(0,x0.useEffect)(()=>{let d=()=>t(hi(location.hash));return addEventListener("hashchange",d),()=>removeEventListener("hashchange",d)},[]);let a=(0,x0.useCallback)(d=>{location.hash=Ua(d)},[]),r=(0,x0.useMemo)(()=>({path:e,go:a,href:Ua,Link:Ic}),[e,a]),[,i,n]=e.split("/");(0,x0.useLayoutEffect)(()=>{["atlas","mind","graph","sim"].includes(i)||scrollTo(0,0)},[e,i]);let s=i==="a"&&L.redirect93?.[n]?null:Editorial.routeNeeds(i,n,k0,Fe),[,c]=(0,x0.useState)(0),h=s?l.createElement(Editorial.Gate,{key:e,need:s,done:()=>c(d=>d+1)}):Editorial.handles(i,n)||i==="a"&&L.redirect93?.[n]?l.createElement(Editorial.Page,{key:i==="graph"?"graph":e,route:i,id:n,D:F,data:L}):i==="mind"?l.createElement(H4,{id:n}):i==="atlas"?l.createElement(H2,{id:n}):i==="a"&&Fe.has(n)&&z0[n]&&!z0[n].files?l.createElement(Dn,{key:n,id:n,body:z0[n]}):i==="x"?z0[n]?.files?l.createElement(Yn,{key:n,id:n,body:z0[n]}):l.createElement(V4,null):i==="c"?l.createElement(U2,{id:n}):i==="sim"?!n||wl.some(d=>d.id===n)?l.createElement(yc,{id:n}):l.createElement(D2,{id:n==="lab"?void 0:n}):i==="me"?l.createElement(R4,null):i==="learn"?l.createElement(Ac,{id:n}):i==="l"&&k0(n)?l.createElement(Rc,{key:n,at:n,lesson:_c[k0(n).id],body:z0[k0(n).id.slice(1)]}):i==="exam"?l.createElement(F4,null):i==="hw"?l.createElement(t4,{id:n}):i==="lab"?l.createElement(a4,{id:n}):i==="a"?l.createElement("div",{className:"narrow card pad"},l.createElement("h1",null,"没有这篇文章"),l.createElement("p",null,"链接可能写错了，可以用上方搜索找一找。")):l.createElement(Sc,null);return l.createElement(on.Provider,{value:r},l.createElement(pn.Provider,{value:Fc},l.createElement(nc,null,h)))}(0,Us.createRoot)(document.getElementById("root")).render(l.createElement(Bc,null))})();/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/};
