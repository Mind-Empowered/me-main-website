import{e as h,r as c,a as pn}from"./vendor-react-Bi3fgiA1.js";var rn={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Zt=h.createContext&&h.createContext(rn),gn=["attr","size","title"];function yn(e,t){if(e==null)return{};var n=bn(e,t),r,o;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(o=0;o<s.length;o++)r=s[o],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}function bn(e,t){if(e==null)return{};var n={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;n[r]=e[r]}return n}function $t(){return $t=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$t.apply(this,arguments)}function Qt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function jt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Qt(Object(n),!0).forEach(function(r){wn(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Qt(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function wn(e,t,n){return t=xn(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xn(e){var t=En(e,"string");return typeof t=="symbol"?t:t+""}function En(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function an(e){return e&&e.map((t,n)=>h.createElement(t.tag,jt({key:n},t.attr),an(t.child)))}function Mr(e){return t=>h.createElement(Cn,$t({attr:jt({},e.attr)},t),an(e.child))}function Cn(e){var t=n=>{var{attr:r,size:o,title:s}=e,a=yn(e,gn),l=o||n.size||"1em",u;return n.className&&(u=n.className),e.className&&(u=(u?u+" ":"")+e.className),h.createElement("svg",$t({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,r,a,{className:u,style:jt(jt({color:e.color||n.color},n.style),e.style),height:l,width:l,xmlns:"http://www.w3.org/2000/svg"}),s&&h.createElement("title",null,s),e.children)};return Zt!==void 0?h.createElement(Zt.Consumer,null,n=>t(n)):t(rn)}function M(){return M=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},M.apply(this,arguments)}function Tt(e,t){if(e==null)return{};var n,r,o={},s=Object.keys(e);for(r=0;r<s.length;r++)t.indexOf(n=s[r])>=0||(o[n]=e[n]);return o}function Fe(e){var t=c.useRef({fn:e,curr:void 0}).current;if(t.fn=e,!t.curr){var n=Object.create(null);Object.keys(e).forEach(function(r){n[r]=function(){var o;return(o=t.fn[r]).call.apply(o,[t.fn].concat([].slice.call(arguments)))}}),t.curr=n}return t.curr}function St(e){return c.useReducer(function(t,n){return M({},t,typeof n=="function"?n(t):n)},e)}var on=c.createContext(void 0),be=typeof window<"u"&&"ontouchstart"in window,Lt=function(e,t,n){return Math.max(Math.min(e,n),t)},_t=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=0),Lt(e,1*(1-n),Math.max(6,t)*(1+n))},Vt=typeof window>"u"||/ServerSideRendering/.test(navigator&&navigator.userAgent)?c.useEffect:c.useLayoutEffect;function nt(e,t,n){var r=c.useRef(t);r.current=t,c.useEffect(function(){function o(s){r.current(s)}return e&&window.addEventListener(e,o,n),function(){e&&window.removeEventListener(e,o)}},[e])}var Pn=["container"];function kn(e){var t=e.container,n=t===void 0?document.body:t,r=Tt(e,Pn);return pn.createPortal(h.createElement("div",M({},r)),n)}function On(e){return h.createElement("svg",M({width:"44",height:"44",viewBox:"0 0 768 768"},e),h.createElement("path",{d:"M607.5 205.5l-178.5 178.5 178.5 178.5-45 45-178.5-178.5-178.5 178.5-45-45 178.5-178.5-178.5-178.5 45-45 178.5 178.5 178.5-178.5z"}))}function _n(e){return h.createElement("svg",M({width:"44",height:"44",viewBox:"0 0 768 768"},e),h.createElement("path",{d:"M640.5 352.5v63h-390l178.5 180-45 45-256.5-256.5 256.5-256.5 45 45-178.5 180h390z"}))}function Nn(e){return h.createElement("svg",M({width:"44",height:"44",viewBox:"0 0 768 768"},e),h.createElement("path",{d:"M384 127.5l256.5 256.5-256.5 256.5-45-45 178.5-180h-390v-63h390l-178.5-180z"}))}function Mn(){return c.useEffect(function(){var e=document.body.style,t=e.overflow;return e.overflow="hidden",function(){e.overflow=t}},[]),null}function Jt(e){var t=e.touches[0],n=t.clientX,r=t.clientY;if(e.touches.length>=2){var o=e.touches[1],s=o.clientX,a=o.clientY;return[(n+s)/2,(r+a)/2,Math.sqrt(Math.pow(s-n,2)+Math.pow(a-r,2))]}return[n,r,0]}var je=function(e,t,n,r){var o,s=n*t,a=(s-r)/2,l=e;return s<=r?(o=1,l=0):e>0&&a-e<=0?(o=2,l=a):e<0&&a+e<=0&&(o=3,l=-a),[o,l]};function At(e,t,n,r,o,s,a,l,u,d){a===void 0&&(a=innerWidth/2),l===void 0&&(l=innerHeight/2),u===void 0&&(u=0),d===void 0&&(d=0);var f=je(e,s,n,innerWidth)[0],m=je(t,s,r,innerHeight),g=innerWidth/2,y=innerHeight/2;return{x:a-s/o*(a-(g+e))-g+(r/n>=3&&n*s===innerWidth?0:f?u/2:u),y:l-s/o*(l-(y+t))-y+(m[0]?d/2:d),lastCX:a,lastCY:l}}function Ht(e,t,n){var r=e%180!=0;return r?[n,t,r]:[t,n,r]}function zt(e,t,n){var r=Ht(n,innerWidth,innerHeight),o=r[0],s=r[1],a=0,l=o,u=s,d=e/t*s,f=t/e*o;return e<o&&t<s?(l=e,u=t):e<o&&t>=s?l=d:e>=o&&t<s||e/t>o/s?u=f:t/e>=3&&!r[2]?a=((u=f)-s)/2:l=d,{width:l,height:u,x:0,y:a,pause:!0}}function Nt(e,t){var n=t.leading,r=n!==void 0&&n,o=t.maxWait,s=t.wait,a=s===void 0?o||0:s,l=c.useRef(e);l.current=e;var u=c.useRef(0),d=c.useRef(),f=function(){return d.current&&clearTimeout(d.current)},m=c.useCallback(function(){var g=[].slice.call(arguments),y=Date.now();function $(){u.current=y,f(),l.current.apply(null,g)}var P=u.current,w=y-P;if(P===0&&(r&&$(),u.current=y),o!==void 0){if(w>o)return void $()}else w<a&&(u.current=y);f(),d.current=setTimeout(function(){$(),u.current=0},a)},[a,o,r]);return m.cancel=f,m}var en=function(e,t,n){return He(e,t,n,100,function(r){return r},function(){return He(t,e,n)})},Rn=function(e){return 1-Math.pow(1-e,4)};function He(e,t,n,r,o,s){r===void 0&&(r=400),o===void 0&&(o=Rn);var a=t-e;if(a!==0){var l=Date.now(),u=0,d=function(){var m=Math.min(1,(Date.now()-l)/r);n(e+o(m)*a)&&m<1?f():(cancelAnimationFrame(u),m>=1&&s&&s())};f()}function f(){u=requestAnimationFrame(d)}}var $n={T:0,L:0,W:0,H:0,FIT:void 0},sn=function(){var e=c.useRef(!1);return c.useEffect(function(){return e.current=!0,function(){e.current=!1}},[]),e},jn=["className"];function Sn(e){var t=e.className,n=t===void 0?"":t,r=Tt(e,jn);return h.createElement("div",M({className:"PhotoView__Spinner "+n},r),h.createElement("svg",{viewBox:"0 0 32 32",width:"36",height:"36",fill:"white"},h.createElement("path",{opacity:".25",d:"M16 0 A16 16 0 0 0 16 32 A16 16 0 0 0 16 0 M16 4 A12 12 0 0 1 16 28 A12 12 0 0 1 16 4"}),h.createElement("path",{d:"M16 0 A16 16 0 0 1 32 16 L28 16 A12 12 0 0 0 16 4z"})))}var In=["src","loaded","broken","className","onPhotoLoad","loadingElement","brokenElement"];function Tn(e){var t=e.src,n=e.loaded,r=e.broken,o=e.className,s=e.onPhotoLoad,a=e.loadingElement,l=e.brokenElement,u=Tt(e,In),d=sn();return t&&!r?h.createElement(h.Fragment,null,h.createElement("img",M({className:"PhotoView__Photo"+(o?" "+o:""),src:t,onLoad:function(f){var m=f.target;d.current&&s({loaded:!0,naturalWidth:m.naturalWidth,naturalHeight:m.naturalHeight})},onError:function(){d.current&&s({broken:!0})},alt:""},u)),!n&&(h.createElement("span",{className:"PhotoView__icon"},a)||h.createElement(Sn,{className:"PhotoView__icon"}))):l?h.createElement("span",{className:"PhotoView__icon"},typeof l=="function"?l({src:t}):l):null}var Yn={naturalWidth:void 0,naturalHeight:void 0,width:void 0,height:void 0,loaded:void 0,broken:!1,x:0,y:0,touched:!1,maskTouched:!1,rotate:0,scale:1,CX:0,CY:0,lastX:0,lastY:0,lastCX:0,lastCY:0,lastScale:1,touchTime:0,touchLength:0,pause:!0,stopRaf:!0,reach:void 0};function Dn(e){var t=e.item,n=t.src,r=t.render,o=t.width,s=o===void 0?0:o,a=t.height,l=a===void 0?0:a,u=t.originRef,d=e.visible,f=e.speed,m=e.easing,g=e.wrapClassName,y=e.className,$=e.style,P=e.loadingElement,w=e.brokenElement,_=e.onPhotoTap,X=e.onMaskTap,I=e.onReachMove,ee=e.onReachUp,Wt=e.onPhotoResize,L=e.isActive,xe=e.expose,vt=St(Yn),x=vt[0],k=vt[1],Be=c.useRef(0),qe=sn(),ht=x.naturalWidth,le=ht===void 0?s:ht,T=x.naturalHeight,Y=T===void 0?l:T,rt=x.width,q=rt===void 0?s:rt,pt=x.height,Ee=pt===void 0?l:pt,at=x.loaded,it=at===void 0?!n:at,Te=x.broken,V=x.x,ce=x.y,U=x.touched,Xt=x.stopRaf,Ce=x.maskTouched,K=x.rotate,j=x.scale,gt=x.CX,Ue=x.CY,Ye=x.lastX,ot=x.lastY,C=x.lastCX,yt=x.lastCY,te=x.lastScale,De=x.touchTime,bt=x.touchLength,G=x.pause,We=x.reach,st=Fe({onScale:function(i){return ue(_t(i))},onRotate:function(i){K!==i&&(xe({rotate:i}),k(M({rotate:i},zt(le,Y,i))))}});function ue(i,v,b){j!==i&&(xe({scale:i}),k(M({scale:i},At(V,ce,q,Ee,j,i,v,b),i<=1&&{x:0,y:0})))}var wt=Nt(function(i,v,b){if(b===void 0&&(b=0),(U||Ce)&&L){var Xe=Ht(K,q,Ee),de=Xe[0],Z=Xe[1];if(b===0&&Be.current===0){var S=Math.abs(i-gt)<=20,z=Math.abs(v-Ue)<=20;if(S&&z)return void k({lastCX:i,lastCY:v});Be.current=S?v>Ue?3:2:1}var ae,Ae=i-C,Oe=v-yt;if(b===0){var ze=je(Ae+Ye,j,de,innerWidth)[0],Ze=je(Oe+ot,j,Z,innerHeight);ae=function(_e,me,ve,ie){return me&&_e===1||ie==="x"?"x":ve&&_e>1||ie==="y"?"y":void 0}(Be.current,ze,Ze[0],We),ae!==void 0&&I(ae,i,v,j)}if(ae==="x"||Ce)return void k({reach:"x"});var fe=_t(j+(b-bt)/100/2*j,le/q,.2);xe({scale:fe}),k(M({touchLength:b,reach:ae,scale:fe},At(V,ce,q,Ee,j,fe,i,v,Ae,Oe)))}},{maxWait:8});function lt(i){return!Xt&&!U&&(qe.current&&k(M({},i,{pause:d})),qe.current)}var Pe,ne,ke,ct,xt,Et,Ct,A,Pt=(xt=function(i){return lt({x:i})},Et=function(i){return lt({y:i})},Ct=function(i){return qe.current&&(xe({scale:i}),k({scale:i})),!U&&qe.current},A=Fe({X:function(i){return xt(i)},Y:function(i){return Et(i)},S:function(i){return Ct(i)}}),function(i,v,b,Xe,de,Z,S,z,ae,Ae,Oe){var ze=Ht(Ae,de,Z),Ze=ze[0],fe=ze[1],_e=je(i,z,Ze,innerWidth),me=_e[0],ve=_e[1],ie=je(v,z,fe,innerHeight),Qe=ie[0],Ot=ie[1],Je=Date.now()-Oe;if(Je>=200||z!==S||Math.abs(ae-S)>1){var Ne=At(i,v,de,Z,S,z),he=Ne.x,Le=Ne.y,H=me?ve:he!==i?he:null,et=Qe?Ot:Le!==v?Le:null;return H!==null&&He(i,H,A.X),et!==null&&He(v,et,A.Y),void(z!==S&&He(S,z,A.S))}var Ve=(i-b)/Je,Me=(v-Xe)/Je,Re=Math.sqrt(Math.pow(Ve,2)+Math.pow(Me,2)),pe=!1,ge=!1;(function(Q,D){var W,J=Q,ye=0,F=0,tt=function(dt){W||(W=dt);var ft=dt-W,Ut=Math.sign(Q),Kt=-.001*Ut,Gt=Math.sign(-J)*Math.pow(J,2)*2e-4,hn=J*ft+(Kt+Gt)*Math.pow(ft,2)/2;ye+=hn,W=dt,Ut*(J+=(Kt+Gt)*ft)<=0?B():D(ye)?oe():B()};function oe(){F=requestAnimationFrame(tt)}function B(){cancelAnimationFrame(F)}oe()})(Re,function(Q){var D=i+Q*(Ve/Re),W=v+Q*(Me/Re),J=je(D,S,Ze,innerWidth),ye=J[0],F=J[1],tt=je(W,S,fe,innerHeight),oe=tt[0],B=tt[1];if(ye&&!pe&&(pe=!0,me?He(D,F,A.X):en(F,D+(D-F),A.X)),oe&&!ge&&(ge=!0,Qe?He(W,B,A.Y):en(B,W+(W-B),A.Y)),pe&&ge)return!1;var dt=pe||A.X(F),ft=ge||A.Y(B);return dt&&ft})}),Ke=(Pe=_,ne=function(i,v){We||ue(j!==1?1:Math.max(2,le/q),i,v)},ke=c.useRef(0),ct=Nt(function(){ke.current=0,Pe.apply(void 0,[].slice.call(arguments))},{wait:300}),function(){var i=[].slice.call(arguments);ke.current+=1,ct.apply(void 0,i),ke.current>=2&&(ct.cancel(),ke.current=0,ne.apply(void 0,i))});function Ge(i,v){if(Be.current=0,(U||Ce)&&L){k({touched:!1,maskTouched:!1,pause:!1,stopRaf:!1,reach:void 0});var b=_t(j,le/q);if(Pt(V,ce,Ye,ot,q,Ee,j,b,te,K,De),ee(i,v),gt===i&&Ue===v){if(U)return void Ke(i,v);Ce&&X(i,v)}}}function ut(i,v,b){b===void 0&&(b=0),k({touched:!0,CX:i,CY:v,lastCX:i,lastCY:v,lastX:V,lastY:ce,lastScale:j,touchLength:b,touchTime:Date.now()})}function kt(i){k({maskTouched:!0,CX:i.clientX,CY:i.clientY,lastX:V,lastY:ce})}nt(be?void 0:"mousemove",function(i){i.preventDefault(),wt(i.clientX,i.clientY)}),nt(be?void 0:"mouseup",function(i){Ge(i.clientX,i.clientY)}),nt(be?"touchmove":void 0,function(i){i.preventDefault();var v=Jt(i);wt.apply(void 0,v)},{passive:!1}),nt(be?"touchend":void 0,function(i){var v=i.changedTouches[0];Ge(v.clientX,v.clientY)},{passive:!1}),nt("resize",Nt(function(){it&&!U&&(k(zt(le,Y,K)),Wt())},{maxWait:8})),Vt(function(){L&&xe(M({scale:j,rotate:K},st))},[L]);var re=function(i,v,b,Xe,de,Z,S,z,ae,Ae){var Oe=function(he,Le,H,et,Ve){var Me=c.useRef(!1),Re=St({lead:!0,scale:H}),pe=Re[0],ge=pe.lead,Q=pe.scale,D=Re[1],W=Nt(function(J){try{return Ve(!0),D({lead:!1,scale:J}),Promise.resolve()}catch(ye){return Promise.reject(ye)}},{wait:et});return Vt(function(){Me.current?(Ve(!1),D({lead:!0}),W(H)):Me.current=!0},[H]),ge?[he*Q,Le*Q,H/Q]:[he*H,Le*H,1]}(Z,S,z,ae,Ae),ze=Oe[0],Ze=Oe[1],fe=Oe[2],_e=function(he,Le,H,et,Ve){var Me=c.useState($n),Re=Me[0],pe=Me[1],ge=c.useState(0),Q=ge[0],D=ge[1],W=c.useRef(),J=Fe({OK:function(){return he&&D(4)}});function ye(F){Ve(!1),D(F)}return c.useEffect(function(){if(W.current||(W.current=Date.now()),H){if(function(F,tt){var oe=F&&F.current;if(oe&&oe.nodeType===1){var B=oe.getBoundingClientRect();tt({T:B.top,L:B.left,W:B.width,H:B.height,FIT:oe.tagName==="IMG"?getComputedStyle(oe).objectFit:void 0})}}(Le,pe),he)return Date.now()-W.current<250?(D(1),requestAnimationFrame(function(){D(2),requestAnimationFrame(function(){return ye(3)})}),void setTimeout(J.OK,et)):void D(4);ye(5)}},[he,H]),[Q,Re]}(i,v,b,ae,Ae),me=_e[0],ve=_e[1],ie=ve.W,Qe=ve.FIT,Ot=innerWidth/2,Je=innerHeight/2,Ne=me<3||me>4;return[Ne?ie?ve.L:Ot:Xe+(Ot-Z*z/2),Ne?ie?ve.T:Je:de+(Je-S*z/2),ze,Ne&&Qe?ze*(ve.H/ie):Ze,me===0?fe:Ne?ie/(Z*z)||.01:fe,Ne?Qe?1:0:1,me,Qe]}(d,u,it,V,ce,q,Ee,j,f,function(i){return k({pause:i})}),p=re[4],E=re[6],N="transform "+f+"ms "+m,O={className:y,onMouseDown:be?void 0:function(i){i.stopPropagation(),i.button===0&&ut(i.clientX,i.clientY,0)},onTouchStart:be?function(i){i.stopPropagation(),ut.apply(void 0,Jt(i))}:void 0,onWheel:function(i){if(!We){var v=_t(j-i.deltaY/100/2,le/q);k({stopRaf:!0}),ue(v,i.clientX,i.clientY)}},style:{width:re[2]+"px",height:re[3]+"px",opacity:re[5],objectFit:E===4?void 0:re[7],transform:K?"rotate("+K+"deg)":void 0,transition:E>2?N+", opacity "+f+"ms ease, height "+(E<4?f/2:E>4?f:0)+"ms "+m:void 0}};return h.createElement("div",{className:"PhotoView__PhotoWrap"+(g?" "+g:""),style:$,onMouseDown:!be&&L?kt:void 0,onTouchStart:be&&L?function(i){return kt(i.touches[0])}:void 0},h.createElement("div",{className:"PhotoView__PhotoBox",style:{transform:"matrix("+p+", 0, 0, "+p+", "+re[0]+", "+re[1]+")",transition:U||G?void 0:N,willChange:L?"transform":void 0}},n?h.createElement(Tn,M({src:n,loaded:it,broken:Te},O,{onPhotoLoad:function(i){k(M({},i,i.loaded&&zt(i.naturalWidth||0,i.naturalHeight||0,K)))},loadingElement:P,brokenElement:w})):r&&r({attrs:O,scale:p,rotate:K})))}var tn={x:0,touched:!1,pause:!1,lastCX:void 0,lastCY:void 0,bg:void 0,lastBg:void 0,overlay:!0,minimal:!0,scale:1,rotate:0};function Wn(e){var t=e.loop,n=t===void 0?3:t,r=e.speed,o=e.easing,s=e.photoClosable,a=e.maskClosable,l=a===void 0||a,u=e.maskOpacity,d=u===void 0?1:u,f=e.pullClosable,m=f===void 0||f,g=e.bannerVisible,y=g===void 0||g,$=e.overlayRender,P=e.toolbarRender,w=e.className,_=e.maskClassName,X=e.photoClassName,I=e.photoWrapClassName,ee=e.loadingElement,Wt=e.brokenElement,L=e.images,xe=e.index,vt=xe===void 0?0:xe,x=e.onIndexChange,k=e.visible,Be=e.onClose,qe=e.afterClose,ht=e.portalContainer,le=St(tn),T=le[0],Y=le[1],rt=c.useState(0),q=rt[0],pt=rt[1],Ee=T.x,at=T.touched,it=T.pause,Te=T.lastCX,V=T.lastCY,ce=T.bg,U=ce===void 0?d:ce,Xt=T.lastBg,Ce=T.overlay,K=T.minimal,j=T.scale,gt=T.rotate,Ue=T.onScale,Ye=T.onRotate,ot=e.hasOwnProperty("index"),C=ot?vt:q,yt=ot?x:pt,te=c.useRef(C),De=L.length,bt=L[C],G=typeof n=="boolean"?n:De>n,We=function(p,E){var N=c.useReducer(function(b){return!b},!1)[1],O=c.useRef(0),i=function(b,Xe){var de=c.useRef(b);function Z(S){de.current=S}return c.useMemo(function(){(function(S){p?(S(p),O.current=1):O.current=2})(Z)},[b]),[de.current,Z]}(p),v=i[1];return[i[0],O.current,function(){N(),O.current===2&&(v(!1),E&&E()),O.current=0}]}(k,qe),st=We[0],ue=We[1],wt=We[2];Vt(function(){if(st)return Y({pause:!0,x:C*-(innerWidth+20)}),void(te.current=C);Y(tn)},[st]);var lt=Fe({close:function(p){Ye&&Ye(0),Y({overlay:!0,lastBg:U}),Be(p)},changeIndex:function(p,E){E===void 0&&(E=!1);var N=G?te.current+(p-C):p,O=De-1,i=Lt(N,0,O),v=G?N:i,b=innerWidth+20;Y({touched:!1,lastCX:void 0,lastCY:void 0,x:-b*v,pause:E}),te.current=v,yt&&yt(G?p<0?O:p>O?0:p:i)}}),Pe=lt.close,ne=lt.changeIndex;function ke(p){return p?Pe():Y({overlay:!Ce})}function ct(){Y({x:-(innerWidth+20)*C,lastCX:void 0,lastCY:void 0,pause:!0}),te.current=C}function xt(p,E,N,O){p==="x"?function(i){if(Te!==void 0){var v=i-Te,b=v;!G&&(C===0&&v>0||C===De-1&&v<0)&&(b=v/2),Y({touched:!0,lastCX:Te,x:-(innerWidth+20)*te.current+b,pause:!1})}else Y({touched:!0,lastCX:i,x:Ee,pause:!1})}(E):p==="y"&&function(i,v){if(V!==void 0){var b=d===null?null:Lt(d,.01,d-Math.abs(i-V)/100/4);Y({touched:!0,lastCY:V,bg:v===1?b:d,minimal:v===1})}else Y({touched:!0,lastCY:i,bg:U,minimal:!0})}(N,O)}function Et(p,E){var N=p-(Te??p),O=E-(V??E),i=!1;if(N<-40)ne(C+1);else if(N>40)ne(C-1);else{var v=-(innerWidth+20)*te.current;Math.abs(O)>100&&K&&m&&(i=!0,Pe()),Y({touched:!1,x:v,lastCX:void 0,lastCY:void 0,bg:d,overlay:!!i||Ce})}}nt("keydown",function(p){if(k)switch(p.key){case"ArrowLeft":ne(C-1,!0);break;case"ArrowRight":ne(C+1,!0);break;case"Escape":Pe()}});var Ct=function(p,E,N){return c.useMemo(function(){var O=p.length;return N?p.concat(p).concat(p).slice(O+E-1,O+E+2):p.slice(Math.max(E-1,0),Math.min(E+2,O+1))},[p,E,N])}(L,C,G);if(!st)return null;var A=Ce&&!ue,Pt=k?U:Xt,Ke=Ue&&Ye&&{images:L,index:C,visible:k,onClose:Pe,onIndexChange:ne,overlayVisible:A,overlay:bt&&bt.overlay,scale:j,rotate:gt,onScale:Ue,onRotate:Ye},Ge=r?r(ue):400,ut=o?o(ue):"cubic-bezier(0.25, 0.8, 0.25, 1)",kt=r?r(3):600,re=o?o(3):"cubic-bezier(0.25, 0.8, 0.25, 1)";return h.createElement(kn,{className:"PhotoView-Portal"+(A?"":" PhotoView-Slider__clean")+(k?"":" PhotoView-Slider__willClose")+(w?" "+w:""),role:"dialog",onClick:function(p){return p.stopPropagation()},container:ht},k&&h.createElement(Mn,null),h.createElement("div",{className:"PhotoView-Slider__Backdrop"+(_?" "+_:"")+(ue===1?" PhotoView-Slider__fadeIn":ue===2?" PhotoView-Slider__fadeOut":""),style:{background:Pt?"rgba(0, 0, 0, "+Pt+")":void 0,transitionTimingFunction:ut,transitionDuration:(at?0:Ge)+"ms",animationDuration:Ge+"ms"},onAnimationEnd:wt}),y&&h.createElement("div",{className:"PhotoView-Slider__BannerWrap"},h.createElement("div",{className:"PhotoView-Slider__Counter"},C+1," / ",De),h.createElement("div",{className:"PhotoView-Slider__BannerRight"},P&&Ke&&P(Ke),h.createElement(On,{className:"PhotoView-Slider__toolbarIcon",onClick:Pe}))),Ct.map(function(p,E){var N=G||C!==0?te.current-1+E:C+E;return h.createElement(Dn,{key:G?p.key+"/"+p.src+"/"+N:p.key,item:p,speed:Ge,easing:ut,visible:k,onReachMove:xt,onReachUp:Et,onPhotoTap:function(){return ke(s)},onMaskTap:function(){return ke(l)},wrapClassName:I,className:X,style:{left:(innerWidth+20)*N+"px",transform:"translate3d("+Ee+"px, 0px, 0)",transition:at||it?void 0:"transform "+kt+"ms "+re},loadingElement:ee,brokenElement:Wt,onPhotoResize:ct,isActive:te.current===N,expose:Y})}),!be&&y&&h.createElement(h.Fragment,null,(G||C!==0)&&h.createElement("div",{className:"PhotoView-Slider__ArrowLeft",onClick:function(){return ne(C-1,!0)}},h.createElement(_n,null)),(G||C+1<De)&&h.createElement("div",{className:"PhotoView-Slider__ArrowRight",onClick:function(){return ne(C+1,!0)}},h.createElement(Nn,null))),$&&Ke&&h.createElement("div",{className:"PhotoView-Slider__Overlay"},$(Ke)))}var Xn=["children","onIndexChange","onVisibleChange"],An={images:[],visible:!1,index:0};function Rr(e){var t=e.children,n=e.onIndexChange,r=e.onVisibleChange,o=Tt(e,Xn),s=St(An),a=s[0],l=s[1],u=c.useRef(0),d=a.images,f=a.visible,m=a.index,g=Fe({nextId:function(){return u.current+=1},update:function(P){var w=d.findIndex(function(X){return X.key===P.key});if(w>-1){var _=d.slice();return _.splice(w,1,P),void l({images:_})}l(function(X){return{images:X.images.concat(P)}})},remove:function(P){l(function(w){var _=w.images.filter(function(X){return X.key!==P});return{images:_,index:Math.min(_.length-1,m)}})},show:function(P){var w=d.findIndex(function(_){return _.key===P});l({visible:!0,index:w}),r&&r(!0,w,a)}}),y=Fe({close:function(){l({visible:!1}),r&&r(!1,m,a)},changeIndex:function(P){l({index:P}),n&&n(P,a)}}),$=c.useMemo(function(){return M({},a,g)},[a,g]);return h.createElement(on.Provider,{value:$},t,h.createElement(Wn,M({images:d,visible:f,index:m,onIndexChange:y.changeIndex,onClose:y.close},o)))}var $r=function(e){var t,n,r=e.src,o=e.render,s=e.overlay,a=e.width,l=e.height,u=e.triggers,d=u===void 0?["onClick"]:u,f=e.children,m=c.useContext(on),g=(t=function(){return m.nextId()},(n=c.useRef({sign:!1,fn:void 0}).current).sign||(n.sign=!0,n.fn=t()),n.fn),y=c.useRef(null);c.useImperativeHandle(f==null?void 0:f.ref,function(){return y.current}),c.useEffect(function(){return function(){m.remove(g)}},[]);var $=Fe({render:function(w){return o&&o(w)},show:function(w,_){m.show(g),function(X,I){if(f){var ee=f.props[X];ee&&ee(I)}}(w,_)}}),P=c.useMemo(function(){var w={};return d.forEach(function(_){w[_]=$.show.bind(null,_)}),w},[]);return c.useEffect(function(){m.update({key:g,src:r,originRef:y,render:$.render,overlay:s,width:a,height:l})},[r]),f?c.Children.only(c.cloneElement(f,M({},P,{ref:y}))):null};let zn={data:""},Ln=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||zn},Vn=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,Hn=/\/\*[^]*?\*\/|  +/g,nn=/\n+/g,Se=(e,t)=>{let n="",r="",o="";for(let s in e){let a=e[s];s[0]=="@"?s[1]=="i"?n=s+" "+a+";":r+=s[1]=="f"?Se(a,s):s+"{"+Se(a,s[1]=="k"?"":t)+"}":typeof a=="object"?r+=Se(a,t?t.replace(/([^,])+/g,l=>s.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,u=>/&/.test(u)?u.replace(/&/g,l):l?l+" "+u:u)):s):a!=null&&(s=s[1]=="-"?s:s.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=Se.p?Se.p(s,a):s+":"+a+";")}return n+(t&&o?t+"{"+o+"}":o)+r},$e={},ln=e=>{if(typeof e=="object"){let t="";for(let n in e)t+=n+ln(e[n]);return t}return e},Fn=(e,t,n,r,o)=>{let s=ln(e),a=$e[s]||($e[s]=(u=>{let d=0,f=11;for(;d<u.length;)f=101*f+u.charCodeAt(d++)>>>0;return"go"+f})(s));if(!$e[a]){let u=s!==e?e:(d=>{let f,m,g=[{}];for(;f=Vn.exec(d.replace(Hn,""));)f[4]?g.shift():f[3]?(m=f[3].replace(nn," ").trim(),g.unshift(g[0][m]=g[0][m]||{})):g[0][f[1]]=f[2].replace(nn," ").trim();return g[0]})(e);$e[a]=Se(o?{["@keyframes "+a]:u}:u,n?"":"."+a)}let l=n&&$e.g;return n&&($e.g=$e[a]),((u,d,f,m)=>{m?d.data=d.data.replace(m,u):d.data.indexOf(u)===-1&&(d.data=f?u+d.data:d.data+u)})($e[a],t,r,l),a},Bn=(e,t,n)=>e.reduce((r,o,s)=>{let a=t[s];if(a&&a.call){let l=a(n),u=l&&l.props&&l.props.className||/^go/.test(l)&&l;a=u?"."+u:l&&typeof l=="object"?l.props?"":Se(l,""):l===!1?"":l}return r+o+(a??"")},"");function Yt(e){let t=this||{},n=e.call?e(t.p):e;return Fn(n.unshift?n.raw?Bn(n,[].slice.call(arguments,1),t.p):n.reduce((r,o)=>Object.assign(r,o&&o.call?o(t.p):o),{}):n,Ln(t.target),t.g,t.o,t.k)}let cn,Ft,Bt;Yt.bind({g:1});let we=Yt.bind({k:1});function qn(e,t,n,r){Se.p=t,cn=e,Ft=n,Bt=r}function Ie(e,t){let n=this||{};return function(){let r=arguments;function o(s,a){let l=Object.assign({},s),u=l.className||o.className;n.p=Object.assign({theme:Ft&&Ft()},l),n.o=/go\d/.test(u),l.className=Yt.apply(n,r)+(u?" "+u:"");let d=e;return e[0]&&(d=l.as||e,delete l.as),Bt&&d[0]&&Bt(l),cn(d,l)}return o}}var Un=e=>typeof e=="function",It=(e,t)=>Un(e)?e(t):e,Kn=(()=>{let e=0;return()=>(++e).toString()})(),un=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),Gn=20,qt="default",dn=(e,t)=>{let{toastLimit:n}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,n)};case 1:return{...e,toasts:e.toasts.map(a=>a.id===t.toast.id?{...a,...t.toast}:a)};case 2:let{toast:r}=t;return dn(e,{type:e.toasts.find(a=>a.id===r.id)?1:0,toast:r});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(a=>a.id===o||o===void 0?{...a,dismissed:!0,visible:!1}:a)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(a=>a.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let s=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(a=>({...a,pauseDuration:a.pauseDuration+s}))}}},Rt=[],fn={toasts:[],pausedAt:void 0,settings:{toastLimit:Gn}},se={},mn=(e,t=qt)=>{se[t]=dn(se[t]||fn,e),Rt.forEach(([n,r])=>{n===t&&r(se[t])})},vn=e=>Object.keys(se).forEach(t=>mn(e,t)),Zn=e=>Object.keys(se).find(t=>se[t].toasts.some(n=>n.id===e)),Dt=(e=qt)=>t=>{mn(t,e)},Qn={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},Jn=(e={},t=qt)=>{let[n,r]=c.useState(se[t]||fn),o=c.useRef(se[t]);c.useEffect(()=>(o.current!==se[t]&&r(se[t]),Rt.push([t,r]),()=>{let a=Rt.findIndex(([l])=>l===t);a>-1&&Rt.splice(a,1)}),[t]);let s=n.toasts.map(a=>{var l,u,d;return{...e,...e[a.type],...a,removeDelay:a.removeDelay||((l=e[a.type])==null?void 0:l.removeDelay)||(e==null?void 0:e.removeDelay),duration:a.duration||((u=e[a.type])==null?void 0:u.duration)||(e==null?void 0:e.duration)||Qn[a.type],style:{...e.style,...(d=e[a.type])==null?void 0:d.style,...a.style}}});return{...n,toasts:s}},er=(e,t="blank",n)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(n==null?void 0:n.id)||Kn()}),mt=e=>(t,n)=>{let r=er(t,e,n);return Dt(r.toasterId||Zn(r.id))({type:2,toast:r}),r.id},R=(e,t)=>mt("blank")(e,t);R.error=mt("error");R.success=mt("success");R.loading=mt("loading");R.custom=mt("custom");R.dismiss=(e,t)=>{let n={type:3,toastId:e};t?Dt(t)(n):vn(n)};R.dismissAll=e=>R.dismiss(void 0,e);R.remove=(e,t)=>{let n={type:4,toastId:e};t?Dt(t)(n):vn(n)};R.removeAll=e=>R.remove(void 0,e);R.promise=(e,t,n)=>{let r=R.loading(t.loading,{...n,...n==null?void 0:n.loading});return typeof e=="function"&&(e=e()),e.then(o=>{let s=t.success?It(t.success,o):void 0;return s?R.success(s,{id:r,...n,...n==null?void 0:n.success}):R.dismiss(r),o}).catch(o=>{let s=t.error?It(t.error,o):void 0;s?R.error(s,{id:r,...n,...n==null?void 0:n.error}):R.dismiss(r)}),e};var tr=1e3,nr=(e,t="default")=>{let{toasts:n,pausedAt:r}=Jn(e,t),o=c.useRef(new Map).current,s=c.useCallback((m,g=tr)=>{if(o.has(m))return;let y=setTimeout(()=>{o.delete(m),a({type:4,toastId:m})},g);o.set(m,y)},[]);c.useEffect(()=>{if(r)return;let m=Date.now(),g=n.map(y=>{if(y.duration===1/0)return;let $=(y.duration||0)+y.pauseDuration-(m-y.createdAt);if($<0){y.visible&&R.dismiss(y.id);return}return setTimeout(()=>R.dismiss(y.id,t),$)});return()=>{g.forEach(y=>y&&clearTimeout(y))}},[n,r,t]);let a=c.useCallback(Dt(t),[t]),l=c.useCallback(()=>{a({type:5,time:Date.now()})},[a]),u=c.useCallback((m,g)=>{a({type:1,toast:{id:m,height:g}})},[a]),d=c.useCallback(()=>{r&&a({type:6,time:Date.now()})},[r,a]),f=c.useCallback((m,g)=>{let{reverseOrder:y=!1,gutter:$=8,defaultPosition:P}=g||{},w=n.filter(I=>(I.position||P)===(m.position||P)&&I.height),_=w.findIndex(I=>I.id===m.id),X=w.filter((I,ee)=>ee<_&&I.visible).length;return w.filter(I=>I.visible).slice(...y?[X+1]:[0,X]).reduce((I,ee)=>I+(ee.height||0)+$,0)},[n]);return c.useEffect(()=>{n.forEach(m=>{if(m.dismissed)s(m.id,m.removeDelay);else{let g=o.get(m.id);g&&(clearTimeout(g),o.delete(m.id))}})},[n,s]),{toasts:n,handlers:{updateHeight:u,startPause:l,endPause:d,calculateOffset:f}}},rr=we`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,ar=we`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,ir=we`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,or=Ie("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${rr} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${ar} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${ir} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,sr=we`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,lr=Ie("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${sr} 1s linear infinite;
`,cr=we`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,ur=we`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,dr=Ie("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${cr} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${ur} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,fr=Ie("div")`
  position: absolute;
`,mr=Ie("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,vr=we`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,hr=Ie("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${vr} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,pr=({toast:e})=>{let{icon:t,type:n,iconTheme:r}=e;return t!==void 0?typeof t=="string"?c.createElement(hr,null,t):t:n==="blank"?null:c.createElement(mr,null,c.createElement(lr,{...r}),n!=="loading"&&c.createElement(fr,null,n==="error"?c.createElement(or,{...r}):c.createElement(dr,{...r})))},gr=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,yr=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,br="0%{opacity:0;} 100%{opacity:1;}",wr="0%{opacity:1;} 100%{opacity:0;}",xr=Ie("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Er=Ie("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Cr=(e,t)=>{let n=e.includes("top")?1:-1,[r,o]=un()?[br,wr]:[gr(n),yr(n)];return{animation:t?`${we(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${we(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Pr=c.memo(({toast:e,position:t,style:n,children:r})=>{let o=e.height?Cr(e.position||t||"top-center",e.visible):{opacity:0},s=c.createElement(pr,{toast:e}),a=c.createElement(Er,{...e.ariaProps},It(e.message,e));return c.createElement(xr,{className:e.className,style:{...o,...n,...e.style}},typeof r=="function"?r({icon:s,message:a}):c.createElement(c.Fragment,null,s,a))});qn(c.createElement);var kr=({id:e,className:t,style:n,onHeightUpdate:r,children:o})=>{let s=c.useCallback(a=>{if(a){let l=()=>{let u=a.getBoundingClientRect().height;r(e,u)};l(),new MutationObserver(l).observe(a,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return c.createElement("div",{ref:s,className:t,style:n},o)},Or=(e,t)=>{let n=e.includes("top"),r=n?{top:0}:{bottom:0},o=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:un()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(n?1:-1)}px)`,...r,...o}},_r=Yt`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Mt=16,jr=({reverseOrder:e,position:t="top-center",toastOptions:n,gutter:r,children:o,toasterId:s,containerStyle:a,containerClassName:l})=>{let{toasts:u,handlers:d}=nr(n,s);return c.createElement("div",{"data-rht-toaster":s||"",style:{position:"fixed",zIndex:9999,top:Mt,left:Mt,right:Mt,bottom:Mt,pointerEvents:"none",...a},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},u.map(f=>{let m=f.position||t,g=d.calculateOffset(f,{reverseOrder:e,gutter:r,defaultPosition:t}),y=Or(m,g);return c.createElement(kr,{id:f.id,key:f.id,onHeightUpdate:d.updateHeight,className:f.visible?_r:"",style:y},f.type==="custom"?It(f.message,f):o?o(f):c.createElement(Pr,{toast:f,position:m}))}))},Sr=R;export{jr as F,Mr as G,Rr as Q,$r as Z,R as n,Sr as z};
