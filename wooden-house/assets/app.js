(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){return class extends e{constructor(...e){super(...e),t(this)}}}var t=e(Array,e=>e.fill(0)),n=1e-6;function r(e){function t(t=0,n=0){let r=new e(2);return t!==void 0&&(r[0]=t,n!==void 0&&(r[1]=n)),r}let r=t;function i(t,n,r){let i=r??new e(2);return i[0]=t,i[1]=n,i}function a(t,n){let r=n??new e(2);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r}function o(t,n){let r=n??new e(2);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r}function s(t,n){let r=n??new e(2);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r}function c(t,n=0,r=1,i){let a=i??new e(2);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a}function l(t,n,r){let i=r??new e(2);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i}function u(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a}function d(e,t){let n=e[0],r=e[1],i=t[0],a=t[1],o=Math.sqrt(n*n+r*r)*Math.sqrt(i*i+a*a),s=o&&E(e,t)/o;return Math.acos(s)}function f(t,n,r){let i=r??new e(2);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]}function g(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a}function _(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a}function v(t,n,r){let i=r??new e(2);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i}function y(t,n,r){let i=r??new e(2);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i}function b(t,n,r){let i=r??new e(2);return i[0]=t[0]*n,i[1]=t[1]*n,i}let x=b;function S(t,n,r){let i=r??new e(2);return i[0]=t[0]/n,i[1]=t[1]/n,i}function C(t,n){let r=n??new e(2);return r[0]=1/t[0],r[1]=1/t[1],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[0]*n[1]-t[1]*n[0];return i[0]=0,i[1]=0,i[2]=a,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]}function D(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}let O=D;function k(e){let t=e[0],n=e[1];return t*t+n*n}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1];return Math.sqrt(n*n+r*r)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}let P=N;function F(t,n){let r=n??new e(2),i=t[0],a=t[1],o=i*i+a*a,s=o>0?1/Math.sqrt(o):1;return r[0]=i*s,r[1]=a*s,r}function I(t,n){let r=n??new e(2);return r[0]=-t[0],r[1]=-t[1],r}function L(t,n){let r=n??new e(2);return r[0]=t[0],r[1]=t[1],r}let R=L;function z(t,n,r){let i=r??new e(2);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i}let B=z;function V(t,n,r){let i=r??new e(2);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i}let H=V;function U(t=1,n){let r=n??new e(2),i=Math.random()*2*Math.PI;return r[0]=Math.cos(i)*t,r[1]=Math.sin(i)*t,r}function W(t){let n=t??new e(2);return n[0]=0,n[1]=0,n}function G(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=a*n[0]+o*n[4]+n[12],i[1]=a*n[1]+o*n[5]+n[13],i}function ee(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=n[0]*a+n[4]*o+n[8],i[1]=n[1]*a+n[5]*o+n[9],i}function te(t,n,r,i){let a=i??new e(2),o=t[0]-n[0],s=t[1]-n[1],c=Math.sin(r),l=Math.cos(r);return a[0]=o*l-s*c+n[0],a[1]=o*c+s*l+n[1],a}function K(t,n,r){let i=r??new e(2);return F(t,i),b(i,n,i)}function q(t,n,r){let i=r??new e(2);return D(t)>n?K(t,n,i):L(t,i)}function ne(t,n,r){return g(t,n,.5,r??new e(2))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat3:ee,rotate:te,setLength:K,truncate:q,midpoint:ne}}var i=new Map;function a(e){let t=i.get(e);return t||(t=r(e),i.set(e,t)),t}function o(e){function t(t,n,r){let i=new e(3);return t!==void 0&&(i[0]=t,n!==void 0&&(i[1]=n,r!==void 0&&(i[2]=r))),i}let r=t;function i(t,n,r,i){let a=i??new e(3);return a[0]=t,a[1]=n,a[2]=r,a}function a(t,n){let r=n??new e(3);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r}function o(t,n){let r=n??new e(3);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r}function s(t,n){let r=n??new e(3);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r}function c(t,n=0,r=1,i){let a=i??new e(3);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a}function l(t,n,r){let i=r??new e(3);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i}function u(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a}function d(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt(n*n+r*r+i*i)*Math.sqrt(a*a+o*o+s*s),l=c&&E(e,t)/c;return Math.acos(l)}function f(t,n,r){let i=r??new e(3);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}function g(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a}function _(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a}function v(t,n,r){let i=r??new e(3);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i}function y(t,n,r){let i=r??new e(3);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i}function b(t,n,r){let i=r??new e(3);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i}let x=b;function S(t,n,r){let i=r??new e(3);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i}function C(t,n){let r=n??new e(3);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[2]*n[0]-t[0]*n[2],o=t[0]*n[1]-t[1]*n[0];return i[0]=t[1]*n[2]-t[2]*n[1],i[1]=a,i[2]=o,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function D(e){let t=e[0],n=e[1],r=e[2];return Math.sqrt(t*t+n*n+r*r)}let O=D;function k(e){let t=e[0],n=e[1],r=e[2];return t*t+n*n+r*r}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(n*n+r*r+i*i)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return n*n+r*r+i*i}let P=N;function F(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):1;return r[0]=i*c,r[1]=a*c,r[2]=o*c,r}function I(t,n){let r=n??new e(3);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r}function L(t,n){let r=n??new e(3);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r}let R=L;function z(t,n,r){let i=r??new e(3);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i}let B=z;function V(t,n,r){let i=r??new e(3);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i}let H=V;function U(t=1,n){let r=n??new e(3),i=Math.random()*2*Math.PI,a=Math.random()*2-1,o=Math.sqrt(1-a*a)*t;return r[0]=Math.cos(i)*o,r[1]=Math.sin(i)*o,r[2]=a*t,r}function W(t){let n=t??new e(3);return n[0]=0,n[1]=0,n[2]=0,n}function G(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2],c=n[3]*a+n[7]*o+n[11]*s+n[15]||1;return i[0]=(n[0]*a+n[4]*o+n[8]*s+n[12])/c,i[1]=(n[1]*a+n[5]*o+n[9]*s+n[13])/c,i[2]=(n[2]*a+n[6]*o+n[10]*s+n[14])/c,i}function ee(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function te(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function K(t,n,r){let i=r??new e(3),a=n[0],o=n[1],s=n[2],c=n[3]*2,l=t[0],u=t[1],d=t[2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;return i[0]=l+f*c+(o*m-s*p)*2,i[1]=u+p*c+(s*f-a*m)*2,i[2]=d+m*c+(a*p-o*f)*2,i}function q(t,n){let r=n??new e(3);return r[0]=t[12],r[1]=t[13],r[2]=t[14],r}function ne(t,n,r){let i=r??new e(3),a=n*4;return i[0]=t[a+0],i[1]=t[a+1],i[2]=t[a+2],i}function re(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function ie(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0],s[1]=o[1]*Math.cos(r)-o[2]*Math.sin(r),s[2]=o[1]*Math.sin(r)+o[2]*Math.cos(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function ae(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[2]*Math.sin(r)+o[0]*Math.cos(r),s[1]=o[1],s[2]=o[2]*Math.cos(r)-o[0]*Math.sin(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function oe(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0]*Math.cos(r)-o[1]*Math.sin(r),s[1]=o[0]*Math.sin(r)+o[1]*Math.cos(r),s[2]=o[2],a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function se(t,n,r){let i=r??new e(3);return F(t,i),b(i,n,i)}function ce(t,n,r){let i=r??new e(3);return D(t)>n?se(t,n,i):L(t,i)}function J(t,n,r){return g(t,n,.5,r??new e(3))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat4Upper3x3:ee,transformMat3:te,transformQuat:K,getTranslation:q,getAxis:ne,getScaling:re,rotateX:ie,rotateY:ae,rotateZ:oe,setLength:se,truncate:ce,midpoint:J}}var s=new Map;function c(e){let t=s.get(e);return t||(t=o(e),s.set(e,t)),t}function l(e){let t=a(e),r=c(e);function i(t,n,r,i,a,o,s,c,l){let u=new e(12);return u[3]=0,u[7]=0,u[11]=0,t!==void 0&&(u[0]=t,n!==void 0&&(u[1]=n,r!==void 0&&(u[2]=r,i!==void 0&&(u[4]=i,a!==void 0&&(u[5]=a,o!==void 0&&(u[6]=o,s!==void 0&&(u[8]=s,c!==void 0&&(u[9]=c,l!==void 0&&(u[10]=l))))))))),u}function o(t,n,r,i,a,o,s,c,l,u){let d=u??new e(12);return d[0]=t,d[1]=n,d[2]=r,d[3]=0,d[4]=i,d[5]=a,d[6]=o,d[7]=0,d[8]=s,d[9]=c,d[10]=l,d[11]=0,d}function s(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r}function l(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r}function u(t,n){let r=n??new e(12);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r}function d(t,n,r){let i=r??new e(12);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i}let f=d;function p(t,n,r){let i=r??new e(12);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i}function m(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[8]=t[8],r[9]=t[9],r[10]=t[10],r}let h=m;function g(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n}function _(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]}function v(t){let n=t??new e(12);return n[0]=1,n[1]=0,n[2]=0,n[4]=0,n[5]=1,n[6]=0,n[8]=0,n[9]=0,n[10]=1,n}function y(t,n){let r=n??new e(12);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,r}let i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=i,r[1]=s,r[2]=u,r[4]=a,r[5]=c,r[6]=d,r[8]=o,r[9]=l,r[10]=f,r}function b(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10],p=f*c-l*d,m=-f*s+l*u,h=d*s-c*u,g=1/(i*p+a*m+o*h);return r[0]=p*g,r[1]=(-f*a+o*d)*g,r[2]=(l*a-o*c)*g,r[4]=m*g,r[5]=(f*i-o*u)*g,r[6]=(-l*i+o*s)*g,r[8]=h*g,r[9]=(-d*i+a*u)*g,r[10]=(c*i-a*s)*g,r}function x(e){let t=e[0],n=e[1],r=e[2],i=e[4],a=e[5],o=e[6],s=e[8],c=e[9],l=e[10];return t*(a*l-c*o)-i*(n*l-c*r)+s*(n*o-a*r)}let S=b;function C(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=t[8],f=t[9],p=t[10],m=n[0],h=n[1],g=n[2],_=n[4],v=n[5],y=n[6],b=n[8],x=n[9],S=n[10];return i[0]=a*m+c*h+d*g,i[1]=o*m+l*h+f*g,i[2]=s*m+u*h+p*g,i[4]=a*_+c*v+d*y,i[5]=o*_+l*v+f*y,i[6]=s*_+u*v+p*y,i[8]=a*b+c*x+d*S,i[9]=o*b+l*x+f*S,i[10]=s*b+u*x+p*S,i}let w=C;function T(e,t,n){let r=n??v();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[4]=e[4],r[5]=e[5],r[6]=e[6]),r[8]=t[0],r[9]=t[1],r[10]=1,r}function E(e,n){let r=n??t.create();return r[0]=e[8],r[1]=e[9],r}function D(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i}function O(e,t,n,r){let i=r===e?e:m(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i}function k(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[4],s=e[5];return r[0]=Math.sqrt(i*i+a*a),r[1]=Math.sqrt(o*o+s*s),r}function A(e,t){let n=t??r.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return n[0]=Math.sqrt(i*i+a*a+o*o),n[1]=Math.sqrt(s*s+c*c+l*l),n[2]=Math.sqrt(u*u+d*d+f*f),n}function j(t,n){let r=n??new e(12);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=1,r[6]=0,r[8]=t[0],r[9]=t[1],r[10]=1,r}function M(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=t[0],c=t[1],l=t[2],u=t[4],d=t[5],f=t[6],p=t[8],m=t[9],h=t[10];return t!==i&&(i[0]=s,i[1]=c,i[2]=l,i[4]=u,i[5]=d,i[6]=f),i[8]=s*a+u*o+p,i[9]=c*a+d*o+m,i[10]=l*a+f*o+h,i}function N(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[4]=-a,r[5]=i,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function P(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a+f*c,i[1]=d*o+f*l,i[2]=d*s+f*u,i[4]=d*c-f*a,i[5]=d*l-f*o,i[6]=d*u-f*s,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function F(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=i,r[6]=a,r[8]=0,r[9]=-a,r[10]=i,r}function I(t,n,r){let i=r??new e(12),a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[4]=d*a+f*c,i[5]=d*o+f*l,i[6]=d*s+f*u,i[8]=d*c-f*a,i[9]=d*l-f*o,i[10]=d*u-f*s,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2]),i}function L(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[4]=0,r[5]=1,r[6]=0,r[8]=a,r[9]=0,r[10]=i,r}function R(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a-f*c,i[1]=d*o-f*l,i[2]=d*s-f*u,i[8]=d*c+f*a,i[9]=d*l+f*o,i[10]=d*u+f*s,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6]),i}let z=N,B=P;function V(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function H(t,n,r){let i=r??new e(12),a=n[0],o=n[1];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function U(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=t[2],r}function W(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i}function G(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function ee(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function te(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=t,r}function K(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i}return{add:p,clone:h,copy:m,create:i,determinant:x,equals:_,equalsApproximately:g,fromMat4:s,fromQuat:l,get3DScaling:A,getAxis:D,getScaling:k,getTranslation:E,identity:v,inverse:b,invert:S,mul:w,mulScalar:f,multiply:C,multiplyScalar:d,negate:u,rotate:P,rotateX:I,rotateY:R,rotateZ:B,rotation:N,rotationX:F,rotationY:L,rotationZ:z,scale:H,scale3D:W,scaling:V,scaling3D:U,set:o,setAxis:O,setTranslation:T,translate:M,translation:j,transpose:y,uniformScale:ee,uniformScale3D:K,uniformScaling:G,uniformScaling3D:te}}var u=new Map;function d(e){let t=u.get(e);return t||(t=l(e),u.set(e,t)),t}function f(e){let t=c(e);function r(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=new e(16);return t!==void 0&&(_[0]=t,n!==void 0&&(_[1]=n,r!==void 0&&(_[2]=r,i!==void 0&&(_[3]=i,a!==void 0&&(_[4]=a,o!==void 0&&(_[5]=o,s!==void 0&&(_[6]=s,c!==void 0&&(_[7]=c,l!==void 0&&(_[8]=l,u!==void 0&&(_[9]=u,d!==void 0&&(_[10]=d,f!==void 0&&(_[11]=f,p!==void 0&&(_[12]=p,m!==void 0&&(_[13]=m,h!==void 0&&(_[14]=h,g!==void 0&&(_[15]=g)))))))))))))))),_}function i(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_){let v=_??new e(16);return v[0]=t,v[1]=n,v[2]=r,v[3]=i,v[4]=a,v[5]=o,v[6]=s,v[7]=c,v[8]=l,v[9]=u,v[10]=d,v[11]=f,v[12]=p,v[13]=m,v[14]=h,v[15]=g,v}function a(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function o(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function s(t,n){let r=n??new e(16);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[7]=-t[7],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r[11]=-t[11],r[12]=-t[12],r[13]=-t[13],r[14]=-t[14],r[15]=-t[15],r}function l(t,n,r){let i=r??new e(16);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[7]=t[7]+n[7],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i[11]=t[11]+n[11],i[12]=t[12]+n[12],i[13]=t[13]+n[13],i[14]=t[14]+n[14],i[15]=t[15]+n[15],i}function u(t,n,r){let i=r??new e(16);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[7]=t[7]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i[11]=t[11]*n,i[12]=t[12]*n,i[13]=t[13]*n,i[14]=t[14]*n,i[15]=t[15]*n,i}let d=u;function f(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=t[7],r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=t[11],r[12]=t[12],r[13]=t[13],r[14]=t[14],r[15]=t[15],r}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[7]-t[7])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n&&Math.abs(e[11]-t[11])<n&&Math.abs(e[12]-t[12])<n&&Math.abs(e[13]-t[13])<n&&Math.abs(e[14]-t[14])<n&&Math.abs(e[15]-t[15])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[7]===t[7]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]&&e[11]===t[11]&&e[12]===t[12]&&e[13]===t[13]&&e[14]===t[14]&&e[15]===t[15]}function g(t){let n=t??new e(16);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function _(t,n){let r=n??new e(16);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,r}let i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15];return r[0]=i,r[1]=c,r[2]=f,r[3]=g,r[4]=a,r[5]=l,r[6]=p,r[7]=_,r[8]=o,r[9]=u,r[10]=m,r[11]=v,r[12]=s,r[13]=d,r[14]=h,r[15]=y,r}function v(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15],b=m*y,x=v*h,S=u*y,C=v*d,w=u*h,T=m*d,E=o*y,D=v*s,O=o*h,k=m*s,A=o*d,j=u*s,M=f*_,N=g*p,P=c*_,F=g*l,I=c*p,L=f*l,R=i*_,z=g*a,B=i*p,V=f*a,H=i*l,U=c*a,W=b*l+C*p+w*_-(x*l+S*p+T*_),G=x*a+E*p+k*_-(b*a+D*p+O*_),ee=S*a+D*l+A*_-(C*a+E*l+j*_),te=T*a+O*l+j*p-(w*a+k*l+A*p),K=1/(i*W+c*G+f*ee+g*te);return r[0]=K*W,r[1]=K*G,r[2]=K*ee,r[3]=K*te,r[4]=K*(x*c+S*f+T*g-(b*c+C*f+w*g)),r[5]=K*(b*i+D*f+O*g-(x*i+E*f+k*g)),r[6]=K*(C*i+E*c+j*g-(S*i+D*c+A*g)),r[7]=K*(w*i+k*c+A*f-(T*i+O*c+j*f)),r[8]=K*(M*d+F*h+I*y-(N*d+P*h+L*y)),r[9]=K*(N*s+R*h+V*y-(M*s+z*h+B*y)),r[10]=K*(P*s+z*d+H*y-(F*s+R*d+U*y)),r[11]=K*(L*s+B*d+U*h-(I*s+V*d+H*h)),r[12]=K*(P*m+L*v+N*u-(I*v+M*u+F*m)),r[13]=K*(B*v+M*o+z*m-(R*m+V*v+N*o)),r[14]=K*(R*u+U*v+F*o-(H*v+P*o+z*u)),r[15]=K*(H*m+I*o+V*u-(B*u+U*m+L*o)),r}function y(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=d*g,v=h*f,y=s*g,b=h*c,x=s*f,S=d*c,C=r*g,w=h*i,T=r*f,E=d*i,D=r*c,O=s*i,k=_*o+b*u+x*m-(v*o+y*u+S*m),A=v*n+C*u+E*m-(_*n+w*u+T*m),j=y*n+w*o+D*m-(b*n+C*o+O*m),M=S*n+T*o+O*u-(x*n+E*o+D*u);return t*k+a*A+l*j+p*M}let b=v;function x(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=t[9],h=t[10],g=t[11],_=t[12],v=t[13],y=t[14],b=t[15],x=n[0],S=n[1],C=n[2],w=n[3],T=n[4],E=n[5],D=n[6],O=n[7],k=n[8],A=n[9],j=n[10],M=n[11],N=n[12],P=n[13],F=n[14],I=n[15];return i[0]=a*x+l*S+p*C+_*w,i[1]=o*x+u*S+m*C+v*w,i[2]=s*x+d*S+h*C+y*w,i[3]=c*x+f*S+g*C+b*w,i[4]=a*T+l*E+p*D+_*O,i[5]=o*T+u*E+m*D+v*O,i[6]=s*T+d*E+h*D+y*O,i[7]=c*T+f*E+g*D+b*O,i[8]=a*k+l*A+p*j+_*M,i[9]=o*k+u*A+m*j+v*M,i[10]=s*k+d*A+h*j+y*M,i[11]=c*k+f*A+g*j+b*M,i[12]=a*N+l*P+p*F+_*I,i[13]=o*N+u*P+m*F+v*I,i[14]=s*N+d*P+h*F+y*I,i[15]=c*N+f*P+g*F+b*I,i}let S=x;function C(e,t,n){let r=n??g();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=e[3],r[4]=e[4],r[5]=e[5],r[6]=e[6],r[7]=e[7],r[8]=e[8],r[9]=e[9],r[10]=e[10],r[11]=e[11]),r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function w(e,n){let r=n??t.create();return r[0]=e[12],r[1]=e[13],r[2]=e[14],r}function T(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i[2]=e[a+2],i}function E(e,t,n,r){let i=r===e?r:f(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i[a+2]=t[2],i}function D(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function O(t,n,r,i,a){let o=a??new e(16),s=Math.tan(Math.PI*.5-.5*t);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,Number.isFinite(i)){let e=1/(r-i);o[10]=i*e,o[14]=i*r*e}else o[10]=-1,o[14]=-r;return o}function k(t,n,r,i=1/0,a){let o=a??new e(16),s=1/Math.tan(t*.5);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,i===1/0)o[10]=0,o[14]=r;else{let e=1/(i-r);o[10]=r*e,o[14]=i*r*e}return o}function A(t,n,r,i,a,o,s){let c=s??new e(16);return c[0]=2/(n-t),c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2/(i-r),c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[10]=1/(a-o),c[11]=0,c[12]=(n+t)/(t-n),c[13]=(i+r)/(r-i),c[14]=a/(a-o),c[15]=1,c}function j(t,n,r,i,a,o,s){let c=s??new e(16),l=n-t,u=i-r,d=a-o;return c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[10]=o/d,c[11]=-1,c[12]=0,c[13]=0,c[14]=a*o/d,c[15]=0,c}function M(t,n,r,i,a,o=1/0,s){let c=s??new e(16),l=n-t,u=i-r;if(c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,o===1/0)c[10]=0,c[14]=a;else{let e=1/(o-a);c[10]=a*e,c[14]=o*a*e}return c}let N=t.create(),P=t.create(),F=t.create();function I(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(r,n,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function L(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function R(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=P[0],o[2]=F[0],o[3]=0,o[4]=N[1],o[5]=P[1],o[6]=F[1],o[7]=0,o[8]=N[2],o[9]=P[2],o[10]=F[2],o[11]=0,o[12]=-(N[0]*n[0]+N[1]*n[1]+N[2]*n[2]),o[13]=-(P[0]*n[0]+P[1]*n[1]+P[2]*n[2]),o[14]=-(F[0]*n[0]+F[1]*n[1]+F[2]*n[2]),o[15]=1,o}function z(t,n){let r=n??new e(16);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function B(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2],c=t[0],l=t[1],u=t[2],d=t[3],f=t[4],p=t[5],m=t[6],h=t[7],g=t[8],_=t[9],v=t[10],y=t[11],b=t[12],x=t[13],S=t[14],C=t[15];return t!==i&&(i[0]=c,i[1]=l,i[2]=u,i[3]=d,i[4]=f,i[5]=p,i[6]=m,i[7]=h,i[8]=g,i[9]=_,i[10]=v,i[11]=y),i[12]=c*a+f*o+g*s+b,i[13]=l*a+p*o+_*s+x,i[14]=u*a+m*o+v*s+S,i[15]=d*a+h*o+y*s+C,i}function V(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=i,r[6]=a,r[7]=0,r[8]=0,r[9]=-a,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function H(t,n,r){let i=r??new e(16),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[4]=p*a+m*l,i[5]=p*o+m*u,i[6]=p*s+m*d,i[7]=p*c+m*f,i[8]=p*l-m*a,i[9]=p*u-m*o,i[10]=p*d-m*s,i[11]=p*f-m*c,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function U(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=a,r[9]=0,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function W(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a-m*l,i[1]=p*o-m*u,i[2]=p*s-m*d,i[3]=p*c-m*f,i[8]=p*l+m*a,i[9]=p*u+m*o,i[10]=p*d+m*s,i[11]=p*f+m*c,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function G(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[3]=0,r[4]=-a,r[5]=i,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ee(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a+m*l,i[1]=p*o+m*u,i[2]=p*s+m*d,i[3]=p*c+m*f,i[4]=p*l-m*a,i[5]=p*u-m*o,i[6]=p*d-m*s,i[7]=p*f-m*c,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function te(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=a*a,u=o*o,d=s*s,f=Math.cos(n),p=Math.sin(n),m=1-f;return i[0]=l+(1-l)*f,i[1]=a*o*m+s*p,i[2]=a*s*m-o*p,i[3]=0,i[4]=a*o*m-s*p,i[5]=u+(1-u)*f,i[6]=o*s*m+a*p,i[7]=0,i[8]=a*s*m+o*p,i[9]=o*s*m-a*p,i[10]=d+(1-d)*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}let K=te;function q(t,n,r,i){let a=i??new e(16),o=n[0],s=n[1],c=n[2],l=Math.sqrt(o*o+s*s+c*c);o/=l,s/=l,c/=l;let u=o*o,d=s*s,f=c*c,p=Math.cos(r),m=Math.sin(r),h=1-p,g=u+(1-u)*p,_=o*s*h+c*m,v=o*c*h-s*m,y=o*s*h-c*m,b=d+(1-d)*p,x=s*c*h+o*m,S=o*c*h+s*m,C=s*c*h-o*m,w=f+(1-f)*p,T=t[0],E=t[1],D=t[2],O=t[3],k=t[4],A=t[5],j=t[6],M=t[7],N=t[8],P=t[9],F=t[10],I=t[11];return a[0]=g*T+_*k+v*N,a[1]=g*E+_*A+v*P,a[2]=g*D+_*j+v*F,a[3]=g*O+_*M+v*I,a[4]=y*T+b*k+x*N,a[5]=y*E+b*A+x*P,a[6]=y*D+b*j+x*F,a[7]=y*O+b*M+x*I,a[8]=S*T+C*k+w*N,a[9]=S*E+C*A+w*P,a[10]=S*D+C*j+w*F,a[11]=S*O+C*M+w*I,t!==a&&(a[12]=t[12],a[13]=t[13],a[14]=t[14],a[15]=t[15]),a}let ne=q;function re(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t[1],r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t[2],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ie(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[3]=a*t[3],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[7]=o*t[7],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i[11]=s*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function ae(t,n){let r=n??new e(16);return r[0]=t,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function oe(t,n,r){let i=r??new e(16);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=n*t[3],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[7]=n*t[7],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i[11]=n*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}return{add:l,aim:I,axisRotate:q,axisRotation:te,cameraAim:L,clone:p,copy:f,create:r,determinant:y,equals:h,equalsApproximately:m,fromMat3:a,fromQuat:o,frustum:j,frustumReverseZ:M,getAxis:T,getScaling:D,getTranslation:w,identity:g,inverse:v,invert:b,lookAt:R,mul:S,mulScalar:d,multiply:x,multiplyScalar:u,negate:s,ortho:A,perspective:O,perspectiveReverseZ:k,rotate:ne,rotateX:H,rotateY:W,rotateZ:ee,rotation:K,rotationX:V,rotationY:U,rotationZ:G,scale:ie,scaling:re,set:i,setAxis:E,setTranslation:C,translate:B,translation:z,transpose:_,uniformScale:oe,uniformScaling:ae}}var p=new Map;function m(e){let t=p.get(e);return t||(t=f(e),p.set(e,t)),t}function h(e){let t=c(e);function r(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let i=r;function a(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function o(t,n,r){let i=r??new e(4),a=n*.5,o=Math.sin(a);return i[0]=o*t[0],i[1]=o*t[1],i[2]=o*t[2],i[3]=Math.cos(a),i}function s(e,r){let i=r??t.create(3),a=Math.acos(e[3])*2,o=Math.sin(a*.5);return o>n?(i[0]=e[0]/o,i[1]=e[1]/o,i[2]=e[2]/o):(i[0]=1,i[1]=0,i[2]=0),{angle:a,axis:i}}function l(e,t){let n=O(e,t);return Math.acos(2*n*n-1)}function u(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3],l=n[0],u=n[1],d=n[2],f=n[3];return i[0]=a*f+c*l+o*d-s*u,i[1]=o*f+c*u+s*l-a*d,i[2]=s*f+c*d+a*u-o*l,i[3]=c*f-a*l-o*u-s*d,i}let d=u;function f(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+l*u,i[1]=s*d+c*u,i[2]=c*d-s*u,i[3]=l*d-o*u,i}function p(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d-c*u,i[1]=s*d+l*u,i[2]=c*d+o*u,i[3]=l*d-s*u,i}function m(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+s*u,i[1]=s*d-o*u,i[2]=c*d+l*u,i[3]=l*d-c*u,i}function h(t,r,i,a){let o=a??new e(4),s=t[0],c=t[1],l=t[2],u=t[3],d=r[0],f=r[1],p=r[2],m=r[3],h=s*d+c*f+l*p+u*m;h<0&&(h=-h,d=-d,f=-f,p=-p,m=-m);let g,_;if(1-h>n){let e=Math.acos(h),t=Math.sin(e);g=Math.sin((1-i)*e)/t,_=Math.sin(i*e)/t}else g=1-i,_=i;return o[0]=g*s+_*d,o[1]=g*c+_*f,o[2]=g*l+_*p,o[3]=g*u+_*m,o}function g(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c?1/c:0;return r[0]=-i*l,r[1]=-a*l,r[2]=-o*l,r[3]=s*l,r}function _(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=t[3],r}function v(t,n){let r=n??new e(4),i=t[0]+t[5]+t[10];if(i>0){let e=Math.sqrt(i+1);r[3]=.5*e;let n=.5/e;r[0]=(t[6]-t[9])*n,r[1]=(t[8]-t[2])*n,r[2]=(t[1]-t[4])*n}else{let e=0;t[5]>t[0]&&(e=1),t[10]>t[e*4+e]&&(e=2);let n=(e+1)%3,i=(e+2)%3,a=Math.sqrt(t[e*4+e]-t[n*4+n]-t[i*4+i]+1);r[e]=.5*a;let o=.5/a;r[3]=(t[n*4+i]-t[i*4+n])*o,r[n]=(t[n*4+e]+t[e*4+n])*o,r[i]=(t[i*4+e]+t[e*4+i])*o}return r}function y(t,n,r,i,a){let o=a??new e(4),s=t*.5,c=n*.5,l=r*.5,u=Math.sin(s),d=Math.cos(s),f=Math.sin(c),p=Math.cos(c),m=Math.sin(l),h=Math.cos(l);switch(i){case`xyz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`xzy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h+u*f*m;break;case`yxz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;case`yzx`:o[0]=u*p*h+d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h-u*f*m;break;case`zxy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`zyx`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;default:throw Error(`Unknown rotation order: ${i}`)}return o}function b(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let x=b;function S(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function C(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let w=C;function T(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let E=T;function D(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function O(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function k(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function A(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let j=A;function M(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let N=M;function P(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=Math.sqrt(i*i+a*a+o*o+s*s);return c>1e-5?(r[0]=i/c,r[1]=a/c,r[2]=o/c,r[3]=s/c):(r[0]=0,r[1]=0,r[2]=0,r[3]=1),r}function F(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function I(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function L(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}let R=t.create(),z=t.create(),B=t.create();function V(n,r,i){let a=i??new e(4),s=t.dot(n,r);return s<-.999999?(t.cross(z,n,R),t.len(R)<1e-6&&t.cross(B,n,R),t.normalize(R,R),o(R,Math.PI,a),a):s>.999999?(a[0]=0,a[1]=0,a[2]=0,a[3]=1,a):(t.cross(n,r,R),a[0]=R[0],a[1]=R[1],a[2]=R[2],a[3]=1+s,P(a,a))}let H=new e(4),U=new e(4);function W(t,n,r,i,a,o){let s=o??new e(4);return h(t,i,a,H),h(n,r,a,U),h(H,U,2*a*(1-a),s),s}return{create:r,fromValues:i,set:a,fromAxisAngle:o,toAxisAngle:s,angle:l,multiply:u,mul:d,rotateX:f,rotateY:p,rotateZ:m,slerp:h,inverse:g,conjugate:_,fromMat:v,fromEuler:y,copy:b,clone:x,add:S,subtract:C,sub:w,mulScalar:T,scale:E,divScalar:D,dot:O,lerp:k,length:A,len:j,lengthSq:M,lenSq:N,normalize:P,equalsApproximately:F,equals:I,identity:L,rotationTo:V,sqlerp:W}}var g=new Map;function _(e){let t=g.get(e);return t||(t=h(e),g.set(e,t)),t}function v(e){function t(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let r=t;function i(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function a(t,n){let r=n??new e(4);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r[3]=Math.ceil(t[3]),r}function o(t,n){let r=n??new e(4);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r[3]=Math.floor(t[3]),r}function s(t,n){let r=n??new e(4);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r[3]=Math.round(t[3]),r}function c(t,n=0,r=1,i){let a=i??new e(4);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a[3]=Math.min(r,Math.max(n,t[3])),a}function l(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function u(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a[3]=t[3]+n[3]*r,a}function d(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function m(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function h(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function g(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a[3]=t[3]+r[3]*(n[3]-t[3]),a}function _(t,n,r){let i=r??new e(4);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i[3]=Math.max(t[3],n[3]),i}function v(t,n,r){let i=r??new e(4);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i[3]=Math.min(t[3],n[3]),i}function y(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let b=y;function x(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function S(t,n){let r=n??new e(4);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r[3]=1/t[3],r}let C=S;function w(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function T(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let E=T;function D(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let O=D;function k(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return Math.sqrt(n*n+r*r+i*i+a*a)}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return n*n+r*r+i*i+a*a}let M=j;function N(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c>0?1/Math.sqrt(c):1;return r[0]=i*l,r[1]=a*l,r[2]=o*l,r[3]=s*l,r}function P(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r}function F(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let I=F;function L(t,n,r){let i=r??new e(4);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i[3]=t[3]*n[3],i}let R=L;function z(t,n,r){let i=r??new e(4);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i[3]=t[3]/n[3],i}let B=z;function V(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=0,n}function H(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3];return i[0]=n[0]*a+n[4]*o+n[8]*s+n[12]*c,i[1]=n[1]*a+n[5]*o+n[9]*s+n[13]*c,i[2]=n[2]*a+n[6]*o+n[10]*s+n[14]*c,i[3]=n[3]*a+n[7]*o+n[11]*s+n[15]*c,i}function U(t,n,r){let i=r??new e(4);return N(t,i),y(i,n,i)}function W(t,n,r){let i=r??new e(4);return T(t)>n?U(t,n,i):F(t,i)}function G(t,n,r){return h(t,n,.5,r??new e(4))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,subtract:d,sub:f,equalsApproximately:p,equals:m,lerp:h,lerpV:g,max:_,min:v,mulScalar:y,scale:b,divScalar:x,inverse:S,invert:C,dot:w,length:T,len:E,lengthSq:D,lenSq:O,distance:k,dist:A,distanceSq:j,distSq:M,normalize:N,negate:P,copy:F,clone:I,multiply:L,mul:R,divide:z,div:B,zero:V,transformMat4:H,setLength:U,truncate:W,midpoint:G}}var y=new Map;function b(e){let t=y.get(e);return t||(t=v(e),y.set(e,t)),t}function x(e,t,n,r,i,o){return{mat3:d(e),mat4:m(t),quat:_(n),vec2:a(r),vec3:c(i),vec4:b(o)}}var{mat3:S,mat4:C,quat:w,vec2:T,vec3:E,vec4:D}=x(Float32Array,Float32Array,Float32Array,Float32Array,Float32Array,Float32Array),{mat3:O,mat4:k,quat:A,vec2:j,vec3:M,vec4:N}=x(Float64Array,Float64Array,Float64Array,Float64Array,Float64Array,Float64Array),{mat3:P,mat4:F,quat:I,vec2:L,vec3:R,vec4:z}=x(t,Array,Array,Array,Array,Array),B=`// Orthographic slices of a distant cloud bank. X,Y are angular coordinates
// in radians. Bake once in world space rather than raymarching every frame.
@group(0) @binding(0) var volume: texture_3d<f32>;
@group(0) @binding(1) var wrap: sampler;
@group(0) @binding(2) var skyMap: texture_storage_2d<rgba8unorm,write>;
fn v(p:vec3f)->f32 {return textureSampleLevel(volume, wrap, p/64.,0.).x - .5;}
fn puff(p:vec3f, center:vec3f, r:f32)->f32 {return r-length(p-center);}
fn shape(p:vec3f)->f32 {
  var d = .053-length(p.yz-vec2f(.008,0.));
  d = max(d,puff(p,vec3f(-.80,.055,-.01),.098));
  d = max(d,puff(p,vec3f(-.68,.088,.04),.087));
  d = max(d,puff(p,vec3f(-.565,.12,-.024),.14));
  d = max(d,puff(p,vec3f(-.6,.226,-.054),.081));
  d = max(d,puff(p,vec3f(-.55,.25,-.047),.092));
  d = max(d,puff(p,vec3f(-.525,.181,.066),.082));
  d = max(d,puff(p,vec3f(-.45,.095,.06),.092));
  d = max(d,puff(p,vec3f(-.394,.114,-.014),.066));
  d = max(d,puff(p,vec3f(-.304,.074,-.034),.063));
  d = max(d,puff(p,vec3f(-.216,.048,.042),.038));
  d = max(d,puff(p,vec3f(-.005,.05,.02),.07));
  d = max(d,puff(p,vec3f(.196,.096,-.07),.17));
  d = max(d,puff(p,vec3f(.285,.23,.023),.125));
  d = max(d,puff(p,vec3f(.42,.108,-.05),.13));
  return d;
}
fn field(p:vec3f)->f32 {
  let q = p*19.;
  return shape(p) + .088*(v(q)+.5*v(q*2.21)+.27*v(q*4.4)+.14*v(q*9.1)+.07*v(q*18.7)+.035*v(q*39.));
}
@compute @workgroup_size(8,8) fn bake(@builtin(global_invocation_id) tid:vec3u) {
  let xy = (vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap))*vec2f(2.,.8)-vec2f(1.15,.12);
  let sun = normalize(vec3f(-.8,1.,-.38));
  var c = vec3f(0.);
  var alpha = 0.;
  let jitter = fract(52.982*fract(dot(vec2f(tid.xy),vec2f(.06711,.00583))));
  var z = .21+jitter*.002;
  if (xy.y<.44) {
    for(var j=0;j<94;j++) {
      let p = vec3f(xy,z);
      let outer = shape(p);
      if (outer < -.07) {z -= max(.013, -outer-.046);}
      else {
        let d = field(p);
        if (d>0.) {
          let rim = clamp((d-field(p+sun*.007))/.012,0.,1.);
          let soft = clamp((d-field(p+sun*.032))/.045,0.,1.);
          let occlusion = smoothstep(-.032,.043,field(p+sun*.077));
          let l = clamp(.28*rim + .47*soft + .54*(1.-occlusion) - .095 + xy.y*.33,0.,1.);
          var tint = mix(vec3f(.42,.59,.92),vec3f(.74,.84,1.),smoothstep(0.,.55,l));
          tint = mix(tint,vec3f(.95,.966,1.),smoothstep(.41,.73,l));
          tint = mix(tint,vec3f(1.,.989,.96),smoothstep(.74,.92,l));
          tint = mix(tint,vec3f(.9,.97,1.),.64*(1.-smoothstep(-.01,.13,xy.y)));
          let a = smoothstep(0.,.009,d)*(1.-alpha);
          c += tint*a;
          alpha += a;
        }
        z -= clamp(-d*.48,.0024,.016);
      }
      if (z < -.24 || alpha > .997) {break;}
    }
  }
  textureStore(skyMap,tid.xy,vec4f(c,alpha));
}
`;async function V(e){let t=e.createShaderModule({code:B}),n=await e.createComputePipelineAsync({layout:`auto`,compute:{module:t,entryPoint:`bake`}}),r=e.createTexture({size:[64,64,64],dimension:`3d`,format:`r8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),i=9176,a=Uint8Array.from({length:64**3},()=>(i=Math.imul(i,1664525)+0x3c6ef35f|0)>>>24);e.queue.writeTexture({texture:r},a,{bytesPerRow:64,rowsPerImage:64},[64,64,64]);let o=e.createTexture({size:[2560,1024],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),s=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),c=e.createCommandEncoder(),l=c.beginComputePass();return l.setPipeline(n),l.setBindGroup(0,e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:r.createView()},{binding:1,resource:s},{binding:2,resource:o.createView()}]})),l.dispatchWorkgroups(o.width/8,o.height/8),l.end(),e.queue.submit([c.finish()]),r.destroy(),o}async function H(){let e=new URL(`./assets/scene.pack.gz`,document.baseURI),t=await fetch(e);if(!t.ok)throw Error(`Scene asset: HTTP ${t.status} (${e.pathname})`);if(!t.body)throw Error(`Scene response has no body`);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2),i=r[0]===31&&r[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n,a=new DataView(i).getUint32(0,!0);return{doc:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,a))),bytes:i,bin:4+a}}var U=2*Math.PI;function W(e,t,n=1){return[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n]}function G(e,t){let n=172,r=()=>((n=Math.imul(n,1664525)+0x3c6ef35f|0)>>>0)/4294967296,i=()=>r()*2-1;function a(t,n,r,i){e.push(...t,0,1,0,r,i,n)}function o(n,r,i,o,s,c=0){let l=e.length/9,u=W(n,r,o===64?.33:.41);if(u[1]+=c,a(n,o,0,s),o!==64&&o!==65){let e=o>=70,u=W(n,r,o===70?.01:e?.22:.57),d=W(n,r,e?.54:.88);u[1]+=c,d[1]+=c*.4,a(W(u,i,.84),o,.35,s),a(W(d,i,e?.76:.65),o,.78,s),a(W(n,r),o,1,s),a(W(d,i,e?-.76:-.65),o,.57,s),a(W(u,i,-.84),o,.12,s),t.push(l,l+1,l+2,l,l+2,l+3,l,l+3,l+4,l,l+4,l+5)}else a(W(u,i),o,.45,s),a(W(n,r),o,1,s),a(W(u,i,-1),o,.65,s),t.push(l,l+1,l+2,l,l+2,l+3)}function s(n,r,i){let o=e.length/9;for(let e of[n,r])a(W(e,[i,0,0]),65,1,.2),a(W(e,[-i,0,0]),65,0,.2);t.push(o,o+1,o+2,o+1,o+2,o+3)}function c(e,t,n,a){let c=W(e,[t*i()*.46,t,t*i()*.19]),l=.3+r()*.67,u=r()*U;s(e,c,.00115);for(let t=0;t<4;t++){let n=(.01+r()*.037)*(t%2?1:-1);o(W(e,W(c,e,-1),r()*.67),[n,r()*.035,n*i()],[0,.005,.006],65,r())}for(let e=0;e<9;e++){let t=e*U/9+u,i=Math.cos(t)*n,s=Math.sin(t)*n;o(c,[i,s*l+.16*n,-s*(1-l)+.2*n],[-s*.34,i*.36*l,-i*.36*(1-l)],a,r())}o(W(W(c,[0,0,n*.17]),[0,-n*.38,0]),[0,n*.78,0],[n*.46,0,0],69,.6)}function l(e,t,n){for(let a=0;a<n;a++){let n=r()*U,a=t*(.32+.68*r()),s=a*(.009+.024*r()),c=W(e,[i()*.027,0,i()*.025]),l=Math.sin(n),u=Math.cos(n);o(c,[l*a*.67,a*(.48+r()*.52),u*a*.58],[s*u,s*.1,s*l],64,r(),a*.17)}}function u(e,t){let n=i()*.014;for(let a=0;a<t;a++){let c=W(e,[n+i()*.018,-.026,.007+i()*.007]);s(e,c,.0018);let l=(.026+r()*.046)*(1-.5*a/t),u=(a%2?1:-1)*(.26+r()*.7);o(e,[l*u,-l,.02],[l*.55,l*.55*u,.009],70,r(),.003),e=c}}for(let e=0;e<78;e++){let t=2.18+r()*.555,n=-1.19-r()*.47,i=3.535-.05*Math.abs(t-2.44),a=.084+.195*Math.sin((t-2.09)*6)**2*r();l([t,i,n],a,22),e%2==0&&c([t,i,n],a+.024+r()*.119,.012+.015*r(),e%10==0?68:e%6==0?67:66)}for(let e=0;e<34;e++){let e=2.23+r()*.48,t=(.25+r())*(1.25-(e-2.23)*2);u([e,3.56+r()*.035,-1.1+i()*.012],3+Math.floor(t*18)),l([e,3.525,-1.145],.06+r()*.071,18)}for(let e=0;e<100;e++){let t=3.99+r()*1.08,n=-1.93-(t-4)*1.11,i=3.57+.123*(t-4);l([t,i-.03,n-r()*.35],.12+r()*.23,28),e%3==0&&c([t,i,n-.14],.14+r()*.27,.01+r()*.019,e%4==0?67:66),e%2==0&&u([t,i+.015,n+.05],4+Math.floor((t-3.96)*r()*27))}for(let e=0;e<62;e++){let t=2.71+r()*1.34,n=-1.1-(t-2.76)**1.44*.62;(t<2.93||t>3.79||Math.abs(t-3.28)<.044)&&(l([t,3.504+.032*(t-2.76),n-.125],.036+r()*.065,11),e%3==0&&t<3.18&&u([t,3.535+.04*(t-2.76),n+.04],2+Math.floor(r()*6)))}function d(e,t,n){for(let a=0;a<n;a++){let n=r()*U,a=Math.sqrt(r()),s=i()*Math.sqrt(1-a*a),c=W(e,[t[0]*a*Math.cos(n),s*t[1],t[2]*a*Math.sin(n)]),l=.45+.46*s+.14*i()-.21*a*Math.cos(n);for(let e=0;e<21;e++){let e=r()*U,n=(.062+.11*r())*t[1],a=Math.cos(e)*n,s=Math.sin(e)*n;o(W(c,[i()*n,i()*n,i()*n]),[a,s*.8-n*.28,n*i()],[-s*.29,a*.25,n*.14],71,l+.17*i())}}}d([6.5,5.42,-6.6],[1.37,1.16,1.2],760),d([5.91,6.65,-6.25],[1.91,1.06,1.32],870),d([4.92,7.08,-6.3],[1.65,.82,1.1],625),d([6.77,4.22,-5.89],[1.07,.81,1.12],530),d([-3.24,2.38,-5.39],[2.53,.99,1.27],1250),d([-1.88,2.62,-5.12],[1.12,.64,1.1],560);let f=t.length;for(let e=0;e<240;e++){let t=e<32,n=t?.012+.022*r():.001+.0035*r();o([-n,0,0],[2*n,0,0],[0,n*(t?.37:1.1),0],t?72:73,r())}return d([6.78,3.27,-5.1],[1.32,1.2,1.2],780),d([7.94,3.81,-5.72],[1.74,1.27,1.35],850),d([.93,2.81,-3.92],[1.86,.73,1.07],890),f}async function ee(e){let t=await H(),n=t.bytes,r=t.doc,i=t.bin;async function a(e,t){if(!n)throw Error(`Packed scene data already released`);return n.slice(e,t)}for(let e of r.bufferViews)e.byteOffset??=0;let o=[],s=[],c=[],l=[1,4,6,9],u=new Set(l.map(e=>r.images[e].bufferView)),d=[],f=new Float32Array((r.materials.length+2)*4),p=r.materials.length,m=p+1;f.set([1,1,1,-1,0,0,0,-1],p*4);function h(e){if(e.material===void 0)return e.attributes.TEXCOORD_0;let t=r.materials[e.material].pbrMetallicRoughness,n=t?.baseColorTexture,[i,a,o]=t?.baseColorFactor??[1,1,1],s=-1;if(n){let e=r.textures[n.index].source;s=l.indexOf(e),s<0&&(d.includes(e)||d.push(e),s=l.length+d.indexOf(e))}return f.set([i,a,o,s],e.material*4),e.attributes[`TEXCOORD_${n?.texCoord??0}`]}function g(e,t){let n=r.nodes[e],i=C.fromQuat(n.rotation??[0,0,0,1]);C.setTranslation(i,n.translation??[0,0,0],i);let a=C.multiply(t,C.scale(i,n.scale??[1,1,1]));if(n.children?.forEach(e=>g(e,a)),n.mesh===void 0||e>61&&e<412||e>480||e===453)return;let l=[26,36,42,45,46,47,48].includes(e),d=e>=49&&e<=61;for(let e of r.meshes[n.mesh].primitives){if([34,49,50,55].includes(e.material??-1))continue;let t=e.attributes.TEXCOORD_0,i=h(e),f=n.name.includes(`highlight`),g={p:e,world:a,uv:t,material:e.material??(f?48:30)};l||d||i!==t||e.material===void 0?(o.push({p:e,world:a,uv:i,material:e.material??(f?p:m)}),l||(d&&(g.world=C.copy(a),g.world[12]+=7.2),c.push(g))):s.push(g);for(let n of[e.indices,e.attributes.POSITION,e.attributes.NORMAL,t,i])n!==void 0&&u.add(r.accessors[n].bufferView)}}r.scenes[0].nodes.forEach(e=>g(e,C.identity()));let _=[];for(let e of[...u].sort((e,t)=>r.bufferViews[e].byteOffset-r.bufferViews[t].byteOffset)){let{byteOffset:t,byteLength:n}=r.bufferViews[e],i=_.at(-1);i&&t-i.hi<131072?(i.hi=t+n,i.ids.push(e)):_.push({lo:t,hi:t+n,ids:[e]})}let v=new Map;await Promise.all(_.map(async({lo:e,hi:t,ids:n})=>{let o=await a(i+e,i+t);for(let t of n){let n=r.bufferViews[t];v.set(t,new Uint8Array(o,n.byteOffset-e,n.byteLength))}}));function y(e){let t=r.accessors[e],n=v.get(t.bufferView),i=t.componentType===5126?Float32Array:t.componentType===5123?Uint16Array:Uint32Array;return new i(n.buffer,n.byteOffset+(t.byteOffset??0),n.byteLength/i.BYTES_PER_ELEMENT)}async function b(t,n,i){let a=Math.log2(n)+1,o=e.createTexture({size:[n,n,t.length],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return await Promise.all(t.map(async(t,s)=>{let c=r.images[t],l=await createImageBitmap(new Blob([await i(c.bufferView)],{type:c.mimeType}),{resizeWidth:n,resizeHeight:n,resizeQuality:`high`});for(let t=0;t<a;t++){let r=n>>t,i=new OffscreenCanvas(r,r);i.getContext(`2d`).drawImage(l,0,0,r,r),e.queue.copyExternalImageToTexture({source:i},{texture:o,mipLevel:t,origin:[0,0,s]},[r,r])}l.close()})),o}let x=b(l,2048,async e=>v.get(e));async function S(){let e=await b(d,1024,async e=>{let t=v.get(e);if(t)return t;let{byteOffset:n,byteLength:o}=r.bufferViews[e];return a(i+n,i+n+o)});return v.clear(),e}let w=[],T=[],D=E.create(),O=E.create();function k({p:e,world:t,uv:n,material:r}){let i=C.transpose(C.inverse(t)),a=y(e.attributes.POSITION),o=y(e.attributes.NORMAL),s=n===void 0?null:y(n),c=w.length/9;for(let e=0;e<a.length/3;e++)E.transformMat4(a.subarray(e*3,e*3+3),t,D),E.transformMat4Upper3x3(o.subarray(e*3,e*3+3),i,O),w.push(...D,...E.normalize(O,O),s?.[e*2]??0,s?.[e*2+1]??0,r);for(let t of y(e.indices))T.push(c+t)}o.forEach(k);let A=T.length;s.forEach(k);let j=T.length;c.forEach(k);let M=T.length,N=G(w,T)-A,P={vertices:new Float32Array(w),indices:new Uint32Array(T),nprStart:A,gardenStart:M,originalCount:j,shadowCount:N,atlas:await x,materials:f,loadOriginalTextures:S};if(w.length=T.length=0,v.clear(),n){for(let e of d){let t=r.images[e].bufferView,{byteOffset:n,byteLength:o}=r.bufferViews[t];v.set(t,new Uint8Array(await a(i+n,i+n+o)))}n=void 0}return P}var te=`struct Frame {
  vp: mat4x4f,
  inverse: mat4x4f,
  light: mat4x4f,
  eye: vec4f,
  sun: vec4f,
  size: vec4f, // render width, height, seconds, dusk flag
  lowPower: f32,
  stage: f32, // 0 = final, 1..5 = documentary build-up
}
@group(0) @binding(0) var<uniform> u: Frame;
@group(0) @binding(1) var atlas: texture_2d_array<f32>;
@group(0) @binding(2) var linearSampler: sampler;
@group(0) @binding(3) var shadowMap: texture_depth_2d;
@group(0) @binding(4) var compareSampler: sampler_comparison;
@group(0) @binding(5) var scene: texture_2d<f32>;

@group(0) @binding(6) var clouds: texture_2d<f32>;
fn hash(q:vec2f)->f32 {
  var p=fract(q.xyx*vec3f(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
fn noise(p:vec2f)->f32 {
  let i=floor(p);
  let f=smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(hash(i),hash(i+vec2f(1,0)),f.x),mix(hash(i+vec2f(0,1)),hash(i+1.),f.x),f.y);
}
fn fbm(x:vec2f)->f32 {
  var p=x;
  var v=0.;
  var a=.5;
  let octaves = select(6, 4, u.lowPower > .5);
  for (var i=0; i<octaves; i++) {
    v+=a*noise(p); a*=.52;
    p=mat2x2f(1.72,1.13,-1.13,1.72)*p+3.2;
  }
  return v;
}
struct Interpolated {
  @builtin(position) clip: vec4f,
  @location(0) p: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) @interpolate(flat) id: u32,
}
@vertex fn shadowVS(@location(0) p:vec3f) -> @builtin(position) vec4f {
  return u.light * vec4f(p,1);
}
@vertex fn meshVS(@location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @location(3) id:f32) -> Interpolated {
  var pos=p;
  let time=u.size.z;
  if (id>=72.) {
    let k=uv.y;
    let f=fract(k*281.68);
    let phi=63.*k+time*(.77+f);
    let leaf=id==72.;
    let speed=select(.019,.063,leaf)*(.65+f*.7);
    let center=vec3f(5.95-6.*fract(k+time*speed),
      5.33-2.15*fract(k*91.36+time*speed*.64)+.084*sin(phi),
      -5.2+f*select(5.2,3.08,leaf)+.18*cos(phi*.71));
    let angle=phi*.76+.3*sin(phi);
    let s=sin(angle);
    let c=cos(angle);
    let local=mat2x2f(c,s,-s,c)*vec2f(p.x,p.y*select(1.,cos(phi),leaf));
    pos=center+vec3f(local,p.y*sin(phi));
  } else if (id>=64.) {
    let wind=sin(2.1*time-p.x*4.7+p.z*3.)+.46*sin(3.7*time+p.z*5.-p.x*6.7);
    let weight=select(smoothstep(3.55,3.96,p.y)*.024,.029,id==71.);
    pos+=weight*vec3f(-wind,.15*wind,.25*wind);
  }
  return Interpolated(u.vp * vec4f(pos,1),p,n,uv,u32(id));
}
fn sunlight(p: vec3f, n: vec3f) -> f32 {
  let s = u.light * vec4f(p + n*0.002, 1);
  let st = s.xy * vec2f(0.5,-0.5)+0.5;
  if (any(abs(s.xy)>=vec2f(1.))) {return 1.;}
  if (u.lowPower > .5) {
    return textureSampleCompareLevel(shadowMap,compareSampler,st,s.z-0.000035);
  }
  var test = 0.;
  for (var i=-1;i<=1;i++) {
    for (var j=-1;j<=1;j++) {
      test += textureSampleCompareLevel(shadowMap,compareSampler,st+vec2f(f32(i),f32(j))/4096.,s.z-0.000035)/9.;
    }
  }
  return test;
}
fn pigment(id: u32, uv: vec2f, dx:vec2f, dy:vec2f) -> vec3f {
  switch id {
    case 0u,11u:{return vec3f(0.79,0.75,0.65);}
    case 10u:{return vec3f(.88,.48,.34)*(.6+textureSampleGrad(atlas,linearSampler,uv,0,dx,dy).r);}
    case 2u:{return vec3f(.58,.8,.23);}
    case 3u:{return vec3f(.93,.75,.57);}
    case 4u,12u:{return vec3f(.14,.24,.33);}
    case 5u:{return vec3f(.33,.75,.95);}
    case 6u,14u:{return vec3f(.86,.65,.51);}
    case 7u,9u:{return vec3f(.45,.75,.22);}
    case 8u:{return vec3f(.4,.3,.25);}
    case 13u:{return vec3f(.38,.72,.89);}
    case 22u,23u,24u,25u,26u,27u:{return textureSampleGrad(atlas,linearSampler,uv,1,dx,dy).rgb*1.25;}
    case 28u,31u,43u,45u,48u:{return vec3f(1.,.98,.9);}
    case 29u,47u:{return vec3f(.39,.20,.15);}
    case 30u,46u:{return vec3f(.06,.04,.09);}
    case 32u,42u:{return vec3f(.92,.36,.33);}
    case 33u:{return vec3f(.8,.32,.14);}
    case 56u:{return vec3f(1.,.3,.1)*(.6+.55*textureSampleGrad(atlas,linearSampler,uv,3,dx,dy).r);}
    case 57u:{return vec3f(.86,.91,1.);}
    case 58u:{return vec3f(.89,.62,.29);}
    case 59u:{return vec3f(.6,.35,.2);}
    default:{return textureSampleGrad(atlas,linearSampler,uv,2,dx,dy).rgb*1.45;}
  }
}
fn plant(m:u32, uv:vec2f, p:vec3f)->vec3f {
  let t = uv.y;
  if(m==73u) {return vec3f(1.76,1.64,1.12)*(.82+.25*sin(u.size.z*3.+t*72.));}
  if(m==72u) {return mix(vec3f(.17,.51,.21),vec3f(.98,1.17,.21),.23*uv.x+.39+.38*cos(u.size.z+138.*t));}
  if (m==71u) {
    let v = clamp(t+.18*uv.x+.07*sin(9.*p.x+6.*p.z),0.,1.);
    var c = mix(vec3f(.018,.14,.25),vec3f(.04,.51,.38),smoothstep(.16,.55,v));
    c=mix(c,vec3f(.48,.79,.16),smoothstep(.57,.83,v));
    return mix(c,vec3f(.94,1.07,.42),smoothstep(.84,1.,v));
  }
  let lit = sunlight(p,vec3f(0,1,0));
  if (m==66u) {return mix(vec3f(.7,.77,1.),vec3f(1.43,1.35,1.13),.28+.58*lit+.3*t);}
  if (m==67u || m==69u) {return vec3f(1.3,.57+.33*t,.045)*(.73+.36*lit);}
  if (m==68u) {return vec3f(1.22,.32+.24*t,.48+.26*t);}
  if (m==70u) {
    let b=smoothstep(3.32,3.65,p.y)+.26*t;
    let sunlightTint = mix(vec3f(.09,.5,.26),vec3f(.84,.93,.05),t);
    return mix(vec3f(.026,.106,.22),vec3f(.1,.49,.32),.68*t+.41*uv.x)+sunlightTint*b*(lit*.49+.11);
  }
  let grad = smoothstep(.02,.94,.74*uv.x+.33*t);
  let dark=mix(vec3f(.026,.16,.24),vec3f(.34,.71,.28),grad);
  let light=mix(vec3f(.13,.48,.11),vec3f(1.08,1.1,.24),grad);
  return mix(dark,light,lit*(.46+.54*t));
}
fn stone(p:vec3f)->vec3f {
  let st=vec2f(p.x-p.z*.63,p.y);
  let mottling=fbm(st*19.);
  let grit=noise(st*450.);
  let fleck = fbm(st*vec2f(83.,170.));
  let moss=smoothstep(.59,.72,mottling+.26*(fleck-.5));
  let pale = vec3f(.87,.735,.58)+.2*(fleck-.46)+.087*(grit-.5)+.27*(mottling-.48);
  return mix(pale, vec3f(.45,.57,.25),moss*.66);
}
fn brickwork(p:vec3f)->vec3f {
  let q=vec2f(p.x-p.z*.56,p.y);
  let grain=fbm(q*64.);
  var tile=q*vec2f(3.4,9.2)+vec2f(0.,.82)+.095*(grain-.5);
  tile.x+=.5*floor(tile.y);
  let hue=hash(floor(tile));
  let edge=abs(fract(tile)-.5);
  let joint=smoothstep(.436,.477,max(edge.x*1.02,edge.y));
  let stoneColor=stone(p)*mix(vec3f(.74,.58,.62),vec3f(1.,.86,.79),hue);
  return mix(stoneColor,vec3f(.47,.41,.43)+.17*(grain-.5),joint);
}
@fragment fn meshFS(i: Interpolated) -> @location(0) vec4f {
  let p = i.p;
  let n = normalize(i.normal);
  let view = normalize(u.eye.xyz-p);
  let dist = 1./i.clip.w;
  let m = i.id;
  let dx=dpdx(i.uv);
  let dy=dpdy(i.uv);
  let staged=u.stage>.5;
  if (staged && u.stage<1.5) {
    // Stage 1: untextured clay under a neutral studio key, no post.
    let key=normalize(vec3f(-.42,.60,.72));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.55,.95,1.-abs(dot(n,view)))*(.4+.6*max(n.y,0.));
    return vec4f(vec3f(.86,.855,.84)*(.20+.80*ndl)+vec3f(.11,.115,.13)*max(n.y,0.)+vec3f(.22,.215,.21)*rim,dist);
  }
  var c: vec3f;
  var base=vec3f(0.);
  if (m>=64u) {
    base=plant(m,i.uv,p);
    c=base;
  } else {
    base = pigment(m,i.uv,dx,dy);
    let hero=m>=22u;
    let shade = sunlight(p,n);
    let ndl = dot(n,u.sun.xyz);
    let band = smoothstep(-.04,.09,ndl)*smoothstep(.22,.75,shade);
    let facing=abs(dot(n,view));
    if (hero) {
      let face = smoothstep(3.6,4.25,p.y);
      let fill = .63*smoothstep(-.81,.17,ndl+.22*n.y)+.37*smoothstep(-.32,-.27,ndl+.22*n.y);
      let ambient=base*(vec3f(.46,.49,.68)+vec3f(.3,.28,.19)*fill+.25*face);
      let cool = ambient + vec3f(.048,.057,.116)*(.7+.36*n.y)+vec3f(.047,.08,.14)*max(n.y,0.);
      let warm = base*vec3f(1.21,1.11,.97) + vec3f(.096,.047,.008);
      c = mix(cool,warm,band);
      c += vec3f(.71,.56,.32)*smoothstep(.56,.93,1.-facing)*shade*smoothstep(-.16,.22,ndl);
      c += vec3f(.12,.23,.39)*smoothstep(.72,.98,1.-facing)*max(n.x,0.)*(1.-band);
      let bounce = max(0.,dot(n,vec3f(-.62,.05,.78)));
      c += base*vec3f(.33,.24,.11)*bounce*(1.-band);
      c *= .92+.08*smoothstep(-.35,-.28,n.y);
      c += vec3f(.9,.69,.34)*smoothstep(.59,.83,1.-facing)*smoothstep(.14,.37,ndl)*shade;
      if (m==48u) {c=vec3f(1.6);}
      if (m==29u || m==30u || m==46u || m==47u) {c*=.68;}
      if (m==56u) {c*=vec3f(1.18,1.09,1.01);}
    } else {
      if (m==0u || m==6u) {
        base=stone(p)*select(vec3f(1.),vec3f(.97,.81,.76),m!=0u);
      }
      if (m==1u || m==3u) {base=brickwork(p);}
      let cool = base*vec3f(.49,.56,.74) + vec3f(.025,.071,.17)*(.83+.32*n.y);
      let warm = base*vec3f(1.18,1.12,.91) + vec3f(.11,.08,.037);
      c = mix(cool,warm,band);
      if(m==6u || m==0u || m==1u || m==3u) {
        let edge=smoothstep(3.35,3.6,p.y);
        c *= .67+.38*edge;
        c += vec3f(.23,.11,.045)*edge*(1.-band);
      }
    }
  }
  if (staged && u.stage<2.5) {
    // Stage 2: illustration palette, lit as plain surfaces under the same key.
    let key=normalize(vec3f(-.42,.60,.72));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.66,.96,1.-abs(dot(n,view)));
    c = base*(vec3f(.40,.41,.45)+vec3f(.62,.60,.55)*ndl) + base*vec3f(.10,.13,.20)*max(n.y,0.) + base*.10*rim;
  }
  let haze = 1.-exp(-max(0.,dist-3.55)*.052);
  let hazed = select(haze,0.,staged && u.stage<3.5);
  c = mix(c,vec3f(.48,.77,1.),hazed);
  if (u.size.w>.5 && (!staged || u.stage>2.5)) {
    let l=dot(c,vec3f(.29,.61,.1));
    let sunlit=smoothstep(.47,1.,l);
    let night=c*vec3f(.73,.57,.78)+vec3f(.034,.004,.055);
    let amber=c*vec3f(1.36,.78,.48)+vec3f(.14,.034,.016);
    c=mix(night,amber,sunlit);
    if(m>=22u && m<64u) {
      let rim=pow(1.-abs(dot(view,n)),3.)*smoothstep(-.2,.55,dot(n,vec3f(-.87,.49,0.)));
      c+=vec3f(1.21,.58,.27)*rim;
    }
  }
  return vec4f(c,select(dist,-dist,m>=22u && m<64u));
}
@vertex fn fullVS(@builtin(vertex_index) v:u32) -> @builtin(position) vec4f {
  return vec4f(f32((v<<1u)&2u)*2.-1.,f32(v&2u)*2.-1.,1.,1.);
}
fn ray(pixel:vec2f) -> vec3f {
  let ndc = (pixel/u.size.xy-.5)*vec2f(2.,-2.);
  let q = u.inverse*vec4f(ndc,1.,1.);
  return normalize(q.xyz/q.w-u.eye.xyz);
}
const SUNSET=vec2f(-.351,.195);
@fragment fn skyFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  let r = ray(screen.xy);
  if (u.stage>.5 && u.stage<2.5) {
    let g=smoothstep(-.5,.8,r.y);
    return vec4f(mix(vec3f(.92,.92,.92),vec3f(.43,.46,.51),g),64.);
  }
  let q = vec2f(atan2(r.x,-r.z),asin(r.y));
  let x = q.x;
  let y = q.y;
  var c = mix(vec3f(.88,1.,1.),vec3f(.08,.73,1.),smoothstep(-.04,.22,y));
  c = mix(c,vec3f(.055,.24,.79),smoothstep(.1,.49,y));
  let cirrus = fbm(vec2f(x*6.,(y+x*.19)*68.+noise(q*5.)*4.));
  c += vec3f(.29,.2,.15)*smoothstep(.52,.92,cirrus)*smoothstep(.1,.36,y);
  let uv = (q+vec2f(1.15+.012*sin(.037*u.size.z),.12))/vec2f(2.,.8);
  let cloud = select(textureSampleLevel(clouds,linearSampler,uv,0.),vec4f(0.),u.stage>.5 && u.stage<3.5)*smoothstep(.0,.065,min(.5-abs(uv.x-.5),.5-abs(uv.y-.5)));
  let dusk=u.size.w>.5;
  let sunPos=SUNSET;
  let sl=length(q-sunPos);
  if(dusk) {
    c=mix(vec3f(1.24,.61,.29),vec3f(.93,.39,.47),smoothstep(.02,.18,y));
    c=mix(c,vec3f(.088,.18,.57),smoothstep(.097,.413,y));
    c=mix(c,vec3f(.028,.034,.18),smoothstep(.37,.68,y));
    c+=vec3f(.55,.19,.12)*smoothstep(.49,.88,cirrus);
    let v=cloud.r/max(cloud.a,.001);
    let cloudShade=mix(vec3f(.255,.196,.51),vec3f(.85,.29,.44),smoothstep(.56,.95,v));
    let gold=mix(cloudShade,vec3f(1.47,.81,.38),smoothstep(.87,.995,v)*exp(-sl*1.35));
    c=mix(c,gold,cloud.a)+vec3f(1.,.6,.16)*.34*exp(-sl*5.);
    c+=vec3f(2.,1.82,1.31)*(1.-smoothstep(.016,.018,sl));
    c+=vec3f(1.,.65,.24)*(.028/max(.012,sl))*exp(-sl*5.);
  } else {
    c = c*(1.-cloud.a) + cloud.rgb;
  }
  let streak = y - atan(.411*cos(x+.03)+.49*sin(x+.03));
  let width = .0006+smoothstep(-.45,.07,x)*.0023;
  let trace = abs(streak+width*.64*(noise(q*270.)-.5));
  c += select(vec3f(.78,.61,.53),vec3f(.81,.45,.26),dusk)*(1.-smoothstep(width*.25,width*1.28,trace))*smoothstep(-.46,-.38,x);
  for (var i=0;i<3;i++) {
    let j = f32(i);
    let h = (.18-.02*j)*fbm(vec2f(x*3.3+3.,32.+j))-.096-j*.044;
    let tint = mix(vec3f(.54,.75,.94),vec3f(.14,.48,.69),j*.5);
    let forest = fbm(q*vec2f(130.,120.)+j*8.);
    let ridge = tint + .04*forest+.034*smoothstep(.55,.61,forest)+.09*smoothstep(.0,.07,h-y);
    let evening=mix(vec3f(.69,.36,.51),vec3f(.23,.18,.42),j*.5)+forest*.04;
    c=mix(c,select(ridge,evening,dusk),smoothstep(-.001,.001,h-y+.012*(forest-.5)));
  }
  return vec4f(c,64.);
}
// Bright pass at quarter resolution. Preserve the warm tint of sunlit edges.
@fragment fn brightFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  var sum=vec3f(0.);
  let radius = select(2, 1, u.lowPower > .5);
  let width = f32(2*radius+1);
  for(var i=-radius;i<=radius;i++) {
    for(var j=-radius;j<=radius;j++) {
      let st=(screen.xy*4.+vec2f(f32(i),f32(j))*(5.2/f32(radius)))/u.size.xy;
      let c=textureSampleLevel(scene,linearSampler,st,0.).rgb;
      sum+=c*smoothstep(.62,1.1,dot(c,vec3f(.34,.56,.1)));
    }
  }
  return vec4f(sum/(width*width),1.);
}
@group(0) @binding(7) var bloom:texture_2d<f32>;
fn glow(uv:vec2f)->vec3f {
  var sum=vec3f(0.);
  let taps = select(16, 6, u.lowPower > .5);
  for(var k=0;k<taps;k++) {
    let angle=f32(k)*2.4;
    let d=vec2f(cos(angle),sin(angle))*(f32(k)+.3)*u.size.y*(.0416/f32(taps));
    sum+=textureSampleLevel(bloom,linearSampler,uv+d/u.size.xy,0.).rgb;
  }
  return sum/f32(taps);
}
fn depth(px:vec2f)->f32 {
  return abs(textureLoad(scene,clamp(vec2i(px),vec2i(0),vec2i(u.size.xy)-1),0).w);
}
@fragment fn postFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  let px = screen.xy;
  let uv = px/u.size.xy;
  let current = textureLoad(scene,vec2i(px),0);
  var c=current.rgb;
  let finished = u.stage<.5 || u.stage>4.5;
  if (!finished && u.stage<2.5) {return vec4f(c,1.);}
  let z=abs(current.w);
  let hero=current.w<0.;
  let scale = max(1.,u.size.y/750.);
  // Narrow colored ink line on characters; wider, softer contact darkening.
  if (finished && z<8.) {
    var ink=0.;
    var occ=0.;
    let taps = select(12, 6, u.lowPower > .5);
    for(var k=0;k<taps;k++) {
      let a=f32(k)*2.4;
      let side=vec2f(cos(a),sin(a));
      let r=(1.+f32(k)*(9.6/f32(taps)))*scale;
      let delta=z-depth(px+side*r);
      occ+=smoothstep(.005,.04,delta)*(1.-smoothstep(.08,.32,delta));
      if (hero && k<6) {
        let dz=depth(px+side*scale)-z;
        ink+=smoothstep(.018,.07,dz);
      }
    }
    c*=1.-.55*occ/f32(taps);
    if (hero) {
      let level=smoothstep(.46,.98,max(c.g,c.r));
      c=mix(c,vec3f(.06,.04,.12),clamp(ink*.21,0.,.78)*(1.-.82*level));
    }
  }
  let b=select(vec3f(0.),glow(uv),finished);
  let aspect=u.size.x/u.size.y;
  let dusk=u.size.w>.5;
  c += select(vec3f(0.),b,finished)*select(vec3f(.195,.156,.125),vec3f(.41,.21,.135),dusk)*(1.-.75*min(c,vec3f(1.)));
  let vignette=1.-.32*dot(uv-.5,uv-.5);
  c*=select(1.,vignette,finished);
  if (finished && dusk) {
    let r=ray(px);
    let p=vec2f(atan2(r.x,-r.z),asin(r.y))-SUNSET;
    let glint=exp(-abs(p.x)*10.-abs(p.y)*370.);
    let a=atan2(p.y,p.x);
    let shafts=smoothstep(.43,.82,noise(vec2f(19.*a,.3)))*.115;
    c+=vec3f(1.,.47,.21)*((.39+shafts)*exp(-length(p)*6.6)+.62*glint);
    // Two faint internal reflections along the optical axis.
    let axis=uv-.5;
    let offset=p-axis*vec2f(aspect,-1.)*.59;
    let ghost=length(p-1.89*offset);
    c+=vec3f(.09,.071,.145)*(1.-smoothstep(.016,.02,ghost))*exp(-length(offset)*3.);
    c+=vec3f(.056,.075,.045)*(1.-smoothstep(.003,.006,length(p-2.65*offset)));
  } else if (finished) {
    let fromSun = (uv-.5)*vec2f(aspect,1.)+vec2f(max(.82,.56*aspect),.58);
    let falloff = exp(-dot(fromSun,fromSun)*1.97);
    let angle = atan2(fromSun.y,fromSun.x);
    let shafts = .13*noise(vec2f(30.*angle,.9))+.065*noise(vec2f(97.*angle,.6));
    c+=vec3f(1.,.89,.74)*falloff*(.17+shafts)*(1.-.61*min(c,vec3f(1.)));
  }
  c=mix(c,vec3f(dot(c,vec3f(.24,.66,.1))),select(0.,-.062,finished));
  // Gentle highlight shoulder prevents the cloud faces clipping to a white patch.
  let x=max(vec3f(0.),c-.88);
  c=min(vec3f(.88),c)+.12*(1.-exp(-x*8.3))*select(0.,1.,finished);
  return vec4f(c+select(0.,.014,finished)*(hash(px)-.5),1.);
}
`,K=`// Independent glTF base-color preview. No wind, palette replacement, shadow
// map, sky, color grading or other NPR passes. Only the camera is shared.
@group(0) @binding(0) var<uniform> vp: mat4x4f;
@group(0) @binding(1) var atlas: texture_2d_array<f32>;
@group(0) @binding(2) var linearSampler: sampler;
@group(0) @binding(3) var extra: texture_2d_array<f32>;
@group(0) @binding(4) var<storage, read> materials: array<vec4f>;

struct Surface {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) @interpolate(flat) material: vec4f,
}

@vertex fn originalVS(@location(0) p: vec3f, @location(1) n: vec3f,
                      @location(2) uv: vec2f, @location(3) id: f32) -> Surface {
  return Surface(vp * vec4f(p, 1.), n, uv, materials[u32(id)]);
}

@fragment fn originalFS(s: Surface) -> @location(0) vec4f {
  let layer = i32(s.material.w);
  let dx = dpdx(s.uv);
  let dy = dpdy(s.uv);
  var texel = vec3f(1.);
  let sharedLayers = i32(textureNumLayers(atlas));
  if (layer >= sharedLayers) {
    texel = textureSampleGrad(extra, linearSampler, s.uv, layer - sharedLayers, dx, dy).rgb;
  } else if (layer >= 0) {
    texel = textureSampleGrad(atlas, linearSampler, s.uv, layer, dx, dy).rgb;
  }
  // Neutral diffuse lighting so that shapes remain legible on untextured parts.
  let diffuse = max(dot(normalize(s.normal), normalize(vec3f(-.5, .8, .7))), 0.);
  let linear = s.material.rgb * (.32 + .68 * diffuse);
  return vec4f(texel * pow(linear, vec3f(1. / 2.2)), 1.);
}
`,q=document.querySelector(`canvas`),ne=document.querySelector(`#status`),re=document.querySelector(`#toast`),ie;function ae(e){re.textContent=e,re.dataset.show=`true`,clearTimeout(ie),ie=window.setTimeout(()=>delete re.dataset.show,1800)}function oe(e){ne.textContent=String(e),console.error(e)}async function se(){let e=new URLSearchParams(location.search).has(`low`),t=Number(new URLSearchParams(location.search).get(`stage`)??0),n=await navigator.gpu?.requestAdapter({powerPreference:`low-power`});if(!n)throw Error(`需要支持 WebGPU 的浏览器，请通过 localhost 或 HTTPS 打开。`);let r=await n.requestDevice(),i=!1;r.onuncapturederror=e=>{i=!0,oe(e.error.message)},r.lost.then(e=>{i=!0,oe(`WebGPU 设备连接中断，请刷新。${e.message}`)});let a=q.getContext(`webgpu`),o=navigator.gpu.getPreferredCanvasFormat();a.configure({device:r,format:o});let s=r.createShaderModule({code:te}),c=await s.getCompilationInfo();for(let e of c.messages)if(e.type===`error`)throw Error(`WGSL ${e.lineNum}: ${e.message}`);let l=r.createShaderModule({code:K}),[{vertices:u,indices:d,nprStart:f,gardenStart:p,originalCount:m,shadowCount:h,atlas:g,materials:_,loadOriginalTextures:v},y]=await Promise.all([ee(r),V(r)]);function b(e,t){let n=r.createBuffer({size:e.byteLength,usage:t|GPUBufferUsage.COPY_DST});return r.queue.writeBuffer(n,0,e),n}let x=b(u,GPUBufferUsage.VERTEX),S=b(d,GPUBufferUsage.INDEX),w=d.length-f,T=t===0||t>=4?w:p-f,D=b(new Float32Array(64),GPUBufferUsage.UNIFORM),O=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`},{shaderLocation:3,offset:32,format:`float32`}]}],k={format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`},A=r.createTexture({size:[4096,4096],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),j=r.createRenderPipeline({layout:`auto`,vertex:{module:s,entryPoint:`shadowVS`,buffers:O},depthStencil:{...k,depthBias:2,depthBiasSlopeScale:1.5}}),M=[{format:`rgba16float`}];function N(e){let t={count:e},n=r.createRenderPipeline({layout:`auto`,vertex:{module:s,entryPoint:`meshVS`,buffers:O},fragment:{module:s,entryPoint:`meshFS`,targets:M},multisample:t,depthStencil:k}),i=r.createRenderPipeline({layout:`auto`,vertex:{module:s,entryPoint:`fullVS`},fragment:{module:s,entryPoint:`skyFS`,targets:M},multisample:t,depthStencil:{...k,depthWriteEnabled:!1,depthCompare:`less-equal`}}),a=r.createRenderPipeline({layout:`auto`,vertex:{module:l,entryPoint:`originalVS`,buffers:O},fragment:{module:l,entryPoint:`originalFS`,targets:[{format:o}]},multisample:t,depthStencil:k});return{count:e,skyPipe:i,skyGroup:I(i,{...R,2:L,6:y.createView()}),meshPipe:n,meshGroup:I(n,{...R,1:g.createView(),2:L,3:A.createView(),4:r.createSampler({compare:`less-equal`,minFilter:`linear`,magFilter:`linear`})}),originalPipe:a,originalGroup:void 0}}let P=r.createRenderPipeline({layout:`auto`,vertex:{module:s,entryPoint:`fullVS`},fragment:{module:s,entryPoint:`brightFS`,targets:M}}),F=r.createRenderPipeline({layout:`auto`,vertex:{module:s,entryPoint:`fullVS`},fragment:{module:s,entryPoint:`postFS`,targets:[{format:o}]}});function I(e,t){return r.createBindGroup({layout:e.getBindGroupLayout(0),entries:Object.entries(t).map(([e,t])=>({binding:+e,resource:t}))})}let L=r.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),R={0:{buffer:D}},z=I(j,R),B=N(4),H=N(1),U=!1,W;async function G(){if(U=!U,U&&!B.originalGroup){ae(`正在加载 GLB 原始材质…`);try{W??=v();let e=await W;if(!U||B.originalGroup||i)return;let t={...R,1:g.createView(),2:L,3:e.createView(),4:{buffer:b(_,GPUBufferUsage.STORAGE)}};for(let e of[B,H])e.originalGroup=I(e.originalPipe,t)}catch(e){if(W=void 0,!U)return;U=!1,console.error(e),ae(`原始材质加载失败，请按 B 重试`),Ae();return}}ae(U?`原始材质 · NPR 关闭`:`风过桥畔 · NPR 开启`),we()}let re=E.normalize([-1,.91,-.32]),ie=[3,3,-2],se=C.multiply(C.ortho(-4,4,-4,4,.1,45),C.lookAt(E.addScaled(ie,re,20),ie,[0,1,0])),ce=new Float32Array(64);ce.set(se,32),ce.set(re,52);let J,Y,le,X=0,Z=0,Q=0,$=new Set,ue=new Set([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`]);function de(){J=.268,Y=-.14,le=2.81,X=0,Z=0,Q=0}de();let fe=0,pe=location.hash!==`#day`,me=new URLSearchParams(location.search).has(`freeze`)||matchMedia(`(prefers-reduced-motion: reduce)`).matches,he=r.createSampler({magFilter:`linear`,minFilter:`linear`}),ge,_e,ve,ye,be,xe,Se=!0;function Ce(){let n=q.width,i=q.height,o=n/i,s=Math.max(1,.893/o),c=[3.075+.244*Math.min(1,Math.max(0,1.5-o)+Math.max(0,1-le/2.8)*1.9),3.967+.13*(s-1),-1.65],l=E.addScaled(c,[Math.sin(J)*Math.cos(Y),Math.sin(Y),Math.cos(J)*Math.cos(Y)],le),u=C.multiply(C.perspective(2*Math.atan(.304*s),o,.025,100),C.lookAt(l,c,[0,1,0]));ce.set(u),ce.set(C.inverse(u),16),ce.set(l,48),ce.set([n,i,fe,Number(pe),Number(e),t],56),r.queue.writeBuffer(D,0,ce);let d=r.createCommandEncoder();function p(e,t,n,r,i=f){e.setPipeline(t),e.setBindGroup(0,n),e.setVertexBuffer(0,x),e.setIndexBuffer(S,`uint32`),e.drawIndexed(r,1,i)}let g={view:ye.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`},{meshPipe:_,meshGroup:v,skyPipe:y,skyGroup:b,originalPipe:w,originalGroup:O}=e?H:B,k=U&&O?a.getCurrentTexture().createView():be.createView(),M={view:ve?.createView()??k,resolveTarget:ve?k:void 0,loadOp:`clear`,storeOp:ve?`discard`:`store`};if(U&&O){M.clearValue=[.28,.3,.34,1];let e=d.beginRenderPass({colorAttachments:[M],depthStencilAttachment:g});p(e,w,O,m,0),e.end(),r.queue.submit([d.finish()]);return}if(Se){let e=d.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:A.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});p(e,j,z,h),e.end(),Se=!1}let N=d.beginRenderPass({colorAttachments:[M],depthStencilAttachment:g});p(N,_,v,T),N.setPipeline(y),N.setBindGroup(0,b),N.draw(3),N.end();let I=d.beginRenderPass({colorAttachments:[{view:ge.createView(),loadOp:`clear`,storeOp:`store`}]});I.setPipeline(P),I.setBindGroup(0,_e),I.draw(3),I.end();let L=d.beginRenderPass({colorAttachments:[{view:a.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});L.setPipeline(F),L.setBindGroup(0,xe),L.draw(3),L.end(),r.queue.submit([d.finish()])}function we(){let t=e?H:B,n=Math.min(devicePixelRatio,e?1.25:1/0,(e?1600:2560)/Math.max(q.clientWidth,q.clientHeight)),i=[q.width=Math.max(1,Math.round(q.clientWidth*n)),q.height=Math.max(1,Math.round(q.clientHeight*n))];ve?.destroy(),ye?.destroy(),be?.destroy(),ge?.destroy();let a=U&&t.originalGroup;if(ve=t.count===1?void 0:r.createTexture({size:i,format:a?o:`rgba16float`,sampleCount:t.count,usage:GPUTextureUsage.RENDER_ATTACHMENT}),ye=r.createTexture({size:i,format:`depth32float`,sampleCount:t.count,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Ae(),a)return;be=r.createTexture({size:i,format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),ge=r.createTexture({size:i.map(e=>Math.ceil(e/4)),format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});let s={...R,2:he,5:be.createView()};_e=I(P,s),xe=I(F,{...s,7:ge.createView()})}q.onpointerdown=e=>q.setPointerCapture(e.pointerId),q.onpointermove=e=>{q.hasPointerCapture(e.pointerId)&&(X=0,Z=0,J=Math.min(.76,Math.max(.04,J-e.movementX*.002)),Y=Math.min(.045,Math.max(-.32,Y+e.movementY*.002)),Ae())};function Te(){return!$.size&&Math.abs(X)<=1e-4&&Math.abs(Z)<=1e-4&&Math.abs(Q)<=1e-4}q.onwheel=e=>{e.preventDefault(),Te()&&(ke=performance.now());let t=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*400:e.deltaY;Q=Math.max(-1.2,Math.min(1.2,Q+t*.0035)),je()},q.ondblclick=()=>{de(),Ae()},window.onresize=we,window.onhashchange=()=>{pe=location.hash!==`#day`,Ae()},window.onkeydown=t=>{if(!(t.ctrlKey||t.metaKey||t.altKey)){if(ue.has(t.code))t.preventDefault(),Te()&&(ke=performance.now()),$.add(t.code),je();else if(!t.repeat){if(t.code===`Space`)t.preventDefault(),me=!me;else if(t.code===`KeyB`){G();return}else if(t.code===`KeyP`){e=!e,we(),ae(e?`省电模式 · 15 FPS · 关闭 MSAA`:`高画质模式 · 30 FPS · 4× MSAA`);return}else if(t.code===`KeyT`)pe=!pe,U&&ae(`NPR 光照 · ${pe?`黄昏`:`晴昼`} · 按 B 查看`);else if(t.code===`KeyR`)de();else return;Ae()}}},window.onkeyup=e=>{$.delete(e.code)},window.onblur=()=>{$.clear()};let Ee=!1,De=!1,Oe=performance.now(),ke=Oe;function Ae(){De=!0,je()}function je(){Ee||i||document.hidden||(Ee=!0,requestAnimationFrame(Me))}function Me(t){if(Ee=!1,i||document.hidden)return;let n=Math.min(.05,Math.max(0,(t-ke)/1e3));ke=t;let r=Number($.has(`ArrowRight`))-Number($.has(`ArrowLeft`)),a=Number($.has(`ArrowUp`))-Number($.has(`ArrowDown`)),o=!1;if(r||a||Math.abs(X)>1e-4||Math.abs(Z)>1e-4||Math.abs(Q)>1e-4){let e=1-Math.exp(-n*3.5);X+=(r*.095-X)*e,Z+=(a*.064-Z)*e,!r&&Math.abs(X)<1e-4&&(X=0),!a&&Math.abs(Z)<1e-4&&(Z=0);let t=Math.min(.76,Math.max(.04,J+X*n)),i=Math.min(.045,Math.max(-.32,Y+Z*n));(t===.04||t===.76)&&(X=0),(i===-.32||i===.045)&&(Z=0);let s=le;Math.abs(Q)>1e-4&&(s=Math.max(1.1,Math.min(3.72,le*Math.exp(Q*n))),(s===1.1||s===3.72)&&(Q=0),Q*=Math.exp(-n*4.5),Math.abs(Q)<1e-4&&(Q=0)),(t!==J||i!==Y||s!==le)&&(J=t,Y=i,le=s,De=!0),o=!Te()}let s=!me&&!U,c=1e3/(e?15:30);(De||s&&t-Oe>=c-1)&&(s&&(fe+=Math.min(.1,Math.max(0,t-Oe)/1e3)),Oe=t,Ce(),De=!1),(s||o)&&je()}document.addEventListener(`visibilitychange`,()=>{document.hidden?$.clear():(Oe=performance.now(),ke=Oe,Ae())}),we(),i||(ne.textContent=``)}se().catch(oe);