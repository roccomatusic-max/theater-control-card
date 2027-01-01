(()=>{var io=Object.defineProperty;var no=(n,t,e)=>t in n?io(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var O=(n,t,e)=>no(n,typeof t!="symbol"?t+"":t,e);var Se=globalThis,Te=Se.ShadowRoot&&(Se.ShadyCSS===void 0||Se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,rs=Symbol(),pi=new WeakMap,Xt=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==rs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Te&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=pi.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&pi.set(e,t))}return t}toString(){return this.cssText}},di=n=>new Xt(typeof n=="string"?n:n+"",void 0,rs),E=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,o)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[o+1],n[0]);return new Xt(e,n,rs)},ui=(n,t)=>{if(Te)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=Se.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},ls=Te?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return di(e)})(n):n;var{is:oo,defineProperty:ao,getOwnPropertyDescriptor:ro,getOwnPropertyNames:lo,getOwnPropertySymbols:co,getPrototypeOf:ho}=Object,nt=globalThis,mi=nt.trustedTypes,po=mi?mi.emptyScript:"",uo=nt.reactiveElementPolyfillSupport,Zt=(n,t)=>n,cs={toAttribute(n,t){switch(t){case Boolean:n=n?po:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},fi=(n,t)=>!oo(n,t),gi={attribute:!0,type:String,converter:cs,reflect:!1,useDefault:!1,hasChanged:fi};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),nt.litPropertyMetadata??(nt.litPropertyMetadata=new WeakMap);var X=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=gi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&ao(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=ro(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let r=i?.call(this);o?.call(this,a),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??gi}static _$Ei(){if(this.hasOwnProperty(Zt("elementProperties")))return;let t=ho(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Zt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zt("properties"))){let e=this.properties,s=[...lo(e),...co(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(ls(i))}else t!==void 0&&e.push(ls(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ui(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:cs).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:cs;this._$Em=i;let r=a.fromAttribute(e,o.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let a=this.constructor;if(i===!1&&(o=this[t]),s??(s=a.getPropertyOptions(t)),!((s.hasChanged??fi)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},a){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??e??this[t]),o!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:a}=o,r=this[i];a!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,o,r)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};X.elementStyles=[],X.shadowRootOptions={mode:"open"},X[Zt("elementProperties")]=new Map,X[Zt("finalized")]=new Map,uo?.({ReactiveElement:X}),(nt.reactiveElementVersions??(nt.reactiveElementVersions=[])).push("2.1.2");var ee=globalThis,_i=n=>n,Ae=ee.trustedTypes,bi=Ae?Ae.createPolicy("lit-html",{createHTML:n=>n}):void 0,ki="$lit$",ot=`lit$${Math.random().toFixed(9).slice(2)}$`,Si="?"+ot,mo=`<${Si}>`,wt=document,se=()=>wt.createComment(""),ie=n=>n===null||typeof n!="object"&&typeof n!="function",fs=Array.isArray,go=n=>fs(n)||typeof n?.[Symbol.iterator]=="function",hs=`[ 	
\f\r]`,te=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,vi=/-->/g,wi=/>/g,bt=RegExp(`>|${hs}(?:([^\\s"'>=/]+)(${hs}*=${hs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),yi=/'/g,xi=/"/g,Ti=/^(?:script|style|textarea|title)$/i,_s=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),h=_s(1),$=_s(2),Qa=_s(3),yt=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),$i=new WeakMap,vt=wt.createTreeWalker(wt,129);function Ai(n,t){if(!fs(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return bi!==void 0?bi.createHTML(t):t}var fo=(n,t)=>{let e=n.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",a=te;for(let r=0;r<e;r++){let l=n[r],c,d,p=-1,g=0;for(;g<l.length&&(a.lastIndex=g,d=a.exec(l),d!==null);)g=a.lastIndex,a===te?d[1]==="!--"?a=vi:d[1]!==void 0?a=wi:d[2]!==void 0?(Ti.test(d[2])&&(i=RegExp("</"+d[2],"g")),a=bt):d[3]!==void 0&&(a=bt):a===bt?d[0]===">"?(a=i??te,p=-1):d[1]===void 0?p=-2:(p=a.lastIndex-d[2].length,c=d[1],a=d[3]===void 0?bt:d[3]==='"'?xi:yi):a===xi||a===yi?a=bt:a===vi||a===wi?a=te:(a=bt,i=void 0);let m=a===bt&&n[r+1].startsWith("/>")?" ":"";o+=a===te?l+mo:p>=0?(s.push(c),l.slice(0,p)+ki+l.slice(p)+ot+m):l+ot+(p===-2?r:m)}return[Ai(n,o+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},ne=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,a=0,r=t.length-1,l=this.parts,[c,d]=fo(t,e);if(this.el=n.createElement(c,s),vt.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=vt.nextNode())!==null&&l.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(ki)){let g=d[a++],m=i.getAttribute(p).split(ot),u=/([.?@])?(.*)/.exec(g);l.push({type:1,index:o,name:u[2],strings:m,ctor:u[1]==="."?ds:u[1]==="?"?us:u[1]==="@"?ms:Mt}),i.removeAttribute(p)}else p.startsWith(ot)&&(l.push({type:6,index:o}),i.removeAttribute(p));if(Ti.test(i.tagName)){let p=i.textContent.split(ot),g=p.length-1;if(g>0){i.textContent=Ae?Ae.emptyScript:"";for(let m=0;m<g;m++)i.append(p[m],se()),vt.nextNode(),l.push({type:2,index:++o});i.append(p[g],se())}}}else if(i.nodeType===8)if(i.data===Si)l.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(ot,p+1))!==-1;)l.push({type:7,index:o}),p+=ot.length-1}o++}}static createElement(t,e){let s=wt.createElement("template");return s.innerHTML=t,s}};function Ct(n,t,e=n,s){if(t===yt)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=ie(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=Ct(n,i._$AS(n,t.values),i,s)),t}var ps=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??wt).importNode(e,!0);vt.currentNode=i;let o=vt.nextNode(),a=0,r=0,l=s[0];for(;l!==void 0;){if(a===l.index){let c;l.type===2?c=new oe(o,o.nextSibling,this,t):l.type===1?c=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(c=new gs(o,this,t)),this._$AV.push(c),l=s[++r]}a!==l?.index&&(o=vt.nextNode(),a++)}return vt.currentNode=wt,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},oe=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ct(this,t,e),ie(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==yt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):go(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&ie(this._$AH)?this._$AA.nextSibling.data=t:this.T(wt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=ne.createElement(Ai(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new ps(i,this),a=o.u(this.options);o.p(e),this.T(a),this._$AH=o}}_$AC(t){let e=$i.get(t.strings);return e===void 0&&$i.set(t.strings,e=new ne(t)),e}k(t){fs(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new n(this.O(se()),this.O(se()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=_i(t).nextSibling;_i(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Mt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=f}_$AI(t,e=this,s,i){let o=this.strings,a=!1;if(o===void 0)t=Ct(this,t,e,0),a=!ie(t)||t!==this._$AH&&t!==yt,a&&(this._$AH=t);else{let r=t,l,c;for(t=o[0],l=0;l<o.length-1;l++)c=Ct(this,r[s+l],e,l),c===yt&&(c=this._$AH[l]),a||(a=!ie(c)||c!==this._$AH[l]),c===f?t=f:t!==f&&(t+=(c??"")+o[l+1]),this._$AH[l]=c}a&&!i&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ds=class extends Mt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}},us=class extends Mt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}},ms=class extends Mt{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=Ct(this,t,e,0)??f)===yt)return;let s=this._$AH,i=t===f&&s!==f||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==f&&(s===f||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},gs=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Ct(this,t)}};var _o=ee.litHtmlPolyfillSupport;_o?.(ne,oe),(ee.litHtmlVersions??(ee.litHtmlVersions=[])).push("3.3.3");var Ci=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new oe(t.insertBefore(se(),o),o,void 0,e??{})}return i._$AI(n),i};var ae=globalThis,R=class extends X{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ci(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return yt}};R._$litElement$=!0,R.finalized=!0,ae.litElementHydrateSupport?.({LitElement:R});var bo=ae.litElementPolyfillSupport;bo?.({LitElement:R});(ae.litElementVersions??(ae.litElementVersions=[])).push("4.2.2");var Ce="data:font/woff2;base64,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";var Me="data:font/woff2;base64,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";var A=(n,t=24)=>$`<svg aria-hidden="true" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`,k={expand:n=>A($`<path d="M9 4H4v5"/><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M15 20h5v-5"/>`,n),power:n=>A($`<path d="M12 3.5v7.5"/><path d="M6.6 6.9a7.6 7.6 0 1 0 10.8 0"/>`,n),play:n=>A($`<path d="M8.5 5.6v12.8a.6.6 0 0 0 .9.5l10.3-6.4a.6.6 0 0 0 0-1L9.4 5.1a.6.6 0 0 0-.9.5z" fill="currentColor" stroke="none"/>`,n),pause:n=>A($`<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>`,n),back10:n=>A($`<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.2 3.8v3.4h3.4"/><text x="12.2" y="15.2" text-anchor="middle" font-size="7.4" font-weight="600" fill="currentColor" stroke="none" font-family="inherit">10</text>`,n),fwd10:n=>A($`<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5"/><path d="M19.8 3.8v3.4h-3.4"/><text x="11.8" y="15.2" text-anchor="middle" font-size="7.4" font-weight="600" fill="currentColor" stroke="none" font-family="inherit">10</text>`,n),minus:n=>A($`<path d="M6 12h12"/>`,n),plus:n=>A($`<path d="M6 12h12"/><path d="M12 6v12"/>`,n),volume:n=>A($`<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>`,n),mute:n=>A($`<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5z"/><path d="M15.5 9.5l5 5"/><path d="M20.5 9.5l-5 5"/>`,n),film:n=>A($`<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 5v14"/><path d="M16.5 5v14"/><path d="M3.5 9.7h4"/><path d="M3.5 14.3h4"/><path d="M16.5 9.7h4"/><path d="M16.5 14.3h4"/>`,n),game:n=>A($`<path d="M7.6 7.5h8.8a4.6 4.6 0 0 1 4.5 3.7l.6 3.3a2.5 2.5 0 0 1-4.3 2.1l-1.5-1.6H8.3l-1.5 1.6a2.5 2.5 0 0 1-4.3-2.1l.6-3.3a4.6 4.6 0 0 1 4.5-3.7z"/><path d="M8 10.3v2.8"/><path d="M6.6 11.7h2.8"/><path d="M15.2 12.6h.01"/><path d="M17.2 10.8h.01"/>`,n),cup:n=>A($`<path d="M5 9h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 13.5z"/><path d="M16 10.2h1.3a2.2 2.2 0 0 1 0 4.4H16"/><path d="M8.5 3.8v2"/><path d="M12 3.8v2"/><path d="M4.5 20.5h12"/>`,n),projector:n=>A($`<rect x="2.8" y="7.5" width="18.4" height="9" rx="2"/><circle cx="15.4" cy="12" r="2.6"/><path d="M6 11h3.4"/><path d="M6.2 16.5v1.8"/><path d="M17.8 16.5v1.8"/>`,n),receiver:n=>A($`<rect x="2.8" y="6.5" width="18.4" height="11" rx="2"/><circle cx="16" cy="12" r="2.4"/><path d="M6 10.4h5"/><path d="M6 13.6h3.2"/>`,n),bulb:n=>A($`<path d="M9.2 17.5h5.6"/><path d="M10.2 20.5h3.6"/><path d="M12 3.5a5.6 5.6 0 0 0-3.3 10.1c.6.5 1 1.2 1 1.9h4.6c0-.7.4-1.4 1-1.9A5.6 5.6 0 0 0 12 3.5z"/>`,n),up:n=>A($`<path d="M6 14.5l6-6 6 6"/>`,n),down:n=>A($`<path d="M6 9.5l6 6 6-6"/>`,n),left:n=>A($`<path d="M14.5 6l-6 6 6 6"/>`,n),right:n=>A($`<path d="M9.5 6l6 6-6 6"/>`,n),back:n=>A($`<path d="M9 7l-4.5 4.5L9 16"/><path d="M4.5 11.5h9a5 5 0 0 1 0 10H12"/>`,n),note:n=>A($`<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>`,n),photo:n=>A($`<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/>`,n),bag:n=>A($`<path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>`,n),cam:n=>A($`<rect x="3.5" y="7" width="11.5" height="10" rx="2.5"/><path d="M15 10.5l5.5-3v9l-5.5-3"/>`,n),pulse:n=>A($`<path d="M3 12.5h4l2.2-5 3.6 9 2.2-4H21"/>`,n),mic:n=>A($`<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0"/><path d="M12 17.5v3"/>`,n),screen:n=>A($`<rect x="3.5" y="5" width="17" height="11.5" rx="2"/><path d="M9 20h6"/><path d="M12 16.5V20"/>`,n),gear:n=>A($`<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>`,n),flag:n=>A($`<path d="M6 20.5V4"/><path d="M6 5h11.5l-2.2 3.6 2.2 3.6H6"/>`,n),playbox:n=>A($`<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>`,n),chat:n=>A($`<path d="M4 6.5h16v10H9.5L4 20.5z"/>`,n),search:n=>A($`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`,n),tv:n=>A($`<rect x="3" y="5" width="18" height="11.5" rx="2"/><path d="M8.5 20h7"/>`,n)};var F=E`
  :host {
    display: block;
    container-type: inline-size;
    container-name: tcc;
    --ink: #eeeae4;
    --ink-2: #c9c3b9;
    --ink-3: #aca69c;
    --rule: rgba(238, 234, 228, 0.1);
    --rule-2: rgba(238, 234, 228, 0.2);
    --key: rgba(238, 234, 228, 0.065);
    --key-2: rgba(238, 234, 228, 0.12);
    --lamp: #ffb866;
    --lamp-rgb: 255, 184, 102;
    --screen: #dde6fa;
    --screen-rgb: 221, 230, 250;
    --velvet: #b0263f;
    --velvet-line: #7c1b2e;
    --velvet-deep: #47101b;
    --display: 'TCC Display', 'Bodoni 72', Didot, 'Times New Roman', serif;
    --sans: 'TCC Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  button:disabled {
    cursor: default;
  }
  button:focus-visible,
  summary:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }

  .root {
    --house: 0;
    background: #000;
    background: color-mix(in oklab, #1d150d calc(var(--house) * 100%), #000);
    transition: background-color 0.9s ease;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 15px;
    line-height: 1.35;
    -webkit-font-smoothing: antialiased;
    -webkit-user-select: none;
    user-select: none;
    padding: 18px 18px calc(22px + env(safe-area-inset-bottom, 0px));
    display: grid;
    gap: 20px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'top' 'stage' 'scenes' 'side' 'equip';
  }

  /* ---------- top bar ---------- */
  .top {
    grid-area: top;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px 16px;
    min-height: 48px;
    flex-wrap: wrap;
  }
  .brand {
    display: flex;
    align-items: baseline;
    gap: 16px;
    min-width: 0;
  }
  h1 {
    margin: 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 30px;
    line-height: 1;
    letter-spacing: -0.005em;
  }
  .mode {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .mode i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--velvet);
    box-shadow: 0 0 0 3px rgba(176, 38, 63, 0.25);
  }
  .top-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .hint {
    font-size: 15px;
    color: var(--ink-2);
    opacity: 0;
    transition: opacity 0.2s;
    white-space: nowrap;
  }
  .hint.show {
    opacity: 1;
  }
  .clock {
    font-size: 16px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .hold {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key);
    color: var(--ink);
    touch-action: none;
  }
  .hold svg.ring {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
    pointer-events: none;
  }
  .hold .ring circle {
    fill: none;
    stroke: var(--velvet);
    stroke-width: 3;
    stroke-dasharray: 141.4;
    stroke-dashoffset: 141.4;
    transition: stroke-dashoffset 0.18s ease-out;
  }
  .hold.holding .ring circle {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset var(--hold, 0.9s) linear;
  }
  .hold.holding {
    background: var(--velvet-deep);
  }

  /* ---------- stage ---------- */
  .stage {
    grid-area: stage;
    position: relative;
    overflow: hidden;
    border-radius: 6px;
    background: #090909;
    box-shadow: inset 0 0 0 1px var(--rule);
    padding: 18px 20px 20px;
    display: flex;
    flex-direction: column;
    min-height: 470px;
    isolation: isolate;
  }
  .spill {
    position: absolute;
    inset: -14%;
    z-index: -2;
    background-size: cover;
    background-position: center;
    filter: blur(52px) saturate(1.3);
    opacity: 0;
    transition: opacity 0.8s ease;
  }
  .spill.on {
    opacity: 0.6;
  }
  .scrim {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(0, 0, 0, 0.5);
  }
  .stage-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 12px;
    min-height: 46px;
  }
  .app {
    font-size: 15px;
    color: var(--ink-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .seg {
    display: inline-grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 2px;
    padding: 3px;
    border-radius: 13px;
    background: var(--key);
  }
  .seg button {
    min-height: 40px;
    padding: 0 16px;
    border-radius: 10px;
    font-size: 14.5px;
    font-weight: 550;
    color: var(--ink-2);
    white-space: nowrap;
    transition: background-color 0.16s, color 0.16s;
  }
  .seg button[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .seg button:disabled {
    opacity: 0.45;
  }

  /* The artwork anchors the card: full height on the left, with everything else beside it. */
  .np {
    flex: 1;
    min-height: 0;
    display: flex;
    gap: 26px;
    padding: 14px 0 0;
  }
  .art {
    flex: 0 0 auto;
    align-self: stretch;
    aspect-ratio: var(--ar, 0.667);
    max-width: 48%;
    min-width: 0;
  }
  .art img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
  }
  .np-side {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .np-side .title {
    font-size: clamp(28px, 3.6cqw, 48px);
    -webkit-line-clamp: 4;
  }
  .np-side .ends {
    font-size: 17px;
    color: var(--ink);
  }
  .left {
    margin: 4px 0 0;
    font-size: 15px;
    color: var(--ink-2);
  }
  .np-ctl {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  /* Artwork wider than it is tall sits above the words instead of beside them. */
  .np.wide {
    flex-direction: column;
    gap: 16px;
  }
  .np.wide .art {
    flex: 1 1 0;
    min-height: 0;
    max-width: 100%;
    align-self: flex-start;
  }
  .np.wide .np-side {
    flex: 0 0 auto;
  }
  .np.wide .title {
    -webkit-line-clamp: 2;
    font-size: clamp(26px, 3cqw, 40px);
  }
  .np.bare .np-side {
    justify-content: flex-end;
    gap: 22px;
  }
  .np-text {
    min-width: 0;
  }
  .title {
    margin: 0 0 10px;
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(30px, 4.3cqw, 54px);
    line-height: 1.03;
    letter-spacing: -0.012em;
    text-wrap: balance;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    padding-bottom: 0.06em;
  }
  .sub {
    margin: 0;
    font-size: 16px;
  }
  .ends {
    margin: 4px 0 0;
    font-size: 15px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }

  .progress {
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-size: 15px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .progress span:last-child {
    text-align: right;
  }
  .scrub {
    grid-column: 1 / -1;
    min-width: 0;
    margin-bottom: -10px;
    --tcs-height: 44px;
    --tcs-edge: var(--screen);
  }
  .bar {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: rgba(238, 234, 228, 0.18);
    overflow: hidden;
  }
  .bar i {
    display: block;
    height: 100%;
    background: var(--screen);
    border-radius: 2px;
  }
  .transport {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 26px;
    padding-top: 0;
  }
  .np-ctl .transport {
    justify-content: space-between;
    gap: 10px;
    max-width: 320px;
  }
  .np.wide .np-ctl .transport,
  .np.bare .np-ctl .transport {
    max-width: none;
    justify-content: center;
    gap: 26px;
  }
  .round {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key-2);
    transition: transform 0.12s, background-color 0.16s;
  }
  .round.primary {
    width: 76px;
    height: 76px;
    background: var(--ink);
    color: #0a0a0a;
  }
  .round:active,
  .cta:active,
  .scene:active,
  .key:active,
  .chip:active,
  .step:active {
    transform: scale(0.96);
  }

  .idle {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    padding-bottom: 6px;
  }
  .idle .title {
    margin-bottom: 8px;
  }
  .idle p {
    margin: 0;
    color: var(--ink-2);
    font-size: 16px;
    max-width: 34ch;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }
  .ctas .cta {
    margin-top: 0;
  }
  .cta.quiet {
    background: transparent;
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2);
  }
  .showline {
    margin-top: 10px !important;
    color: var(--lamp) !important;
  }
  .apps {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
    grid-template-rows: repeat(var(--rows, 3), minmax(76px, 1fr));
    gap: 10px;
    overflow-y: auto;
    padding: 14px 0 4px;
  }
  .apps button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(var(--pic, 44px) * 0.2);
    min-width: 0;
    min-height: 76px;
    height: 100%;
    max-height: 300px;
    align-self: center;
    padding: 8px 10px;
    border-radius: 16px;
    background: rgba(238, 234, 228, 0.1);
    color: var(--ink);
    font-size: var(--type, 15px);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .apps button img {
    height: var(--pic, 44px);
    max-height: 62%;
    max-width: 78%;
    object-fit: contain;
    border-radius: calc(var(--pic, 44px) * 0.18);
  }
  .apps button svg {
    width: calc(var(--pic, 44px) * 0.7);
    height: calc(var(--pic, 44px) * 0.7);
    opacity: 0.85;
  }
  @media (max-width: 620px) {
    .apps {
      grid-template-columns: repeat(var(--cols-n, 3), minmax(0, 1fr));
      grid-template-rows: repeat(var(--rows-n, 4), minmax(76px, 1fr));
    }
    .apps button img {
      height: calc(var(--pic, 44px) * 0.8);
    }
  }
  .apps button[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .showtime {
    display: block;
    width: 100%;
    box-sizing: border-box;
    min-height: 56px;
    margin-top: 6px;
    padding: 0 16px;
    border: 0;
    border-radius: 14px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 22px;
    color-scheme: dark;
  }
  .cta {
    margin-top: 22px;
    min-height: 54px;
    padding: 0 24px;
    border-radius: 14px;
    background: var(--ink);
    color: #0a0a0a;
    font-size: 16px;
    font-weight: 600;
    transition: transform 0.12s;
  }

  .remote {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 22px;
    padding-top: 8px;
  }
  .pad {
    width: 264px;
    height: 264px;
    border-radius: 50%;
    background: var(--key);
    box-shadow: inset 0 0 0 1px var(--rule);
    display: grid;
    grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  }
  .pad button {
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink);
    transition: background-color 0.12s, transform 0.12s;
  }
  .pad button:active {
    background: var(--key-2);
  }
  .pad .select {
    background: var(--ink);
    color: #0a0a0a;
    font-size: 14.5px;
    font-weight: 600;
    margin: 2px;
  }
  .pad .select:active {
    background: var(--ink);
    transform: scale(0.95);
  }
  .remote-keys {
    display: flex;
    gap: 10px;
  }
  .key {
    min-height: 52px;
    min-width: 108px;
    padding: 0 16px;
    border-radius: 14px;
    background: var(--key-2);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14.5px;
    font-weight: 550;
    transition: transform 0.12s;
  }

  /* ---------- scenes ---------- */
  .scenes {
    grid-area: scenes;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .scene {
    position: relative;
    overflow: hidden;
    min-height: 84px;
    padding: 12px 16px 12px 14px;
    border-radius: 16px;
    background: var(--key);
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    transition: background-color 0.25s, box-shadow 0.25s, transform 0.12s;
  }
  .scene .ico {
    width: 46px;
    height: 46px;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--key-2);
    transition: background-color 0.25s;
  }
  .scene .txt {
    min-width: 0;
  }
  .scene b {
    display: block;
    font-size: 17px;
    font-weight: 620;
    font-stretch: 92%;
    letter-spacing: 0.002em;
  }
  .scene small {
    display: block;
    margin-top: 2px;
    font-size: 14px;
    line-height: 1.28;
    color: var(--ink-2);
  }
  .scene.on,
  .scene.steps {
    background: var(--key-2);
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
  .scene.steps {
    box-shadow: inset 0 0 0 1.5px rgba(238, 234, 228, 0.55);
  }
  .scene.on .ico,
  .scene.steps .ico {
    background: var(--ink);
    color: #0a0a0a;
  }
  .scene.on small,
  .scene.steps small {
    color: var(--lamp);
    font-weight: 600;
  }
  .scene.steps::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    height: 4px;
    width: var(--done, 0%);
    background: var(--lamp);
    transition: width 0.5s ease;
  }
  /* What a starting scene has done so far, device by device. */
  .run {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
    gap: 8px 16px;
    align-items: center;
    min-height: 64px;
    padding: 10px 16px;
    border-radius: 16px;
    background: var(--key);
    animation: rise 0.2s ease-out;
  }
  .run div {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .run svg {
    flex-shrink: 0;
  }
  .run b {
    display: block;
    font-size: 15px;
    font-weight: 600;
  }
  .run small {
    display: block;
    font-size: 14px;
    line-height: 1.25;
    color: var(--ink-2);
  }
  .run .now small,
  .run .bad small {
    color: var(--lamp);
  }
  .run .next b {
    color: var(--ink-2);
  }
  .run .spin {
    transform-origin: 12px 12px;
    animation: turn 1.1s linear infinite;
  }
  @keyframes turn {
    to {
      transform: rotate(360deg);
    }
  }
  .scene.running:not(.steps)::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 36%;
    background: var(--ink);
    animation: sweep 1.15s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  @keyframes sweep {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(380%);
    }
  }

  .scenes {
    position: relative;
  }
  .veil {
    position: fixed;
    inset: 0;
    z-index: 8;
  }
  .preview {
    position: absolute;
    z-index: 9;
    left: 0;
    bottom: calc(100% + 12px);
    width: min(420px, 100%);
    padding: 18px 18px 16px;
    border-radius: 18px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 30px 80px rgba(0, 0, 0, 0.8);
    animation: rise 0.18s ease-out;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .preview-title {
    margin: 0 0 10px;
    font-family: var(--display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1.1;
  }
  .preview ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .preview li {
    padding: 9px 0;
    border-top: 1px solid var(--rule);
    font-size: 15px;
  }
  .preview-none {
    margin: 0;
    color: var(--ink-2);
  }
  .preview-actions {
    display: flex;
    gap: 8px;
    margin-top: 14px;
  }
  .preview-actions .key {
    flex: 1;
    min-width: 0;
  }
  .key.go {
    background: var(--ink);
    color: #0a0a0a;
    flex: 1.6;
  }

  /* ---------- dark-room mode ---------- */
  .dark {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: #000;
    color: #b0382e;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 28px;
    padding: 40px 44px calc(36px + env(safe-area-inset-bottom, 0px));
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0s linear 0.3s;
  }
  .dark.on {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition: opacity 1.6s ease, visibility 0s;
  }
  .dark p {
    margin: 0;
  }
  .dark-title {
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(34px, 5.4cqw, 68px);
    line-height: 1.04;
    letter-spacing: -0.012em;
    text-wrap: balance;
    max-width: 16ch;
  }
  .dark-left {
    margin-top: 14px !important;
    font-size: clamp(20px, 2.4cqw, 28px);
    font-variant-numeric: tabular-nums;
  }
  .dark-foot {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-size: 18px;
    font-variant-numeric: tabular-nums;
  }

  /* ---------- side: sound + lights ---------- */
  .side {
    grid-area: side;
    display: flex;
    flex-direction: column;
    gap: 18px;
    min-height: 0;
  }
  .rule {
    height: 1px;
    background: var(--rule);
    flex-shrink: 0;
  }
  .label {
    font-size: 16px;
    font-weight: 500;
    color: var(--ink-2);
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .sound {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex-shrink: 0;
  }
  .readout {
    font-size: 15px;
    color: var(--ink);
  }
  .vol-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }
  .num {
    font-family: var(--display);
    font-weight: 500;
    font-size: 68px;
    line-height: 0.82;
    letter-spacing: -0.015em;
    font-variant-numeric: lining-nums;
    padding-bottom: 2px;
  }
  .num.quiet {
    color: var(--ink-3);
  }
  button.num {
    text-align: left;
    touch-action: none;
  }
  .badge {
    font-size: 14px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 7px;
    color: var(--ink-2);
    box-shadow: inset 0 0 0 1px var(--rule-2);
    white-space: nowrap;
    transition: background-color 0.4s, color 0.4s, box-shadow 0.4s;
  }
  .badge.lit {
    background: var(--screen);
    color: #0a0a0a;
    box-shadow: 0 0 18px rgba(var(--screen-rgb), 0.35);
  }
  .usual {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: rgba(238, 234, 228, 0.34);
  }
  .usual::before {
    content: '';
    position: absolute;
    top: 0;
    left: -5px;
    border: 5.5px solid transparent;
    border-top: 7px solid var(--ink);
    border-bottom: 0;
  }
  .toggle {
    width: 52px;
    height: 48px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--key);
    color: var(--ink-2);
    flex-shrink: 0;
    transition: background-color 0.16s, color 0.16s;
  }
  .toggle:disabled {
    opacity: 0.45;
  }
  .toggle.screen[aria-pressed='true'] {
    background: var(--screen);
    color: #0a0a0a;
  }
  .toggle.lamp[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.2);
    color: var(--lamp);
  }
  .ribbon {
    display: flex;
    gap: 8px;
    align-items: stretch;
  }
  .ribbon theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 48px;
    --tcs-fill: rgba(var(--screen-rgb), 0.17);
    --tcs-edge: var(--screen);
    --tcs-tick-height: 9px;
  }
  .step {
    width: 52px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--key);
    transition: transform 0.12s;
  }
  .step:disabled {
    opacity: 0.45;
  }
  .sources {
    display: grid;
  }
  .sources button {
    min-height: 42px;
  }

  .lights {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1 0 auto;
  }
  .chips {
    display: flex;
    gap: 6px;
  }
  .chip {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .chip[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.16);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.7);
    color: var(--lamp);
  }
  .lights-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    min-height: 0;
    flex: 1;
  }
  .plan {
    display: none;
  }
  .bars {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
  }
  .bar-row {
    display: flex;
    gap: 8px;
    align-items: stretch;
    flex: 1;
    min-height: 50px;
    max-height: 62px;
  }
  .bar-row theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: auto;
    --tcs-fill: rgba(var(--lamp-rgb), 0.2);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .bar-row .toggle {
    height: auto;
  }
  .bar-label {
    width: 100%;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 0 16px;
    font-size: 15.5px;
    font-weight: 550;
  }
  .bar-label span:last-child {
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--ink-2);
  }
  .bar-label.lit span:last-child {
    color: var(--ink);
  }
  .follow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 48px;
  }
  .follow b,
  .device b {
    display: block;
    font-size: 16px;
    font-weight: 550;
  }
  .follow small,
  .device small {
    display: block;
    font-size: 15px;
    color: var(--ink-2);
  }
  .switch {
    position: relative;
    width: 54px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 16px;
    background: rgba(238, 234, 228, 0.16);
    transition: background-color 0.2s;
  }
  .switch::before {
    content: '';
    position: absolute;
    inset: -8px;
  }
  .switch::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--ink);
    transition: transform 0.2s cubic-bezier(0.3, 0.7, 0.2, 1), background-color 0.2s;
  }
  .switch[aria-checked='true'] {
    background: var(--on, var(--lamp));
  }
  .switch[aria-checked='true']::after {
    transform: translateX(22px);
    background: #0a0a0a;
  }
  .switch:disabled {
    opacity: 0.4;
  }
  /* Asked for, not yet reported by the device: the knob has moved, the track is only an outline until the device confirms. */
  .switch.pending,
  .switch.pending[aria-checked='true'] {
    background: transparent;
    box-shadow: inset 0 0 0 2px rgba(238, 234, 228, 0.34);
  }
  .switch.pending[aria-checked='true'] {
    box-shadow: inset 0 0 0 2px var(--on, var(--lamp));
  }
  .switch.pending::after,
  .switch.pending[aria-checked='true']::after {
    background: var(--ink);
    animation: waiting 1.1s ease-in-out infinite;
  }
  @keyframes waiting {
    50% {
      opacity: 0.35;
    }
  }

  /* ---------- equipment ---------- */
  .equip {
    grid-area: equip;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 24px;
    border-top: 1px solid var(--rule);
  }
  .device {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 84px;
    --on: var(--screen);
  }
  .device .dico {
    color: var(--ink-2);
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .device.is-on .dico {
    color: var(--ink);
  }
  .device .txt {
    flex: 1;
    min-width: 0;
  }
  .device.busy small,
  .device.bad small {
    color: var(--lamp);
  }

  /* ---------- setup notice ---------- */
  .setup {
    position: relative;
    order: 3;
    flex-basis: 100%;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .setup summary {
    cursor: pointer;
    list-style: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 0 14px 0 12px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.5);
    color: var(--lamp);
    font-weight: 500;
  }
  .setup summary::-webkit-details-marker {
    display: none;
  }
  .setup summary::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--lamp);
    flex-shrink: 0;
  }
  .setup-panel {
    margin-top: 10px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 24px 60px rgba(0, 0, 0, 0.7);
    -webkit-user-select: text;
    user-select: text;
  }
  .setup-panel p {
    margin: 0 0 8px;
    color: var(--ink);
    line-height: 1.4;
  }
  .setup ul {
    margin: 0;
    padding: 0;
    list-style: none;
    line-height: 1.7;
  }
  .setup code {
    font-family: ui-monospace, Menlo, monospace;
    font-size: 12.5px;
    color: var(--ink-2);
  }

  /* ---------- tablet and up ---------- */
  @container tcc (min-width: 620px) {
    .scenes {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .scene {
      min-height: 92px;
    }
    .preview.at-1 {
      left: calc(50% - min(210px, 50%));
    }
    .preview.at-end {
      left: auto;
      right: 0;
    }
    .lights-body {
      grid-template-columns: 112px minmax(0, 1fr);
    }
    .plan {
      display: block;
      width: 100%;
      height: 100%;
      max-height: 200px;
      align-self: center;
    }
    .root {
      padding-left: 24px;
      padding-right: 24px;
    }
    .stage {
      padding: 20px 26px 22px;
    }
  }

  @container tcc (min-width: 900px) {
    .root {
      height: var(--tcc-h, 100dvh);
      min-height: 640px;
      gap: 18px 30px;
      padding: 18px 26px calc(20px + env(safe-area-inset-bottom, 0px));
      grid-template-columns: minmax(0, 1.32fr) minmax(380px, 1fr);
      grid-template-rows: auto minmax(0, 1fr) auto;
      grid-template-areas: 'top top' 'stage side' 'scenes equip';
    }
    .stage {
      min-height: 0;
    }
    .equip {
      border-top: 0;
      align-items: center;
    }
    .top {
      flex-wrap: nowrap;
    }
    .setup {
      order: 0;
      flex-basis: auto;
      margin-right: auto;
      margin-left: 6px;
    }
    .setup-panel {
      position: absolute;
      z-index: 5;
      top: 100%;
      left: 0;
      width: 400px;
    }
    .device {
      min-height: 92px;
    }
    .scene small {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }
  }

  @container tcc (min-width: 900px) and (max-width: 1099px) {
    .scene .ico {
      display: none;
    }
    .scene {
      padding-left: 16px;
    }
  }

  /* Height tiers, set by the card from the space it actually has. */
  :host([compact]) .root {
    gap: 14px 28px;
    padding-top: 12px;
    padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
    min-height: 640px;
  }
  :host([compact]) .stage {
    padding: 14px 22px 16px;
  }
  :host([compact]) .np {
    padding: 10px 0 0;
  }
  :host([compact]) .round.primary {
    width: 68px;
    height: 68px;
  }
  :host([compact]) .side {
    gap: 12px;
  }
  :host([compact]) .sound,
  :host([compact]) .lights {
    gap: 8px;
  }
  :host([compact]) .num {
    font-size: 52px;
  }
  :host([compact]) .ribbon theater-control-slider {
    --tcs-height: 44px;
  }
  :host([compact]) .toggle {
    height: 44px;
  }
  :host([compact]) .bar-row .toggle {
    height: auto;
  }
  :host([compact]) .sources button {
    min-height: 38px;
  }
  :host([compact]) .chip {
    min-height: 40px;
  }
  :host([compact]) .bar-row {
    min-height: 44px;
  }
  :host([compact]) .bars {
    gap: 6px;
  }
  :host([compact]) .follow {
    min-height: 40px;
  }
  :host([compact]) .scene,
  :host([compact]) .device {
    min-height: 78px;
  }
  :host([compact]) .scene .ico {
    width: 42px;
    height: 42px;
  }

  :host([roomy]) .side {
    justify-content: space-between;
  }
  :host([roomy]) .lights {
    flex: 0 1 auto;
    gap: 16px;
  }
  :host([roomy]) .sound {
    gap: 16px;
  }
  :host([roomy]) .num {
    font-size: 88px;
  }
  :host([roomy]) .ribbon theater-control-slider {
    --tcs-height: 58px;
  }
  :host([roomy]) .sources button {
    min-height: 48px;
  }
  :host([roomy]) .bar-row {
    min-height: 66px;
    max-height: 66px;
  }
  :host([roomy]) .bars {
    gap: 10px;
  }
  :host([roomy]) .lights-body {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 22px;
  }
  :host([roomy]) .plan {
    max-height: 240px;
  }
  :host([roomy]) .follow {
    min-height: 60px;
  }
  :host([roomy]) .scene,
  :host([roomy]) .device {
    min-height: 104px;
  }

  /* On a phone the artwork and title share the first row and the controls take the full width below. */
  @container tcc (max-width: 619px) {
    .np:not(.wide):not(.bare) {
      display: grid;
      grid-template-columns: 46% minmax(0, 1fr);
      align-content: space-between;
      gap: 18px;
    }
    .np:not(.wide):not(.bare) .np-side {
      display: contents;
    }
    .np:not(.wide):not(.bare) .art {
      max-width: none;
      align-self: start;
    }
    .np:not(.wide):not(.bare) .np-ctl {
      grid-column: 1 / -1;
    }
    .np-ctl .transport {
      max-width: none;
      justify-content: center;
      gap: 26px;
    }
    .np.wide .art {
      flex: 0 0 auto;
      width: 100%;
    }
  }

  @container tcc (max-width: 480px) {
    .clock {
      display: none;
    }
    .hint {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::after,
    *::before {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }
`;var re=class extends R{constructor(){super(),this.value=0,this.min=0,this.max=100,this.step=1,this.disabled=!1,this.relative=!1,this.label="",this.valueText="",this._live=null,this._g=null}_snap(t){let e=this.step||1,s=Math.round((t-this.min)/e)*e+this.min;return Math.min(this.max,Math.max(this.min,Number(s.toFixed(4))))}_fromX(t){let e=this.getBoundingClientRect(),s=(t.clientX-e.left)/Math.max(1,e.width);return this._snap(this.min+s*(this.max-this.min))}_emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:{value:e},bubbles:!0,composed:!0}))}_down(t){if(this.disabled||t.button!==void 0&&t.button!==0)return;let e=t.currentTarget;try{e.setPointerCapture(t.pointerId)}catch{}this._g={id:t.pointerId,x:t.clientX,start:this.value,moved:!1}}_move(t){let e=this._g;if(!e||e.id!==t.pointerId)return;let s=t.clientX-e.x;if(!e.moved&&Math.abs(s)<5)return;e.moved=!0;let i;if(this.relative){let o=Math.max(1,this.getBoundingClientRect().width);i=this._snap(e.start+s/o*(this.max-this.min))}else i=this._fromX(t);i!==this._live&&(this._live=i,this._emit("slide",i))}_up(t){let e=this._g;if(!(!e||e.id!==t.pointerId))if(this._g=null,e.moved){let s=this._live??this.value;this.value=s,this._live=null,this._emit("commit",s)}else if(!this.relative&&t.type==="pointerup"){let s=this._fromX(t);this.value=s,this._live=null,this._emit("commit",s)}else this._live=null}_key(t){if(this.disabled)return;let e=(this.max-this.min)/10,s={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:e,PageDown:-e},i;if(t.key in s)i=this._snap(this.value+s[t.key]);else if(t.key==="Home")i=this.min;else if(t.key==="End")i=this.max;else return;t.preventDefault(),this.value=i,this._emit("commit",i)}render(){let t=this._live??this.value??0,e=Math.min(100,Math.max(0,(t-this.min)/Math.max(1e-4,this.max-this.min)*100));return h`
      <div
        class="track ${this._live!==null?"dragging":""}"
        role="slider"
        tabindex=${this.disabled?-1:0}
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${t}
        aria-valuetext=${this.valueText||String(t)}
        aria-disabled=${this.disabled?"true":"false"}
        @pointerdown=${this._down}
        @pointermove=${this._move}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @keydown=${this._key}
      >
        <div class="fill" style="width:${e}%"></div>
        <div class="edge ${e<=0?"zero":""}" style="left:${e}%"></div>
        <div class="ticks"></div>
        <div class="content"><slot></slot></div>
      </div>
    `}};O(re,"properties",{value:{type:Number},min:{type:Number},max:{type:Number},step:{type:Number},disabled:{type:Boolean,reflect:!0},relative:{type:Boolean},thin:{type:Boolean,reflect:!0},label:{type:String},valueText:{type:String,attribute:"value-text"},_live:{state:!0}}),O(re,"styles",E`
    :host {
      display: block;
      height: var(--tcs-height, 52px);
      border-radius: var(--tcs-radius, 12px);
      touch-action: pan-y;
      -webkit-user-select: none;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    .track {
      position: relative;
      height: 100%;
      border-radius: inherit;
      background: var(--tcs-track, rgba(238, 234, 228, 0.06));
      overflow: hidden;
      cursor: pointer;
      outline: none;
    }
    :host([disabled]) .track {
      cursor: default;
      opacity: 0.45;
    }
    .track:focus-visible {
      box-shadow: 0 0 0 2px var(--tcs-focus, #dde6fa);
    }
    .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: var(--tcs-fill, rgba(255, 184, 102, 0.2));
      transition: width 0.22s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .edge {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      margin-left: -2px;
      background: var(--tcs-edge, #ffb866);
      transition: left 0.22s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.2s;
    }
    .edge.zero {
      opacity: 0;
    }
    .dragging .fill,
    .dragging .edge {
      transition: none;
    }
    .ticks {
      position: absolute;
      inset: auto 0 0 0;
      height: var(--tcs-tick-height, 0px);
      background-image: repeating-linear-gradient(
        90deg,
        var(--tcs-tick, rgba(238, 234, 228, 0.22)) 0 1px,
        transparent 1px var(--tcs-tick-gap, 5%)
      );
      pointer-events: none;
    }
    :host([thin]) .track {
      background: none;
      overflow: visible;
    }
    :host([thin]) .track::before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 3px;
      margin-top: -1.5px;
      border-radius: 2px;
      background: rgba(238, 234, 228, 0.18);
    }
    :host([thin]) .fill {
      top: 50%;
      bottom: auto;
      height: 3px;
      margin-top: -1.5px;
      border-radius: 2px;
      background: var(--tcs-edge, #dde6fa);
    }
    :host([thin]) .dragging .fill {
      height: 5px;
      margin-top: -2.5px;
    }
    :host([thin]) .edge {
      top: 50%;
      bottom: auto;
      width: 16px;
      height: 16px;
      margin: -8px 0 0 -8px;
      border-radius: 50%;
      transform: scale(0);
      transition: transform 0.15s;
    }
    :host([thin]) .dragging .edge,
    :host([thin]) .track:focus-visible .edge {
      transform: scale(1);
    }
    :host([thin]) .track:focus-visible {
      box-shadow: none;
    }
    .content {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      pointer-events: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .fill,
      .edge {
        transition: none;
      }
    }
  `);customElements.get("theater-control-slider")||customElements.define("theater-control-slider",re);var Mi=[600,1500,3e3,6e3,12e3,2e4,3e4],xt=class{constructor(t){this.host=t,this.want="",this.url="",this.timer=null}get(t){return t=t||"",t!==this.want&&(this.want=t,this.url="",clearTimeout(this.timer),t&&this._load(t,0)),this.url}_load(t,e){let s=new Image,i=e&&!t.startsWith("data:")?`${t}${t.includes("?")?"&":"?"}_retry=${e}`:t;s.onload=()=>{if(this.want===t){if(!s.naturalWidth)return s.onerror();this.url=i,this.host.requestUpdate()}},s.onerror=()=>{this.want===t&&(this.timer=setTimeout(()=>this._load(t,e+1),Mi[Math.min(e,Mi.length-1)]))},s.src=i}stop(){clearTimeout(this.timer),this.want=""}};var bs=n=>[1,2,3,4].map(t=>`light.theater_ceiling_${n}${t}`),at={display:{title:"Theater",dark:!0,darkDelay:60,darkWake:10,clock:"12",dim:!1,plan:"rings",haptics:!0,movie:{}},theater:{apps:[],appArt:{},showLead:3,maxVolume:80,usualVolume:45,step:.5,hold:.9,art:!0,ends:!0,badge:!0,sources:[{name:"Apple TV",source:"Apple TV"},{name:"Console",source:"Game"}]},entities:{projector:"media_player.theater_projector",receiver:"media_player.theater_receiver",player:"media_player.theater_apple_tv",remote:"remote.theater_apple_tv",music:"media_player.basement_music"},lighting:{columns:{left:bs("l"),center:bs("c"),right:bs("r")},wall:["light.theater_sconces"],entry:["light.theater_entry_sconces"],custom:[],glow:[],glowPlay:"off",glowBias:6,glowPause:35,glowEnd:!0,glowSeg:[],glowFlip:!1,matchGlow:"poster",screenSide:1,matchStrength:70,follow:{play:15,pause:45,pauseCeiling:20,fade:3},colors:[{name:"Warm white",color:{k:2700}},{name:"Candle",color:{k:2200}},{name:"Amber",color:{hs:[30,92]}},{name:"Velvet red",color:{hs:[350,85]}},{name:"Night blue",color:{hs:[228,78]}}]},scenes:[{id:"movie",name:"Movie Night",icon:"film",projector:"on",receiver:"on",source:"Apple TV",player:"leave",levels:{ceiling:0,wall:15,entry:10},color:{k:2700},fade:3},{id:"gaming",name:"Gaming",icon:"game",projector:"on",receiver:"on",source:"Game",player:"leave",levels:{ceiling:0,wall:30,entry:20},color:{k:2700},fade:3},{id:"intermission",name:"Intermission",icon:"cup",projector:"leave",receiver:"leave",source:"",player:"pause",levels:{ceiling:40,wall:60,entry:60},color:{k:2700},fade:2},{id:"off",name:"All Off",icon:"power",fixed:!0,projector:"off",receiver:"off",source:"",player:"leave",levels:{ceiling:70,wall:50,entry:50},color:{k:2700},fade:2}],basement:{rooms:[{id:"kitchen",name:"Kitchen",zone:"media_player.lync_kitchen",limit:60,tv:null,sources:{Music:"Music",Theater:"Theater"}},{id:"dining",name:"Dining and dry bar",zone:"media_player.lync_dining",limit:60,tv:{name:"Frame TV",entity:"media_player.frame_tv"},sources:{Music:"Music",TV:"Frame TV",Theater:"Theater"}},{id:"gym",name:"Gym",zone:"media_player.lync_gym",limit:70,tv:{name:"Gym TV",entity:"media_player.gym_tv"},sources:{Music:"Music",TV:"Gym TV",Theater:"Theater"}},{id:"patio",name:"Patio",zone:"media_player.lync_patio",limit:50,tv:{name:"Outdoor TV",entity:"media_player.outdoor_tv"},sources:{Music:"Music",TV:"Outdoor TV",Theater:"Theater"}}],muteSkip:[],inputs:[],musicInput:""},lock:{settings:!1},messages:{toTheater:[{text:"Turn it down",act:"note"},{text:"Dinner's ready",act:"pause"},{text:"Come upstairs",act:"note"}],replies:["OK","5 minutes","After this scene"],house:["Movie starts in 5","Bring snacks","All done down here"],houseReplies:["On my way","In a minute"],phones:[],notifyAnswers:!0,sayHouse:!1,houseSpeakers:[],theaterSpeaker:"",tts:"",dnd:!0,allow:["Dinner's ready"],doorbell:""},shortcuts:{nowPlaying:!1,live:!1,liveUrl:"",leave:!1,people:[],tags:[],button:{entity:"",once:"playpause",twice:"lights",hold:"scene:off"}},health:{alert:!1,wait:5},watch:{key:"",tmdb:"",services:["apple","disney","hulu","peacock"],prices:!0,scene:!0,sceneId:"movie",links:{},owned:[]},devices:{mainName:"Apple TV",mainSource:"",players:[],extra:[],tabs:[]}},ws=["display","theater","entities","lighting","scenes","basement","lock","messages","shortcuts","health","watch","devices"],vs=n=>JSON.parse(JSON.stringify(n));function N(n){let t=n&&n.settings||{},e=vs(at),s=!!(Z&&Z["script.theater_movie_night"]&&!Z["script.theater_control_scene"]);if(s||(Object.keys(e.entities).forEach(i=>e.entities[i]=""),e.lighting.columns={left:[],center:[],right:[]},e.lighting.wall=[],e.lighting.entry=[],e.basement.rooms=[]),ws.forEach(i=>{let o=t[i];o!=null&&(e[i]=Array.isArray(o)?vs(o):{...e[i],...vs(o)})}),!s&&Z){let i=r=>!yo.has(r)||!!Z[r],o=r=>Array.isArray(r)?r.filter(i):[];Object.keys(e.entities).forEach(r=>i(e.entities[r])||(e.entities[r]=""));let a=e.lighting.columns||{};e.lighting.columns={left:o(a.left),center:o(a.center),right:o(a.right)},e.lighting.wall=o(e.lighting.wall),e.lighting.entry=o(e.lighting.entry),e.basement.rooms=(e.basement.rooms||[]).filter(r=>i(r.zone)).map(r=>r.tv&&!i(r.tv.entity)?{...r,tv:null}:r)}if(!s&&Z&&!(t.theater&&t.theater.sources)){let i=Z[e.entities.receiver],o=i&&i.attributes&&i.attributes.source_list;o&&(e.theater.sources=e.theater.sources.filter(a=>o.includes(a.source)))}return e.saved=t,e.legacy=s,e}var yo=new Set([...Object.values(at.entities),...Object.values(at.lighting.columns).flat(),...at.lighting.wall,...at.lighting.entry,...at.basement.rooms.flatMap(n=>[n.zone,n.tv&&n.tv.entity]).filter(Boolean)]),Z=null,Ot=n=>Z=n||Z,Di=n=>{let t=[];n.projector==="on"&&t.push("Projector on"),n.projector==="off"&&t.push("Everything off"),n.player==="pause"&&t.push("Pause");let e=n.levels||{},s=((e.ceiling||0)+(e.wall||0)+(e.entry||0))/3;t.push(s===0?"lights off":s<25?"lights down low":s<65?"lights halfway":"lights up");let i=t.join(", ");return i.charAt(0).toUpperCase()+i.slice(1)},Pi=(n,t)=>{let e=[],s={on:"on",off:"off"};s[n.projector]&&e.push(`Projector ${s[n.projector]}`),s[n.receiver]&&e.push(`Receiver ${s[n.receiver]}${n.receiver==="on"&&n.source?`, set to ${t||n.source}`:""}`),n.player==="pause"&&e.push("Apple TV paused");let i=n.levels||{};return[["Ceiling lights",i.ceiling],["Wall sconces",i.wall],["Entry sconces",i.entry]].forEach(([o,a])=>a!=null&&e.push(a>0?`${o} to ${a}%`:`${o} off`)),e};function Dt(n,t){let e=n.color&&n.color.k?{kelvin:n.color.k}:n.color&&n.color.hs?{hs:n.color.hs}:{},i=[[[...t.lighting.columns.left,...t.lighting.columns.center,...t.lighting.columns.right],n.levels.ceiling],[t.lighting.wall,n.levels.wall],[t.lighting.entry,n.levels.entry]],o=n.use?V(t).find(a=>a.id===n.use):null;return o&&(t={...t,entities:{...t.entities,player:o.entity}}),o&&o.source&&(n={...n,source:o.source}),{scene_name:n.name,projector_id:t.entities.projector,projector:t.entities.projector?n.projector:"leave",receiver_id:t.entities.receiver,receiver:t.entities.receiver?n.receiver:"leave",source:t.entities.receiver&&n.source||"",player_id:t.entities.player,player:t.entities.player?n.player:"leave",fade:n.fade??2,lights:i.filter(([a,r])=>a.length&&r!=null).map(([a,r])=>({entity_id:a,brightness_pct:r,...e}))}}var V=n=>[{id:"main",name:n.devices.mainName||"Apple TV",entity:n.entities.player,remote:n.entities.remote,source:n.devices.mainSource||""},...n.devices.players],Oi={movie:35,gaming:40,intermission:45,off:0},Oe=n=>n.levels&&n.levels.glow!=null?n.levels.glow:Oi[n.id]!=null?Oi[n.id]:null;var rt="theater_control",xo=["off","standby","unavailable","unknown"];function $o(){if(!(window.__tccFonts||typeof FontFace>"u")){window.__tccFonts=!0;try{[new FontFace("TCC Display",`url(${Ce}) format('woff2')`,{weight:"400 900",style:"normal"}),new FontFace("TCC Sans",`url(${Me}) format('woff2')`,{weight:"100 900",stretch:"62% 125%",style:"normal"})].forEach(n=>{document.fonts.add(n),n.load().catch(()=>{})})}catch{}}}var Pt=`tcc:${rt}`,xs=n=>n&&n.user&&n.user.id||"",De=null,Ei=(n,t)=>{De=t;try{localStorage.setItem(Pt,JSON.stringify(t)),localStorage.setItem(`${Pt}:who`,xs(n))}catch{}};function le(n){if(De)return De;try{if(localStorage.getItem(`${Pt}:who`)!==xs(n))return null;let t=JSON.parse(localStorage.getItem(Pt));return t&&typeof t=="object"&&Object.keys(t).length?t:null}catch{return null}}async function $s(n){let t=!1;try{let e=await n.callWS({type:"frontend/get_user_data",key:rt});if(t=!0,e&&e.value)return Ei(n,e.value),{data:e.value,ok:t}}catch{}try{return{data:JSON.parse(localStorage.getItem(Pt))||{},ok:t}}catch{return{data:{},ok:t}}}var ks=4,Ss=1500;function Ni(n,t){if(t.__all){let s={...t};return delete s.__all,s}let e={...n||{}};return Object.keys(t).forEach(s=>{s!=="__replace"&&(t[s]===void 0?delete e[s]:s==="settings"&&!t.__replace?e.settings={...e.settings||{},...t.settings}:e[s]=t[s])}),e}var ko=()=>{try{return JSON.parse(localStorage.getItem(`tcc:${rt}`))||{}}catch{return{}}},ys=Promise.resolve();function ce(n,t,e){let s=async()=>{let i=null;try{let r=await n.callWS({type:"frontend/get_user_data",key:rt});i=r&&r.value||null}catch{}let o=Ni(i||e||ko(),t);try{localStorage.setItem(`tcc:${rt}`,JSON.stringify(o))}catch{}De=o;try{localStorage.setItem(`${Pt}:who`,xs(n))}catch{}window.dispatchEvent(new CustomEvent("tcc-data",{detail:o}));let a=!0;try{await n.callWS({type:"frontend/set_user_data",key:rt,value:o});let r=await n.callWS({type:"frontend/get_user_data",key:rt});a=JSON.stringify(r&&r.value||null)===JSON.stringify(o)}catch{a=!1}return{ok:a,data:o}};return ys=ys.then(s,s),ys}function he(n){if(!(window.__tccWatch||!n.connection||!n.connection.subscribeMessage)){window.__tccWatch=!0;try{Promise.resolve(n.connection.subscribeMessage(t=>t&&t.value&&(Ei(n,t.value),window.dispatchEvent(new CustomEvent("tcc-data",{detail:t.value}))),{type:"frontend/subscribe_user_data",key:rt})).catch(()=>{})}catch{}}}var z=class extends R{constructor(){super(),this._opt=new Map,this._throttles=new Map,this._expects=new Map,this._watched=[],this._sig=[],this._data={},this._loaded=!1,this._toast=null,this._onResize=()=>this._measure(),this._onData=t=>{this._data=t.detail||{},this._loaded=!0},this._onVisible=()=>document.visibilityState==="visible"&&this._reload(),$o()}set hass(t){let e=!this._hass;if(this._hass=t,Ot(t.states),e){let i=le(t);i&&(this._data=i,this._loaded=!0),this._setFor=null,this._reload(),he(t)}this._notes&&this._notes.check(t);let s=this._watched.map(i=>t.states[i]);(s.length!==this._sig.length||s.some((i,o)=>i!==this._sig[o]))&&(this._sig=s,this.requestUpdate())}get hass(){return this._hass}getCardSize(){return 12}getGridOptions(){return{columns:"full"}}async _reload(){if(!this._hass)return;let t=await $s(this._hass);JSON.stringify(t.data)!==JSON.stringify(this._data)&&(this._data=t.data),!this._loaded&&(t.ok||Object.keys(t.data).length||(this._tries=(this._tries||0)+1)>=ks?this._loaded=!0:setTimeout(()=>this._reload(),Ss))}shouldUpdate(){return this._loaded}async _saveData(t){this._data=Ni(this._data,t);let e=await ce(this._hass,t,this._data);return this._data=e.data,e.ok||this._say("Not saved in Home Assistant. It is kept on this device only, so check the connection and save again."),e.ok}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._onResize),window.addEventListener("tcc-data",this._onData),document.addEventListener("visibilitychange",this._onVisible),this._timer=setInterval(()=>this._tick=Date.now(),5e3),this._poll=setInterval(()=>document.visibilityState==="visible"&&!this._dirty&&this._reload(),6e4),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this._measure()),this._ro.observe(this)),requestAnimationFrame(()=>this._measure())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._onResize),window.removeEventListener("tcc-data",this._onData),document.removeEventListener("visibilitychange",this._onVisible),clearInterval(this._timer),clearInterval(this._poll),this._ro&&this._ro.disconnect()}firstUpdated(){this._measure()}_measure(){let t=Math.max(0,this.getBoundingClientRect().top),e=Math.round(window.innerHeight-t);if(e<=0)return;this.style.setProperty("--tcc-h",`${e}px`);let s=this.offsetWidth>=900;this.toggleAttribute("compact",s&&e<760),this.toggleAttribute("roomy",s&&e>=900)}_st(t){return t&&this._hass?this._hass.states[t]:void 0}_up(t){return!!t&&t.state!=="unavailable"&&t.state!=="unknown"}_isOn(t){return!!t&&!xo.includes(t.state)}_call(t,e,s){if(this._hass)return this._hass.callService(t,e,s)}get _stg(){return this._setFor!==this._data&&(this._setFor=this._data,this._setCache=N(this._data),this._settingsChanged&&this._settingsChanged(this._setCache)),this._setCache}_dim(){let t=this._st("sun.sun");return this._stg.display.dim&&t&&t.state==="below_horizon"?"filter:brightness(.72);":""}_haptic(t="light"){this._stg.display.haptics!==!1&&window.dispatchEvent(new CustomEvent("haptic",{detail:t}))}_optSet(t,e){this._opt.set(t,{v:e,t:Date.now()}),this.requestUpdate()}_optGet(t,e){let s=this._opt.get(t);return s&&Date.now()-s.t<2500?s.v:e}_throttle(t,e,s=200){let i=this._throttles.get(t)||{last:0,timer:null},o=Date.now();clearTimeout(i.timer),o-i.last>=s?(i.last=o,e()):i.timer=setTimeout(()=>{i.last=Date.now(),e()},s-(o-i.last)),this._throttles.set(t,i)}_flush(t){let e=this._throttles.get(t);e&&clearTimeout(e.timer)}_say(t,e){clearTimeout(this._toastTimer),this._toast={text:t,retry:e},this._toastTimer=setTimeout(()=>this._toast=null,e?9e3:3200)}_expect(t,e,s,i){clearTimeout(this._expects.get(t)),this._expects.set(t,setTimeout(()=>{let o=this._st(t);(!o||!e(o))&&this._say(`${s} did not respond`,i)},5e3))}_renderToast(){let t=this._toast;return h`<div class="toast ${t?"show":""}" role="status">
      ${t?h`<span>${t.text}</span>${t.retry?h`<button
                  @click=${()=>{this._toast=null,t.retry()}}
                >
                  Try again
                </button>`:f}`:f}
    </div>`}_clock(){let t=this._stg.display.clock;return t==="off"?"":new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:t!=="24"})}};O(z,"properties",{_config:{state:!0},_tick:{state:!0},_toast:{state:!0},_data:{state:!0},_loaded:{state:!0}});var zi="input_text.theater_message",ji="input_text.theater_reply",Li="input_select.theater_messages",Ii=n=>Object.keys(n.services&&n.services.notify||{}).filter(t=>t.startsWith("mobile_app_")).sort(),Ts=n=>n.replace("mobile_app_","").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase()),Pe=()=>{try{return localStorage.getItem("tcc:notes")!=="off"}catch{return!0}},Ri=n=>{try{localStorage.setItem("tcc:notes",n?"on":"off")}catch{}},So=n=>new Date(n*1e3).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),J=class{constructor(t){this.host=t,this.note=null,window.addEventListener("tcc-note-done",e=>this.note&&this.note.i===e.detail&&this._show(null))}get st(){return N(this.host._data)}_show(t){this.note=t,this.host.requestUpdate()}check(t){if(!Pe())return;let i=this.st.messages.doorbell,o=i?t.states[i]:void 0;if(o!==this._db){let a=this._db;this._db=o;let r=d=>d&&d.state!=="unavailable"&&d.state!=="unknown",l=o&&o.last_changed&&Date.now()-new Date(o.last_changed).getTime()<1e4,c=a?a.state!=="unavailable"&&o&&o.state!==a.state:l;if(r(o)&&c&&(i.startsWith("event.")||o.state==="on")&&!this.note){let d=Math.round(Date.now()/1e3);this._show({local:!0,i:`door${d}`,t:"Someone's at the door",f:"the doorbell",n:d})}}}done(){let t=this.note;t&&(window.dispatchEvent(new CustomEvent("tcc-note-done",{detail:t.i})),this._show(null))}render(){let t=this.note;if(!t)return f;let e=this.st,s=this.host._hass;return h`<div class="note-veil"></div>
      <div class="note" role="alertdialog" aria-label="Doorbell">
        <div class="note-from"><span>From ${t.f}</span><span>${So(t.n)}</span></div>
        <h3>${t.t}</h3>
        <div class="note-rep">
          ${e.entities.player?h`<button @click=${()=>{s.callService("media_player","media_pause",{entity_id:e.entities.player}),this.done()}}>Pause the movie</button>`:f}
          <button class="go" @click=${()=>this.done()}>OK</button>
        </div>
      </div>`}},lt=E`
  .note-veil {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.62);
  }
  .note {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 41;
    transform: translate(-50%, -50%);
    width: min(600px, calc(100% - 32px));
    padding: 30px 32px 28px;
    border-radius: 24px;
    background: #171512;
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 40px 120px rgba(0, 0, 0, 0.9);
  }
  .note-from {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--ink-2);
    font-size: 14.5px;
  }
  .note h3 {
    margin: 10px 0 8px;
    font-family: var(--display);
    font-weight: 500;
    font-size: clamp(34px, 7vw, 54px);
    line-height: 1.02;
    overflow-wrap: anywhere;
  }
  .note p {
    margin: 0;
    color: var(--ink-2);
    font-size: 15px;
  }
  .note-rep {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
  }
  .note-rep button {
    flex: 1 1 120px;
    min-height: 60px;
    padding: 0 14px;
    border: 0;
    border-radius: 15px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 16.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .note-rep button.go {
    background: var(--ink);
    color: #0a0a0a;
  }
  .note-rep button:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: no-preference) {
    .note {
      animation: note-in 0.22s ease-out;
    }
  }
  @keyframes note-in {
    from {
      opacity: 0;
      transform: translate(-50%, -46%);
    }
  }
`;var Ui={light:"light",switch:"switch",input_boolean:"switch",media_player:"media",remote:"switch",cover:"cover",fan:"fan",climate:"climate",sensor:"sensor",binary_sensor:"binary",lock:"lock",camera:"camera",script:"run",scene:"run",button:"run",input_button:"run",vacuum:"vacuum",humidifier:"switch",siren:"switch",valve:"cover",water_heater:"climate",number:"sensor",input_number:"sensor"},Wi=Object.keys(Ui),Ee={light:"Light",switch:"Switch or plug",media:"Media player",tv:"TV",cover:"Shade or screen",fan:"Fan",climate:"Climate",sensor:"Sensor",binary:"Door or motion sensor",lock:"Lock",camera:"Camera",run:"Button",vacuum:"Vacuum",other:"Device"},Vi={light:"On and off, brightness.",switch:"On and off.",media:"Power, volume, mute, source and what is playing.",tv:"Power, input, volume, mute and what is on.",cover:"Open, Close, Stop and a position slider.",fan:"On and off, and three speeds.",climate:"Target temperature and mode.",sensor:"Its reading, with an optional warning level.",binary:"Its status, and it can pause the movie.",lock:"Lock, and hold to unlock.",camera:"A picture that refreshes every few seconds.",run:"A button that runs it.",vacuum:"Start and Dock.",other:"Its status, and on and off if it has them."};function Ne(n,t){let e=(t||"").split(".")[0],s=n&&n.states[t];return e==="media_player"&&s&&s.attributes.device_class==="tv"?"tv":Ui[e]||"other"}var As=[["theater","Theater tab"],["lighting","Lighting tab"],["basement","Basement tab"]],Fi=(n,t)=>t==="none"?"Scenes only":(As.find(([e])=>e===t)||[])[1]||((n.devices.tabs.find(e=>`tab:${e.id}`===t)||{}).name?`${n.devices.tabs.find(e=>`tab:${e.id}`===t).name} tab`:"Scenes only"),q=(n,t)=>n.devices.extra.filter(e=>e.place===t);function ze(n,t){let e=[["leave","Leave alone"]],i=(t&&t.config&&t.config.unit_system&&t.config.unit_system.temperature==="\xB0C"?[18,19,20,21,22,23,24]:[64,66,68,70,72,74,76]).map(o=>[`temp:${o}`,`Set to ${o}\xB0`]);switch(n){case"light":return[...e,["off","Turn off"],["pct:10","10%"],["pct:30","30%"],["pct:60","60%"],["on","Turn on"]];case"fan":return[...e,["off","Turn off"],["pct:33","Low"],["pct:66","Medium"],["pct:100","High"]];case"cover":return[...e,["open","Open"],["close","Close"],["pos:50","Halfway"]];case"climate":return[...e,...i,["off","Turn off"]];case"lock":return[...e,["lock","Lock"]];case"run":return[...e,["run","Run it"]];case"vacuum":return[...e,["dock","Send to dock"]];case"sensor":case"binary":case"camera":return[];default:return[...e,["on","Turn on"],["off","Turn off"]]}}var Hi=(n,t,e)=>(ze(n,e).find(([s])=>s===t)||["","Leave alone"])[1];function pe(n,t){let e=n.ids,[s,i]=String(t||"leave").split(":"),o=Number(i),a=(e[0]||"").split(".")[0],r=(l,c,d={})=>({domain:l,service:c,data:{entity_id:e,...d}});switch(s){case"on":return r("homeassistant","turn_on");case"off":return r("homeassistant","turn_off");case"toggle":return r("homeassistant","toggle");case"pct":return n.kind==="fan"?r("fan","set_percentage",{percentage:o}):r("light","turn_on",{brightness_pct:o});case"open":return r(a==="valve"?"valve":"cover",a==="valve"?"open_valve":"open_cover");case"close":return r(a==="valve"?"valve":"cover",a==="valve"?"close_valve":"close_cover");case"stop":return r("cover","stop_cover");case"pos":return r("cover","set_cover_position",{position:o});case"temp":return r("climate","set_temperature",{temperature:o});case"lock":return r("lock","lock");case"unlock":return r("lock","unlock");case"dock":return r("vacuum","return_to_base");case"start":return r("vacuum","start");case"run":return a==="script"?r("script","turn_on"):a==="scene"?r("scene","turn_on"):r(a,"press");default:return null}}var Et=(n,t)=>[...t.devices.extra.map(e=>pe(e,(n.devices||{})[e.id])).filter(Boolean),...To(n,t)];function To(n,t){let e=(t.lighting.glow||[]).filter(Boolean),s=Oe(n);if(!e.length||s==null)return[];if(s<=0)return[{domain:"light",service:"turn_off",data:{entity_id:e}}];let i=[{domain:"light",service:"turn_on",data:{entity_id:e,brightness_pct:s}}];return n.glowFx&&i.push({domain:"light",service:"turn_on",data:{entity_id:e,effect:n.glowFx}}),i}function Nt(n,t,e){if(!t)return!1;let s=t.attributes&&t.attributes.supported_features;return(n||"").startsWith("media_player.")&&typeof s=="number"?!!(s&(e?128:256)):!0}function Ao(n,t){let e=t.split(".")[0],s=e==="script"?["script","turn_on"]:e==="scene"?["scene","turn_on"]:e==="button"||e==="input_button"?[e,"press"]:["homeassistant","turn_on"];return n.callService(s[0],s[1],{entity_id:t})}var je=["script","switch","button","input_button","scene","remote"];function de(n,t,e,s){let i=n.states[t];return Nt(t,i,e)?(n.callService(t.split(".")[0]==="media_player"?"media_player":"homeassistant",e?"turn_on":"turn_off",{entity_id:t}).catch(()=>{}),!0):e&&s&&n.states[s]?(Ao(n,s).catch(()=>{}),!0):!1}var Co=n=>!!n&&n.state!=="unavailable"&&n.state!=="unknown",Mo=["on","playing","paused","idle","open","opening","heat","cool","heat_cool","auto","dry","fan_only","cleaning","home","unlocked"],Oo=n=>!!n&&Mo.includes(n.state),Cs=(n,t=0)=>Number.isFinite(Number(n))?Number(Number(n).toFixed(t)):null,Do={door:["Open","Closed"],window:["Open","Closed"],garage_door:["Open","Closed"],opening:["Open","Closed"],motion:["Motion","Clear"],occupancy:["Occupied","Empty"],presence:["Home","Away"],moisture:["Wet","Dry"],smoke:["Smoke","Clear"],lock:["Unlocked","Locked"],plug:["Plugged in","Unplugged"],power:["On","Off"]};function H(n,t,e){let s=pe(t,e);s&&(n._haptic&&n._haptic("light"),n._hass.callService(s.domain,s.service,s.data).catch(()=>n._say&&n._say(`${t.name} did not respond`)))}function qi(n,t,e){let s,i=!1;return{down:()=>{i=!1,s=setTimeout(()=>{i=!0,t()},700)},up:()=>{clearTimeout(s),!i&&n._say&&n._say(e)},cancel:()=>clearTimeout(s)}}var Le=(n,t,e,s)=>{if(t.guard&&e){let i=qi(n,()=>H(n,t,"off"),`Hold to turn ${t.name} off`);return h`<button class="xt-sw" role="switch" aria-checked="true" aria-label=${`${s}. Hold to turn off`} @pointerdown=${i.down} @pointerup=${i.up} @pointerleave=${i.cancel} @pointercancel=${i.cancel}></button>`}return h`<button class="xt-sw" role="switch" aria-checked=${e} aria-label=${s} @click=${()=>H(n,t,e?"off":"on")}></button>`},L=(n,t,e)=>h`<button class="xt-b ${e?"on":""}" @click=${t}>${n}</button>`,Bi=(n,t,e,s=100)=>h`<theater-control-slider class="xt-sl" label=${n} .min=${0} .max=${s} .step=${1} .value=${t} @commit=${i=>e(i.detail.value)}></theater-control-slider>`;function Po(n,t){let e=n._hass,s=t.ids||[],i=e.states[s[0]],o=i&&i.attributes||{},a=(g,m,u={})=>{n._haptic&&n._haptic("light"),e.callService(g,m,{entity_id:s,...u}).catch(()=>n._say&&n._say(`${t.name} did not respond`))},r=g=>h`<div class="xt-h"><b>${t.name}</b>${g}</div>`,l=g=>h`<small class="xt-n">${g}</small>`;if(!i)return h`<div class="xt-t">${r(f)}${l("Home Assistant no longer has this device. Edit it in Settings, Devices.")}</div>`;if(!Co(i))return h`<div class="xt-t">${r(f)}${l("Not answering")}</div>`;let c=s.some(g=>Oo(e.states[g])),d=!1,p;switch(t.kind){case"light":{let g=c?Math.round((o.brightness||255)/255*100):0;p=h`${r(Le(n,t,c,t.name))}${o.supported_color_modes&&!o.supported_color_modes.every(m=>m==="onoff")?Bi(`${t.name} brightness`,g,m=>m?a("light","turn_on",{brightness_pct:m}):a("light","turn_off")):f}${l(c?`${g}%`:"Off")}`;break}case"tv":case"media":{d=!0;let g=o.source_list||[],m=o.media_title||o.app_name||o.source||"",u=h`<button class="xt-sw" role="switch" aria-checked=${c} aria-label=${t.name} @click=${()=>{!de(e,s[0],!c,t.onWith)&&n._say&&n._say(c?`${t.name} does not accept a power-off command from Home Assistant.`:`${t.name} cannot be switched on from Home Assistant yet. Edit it in Settings, Devices, and set Turn on with.`)}}></button>`;p=h`${r(u)}${l(c?m||(i.state==="playing"?"Playing":"On"):"Off")}
        <div class="xt-r">
          ${L("Vol -",()=>a("media_player","volume_down"))} ${L("Vol +",()=>a("media_player","volume_up"))}
          ${L(o.is_volume_muted?"Unmute":"Mute",()=>a("media_player","volume_mute",{is_volume_muted:!o.is_volume_muted}),o.is_volume_muted)}
          ${i.state==="playing"||i.state==="paused"?L(i.state==="playing"?"Pause":"Play",()=>a("media_player","media_play_pause")):f}
        </div>
        ${g.length?h`<div class="xt-r xt-src">${g.slice(0,8).map(b=>L(b,()=>a("media_player","select_source",{source:b}),o.source===b))}</div>`:f}`;break}case"cover":{d=!0;let g=o.current_position;p=h`${r(h`<small>${g!=null?`${g}% open`:i.state==="open"?"Open":i.state==="closed"?"Closed":i.state}</small>`)}
        ${g!=null?Bi(`${t.name} position`,g,m=>H(n,t,`pos:${m}`)):f}
        <div class="xt-r">${L("Open",()=>H(n,t,"open"))} ${L("Stop",()=>H(n,t,"stop"))} ${L("Close",()=>H(n,t,"close"))}</div>`;break}case"fan":{let g=o.percentage||0,m=[["Low",33],["Med",66],["High",100]];p=h`${r(Le(n,t,c,t.name))}${o.percentage!=null||o.percentage_step?h`<div class="xt-r">${m.map(([u,b],_)=>L(u,()=>H(n,t,`pct:${b}`),c&&g>(_?m[_-1][1]:0)&&g<=b))}</div>`:l(c?"On":"Off")}`;break}case"climate":{let g=o.temperature,m=o.target_temp_step||1,u=o.hvac_modes||[],b=u[(u.indexOf(i.state)+1)%(u.length||1)];p=h`${r(u.length>1?h`<button class="xt-m" @click=${()=>a("climate","set_hvac_mode",{hvac_mode:b})}>${i.state.replace(/_/g," ")}</button>`:h`<small>${i.state}</small>`)}
        <div class="xt-big">${g!=null?h`${Cs(g,1)}°`:"--"}<small>${o.current_temperature!=null?`now ${Cs(o.current_temperature,1)}\xB0`:""}</small></div>
        ${g!=null?h`<div class="xt-r">${L("-",()=>a("climate","set_temperature",{temperature:g-m}))} ${L("+",()=>a("climate","set_temperature",{temperature:g+m}))}</div>`:f}`;break}case"sensor":{let g=Cs(i.state,1),m=t.warn!=null&&t.warn!==""&&g!=null&&g>=Number(t.warn);p=h`${r(t.warn!=null&&t.warn!==""?h`<small>Warns at ${t.warn}</small>`:f)}
        <div class="xt-big ${m?"hot":""}">${g??i.state}<small>${o.unit_of_measurement||""}${m?" high":""}</small></div>`;break}case"binary":{let g=Do[o.device_class]||["On","Off"];p=h`${r(t.pause?h`<small>Pauses the movie</small>`:f)}<div class="xt-big sm">${i.state==="on"?g[0]:g[1]}</div>`;break}case"lock":{let g=i.state==="locked",m=qi(n,()=>H(n,t,"unlock"),`Hold to unlock ${t.name}`);p=h`${r(h`<small>${g?"Hold to unlock":""}</small>`)}<div class="xt-big sm">${g?"Locked":i.state==="unlocked"?"Unlocked":i.state}</div>
        <div class="xt-r">${g?h`<button class="xt-b" @pointerdown=${m.down} @pointerup=${m.up} @pointerleave=${m.cancel} @pointercancel=${m.cancel}>Unlock</button>`:L("Lock",()=>H(n,t,"lock"),!0)}</div>`;break}case"camera":{d=!0;let g=o.entity_picture?`${e.hassUrl?e.hassUrl(o.entity_picture):o.entity_picture}${o.entity_picture.includes("?")?"&":"?"}t=${Math.floor(Date.now()/5e3)}`:"";p=h`${r(h`<small>Refreshes every 5 seconds</small>`)}${g?h`<img class="xt-cam" alt=${`${t.name} camera`} src=${g} />`:h`<div class="xt-cam">No picture</div>`}`;break}case"run":p=h`${r(f)}<div class="xt-r" style="margin-top:auto">${L("Run",()=>{H(n,t,"run"),n._say&&n._say(`${t.name} started`)},!0)}</div>`;break;case"vacuum":p=h`${r(h`<small>${i.state}</small>`)}<div class="xt-r" style="margin-top:auto">${L("Start",()=>H(n,t,"start"))} ${L("Dock",()=>H(n,t,"dock"))}</div>`;break;case"switch":p=h`${r(Le(n,t,c,t.name))}${l(t.guard&&c?"On. Hold the switch to turn off.":c?"On":"Off")}`;break;default:p=h`${r(i.state==="on"||i.state==="off"?Le(n,t,c,t.name):f)}${l(i.state)}`}return h`<div class="xt-t ${d?"wide":""}">${p}</div>`}var Ms=(n,t)=>h`<div class="xt-g">${t.map(e=>Po(n,e))}</div>`;function zt(n,t){let e=q(N(n._data),t);return e.length?h`<button class="xt-pill" aria-haspopup="dialog" @click=${()=>{n._xtOpen=!0,n.requestUpdate()}}>Devices<span>${e.length}</span></button>`:f}function jt(n,t){if(!n._xtOpen)return f;let e=q(N(n._data),t),s=()=>{n._xtOpen=!1,n.requestUpdate()};return h`<div class="xt-veil" @click=${s}></div>
    <div class="xt-sheet" role="dialog" aria-label="Added devices">
      <div class="xt-h" style="margin-bottom:14px"><b class="xt-title">Devices</b><button class="xt-b" style="flex:0 0 auto;padding:0 18px" @click=${s}>Done</button></div>
      ${Ms(n,e)}
    </div>`}var ct=E`
  .xt-g {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 12px;
  }
  .xt-t {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 124px;
    padding: 16px;
    border-radius: 18px;
    background: var(--key);
    color: var(--ink);
    min-width: 0;
  }
  .xt-t.wide {
    grid-column: span 2;
  }
  .xt-h {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .xt-h b {
    font-size: 15.5px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .xt-h small,
  .xt-n {
    font-size: 12.5px;
    color: var(--ink-2);
    text-transform: none;
  }
  .xt-title {
    font-family: var(--display);
    font-weight: 500 !important;
    font-size: 28px !important;
  }
  .xt-big {
    font-family: var(--display);
    font-weight: 500;
    font-size: 40px;
    line-height: 1;
  }
  .xt-big.sm {
    font-size: 30px;
  }
  .xt-big.hot {
    color: var(--lamp);
  }
  .xt-big small {
    font-family: var(--sans);
    font-size: 14px;
    color: var(--ink-2);
    margin-left: 6px;
  }
  .xt-r {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .xt-b,
  .xt-m {
    flex: 1 1 64px;
    min-height: 40px;
    padding: 0 10px;
    border: 0;
    border-radius: 10px;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    touch-action: manipulation;
  }
  .xt-m {
    flex: 0 0 auto;
    min-height: 30px;
    text-transform: capitalize;
  }
  .xt-b.on {
    background: var(--ink);
    color: #0a0a0a;
  }
  .xt-src .xt-b {
    flex: 0 1 auto;
    padding: 0 14px;
  }
  .xt-sw {
    position: relative;
    flex-shrink: 0;
    width: 54px;
    height: 32px;
    border: 0;
    border-radius: 999px;
    background: var(--key-2);
    cursor: pointer;
    touch-action: manipulation;
  }
  .xt-sw::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--ink);
    transition: transform 0.16s ease;
  }
  .xt-sw[aria-checked='true'] {
    background: var(--lamp);
  }
  .xt-sw[aria-checked='true']::after {
    transform: translateX(22px);
    background: #0a0a0a;
  }
  .xt-sl {
    display: block;
    height: 36px;
    --tcs-radius: 10px;
  }
  .xt-cam {
    display: grid;
    place-items: center;
    width: 100%;
    min-height: 150px;
    max-height: 260px;
    object-fit: cover;
    border-radius: 12px;
    background: #15171a;
    color: var(--ink-2);
    font-size: 13px;
  }
  .xt-b:focus-visible,
  .xt-sw:focus-visible,
  .xt-m:focus-visible,
  .xt-pill:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .xt-pill {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
    padding: 0 16px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink);
    font: inherit;
    font-size: 14.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }
  .xt-pill span {
    display: grid;
    place-items: center;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--key-2);
    font-size: 12.5px;
  }
  .xt-veil {
    position: fixed;
    inset: 0;
    z-index: 30;
    background: rgba(0, 0, 0, 0.6);
  }
  .xt-sheet {
    position: fixed;
    left: 50%;
    top: 50%;
    z-index: 31;
    transform: translate(-50%, -50%);
    width: min(820px, calc(100% - 28px));
    max-height: min(82vh, 720px);
    overflow-y: auto;
    padding: 22px;
    border-radius: 22px;
    background: #171512;
    color: var(--ink);
    font-family: var(--sans);
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 40px 120px rgba(0, 0, 0, 0.9);
  }
  @media (max-width: 560px) {
    .xt-t.wide {
      grid-column: auto;
    }
  }
`;var Os=n=>new Date(n*1e3).toDateString(),Eo=["playing","paused"];function No(n,t,e=Date.now()/1e3){let s={};return(n||[]).forEach((i,o)=>{let a=i.a||i.attributes||{},r=i.s!==void 0?i.s:i.state,l=i.lu!==void 0?i.lu:new Date(i.last_updated).getTime()/1e3,c=n[o+1],d=c?c.lu!==void 0?c.lu:new Date(c.last_updated).getTime()/1e3:e,p=a.media_title;if(!p||!Eo.includes(r))return;let g=`${p}|${Os(l)}`,m=s[g]||(s[g]={t:String(p).slice(0,80),app:a.app_name||"",n:Math.round(l),d:0,len:Math.round(a.media_duration||0),p:t});r==="playing"&&(m.d+=Math.max(0,Math.min(d-l,4*3600))),a.media_duration&&a.media_duration>m.len&&(m.len=Math.round(a.media_duration))}),Object.values(s).map(i=>({...i,d:Math.round(i.d)})).filter(i=>i.d>=300)}async function Ie(n){let t=n._hass;if(!t)return!1;let e=N(n._data),s=V(e).filter(c=>c.entity&&t.states[c.entity]);if(!s.length)return!1;let i=new Date(Date.now()-10*864e5).toISOString(),o=[];try{let c=await t.callWS({type:"history/history_during_period",start_time:i,entity_ids:s.map(d=>d.entity),minimal_response:!1,no_attributes:!1,significant_changes_only:!1});s.forEach(d=>o=o.concat(No(c&&c[d.entity],d.name)))}catch{return!1}let a=n._data&&n._data.watchLog||[],r=new Map(a.map(c=>[`${c.t}|${Os(c.n)}`,c]));o.forEach(c=>{let d=`${c.t}|${Os(c.n)}`,p=r.get(d);(!p||c.d>p.d)&&r.set(d,p?{...p,...c,n:Math.min(p.n,c.n)}:c)});let l=[...r.values()].sort((c,d)=>d.n-c.n).slice(0,400);return JSON.stringify(l)===JSON.stringify(a)||(n._data={...n._data||{},watchLog:l},await ce(t,{watchLog:l},n._data)),!0}var Lt=n=>n>=3600?`${Math.floor(n/3600)} hr ${Math.round(n%3600/60)} min`:`${Math.round(n/60)} min`;var Es=3,pt="theater_control_scene",Wt="theater_control_follow",et="input_text.theater_scene",We=`Managed by Theater Control (parts v${Es}). Changes made here are replaced on the next update.`,I=n=>({condition:"template",value_template:n}),Ds=(n={})=>({action:"light.turn_on",target:{entity_id:"{{ repeat.item.entity_id }}"},data:{brightness_pct:"{{ repeat.item.brightness_pct | int }}",transition:"{{ fade | int(2) }}",...n}});function Yi(){return{alias:"Theater Control: run a scene",description:We,icon:"mdi:theater",mode:"restart",sequence:[{if:[I("{{ projector == 'on' }}")],then:[{action:"media_player.turn_on",target:{entity_id:"{{ projector_id }}"}}]},{if:[I("{{ receiver == 'on' }}")],then:[{action:"media_player.turn_on",target:{entity_id:"{{ receiver_id }}"}},{delay:{seconds:5}}]},{if:[I("{{ receiver != 'off' and (source | default('')) != '' }}")],then:[{action:"media_player.select_source",target:{entity_id:"{{ receiver_id }}"},data:{source:"{{ source }}"}}]},{if:[I("{{ player == 'pause' }}")],then:[{action:"media_player.media_pause",target:{entity_id:"{{ player_id }}"}}]},{repeat:{for_each:"{{ lights | default([]) }}",sequence:[{choose:[{conditions:[I("{{ repeat.item.brightness_pct | int(0) == 0 }}")],sequence:[{action:"light.turn_off",target:{entity_id:"{{ repeat.item.entity_id }}"},data:{transition:"{{ fade | int(2) }}"}}]},{conditions:[I("{{ repeat.item.kelvin is defined }}")],sequence:[Ds({color_temp_kelvin:"{{ repeat.item.kelvin | int }}"})]},{conditions:[I("{{ repeat.item.hs is defined }}")],sequence:[Ds({hs_color:"{{ repeat.item.hs }}"})]}],default:[Ds()]}]}},{if:[I("{{ receiver == 'off' }}")],then:[{action:"media_player.turn_off",target:{entity_id:"{{ receiver_id }}"}}]},{if:[I("{{ projector == 'off' }}")],then:[{action:"media_player.turn_off",target:{entity_id:"{{ projector_id }}"}}]},{action:"input_text.set_value",target:{entity_id:et},data:{value:"{{ scene_name }}"}}]}}var It=(n,t,e)=>n.length?t>0?[{action:"light.turn_on",target:{entity_id:n},data:{brightness_pct:t,transition:e}}]:[{action:"light.turn_off",target:{entity_id:n},data:{transition:e}}]:[];function Ve(n){let t=n.lighting,e=t.follow,s=[...t.columns.left,...t.columns.center,...t.columns.right],i=[...t.wall,...t.entry],o=(t.glow||[]).filter(Boolean),a=(l,c,d={})=>o.length?[{action:"light.turn_on",target:{entity_id:o},data:{brightness_pct:l,transition:c,...d}}]:[],r=o.length?t.glowPlay==="bias"?a(t.glowBias,e.fade,{color_temp_kelvin:6500}):[{action:"light.turn_off",target:{entity_id:o},data:{transition:e.fade}}]:[];return{id:Wt,alias:"Theater Control: lights follow the movie",description:We,mode:"restart",triggers:Ut(n).length?[{trigger:"state",entity_id:Ut(n),to:"playing",id:"play"},{trigger:"state",entity_id:Ut(n),to:"paused",for:{seconds:1},id:"pause"},...o.length&&t.glowEnd?[{trigger:"state",entity_id:Ut(n),from:"playing",to:["idle","standby","off"],for:{seconds:3},id:"end"}]:[]]:[{trigger:"event",event_type:"theater_control_no_player_chosen"}],conditions:n.entities.receiver?[{condition:"state",entity_id:n.entities.receiver,state:"on"}]:[],actions:[{choose:[{conditions:[{condition:"trigger",id:"play"}],sequence:[...It(s,0,e.fade),...It(i,e.play,e.fade),...r]},{conditions:[{condition:"trigger",id:"pause"}],sequence:[...It(s,e.pauseCeiling,e.fade),...It(i,e.pause,e.fade),...a(t.glowPause,e.fade)]},{conditions:[{condition:"trigger",id:"end"}],sequence:a(t.glowPause,30)}]}]}}var Ns="theater_control_extras",Q="input_datetime.theater_showtime",Ki="theater_do_",Re="theater_key_",Ji=n=>({entity_id:n}),zo=n=>[...n.lighting.wall,...n.lighting.entry],jo=n=>[...n.lighting.columns.left,...n.lighting.columns.center,...n.lighting.columns.right],Lo=n=>[...It(jo(n),n.lighting.follow.pauseCeiling,2),...It(zo(n),n.lighting.follow.pause,2)],Qi=(n,t)=>n.entities.receiver?[{repeat:{count:4,sequence:[{action:`media_player.volume_${t}`,target:Ji(n.entities.receiver)}]}}]:[],Rt=(n,t)=>{let e=n.scenes.find(s=>s.id===t);return e?[{action:`script.${pt}`,data:Dt(e,n)},...Et(e,n).map(Gi)]:[]},Gi=n=>{let{entity_id:t,...e}=n.data;return{action:`${n.domain}.${n.service}`,target:{entity_id:t},...Object.keys(e).length?{data:e}:{}}},Ut=n=>V(n).map(t=>t.entity).filter(Boolean),Io=n=>n.devices.extra.filter(t=>["switch","light","fan","media","tv","other"].includes(t.kind)),Xi=n=>[["playpause","Play or pause"],["lights","Lights up"],["volup","Volume up"],["voldown","Volume down"],...n.scenes.map(t=>[`scene:${t.id}`,t.name]),...Io(n).map(t=>[`toggle:${t.id}`,`Switch ${t.name}`]),["none","Nothing"]],ht=(n,t)=>t==="playpause"?n.entities.player?[{action:"media_player.media_play_pause",target:Ji(n.entities.player)}]:[]:t==="lights"?Lo(n):t==="volup"?Qi(n,"up"):t==="voldown"?Qi(n,"down"):t&&t.startsWith("scene:")?Rt(n,t.slice(6)):t&&t.startsWith("toggle:")?n.devices.extra.filter(e=>e.id===t.slice(7)).map(e=>Gi(pe(e,"toggle"))):[];function Zi(n){let t={},e=(s,i,o,a)=>t[s]={alias:i,description:We,icon:o,mode:"single",sequence:a};return n.scenes.forEach(s=>e(`${Ki}${s.id}`,`Theater: ${s.name}`,"mdi:theater",Rt(n,s.id))),e(`${Re}pause`,"Theater: Play or pause","mdi:play-pause",ht(n,"playpause")),e(`${Re}volume_up`,"Theater: Volume up","mdi:volume-plus",ht(n,"volup")),e(`${Re}volume_down`,"Theater: Volume down","mdi:volume-minus",ht(n,"voldown")),e(`${Re}lights_up`,"Theater: Lights up","mdi:lightbulb-on",ht(n,"lights")),t}var Ps=[["TCC_PAUSE","Pause","playpause"],["TCC_VOLDN","Vol -","voldown"],["TCC_VOLUP","Vol +","volup"],["TCC_LIGHTS","Lights up","lights"]],tt=(n,t,e,s="Theater")=>n.map(i=>({action:`notify.${i}`,data:{title:s,message:t,...e?{data:e}:{}}})),U=(n,t)=>({conditions:[{condition:"trigger",id:n}],sequence:t}),zs=(n,t)=>{let e=n.states[t]&&n.states[t].attributes.source,s=e?`mobile_app_${e.split(".")[1]}`:"";return s&&n.services&&n.services.notify&&n.services.notify[s]?s:""};function tn(n,t){let e=n.messages,s=n.shortcuts,i=n.entities,o=e.phones,a=[...Ps.map(([d])=>({trigger:"event",event_type:"mobile_app_notification_action",event_data:{action:d},id:d})),{trigger:"event",event_type:"mobile_app_notification_action",event_data:{action:"TCC_OFF"},id:"TCC_OFF"}],r=[...Ps.map(([d,,p])=>U(d,ht(n,p))),U("TCC_OFF",Rt(n,"off"))];if(s.tags.forEach((d,p)=>{a.push({trigger:"tag",tag_id:d.tag,id:`tag${p}`});let g=n.scenes.find(m=>m.id===d.first);r.push(U(`tag${p}`,[{if:[I(`{{ is_state('${et}', ${JSON.stringify(g?g.name:"")}) }}`)],then:Rt(n,d.second),else:Rt(n,d.first)}]))}),s.nowPlaying&&o.length&&i.player&&(a.push({trigger:"state",entity_id:i.player,to:"playing",for:{seconds:20},id:"play"},{trigger:"state",entity_id:i.player,from:"playing",for:{minutes:2},id:"stop"}),r.push(U("play",[...i.receiver?[{condition:"state",entity_id:i.receiver,state:"on"}]:[],...tt(o,`{{ state_attr('${i.player}', 'media_title') or 'Playing' }}`,{tag:"tcc-now",actions:Ps.map(([d,p])=>({action:d,title:p}))})]),U("stop",tt(o,"clear_notification",{tag:"tcc-now"})))),s.live&&o.length&&i.player){let d=i.player,p=`state_attr('${d}', 'media_title') or 'Playing'`,g=`(state_attr('${d}', 'media_duration') or 0)`,m=`(state_attr('${d}', 'media_position') or 0)`,u={tag:"tcc-live",live_update:!0,notification_icon:"mdi:theater",notification_icon_color:"#B0263F",progress_bar_color:"#FFB866",...s.liveUrl?{url:s.liveUrl}:{}},b={progress:`{{ ${m} | int }}`,progress_max:`{{ ${g} | int }}`},_=[{condition:"state",entity_id:d,state:"playing"},{choose:[{conditions:[I(`{{ ${g} | int > 0 }}`)],sequence:tt(o,`{{ ${p} }}`,{...u,...b,critical_text:"Playing",chronometer:!0,when:`{{ (as_timestamp(state_attr('${d}', 'media_position_updated_at'), as_timestamp(now())) + ${g} - ${m}) | int }}`})}],default:tt(o,`{{ ${p} }}`,{...u,critical_text:"Playing"})}];a.push({trigger:"state",entity_id:d,to:"playing",for:{seconds:3},id:"live_on"},{trigger:"state",entity_id:d,attribute:"media_title",id:"live_on"},{trigger:"state",entity_id:d,to:"paused",for:{seconds:2},id:"live_pause"},{trigger:"state",entity_id:d,to:["idle","standby","off","unavailable"],for:{seconds:20},id:"live_off"}),r.push(U("live_on",_),U("live_pause",tt(o,`Paused: {{ ${p} }}`,{...u,...b,critical_text:"Paused",silent:!0})),U("live_off",tt(o,"clear_notification",{tag:"tcc-live"})))}if(s.leave&&i.projector&&s.people.forEach((d,p)=>{let g=zs(t,d);g&&(a.push({trigger:"state",entity_id:d,from:"home",id:`leave${p}`}),r.push(U(`leave${p}`,[{condition:"state",entity_id:i.projector,state:"on"},...tt([g],"You left home and the projector is still running.",{tag:"tcc-left",actions:[{action:"TCC_OFF",title:"Turn it all off"},{action:"TCC_KEEP",title:"Leave it"}]},"The theater is still on")])))}),n.health.alert&&o.length){let d=[i.projector,i.receiver,i.player,i.music,...n.basement.rooms.map(p=>p.zone)].filter(p=>p&&t.states[p]);d.length&&(a.push({trigger:"state",entity_id:d,to:"unavailable",for:{minutes:n.health.wait},id:"down"}),r.push(U("down",tt(o,`No answer for ${n.health.wait} minutes. Open Settings, System, Health to see more.`,{tag:"tcc-down"},"{{ trigger.to_state.name }} stopped answering"))))}a.push({trigger:"time",at:Q,id:"show"}),r.push(U("show",[{choose:n.scenes.map((d,p)=>({conditions:[I(`{{ (state_attr('${Q}', 'timestamp') | int(0)) % 60 == ${p} }}`)],sequence:Rt(n,d.id)}))}]));let l=n.devices.extra.filter(d=>d.kind==="binary"&&d.pause).flatMap(d=>d.ids);l.length&&Ut(n).length&&(a.push({trigger:"state",entity_id:l,to:"on",id:"door"}),r.push(U("door",[{action:"media_player.media_pause",target:{entity_id:Ut(n)}}]))),n.devices.extra.filter(d=>d.kind==="sensor"&&d.warn!==void 0&&d.warn!==""&&o.length).forEach((d,p)=>{a.push({trigger:"numeric_state",entity_id:d.ids,above:Number(d.warn),id:`warn${p}`}),r.push(U(`warn${p}`,tt(o,`Now {{ trigger.to_state.state }}{{ trigger.to_state.attributes.unit_of_measurement | default('') }}. The warning level is ${d.warn}.`,{tag:`tcc-warn${p}`},`${d.name} is high`)))});let c=s.button;if(c.entity){let d="(trigger.to_state.attributes.event_type | default('') | lower)";a.push({trigger:"state",entity_id:c.entity,id:"btn"}),r.push(U("btn",[{condition:"and",conditions:[I("{{ trigger.to_state is not none and trigger.to_state.state not in ['unavailable', 'unknown'] and trigger.from_state is not none and trigger.from_state.state != 'unavailable' }}")]},{choose:[{conditions:[I(`{{ 'double' in ${d} or 'twice' in ${d} }}`)],sequence:ht(n,c.twice)},{conditions:[I(`{{ 'long' in ${d} or 'hold' in ${d} }}`)],sequence:ht(n,c.hold)}],default:ht(n,c.once)}]))}return{id:Ns,alias:"Theater Control: shortcuts and alerts",description:We,mode:"queued",max:10,triggers:a,conditions:[],actions:[{choose:r}]}}var Ue=(n,t)=>JSON.stringify(n)===JSON.stringify(t);var en=(n,t)=>Object.keys(n.states).filter(e=>e.startsWith(`script.${Ki}`)&&!t[e.slice(7)]).map(e=>e.slice(7)),Ro=[zi,ji,Li],B=n=>!n.user||n.user.is_admin!==!1,dt=n=>Object.keys(n.states).find(t=>t.startsWith("automation.")&&n.states[t].attributes.id===Wt),Vt=n=>!!n.states[`script.${pt}`],sn=n=>!!n.states["script.theater_movie_night"];async function nn(n,t){let e={script:Yi(),auto:Ve(t)},s=async u=>{try{return await n.callApi("GET",u)}catch{return null}},i=Zi(t),o=Object.keys(i),[a,r,l,...c]=await Promise.all([s(`config/script/config/${pt}`),s(`config/automation/config/${Wt}`),s(`config/automation/config/${Ns}`),...o.map(u=>s(`config/script/config/${u}`))]),d=c.filter(u=>!u).length,p=[{key:"script",name:"Scene runner",state:!a||!Vt(n)?"missing":Ue(a,e.script)?"ok":"old"},{key:"auto",name:"Follow the movie rule",state:r?Ue(r,e.auto)?"ok":"old":"missing"},{key:"text",name:"Running-scene memory",state:n.states[et]?"ok":"missing"},{key:"keys",name:"Shortcut scripts",state:d===o.length?"missing":d||en(n,i).length||c.some((u,b)=>u&&!Ue(u,i[o[b]]))?"old":"ok"},{key:"extras",name:"Shortcuts and alerts rule",state:l?Ue(l,tn(t,n))?"ok":"old":"missing"},{key:"show",name:"Showtime helper",state:n.states[Q]?"ok":"missing"}],g=p.slice(0,3),m=p.every(u=>u.state==="ok")?"ok":p.every(u=>u.state==="missing")?"none":g.some(u=>u.state==="missing")?"repair":"update";return{pieces:p,overall:m}}async function on(n,t){let e=[],s=[],i=async(a,r)=>{try{await r(),e.push(a)}catch(l){s.push(`${a}: ${l&&(l.body?.message||l.message)||"refused"}`)}};await i("Scene runner",()=>n.callApi("POST",`config/script/config/${pt}`,Yi())),await i("Follow the movie rule",()=>n.callApi("POST",`config/automation/config/${Wt}`,Ve(t))),n.states[et]||await i("Running-scene memory",()=>n.callWS({type:"input_text/create",name:"Theater scene",min:0,max:40,icon:"mdi:theater"}));let o=Zi(t);for(let a of Object.keys(o))await i(o[a].alias,()=>n.callApi("POST",`config/script/config/${a}`,o[a]));for(let a of en(n,o))await i(`Remove ${a}`,()=>n.callApi("DELETE",`config/script/config/${a}`));n.states[Q]||await i("Showtime helper",()=>n.callWS({type:"input_datetime/create",name:"Theater showtime",has_date:!0,has_time:!0,icon:"mdi:movie-open-play"})),await i("Shortcuts and alerts rule",()=>n.callApi("POST",`config/automation/config/${Ns}`,tn(t,n)));for(let a of Ro.filter(r=>n.states[r])){let[r,l]=a.split(".");try{let d=(await n.callWS({type:`${r}/list`})||[]).find(p=>p.id===l);d&&(await n.callWS({type:`${r}/delete`,[`${r}_id`]:d.id}),e.push(`Removed ${a}`))}catch{}}return{done:e,failed:s}}var Uo={on:!1,start:"auto",wait:5,paused:"stay",endBack:!0,bg:"color",size:"large",title:!1,progress:!0,clock:!1,fade:15,power:"hold",powerScene:"off"},Fe=n=>({...Uo,...n&&n.movie||{}}),an="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0d2a"/><stop offset=".42" stop-color="#2b1e5c"/><stop offset=".66" stop-color="#8f3761"/><stop offset=".8" stop-color="#ef8a4c"/><stop offset=".9" stop-color="#ffd18c"/></linearGradient></defs><rect width="400" height="470" fill="url(#s)"/><circle cx="252" cy="372" r="62" fill="#fff0c9"/><path d="M0 402C80 360 150 350 230 394 290 422 340 382 400 362V600H0Z" fill="#6a2a52"/><path d="M0 442C90 400 170 454 260 430 320 416 360 442 400 428V600H0Z" fill="#3a1a44"/><path d="M0 494C110 452 210 502 400 470V600H0Z" fill="#130a1e"/></svg>'),Wo=n=>$`<svg aria-hidden="true" width=${n} height=${n} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/></svg>`;function He(n){let t=n.M,e=Math.max(0,Math.min(1,n.frac||0)),s=t.power==="hold",i=n.handlers||{};return h`
    <div
      class="mm ${n.on?"on":""} ${n.preview?"preview":""} ${n.faded?"faded":""}"
      data-bg=${t.bg}
      data-size=${t.size}
      aria-hidden=${n.on?"false":"true"}
      ?inert=${!n.on}
      role=${n.preview?f:"dialog"}
      aria-label=${n.preview?f:"Movie mode"}
      @pointerdown=${i.touch}
      @keydown=${i.touch}
    >
      ${t.bg!=="black"&&n.art?h`<div class="mm-bg" style=${`background-image:url("${n.art}")`}></div><div class="mm-veil"></div>`:f}
      ${t.clock&&n.clock?h`<span class="mm-clock">${n.clock}</span>`:f}
      <button class="mm-x" aria-label="Back to the full dashboard" @click=${i.exit}>${Wo(24)}</button>
      <div class="mm-body">
        <div class="mm-art">
          ${n.art?h`<img src=${n.art} alt=${n.title?`Cover art for ${n.title}`:"Cover art"} />`:h`<div class="mm-noart"><span>${n.title||"Nothing playing"}</span></div>`}
        </div>
        <div class="mm-ctl">
          ${t.title&&n.title?h`<div>
                <p class="mm-title">${n.title}</p>
                ${n.left?h`<p class="mm-left">${n.left}</p>`:f}
              </div>`:f}
          <div class="mm-btns">
            <div class="mm-play">
              ${t.progress&&n.hasLength?$`<svg class="mm-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="tr" cx="50" cy="50" r="48.5"/><circle class="pr" cx="50" cy="50" r="48.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset=${(100-e*100).toFixed(2)}/></svg>`:f}
              <button aria-label=${n.playing?"Pause":"Play"} @click=${i.toggle}>${n.playing?k.pause(36):k.play(36)}</button>
            </div>
            <button
              class="mm-pow ${n.holding?"holding":""}"
              aria-label=${s?`${n.powerName}. Press and hold.`:n.powerName}
              @click=${s?null:i.power}
              @pointerdown=${s?i.holdStart:null}
              @pointerup=${s?i.holdEnd:null}
              @pointerleave=${s?i.holdEnd:null}
              @pointercancel=${s?i.holdEnd:null}
              @keydown=${s?i.holdKey:null}
              @keyup=${s?i.holdEnd:null}
              @contextmenu=${o=>o.preventDefault()}
            >
              ${s?$`<svg class="mm-hold" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48.5" pathLength="100"/></svg>`:f}
              ${k.power(28)}
            </button>
          </div>
        </div>
      </div>
      <span class="mm-hint ${n.hint?"show":""}" role="status">${n.hint||""}</span>
    </div>
  `}var Be=E`
  .mm {
    position: fixed;
    inset: 0;
    z-index: 20;
    overflow: hidden;
    background: #000;
    color: var(--ink);
    font-family: var(--sans);
    container-type: size;
    container-name: mm;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0s linear 0.3s;
    --ah: 77cqh;
    --play: max(84px, 12.2cqh);
    --pow: max(60px, 9.2cqh);
    --t1: max(24px, 3.9cqh);
    --t2: max(16px, 2.1cqh);
    --ck: max(18px, 2.7cqh);
    --x: max(46px, 5.8cqh);
    --blur-c: max(70px, 15cqh);
    --blur-a: max(26px, 5cqh);
  }
  .mm.on {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition: opacity 0.9s ease, visibility 0s;
  }
  .mm.preview {
    position: relative;
    inset: auto;
    z-index: 0;
    width: 100%;
    aspect-ratio: 1180 / 820;
    border-radius: 12px;
    opacity: 1;
    visibility: visible;
    transition: none;
    --play: 12.2cqh;
    --pow: 9.2cqh;
    --t1: 3.9cqh;
    --t2: 2.4cqh;
    --ck: 2.7cqh;
    --x: 5.8cqh;
    --blur-c: 15cqh;
    --blur-a: 5cqh;
  }
  .mm[data-size='medium'] {
    --ah: 66cqh;
  }
  .mm[data-size='small'] {
    --ah: 55cqh;
  }
  .mm-bg {
    position: absolute;
    inset: -14%;
    background-size: cover;
    background-position: center;
  }
  .mm[data-bg='color'] .mm-bg {
    filter: blur(var(--blur-c)) saturate(1.5);
    opacity: 0.42;
  }
  .mm[data-bg='art'] .mm-bg {
    filter: blur(var(--blur-a)) saturate(1.15);
    opacity: 0.6;
  }
  .mm-veil {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.62) 100%);
  }
  .mm-body {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8.8cqw;
    padding: 6cqh 6cqw;
  }
  .mm-art {
    flex: none;
    display: flex;
  }
  .mm-art img {
    display: block;
    max-height: var(--ah);
    max-width: 50cqw;
    border-radius: 2.2cqh;
    box-shadow: 0 6cqh 13cqh rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.1);
  }
  .mm-noart {
    height: var(--ah);
    aspect-ratio: 2 / 3;
    max-width: 50cqw;
    border-radius: 2.2cqh;
    border: 1px solid var(--rule-2);
    display: flex;
    align-items: flex-end;
    padding: 4cqh 3cqw;
    font-family: var(--display);
    font-size: var(--t1);
    line-height: 1.08;
  }
  .mm-ctl {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5.4cqh;
    transition: opacity 0.8s ease;
  }
  .mm p {
    margin: 0;
  }
  .mm-title {
    font-family: var(--display);
    font-weight: 500;
    font-size: var(--t1);
    line-height: 1.08;
    max-width: 30cqw;
    text-wrap: balance;
  }
  .mm-left {
    margin-top: 1.2cqh !important;
    font-size: var(--t2);
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .mm-btns {
    display: flex;
    align-items: center;
    gap: 3.6cqh;
  }
  .mm-play {
    position: relative;
    flex: none;
    width: calc(var(--play) * 1.3);
    height: calc(var(--play) * 1.3);
    display: grid;
    place-items: center;
  }
  .mm-ring,
  .mm-hold {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    pointer-events: none;
  }
  .mm-ring circle,
  .mm-hold circle {
    fill: none;
    stroke-width: 2.2;
  }
  .mm-ring .tr {
    stroke: rgba(238, 234, 228, 0.16);
  }
  .mm-ring .pr {
    stroke: var(--ink);
    stroke-linecap: round;
    transition: stroke-dashoffset 1s linear;
  }
  .mm-play button {
    width: var(--play);
    height: var(--play);
    border-radius: 50%;
    background: var(--ink);
    color: #0a0a0a;
    display: grid;
    place-items: center;
    box-shadow: 0 2cqh 5cqh rgba(0, 0, 0, 0.5);
    position: relative;
    z-index: 1;
  }
  .mm-play button svg {
    width: 36%;
    height: 36%;
  }
  .mm-pow {
    position: relative;
    flex: none;
    width: var(--pow);
    height: var(--pow);
    border-radius: 50%;
    border: 1px solid rgba(238, 234, 228, 0.22);
    background: rgba(238, 234, 228, 0.08);
    display: grid;
    place-items: center;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .mm-pow > svg:not(.mm-hold) {
    width: 38%;
    height: 38%;
  }
  .mm-hold circle {
    stroke: var(--velvet);
    stroke-width: 3;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
  }
  .mm-pow.holding .mm-hold circle {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset var(--hold, 0.9s) linear;
  }
  .mm-x {
    position: absolute;
    z-index: 1;
    top: max(14px, 2.6cqh);
    right: max(14px, 2.2cqw);
    width: var(--x);
    height: var(--x);
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--ink-2);
    transition: opacity 0.8s ease;
  }
  .mm.preview .mm-x {
    top: 2.6cqh;
    right: 2.2cqw;
  }
  .mm-x svg {
    width: 46%;
    height: 46%;
  }
  .mm-clock {
    position: absolute;
    top: 4cqh;
    left: 3.4cqw;
    font-size: var(--ck);
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .mm.faded .mm-ctl,
  .mm.faded .mm-x {
    opacity: 0.2;
    pointer-events: none;
  }
  .mm-hint {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 4cqh;
    text-align: center;
    font-size: var(--t2);
    color: var(--ink-2);
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  .mm-hint.show {
    opacity: 1;
  }
  @container mm (max-aspect-ratio: 1/1) {
    .mm-body {
      flex-direction: column;
      gap: 5cqh;
    }
    .mm-art img {
      max-width: 78cqw;
      max-height: calc(var(--ah) * 0.72);
    }
    .mm-noart {
      height: calc(var(--ah) * 0.72);
      max-width: 78cqw;
    }
    .mm-ctl {
      align-items: center;
    }
    .mm-title {
      max-width: 82cqw;
      text-align: center;
    }
    .mm-left {
      text-align: center;
    }
  }
  .mm-prev {
    padding: 12px 0 14px;
  }
  .mm-off {
    opacity: 0.45;
  }
  @media (prefers-reduced-motion: reduce) {
    .mm,
    .mm.on,
    .mm-ctl,
    .mm-x,
    .mm-ring .pr {
      transition: none;
    }
  }
`;var Vo=3e4,Fo=(n,t)=>{if(!n)return!1;if(!(t>0))return n.state!=="on";if(n.state!=="on")return!1;let e=n.attributes.brightness;return e==null||Math.abs(e/255*100-t)<=4};function js(n,t){let e=t.vars,s=u=>n._st(u),i=u=>n._isOn(s(u)),o=[],a=(u,b)=>{let _=e[`${u}_id`],w=e[u],y=u==="receiver"&&w!=="off"?e.source:"";if(!_||w==="leave"&&!y)return null;let v=i(_),x=y&&(n._config.sources.find(S=>S.source===y)||{}).name||y;return{name:b,ok:()=>w==="off"?n._up(s(_))?!i(_):!1:i(_)&&(!y||s(_).attributes.source===y),doing:()=>w==="off"?"Turning off":i(_)&&y?"Switching input":"Turning on",done:w==="off"?"Off":y?`On, ${x}`:v?"On":"On, warming up"}},r=(e.lights||[]).length?{name:"Lights",ok:u=>e.lights.every(b=>{let _=b.entity_id.map(s).filter(w=>n._up(w));return _.length&&(u.end||_.every(w=>Fo(w,b.brightness_pct)))}),doing:()=>"Setting levels",done:"Set"}:null,l=e.player==="pause"&&e.player_id?{name:"Player",ok:()=>!!s(e.player_id)&&s(e.player_id).state!=="playing",doing:()=>"Pausing",done:"Paused"}:null,c=a("projector","Projector"),d=a("receiver","Receiver"),p=[e.projector!=="off"&&c,e.receiver!=="off"&&d,l,r],g=[e.receiver==="off"&&d,e.projector==="off"&&c];[...p,...g].forEach(u=>u&&o.push(u));let m=s(t.script);n._run={id:t.gen.id,name:t.gen.name,off:!!t.gen.fixed,script:t.script,t0:Date.now(),since:m&&m.last_updated,steps:o,line:"Starting",pct:4,rows:[]},n.requestUpdate()}function rn(n){let t=n._run;if(!t||!n._hass)return;let e=Date.now(),s=n._st(t.script);s&&s.state==="on"?t.saw=!0:!t.end&&(t.saw||e-t.t0>8e3)&&(t.end=e);let i=!1,o=0;t.rows=t.steps.map(l=>(!l.fin&&e-t.t0>900&&l.ok(t)&&(l.fin="ok"),!l.fin&&t.end&&e-t.end>Vo&&(l.fin="bad"),l.fin?(o++,{name:l.name,kind:l.fin,text:l.fin==="ok"?l.done:"Did not respond"}):i?{name:l.name,kind:"next",text:"Next"}:(i=!0,{name:l.name,kind:"now",text:l.doing()})));let a=t.steps.length,r=t.rows.some(l=>l.kind==="bad");t.line=o>=a?r?"Partly done":"Ready":`Step ${o+1} of ${a}`,t.pct=Math.round((o+(o<a?.5:0))/Math.max(1,a)*100),o>=a&&t.end&&(t.fin=t.fin||e,e-t.fin>(r?1e4:3e3)&&(n._run=null))}var Ho={ok:$`<circle cx="12" cy="12" r="11" fill="#eeeae4"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#0a0a0a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,now:$`<circle cx="12" cy="12" r="10" stroke="rgba(255,184,102,.35)" stroke-width="2"/><path class="spin" d="M12 2a10 10 0 0 1 10 10" stroke="#ffb866" stroke-width="2.4" stroke-linecap="round"/>`,next:$`<circle cx="12" cy="12" r="10" stroke="rgba(238,234,228,.4)" stroke-width="2"/>`,bad:$`<circle cx="12" cy="12" r="10" stroke="#ffb866" stroke-width="2"/><path d="M12 7v6M12 16.5v.1" stroke="#ffb866" stroke-width="2.4" stroke-linecap="round"/>`},ln=n=>n.rows.length?h`<div class="run" role="status" aria-label=${`${n.name}, ${n.line}`}>
        ${n.rows.map(t=>h`<div class=${t.kind}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">${Ho[t.kind]}</svg><span><b>${t.name}</b><small>${t.text}</small></span></div>`)}
      </div>`:f;var Bo={projector:9e4,receiver:3e4},cn=[1500,4e3,8e3,15e3,3e4,6e4],qo=4e3,Qo=8e3,Yo=700,Ft=n=>n._power||(n._power={}),qe=n=>n._powerNote||(n._powerNote={}),Ls=n=>n?"on":"off";function hn(n,t,e,s){delete Ft(n)[t],qe(n)[t]={text:`Did not turn ${Ls(s.want)}`,until:Date.now()+Qo},n._haptic("failure"),n._say(`${e} did not turn ${Ls(s.want)}`,6e3),n.requestUpdate()}function pn(n,t,e){let s=n._config.entities[t],i=n._st(s);if(!i||!n._hass)return;let o=Date.now(),a=Ft(n)[t];if(a&&o-a.t0<Yo)return;let r=a?!a.want:!n._isOn(i),l=()=>n._hass.callService("media_player",r?"turn_on":"turn_off",{entity_id:s});if(delete qe(n)[t],i.state==="unavailable"){Promise.resolve().then(l).catch(()=>{}),n._haptic("failure"),n._say(`${e} is offline`,6e3);return}n._haptic("medium");let c={want:r,t0:o,asked:0,again:!!a};Ft(n)[t]=c,Promise.resolve().then(l).catch(()=>Ft(n)[t]===c&&hn(n,t,e,c)),n.requestUpdate()}function dn(n){let t=Ft(n),e=Date.now();Object.keys(t).forEach(i=>{let o=t[i],a=n._config.entities[i],r=n._st(a),l=e-o.t0;if(!r||n._isOn(r)===o.want&&!(o.again&&l<qo))return delete t[i];if(l>(Bo[i]||3e4))return hn(n,i,i==="projector"?"Projector":"Receiver",o);o.asked<cn.length&&l>cn[o.asked]&&(o.asked++,Promise.resolve().then(()=>n._hass.callService("homeassistant","update_entity",{entity_id:a})).catch(()=>{}))});let s=qe(n);Object.keys(s).forEach(i=>s[i].until<e&&delete s[i])}function Is(n){n._power={},n._powerNote={},n.requestUpdate()}function un(n,t){let e=n._st(n._config.entities[t]),s=n._isOn(e),i=e?Ft(n)[t]:null,o=e&&!i?qe(n)[t]:null,a=e?i?`Turning ${Ls(i.want)}`:o?o.text:n._up(e)?s?"On":"Off":"Offline":"Not chosen";return{s:e,on:s,shown:i?i.want:s,busy:!!i,bad:!!o,text:a}}var mn="1.26.0";var Ht=mn;var Jo=[[/music|radio|spotify|pandora|tidal|sonos/i,"note"],[/photo/i,"photo"],[/search/i,"search"],[/arcade|game|steam|xbox|playstation/i,"game"],[/store|shop/i,"bag"],[/facetime|zoom|call|meet/i,"cam"],[/fitness|health|workout/i,"pulse"],[/podcast/i,"mic"],[/computer|desktop|airplay/i,"screen"],[/setting/i,"gear"],[/f1|espn|sport|nba|nfl|mlb|nhl|racing/i,"flag"],[/movie|film/i,"film"]],Go=n=>k[(Jo.find(([t])=>t.test(n))||[0,"playbox"])[1]](30),Qe={title:"Theater",entities:{projector:"media_player.theater_projector",receiver:"media_player.theater_receiver",player:"media_player.theater_apple_tv",remote:"remote.theater_apple_tv",mode:"input_select.theater_mode",follow:"input_boolean.theater_follow_movie"},lights:[{entity:"light.theater_ceiling",name:"Ceiling",role:"ceiling"},{entity:"light.theater_sconces",name:"Wall sconces",role:"sconces"},{entity:"light.theater_entry_sconces",name:"Entry sconces",role:"entry"}],light_presets:[{name:"Bright",levels:{ceiling:100,sconces:100,entry:100}},{name:"Dim",levels:{ceiling:30,sconces:40,entry:40}},{name:"Movie",levels:{ceiling:0,sconces:15,entry:10}},{name:"Off",levels:{ceiling:0,sconces:0,entry:0}}],scenes:[{name:"Movie Night",script:"script.theater_movie_night",mode:"Movie Night",icon:"film",detail:"Projector on, lights down low",changes:["Projector on","Receiver on, set to Apple TV","Ceiling lights off","Wall sconces to 15%","Entry sconces to 10%"]},{name:"Gaming",script:"script.theater_gaming",mode:"Gaming",icon:"game",detail:"Console on the big screen",changes:["Projector on","Receiver on, set to the console","Ceiling lights off","Wall sconces to 30%","Entry sconces to 20%"]},{name:"Intermission",script:"script.theater_intermission",mode:"Intermission",icon:"cup",detail:"Pause and raise the lights",changes:["Apple TV paused","Ceiling lights to 40%","Wall and entry sconces to 60%","Projector and receiver stay on"]}],all_off:"script.theater_all_off",off_mode:"Off",sources:[{name:"Apple TV",source:"Apple TV"},{name:"Console",source:"Game"}],max_volume:80,usual_volume:45,dark_room:!0,dark_room_delay:60,room:{ceiling_rows:3,sconces_left:3,sconces_right:2}},Rs=["playing","paused","buffering"],Xo=["off","standby","unavailable","unknown"],gn=!1;function Zo(){if(!(gn||typeof FontFace>"u")){gn=!0;try{[new FontFace("TCC Display",`url(${Ce}) format('woff2')`,{weight:"400 900",style:"normal"}),new FontFace("TCC Sans",`url(${Me}) format('woff2')`,{weight:"100 900",stretch:"62% 125%",style:"normal"})].forEach(t=>{document.fonts.add(t),t.load().catch(()=>{})})}catch{}}}var Us=n=>{n=Math.max(0,Math.floor(n));let t=Math.floor(n/3600),e=Math.floor(n%3600/60),s=String(n%60).padStart(2,"0");return t?`${t}:${String(e).padStart(2,"0")}:${s}`:`${e}:${s}`},fn=n=>String(n||"").toLowerCase().replace(/(^|[\s\-+/])([a-z])/g,(t,e,s)=>e+s.toUpperCase()).replace(/\bDts\b/g,"DTS").replace(/\bPcm\b/g,"PCM").replace(/\bHd\b/g,"HD"),Ws=n=>{let t=Math.max(0,Math.round(n/60));if(t<1)return"Less than a minute left";let e=Math.floor(t/60),s=t%60;return`${e?`${e} hr `:""}${s||!e?`${s} min `:""}left`},ta=n=>{let t=String(n.sound_mode_raw||n.sound_mode||"").toUpperCase();return t?t.includes("ATMOS")?{name:"Dolby Atmos",lit:!0}:t.includes("DTS:X")||t.includes("DTS-X")?{name:"DTS:X",lit:!0}:t.includes("TRUEHD")?{name:"Dolby TrueHD",lit:!0}:t.includes("DTS")&&(t.includes("HD")||t.includes("MSTR"))?{name:"DTS-HD",lit:!0}:t.includes("DOLBY SURROUND")||t.includes("NEURAL")?{name:fn(n.sound_mode||t),lit:!1}:t.includes("DTS")?{name:"DTS",lit:!0}:t.includes("DOLBY")?{name:"Dolby Digital",lit:!0}:{name:fn(n.sound_mode||t),lit:!1}:null},_n="theater-control-card:usual-volume",ue=class extends R{static getStubConfig(){return{}}constructor(){super(),this._notes=new J(this),this._config=Qe,this._view="playing",this._holding=!1,this._hint="",this._tick=0,this._starting=null,this._preview=null,this._scrub=null,this._usual=null;try{let t=Number(localStorage.getItem(_n));t>0&&(this._usual=t)}catch{}this._art=new xt(this),this._mmArt=new xt(this),this._mm=!1,this._mmTouch=0,this._wakeUntil=0,this._playSince=0,this._opt=new Map,this._throttles=new Map,this._watched=[],this._sig=[],this._onResize=()=>this._measure(),Zo()}setConfig(t){let e=t||{};this._config={...Qe,...e,entities:{...Qe.entities,...e.entities||{}},room:{...Qe.room,...e.room||{}}},this._base=this._config;try{let s=this._config,i=s.entities;localStorage.setItem("tcc:base:home",JSON.stringify({entities:{projector:i.projector,receiver:i.receiver,player:i.player,remote:i.remote},theater:{sources:s.sources,maxVolume:s.max_volume,usualVolume:s.usual_volume}}))}catch{}this._applySettings()}_applySettings(){let t=this._base,e=N(this._data),s=e.saved,i={...t,entities:{...t.entities}},o=s.display||{},a=s.theater||{};o.title&&(i.title=o.title),o.dark!=null&&(i.dark_room=o.dark),o.darkDelay!=null&&(i.dark_room_delay=o.darkDelay),i.dark_wake=o.darkWake??10,i.clock=o.clock||"12",i.dim=!!o.dim,i.haptics=o.haptics!==!1,i.movie=Fe(o),a.maxVolume!=null&&(i.max_volume=a.maxVolume),a.usualVolume!=null&&(i.usual_volume=a.usualVolume),i.usual_saved=a.usualVolume!=null,i.step=a.step??.5,i.hold=a.hold??.9,i.show_art=a.art!==!1,i.show_ends=a.ends!==!1,i.show_badge=a.badge!==!1,a.sources&&(i.sources=a.sources);let r=e.legacy;if(r?["projector","receiver","player","remote"].forEach(p=>s.entities&&s.entities[p]&&(i.entities[p]=s.entities[p])):i.entities={projector:e.entities.projector,receiver:e.entities.receiver,player:e.entities.player,remote:e.entities.remote},this._players=r?[]:V(e).filter(p=>p.entity),this._players.length>1){let p=this._players.find(g=>g.id===this._playerId)||this._players[0];this._playerId=p.id,i.entities.player=p.entity,i.entities.remote=p.remote||"",i.sources=[]}this._sceneSt=e,this._apps=e.theater.apps||[],this._appArt=e.theater.appArt||{},this._lead=e.theater.showLead==null?3:e.theater.showLead,this._sceneList=e.scenes,this._offGen=null;let l=!!this._hass&&Vt(this._hass),c=e.lighting;s.lighting||l||!r?i.lights=[{name:"Ceiling",role:"ceiling",ids:[...c.columns.left,...c.columns.center,...c.columns.right]},{name:"Wall sconces",role:"sconces",ids:c.wall},{name:"Entry sconces",role:"entry",ids:c.entry}].filter(p=>p.ids.length):i.lights=t.lights.map(p=>({...p,ids:p.ids||[p.entity]})),i.lights.forEach(p=>p.entity=p.ids.join());let d=l?`script.${pt}`:"script.theater_scene";if(s.scenes||l){e.entities={...e.entities,...i.entities};let p=u=>(i.sources.find(b=>b.source===u)||{}).name,g=u=>({name:u.name,script:d,mode:u.name,icon:u.icon||"film",detail:Di(u),changes:Pi(u,p(u.source)),gen:u,vars:Dt(u,e)});i.scenes=e.scenes.filter(u=>!u.fixed).map(g);let m=e.scenes.find(u=>u.fixed);m&&(this._offGen=g(m),i.off_mode=m.name),i.entities.mode=et}this._config=i,this._followAuto=this._hass?dt(this._hass):void 0,this._followAuto&&delete i.entities.follow,(l||!r)&&(i.all_off=null),this._unset=r?[]:[["Projector",i.entities.projector],["Receiver",i.entities.receiver],["Apple TV",i.entities.player],["Theater lights",i.lights.length]].filter(([,p])=>!p).map(([p])=>p),this._needSetup=!!this._hass&&!l&&!r,this._partsSeen=l,this._watched=[...Object.values(i.entities),...(this._players||[]).map(p=>p.entity),...q(e,"theater").flatMap(p=>p.ids),...i.lights.flatMap(p=>p.ids),...i.scenes.map(p=>p.script),i.all_off,"sun.sun",this._followAuto].filter(Boolean),this._sig=[]}async _reloadData(){if(!this._hass)return;let t=await $s(this._hass),e=t.data;this._loaded||(t.ok||Object.keys(e).length||(this._tries=(this._tries||0)+1)>=ks?this._loaded=!0:setTimeout(()=>this._reloadData(),Ss)),!(JSON.stringify(e)===JSON.stringify(this._data)&&this._applied)&&(this._data=e,this._applied=!0,this._applySettings(),Date.now()-(this._watchAt||0)>6*36e5&&(this._watchAt=Date.now(),Ie(this)))}set hass(t){let e=!this._hass;if(this._hass=t,Ot(t.states),e){let a=le(t);a&&(this._data=a,this._applied=!0,this._loaded=!0,this._applySettings())}this._notes.check(t),this._syncPlayer(t),e?(he(t),this._reloadData()):(Vt(t)!==this._partsSeen||dt(t)!==this._followAuto)&&this._applySettings();let s=t.states[this._config.entities.player],i=!!s&&s.state==="playing";i&&!this._playSince&&(this._playSince=Date.now()),i||(this._playSince=0);let o=this._watched.map(a=>t.states[a]);(o.length!==this._sig.length||o.some((a,r)=>a!==this._sig[r]))&&(this._sig=o,this.requestUpdate())}get hass(){return this._hass}getCardSize(){return 12}getGridOptions(){return{columns:"full"}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._onResize),this._onData=t=>{this._data=t.detail||{},this._loaded=!0,this._applySettings()},this._onVisible=()=>document.visibilityState==="visible"&&this._reloadData(),window.addEventListener("tcc-data",this._onData),document.addEventListener("visibilitychange",this._onVisible),this._timer=setInterval(()=>this._tick=Date.now(),1e3),this._poll=setInterval(()=>document.visibilityState==="visible"&&this._reloadData(),6e4),typeof ResizeObserver<"u"&&(this._ro=new ResizeObserver(()=>this._measure()),this._ro.observe(this)),requestAnimationFrame(()=>this._measure())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._onResize),window.removeEventListener("tcc-data",this._onData),document.removeEventListener("visibilitychange",this._onVisible),clearInterval(this._timer),clearInterval(this._poll),this._ro&&this._ro.disconnect(),clearTimeout(this._holdTimer),clearTimeout(this._mmHoldTimer),this._mmArt.stop()}shouldUpdate(){return!!this._loaded}firstUpdated(){this._measure()}_measure(){let t=Math.max(0,this.getBoundingClientRect().top),e=Math.round(window.innerHeight-t);if(e<=0)return;this.style.setProperty("--tcc-h",`${e}px`);let s=this.offsetWidth>=900;this.toggleAttribute("compact",s&&e<760),this.toggleAttribute("roomy",s&&e>=900)}_st(t){return t&&this._hass?this._hass.states[t]:void 0}_up(t){return!!t&&t.state!=="unavailable"&&t.state!=="unknown"}_isOn(t){return!!t&&!Xo.includes(t.state)&&t.state!=="idle_off"}_call(t,e,s){this._hass&&this._hass.callService(t,e,s)}_haptic(t="light"){this._config.haptics!==!1&&window.dispatchEvent(new CustomEvent("haptic",{detail:t}))}_optSet(t,e){this._opt.set(t,{v:e,t:Date.now()}),this.requestUpdate()}_optGet(t,e){let s=this._opt.get(t);return s&&Date.now()-s.t<2500?s.v:e}_throttle(t,e,s=180){let i=this._throttles.get(t)||{last:0,timer:null},o=Date.now();clearTimeout(i.timer),o-i.last>=s?(i.last=o,e()):i.timer=setTimeout(()=>{i.last=Date.now(),e()},s-(o-i.last)),this._throttles.set(t,i)}_lightPct(t){let e=t.ids.map(i=>this._st(i)).filter(Boolean),s=0;return e.length&&(s=Math.round(e.reduce((i,o)=>{if(o.state!=="on")return i;let a=o.attributes.brightness;return i+(a==null?100:Math.max(1,Math.round(a/255*100)))},0)/e.length)),this._optGet(`light:${t.entity}`,s)}_setLight(t,e,s){this._optSet(`light:${t.entity}`,e);let i=()=>{e<=0?this._call("light","turn_off",{entity_id:t.ids}):this._call("light","turn_on",{entity_id:t.ids,brightness_pct:e})};if(s){let o=this._throttles.get(t.entity);o&&clearTimeout(o.timer),i()}else this._throttle(t.entity,i)}_toggleLight(t){this._haptic();let e=this._lightPct(t)>0;this._opt.delete(`light:${t.entity}`),this._call("light",e?"turn_off":"turn_on",{entity_id:t.ids})}_applyPreset(t){this._haptic(),this._config.lights.forEach(e=>{let s=t.levels?.[e.role];s!=null&&(this._optSet(`light:${e.entity}`,s),s<=0?this._call("light","turn_off",{entity_id:e.ids,transition:1}):this._call("light","turn_on",{entity_id:e.ids,brightness_pct:s,transition:1}))})}_setVolume(t,e){let s=this._config.entities.receiver;this._optSet("vol",t);let i=()=>this._call("media_player","volume_set",{entity_id:s,volume_level:Math.round(t*10)/1e3});if(e){let o=this._throttles.get("vol");o&&clearTimeout(o.timer),i()}else this._throttle("vol",i,160)}_nudgeVolume(t,e){this._haptic();let s=this._config.entities.receiver,i=Number(this._config.step)||.5;i===.5?(this._optSet("vol",Math.max(0,Math.min(98,e+t*.5))),this._call("media_player",t>0?"volume_up":"volume_down",{entity_id:s})):this._setVolume(Math.max(0,Math.min(98,e+t*i)),!0)}_runScene(t){this._haptic("medium"),Is(this),t.gen?(js(this,t),this._call("script","turn_on",{entity_id:t.script,variables:t.vars}),this._extras(t.gen)):(this._starting=t.script,clearTimeout(this._startTimer),this._startTimer=setTimeout(()=>this._starting=null,1400),this._call("script","turn_on",{entity_id:t.script}))}_sceneOn(t){let e=this._st(this._config.entities.mode);if(!e||!t.mode||e.state!==t.mode)return!1;let s=this._st(this._config.entities.projector);return!(t.gen&&t.gen.projector==="on"&&s&&!this._isOn(s))}willUpdate(){rn(this),dn(this)}_extras(t){this._sceneSt&&Et(t,this._sceneSt).forEach(e=>this._hass.callService(e.domain,e.service,e.data).catch(()=>{}))}_launch(t){let e=this._config.entities.player,s=this._st(e);this._haptic("light"),s&&["off","standby"].includes(s.state)&&this._call("media_player","turn_on",{entity_id:e}),this._call("media_player","select_source",{entity_id:e,source:t});let i=(this._players||[]).find(r=>r.entity===e),o=this._config.entities.receiver,a=this._st(o);i&&i.source&&a&&a.attributes.source!==i.source&&this._call("media_player","select_source",{entity_id:o,source:i.source}),this._view="playing",this._say&&this._say(`Opening ${t}`)}_showtime(){let t=this._hass&&this._hass.states[Q],e=t&&Number(t.attributes.timestamp);if(!e||!this._sceneList)return null;let s=(Math.floor(e/60)*60+(this._lead||0)*60)*1e3,i=s-Date.now();if(i<-10*6e4)return null;let o=this._sceneList[e%60]||this._sceneList[0],a=new Date(s).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),r=Math.ceil(i/6e4),l=i<=0?"It is showtime":r<=90?`Showtime in ${r} min`:`Showtime ${a}`;return{at:s,short:l,text:i<=0?"It is showtime":`Showtime at ${a}, in ${r>=120?`${Math.round(r/60)} hours`:`${r} min`}`,sceneName:o?o.name:"The scene",sceneIdx:e%60}}_openShow(){let t=this._showtime(),e=new Date(t?t.at:Date.now()+30*6e4),s=t?t.sceneIdx:Math.max(0,(this._sceneList||[]).findIndex(i=>i.id==="movie"));this._show={time:`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`,scene:s},this.requestUpdate()}_setShow(t,e){let s=Math.max(Date.now()+5e3,t-(this._lead||0)*6e4),i=Math.floor(s/6e4)*60+e;this._call("input_datetime","set_datetime",{entity_id:Q,timestamp:i}),this._show=null,this._haptic("medium"),this.requestUpdate()}_renderShow(){let t=this._show;if(!t)return f;let e=()=>{this._show=null,this.requestUpdate()},s=r=>{this._show={...t,...r},this.requestUpdate()},i=(this._sceneList||[]).map((r,l)=>[l,r]).filter(([,r])=>!r.fixed),o=()=>{let[r,l]=t.time.split(":").map(Number),c=new Date;return c.setHours(r,l,0,0),c.getTime()<Date.now()+3e4&&c.setDate(c.getDate()+1),c.getTime()},a=r=>{let l=new Date(Date.now()+r*6e4);s({time:`${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`})};return h`<div class="xt-veil" @click=${e}></div>
      <div class="xt-sheet" role="dialog" aria-label="Showtime" style="width:min(520px,calc(100% - 28px))">
        <div class="xt-h" style="margin-bottom:6px"><b class="xt-title">Showtime</b></div>
        <p class="xt-n" style="margin:0 0 14px;font-size:14px">Pick when the movie starts. The scene runs ${this._lead?`${this._lead} minutes early so the projector is warm`:"at that time"}, even if this screen is closed.</p>
        <div class="xt-r" style="margin-bottom:10px">${[15,30,60,120].map(r=>h`<button class="xt-b" @click=${()=>a(r)}>${r<60?`In ${r} min`:`In ${r/60} hr`}</button>`)}</div>
        <label class="xt-n" for="showtime" style="font-size:14px">Movie starts at</label>
        <input id="showtime" class="showtime" type="time" .value=${t.time} @input=${r=>r.target.value&&s({time:r.target.value})} />
        <p class="xt-n" style="margin:14px 0 6px;font-size:14px">Start with</p>
        <div class="xt-r">${i.map(([r,l])=>h`<button class="xt-b ${t.scene===r?"on":""}" aria-pressed=${t.scene===r} @click=${()=>s({scene:r})}>${l.name}</button>`)}</div>
        <div class="xt-r" style="margin-top:18px">
          ${this._showtime()?h`<button class="xt-b" @click=${()=>{this._call("input_datetime","set_datetime",{entity_id:Q,timestamp:0}),e()}}>Cancel showtime</button>`:f}
          <button class="xt-b" @click=${e}>Close</button>
          <button class="xt-b on" @click=${()=>this._setShow(o(),t.scene)}>Set showtime</button>
        </div>
      </div>`}_pickPlayer(t){this._haptic("light"),this._playerId=t.id,this._playerAt=Date.now();let e=this._config.entities.receiver;t.source&&e&&this._call("media_player","select_source",{entity_id:e,source:t.source}),this._applySettings()}_syncPlayer(t){let e=this._players||[];if(e.length<2||Date.now()-(this._playerAt||0)<4e3)return;let s=t.states[this._config.entities.receiver],i=s&&s.attributes.source,o=i&&e.find(a=>a.source&&a.source===i);o&&o.id!==this._playerId&&(this._playerId=o.id,this._applySettings())}_holdStart(t){t.button!==void 0&&t.button!==0||(this._holding=!0,this._held=!1,this._hint="Keep holding to turn everything off",clearTimeout(this._hintTimer),clearTimeout(this._holdTimer),this._holdTimer=setTimeout(()=>{this._held=!0,this._holding=!1,this._hint="Turning everything off",this._haptic("heavy"),this._allOff(),this._hintTimer=setTimeout(()=>this._hint="",2200)},(Number(this._config.hold)||.9)*1e3))}_allOff(){Is(this),this._offGen?(js(this,this._offGen),this._call("script","turn_on",{entity_id:this._offGen.script,variables:this._offGen.vars}),this._extras(this._offGen.gen)):this._config.all_off&&this._call("script","turn_on",{entity_id:this._config.all_off})}_holdEnd(){this._holding&&(clearTimeout(this._holdTimer),this._holding=!1,this._held||(this._hint="Hold to turn everything off",clearTimeout(this._hintTimer),this._hintTimer=setTimeout(()=>this._hint="",2200)))}_holdKey(t){(t.key==="Enter"||t.key===" ")&&!t.repeat&&(t.preventDefault(),this._holdStart({}))}_sceneDown(t,e){e.button!==void 0&&e.button!==0||(this._skipClick=!1,clearTimeout(this._sceneTimer),this._sceneTimer=setTimeout(()=>{this._skipClick=Date.now(),this._preview=t,this._haptic("medium")},480))}_sceneUp(){clearTimeout(this._sceneTimer)}_sceneClick(t){let e=this._skipClick&&Date.now()-this._skipClick<1200;this._skipClick=!1,!(e||this._preview)&&this._runScene(t)}_say(t,e=2600){this._hint=t,clearTimeout(this._hintTimer),this._hintTimer=setTimeout(()=>this._hint="",e)}_usualDown(t,e){e.button!==void 0&&e.button!==0||(clearTimeout(this._usualTimer),this._usualTimer=setTimeout(()=>{if(this._usual=t,this._config.usual_saved){let s=this._data&&this._data.settings||{};this._data={...this._data,settings:{...s,theater:{...s.theater||{},usualVolume:t}}},ce(this._hass,{settings:{theater:this._data.settings.theater}},this._data)}try{localStorage.setItem(_n,String(t))}catch{}this._haptic("medium"),this._say(`Saved ${t} as your usual level`)},650))}_usualUp(){clearTimeout(this._usualTimer)}_seek(t){this._scrub=null,this._seeked={pos:t,t:Date.now()},this._haptic(),this._call("media_player","media_seek",{entity_id:this._config.entities.player,seek_position:t})}_wake(){this._wakeUntil=Date.now()+(Number(this._config.dark_wake)||10)*1e3}_movieStep(){let t=this._config.movie;if(!t||!t.on){this._mm=!1;return}let e=Date.now(),s=this._st(this._config.entities.player),i=!!s&&Rs.includes(s.state)&&!!s.attributes.media_title,o=i&&s.state==="paused",a=i&&!o;if(a?(this._mmPlay||(this._mmPlay=e),this._mmPause=0):(this._mmPlay=0,o&&!this._mmPause&&(this._mmPause=e),i||(this._mmPause=0)),!i){this._mmWasLive&&(this._mmDismissed=!1,this._mmResume=!1,t.endBack&&(this._mm=!1)),this._mmWasLive=!1;return}this._mmWasLive=!0,this._mm?o&&(t.paused==="now"||t.paused==="later"&&e-this._mmPause>=12e4)&&(this._mm=!1,this._mmResume=!0):a&&(this._mmResume||t.start==="auto"&&!this._mmDismissed&&e-this._mmPlay>=(Number(t.wait)||0)*1e3)&&this._movieOpen()}_movieOpen(){this._mm=!0,this._mmDismissed=!1,this._mmResume=!1,this._mmTouch=Date.now(),this._view="playing",this.requestUpdate()}_movieClose(){this._haptic(),this._mm=!1,this._mmDismissed=!0,this._mmResume=!1,this._mmHolding=!1,clearTimeout(this._mmHoldTimer),this.requestUpdate()}_moviePower(){let t=this._config.movie,e=t.powerScene&&t.powerScene!=="off"?this._config.scenes.find(s=>s.gen&&s.gen.id===t.powerScene):null;this._haptic("heavy"),e?this._runScene(e):this._allOff(),this._movieClose()}_movieHint(t){this._mmHint=t,clearTimeout(this._mmHintTimer),this._mmHintTimer=setTimeout(()=>{this._mmHint="",this.requestUpdate()},2200),this.requestUpdate()}_renderMovie(){let t=this._config,e=t.movie;if(!e||!e.on)return f;let s=this._st(t.entities.player),i=s&&s.attributes||{},o=!!s&&Rs.includes(s.state)&&!!i.media_title,a=o&&s.state!=="paused",r=this._mm&&!this._preview,l=o&&i.entity_picture,c=this._mmArt.get(l?this._hass.hassUrl?this._hass.hassUrl(l):l:""),d=o&&Number(i.media_duration)||0,p=d?this._position(s):0,g=Date.now(),m=e.powerScene&&e.powerScene!=="off"?t.scenes.find(w=>w.gen&&w.gen.id===e.powerScene):null,u=m?`Run ${m.name}`:"Turn everything off",b=()=>{this._mmHolding&&(clearTimeout(this._mmHoldTimer),this._mmHolding=!1,this._movieHint(`Hold to ${m?`run ${m.name}`:"turn everything off"}`))},_=w=>{w&&w.button!==void 0&&w.button!==0||(this._mmHolding=!0,this._movieHint("Keep holding"),clearTimeout(this._mmHoldTimer),this._mmHoldTimer=setTimeout(()=>{this._mmHolding=!1,this._moviePower()},(Number(t.hold)||.9)*1e3),this.requestUpdate())};return He({M:e,on:r,art:c,title:o?i.media_title:"",left:d?Ws(d-p):"",frac:d?p/d:0,hasLength:!!d,playing:a,clock:new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:t.clock!=="24"}),faded:r&&Number(e.fade)>0&&a&&!this._mmHolding&&g-this._mmTouch>Number(e.fade)*1e3,holding:!!this._mmHolding,hint:this._mmHint||"",powerName:u,handlers:{touch:w=>{w.stopPropagation(),this._mmTouch=Date.now(),this.requestUpdate()},exit:()=>this._movieClose(),toggle:()=>this._player("media_play_pause"),power:()=>this._moviePower(),holdStart:_,holdEnd:b,holdKey:w=>{(w.key==="Enter"||w.key===" ")&&!w.repeat&&(w.preventDefault(),_({}))}}})}_player(t){this._haptic(),this._call("media_player",t,{entity_id:this._config.entities.player})}_remote(t){this._haptic(),this._call("remote","send_command",{entity_id:this._config.entities.remote,command:t})}_skip(t){this._st(this._config.entities.remote)?this._remote(t>0?"skip_forward":"skip_backward"):this._player(t>0?"media_next_track":"media_previous_track")}render(){if(!this._hass)return f;let t=this._config,e=t.entities;this._movieStep();let s=t.lights.filter(a=>a.ids.some(r=>this._st(r))).map(a=>this._lightPct(a)/100),i=s.length?s.reduce((a,r)=>a+r,0)/s.length:0,o=this._needSetup?[]:this._watched.filter(a=>!this._hass.states[a]);return h`
      <div class="root" style="--house:${i.toFixed(3)};--hold:${Number(t.hold)||.9}s;${t.dim&&this._st("sun.sun")?.state==="below_horizon"?"filter:brightness(.72);":""}" @pointerdown=${this._wake} @keydown=${this._wake}>
        ${this._renderTop(o)} ${this._renderStage()} ${this._renderScenes()}
        <div class="side">${this._renderSound()}
          <div class="rule"></div>
          ${this._renderLights()}
        </div>
        ${this._renderEquip()} ${this._renderDark()} ${this._renderMovie()} ${jt(this,"theater")} ${this._renderShow()} ${this._notes.render()}
      </div>
    `}_renderDark(){let t=this._config,e=this._st(t.entities.player),s=Date.now(),i=!!e&&e.state==="playing"&&!!e.attributes.media_title,o=t.dark_room!==!1&&i&&this._playSince>0&&s-this._playSince>=(Number(t.dark_room_delay)||60)*1e3&&s>this._wakeUntil&&!this._mm&&!this._preview,a="",r="",l="";if(i){let c=e.attributes;a=c.media_title;let d=Number(c.media_duration)||0;d&&(r=Ws(d-this._position(e)));let p=this._st(t.entities.receiver);if(this._isOn(p)&&p.attributes.volume_level!=null){let g=Math.round(p.attributes.volume_level*200)/2;l=p.attributes.is_volume_muted?"Muted":`Volume ${Number.isInteger(g)?g:g.toFixed(1)}`}}return h`
      <div
        class="dark ${o?"on":""}"
        aria-hidden=${o?"false":"true"}
        @pointerdown=${c=>{c.stopPropagation(),this._wake(),this.requestUpdate()}}
      >
        <div class="dark-main">
          <p class="dark-title">${a}</p>
          <p class="dark-left">${r}</p>
        </div>
        <div class="dark-foot"><span>${l}</span><span>Touch for controls</span></div>
      </div>
    `}_position(t){let e=t.attributes,s=Number(e.media_duration)||0,i=this._seeked,o;return i&&Date.now()-i.t<3e3?o=i.pos+(t.state==="playing"?(Date.now()-i.t)/1e3:0):(o=Number(e.media_position)||0,t.state==="playing"&&e.media_position_updated_at&&(o+=(Date.now()-new Date(e.media_position_updated_at).getTime())/1e3)),Math.max(0,s?Math.min(s,o):o)}_renderTop(t){let e=this._config,s=this._st(e.entities.mode),i=s&&this._up(s)?s.state:"",o=e.scenes.find(d=>d.mode===i),a=i&&i!==e.off_mode&&(!o||this._sceneOn(o)),r=this._run,l=r?r.off?"Turning everything off":`${r.name} is starting`:a?`${i} is on`:i===e.off_mode?i:"",c=e.clock==="off"?"":new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:e.clock!=="24"});return h`
      <header class="top">
        <div class="brand">
          <h1>${e.title}</h1>
          ${l?h`<span class="mode">${l}</span>`:f}
        </div>
        ${t.length||this._needSetup||(this._unset||[]).length?this._renderSetup(t):f}
        <div class="top-right">
          <span class="hint ${this._hint?"show":""}" role="status">${this._hint}</span>
          ${this._showtime()?h`<button class="xt-pill" aria-haspopup="dialog" @click=${()=>this._openShow()}>${this._showtime().short}</button>`:f}
          ${zt(this,"theater")}
          <span class="clock">${c}</span>
          <button
            class="hold ${this._holding?"holding":""}"
            aria-label="Turn everything off. Press and hold."
            @pointerdown=${this._holdStart}
            @pointerup=${this._holdEnd}
            @pointerleave=${this._holdEnd}
            @pointercancel=${this._holdEnd}
            @keydown=${this._holdKey}
            @keyup=${this._holdEnd}
            @contextmenu=${d=>d.preventDefault()}
          >
            <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5"></circle></svg>
            ${k.power(22)}
          </button>
        </div>
      </header>
    `}_renderStage(){let t=this._config,e=t.entities,s=this._st(e.player),i=this._st(e.projector),o=this._st(e.receiver),a=!!this._st(e.remote),r=s&&Rs.includes(s.state)&&!!s.attributes.media_title,l=!this._isOn(i)&&!this._isOn(o),c=s&&s.state==="playing",d=r&&t.show_art!==!1&&s.attributes.entity_picture,p=this._art.get(d?this._hass.hassUrl?this._hass.hassUrl(d):d:""),g=s&&s.attributes.source_list||[],m=(this._apps||[]).length?this._apps.filter(w=>g.includes(w)):g.slice(0,12),u=this._view==="remote"&&a?"remote":this._view==="apps"&&m.length?"apps":"playing",b=this._showtime(),_;if(u==="apps"){let w=m.length,y=w<=4?Math.min(w,2):w<=9?3:w<=16?4:5,v=Math.ceil(w/y),x=w<=4?Math.min(w,2):3,S=w<=2?120:w<=4?96:w<=6?76:w<=9?60:w<=12?48:38,T=w<=4?20:w<=6?17.5:w<=12?15:13.5;_=h`<div class="apps" role="group" aria-label="Apps" style="--cols:${y};--cols-n:${x};--rows:${v};--rows-n:${Math.ceil(w/x)};--pic:${S}px;--type:${T}px">
        ${m.map(M=>h`<button aria-pressed=${r&&s.attributes.app_name===M} @click=${()=>this._launch(M)}>${(this._appArt||{})[M]?h`<img alt="" src=${this._appArt[M]} @error=${D=>D.target.style.display="none"} />`:Go(M)}<span>${M}</span></button>`)}
      </div>`}else if(u==="remote")_=h`
        <div class="remote">
          <div class="pad" role="group" aria-label="Direction pad">
            <span></span>
            <button aria-label="Up" @click=${()=>this._remote("up")}>${k.up(30)}</button>
            <span></span>
            <button aria-label="Left" @click=${()=>this._remote("left")}>${k.left(30)}</button>
            <button class="select" @click=${()=>this._remote("select")}>Select</button>
            <button aria-label="Right" @click=${()=>this._remote("right")}>${k.right(30)}</button>
            <span></span>
            <button aria-label="Down" @click=${()=>this._remote("down")}>${k.down(30)}</button>
            <span></span>
          </div>
          <div class="remote-keys">
            <button class="key" @click=${()=>this._remote("menu")}>${k.back(20)}Back</button>
            <button class="key" @click=${()=>this._player("media_play_pause")}>
              ${c?k.pause(20):k.play(20)}${c?"Pause":"Play"}
            </button>
            <button class="key" @click=${()=>this._remote("home")}>${k.tv(20)}Home</button>
          </div>
        </div>
      `;else if(r){let w=s.attributes,y=Number(w.media_duration)||0,v=this._position(s),x=this._scrub??v,S=Math.max(0,y-x),T=w.media_series_title||w.media_artist||"",M="";y&&c&&t.show_ends!==!1?M=`Ends at ${new Date(Date.now()+S*1e3).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:t.clock!=="24"})}`:s.state==="paused"&&(M="Paused"),_=h`
        <div class="np ${p?this._artAr>1.25?"wide":"":"bare"}">
          ${p?h`<div class="art" style="--ar:${this._artAr||.667}"><img src=${p} alt="" @load=${D=>this._artAr=Math.round(D.target.naturalWidth/(D.target.naturalHeight||1)*1e3)/1e3||.667} /></div>`:f}
          <div class="np-side">
            <div class="np-text">
              <h2 class="title">${w.media_title}</h2>
              ${T?h`<p class="sub">${T}</p>`:f}
              ${M?h`<p class="ends">${M}</p>`:f}
              ${y?h`<p class="left">${Ws(S)}</p>`:f}
            </div>
            <div class="np-ctl">
              ${y?h`<div class="progress">
                    <theater-control-slider
                      thin
                      class="scrub"
                      label="Playback position. Drag to jump."
                      value-text=${Us(x)}
                      .min=${0}
                      .max=${Math.round(y)}
                      .step=${1}
                      .value=${Math.round(v)}
                      @slide=${D=>this._scrub=D.detail.value}
                      @commit=${D=>this._seek(D.detail.value)}
                    ></theater-control-slider>
                    <span>${Us(x)}</span><span>-${Us(S)}</span>
                  </div>`:f}
              <div class="transport">
                <button class="round" aria-label="Back 10 seconds" @click=${()=>this._skip(-1)}>${k.back10(28)}</button>
                <button class="round primary" aria-label=${c?"Pause":"Play"} @click=${()=>this._player("media_play_pause")}>
                  ${c?k.pause(32):k.play(32)}
                </button>
                <button class="round" aria-label="Forward 10 seconds" @click=${()=>this._skip(1)}>${k.fwd10(28)}</button>
              </div>
            </div>
          </div>
        </div>
      `}else{let w=t.scenes[0];_=h`
        <div class="idle">
          <h2 class="title">${l?"The theater is off":"Nothing playing"}</h2>
          <p>
            ${l?"Start a scene and the projector, sound and lights set themselves.":s?"Pick something on the Apple TV and it shows up here.":"No Apple TV is chosen yet."}
          </p>
          ${b?h`<p class="showline">${b.text}. ${b.sceneName} starts ${this._lead?`${this._lead} min before so the projector is warm`:"then"}.</p>`:f}
          <div class="ctas">
            ${l&&w?h`<button class="cta" @click=${()=>this._runScene(w)}>Start ${w.name}</button>`:f}
            ${!l&&m.length?h`<button class="cta" @click=${()=>this._view="apps"}>Open an app</button>`:f}
            ${l&&this._hass.states[Q]?h`<button class="cta quiet" @click=${()=>this._openShow()}>${b?"Change showtime":"Set a showtime"}</button>`:f}
          </div>
        </div>
      `}return h`
      <section class="stage" aria-label="Now playing">
        <div class="spill ${p&&u==="playing"?"on":""}" style=${p?`background-image:url("${p}")`:""}></div>
        <div class="scrim"></div>
        <div class="stage-top">
          ${(this._players||[]).length>1?h`<div class="seg" role="group" aria-label="Player">${this._players.map(w=>h`<button aria-pressed=${w.id===this._playerId} @click=${()=>this._pickPlayer(w)}>${w.name}</button>`)}</div>`:h`<span class="app">${r?s.attributes.app_name||"Apple TV":""}</span>`}
          ${a||m.length||t.movie.on&&r?h`<div class="seg" role="group" aria-label="Stage view">
                <button aria-pressed=${u==="playing"} @click=${()=>this._view="playing"}>Now playing</button>
                ${a?h`<button aria-pressed=${u==="remote"} @click=${()=>this._view="remote"}>Remote</button>`:f}
                ${m.length?h`<button aria-pressed=${u==="apps"} @click=${()=>this._view="apps"}>Apps</button>`:f}
                ${t.movie.on&&r?h`<button aria-pressed="false" @click=${()=>{this._haptic(),this._movieOpen()}}>Movie mode</button>`:f}
              </div>`:f}
        </div>
        ${_}
      </section>
    `}_renderScenes(){let t=this._config,e=this._preview,s=this._run;return h`
      <section class="scenes" aria-label="Scenes">
        ${t.scenes.map(i=>{let o=this._st(i.script),a=s&&i.gen&&s.id===i.gen.id?s:null,r=i.gen?!!a:o&&o.state==="on"||this._starting===i.script,l=!s&&!r&&this._sceneOn(i),c=a?a.line:r?"Starting":l?"On now":i.detail||"";return h`
            <button
              class="scene ${l?"on":""} ${r?"running":""} ${a?"steps":""}"
              style=${a?`--done:${a.pct}%`:""}
              aria-pressed=${l}
              ?disabled=${!o}
              @pointerdown=${d=>this._sceneDown(i,d)}
              @pointerup=${this._sceneUp}
              @pointerleave=${this._sceneUp}
              @pointercancel=${this._sceneUp}
              @contextmenu=${d=>d.preventDefault()}
              @click=${()=>this._sceneClick(i)}
            >
              <span class="ico">${(k[i.icon]||k.film)(24)}</span>
              <span class="txt"><b>${i.name}</b><small>${c}</small></span>
            </button>
          `})}
        ${s?ln(s):f}
        ${e?h`
              <div class="veil" @pointerdown=${i=>{i.stopPropagation(),this._preview=null}}></div>
              <div class="preview at-${Math.min(2,Math.max(0,t.scenes.indexOf(e)))}${t.scenes.indexOf(e)===t.scenes.length-1&&t.scenes.length>1?" at-end":""}" role="dialog" aria-label=${`What ${e.name} does`}>
                <p class="preview-title">${e.name} will set</p>
                ${e.changes&&e.changes.length?h`<ul>${e.changes.map(i=>h`<li>${i}</li>`)}</ul>`:h`<p class="preview-none">${e.detail||"No details listed for this scene."}</p>`}
                <div class="preview-actions">
                  <button class="key" @click=${()=>this._preview=null}>Cancel</button>
                  <button class="key go" @click=${()=>{let i=e;this._preview=null,this._runScene(i)}}>Run ${e.name}</button>
                </div>
              </div>
            `:f}
      </section>
    `}_renderSound(){let t=this._config,e=this._st(t.entities.receiver),s=this._isOn(e),i=e&&e.attributes||{},o=i.volume_level!=null?Math.round(i.volume_level*200)/2:0,a=this._optGet("vol",o),r=!!i.is_volume_muted,l=Math.max(t.max_volume,Math.ceil(o)),c=s&&t.show_badge!==!1?ta(i):null,d=t.usual_saved?Number(t.usual_volume)||0:this._usual??(Number(t.usual_volume)||0),p=Number.isInteger(a)?String(a):a.toFixed(1);return h`
      <section class="sound" aria-label="Sound">
        <div class="head">
          <span class="label">Volume</span>
          ${!e||!s?h`<span class="readout">${e?"Receiver is off":"Not chosen"}</span>`:c?h`<span class="badge ${c.lit?"lit":""}" title=${c.lit?"The receiver reports it is decoding this format":"Sound mode"}>${c.name}</span>`:f}
        </div>
        <div class="vol-row">
          <button
            class="num ${!s||r?"quiet":""}"
            aria-label=${s?`Volume ${p}. Press and hold to save as your usual level.`:"Receiver is off"}
            ?disabled=${!s}
            @pointerdown=${g=>this._usualDown(a,g)}
            @pointerup=${this._usualUp}
            @pointerleave=${this._usualUp}
            @pointercancel=${this._usualUp}
            @contextmenu=${g=>g.preventDefault()}
          >
            ${s?p:"Off"}
          </button>
          <button
            class="toggle screen"
            aria-label="Mute"
            aria-pressed=${r}
            ?disabled=${!s}
            @click=${()=>{this._haptic(),this._call("media_player","volume_mute",{entity_id:t.entities.receiver,is_volume_muted:!r})}}
          >
            ${r?k.mute(24):k.volume(24)}
          </button>
        </div>
        <div class="ribbon">
          <button class="step" aria-label="Volume down" ?disabled=${!s} @click=${()=>this._nudgeVolume(-1,a)}>${k.minus(22)}</button>
          <theater-control-slider
            relative
            label="Volume"
            style="--tcs-tick-gap:${(100/(l/2)).toFixed(4)}%"
            .min=${0}
            .max=${l}
            .step=${.5}
            .value=${s?a:0}
            .disabled=${!s}
            @slide=${g=>this._setVolume(g.detail.value,!1)}
            @commit=${g=>this._setVolume(g.detail.value,!0)}
          >
            ${s&&d>0&&d<=l?h`<i class="usual" style="left:${(d/l*100).toFixed(2)}%"></i>`:f}
          </theater-control-slider>
          <button class="step" aria-label="Volume up" ?disabled=${!s} @click=${()=>this._nudgeVolume(1,a)}>${k.plus(22)}</button>
        </div>
        ${t.sources.length?h`<div class="seg sources" role="group" aria-label="Source">
              ${t.sources.map(g=>h`<button
                  aria-pressed=${s&&i.source===g.source}
                  ?disabled=${!s}
                  @click=${()=>{this._haptic(),this._call("media_player","select_source",{entity_id:t.entities.receiver,source:g.source})}}
                >
                  ${g.name}
                </button>`)}
            </div>`:f}
      </section>
    `}_renderPlan(){let t=this._config.room,e=this._isOn(this._st(this._config.entities.projector)),s="rgba(238,234,228,0.42)",i=this._sceneSt&&this._sceneSt.lighting,o=y=>(this._config.lights.find(v=>v.role===y)||{ids:[]}).ids,a=y=>{let v=this._st(y);if(!v||v.state!=="on")return null;let x=v.attributes.brightness,S=v.attributes.rgb_color;return{c:S?`rgb(${S.join(",")})`:"#ffb866",o:(.55+.45*(x==null?1:x/255)).toFixed(2)}},r=(y,v,x)=>Array.from({length:y},(S,T)=>y===1?(v+x)/2:v+T*(x-v)/(y-1)),l=o("ceiling"),c=i&&l.length>1?[i.columns.left,i.columns.center,i.columns.right]:null,p=(c&&c.flat().every(y=>l.includes(y))?c:[0,1,2].map(()=>Array(4).fill(l[0]))).flatMap((y,v)=>r(y.length,46,132).map((x,S)=>[40+v*30,x,a(y[S])])),g=o("sconces"),m=o("entry"),u=(y,v)=>a(y[Math.min(v,y.length-1)]),b=Math.max(0,Number(t.sconces_left)||0),_=(y,v,x,S,T)=>$`<rect x=${y-x/2} y=${v-S/2} width=${x} height=${S} rx="3" fill=${T?T.c:"#0a0a0a"} opacity=${T?T.o:1} stroke=${T?"none":s} stroke-width="1.3"/>`,w=(i&&i.glow||[]).filter(y=>this._st(y));return $`
      <svg class="plan" viewBox="0 0 140 184" role="img" aria-label="Room plan showing which lights are on">
        <path d="M76 176H7V7h126v169" fill="none" stroke="rgba(238,234,228,0.34)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        ${w.map((y,v)=>{let x=a(y),S=76/w.length;return $`<rect x=${32+v*S+.5} y="11" width=${S-1} height="4" rx="2" fill=${x?x.c:"none"} opacity=${x?x.o:1} stroke=${x?"none":s} stroke-width="1"/>`})}
        <path d="M34 20h72" stroke=${e?"#dde6fa":"rgba(238,234,228,0.34)"} stroke-width="3" stroke-linecap="round"/>
        <rect x="46" y="150" width="48" height="13" rx="4" fill="none" stroke="rgba(238,234,228,0.3)" stroke-width="1.3"/>
        ${p.map(([y,v,x])=>$`<circle cx=${y} cy=${v} r="4.6" fill=${x?x.c:"none"} opacity=${x?x.o:1} stroke=${x?"none":s} stroke-width="1.4"/>`)}
        ${g.length?r(b,42,138).map((y,v)=>_(7,y,6,15,u(g,v))):f}
        ${g.length?r(Math.max(0,Number(t.sconces_right)||0),56,116).map((y,v)=>_(133,y,6,15,u(g,b+v))):f}
        ${m.length?[88,122].map((y,v)=>_(y,176,15,6,u(m,v))):f}
      </svg>
    `}_renderLights(){let t=this._config,e=t.lights.map(a=>this._lightPct(a)),s=this._followAuto||t.entities.follow,i=this._st(s),o=!!i&&i.state==="on";return h`
      <section class="lights" aria-label="Lights">
        <div class="head">
          <span class="label">Lights</span>
          <div class="chips" role="group" aria-label="Light presets">
            ${t.light_presets.map(a=>{let r=t.lights.length>0&&t.lights.every((l,c)=>a.levels?.[l.role]==null||a.levels[l.role]===e[c]);return h`<button class="chip" aria-pressed=${r} @click=${()=>this._applyPreset(a)}>${a.name}</button>`})}
          </div>
        </div>
        <div class="lights-body">
          ${this._renderPlan()}
          <div class="bars">
            ${t.lights.map((a,r)=>{let l=a.ids.map(p=>this._st(p)).find(Boolean),c=a.ids.some(p=>this._up(this._st(p))),d=e[r];return h`
                <div class="bar-row">
                  <theater-control-slider
                    label=${`${a.name} brightness`}
                    value-text=${`${d}%`}
                    .min=${0}
                    .max=${100}
                    .step=${1}
                    .value=${d}
                    .disabled=${!c}
                    @slide=${p=>this._setLight(a,p.detail.value,!1)}
                    @commit=${p=>this._setLight(a,p.detail.value,!0)}
                  >
                    <div class="bar-label ${d>0?"lit":""}"><span>${a.name}</span><span>${l?c?d>0?`${d}%`:"Off":"Offline":"Not chosen"}</span></div>
                  </theater-control-slider>
                  <button class="toggle lamp" aria-label=${`${a.name} on or off`} aria-pressed=${d>0} ?disabled=${!c} @click=${()=>this._toggleLight(a)}>
                    ${k.bulb(22)}
                  </button>
                </div>
              `})}
          </div>
        </div>
        <div class="follow">
          <div><b>Follow the movie</b><small>Dim on play, raise on pause</small></div>
          <button
            class="switch"
            role="switch"
            aria-label="Follow the movie"
            aria-checked=${o}
            ?disabled=${!i}
            @click=${()=>{this._haptic(),this._call(s.split(".")[0],"toggle",{entity_id:s})}}
          ></button>
        </div>
      </section>
    `}_renderEquip(){let t=this._config.entities,e=(s,i,o)=>{let a=un(this,s);return h`
        <div class="device ${a.on?"is-on":""} ${a.busy?"busy":""} ${a.bad?"bad":""}">
          <span class="dico">${o(26)}</span>
          <span class="txt"><b>${i}</b><small role="status">${a.text}</small></span>
          <button class="switch ${a.busy?"pending":""}" role="switch" aria-label=${i} aria-checked=${a.shown} aria-busy=${a.busy} ?disabled=${!a.s} @click=${()=>pn(this,s,i)}></button>
        </div>
      `};return h`
      <section class="equip" aria-label="Equipment">
        ${e("projector","Projector",k.projector)} ${e("receiver","Receiver",k.receiver)}
      </section>
    `}_renderSetup(t){if(this._needSetup)return h`
        <details class="setup">
          <summary>Set up needed</summary>
          <div class="setup-panel">
            <p>Open the Settings tab, go to System, and tap Set up. Then choose your devices under Devices and Lighting.</p>
          </div>
        </details>
      `;let e=this._unset||[];return h`
      <details class="setup">
        <summary>${e.length?`${e.length} still to choose`:`${t.length} not answering`}</summary>
        <div class="setup-panel">
          ${e.length?h`<p>Not chosen yet: ${e.join(", ")}. Open the Settings tab and pick them under Devices and Lighting.</p>`:f}
          ${t.length?h`<p>These were chosen but Home Assistant no longer has them. Pick replacements in the Settings tab.</p>
                <ul>
                  ${t.map(s=>h`<li><code>${s}</code></li>`)}
                </ul>`:f}
        </div>
      </details>
    `}};O(ue,"properties",{_config:{state:!0},_view:{state:!0},_holding:{state:!0},_hint:{state:!0},_tick:{state:!0},_starting:{state:!0},_preview:{state:!0},_scrub:{state:!0},_usual:{state:!0},_data:{state:!0},_loaded:{state:!0},_artAr:{state:!0}}),O(ue,"styles",[F,lt,ct,Be]);customElements.get("theater-control-card")||(customElements.define("theater-control-card",ue),window.customCards=window.customCards||[],window.customCards.push({type:"theater-control-card",name:"Theater Control",description:"One-screen control for a home theater: scenes, now playing, sound, lights and equipment.",preview:!1}),console.info(`%c THEATER CONTROL %c ${Ht} `,"background:#47101b;color:#eeeae4","background:#eeeae4;color:#0a0a0a"));var G=E`
  .root.tab {
    grid-template-areas: 'top' 'a' 'b';
    position: relative;
  }
  .sub {
    font-size: 15px;
    color: var(--ink-2);
    margin: 0;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 15px;
    font-weight: 500;
    white-space: nowrap;
    transition: transform 0.12s, background-color 0.16s;
  }
  .pill:active,
  .look:active,
  .swatch:active,
  .act:active {
    transform: scale(0.97);
  }
  .pill.solid {
    box-shadow: none;
    background: var(--key);
    font-weight: 550;
    min-height: 48px;
    padding: 0 18px;
  }
  .pill.solid[aria-pressed='true'] {
    background: var(--screen);
    color: #0a0a0a;
  }
  .hintline {
    color: var(--ink-3);
    font-weight: 400;
    margin-left: 8px;
  }
  .panel {
    position: relative;
    border-radius: 6px;
    background: #090909;
    box-shadow: inset 0 0 0 1px var(--rule);
    overflow: hidden;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
  }
  .sheet {
    position: absolute;
    z-index: 12;
    padding: 18px;
    border-radius: 18px;
    background: #171512;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 30px 80px rgba(0, 0, 0, 0.85);
    animation: rise 0.18s ease-out;
  }
  .sheet-title {
    margin: 0 0 12px;
    font-family: var(--display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1.1;
  }
  .veil2 {
    position: fixed;
    inset: 0;
    z-index: 11;
    background: rgba(0, 0, 0, 0.45);
  }
  .field {
    width: 100%;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 12px;
    border: 0;
    background: var(--key-2);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    -webkit-user-select: text;
    user-select: text;
  }
  .field:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .btnrow {
    display: flex;
    gap: 8px;
    margin-top: 14px;
  }
  .btnrow .key {
    flex: 1;
    min-width: 0;
  }
  .key.danger {
    color: #ff8f86;
    background: none;
    box-shadow: inset 0 0 0 1px rgba(255, 143, 134, 0.45);
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(22px + env(safe-area-inset-bottom, 0px));
    z-index: 30;
    transform: translate(-50%, 16px);
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: min(560px, calc(100% - 32px));
    padding: 12px 14px 12px 18px;
    border-radius: 14px;
    background: #24211e;
    box-shadow: inset 0 0 0 1px var(--rule-2), 0 20px 60px rgba(0, 0, 0, 0.8);
    font-size: 14.5px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
  }
  .toast.show {
    opacity: 1;
    transform: translate(-50%, 0);
    pointer-events: auto;
  }
  .toast button {
    min-height: 36px;
    padding: 0 14px;
    border-radius: 10px;
    background: var(--ink);
    color: #0a0a0a;
    font-weight: 600;
    white-space: nowrap;
  }
  .stepper {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .stepper button {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--key-2);
    display: grid;
    place-items: center;
  }
  .stepper b {
    min-width: 64px;
    text-align: center;
    font-size: 16px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .setrow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 56px;
    border-top: 1px solid var(--rule);
  }
  .setrow:first-of-type {
    border-top: 0;
  }

  /* ---------- lighting ---------- */
  .plan-wrap {
    grid-area: a;
    padding: 12px;
    min-height: 480px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-radius: 18px;
  }
  .plan-wrap svg {
    flex: 1;
    min-height: 0;
    width: 100%;
    max-height: 640px;
    margin: auto;
    cursor: pointer;
    touch-action: pan-y;
  }
  .selbar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    box-sizing: border-box;
    padding: 0 8px 0 16px;
    border-radius: 14px;
    background: var(--key-2);
  }
  .selbar.tip {
    background: none;
    justify-content: center;
    text-align: center;
    color: var(--ink-2);
    font-size: 15px;
    line-height: 1.25;
    padding: 0 12px;
  }
  .selbar b {
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
  }
  .selbar theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 44px;
    --tcs-radius: 11px;
    --tcs-track: rgba(0, 0, 0, 0.45);
    --tcs-fill: rgba(var(--lamp-rgb), 0.24);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .selbar .pill {
    min-height: 44px;
  }
  .plan-strip {
    display: none;
  }
  .lt-tabs {
    display: none;
    flex-shrink: 0;
    padding: 4px;
    border-radius: 14px;
  }
  .lt-side .lt-tabs button {
    min-height: 46px;
    border-radius: 11px;
    font-size: 16px;
  }
  .sec {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 0;
  }
  .sec + .sec {
    margin-top: 8px;
  }
  .sec .head {
    min-height: 42px;
    flex-wrap: wrap;
  }
  .lt-side {
    grid-area: b;
  }
  .looks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .look {
    position: relative;
    text-align: left;
    border-radius: 14px;
    background: var(--key);
    padding: 9px 16px;
    min-height: 64px;
    touch-action: manipulation;
    transition: transform 0.12s, background-color 0.2s, box-shadow 0.2s;
  }
  .look b {
    display: block;
    font-size: 17px;
    font-weight: 620;
    font-stretch: 92%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .look small {
    display: block;
    font-size: 14px;
    color: var(--ink-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .look[aria-pressed='true'] {
    background: rgba(var(--lamp-rgb), 0.16);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.7);
  }
  .look[aria-pressed='true'] b {
    color: var(--lamp);
  }
  .lrow {
    display: flex;
    gap: 8px;
    align-items: stretch;
    height: 56px;
    flex-shrink: 0;
  }
  .lrow .bar-label {
    font-size: 17px;
  }
  .lrow .toggle {
    width: 56px;
  }
  .lrow theater-control-slider {
    flex: 1;
    min-width: 0;
    --tcs-height: 100%;
    --tcs-fill: rgba(var(--lamp-rgb), 0.2);
    --tcs-edge: var(--lamp);
    --tcs-focus: var(--lamp);
  }
  .lrow .toggle {
    height: auto;
  }
  .lt-side .seg button {
    min-height: 40px;
  }
  .lt-side .seg.mini button {
    min-height: 36px;
    font-size: 14px;
    padding: 0 12px;
  }
  .swatches {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .swatch {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--key);
    font-size: 15.5px;
    font-weight: 550;
    text-align: left;
    transition: transform 0.12s, box-shadow 0.16s;
  }
  .swatch i {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    flex-shrink: 0;
  }
  .swatch span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .swatch[aria-pressed='true'] {
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
  .cp {
    left: 0;
    right: 0;
    bottom: 150px;
    display: flex;
    gap: 22px;
  }
  .wheel {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    flex-shrink: 0;
    touch-action: none;
    cursor: crosshair;
    background: radial-gradient(circle, #fff 0, rgba(255, 255, 255, 0) 55%),
      conic-gradient(from 90deg, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%));
  }
  .wheel i {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: -13px 0 0 -13px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
    pointer-events: none;
  }
  .deep {
    display: flex;
    gap: 8px;
  }
  .deep button {
    flex: 1;
    height: 38px;
    min-width: 0;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  }
  .deep button[aria-pressed='true'] {
    box-shadow: inset 0 0 0 2px #fff;
  }
  .deep button:focus-visible {
    outline: 2px solid var(--screen);
    outline-offset: 2px;
  }
  .cpr {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }
  .cpr small {
    display: block;
    font-size: 12.5px;
    color: var(--ink-2);
    margin-bottom: 5px;
  }
  .grad theater-control-slider {
    --tcs-height: 28px;
    --tcs-radius: 14px;
    --tcs-fill: transparent;
    --tcs-edge: #fff;
  }

  /* ---------- basement ---------- */
  .bs-left {
    grid-area: a;
  }
  .music {
    flex: 1;
    min-height: 340px;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 16px;
    isolation: isolate;
  }
  /* The artwork takes whatever height the card has left. */
  .music .art-box {
    flex: 1 1 150px;
    min-height: 120px;
    max-height: 420px;
    display: flex;
  }
  .music .art-sq {
    height: 100%;
    max-width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 8px;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
  }
  .music .from {
    font-size: 15px;
  }
  .music .from:only-of-type,
  .music:not(:has(.art-box)) .from {
    margin-bottom: auto;
  }
  .music .ends {
    font-size: 15px;
  }
  .music .title {
    font-size: clamp(28px, 3.4cqw, 42px);
    margin-bottom: 6px;
  }
  .acts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .act {
    text-align: left;
    border-radius: 16px;
    background: var(--key);
    padding: 12px 16px;
    min-height: 76px;
    transition: transform 0.12s;
  }
  .act b {
    display: block;
    font-size: 16.5px;
    font-weight: 620;
    font-stretch: 92%;
  }
  .act small {
    display: block;
    font-size: 14px;
    color: var(--ink-2);
    line-height: 1.3;
  }
  .act:disabled {
    opacity: 0.5;
  }
  .zones {
    grid-area: b;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .zone {
    border-radius: 16px;
    background: var(--key);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    flex: 1 0 auto;
    justify-content: center;
    --on: var(--screen);
    position: relative;
  }
  .zone.off {
    background: transparent;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    flex: 0 0 auto;
    min-height: 60px;
    padding-top: 8px;
    padding-bottom: 8px;
  }
  .zone.off .zn {
    color: var(--ink-2);
  }
  .zr {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }
  .tv.mini {
    width: 48px;
    height: 44px;
    padding: 0;
    justify-content: center;
  }
  .zone.off .tvsheet {
    position: fixed;
    inset: 0;
    margin: auto;
    height: fit-content;
  }
  .zone .bar-label {
    font-size: 17px;
    font-weight: 600;
  }
  .zone .bar-label .vico {
    display: flex;
    color: var(--ink);
  }
  .zl {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .zn {
    font-size: 18px;
    font-weight: 620;
    font-stretch: 92%;
    margin-right: 10px;
  }
  .zl small {
    font-size: 15px;
    color: var(--ink-2);
  }
  .zone theater-control-slider {
    --tcs-height: 46px;
    --tcs-track: rgba(0, 0, 0, 0.4);
    --tcs-fill: rgba(var(--screen-rgb), 0.17);
    --tcs-edge: var(--screen);
  }
  .zb {
    display: flex;
    gap: 10px;
    align-items: stretch;
  }
  .zb .seg {
    flex: 1;
  }
  .zb .seg button {
    min-height: 36px;
    padding: 0 8px;
  }
  .tv {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 12px;
    border-radius: 13px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
    width: 44%;
    max-width: 240px;
    flex-shrink: 0;
    text-align: left;
  }
  .tv b {
    display: block;
    font-size: 14px;
    font-weight: 550;
    color: var(--ink);
  }
  .tv small {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-size: 13px;
    line-height: 1.25;
  }
  .tv .tvt {
    min-width: 0;
  }
  .tv.on {
    box-shadow: inset 0 0 0 1px rgba(var(--screen-rgb), 0.6);
    color: var(--screen);
  }
  .tvsheet {
    right: 14px;
    bottom: 60px;
    width: min(320px, calc(100% - 28px));
  }
  /* A room with more inputs than fit side by side shows the one it is on, and opens a list. */
  .tv.inp {
    flex: 1;
    width: auto;
    max-width: none;
    min-height: 44px;
    justify-content: space-between;
    color: var(--ink-2);
  }
  .tv.inp b {
    font-size: 15.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .zone .insheet {
    position: fixed;
    inset: 0;
    margin: auto;
    height: fit-content;
    max-height: calc(100% - 48px);
    width: min(360px, calc(100% - 28px));
    display: flex;
    flex-direction: column;
  }
  .inlist {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .inrow {
    flex: 0 0 auto;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 12px;
    background: var(--key);
    text-align: left;
    font-size: 16px;
    font-weight: 550;
    color: var(--ink);
  }
  .inrow[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
  }
  .noin {
    flex: 1;
    align-self: center;
  }

  @container tcc (min-width: 900px) {
    .root.tab {
      grid-template-columns: minmax(0, 0.86fr) minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-areas: 'top top' 'a b';
    }
    .plan-wrap,
    .music {
      min-height: 0;
    }
    .lt-side {
      position: relative;
    }
    /* One section at a time, so nothing scrolls and every control has room. */
    .lt-tabs {
      display: grid;
    }
    .sec {
      display: none;
      flex: 1;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .sec.cur {
      display: flex;
    }
    .sec-name {
      display: none;
    }
    .sec .hintline {
      margin-left: 0;
    }
    .plan-wrap svg {
      touch-action: none;
    }
    .zones {
      gap: 8px;
    }
  }
  @container tcc (max-width: 899px) {
    .cp {
      position: fixed;
      left: 12px;
      right: 12px;
      bottom: 12px;
      flex-direction: column;
      align-items: center;
    }
    .cpr {
      width: 100%;
    }
    .zones {
      overflow: visible;
    }
  }
  /* Phones: the plan is a slim strip, so looks, levels and color all start on the first screen. */
  @container tcc (max-width: 619px) {
    .plan-strip {
      grid-area: a;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-height: 92px;
      padding: 0 14px 0 8px;
      border-radius: 16px;
      background: #0a0a0a;
      box-shadow: inset 0 0 0 1px var(--rule-2);
    }
    .plan-strip svg {
      flex: 1;
      min-width: 0;
      height: 76px;
    }
    .plan-strip span {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      font-weight: 500;
    }
    .plan-wrap {
      display: none;
    }
    .plan-wrap.open {
      display: flex;
      position: fixed;
      inset: 0;
      z-index: 15;
      min-height: 0;
      border-radius: 0;
      padding: 14px 14px calc(14px + env(safe-area-inset-bottom, 0px));
      background: #000;
    }
    .plan-wrap.open svg {
      max-height: none;
      touch-action: none;
    }
    .selbar {
      flex-wrap: wrap;
      height: 112px;
      padding: 8px 8px 8px 14px;
    }
    .selbar.tip {
      padding: 8px 12px;
      justify-content: space-between;
      text-align: left;
    }
    .selbar b {
      flex-basis: 100%;
    }
    .looks {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .look {
      min-height: 58px;
      padding: 6px 8px;
      text-align: center;
    }
    .look b {
      font-size: 15px;
    }
    .look small {
      display: none;
    }
    .lrow {
      height: 54px;
    }
    .swatches {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    .swatch {
      min-height: 48px;
      padding: 0;
      border-radius: 13px;
      overflow: hidden;
    }
    .swatch i {
      width: 100%;
      height: 48px;
      border-radius: 0;
    }
    .swatch span {
      display: none;
    }
    .swatch[aria-pressed='true'] {
      box-shadow: 0 0 0 2px #000, 0 0 0 4px var(--ink);
      overflow: visible;
    }
    .swatch[aria-pressed='true'] i {
      border-radius: 13px;
    }
    .sec .hintline {
      display: none;
    }
    .sec .pill {
      min-height: 38px;
      padding: 0 12px;
    }
    .lt-side .follow small {
      display: none;
    }
  }
  @container tcc (max-width: 520px) {
    .zb {
      flex-direction: column;
    }
    .tv {
      width: 100%;
      max-width: none;
      min-height: 48px;
    }
    .hintline {
      display: none;
    }
    .seg button {
      padding: 0 8px;
      font-size: 13.5px;
    }
    .seg.mini button {
      padding: 0 8px;
      font-size: 12.5px;
    }
    .zl small {
      display: block;
    }
  }
  :host([compact]) .zl .switch {
    transform: scale(0.88);
  }
  :host([compact]) .zones {
    gap: 6px;
  }
  :host([compact]) .zone {
    padding: 7px 14px;
    gap: 5px;
  }
  :host([compact]) .zone theater-control-slider {
    --tcs-height: 34px;
  }
  :host([compact]) .zb .seg button {
    min-height: 30px;
  }
  :host([compact]) .tv {
    padding: 1px 12px;
  }
  :host([roomy]) .lt-side .lrow {
    height: 56px;
  }
  :host([roomy]) .lt-side .look {
    min-height: 64px;
    padding: 12px 16px;
  }
  :host([roomy]) .lt-side .swatch {
    min-height: 68px;
  }
  :host([roomy]) .lt-side .seg button {
    min-height: 42px;
  }
  :host([compact]) .col {
    gap: 9px;
  }
  :host([compact]) .zone {
    padding: 9px 14px;
    gap: 7px;
  }
  :host([compact]) .zone theater-control-slider {
    --tcs-height: 38px;
  }
  .chipset {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .chip2 {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
  }
  .chip2[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .sheet.glow {
    right: 0;
    bottom: 0;
    width: min(560px, 100%);
    max-height: 86%;
    display: flex;
    flex-direction: column;
    padding: 22px;
  }
  .fxgrid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
    gap: 8px;
    margin: 14px 0;
    overflow-y: auto;
    min-height: 0;
  }
  .fxgrid .key {
    min-height: 48px;
    padding: 0 10px;
    font-size: 14px;
    overflow-wrap: anywhere;
  }
  .pill.duo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .pill.duo i {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  }
  .pill.duo i + i {
    margin-left: -10px;
    margin-right: 2px;
  }
  .duo-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 14px 0 4px;
  }
  .duo-row button {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1.5px solid transparent;
    background: rgba(255, 255, 255, 0.06);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .duo-row button[aria-pressed='true'] {
    border-color: var(--tc-text, #eeeae4);
  }
  .duo-row i {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
  }
  .sheet.glow .grad {
    margin-top: 14px;
  }
  .sheet.glow .grad small {
    display: block;
    margin-bottom: 6px;
    opacity: 0.7;
  }
  .sheet.house {
    right: 0;
    top: 64px;
    width: min(520px, 100%);
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 22px;
  }
  .qm {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .qm .key {
    min-height: 54px;
    justify-content: flex-start;
    text-align: left;
    padding: 0 16px;
  }
  @media (max-width: 760px) {
    .pill-t {
      display: none;
    }
    .qm {
      grid-template-columns: 1fr;
    }
  }
`,bn=E`
  .root.tab.set {
    grid-template-areas: 'top' 'a' 'b';
  }
  .nav {
    grid-area: a;
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .nav button {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 12px;
    font-size: 15.5px;
    font-weight: 550;
    color: var(--ink-2);
    text-align: left;
    white-space: nowrap;
  }
  .nav button[aria-current='true'] {
    background: var(--key-2);
    color: var(--ink);
  }
  .content {
    grid-area: b;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .crumb {
    font-size: 14.5px;
    color: var(--ink-2);
  }
  h2.pt {
    margin: 2px 0 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 26px;
    line-height: 1.1;
  }
  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
  }
  .cardx {
    border-radius: 16px;
    background: var(--key);
    padding: 4px 16px;
  }
  .cardx > .ct {
    display: block;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--ink-2);
    padding: 12px 0 6px;
  }
  .sr {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 52px;
    border-top: 1px solid var(--rule);
    padding: 6px 0;
  }
  .cardx > .sr:first-child,
  .ct + .sr {
    border-top: 0;
  }
  .sr .t {
    flex: 1;
    min-width: 0;
  }
  .sr .t b {
    display: block;
    font-size: 15px;
    font-weight: 550;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sr .t small {
    display: block;
    font-size: 12.5px;
    color: var(--ink-2);
    line-height: 1.3;
  }
  .ctl {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .val {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 38px;
    min-width: 44px;
    padding: 0 14px;
    border-radius: 10px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 550;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    max-width: 240px;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: transform 0.12s;
  }
  .val:active {
    transform: scale(0.96);
  }
  .val.go {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .val.red {
    color: #ff8f86;
    box-shadow: inset 0 0 0 1px rgba(255, 143, 134, 0.45);
  }
  .val.sq {
    padding: 0;
    width: 38px;
  }
  .val:disabled {
    opacity: 0.4;
  }
  .num2 {
    min-width: 76px;
    text-align: center;
    font-size: 15px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
    background: #5b5750;
  }
  .dot.g {
    background: #7fd1a6;
  }
  .dot.o {
    background: var(--lamp);
  }
  .dot.r {
    background: #ff8f86;
  }
  mark {
    background: rgba(255, 184, 102, 0.28);
    color: inherit;
    border-radius: 3px;
  }
  .foot {
    position: sticky;
    bottom: 0;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    align-items: center;
    padding: 12px 0 2px;
    margin-top: auto;
    background: #000;
  }
  .foot .key {
    min-width: 130px;
  }
  .sl2 {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .slist {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .slist button {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 12px;
    background: var(--key);
    font-size: 15.5px;
    font-weight: 550;
    text-align: left;
  }
  .slist button[aria-current='true'] {
    background: var(--velvet-deep);
    box-shadow: inset 0 0 0 1px var(--velvet-line);
  }
  .slist button.add {
    background: none;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .mini-sl {
    width: 170px;
    --tcs-height: 36px;
    --tcs-radius: 9px;
    --tcs-track: var(--key-2);
    --tcs-fill: rgba(var(--lamp-rgb), 0.22);
    --tcs-edge: var(--lamp);
  }
  .mini-sl .bar-label {
    justify-content: flex-end;
    padding: 0 12px;
    font-size: 13.5px;
  }
  .sws {
    display: flex;
    gap: 6px;
  }
  .sws button {
    width: 30px;
    height: 30px;
    border-radius: 50%;
  }
  .sws button[aria-pressed='true'] {
    box-shadow: 0 0 0 2px #171512, 0 0 0 4px var(--ink);
  }
  .chipset {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .big-sheet {
    position: absolute;
    inset: 0;
    z-index: 12;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #000;
    animation: rise 0.16s ease-out;
  }
  .rowf {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .chip2 {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 15px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 14px;
    font-weight: 500;
  }
  .chip2[aria-pressed='true'] {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
  }
  .chip2 i {
    font-style: normal;
    opacity: 0.6;
  }
  .rowf .field {
    flex: 1;
    min-width: 160px;
    min-height: 40px;
    border-radius: 999px;
    font-size: 14px;
  }
  .list {
    flex: 1;
    min-height: 120px;
    overflow-y: auto;
    border-radius: 16px;
    background: var(--key);
    scrollbar-width: thin;
  }
  .li {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 52px;
    padding: 0 16px;
    border-top: 1px solid var(--rule);
    text-align: left;
  }
  .li:first-child {
    border-top: 0;
  }
  .li.hd {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #1d1b18;
  }
  .li .nm {
    flex: 1;
    min-width: 0;
    font-size: 15.5px;
    font-weight: 550;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .li small {
    font-size: 13px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .cb {
    width: 24px;
    height: 24px;
    border-radius: 7px;
    box-shadow: inset 0 0 0 1.6px var(--rule-2);
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: transparent;
  }
  .cb.on {
    background: var(--lamp);
    box-shadow: none;
    color: #0a0a0a;
  }
  .flash {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    font-size: 13.5px;
    font-weight: 550;
    white-space: nowrap;
  }
  .flash.on {
    background: var(--lamp);
    color: #0a0a0a;
    box-shadow: none;
  }
  .two {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    flex: 1;
    min-height: 0;
  }
  .two .panel {
    min-height: 320px;
    padding: 10px;
    display: flex;
  }
  .two .panel svg {
    width: 100%;
    height: 100%;
    max-height: 520px;
    margin: auto;
  }
  .two .spot {
    cursor: pointer;
  }
  .bigname {
    font-family: var(--display);
    font-size: 28px;
    font-weight: 500;
    line-height: 1.1;
    margin: 4px 0 14px;
  }
  .prog2 {
    height: 6px;
    border-radius: 3px;
    background: var(--key-2);
    overflow: hidden;
  }
  .prog2 i {
    display: block;
    height: 100%;
    background: var(--lamp);
    transition: width 0.3s;
  }
  .un {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .un span {
    font-size: 13px;
    padding: 6px 11px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .un span.fl {
    box-shadow: inset 0 0 0 1.5px var(--lamp);
    color: var(--lamp);
  }
  textarea.field {
    min-height: 180px;
    padding: 12px 14px;
    font-family: ui-monospace, Menlo, monospace;
    font-size: 12.5px;
    line-height: 1.45;
    resize: none;
  }
  .lockscreen {
    grid-area: b;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 14px;
  }
  @container tcc (min-width: 620px) {
    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .two {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    }
    .sl2 {
      grid-template-columns: 220px minmax(0, 1fr);
    }
  }
  @container tcc (min-width: 900px) {
    .root.tab.set {
      grid-template-columns: 208px minmax(0, 1fr);
      grid-template-areas: 'top top' 'a b';
    }
    .nav {
      flex-direction: column;
      gap: 4px;
      overflow: visible;
    }
    .lockscreen {
      grid-column: 1 / -1;
    }
  }
  .tag {
    font-size: 12px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
    white-space: nowrap;
  }
  .find {
    flex: 0 0 170px;
    width: 170px;
    min-height: 44px;
    font-size: 15px;
  }
  .sr {
    flex-wrap: wrap;
  }
  .sr .t {
    flex: 1 1 150px;
  }
  .sr .ctl {
    flex-wrap: wrap;
    justify-content: flex-end;
    margin-left: auto;
    flex-shrink: 1;
  }
  @container tcc (min-width: 900px) {
    .find {
      flex: none;
      width: 100%;
      margin-bottom: 8px;
    }
  }
  .hit {
    animation: hit 1.8s ease-out;
    border-radius: 10px;
  }
  @keyframes hit {
    0%,
    40% {
      background: rgba(255, 184, 102, 0.22);
    }
  }
  .where {
    font-size: 12.5px;
    color: var(--ink-2);
    white-space: nowrap;
  }
  .steps {
    margin: 0;
    padding-left: 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 15px;
    line-height: 1.4;
  }
  .steps b {
    font-weight: 600;
  }
  .listed {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
  .sheet .scroll {
    max-height: min(52vh, 460px);
    overflow-y: auto;
  }
`;function vn(n,t){return new Promise(e=>{let s=new Image;s.crossOrigin="anonymous",s.onload=()=>{try{let o=document.createElement("canvas");o.width=o.height=32;let a=o.getContext("2d");a.drawImage(s,0,0,32,32),e(ea(a.getImageData(0,0,32,32).data,32,t))}catch{e(null)}},s.onerror=()=>e(null),s.src=n})}function ea(n,t,e){let s=Array.from({length:12},()=>({w:0,r:0,g:0,b:0,x:0}));for(let r=0;r<n.length;r+=4){let l=n[r],c=n[r+1],d=n[r+2],p=Math.max(l,c,d),g=Math.min(l,c,d),m=p?(p-g)/p:0;if(m<.25||p<50)continue;let u=p===l?(c-d)/(p-g)%6:p===c?(d-l)/(p-g)+2:(l-c)/(p-g)+4;u=(u*60+360)%360;let b=m*m*(p/255),_=s[Math.floor(u/(360/12))%12];_.w+=b,_.r+=l*b,_.g+=c*b,_.b+=d*b,_.x+=r/4%t/(t-1)*b}let i=s.map((r,l)=>({...r,i:l})).filter(r=>r.w>0).sort((r,l)=>l.w-r.w);if(!i.length)return null;let o=(r,l)=>Math.min(Math.abs(r-l),12-Math.abs(r-l))>=2,a=[];for(let r of i){if(a.length>=e||r.w<i[0].w*.12)break;a.every(l=>o(l.i,r.i))&&a.push(r)}return a.map(r=>({rgb:[r.r/r.w,r.g/r.w,r.b/r.w],x:r.x/r.w})).sort((r,l)=>r.x-l.x).map(r=>r.rgb)}function wn(n,t){return n.length?n.length===1?Array.from({length:t},()=>n[0]):Array.from({length:t},(e,s)=>{let i=(s+.5)/t*n.length-.5,o=Math.max(0,Math.min(n.length-1,Math.floor(i))),a=Math.min(n.length-1,o+1),r=Math.max(0,Math.min(1,i-o));return n[o].map((l,c)=>l+(n[a][c]-l)*r)}):[]}function yn([n,t]){let e=t/100,s=e*(1-Math.abs(n/60%2-1)),i=1-e,[o,a,r]=n<60?[e,s,0]:n<120?[s,e,0]:n<180?[0,e,s]:n<240?[0,s,e]:n<300?[s,0,e]:[e,0,s];return[(o+i)*255,(a+i)*255,(r+i)*255]}var Bt=["left","center","right"],xn={all:"All",left:"Left",center:"Center",right:"Right"},Vs=n=>[1,2,3,4].map(t=>`light.theater_ceiling_${n}${t}`),qt={title:"Theater",entities:{player:"media_player.theater_apple_tv",projector:"media_player.theater_projector",follow:"input_boolean.theater_follow_movie",play_level:"input_number.theater_follow_play",pause_level:"input_number.theater_follow_pause",fade:"input_number.theater_follow_fade"},ceiling:{left:Vs("l"),center:Vs("c"),right:Vs("r")},sconces:{wall:"light.theater_sconces",entry:"light.theater_entry_sconces"},room:{sconces_left:3,sconces_right:2},screen_side:1,colors:[{name:"Warm white",color:{k:2700}},{name:"Candle",color:{k:2200}},{name:"Amber",color:{hs:[30,92]}},{name:"Velvet red",color:{hs:[350,85]}},{name:"Night blue",color:{hs:[228,78]}}],looks:[{id:"bright",name:"Bright",detail:"Everything at full",levels:{left:100,center:100,right:100,wall:100,entry:100},color:{k:2700}},{id:"dim",name:"Dim",detail:"Soft, for talking",levels:{left:30,center:30,right:30,wall:40,entry:40},color:{k:2700}},{id:"movie",name:"Movie",detail:"Sconces low, ceiling off",levels:{left:0,center:0,right:0,wall:15,entry:10},color:{k:2700}},{id:"intermission",name:"Intermission",detail:"Halfway up",levels:{left:40,center:40,right:40,wall:60,entry:60},color:{k:2700}},{id:"cleanup",name:"Clean-up",detail:"Full, cool white",levels:{left:100,center:100,right:100,wall:100,entry:100},color:{k:5e3}},{id:"off",name:"Off",detail:"All lights out",levels:{left:0,center:0,right:0,wall:0,entry:0}}]},me=n=>Array.isArray(n)?n:n?[n]:[],Fs=n=>n?{...n.k?{color_temp_kelvin:n.k}:{hs_color:n.hs},...n.b?{brightness_pct:n.b}:{}}:{},sa=[["Crimson",[355,100],30],["Ember",[16,100],30],["Forest",[132,100],22],["Teal",[178,100],22],["Midnight",[238,100],22],["Violet",[272,100],28],["Wine",[325,100],26]],Qt=n=>n?n.k?n.k<=2300?"#ffb866":n.k<=3e3?"#ffd9a8":n.k<=4200?"#fff0dc":"#dfe9ff":`hsl(${n.hs[0]} 100% ${100-n.hs[1]/2}%)`:"#ffb866",Hs=(n,t,e)=>{n/=255,t/=255,e/=255;let s=Math.max(n,t,e),i=s-Math.min(n,t,e),o=0;return i&&(s===n?o=(t-e)/i%6:s===t?o=(e-n)/i+2:o=(n-t)/i+4,o=(o*60+360)%360),[Math.round(o),Math.round(s?i/s*100:0)]},ge=class extends z{static getStubConfig(){return{}}constructor(){super(),this._notes=new J(this),this._config=qt,this._col="all",this._target="both",this._glowSel="all",this._sheet=null,this._swatch=null,this._pick={hs:[170,75]},this._sec="levels",this._sel=[],this._planOpen=!1,this.setConfig({})}setConfig(t){let e=t||{};this._config={...qt,...e,entities:{...qt.entities,...e.entities||{}},ceiling:{...qt.ceiling,...e.ceiling||{}},sconces:{...qt.sconces,...e.sconces||{}},room:{...qt.room,...e.room||{}}};let s=this._config;this._ids={left:me(s.ceiling.left),center:me(s.ceiling.center),right:me(s.ceiling.right),wall:me(s.sconces.wall),entry:me(s.sconces.entry),glow:[]},this._baseIds=this._ids;try{let i=this._ids;localStorage.setItem("tcc:base:lighting",JSON.stringify({columns:{left:i.left,center:i.center,right:i.right},wall:i.wall,entry:i.entry,screenSide:Number(s.screen_side)||1}))}catch{}this._rewatch()}_rewatch(){let t=this._config,e=(this._custom||[]).flatMap(a=>a.ids);this._auto=this._hass?dt(this._hass):void 0;let s=t.entities,i=this._auto?[s.player,s.projector,this._auto]:Object.values(s);this._unsetLights=!Object.values(this._ids).flat().length;let o=this._hass&&this._stg&&this._ids.glow.length?this._glowParts().filter(a=>a.seg).map(a=>a.id):[];this._watched=[...i,...Object.values(this._ids).flat(),...o,...e,...this._xtIds||[],"sun.sun"].filter(Boolean),this._sig=[]}_settingsChanged(t){this._xtIds=q(t,"lighting").flatMap(i=>i.ids);let e=t.legacy?t.saved.lighting||{}:t.lighting;t.legacy||(this._config={...this._config,entities:{player:t.entities.player,projector:t.entities.projector}}),this._ids={left:e.columns?t.lighting.columns.left:this._baseIds.left,center:e.columns?t.lighting.columns.center:this._baseIds.center,right:e.columns?t.lighting.columns.right:this._baseIds.right,wall:e.wall?t.lighting.wall:this._baseIds.wall,entry:e.entry?t.lighting.entry:this._baseIds.entry,glow:(t.lighting.glow||[]).filter(Boolean)},this._glowSel!=="all"&&!this._ids.glow.includes(this._glowSel)&&(this._glowSel="all"),this._custom=t.lighting.custom||[];let s=this._allIds();this._sel.some(i=>!s.includes(i))&&this._setSel(this._sel.filter(i=>s.includes(i))),this._rewatch()}_one(t){let e=this._st(t);if(!e||e.state!=="on")return 0;let s=e.attributes.brightness;return s==null?100:Math.max(1,Math.round(s/255*100))}_pct(t){let e=t.filter(i=>this._st(i)),s=e.length?Math.round(e.reduce((i,o)=>i+this._one(o),0)/e.length):0;return this._optGet(t.join(),s)}_ok(t){return t.some(e=>this._up(this._st(e)))}_ceilingIds(t=this._col){return t==="all"?[...this._ids.left,...this._ids.center,...this._ids.right]:this._ids[t]}_allIds(){return Object.values(this._ids).flat()}_set(t,e,s={}){t.length&&(e<=0?this._call("light","turn_off",{entity_id:t,...s.transition?{transition:s.transition}:{}}):this._call("light","turn_on",{entity_id:t,brightness_pct:e,...s}))}_slide(t,e,s){let i=t.join();this._optSet(i,e);let o=this._ceilingIds("all").join();i===o?Bt.forEach(a=>this._optSet(this._ids[a].join(),e)):this._opt.delete(o),s?(this._flush(i),this._set(t,e),this._check(t,e>0,"Those lights")):this._throttle(i,()=>this._set(t,e))}_toggle(t,e){this._haptic();let s=this._pct(t)>0;this._opt.delete(t.join()),this._call("light",s?"turn_off":"turn_on",{entity_id:t}),this._check(t,!s,e,()=>this._toggle(t,e))}_check(t,e,s,i){let o=t.find(a=>this._st(a));o&&this._expect(o,a=>a.state==="on"===e,s,i)}_colorOf(t){let e=this._st(t);if(!e||e.state!=="on")return null;let s=e.attributes,i=s.brightness?{b:Math.max(1,Math.round(s.brightness/2.55))}:{};return s.color_mode==="color_temp"&&s.color_temp_kelvin?{k:s.color_temp_kelvin,...i}:s.hs_color?{hs:[Math.round(s.hs_color[0]),Math.round(s.hs_color[1])],...i}:null}_cssOf(t){let e=this._st(t),s=e&&e.state==="on"&&e.attributes.rgb_color;return s?`rgb(${s.join(",")})`:Qt(this._colorOf(t))}_looks(){return Array.isArray(this._data.looks)?this._data.looks:this._config.looks}_applyLook(t){this._haptic("medium"),this._lastLook=t.id;let e={transition:1,...Fs(t.color)};Object.entries(this._ids).forEach(([i,o])=>{let a=t.levels?.[i];a==null||!o.length||(this._optSet(o.join(),a),this._set(o,a,a>0?e:{transition:1}))}),this._optSet(this._ceilingIds("all").join(),Math.round((t.levels.left+t.levels.center+t.levels.right)/3));let s=Object.entries(this._ids).find(([i,o])=>o.length&&t.levels?.[i]!=null);s&&this._check(s[1],t.levels[s[0]]>0,`${t.name}`,()=>this._applyLook(t))}_capture(){let t={};Object.entries(this._ids).forEach(([s,i])=>t[s]=this._pct(i));let e=this._allIds().find(s=>this._colorOf(s));return{levels:t,color:e?this._colorOf(e):void 0}}_describe(t){let e=Math.round((t.left+t.center+t.right)/3),s=Math.round((t.wall+t.entry)/2);return!e&&!s?"All lights out":`Ceiling ${e?`${e}%`:"off"}, sconces ${s?`${s}%`:"off"}`}_lookActive(t){return this._unsetLights?!1:Object.entries(this._ids).every(([e,s])=>!s.length||t.levels?.[e]==null||Math.abs(this._pct(s)-t.levels[e])<=1)}async _saveLook(t){if(t=(t||"").trim(),!t)return;let e=this._capture(),s={id:`u${Date.now()}`,name:t,detail:this._describe(e.levels),...e},i=await this._saveData({looks:[...this._looks(),s]});this._sheet=null,i&&this._say(`Saved ${t}`)}async _editLook(t,e){let s=this._looks(),i=s.find(a=>a.id===t);if(!i)return;if(e==="delete")s=s.filter(a=>a.id!==t);else if(e==="update"){let a=this._capture();s=s.map(r=>r.id===t?{...r,...a,detail:this._describe(a.levels)}:r)}else s=s.map(a=>a.id===t?{...a,name:e.name.trim()||a.name}:a);let o=await this._saveData({looks:s});this._sheet=null,o&&this._say(e==="delete"?`Deleted ${i.name}`:e==="update"?`${i.name} now matches the room`:"Saved")}_lookDown(t,e){e.button!==void 0&&e.button!==0||(this._heldAt=0,clearTimeout(this._lookTimer),this._lookTimer=setTimeout(()=>{this._heldAt=Date.now(),this._haptic("medium"),this._sheet={type:"look",look:t,name:t.name}},480))}_lookUp(){clearTimeout(this._lookTimer)}_lookClick(t){let e=this._heldAt&&Date.now()-this._heldAt<1200;this._heldAt=0,!(e||this._sheet)&&this._applyLook(t)}_targetIds(){let t=this._ceilingIds("all"),e=[...this._ids.wall,...this._ids.entry];return this._target==="sel"&&this._sel.length?this._sel:this._target==="ceiling"?t:this._target==="sconces"?e:this._target==="glow"?this._glowIds():[...t,...e,...this._ids.glow]}_glowParts(){let t=this._stg.lighting,e=this._ids.glow,s=this._hass&&this._hass.entities||{},i=(l,c)=>l.localeCompare(c,void 0,{numeric:!0}),o=l=>s[l]&&s[l].device_id,a=(t.glowSeg||[]).filter(l=>this._st(l)),r;return a.length?r=[...a].sort(i).map(l=>({id:l,strip:e.find(c=>o(c)&&o(c)===o(l))||e[0],seg:!0})):r=e.flatMap(l=>{let c=o(l)?Object.keys(s).filter(d=>d!==l&&d.startsWith("light.")&&o(d)===o(l)&&this._st(d)).sort(i):[];return c.length?c.map(d=>({id:d,strip:l,seg:!0})):[{id:l,strip:l,seg:!1}]}),t.glowFlip?r.reverse():r}_glowPlain(t){this._plainAt=this._plainAt||{},t.forEach(e=>this._plainAt[e]=Date.now()),this._posterHold=!0}_partCss(t){if(!t.seg)return this._cssOf(t.id);let e=this._st(t.id),s=e&&e.attributes.rgb_color,i=e&&Date.parse(e.last_updated||0)>((this._plainAt||{})[t.strip]||0);return s&&i?`rgb(${s.join(",")})`:this._cssOf(t.strip)}_glowIds(){return this._glowSel==="all"?this._ids.glow:[this._glowSel]}_glowEffects(){let t=new Set;return this._glowIds().forEach(e=>(this._st(e)?.attributes.effect_list||[]).forEach(s=>t.add(s))),[...t]}_glowEffect(t){this._haptic();let e=this._glowIds(),s=e.filter(i=>this._st(i)?.state!=="on");if(s.length&&this._set(s,40),this._glowPlain(e),t){this._call("light","turn_on",{entity_id:e,effect:t});return}e.forEach(i=>{let o=this._st(i)?.attributes||{},a=(o.effect_list||[]).find(r=>/^(off|none|solid)$/i.test(r));a?this._call("light","turn_on",{entity_id:i,effect:a}):this._call("light","turn_on",{entity_id:i,...o.hs_color?{hs_color:o.hs_color}:{color_temp_kelvin:o.color_temp_kelvin||2700}})})}_glowNow(){return this._glowIds().map(e=>this._st(e)).filter(e=>e&&e.state==="on").map(e=>e.attributes.effect).filter(e=>e&&!/^(off|none|solid)$/i.test(e))[0]||""}_paint(t,e){let s=this._targetIds().filter(i=>this._st(i)?.state==="on");return s.length?(this._glowPlain(s.filter(i=>this._ids.glow.includes(i))),this._call("light","turn_on",{entity_id:s,...Fs(t)}),!0):(e||this._say("Turn those lights on first, then pick a color"),!1)}_openPicker(){let t=this._targetIds().map(i=>[i,this._colorOf(i)]).filter(([,i])=>i);if(!t.length)return this._say("Turn those lights on first, then pick a color");this._swatchBefore=this._swatch,this._swatch="custom";let e=t[0][1],s=Math.round(t.reduce((i,[,o])=>i+(o.b||100),0)/t.length);this._pick={...e.k?{k:e.k}:{hs:e.hs},b:s},this._sheet={type:"color",snap:t}}_pickSet(t){t.b==null&&this._pick&&this._pick.b&&(t={...t,b:this._pick.b}),this._pick=t,this._throttle("pick",()=>this._paint(t,!0),260)}_wheel(t){if(t.type==="pointerdown"){try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this._wheeling=!0}if(!this._wheeling)return;let e=t.currentTarget.getBoundingClientRect(),s=t.clientX-(e.left+e.width/2),i=t.clientY-(e.top+e.height/2),o=(Math.round(Math.atan2(i,s)*180/Math.PI)+360)%360,a=Math.max(8,Math.min(100,Math.round(Math.hypot(s,i)/(e.width/2)/.78*100)));this._pickSet({hs:[o,a]})}_closePicker(t){this._flush("pick"),t?this._paint(this._pick,!0):((this._sheet.snap||[]).forEach(([e,s])=>this._call("light","turn_on",{entity_id:e,...Fs(s)})),this._swatch=this._swatchBefore),this._sheet=null}_screenSide(){this._haptic();let t=Math.max(1,Number(this._stg.saved.lighting?.screenSide??this._config.screen_side)||1),e=Bt.flatMap(s=>this._ids[s].slice(0,t));Bt.forEach(s=>this._opt.delete(this._ids[s].join())),this._opt.delete(this._ceilingIds("all").join()),this._call("light","turn_off",{entity_id:[...e,...this._ids.glow],transition:1}),this._check(e,!1,"The screen-side lights",()=>this._screenSide())}async _followLevel(t,e,s,i){let o=this._stg.lighting.follow,a={...o,[t]:Math.max(s,Math.min(i,o[t]+e))},r=this._data&&this._data.settings||{};if(await this._saveData({settings:{lighting:{...r.lighting||{},follow:a}}}),!B(this._hass))return this._say("Saved, but only an admin login can update the rule");try{await this._hass.callApi("POST",`config/automation/config/${Wt}`,Ve({...N(this._data),entities:{...N(this._data).entities}}))}catch{this._say("Saved, but Home Assistant did not accept the updated rule")}}_num(t,e,s,i){let o=this._config.entities[t],a=this._st(o);if(!a)return;let r=Math.max(s,Math.min(i,Number(a.state)+e));this._call("input_number","set_value",{entity_id:o,value:r})}updated(){this._matchMovie()}async _matchMovie(){if(!this._data.matchMovie||!this._hass)return;let t=this._st(this._config.entities.player),e=t&&t.attributes.entity_picture;if(!(t&&["paused","idle"].includes(t.state)&&t.attributes.media_title&&e)){t&&t.state==="playing"&&(this._matched=null);return}if(this._matched===e){this._poster&&this._poster.pic===e&&this._sendPoster();return}this._matched=e;let i=this._hass.hassUrl?this._hass.hassUrl(e):e,o=await this._artColor(i);if(!o)return;let a=g=>this._st(g)?.state==="on",r=[...this._ids.wall,...this._ids.entry].filter(a),l=this._ids.glow.length&&this._stg.lighting.matchGlow!=="one";if(l||r.push(...this._ids.glow.filter(a)),r.length&&this._call("light","turn_on",{entity_id:r,hs_color:o,transition:2}),!l){this._poster=null;return}let c=await vn(i,2);if(this._matched!==e)return;let d=Number(this._stg.lighting.matchStrength)||70,p=(c&&c.length?c:[]).map(g=>{let m=Hs(g[0],g[1],g[2]);return[m[0],Math.max(d-15,Math.min(d+15,m[1]))]});p.length||p.push(o),p.length<2&&p.push(p[0]),this._poster={pic:e,title:t.attributes.media_title,auto:p},this._posterHold=!1,this.requestUpdate(),this._sendPoster()}_posterColors(){if(this._sheet&&this._sheet.type==="poster")return this._sheet.colors;let t=this._poster&&(this._data.posterColors||{})[this._poster.title];return Array.isArray(t)&&t.length===2?t:this._poster.auto}_posterOwn(){return!!(this._poster&&(this._data.posterColors||{})[this._poster.title])}_posterLive(){let t=this._st(this._config.entities.player);return!!(this._data.matchMovie&&this._poster&&t&&["paused","idle"].includes(t.state)&&t.attributes.entity_picture===this._poster.pic)}async _sendPoster(t){if(!this._poster||this._posterHold&&!t)return;let e=this._glowParts().filter(a=>this._st(a.strip)?.state==="on");if(!e.length)return;let s=this._posterColors(),i=`${this._poster.pic}|${e.map(a=>a.id).join()}|${s.join()}`;if(this._segSent===i)return;this._segSent=i,this._posterHold=!1;let o=e.length===1?[s[0]]:wn(s.map(yn),e.length).map(a=>Hs(a[0],a[1],a[2]).map(Math.round));for(let a=0;a<e.length;a++){if(this._segSent!==i)return;this._call("light","turn_on",{entity_id:e[a].id,hs_color:o[a],...e[a].seg?{}:{transition:1}}),e[a].seg&&await new Promise(r=>setTimeout(r,200))}}_posterOpen(){this._sheet={type:"poster",side:0,colors:this._posterColors().map(t=>[...t])}}_posterEdit(t,e){let s=this._sheet,i=s.colors.map((o,a)=>a===s.side?t:o);this._sheet={...s,colors:i},e&&this._sendPoster(!0)}_posterDone(t){let e=this._sheet,s=this._poster.title,i={...this._data.posterColors||{}},o=!t&&e.colors.join()===this._poster.auto.join();delete i[s],!t&&!o&&(i[s]=e.colors);let a=Object.fromEntries(Object.entries(i).slice(-40));this._sheet=t?{...e,colors:this._poster.auto.map(r=>[...r])}:null,JSON.stringify(a)!==JSON.stringify(this._data.posterColors||{})&&this._saveData({posterColors:a}),this._sendPoster(!0)}_artColor(t){return new Promise(e=>{let s=new Image;s.crossOrigin="anonymous",s.onload=()=>{try{let i=document.createElement("canvas");i.width=i.height=24;let o=i.getContext("2d");o.drawImage(s,0,0,24,24);let a=o.getImageData(0,0,24,24).data,r=0,l=0,c=0,d=0;for(let m=0;m<a.length;m+=4){let u=Math.max(a[m],a[m+1],a[m+2]),b=u?(u-Math.min(a[m],a[m+1],a[m+2]))/u:0,_=b*b*(u/255)+.01;r+=a[m]*_,l+=a[m+1]*_,c+=a[m+2]*_,d+=_}let p=Hs(r/d,l/d,c/d),g=Number(this._stg.lighting.matchStrength)||70;e([p[0],Math.max(g-15,Math.min(g+15,p[1]))])}catch{e(null)}},s.onerror=()=>e(null),s.src=t})}_spots(){let t=this._config.room,e=(r,l,c)=>Array.from({length:r},(d,p)=>r===1?(l+c)/2:l+p*(c-l)/(r-1)),s={left:120,center:210,right:300},i=[];Bt.forEach(r=>e(this._ids[r].length,135,375).forEach((l,c)=>i.push({id:this._ids[r][c],x:s[r],y:l,kind:"ceil",col:r})));let o=(r,l)=>r[Math.min(l,r.length-1)],a=Math.max(0,Number(t.sconces_left)||0);return this._ids.wall.length&&(e(a,130,410).forEach((r,l)=>i.push({id:o(this._ids.wall,l),x:26,y:r,kind:"side"})),e(Math.max(0,Number(t.sconces_right)||0),170,330).forEach((r,l)=>i.push({id:o(this._ids.wall,a+l),x:394,y:r,kind:"side"}))),this._ids.entry.length&&[268,380].forEach((r,l)=>i.push({id:o(this._ids.entry,l),x:r,y:536,kind:"rear"})),i}_setSel(t){this._sel=t,t.length&&this._target!=="sel"?(this._targetBefore=this._target,this._target="sel"):!t.length&&this._target==="sel"&&(this._target=this._targetBefore||"both")}_hit(t){let e=t.currentTarget,s=e.getScreenCTM&&e.getScreenCTM();if(!s)return null;let i=(t.clientX-s.e)/s.a,o=(t.clientY-s.f)/s.d,a=this._ids.glow.length?this._glowParts():[];if(this._ids.glow.length&&o<50&&i>=84&&i<=336)return this._ids.glow.join();let r=null,l=34;return this._spots().forEach(c=>{let d=Math.hypot(c.x-i,c.y-o);d<l&&(l=d,r=c.id)}),r}_planTouch(t){let e=this._drag;if(!t||e.seen.has(t))return;e.seen.add(t);let s=t.split(","),i=this._sel.includes(s[0]);if(e.mode==="add"&&!i)this._setSel([...this._sel,...s]);else if(e.mode==="del"&&i)this._setSel(this._sel.filter(o=>!s.includes(o)));else return;this._haptic()}_planDown(t){if(t.button!==void 0&&t.button!==0)return;let e=this._hit(t);this._drag={mode:e&&this._sel.includes(e.split(",")[0])?"del":"add",seen:new Set,any:!!e};try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this._planTouch(e)}_planMove(t){if(!this._drag)return;let e=this._hit(t);e&&(this._drag.any=!0),this._planTouch(e)}_planUp(t){let e=this._drag;this._drag=null,e&&!e.any&&t.type==="pointerup"&&this._sel.length&&this._setSel([])}render(){if(!this._hass)return f;let t=this._config,e=this._stg,s=e.saved.lighting?.colors?e.lighting.colors:t.colors,i=this._allIds().filter(m=>this._st(m)),o=i.length?i.reduce((m,u)=>m+this._one(u),0)/i.length/100:0,a=i.some(m=>this._st(m).state==="on"),r=this._ceilingIds(),l=this._pct(r);this._hass&&dt(this._hass)!==this._auto&&this._rewatch();let c=this._auto||t.entities.follow,d=this._st(c),p=this._watched.filter(m=>!this._hass.states[m]).length,g=(m,u,b)=>{let _=this._pct(u),w=this._ok(u),y=u.filter(x=>this._one(x)>0).length,v=u.length>2&&y>0&&y<u.length&&!this._opt.has(u.join());return h`<div class="lrow">
        <theater-control-slider
          label=${`${m} brightness`}
          value-text=${`${_}%`}
          .min=${0}
          .max=${100}
          .step=${1}
          .value=${_}
          .disabled=${!w}
          @slide=${x=>this._slide(u,x.detail.value,!1)}
          @commit=${x=>this._slide(u,x.detail.value,!0)}
        >
          <div class="bar-label ${_>0?"lit":""}"><span>${m}</span><span>${u.some(x=>this._st(x))?w?v?`${y} of ${u.length} on`:_>0?`${_}%`:"Off":"Offline":"Not chosen"}</span></div>
        </theater-control-slider>
        <button class="toggle lamp" aria-label=${`${b} on or off`} aria-pressed=${_>0} ?disabled=${!w} @click=${()=>this._toggle(u,b)}>${k.bulb(22)}</button>
      </div>`};return h`
      <div class="root tab" style="--house:${o.toFixed(3)};${this._dim()}">
        <header class="top">
          <div class="brand">
            <h1>Lighting</h1>
            <span class="mode">${e.display.title||t.title}${this._unsetLights?h`<span style="color:var(--lamp);margin-left:10px">No lights chosen yet. Add them in Settings, Lighting.</span>`:p?h`<span style="color:var(--lamp);margin-left:10px">${p} not answering</span>`:f}</span>
          </div>
          <div class="top-right">
            ${zt(this,"lighting")}
            <span class="clock">${this._clock()}</span>
            <button
              class="switch"
              role="switch"
              aria-label="All theater lights"
              aria-checked=${a}
              @click=${()=>{this._haptic("medium"),this._opt.clear(),this._call("light",a?"turn_off":"turn_on",{entity_id:this._allIds(),transition:1})}}
            ></button>
          </div>
        </header>

        ${this._renderStrip()}
        <section class="panel plan-wrap ${this._planOpen?"open":""}" aria-label="Room plan">
          ${this._renderPlan()}
          ${this._renderSelBar()}
        </section>

        <section class="col lt-side" aria-label="Lighting controls">
          <div class="seg lt-tabs" role="tablist" aria-label="Lighting sections">
            ${[["looks","Looks"],["levels","Levels"],["color","Color"]].map(([m,u])=>h`<button role="tab" aria-selected=${this._sec===m} aria-pressed=${this._sec===m} @click=${()=>this._sec=m}>${u}</button>`)}
          </div>

          <div class="sec ${this._sec==="looks"?"cur":""}" role="group" aria-label="Looks">
            <div class="head">
              <span class="label"><span class="sec-name">Looks</span><span class="hintline">Hold one to rename, update or delete</span></span>
              <button class="pill" @click=${()=>this._sheet={type:"save",name:""}}>Save current as a look</button>
            </div>
            <div class="looks">
              ${this._looks().map(m=>h`<button
                  class="look"
                  aria-pressed=${this._lookActive(m)}
                  @pointerdown=${u=>this._lookDown(m,u)}
                  @pointerup=${this._lookUp}
                  @pointerleave=${this._lookUp}
                  @pointercancel=${this._lookUp}
                  @contextmenu=${u=>u.preventDefault()}
                  @click=${()=>this._lookClick(m)}
                >
                  <b>${m.name}</b><small>${m.detail||""}</small>
                </button>`)}
            </div>
          </div>

          <div class="sec ${this._sec==="levels"?"cur":""}" role="group" aria-label="Levels">
            <div class="head">
              <span class="label"><span class="sec-name">Levels</span>${this._lookLine()}</span>
              <span style="display:flex;gap:8px">${this._ids.glow.length?h`<button class="pill" aria-haspopup="dialog" @click=${()=>this._sheet={type:"glow"}}>Glow effects</button>`:f}<button class="pill" @click=${this._screenSide}>Screen side off</button></span>
            </div>
            ${g(this._col==="all"?"Ceiling":`Ceiling, ${xn[this._col].toLowerCase()} column`,r,"The ceiling lights")}
            <div class="seg" role="group" aria-label="Ceiling column">
              ${["all",...Bt].map(m=>h`<button aria-pressed=${this._col===m} @click=${()=>this._col=m}>${xn[m]}</button>`)}
            </div>
            ${this._ids.wall.length?g("Wall sconces",this._ids.wall,"The wall sconces"):f} ${this._ids.entry.length?g("Entry sconces",this._ids.entry,"The entry sconces"):f}
            ${this._ids.glow.length?g(this._glowNow()?`Screen glow, ${this._glowNow()}`:"Screen glow",this._ids.glow,"The screen glow"):f}
            ${(this._custom||[]).filter(m=>m.ids.length).map(m=>g(m.name,m.ids,m.name))}
          </div>

          <div class="sec ${this._sec==="color"?"cur":""}" role="group" aria-label="Color">
            <div class="head">
              <span class="label"><span class="sec-name">Color</span><span class="hintline">Applies to</span></span>
              <div class="seg mini" role="group" aria-label="Color applies to">
                ${[...this._sel.length?[["sel","Selected"]]:[],["ceiling","Ceiling"],["sconces","Sconces"],...this._ids.glow.length?[["glow","Glow"]]:[],["both",this._ids.glow.length?"All, matched":"Both, matched"]].map(([m,u])=>h`<button aria-pressed=${this._target===m} @click=${()=>this._target=m}>${u}</button>`)}
              </div>
            </div>
            <div class="swatches">
              ${s.map(m=>h`<button
                  class="swatch"
                  aria-label=${m.name}
                  aria-pressed=${this._swatch===m.name}
                  @click=${()=>{this._haptic(),this._paint(m.color)&&(this._swatch=m.name)}}
                >
                  <i style="background:${Qt(m.color)}"></i><span>${m.name}</span>
                </button>`)}
              <button class="swatch" aria-label="Custom color" aria-pressed=${this._swatch==="custom"} @click=${this._openPicker}>
                <i style="background:conic-gradient(#f44,#fc3,#4d4,#3cc,#46f,#c4f,#f44)"></i><span>Custom</span>
              </button>
            </div>
          </div>

          <div class="rule"></div>
          <div class="follow">
            <div><b>Follow the movie</b><small>Lights change when you play or pause</small></div>
            <div style="display:flex;gap:12px;align-items:center">
              <button class="pill" @click=${()=>this._sheet={type:"levels"}}>Levels</button>
              <button class="switch" role="switch" aria-label="Follow the movie" aria-checked=${!!d&&d.state==="on"} ?disabled=${!d} @click=${()=>this._call(c.split(".")[0],"toggle",{entity_id:c})}></button>
            </div>
          </div>
          <div class="follow">
            <div><b>Match the movie</b><small>${this._ids.glow.length?"Before it starts, sconces and glow take the poster's colors":"Before it starts, the sconces take the poster's color"}</small></div>
            ${this._posterLive()&&this._stg.lighting.matchGlow!=="one"&&this._ids.glow.length?h`<button class="pill duo" aria-haspopup="dialog" aria-label="Poster colors" @click=${()=>this._posterOpen()}>${this._posterColors().map(m=>h`<i style="background:${Qt({hs:m})}"></i>`)}Colors</button>`:f}
            <button
              class="switch"
              role="switch"
              aria-label="Match the movie"
              aria-checked=${!!this._data.matchMovie}
              @click=${()=>{this._matched=null,this._segSent=null,this._posterHold=!1,this._saveData({matchMovie:!this._data.matchMovie})}}
            ></button>
          </div>
          ${this._renderSheet()}
        </section>
        ${jt(this,"lighting")} ${this._renderToast()} ${this._notes.render()}
      </div>
    `}_lookLine(){let t=this._looks(),e=t.find(i=>this._lookActive(i)),s=e||t.find(i=>i.id===this._lastLook);return s?h`<span class="hintline">Look now: <b style="color:var(--lamp);font-weight:600">${s.name}</b>${e?"":", changed"}</span>`:f}_renderSelBar(){let t=this._sel,e=this._ids.glow.length>1&&this._ids.glow.every(o=>t.includes(o)),s=t.length-(e?this._ids.glow.length-1:0);if(!s)return h`<div class="selbar tip"><span>Tap a light, or drag across several, to set them together</span>${this._planOpen?h`<button class="pill" @click=${()=>this._planOpen=!1}>Done</button>`:f}</div>`;let i=this._pct(t);return h`<div class="selbar">
      <b>${s} ${s===1?"light":"lights"} selected</b>
      <theater-control-slider
        label="Brightness of the selected lights"
        value-text=${`${i}%`}
        .min=${0}
        .max=${100}
        .step=${1}
        .value=${i}
        @slide=${o=>this._slide(t,o.detail.value,!1)}
        @commit=${o=>this._slide(t,o.detail.value,!0)}
      >
        <div class="bar-label lit"><span></span><span>${i>0?`${i}%`:"Off"}</span></div>
      </theater-control-slider>
      <button class="pill" @click=${()=>this._setSel([])}>Clear</button>
      ${this._planOpen?h`<button class="pill" @click=${()=>this._planOpen=!1}>Done</button>`:f}
    </div>`}_renderStrip(){let t="rgba(238,234,228,.45)",e=a=>30+(a-110)/430*236,s=a=>70-(a-26)/368*64,i=this._ids.glow.length?this._glowParts():[],o=this._isOn(this._st(this._config.entities.projector));return h`<button class="plan-strip" aria-label="Room plan. Tap to open the full plan." @click=${()=>this._planOpen=!0}>
      <svg aria-hidden="true" viewBox="0 0 276 76" fill="none">
        <rect x="6" y="6" width="264" height="64" rx="3" stroke="rgba(238,234,228,.34)" stroke-width="1.4" />
        ${i.map((a,r)=>{let l=44/i.length,c=this._one(a.strip);return $`<rect x="11" y=${60-(r+1)*l+.5} width="5" height=${Math.max(1.5,l-1)} rx="2" fill=${c>0?this._partCss(a):"none"} stroke=${c>0?"none":t} stroke-width="1"/>`})}
        <path d="M22 16v44" stroke=${o?"#dde6fa":"rgba(238,234,228,.34)"} stroke-width="3" stroke-linecap="round" />
        ${this._spots().map(a=>{let r=this._one(a.id),l=r>0?this._cssOf(a.id):"none",c=r>0?"none":t,d=e(a.y),p=s(a.x);return a.kind==="ceil"?$`<circle cx=${d} cy=${p} r="5" fill=${l} stroke=${c} stroke-width="1.4"/>`:a.kind==="side"?$`<rect x=${d-8} y=${p-3} width="16" height="6" rx="3" fill=${r>0?l:"#0a0a0a"} stroke=${c} stroke-width="1.2"/>`:$`<rect x="267" y=${p-6} width="6" height="12" rx="3" fill=${r>0?l:"#0a0a0a"} stroke=${c} stroke-width="1.2"/>`})}
      </svg>
      <span>${k.expand(22)}Room</span>
    </button>`}_renderPlan(){let t="rgba(238,234,228,.32)",e=this._isOn(this._st(this._config.entities.projector)),s=c=>this._sel.includes(c),i=(c,d,p)=>{let g=this._st(c),m=this._one(c)/100,u=13,b=2*Math.PI*u,_=this._cssOf(c),w=s(c)?$`<circle cx=${d} cy=${p} r="21" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>`:f;return this._stg.display.plan==="dots"?$`${w}<circle cx=${d} cy=${p} r="9" fill=${m>0?_:"none"} opacity=${m>0?(.3+.7*m).toFixed(2):1} stroke=${m>0?"none":t} stroke-width="2"/>`:$`${w}<circle cx=${d} cy=${p} r=${u} fill="none" stroke=${g&&!this._up(g)?"rgba(255,143,134,.7)":t} stroke-width="2.4"/>
        ${m>0?$`<circle cx=${d} cy=${p} r=${u} fill="none" stroke=${_} stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${(b*m).toFixed(1)} ${b.toFixed(1)}" transform="rotate(-90 ${d} ${p})"/>
              <circle cx=${d} cy=${p} r="6" fill=${_} opacity=${(.35+.65*m).toFixed(2)}/>`:f}`},o=c=>{let d=this._one(c.id)/100,p=this._cssOf(c.id),g=34,m=Math.max(0,g*d-3),u=c.kind==="side",b=u?c.x-5:c.x,_=u?c.y:c.y-5;return $`${s(c.id)?u?$`<rect x=${b-6} y=${_-g/2-6} width="22" height=${g+12} rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>`:$`<rect x=${b-g/2-6} y=${_-6} width=${g+12} height="22" rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>`:f}
        ${u?$`<rect x=${b} y=${_-g/2} width="10" height=${g} rx="4" fill="#0b0b0b" stroke=${t} stroke-width="1.6"/><rect x=${b+1.5} y=${_+g/2-1.5-m} width="7" height=${m} rx="2.5" fill=${p}/>`:$`<rect x=${b-g/2} y=${_} width=${g} height="10" rx="4" fill="#0b0b0b" stroke=${t} stroke-width="1.6"/><rect x=${b-g/2+1.5} y=${_+1.5} width=${m} height="7" rx="2.5" fill=${p}/>`}`},a=this._spots(),r=this._ids.glow.length?this._glowParts():[],l={left:120,center:210,right:300};return $`<svg viewBox="0 0 420 560" role="img" aria-label=${`Room plan. ${this._sel.length?`${this._sel.length} selected.`:""} Tap a light or drag across several to select them.`}
      @pointerdown=${this._planDown} @pointermove=${this._planMove} @pointerup=${this._planUp} @pointercancel=${this._planUp}>
      <path d="M288 536H26V26h368v510h-34" fill="none" stroke="rgba(238,234,228,.32)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${r.map((c,d,p)=>{let g=this._one(c.strip)/100,m=p.length>8?1:2,u=244/p.length,b=88+d*u;return $`<rect x=${b+m} y="32" width=${Math.max(2,u-m*2)} height="9" rx=${Math.min(4.5,(u-m*2)/2)} fill=${g>0?this._partCss(c):"none"} opacity=${g>0?(.35+.65*g).toFixed(2):1} stroke=${g>0?"none":t} stroke-width="1.4"/>`})}
      ${this._ids.glow.some(s)?$`<rect x="82" y="26" width="256" height="21" rx="9" fill="none" stroke="#eeeae4" stroke-width="1.8" stroke-dasharray="4 5"/>`:f}
      <path d="M96 56h228" stroke=${e?"#dde6fa":"rgba(238,234,228,.34)"} stroke-width="5" stroke-linecap="round"/>
      <text x="210" y="82" text-anchor="middle" font-size="13.5" fill="#c9c3b9">Screen</text>
      <rect x="130" y="420" width="160" height="46" rx="10" fill="none" stroke="rgba(238,234,228,.24)" stroke-width="1.4"/>
      <rect x="130" y="466" width="160" height="12" rx="5" fill="none" stroke="rgba(238,234,228,.24)" stroke-width="1.4"/>
      ${Bt.map(c=>this._col===c?$`<rect x=${l[c]-30} y="102" width="60" height="306" rx="30" fill="none" stroke="rgba(238,234,228,.4)" stroke-width="1.2"/>`:f)}
      ${a.map(c=>c.kind==="ceil"?i(c.id,c.x,c.y):o(c))}
    </svg>`}_renderSheet(){let t=this._sheet;if(!t)return f;let e=()=>this._sheet=null;if(t.type==="color"){let i=this._pick.hs||[40,0],o=this._pick.k,a=i[0]*Math.PI/180,r=o?0:i[1]/2*.78,l=this._pick.b||100,c=Qt(this._pick),d=`hsl(${i[0]} 100% 50%)`;return h`<div class="veil2" @click=${()=>this._closePicker(!1)}></div>
        <div class="sheet cp" role="dialog" aria-label="Custom color">
          <div class="wheel" @pointerdown=${this._wheel} @pointermove=${this._wheel} @pointerup=${()=>this._wheeling=!1} @pointercancel=${()=>this._wheeling=!1}>
            <i style="left:${50+Math.cos(a)*r}%;top:${50+Math.sin(a)*r}%;background:${Qt(this._pick)}"></i>
          </div>
          <div class="cpr">
            <p class="sheet-title" style="margin:0">Custom color</p>
            <div class="grad">
              <small>Color strength</small>
              <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,${d})" .min=${8} .max=${100} .step=${1} .value=${o?8:i[1]}
                @slide=${p=>this._pickSet({hs:[i[0],p.detail.value]})} @commit=${p=>this._pickSet({hs:[i[0],p.detail.value]})}></theater-control-slider>
            </div>
            <div class="grad">
              <small>Brightness, ${l}%. Low with full strength gives deep colors</small>
              <theater-control-slider label="Brightness" style="--tcs-track:linear-gradient(90deg,#000,${c})" .min=${1} .max=${100} .step=${1} .value=${l}
                @slide=${p=>this._pickSet({...o?{k:o}:{hs:i},b:p.detail.value})} @commit=${p=>this._pickSet({...o?{k:o}:{hs:i},b:p.detail.value})}></theater-control-slider>
            </div>
            <div class="grad">
              <small>Deep colors</small>
              <div class="deep">${sa.map(([p,g,m])=>h`<button aria-label=${p} title=${p} aria-pressed=${!o&&i[0]===g[0]&&i[1]===100&&l===m} style="background:hsl(${g[0]} 100% ${Math.round(14+m/2.2)}%)" @click=${()=>this._pickSet({hs:g,b:m})}></button>`)}</div>
            </div>
            <div class="grad">
              <small>Or plain white, warm to cool</small>
              <theater-control-slider label="White temperature" style="--tcs-track:linear-gradient(90deg,#ffb866,#fff3e0,#d6e4ff);${o?"":"--tcs-edge:rgba(255,255,255,.35)"}" .min=${2200} .max=${6500} .step=${100} .value=${o||2700}
                @slide=${p=>this._pickSet({k:p.detail.value})} @commit=${p=>this._pickSet({k:p.detail.value})}></theater-control-slider>
            </div>
            <div class="btnrow" style="margin-top:auto">
              <button class="key" @click=${()=>this._closePicker(!1)}>Cancel</button>
              <button class="key go" @click=${()=>this._closePicker(!0)}>Use this color</button>
            </div>
          </div>
        </div>`}if(t.type==="poster"){let i=t.colors[t.side],o=this._glowParts().length<2,a=this._posterOwn()||t.colors.join()!==this._poster.auto.join();return h`<div class="veil2" @click=${()=>this._posterDone()}></div>
        <div class="sheet glow" role="dialog" aria-label="Poster colors">
          <p class="sheet-title" style="margin-bottom:2px">Poster colors</p>
          <span class="sub">${this._poster.title}. ${a?"Your own colors, kept for this movie.":"The two main colors of the artwork."}${o?" This glow shows one color at a time, so it uses the left one.":""}</span>
          <div class="duo-row" role="group" aria-label="Which side">
            ${["Left","Right"].map((r,l)=>h`<button aria-pressed=${t.side===l} @click=${()=>this._sheet={...t,side:l}}><i style="background:${Qt({hs:t.colors[l]})}"></i><b>${r}</b></button>`)}
          </div>
          <div class="grad">
            <small>Color</small>
            <theater-control-slider label="Color" style="--tcs-track:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)" .min=${0} .max=${359} .step=${1} .value=${Math.round(i[0])}
              @slide=${r=>this._posterEdit([r.detail.value,i[1]])} @commit=${r=>this._posterEdit([r.detail.value,i[1]],!0)}></theater-control-slider>
          </div>
          <div class="grad">
            <small>Color strength</small>
            <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,hsl(${i[0]} 100% 50%))" .min=${8} .max=${100} .step=${1} .value=${Math.round(i[1])}
              @slide=${r=>this._posterEdit([i[0],r.detail.value])} @commit=${r=>this._posterEdit([i[0],r.detail.value],!0)}></theater-control-slider>
          </div>
          <div class="btnrow" style="margin-top:18px">
            <button class="key" @click=${()=>{this._sheet={...t,colors:[t.colors[1],t.colors[0]]},this._sendPoster(!0)}}>Swap sides</button>
            <button class="key" ?disabled=${!a} @click=${()=>this._posterDone(!0)}>Use the poster's</button>
            <button class="key go" @click=${()=>this._posterDone()}>Done</button>
          </div>
        </div>`}if(t.type==="glow"){let i=this._ids.glow,o=this._glowEffects(),a=this._glowNow(),r=(t.q||"").toLowerCase(),l=o.filter(c=>!/^(off|none|solid)$/i.test(c)&&c.toLowerCase().includes(r));return h`<div class="veil2" @click=${e}></div>
        <div class="sheet glow" role="dialog" aria-label="Screen glow effects">
          <p class="sheet-title" style="margin-bottom:2px">Screen glow</p>
          <span class="sub">${o.length?`${l.length} effects from the ${i.length===1?"strip":"strips"}. Color and brightness are set on the Lighting tab as usual.`:"These strips do not list any effects in Home Assistant, so only color and brightness are available."}</span>
          ${i.length>1?h`<div class="seg" role="group" aria-label="Which strip" style="margin-top:12px">
                <button aria-pressed=${this._glowSel==="all"} @click=${()=>this._glowSel="all"}>Both together</button>
                ${i.map(c=>h`<button aria-pressed=${this._glowSel===c} @click=${()=>this._glowSel=c}>${this._st(c)?.attributes.friendly_name||c}</button>`)}
              </div>`:f}
          ${o.length>12?h`<input class="field" style="margin-top:12px" type="search" aria-label="Search effects" placeholder="Search effects" .value=${t.q||""} @input=${c=>this._sheet={...t,q:c.target.value}} />`:f}
          <div class="fxgrid">
            <button class="key ${a?"":"go"}" aria-pressed=${!a} @click=${()=>this._glowEffect("")}>Plain color</button>
            ${l.map(c=>h`<button class="key ${a===c?"go":""}" aria-pressed=${a===c} @click=${()=>this._glowEffect(c)}>${c}</button>`)}
          </div>
          <div class="btnrow"><button class="key" @click=${()=>{this._call("light","turn_off",{entity_id:this._glowIds(),transition:1})}}>Glow off</button><button class="key go" @click=${e}>Done</button></div>
        </div>`}if(t.type==="levels"){let i=this._config.entities,o=(l,c,d,p,g,m)=>{let u=this._st(i[c]);return h`<div class="setrow">
          <span>${l}</span>
          ${u?h`<div class="stepper">
                <button aria-label=${`${l} down`} @click=${()=>this._num(c,-d,p,g)}>${k.minus(20)}</button>
                <b>${Math.round(Number(u.state))}${m}</b>
                <button aria-label=${`${l} up`} @click=${()=>this._num(c,d,p,g)}>${k.plus(20)}</button>
              </div>`:h`<span class="sub">Not chosen</span>`}
        </div>`},a=this._stg.lighting.follow,r=(l,c,d,p,g,m)=>h`<div class="setrow">
        <span>${l}</span>
        <div class="stepper">
          <button aria-label=${`${l} down`} @click=${()=>this._followLevel(c,-d,p,g)}>${k.minus(20)}</button>
          <b>${a[c]}${m}</b>
          <button aria-label=${`${l} up`} @click=${()=>this._followLevel(c,d,p,g)}>${k.plus(20)}</button>
        </div>
      </div>`;return h`<div class="veil2" @click=${e}></div>
        <div class="sheet" style="left:0;right:0;bottom:60px" role="dialog" aria-label="Follow the movie levels">
          <p class="sheet-title">Follow the movie</p>
          ${this._auto?h`${r("Sconces when playing","play",5,0,100,"%")} ${r("Sconces when paused","pause",5,0,100,"%")} ${r("Ceiling when paused","pauseCeiling",5,0,100,"%")} ${r("Fade time","fade",1,0,20," s")}`:h`${o("Sconces when playing","play_level",5,0,100,"%")} ${o("Sconces when paused","pause_level",5,0,100,"%")} ${o("Fade time","fade",1,0,20," s")}`}
          <div class="btnrow"><button class="key go" @click=${e}>Done</button></div>
        </div>`}if(t.type==="save")return h`<div class="veil2" @click=${e}></div>
        <div class="sheet" style="left:0;right:0;top:44px" role="dialog" aria-label="Save a look">
          <p class="sheet-title">Save the lights as they are now</p>
          <label class="sub" for="lookname">Name</label>
          <input id="lookname" class="field" style="margin-top:6px" maxlength="24" placeholder="Card night" .value=${t.name} @input=${i=>t.name=i.target.value} @keydown=${i=>i.key==="Enter"&&this._saveLook(t.name)} />
          <div class="btnrow">
            <button class="key" @click=${e}>Cancel</button>
            <button class="key go" @click=${()=>this._saveLook(t.name)}>Save look</button>
          </div>
        </div>`;let s=t.look;return h`<div class="veil2" @click=${e}></div>
      <div class="sheet" style="left:0;right:0;top:44px" role="dialog" aria-label=${`Edit ${s.name}`}>
        <p class="sheet-title">Edit this look</p>
        <label class="sub" for="lookedit">Name</label>
        <input id="lookedit" class="field" style="margin-top:6px" maxlength="24" .value=${t.name} @input=${i=>t.name=i.target.value} />
        <div class="btnrow">
          <button class="key danger" @click=${()=>this._editLook(s.id,"delete")}>Delete</button>
          <button class="key" @click=${()=>this._editLook(s.id,"update")}>Update to current lights</button>
          <button class="key go" @click=${()=>this._editLook(s.id,{name:t.name})}>Save name</button>
        </div>
      </div>`}};O(ge,"properties",{...z.properties,_col:{state:!0},_target:{state:!0},_glowSel:{state:!0},_sheet:{state:!0},_swatch:{state:!0},_pick:{state:!0},_sec:{state:!0},_sel:{state:!0},_planOpen:{state:!0}}),O(ge,"styles",[F,G,lt,ct]);customElements.get("theater-lighting-card")||(customElements.define("theater-lighting-card",ge),window.customCards=window.customCards||[],window.customCards.push({type:"theater-lighting-card",name:"Theater Lighting",description:"Room plan, looks, groups and color for the theater lights.",preview:!1}));var ia=n=>[...new Set(n)],$n=(n,t)=>{let e=n&&n[t],s=e&&e.attributes&&e.attributes.source_list;return Array.isArray(s)?s.filter(i=>typeof i=="string"&&i):null},Bs=(n,t)=>ia((n&&n.rooms||[]).flatMap(e=>$n(t,e.zone)||[])),ut=n=>(n&&n.inputs||[]).filter(t=>t&&t.source),fe=(n,t)=>{let e=ut(n).find(s=>s.source===t);return e&&e.name||t||""};function kn(n,t,e){let s=ut(t),i=$n(e,n.zone),o=s.length?s.map(r=>({source:r.source,name:r.name||r.source})):i?i.map(r=>({source:r,name:r})):Object.entries(n.sources||{}).map(([r,l])=>({source:l,name:r})),a=n.skip||[];return o.filter(r=>!a.includes(r.source))}function _e(n,t){if(n&&n.musicInput)return n.musicInput;let e=ut(n),s=e.length?e:Bs(n,t).map(a=>({source:a,name:a})),i=s.find(a=>/music|sonos/i.test(`${a.name} ${a.source}`));if(i)return i.source;let o=s.length?null:(n&&n.rooms||[]).find(a=>a.sources&&a.sources.Music);return o?o.sources.Music:""}var Sn={title:"Basement",entities:{music:"media_player.basement_music"},rooms:[{name:"Kitchen",zone:"media_player.lync_kitchen",limit:60,sources:{Music:"Music",Theater:"Theater"}},{name:"Dining and dry bar",zone:"media_player.lync_dining",limit:60,tv:{name:"Frame TV",entity:"media_player.frame_tv"},sources:{Music:"Music",TV:"Frame TV",Theater:"Theater"}},{name:"Gym",zone:"media_player.lync_gym",limit:70,tv:{name:"Gym TV",entity:"media_player.gym_tv"},sources:{Music:"Music",TV:"Gym TV",Theater:"Theater"}},{name:"Patio",zone:"media_player.lync_patio",limit:50,tv:{name:"Outdoor TV",entity:"media_player.outdoor_tv"},sources:{Music:"Music",TV:"Outdoor TV",Theater:"Theater"}}],shortcuts:[{name:"Music everywhere",detail:"Same music in every room",script:"script.basement_music_everywhere"},{name:"Game day",detail:"One channel on every TV, sound in every room",script:"script.basement_game_day"}]},be=class extends z{static getStubConfig(){return{}}constructor(){super(),this._notes=new J(this),this._sheet=null,this._holding=!1,this._art=new xt(this),this.setConfig({})}setConfig(t){let e=t||{};this._config={...Sn,...e,entities:{...Sn.entities,...e.entities||{}}};let s=this._config;this._baseRooms=s.rooms.map(i=>({id:i.id||i.zone.split(".").pop(),...i,tv:i.tv||null})),this._rooms=this._baseRooms;try{localStorage.setItem("tcc:base:basement",JSON.stringify({rooms:this._baseRooms,entities:{music:s.entities.music}}))}catch{}this._rewatch()}_rewatch(){let t=this._config;this._watched=[...this._xtIds||[],this._legacy===!1?this._music:t.entities.music,...this._rooms.flatMap(e=>[e.zone,e.tv&&e.tv.entity]),...t.shortcuts.map(e=>e.script).filter(e=>this._legacy!==!1||this._hass&&this._hass.states[e]),"sun.sun"].filter(Boolean),this._sig=[]}_settingsChanged(t){this._xtIds=q(t,"basement").flatMap(s=>s.ids);let e=t.saved.basement||{};this._rooms=(e.rooms||!t.legacy?t.basement.rooms:this._baseRooms).filter(s=>!s.hidden),this._music=t.legacy?t.saved.entities&&t.saved.entities.music:t.entities.music,this._legacy=t.legacy,this._muteSkip=t.basement.muteSkip||[],this._B=t.basement,this._rewatch()}_vol(t){let e=this._st(t.zone),s=e&&e.attributes.volume_level!=null?Math.round(e.attributes.volume_level*100):0;return this._optGet(`v:${t.zone}`,s)}_bs(){return{...this._B||{},rooms:this._rooms}}_inputs(t){return kn(t,this._bs(),this._hass.states)}_src(t){let e=this._st(t.zone);return e&&e.attributes.source||""}_setVol(t,e,s){e=Math.min(e,t.limit||100),this._optSet(`v:${t.zone}`,e);let i=()=>this._call("media_player","volume_set",{entity_id:t.zone,volume_level:e/100});s?(this._flush(t.zone),i()):this._throttle(t.zone,i,180)}_power(t){this._haptic("medium");let e=this._isOn(this._st(t.zone));if(!de(this._hass,t.zone,!e))return this._say(`${t.name} cannot be switched ${e?"off":"on"} from Home Assistant. Start it from its source instead.`);this._expect(t.zone,s=>this._isOn(s)===!e,t.name,()=>this._power(t))}_source(t,e){this._haptic();let s=this._src(t);if(s===e)return;let i={...this._data.vol||{}},o={...i[t.zone]||{}};s&&(o[s]=this._vol(t)),i[t.zone]=o,this._saveData({vol:i}),this._call("media_player","select_source",{entity_id:t.zone,source:e}),o[e]!=null&&this._setVol(t,o[e],!0),this._expect(t.zone,a=>a.attributes.source===e,t.name,()=>this._source(t,e))}_zonesOn(){return this._rooms.filter(t=>this._isOn(this._st(t.zone)))}_muteAll(){this._haptic("medium");let t=this._zonesOn().filter(s=>!(this._muteSkip||[]).includes(s.id)),e=t.length&&t.every(s=>this._st(s.zone).attributes.is_volume_muted);t.forEach(s=>this._call("media_player","volume_mute",{entity_id:s.zone,is_volume_muted:!e}))}_allOff(){let t=this._config,e=this._rooms.flatMap(s=>[s.zone,s.tv&&s.tv.entity]).filter(s=>this._st(s));this._call("media_player","turn_off",{entity_id:e}),this._st(t.entities.music)&&this._call("media_player","media_pause",{entity_id:t.entities.music}),this._say("Turning the basement off")}_holdStart(t){t.button!==void 0&&t.button!==0||(this._holding=!0,this._held=!1,clearTimeout(this._holdTimer),this._holdTimer=setTimeout(()=>{this._held=!0,this._holding=!1,this._haptic("heavy"),this._allOff()},900))}_holdEnd(){this._holding&&(clearTimeout(this._holdTimer),this._holding=!1,this._held||this._say("Hold to turn every room and TV off"))}_tvText(t){let e=this._st(t.entity);if(!e)return"Not chosen";if(!this._up(e))return"Offline";if(!this._isOn(e))return"Off";let s=e.attributes,i=s.app_name||s.source;return s.media_title?i?`${s.media_title}, on ${i}`:s.media_title:i?`On ${i}`:"On"}render(){if(!this._hass)return f;let t=this._config;this._stg;let e=this._zonesOn(),s=e.length>0&&e.every(o=>this._st(o.zone).attributes.is_volume_muted),i=this._watched.filter(o=>!this._hass.states[o]).length;return h`
      <div class="root tab" style=${this._dim()}>
        <header class="top">
          <div class="brand">
            <h1>${t.title}</h1>
            <span class="mode">${e.length} of ${this._rooms.length} rooms playing${i?h`<span style="color:var(--lamp);margin-left:10px">${i} not answering</span>`:f}</span>
          </div>
          <div class="top-right">
            ${zt(this,"basement")}
            <span class="clock">${this._clock()}</span>
            <button class="pill solid" aria-pressed=${s} ?disabled=${!e.length} @click=${this._muteAll}>${k.mute(20)}${s?"Unmute all":"Mute all"}</button>
            <button
              class="hold ${this._holding?"holding":""}"
              aria-label="Turn every room and TV off. Press and hold."
              @pointerdown=${this._holdStart}
              @pointerup=${this._holdEnd}
              @pointerleave=${this._holdEnd}
              @pointercancel=${this._holdEnd}
              @contextmenu=${o=>o.preventDefault()}
            >
              <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5"></circle></svg>
              ${k.power(22)}
            </button>
          </div>
        </header>
        <div class="col bs-left">${this._renderMusic()}
          <div class="acts">
            ${t.shortcuts.filter(o=>this._legacy!==!1||this._st(o.script)).map(o=>{let a=this._st(o.script);return h`<button
                class="act"
                ?disabled=${!a}
                @click=${()=>{this._haptic("medium"),this._call("script","turn_on",{entity_id:o.script}),this._say(`Starting ${o.name}`)}}
              >
                <b>${o.name}</b><small>${a?o.detail:"Not chosen yet"}</small>
              </button>`})}
          </div>
        </div>
        <section class="zones" aria-label="Rooms">${this._rooms.length?this._rooms.map(o=>this._renderZone(o)):h`<p class="sub" style="padding:8px 4px">No rooms yet. Open the Settings tab, go to Basement, and tap Add next to Add a room.</p>`}</section>
        ${jt(this,"basement")} ${this._renderToast()} ${this._notes.render()}
      </div>
    `}_renderMusic(){let t=this._config,e=this._legacy===!1?this._music:this._music||t.entities.music,s=this._st(e),i=s&&["playing","paused"].includes(s.state)&&s.attributes.media_title,o=s&&s.state==="playing",a=i&&s.attributes.entity_picture,r=this._art.get(a?this._hass.hassUrl?this._hass.hassUrl(a):a:""),l=_e(this._bs(),this._hass.states),c=this._zonesOn().filter(g=>l&&this._src(g)===l).map(g=>g.name),d=c.length?`Playing in ${c.length>1?`${c.slice(0,-1).join(", ")} and ${c[c.length-1]}`:c[0]}`:l?`No room is set to ${fe(this._bs(),l)}`:"",p=g=>()=>{this._haptic(),this._call("media_player",g,{entity_id:e})};return h`<section class="panel music" aria-label="Music">
      <div class="spill ${r?"on":""}" style=${r?`background-image:url("${r}")`:""}></div>
      <div class="scrim"></div>
      <span class="app from">Music</span>
      ${r?h`<div class="art-box"><img class="art-sq" src=${r} alt="" /></div>`:f}
      <div>
        <h2 class="title">${s?i?s.attributes.media_title:"Nothing playing":"No music player chosen"}</h2>
        ${i&&(s.attributes.media_artist||s.attributes.media_album_name)?h`<p class="sub" style="font-size:16px;color:var(--ink)">${s.attributes.media_artist||s.attributes.media_album_name}</p>`:f}
        <p class="ends">${s?i?d:"Start something in the Sonos app and it shows up here.":"Choose one in the Settings tab, under Devices."}</p>
      </div>
      <div class="transport" style="justify-content:flex-start;padding-top:0;gap:18px">
        <button class="round" aria-label="Previous" ?disabled=${!i} @click=${p("media_previous_track")}>${k.left(26)}</button>
        <button class="round primary" style="width:68px;height:68px" aria-label=${o?"Pause":"Play"} ?disabled=${!s} @click=${p("media_play_pause")}>${o?k.pause(28):k.play(28)}</button>
        <button class="round" aria-label="Next" ?disabled=${!i} @click=${p("media_next_track")}>${k.right(26)}</button>
      </div>
    </section>`}_renderZone(t){let e=this._st(t.zone),s=this._isOn(e),i=this._src(t),o=e?this._inputs(t):[],a=i?fe(this._bs(),i):"",r=this._vol(t),l=s&&e.attributes.is_volume_muted,c=e?this._up(e)?s?l?"Muted":i?i===_e(this._bs(),this._hass.states)?"Playing music":`Listening to ${a}`:"On":"Off":"Offline":"Not chosen",d=t.tv&&this._st(t.tv.entity),p=this._sheet&&this._sheet.zone===t.zone&&!this._sheet.inputs,g=this._sheet&&this._sheet.zone===t.zone&&this._sheet.inputs,m=o.length<=(t.tv?3:4);return s?h`<div class="zone">
      <div class="zl">
        <div><b class="zn">${t.name}</b><small>${c}</small></div>
        <button class="switch" role="switch" aria-label=${`${t.name} on or off`} aria-checked=${s} ?disabled=${!e} @click=${()=>this._power(t)}></button>
      </div>
      <theater-control-slider
        relative
        label=${`${t.name} volume`}
        value-text=${l?"Muted":String(r)}
        .min=${0}
        .max=${t.limit||100}
        .step=${1}
        .value=${s?r:0}
        .disabled=${!s}
        @slide=${u=>this._setVol(t,u.detail.value,!1)}
        @commit=${u=>this._setVol(t,u.detail.value,!0)}
      >
        <div class="bar-label lit"><span class="vico">${l?k.mute(20):k.volume(20)}</span><span>${r}</span></div>
      </theater-control-slider>
      <div class="zb">
        ${o.length?m?h`<div class="seg" role="group" aria-label=${`${t.name} listens to`}>
                ${o.map(u=>h`<button aria-pressed=${i===u.source} @click=${()=>this._source(t,u.source)}>${u.name}</button>`)}
              </div>`:h`<button class="tv inp" aria-haspopup="dialog" aria-label=${`${t.name} input. ${a||"None chosen"}`} @click=${()=>this._sheet=g?null:{zone:t.zone,inputs:!0}}>
                <span class="tvt"><small>Input</small><b>${a||"Choose"}</b></span>
                ${k.down(20)}
              </button>`:h`<p class="sub noin">This zone lists no inputs. Add them in Settings, under Basement.</p>`}
        ${t.tv?h`<button class="tv ${this._isOn(d)?"on":""}" @click=${()=>this._sheet=p?null:{zone:t.zone}}>
              ${k.tv(22)}
              <span class="tvt"><b>${t.tv.name}</b><small>${this._tvText(t.tv)}</small></span>
            </button>`:f}
      </div>
      ${p?this._renderTvSheet(t,d):f} ${g?this._renderInputSheet(t,o,i):f}
    </div>`:h`<div class="zone off">
        <div class="zl">
          <div><b class="zn">${t.name}</b><small>${c}${t.tv&&d?`. ${t.tv.name} ${this._isOn(d)?"on":"off"}`:""}</small></div>
          <span class="zr">
            ${t.tv?h`<button class="tv mini ${this._isOn(d)?"on":""}" aria-label=${`${t.tv.name}. ${this._tvText(t.tv)}`} aria-haspopup="dialog" @click=${()=>this._sheet=p?null:{zone:t.zone}}>${k.tv(22)}</button>`:f}
            <button class="switch" role="switch" aria-label=${`${t.name} on or off`} aria-checked="false" ?disabled=${!e} @click=${()=>this._power(t)}></button>
          </span>
        </div>
        ${p?this._renderTvSheet(t,d):f}
      </div>`}_renderInputSheet(t,e,s){return h`<div class="veil2" style="background:none" @click=${()=>this._sheet=null}></div>
      <div class="sheet tvsheet insheet" role="dialog" aria-label=${`${t.name} input`}>
        <p class="sheet-title">${t.name} listens to</p>
        <div class="inlist">
          ${e.map(i=>h`<button
              class="inrow"
              aria-pressed=${s===i.source}
              @click=${()=>{this._sheet=null,this._source(t,i.source)}}
            >
              ${i.name}
            </button>`)}
        </div>
      </div>`}_renderTvSheet(t,e){let s=this._isOn(e),i=t.tv.pictures||[];return h`<div class="veil2" style="background:none" @click=${()=>this._sheet=null}></div>
      <div class="sheet tvsheet" role="dialog" aria-label=${t.tv.name}>
        <p class="sheet-title">${t.tv.name}</p>
        ${i.length?i.map(o=>h`<div class="setrow">
                <span>${o.name}</span>
                <button
                  class="pill"
                  @click=${()=>{this._call("script","turn_on",{entity_id:o.script}),this._sheet=null,this._say(`${t.tv.name}: ${o.name}`)}}
                >
                  Show
                </button>
              </div>`):h`<p class="sub">Choosing what this TV shows needs the TV switcher, which is not linked yet.</p>`}
        <div class="btnrow">
          <button
            class="key ${s?"":"go"}"
            ?disabled=${!e}
            @click=${()=>{if(this._haptic("medium"),!de(this._hass,t.tv.entity,!s,t.tv.onWith))return this._sheet=null,this._say(s?`${t.tv.name} does not accept a power-off command from Home Assistant.`:`${t.tv.name} cannot be switched on from Home Assistant yet. Open Settings, Basement, Edit this room, and set Turn the TV on with.`);this._expect(t.tv.entity,o=>this._isOn(o)===!s,t.tv.name),this._sheet=null}}
          >
            ${e?s?"Turn TV off":"Turn TV on":"Not chosen"}
          </button>
        </div>
      </div>`}};O(be,"properties",{...z.properties,_sheet:{state:!0},_holding:{state:!0}}),O(be,"styles",[F,G,lt,ct]);customElements.get("theater-basement-card")||(customElements.define("theater-basement-card",be),window.customCards=window.customCards||[],window.customCards.push({type:"theater-basement-card",name:"Basement Audio and TVs",description:"Rooms, volume, sources, TVs and music for the basement.",preview:!1}));var Tn=[["1.26","Basement: every room can now switch to any input on the audio controller. Before, each room had fixed Music, TV and Theater buttons that sent made-up input names, so on most systems they switched nothing. The panel now reads the real inputs from the controller. Settings, Basement has a new Audio inputs list where you say what is plugged into each one, such as Sonos on Source 1, put them in order, and pick which one is the music player. Edit a room to leave out inputs it never uses. A room with up to three or four inputs shows them side by side; with more, it shows the one it is on and opens a list. Until you name any, each room offers everything the controller reports."],["1.25.1",'Every tab: after a reload, a tab no longer shows a first-time message for a moment, such as "Set up the movie wall" on Watch, "still to choose" on Theater or "No lights chosen yet" on Lighting. Each tab drew before your saved settings had arrived from Home Assistant and took that to mean nothing was set up. Now a tab waits until the settings are known, and each device keeps a copy of them so the tab can draw at once and correct itself when Home Assistant answers.'],["1.25",'Theater: the Projector and Receiver switches answer your tap at once. The switch moves straight away and the row says "Turning on" or "Turning off", with the switch shown as an outline, until the device itself reports the change. Only then does it read On or Off, so the panel never claims a state the device has not reported. If Home Assistant refuses the command, or the device has not changed after 90 seconds (projector) or 30 seconds (receiver), the switch goes back to what the device reports and the row says "Did not turn on" or "Did not turn off". While it waits, the panel asks Home Assistant to read the device again every few seconds, so a slow status check no longer holds the answer up. Tapping an offline device says it is offline instead of doing nothing.'],["1.24.3",'Watch: the remote no longer says an app "did not open" when the Apple TV accepted the movie. Home Assistant can only tell which app is up while something is playing, so a movie waiting on its page looked like nothing had happened. The remote now says the movie was sent, and keeps Press Play, Send again, Open the app and Type the title on screen until it is playing. Settings, About shows the full version number.'],["1.24.2",'Watch: an Apple TV that has only just been woken turns a movie link down ("Open URL failed"). The panel now waits longer after waking it and offers the link again a few times, then opens the app by name and tries once more. When a movie still will not open, the remote says which step failed: the Apple TV did not wake, the app is not installed on it, it refused the link, or the app would not open. Settings, Watch marks a service whose app is missing from the Apple TV.'],["1.24.1",`Watch: search tells a studio, a series and a person apart. "marvel", "pixar", "disney" or "dc" bring that studio's movies, and "star wars" the whole series, each under its own heading (these need the TMDB key). One word counts as a person only when it is a name and nothing else, so "hanks" still finds Tom Hanks and "marvel" no longer finds Elizabeth Marvel; her full name does. Titles that only look like the search are gone when real matches exist.`],["1.24",'Watch: search by actor or director. Type a name such as "tom hanks" and their best-known movies come up under their name, each with the service that has it or its price. It needs a free key from themoviedb.org, added under Settings, Watch, Search by actor.'],["1.23",'Watch: a quicker, more forgiving search. Movies the panel has already loaded show as you type, and the catalog answers a moment later. A misspelled title still finds the movie, the best-known match comes first, and you can describe what you want instead of naming it: "scary 80s", "funny christmas", "heist". Also: marking a movie you own is now a small icon at the top of the movie page.'],["1.22","Watch: Netflix joins the wall. Switch it on under Settings, Watch. Netflix does not open a movie from a link any more, so Watch opens the Netflix app and the remote types the title into its search for you. Also new: mark movies you own on Apple TV, one at a time on the movie or as a pasted list in Settings. They show as Owned with no price, and Watch opens your copy."],["1.21.2","Watch: the key box in Settings cut a catalog key off at 40 characters, so a longer key was turned down. It takes the whole key now, and when a key is turned down the Watch tab offers a box to paste it again."],["1.21.1","Watch: a catalog key pasted with a stray space, line break, quote or hidden character now works, where before the wall said the catalog could not be reached. When a lookup does fail, the message says why."],["1.21","A Watch tab: one wall of movies from Apple TV+, Disney+, Hulu and Peacock, with a tag on each poster for the service that includes it, or the price to rent it on Apple TV. Watch opens the movie on the Apple TV in a service you already pay for, and the iPad becomes the remote. Nothing is ever rented or bought from the panel. Set it up under Settings, Watch."],["1.20","A clearer look on every tab. Theater: the running scene says On now, a starting scene shows each step as it finishes, the poster is bigger with the controls beside it, and the small room plan is crisp. Lighting: Looks, Levels and Color are three sections, you can tap or drag across lights on the plan and set them together, and phones get the plan as a slim strip. Basement: bigger music artwork, and rooms that are off fold to one line. Small text is larger and brighter throughout."],["1.19","Messaging is gone: the Message tab, notes on the theater screens and Message the house. The phone list and the doorbell note stay, under Settings, Phones."],["1.18","Match the movie gives the screen glow the two main colors of the artwork, left and right, and a Colors button lets you set your own pair for any movie."],["1.17","Screen glow: light strips behind the screen get their own group, effects, a color target, a place in every scene, and follow the movie by going dark on play and returning on pause."],["1.16","Movie mode: a stripped-down screen for playback with only the cover art, play/pause and power. It is off until you turn it on under Settings, Movie mode, where you choose when it shows up, how it looks and what the power button does."],["1.15","Source buttons pick their input from the receiver itself, flag any that do not match, and opening an app switches the receiver to that player."],["1.14","App tiles grow to fill the space: the fewer apps you choose, the bigger each one is."],["1.13","Pictures for apps are now picked straight from your device and saved with your settings. No folder or file names needed."],["1.12","Find my pictures accepts many more file names and types, and shows which apps it could not match."],["1.11","App tiles have a symbol for the kind of app, can show your own pictures, and no longer stretch."],["1.10","An Apps view on the Theater tab that opens any app on the player. Showtime: set when the movie starts and the scene runs by itself. A watch log of what played and for how long."],["1.9","Add any device, with controls that suit its type, on any tab or a tab of your own. Several players with a switch on the Theater tab. Scenes can set added devices. TVs that cannot be switched on over the network no longer show an error."],["1.8","Custom color reaches deep colors: a brightness slider, seven deep presets, and full strength that is easy to hit on the wheel."],["1.7","Saving is safer: a screen left open can no longer undo newer settings, and every save is checked. No more example device names; every slot starts empty until you choose."],["1.6","A Live Activity on the iPhone lock screen while a movie plays."],["1.5","Notes between the house and the theater, with answers. Shortcuts for Siri, the lock screen, tap tags and a wall button. Search in Settings, with undo for recent changes. A health page, a support snapshot and phone alerts."],["1.4","One-tap Set up with no files to upload. Artwork now retries until it loads."],["1.3","The Settings tab: devices, scenes, lighting, rooms, backup and guest lock."],["1.2","Lighting and Basement tabs."],["1.1","Scrubbing, scene previews, the usual-volume marker, the sound format badge and dark-room mode."]],qs={"theater.apps":"Apps on the Theater tab","theater.appArt":"Pictures for apps","theater.showLead":"Warm-up before showtime","theater.maxVolume":"Maximum volume","theater.usualVolume":"Usual volume","theater.step":"Volume step","theater.hold":"Power button hold time","theater.art":"Show artwork","theater.ends":"Show the end time","theater.badge":"Sound format badge","theater.sources":"Source buttons","display.title":"Home screen title","display.dark":"Dark-room mode","display.darkDelay":"Dark-room start","display.darkWake":"Dark-room controls time","display.clock":"Clock","display.dim":"Dim after sunset","display.plan":"Room plan style","display.haptics":"Vibrate on tap","display.movie":"Movie mode","entities.projector":"Projector","entities.receiver":"Receiver","entities.player":"Apple TV","entities.remote":"Apple TV remote","entities.music":"Music player","lighting.columns":"Ceiling lights","lighting.wall":"Wall sconces","lighting.glow":"Screen glow strips","lighting.glowPlay":"Glow during the movie","lighting.glowBias":"Glow dim white level","lighting.glowPause":"Glow when paused","lighting.glowEnd":"Glow fade up at the end","lighting.glowSeg":"Glow segments","lighting.glowFlip":"Glow left and right swapped","lighting.matchGlow":"Glow colors from the artwork","lighting.entry":"Entry sconces","lighting.custom":"Light groups","lighting.screenSide":"Screen side off","lighting.matchStrength":"Match the movie strength","lighting.follow":"Follow the movie levels","lighting.colors":"Preset colors","basement.rooms":"Rooms","basement.muteSkip":"Mute all rooms","basement.inputs":"Audio inputs","basement.musicInput":"Music player input","lock.settings":"Guest lock","messages.toTheater":"Quick messages","messages.replies":"Reply buttons","messages.house":"Messages to the house","messages.houseReplies":"Answers from the house","messages.phones":"Phones","messages.notifyAnswers":"Answers as notifications","messages.sayHouse":"Say house messages out loud","messages.houseSpeakers":"House speakers","messages.theaterSpeaker":"Theater speaker","messages.tts":"Voice","messages.dnd":"Hold notes during a movie","messages.allow":"Always let through","messages.doorbell":"Doorbell","shortcuts.nowPlaying":"Controls in a notification","shortcuts.live":"Live Activity","shortcuts.liveUrl":"Live Activity link","shortcuts.leave":"Ask before I leave it on","shortcuts.people":"People to ask","shortcuts.tags":"Tap tags","shortcuts.button":"Wall button","devices.mainName":"Main player name","devices.mainSource":"Main player input","devices.players":"Players","devices.extra":"Added devices","devices.tabs":"Your tabs","health.alert":"Alert my phone","health.wait":"Wait before alerting","watch.key":"Movie catalog key","watch.tmdb":"TMDB key for search by actor","watch.services":"Your services","watch.prices":"Apple TV prices","watch.scene":"Start a scene with Watch","watch.sceneId":"Scene started with Watch","watch.links":"How apps are handed a movie","watch.owned":"Movies you own"},An={movie:"Movie mode",devices:"Devices",entities:"Devices",theater:"Theater",scenes:"Scenes",lighting:"Lighting",basement:"Basement",messages:"Phones",shortcuts:"Shortcuts",display:"Display",system:"System",lock:"System",health:"Health",watch:"Watch"};var na=[["Add a device","Plugs, shades, fans, TVs, sensors, locks, cameras","devices"],["Add a player","Blu-ray, console, second streamer","devices"],["Projector","Which device is the projector","devices"],["Receiver","Which device sets theater volume","devices"],["Apple TV","Which device plays the movie","devices"],["Music player","","devices"],["Maximum level","Maximum volume. The slider stops here","theater"],["Usual level","Usual volume. The small marker on the volume bar","theater"],["Plus and minus step","Volume step","theater"],["Hold time","Power button","theater"],["Source buttons","Inputs on the home screen","theater"],["Show artwork","Poster on the home screen","theater"],["Show the end time","","theater"],["Show the sound format badge","Dolby Atmos, DTS","theater"],["Apps on the Theater tab","App launcher, Netflix, Disney+","theater"],["Warm-up before showtime","Showtime","theater"],["Watch log","What played and for how long","system"],["Scenes","Movie Night, Gaming, Intermission, All Off","scenes"],["Ceiling","Ceiling lights and their layout","lighting"],["Screen glow","Light strips behind the screen, effects, bias light","lighting"],["Follow the movie","Light levels when playing and paused","lighting"],["Match the movie","Color strength from the artwork","lighting"],["Preset colors","","lighting"],["Saved looks","","lighting"],["Screen side off","Lights nearest the screen","lighting"],["Rooms","Audio zones, TVs and volume limits","basement"],["Rooms included","Mute all","basement"],["Audio inputs","Name the inputs on the audio controller: Sonos, TVs, the theater","basement"],["Music player input","Which input the Sonos is plugged into","basement"],["Notifications go to","Phones that get notifications","messages"],["Doorbell","","messages"],["Siri","Voice shortcuts","shortcuts"],["Lock-screen buttons","Widgets on your phone","shortcuts"],["Controls in a notification","","shortcuts"],["Live Activity on the lock screen","Dynamic Island, now playing on your iPhone","shortcuts"],["Ask before I leave it on","Leaving home","shortcuts"],["Tap tags","NFC stickers","shortcuts"],["Wall button","","shortcuts"],["Movie mode","Cover art, play/pause and power only","movie"],["Movie mode background","Black, soft color, blurred art","movie"],["Movie mode power button","Tap or hold, and which scene it runs","movie"],["Fade to dim red during a movie","Dark-room mode","display"],["Title on the home screen","Name","display"],["Clock","12 or 24 hour","display"],["Dim the screens after sunset","","display"],["Room plan style","Rings or dots","display"],["Vibrate on tap","","display"],["Save all settings","Backup","system"],["Restore","Bring a backup back","system"],["Hold to open Settings","Guest lock","system"],["Home Assistant parts","Set up, update, repair","system"],["Reset","","system"],["Movie catalog key","Needed for the movie wall on the Watch tab","watch"],["Search by actor","A TMDB key, so a name in the search brings that person's movies","watch"],["Your services","Apple TV+, Disney+, Hulu, Peacock, Netflix, and which to prefer","watch"],["Apple TV prices","Rent and buy cost on a poster","watch"],["Start a scene with Watch","Movie Night when you pick a movie","watch"],["How each app is handed a movie","Links, when an app will not open the movie","watch"],["Movies you own","Owned on Apple TV, paste a list","watch"],["Watch tab","Add it to the dashboard","watch"],["Copy a support snapshot","Text to paste when something breaks","health"],["Alert my phone","If a part stops answering","health"]],Cn=n=>JSON.parse(JSON.stringify(n)),Qs=(n,t)=>JSON.stringify(n)===JSON.stringify(t),Ys=n=>new Promise(t=>setTimeout(t,n)),Mn=n=>n===!0?"On":n===!1?"Off":n===""||n==null?"none":String(n),On=n=>n==null||typeof n!="object",Dn=n=>Array.isArray(n)&&n.length>0&&n.every(t=>t&&typeof t=="object"&&t.id),oa=n=>{let t=new Date(n),e=Math.floor((new Date().setHours(0,0,0,0)-new Date(n).setHours(0,0,0,0))/864e5),s=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return e<=0?`Today, ${s}`:e===1?"Yesterday":t.toLocaleDateString([],{weekday:"long"})},Pn=n=>{if(!n)return"";let t=Math.max(0,Math.round((Date.now()-new Date(n).getTime())/1e3));return t<90?`${t} seconds ago`:t<5400?`${Math.round(t/60)} minutes ago`:t<129600?`${Math.round(t/3600)} hours ago`:`${Math.round(t/86400)} days ago`},aa={siri:["Teach Siri a phrase",[h`On your iPhone, open the <b>Shortcuts</b> app.`,h`Tap <b>+</b> in the top right corner to start a new shortcut.`,h`Tap <b>Add Action</b>, then type <b>Home Assistant</b> in the search box.`,h`Tap <b>Run Script</b>, then choose the script named <b>Theater: Movie Night</b>.`,h`Tap the name at the top of the screen, choose <b>Rename</b>, and type the words you want to say, such as <b>Movie night</b>.`,h`Tap <b>Done</b>. Now say "Hey Siri, movie night".`,h`Repeat for <b>Theater: All Off</b>, <b>Theater: Play or pause</b> and any other scene.`]],widget:["Put buttons on your phone",[h`On your iPhone, open the <b>Home Assistant</b> app.`,h`Go to <b>Settings</b>, then <b>Companion app</b>, then <b>Widgets</b>, and tap <b>Create widget</b>.`,h`Add <b>Theater: Play or pause</b>, <b>Theater: Volume down</b>, <b>Theater: Volume up</b> and <b>Theater: Lights up</b>, then save.`,h`Press and hold an empty spot on your Home Screen or Lock Screen, then tap <b>Edit</b> or <b>Customize</b>.`,h`Add a widget, choose <b>Home Assistant</b>, and pick the widget you just made.`,h`Tap <b>Done</b>. The exact wording changes a little between iPhone versions.`]],live:["Allow Live Activities on your iPhone",[h`This needs iOS 17.2 or later and Home Assistant 2026.7 or later.`,h`On your iPhone, open the <b>Settings</b> app (the grey gear, not Home Assistant).`,h`Scroll down and tap <b>Apps</b>, then tap <b>Home Assistant</b>.`,h`Tap <b>Live Activities</b> and switch on <b>Allow Live Activities</b>.`,h`Open the <b>Home Assistant</b> app once and accept the privacy notice if it appears.`,h`Back here, switch on <b>Live Activity on the lock screen</b> and tap <b>Save</b>. Start a movie and lock your phone.`]],tag:["Make a tap tag",[h`Buy blank NFC stickers (often sold as "NTAG215"). They cost very little.`,h`On your iPhone, open the <b>Home Assistant</b> app.`,h`Go to <b>Settings</b>, then <b>Tags</b>, then tap <b>Add tag</b>.`,h`Type a name such as <b>Theater door</b> and tap <b>Create and write</b>.`,h`Hold the top of your phone against the sticker until it confirms.`,h`Come back to this page and tap <b>Add</b> under Tap tags. The new tag will be in the list.`]]};function En(n){let t=n.prototype;t._diff=function(e,s){let i=[],o=Date.now(),a=(r,l,c,d)=>{new Set([...c.map(g=>g.id),...d.map(g=>g.id)]).forEach(g=>{let m=c.find(_=>_.id===g),u=d.find(_=>_.id===g);if(Qs(m,u))return;let b=m?u?"Edited":"Removed":"Added";if(m&&u&&m.levels&&u.levels){let _={ceiling:"Ceiling",wall:"Wall sconces",entry:"Entry sconces"},w=Object.keys(_).find(y=>m.levels[y]!==u.levels[y]);w&&(b=`${_[w]} ${u.levels[w]}%, was ${m.levels[w]}%`)}m&&u&&m.limit!==u.limit&&(b=`Limit ${u.limit}, was ${m.limit}`),i.push({t:o,sec:r,key:l,id:g,label:(u||m).name||"Item",text:b,old:m||null})})};return this._changed.forEach(r=>{let l=e[r],c=s[r];if(!(l===void 0||Qs(l,c))){if(Array.isArray(c))return a(r,null,l,c);Object.keys(c).forEach(d=>{if(Qs(l[d],c[d])||d==="appArt")return;if(r==="watch"&&d==="owned")return i.push({t:o,sec:r,key:d,label:qs["watch.owned"],text:`${(c[d]||[]).length} marked, was ${(l[d]||[]).length}`,old:Cn(l[d]??[])});if(Dn(l[d])||Dn(c[d]))return a(r,d,l[d]||[],c[d]||[]);let p=r==="watch"&&(d==="key"||d==="tmdb");i.push({t:o,sec:r,key:d,label:qs[`${r}.${d}`]||d,text:!p&&On(c[d])&&On(l[d])?`${Mn(c[d])}, was ${Mn(l[d])}`:"Edited",old:Cn(l[d]??null)})})}}),i},t._undo=async function(e){if(this._dirty)return this._say("Save or cancel your other changes first");let s=this.d;if(e.id){let i=e.key==null?s[e.sec]:s[e.sec][e.key]||[],o=e.old?i.some(a=>a.id===e.id)?i.map(a=>a.id===e.id?e.old:a):[...i,e.old]:i.filter(a=>a.id!==e.id);this._put(e.sec,e.key,o)}else this._put(e.sec,e.key,e.old);await this._save({undo:e}),this._say(`${e.label} put back`)},t._hits=function(){let e=(this._q||"").trim().toLowerCase();if(e.length<2)return[];let s=this.d,i=[...s.scenes.map(a=>[a.name,"Scene","scenes",()=>this._scene=a.id]),...s.basement.rooms.map(a=>[a.name,`Room, limit ${a.limit}`,"basement"]),...s.lighting.custom.map(a=>[a.name,"Light group","lighting"]),...Array.isArray(this._data.looks)?this._data.looks.map(a=>[a.name,"Saved look","lighting"]):[],...s.lighting.colors.map(a=>[a.name,"Preset color","lighting"]),...s.devices.extra.map(a=>[a.name,"Added device","devices"]),...s.devices.players.map(a=>[a.name,"Player","devices"]),...s.devices.tabs.map(a=>[a.name,"Your tab","devices"]),...Object.entries(s.entities).map(([a,r])=>[this._name(r),`Linked as ${qs[`entities.${a}`]||a}`,"devices"])],o=([a,r])=>`${a} ${r}`.toLowerCase().includes(e);return{fixed:na.filter(o),own:i.filter(o)}},t._go=function(e,s,i){this._q="",this._sec=e,this._sheet=null,i&&i(),(e==="system"||e==="health")&&this._refreshParts(),this.updateComplete.then(()=>requestAnimationFrame(()=>{let o=[...this.renderRoot.querySelectorAll(".sr")].find(a=>a.querySelector(".t b")&&a.querySelector(".t b").textContent.trim()===s)||[...this.renderRoot.querySelectorAll(".ct")].find(a=>a.textContent.trim()===s);o&&(o.scrollIntoView({block:"center"}),o.classList.remove("hit"),o.offsetWidth,o.classList.add("hit"))}))},t._mark=function(e){let s=(this._q||"").trim(),i=e.toLowerCase().indexOf(s.toLowerCase());return i<0||!s?e:h`${e.slice(0,i)}<mark>${e.slice(i,i+s.length)}</mark>${e.slice(i+s.length)}`},t._p_search=function(){let e=this._hits(),s=([a,r,l,c])=>this._row(this._mark(a),r,h`<span class="where">${An[l]}</span><button class="val" @click=${()=>this._go(l,a,c)}>Go</button>`),i=this._data.changes||[],o=!Array.isArray(e)&&!e.fixed.length&&!e.own.length;return h`<div class="cols">
      <div class="stack">
        ${Array.isArray(e)?this._card("",this._row("Type in the search box","It finds any option, and any scene, room, look, color or device by name")):o?this._card("",this._row("Nothing matches",'Try a shorter word, such as "vol" or "sconce"')):h`${e.fixed.length?this._card("Settings",...e.fixed.map(s)):f}${e.own.length?this._card("Yours",...e.own.map(s)):f}`}
      </div>
      <div class="stack">
        ${this._card("Recently changed",...i.length?i.slice(0,6).map(a=>this._row(a.label,`${a.text}. ${oa(a.t)}`,h`<span class="where">${An[a.sec]}</span><button class="val" @click=${()=>this._undo(a)}>Undo</button>`)):[this._row("Nothing yet","Each change you save appears here, with a way to put it back")])}
      </div>
    </div>`},t._opts=function(e){this._sheet={type:"opts",...e,sel:new Set(e.selected||[])}},t._list=function(e,s,i,o="",a=6){this._sheet={type:"list",title:e,items:[...s],done:i,hint:o,max:a}},t._renderSheetMore=function(e,s,i){if(e.type==="opts"){let o=a=>{if(!e.multi)return this._sheet=null,e.done(a);let r=new Set(e.sel);r.has(a)?r.delete(a):r.add(a),this._sheet={...e,sel:r}};return s(e.title,h`<p class="sheet-title">${e.title}</p>${e.hint?h`<p class="sub" style="margin-bottom:8px">${e.hint}</p>`:f}
        <div class="scroll">${e.options.length?e.options.map(([a,r,l])=>h`<div class="setrow"><span>${r}${l?h`<br /><small class="sub">${l}</small>`:f}</span>
          <button class="val ${e.sel.has(a)?"go":""}" aria-pressed=${e.sel.has(a)} @click=${()=>o(a)}>${e.multi?e.sel.has(a)?"Chosen":"Choose":e.sel.has(a)?"Current":"Choose"}</button></div>`):h`<p class="sub">${e.empty||"Nothing to choose from yet."}</p>`}</div>
        <div class="btnrow"><button class="key" @click=${i}>Cancel</button>${e.multi?h`<button class="key go" @click=${()=>{this._sheet=null,e.done([...e.sel])}}>Use ${e.sel.size||"none"}</button>`:f}</div>`)}if(e.type==="list"){let o=a=>this._sheet={...e,items:a};return s(e.title,h`<p class="sheet-title">${e.title}</p>${e.hint?h`<p class="sub">${e.hint}</p>`:f}
        ${e.items.map((a,r)=>h`<div class="listed"><input class="field" aria-label=${`Item ${r+1}`} maxlength="40" .value=${a} @input=${l=>e.items[r]=l.target.value} />
          <button class="val red" style="align-self:center" @click=${()=>o(e.items.filter((l,c)=>c!==r))}>Remove</button></div>`)}
        ${e.items.length<e.max?h`<div class="listed"><button class="val" @click=${()=>o([...e.items,""])}>Add another</button></div>`:f}
        <div class="btnrow"><button class="key" @click=${i}>Cancel</button><button class="key go" @click=${()=>{this._sheet=null,e.done([...new Set(e.items.map(a=>a.trim()).filter(Boolean))])}}>Done</button></div>`)}if(e.type==="howto"){let[o,a]=aa[e.id];return s(o,h`<p class="sheet-title">${o}</p><div class="scroll"><ol class="steps">${a.map(r=>h`<li>${r}</li>`)}</ol></div>
        <div class="btnrow"><button class="key go" @click=${i}>Done</button></div>`)}if(e.type==="watch"){let o=this._data.watchLog||[],a=l=>new Date(l*1e3).toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"}),r=o.map(l=>`${a(l.n)}	${l.t}	${l.app||""}	${Lt(l.d)}`).join(`
`);return s("Watch log",h`<p class="sheet-title" style="margin-bottom:2px">Watch log</p>
        <p class="sub" style="margin:0 0 8px">${o.length?`${o.length} showings, ${Lt(o.reduce((l,c)=>l+c.d,0))} in all`:e.busy?"Reading Home Assistant history":"Nothing yet. Anything that plays for five minutes or more is listed here."}</p>
        <div class="scroll">${o.map(l=>h`<div class="setrow"><span>${l.t}<br /><small class="sub">${a(l.n)}${l.app?`, ${l.app}`:""}${l.p&&l.p!==l.app?`, on ${l.p}`:""}</small></span><span class="where">${Lt(l.d)}${l.len&&l.len>=l.d?` of ${Lt(l.len)}`:""}</span></div>`)}</div>
        <div class="btnrow">
          ${o.length?h`<button class="key danger" @click=${()=>this._confirm("Clear the watch log?","Showings from the last ten days will come back from Home Assistant history.","Clear",()=>this._saveData({watchLog:[]}))}>Clear</button>
            <button class="key" @click=${()=>this._sheet={type:"copy",title:"Watch log as text",hint:"Copy this and paste it into a note or a spreadsheet. Columns are date, title, app and time watched.",text:r}}>Copy as text</button>`:f}
          <button class="key go" @click=${i}>Done</button>
        </div>`)}if(e.type==="appart"){let o=p=>p.toLowerCase().replace(/\.[a-z0-9]+$/i,"").replace(/[^a-z0-9]+/g,""),a=p=>new Promise((g,m)=>{let u=URL.createObjectURL(p),b=new Image;b.onload=()=>{let w=Math.min(1,112/Math.max(b.naturalWidth||112,b.naturalHeight||112)),y=document.createElement("canvas");y.width=Math.max(1,Math.round((b.naturalWidth||112)*w)),y.height=Math.max(1,Math.round((b.naturalHeight||112)*w)),y.getContext("2d").drawImage(b,0,0,y.width,y.height),URL.revokeObjectURL(u);let v=y.toDataURL("image/webp",.9);v.startsWith("data:image/webp")||(v=y.toDataURL("image/png")),g(v)},b.onerror=()=>{URL.revokeObjectURL(u),m(new Error("not an image"))},b.src=u}),r=async(p,g)=>{if(g)try{e.art[p]=await a(g),this._sheet={...e}}catch{this._say(`${g.name} is not a picture this browser can open. Try a PNG or JPG.`)}},l=async p=>{let g=0,m=[];for(let u of p){let b=o(u.name),_=e.apps.find(w=>o(w)===b)||e.apps.find(w=>b.includes(o(w))||o(w).includes(b));if(!_){m.push(u.name);continue}try{e.art[_]=await a(u),g++}catch{m.push(u.name)}}this._sheet={...e},this._say(m.length?`Matched ${g}. Could not place: ${m.join(", ")}. Use Choose next to the app instead.`:`Matched all ${g}`)},c=(p,g)=>{let m=document.createElement("input");m.type="file",m.accept="image/*",m.multiple=p,m.onchange=()=>g([...m.files]),m.click()},d=e.apps.filter(p=>e.art[p]).length;return s("Pictures for apps",h`<p class="sheet-title" style="margin-bottom:2px">Pictures for apps</p>
        <p class="sub" style="margin:0 0 8px">Pick a picture from this device for each app. ${d} of ${e.apps.length} have one. Pictures are saved with your settings, so there is no folder to set up.</p>
        <div class="scroll">${e.apps.map(p=>h`<div class="setrow">
          <span style="display:flex;align-items:center;gap:12px;min-width:0"><span style="flex:0 0 44px;height:44px;display:grid;place-items:center;border-radius:10px;background:var(--key-2)">${e.art[p]?h`<img alt="" src=${e.art[p]} style="max-width:36px;max-height:36px;object-fit:contain" />`:f}</span><span>${p}</span></span>
          <span style="display:flex;gap:6px">${e.art[p]?h`<button class="val red" @click=${()=>{delete e.art[p],this._sheet={...e}}}>Remove</button>`:f}
            <button class="val ${e.art[p]?"":"go"}" aria-label=${`Choose a picture for ${p}`} @click=${()=>c(!1,g=>r(p,g[0]))}>${e.art[p]?"Change":"Choose"}</button></span></div>`)}</div>
        <div class="btnrow"><button class="key" @click=${()=>c(!0,l)}>Choose several at once</button><button class="key" @click=${i}>Cancel</button>
          <button class="key go" @click=${async()=>{this._put("theater","appArt",Object.fromEntries(Object.entries(e.art).filter(([,p])=>p))),this._sheet=null,await this._save()}}>Save pictures</button></div>`)}return e.type==="news"?s("What's new",h`<p class="sheet-title">What's new</p>
        <div class="scroll">${Tn.map(([o,a])=>h`<div class="setrow"><span><b style="font-weight:600">Version ${o}</b><br /><small class="sub">${a}</small></span></div>`)}</div>
        <div class="btnrow"><button class="key go" @click=${i}>Done</button></div>`):e.type==="copy"?s(e.title,h`<p class="sheet-title">${e.title}</p><p class="sub" style="margin-bottom:8px">${e.hint}</p>
        <textarea class="field" readonly aria-label=${e.title} .value=${e.text}></textarea>
        <div class="btnrow"><button class="key" @click=${i}>Close</button>
          <button class="key go" @click=${async()=>{try{await navigator.clipboard.writeText(e.text),this._say("Copied")}catch{this._say("Could not copy. Select the text and copy it by hand.")}}}>Copy</button></div>`):f},t._appsCard=function(){let e=this.d.theater,s=this._st(this.d.entities.player),i=s&&s.attributes.source_list||[],o=(e.apps||[]).filter(a=>i.includes(a));return this._card("Apps and showtime",this._row("Apps on the Theater tab",s?i.length?o.length?o.join(", "):`The first ${Math.min(12,i.length)} of ${i.length}`:"This player does not list its apps":"Choose the main player first",h`<button class="val" ?disabled=${!i.length} @click=${()=>this._opts({title:"Apps to show",multi:!0,options:i.map(a=>[a,a]),selected:o,hint:"Shown in the order you tick them. Choose none to show the first twelve.",done:a=>this._put("theater","apps",a)})}>Choose</button>`),this._row("Pictures for apps",Object.keys(e.appArt||{}).length?`${Object.keys(e.appArt).length} apps have your own picture`:"Each app shows a plain symbol until you pick a picture for it",h`<button class="val" ?disabled=${!i.length} @click=${()=>this._sheet={type:"appart",apps:o.length?o:i.slice(0,12),art:{...e.appArt||{}}}}>Set up</button>`),this._row("Warm-up before showtime",this._hass.states[Q]?"How early the scene starts, so the projector is ready":"Showtime needs one more part. Tap Update under System.",this._stepper(e.showLead==null?3:e.showLead,a=>this._put("theater","showLead",a),{step:1,min:0,max:15,unit:" min",label:"Warm-up before showtime"})))},t._watchCard=function(){let s=(this._data.watchLog||[]).filter(o=>o.n*1e3>Date.now()-30*864e5),i=async()=>{this._sheet={type:"watch",busy:!0};let o=await Ie(this);this._sheet&&this._sheet.type==="watch"&&(this._sheet={type:"watch"}),o||this._say("Home Assistant history could not be read, so this shows what was already kept")};return this._card("Watch log",this._row(s.length?`${s.length} showings in the last 30 days`:"Nothing in the last 30 days",s.length?`${Lt(s.reduce((o,a)=>o+a.d,0))} watched`:"What played and for how long, from Home Assistant history",h`<button class="val" @click=${i}>Open</button>`))},t._p_messages=function(){let e=this.d.messages,s=o=>a=>this._put("messages",o,a),i=Ii(this._hass);return h`<div class="cols">
      <div class="stack">
        ${this._card("Phones",this._row("Notifications go to",i.length?e.phones.length?e.phones.map(Ts).join(", "):"No phones chosen":"No phones with the Home Assistant app were found",h`<button class="val ${e.phones.length?"":"go"}" ?disabled=${!i.length} @click=${()=>this._opts({title:"Phones to notify",multi:!0,options:i.map(o=>[o,Ts(o)]),selected:e.phones,done:s("phones")})}>Choose</button>`),this._row("Used by","Controls in a notification, the Live Activity, the left-home reminder and health alerts. Each is switched on under Shortcuts or System.",f))}
      </div>
      <div class="stack">
        ${this._card("Doorbell",this._row("Doorbell",e.doorbell?`${this._name(e.doorbell)}. A note appears on the theater screens when it rings.`:"A note on the theater screens when someone rings",h`${e.doorbell?h`<button class="val red" @click=${()=>s("doorbell")("")}>Remove</button>`:f}<button class="val ${e.doorbell?"":"q"}" @click=${()=>this._pick({title:"Choose the doorbell",crumb:"Phones",domains:["event","binary_sensor"],multi:!1,selected:e.doorbell?[e.doorbell]:[],done:o=>o[0]&&s("doorbell")(o[0])})}>${e.doorbell?"Change":"Choose"}</button>`),this._row("Show the note on this screen","Turn off on a phone that should not get the pop-up",this._sw(Pe(),()=>{Ri(!Pe()),this.requestUpdate()},"Show the doorbell note on this screen")))}
      </div>
    </div>`},t._p_shortcuts=function(){let e=this.d.shortcuts,s=this.d.messages,i=this._hass,o=y=>v=>this._put("shortcuts",y,v),a=this.d.scenes,r=y=>!!i.states[`script.${y}`],l=y=>h`<span class="dot ${y?"g":"o"}"></span>`,c=y=>h`<button class="val" @click=${()=>this._sheet={type:"howto",id:y}}>Show me how</button>`,d=Xi(this.d),p=y=>(d.find(([v])=>v===y)||["","Nothing"])[1],g=y=>(a.find(v=>v.id===y)||{name:"Nothing"}).name,m=e.button,u=(y,v)=>this._row(v,"",h`<button class="val" ?disabled=${!m.entity} @click=${()=>this._opts({title:v,options:d,selected:[m[y]],done:x=>o("button")({...m,[y]:x})})}>${p(m[y])}</button>`),b=e.people.map(y=>`${this._name(y)}${zs(i,y)?"":" (no phone found)"}`),_=async()=>{let y=[];try{y=await i.callWS({type:"tag/list"})}catch{}let v=y.filter(x=>!e.tags.some(S=>S.tag===x.id));if(!v.length)return this._sheet={type:"howto",id:"tag"};this._opts({title:"Choose a tag",options:v.map(x=>[x.id,x.name||x.id]),hint:"Tags you have written with the Home Assistant app.",done:x=>o("tags")([...e.tags,{tag:x,name:(v.find(S=>S.id===x)||{}).name||"Tag",first:"movie",second:"off"}])})},w=(y,v,x)=>this._opts({title:x,options:a.map(S=>[S.id,S.name]),selected:[e.tags[y][v]],done:S=>o("tags")(e.tags.map((T,M)=>M===y?{...T,[v]:S}:T))});return h`<div class="cols">
      <div class="stack">
        ${this._card("Siri and the Home Assistant app",this._row("How it works","Each line below is a script in Home Assistant. Siri, lock-screen buttons and the Apple Watch can all run them.",c("siri")),...a.map(y=>this._row(`Theater: ${y.name}`,r(`theater_do_${y.id}`)?"Ready":"Made when you save or update",f,l(r(`theater_do_${y.id}`)))),this._row("Theater: Play or pause, Volume up, Volume down, Lights up",r("theater_key_pause")?"Ready":"Made when you save or update",f,l(r("theater_key_pause"))))}
        ${this._card("Phone",this._row("Lock-screen buttons","Pause, volume and lights up",c("widget")),this._row("Controls in a notification",s.phones.length?"Appears on the chosen phones while a movie plays":"Choose phones under Phones first",this._sw(e.nowPlaying&&s.phones.length>0,()=>o("nowPlaying")(!e.nowPlaying),"Controls in a notification")),this._row("Live Activity on the lock screen",s.phones.length?"The title and time left while a movie plays. iPhone only.":"Choose phones under Phones first",h`${c("live")}${this._sw(e.live&&s.phones.length>0,()=>{let y=location.pathname.split("/")[1];this._put("shortcuts","live",!e.live),y&&this._put("shortcuts","liveUrl",`/${y}/theater`)},"Live Activity on the lock screen")}`),this._row("Ask before I leave it on","If someone leaves home and the projector is on",this._sw(e.leave,()=>o("leave")(!e.leave),"Ask before I leave it on")),this._row("People to ask",b.length?b.join(", "):"Nobody chosen",h`<button class="val" @click=${()=>this._pick({title:"Who should be asked?",crumb:"Shortcuts",domains:["person"],multi:!0,noun:"person",selected:e.people,done:o("people")})}>Choose</button>`))}
      </div>
      <div class="stack">
        ${this._card("Tap tags",...e.tags.map((y,v)=>this._row(y.name,`Tap: ${g(y.first)}. Tap again: ${g(y.second)}.`,h`<button class="val" @click=${()=>w(v,"first","First tap")}>First tap</button>
                <button class="val" @click=${()=>w(v,"second","Tap again")}>Tap again</button>
                <button class="val red" @click=${()=>o("tags")(e.tags.filter((x,S)=>S!==v))}>Remove</button>`)),this._row("Add a tag","A sticker by the door that starts movie night",h`<button class="val" @click=${()=>this._sheet={type:"howto",id:"tag"}}>Show me how</button><button class="val go" @click=${_}>Add</button>`))}
        ${this._card("Wall button",this._row("Button",m.entity?this._name(m.entity):"Any wireless button Home Assistant shows as an event",h`${m.entity?h`<button class="val red" @click=${()=>o("button")({...m,entity:""})}>Clear</button>`:f}<button class="val ${m.entity?"":"q"}" @click=${()=>this._pick({title:"Choose the button",crumb:"Shortcuts",domains:["event"],multi:!1,selected:m.entity?[m.entity]:[],done:y=>y[0]&&o("button")({...m,entity:y[0]})})}>${m.entity?"Change":"Choose a button"}</button>`),u("once","Press once"),u("twice","Press twice"),u("hold","Hold"))}
      </div>
    </div>`},t._healthList=function(){let e=this.d.entities,s=this.d.lighting;return[["Projector",[e.projector]],["Receiver",[e.receiver]],["Apple TV",[e.player]],["Ceiling lights",[...s.columns.left,...s.columns.center,...s.columns.right],"light"],["Wall sconces",s.wall,"light"],["Entry sconces",s.entry,"light"],["Screen glow",s.glow||[],"light"],["Music",[e.music]],...this.d.basement.rooms.map(i=>[i.name,[i.zone]]),...this.d.devices.players.map(i=>[i.name,[i.entity]]),...this.d.devices.extra.map(i=>[i.name,i.ids,i.kind==="light"?"light":void 0])].filter(([,i])=>i.length)},t._snapshot=function(){let e=this._hass,s=[`Theater Control ${this.constructor.VERSION||""} (parts v${Es})`,`Home Assistant ${e.config&&e.config.version||"unknown"}`,`Taken ${new Date().toString()}`,`Screen ${window.innerWidth}x${window.innerHeight}, admin ${B(e)?"yes":"no"}`,`Browser ${navigator.userAgent}`,"","Home Assistant parts:"];(this._parts?this._parts.pieces:[]).forEach(o=>s.push(`  ${o.name}: ${o.state}`)),s.push("","Devices:"),this._healthList().forEach(([o,a])=>a.forEach(r=>{let l=e.states[r],c=l&&l.attributes||{},d=["source","sound_mode","volume_level","brightness","app_name"].filter(p=>c[p]!=null).map(p=>`${p}=${c[p]}`);s.push(`  ${o}: ${r} = ${l?l.state:"NOT FOUND"}${l&&l.last_updated?`, updated ${Pn(l.last_updated)}`:""}${d.length?` (${d.join(", ")})`:""}`)}));let i=this.d;return s.push("",`Scenes: ${i.scenes.map(o=>o.name).join(", ")}`,`Rooms: ${i.basement.rooms.map(o=>o.name).join(", ")}`,`Phones: ${i.messages.phones.length}, tags: ${i.shortcuts.tags.length}, wall button: ${i.shortcuts.button.entity||"none"}`,`Recent changes: ${(this._data.changes||[]).slice(0,5).map(o=>`${o.label} (${o.text})`).join("; ")||"none"}`),s.join(`
`)},t._p_health=function(){let e=this._hass,s=this.d.health,i=this.d.messages,o=m=>u=>this._put("health",m,u),a=this._healthList(),r=m=>{let u=m.map(v=>e.states[v]),b=u.filter(Boolean),_=b.filter(v=>this._up(v)),w=_.map(v=>v.last_updated).filter(Boolean).sort().pop();return{state:b.length?_.length===m.length?"ok":_.length?"part":"down":"none",up:_.length,last:w,down:m.filter((v,x)=>!u[x]||!this._up(u[x]))}},l=async(m,u,b)=>{if(b==="light")return this._flash(u);this._call("homeassistant","update_entity",{entity_id:u}),await Ys(1500),this._say(r(u).state==="ok"?`${m} answered`:`${m} did not answer`)},c=async(m,u)=>{if(this._busy)return;if(this._busy=!0,this._say(`Trying to wake ${m}`),this._call("homeassistant","update_entity",{entity_id:u}),await Ys(2500),u.some(_=>!this._up(this._st(_)))&&B(e)){try{await e.callService("homeassistant","reload_config_entry",{entity_id:u.filter(_=>e.states[_])})}catch{}await Ys(6e3)}this._busy=!1;let b=u.filter(_=>!this._up(this._st(_)));this._say(b.length?`${m} is still not answering. Check its power and network.`:`${m} is answering again`)},d=a.map(([m,u,b])=>{let _=r(u),w=u.length>1?`${_.up} of ${u.length} answering`:this._name(u[0]),y=_.state==="none"?"Not found in Home Assistant":_.state==="ok"?_.last?Pn(_.last):"Answering":_.state==="part"?`${this._name(_.down[0])} is silent`:"No answer";return this._row(m,w,h`<span class="where" style=${_.state==="ok"?"":`color:${_.state==="part"?"var(--lamp)":"#ff8f86"}`}>${y}</span>
          ${_.state==="ok"?h`<button class="val" @click=${()=>l(m,u,b)}>Test</button>`:_.state==="none"?h`<button class="val" @click=${()=>this._go(b==="light"?"lighting":"devices",m)}>Choose</button>`:h`<button class="val go" ?disabled=${this._busy} @click=${()=>c(m,_.down)}>Try to fix</button>`}`,h`<span class="dot ${_.state==="ok"?"g":_.state==="part"?"o":_.state==="down"?"r":""}"></span>`)}),p=a.filter(([,m])=>r(m).state!=="ok").length,g=this._parts;return h`<div class="cols" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)">
      <div class="stack">${this._card(`${a.length} parts, ${p?`${p} ${p===1?"needs":"need"} attention`:"all answering"}`,...d)}</div>
      <div class="stack">
        ${this._card("When something breaks",this._row("Copy a support snapshot","Setup, versions and every status, as text to paste",h`<button class="val go" @click=${()=>this._sheet={type:"copy",title:"Support snapshot",hint:"Copy this and paste it into a chat when you ask for help. It holds device names and states, no passwords.",text:this._snapshot()}}>Copy</button>`),this._row("Alert my phone",i.phones.length?"If the projector, receiver, Apple TV, music or a room stops answering":"Choose phones under Phones first",this._sw(s.alert&&i.phones.length>0,()=>o("alert")(!s.alert),"Alert my phone")),this._row("Wait before alerting","",this._stepper(s.wait,o("wait"),{step:1,min:1,max:30,unit:" min",label:"Wait before alerting"})))}
        ${this._card("Home Assistant parts",this._row(g?g.overall==="ok"?"Installed and up to date":"Needs attention":"Checking","Scripts, rules and helpers this panel made",h`<button class="val" @click=${()=>this._go("system","Home Assistant parts")}>Open</button>`,h`<span class="dot ${g&&g.overall==="ok"?"g":"o"}"></span>`))}
        ${this._card("What's new",...Tn.slice(0,2).map(([m,u])=>this._row(`Version ${m}`,u)),this._row("Earlier versions","",h`<button class="val" @click=${()=>this._sheet={type:"news"}}>Read</button>`))}
      </div>
    </div>`}}var Ye=()=>Math.random().toString(36).slice(2,8),Nn="custom:theater-more-card",ra=n=>({title:n.name,path:`more-${n.id}`,icon:"mdi:dots-grid",type:"panel",cards:[{type:Nn,tab:n.id}]}),Ke=n=>((n.cards||[]).find(t=>t&&t.type===Nn&&t.tab)||{}).tab;function zn(n){let t=n.prototype,e=(i,o)=>a=>i._put("devices",o,a);t._playersCard=function(){let i=this.d,o=V(i),a=r=>{let l=this._st(r.entity),c=this._up(l),d=[r.entity?l?`${this._name(r.entity)}, ${c?"responding":"not answering"}`:"Home Assistant no longer has it":"Not chosen yet",r.source?`input ${r.source}`:"",r.remote&&this._st(r.remote)?"has a remote":""].filter(Boolean);return this._row(r.name,d.join(", "),h`${r.id==="main"?h`<span class="tag">Main</span>`:f}
          <button class="val ${r.entity?"":"go"}" @click=${()=>this._openPlayer(r.id)}>${r.entity?"Edit":"Choose"}</button>
          ${r.id!=="main"?h`<button class="val red" @click=${()=>e(this,"players")(i.devices.players.filter(p=>p.id!==r.id))}>Remove</button>`:f}`,h`<span class="dot ${l?c?"g":"o":""}"></span>`)};return this._card("Players in the theater",...o.map(a),this._row("Add a player","A Blu-ray player, console or second streamer. With more than one, the Theater tab gets a player switch.",h`<button class="val go" ?disabled=${i.devices.players.length>=4}
        @click=${()=>this._pick({title:"Choose the player",crumb:"Devices",domains:["media_player"],multi:!1,selected:[],done:r=>{if(!r[0])return;let l=Ye();e(this,"players")([...this.d.devices.players,{id:l,name:this._name(r[0]).slice(0,18),entity:r[0],remote:"",source:""}]),this._openPlayer(l)}})}>Add</button>`))},t._openPlayer=function(i){this._sheet={type:"player",id:i}},t._playerPatch=function(i,o){let a=this.d.devices;i==="main"?("name"in o&&e(this,"mainName")(o.name),"source"in o&&e(this,"mainSource")(o.source),"entity"in o&&this._put("entities","player",o.entity),"remote"in o&&this._put("entities","remote",o.remote)):e(this,"players")(a.players.map(r=>r.id===i?{...r,...o}:r))},t._addedCards=function(){let i=this.d,o=i.devices,a=l=>o.extra.filter(c=>c.place===`tab:${l.id}`).length,r=l=>this._pick({title:l?"Choose devices to add":"Choose a device to add",crumb:"Devices",domains:Wi,multi:l,noun:"device",flash:!0,selected:[],done:c=>{if(!c.length)return;let d=Ne(this._hass,c[0]);this._sheet={type:"dev",isNew:!0,joined:!1,sameKind:c.every(p=>Ne(this._hass,p)===d),dev:{id:Ye(),name:this._name(c[0]).slice(0,28),ids:c,kind:d,place:"theater"},tabName:""}}});return h`${this._card("Added devices",...o.extra.map(l=>{let c=l.ids.filter(d=>this._up(this._st(d))).length;return this._row(l.name,`${Ee[l.kind]||"Device"}${l.ids.length>1?`, ${l.ids.length} together`:""}${c===l.ids.length?"":", not answering"}`,h`<span class="tag">${Fi(i,l.place)}</span><button class="val" @click=${()=>this._sheet={type:"dev",dev:{...l},tabName:""}}>Edit</button>`,h`<span class="dot ${c===l.ids.length?"g":c?"o":"r"}"></span>`)}),this._row("Add a device","Anything Home Assistant knows about: plugs, shades, fans, TVs, sensors, locks, cameras and more",h`<button class="val" @click=${()=>r(!0)}>Add many</button><button class="val go" @click=${()=>r(!1)}>Add</button>`))}
      ${o.tabs.length?this._card("Your tabs",...o.tabs.map(l=>this._row(l.name,`${a(l)} ${a(l)===1?"device":"devices"}`,h`<button class="val" @click=${()=>this._askText("Tab name",l.name,c=>e(this,"tabs")(o.tabs.map(d=>d.id===l.id?{...d,name:c}:d)))}>Rename</button>
                  <button class="val red" @click=${()=>this._confirm(`Remove the ${l.name} tab?`,"Its devices stay in your list and move to Scenes only.","Remove tab",()=>{e(this,"tabs")(o.tabs.filter(c=>c.id!==l.id)),e(this,"extra")(this.d.devices.extra.map(c=>c.place===`tab:${l.id}`?{...c,place:"none"}:c))})}>Remove</button>`)),this._row("Tabs on the dashboard",B(this._hass)?"Added and removed for you when you save":"An admin has to save for tabs to appear",h`<button class="val" @click=${()=>this._syncTabs(!0)}>Check now</button>`)):f}`},t._syncTabs=async function(i){let o=this._hass,a=s(this).devices.tabs,r=location.pathname.split("/")[1],l=r&&r!=="lovelace"?r:null;try{let c=await o.callWS({type:"lovelace/config",url_path:l,force:!1});if(!c||!Array.isArray(c.views))throw new Error("This dashboard is not one that can be edited from here.");let d=c.views.filter(p=>!Ke(p)||a.some(g=>g.id===Ke(p)));if(d=d.map(p=>{let g=a.find(m=>m.id===Ke(p));return g&&p.title!==g.name?{...p,title:g.name}:p}),a.forEach(p=>{if(d.some(m=>Ke(m)===p.id))return;let g=d.findIndex(m=>(m.cards||[]).some(u=>u&&u.type==="custom:theater-settings-card"));d.splice(g<0?d.length:g,0,ra(p))}),JSON.stringify(d)===JSON.stringify(c.views))return i&&this._say("Your tabs are all on the dashboard");await o.callWS({type:"lovelace/config/save",url_path:l,config:{...c,views:d}}),this._say("Dashboard tabs updated")}catch(c){if(!a.length&&!i)return;let d=a.map(p=>`  - title: ${p.name}
    path: more-${p.id}
    icon: mdi:dots-grid
    type: panel
    cards:
      - type: custom:theater-more-card
        tab: ${p.id}`).join(`
`);this._sheet={type:"copy",title:"Add the tabs by hand",hint:`Home Assistant would not let this panel edit the dashboard (${c&&c.message||"no reason given"}). Open the dashboard, tap the pencil, the three dots, then Raw configuration editor, and paste this at the very bottom.`,text:d}}};let s=i=>i.d;t._renderSheetDev=function(i,o,a){let r=this.d,l=r.devices;if(i.type==="player"){let c=V(r).find(m=>m.id===i.id);if(!c)return f;let d=()=>this._openPlayer(c.id),p=this._st(r.entities.receiver),g=p&&p.attributes.source_list||[];return o(c.name,h`<p class="sheet-title">${c.name}</p>
        <div class="setrow"><span>Name<br /><small class="sub">Shown on the player switch</small></span><button class="val" @click=${()=>this._askText("Player name",c.name,m=>{this._playerPatch(c.id,{name:m.slice(0,18)}),d()})}>${c.name}</button></div>
        <div class="setrow"><span>Device<br /><small class="sub">${c.entity?this._name(c.entity):"Not chosen yet"}</small></span><button class="val ${c.entity?"":"go"}" @click=${()=>this._pick({title:`Choose ${c.name}`,crumb:"Devices",domains:["media_player"],multi:!1,selected:c.entity?[c.entity]:[],done:m=>{m[0]&&this._playerPatch(c.id,{entity:m[0]}),d()}})}>${c.entity?"Change":"Choose"}</button></div>
        <div class="setrow"><span>Remote<br /><small class="sub">${c.remote?this._name(c.remote):"None. The Remote view is hidden for this player."}</small></span>
          <span style="display:flex;gap:6px">${c.remote?h`<button class="val red" @click=${()=>{this._playerPatch(c.id,{remote:""}),d()}}>Clear</button>`:f}<button class="val" @click=${()=>this._pick({title:`Choose the remote for ${c.name}`,crumb:"Devices",domains:["remote"],multi:!1,selected:c.remote?[c.remote]:[],done:m=>{m[0]&&this._playerPatch(c.id,{remote:m[0]}),d()}})}>${c.remote?"Change":"Choose"}</button></span></div>
        <div class="setrow"><span>Receiver input<br /><small class="sub">${g.length?"Switched to when you pick this player":"Choose the receiver first to see its inputs"}</small></span>
          <button class="val" ?disabled=${!g.length} @click=${()=>this._opts({title:`Receiver input for ${c.name}`,options:[["","None"],...g.map(m=>[m,m])],selected:[c.source||""],done:m=>{this._playerPatch(c.id,{source:m}),d()}})}>${c.source||"None"}</button></div>
        <div class="btnrow"><button class="key go" @click=${a}>Done</button></div>`)}if(i.type==="dev"){let c=i.dev,d=(_,w={})=>this._sheet={...i,...w,dev:{...c,..._}},p=i.isNew&&c.ids.length>1,g=[...As,...l.tabs.map(_=>[`tab:${_.id}`,`${_.name} tab`]),["new","A new tab"],["none","Nowhere"]],m=c.kind,u=()=>{let _=c.place,w=l.tabs;if(_==="new"){let x=(i.tabName||"").trim();if(!x)return this._say("Type a name for the new tab");let S={id:Ye(),name:x.slice(0,20)};w=[...w,S],e(this,"tabs")(w),_=`tab:${S.id}`}let y=(c.name||"").trim()||"Device",v=l.extra;i.isNew?p&&!i.joined?v=[...v,...c.ids.map(x=>({id:Ye(),name:this._name(x).slice(0,28),ids:[x],kind:Ne(this._hass,x),place:_}))]:v=[...v,{...c,name:y,place:_}]:v=v.map(x=>x.id===c.id?{...c,name:y,place:_}:x),e(this,"extra")(v),this._sheet=null,this._say(i.isNew?"Added. Tap Save to keep it.":"Changed. Tap Save to keep it.")},b=i.isNew?p?`Add ${c.ids.length} devices`:`Add ${c.name}`:c.name;return o(b,h`<p class="sheet-title" style="margin-bottom:2px">${b}</p>
        <p class="sub" style="margin:0 0 10px">${p&&!i.joined?"Each one becomes its own tile, named after the device.":`Recognized as: ${(Ee[m]||"Device").toLowerCase()}. ${Vi[m]||""}`}</p>
        ${p&&i.sameKind?h`<div class="setrow"><span>Treat them as one device<br /><small class="sub">One tile that controls all ${c.ids.length} together</small></span>${this._sw(i.joined,()=>d({},{joined:!i.joined}),"Treat them as one device","var(--screen)")}</div>`:f}
        ${!p||i.joined?h`<label class="sub" for="devname">Name</label><input id="devname" class="field" maxlength="28" .value=${c.name} @input=${_=>c.name=_.target.value} />`:f}
        <p class="sub" style="margin:12px 0 6px">Where should it show?</p>
        <div class="chipset" style="justify-content:flex-start">${g.map(([_,w])=>h`<button class="chip2" aria-pressed=${c.place===_} @click=${()=>d({place:_})}>${w}</button>`)}</div>
        <p class="sub" style="margin:8px 0 0">${c.place==="new"?"":c.place==="none"?"Hidden from the screens. Still usable in scenes, tap tags and the wall button.":c.place.startsWith("tab:")?"Shown as a tile on that tab.":"Shown behind the Devices button at the top of that tab, so the layout you know does not move."}</p>
        ${c.place==="new"?h`<input class="field" aria-label="Name for the new tab" placeholder="Name for the new tab, such as Snack bar" maxlength="20" .value=${i.tabName||""} @input=${_=>i.tabName=_.target.value} />`:f}
        ${!p&&["switch","light","fan","media","tv"].includes(m)?h`<div class="setrow"><span>Hold to turn off<br /><small class="sub">Stops it being switched off by a stray tap</small></span>${this._sw(!!c.guard,()=>d({guard:!c.guard}),"Hold to turn off","var(--screen)")}</div>`:f}
        ${!p&&(m==="tv"||m==="media")?h`<div class="setrow"><span>Turn on with<br /><small class="sub">${c.onWith?this._name(c.onWith):Nt(c.ids[0],this._st(c.ids[0]),!0)?"The device itself. Nothing else needed.":"It does not accept a power-on command. Pick a script, switch or button that wakes it."}</small></span>
          <span style="display:flex;gap:6px">${c.onWith?h`<button class="val red" @click=${()=>d({onWith:""})}>Clear</button>`:f}<button class="val" @click=${()=>{let _={...i,dev:{...c}};this._pick({title:`What turns ${c.name} on?`,crumb:"Devices",domains:je,multi:!1,selected:c.onWith?[c.onWith]:[],done:w=>this._sheet={..._,dev:{..._.dev,...w[0]?{onWith:w[0]}:{}}}})}}>Choose</button></span></div>`:f}
        ${!p&&m==="binary"?h`<div class="setrow"><span>Pause the movie when it opens<br /><small class="sub">For a theater door or motion sensor</small></span>${this._sw(!!c.pause,()=>d({pause:!c.pause}),"Pause the movie when it opens","var(--screen)")}</div>`:f}
        ${!p&&m==="sensor"?h`<div class="setrow"><span>Warn at<br /><small class="sub">${c.warn!=null&&c.warn!==""?"Turns amber on screen and alerts the chosen phones":"No warning level"}</small></span>
          <span style="display:flex;gap:6px;align-items:center">${c.warn!=null&&c.warn!==""?h`${this._stepper(Number(c.warn),_=>d({warn:_}),{step:1,min:-50,max:5e3,label:"Warn at"})}<button class="val red" @click=${()=>d({warn:""})}>Off</button>`:h`<button class="val" @click=${()=>d({warn:Math.round(Number(this._st(c.ids[0])?.state)||0)+10})}>Set a level</button>`}</span></div>`:f}
        <div class="btnrow">
          ${i.isNew?f:h`<button class="key danger" @click=${()=>{e(this,"extra")(l.extra.filter(_=>_.id!==c.id)),this._sheet=null}}>Remove</button>`}
          <button class="key" @click=${a}>Cancel</button><button class="key go" @click=${u}>${i.isNew?"Add":"Done"}</button>
        </div>`)}return f},t._sceneDevices=function(i,o){let a=this.d,r=V(a).filter(d=>d.entity),c=a.devices.extra.filter(d=>ze(d.kind,this._hass).length).map(d=>{let p=(i.devices||{})[d.id]||"leave";return this._row(d.name,Ee[d.kind]||"",h`<button class="val ${p==="leave"?"":"go"}" @click=${()=>this._opts({title:`${d.name} in ${i.name}`,options:ze(d.kind,this._hass),selected:[p],done:g=>o({devices:{...i.devices||{},[d.id]:g}})})}>${Hi(d.kind,p,this._hass)}</button>`)});return h`${r.length>1?this._card("Player",this._row("Which player this scene starts","Its receiver input is used instead of the Source above",this._seg([...r.map(d=>[d.id,d.name]),["","Whichever is showing"]],i.use||"",d=>o({use:d}),"Player"))):f}
      ${c.length?this._card("Added devices",...c):f}`}}var la="https://api.movieofthenight.com/v4",jn="streaming-availability.p.rapidapi.com";var $t="tcc:watch:";var C={apple:{name:"Apple TV+",app:/^(apple )?tv(\+)?$/i,id:/TVWatchList|com\.apple\.tv\b/i},disney:{name:"Disney+",app:/disney/i,id:/disney/i},hulu:{name:"Hulu",app:/hulu/i,id:/hulu/i},peacock:{name:"Peacock",app:/peacock/i,id:/peacock/i},netflix:{name:"Netflix",app:/netflix/i,id:/netflix/i,apart:!0}},Ge=Object.keys(C),P="Apple TV",Un=[["","Popular"],["new","New"],["action","Action"],["comedy","Comedy"],["family","Family"],["drama","Drama"],["scifi","Sci-fi"],["thriller","Thriller"],["horror","Horror"],["animation","Animation"],["documentary","Documentary"]],Xe=[["page","Movie link"],["video","Play link"],["app","App link"],["tv","Apple TV app"],["open","Just open the app"]],Wn={page:"The link to the movie's page, as the catalog lists it",video:"The link that starts the movie, where the catalog has one",app:"The same movie, written the way the app's own links are",tv:"Opens the movie in the Apple TV app, which hands it to the service",open:"Opens the app and leaves finding the movie to you"},ve={apple:"page",disney:"page",hulu:"app",peacock:"page",netflix:"open"},Ln=/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,ca=["subscription","free"],ha={uhd:3,qhd:2,hd:1,sd:0},Y=n=>{if(!n)return"";let t=Number(n.amount);return(n.currency||"USD")==="USD"&&Number.isFinite(t)?`$${t.toFixed(2)}`:n.formatted||(Number.isFinite(t)?`${t.toFixed(2)} ${n.currency||""}`.trim():"")};function kt(n,t="us"){let e=(n&&n.streamingOptions||{})[t]||[],s=new Map;e.forEach(o=>{let a=o.service&&o.service.id;if(!a||!o.type||o.type==="addon")return;let r={service:a,type:o.type,link:o.link||"",video:o.videoLink||"",q:ha[o.quality]||0};o.price&&(r.price={amount:Number(o.price.amount),currency:o.price.currency||"USD",formatted:o.price.formatted||""}),o.expiresOn&&(r.leaves=o.expiresOn);let l=`${a}.${o.type}`,c=s.get(l);(!c||r.q>c.q||r.q===c.q&&!!r.price&&!!c.price&&r.price.amount<c.price.amount)&&s.set(l,r)});let i=n.imageSet&&n.imageSet.verticalPoster||{};return{id:String(n.id||n.imdbId||n.title),title:n.title||n.originalTitle||"Untitled",year:n.releaseYear||0,runtime:n.runtime||0,rating:n.rating||0,overview:String(n.overview||"").slice(0,420),genres:(n.genres||[]).map(o=>o.name).slice(0,3),poster:i.w360||i.w240||i.w480||"",big:i.w600||i.w480||i.w720||i.w360||"",opts:[...s.values()].map(({q:o,...a})=>a)}}var W=n=>String(n||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/\([^)]*\)|\[[^\]]*\]/g," ").replace(/[^a-z0-9]+/g," ").trim().replace(/^(the|a|an) (?=\S)/,"");function Vn(n){let t=[],e=new Set;return String(n||"").split(/\r?\n/).forEach(s=>{let i=s.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s+/,"").trim(),o=0,a=i.match(/^(.*?)\s*(?:[([]((?:19|20)\d{2})[)\]]|[,\t]\s*((?:19|20)\d{2}))$/);a&&W(a[1])&&(i=a[1].trim(),o=Number(a[2]||a[3])),i=i.slice(0,120);let r=W(i);!r||e.has(`${r}|${o}`)||(e.add(`${r}|${o}`),t.push(o?{t:i,y:o}:{t:i}))}),t}var In=new WeakMap,pa=n=>{if(!Array.isArray(n)||!n.length)return null;let t=In.get(n);return t||(t={ids:new Set,titles:new Map},n.forEach(e=>{if(!e)return;e.id&&t.ids.add(String(e.id));let s=W(e.t);s&&t.titles.set(s,[...t.titles.get(s)||[],e.y||0])}),In.set(n,t)),t},da=(n,t)=>!!n.id&&String(n.id)===t.id||W(n.t)===W(t.title)&&(!n.y||!t.year||Math.abs(n.y-t.year)<=1);function Fn(n,t){let e=pa(t);if(!e)return!1;if(e.ids.has(n.id))return!0;let s=e.titles.get(W(n.title));return!!s&&s.some(i=>!i||!n.year||Math.abs(i-n.year)<=1)}var Hn=(n,t)=>{let e=Array.isArray(n)?n:[];return Fn(t,e)?e.filter(s=>s&&!da(s,t)):[...e,{id:t.id,t:t.title,...t.year?{y:t.year}:{}}]},Bn=(n,t)=>{let e=Array.isArray(n)?n:[],s=new Set(e.map(i=>`${W(i.t)}|${i.y||0}`));return[...e,...t.filter(i=>!s.has(`${W(i.t)}|${i.y||0}`))].slice(0,3e3)};function Tt(n,t){let e=t&&t.services||[],s=[];e.forEach(l=>{let c=ca.map(d=>n.opts.find(p=>p.service===l&&p.type===d)).find(Boolean);c&&s.push(c)});let i=l=>n.opts.find(c=>c.service==="apple"&&c.type===l&&c.price)||null,a=(["buy","rent","subscription","free"].map(l=>n.opts.find(c=>c.service==="apple"&&c.type===l&&/tv\.apple\.com/i.test(c.link))).find(Boolean)||{}).link||"",r=Fn(n,t&&t.owned)?{service:"apple",type:"owned",link:a,video:""}:null;return{pick:s[0]||null,included:s,rent:i("rent"),buy:i("buy"),tv:a,own:r}}function Js(n,t=!0){return n.own?{kind:"own",text:"Owned",say:`You own this on ${P}`}:n.pick?{kind:"inc",text:C[n.pick.service].name,say:`Included with ${C[n.pick.service].name}`}:t&&n.rent?{kind:"pay",text:`Rent ${Y(n.rent.price)}`,say:`Rent for ${Y(n.rent.price)} on ${P}`}:t&&n.buy?{kind:"pay",text:`Buy ${Y(n.buy.price)}`,say:`Buy for ${Y(n.buy.price)} on ${P}`}:n.rent||n.buy?{kind:"pay",text:"Costs extra",say:`Costs extra on ${P}`}:{kind:"none",text:"Not on yours",say:"Not on your services"}}function Yt(n,t,e=""){if(!n||t==="open")return"";if(t==="tv")return e||"";let s=n.link||n.video||"";if(t==="video")return n.video||s;if(t==="app"&&n.service==="netflix"){let i=(`${n.video||""} ${s}`.match(/netflix\.com\/(?:title|watch)\/(\d+)/)||[])[1];return i?`nflx://www.netflix.com/title/${i}`:s}if(t==="app"){let i=((n.video||"").match(Ln)||s.match(Ln)||[])[0];if(!i)return s;if(n.service==="hulu")return`hulu://watch/${i}`;if(n.service==="peacock")return`https://www.peacocktv.com/deeplink?deeplinkData=${encodeURIComponent(JSON.stringify({pvid:i,type:"PROGRAMME",action:"PLAY"}))}`;if(n.service==="disney")return`https://www.disneyplus.com/browse/entity-${i}`}return s}var ft=(n,t)=>{let e=C[n];return e&&(t||[]).find(s=>e.app.test(String(s).trim()))||""},Gs=(n,t)=>{let e=C[n];return!e||!t?!1:!!t.app_id&&e.id.test(t.app_id)||!!t.app_name&&e.app.test(String(t.app_name).trim())},mt=class extends Error{constructor(t,e){super(e),this.code=t}},St={key:"The catalog did not accept the key. Copy the whole key and paste it again.",limit:"The catalog says this key's lookups are used up for now. Movies already loaded still work.",net:"The movie catalog could not be reached. Check the internet connection, and any content blocker in this browser, then try again.",api:"The movie catalog answered with an error."},ua=n=>/msh[0-9a-z]+jsn/i.test(n),_t=n=>String(n||"").replace(/^[\s"'`\u2018-\u201f]*(x-(rapid)?api-key|api[ _-]?key|key)\s*[:=]\s*/i,"").replace(/[^\x21-\x7e]/g,"").replace(/^["'`]+|["'`]+$/g,""),Rn=n=>{let t=5381;for(let e=0;e<n.length;e++)t=(t<<5)+t+n.charCodeAt(e)>>>0;return t.toString(36)},ma=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},gt=class{constructor(t,{country:e="us",fetcher:s,storage:i,now:o}={}){this.key=_t(t),this.country=e,this._fetch=s||((...a)=>fetch(...a)),this._store=i===void 0?ma():i,this._now=o||(()=>Date.now()),this._mem=new Map}catalogs({services:t,only:e,free:s}){let o=(e?[e]:t||[]).filter(a=>C[a]).flatMap(a=>a==="peacock"?["peacock.subscription","peacock.free"]:[`${a}.subscription`]);return!e&&!s&&o.push("apple.rent","apple.buy"),o}async browse({services:t,only:e="",free:s=!1,genre:i="",cursor:o=""}={}){let a={country:this.country,show_type:"movie",series_granularity:"show",catalogs:this.catalogs({services:t,only:e,free:s}).join(","),order_by:"popularity_1month",order_direction:"desc"};if(!a.catalogs)return{movies:[],next:""};i==="new"?a.year_min=new Date(this._now()).getFullYear()-1:i&&(a.genres=i),o&&(a.cursor=o);let r=await this._get("/shows/search/filters",a);return{movies:(r.shows||[]).map(l=>kt(l,this.country)),next:r.hasMore&&r.nextCursor?r.nextCursor:""}}async about({services:t,genres:e=[],keyword:s="",from:i=0,to:o=0}={}){let a={country:this.country,show_type:"movie",series_granularity:"show",catalogs:this.catalogs({services:t}).join(","),order_by:"popularity_alltime",order_direction:"desc"};return a.catalogs?(e.length&&(a.genres=e.join(","),a.genres_relation="and"),s&&(a.keyword=s),i&&(a.year_min=i),o&&(a.year_max=o),{movies:((await this._get("/shows/search/filters",a)).shows||[]).map(l=>kt(l,this.country)),next:""}):{movies:[],next:""}}known(){if(!this._warm&&this._store){this._warm=!0;try{for(let e=0;e<this._store.length;e++){let s=this._store.key(e);if(s&&s.startsWith($t)&&!this._mem.has(s.slice($t.length))){let i=JSON.parse(this._store.getItem(s));i&&i.v&&this._mem.set(s.slice($t.length),i)}}}catch{}}let t=new Map;return this._mem.forEach(e=>{(Array.isArray(e.v)?e.v:e.v&&e.v.shows||[]).forEach(i=>{i&&i.id!=null&&!t.has(String(i.id))&&t.set(String(i.id),kt(i,this.country))})}),[...t.values()]}async search(t){let e=await this._get("/shows/search/title",{title:t,country:this.country,show_type:"movie",series_granularity:"show"});return{movies:(Array.isArray(e)?e:e.shows||[]).map(s=>kt(s,this.country)),next:""}}async byTmdb(t,e){let s=(t||[]).map(String).filter(Boolean);if(!s.length)return[];let i=Rn(`tmdb:${this.country}:${s.join(",")}`),o=this._read(i);if(o)return o.map(l=>kt(l,this.country));let a=[],r=null;for(let l=0;l<s.length;l+=4){let c=await Promise.all(s.slice(l,l+4).map(d=>this._ask(`/shows/movie/${encodeURIComponent(d)}`,`country=${encodeURIComponent(this.country)}&series_granularity=show`).then(p=>p&&p.id!=null&&p.title?Ks(p,this.country):null,p=>(p.code!=="api"&&(r=p),null))));if(a.push(...c.filter(Boolean)),r)break;e&&e(a.map(d=>kt(d,this.country)))}if(r&&!a.length)throw r;return r||this._write(i,a),a.map(l=>kt(l,this.country))}async _get(t,e){let s=Object.keys(e).sort().map(l=>`${l}=${encodeURIComponent(e[l])}`).join("&"),i=Rn(`${t}?${s}`),o=this._read(i);if(o)return o;let a=await this._ask(t,s),r=Array.isArray(a)?a.map(l=>Ks(l,this.country)):{...a,shows:(a.shows||[]).map(l=>Ks(l,this.country))};return this._write(i,r),r}async _ask(t,e){if(!this.key)throw new mt("key",St.key);let s=ua(this.key),i=`${s?`https://${jn}`:la}${t}?${e}`,o=s?{"X-RapidAPI-Key":this.key,"X-RapidAPI-Host":jn}:{"X-API-Key":this.key},a;try{a=await this._fetch(i,{headers:o})}catch(r){let c=typeof navigator<"u"&&navigator.onLine===!1?"This device is offline.":r&&r.message?`The browser said: ${String(r.message).slice(0,140)}.`:"";throw new mt("net",`${St.net}${c?` ${c}`:""}`)}if(a.status===401||a.status===403)throw new mt("key",St.key);if(a.status===429)throw new mt("limit",St.limit);if(!a.ok){let r="";try{r=(await a.json()||{}).message||""}catch{}throw new mt("api",r?`${St.api} It said: ${String(r).slice(0,120)}`:St.api)}try{return await a.json()}catch{throw new mt("api",St.api)}}_read(t){let e=this._mem.get(t);if(e&&this._now()-e.t<432e5)return e.v;if(!this._store)return null;try{let s=JSON.parse(this._store.getItem($t+t));if(s&&this._now()-s.t<432e5)return this._mem.set(t,s),s.v}catch{}return null}_write(t,e){let s={t:this._now(),v:e};if(this._mem.set(t,s),!this._store)return;let i=()=>this._store.setItem($t+t,JSON.stringify(s));try{this._prune(24),i()}catch{try{this._prune(4),i()}catch{}}}_prune(t){let e=this._store,s=[];for(let i=0;i<e.length;i++){let o=e.key(i);if(o&&o.startsWith($t)){let a=0;try{a=JSON.parse(e.getItem(o)).t||0}catch{}s.push([o,a])}}s.sort((i,o)=>o[1]-i[1]).slice(t-1).forEach(([i])=>e.removeItem(i))}clear(){if(this._mem.clear(),this._store)try{this._prune(1);for(let t=this._store.length-1;t>=0;t--){let e=this._store.key(t);e&&e.startsWith($t)&&this._store.removeItem(e)}}catch{}}};function Ks(n,t){let e=((n.streamingOptions||{})[t]||[]).map(i=>({service:{id:i.service&&i.service.id},type:i.type,link:i.link,videoLink:i.videoLink,quality:i.quality,price:i.price,expiresOn:i.expiresOn})),s=n.imageSet&&n.imageSet.verticalPoster||{};return{id:n.id,imdbId:n.imdbId,title:n.title,releaseYear:n.releaseYear,runtime:n.runtime,rating:n.rating,overview:String(n.overview||"").slice(0,420),genres:(n.genres||[]).slice(0,3),imageSet:{verticalPoster:{w360:s.w360,w600:s.w600||s.w480}},streamingOptions:{[t]:e}}}function ga(n,t){if(n=n.slice(0,40),t=t.slice(0,40),n===t)return 0;if(!n.length||!t.length)return n.length+t.length;let e=null,s=Array.from({length:t.length+1},(i,o)=>o);for(let i=1;i<=n.length;i++){let o=[i];for(let a=1;a<=t.length;a++){let r=n[i-1]===t[a-1]?0:1,l=Math.min(s[a]+1,o[a-1]+1,s[a-1]+r);e&&i>1&&a>1&&n[i-1]===t[a-2]&&n[i-2]===t[a-1]&&(l=Math.min(l,e[a-2]+1)),o.push(l)}e=s,s=o}return s[t.length]}var Je=(n,t)=>1-ga(n,t)/Math.max(n.length,t.length);function Ze(n,t){let e=W(n),s=W(t);if(!e||!s)return 0;if(e===s)return 1;let i=e.replace(/ /g,""),o=s.replace(/ /g,"");if(i===o)return .98;if(s.startsWith(e))return .95;if(` ${s}`.includes(` ${e}`))return .9;if(o.startsWith(i)&&i.length>=3)return .88;let a=e.split(" "),r=s.split(" "),l=r.length,c=0,d=!1;a.forEach((g,m)=>{let u=0,b=-1;r.forEach((_,w)=>{let y=Je(g,_);g.length>=2&&_.startsWith(g)?y=Math.max(y,.96):m===a.length-1&&g.length>=3&&_.length>g.length&&(y=Math.max(y,Je(g,_.slice(0,g.length))*.9)),y>u&&(u=y,b=w)}),b>=0&&r.splice(b,1),u<.55&&(d=!0),c+=u});let p=c/a.length*(.8+.2*Math.min(1,a.length/l));return d&&(p*=.5),i.length>=4&&(p=Math.max(p,Je(i,o)*.97,o.length>i.length?Je(i,o.slice(0,i.length))*.86:0)),Math.min(.94,p)}function Xs(n,t,e,s=.5){let i=new Set,o=[];return(t||[]).forEach(a=>{if(!a||i.has(a.id))return;i.add(a.id);let r=Ze(n,a.title);if(r<s)return;let l=Tt(a,e),c=l.own||l.pick?2:l.rent||l.buy?1:0;o.push({m:a,score:r,reach:c,literal:fa(n,a.title),order:r*1e3+(a.rating||0)*1.2+c*10+(a.poster?6:0)})}),o.sort((a,r)=>r.order-a.order)}function fa(n,t){let e=W(n).split(" ").filter(Boolean),s=W(t).split(" ").filter(Boolean);return!e.length||!s.length?!1:e.every(i=>s.some(o=>o.startsWith(i)))||s.join("").startsWith(e.join(""))}function Zs(n){let t=n||[];if(!t.length)return t;let e=Math.max(...t.map(a=>a.score)),s=t.some(a=>a.literal)?t.filter(a=>a.literal||a.score>=.95):t.filter(a=>a.score>=e-.2),i=s.filter(a=>a.reach>0||a.score>=.98&&(a.m.rating||0)>=70),o=s.filter(a=>a.reach===0&&a.score>=.98&&(a.m.rating||0)<70).slice(0,4);return i.length||o.length?[...i,...o]:s}var ti=n=>n&&!n.plain?.85:.5,qn=n=>!(n&&!n.plain);function ts(n){let t=W(n).split(" ").filter(Boolean);if(!t.length)return[];let e=a=>a.length>=5?a.slice(0,Math.max(4,Math.ceil(a.length*.55))):a,s=[...t].sort((a,r)=>r.length-a.length)[0],i=[t.map(e).join(" "),e(s),s.length>=6?s.slice(0,3):"",t.length>1?e(t[0]):""],o=W(n);return[...new Set(i)].filter(a=>a&&a.length>=3&&a!==o).slice(0,3)}var _a=[["comedy","Comedy",/^(funny|comedy|comedies|comedic|hilarious|laugh|laughs|silly)$/],["horror","Horror",/^(scary|horror|spooky|creepy|frightening|slasher)$/],["family","Family",/^(family|kids|kid|children|childrens|child)$/],["animation","Animation",/^(animated|animation|cartoon|cartoons|anime|pixar)$/],["romance","Romance",/^(romance|romantic|romcom|love)$/],["action","Action",/^(action|fights|fighting|explosions)$/],["thriller","Thriller",/^(thriller|thrillers|suspense|suspenseful|tense)$/],["scifi","Sci-fi",/^(scifi|sci|futuristic)$/],["documentary","Documentary",/^(documentary|documentaries|doc|docs)$/],["western","Western",/^(western|westerns|cowboy|cowboys)$/],["war","War",/^(war|wartime)$/],["crime","Crime",/^(crime|mob|mafia|gangster|gangsters)$/],["fantasy","Fantasy",/^(fantasy|magical)$/],["mystery","Mystery",/^(mystery|whodunit|whodunnit|detective)$/],["music","Music",/^(musical|musicals|concert)$/],["history","History",/^(history|historical)$/],["drama","Drama",/^(drama|dramas|dramatic|emotional|sad)$/],["adventure","Adventure",/^(adventure|adventures)$/]],ba=/^(a|an|the|movie|movies|film|films|flick|flicks|about|with|that|where|one|ones|some|something|anything|like|for|and|or|of|in|on|to|from|is|are|it|its|has|have|good|great|best|really|very|show|me|find|watch|want|we|i|us|need|kind|type|sort|old|older)$/;function es(n,t=Date.now()){let e=String(n||"").toLowerCase().replace(/sci[\s-]?fi|science fiction/g,"scifi").replace(/rom[\s-]?com/g,"romcom"),s=new Date(t).getFullYear(),i=[],o=[],a=0,r=0;e.split(/[^a-z0-9']+/).filter(Boolean).forEach(p=>{let g=p.match(/^(?:(19|20)(\d)0|(\d)0)'?s$/),m=_a.find(([,,u])=>u.test(p));if(g){let u=g[1]?+`${g[1]}${g[2]}0`:Number(g[3])*10+(Number(g[3])<=2?2e3:1900);a=u,r=u+9}else/^(19[3-9]\d|20[0-4]\d)$/.test(p)&&Number(p)<=s+1?(a=Number(p),r=Number(p)):/^(new|newest|recent|latest)$/.test(p)?(a=s-1,r=0):/^(classic|classics)$/.test(p)?r=1985:m?i.includes(m)||i.push(m):ba.test(p)||o.push(p)});let l=o.join(" ").replace(/'/g,"").trim();if(!i.length&&!a&&!r&&l.length<3)return null;let c=a&&r&&a===r?`from ${a}`:a&&r?`from the ${a}s`:a?"new":r?"classics":"",d=[i.map(p=>p[1]).join(" and "),c,l?`about "${l}"`:""].filter(Boolean).join(", ");return{genres:i.map(p=>p[0]),keyword:l,from:a,to:r,label:d[0].toUpperCase()+d.slice(1),plain:!i.length&&!a&&!r}}var va="https://api.themoviedb.org/3",ei="tcc:people:",Qn=7*24*3600*1e3,wa=16,si=12,ss=20,ya=300,xa=[[/^(marvel|mcu|marvel studios|marvel cinematic universe)$/,"Marvel",["Marvel Studios"]],[/^(pixar|pixar animation|pixar animation studios)$/,"Pixar",["Pixar"]],[/^(disney|walt disney|walt disney pictures)$/,"Disney",["Walt Disney Pictures","Walt Disney Animation Studios"]],[/^(dc|dceu|dc comics|dc universe|dc studios)$/,"DC",["DC Studios","DC Films","DC Entertainment"]],[/^(dreamworks|dreamworks animation)$/,"DreamWorks",["DreamWorks Animation"]],[/^(ghibli|studio ghibli)$/,"Studio Ghibli",["Studio Ghibli"]],[/^(illumination|illumination entertainment)$/,"Illumination",["Illumination"]],[/^(a24)$/,"A24",["A24"]],[/^(blumhouse|blumhouse productions)$/,"Blumhouse",["Blumhouse Productions"]],[/^(lucasfilm)$/,"Lucasfilm",["Lucasfilm Ltd."]]],Yn=n=>K(n).replace(/\s+(movies?|films?)$/,"");function ii(n){let t=Yn(n),e=xa.find(([s])=>s.test(t));return e?{label:`${e[1]} movies`,names:e[2]}:null}var st=class extends Error{constructor(t,e){super(e),this.code=t}},we={key:"TMDB did not accept the key. Copy it again from your TMDB account, under Settings, API.",limit:"TMDB is asking for a pause. Try again in a moment.",net:"TMDB could not be reached. Check the internet connection, and any content blocker in this browser.",api:"TMDB answered with an error."},is=n=>_t(String(n||"").replace(/^\s*(authorization\s*:\s*)?bearer\s+/i,"")),$a=n=>n.length>60||/^eyJ/.test(n),ka=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},K=n=>String(n||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim();function Sa(n,t){let e=K(n).split(" ").filter(Boolean);if(!e.length)return null;let s=null;return(t||[]).slice(0,8).forEach((i,o)=>{if(!i||i.adult||!i.name||!i.id)return;let a=i.known_for_department==="Directing"?"director":i.known_for_department==="Acting"?"cast":"";if(!a)return;let r=Ze(n,i.name),l=Number(i.popularity)||0,c=Array.isArray(i.known_for)?i.known_for.length:0,d=K(i.name).split(" ").includes(e[0]);if(e.length===1?!d||e[0].length<4||l<2&&c<2:r<.82)return;let p=r*100-o*1.5+Math.min(l,20)*.2;(!s||p>s.order)&&(s={id:i.id,name:i.name,job:a,score:r,order:p})}),s?{id:s.id,name:s.name,job:s.job,score:s.score}:null}function Ta(n,t,e=Date.now(),s=si){let i=new Date(e).toISOString().slice(0,10),o=(t&&t.cast||[]).filter(d=>!/^\s*(self|himself|herself|themselves)\b|archive footage|\(voice\) \(uncredited\)|uncredited/i.test(d.character||"")),a=(t&&t.crew||[]).filter(d=>d.job==="Director"),r=n.job==="director"?a:o,l=n.job;r.length||(r=n.job==="director"?o:a,l=n.job==="director"?"cast":"director");let c=ni(r,i).sort((d,p)=>(p.vote_count||0)-(d.vote_count||0)||(p.popularity||0)-(d.popularity||0));return{job:l,known:Kn(c),films:c.slice(0,s).map(oi)}}var ni=(n,t)=>{let e=new Set;return(n||[]).filter(s=>s&&s.id&&s.title&&!s.adult&&!s.video&&s.release_date&&s.release_date<=t&&!e.has(s.id)&&e.add(s.id))},oi=n=>({tmdb:n.id,title:n.title,year:Number(String(n.release_date).slice(0,4))||0}),Kn=n=>n.filter(t=>(t.vote_count||0)>=ya).length>=2;function Aa(n,t){let e=Yn(n);if(e.length<4)return null;let s=null;return(t||[]).slice(0,10).forEach((i,o)=>{if(!i||!i.id||!i.name||i.adult)return;let a=Ze(e,String(i.name).replace(/\s+collection$/i,""));if(a<.95)return;let r=a*100-o;(!s||r>s.order)&&(s={id:i.id,name:i.name,order:r})}),s?{id:s.id,name:s.name}:null}function Ca(n,t=Date.now(),e=ss){let s=ni(n&&n.parts,new Date(t).toISOString().slice(0,10)).sort((i,o)=>i.release_date<o.release_date?-1:1);return{known:Kn(s),films:s.slice(0,e).map(oi)}}var Jn=n=>(n.genres||[]).some(t=>/documentary/i.test(t));function Gn(n,t,e){let s=K(n).split(" ").filter(Boolean);if(s.length!==1)return!1;let i=K(t.name);return(e||[]).some(({m:o})=>{let a=K(o.title);return!Jn(o)&&!a.includes(i)&&a.split(" ").some(r=>r.startsWith(s[0]))})}var Xn=(n,t)=>n.score>=.95&&!(t||[]).some(({m:e,score:s})=>s>=.95&&!Jn(e)),Ma=n=>n.job==="director"?`Directed by ${n.name}`:`With ${n.name}`,Kt=class{constructor(t,{fetcher:e,storage:s,now:i}={}){this.key=is(t),this._fetch=e||((...o)=>fetch(...o)),this._store=s===void 0?ka():s,this._now=i||(()=>Date.now()),this._mem=new Map}get on(){return!!this.key}async lookup(t){let e=K(t),s=ii(t);if(!this.on||!s&&e.length<4)return null;let i=this._read(e);if(i!==void 0)return i;let o=null;if(s)o=await this._studio(s);else{let[a,r]=await Promise.all([this._series(t),this._person(t,e)]);o=a||r}return this._write(e,o),o}async _studio(t){let e=[];for(let a of t.names){let r=(await this._get("/search/company",{query:a})).results||[],l=K(a),c=r.find(d=>K(d.name)===l)||r.find(d=>K(d.name).startsWith(l));c&&e.push(c.id)}if(!e.length)return null;let s=new Date(this._now()).toISOString().slice(0,10),i=await this._get("/discover/movie",{with_companies:e.join("|"),sort_by:"vote_count.desc",include_adult:"false",include_video:"false","primary_release_date.lte":s}),o=ni(i.results,s).slice(0,ss).map(oi);return o.length?{kind:"studio",label:t.label,films:o}:null}async _series(t){let e=Aa(t,(await this._get("/search/collection",{query:K(t).replace(/\s+(movies?|films?)$/,""),include_adult:"false"})).results);if(!e)return null;let{known:s,films:i}=Ca(await this._get(`/collection/${e.id}`,{}),this._now());return s&&i.length?{kind:"series",label:/collection$/i.test(e.name)?`The ${e.name.replace(/^the\s+/i,"")}`:e.name,films:i}:null}async _person(t,e){let s=async l=>Sa(t,(await this._get("/search/person",{query:l,include_adult:"false"})).results),i=await s(e);if(!i&&e.includes(" ")){let l=e.split(" "),c=[...l].sort((g,m)=>m.length-g.length)[0],d=l.filter(g=>g!==c).join(" "),p=[ts(t)[0],d.length>=3?d:""].filter((g,m,u)=>g&&g!==e&&u.indexOf(g)===m);for(let g of p)if(i=await s(g),i)break}if(!i)return null;let{job:o,known:a,films:r}=Ta(i,await this._get(`/person/${i.id}/movie_credits`,{}),this._now());return a&&r.length?{kind:"person",person:{...i,job:o},label:Ma({...i,job:o}),films:r}:null}async check(){return await this._get("/search/person",{query:"tom hanks",include_adult:"false"}),!0}async _get(t,e){let s=$a(this.key),i=s?e:{...e,api_key:this.key},o=Object.keys(i).sort().map(r=>`${r}=${encodeURIComponent(i[r])}`).join("&"),a;try{a=await this._fetch(`${va}${t}${o?`?${o}`:""}`,s?{headers:{Authorization:`Bearer ${this.key}`,Accept:"application/json"}}:{})}catch(r){let l=r&&r.message?` The browser said: ${String(r.message).slice(0,140)}.`:"";throw new st("net",`${we.net}${l}`)}if(a.status===401||a.status===403)throw new st("key",we.key);if(a.status===429)throw new st("limit",we.limit);if(!a.ok)throw new st("api",we.api);try{return await a.json()||{}}catch{throw new st("api",we.api)}}_read(t){let e=this._mem.get(t);if(e&&this._now()-e.t<Qn)return e.v;if(this._store)try{let s=JSON.parse(this._store.getItem(ei+t));if(s&&this._now()-s.t<Qn)return this._mem.set(t,s),s.v}catch{}}_write(t,e){let s={t:this._now(),v:e};if(this._mem.set(t,s),!!this._store)try{let i=[];for(let o=0;o<this._store.length;o++){let a=this._store.key(o);if(a&&a.startsWith(ei)){let r=0;try{r=JSON.parse(this._store.getItem(a)).t||0}catch{}i.push([a,r])}}i.sort((o,a)=>a[1]-o[1]).slice(wa-1).forEach(([o])=>this._store.removeItem(o)),this._store.setItem(ei+t,JSON.stringify(s))}catch{}}};var ai="custom:theater-watch-card",Oa={title:"Watch",path:"watch",icon:"mdi:movie-open-play",type:"panel",cards:[{type:ai}]},Da=`  - title: Watch
    path: watch
    icon: mdi:movie-open-play
    type: panel
    cards:
      - type: ${ai}`,Pa=["First","Second","Third","Fourth","Fifth","Sixth"];function Zn(n){let t=n.prototype;t._p_watch=function(){let e=this.d.watch,s=_=>w=>this._put("watch",_,w),i=e.services.filter(_=>C[_]),o=Ge.filter(_=>!i.includes(_)),a=Array.isArray(e.owned)?e.owned:[],r=this.d.scenes.filter(_=>!_.fixed),l=r.find(_=>_.id===e.sceneId)||r[0],c=e.key?`Saved. It ends in ${e.key.slice(-4)}.`:"Needed for the movie wall. Free for light use from developers.movieofthenight.com.",d=_=>{let w=i.indexOf(_),y=[...i];y.splice(w,1),y.splice(w-1,0,_),s("services")(y)},p=(this._st(this.d.entities.player)||{attributes:{}}).attributes.source_list||[],g=_=>p.length>0&&!ft(_,p),m=(_,w)=>this._row(C[_].name,w<0?"Not used":g(_)?`The ${C[_].name} app is not installed on the Apple TV. Install it there, or switch this off.`:i.length<2?"Included movies open here":`${Pa[w]} choice when a movie is on more than one`,h`${w>0?h`<button class="val sq" aria-label=${`Move ${C[_].name} up`} @click=${()=>d(_)}>${k.up(18)}</button>`:f}
          ${this._sw(w>=0,()=>s("services")(w>=0?i.filter(y=>y!==_):[...i,_]),C[_].name,"var(--screen)")}`),u=_=>(Xe.find(([w])=>w===_)||Xe[0])[1],b=_=>{let w=e.links[_]||ve[_],y=Xe.filter(([v])=>_==="apple"?v!=="app"&&v!=="tv":C[_].apart?v!=="tv":!0);return this._row(C[_].name,Wn[w],h`<button class="val" ?disabled=${this._trying===_} @click=${()=>this._tryLink(_)}>${this._trying===_?"Sending":"Try it"}</button>
          <button class="val" @click=${()=>this._opts({title:`Opening a movie in ${C[_].name}`,hint:"Apps differ in which kind of link they accept. Pick one, tap Try it, and keep the one that starts the movie.",options:y.map(([v,x])=>[v,x]),selected:[w],done:v=>s("links")({...e.links,[_]:v})})}>${u(w)}</button>`)};return h`<div class="cols">
      <div class="stack">
        ${this._card("Movie catalog",this._row("Catalog key",c,h`${e.key?h`<button class="val red" @click=${()=>s("key")("")}>Clear</button>`:f}
              <button class="val ${e.key?"":"go"}" @click=${()=>this._askText("Catalog key","",_=>_t(_).length<8?this._say("That does not look like a whole key"):s("key")(_t(_)),"Paste the key",400)}>${e.key?"Change":"Add"}</button>`),this._row("Check the key","Asks the catalog for one page of movies",h`<button class="val" ?disabled=${!e.key||this._trying==="key"} @click=${()=>this._checkKey()}>${this._trying==="key"?"Checking":"Check"}</button>`),this._row("Load fresh movies","The wall keeps what it loaded for half a day, to save lookups",h`<button class="val" @click=${()=>{new gt(e.key).clear(),this._say("Cleared. The wall loads fresh movies next time.")}}>Refresh</button>`))}
        ${this._card("Search by actor",this._row("TMDB key",e.tmdb?"Saved. Type an actor or a director into the search on the Watch tab.":`Optional. With it, a name such as "tom hanks" brings that person's movies. Free from themoviedb.org: make an account, open Settings, then API, and copy the API Read Access Token.`,h`${e.tmdb?h`<button class="val red" @click=${()=>s("tmdb")("")}>Clear</button>`:f}
              <button class="val" @click=${()=>this._askText("TMDB key","",_=>is(_).length<20?this._say("That does not look like a whole key"):s("tmdb")(is(_)),"Paste the token or the key",600)}>${e.tmdb?"Change":"Add"}</button>`),e.tmdb?this._row("Check the key","Asks TMDB for one name",h`<button class="val" ?disabled=${this._trying==="tmdb"} @click=${()=>this._checkPeople()}>${this._trying==="tmdb"?"Checking":"Check"}</button>`):f,h`<p class="sub" style="padding:10px 2px 2px">Names and the list of each person's movies come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>`)}
        ${this._card("Your services",...i.map((_,w)=>m(_,w)),...o.map(_=>m(_,-1)))}
        ${this._card("Movies you own",this._row(`Owned on ${P}`,a.length?`${a.length} marked. They show as Owned with no price, and Watch opens your copy.`:"Mark a movie as yours on its page in the Watch tab, or paste a list of titles here",h`${a.length?h`<button class="val red" @click=${()=>this._confirm("Clear the owned list?",`All ${a.length} movies stop showing as Owned. Nothing changes on your Apple account.`,"Clear",()=>s("owned")([]))}>Clear</button>`:f}
              <button class="val" @click=${()=>this._sheet={type:"owned",text:""}}>Paste a list</button>`))}
        ${this._card("Prices",this._row(`Show ${P} prices`,"The rent or buy price on a poster, when none of your services has the movie",this._sw(e.prices,()=>s("prices")(!e.prices),"Show prices","var(--lamp)")),this._row("Paying","This panel never rents or buys. It opens the movie and you confirm on the TV.",f))}
      </div>
      <div class="stack">
        ${this._card("When you tap Watch",this._row("Start a scene too","Projector, sound and lights set themselves. Skipped when the scene is already on.",this._sw(e.scene,()=>s("scene")(!e.scene),"Start a scene too")),this._row("Scene","",h`<button class="val" ?disabled=${!e.scene||!r.length} @click=${()=>this._opts({title:"Scene to start with Watch",options:r.map(_=>[_.id,_.name]),selected:[l?l.id:""],done:_=>s("sceneId")(_)})}>${l?l.name:"None"}</button>`))}
        ${this._card("How each app is handed a movie",...i.map(_=>b(_)),i.length?f:this._row("No services are switched on","",f))}
        ${this._card("Dashboard",this._row("Watch tab",B(this._hass)?"Puts the Watch tab next to Theater":"An admin has to add the tab",h`<button class="val" @click=${()=>this._addWatchTab()}>Add the tab</button>`))}
      </div>
    </div>`},t._renderSheetWatch=function(e,s,i){return s("Movies you own",h`<p class="sheet-title">Movies you own</p>
      <p class="sub" style="margin-bottom:8px">One title on each line. A year helps when two movies share a name, as in Dune (2021). These are added to the ones already marked.</p>
      <textarea class="field" style="min-height:220px;padding:12px 14px" aria-label="Titles of movies you own" placeholder="Paste or type titles here" @input=${a=>e.text=a.target.value}></textarea>
      <div class="btnrow"><button class="key" @click=${i}>Cancel</button><button class="key go" @click=${()=>{let a=Vn(e.text);if(!a.length)return this._say("Nothing to add yet. Put one title on each line.");let r=Array.isArray(this.d.watch.owned)?this.d.watch.owned:[],l=Bn(r,a);this._put("watch","owned",l),this._sheet=null,this._say(`${l.length-r.length} added. Tap Save to keep them.`)}}>Add</button></div>`)},t._checkPeople=async function(){this._trying="tmdb",this.requestUpdate();try{await new Kt(this.d.watch.tmdb,{storage:null}).check(),this._say("The key works. TMDB answered.")}catch(e){this._say(e.message||"TMDB did not answer.")}this._trying="",this.requestUpdate()},t._checkKey=async function(){let e=this.d.watch;this._trying="key",this.requestUpdate();try{let i=await new gt(e.key,{storage:null}).browse({services:e.services});this._say(i.movies.length?`The key works. The catalog sent ${i.movies.length} movies.`:"The key works, but the catalog sent no movies for your services.")}catch(s){this._say(s.message||"The catalog did not answer.")}this._trying="",this.requestUpdate()},t._tryLink=async function(e){let s=this.d.watch,i=this.d.entities.player,o=this._st(i),a=C[e].name;if(!s.key)return this._say("Add the catalog key first");if(!o)return this._say("Choose the Apple TV under Devices first");if(["off","standby","unavailable","unknown"].includes(o.state))return this._say("Wake the Apple TV first, then try again");this._trying=e,this.requestUpdate();try{let{movies:r}=await new gt(s.key).browse({services:[e],only:e}),l=r.map(c=>[c,Tt(c,{services:[e]})]).find(([,c])=>c.pick);if(!l)this._say(`The catalog had no ${a} movie to try`);else{let[c,d]=l,p=s.links[e]||ve[e],g=Yt(d.pick,p,d.tv)||(p==="tv"?Yt(d.pick,"page"):"");if(g)await this._call("media_player","play_media",{entity_id:i,media_content_type:"url",media_content_id:g});else{let m=ft(e,o.attributes.source_list);if(!m)throw new Error(`${a} is not in the Apple TV's list of apps`);await this._call("media_player","select_source",{entity_id:i,source:m})}this._say(`Sent ${c.title} to the Apple TV. See whether ${a} starts it.`)}}catch(r){this._say(r&&r.message||"The Apple TV would not take it")}this._trying="",this.requestUpdate()},t._addWatchTab=async function(){let e=this._hass,s=location.pathname.split("/")[1],i=s&&s!=="lovelace"?s:null,o=(a,r)=>(a.cards||[]).some(l=>l&&l.type===r);try{let a=await e.callWS({type:"lovelace/config",url_path:i,force:!1});if(!a||!Array.isArray(a.views))throw new Error("This dashboard is not one that can be edited from here.");if(a.views.some(c=>o(c,ai)))return this._say("The Watch tab is already on the dashboard");let r=[...a.views],l=r.findIndex(c=>o(c,"custom:theater-control-card"));r.splice(l<0?r.length:l+1,0,Oa),await e.callWS({type:"lovelace/config/save",url_path:i,config:{...a,views:r}}),this._say("Watch tab added. Reload this page to see it.")}catch(a){this._sheet={type:"copy",title:"Add the Watch tab by hand",hint:`Home Assistant would not let this panel edit the dashboard (${a&&a.message||"no reason given"}). Open the dashboard, tap the pencil, the three dots, then Raw configuration editor, and paste this under the Theater tab.`,text:Da}}}}var to=[["devices","Devices"],["theater","Theater"],["watch","Watch"],["scenes","Scenes"],["lighting","Lighting"],["basement","Basement"],["messages","Phones"],["shortcuts","Shortcuts"],["movie","Movie mode"],["display","Display"],["system","System"]],Ea={devices:"What each part is linked to",theater:"Home screen options",watch:"The movie wall and the Apple TV",scenes:"What each scene does",lighting:"Lights, looks and colors",basement:"Rooms and what they play",movie:"A stripped-down screen for playback",display:"How the screens look",system:"Backup, health and locks",messages:"Phones that get notifications, and the doorbell",shortcuts:"Ways to run the theater without this screen",health:"Is everything answering?",search:"Find a setting"},At=["left","center","right"],Jt=n=>JSON.parse(JSON.stringify(n)),ri=n=>new Promise(t=>setTimeout(t,n)),li=n=>n?n.k?n.k<=2300?"#ffb866":n.k<=3e3?"#ffd9a8":n.k<=4200?"#fff0dc":"#dfe9ff":`hsl(${n.hs[0]} 100% ${100-n.hs[1]/2}%)`:"#ffb866",eo=$`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,it=class extends z{static getStubConfig(){return{}}constructor(){super(),this._config={},this._sec="devices",this._draft=null,this._dirty=!1,this._touched=new Set,this._changed=new Set,this._sheet=null,this._scene="movie",this._unlocked=!1,this._flashing="",this._q="",this._watched=[]}setConfig(t){this._config=t||{}}set hass(t){let e=!this._hass;if(this._hass=t,Ot(t.states),e){let s=le(t);s&&(this._data=s,this._loaded=!0),this._setFor=null,he(t),this._reload().then(()=>this._refreshParts())}this.requestUpdate()}async _refreshParts(){this._hass&&(this._parts=await nn(this._hass,N(this._data)))}async _installParts(t){if(this._busy)return;this._busy=!0;let e=await on(this._hass,N(this._data));await new Promise(s=>setTimeout(s,400)),await this._refreshParts(),this._busy=!1,e.failed.length?this._say(`Home Assistant refused: ${e.failed[0]}`):t||this._say("Home Assistant parts are set up")}get hass(){return this._hass}_settingsChanged(){this._dirty||(this._draft=null)}get d(){if(!this._draft){let t=N(this._data),e=t.saved;delete t.saved;let s=o=>{try{return JSON.parse(localStorage.getItem(`tcc:base:${o}`))||{}}catch{return{}}},i=t.legacy;i&&!e.entities&&(t.entities={...t.entities,...s("home").entities||{},...s("basement").entities||{}}),i&&!e.theater&&(t.theater={...t.theater,...s("home").theater||{}}),i&&!e.lighting&&(t.lighting={...t.lighting,...s("lighting")}),i&&!e.basement&&s("basement").rooms&&(t.basement={...t.basement,rooms:s("basement").rooms}),this._draft=t,this._orig=Jt(t),this._touched=new Set(Object.keys(this._data&&this._data.settings||{})),this._changed=new Set}return this._draft}_put(t,e,s){let i=this.d;e==null?i[t]=s:i[t]={...i[t],[e]:s},this._touched.add(t),this._changed.add(t),this._dirty=!0,this._draft={...i}}async _save(t){let e=t&&t.undo,s={};ws.forEach(l=>this._changed.has(l)&&(s[l]=Jt(this.d[l])));let i=this._changed.has("devices")&&JSON.stringify((this._orig.devices||{}).tabs||[])!==JSON.stringify(this.d.devices.tabs),o=this._data.changes||[],a=e?o.filter(l=>!(l.t===e.t&&l.label===e.label&&l.sec===e.sec)):[...this._diff(this._orig||{},this.d),...o].slice(0,12);this._dirty=!1;let r=await this._saveData({settings:s,changes:a});this._draft=null,r&&!e&&this._say("Saved"),r&&i&&this._syncTabs(!1),await this._refreshParts(),this._parts&&this._parts.overall!=="none"&&this._parts.overall!=="ok"&&B(this._hass)&&await this._installParts(!0)}_cancel(){this._dirty=!1,this._draft=null,this._say("Changes discarded")}_row(t,e,s,i){return h`<div class="sr">${i||f}<div class="t"><b>${t}</b>${e?h`<small>${e}</small>`:f}</div><div class="ctl">${s||f}</div></div>`}_card(t,...e){return h`<div class="cardx">${t?h`<span class="ct">${t}</span>`:f}${e}</div>`}_sw(t,e,s,i){return h`<button class="switch" role="switch" style=${i?`--on:${i}`:""} aria-label=${s} aria-checked=${!!t} @click=${e}></button>`}_stepper(t,e,{step:s=1,min:i=0,max:o=100,unit:a="",label:r="Value"}={}){let l=c=>Math.round(Math.max(i,Math.min(o,c))*100)/100;return h`<button class="val sq" aria-label=${`${r} down`} @click=${()=>e(l(t-s))}>${k.minus(18)}</button>
      <span class="num2">${t}${a}</span>
      <button class="val sq" aria-label=${`${r} up`} @click=${()=>e(l(t+s))}>${k.plus(18)}</button>`}_seg(t,e,s,i){return h`<div class="seg mini" role="group" aria-label=${i}>${t.map(([o,a])=>h`<button aria-pressed=${e===o} @click=${()=>s(o)}>${a}</button>`)}</div>`}_name(t){let e=this._st(t);return e?e.attributes.friendly_name||t:t||"Not set"}_askText(t,e,s,i="",o=40){this._sheet={type:"text",title:t,value:e,onDone:s,placeholder:i,max:o}}_confirm(t,e,s,i){this._sheet={type:"confirm",title:t,text:e,yes:s,onYes:i}}async _flash(t){if(t=t.filter(i=>this._up(this._st(i))),!t.length||this._flashing)return;let e=t.join();this._flashing=e;let s=t.map(i=>{let o=this._st(i);return[i,o.state==="on",o.attributes.brightness]});for(let i=0;i<3&&this._flashing===e;i++)this._call("light","turn_on",{entity_id:t,brightness_pct:100}),await ri(380),this._call("light","turn_off",{entity_id:t}),await ri(320);s.forEach(([i,o,a])=>o&&this._call("light","turn_on",{entity_id:i,brightness:a||255})),this._flashing=""}_lightGroups(){let t=this.d.lighting;return[["Ceiling",[...t.columns.left,...t.columns.center,...t.columns.right]],["Wall sconces",t.wall],["Entry sconces",t.entry],...t.custom.map(e=>[e.name,e.ids])]}_usedIn(t){let e=this._lightGroups().find(([,s])=>s.includes(t));return e?e[0]:""}_pick({title:t,crumb:e,domains:s,multi:i,selected:o=[],flash:a,done:r,hide:l,noun:c}){this._sheet={type:"pick",title:t,crumb:e,domains:s,multi:i,sel:new Set(o.filter(d=>this._hass.states[d])),flash:a,done:r,hide:l,noun:c,filter:"all",q:""}}_setCeiling(t){let e=Math.ceil(t.length/3)||1;this._put("lighting","columns",{left:t.slice(0,e),center:t.slice(e,e*2),right:t.slice(e*2)})}render(){if(!this._hass)return f;this._stg;let e=this.d.lock.settings&&!this._unlocked&&!this._dirty;return h`
      <div class="root tab set" style=${this._dim()}>
        <header class="top">
          <div class="brand"><h1>Settings</h1></div>
          <div class="top-right"><span class="clock">${this._clock()}</span></div>
        </header>
        ${e?h`<div class="lockscreen">
              <h2 class="pt">Settings are locked</h2>
              <p class="sub">Press and hold the button for one second to open them.</p>
              <button
                class="cta"
                style="margin-top:6px"
                @pointerdown=${()=>{this._lockTimer=setTimeout(()=>this._unlocked=!0,1e3)}}
                @pointerup=${()=>clearTimeout(this._lockTimer)}
                @pointerleave=${()=>clearTimeout(this._lockTimer)}
              >
                Hold to open
              </button>
            </div>`:h`<nav class="nav" aria-label="Settings sections">
                <input class="field find" type="search" aria-label="Search settings" placeholder="Search settings" .value=${this._q} @input=${s=>{this._q=s.target.value,this._q.trim()?(this._sec!=="search"&&(this._back=this._sec),this._sec="search"):this._sec==="search"&&(this._sec=this._back||"devices")}} />
                ${to.map(([s,i])=>h`<button aria-current=${this._sec===s||s==="system"&&this._sec==="health"} @click=${()=>{this._sec=s,this._q="",this._sheet=null,s==="system"&&this._refreshParts()}}>${i}${s==="system"&&this._parts&&this._parts.overall!=="ok"?h`<span class="dot o" style="display:inline-block;margin-left:8px"></span>`:f}</button>`)}
              </nav>
              <div class="content">
                <div>
                  <div class="crumb">${this._sec==="health"?"System, Health":this._sec==="search"?"Search":to.find(([s])=>s===this._sec)[1]}</div>
                  <h2 class="pt">${this._sec==="search"&&this._q.trim().length>1?`Matches for "${this._q.trim()}"`:Ea[this._sec]}</h2>
                </div>
                ${this[`_p_${this._sec}`]()}
                ${this._dirty?h`<div class="foot">
                      <span class="sub" style="margin-right:auto">You have changes that are not saved yet.</span>
                      <button class="key" @click=${this._cancel}>Cancel</button>
                      <button class="key go" @click=${this._save}>Save</button>
                    </div>`:f}
                ${this._renderSheet()}
              </div>`}
        ${this._renderToast()}
      </div>
    `}_p_devices(){let t=this.d.entities,e=(i,o,a)=>{let r=t[i],l=this._st(r),c=this._up(l),d=()=>this._pick({title:`Choose the ${o.toLowerCase()}`,crumb:"Devices",domains:a,multi:!1,selected:l?[r]:[],done:p=>p[0]&&this._put("entities",i,p[0])});return this._row(o,r?l?c?`${this._name(r)}, responding`:`${this._name(r)}, linked but not answering`:"Chosen, but Home Assistant no longer has it. Tap Choose to pick another.":"Not chosen yet. Tap Choose to pick it.",h`${i==="receiver"&&c?h`<button
                class="val"
                @click=${async()=>{this._call("media_player","volume_up",{entity_id:r}),await ri(700),this._call("media_player","volume_down",{entity_id:r}),this._say("Volume went up one step, then back down")}}
              >
                Test
              </button>`:f}
          <button class="val ${l?"":"go"}" @click=${d}>${l?"Change":"Choose"}</button>`,h`<span class="dot ${l?c?"g":"o":""}"></span>`)},s=this._lightGroups().slice(0,3);return h`<div class="cols"><div class="stack">${this._playersCard()}
      ${this._card("Core equipment",e("projector","Projector",["media_player"]),e("receiver","Receiver",["media_player"]),e("music","Music player",["media_player"]))}
      ${this._card("Lights",...s.map(([i,o])=>{let a=o.filter(r=>this._up(this._st(r))).length;return this._row(i,o.length?`${o.length} ${o.length===1?"light":"lights"}, ${a} responding`:"No lights chosen",h`<button class="val" @click=${()=>this._sec="lighting"}>Edit in Lighting</button>`,h`<span class="dot ${o.length?a===o.length?"g":"o":""}"></span>`)}))}</div><div class="stack">${this._addedCards()}</div></div>`}_p_theater(){let t=this.d.theater,e=p=>g=>this._put("theater",p,g),s=t.sources,i=(p,g)=>{let m=[...s],[u]=m.splice(p,1);m.splice(p+g,0,u),this._put("theater","sources",m)},o=this._st(this.d.entities.receiver),a=o&&o.attributes.source_list||[],r=o&&o.attributes.source,l=a.filter(p=>!s.some(g=>g.source===p)),c=V(this.d),d=(p,g,m,u=a)=>this._opts({title:p,options:u.map(b=>[b,b,b===r?"The receiver is on this now":""]),selected:g?[g]:[],hint:"These are the inputs your receiver reports to Home Assistant.",done:m});return h`<div class="cols">
      <div class="stack">
        ${this._card("Volume",this._row("Maximum level","The slider stops here",this._stepper(t.maxVolume,e("maxVolume"),{step:5,min:30,max:98,label:"Maximum level"})),this._row("Usual level","The small marker on the volume bar",this._stepper(t.usualVolume,e("usualVolume"),{step:1,min:0,max:t.maxVolume,label:"Usual level"})),this._row("Plus and minus step","",this._stepper(t.step,e("step"),{step:.5,min:.5,max:5,label:"Step"})))}
        ${this._card("Power button",this._row("Hold time","How long to hold before everything turns off",this._stepper(t.hold,e("hold"),{step:.1,min:.5,max:3,unit:" s",label:"Hold time"})))}
      </div>
      <div class="stack">
        ${this._card("Source buttons",...s.map((p,g)=>this._row(p.name,a.length?a.includes(p.source)?`Receiver input: ${p.source}${r===p.source?". The receiver is on this now.":""}`:`"${p.source}" is not an input on this receiver. Tap Input to fix it.`:`Receiver input: ${p.source}`,h`<button class="val sq" aria-label="Move up" ?disabled=${g===0} @click=${()=>i(g,-1)}>${k.up(18)}</button>
                <button class="val sq" aria-label="Move down" ?disabled=${g===s.length-1} @click=${()=>i(g,1)}>${k.down(18)}</button>
                <button class="val ${a.length&&!a.includes(p.source)?"go":""}" ?disabled=${!a.length} @click=${()=>d(`Receiver input for ${p.name}`,p.source,m=>this._put("theater","sources",s.map((u,b)=>b===g?{...u,source:m}:u)))}>Input</button>
                <button class="val" @click=${()=>this._askText("Button name",p.name,m=>this._put("theater","sources",s.map((u,b)=>b===g?{...u,name:m}:u)))}>Rename</button>
                <button class="val red" @click=${()=>this._put("theater","sources",s.filter((m,u)=>u!==g))}>Remove</button>`,a.length?h`<span class="dot ${a.includes(p.source)?"g":"o"}"></span>`:"")),this._row("Add a source",o?a.length?l.length?`${l.length} receiver inputs not used yet`:"Every receiver input already has a button":"The receiver is not listing its inputs. Turn it on and come back.":"Choose the receiver under Devices first",h`<button class="val go" ?disabled=${!l.length||s.length>=6} @click=${()=>d("Which receiver input?","",p=>p&&this._put("theater","sources",[...s,{name:p,source:p}]),l)}>Add</button>`),this._row("Player inputs",c.map(p=>`${p.name}: ${p.source||"not set"}`).join(". "),h`<button class="val" @click=${()=>this._go("devices",c[0].name)}>Set under Devices</button>`))}
        ${this._card("Now playing",this._row("Show artwork","",this._sw(t.art,()=>e("art")(!t.art),"Show artwork","var(--screen)")),this._row("Show the end time","",this._sw(t.ends,()=>e("ends")(!t.ends),"Show the end time","var(--screen)")),this._row("Show the sound format badge","",this._sw(t.badge,()=>e("badge")(!t.badge),"Show the sound format badge","var(--screen)")))}
        ${this._appsCard()}
      </div>
    </div>`}_p_scenes(){let t=this.d.scenes,e=t.find(l=>l.id===this._scene)||t[0],s=l=>this._put("scenes",null,t.map(c=>c.id===e.id?{...c,...l}:c)),i=[["on","On"],["off","Off"],["leave","Leave"]],o=[...this.d.theater.sources.map(l=>[l.source,l.name]),["","Leave"]],a=(l,c)=>this._row(c,"",h`<theater-control-slider class="mini-sl" label=${`${c} level`} .min=${0} .max=${100} .step=${5} .value=${e.levels[l]??0} @commit=${d=>s({levels:{...e.levels,[l]:d.detail.value}})}>
          <div class="bar-label lit"><span></span><span>${e.levels[l]?`${e.levels[l]}%`:"Off"}</span></div>
        </theater-control-slider>`),r=()=>{let l=g=>{let m=g.map(u=>this._st(u)).filter(Boolean);return m.length?Math.round(m.reduce((u,b)=>u+(b.state==="on"?(b.attributes.brightness||255)/255*100:0),0)/m.length/5)*5:0},c=this.d.lighting,d=this.d.entities,p=g=>this._isOn(this._st(g))?"on":"off";s({projector:p(d.projector),receiver:p(d.receiver),source:this._st(d.receiver)?.attributes.source||"",levels:{ceiling:l([...c.columns.left,...c.columns.center,...c.columns.right]),wall:l(c.wall),entry:l(c.entry),...(c.glow||[]).length?{glow:l(c.glow)}:{}}}),this._say("Copied the room as it is now")};return h`<div class="sl2">
      <div class="slist">
        ${t.map(l=>h`<button aria-current=${l.id===e.id} @click=${()=>this._scene=l.id}>${l.name}</button>`)}
        <button
          class="add"
          @click=${()=>this._askText("Name the new scene","",l=>{let c=`s${Date.now()}`,d=t.findIndex(g=>g.fixed),p=[...t];p.splice(d<0?p.length:d,0,{...Jt(at.scenes[0]),id:c,name:l,icon:"film"}),this._put("scenes",null,p),this._scene=c},"Sports night")}
        >
          Add a scene
        </button>
      </div>
      <div class="stack">
        ${this._card("",this._row("Name",e.fixed?"The power button uses this scene, so its name is fixed":"",e.fixed?h`<span class="sub">${e.name}</span>`:h`<button class="val" @click=${()=>this._askText("Scene name",e.name,l=>s({name:l}))}>${e.name}</button>`),this._row("Copy the room as it is now","Sets every row below from the real devices",h`<button class="val go" @click=${r}>Use current</button>`))}
        <div class="cols">
          ${this._card("Equipment",this._row("Projector","",this._seg(i,e.projector,l=>s({projector:l}),"Projector")),this._row("Receiver","",this._seg(i,e.receiver,l=>s({receiver:l}),"Receiver")),this._row("Source","",this._seg(o,e.source||"",l=>s({source:l}),"Source")),this._row("Apple TV","",this._seg([["leave","Leave"],["pause","Pause"]],e.player,l=>s({player:l}),"Apple TV")))}
          ${this._card("Lights",a("ceiling","Ceiling"),a("wall","Wall sconces"),a("entry","Entry sconces"),...this._glowRows(e,s),this._row("Color","",h`<div class="sws">${this.d.lighting.colors.map(l=>h`<button aria-label=${l.name} title=${l.name} aria-pressed=${JSON.stringify(l.color)===JSON.stringify(e.color)} style="background:${li(l.color)}" @click=${()=>s({color:l.color})}></button>`)}</div>`),this._row("Fade time","",this._stepper(e.fade,l=>s({fade:l}),{step:1,min:0,max:20,unit:" s",label:"Fade time"})))}
        </div>
        ${this._sceneDevices(e,s)}
        ${e.fixed?h`<p class="sub">The power button uses this scene, so it cannot be deleted.</p>`:h`<div>
              <button
                class="key danger"
                style="padding:0 20px"
                @click=${()=>this._confirm(`Delete ${e.name}?`,"Its button disappears from the home screen. The devices are not changed.","Delete scene",()=>{this._put("scenes",null,t.filter(l=>l.id!==e.id)),this._scene=t[0].id})}
              >
                Delete this scene
              </button>
            </div>`}
      </div>
    </div>`}_p_lighting(){let t=this.d.lighting,e=[...t.columns.left,...t.columns.center,...t.columns.right],s=u=>b=>this._put("lighting",u,b),i=(u,b,_)=>this._pick({title:"Add or remove lights",crumb:`Lighting, ${u}`,domains:["light"],multi:!0,selected:b,flash:!0,done:_}),o=(u,b)=>h`<button class="val red" @click=${()=>this._confirm(`Delete ${u}?`,"Only the grouping is removed. The lights stay in Home Assistant and can go in another group.","Delete group",b)}>Delete</button>`,a=u=>{let b=u.filter(_=>!this._st(_)).length;return u.length?`${u.length} ${u.length===1?"light":"lights"}${b?`, ${b} not found in Home Assistant`:""}`:"No lights chosen yet"},r=this.hass&&this.hass.entities||{},l=(t.glow||[]).filter(Boolean),c=l.flatMap(u=>r[u]&&r[u].device_id?Object.keys(r).filter(b=>b!==u&&b.startsWith("light.")&&r[b].device_id===r[u].device_id&&this._st(b)):[]),d=(t.glowSeg||[]).length||c.length,p=(u,b,_,w)=>this._row(u,a(b),h`<button class="val" @click=${()=>i(u,b,_)}>Edit</button>${o(u,w)}`),g=(u,b,_)=>{let w=`input_number.theater_follow_${u}`,y=this._st(w);return this._row(b,y?"Changes right away":"Not linked. Upload the latest theater.yaml.",y?this._stepper(Math.round(Number(y.state)),v=>this._call("input_number","set_value",{entity_id:w,value:v}),_):f)},m=Array.isArray(this._data.looks)?this._data.looks:null;return h`<div class="cols">
      <div class="stack">
        ${this._card("Layout",this._row("Ceiling layout",e.length?`3 columns, ${e.length} ${e.length===1?"light":"lights"}`:"Choose the ceiling lights under Groups first",h`<button class="val go" ?disabled=${!e.length} @click=${()=>this._openPlace()}>Place lights</button>`),this._row("Screen side off","Lights at the screen end of each column",this._stepper(t.screenSide,s("screenSide"),{step:1,min:1,max:4,label:"Screen side lights"})))}
        ${this._card("Groups",p("Ceiling",e,u=>this._setCeiling(u),()=>this._setCeiling([])),p("Wall sconces",t.wall,s("wall"),()=>s("wall")([])),p("Entry sconces",t.entry,s("entry"),()=>s("entry")([])),p("Screen glow",t.glow||[],s("glow"),()=>s("glow")([])),...t.custom.map(u=>p(u.name,u.ids,b=>s("custom")(t.custom.map(_=>_.id===u.id?{..._,ids:b}:_)),()=>s("custom")(t.custom.filter(b=>b.id!==u.id)))),this._row("Add a group","Any set of lights, shown as its own bar",h`<button class="val go" @click=${()=>this._askText("Name the group","",u=>i(u,[],b=>s("custom")([...this.d.lighting.custom,{id:`g${Date.now()}`,name:u,ids:b}])),"Over the couch")}>Add</button>`))}
      </div>
      <div class="stack">
        ${this._card("Looks and colors",this._row("Looks",m?`${m.length} saved`:"The six that come built in",h`<button class="val" @click=${()=>this._sheet={type:"looks"}}>Manage</button>`),this._row("Preset colors","Tap one to change it",h`<div class="sws">${t.colors.map((u,b)=>h`<button aria-label=${`Edit ${u.name}`} title=${u.name} style="background:${li(u.color)}" @click=${()=>this._sheet={type:"color",i:b,name:u.name,color:Jt(u.color)}}></button>`)}</div>`))}
        ${dt(this._hass)?this._card("Follow the movie",this._row("Sconces when playing","",this._stepper(t.follow.play,u=>s("follow")({...t.follow,play:u}),{step:5,min:0,max:100,unit:"%",label:"Playing level"})),this._row("Sconces when paused","",this._stepper(t.follow.pause,u=>s("follow")({...t.follow,pause:u}),{step:5,min:0,max:100,unit:"%",label:"Paused level"})),this._row("Ceiling when paused","",this._stepper(t.follow.pauseCeiling,u=>s("follow")({...t.follow,pauseCeiling:u}),{step:5,min:0,max:100,unit:"%",label:"Ceiling when paused"})),this._row("Fade time","",this._stepper(t.follow.fade,u=>s("follow")({...t.follow,fade:u}),{step:1,min:0,max:20,unit:" s",label:"Fade time"}))):this._st("input_number.theater_follow_play")?this._card("Follow the movie",g("play","Sconces when playing",{step:5,min:0,max:100,unit:"%",label:"Playing level"}),g("pause","Sconces when paused",{step:5,min:0,max:100,unit:"%",label:"Paused level"}),g("fade","Fade time",{step:1,min:0,max:20,unit:" s",label:"Fade time"})):this._card("Follow the movie",this._row("Not set up yet","Go to System and tap Set up",h`<button class="val" @click=${()=>this._sec="system"}>Open System</button>`))}
        ${(t.glow||[]).length?this._card("Screen glow",this._row("During the movie",t.glowPlay==="bias"?"A dim neutral white behind the screen, easier on the eyes":"The glow goes dark when you press play",this._seg([["off","Off"],["bias","Dim white"]],t.glowPlay,s("glowPlay"),"Glow during the movie")),...t.glowPlay==="bias"?[this._row("Dim white level","",this._stepper(t.glowBias,s("glowBias"),{step:1,min:1,max:30,unit:"%",label:"Dim white level"}))]:[],this._row("When paused","It comes back at this level",this._stepper(t.glowPause,s("glowPause"),{step:5,min:0,max:100,unit:"%",label:"Glow when paused"})),this._row("Fade up at the end","Rises slowly over 30 seconds when the movie stops",this._sw(t.glowEnd,()=>s("glowEnd")(!t.glowEnd),"Fade up at the end")),this._row("Segments",(t.glowSeg||[]).length?`${t.glowSeg.length} chosen by hand`:c.length?`${c.length} found on the ${l.length===1?"strip":"strips"}`:"None found. If Home Assistant lists the strip in sections, choose them here",h`<button class="val" @click=${()=>i("Screen glow segments",t.glowSeg||[],s("glowSeg"))}>${(t.glowSeg||[]).length?"Edit":"Choose"}</button>${(t.glowSeg||[]).length?h`<button class="val" @click=${()=>s("glowSeg")([])}>Find for me</button>`:f}`),...l.length+d>1?[this._row("Swap left and right","Turn on if poster colors come out mirrored",this._sw(t.glowFlip,()=>s("glowFlip")(!t.glowFlip),"Swap left and right"))]:[],this._row("In each scene","Level and effect are set per scene",h`<button class="val" @click=${()=>this._go("scenes","Screen glow")}>Open Scenes</button>`)):f}
        ${this._card("Match the movie",this._row("Color strength",l.length?"How vivid the sconces and glow get":"How vivid the sconces get",this._stepper(t.matchStrength,s("matchStrength"),{step:10,min:30,max:90,unit:"%",label:"Color strength"})),...l.length?[this._row("Screen glow takes",t.matchGlow==="one"?"The same single color as the sconces":l.length+d>1?"The two main colors of the artwork, left and right. Change them per movie from the Colors button on the Lighting tab":"Needs two strips, or a strip with segments, to show more than one",this._seg([["one","One color"],["poster","Poster colors"]],t.matchGlow,s("matchGlow"),"Screen glow takes"))]:[])}
      </div>
    </div>`}_glowRows(t,e){let s=(this.d.lighting.glow||[]).filter(Boolean);if(!s.length)return[];let i=Oe(t)??0,o=[...new Set(s.flatMap(a=>this._st(a)?.attributes.effect_list||[]))].filter(a=>!/^(off|none|solid)$/i.test(a));return[this._row("Screen glow","",h`<theater-control-slider class="mini-sl" label="Screen glow level" .min=${0} .max=${100} .step=${5} .value=${i} @commit=${a=>e({levels:{...t.levels,glow:a.detail.value}})}>
          <div class="bar-label lit"><span></span><span>${i?`${i}%`:"Off"}</span></div>
        </theater-control-slider>`),this._row("Glow effect",o.length?i?"":"The glow is off in this scene":"The strips list no effects in Home Assistant",h`<button class="val" ?disabled=${!o.length||!i} @click=${()=>this._opts({title:`Glow effect in ${t.name}`,options:[["","Plain color"],...o.map(a=>[a,a])],selected:[t.glowFx||""],done:a=>e({glowFx:a})})}>${t.glowFx||"Plain color"}</button>`)]}_openPlace(){let t=this.d.lighting,e=Math.max(t.columns.left.length,t.columns.center.length,t.columns.right.length,1),s={};At.forEach(i=>s[i]=Array.from({length:e},()=>null)),this._sheet={type:"place",spots:s,pool:[...t.columns.left,...t.columns.center,...t.columns.right],at:["left",0],cand:0,n:e},this._flashCand()}_unplaced(t){let e=new Set(At.flatMap(s=>t.spots[s]).filter(Boolean));return t.pool.filter(s=>!e.has(s))}_flashCand(){let t=this._sheet;if(!t||t.type!=="place")return;let e=this._unplaced(t);this._flashing="",e.length&&setTimeout(()=>this._flash([e[t.cand%e.length]]),50)}_placeYes(){let t=this._sheet,e=this._unplaced(t);if(!e.length)return;let s=e[t.cand%e.length],i=Jt(t.spots);i[t.at[0]][t.at[1]]=s;let o=t.at;t:for(let a of At)for(let r=0;r<t.n;r++)if(!i[a][r]){o=[a,r];break t}this._sheet={...t,spots:i,at:o,cand:0},this._flashCand()}_renderPlace(t){let e={left:120,center:210,right:300},s=Array.from({length:t.n},(l,c)=>t.n===1?255:135+c*240/(t.n-1)),i=this._unplaced(t),o=t.pool.length-i.length,a=i.length?i[t.cand%i.length]:null,r="rgba(238,234,228,.26)";return h`<div class="big-sheet" role="dialog" aria-label="Place the ceiling lights">
      <div><div class="crumb">Lighting, Layout</div><h2 class="pt">Place the ceiling lights</h2></div>
      <div class="two">
        <div class="panel">
          <svg viewBox="0 0 420 520" role="img" aria-label="Ceiling plan. Tap a spot to place it next.">
            <path d="M288 496H26V26h368v470h-34" fill="none" stroke="rgba(238,234,228,.28)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M96 46h228" stroke="rgba(238,234,228,.4)" stroke-width="5" stroke-linecap="round" />
            <text x="210" y="74" text-anchor="middle" font-size="12.5" fill="#a39d94">Screen</text>
            ${At.map(l=>s.map((c,d)=>{let p=t.spots[l][d],g=t.at[0]===l&&t.at[1]===d&&!p,m=p?t.pool.indexOf(p)+1:"";return $`<g class="spot" @click=${()=>{let u=Jt(t.spots);u[l][d]=null,this._sheet={...t,spots:u,at:[l,d],cand:0},this._flashCand()}}>
                  <circle cx=${e[l]} cy=${c} r="26" fill="transparent"/>
                  ${g?$`<circle cx=${e[l]} cy=${c} r="24" fill="none" stroke="#eeeae4" stroke-width="1.6" stroke-dasharray="4 5"/><circle cx=${e[l]} cy=${c} r="15" fill="#eeeae4"/><text x=${e[l]} y=${c+5} text-anchor="middle" font-size="15" font-weight="700" fill="#0a0a0a">?</text>`:p?$`<circle cx=${e[l]} cy=${c} r="15" fill="rgba(255,184,102,.18)" stroke="#ffb866" stroke-width="2"/><text x=${e[l]} y=${c+5} text-anchor="middle" font-size="13" font-weight="600" fill="#ffb866">${m}</text>`:$`<circle cx=${e[l]} cy=${c} r="15" fill="none" stroke=${r} stroke-width="1.8" stroke-dasharray="3 4"/>`}
                </g>`}))}
          </svg>
        </div>
        <div class="stack">
          <div class="cardx" style="padding:16px">
            ${a?h`<span class="sub">Flashing now, for the marked spot</span>
                  <p class="bigname">${this._name(a)}</p>
                  <div class="btnrow" style="margin-top:0">
                    <button class="key go" style="flex:1.3" @click=${this._placeYes}>That one</button>
                    <button class="key" @click=${()=>{this._sheet={...t,cand:t.cand+1},this._flashCand()}}>Not it, next</button>
                    <button class="key" style="flex:.8" @click=${()=>this._flashCand()}>Flash again</button>
                  </div>`:h`<span class="sub">All done</span>
                  <p class="bigname">Every light has a spot</p>`}
          </div>
          <div class="cardx" style="padding:16px">
            <div class="head" style="margin-bottom:10px"><b>${o} of ${t.pool.length} placed</b><span class="sub">Tap any spot to redo it</span></div>
            <div class="prog2"><i style="width:${t.pool.length?o/t.pool.length*100:0}%"></i></div>
          </div>
          ${i.length?h`<div class="cardx" style="padding:16px"><span class="sub" style="display:block;margin-bottom:10px">Not placed yet</span><div class="un">${i.map(l=>h`<span class=${l===a?"fl":""}>${this._name(l)}</span>`)}</div></div>`:f}
          <div class="btnrow" style="margin-top:auto">
            <button
              class="key"
              @click=${()=>{let l=[...t.pool].sort((d,p)=>this._name(d).localeCompare(this._name(p),void 0,{numeric:!0})),c={};At.forEach((d,p)=>c[d]=Array.from({length:t.n},(g,m)=>l[p*t.n+m]||null)),this._flashing="",this._sheet={...t,spots:c}}}
            >
              Arrange by name
            </button>
            <button class="key" @click=${()=>{this._flashing="",this._sheet=null}}>Cancel</button>
            <button
              class="key go"
              @click=${()=>{let l=this._unplaced(t),c={};At.forEach(d=>c[d]=t.spots[d].filter(Boolean)),l.forEach((d,p)=>c[At[p%3]].push(d)),this._put("lighting","columns",c),this._flashing="",this._sheet=null}}
            >
              Use this layout
            </button>
          </div>
        </div>
      </div>
    </div>`}_p_basement(){let t=this.d.basement,e=t.rooms,s=v=>this._put("basement","rooms",v),i=(v,x)=>s(e.map(S=>S.id===v?{...S,...x}:S)),o=(v,x)=>{let S=[...e],[T]=S.splice(v,1);S.splice(v+x,0,T),s(S)},a=e.map(v=>v.zone),r=this._hass.states,l=ut(t),c=Bs(t,r),d=c.filter(v=>!l.some(x=>x.source===v)),p=v=>this._put("basement","inputs",v),g=(v,x)=>{let S=[...l],[T]=S.splice(v,1);S.splice(v+x,0,T),p(S)},m=v=>{let x=e.filter(S=>this._isOn(this._st(S.zone))&&this._st(S.zone).attributes.source===v).map(S=>S.name);return x.length?`${x.length>1?`${x.slice(0,-1).join(", ")} and ${x[x.length-1]} are`:`${x[0]} is`} on this now`:""},u=(v,x,S,T)=>this._opts({title:v,options:S.map(M=>[M,M,m(M)]),selected:x?[x]:[],hint:"These are the inputs your audio controller reports to Home Assistant.",done:T}),b=(v,x)=>{let S=l[v].source;!x||x===S||(p(l.map((T,M)=>M===v?{...T,source:x}:T)),e.some(T=>(T.skip||[]).includes(S))&&s(e.map(T=>(T.skip||[]).includes(S)?{...T,skip:T.skip.map(M=>M===S?x:M)}:T)),t.musicInput===S&&this._put("basement","musicInput",x))},_=v=>v&&this._askText(`What is plugged into ${v}?`,"",x=>p([...ut(this.d.basement),{source:v,name:x||v}]),"Sonos, Theater, Frame TV"),w=_e(t,r),y=l.length?l.map(v=>[v.source,v.name]):c.map(v=>[v,v]);return h`${this._card("Rooms",...e.map((v,x)=>this._row(v.name,`${this._name(v.zone)}, ${v.tv?v.tv.name:"no TV"}, limit ${v.limit}${v.hidden?", hidden":""}`,h`<button class="val sq" aria-label="Move up" ?disabled=${x===0} @click=${()=>o(x,-1)}>${k.up(18)}</button>
              <button class="val sq" aria-label="Move down" ?disabled=${x===e.length-1} @click=${()=>o(x,1)}>${k.down(18)}</button>
              <button class="val" @click=${()=>i(v.id,{hidden:!v.hidden})}>${v.hidden?"Show":"Hide"}</button>
              <button class="val" @click=${()=>this._sheet={type:"room",id:v.id}}>Edit</button>
              <button class="val red" @click=${()=>this._confirm(`Remove ${v.name}?`,"It leaves the Basement tab. Nothing changes on the audio system itself, and you can add the room back later.","Remove room",()=>s(e.filter(S=>S.id!==v.id)))}>Remove</button>`)),this._row("Add a room","Pick the audio zone, then name it",h`<button
            class="val go"
            @click=${()=>this._pick({title:"Choose the audio zone",crumb:"Basement, Rooms",domains:["media_player"],multi:!1,hide:a,done:v=>v[0]&&this._askText("Name the room",this._name(v[0]),x=>s([...this.d.basement.rooms,{id:`r${Date.now()}`,name:x,zone:v[0],limit:60,tv:null}]))})}
          >
            Add
          </button>`))}
      ${this._card("Audio inputs",...l.map((v,x)=>this._row(v.name,c.length?c.includes(v.source)?`Controller input: ${v.source}${m(v.source)?`. ${m(v.source)}.`:""}`:`"${v.source}" is not an input on this controller. Tap Input to fix it.`:`Controller input: ${v.source}`,h`<button class="val sq" aria-label="Move up" ?disabled=${x===0} @click=${()=>g(x,-1)}>${k.up(18)}</button>
              <button class="val sq" aria-label="Move down" ?disabled=${x===l.length-1} @click=${()=>g(x,1)}>${k.down(18)}</button>
              <button class="val ${c.length&&!c.includes(v.source)?"go":""}" ?disabled=${!c.length} @click=${()=>u(`Controller input for ${v.name}`,v.source,[...new Set([v.source,...d])].filter(S=>c.includes(S)),S=>b(x,S))}>Input</button>
              <button class="val" @click=${()=>this._askText("Input name",v.name,S=>p(l.map((T,M)=>M===x?{...T,name:S||T.source}:T)))}>Rename</button>
              <button class="val red" @click=${()=>p(l.filter((S,T)=>T!==x))}>Remove</button>`,c.length?h`<span class="dot ${c.includes(v.source)?"g":"o"}"></span>`:"")),l.length?f:this._row("Nothing named yet",c.length?`Until you name one, every room offers all ${c.length} controller inputs under the controller's own names.`:"Name each input on the back of the audio controller, and every room can switch to it."),this._row("Name an input",e.length?c.length?d.length?`${d.length} controller input${d.length>1?"s":""} not named yet`:"Every controller input has a name":"The audio controller is not listing its inputs, so type the name exactly as Home Assistant shows it":"Add a room first",h`<button class="val go" ?disabled=${!e.length||c.length>0&&!d.length} @click=${()=>c.length?u("Which controller input?","",d,_):this._askText("Input name in Home Assistant","",_,"Source 1")}>Add</button>`),y.length?this._row("Music player input","Where the Sonos or other music player is plugged in. The Music panel uses it to say which rooms are playing.",h`<button class="val ${w?"":"go"}" @click=${()=>this._opts({title:"Which input is the music player?",options:y.map(([v,x])=>[v,x,m(v)]),selected:w?[w]:[],done:v=>v&&this._put("basement","musicInput",v)})}>${w?fe(t,w):"Choose"}</button>`):f)}
      ${this._card("Mute all",this._row("Rooms included","Tap a room to leave it out",h`<div class="chipset">${e.map(v=>{let x=!t.muteSkip.includes(v.id);return h`<button class="chip2" aria-pressed=${x} @click=${()=>this._put("basement","muteSkip",x?[...t.muteSkip,v.id]:t.muteSkip.filter(S=>S!==v.id))}>${v.name}</button>`})}</div>`))}`}_p_movie(){let t=this.d,e=Fe(t.display),s=g=>m=>this._put("display","movie",{...e,[g]:m}),i=this._st(t.entities.player),o=i&&i.attributes||{},a=!!i&&["playing","paused","buffering"].includes(i.state)&&!!o.media_title,r=a&&o.entity_picture,l=a&&Number(o.media_duration)||0,c=t.scenes.filter(g=>!g.fixed),d=(t.scenes.find(g=>g.fixed)||{}).name||"All Off",p=this._stg.display.clock;return h`<div class="cols">
      <div class="stack">
        ${this._card("Movie mode",this._row("Use movie mode","Cover art, play/pause and power only. While this is off, the Theater tab never changes.",this._sw(e.on,()=>s("on")(!e.on),"Use movie mode")))}
        <div class="stack ${e.on?"":"mm-off"}" ?inert=${!e.on}>
          ${this._card("When it shows up",this._row("Start movie mode","Automatic switches once something is playing",this._seg([["auto","Automatically"],["manual","Only when I tap"]],e.start,s("start"),"Start movie mode")),e.start==="auto"?this._row("Wait before switching","Keeps a quick preview from flipping the screen",this._seg([[0,"None"],[5,"5 sec"],[15,"15 sec"]],e.wait,s("wait"),"Wait before switching")):f,this._row("While paused","What the screen does when you pause",this._seg([["stay","Stay"],["later","Back after 2 min"],["now","Back right away"]],e.paused,s("paused"),"While paused")),this._row("When the movie ends","Go back to the full dashboard by itself",this._sw(e.endBack,()=>s("endBack")(!e.endBack),"Go back when the movie ends","var(--screen)")))}
          ${this._card("What's on screen",this._row("Background","Black is darkest for a projector room",this._seg([["black","Black"],["color","Soft color"],["art","Blurred art"]],e.bg,s("bg"),"Background")),this._row("Cover art size","",this._seg([["small","Small"],["medium","Medium"],["large","Large"]],e.size,s("size"),"Cover art size")),this._row("Title and time left","Shown above the buttons",this._sw(e.title,()=>s("title")(!e.title),"Title and time left","var(--screen)")),this._row("Progress ring","A thin ring around play/pause that fills as the movie runs",this._sw(e.progress,()=>s("progress")(!e.progress),"Progress ring","var(--screen)")),this._row("Clock","Small, in the top left corner",this._sw(e.clock,()=>s("clock")(!e.clock),"Clock","var(--screen)")))}
          ${this._card("Buttons",this._row("Fade buttons when idle","They come back when you touch the screen",this._seg([[0,"Never"],[5,"5 sec"],[15,"15 sec"]],e.fade,s("fade"),"Fade buttons when idle")),this._row("Power button","Hold avoids shutting down by accident in the dark",this._seg([["tap","Tap"],["hold","Hold"]],e.power,s("power"),"Power button")),this._row("Power runs","The scene that runs when you press power",h`<select class="field" style="width:auto;min-width:150px" aria-label="Power runs" @change=${g=>s("powerScene")(g.target.value)}>
                <option value="off" ?selected=${e.powerScene==="off"||!c.some(g=>g.id===e.powerScene)}>${d}</option>
                ${c.map(g=>h`<option value=${g.id} ?selected=${e.powerScene===g.id}>${g.name}</option>`)}
              </select>`))}
        </div>
      </div>
      <div class="stack">
        ${this._card("Preview",h`<div class="mm-prev">
            ${He({M:e,on:!1,preview:!0,art:r?this._hass.hassUrl?this._hass.hassUrl(r):r:an,title:a?o.media_title:"Movie title",left:a?"":"1 hr 12 min left",frac:l?(Number(o.media_position)||0)/l:.62,hasLength:a?!!l:!0,playing:!0,clock:new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit",hour12:p!=="24"}),powerName:"Power"})}
          </div>`,this._row(a?"Showing what is playing now":"Showing example artwork","Changes as you flip the settings. Tap Save to keep them."),this._row("Opening it yourself","On the Theater tab, tap Movie mode at the top of the Now playing panel while something is playing. The grid button in its top right corner brings the full dashboard back."))}
      </div>
    </div>`}_p_display(){let t=this.d.display,e=s=>i=>this._put("display",s,i);return h`<div class="cols">
      <div class="stack">
        ${this._card("Dark-room mode",this._row("Fade to dim red during a movie","",this._sw(t.dark,()=>e("dark")(!t.dark),"Dark-room mode")),this._row("Start after","Time the movie has been playing",this._stepper(t.darkDelay,e("darkDelay"),{step:10,min:10,max:600,unit:" s",label:"Start after"})),this._row("Controls stay up for","After you touch the screen",this._stepper(t.darkWake,e("darkWake"),{step:5,min:5,max:60,unit:" s",label:"Controls stay up for"})))}
        ${this._card("Name",this._row("Title on the home screen","",h`<button class="val" @click=${()=>this._askText("Title",t.title,e("title"))}>${t.title}</button>`))}
      </div>
      <div class="stack">
        ${this._card("Appearance",this._row("Clock","",this._seg([["12","12 hour"],["24","24 hour"],["off","Hidden"]],t.clock,e("clock"),"Clock")),this._row("Dim the screens after sunset",this._st("sun.sun")?"":"Needs the Sun integration in Home Assistant",this._sw(t.dim,()=>e("dim")(!t.dim),"Dim after sunset")),this._row("Room plan style","On the Lighting tab",this._seg([["rings","Rings"],["dots","Dots"]],t.plan,e("plan"),"Room plan style")))}
        ${this._card("Feedback",this._row("Vibrate on tap","On phones and iPads that support it",this._sw(t.haptics,()=>e("haptics")(!t.haptics),"Vibrate on tap","var(--screen)")))}
      </div>
    </div>`}_p_system(){let t=this.d.entities,e=this.d.lighting,s=[["Projector",[t.projector]],["Receiver",[t.receiver]],["Apple TV",[t.player]],["Music player",[t.music]],["Ceiling lights",[...e.columns.left,...e.columns.center,...e.columns.right]],["Sconces",[...e.wall,...e.entry]],...this.d.basement.rooms.map(p=>[p.name,[p.zone]])],i=p=>{let g=p.map(m=>this._st(m));return!g.length||g.some(m=>!m)?["","Not linked"]:g.some(m=>!this._up(m))?["o","Not answering"]:["g","Responding"]},o=this._parts,a=B(this._hass),r={ok:"Installed",old:"Needs updating",missing:"Missing"},l=o?{ok:["Installed and up to date",""],none:["Not installed","Set up"],update:["Update needed","Update"],repair:["Something is missing","Repair"]}[o.overall]:["Checking",""],c=this._card("Home Assistant parts",this._row(l[0],a?o&&o.overall==="none"?"The scenes and Follow the movie need these. One tap, no files.":"Created and kept up to date by this screen":"Only an admin login can change these",l[1]?h`<button class="val go" ?disabled=${!a||this._busy} @click=${()=>this._installParts(!1)}>${this._busy?"Working":l[1]}</button>`:h`<button class="val" ?disabled=${this._busy} @click=${()=>this._refreshParts().then(()=>this._say("Checked"))}>Check again</button>`,h`<span class="dot ${o?o.overall==="ok"?"g":"o":""}"></span>`),...o&&o.overall!=="none"&&o.overall!=="ok"?o.pieces.map(p=>this._row(p.name,r[p.state],f,h`<span class="dot ${p.state==="ok"?"g":"o"}"></span>`)):[],...sn(this._hass)&&o&&o.overall==="ok"?[this._row("Old theater.yaml is still installed","It is no longer needed. Delete it from the packages folder and restart, so the two do not overlap.",f,h`<span class="dot o"></span>`)]:[]),d=()=>JSON.stringify({app:"theater-control",version:Ht,saved:new Date().toISOString(),data:this._data},null,2);return h`${c}
    <div class="cols">
      <div class="stack">
        ${this._card("Backup",this._row("Save all settings","Looks, scenes, rooms and devices, as text you can keep",h`<button class="val" @click=${()=>this._sheet={type:"backup",text:d()}}>Back up</button>`),this._row("Restore","Paste a backup to bring everything back",h`<button class="val" @click=${()=>this._sheet={type:"restore",text:""}}>Restore</button>`))}
        ${this._card("Reset",this._row("Reset this device list and options","Returns every setting to how it shipped. Looks are kept.",h`<button class="val red" @click=${()=>this._confirm("Reset every setting?","Devices, scenes, rooms and options go back to how they shipped. Your saved looks are kept.","Reset",async()=>{this._dirty=!1,await this._saveData({settings:{},__replace:!0}),this._draft=null,this._say("Settings reset")})}>Reset</button>`))}
        ${this._card("About",this._row("Theater Control",`Version ${Ht}`,h`<button class="val" @click=${()=>this._sheet={type:"news"}}>What's new</button>`))}
      </div>
      <div class="stack">
        ${this._card("Guest lock",this._row("Hold to open Settings","Stops guests from changing things by accident",this._sw(this.d.lock.settings,()=>this._put("lock","settings",!this.d.lock.settings),"Hold to open Settings")))}
        ${this._card("Health",this._row(s.every(([,p])=>i(p)[0]==="g")?"Everything is answering":`${s.filter(([,p])=>i(p)[0]!=="g").length} of ${s.length} parts need attention`,"Every device, tests, alerts and the support snapshot",h`<button class="val go" @click=${()=>{this._sec="health"}}>Open Health</button>`,h`<span class="dot ${s.every(([,p])=>i(p)[0]==="g")?"g":"o"}"></span>`))}
        ${this._watchCard()}
        ${this._card("Recently changed",this._row(`${(this._data.changes||[]).length} saved changes`,"See them and undo any one",h`<button class="val" @click=${()=>{this._sec="search"}}>Open</button>`))}
      </div>
    </div>`}_renderSheet(){let t=this._sheet;if(!t)return f;let e=()=>this._sheet=null;if(t.type==="place")return this._renderPlace(t);if(t.type==="pick")return this._renderPick(t);let s=(i,o)=>h`<div class="veil2" @click=${e}></div><div class="sheet" style="left:0;right:0;top:20px;max-width:560px;margin:0 auto" role="dialog" aria-label=${i}>${o}</div>`;if(["opts","list","howto","log","news","copy","watch","appart"].includes(t.type))return this._renderSheetMore(t,s,e);if(t.type==="player"||t.type==="dev")return this._renderSheetDev(t,s,e);if(t.type==="owned")return this._renderSheetWatch(t,s,e);if(t.type==="text"){let i=()=>{let o=(t.value||"").trim();o&&(this._sheet=null,t.onDone(o))};return s(t.title,h`<p class="sheet-title">${t.title}</p>
        <label class="sub" for="settext">${t.title}</label>
        <input id="settext" class="field" style="margin-top:6px" maxlength=${t.max||40} placeholder=${t.placeholder} .value=${t.value} @input=${o=>t.value=o.target.value} @keydown=${o=>o.key==="Enter"&&i()} />
        <div class="btnrow"><button class="key" @click=${e}>Cancel</button><button class="key go" @click=${i}>Done</button></div>`)}if(t.type==="confirm")return s(t.title,h`<p class="sheet-title">${t.title}</p><p class="sub">${t.text}</p>
        <div class="btnrow"><button class="key" @click=${e}>Keep it</button><button class="key danger" @click=${()=>{this._sheet=null,t.onYes()}}>${t.yes}</button></div>`);if(t.type==="backup")return s("Backup",h`<p class="sheet-title">Your backup</p><p class="sub" style="margin-bottom:8px">Copy this text and keep it somewhere safe, like a note or an email to yourself.</p>
        <textarea class="field" readonly aria-label="Backup text" .value=${t.text}></textarea>
        <div class="btnrow"><button class="key" @click=${e}>Close</button>
          <button class="key go" @click=${async()=>{try{await navigator.clipboard.writeText(t.text),this._say("Backup copied")}catch{this._say("Could not copy. Select the text and copy it by hand.")}}}>Copy</button></div>`);if(t.type==="restore")return s("Restore",h`<p class="sheet-title">Restore from a backup</p><p class="sub" style="margin-bottom:8px">Paste the backup text here. It replaces every setting and saved look.</p>
        <textarea class="field" aria-label="Backup text to restore" placeholder="Paste here" @input=${i=>t.text=i.target.value}></textarea>
        <div class="btnrow"><button class="key" @click=${e}>Cancel</button>
          <button class="key go" @click=${async()=>{try{let i=JSON.parse(t.text);if(i.app!=="theater-control"||typeof i.data!="object")throw new Error("x");this._dirty=!1,await this._saveData({...i.data,__all:!0}),this._draft=null,this._sheet=null,this._say("Restored")}catch{this._say("That is not a Theater Control backup. Nothing was changed.")}}}>Restore</button></div>`);if(t.type==="looks"){let i=Array.isArray(this._data.looks)?this._data.looks:null;return s("Looks",h`<p class="sheet-title">Saved looks</p>
        ${i?i.map(o=>h`<div class="setrow"><span>${o.name}</span><button class="val red" @click=${()=>this._saveData({looks:i.filter(a=>a.id!==o.id)})}>Delete</button></div>`):h`<p class="sub">You are using the six built-in looks. Save or edit one on the Lighting tab and it appears here.</p>`}
        ${i?h`<div class="setrow"><span class="sub">Bring back the six built-in looks</span><button class="val" @click=${()=>{this._saveData({looks:void 0})}}>Restore built-in</button></div>`:f}
        <div class="btnrow"><button class="key go" @click=${e}>Done</button></div>`)}if(t.type==="color"){let i=t.color,o=i.hs||[30,80],a=r=>this._sheet={...t,color:r};return s("Preset color",h`<p class="sheet-title">Edit this color</p>
        <div class="setrow"><span>Name</span><button class="val" @click=${()=>{let r=t;this._askText("Color name",t.name,l=>this._sheet={...r,name:l})}}>${t.name}</button></div>
        <div class="setrow"><span>Preview</span><span style="width:44px;height:44px;border-radius:50%;background:${li(i)}"></span></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Color</small>
          <theater-control-slider label="Hue" style="--tcs-track:linear-gradient(90deg,hsl(0 100% 50%),hsl(60 100% 50%),hsl(120 100% 50%),hsl(180 100% 50%),hsl(240 100% 50%),hsl(300 100% 50%),hsl(360 100% 50%));${i.k?"--tcs-edge:rgba(255,255,255,.35)":""}" .min=${0} .max=${359} .step=${1} .value=${o[0]} @slide=${r=>a({hs:[r.detail.value,o[1]]})} @commit=${r=>a({hs:[r.detail.value,o[1]]})}></theater-control-slider></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Color strength</small>
          <theater-control-slider label="Color strength" style="--tcs-track:linear-gradient(90deg,#f1ede6,hsl(${o[0]} 100% 50%));${i.k?"--tcs-edge:rgba(255,255,255,.35)":""}" .min=${8} .max=${100} .step=${1} .value=${o[1]} @slide=${r=>a({hs:[o[0],r.detail.value]})} @commit=${r=>a({hs:[o[0],r.detail.value]})}></theater-control-slider></div>
        <div class="grad" style="margin-top:10px"><small class="sub">Or plain white, warm to cool</small>
          <theater-control-slider label="White temperature" style="--tcs-track:linear-gradient(90deg,#ffb866,#fff3e0,#d6e4ff);${i.k?"":"--tcs-edge:rgba(255,255,255,.35)"}" .min=${2200} .max=${6500} .step=${100} .value=${i.k||2700} @slide=${r=>a({k:r.detail.value})} @commit=${r=>a({k:r.detail.value})}></theater-control-slider></div>
        <div class="btnrow"><button class="key" @click=${e}>Cancel</button>
          <button class="key go" @click=${()=>{this._put("lighting","colors",this.d.lighting.colors.map((r,l)=>l===t.i?{name:t.name,color:t.color}:r)),this._sheet=null}}>Use this color</button></div>`)}if(t.type==="room"){let i=this.d.basement.rooms,o=i.find(c=>c.id===t.id);if(!o)return f;let a=c=>this._put("basement","rooms",i.map(d=>d.id===o.id?{...d,...c}:d)),r=t,l=()=>this._sheet=r;return s(o.name,h`<p class="sheet-title">${o.name}</p>
        <div class="setrow"><span>Name</span><button class="val" @click=${()=>this._askText("Room name",o.name,c=>{a({name:c}),l()})}>${o.name}</button></div>
        <div class="setrow"><span>Audio zone</span><button class="val" @click=${()=>this._pick({title:"Choose the audio zone",crumb:`Basement, ${o.name}`,domains:["media_player"],multi:!1,selected:[o.zone],done:c=>{c[0]&&a({zone:c[0]}),l()}})}>${this._name(o.zone)}</button></div>
        <div class="setrow"><span>TV</span><div class="ctl">
          <button class="val" @click=${()=>this._pick({title:"Choose the TV",crumb:`Basement, ${o.name}`,domains:["media_player"],multi:!1,selected:o.tv?[o.tv.entity]:[],done:c=>{if(c[0]){let d=this._name(c[0]);a({tv:{name:d,entity:c[0]}})}l()}})}>${o.tv?o.tv.name:"Choose"}</button>
          ${o.tv?h`<button class="val red" @click=${()=>a({tv:null})}>No TV</button>`:f}</div></div>
        ${o.tv?h`<div class="setrow"><span>Turn the TV on with<br /><small class="sub">${o.tv.onWith?this._name(o.tv.onWith):Nt(o.tv.entity,this._st(o.tv.entity),!0)?"The TV itself. Nothing else needed.":"This TV does not accept a power-on command. Pick a script, switch or button that wakes it."}</small></span><div class="ctl">
          <button class="val ${o.tv.onWith||Nt(o.tv.entity,this._st(o.tv.entity),!0)?"":"go"}" @click=${()=>this._pick({title:"What turns this TV on?",crumb:`Basement, ${o.name}`,domains:je,multi:!1,selected:o.tv.onWith?[o.tv.onWith]:[],done:c=>{c[0]&&a({tv:{...o.tv,onWith:c[0]}}),l()}})}>Choose</button>
          ${o.tv.onWith?h`<button class="val red" @click=${()=>a({tv:{...o.tv,onWith:""}})}>Clear</button>`:f}</div></div>`:f}
        <div class="setrow"><span>Volume limit</span><div class="ctl">${this._stepper(o.limit,c=>a({limit:c}),{step:5,min:20,max:100,label:"Volume limit"})}</div></div>
        ${(()=>{let c=this.d.basement,d=(this._st(o.zone)||{attributes:{}}).attributes.source_list,p=ut(c).length?ut(c).map(m=>[m.source,m.name]):(Array.isArray(d)?d:[]).map(m=>[m,m]),g=o.skip||[];return p.length?h`<div class="setrow rin"><span>Inputs in this room<br /><small class="sub">Tap one to leave it out of ${o.name}</small></span>
            <div class="chipset">${p.map(([m,u])=>{let b=!g.includes(m);return h`<button class="chip2" aria-pressed=${b} @click=${()=>a({skip:b?[...g,m]:g.filter(_=>_!==m)})}>${u}</button>`})}</div></div>`:f})()}
        <div class="btnrow"><button class="key go" @click=${e}>Done</button></div>`)}return f}_renderPick(t){let e=this._hass,s=u=>e.entities&&e.entities[u]&&e.entities[u].platform||"other",i=u=>({wiz:"WiZ",hue:"Hue",other:"Other"})[u]||u.charAt(0).toUpperCase()+u.slice(1),o=new Set(t.hide||[]),a=Object.keys(e.states).filter(u=>t.domains.includes(u.split(".")[0])&&!o.has(u)).sort((u,b)=>this._name(u).localeCompare(this._name(b),void 0,{numeric:!0})),r={};a.forEach(u=>r[s(u)]=(r[s(u)]||0)+1);let l=t.q.trim().toLowerCase(),c=a.filter(u=>(t.filter==="all"||s(u)===t.filter)&&(!l||this._name(u).toLowerCase().includes(l)||u.includes(l))),d=u=>this._sheet={...t,...u},p=c.length>0&&c.every(u=>t.sel.has(u)),g=u=>{if(!t.multi)return this._flashing="",this._sheet=null,t.done([u]);let b=new Set(t.sel);b.has(u)?b.delete(u):b.add(u),d({sel:b})},m=(u,b,_)=>{let w=u.some(v=>this._up(this._st(v))),y=this._flashing===u.join()&&u.length>0;return w||!u.length?h`<button class="flash ${y?"on":""}" ?disabled=${!u.length} @click=${v=>{v.stopPropagation(),this._flash(u)}}>${y?"Flashing":b}</button>`:h`<small>Offline</small>`};return h`<div class="big-sheet" role="dialog" aria-label=${t.title}>
      <div><div class="crumb">${t.crumb}</div><h2 class="pt">${t.title}</h2></div>
      <div class="rowf">
        <button class="chip2" aria-pressed=${t.filter==="all"} @click=${()=>d({filter:"all"})}>All <i>${a.length}</i></button>
        ${Object.keys(r).length>1?Object.keys(r).sort().map(u=>h`<button class="chip2" aria-pressed=${t.filter===u} @click=${()=>d({filter:u})}>${i(u)} <i>${r[u]}</i></button>`):f}
        <input class="field" aria-label="Search by name" placeholder="Search by name" .value=${t.q} @input=${u=>d({q:u.target.value})} />
      </div>
      <div class="list">
        ${t.multi?h`<div class="li hd">
              <button class="cb ${p?"on":""}" role="checkbox" aria-checked=${p} aria-label="Select all shown" @click=${()=>{let u=new Set(t.sel);c.forEach(b=>p?u.delete(b):u.add(b)),d({sel:u})}}>${eo}</button>
              <span class="nm">Select all ${c.length} shown</span><small>${t.sel.size} selected</small>
              ${t.flash?m([...t.sel],"Flash all selected"):f}
            </div>`:f}
        ${c.map(u=>{let b=t.sel.has(u),_=t.flash?this._usedIn(u):"";return h`<div class="li" @click=${()=>g(u)}>
            ${t.multi?h`<button class="cb ${b?"on":""}" role="checkbox" aria-checked=${b} aria-label=${this._name(u)}>${eo}</button>`:h`<span class="dot ${b?"g":""}"></span>`}
            <span class="nm">${this._name(u)}</span>
            ${_&&!b?h`<small>In ${_}</small>`:f}<small>${i(s(u))}</small>
            ${t.flash?m([u],"Flash"):f}
            ${t.multi?f:h`<button class="val ${b?"":"go"}">${b?"Current":"Choose"}</button>`}
          </div>`})}
        ${c.length?f:h`<div class="li"><span class="nm" style="color:var(--ink-2);font-weight:400">Nothing matches. Try another filter or search.</span></div>`}
      </div>
      <div class="btnrow" style="margin-top:0;justify-content:flex-end">
        ${t.flash?h`<span class="sub" style="flex:2;align-self:center">Tap Flash and that light blinks three times, so you can check it is in this room.</span>`:h`<span style="flex:2"></span>`}
        <button class="key" @click=${()=>{this._flashing="",this._sheet=null}}>Cancel</button>
        ${t.multi?h`<button class="key go" @click=${()=>{this._flashing="",this._sheet=null,t.done([...t.sel])}}>${t.sel.size?`Use ${t.sel.size} ${t.noun==="person"?t.sel.size===1?"person":"people":`${t.noun||"light"}${t.sel.size===1?"":"s"}`}`:"Use none"}</button>`:f}
      </div>
    </div>`}};O(it,"properties",{...z.properties,_sec:{state:!0},_draft:{state:!0},_dirty:{state:!0},_sheet:{state:!0},_scene:{state:!0},_unlocked:{state:!0},_flashing:{state:!0},_holdLock:{state:!0},_parts:{state:!0},_busy:{state:!0},_q:{state:!0}}),O(it,"styles",[F,G,bn,Be]),O(it,"VERSION",Ht);En(it);zn(it);Zn(it);customElements.get("theater-settings-card")||(customElements.define("theater-settings-card",it),window.customCards=window.customCards||[],window.customCards.push({type:"theater-settings-card",name:"Theater Settings",description:"Devices, scenes, lights, rooms and options for the theater screens.",preview:!1}));var Na=n=>(n.cards||[]).some(t=>t&&t.type==="custom:theater-message-card")||(n.sections||[]).some(t=>(t.cards||[]).some(e=>e&&e.type==="custom:theater-message-card")),ye=class extends R{setConfig(){}getCardSize(){return 3}async _remove(){let t=location.pathname.split("/")[1],e=t&&t!=="lovelace"?t:null;try{let s=await this.hass.callWS({type:"lovelace/config",url_path:e,force:!1});if(!s||!Array.isArray(s.views))throw new Error;let i=s.views.filter(o=>!Na(o));if(i.length===s.views.length||!i.length)throw new Error;await this.hass.callWS({type:"lovelace/config/save",url_path:e,config:{...s,views:i}}),this._state="done"}catch{this._state="hand"}}render(){let t=!this.hass||!this.hass.user||this.hass.user.is_admin!==!1;return h`<div class="gone">
      <h1>Messaging has been removed</h1>
      ${this._state==="done"?h`<p>This tab is gone from the dashboard. Reload the page to see the change.</p>`:this._state==="hand"||!t?h`<p>${t?"Home Assistant would not let this page edit the dashboard. To remove the tab by hand:":"An admin login can remove this tab:"}</p>
            <ol>
              <li>Tap the pencil at the top right of the dashboard.</li>
              <li>Tap the pencil next to the Message tab name.</li>
              <li>Tap Delete, then confirm.</li>
              <li>Tap Done.</li>
            </ol>`:h`<p>Theater Control no longer sends notes between phones and the theater, so this tab has nothing to show.</p>
            <button @click=${()=>this._remove()}>Remove this tab</button>`}
    </div>`}};O(ye,"properties",{hass:{attribute:!1},_state:{state:!0}}),O(ye,"styles",E`
    :host {
      display: block;
    }
    .gone {
      box-sizing: border-box;
      max-width: 520px;
      margin: 0 auto;
      padding: 40px 20px;
      color: #eeeae4;
      font: 16px/1.45 system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 26px;
      font-weight: 600;
    }
    p {
      margin: 0 0 18px;
      color: #b9b3a9;
    }
    button {
      min-height: 56px;
      padding: 0 22px;
      border: 0;
      border-radius: 15px;
      background: #eeeae4;
      color: #0a0a0a;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid #dde6fa;
      outline-offset: 2px;
    }
    ol {
      margin: 0;
      padding-left: 20px;
      color: #b9b3a9;
    }
  `);customElements.get("theater-message-card")||customElements.define("theater-message-card",ye);var ns=class extends z{static getStubConfig(){return{}}constructor(){super(),this._config={},this._notes=new J(this)}setConfig(t){this._config=t||{}}_settingsChanged(t){let e=t.devices.extra.filter(s=>s.place.startsWith("tab:"));this._watched=[...e.flatMap(s=>s.ids),t.entities.player].filter(Boolean)}render(){if(!this._hass)return f;let t=this._stg,e=this._config.tab,s=t.devices.tabs.filter(o=>!e||o.id===e),i=this._config.title||(s.length===1?s[0].name:"More");return h`<div class="mt" style=${this._dim()}>
      <h1>${i}</h1>
      ${s.length?f:h`<p class="sub">This tab has no devices yet. Open the Settings tab, go to Devices, and tap Add next to Add a device.</p>`}
      ${s.map(o=>{let a=q(t,`tab:${o.id}`);return h`${s.length>1?h`<div class="sec">${o.name}</div>`:f}
          ${a.length?Ms(this,a):h`<p class="sub">Nothing is on ${o.name} yet. Add devices to it in Settings, Devices.</p>`}`})}
      ${this._renderToast()} ${this._notes.render()}
    </div>`}};O(ns,"styles",[F,G,lt,ct,E`
      .mt {
        box-sizing: border-box;
        min-height: var(--tcc-h, 100vh);
        padding: 22px 26px 28px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        background: #000;
        color: var(--ink);
        font-family: var(--sans);
      }
      .mt h1 {
        margin: 0;
        font-family: var(--display);
        font-weight: 500;
        font-size: 38px;
        line-height: 1.05;
      }
      .mt .sec {
        margin: 6px 0 -6px;
        color: var(--ink-2);
        font-size: 14.5px;
      }
      @media (max-width: 560px) {
        .mt {
          padding: 18px 14px 24px;
        }
      }
    `]);customElements.get("theater-more-card")||(customElements.define("theater-more-card",ns),window.customCards=window.customCards||[],window.customCards.push({type:"theater-more-card",name:"Theater: your own tab",description:"The devices you placed on a tab of your own.",preview:!1}));var so=E`
  .wt {
    position: relative;
    box-sizing: border-box;
    height: var(--tcc-h, 100vh);
    min-height: 520px;
    padding: 18px 22px calc(16px + env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #000;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 15px;
    line-height: 1.35;
    -webkit-font-smoothing: antialiased;
    -webkit-user-select: none;
    user-select: none;
    overflow: hidden;
  }
  .wt h2 {
    margin: 0;
    font-family: var(--display);
    font-weight: 500;
    font-size: 34px;
    line-height: 1.08;
    letter-spacing: -0.005em;
  }
  .wt p {
    margin: 0;
  }
  .wt .top {
    flex: none;
  }
  .wt .cta {
    margin-top: 0;
  }
  .wt .cta:disabled {
    opacity: 0.4;
  }
  .wt .quiet {
    color: var(--ink-3);
    font-size: 14px;
  }
  .wt .meta {
    color: var(--ink-2);
    font-size: 15.5px;
  }

  /* ---------- filters ---------- */
  .bar1,
  .bar2 {
    flex: none;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar1 {
    flex-wrap: wrap;
  }
  .bar2 {
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 -22px;
    padding: 2px 22px;
  }
  .bar2::-webkit-scrollbar {
    display: none;
  }
  .wt .pill {
    flex: none;
    color: var(--ink-2);
  }
  .wt .pill.on {
    background: var(--ink);
    color: #0a0a0a;
    box-shadow: none;
    font-weight: 600;
  }
  .wt .pill:disabled {
    opacity: 0.4;
  }
  .finder {
    flex: 1 1 200px;
    min-width: 160px;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 13px;
    background: var(--key);
    color: var(--ink-2);
  }
  .finder:focus-within,
  .typebox:focus-within {
    box-shadow: inset 0 0 0 2px var(--screen);
  }
  .finder input,
  .typebox input {
    flex: 1;
    min-width: 0;
    height: 44px;
    border: 0;
    outline: 0;
    background: none;
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    -webkit-user-select: text;
    user-select: text;
    -webkit-appearance: none;
    appearance: none;
  }
  .finder input::placeholder,
  .typebox input::placeholder {
    color: var(--ink-3);
  }
  .finder input::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
  .wt .note {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 14px 12px 16px;
    border-radius: 14px;
    background: rgba(var(--lamp-rgb), 0.1);
    box-shadow: inset 0 0 0 1px rgba(var(--lamp-rgb), 0.35);
    color: var(--ink);
  }

  /* ---------- the wall ---------- */
  .wall {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(138px, 1fr));
    align-content: start;
    gap: 14px;
    margin: 0 -6px;
    padding: 4px 6px 18px;
    scrollbar-width: none;
  }
  .wall::-webkit-scrollbar {
    display: none;
  }
  .pc {
    position: relative;
    display: block;
    width: 100%;
    /* Two wide by three tall. Set with padding, because a grid does not always size its rows from aspect-ratio. */
    height: 0;
    padding: 0 0 150%;
    border-radius: 12px;
    overflow: hidden;
    background: #14120f;
    box-shadow: inset 0 0 0 1px var(--rule);
    text-align: left;
    transition: transform 0.14s;
  }
  .pc:active {
    transform: scale(0.97);
  }
  .pc img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .pc::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 46%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0));
    pointer-events: none;
  }
  .pc.ghost {
    box-shadow: none;
    background: var(--key);
    animation: wt-breathe 1.4s ease-in-out infinite alternate;
  }
  .pc.ghost::after {
    display: none;
  }
  @keyframes wt-breathe {
    from {
      opacity: 0.45;
    }
    to {
      opacity: 1;
    }
  }
  .wpt {
    position: absolute;
    inset: 14px 12px auto 12px;
    font-family: var(--display);
    font-size: 21px;
    line-height: 1.1;
    color: var(--ink);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
  }
  .wt .tag {
    position: absolute;
    left: 8px;
    bottom: 8px;
    z-index: 1;
    max-width: calc(100% - 16px);
    display: inline-block;
    padding: 4px 9px;
    border-radius: 8px;
    font-size: 12.5px;
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: 0;
    text-transform: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    box-shadow: none;
  }
  .wt .tag.inc {
    background: rgba(12, 12, 12, 0.86);
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--rule-2);
  }
  .wt .tag.pay {
    background: var(--lamp);
    color: #1c1206;
  }
  .wt .tag.own {
    background: var(--screen);
    color: #0a0a0a;
  }
  .wt .tag.none {
    background: rgba(12, 12, 12, 0.86);
    color: var(--ink-3);
    box-shadow: inset 0 0 0 1px var(--rule);
  }
  .wall .grp {
    grid-column: 1 / -1;
    margin: 10px 0 -4px;
    padding-top: 12px;
    border-top: 1px solid var(--rule);
    color: var(--ink-2);
    font-size: 15.5px;
    font-weight: 550;
  }
  .wall .grp:first-child {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }
  .wall .grp.note-line {
    color: var(--ink-3, var(--ink-2));
    font-weight: 400;
    font-size: 14.5px;
  }
  .finder .clr {
    flex: none;
    width: 36px;
    height: 36px;
    margin-right: -8px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink-2);
  }
  .finder .clr:active {
    background: var(--key-2);
  }
  .wall .more {
    grid-column: 1 / -1;
    justify-self: center;
    min-height: 48px;
    padding: 0 26px;
    margin-top: 4px;
    border-radius: 14px;
    background: var(--key-2);
    font-weight: 600;
  }
  .wall .more:disabled {
    opacity: 0.5;
  }
  .wall .empty {
    grid-column: 1 / -1;
    padding: 40px 0;
    text-align: center;
    color: var(--ink-2);
    font-size: 17px;
  }
  .legend {
    flex: none;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 8px;
    color: var(--ink-3);
    font-size: 13.5px;
  }
  .legend .tag {
    position: static;
    margin-left: 10px;
  }
  .legend .tag:first-child {
    margin-left: 0;
  }

  /* ---------- first-time setup ---------- */
  .need {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    align-self: center;
    width: 100%;
    max-width: 640px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 14px;
    font-size: 16px;
    color: var(--ink-2);
  }
  .need h2 {
    color: var(--ink);
  }
  .need ol {
    margin: 0;
    padding-left: 22px;
    display: grid;
    gap: 6px;
  }
  .need b {
    color: var(--ink);
    font-weight: 600;
    -webkit-user-select: text;
    user-select: text;
  }
  .keyrow {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .keyrow.again {
    flex: none;
    max-width: 640px;
  }
  .keyrow .field {
    flex: 1;
    min-height: 54px;
  }

  /* ---------- one movie ---------- */
  .dt {
    position: absolute;
    inset: 0;
    z-index: 5;
    background: #000;
    padding: 14px 22px calc(16px + env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: wt-in 0.18s ease-out;
  }
  @keyframes wt-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .dt-top {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .own-btn {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--ink-2);
    transition: transform 0.12s, background-color 0.16s;
  }
  .own-btn:active {
    transform: scale(0.92);
    background: var(--key);
  }
  .own-btn[aria-pressed='true'] {
    color: var(--screen);
  }
  .backb {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    padding: 0 14px 0 8px;
    margin-left: -8px;
    border-radius: 12px;
    color: var(--ink-2);
    font-size: 15.5px;
    font-weight: 550;
  }
  .backb:active {
    background: var(--key);
  }
  .dt-body {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 32px;
  }
  .dt-art,
  .run-art {
    position: relative;
    height: 100%;
    max-height: 560px;
    aspect-ratio: 2 / 3;
    border-radius: 14px;
    overflow: hidden;
    background: #14120f;
    box-shadow: inset 0 0 0 1px var(--rule);
  }
  .dt-art img,
  .run-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .dt-art span,
  .run-art span {
    position: absolute;
    inset: 18px 16px auto;
    font-family: var(--display);
    font-size: 28px;
    line-height: 1.1;
  }
  .dt-side {
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding-bottom: 4px;
  }
  .dt-side::-webkit-scrollbar {
    display: none;
  }
  .dt-side h2 {
    font-size: 44px;
  }
  .wchip {
    display: inline-block;
    padding: 5px 11px;
    border-radius: 9px;
    font-size: 13.5px;
    font-weight: 650;
  }
  .wchip.inc {
    background: var(--key-2);
    color: var(--ink);
  }
  .wchip.pay {
    background: var(--lamp);
    color: #1c1206;
  }
  .wchip.own {
    background: var(--screen);
    color: #0a0a0a;
  }
  .wchip.none {
    box-shadow: inset 0 0 0 1px var(--rule-2);
    color: var(--ink-2);
  }
  .over {
    max-width: 62ch;
    color: var(--ink-2);
    font-size: 16px;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .wgo {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 18px;
    margin-top: 6px;
  }
  .watch {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 62px;
    padding: 0 30px 0 24px;
    border-radius: 16px;
    background: var(--ink);
    color: #0a0a0a;
    font-size: 18.5px;
    font-weight: 650;
    transition: transform 0.12s;
  }
  .watch:active,
  .rent:active,
  .buy:active,
  .way:active,
  .wapps button:active,
  .wsq:active {
    transform: scale(0.97);
  }
  .why {
    display: grid;
    gap: 1px;
    font-size: 14px;
    color: var(--ink-3);
  }
  .why b {
    color: var(--ink);
    font-size: 15.5px;
    font-weight: 600;
  }
  .ways {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    color: var(--ink-2);
    font-size: 15px;
    font-weight: 550;
    text-decoration: underline;
    text-decoration-color: var(--rule-2);
    text-underline-offset: 4px;
  }
  .waylist {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .way,
  .rent,
  .buy {
    display: grid;
    gap: 1px;
    text-align: left;
    min-height: 56px;
    padding: 8px 18px;
    border-radius: 14px;
    box-shadow: inset 0 0 0 1px var(--rule-2);
    transition: transform 0.12s;
  }
  .way b,
  .rent b,
  .buy b {
    font-size: 15.5px;
    font-weight: 600;
  }
  .way span,
  .rent span,
  .buy span {
    font-size: 13.5px;
    color: var(--ink-2);
    font-variant-numeric: tabular-nums;
  }
  .wpay {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .rent,
  .buy {
    min-height: 66px;
    min-width: 170px;
    padding: 10px 22px;
  }
  .rent {
    background: var(--lamp);
    color: #1c1206;
    box-shadow: none;
  }
  .rent b,
  .buy b {
    font-size: 19px;
    font-weight: 650;
  }
  .rent span {
    color: rgba(28, 18, 6, 0.78);
  }
  .dt-foot {
    margin-top: auto;
    align-self: stretch;
    display: grid;
    gap: 8px;
    padding-top: 12px;
  }
  .dt-foot .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    max-width: 520px;
    padding: 12px 14px 12px 16px;
    border-radius: 14px;
    background: var(--key);
  }
  .dt-foot .row span {
    display: grid;
    gap: 1px;
  }
  .dt-foot .row b {
    font-weight: 600;
  }
  .dt-foot .row small {
    font-size: 13.5px;
    color: var(--ink-2);
  }

  /* ---------- remote ---------- */
  .rm {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 340px;
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: 'now ctl' 'apps ctl';
    gap: 14px 26px;
  }
  .wnow {
    grid-area: now;
    min-height: 0;
    border-radius: 18px;
    background: #0b0a09;
    box-shadow: inset 0 0 0 1px var(--rule);
    padding: 18px;
    overflow: hidden;
  }
  .idle2 {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 12px;
    padding: 0 10px;
    color: var(--ink-2);
    font-size: 16px;
  }
  .idle2 h2 {
    color: var(--ink);
  }
  .run2 {
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 22px;
  }
  .run-art {
    max-height: 380px;
  }
  .run-side {
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .run-side::-webkit-scrollbar {
    display: none;
  }
  .wsteps {
    list-style: none;
    margin: 14px 0 0;
    padding: 0;
    display: grid;
    gap: 7px;
    color: var(--ink-3);
    font-size: 15.5px;
  }
  .wsteps li {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .wsteps li.ok {
    color: var(--ink);
  }
  .hint2 {
    font-size: 16px;
    color: var(--ink);
    max-width: 52ch;
  }
  .wacts {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }
  .wacts .watch {
    min-height: 52px;
    padding: 0 22px 0 18px;
    font-size: 16px;
    border-radius: 14px;
  }
  .wacts .key {
    min-width: 0;
  }
  .linkb {
    min-height: 44px;
    margin-top: 6px;
    color: var(--ink-2);
    font-size: 15px;
    font-weight: 550;
    text-decoration: underline;
    text-decoration-color: var(--rule-2);
    text-underline-offset: 4px;
  }
  .wapps {
    grid-area: apps;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .wapps button {
    display: grid;
    gap: 1px;
    text-align: left;
    min-height: 60px;
    padding: 9px 16px;
    border-radius: 14px;
    background: var(--key);
    transition: transform 0.12s;
  }
  .wapps button b {
    font-size: 15.5px;
    font-weight: 600;
  }
  .wapps button span {
    font-size: 13px;
    color: var(--ink-3);
  }
  .wapps button[aria-pressed='true'] {
    box-shadow: inset 0 0 0 1.5px var(--screen);
  }
  .wapps button[aria-pressed='true'] span {
    color: var(--screen);
  }
  .wctl {
    grid-area: ctl;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .wctl::-webkit-scrollbar {
    display: none;
  }
  .wctl .pad {
    flex: none;
    width: 252px;
    height: 252px;
  }
  .keys3 {
    align-self: stretch;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .keys3 .key {
    min-width: 0;
    padding: 0 8px;
  }
  .pad-none {
    text-align: center;
    padding: 30px 10px;
  }
  .type {
    align-self: stretch;
    display: grid;
    gap: 6px;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .typebox {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 14px;
    border-radius: 13px;
    background: var(--key);
  }
  .wvol {
    align-self: stretch;
    display: grid;
    gap: 6px;
  }
  .wvol-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 13.5px;
    color: var(--ink-2);
  }
  .wvol-head b {
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .wvol-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .wsq {
    flex: none;
    width: 52px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: var(--key-2);
    transition: transform 0.12s;
  }
  .vbar {
    flex: 1;
    height: 8px;
    border-radius: 4px;
    background: var(--key-2);
    overflow: hidden;
  }
  .vbar i {
    display: block;
    height: 100%;
    border-radius: 4px;
    background: var(--screen);
    transition: width 0.18s;
  }

  /* ---------- short iPads and phones ---------- */
  :host([compact]) .wctl .pad {
    width: 216px;
    height: 216px;
  }
  :host([compact]) .wctl {
    gap: 10px;
    justify-content: flex-start;
  }
  :host([compact]) .dt-side h2 {
    font-size: 36px;
  }
  @container tcc (max-width: 860px) {
    .wt {
      height: auto;
      min-height: var(--tcc-h, 100vh);
      overflow: visible;
      padding: 16px 14px 24px;
    }
    .bar2 {
      margin: 0 -14px;
      padding: 2px 14px;
    }
    .wall {
      overflow: visible;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 10px;
    }
    .bar1 .seg {
      width: 100%;
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .bar1 .seg::-webkit-scrollbar {
      display: none;
    }
    .bar1 .seg button {
      flex: 1 0 auto;
      padding: 0 11px;
      font-size: 13px;
      white-space: nowrap;
    }
    .rm {
      display: flex;
      flex-direction: column;
    }
    .wctl {
      overflow: visible;
    }
    .run-art {
      height: 210px;
    }
    .dt {
      position: fixed;
      overflow-y: auto;
      padding: 12px 14px 24px;
    }
    .dt-body {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .dt-art {
      flex: none;
      height: 260px;
      align-self: flex-start;
    }
    .dt-side {
      overflow: visible;
    }
    .dt-side h2 {
      font-size: 32px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pc.ghost,
    .dt {
      animation: none;
    }
  }
`;var Gt=["off","standby"],ci=["unavailable","unknown"],os=n=>new Promise(t=>setTimeout(t,n)),za=$`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,ja=$`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5" opacity=".45"/></svg>`,La=$`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M8 14h8"/></svg>`,Ia=$`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>`,Ra=$`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.8h10a1.2 1.2 0 0 1 1.2 1.2v15l-6.2-3.6L5.8 20V5A1.2 1.2 0 0 1 7 3.8z"/><path d="M12 8v5M9.5 10.5h5"/></svg>`,Ua=$`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M7 3.2h10A1.8 1.8 0 0 1 18.8 5v15a.6.6 0 0 1-.9.52L12 17.1l-5.9 3.42a.6.6 0 0 1-.9-.52V5A1.8 1.8 0 0 1 7 3.2z"/><path d="M9 10.6l2.2 2.2L15.2 8.6" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,Wa=n=>n?n>=60?`${Math.floor(n/60)} hr${n%60?` ${n%60} min`:""}`:`${n} min`:"",xe=class extends z{static getStubConfig(){return{}}constructor(){super(),this._config={},this._view="movies",this._only="",this._free=!1,this._genre="",this._q="",this._movies=null,this._found=null,this._next="",this._busy=!1,this._err=null,this._open=null,this._ways=!1,this._run=null,this._keyDraft="",this._typed="",this._broken=new Set,this._ask=0}setConfig(t){this._config=t||{}}_settingsChanged(t){let e=t.entities;this._watched=[e.player,e.remote,e.receiver,e.projector,et].filter(Boolean);let s=JSON.stringify([t.watch.key,t.watch.services]);s!==this._catSig&&(this._catSig=s,this._cat=t.watch.key?new gt(t.watch.key):null,Promise.resolve().then(()=>this._load(!0))),t.watch.tmdb!==this._pplSig&&(this._pplSig=t.watch.tmdb,this._ppl=new Kt(t.watch.tmdb))}async _load(t){let e=this._stg.watch;if(!this._cat){this._movies=null;return}let s=++this._ask;this._busy=!0,this._err=null;try{let i=await this._cat.browse({services:e.services,only:this._only,free:this._free,genre:this._genre,cursor:t?"":this._next});if(s!==this._ask)return;let o=new Set(t?[]:(this._movies||[]).map(r=>r.id)),a=i.movies.filter(r=>!o.has(r.id)&&o.add(r.id));this._movies=t?a:[...this._movies||[],...a],this._next=i.next}catch(i){if(s!==this._ask)return;this._err={code:i.code||"api",text:i.message||"The movie catalog did not answer."},t&&(this._movies=[])}this._busy=!1}_filter(t){Object.assign(this,t),this._haptic(),this._load(!0);let e=this.renderRoot.querySelector(".wall");e&&(e.scrollTop=0)}_search(t){this._q=t;let e=t.trim();if(clearTimeout(this._qTimer),clearTimeout(this._aTimer),this._ask++,this._err=null,e.length<2||!this._cat){this._nameDone&&this._nameDone(!1),this._titlesDone&&this._titlesDone([]),this._found=null,this._busy=!1,this._movies||this._load(!0);return}let s=es(e),i=Zs(Xs(e,this._cat.known(),this._stg.watch,Math.max(.6,ti(s)))).slice(0,40).map(r=>r.m),o=!!this._ppl&&this._ppl.on&&(!!ii(e)||e.length>=4&&(!s||s.plain));this._nameDone&&this._nameDone(!1),this._isName=o?new Promise(r=>this._nameDone=r):Promise.resolve(!1),this._titlesDone&&this._titlesDone([]),this._titles=new Promise(r=>this._titlesDone=r),this._found={q:e,top:i,best:0,about:[],label:"",who:null,cast:[],pnote:"",t:!0,a:!0,p:o},this._qTimer=setTimeout(()=>this._find(e),250),this._aTimer=setTimeout(()=>{this._findAbout(e),o&&this._findPeople(e)},650);let a=this.renderRoot.querySelector(".wall");a&&(a.scrollTop=0)}async _find(t){let e=this._ask,s=this._stg.watch,i=es(t),o=this._titlesDone,a=[],r=l=>{if(e!==this._ask)return-1;a=Zs(Xs(t,[...l,...this._cat.known()],s,ti(i))).slice(0,40);let c=a[0]?a[0].score:0;return this._found={...this._found,top:a.map(d=>d.m),best:c},c};try{let l=(await this._cat.search(t)).movies,c=r(l);if(o(a),c<0)return;if(c<.8&&qn(i)&&!await this._isName&&e===this._ask){let d=await Promise.all(ts(t).map(p=>this._cat.search(p).then(g=>g.movies,()=>[])));if(r([...l,...d.flat()])<0)return}}catch(l){if(o(a),e!==this._ask)return;this._err={code:l.code||"api",text:l.message||"The movie catalog did not answer."}}e===this._ask&&(this._found={...this._found,t:!1})}async _findAbout(t){let e=this._ask,s=es(t),i=[];if(s&&!(s.plain&&t.length<4))try{i=(await this._cat.about({services:this._stg.watch.services,...s})).movies}catch{}e===this._ask&&(this._found={...this._found,about:i,label:i.length?s.label:"",a:!1})}async _findPeople(t){let e=this._ask,s=()=>e===this._ask,i=this._nameDone,o=this._titles;try{let a=await this._ppl.lookup(t),r=!1;if(a&&a.kind==="person"){let l=await o;Gn(t,a.person,l)?a=null:r=Xn(a.person,l)}if(i(!!a),!s())return;if(a){let l=r?(await o).filter(p=>p.literal||p.score>=.85).map(p=>p.m):this._found.top;if(!s())return;this._found={...this._found,top:l,who:{label:a.label,kind:a.kind,lead:r}};let c=a.films.slice(0,a.kind==="person"?si:ss).map(p=>p.tmdb),d=await this._cat.byTmdb(c,p=>s()&&(this._found={...this._found,cast:p}));s()&&(this._found={...this._found,cast:d})}}catch(a){s()&&a instanceof st&&a.code==="key"&&(this._found={...this._found,pnote:"Search by actor is off: TMDB did not accept its key. Check it under Settings, Watch."})}i(!1),s()&&(this._found={...this._found,p:!1})}_clearSearch(){this._search("");let t=this.renderRoot.querySelector(".finder input");t&&t.focus()}_retry(){this._q.trim().length>=2?this._search(this._q):this._load(!0)}async _saveWatch(t){let e=this._data.settings&&this._data.settings.watch||{};return this._saveData({settings:{watch:{...e,...t}}})}async _saveKey(){let t=_t(this._keyDraft);if(t.length<8)return this._say("That does not look like a whole key");let e=t===this._stg.watch.key;await this._saveWatch({key:t})&&this._say(e?"That is the key already saved. Trying it again.":"Key saved. Loading movies."),this._keyDraft="",e&&this._load(!0)}_sceneScript(){let t=this._stg;if(!Vt(this._hass))return null;let e=t.scenes.filter(i=>!i.fixed),s=e.find(i=>i.id===t.watch.sceneId)||e[0];return s?{name:s.name,run:()=>{this._call("script","turn_on",{entity_id:`script.${pt}`,variables:{...Dt(s,t),player:"leave"}}),Et(s,t).forEach(i=>this._hass.callService(i.domain,i.service,i.data).catch(()=>{}))}}:null}_sceneOn(t){let e=this._stg.entities,s=this._st(et),i=this._st(e.projector);return!!s&&s.state===t.name&&(!e.projector||this._isOn(i))}async _try(t,e,s){try{return await this._call(t,e,s),""}catch(i){return i&&i.message||"Home Assistant refused"}}async _start(t,e,s,i){let o=this._stg,a=o.entities.player;if(!a||!this._st(a))return this._say("Choose the Apple TV under Settings, Devices first");let r=Tt(t,o.watch),l=e.type==="owned",c=s?"page":l?i||(e.link?"page":"open"):i||o.watch.links[e.service]||ve[e.service]||"page",d=Yt(e,c,r.tv);c==="tv"&&!d&&(d=Yt(e,"page"));let p=s||l||c==="tv"&&!!r.tv,g={id:t.id,title:t.title,poster:t.poster,service:p?"apple":e.service,from:e.service,name:p?P:C[e.service].name,paid:s,kind:e.type,price:e.price,how:c,opt:e,tv:r.tv,t:Date.now(),sent:!1,fail:""};this._run=g,this._open=null,this._ways=!1,this._view="remote",this._haptic("medium");let m=()=>this._run===g,u=o.watch.scene?this._sceneScript():null;u&&!this._sceneOn(u)&&(g.scene=u.name,u.run());let b=()=>{let j=this._st(a);return!j||Gt.includes(j.state)||ci.includes(j.state)},_=j=>{g.note=j,this.requestUpdate()},w=!1;if(b()){w=!0,this._call("media_player","turn_on",{entity_id:a});for(let j=0;j<30&&m()&&b();j++)await os(500);if(!m())return;if(b()){this._run={...g,sent:!0,t:Date.now(),fail:"It is still asleep",where:"wake"};return}await os(2500)}if(!m())return;let y=o.entities.receiver,v=this._st(y),x=o.devices.mainSource;!g.scene&&x&&this._isOn(v)&&v.attributes.source!==x&&this._call("media_player","select_source",{entity_id:y,source:x});let S=()=>(this._st(a)||{attributes:{}}).attributes.source_list||[],T=()=>S().length>0&&!ft(g.service,S()),M=()=>{let j=ft(g.service,S());return j?this._try("media_player","select_source",{entity_id:a,source:j}):Promise.resolve(`${g.name} is not in the Apple TV's list of apps`)},D="",$e="",hi=!d,as="";if(d){let j=()=>this._try("media_player","play_media",{entity_id:a,media_content_type:"url",media_content_id:d});D=await j();for(let ke of w?[2e3,3e3,4e3]:[2e3,3e3]){if(!D||!m()||T())break;_("The Apple TV is not ready yet. Trying again."),await os(ke),m()&&(D=await j())}if(!m())return;if(D&&!T()){as=D,_(`The Apple TV would not take the link. Opening ${g.name} instead.`);let ke=await M();if(!m())return;if(ke)D=ke,$e="app";else{if(await os(3500),!m())return;D=await j(),D?(D="",hi=!0):as=""}}else D&&($e="link")}else D=await M(),D&&($e="app");m()&&(this._run={...g,note:"",sent:!0,t:Date.now(),fail:D,where:$e,refused:as,gone:!!D&&T(),opened:hi})}_openApp(t){let e=this._stg.entities.player,s=this._st(e),i=ft(t,s&&s.attributes.source_list);if(!i)return this._say(`${C[t].name} is not in the Apple TV's list of apps`);this._haptic(),Gt.includes(s.state)&&this._call("media_player","turn_on",{entity_id:e}),this._call("media_player","select_source",{entity_id:e,source:i}),this._say(`Opening ${C[t].name}`)}_remote(t){let e=this._stg.entities.remote;if(!this._st(e))return this._say("Choose the Apple TV remote under Settings, Devices");this._haptic(),this._call("remote","send_command",{entity_id:e,command:t})}_playPause(){this._haptic(),this._call("media_player","media_play_pause",{entity_id:this._stg.entities.player})}_volume(t){let e=this._stg,s=e.entities.receiver,i=this._st(s);if(!this._isOn(i))return this._say("The receiver is off");let o=Number(e.theater.maxVolume)||80,a=Math.max(.5,Number(e.theater.step)||.5)*2,r=this._optGet("vol",Math.round((i.attributes.volume_level||0)*200)/2),l=Math.max(0,Math.min(o,r+t*a));if(t>0&&r>=o)return this._say(`${o} is the loudest this room is set to go`);this._haptic(),this._optSet("vol",l),this._throttle("vol",()=>this._call("media_player","volume_set",{entity_id:s,volume_level:l/100}))}async _entry(){if(this._entryId!==void 0)return this._entryId;let t=this._stg.entities.player,e=this._hass,s="",i=e.entities&&e.entities[t],o=i&&e.devices&&e.devices[i.device_id];if(o&&o.config_entries&&o.config_entries[0]&&(s=o.config_entries[0]),!s)try{let a=await e.callWS({type:"config/entity_registry/get",entity_id:t});s=a&&a.config_entry_id||""}catch{}return this._entryId=s,s}_canType(){let t=this._hass.services||{};return!!(t.apple_tv&&t.apple_tv.set_keyboard_text)}_type(t,e){this._typed=t,this._throttle("type",async()=>{let s=await this._entry();if(!s)return this._say("Typing needs the Apple TV integration in Home Assistant");await this._try("apple_tv",t?"set_keyboard_text":"clear_keyboard_text",t?{config_entry_id:s,text:t}:{config_entry_id:s})?this._say("Open a search box on the TV first, then type"):e&&this._say(`Typed "${t}" on the TV`)},350)}render(){if(!this._hass)return f;let t=this._stg,e=this._st(t.entities.player),s=t.entities.player?!e||ci.includes(e.state)?"Apple TV is not answering":Gt.includes(e.state)?"Apple TV is asleep":e.state==="playing"&&e.attributes.media_title?`Playing ${e.attributes.media_title}`:e.attributes.app_name?`${e.attributes.app_name} is open`:"Apple TV is on":"";return h`<div class="wt" style=${this._dim()}>
      <header class="top">
        <div class="brand">
          <h1>Watch</h1>
          ${s?h`<span class="mode">${s}</span>`:f}
        </div>
        <div class="top-right">
          <div class="seg" role="group" aria-label="View">
            <button aria-pressed=${this._view==="movies"} @click=${()=>this._view="movies"}>Movies</button>
            <button aria-pressed=${this._view==="remote"} @click=${()=>this._view="remote"}>Remote</button>
          </div>
          <span class="clock">${this._clock()}</span>
        </div>
      </header>
      ${this._view==="remote"?this._renderRemote():this._renderMovies()} ${this._open?this._renderDetails(this._open):f} ${this._renderToast()}
    </div>`}_renderMovies(){let e=this._stg.watch;if(!e.key)return this._renderNeedKey();let s=e.services.filter(w=>C[w]),i=this._q.trim().length>=2?this._found:null,o=!!i,a=i&&i.who&&i.cast.length?i.who:null,r=!!a&&a.lead,l=new Set,c=w=>w.filter(y=>!l.has(y.id)&&l.add(y.id)),d=a&&r?c(i.cast):[],p=c(i?i.top:this._movies||[]),g=a&&!r?c(i.cast):d,m=i&&!(a&&(a.kind==="studio"||i.label.startsWith("About")))?c(i.about):[],u=i?i.t||i.a||i.p:this._busy,b=p.length||m.length||g.length,_=(w,y)=>y.length?h`<p class="grp">${w}</p>${y.map(v=>this._renderPoster(v))}`:f;return h`
      <div class="bar1">
        <div class="seg" role="group" aria-label="Service">
          <button aria-pressed=${!this._only} ?disabled=${o} @click=${()=>this._filter({_only:""})}>All</button>
          ${s.map(w=>h`<button aria-pressed=${this._only===w} ?disabled=${o} @click=${()=>this._filter({_only:w})}>${C[w].name}</button>`)}
        </div>
        <button class="pill ${this._free?"on":""}" aria-pressed=${this._free} ?disabled=${o||!!this._only} @click=${()=>this._filter({_free:!this._free})}>No extra cost</button>
        <label class="finder">
          ${k.search(20)}
          <input type="search" aria-label="Search movies" placeholder="Title, or a kind of movie" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" .value=${this._q} @input=${w=>this._search(w.target.value)} />
          ${this._q?h`<button class="clr" aria-label="Clear search" @click=${w=>{w.preventDefault(),this._clearSearch()}}>${Ia}</button>`:f}
        </label>
      </div>
      <div class="bar2" role="group" aria-label="Kind of movie">
        ${Un.map(([w,y])=>h`<button class="pill ${!o&&this._genre===w?"on":""}" aria-pressed=${!o&&this._genre===w} ?disabled=${o} @click=${()=>this._filter({_genre:w})}>${y}</button>`)}
      </div>
      ${this._err?h`<div class="note" role="alert"><span>${this._err.text}</span><button class="val" @click=${()=>this._retry()}>Try again</button></div>`:f}
      ${this._err&&this._err.code==="key"?h`<div class="keyrow again">
            <input class="field" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Catalog key" placeholder="Or paste the key again here" .value=${this._keyDraft} @input=${w=>this._keyDraft=w.target.value} />
            <button class="cta" ?disabled=${!this._keyDraft.trim()} @click=${()=>this._saveKey()}>Save</button>
          </div>`:f}
      <div class="wall" aria-busy=${u}>
        ${!b&&u?Array.from({length:14},()=>h`<div class="pc ghost"></div>`):f}
        ${!b&&!u&&!this._err?h`<p class="empty">${o?`Nothing found for "${this._q.trim()}". Try fewer words, or a kind of movie such as "funny 90s".`:s.length?"Nothing to show for this choice.":"No services are switched on. Choose yours under Settings, Watch."}</p>`:f}
        ${r?_(a.label,g):f}
        ${r&&p.length?h`<p class="grp">Titles</p>`:f}
        ${p.map(w=>this._renderPoster(w))}
        ${a&&!r?_(a.label,g):f}
        ${_(i?i.label:"",m)}
        ${i&&i.pnote?h`<p class="grp note-line">${i.pnote}</p>`:f}
        ${!o&&this._next&&p.length?h`<button class="more" ?disabled=${this._busy} @click=${()=>this._load(!1)}>${this._busy?"Loading":"Show more"}</button>`:f}
      </div>
      ${b?h`<p class="legend"><span class="tag inc">Service</span> included with what you have <span class="tag pay">Rent $</span> costs extra on ${P}${(e.owned||[]).length?h` <span class="tag own">Owned</span> yours already`:f}</p>`:f}
    `}_renderPoster(t){let e=Js(Tt(t,this._stg.watch),this._stg.watch.prices),s=t.poster&&!this._broken.has(t.id);return h`<button class="pc ${s?"":"bare"}" aria-label=${`${t.title}. ${e.say}`} @click=${()=>{this._open=t,this._ways=!1,this._haptic()}}>
      ${s?h`<img loading="lazy" alt="" src=${t.poster} @error=${()=>{this._broken.add(t.id),this.requestUpdate()}} />`:h`<span class="wpt">${t.title}</span>`}
      <span class="tag ${e.kind}">${e.text}</span>
    </button>`}_renderNeedKey(){return h`<div class="need">
      <h2>Set up the movie wall</h2>
      <p>The wall gets its posters, which service has each movie, and Apple's rent and buy prices from a movie catalog service. It needs a key, which is free for light use.</p>
      <ol>
        <li>On any device, open <b>developers.movieofthenight.com</b> and make a free account.</li>
        <li>Copy the key it gives you for the Streaming Availability API.</li>
        <li>Paste it here and tap Save.</li>
      </ol>
      <div class="keyrow">
        <input class="field" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Catalog key" placeholder="Paste the key" .value=${this._keyDraft} @input=${t=>this._keyDraft=t.target.value} />
        <button class="cta" ?disabled=${!this._keyDraft.trim()} @click=${()=>this._saveKey()}>Save</button>
      </div>
      <p class="quiet">The key is kept with your settings in Home Assistant. The Remote works without it.</p>
    </div>`}_renderDetails(t){let e=this._stg,s=e.watch,i=Tt(t,s),o=Js(i,!0),a=this._sceneScript(),r=i.own||i.pick,l=i.own?i.included:i.included.slice(1),c=!i.own&&(i.rent||i.buy),d=[t.year||"",Wa(t.runtime),t.genres.join(", ")].filter(Boolean).join(" \xB7 "),p=t.big&&!this._broken.has(`big:${t.id}`),g=e.devices.mainName||"Apple TV",m=()=>this._open=null;return h`<div class="dt" role="dialog" aria-modal="true" aria-label=${t.title} @keydown=${u=>u.key==="Escape"&&m()}>
      <div class="dt-top">
        <button class="backb" @click=${m}>${k.left(20)}All movies</button>
        <button class="own-btn" aria-pressed=${!!i.own} aria-label=${`I own this on ${P}`} title=${i.own?"You own this. Tap to unmark.":`I own this on ${P}`} @click=${()=>this._toggleOwned(t,!!i.own)}>${i.own?Ua:Ra}</button>
      </div>
      <div class="dt-body">
        <div class="dt-art ${p?"":"bare"}">${p?h`<img alt="" src=${t.big} @error=${()=>{this._broken.add(`big:${t.id}`),this.requestUpdate()}} />`:h`<span>${t.title}</span>`}</div>
        <div class="dt-side">
          <span class="wchip ${o.kind}">${o.kind==="own"||o.kind==="inc"?o.say:o.kind==="pay"?"Costs extra":"Not on your services"}</span>
          <h2>${t.title}</h2>
          ${d?h`<p class="meta">${d}</p>`:f}
          ${t.overview?h`<p class="over">${t.overview}</p>`:f}
          ${r?h`<div class="wgo">
                  <button class="watch" @click=${()=>this._start(t,r,!1)}>${k.play(24)}${i.own?`Watch in the ${P} app`:`Watch on ${C[r.service].name}`}</button>
                  <span class="why"><b>No extra cost</b><span>${i.own?"Picked for you because you own it":"Picked for you because it is included"}</span></span>
                </div>
                ${l.length||c?h`<button class="ways" aria-expanded=${this._ways} @click=${()=>this._ways=!this._ways}>Other ways to watch${this._ways?k.up(16):k.down(16)}</button>
                      ${this._ways?h`<div class="waylist">
                            ${l.map(u=>h`<button class="way" @click=${()=>this._start(t,u,!1)}><b>${C[u.service].name}</b><span>Included</span></button>`)}
                            ${c&&i.rent?h`<button class="way" @click=${()=>this._start(t,i.rent,!0)}><b>Rent on ${P}</b><span>${Y(i.rent.price)}</span></button>`:f}
                            ${c&&i.buy?h`<button class="way" @click=${()=>this._start(t,i.buy,!0)}><b>Buy on ${P}</b><span>${Y(i.buy.price)}</span></button>`:f}
                          </div>`:f}`:f}`:i.rent||i.buy?h`<p class="meta">Not on ${this._mineText()} right now.</p>
                <div class="wpay">
                  ${i.rent?h`<button class="rent" @click=${()=>this._start(t,i.rent,!0)}><b>Rent ${Y(i.rent.price)}</b><span>on ${P}</span></button>`:f}
                  ${i.buy?h`<button class="buy" @click=${()=>this._start(t,i.buy,!0)}><b>Buy ${Y(i.buy.price)}</b><span>on ${P}</span></button>`:f}
                </div>
                <p class="quiet">Either button opens the movie in the ${P} app. You confirm the purchase on the TV. This panel never pays for anything.</p>`:h`<p class="meta">This one is not on ${this._mineText()}, and ${P} does not list it to rent or buy.</p>`}
          <div class="dt-foot">
            ${a&&(r||i.rent||i.buy)?h`<div class="row">
                  <span><b>Start ${a.name} too</b><small>${this._sceneOn(a)?`${a.name} is already on`:"Projector, sound and lights set themselves"}</small></span>
                  <button class="switch" role="switch" aria-label=${`Start ${a.name} too`} aria-checked=${!!s.scene} @click=${()=>this._saveWatch({scene:!s.scene})}></button>
                </div>`:f}
            <p class="quiet">Plays on ${g}. This screen becomes the remote.</p>
          </div>
        </div>
      </div>
    </div>`}async _toggleOwned(t,e){this._haptic(),await this._saveWatch({owned:Hn(this._stg.watch.owned,t)})&&this._say(e?"No longer marked as owned":`Marked as owned on ${P}`)}_mineText(){let t=this._stg.watch.services.filter(e=>C[e]).map(e=>C[e].name);return t.length>1?`${t.slice(0,-1).join(", ")} or ${t[t.length-1]}`:t[0]||"your services"}_renderRemote(){let t=this._stg,e=t.entities,s=this._st(e.player),i=this._st(e.receiver),o=!!this._st(e.remote),a=!!s&&s.state==="playing",r=s&&s.attributes.source_list||[],l=this._isOn(i)&&i.attributes.volume_level!=null?this._optGet("vol",Math.round(i.attributes.volume_level*200)/2):null,c=Number(t.theater.maxVolume)||80;return h`<div class="rm">
      <section class="wnow">${this._run?this._renderRun(this._run,s):this._renderIdle(s)}</section>
      <div class="wapps" role="group" aria-label="Apps">
        ${Ge.filter(d=>ft(d,r)).map(d=>{let p=!!s&&!Gt.includes(s.state)&&Gs(d,s.attributes);return h`<button aria-pressed=${p} @click=${()=>this._openApp(d)}><b>${C[d].name}</b><span>${p?"Open now":"Open app"}</span></button>`})}
      </div>
      <div class="wctl">
        ${o?h`<div class="pad" role="group" aria-label="Direction pad">
                <span></span>
                <button aria-label="Up" @click=${()=>this._remote("up")}>${k.up(30)}</button>
                <span></span>
                <button aria-label="Left" @click=${()=>this._remote("left")}>${k.left(30)}</button>
                <button class="select" @click=${()=>this._remote("select")}>Select</button>
                <button aria-label="Right" @click=${()=>this._remote("right")}>${k.right(30)}</button>
                <span></span>
                <button aria-label="Down" @click=${()=>this._remote("down")}>${k.down(30)}</button>
                <span></span>
              </div>
              <div class="keys3">
                <button class="key" @click=${()=>this._remote("menu")}>${k.back(20)}Back</button>
                <button class="key" @click=${()=>this._remote("home")}>${k.tv(20)}Home</button>
                <button class="key" @click=${()=>this._playPause()}>${a?k.pause(20):k.play(20)}${a?"Pause":"Play"}</button>
              </div>`:h`<p class="quiet pad-none">${e.player?"No remote is chosen for the Apple TV. Pick one under Settings, Devices, and the arrows appear here.":"No Apple TV is chosen yet. Pick it under Settings, Devices."}</p>`}
        ${this._canType()?h`<label class="type">
              <span>Type on the TV</span>
              <span class="typebox">${La}<input type="text" autocomplete="off" autocapitalize="off" aria-label="Type on the TV" placeholder="Open a search box on the TV, then type here" .value=${this._typed} @input=${d=>this._type(d.target.value)} /></span>
            </label>`:f}
        ${l!=null?h`<div class="wvol">
              <div class="wvol-head"><span>Volume</span><b>${i.attributes.is_volume_muted?"Muted":Number.isInteger(l)?l:l.toFixed(1)}</b></div>
              <div class="wvol-row">
                <button class="wsq" aria-label="Volume down" @click=${()=>this._volume(-1)}>${k.minus(22)}</button>
                <div class="vbar" role="img" aria-label=${`Volume ${l} of ${c}`}><i style="width:${Math.min(100,l/c*100)}%"></i></div>
                <button class="wsq" aria-label="Volume up" @click=${()=>this._volume(1)}>${k.plus(22)}</button>
              </div>
            </div>`:f}
      </div>
    </div>`}_renderIdle(t){let e=!!t&&["playing","paused"].includes(t.state)&&!!t.attributes.media_title;return h`<div class="idle2">
      <h2>${e?t.attributes.media_title:!t||Gt.includes(t.state)?"The Apple TV is asleep":"Nothing picked yet"}</h2>
      <p>${e?`${t.attributes.app_name||"Apple TV"}${t.state==="paused"?", paused":""}`:"Pick a movie and it opens on the Apple TV. Or use the remote on its own."}</p>
      <button class="cta" @click=${()=>this._view="movies"}>Browse movies</button>
    </div>`}_renderRun(t,e){let s=!!e&&!Gt.includes(e.state)&&!ci.includes(e.state),i=s&&Gs(t.service,e.attributes),o=t.sent&&!t.fail,a=i&&e.state==="playing",r=i&&e.state==="paused",l=i||o,c=t.sent&&!!t.fail,d=!!this._st(this._stg.entities.remote),p=(b,_)=>h`<li class=${b?"ok":""}>${b?za:ja}${_}</li>`,g,m=f,u=b=>String(b||"").replace(/\.+$/,"");if(t.where==="wake"?g="The Apple TV did not wake up. Wake it with its own remote and tap Try again. If that keeps happening, Home Assistant has lost touch with the Apple TV: look under Settings, Devices & services, Apple TV.":t.gone?g=`${t.name} is not installed on this Apple TV, so it could not open the movie. Install ${t.name} from the App Store on the Apple TV and sign in, then tap Try again.`:t.fail&&t.refused?g=`The Apple TV is awake, but it refused the link to the movie and would not open ${t.name} either. On the link it said: ${u(t.refused)}. On the app it said: ${u(t.fail)}.`:t.fail?g=`The Apple TV would not open ${t.name}. What it said: ${u(t.fail)}.`:!t.sent&&t.note?g=t.note:t.sent?t.paid?g=`The Apple TV took it. Confirm ${t.kind==="buy"?"the purchase":"the rental"}${t.price?` of ${Y(t.price)}`:""} on the TV, with the remote. This panel never pays for anything.`:a?g=`Playing on ${t.name}.`:r?g=`Paused on ${t.name}.`:t.opened&&t.refused?g=`${t.name} was opened, but the Apple TV refused the link to the movie (it said: ${u(t.refused)}). Go to its search with the arrows, then type the title from here.`:t.opened?g=`${t.name} should be open now. Go to its search with the arrows, then type the title from here.`:g=`The Apple TV took it. If ${t.name} is showing the movie's page, press Play. If it shows something else, open its search with the arrows and type the title from here. This panel can only be sure once the movie is playing.`:g=t.scene?`Starting ${t.scene} and waking the Apple TV.`:"Sending it to the Apple TV.",t.sent&&(t.fail||!t.paid&&(c||l&&!a))){let b=!t.paid,_=b&&t.where!=="wake"&&t.tv&&t.how!=="tv"&&t.from!=="apple"&&!C[t.from].apart;m=h`<div class="wacts">
        ${b&&l&&!t.opened&&d?h`<button class="watch" @click=${()=>this._remote("select")}>${k.play(22)}Press Play</button>`:f}
        ${t.fail||o&&!i?h`<button class="key" @click=${()=>this._start(this._movieOf(t),t.opt,t.paid,t.paid?void 0:t.how)}>${t.fail?"Try again":"Send again"}</button>`:f}
        ${b&&o&&!i&&!t.opened?h`<button class="key" @click=${()=>this._start(this._movieOf(t),t.opt,!1,"open")}>Open ${C[t.from].name}</button>`:f}
        ${_?h`<button class="key" @click=${()=>this._start(this._movieOf(t),t.opt,!1,"tv")}>Open in the ${P} app</button>`:f}
        ${b&&this._canType()&&l?h`<button class="key" @click=${()=>this._type(t.title,!0)}>Type the title into search</button>`:f}
      </div>`}return h`<div class="run2">
      <div class="run-art ${t.poster&&!this._broken.has(t.id)?"":"bare"}">${t.poster&&!this._broken.has(t.id)?h`<img alt="" src=${t.poster} />`:h`<span>${t.title}</span>`}</div>
      <div class="run-side">
        <div>
          <h2>${t.title}</h2>
          <p class="meta">${t.name} \u00b7 ${t.paid?`${t.kind==="buy"?"Buy":"Rent"}${t.price?` ${Y(t.price)}`:""}`:t.kind==="owned"?"You own this":"Included, no extra cost"}</p>
          <ul class="wsteps">
            ${t.scene?p(this._sceneOn({name:t.scene}),`${t.scene} is on`):f} ${p(s,"Apple TV is awake")} ${p(l,t.opened?`${t.name} opened`:`Sent to ${t.name}`)}
            ${t.paid||t.opened?f:p(a,"Playing")}
          </ul>
        </div>
        <div>
          <p class="hint2" role="status">${g}</p>
          ${m}
          <button class="linkb" @click=${()=>this._run=null}>Done</button>
        </div>
      </div>
    </div>`}_movieOf(t){let e=this._found||{top:[],about:[],cast:[]};return[...this._movies||[],...e.top,...e.about,...e.cast||[]].find(s=>s.id===t.id)||{id:t.id,title:t.title,poster:t.poster,opts:[t.opt,...t.tv?[{service:"apple",type:"buy",link:t.tv}]:[]]}}};O(xe,"properties",{...z.properties,_view:{state:!0},_only:{state:!0},_free:{state:!0},_genre:{state:!0},_q:{state:!0},_movies:{state:!0},_found:{state:!0},_next:{state:!0},_busy:{state:!0},_err:{state:!0},_open:{state:!0},_ways:{state:!0},_run:{state:!0},_keyDraft:{state:!0},_typed:{state:!0}}),O(xe,"styles",[F,G,so]);customElements.get("theater-watch-card")||(customElements.define("theater-watch-card",xe),window.customCards=window.customCards||[],window.customCards.push({type:"theater-watch-card",name:"Theater: Watch",description:"A wall of movies from your services, and the Apple TV remote.",preview:!1}));})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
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
*/
