(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){return class extends e{constructor(...e){super(...e),t(this)}}}var t=e(Array,e=>e.fill(0)),n=1e-6;function r(e){function t(t=0,n=0){let r=new e(2);return t!==void 0&&(r[0]=t,n!==void 0&&(r[1]=n)),r}let r=t;function i(t,n,r){let i=r??new e(2);return i[0]=t,i[1]=n,i}function a(t,n){let r=n??new e(2);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r}function o(t,n){let r=n??new e(2);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r}function s(t,n){let r=n??new e(2);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r}function c(t,n=0,r=1,i){let a=i??new e(2);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a}function l(t,n,r){let i=r??new e(2);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i}function u(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a}function d(e,t){let n=e[0],r=e[1],i=t[0],a=t[1],o=Math.sqrt(n*n+r*r)*Math.sqrt(i*i+a*a),s=o&&E(e,t)/o;return Math.acos(s)}function f(t,n,r){let i=r??new e(2);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]}function g(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a}function _(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a}function v(t,n,r){let i=r??new e(2);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i}function y(t,n,r){let i=r??new e(2);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i}function b(t,n,r){let i=r??new e(2);return i[0]=t[0]*n,i[1]=t[1]*n,i}let x=b;function S(t,n,r){let i=r??new e(2);return i[0]=t[0]/n,i[1]=t[1]/n,i}function C(t,n){let r=n??new e(2);return r[0]=1/t[0],r[1]=1/t[1],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[0]*n[1]-t[1]*n[0];return i[0]=0,i[1]=0,i[2]=a,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]}function D(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}let O=D;function k(e){let t=e[0],n=e[1];return t*t+n*n}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1];return Math.sqrt(n*n+r*r)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}let P=N;function F(t,n){let r=n??new e(2),i=t[0],a=t[1],o=i*i+a*a,s=o>0?1/Math.sqrt(o):1;return r[0]=i*s,r[1]=a*s,r}function I(t,n){let r=n??new e(2);return r[0]=-t[0],r[1]=-t[1],r}function L(t,n){let r=n??new e(2);return r[0]=t[0],r[1]=t[1],r}let R=L;function z(t,n,r){let i=r??new e(2);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i}let B=z;function V(t,n,r){let i=r??new e(2);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i}let H=V;function U(t=1,n){let r=n??new e(2),i=Math.random()*2*Math.PI;return r[0]=Math.cos(i)*t,r[1]=Math.sin(i)*t,r}function W(t){let n=t??new e(2);return n[0]=0,n[1]=0,n}function G(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=a*n[0]+o*n[4]+n[12],i[1]=a*n[1]+o*n[5]+n[13],i}function K(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=n[0]*a+n[4]*o+n[8],i[1]=n[1]*a+n[5]*o+n[9],i}function q(t,n,r,i){let a=i??new e(2),o=t[0]-n[0],s=t[1]-n[1],c=Math.sin(r),l=Math.cos(r);return a[0]=o*l-s*c+n[0],a[1]=o*c+s*l+n[1],a}function J(t,n,r){let i=r??new e(2);return F(t,i),b(i,n,i)}function ee(t,n,r){let i=r??new e(2);return D(t)>n?J(t,n,i):L(t,i)}function Y(t,n,r){return g(t,n,.5,r??new e(2))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat3:K,rotate:q,setLength:J,truncate:ee,midpoint:Y}}var i=new Map;function a(e){let t=i.get(e);return t||(t=r(e),i.set(e,t)),t}function o(e){function t(t,n,r){let i=new e(3);return t!==void 0&&(i[0]=t,n!==void 0&&(i[1]=n,r!==void 0&&(i[2]=r))),i}let r=t;function i(t,n,r,i){let a=i??new e(3);return a[0]=t,a[1]=n,a[2]=r,a}function a(t,n){let r=n??new e(3);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r}function o(t,n){let r=n??new e(3);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r}function s(t,n){let r=n??new e(3);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r}function c(t,n=0,r=1,i){let a=i??new e(3);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a}function l(t,n,r){let i=r??new e(3);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i}function u(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a}function d(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt(n*n+r*r+i*i)*Math.sqrt(a*a+o*o+s*s),l=c&&E(e,t)/c;return Math.acos(l)}function f(t,n,r){let i=r??new e(3);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}function g(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a}function _(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a}function v(t,n,r){let i=r??new e(3);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i}function y(t,n,r){let i=r??new e(3);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i}function b(t,n,r){let i=r??new e(3);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i}let x=b;function S(t,n,r){let i=r??new e(3);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i}function C(t,n){let r=n??new e(3);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[2]*n[0]-t[0]*n[2],o=t[0]*n[1]-t[1]*n[0];return i[0]=t[1]*n[2]-t[2]*n[1],i[1]=a,i[2]=o,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function D(e){let t=e[0],n=e[1],r=e[2];return Math.sqrt(t*t+n*n+r*r)}let O=D;function k(e){let t=e[0],n=e[1],r=e[2];return t*t+n*n+r*r}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(n*n+r*r+i*i)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return n*n+r*r+i*i}let P=N;function F(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):1;return r[0]=i*c,r[1]=a*c,r[2]=o*c,r}function I(t,n){let r=n??new e(3);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r}function L(t,n){let r=n??new e(3);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r}let R=L;function z(t,n,r){let i=r??new e(3);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i}let B=z;function V(t,n,r){let i=r??new e(3);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i}let H=V;function U(t=1,n){let r=n??new e(3),i=Math.random()*2*Math.PI,a=Math.random()*2-1,o=Math.sqrt(1-a*a)*t;return r[0]=Math.cos(i)*o,r[1]=Math.sin(i)*o,r[2]=a*t,r}function W(t){let n=t??new e(3);return n[0]=0,n[1]=0,n[2]=0,n}function G(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2],c=n[3]*a+n[7]*o+n[11]*s+n[15]||1;return i[0]=(n[0]*a+n[4]*o+n[8]*s+n[12])/c,i[1]=(n[1]*a+n[5]*o+n[9]*s+n[13])/c,i[2]=(n[2]*a+n[6]*o+n[10]*s+n[14])/c,i}function K(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function q(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function J(t,n,r){let i=r??new e(3),a=n[0],o=n[1],s=n[2],c=n[3]*2,l=t[0],u=t[1],d=t[2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;return i[0]=l+f*c+(o*m-s*p)*2,i[1]=u+p*c+(s*f-a*m)*2,i[2]=d+m*c+(a*p-o*f)*2,i}function ee(t,n){let r=n??new e(3);return r[0]=t[12],r[1]=t[13],r[2]=t[14],r}function Y(t,n,r){let i=r??new e(3),a=n*4;return i[0]=t[a+0],i[1]=t[a+1],i[2]=t[a+2],i}function te(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function ne(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0],s[1]=o[1]*Math.cos(r)-o[2]*Math.sin(r),s[2]=o[1]*Math.sin(r)+o[2]*Math.cos(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function re(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[2]*Math.sin(r)+o[0]*Math.cos(r),s[1]=o[1],s[2]=o[2]*Math.cos(r)-o[0]*Math.sin(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function ie(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0]*Math.cos(r)-o[1]*Math.sin(r),s[1]=o[0]*Math.sin(r)+o[1]*Math.cos(r),s[2]=o[2],a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function X(t,n,r){let i=r??new e(3);return F(t,i),b(i,n,i)}function ae(t,n,r){let i=r??new e(3);return D(t)>n?X(t,n,i):L(t,i)}function Z(t,n,r){return g(t,n,.5,r??new e(3))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat4Upper3x3:K,transformMat3:q,transformQuat:J,getTranslation:ee,getAxis:Y,getScaling:te,rotateX:ne,rotateY:re,rotateZ:ie,setLength:X,truncate:ae,midpoint:Z}}var s=new Map;function c(e){let t=s.get(e);return t||(t=o(e),s.set(e,t)),t}function l(e){let t=a(e),r=c(e);function i(t,n,r,i,a,o,s,c,l){let u=new e(12);return u[3]=0,u[7]=0,u[11]=0,t!==void 0&&(u[0]=t,n!==void 0&&(u[1]=n,r!==void 0&&(u[2]=r,i!==void 0&&(u[4]=i,a!==void 0&&(u[5]=a,o!==void 0&&(u[6]=o,s!==void 0&&(u[8]=s,c!==void 0&&(u[9]=c,l!==void 0&&(u[10]=l))))))))),u}function o(t,n,r,i,a,o,s,c,l,u){let d=u??new e(12);return d[0]=t,d[1]=n,d[2]=r,d[3]=0,d[4]=i,d[5]=a,d[6]=o,d[7]=0,d[8]=s,d[9]=c,d[10]=l,d[11]=0,d}function s(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r}function l(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r}function u(t,n){let r=n??new e(12);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r}function d(t,n,r){let i=r??new e(12);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i}let f=d;function p(t,n,r){let i=r??new e(12);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i}function m(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[8]=t[8],r[9]=t[9],r[10]=t[10],r}let h=m;function g(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n}function _(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]}function v(t){let n=t??new e(12);return n[0]=1,n[1]=0,n[2]=0,n[4]=0,n[5]=1,n[6]=0,n[8]=0,n[9]=0,n[10]=1,n}function y(t,n){let r=n??new e(12);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,r}let i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=i,r[1]=s,r[2]=u,r[4]=a,r[5]=c,r[6]=d,r[8]=o,r[9]=l,r[10]=f,r}function b(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10],p=f*c-l*d,m=-f*s+l*u,h=d*s-c*u,g=1/(i*p+a*m+o*h);return r[0]=p*g,r[1]=(-f*a+o*d)*g,r[2]=(l*a-o*c)*g,r[4]=m*g,r[5]=(f*i-o*u)*g,r[6]=(-l*i+o*s)*g,r[8]=h*g,r[9]=(-d*i+a*u)*g,r[10]=(c*i-a*s)*g,r}function x(e){let t=e[0],n=e[1],r=e[2],i=e[4],a=e[5],o=e[6],s=e[8],c=e[9],l=e[10];return t*(a*l-c*o)-i*(n*l-c*r)+s*(n*o-a*r)}let S=b;function C(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=t[8],f=t[9],p=t[10],m=n[0],h=n[1],g=n[2],_=n[4],v=n[5],y=n[6],b=n[8],x=n[9],S=n[10];return i[0]=a*m+c*h+d*g,i[1]=o*m+l*h+f*g,i[2]=s*m+u*h+p*g,i[4]=a*_+c*v+d*y,i[5]=o*_+l*v+f*y,i[6]=s*_+u*v+p*y,i[8]=a*b+c*x+d*S,i[9]=o*b+l*x+f*S,i[10]=s*b+u*x+p*S,i}let w=C;function T(e,t,n){let r=n??v();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[4]=e[4],r[5]=e[5],r[6]=e[6]),r[8]=t[0],r[9]=t[1],r[10]=1,r}function E(e,n){let r=n??t.create();return r[0]=e[8],r[1]=e[9],r}function D(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i}function O(e,t,n,r){let i=r===e?e:m(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i}function k(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[4],s=e[5];return r[0]=Math.sqrt(i*i+a*a),r[1]=Math.sqrt(o*o+s*s),r}function A(e,t){let n=t??r.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return n[0]=Math.sqrt(i*i+a*a+o*o),n[1]=Math.sqrt(s*s+c*c+l*l),n[2]=Math.sqrt(u*u+d*d+f*f),n}function j(t,n){let r=n??new e(12);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=1,r[6]=0,r[8]=t[0],r[9]=t[1],r[10]=1,r}function M(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=t[0],c=t[1],l=t[2],u=t[4],d=t[5],f=t[6],p=t[8],m=t[9],h=t[10];return t!==i&&(i[0]=s,i[1]=c,i[2]=l,i[4]=u,i[5]=d,i[6]=f),i[8]=s*a+u*o+p,i[9]=c*a+d*o+m,i[10]=l*a+f*o+h,i}function N(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[4]=-a,r[5]=i,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function P(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a+f*c,i[1]=d*o+f*l,i[2]=d*s+f*u,i[4]=d*c-f*a,i[5]=d*l-f*o,i[6]=d*u-f*s,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function F(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=i,r[6]=a,r[8]=0,r[9]=-a,r[10]=i,r}function I(t,n,r){let i=r??new e(12),a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[4]=d*a+f*c,i[5]=d*o+f*l,i[6]=d*s+f*u,i[8]=d*c-f*a,i[9]=d*l-f*o,i[10]=d*u-f*s,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2]),i}function L(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[4]=0,r[5]=1,r[6]=0,r[8]=a,r[9]=0,r[10]=i,r}function R(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a-f*c,i[1]=d*o-f*l,i[2]=d*s-f*u,i[8]=d*c+f*a,i[9]=d*l+f*o,i[10]=d*u+f*s,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6]),i}let z=N,B=P;function V(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function H(t,n,r){let i=r??new e(12),a=n[0],o=n[1];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function U(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=t[2],r}function W(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i}function G(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function K(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function q(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=t,r}function J(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i}return{add:p,clone:h,copy:m,create:i,determinant:x,equals:_,equalsApproximately:g,fromMat4:s,fromQuat:l,get3DScaling:A,getAxis:D,getScaling:k,getTranslation:E,identity:v,inverse:b,invert:S,mul:w,mulScalar:f,multiply:C,multiplyScalar:d,negate:u,rotate:P,rotateX:I,rotateY:R,rotateZ:B,rotation:N,rotationX:F,rotationY:L,rotationZ:z,scale:H,scale3D:W,scaling:V,scaling3D:U,set:o,setAxis:O,setTranslation:T,translate:M,translation:j,transpose:y,uniformScale:K,uniformScale3D:J,uniformScaling:G,uniformScaling3D:q}}var u=new Map;function d(e){let t=u.get(e);return t||(t=l(e),u.set(e,t)),t}function f(e){let t=c(e);function r(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=new e(16);return t!==void 0&&(_[0]=t,n!==void 0&&(_[1]=n,r!==void 0&&(_[2]=r,i!==void 0&&(_[3]=i,a!==void 0&&(_[4]=a,o!==void 0&&(_[5]=o,s!==void 0&&(_[6]=s,c!==void 0&&(_[7]=c,l!==void 0&&(_[8]=l,u!==void 0&&(_[9]=u,d!==void 0&&(_[10]=d,f!==void 0&&(_[11]=f,p!==void 0&&(_[12]=p,m!==void 0&&(_[13]=m,h!==void 0&&(_[14]=h,g!==void 0&&(_[15]=g)))))))))))))))),_}function i(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_){let v=_??new e(16);return v[0]=t,v[1]=n,v[2]=r,v[3]=i,v[4]=a,v[5]=o,v[6]=s,v[7]=c,v[8]=l,v[9]=u,v[10]=d,v[11]=f,v[12]=p,v[13]=m,v[14]=h,v[15]=g,v}function a(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function o(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function s(t,n){let r=n??new e(16);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[7]=-t[7],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r[11]=-t[11],r[12]=-t[12],r[13]=-t[13],r[14]=-t[14],r[15]=-t[15],r}function l(t,n,r){let i=r??new e(16);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[7]=t[7]+n[7],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i[11]=t[11]+n[11],i[12]=t[12]+n[12],i[13]=t[13]+n[13],i[14]=t[14]+n[14],i[15]=t[15]+n[15],i}function u(t,n,r){let i=r??new e(16);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[7]=t[7]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i[11]=t[11]*n,i[12]=t[12]*n,i[13]=t[13]*n,i[14]=t[14]*n,i[15]=t[15]*n,i}let d=u;function f(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=t[7],r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=t[11],r[12]=t[12],r[13]=t[13],r[14]=t[14],r[15]=t[15],r}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[7]-t[7])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n&&Math.abs(e[11]-t[11])<n&&Math.abs(e[12]-t[12])<n&&Math.abs(e[13]-t[13])<n&&Math.abs(e[14]-t[14])<n&&Math.abs(e[15]-t[15])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[7]===t[7]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]&&e[11]===t[11]&&e[12]===t[12]&&e[13]===t[13]&&e[14]===t[14]&&e[15]===t[15]}function g(t){let n=t??new e(16);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function _(t,n){let r=n??new e(16);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,r}let i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15];return r[0]=i,r[1]=c,r[2]=f,r[3]=g,r[4]=a,r[5]=l,r[6]=p,r[7]=_,r[8]=o,r[9]=u,r[10]=m,r[11]=v,r[12]=s,r[13]=d,r[14]=h,r[15]=y,r}function v(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15],b=m*y,x=v*h,S=u*y,C=v*d,w=u*h,T=m*d,E=o*y,D=v*s,O=o*h,k=m*s,A=o*d,j=u*s,M=f*_,N=g*p,P=c*_,F=g*l,I=c*p,L=f*l,R=i*_,z=g*a,B=i*p,V=f*a,H=i*l,U=c*a,W=b*l+C*p+w*_-(x*l+S*p+T*_),G=x*a+E*p+k*_-(b*a+D*p+O*_),K=S*a+D*l+A*_-(C*a+E*l+j*_),q=T*a+O*l+j*p-(w*a+k*l+A*p),J=1/(i*W+c*G+f*K+g*q);return r[0]=J*W,r[1]=J*G,r[2]=J*K,r[3]=J*q,r[4]=J*(x*c+S*f+T*g-(b*c+C*f+w*g)),r[5]=J*(b*i+D*f+O*g-(x*i+E*f+k*g)),r[6]=J*(C*i+E*c+j*g-(S*i+D*c+A*g)),r[7]=J*(w*i+k*c+A*f-(T*i+O*c+j*f)),r[8]=J*(M*d+F*h+I*y-(N*d+P*h+L*y)),r[9]=J*(N*s+R*h+V*y-(M*s+z*h+B*y)),r[10]=J*(P*s+z*d+H*y-(F*s+R*d+U*y)),r[11]=J*(L*s+B*d+U*h-(I*s+V*d+H*h)),r[12]=J*(P*m+L*v+N*u-(I*v+M*u+F*m)),r[13]=J*(B*v+M*o+z*m-(R*m+V*v+N*o)),r[14]=J*(R*u+U*v+F*o-(H*v+P*o+z*u)),r[15]=J*(H*m+I*o+V*u-(B*u+U*m+L*o)),r}function y(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=d*g,v=h*f,y=s*g,b=h*c,x=s*f,S=d*c,C=r*g,w=h*i,T=r*f,E=d*i,D=r*c,O=s*i,k=_*o+b*u+x*m-(v*o+y*u+S*m),A=v*n+C*u+E*m-(_*n+w*u+T*m),j=y*n+w*o+D*m-(b*n+C*o+O*m),M=S*n+T*o+O*u-(x*n+E*o+D*u);return t*k+a*A+l*j+p*M}let b=v;function x(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=t[9],h=t[10],g=t[11],_=t[12],v=t[13],y=t[14],b=t[15],x=n[0],S=n[1],C=n[2],w=n[3],T=n[4],E=n[5],D=n[6],O=n[7],k=n[8],A=n[9],j=n[10],M=n[11],N=n[12],P=n[13],F=n[14],I=n[15];return i[0]=a*x+l*S+p*C+_*w,i[1]=o*x+u*S+m*C+v*w,i[2]=s*x+d*S+h*C+y*w,i[3]=c*x+f*S+g*C+b*w,i[4]=a*T+l*E+p*D+_*O,i[5]=o*T+u*E+m*D+v*O,i[6]=s*T+d*E+h*D+y*O,i[7]=c*T+f*E+g*D+b*O,i[8]=a*k+l*A+p*j+_*M,i[9]=o*k+u*A+m*j+v*M,i[10]=s*k+d*A+h*j+y*M,i[11]=c*k+f*A+g*j+b*M,i[12]=a*N+l*P+p*F+_*I,i[13]=o*N+u*P+m*F+v*I,i[14]=s*N+d*P+h*F+y*I,i[15]=c*N+f*P+g*F+b*I,i}let S=x;function C(e,t,n){let r=n??g();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=e[3],r[4]=e[4],r[5]=e[5],r[6]=e[6],r[7]=e[7],r[8]=e[8],r[9]=e[9],r[10]=e[10],r[11]=e[11]),r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function w(e,n){let r=n??t.create();return r[0]=e[12],r[1]=e[13],r[2]=e[14],r}function T(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i[2]=e[a+2],i}function E(e,t,n,r){let i=r===e?r:f(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i[a+2]=t[2],i}function D(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function O(t,n,r,i,a){let o=a??new e(16),s=Math.tan(Math.PI*.5-.5*t);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,Number.isFinite(i)){let e=1/(r-i);o[10]=i*e,o[14]=i*r*e}else o[10]=-1,o[14]=-r;return o}function k(t,n,r,i=1/0,a){let o=a??new e(16),s=1/Math.tan(t*.5);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,i===1/0)o[10]=0,o[14]=r;else{let e=1/(i-r);o[10]=r*e,o[14]=i*r*e}return o}function A(t,n,r,i,a,o,s){let c=s??new e(16);return c[0]=2/(n-t),c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2/(i-r),c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[10]=1/(a-o),c[11]=0,c[12]=(n+t)/(t-n),c[13]=(i+r)/(r-i),c[14]=a/(a-o),c[15]=1,c}function j(t,n,r,i,a,o,s){let c=s??new e(16),l=n-t,u=i-r,d=a-o;return c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[10]=o/d,c[11]=-1,c[12]=0,c[13]=0,c[14]=a*o/d,c[15]=0,c}function M(t,n,r,i,a,o=1/0,s){let c=s??new e(16),l=n-t,u=i-r;if(c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,o===1/0)c[10]=0,c[14]=a;else{let e=1/(o-a);c[10]=a*e,c[14]=o*a*e}return c}let N=t.create(),P=t.create(),F=t.create();function I(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(r,n,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function L(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function R(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=P[0],o[2]=F[0],o[3]=0,o[4]=N[1],o[5]=P[1],o[6]=F[1],o[7]=0,o[8]=N[2],o[9]=P[2],o[10]=F[2],o[11]=0,o[12]=-(N[0]*n[0]+N[1]*n[1]+N[2]*n[2]),o[13]=-(P[0]*n[0]+P[1]*n[1]+P[2]*n[2]),o[14]=-(F[0]*n[0]+F[1]*n[1]+F[2]*n[2]),o[15]=1,o}function z(t,n){let r=n??new e(16);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function B(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2],c=t[0],l=t[1],u=t[2],d=t[3],f=t[4],p=t[5],m=t[6],h=t[7],g=t[8],_=t[9],v=t[10],y=t[11],b=t[12],x=t[13],S=t[14],C=t[15];return t!==i&&(i[0]=c,i[1]=l,i[2]=u,i[3]=d,i[4]=f,i[5]=p,i[6]=m,i[7]=h,i[8]=g,i[9]=_,i[10]=v,i[11]=y),i[12]=c*a+f*o+g*s+b,i[13]=l*a+p*o+_*s+x,i[14]=u*a+m*o+v*s+S,i[15]=d*a+h*o+y*s+C,i}function V(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=i,r[6]=a,r[7]=0,r[8]=0,r[9]=-a,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function H(t,n,r){let i=r??new e(16),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[4]=p*a+m*l,i[5]=p*o+m*u,i[6]=p*s+m*d,i[7]=p*c+m*f,i[8]=p*l-m*a,i[9]=p*u-m*o,i[10]=p*d-m*s,i[11]=p*f-m*c,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function U(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=a,r[9]=0,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function W(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a-m*l,i[1]=p*o-m*u,i[2]=p*s-m*d,i[3]=p*c-m*f,i[8]=p*l+m*a,i[9]=p*u+m*o,i[10]=p*d+m*s,i[11]=p*f+m*c,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function G(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[3]=0,r[4]=-a,r[5]=i,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function K(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a+m*l,i[1]=p*o+m*u,i[2]=p*s+m*d,i[3]=p*c+m*f,i[4]=p*l-m*a,i[5]=p*u-m*o,i[6]=p*d-m*s,i[7]=p*f-m*c,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function q(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=a*a,u=o*o,d=s*s,f=Math.cos(n),p=Math.sin(n),m=1-f;return i[0]=l+(1-l)*f,i[1]=a*o*m+s*p,i[2]=a*s*m-o*p,i[3]=0,i[4]=a*o*m-s*p,i[5]=u+(1-u)*f,i[6]=o*s*m+a*p,i[7]=0,i[8]=a*s*m+o*p,i[9]=o*s*m-a*p,i[10]=d+(1-d)*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}let J=q;function ee(t,n,r,i){let a=i??new e(16),o=n[0],s=n[1],c=n[2],l=Math.sqrt(o*o+s*s+c*c);o/=l,s/=l,c/=l;let u=o*o,d=s*s,f=c*c,p=Math.cos(r),m=Math.sin(r),h=1-p,g=u+(1-u)*p,_=o*s*h+c*m,v=o*c*h-s*m,y=o*s*h-c*m,b=d+(1-d)*p,x=s*c*h+o*m,S=o*c*h+s*m,C=s*c*h-o*m,w=f+(1-f)*p,T=t[0],E=t[1],D=t[2],O=t[3],k=t[4],A=t[5],j=t[6],M=t[7],N=t[8],P=t[9],F=t[10],I=t[11];return a[0]=g*T+_*k+v*N,a[1]=g*E+_*A+v*P,a[2]=g*D+_*j+v*F,a[3]=g*O+_*M+v*I,a[4]=y*T+b*k+x*N,a[5]=y*E+b*A+x*P,a[6]=y*D+b*j+x*F,a[7]=y*O+b*M+x*I,a[8]=S*T+C*k+w*N,a[9]=S*E+C*A+w*P,a[10]=S*D+C*j+w*F,a[11]=S*O+C*M+w*I,t!==a&&(a[12]=t[12],a[13]=t[13],a[14]=t[14],a[15]=t[15]),a}let Y=ee;function te(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t[1],r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t[2],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ne(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[3]=a*t[3],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[7]=o*t[7],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i[11]=s*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function re(t,n){let r=n??new e(16);return r[0]=t,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ie(t,n,r){let i=r??new e(16);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=n*t[3],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[7]=n*t[7],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i[11]=n*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}return{add:l,aim:I,axisRotate:ee,axisRotation:q,cameraAim:L,clone:p,copy:f,create:r,determinant:y,equals:h,equalsApproximately:m,fromMat3:a,fromQuat:o,frustum:j,frustumReverseZ:M,getAxis:T,getScaling:D,getTranslation:w,identity:g,inverse:v,invert:b,lookAt:R,mul:S,mulScalar:d,multiply:x,multiplyScalar:u,negate:s,ortho:A,perspective:O,perspectiveReverseZ:k,rotate:Y,rotateX:H,rotateY:W,rotateZ:K,rotation:J,rotationX:V,rotationY:U,rotationZ:G,scale:ne,scaling:te,set:i,setAxis:E,setTranslation:C,translate:B,translation:z,transpose:_,uniformScale:ie,uniformScaling:re}}var p=new Map;function m(e){let t=p.get(e);return t||(t=f(e),p.set(e,t)),t}function h(e){let t=c(e);function r(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let i=r;function a(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function o(t,n,r){let i=r??new e(4),a=n*.5,o=Math.sin(a);return i[0]=o*t[0],i[1]=o*t[1],i[2]=o*t[2],i[3]=Math.cos(a),i}function s(e,r){let i=r??t.create(3),a=Math.acos(e[3])*2,o=Math.sin(a*.5);return o>n?(i[0]=e[0]/o,i[1]=e[1]/o,i[2]=e[2]/o):(i[0]=1,i[1]=0,i[2]=0),{angle:a,axis:i}}function l(e,t){let n=O(e,t);return Math.acos(2*n*n-1)}function u(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3],l=n[0],u=n[1],d=n[2],f=n[3];return i[0]=a*f+c*l+o*d-s*u,i[1]=o*f+c*u+s*l-a*d,i[2]=s*f+c*d+a*u-o*l,i[3]=c*f-a*l-o*u-s*d,i}let d=u;function f(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+l*u,i[1]=s*d+c*u,i[2]=c*d-s*u,i[3]=l*d-o*u,i}function p(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d-c*u,i[1]=s*d+l*u,i[2]=c*d+o*u,i[3]=l*d-s*u,i}function m(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+s*u,i[1]=s*d-o*u,i[2]=c*d+l*u,i[3]=l*d-c*u,i}function h(t,r,i,a){let o=a??new e(4),s=t[0],c=t[1],l=t[2],u=t[3],d=r[0],f=r[1],p=r[2],m=r[3],h=s*d+c*f+l*p+u*m;h<0&&(h=-h,d=-d,f=-f,p=-p,m=-m);let g,_;if(1-h>n){let e=Math.acos(h),t=Math.sin(e);g=Math.sin((1-i)*e)/t,_=Math.sin(i*e)/t}else g=1-i,_=i;return o[0]=g*s+_*d,o[1]=g*c+_*f,o[2]=g*l+_*p,o[3]=g*u+_*m,o}function g(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c?1/c:0;return r[0]=-i*l,r[1]=-a*l,r[2]=-o*l,r[3]=s*l,r}function _(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=t[3],r}function v(t,n){let r=n??new e(4),i=t[0]+t[5]+t[10];if(i>0){let e=Math.sqrt(i+1);r[3]=.5*e;let n=.5/e;r[0]=(t[6]-t[9])*n,r[1]=(t[8]-t[2])*n,r[2]=(t[1]-t[4])*n}else{let e=0;t[5]>t[0]&&(e=1),t[10]>t[e*4+e]&&(e=2);let n=(e+1)%3,i=(e+2)%3,a=Math.sqrt(t[e*4+e]-t[n*4+n]-t[i*4+i]+1);r[e]=.5*a;let o=.5/a;r[3]=(t[n*4+i]-t[i*4+n])*o,r[n]=(t[n*4+e]+t[e*4+n])*o,r[i]=(t[i*4+e]+t[e*4+i])*o}return r}function y(t,n,r,i,a){let o=a??new e(4),s=t*.5,c=n*.5,l=r*.5,u=Math.sin(s),d=Math.cos(s),f=Math.sin(c),p=Math.cos(c),m=Math.sin(l),h=Math.cos(l);switch(i){case`xyz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`xzy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h+u*f*m;break;case`yxz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;case`yzx`:o[0]=u*p*h+d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h-u*f*m;break;case`zxy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`zyx`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;default:throw Error(`Unknown rotation order: ${i}`)}return o}function b(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let x=b;function S(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function C(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let w=C;function T(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let E=T;function D(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function O(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function k(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function A(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let j=A;function M(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let N=M;function P(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=Math.sqrt(i*i+a*a+o*o+s*s);return c>1e-5?(r[0]=i/c,r[1]=a/c,r[2]=o/c,r[3]=s/c):(r[0]=0,r[1]=0,r[2]=0,r[3]=1),r}function F(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function I(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function L(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}let R=t.create(),z=t.create(),B=t.create();function V(n,r,i){let a=i??new e(4),s=t.dot(n,r);return s<-.999999?(t.cross(z,n,R),t.len(R)<1e-6&&t.cross(B,n,R),t.normalize(R,R),o(R,Math.PI,a),a):s>.999999?(a[0]=0,a[1]=0,a[2]=0,a[3]=1,a):(t.cross(n,r,R),a[0]=R[0],a[1]=R[1],a[2]=R[2],a[3]=1+s,P(a,a))}let H=new e(4),U=new e(4);function W(t,n,r,i,a,o){let s=o??new e(4);return h(t,i,a,H),h(n,r,a,U),h(H,U,2*a*(1-a),s),s}return{create:r,fromValues:i,set:a,fromAxisAngle:o,toAxisAngle:s,angle:l,multiply:u,mul:d,rotateX:f,rotateY:p,rotateZ:m,slerp:h,inverse:g,conjugate:_,fromMat:v,fromEuler:y,copy:b,clone:x,add:S,subtract:C,sub:w,mulScalar:T,scale:E,divScalar:D,dot:O,lerp:k,length:A,len:j,lengthSq:M,lenSq:N,normalize:P,equalsApproximately:F,equals:I,identity:L,rotationTo:V,sqlerp:W}}var g=new Map;function _(e){let t=g.get(e);return t||(t=h(e),g.set(e,t)),t}function v(e){function t(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let r=t;function i(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function a(t,n){let r=n??new e(4);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r[3]=Math.ceil(t[3]),r}function o(t,n){let r=n??new e(4);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r[3]=Math.floor(t[3]),r}function s(t,n){let r=n??new e(4);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r[3]=Math.round(t[3]),r}function c(t,n=0,r=1,i){let a=i??new e(4);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a[3]=Math.min(r,Math.max(n,t[3])),a}function l(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function u(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a[3]=t[3]+n[3]*r,a}function d(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function m(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function h(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function g(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a[3]=t[3]+r[3]*(n[3]-t[3]),a}function _(t,n,r){let i=r??new e(4);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i[3]=Math.max(t[3],n[3]),i}function v(t,n,r){let i=r??new e(4);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i[3]=Math.min(t[3],n[3]),i}function y(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let b=y;function x(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function S(t,n){let r=n??new e(4);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r[3]=1/t[3],r}let C=S;function w(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function T(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let E=T;function D(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let O=D;function k(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return Math.sqrt(n*n+r*r+i*i+a*a)}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return n*n+r*r+i*i+a*a}let M=j;function N(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c>0?1/Math.sqrt(c):1;return r[0]=i*l,r[1]=a*l,r[2]=o*l,r[3]=s*l,r}function P(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r}function F(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let I=F;function L(t,n,r){let i=r??new e(4);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i[3]=t[3]*n[3],i}let R=L;function z(t,n,r){let i=r??new e(4);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i[3]=t[3]/n[3],i}let B=z;function V(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=0,n}function H(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3];return i[0]=n[0]*a+n[4]*o+n[8]*s+n[12]*c,i[1]=n[1]*a+n[5]*o+n[9]*s+n[13]*c,i[2]=n[2]*a+n[6]*o+n[10]*s+n[14]*c,i[3]=n[3]*a+n[7]*o+n[11]*s+n[15]*c,i}function U(t,n,r){let i=r??new e(4);return N(t,i),y(i,n,i)}function W(t,n,r){let i=r??new e(4);return T(t)>n?U(t,n,i):F(t,i)}function G(t,n,r){return h(t,n,.5,r??new e(4))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,subtract:d,sub:f,equalsApproximately:p,equals:m,lerp:h,lerpV:g,max:_,min:v,mulScalar:y,scale:b,divScalar:x,inverse:S,invert:C,dot:w,length:T,len:E,lengthSq:D,lenSq:O,distance:k,dist:A,distanceSq:j,distSq:M,normalize:N,negate:P,copy:F,clone:I,multiply:L,mul:R,divide:z,div:B,zero:V,transformMat4:H,setLength:U,truncate:W,midpoint:G}}var y=new Map;function b(e){let t=y.get(e);return t||(t=v(e),y.set(e,t)),t}function x(e,t,n,r,i,o){return{mat3:d(e),mat4:m(t),quat:_(n),vec2:a(r),vec3:c(i),vec4:b(o)}}var{mat3:S,mat4:C,quat:w,vec2:T,vec3:E,vec4:D}=x(Float32Array,Float32Array,Float32Array,Float32Array,Float32Array,Float32Array),{mat3:O,mat4:k,quat:A,vec2:j,vec3:M,vec4:N}=x(Float64Array,Float64Array,Float64Array,Float64Array,Float64Array,Float64Array),{mat3:P,mat4:F,quat:I,vec2:L,vec3:R,vec4:z}=x(t,Array,Array,Array,Array,Array);function B(e,t,n){let r=715;function i(){return r=Math.imul(r,1664525)+0x3c6ef35f>>>0,r/4294967296}let a=()=>i()*2-1,o=new ArrayBuffer(8e6),s=new Float32Array(o),c=new Uint8Array(o),l=new Uint32Array(6e5),u=0;function d(e,t,n,r,o,d,f,p,m=20,h=i()){let g=i()*6.283,_=f*Math.cos(g),v=f*a(),y=f*Math.sin(g),b=o*y-d*v,x=d*_-r*y,S=r*v-o*_,C=127/Math.max(1e-6,Math.hypot(b,x,S)),w=u*4;for(let i=0;i<4;i++){let a=(w+i)*5,l=[0,1,0,-1][i],u=[0,.45,1,.43][i];s[a]=e+u*r+_*l,s[a+1]=t+u*o+v*l,s[a+2]=n+u*d+y*l,c[a*4+12]=Math.round(C*b),c[a*4+13]=Math.round(C*x),c[a*4+14]=Math.round(C*S),c[a*4+16]=h*255,c[a*4+17]=255*u,c[a*4+18]=Math.max(0,Math.min(255,p*255)),c[a*4+19]=m}for(let e=0;e<6;e++)l[6*u+e]=w+[0,1,2,2,3,0][e];u++}function f(e,t,n,r,o){let s=i();for(let c=0;c<o;c++){let o=i()*6.28,c=i(),l=a(),u=Math.cos(o)*c,f=Math.sin(o)*c,p=r*(.44+i()*.63);d(e+r*u,t+r*l*.58,n+r*f,p*u,p*(l*.6+.25),p*f,p*(.16+i()*.2),s*.44+.31+.26*l)}}for(let e of n)f(t[e],t[e+1],t[e+2],.022+i()*.045,16);function p(e,t,n,r){let o=i()*6.28;for(let s=0;s<r;s+=.013){let c=.012*Math.sin(o+s*33)+.024*s,l=.015*Math.cos(o+s*23),u=.016+.044*(1-s/r);d(e+c,t-s,n+l,0,-.025,0,.004,.14);for(let r=0;r<3;r++)d(e+c,t-s,n+l,u*a(),-u*i(),u*a(),u*.27,i()*.8)}}function m(e,t,n,r){let o=Math.hypot(n-e,r-t);for(let s=0;s<o*108;s++){let o=i(),s=e+(n-e)*o+.052*a(),c=t+(r-t)*o+.052*a(),l=.84+.15*Math.sin(19*s+10*c)+.19*Math.sin(14*c),u=(.034+i()*.094)*l,m=i();f(s,.001,c,(.031+i()*.041)*l,14);for(let e=0;e<8;e++)d(s,0,c,.046*a(),u*(.6+.48*i()),.056*a(),.005+i()*.005,i(),22);if(i()<.29){d(s,0,c,.01,u,0,.004,.45,22);for(let e=0;e<5;e++)d(s+.01,u,c,.019*Math.cos(e*1.26),i()*.022,.019*Math.sin(e*1.26),.009,.8,21,m)}i()<.152&&p(s,.02,c,.05+i()**3*.51)}}m(-.56,1.01,.44,1.02),m(.44,1.02,.82,.88),m(.82,.88,1.017,.28),m(1.017,.28,1.06,.126),m(1.06,-.37,.98,-.71),m(.98,-.71,.49,-.89),m(.49,-.89,-.56,-.93),m(-.56,-.93,-.71,.87);for(let e=0;e<83;e++){let e=i()*6.28,t=i(),n=.51-.3*t,r=.115+n*Math.cos(e),a=-.19-.78*t,o=.08+n*Math.sin(e);f(r,a,o,.092,24),p(r,a,o,i()*.35)}function h(e,t,n){let[r,i,a]=e;for(let o=1;o<=80;o++){let s=o/80,c=e.map((e,n)=>e+(t[n]-e)*s);if(c[1]-=4*s*(1-s)*n,d(r,i,a,(c[0]-r)*1.6,(c[1]-i)*1.6,(c[2]-a)*1.6,.0024,0,16),[r,i,a]=c,o%8==4)for(let e=0;e<4;e++)d(r,i,a,0,-.021,0,.009,.5,17)}}h([.735,.452,.093],[.736,.453,-.572],.058),h([.665,.65,.783],[.21,.556,1.14],.145);let g=e.createBuffer({size:u*80,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0}),_=e.createBuffer({size:u*24,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0});return new Uint8Array(g.getMappedRange()).set(c.subarray(0,u*80)),new Uint32Array(_.getMappedRange()).set(l.subarray(0,u*6)),g.unmap(),_.unmap(),e=>{e.setVertexBuffer(0,g),e.setIndexBuffer(_,`uint32`),e.drawIndexed(u*6)}}async function V(){let e=new URL(`./assets/scene.pack.gz`,document.baseURI),t=await fetch(e);if(!t.ok)throw Error(`Scene asset: HTTP ${t.status} (${e.pathname})`);if(!t.body)throw Error(`Scene response has no body`);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2),i=r[0]===31&&r[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n,a=new DataView(i).getUint32(0,!0);return{doc:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,a))),bytes:i,bin:4+a}}var H={arrayStride:20,attributes:[{format:`float32x3`,offset:0,shaderLocation:0},{format:`snorm8x4`,offset:12,shaderLocation:1},{format:`unorm8x4`,offset:16,shaderLocation:2}]};async function U(e){let{doc:t,bytes:n,bin:r}=await V(),i=t,a=i.meshes.flatMap(e=>e.primitives),o=e=>i.accessors[e].count;function s(e){let t=i.accessors[e];return r+(i.bufferViews[t.bufferView].byteOffset??0)+(t.byteOffset??0)}let c=a.reduce((e,t)=>e+o(t.attributes.POSITION),0),l=a.reduce((e,t)=>e+o(t.indices),0),u=e.createBuffer({size:c*20,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0}),d=e.createBuffer({size:l*4,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0}),f=new Float32Array(u.getMappedRange()),p=new Uint8Array(f.buffer),m=new Uint32Array(d.getMappedRange()),h=0,g=0,_=[],v=new Set([81,89,90,91,92,109,110,112,113,116,118,120]),y=[new Set([1,3,4,7,9,31,34,128,160,161]),new Set([11,21,24,25,26,27,28,29,30,32,33]),new Set([35,36,37,38,66,162,163,164,165]),new Set([...v,12,13,19,70,84,93,101]),new Set([8,10]),new Set([125,126,127])];for(let[e,{attributes:t,material:r,indices:c}]of a.entries()){let a=1+y.findIndex(t=>t.has(e)),l=o(t.POSITION),u=new Float32Array(n,s(t.POSITION),l*3),d=new Float32Array(n,s(t.NORMAL),l*3),b=r===0?new Float32Array(n,s(t.COLOR_0),l*4):null,x=i.materials[r].emissiveFactor;for(let e=0;e<l;e++){let t=(h+e)*5,n=e*3;f[t]=u[n],f[t+1]=-u[n+2],f[t+2]=u[n+1],p[t*4+12]=Math.round(d[n]*127),p[t*4+13]=Math.round(-d[n+2]*127),p[t*4+14]=Math.round(d[n+1]*127),p[t*4+15]=a;for(let n=0;n<3;n++)p[t*4+16+n]=Math.round((b?b[e*4+n]:x[n])*255);p[t*4+19]=r}if(v.has(e))for(let e=0;e<l;e+=131)_.push((h+e)*5);let S=new Uint32Array(n,s(c),o(c));for(let e of S)m[g++]=e+h;h+=l}let b=B(e,f,_);return u.unmap(),d.unmap(),(e,t=!1)=>{e.setVertexBuffer(0,u),e.setIndexBuffer(d,`uint32`),e.drawIndexed(l),t||b(e)}}var W=`@group(0) @binding(0) var volume: texture_3d<f32>;
@group(0) @binding(1) var wrap: sampler;
@group(0) @binding(2) var skyMap: texture_storage_2d_array<rgba8unorm,write>;

fn noise(p:vec3f) -> f32 {return textureSampleLevel(volume,wrap,p/128.,0.).r-.5;}
fn ball(p:vec3f,x:f32,y:f32,z:f32,r:f32) -> f32 {return r-distance(p,vec3f(x,y,z));}
// A shelf receding towards the horizon, flanked by two columns of cumulus.
// Coordinates are azimuth, elevation, and depth toward the observer.
fn shape(p:vec3f) -> f32 {
  var d=min(min(-.17-.34*(p.z+.18)-p.y,p.z+.33),.31-p.z);
  d=max(d,ball(p,-.46,.012,-.18,.159));
  d=max(d,ball(p,-.373,.081,-.21,.097));
  d=max(d,ball(p,-.309,.034,-.142,.075));
  d=max(d,ball(p,-.26,-.012,-.2,.087));
  d=max(d,ball(p,-.19,-.03,-.16,.06));
  d=max(d,ball(p,-.094,-.056,-.25,.084));
  d=max(d,ball(p,.134,-.05,-.25,.053));
  d=max(d,ball(p,.204,-.053,-.24,.032));
  d=max(d,ball(p,.404,-.106,-.24,.041));
  d=max(d,ball(p,.477,-.079,-.22,.067));
  d=max(d,ball(p,.46,-.012,-.26,.043));
  d=max(d,ball(p,.525,-.045,-.19,.084));
  d=max(d,ball(p,.553,.058,-.195,.096));
  d=max(d,ball(p,.582,.131,-.25,.076));
  d=max(d,ball(p,.724,.05,-.157,.107));
  return d;
}
fn density(p:vec3f) -> f32 {
  let s=smoothstep(-.31,.29,p.z);
  let q=p*vec3f(9.,12.,9.);
  let billow=noise(q)+.49*noise(q*2.04+4.)+.25*noise(q*4.21)+.129*noise(q*8.44+2.)+.065*noise(q*17.2)+.032*noise(q*35.);
  return shape(p)+(.076+.154*s)*billow+.17*s*noise(q*.54);
}
fn illuminate(p:vec3f,d:f32,direction:vec3f) -> vec3f {
  let s=mix(.7,1.7,smoothstep(-.27,.3,p.z));
  let L=normalize(direction)*s;
  let fine=clamp(.5+(d-density(p+.006*L))/(.022*s),0.,1.);
  let broad=clamp(.5+(d-density(p+.021*L))/(.058*s),0.,1.);
  let a=density(p+.048*L);
  let b=density(p+.105*L);
  let c=density(p+.202*L);
  let edge=1.-smoothstep(-.004,.039,a*.72+b*.28);
  let sun=edge*(1.-smoothstep(-.012,.055,b*.56+c*.44));
  let light=clamp(.17*fine+.29*broad+.18*edge+.49*sun-.143-.29*max(0.,p.z+.14),0.,1.);
  return vec3f(light,sun,p.z+.34);
}
@compute @workgroup_size(8,8) fn build(@builtin(global_invocation_id) tid: vec3u) {
  let uv=(vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap));
  let xy=vec2f((uv.x-.5)*1.5707963,uv.y-.62);
  var result=vec4f(0.);
  var noon=vec3f(0.);
  if (xy.y<.29) {
    let jitter=fract(52.982*fract(dot(vec2f(tid.xy),vec2f(.06711,.00583))));
    var z=clamp(-xy.y*2.5+.09,-.09,.52)+jitter*.004;
    for (var j=0; j<135; j++) {
      let p=vec3f(xy,z);
      let d=density(p);
      let scale=1.+smoothstep(-.28,.45,z);
      if (d>0.) {
        let weight=smoothstep(0.,.006*scale,d)*(1.-result.a);
        result+=vec4f(illuminate(p,d,vec3f(.32-p.x,.022-.22*p.y,-.208)),1.)*weight;
        noon+=illuminate(p,d,vec3f(.3-p.x,.369-.53*p.y,-.315))*weight;
      }
      z-=clamp(-d*.35,.0016*scale,.016*scale);
      if (z < -.39 || result.a>.995) {break;}
    }
  }
  textureStore(skyMap,tid.xy,0,result);
  textureStore(skyMap,tid.xy,1,vec4f(noon,result.a));
}

// Plan view for steep camera angles. Unlike the skyline this is an unbroken
// deck, traced from above.
fn deck(p: vec3f) -> f32 {
  let q=p*vec3f(32.,32.,29.);
  return -p.z+.075*(.73*noise(q*.51)+noise(q)+.57*noise(q*2.12)+.285*noise(q*4.32)+.144*noise(q*8.56));
}
@compute @workgroup_size(8,8) fn overhead(@builtin(global_invocation_id) tid: vec3u) {
  let uv=(vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap));
  var z=.168;
  var b=vec4f(0.);
  var noon=vec3f(0.);
  for(var i=0; i<75; i++) {
    let p=vec3f(uv*1.6,z);
    let d=deck(p);
    if (d>0.) {
      let weight=smoothstep(0.,.008,d)*(1.-b.a);
      b+=vec4f(deckLight(p,d,vec3f(-.96,.3,.14)),1.)*weight;
      noon+=deckLight(p,d,vec3f(-.68,.45,.55))*weight;
    }
    if (b.a>.995) {break;}
    z-=max(.0024,-.275*d);
  }
  textureStore(skyMap,tid.xy,0,b);
  textureStore(skyMap,tid.xy,1,vec4f(noon,b.a));
}
fn deckLight(p:vec3f,d:f32,L:vec3f) -> vec3f {
  let diff=smoothstep(-.024,.032,d-deck(p+L*.022));
  let sun=1.-smoothstep(-.046,.05,deck(p+L*.056));
  let ambient=smoothstep(-.035,.057,p.z);
  let l=clamp(.24*diff+.33*sun+.59*ambient-.136,0.,1.);
  return vec3f(l,sun,.55-.23*ambient);
}
`;async function G(e){let t=e.createShaderModule({code:W}),n=n=>e.createComputePipelineAsync({layout:`auto`,compute:{module:t,entryPoint:n}}),[r,i]=await Promise.all([n(`build`),n(`overhead`)]),a=e.createTexture({dimension:`3d`,size:[128,128,128],format:`r8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),o=new Uint8Array(128**3),s=4312;for(let e=0;e<o.length;e++)s=Math.imul(1664525,s)+0x3c6ef35f>>>0,o[e]=s>>>24;e.queue.writeTexture({texture:a},o,{bytesPerRow:128,rowsPerImage:128},[128,128,128]);let c=e.createSampler({minFilter:`linear`,magFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`});function l(t,n,r){let i=e.createTexture({size:[n,r,2],format:`rgba8unorm`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),o=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:a.createView()},{binding:1,resource:c},{binding:2,resource:i.createView()}]}),s=e.createCommandEncoder(),l=s.beginComputePass();return l.setPipeline(t),l.setBindGroup(0,o),l.dispatchWorkgroups(n/8,r/8),l.end(),e.queue.submit([s.finish()]),i.createView()}return[l(r,3072,2048),c,a.createView(),l(i,1792,1792)]}var K=`struct Globals {
  vp: mat4x4f, inv: mat4x4f, light: mat4x4f,
  eye: vec3f, time: f32, sun: vec3f, original: f32, key: vec3f, yaw: f32, portrait: f32, noon: f32, stage: f32,
}
@group(0) @binding(0) var<uniform> g: Globals;
`,q=`@group(0) @binding(1) var depths: texture_depth_2d;
@group(0) @binding(2) var pcf: sampler_comparison;

struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) p: vec3f,
  @location(1) n: vec4f,
  @location(2) color: vec4f,
}
@vertex fn shadow(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return g.light * vec4f(p,1);
}
@vertex fn house(@location(0) p: vec3f,@location(1) n: vec4f,@location(2) c: vec4f) -> Vertex {
  var q=p;
  if (c.a*255.>19.) {
    let breeze=sin(4.*p.z+2.*p.y-g.time*1.47)+.46*sin(8.*p.x+g.time*2.32);
    q+=vec3f(.003,.003,-.007)*breeze*c.g;
  }
  return Vertex(g.vp*vec4f(q,1),q,n,c);
}
fn visibility(p: vec3f, bias:f32) -> f32 {
  let q = (g.light*vec4f(p,1)).xyz;
  let uv = q.xy*vec2f(.5,-.5)+.5;
  var v=0.;
  for (var i=0; i<4; i++) {
    let d=vec2f(f32(i&1),f32(i>>1))-.5;
    v += textureSampleCompareLevel(depths,pcf,uv+d*.00055,q.z-bias);
  }
  return v*.25;
}
// Surface codes follow the stroke groups in house.ts.
fn daylight(f:Vertex, id:i32, surface:i32, c:vec3f, lit:f32, rim:f32) -> vec3f {
  let p=f.p;
  let v=f.color.rgb;
  let up=abs(f.n.y);
  let ambient=.78+.21*smoothstep(-.2,1.1,p.y)+.115*up;
  if (id>=20 || surface==4) {
    // A blue-green interior to each tuft, with sun coming through leaf tips.
    let t=select(.22*v.r+.37*v.g+.41*v.b,c.g+.16,surface==4);
    let green=mix(vec3f(.012,.162,.226),vec3f(.107,.59,.367),t*t);
    let gold=mix(vec3f(.107,.326,.027),vec3f(.806,.69,.045),smoothstep(.25,.87,t));
    if (id==21) {
      return mix(vec3f(1.,.132,.204),vec3f(1.32,1.02,.485),v.r)*(.65+.4*lit+.25*v.g);
    }
    return green*ambient+lit*gold+rim*vec3f(.27,.242,.1);
  }
  if (id==10) {
    // Glazing picks up the blue sky, with a sliver of cloud reflection.
    let h=select((p.y-.16)*4.,(p.y-.61)*4.5,p.y>.5);
    let s=select(p.x,p.z,p.x>.36 && p.z<.6);
    let stripe=fract(h*.72+s*2.21+dot(normalize(g.eye-p),vec3f(.19,0.,-.25)));
    var glass=mix(vec3f(.067,.178,.282),vec3f(.267,.711,.911),smoothstep(0.,.96,h));
    glass+=vec3f(.35,.372,.361)*(1.-smoothstep(.025,.063,abs(stripe-.656)));
    glass+=.046*sin(108.*s+1.);
    if (p.x>.63 && p.y>.54) {
      let bar=min(abs(p.z-.377),abs(p.y-.744));
      glass=mix(vec3f(.243,.175,.189),glass,smoothstep(.004,.007,bar));
    }
    return glass;
  }
  if (id==11) {return vec3f(.878,.334,.147)*(.65+.38*lit);}
  if (id==12) {return vec3f(.19,.557,.792)*(.67+.4*lit);}
  if (id==16) {return vec3f(.139,.15,.207);}
  if (id==17) {return vec3f(.82,.907,1.)*(.67+.43*lit);}
  if (id>0) {return c*vec3f(.753,.704,.551)+.11;}

  // Restore daylight pigments from the hand-painted strokes rather than
  // washing out the whole model with a screen-space exposure change.
  let value=dot(c,vec3f(.3,.5,.2));
  var albedo=c*vec3f(1.34,1.17,.99);
  if (surface==1) {albedo=vec3f(1.,.926,.766)*(.378+1.34*value);}
  if (surface==2) {albedo=vec3f(.317,.665,.783)*(.165+1.33*value);}
  if (surface==3) {albedo=vec3f(.982,.387,.198)*(.094+1.65*value);}
  if (surface==5) {albedo=vec3f(.954,.72,.49)*(.115+1.34*value);}
  if (surface==6) {albedo=vec3f(.888,.473,.212)*(.136+1.23*value);}
  let sky=vec3f(.49,.638,.884)*ambient;
  let sun=select(vec3f(.822,.666,.409),vec3f(.524,.435,.252),surface==1)*lit;
  var col=albedo*(sky+sun)+vec3f(.011,.043,.097);
  col+=rim*vec3f(.326,.306,.234)*select(1.,.25,surface==1);
  col+=vec3f(.134,.191,.236)*smoothstep(.065,1.49,-p.y);
  return col;
}
@fragment fn paint(f: Vertex) -> @location(0) vec4f {
  let c=pow(f.color.rgb,vec3f(.4545));
  let id=i32(round(f.color.a*255.));
  let V=normalize(g.eye-f.p);
  let N=f.n.xyz/max(length(f.n.xyz),.001);
  if (g.original>0.) {return vec4f(c,1./f.clip.w);}
  let p=f.p;
  if (p.x < -.29 && p.y < -.32 && id==0) {discard;} // satellite panel behind the island
  let staged=g.stage>.5;
  if (staged && g.stage<2.5) {
    let Nf=select(-N,N,dot(N,V)>=0.);
    let studioKey=normalize(vec3f(.62,.64,-.45));
    let ndl=max(dot(Nf,studioKey),0.);
    if (g.stage<1.5) {
      let rim=smoothstep(.55,.95,1.-abs(dot(Nf,V)))*(.4+.6*max(Nf.y,0.));
      let clay=vec3f(.86,.855,.84)*(.22+.78*ndl)+vec3f(.10,.105,.12)*max(Nf.y,0.)+vec3f(.20,.195,.19)*rim;
      return vec4f(clay,1./f.clip.w);
    }
    let rim=smoothstep(.66,.96,1.-abs(dot(Nf,V)));
    let base=select(c,clamp(c,vec3f(0.),vec3f(1.)),id>0);
    let flatLit=base*(vec3f(.45,.46,.50)+vec3f(.57,.55,.51)*ndl)+base*vec3f(.08,.10,.16)*max(Nf.y,0.)+base*.08*rim;
    return vec4f(flatLit,1./f.clip.w);
  }
  let nl=abs(dot(N,g.key));
  // A thicker shadow bias lets the painted clapboards read as one wall
  // rather than outlining every stroke in white under the high sun.
  let surface=i32(round(f.n.w*127.));
  let wall=g.noon>0. && (surface==1 || surface==5);
  let diffuse=.25+.55*smoothstep(.16,.38,nl)+.2*smoothstep(.7,.77,nl);
  let lit=visibility(p,select(.00048,.0039,wall))*select(diffuse,.58+.33*diffuse,wall);
  let rim=pow(1.-min(abs(dot(N,V)),1.),4.)*lit;
  if (g.noon>0.) {return vec4f(daylight(f,id,surface,c,lit,rim),1./f.clip.w);}
  let ambient=.56+.34*smoothstep(-.12,1.26,p.y)+.17*abs(N.y);
  var col=c*vec3f(.65,.92,1.185)*ambient+vec3f(.017,.032,.088);
  col+=lit*(c*vec3f(.91,.48,.22)+vec3f(.154,.076,.035))+rim*vec3f(.54,.26,.07);
  let warm=exp(-7.*distance(p,vec3f(.62,.284,-.2)))+.7*exp(-8.*distance(p,vec3f(.64,.7,.39)))+.7*exp(-9.*distance(p,vec3f(.54,.68,.71)));
  col+=vec3f(1.,.37,.072)*warm;
  if (id>=20) {
    let v=f.color.rgb;
    let light=clamp(.25*v.r+.28*v.g+.43*v.b-.15,.0,1.);
    col=mix(vec3f(.02,.048,.16),vec3f(.069,.398,.39),light*light*1.7);
    col+=vec3f(.09,.081,.16)*max(0.,p.y)+vec3f(.031,.037,.072);
    col+=lit*mix(vec3f(.38,.29,.12),vec3f(1.08,.73,.092),smoothstep(.32,.65,light));
    if (id==21) { col=mix(vec3f(1.14,.24,.27),vec3f(1.22,.95,.55),v.r)*(.56+v.g*.53); }
  } else if (id>0) {
    col=c*vec3f(1.96,1.2,.74);
    if (id==10) {
      let height=select((p.y-.16)*4.,(p.y-.61)*4.5,p.y>.5);
      col=mix(vec3f(1.18,.37,.074),vec3f(1.75,1.08,.59),smoothstep(0.,.94,height));
      col*=.95+.05*sin(p.z*112.+1.);
      if (p.x>.63 && p.y>.54) {
        let bar=min(abs(p.z-.377),abs(p.y-.744));
        col=mix(vec3f(.54,.207,.145),col,smoothstep(.004,.007,bar));
      }
    }
    if (id==11 || id==12) {col=vec3f(1.65,.47,.093);}
    if (id==16) {col=vec3f(.107,.071,.132);}
    if (id==17) {col=vec3f(3.6,1.26,.25);}
  }
  // Peach light scattered up from the cloud deck, strongest at the tip.
  if (!staged || g.stage>3.5) {
    col+=vec3f(.145,.078,.126)*smoothstep(.19,1.56,-p.y);
  }
  return vec4f(col,1./f.clip.w);
}

struct Spark {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) light: f32,
}
@vertex fn mote(@builtin(vertex_index) vertex:u32,@builtin(instance_index) instance:u32) -> Spark {
  let id=f32(instance)+1.;
  let seed=fract(vec4f(.38197,.197491,.64928,.431113)*id);
  let t=g.time*(.36+seed.w*.21);
  let a=seed.x*6.283185+.13*t;
  let r=.78+1.61*seed.y*seed.y;
  let p=vec3f(cos(a)*r,-.24+.19*sin(1.17*t+id)+2.2*(seed.z-.5),sin(a)*r);
  let q=g.vp*vec4f(p,1.);
  let xy=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(1,1),vec2f(-1,-1),vec2f(1,1),vec2f(-1,1))[vertex];
  let offset=(.019+.026*seed.w)*xy*vec2f(length(vec3f(g.vp[0].x,g.vp[1].x,g.vp[2].x)),length(vec3f(g.vp[0].y,g.vp[1].y,g.vp[2].y)));
  let light=smoothstep(-.38,1.,sin(2.6*t+id*13.))*smoothstep(.5,2.,q.w);
  return Spark(q+vec4f(offset,0,0),xy,light);
}
@fragment fn pollen(i:Spark) -> @location(0) vec4f {
  let r=length(i.uv);
  let f=(1.25*exp(-113.*r*r)+.35*exp(-4.5*r))*i.light;
  return vec4f(vec3f(1.5,.88,.31)*f,0.);
}

struct Screen { @builtin(position) clip: vec4f, @location(0) ray: vec3f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Screen {
  let q=vec2f(f32((i<<1)&2),f32(i&2))*2.-1.;
  let p=g.inv*vec4f(q,1,1);
  return Screen(vec4f(q,1,1),p.xyz-g.eye*p.w);
}

`,J=`@group(0) @binding(1) var clouds: texture_2d_array<f32>;
@group(0) @binding(2) var repeat: sampler;
@group(0) @binding(3) var wind: texture_3d<f32>;

@group(0) @binding(4) var floorMap: texture_2d_array<f32>;

fn noise(q: vec2f) -> f32 {return textureSampleLevel(wind,repeat,vec3f(q,.5)/128.,0.).x-.5;}
fn cirrus(p: vec2f) -> f32 {
  let angle=(p.x+.785398)*4.;
  var q=vec2f(p.x-.003*g.time,p.y-.034*sin(3.*p.x)+.027*(1.+cos(angle)))*vec2f(6.,47.);
  q.y+=noise(q*.34)*.53;
  let d=noise(q)+.56*noise(q*2.2)+.28*noise(q*4.4)+.18*noise(q*9.1)+.1*noise(q*18.);
  return smoothstep(.08,.61,d);
}
// The same lobes keep their shape across the switch. Let the sunlit tops
// go warm white but hold onto the cool, saturated shadows between them.
fn noonCloud(q:vec3f, y:f32, r:f32) -> vec3f {
  let far=1.-smoothstep(.045,.68,q.b);
  let l=q.r-.217*smoothstep(.045,.353,-y);
  let dark=mix(vec3f(.105,.265,.576),vec3f(.293,.506,.817),far);
  var c=mix(dark,vec3f(.394,.613,.895),smoothstep(-.085,.443,l));
  c=mix(c,vec3f(.686,.816,.979),smoothstep(.35,.705,l));
  c=mix(c,vec3f(1.001,1.013,1.028),smoothstep(.63,.887,l));
  c+=vec3f(.169,.136,.094)*smoothstep(.883,1.,l);
  c+=vec3f(.048,.069,.085)*far*exp(-abs(y+.05)*9.);
  return c+vec3f(.084,.08,.048)*exp(-r*4.)*q.g;
}
fn cloudColor(q: vec3f, y:f32, r:f32) -> vec3f {
  if (g.noon>0.) {return noonCloud(q,y,r);}
  let l=q.r-.258*smoothstep(.057,.34,-y);
  let far=1.-smoothstep(.04,.68,q.b);
  let proximity=exp(-r*4.);
  let lo=mix(vec3f(.073,.115,.39),vec3f(.37,.365,.69),far);
  var c=mix(lo,vec3f(.44,.41,.735),smoothstep(-.285,.424,l));
  c=mix(c,vec3f(.83,.475,.605),smoothstep(.33,.69,l));
  c=mix(c,vec3f(1.046,.676,.46),smoothstep(.63,.84,l));
  c=mix(c,vec3f(1.15,.985,.76),smoothstep(.8,.96,l));
  c+=vec3f(.6,.229,.03)*proximity*(.5+q.g*.63);
  c+=vec3f(.19,.092,.025)*far*far*exp(-abs(y+.05)*9.);
  return c*mix(vec3f(1.),vec3f(.6,.76,.98),smoothstep(.154,.36,-y)*(1.-l*.65));
}
fn bank(u: vec2f) -> vec4f {
  // Overlap the ends rather than mirroring the cloud silhouette.
  let x=fract((u.x-.1)*1.25)*.8+.1;
  let layer=i32(g.noon);
  let t=textureSampleLevel(clouds,repeat,vec2f(x,u.y),layer,0.);
  let left=textureSampleLevel(clouds,repeat,vec2f(clamp(x-.8,.001,.999),u.y),layer,0.);
  let right=textureSampleLevel(clouds,repeat,vec2f(clamp(x+.8,.001,.999),u.y),layer,0.);
  let a=mix(t,right,.5*(1.-smoothstep(.1,.197,x)));
  let b=mix(a,left,.5*smoothstep(.803,.9,x));
  return b*(1.+.98*(1.-b.a));
}
fn hash(p:vec2f) -> f32 {
  var a=fract(p.xyx*vec3f(.1031,.103,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
fn stars(p:vec2f,scale:f32) -> vec3f {
  let q=p*scale;
  let id=floor(q);
  let h=hash(id);
  let t=fract(q)-.18-.64*vec2f(hash(id+13.),hash(id-51.4));
  let d=length(t)/scale;
  let w=(.51+.49*h)*(.83+.17*cos(g.time*(.5+2.*h)+h*67.));
  var b=smoothstep(.64,1.,h)*exp(-d*2260.)*1.47;
  if (h>.979 && scale<60.) {
    b+=.4*exp(-d*380.)+1.18*exp(-min(abs(t.x),abs(t.y))*96.-d*310.);
  }
  return mix(vec3f(.39,.83,1.5),vec3f(1.2,.87,.54),hash(id+2.))*b*w;
}
// The dust and ion tails diverge with distance. Work in angular space so
// that the streaks don't rotate with the screen or stretch on wide displays.
fn meteor(p:vec2f) -> vec3f {
  let offset=sin(g.time*.037)*.016;
  let a=p-vec2f(.23-offset,.173-offset*.505)+g.portrait*vec2f(.125,-.155);
  let t=a.x;
  let y=a.y-.504*t+.32*t*t;
  let r=length(a);
  let core=vec3f(.52,.91,1.5);
  let rose=vec3f(1.,.16,.48);
  let tail=max(0.,t);
  var c=core*(1.87*exp(-r*434.)+.42*exp(-r*76.));
  c+=vec3f(.88,1.,1.3)*exp(-min(abs(a.x),abs(a.y))*2160.-r*124.);
  if (t>0. && t<.61 && abs(y)<.1) {
    let w=.00073+.016*t;
    let j=noise(vec2f(t*97.,y*1183.+g.time*.32));
    let glow=exp(-abs(y)/(w*5.));
    var ice=core*(1.45*exp(-abs(y)/w)+glow*(.39+.23*j));
    let pink=y+.002+.076*t+.0007*j;
    ice+=rose*(.84*exp(-abs(pink)/(.00062+t*.008))+.39*exp(-abs(pink)/(.003+t*.034)));
    ice+=vec3f(.22,.49,.85)*exp(-abs(y-.058*t-.003)/.00039);
    ice+=vec3f(.96,.53,.92)*exp(-abs(y+.024*t+.001)/.00048);
    c+=ice*(1.-smoothstep(.03,.56,t));
    c+=stars(vec2f(t,y)*1.3,170.)*glow*(1.-smoothstep(.1,.5,tail));
  }
  let chip=a-vec2f(.023,-.012);
  c+=rose*(1.5*exp(-length(chip)*540.)+smoothstep(0.,.002,chip.x)*exp(-abs(chip.y-chip.x*.31)*1770.-abs(chip.x)*17.));
  return c;
}
fn atmosphere(p:vec2f,r:f32,glow:f32) -> vec3f {
  let x=p.x;
  let y=p.y;
  let wisps=mix(cirrus(p),cirrus(p-vec2f(6.283185,0.)),smoothstep(2.65,3.14,x));
  if (g.noon>0.) {
    var c=mix(vec3f(.77,.928,1.058),vec3f(.046,.646,.969),smoothstep(-.102,.102,y));
    c=mix(c,vec3f(.022,.309,.797),smoothstep(.053,.276,y));
    c=mix(c,vec3f(.038,.255,.74),smoothstep(.224,.51,y));
    let haze=wisps*smoothstep(-.035,.083,y)*(1.-smoothstep(.15,.294+.119*g.portrait,y));
    return mix(c,vec3f(.924,1.,1.11),haze*.53)+vec3f(.21,.155,.074)*glow;
  }
  var c=mix(vec3f(.93,.44,.37),vec3f(1.,.582,.347),smoothstep(-.08,.014,y));
  c=mix(c,vec3f(.24,.7,.955),smoothstep(.005,.098,y));
  c=mix(c,vec3f(.025,.258,.68),smoothstep(.066,.195,y));
  c=mix(c,vec3f(.012,.024,.21),smoothstep(.146,.293,y));
  c+=vec3f(.24,.15,.092)*glow;
  c=mix(c,vec3f(.472,.354,.68),smoothstep(.38,1.6,r)*(1.-smoothstep(-.09,.094,y))*.78);
  if (y>.067 && (g.stage<.5 || g.stage>3.5)) {
    let twinkle=stars(p,31.)+stars(p,89.)*.61;
    c+=twinkle*smoothstep(.068,.235,y)+meteor(p);
  }
  let haze=wisps*smoothstep(-.05,.04,y)*(1.-smoothstep(.11,.25,y));
  return mix(c,vec3f(1.2,.67,.57),haze*.68);
}
@fragment fn sky(f: Screen) -> @location(0) vec4f {
  if (g.original>0.) {return vec4f(.48,.52,.59,20);}
  let d=normalize(f.ray);
  if (g.stage>.5 && g.stage<2.5) {
    return vec4f(mix(vec3f(.92,.92,.92),vec3f(.43,.46,.51),smoothstep(-.45,.55,d.y)),20.);
  }
  let r=distance(g.sun,d);
  let y=asin(d.y);
  let theta=g.yaw-atan2(-d.x,-d.z);
  let x=atan2(sin(theta),cos(theta));
  let glow=exp(-r*4.5);
  let noon=g.noon>0.;
  var c=atmosphere(vec2f(x,y),r,glow);
  let uv=vec2f(x/1.5707963+.5-.012*sin(g.time*.043),clamp(y+.62,.002,.998));
  // Successively smaller banks fill the valley at the horizon.
  let air=select(mix(vec3f(.626,.483,.744),vec3f(1.,.616,.47),exp(-r*1.45)),vec3f(.744,.906,1.03),noon);
  c=mix(c,air,.76*smoothstep(.04,.1,-y));
  if (g.stage<.5 || g.stage>3.5) {
    for (var i=0; i<2; i++) {
      let k=select(3.,7.4,i==0);
      let farUV=vec2f(uv.x*k+.212,clamp((y+.053)*k+.64,.003,.998));
      let b=bank(farUV);
      let shade=select(vec3f(.46,.4,.7),vec3f(.48,.684,.9),noon);
      let white=select(vec3f(1.09,.735,.56),vec3f(1.157,1.158,1.144),noon);
      let tint=mix(shade,white,smoothstep(.18,.93,b.r));
      let fog=exp(-abs(y+.056)*13.);
      let color=mix(tint,air,.47+.4*fog)+select(vec3f(.48,.212,.103),vec3f(.16,.133,.055),noon)*glow;
      c=mix(c,color,b.a*smoothstep(.027,.07,-y));
    }
    let q=bank(uv);
    let tint=cloudColor(q.rgb/max(.001,q.a),y,r);
    let mist=.29*exp(-abs(y+.075)*14.)*(1.-smoothstep(.06,.33,q.b));
    c=mix(c,mix(tint,air,mist),q.a);
    if (y < -.235) {
      // Below the horizon transition from cylindrical to a downward projection.
      let s=vec2f(sin(g.yaw),cos(g.yaw));
      let top=vec2f(dot(d.xz,s),dot(d.xz,vec2f(s.y,-s.x)));
      let low=textureSampleLevel(floorMap,repeat,.5+top*.116/max(-d.y,.236),i32(g.noon),0.);
      let deck=cloudColor(low.rgb,-.31,r);
      let base=select(deck*vec3f(.75,.84,.96)+vec3f(.024,.04,.125),deck+vec3f(.063,.074,.081),noon);
      let valley=1.-smoothstep(.04,.33,q.r);
      c=mix(c,base,smoothstep(.235,.46,-y+valley*.061));
    }
  }
  if (noon) {
    c+=vec3f(.935,.933,1.)*(.345*exp(-13.*r)+.743*exp(-54.*r));
    c+=vec3f(1.64,1.61,1.45)*(1.-smoothstep(.014,.015,r));
  } else {
    c+=vec3f(1.,.56,.212)*(.254*exp(-11.*r)+.56*exp(-45.*r))+vec3f(1.6,1.6,1.3)*(1.-smoothstep(.0155,.0165,r));
  }
  return vec4f(c,20);
}
`,ee=`struct Screen { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Screen {
  let p=vec2f(f32((i<<1)&2),f32(i&2));
  return Screen(vec4f(p*2.-1.,0,1),vec2f(p.x,1.-p.y));
}

// The scene stores paint-space radiance (unclamped) and axial distance.
// Downsampled highlights carry a fourth channel for light-shaft occlusion.
@group(0) @binding(0) var filterSampler: sampler;
@group(0) @binding(1) var inputTex: texture_2d<f32>;
@fragment fn bright(f: Screen) -> @location(0) vec4f {
  let pixel=1./vec2f(textureDimensions(inputTex));
  var b=vec4f(0.);
  for (var i=0; i<4; i++) {
    let offset=vec2f(f32(i&1),f32(i>>1))*2.-1.;
    let c=textureSampleLevel(inputTex,filterSampler,f.uv+offset*pixel,0.);
    let peak=max(c.r,max(c.g,c.b));
    let sky=smoothstep(17.,20.,c.a);
    let energy=max(peak-.87,0.)*mix(1.36,.164,sky);
    b+=vec4f(c.rgb*energy,sky*smoothstep(.54,1.1,c.g));
  }
  return .25*b;
}
@fragment fn blur(f: Screen) -> @location(0) vec4f {
  let step=1.62/vec2f(textureDimensions(inputTex));
  var b=vec4f(0.);
  for (var j=-2;j<=2;j++) {
    for (var i=-2;i<=2;i++) {
      let w=f32((3-abs(i))*(3-abs(j)));
      b+=w*textureSampleLevel(inputTex,filterSampler,f.uv+vec2f(f32(i),f32(j))*step,0.);
    }
  }
  return b/81.;
}

@group(0) @binding(1) var image: texture_2d<f32>;
@group(0) @binding(2) var linear: sampler;
@group(0) @binding(3) var small: texture_2d<f32>;
@group(0) @binding(4) var medium: texture_2d<f32>;
@group(0) @binding(5) var large: texture_2d<f32>;

fn soft(t:texture_2d<f32>,uv:vec2f) -> vec3f {
  let s=.86/vec2f(textureDimensions(t));
  let d=vec2f(s.x,-s.y);
  return (textureSampleLevel(t,linear,uv+s,0.).rgb+textureSampleLevel(t,linear,uv-s,0.).rgb+
    textureSampleLevel(t,linear,uv+d,0.).rgb+textureSampleLevel(t,linear,uv-d,0.).rgb)*.25;
}
fn ink(uv:vec2f,pixel:vec2f,z:f32) -> f32 {
  var ao=0.;
  var line=0.;
  for (var i=0; i<10; i++) {
    let a=2.4*f32(i);
    let direction=vec2f(cos(a),sin(a))*pixel;
    let r=1.25+f32(i*i)*.178;
    let h=z-textureSampleLevel(image,linear,uv+r*direction,0.).a;
    ao+=smoothstep(.007,.068,h)*(1.-smoothstep(.25,.83,h));
    if (i<5) {
      let e=textureSampleLevel(image,linear,uv+direction,0.).a-z;
      line+=smoothstep(.045,.19,e);
    }
  }
  return min(.44,.047*ao+.058*line);
}
fn glare(uv:vec2f,aspect:vec2f,jitter:f32) -> vec3f {
  let sun=g.vp*vec4f(g.sun,0.);
  if (sun.w < .1) {return vec3f(0.);}
  let src=sun.xy/sun.w*vec2f(.5,-.5)+.5;
  let d=(uv-src)*aspect;
  let r=length(d);
  let visible=textureSampleLevel(small,linear,src,0.).a;
  var sum=0.;
  for (var i=0; i<20; i++) {
    let t=(f32(i)+jitter)*.044;
    sum+=textureSampleLevel(small,linear,mix(uv,src,t),0.).a;
  }
  let shaft=max(0.,sum*.05-.19)*exp(-r*2.22);
  let beam=exp(-abs(d.y)*390.-abs(d.x)*6.);
  let burst=pow(abs(cos(atan2(d.y,d.x)*5.+.02)),52.)*exp(-r*21.);
  var light=vec3f(1.,.63,.26)*(.13*shaft+.18*beam+.68*burst+.078*exp(-5.*r));
  if (g.noon>0.) {
    let ring=exp(-abs(r-.139)*204.);
    light=vec3f(.968,1.,1.07)*(.05*shaft+.138*beam+.49*burst+.056*exp(-6.*r))
         +vec3f(.028,.031,.052)*ring;
  }
  let axis=(src-.5)*aspect;
  let ghost=vec3f(.038,.15,.159)*exp(-34.*length(d+axis*1.47))+
    vec3f(.25,.089,.046)*exp(-58.*length(d+axis*1.26))+
    vec3f(.1,.18,.21)*exp(-185.*length(d+axis*1.85));
  return (light+ghost)*visible*(1.-smoothstep(.44,.66,max(abs(src.x-.5),abs(src.y-.5))));
}
@fragment fn finish(f:Screen) -> @location(0) vec4f {
  let uv=f.uv;
  let size=vec2f(textureDimensions(image));
  let s=textureSampleLevel(image,linear,uv,0.);
  if (g.original>0. || (g.stage>.5 && g.stage<4.5)) {return vec4f(s.rgb,1.);}
  let rand=fract(52.982*fract(dot(f.clip.xy,vec2f(.06711056,.00583715))));
  var c=s.rgb;
  if (s.a<17.) { c*=1.-ink(uv,1./size,s.a); }
  let bloom=.21*soft(small,uv)+.38*soft(medium,uv)+.51*soft(large,uv);
  c+=bloom*select(vec3f(.83,.61,.54),vec3f(.394,.511,.633),g.noon>0.);
  c+=glare(uv,vec2f(size.x/size.y,1.),rand);
  c=(c-.37)*1.069+.37;
  c*=1.-.32*dot(uv-.5,uv-.5);
  // Smooth shoulder for bright clouds without crushing the saturated shadows.
  let knee=vec3f(.813);
  c=min(knee,c)+.22*(1.-exp(-max(c-knee,vec3f(0.))*4.75));
  c+=(rand-.5)*.014;
  return vec4f(c,1.);
}
`,Y=document.querySelector(`canvas`),te=document.querySelector(`output`),ne=document.querySelector(`#time`);function re(e){console.error(e),te.hidden=!1,te.textContent=String(e)}var ie=new URLSearchParams(location.search),X=Number(ie.get(`stage`)??0),ae={yaw:1.035,pitch:.018,distance:5.94},Z={...ae},oe=new Set,se=0,ce=0,Q=0,le=ie.has(`freeze`)||matchMedia(`(prefers-reduced-motion: reduce)`).matches,ue=!1,de=!0,$=!1;function fe(){$=!$,ue=!1,de=!0,ne.setAttribute(`aria-pressed`,String($)),ne.title=$?`切换到黄昏 (T)`:`切换到正午 (T)`}ne.onclick=e=>{fe(),e.detail>0&&ne.blur()};function pe(){Object.assign(Z,ae),se=0,ce=0,Q=0,de=!0}var me=(e,t,n)=>Math.min(n,Math.max(t,e));Y.onpointerdown=e=>Y.setPointerCapture(e.pointerId),Y.onpointermove=e=>{Y.hasPointerCapture(e.pointerId)&&(se=0,ce=0,Z.yaw-=e.movementX*.005,Z.pitch=me(Z.pitch+e.movementY*.004,-.75,.95),de=!0)},Y.onwheel=e=>{e.preventDefault();let t=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*400:e.deltaY;Q=me(Q+t*.0035,-1.2,1.2)},Y.ondblclick=pe;var he=new Set([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`]);window.onkeydown=e=>{e.ctrlKey||e.metaKey||e.altKey||(he.has(e.code)?(e.preventDefault(),oe.add(e.code)):e.repeat||(e.code===`KeyR`&&pe(),e.code===`KeyB`&&(ue=!ue),e.code===`KeyT`&&fe(),e.code===`Space`&&e.target!==ne&&(le=!le),de=!0))},window.onkeyup=e=>{oe.delete(e.code)},window.onblur=()=>{oe.clear()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&oe.clear()});async function ge(){let e=await navigator.gpu?.requestAdapter();if(!e)throw Error(`请使用支持 WebGPU 的浏览器打开 localhost 页面`);let t=await e.requestDevice();t.onuncapturederror=e=>re(e.error.message),t.lost.then(e=>re(`WebGPU 设备断开，请刷新页面。`+e.message));let n=Y.getContext(`webgpu`),r=navigator.gpu.getPreferredCanvasFormat();n.configure({device:t,format:r,alphaMode:`opaque`});let i=U(t),a=t.createBuffer({size:256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),o=t.createSampler({magFilter:`linear`,minFilter:`linear`}),s=t.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),c=`rgba16float`,l=t.createShaderModule({code:K+q+J}),u=t.createShaderModule({code:K+ee});function d(e,n,i=!1){let a=e===`house`||e===`shadow`,o=i?u:l,s={srcFactor:`one`,dstFactor:`one`},d=e===`mote`?{color:s,alpha:s}:void 0;return t.createRenderPipelineAsync({label:n??e,layout:`auto`,vertex:{module:o,entryPoint:e,buffers:a?[H]:[]},fragment:n?{module:o,entryPoint:n,targets:[{format:n===`finish`?r:c,blend:d}]}:void 0,depthStencil:i?void 0:{format:`depth32float`,depthCompare:`less-equal`,depthWriteEnabled:a},multisample:{count:i||!n?1:4}})}let[f,p,m,h,g,_,v,y,b]=await Promise.all([d(`shadow`),d(`house`,`paint`),d(`quad`,`sky`),d(`quad`,`finish`,!0),d(`quad`,`bright`,!0),d(`quad`,`blur`,!0),d(`mote`,`pollen`),i,G(t)]);function x(e,...n){return t.createBindGroup({layout:e.getBindGroupLayout(0),entries:n.map((e,t)=>({resource:e,binding:t}))})}function S(e,n,r,i=1){return t.createTexture({size:[e,n],format:r,sampleCount:i,usage:GPUTextureUsage.RENDER_ATTACHMENT|(i===1?GPUTextureUsage.TEXTURE_BINDING:0)})}let w=S(3072,3072,`depth32float`),T={buffer:a},D=x(f,T),O=x(p,T,w.createView(),s),k=x(v,T),A=x(m,T,...b),j=[0,1,0];function M(e,t,n){return E.create(n*Math.sin(e)*Math.cos(t),n*Math.sin(t),n*Math.cos(e)*Math.cos(t))}let N=M(ae.yaw+Math.PI-.314,-.021,1),P=M(ae.yaw+Math.PI-1.21,.34,1),F=M(ae.yaw+1.02,1.025,1),I=new Float32Array(64);I[59]=ae.yaw,I[62]=X;let L;function R(e,t){let n=Math.min(.43,Math.atan(t*.742)-ae.pitch),r=$?M(ae.yaw+Math.PI-.283+.105*e,n,1):N;if(I.set(r,52),I[61]=Number($),L===$)return;let i=$?F:P,a=C.multiply(C.ortho(-2,2,-2,2,.1,8),C.lookAt(E.mulScalar(i,4),[0,0,0],j));I.set(a,32),I.set(i,56)}let z=[],B,V,W=0,ie=0,fe=0;function pe(e){requestAnimationFrame(pe);let r=ie?Math.min(.05,Math.max(0,(e-ie)*.001)):0;ie=e;let i=Number(oe.has(`ArrowRight`))-Number(oe.has(`ArrowLeft`)),s=Number(oe.has(`ArrowUp`))-Number(oe.has(`ArrowDown`));if(i||s||Math.abs(se)>1e-4||Math.abs(ce)>1e-4||Math.abs(Q)>1e-4){let e=1-Math.exp(-r*3.5);se+=(i*.17-se)*e,ce+=(s*.11-ce)*e,!i&&Math.abs(se)<1e-4&&(se=0),!s&&Math.abs(ce)<1e-4&&(ce=0),Z.yaw+=se*r;let t=me(Z.pitch+ce*r,-.75,.95);if((t===-.75||t===.95)&&(ce=0),Z.pitch=t,Math.abs(Q)>1e-4){let e=me(Z.distance*Math.exp(Q*r),2.2,10);(e===2.2||e===10)&&(Q=0),Z.distance=e,Q*=Math.exp(-r*4.5),Math.abs(Q)<1e-4&&(Q=0)}de=!0}let l=Math.min(devicePixelRatio,2400/Math.max(innerWidth,innerHeight)),u=Math.max(1,Math.round(innerWidth*l)),d=Math.max(1,Math.round(innerHeight*l));if(!z.length||Y.width!==u||Y.height!==d){Y.width=u,Y.height=d,z.forEach(e=>e.destroy()),z=[S(u,d,c,4),S(u,d,`depth32float`,4),S(u,d,c)];for(let e of[4,12,36])z.push(S(Math.ceil(u/e),Math.ceil(d/e),c));let[e,t,n,r]=z.slice(2).map(e=>e.createView());V=[x(g,o,e),x(_,o,t),x(_,o,n)],B=x(h,T,e,o,t,n,r),de=!0}if(!de&&(le||ue||e-W<32))return;!le&&!ue&&(fe+=Math.min(.05,(e-W)*.001)),W=e,de=!1;let b=u/d,N=[.04,.05,0],P=E.add(N,M(Z.yaw,Z.pitch,Z.distance)),F=.312*Math.max(1,1.125/b),H=C.perspective(2*Math.atan(F),b,.05,40);H[8]=me((b-.94)*.3,0,.23);let U=C.multiply(H,C.lookAt(P,N,j));I[60]=me((1.125-b)*2,0,1),R(I[60],F),I.set(U),I.set(C.inverse(U),16),I.set(P,48),I[51]=fe,I[55]=Number(ue),t.queue.writeBuffer(a,0,I);let G=t.createCommandEncoder(),K=X>=1&&X<=3;if(L!==$){let e=G.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:w.createView(),depthLoadOp:`clear`,depthClearValue:1,depthStoreOp:`store`}});e.setPipeline(f),e.setBindGroup(0,D),y(e,K),e.end(),L=$}let q=G.beginRenderPass({colorAttachments:[{view:z[0].createView(),resolveTarget:z[2].createView(),loadOp:`clear`,storeOp:`discard`}],depthStencilAttachment:{view:z[1].createView(),depthLoadOp:`clear`,depthClearValue:1,depthStoreOp:`discard`}});q.setPipeline(p),q.setBindGroup(0,O),y(q,ue||K),q.setPipeline(m),q.setBindGroup(0,A),q.draw(3),!ue&&!$&&(X===0||X>=4)&&(q.setPipeline(v),q.setBindGroup(0,k),q.draw(6,186)),q.end(),!ue&&(X===0||X>=5)&&V.forEach((e,t)=>{let n=G.beginRenderPass({colorAttachments:[{view:z[t+3].createView(),loadOp:`clear`,storeOp:`store`}]});n.setPipeline(t===0?g:_),n.setBindGroup(0,e),n.draw(3),n.end()});let J=G.beginRenderPass({colorAttachments:[{view:n.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});J.setPipeline(h),J.setBindGroup(0,B),J.draw(3),J.end(),t.queue.submit([G.finish()])}te.hidden=!0,ne.hidden=X>0,requestAnimationFrame(pe)}ge().catch(re);