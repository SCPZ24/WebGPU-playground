(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){return class extends e{constructor(...e){super(...e),t(this)}}}var t=e(Array,e=>e.fill(0)),n=1e-6;function r(e){function t(t=0,n=0){let r=new e(2);return t!==void 0&&(r[0]=t,n!==void 0&&(r[1]=n)),r}let r=t;function i(t,n,r){let i=r??new e(2);return i[0]=t,i[1]=n,i}function a(t,n){let r=n??new e(2);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r}function o(t,n){let r=n??new e(2);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r}function s(t,n){let r=n??new e(2);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r}function c(t,n=0,r=1,i){let a=i??new e(2);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a}function l(t,n,r){let i=r??new e(2);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i}function u(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a}function d(e,t){let n=e[0],r=e[1],i=t[0],a=t[1],o=Math.sqrt(n*n+r*r)*Math.sqrt(i*i+a*a),s=o&&E(e,t)/o;return Math.acos(s)}function f(t,n,r){let i=r??new e(2);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]}function g(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a}function _(t,n,r,i){let a=i??new e(2);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a}function v(t,n,r){let i=r??new e(2);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i}function y(t,n,r){let i=r??new e(2);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i}function b(t,n,r){let i=r??new e(2);return i[0]=t[0]*n,i[1]=t[1]*n,i}let x=b;function S(t,n,r){let i=r??new e(2);return i[0]=t[0]/n,i[1]=t[1]/n,i}function C(t,n){let r=n??new e(2);return r[0]=1/t[0],r[1]=1/t[1],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[0]*n[1]-t[1]*n[0];return i[0]=0,i[1]=0,i[2]=a,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]}function D(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}let O=D;function k(e){let t=e[0],n=e[1];return t*t+n*n}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1];return Math.sqrt(n*n+r*r)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}let P=N;function F(t,n){let r=n??new e(2),i=t[0],a=t[1],o=i*i+a*a,s=o>0?1/Math.sqrt(o):1;return r[0]=i*s,r[1]=a*s,r}function I(t,n){let r=n??new e(2);return r[0]=-t[0],r[1]=-t[1],r}function L(t,n){let r=n??new e(2);return r[0]=t[0],r[1]=t[1],r}let R=L;function z(t,n,r){let i=r??new e(2);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i}let B=z;function V(t,n,r){let i=r??new e(2);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i}let H=V;function U(t=1,n){let r=n??new e(2),i=Math.random()*2*Math.PI;return r[0]=Math.cos(i)*t,r[1]=Math.sin(i)*t,r}function W(t){let n=t??new e(2);return n[0]=0,n[1]=0,n}function G(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=a*n[0]+o*n[4]+n[12],i[1]=a*n[1]+o*n[5]+n[13],i}function K(t,n,r){let i=r??new e(2),a=t[0],o=t[1];return i[0]=n[0]*a+n[4]*o+n[8],i[1]=n[1]*a+n[5]*o+n[9],i}function q(t,n,r,i){let a=i??new e(2),o=t[0]-n[0],s=t[1]-n[1],c=Math.sin(r),l=Math.cos(r);return a[0]=o*l-s*c+n[0],a[1]=o*c+s*l+n[1],a}function J(t,n,r){let i=r??new e(2);return F(t,i),b(i,n,i)}function Y(t,n,r){let i=r??new e(2);return D(t)>n?J(t,n,i):L(t,i)}function X(t,n,r){return g(t,n,.5,r??new e(2))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat3:K,rotate:q,setLength:J,truncate:Y,midpoint:X}}var i=new Map;function a(e){let t=i.get(e);return t||(t=r(e),i.set(e,t)),t}function o(e){function t(t,n,r){let i=new e(3);return t!==void 0&&(i[0]=t,n!==void 0&&(i[1]=n,r!==void 0&&(i[2]=r))),i}let r=t;function i(t,n,r,i){let a=i??new e(3);return a[0]=t,a[1]=n,a[2]=r,a}function a(t,n){let r=n??new e(3);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r}function o(t,n){let r=n??new e(3);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r}function s(t,n){let r=n??new e(3);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r}function c(t,n=0,r=1,i){let a=i??new e(3);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a}function l(t,n,r){let i=r??new e(3);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i}function u(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a}function d(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt(n*n+r*r+i*i)*Math.sqrt(a*a+o*o+s*s),l=c&&E(e,t)/c;return Math.acos(l)}function f(t,n,r){let i=r??new e(3);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}function g(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a}function _(t,n,r,i){let a=i??new e(3);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a}function v(t,n,r){let i=r??new e(3);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i}function y(t,n,r){let i=r??new e(3);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i}function b(t,n,r){let i=r??new e(3);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i}let x=b;function S(t,n,r){let i=r??new e(3);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i}function C(t,n){let r=n??new e(3);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r}let w=C;function T(t,n,r){let i=r??new e(3),a=t[2]*n[0]-t[0]*n[2],o=t[0]*n[1]-t[1]*n[0];return i[0]=t[1]*n[2]-t[2]*n[1],i[1]=a,i[2]=o,i}function E(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function D(e){let t=e[0],n=e[1],r=e[2];return Math.sqrt(t*t+n*n+r*r)}let O=D;function k(e){let t=e[0],n=e[1],r=e[2];return t*t+n*n+r*r}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(n*n+r*r+i*i)}let M=j;function N(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2];return n*n+r*r+i*i}let P=N;function F(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=i*i+a*a+o*o,c=s>0?1/Math.sqrt(s):1;return r[0]=i*c,r[1]=a*c,r[2]=o*c,r}function I(t,n){let r=n??new e(3);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r}function L(t,n){let r=n??new e(3);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r}let R=L;function z(t,n,r){let i=r??new e(3);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i}let B=z;function V(t,n,r){let i=r??new e(3);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i}let H=V;function U(t=1,n){let r=n??new e(3),i=Math.random()*2*Math.PI,a=Math.random()*2-1,o=Math.sqrt(1-a*a)*t;return r[0]=Math.cos(i)*o,r[1]=Math.sin(i)*o,r[2]=a*t,r}function W(t){let n=t??new e(3);return n[0]=0,n[1]=0,n[2]=0,n}function G(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2],c=n[3]*a+n[7]*o+n[11]*s+n[15]||1;return i[0]=(n[0]*a+n[4]*o+n[8]*s+n[12])/c,i[1]=(n[1]*a+n[5]*o+n[9]*s+n[13])/c,i[2]=(n[2]*a+n[6]*o+n[10]*s+n[14])/c,i}function K(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function q(t,n,r){let i=r??new e(3),a=t[0],o=t[1],s=t[2];return i[0]=a*n[0]+o*n[4]+s*n[8],i[1]=a*n[1]+o*n[5]+s*n[9],i[2]=a*n[2]+o*n[6]+s*n[10],i}function J(t,n,r){let i=r??new e(3),a=n[0],o=n[1],s=n[2],c=n[3]*2,l=t[0],u=t[1],d=t[2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;return i[0]=l+f*c+(o*m-s*p)*2,i[1]=u+p*c+(s*f-a*m)*2,i[2]=d+m*c+(a*p-o*f)*2,i}function Y(t,n){let r=n??new e(3);return r[0]=t[12],r[1]=t[13],r[2]=t[14],r}function X(t,n,r){let i=r??new e(3),a=n*4;return i[0]=t[a+0],i[1]=t[a+1],i[2]=t[a+2],i}function Z(t,n){let r=n??new e(3),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function Q(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0],s[1]=o[1]*Math.cos(r)-o[2]*Math.sin(r),s[2]=o[1]*Math.sin(r)+o[2]*Math.cos(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function $(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[2]*Math.sin(r)+o[0]*Math.cos(r),s[1]=o[1],s[2]=o[2]*Math.cos(r)-o[0]*Math.sin(r),a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function ee(t,n,r,i){let a=i??new e(3),o=[],s=[];return o[0]=t[0]-n[0],o[1]=t[1]-n[1],o[2]=t[2]-n[2],s[0]=o[0]*Math.cos(r)-o[1]*Math.sin(r),s[1]=o[0]*Math.sin(r)+o[1]*Math.cos(r),s[2]=o[2],a[0]=s[0]+n[0],a[1]=s[1]+n[1],a[2]=s[2]+n[2],a}function te(t,n,r){let i=r??new e(3);return F(t,i),b(i,n,i)}function ne(t,n,r){let i=r??new e(3);return D(t)>n?te(t,n,i):L(t,i)}function re(t,n,r){return g(t,n,.5,r??new e(3))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,angle:d,subtract:f,sub:p,equalsApproximately:m,equals:h,lerp:g,lerpV:_,max:v,min:y,mulScalar:b,scale:x,divScalar:S,inverse:C,invert:w,cross:T,dot:E,length:D,len:O,lengthSq:k,lenSq:A,distance:j,dist:M,distanceSq:N,distSq:P,normalize:F,negate:I,copy:L,clone:R,multiply:z,mul:B,divide:V,div:H,random:U,zero:W,transformMat4:G,transformMat4Upper3x3:K,transformMat3:q,transformQuat:J,getTranslation:Y,getAxis:X,getScaling:Z,rotateX:Q,rotateY:$,rotateZ:ee,setLength:te,truncate:ne,midpoint:re}}var s=new Map;function c(e){let t=s.get(e);return t||(t=o(e),s.set(e,t)),t}function l(e){let t=a(e),r=c(e);function i(t,n,r,i,a,o,s,c,l){let u=new e(12);return u[3]=0,u[7]=0,u[11]=0,t!==void 0&&(u[0]=t,n!==void 0&&(u[1]=n,r!==void 0&&(u[2]=r,i!==void 0&&(u[4]=i,a!==void 0&&(u[5]=a,o!==void 0&&(u[6]=o,s!==void 0&&(u[8]=s,c!==void 0&&(u[9]=c,l!==void 0&&(u[10]=l))))))))),u}function o(t,n,r,i,a,o,s,c,l,u){let d=u??new e(12);return d[0]=t,d[1]=n,d[2]=r,d[3]=0,d[4]=i,d[5]=a,d[6]=o,d[7]=0,d[8]=s,d[9]=c,d[10]=l,d[11]=0,d}function s(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r}function l(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r}function u(t,n){let r=n??new e(12);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r}function d(t,n,r){let i=r??new e(12);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i}let f=d;function p(t,n,r){let i=r??new e(12);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i}function m(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[8]=t[8],r[9]=t[9],r[10]=t[10],r}let h=m;function g(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n}function _(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]}function v(t){let n=t??new e(12);return n[0]=1,n[1]=0,n[2]=0,n[4]=0,n[5]=1,n[6]=0,n[8]=0,n[9]=0,n[10]=1,n}function y(t,n){let r=n??new e(12);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,r}let i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10];return r[0]=i,r[1]=s,r[2]=u,r[4]=a,r[5]=c,r[6]=d,r[8]=o,r[9]=l,r[10]=f,r}function b(t,n){let r=n??new e(12),i=t[0],a=t[1],o=t[2],s=t[4],c=t[5],l=t[6],u=t[8],d=t[9],f=t[10],p=f*c-l*d,m=-f*s+l*u,h=d*s-c*u,g=1/(i*p+a*m+o*h);return r[0]=p*g,r[1]=(-f*a+o*d)*g,r[2]=(l*a-o*c)*g,r[4]=m*g,r[5]=(f*i-o*u)*g,r[6]=(-l*i+o*s)*g,r[8]=h*g,r[9]=(-d*i+a*u)*g,r[10]=(c*i-a*s)*g,r}function x(e){let t=e[0],n=e[1],r=e[2],i=e[4],a=e[5],o=e[6],s=e[8],c=e[9],l=e[10];return t*(a*l-c*o)-i*(n*l-c*r)+s*(n*o-a*r)}let S=b;function C(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=t[8],f=t[9],p=t[10],m=n[0],h=n[1],g=n[2],_=n[4],v=n[5],y=n[6],b=n[8],x=n[9],S=n[10];return i[0]=a*m+c*h+d*g,i[1]=o*m+l*h+f*g,i[2]=s*m+u*h+p*g,i[4]=a*_+c*v+d*y,i[5]=o*_+l*v+f*y,i[6]=s*_+u*v+p*y,i[8]=a*b+c*x+d*S,i[9]=o*b+l*x+f*S,i[10]=s*b+u*x+p*S,i}let w=C;function T(e,t,n){let r=n??v();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[4]=e[4],r[5]=e[5],r[6]=e[6]),r[8]=t[0],r[9]=t[1],r[10]=1,r}function E(e,n){let r=n??t.create();return r[0]=e[8],r[1]=e[9],r}function D(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i}function O(e,t,n,r){let i=r===e?e:m(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i}function k(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[4],s=e[5];return r[0]=Math.sqrt(i*i+a*a),r[1]=Math.sqrt(o*o+s*s),r}function A(e,t){let n=t??r.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return n[0]=Math.sqrt(i*i+a*a+o*o),n[1]=Math.sqrt(s*s+c*c+l*l),n[2]=Math.sqrt(u*u+d*d+f*f),n}function j(t,n){let r=n??new e(12);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=1,r[6]=0,r[8]=t[0],r[9]=t[1],r[10]=1,r}function M(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=t[0],c=t[1],l=t[2],u=t[4],d=t[5],f=t[6],p=t[8],m=t[9],h=t[10];return t!==i&&(i[0]=s,i[1]=c,i[2]=l,i[4]=u,i[5]=d,i[6]=f),i[8]=s*a+u*o+p,i[9]=c*a+d*o+m,i[10]=l*a+f*o+h,i}function N(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[4]=-a,r[5]=i,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function P(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[4],l=t[5],u=t[6],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a+f*c,i[1]=d*o+f*l,i[2]=d*s+f*u,i[4]=d*c-f*a,i[5]=d*l-f*o,i[6]=d*u-f*s,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function F(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[4]=0,r[5]=i,r[6]=a,r[8]=0,r[9]=-a,r[10]=i,r}function I(t,n,r){let i=r??new e(12),a=t[4],o=t[5],s=t[6],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[4]=d*a+f*c,i[5]=d*o+f*l,i[6]=d*s+f*u,i[8]=d*c-f*a,i[9]=d*l-f*o,i[10]=d*u-f*s,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2]),i}function L(t,n){let r=n??new e(12),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[4]=0,r[5]=1,r[6]=0,r[8]=a,r[9]=0,r[10]=i,r}function R(t,n,r){let i=r??new e(12),a=t[0],o=t[1],s=t[2],c=t[8],l=t[9],u=t[10],d=Math.cos(n),f=Math.sin(n);return i[0]=d*a-f*c,i[1]=d*o-f*l,i[2]=d*s-f*u,i[8]=d*c+f*a,i[9]=d*l+f*o,i[10]=d*u+f*s,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6]),i}let z=N,B=P;function V(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function H(t,n,r){let i=r??new e(12),a=n[0],o=n[1];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function U(t,n){let r=n??new e(12);return r[0]=t[0],r[1]=0,r[2]=0,r[4]=0,r[5]=t[1],r[6]=0,r[8]=0,r[9]=0,r[10]=t[2],r}function W(t,n,r){let i=r??new e(12),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i}function G(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=1,r}function K(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10]),i}function q(t,n){let r=n??new e(12);return r[0]=t,r[1]=0,r[2]=0,r[4]=0,r[5]=t,r[6]=0,r[8]=0,r[9]=0,r[10]=t,r}function J(t,n,r){let i=r??new e(12);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i}return{add:p,clone:h,copy:m,create:i,determinant:x,equals:_,equalsApproximately:g,fromMat4:s,fromQuat:l,get3DScaling:A,getAxis:D,getScaling:k,getTranslation:E,identity:v,inverse:b,invert:S,mul:w,mulScalar:f,multiply:C,multiplyScalar:d,negate:u,rotate:P,rotateX:I,rotateY:R,rotateZ:B,rotation:N,rotationX:F,rotationY:L,rotationZ:z,scale:H,scale3D:W,scaling:V,scaling3D:U,set:o,setAxis:O,setTranslation:T,translate:M,translation:j,transpose:y,uniformScale:K,uniformScale3D:J,uniformScaling:G,uniformScaling3D:q}}var u=new Map;function d(e){let t=u.get(e);return t||(t=l(e),u.set(e,t)),t}function f(e){let t=c(e);function r(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=new e(16);return t!==void 0&&(_[0]=t,n!==void 0&&(_[1]=n,r!==void 0&&(_[2]=r,i!==void 0&&(_[3]=i,a!==void 0&&(_[4]=a,o!==void 0&&(_[5]=o,s!==void 0&&(_[6]=s,c!==void 0&&(_[7]=c,l!==void 0&&(_[8]=l,u!==void 0&&(_[9]=u,d!==void 0&&(_[10]=d,f!==void 0&&(_[11]=f,p!==void 0&&(_[12]=p,m!==void 0&&(_[13]=m,h!==void 0&&(_[14]=h,g!==void 0&&(_[15]=g)))))))))))))))),_}function i(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_){let v=_??new e(16);return v[0]=t,v[1]=n,v[2]=r,v[3]=i,v[4]=a,v[5]=o,v[6]=s,v[7]=c,v[8]=l,v[9]=u,v[10]=d,v[11]=f,v[12]=p,v[13]=m,v[14]=h,v[15]=g,v}function a(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=0,r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=0,r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function o(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=i+i,l=a+a,u=o+o,d=i*c,f=a*c,p=a*l,m=o*c,h=o*l,g=o*u,_=s*c,v=s*l,y=s*u;return r[0]=1-p-g,r[1]=f+y,r[2]=m-v,r[3]=0,r[4]=f-y,r[5]=1-d-g,r[6]=h+_,r[7]=0,r[8]=m+v,r[9]=h-_,r[10]=1-d-p,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function s(t,n){let r=n??new e(16);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r[4]=-t[4],r[5]=-t[5],r[6]=-t[6],r[7]=-t[7],r[8]=-t[8],r[9]=-t[9],r[10]=-t[10],r[11]=-t[11],r[12]=-t[12],r[13]=-t[13],r[14]=-t[14],r[15]=-t[15],r}function l(t,n,r){let i=r??new e(16);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i[4]=t[4]+n[4],i[5]=t[5]+n[5],i[6]=t[6]+n[6],i[7]=t[7]+n[7],i[8]=t[8]+n[8],i[9]=t[9]+n[9],i[10]=t[10]+n[10],i[11]=t[11]+n[11],i[12]=t[12]+n[12],i[13]=t[13]+n[13],i[14]=t[14]+n[14],i[15]=t[15]+n[15],i}function u(t,n,r){let i=r??new e(16);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i[4]=t[4]*n,i[5]=t[5]*n,i[6]=t[6]*n,i[7]=t[7]*n,i[8]=t[8]*n,i[9]=t[9]*n,i[10]=t[10]*n,i[11]=t[11]*n,i[12]=t[12]*n,i[13]=t[13]*n,i[14]=t[14]*n,i[15]=t[15]*n,i}let d=u;function f(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r[4]=t[4],r[5]=t[5],r[6]=t[6],r[7]=t[7],r[8]=t[8],r[9]=t[9],r[10]=t[10],r[11]=t[11],r[12]=t[12],r[13]=t[13],r[14]=t[14],r[15]=t[15],r}let p=f;function m(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n&&Math.abs(e[4]-t[4])<n&&Math.abs(e[5]-t[5])<n&&Math.abs(e[6]-t[6])<n&&Math.abs(e[7]-t[7])<n&&Math.abs(e[8]-t[8])<n&&Math.abs(e[9]-t[9])<n&&Math.abs(e[10]-t[10])<n&&Math.abs(e[11]-t[11])<n&&Math.abs(e[12]-t[12])<n&&Math.abs(e[13]-t[13])<n&&Math.abs(e[14]-t[14])<n&&Math.abs(e[15]-t[15])<n}function h(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]&&e[4]===t[4]&&e[5]===t[5]&&e[6]===t[6]&&e[7]===t[7]&&e[8]===t[8]&&e[9]===t[9]&&e[10]===t[10]&&e[11]===t[11]&&e[12]===t[12]&&e[13]===t[13]&&e[14]===t[14]&&e[15]===t[15]}function g(t){let n=t??new e(16);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function _(t,n){let r=n??new e(16);if(r===t){let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,r}let i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15];return r[0]=i,r[1]=c,r[2]=f,r[3]=g,r[4]=a,r[5]=l,r[6]=p,r[7]=_,r[8]=o,r[9]=u,r[10]=m,r[11]=v,r[12]=s,r[13]=d,r[14]=h,r[15]=y,r}function v(t,n){let r=n??new e(16),i=t[0],a=t[1],o=t[2],s=t[3],c=t[4],l=t[5],u=t[6],d=t[7],f=t[8],p=t[9],m=t[10],h=t[11],g=t[12],_=t[13],v=t[14],y=t[15],b=m*y,x=v*h,S=u*y,C=v*d,w=u*h,T=m*d,E=o*y,D=v*s,O=o*h,k=m*s,A=o*d,j=u*s,M=f*_,N=g*p,P=c*_,F=g*l,I=c*p,L=f*l,R=i*_,z=g*a,B=i*p,V=f*a,H=i*l,U=c*a,W=b*l+C*p+w*_-(x*l+S*p+T*_),G=x*a+E*p+k*_-(b*a+D*p+O*_),K=S*a+D*l+A*_-(C*a+E*l+j*_),q=T*a+O*l+j*p-(w*a+k*l+A*p),J=1/(i*W+c*G+f*K+g*q);return r[0]=J*W,r[1]=J*G,r[2]=J*K,r[3]=J*q,r[4]=J*(x*c+S*f+T*g-(b*c+C*f+w*g)),r[5]=J*(b*i+D*f+O*g-(x*i+E*f+k*g)),r[6]=J*(C*i+E*c+j*g-(S*i+D*c+A*g)),r[7]=J*(w*i+k*c+A*f-(T*i+O*c+j*f)),r[8]=J*(M*d+F*h+I*y-(N*d+P*h+L*y)),r[9]=J*(N*s+R*h+V*y-(M*s+z*h+B*y)),r[10]=J*(P*s+z*d+H*y-(F*s+R*d+U*y)),r[11]=J*(L*s+B*d+U*h-(I*s+V*d+H*h)),r[12]=J*(P*m+L*v+N*u-(I*v+M*u+F*m)),r[13]=J*(B*v+M*o+z*m-(R*m+V*v+N*o)),r[14]=J*(R*u+U*v+F*o-(H*v+P*o+z*u)),r[15]=J*(H*m+I*o+V*u-(B*u+U*m+L*o)),r}function y(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=d*g,v=h*f,y=s*g,b=h*c,x=s*f,S=d*c,C=r*g,w=h*i,T=r*f,E=d*i,D=r*c,O=s*i,k=_*o+b*u+x*m-(v*o+y*u+S*m),A=v*n+C*u+E*m-(_*n+w*u+T*m),j=y*n+w*o+D*m-(b*n+C*o+O*m),M=S*n+T*o+O*u-(x*n+E*o+D*u);return t*k+a*A+l*j+p*M}let b=v;function x(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=t[9],h=t[10],g=t[11],_=t[12],v=t[13],y=t[14],b=t[15],x=n[0],S=n[1],C=n[2],w=n[3],T=n[4],E=n[5],D=n[6],O=n[7],k=n[8],A=n[9],j=n[10],M=n[11],N=n[12],P=n[13],F=n[14],I=n[15];return i[0]=a*x+l*S+p*C+_*w,i[1]=o*x+u*S+m*C+v*w,i[2]=s*x+d*S+h*C+y*w,i[3]=c*x+f*S+g*C+b*w,i[4]=a*T+l*E+p*D+_*O,i[5]=o*T+u*E+m*D+v*O,i[6]=s*T+d*E+h*D+y*O,i[7]=c*T+f*E+g*D+b*O,i[8]=a*k+l*A+p*j+_*M,i[9]=o*k+u*A+m*j+v*M,i[10]=s*k+d*A+h*j+y*M,i[11]=c*k+f*A+g*j+b*M,i[12]=a*N+l*P+p*F+_*I,i[13]=o*N+u*P+m*F+v*I,i[14]=s*N+d*P+h*F+y*I,i[15]=c*N+f*P+g*F+b*I,i}let S=x;function C(e,t,n){let r=n??g();return e!==r&&(r[0]=e[0],r[1]=e[1],r[2]=e[2],r[3]=e[3],r[4]=e[4],r[5]=e[5],r[6]=e[6],r[7]=e[7],r[8]=e[8],r[9]=e[9],r[10]=e[10],r[11]=e[11]),r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function w(e,n){let r=n??t.create();return r[0]=e[12],r[1]=e[13],r[2]=e[14],r}function T(e,n,r){let i=r??t.create(),a=n*4;return i[0]=e[a+0],i[1]=e[a+1],i[2]=e[a+2],i}function E(e,t,n,r){let i=r===e?r:f(e,r),a=n*4;return i[a+0]=t[0],i[a+1]=t[1],i[a+2]=t[2],i}function D(e,n){let r=n??t.create(),i=e[0],a=e[1],o=e[2],s=e[4],c=e[5],l=e[6],u=e[8],d=e[9],f=e[10];return r[0]=Math.sqrt(i*i+a*a+o*o),r[1]=Math.sqrt(s*s+c*c+l*l),r[2]=Math.sqrt(u*u+d*d+f*f),r}function O(t,n,r,i,a){let o=a??new e(16),s=Math.tan(Math.PI*.5-.5*t);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,Number.isFinite(i)){let e=1/(r-i);o[10]=i*e,o[14]=i*r*e}else o[10]=-1,o[14]=-r;return o}function k(t,n,r,i=1/0,a){let o=a??new e(16),s=1/Math.tan(t*.5);if(o[0]=s/n,o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=s,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[11]=-1,o[12]=0,o[13]=0,o[15]=0,i===1/0)o[10]=0,o[14]=r;else{let e=1/(i-r);o[10]=r*e,o[14]=i*r*e}return o}function A(t,n,r,i,a,o,s){let c=s??new e(16);return c[0]=2/(n-t),c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2/(i-r),c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[10]=1/(a-o),c[11]=0,c[12]=(n+t)/(t-n),c[13]=(i+r)/(r-i),c[14]=a/(a-o),c[15]=1,c}function j(t,n,r,i,a,o,s){let c=s??new e(16),l=n-t,u=i-r,d=a-o;return c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[10]=o/d,c[11]=-1,c[12]=0,c[13]=0,c[14]=a*o/d,c[15]=0,c}function M(t,n,r,i,a,o=1/0,s){let c=s??new e(16),l=n-t,u=i-r;if(c[0]=2*a/l,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=2*a/u,c[6]=0,c[7]=0,c[8]=(t+n)/l,c[9]=(i+r)/u,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,o===1/0)c[10]=0,c[14]=a;else{let e=1/(o-a);c[10]=a*e,c[14]=o*a*e}return c}let N=t.create(),P=t.create(),F=t.create();function I(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(r,n,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function L(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=N[1],o[2]=N[2],o[3]=0,o[4]=P[0],o[5]=P[1],o[6]=P[2],o[7]=0,o[8]=F[0],o[9]=F[1],o[10]=F[2],o[11]=0,o[12]=n[0],o[13]=n[1],o[14]=n[2],o[15]=1,o}function R(n,r,i,a){let o=a??new e(16);return t.normalize(t.subtract(n,r,F),F),t.normalize(t.cross(i,F,N),N),t.normalize(t.cross(F,N,P),P),o[0]=N[0],o[1]=P[0],o[2]=F[0],o[3]=0,o[4]=N[1],o[5]=P[1],o[6]=F[1],o[7]=0,o[8]=N[2],o[9]=P[2],o[10]=F[2],o[11]=0,o[12]=-(N[0]*n[0]+N[1]*n[1]+N[2]*n[2]),o[13]=-(P[0]*n[0]+P[1]*n[1]+P[2]*n[2]),o[14]=-(F[0]*n[0]+F[1]*n[1]+F[2]*n[2]),o[15]=1,o}function z(t,n){let r=n??new e(16);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=t[0],r[13]=t[1],r[14]=t[2],r[15]=1,r}function B(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2],c=t[0],l=t[1],u=t[2],d=t[3],f=t[4],p=t[5],m=t[6],h=t[7],g=t[8],_=t[9],v=t[10],y=t[11],b=t[12],x=t[13],S=t[14],C=t[15];return t!==i&&(i[0]=c,i[1]=l,i[2]=u,i[3]=d,i[4]=f,i[5]=p,i[6]=m,i[7]=h,i[8]=g,i[9]=_,i[10]=v,i[11]=y),i[12]=c*a+f*o+g*s+b,i[13]=l*a+p*o+_*s+x,i[14]=u*a+m*o+v*s+S,i[15]=d*a+h*o+y*s+C,i}function V(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=i,r[6]=a,r[7]=0,r[8]=0,r[9]=-a,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function H(t,n,r){let i=r??new e(16),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[4]=p*a+m*l,i[5]=p*o+m*u,i[6]=p*s+m*d,i[7]=p*c+m*f,i[8]=p*l-m*a,i[9]=p*u-m*o,i[10]=p*d-m*s,i[11]=p*f-m*c,t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function U(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=0,r[2]=-a,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=a,r[9]=0,r[10]=i,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function W(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a-m*l,i[1]=p*o-m*u,i[2]=p*s-m*d,i[3]=p*c-m*f,i[8]=p*l+m*a,i[9]=p*u+m*o,i[10]=p*d+m*s,i[11]=p*f+m*c,t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function G(t,n){let r=n??new e(16),i=Math.cos(t),a=Math.sin(t);return r[0]=i,r[1]=a,r[2]=0,r[3]=0,r[4]=-a,r[5]=i,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function K(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7],p=Math.cos(n),m=Math.sin(n);return i[0]=p*a+m*l,i[1]=p*o+m*u,i[2]=p*s+m*d,i[3]=p*c+m*f,i[4]=p*l-m*a,i[5]=p*u-m*o,i[6]=p*d-m*s,i[7]=p*f-m*c,t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function q(t,n,r){let i=r??new e(16),a=t[0],o=t[1],s=t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=a*a,u=o*o,d=s*s,f=Math.cos(n),p=Math.sin(n),m=1-f;return i[0]=l+(1-l)*f,i[1]=a*o*m+s*p,i[2]=a*s*m-o*p,i[3]=0,i[4]=a*o*m-s*p,i[5]=u+(1-u)*f,i[6]=o*s*m+a*p,i[7]=0,i[8]=a*s*m+o*p,i[9]=o*s*m-a*p,i[10]=d+(1-d)*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}let J=q;function Y(t,n,r,i){let a=i??new e(16),o=n[0],s=n[1],c=n[2],l=Math.sqrt(o*o+s*s+c*c);o/=l,s/=l,c/=l;let u=o*o,d=s*s,f=c*c,p=Math.cos(r),m=Math.sin(r),h=1-p,g=u+(1-u)*p,_=o*s*h+c*m,v=o*c*h-s*m,y=o*s*h-c*m,b=d+(1-d)*p,x=s*c*h+o*m,S=o*c*h+s*m,C=s*c*h-o*m,w=f+(1-f)*p,T=t[0],E=t[1],D=t[2],O=t[3],k=t[4],A=t[5],j=t[6],M=t[7],N=t[8],P=t[9],F=t[10],I=t[11];return a[0]=g*T+_*k+v*N,a[1]=g*E+_*A+v*P,a[2]=g*D+_*j+v*F,a[3]=g*O+_*M+v*I,a[4]=y*T+b*k+x*N,a[5]=y*E+b*A+x*P,a[6]=y*D+b*j+x*F,a[7]=y*O+b*M+x*I,a[8]=S*T+C*k+w*N,a[9]=S*E+C*A+w*P,a[10]=S*D+C*j+w*F,a[11]=S*O+C*M+w*I,t!==a&&(a[12]=t[12],a[13]=t[13],a[14]=t[14],a[15]=t[15]),a}let X=Y;function Z(t,n){let r=n??new e(16);return r[0]=t[0],r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t[1],r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t[2],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function Q(t,n,r){let i=r??new e(16),a=n[0],o=n[1],s=n[2];return i[0]=a*t[0],i[1]=a*t[1],i[2]=a*t[2],i[3]=a*t[3],i[4]=o*t[4],i[5]=o*t[5],i[6]=o*t[6],i[7]=o*t[7],i[8]=s*t[8],i[9]=s*t[9],i[10]=s*t[10],i[11]=s*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}function $(t,n){let r=n??new e(16);return r[0]=t,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=t,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=t,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}function ee(t,n,r){let i=r??new e(16);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=n*t[3],i[4]=n*t[4],i[5]=n*t[5],i[6]=n*t[6],i[7]=n*t[7],i[8]=n*t[8],i[9]=n*t[9],i[10]=n*t[10],i[11]=n*t[11],t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i}return{add:l,aim:I,axisRotate:Y,axisRotation:q,cameraAim:L,clone:p,copy:f,create:r,determinant:y,equals:h,equalsApproximately:m,fromMat3:a,fromQuat:o,frustum:j,frustumReverseZ:M,getAxis:T,getScaling:D,getTranslation:w,identity:g,inverse:v,invert:b,lookAt:R,mul:S,mulScalar:d,multiply:x,multiplyScalar:u,negate:s,ortho:A,perspective:O,perspectiveReverseZ:k,rotate:X,rotateX:H,rotateY:W,rotateZ:K,rotation:J,rotationX:V,rotationY:U,rotationZ:G,scale:Q,scaling:Z,set:i,setAxis:E,setTranslation:C,translate:B,translation:z,transpose:_,uniformScale:ee,uniformScaling:$}}var p=new Map;function m(e){let t=p.get(e);return t||(t=f(e),p.set(e,t)),t}function h(e){let t=c(e);function r(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let i=r;function a(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function o(t,n,r){let i=r??new e(4),a=n*.5,o=Math.sin(a);return i[0]=o*t[0],i[1]=o*t[1],i[2]=o*t[2],i[3]=Math.cos(a),i}function s(e,r){let i=r??t.create(3),a=Math.acos(e[3])*2,o=Math.sin(a*.5);return o>n?(i[0]=e[0]/o,i[1]=e[1]/o,i[2]=e[2]/o):(i[0]=1,i[1]=0,i[2]=0),{angle:a,axis:i}}function l(e,t){let n=O(e,t);return Math.acos(2*n*n-1)}function u(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3],l=n[0],u=n[1],d=n[2],f=n[3];return i[0]=a*f+c*l+o*d-s*u,i[1]=o*f+c*u+s*l-a*d,i[2]=s*f+c*d+a*u-o*l,i[3]=c*f-a*l-o*u-s*d,i}let d=u;function f(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+l*u,i[1]=s*d+c*u,i[2]=c*d-s*u,i[3]=l*d-o*u,i}function p(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d-c*u,i[1]=s*d+l*u,i[2]=c*d+o*u,i[3]=l*d-s*u,i}function m(t,n,r){let i=r??new e(4),a=n*.5,o=t[0],s=t[1],c=t[2],l=t[3],u=Math.sin(a),d=Math.cos(a);return i[0]=o*d+s*u,i[1]=s*d-o*u,i[2]=c*d+l*u,i[3]=l*d-c*u,i}function h(t,r,i,a){let o=a??new e(4),s=t[0],c=t[1],l=t[2],u=t[3],d=r[0],f=r[1],p=r[2],m=r[3],h=s*d+c*f+l*p+u*m;h<0&&(h=-h,d=-d,f=-f,p=-p,m=-m);let g,_;if(1-h>n){let e=Math.acos(h),t=Math.sin(e);g=Math.sin((1-i)*e)/t,_=Math.sin(i*e)/t}else g=1-i,_=i;return o[0]=g*s+_*d,o[1]=g*c+_*f,o[2]=g*l+_*p,o[3]=g*u+_*m,o}function g(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c?1/c:0;return r[0]=-i*l,r[1]=-a*l,r[2]=-o*l,r[3]=s*l,r}function _(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=t[3],r}function v(t,n){let r=n??new e(4),i=t[0]+t[5]+t[10];if(i>0){let e=Math.sqrt(i+1);r[3]=.5*e;let n=.5/e;r[0]=(t[6]-t[9])*n,r[1]=(t[8]-t[2])*n,r[2]=(t[1]-t[4])*n}else{let e=0;t[5]>t[0]&&(e=1),t[10]>t[e*4+e]&&(e=2);let n=(e+1)%3,i=(e+2)%3,a=Math.sqrt(t[e*4+e]-t[n*4+n]-t[i*4+i]+1);r[e]=.5*a;let o=.5/a;r[3]=(t[n*4+i]-t[i*4+n])*o,r[n]=(t[n*4+e]+t[e*4+n])*o,r[i]=(t[i*4+e]+t[e*4+i])*o}return r}function y(t,n,r,i,a){let o=a??new e(4),s=t*.5,c=n*.5,l=r*.5,u=Math.sin(s),d=Math.cos(s),f=Math.sin(c),p=Math.cos(c),m=Math.sin(l),h=Math.cos(l);switch(i){case`xyz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`xzy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h+u*f*m;break;case`yxz`:o[0]=u*p*h+d*f*m,o[1]=d*f*h-u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;case`yzx`:o[0]=u*p*h+d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h-u*f*m;break;case`zxy`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m+u*f*h,o[3]=d*p*h-u*f*m;break;case`zyx`:o[0]=u*p*h-d*f*m,o[1]=d*f*h+u*p*m,o[2]=d*p*m-u*f*h,o[3]=d*p*h+u*f*m;break;default:throw Error(`Unknown rotation order: ${i}`)}return o}function b(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let x=b;function S(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function C(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let w=C;function T(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let E=T;function D(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function O(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function k(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function A(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let j=A;function M(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let N=M;function P(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=Math.sqrt(i*i+a*a+o*o+s*s);return c>1e-5?(r[0]=i/c,r[1]=a/c,r[2]=o/c,r[3]=s/c):(r[0]=0,r[1]=0,r[2]=0,r[3]=1),r}function F(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function I(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function L(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}let R=t.create(),z=t.create(),B=t.create();function V(n,r,i){let a=i??new e(4),s=t.dot(n,r);return s<-.999999?(t.cross(z,n,R),t.len(R)<1e-6&&t.cross(B,n,R),t.normalize(R,R),o(R,Math.PI,a),a):s>.999999?(a[0]=0,a[1]=0,a[2]=0,a[3]=1,a):(t.cross(n,r,R),a[0]=R[0],a[1]=R[1],a[2]=R[2],a[3]=1+s,P(a,a))}let H=new e(4),U=new e(4);function W(t,n,r,i,a,o){let s=o??new e(4);return h(t,i,a,H),h(n,r,a,U),h(H,U,2*a*(1-a),s),s}return{create:r,fromValues:i,set:a,fromAxisAngle:o,toAxisAngle:s,angle:l,multiply:u,mul:d,rotateX:f,rotateY:p,rotateZ:m,slerp:h,inverse:g,conjugate:_,fromMat:v,fromEuler:y,copy:b,clone:x,add:S,subtract:C,sub:w,mulScalar:T,scale:E,divScalar:D,dot:O,lerp:k,length:A,len:j,lengthSq:M,lenSq:N,normalize:P,equalsApproximately:F,equals:I,identity:L,rotationTo:V,sqlerp:W}}var g=new Map;function _(e){let t=g.get(e);return t||(t=h(e),g.set(e,t)),t}function v(e){function t(t,n,r,i){let a=new e(4);return t!==void 0&&(a[0]=t,n!==void 0&&(a[1]=n,r!==void 0&&(a[2]=r,i!==void 0&&(a[3]=i)))),a}let r=t;function i(t,n,r,i,a){let o=a??new e(4);return o[0]=t,o[1]=n,o[2]=r,o[3]=i,o}function a(t,n){let r=n??new e(4);return r[0]=Math.ceil(t[0]),r[1]=Math.ceil(t[1]),r[2]=Math.ceil(t[2]),r[3]=Math.ceil(t[3]),r}function o(t,n){let r=n??new e(4);return r[0]=Math.floor(t[0]),r[1]=Math.floor(t[1]),r[2]=Math.floor(t[2]),r[3]=Math.floor(t[3]),r}function s(t,n){let r=n??new e(4);return r[0]=Math.round(t[0]),r[1]=Math.round(t[1]),r[2]=Math.round(t[2]),r[3]=Math.round(t[3]),r}function c(t,n=0,r=1,i){let a=i??new e(4);return a[0]=Math.min(r,Math.max(n,t[0])),a[1]=Math.min(r,Math.max(n,t[1])),a[2]=Math.min(r,Math.max(n,t[2])),a[3]=Math.min(r,Math.max(n,t[3])),a}function l(t,n,r){let i=r??new e(4);return i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],i[3]=t[3]+n[3],i}function u(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+n[0]*r,a[1]=t[1]+n[1]*r,a[2]=t[2]+n[2]*r,a[3]=t[3]+n[3]*r,a}function d(t,n,r){let i=r??new e(4);return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],i[3]=t[3]-n[3],i}let f=d;function p(e,t){return Math.abs(e[0]-t[0])<n&&Math.abs(e[1]-t[1])<n&&Math.abs(e[2]-t[2])<n&&Math.abs(e[3]-t[3])<n}function m(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]}function h(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r*(n[0]-t[0]),a[1]=t[1]+r*(n[1]-t[1]),a[2]=t[2]+r*(n[2]-t[2]),a[3]=t[3]+r*(n[3]-t[3]),a}function g(t,n,r,i){let a=i??new e(4);return a[0]=t[0]+r[0]*(n[0]-t[0]),a[1]=t[1]+r[1]*(n[1]-t[1]),a[2]=t[2]+r[2]*(n[2]-t[2]),a[3]=t[3]+r[3]*(n[3]-t[3]),a}function _(t,n,r){let i=r??new e(4);return i[0]=Math.max(t[0],n[0]),i[1]=Math.max(t[1],n[1]),i[2]=Math.max(t[2],n[2]),i[3]=Math.max(t[3],n[3]),i}function v(t,n,r){let i=r??new e(4);return i[0]=Math.min(t[0],n[0]),i[1]=Math.min(t[1],n[1]),i[2]=Math.min(t[2],n[2]),i[3]=Math.min(t[3],n[3]),i}function y(t,n,r){let i=r??new e(4);return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i}let b=y;function x(t,n,r){let i=r??new e(4);return i[0]=t[0]/n,i[1]=t[1]/n,i[2]=t[2]/n,i[3]=t[3]/n,i}function S(t,n){let r=n??new e(4);return r[0]=1/t[0],r[1]=1/t[1],r[2]=1/t[2],r[3]=1/t[3],r}let C=S;function w(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function T(e){let t=e[0],n=e[1],r=e[2],i=e[3];return Math.sqrt(t*t+n*n+r*r+i*i)}let E=T;function D(e){let t=e[0],n=e[1],r=e[2],i=e[3];return t*t+n*n+r*r+i*i}let O=D;function k(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return Math.sqrt(n*n+r*r+i*i+a*a)}let A=k;function j(e,t){let n=e[0]-t[0],r=e[1]-t[1],i=e[2]-t[2],a=e[3]-t[3];return n*n+r*r+i*i+a*a}let M=j;function N(t,n){let r=n??new e(4),i=t[0],a=t[1],o=t[2],s=t[3],c=i*i+a*a+o*o+s*s,l=c>0?1/Math.sqrt(c):1;return r[0]=i*l,r[1]=a*l,r[2]=o*l,r[3]=s*l,r}function P(t,n){let r=n??new e(4);return r[0]=-t[0],r[1]=-t[1],r[2]=-t[2],r[3]=-t[3],r}function F(t,n){let r=n??new e(4);return r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=t[3],r}let I=F;function L(t,n,r){let i=r??new e(4);return i[0]=t[0]*n[0],i[1]=t[1]*n[1],i[2]=t[2]*n[2],i[3]=t[3]*n[3],i}let R=L;function z(t,n,r){let i=r??new e(4);return i[0]=t[0]/n[0],i[1]=t[1]/n[1],i[2]=t[2]/n[2],i[3]=t[3]/n[3],i}let B=z;function V(t){let n=t??new e(4);return n[0]=0,n[1]=0,n[2]=0,n[3]=0,n}function H(t,n,r){let i=r??new e(4),a=t[0],o=t[1],s=t[2],c=t[3];return i[0]=n[0]*a+n[4]*o+n[8]*s+n[12]*c,i[1]=n[1]*a+n[5]*o+n[9]*s+n[13]*c,i[2]=n[2]*a+n[6]*o+n[10]*s+n[14]*c,i[3]=n[3]*a+n[7]*o+n[11]*s+n[15]*c,i}function U(t,n,r){let i=r??new e(4);return N(t,i),y(i,n,i)}function W(t,n,r){let i=r??new e(4);return T(t)>n?U(t,n,i):F(t,i)}function G(t,n,r){return h(t,n,.5,r??new e(4))}return{create:t,fromValues:r,set:i,ceil:a,floor:o,round:s,clamp:c,add:l,addScaled:u,subtract:d,sub:f,equalsApproximately:p,equals:m,lerp:h,lerpV:g,max:_,min:v,mulScalar:y,scale:b,divScalar:x,inverse:S,invert:C,dot:w,length:T,len:E,lengthSq:D,lenSq:O,distance:k,dist:A,distanceSq:j,distSq:M,normalize:N,negate:P,copy:F,clone:I,multiply:L,mul:R,divide:z,div:B,zero:V,transformMat4:H,setLength:U,truncate:W,midpoint:G}}var y=new Map;function b(e){let t=y.get(e);return t||(t=v(e),y.set(e,t)),t}function x(e,t,n,r,i,o){return{mat3:d(e),mat4:m(t),quat:_(n),vec2:a(r),vec3:c(i),vec4:b(o)}}var{mat3:S,mat4:C,quat:w,vec2:T,vec3:E,vec4:D}=x(Float32Array,Float32Array,Float32Array,Float32Array,Float32Array,Float32Array),{mat3:O,mat4:k,quat:A,vec2:j,vec3:M,vec4:N}=x(Float64Array,Float64Array,Float64Array,Float64Array,Float64Array,Float64Array),{mat3:P,mat4:F,quat:I,vec2:L,vec3:R,vec4:z}=x(t,Array,Array,Array,Array,Array);async function B(){let e=new URL(`./assets/scene.pack.gz`,document.baseURI),t=await fetch(e);if(!t.ok)throw Error(`Scene asset: HTTP ${t.status} (${e.pathname})`);if(!t.body)throw Error(`Scene response has no body`);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2),i=r[0]===31&&r[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n,a=new DataView(i).getUint32(0,!0);return{doc:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,a))),bytes:i,bin:4+a}}async function V(e){let{doc:t,bytes:n,bin:r}=await B(),i=t,a=e=>{let t=i.accessors[e];return(i.bufferViews[t.bufferView].byteOffset??0)+(t.byteOffset??0)},o=i.bufferViews[i.images[0].bufferView].byteOffset,s=e.createBuffer({size:o,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.INDEX,mappedAtCreation:!0}),c=s.getMappedRange();new Uint8Array(c).set(new Uint8Array(n,r,o));let l=i.meshes.flatMap(e=>e.primitives);for(let e of l.slice(0,2)){let t=e.attributes.POSITION,n=new Float32Array(c,a(t),i.accessors[t].count*3);for(let e=0;e<n.length;e+=3){let r=n[e],i=n[e+1],a=n[e+2];if(t===0&&e>=18039&&e<19407){let t=i-(e<18723?3.55:0);t>55&&(n[e]-=180,n[e+1]+=233,--n[e+2]),t<14&&(n[e]+=51,n[e+1]-=47.94)}if(i>37.25&&r>6.4&&r<8.9&&a>20&&a<38){let t=(r-7.643)*.792+(i-38.295)*.611;n[e]-=1.584*t,n[e+1]-=1.222*t}}let r=new Uint32Array(c,a(e.indices),i.accessors[e.indices].count);for(let e=0;e<r.length;e+=3){let t=r[e]*3,i=r[e+1]*3,a=r[e+2]*3,o=n[t],s=n[t+1],c=n[t+2],l=c<14&&(o>59.5||o>29&&s>22||o>39&&s<17),u=o<19.1&&s<-33.8&&c<21,d=(o+n[i]+n[a])/3,f=(s+n[i+1]+n[a+1])/3,p=(c+n[i+2]+n[a+2])/3,m=d-57.435,h=f-19.44,g=Math.hypot(m,h),_=Math.atan2(h,m);(l||u||p>18.5&&p<27.6&&_>-1.25&&_<-.45&&g>1.735&&g<1.88)&&r.fill(0,e,e+3)}}s.unmap();let u=e.createTexture({size:[1024,1024,3],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});await Promise.all(i.images.map(async(t,a)=>{let o=i.bufferViews[t.bufferView],s=new Uint8Array(n,r+o.byteOffset,o.byteLength),c=await createImageBitmap(new Blob([s]),{colorSpaceConversion:`none`});e.queue.copyExternalImageToTexture({source:c},{texture:u,origin:[0,0,a]},[1024,1024]),c.close()}));function d(e,t,n=!1){for(let n of l){if(n.material===1!==t)continue;e.setVertexBuffer(0,s,a(n.attributes.POSITION)),e.setVertexBuffer(1,s,a(n.attributes.NORMAL)),e.setVertexBuffer(2,s,a(n.attributes.TEXCOORD_0)),e.setIndexBuffer(s,`uint32`,a(n.indices));let r=i.materials[n.material].emissiveTexture?.index??0;e.drawIndexed(i.accessors[n.indices].count,1,0,0,n.material+r*8)}n&&e.draw(6,5,0,32)}return{maps:u,draw:d}}var H=`// Work in a painter's extended sRGB palette; retain values above paper white
// until the final diffusion pass. Screen art is laid out in 1600x1000 units.
struct Frame {
  vp: mat4x4f,
  screen: vec2f,
  extent: vec2f,
  origin: vec2f,
  night: f32,
  time: f32,
  lightVP: mat4x4f,
  stage: f32,
}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var linear: sampler;

@vertex fn fullscreen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32(i & 1u)*4.-1., f32(i & 2u)*2.-1., 0., 1.);
}
fn design(uv: vec2f) -> vec2f { return frame.origin + uv*frame.extent; }
fn heavens(uv: vec2f) -> vec2f {
  let center=frame.origin.x+.5*frame.extent.x;
  return vec2f(center+(uv.x-.5)*1000.*frame.extent.x/frame.extent.y,uv.y*1000.);
}
fn atlas(p: vec2f) -> vec2f {
  // Reserve overscan for panoramic windows instead of smearing edge texels.
  let d=p.x-800.;
  let overflow=max(0.,abs(d)-1024.);
  let x=clamp(d,-1024.,1024.)+sign(d)*overflow/(1.+overflow/256.);
  return vec2f(.5+x/2560.,p.y/1024.);
}
fn crownUV(p: vec2f) -> vec2f { return (p+vec2f(160,0))/vec2f(512,384); }
fn sat(x: f32) -> f32 { return clamp(x,0.,1.); }
fn sq(x: f32) -> f32 { return x*x; }
fn hash(p: vec2f) -> f32 {
  var q=fract(p.xyx*vec3f(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
fn noise(p: vec2f) -> f32 {
  let i=floor(p);
  let u=smoothstep(vec2f(0),vec2f(1),fract(p));
  return mix(mix(hash(i),hash(i+vec2f(1,0)),u.x),mix(hash(i+vec2f(0,1)),hash(i+1.),u.x),u.y);
}
fn fbm(p: vec2f) -> f32 {
  var v=p;
  var n=0.; var a=.51;
  for (var i=0;i<7;i++) {
    n += a*noise(v);
    v = mat2x2f(1.76,1.12,-1.12,1.76)*v + 16.3;
    a *= .5;
  }
  return n;
}
`,U=`@group(0) @binding(2) var maps: texture_2d_array<f32>;
@group(0) @binding(3) var shadows: texture_depth_2d;
@group(0) @binding(4) var shadowSampler: sampler_comparison;
@group(0) @binding(5) var foliage: texture_2d<f32>;
@group(0) @binding(6) var trees: texture_2d<f32>;

struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) @interpolate(flat) id: u32,
  @location(2) world: vec3f,
  @location(3) normal: vec3f,
}
@vertex fn shadow(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return frame.lightVP*vec4f(p,1);
}
@vertex fn vert(@location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @builtin(instance_index) id:u32, @builtin(vertex_index) vi:u32) -> Vertex {
  if id>=32u {
    let quad=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1));
    let d=quad[vi]*1.27;
    let center=vec3f(7.643,38.295,21.59+3.717*f32(id-32u));
    let plate=center+vec3f(.792*d.x,.611*d.x,d.y);
    return Vertex(frame.vp*vec4f(plate,1),vec2f(0),id,plate,vec3f(.611,-.792,0));
  }
  return Vertex(frame.vp*vec4f(p,1),uv,id,p,n);
}

fn visibility(p:vec3f,n:vec3f) -> f32 {
  let light=(frame.lightVP*vec4f(p+n*.049,1.)).xyz;
  let q=light.xy*vec2f(.5,-.5)+.5;
  var sum=0.;
  for (var j=-1;j<=1;j++) {
    for (var i=-1;i<=1;i++) {
      sum+=textureSampleCompareLevel(shadows,shadowSampler,q+vec2f(f32(i),f32(j))*.00045,light.z-.00022);
    }
  }
  return smoothstep(.22,.81,sum/9.);
}
fn pool(p:vec3f,bulb:vec3f,size:f32) -> f32 {
  let d=(p-bulb)/size;
  return 1./sq(1.+dot(d,d));
}
fn lamp(p:vec3f) -> f32 {
  return pool(p,vec3f(34,4.2,22),6.)+pool(p,vec3f(24.5,-32,21),7.)+
         pool(p,vec3f(29,-27,21),6.)+pool(p,vec3f(17.5,24,37.7),5.)+
         pool(p,vec3f(68,28.8,45.5),9.);
}

@fragment fn paint(in:Vertex) -> @location(0) vec4f {
  let material=in.id%8u;
  let p=in.world;
  let n=normalize(in.normal);
  let q=design(in.clip.xy/frame.screen);
  let staged=frame.stage>.5;
  let view=normalize(vec3f(102.2,-18.7,6.)-p);
  if staged && frame.stage<1.5 {
    let key=normalize(vec3f(.62,-.42,.66));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.55,.95,1.-abs(dot(n,view)))*(.4+.6*max(n.z,0.));
    return vec4f(vec3f(.86,.855,.84)*(.22+.78*ndl)+vec3f(.10,.105,.12)*max(n.z,0.)+vec3f(.20,.195,.19)*rim,1.);
  }
  if staged && frame.stage<2.5 {
    var base=select(textureSampleLevel(maps,linear,in.uv,in.id/8u,0.).rgb,vec3f(.95,.92,.82),in.id>=32u);
    if material==5u && in.id<32u {base=vec3f(.19,.145,.18);}
    let key=normalize(vec3f(.62,-.42,.66));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.66,.96,1.-abs(dot(n,view)));
    let c=base*(vec3f(.44,.45,.49)+vec3f(.58,.56,.52)*ndl)+base*vec3f(.08,.10,.16)*max(n.z,0.)+base*.08*rim;
    return vec4f(c,1.);
  }
  if in.id>=32u {return vec4f(mix(vec3f(1.09,1.02,.84),vec3f(.24,.046,.024),frame.night),1.);}
  if (!staged || frame.stage>3.5) && p.y>82. && textureSampleLevel(trees,linear,atlas(q),0.).a>.38 {discard;}
  var base=textureSampleLevel(maps,linear,in.uv,in.id/8u,0.).rgb;
  if material==5u {base=vec3f(.19,.145,.18);}
  let y=dot(base,vec3f(.24,.64,.12));
  let outside=material<=2u;
  let sign=p.x>6.4 && p.x<8.9 && p.y>37.3 && p.z>20. && p.z<38.;
  let awning=outside && p.y< -16. && p.z>22. && p.z<27.2 && p.x>21.4 && p.x<33.85 && p.y> -35.65;
  let fabric=awning && base.b>base.r+.16;
  let grain=fbm(p.xy*1.9+p.z*vec2f(0,1.9))-.5;
  var color:vec3f;
  if frame.night==0. {
    let sun=normalize(vec3f(.19,-.59,.82));
    let nl=dot(n,sun);
    let diffuse=smoothstep(.045,.112,nl);
    let shadow=visibility(p,n);
    // Project an off-camera crown onto the plaster, leaving pools of white light.
    let uv=crownUV((q-vec2f(308,492))*1.41);
    let canopy=textureSampleLevel(foliage,linear,uv,0.).a;
    let dap=fbm(q*.019+vec2f(4,8));
    let crown=textureSampleLevel(foliage,linear,crownUV((q-vec2f(411,431))*1.49),0.).a;
    var dapple=smoothstep(.39,.86,canopy+crown*.7+dap*.52)*smoothstep(471.,489.,q.y);
    if staged && frame.stage<3.5 {dapple=0.;}
    let sunlit=shadow*diffuse*(1.-dapple);
    let ambient=vec3f(.50,.59,.84)+vec3f(.13,.135,.14)*n.z+vec3f(.055,.02,.005)*(1.-smoothstep(11.,38.,p.z));
    let sky=vec3f(.017,.047,.134)+vec3f(.03,.055,.087)*max(n.z,0.);
    let cool=base*ambient+sky*(.67+.33*y);
    let hot=base*vec3f(1.058,1.045,.988)+vec3f(.07,.055,.027)*y;
    color=mix(cool,hot,sunlit);
    color+=vec3f(.064,.118,.162)*smoothstep(28.,43.,p.z)*y;
    color*=mix(vec3f(.93,.91,.93),vec3f(1.),smoothstep(23.,41.,p.z));
    color-=vec3f(.10,.084,.05)*smoothstep(740.,950.,q.y)*y;
    if !outside {color=base*vec3f(.95,.81,.76)+vec3f(.017,.031,.108);}
    if fabric {color=base*vec3f(.37,.85,.82)+vec3f(.012,.042,.054);}
    if material==2u { color=mix(vec3f(.62,.58,.51),vec3f(1.15,1.05,.84),sat(base.r)); }
    if sign {color=select(vec3f(.2,.35,.58),vec3f(.78,.123,.11),base.r>base.g+.07);}
    let edge=pow(1.-abs(dot(n,normalize(vec3f(102.2,-18.7,6.)-p))),3.);
    color+=vec3f(.14,.23,.34)*edge*max(0.,n.z)*shadow;
  } else {
    let warm=vec3f(1.,.54,.21);
    let bounce=lamp(p);
    color=base*vec3f(.105,.17,.353)+vec3f(.008,.015,.063);
    color+=base*vec3f(.13,.2,.28)*smoothstep(.28,.38,dot(n,vec3f(.2,-.54,.81)));
    color+=warm*(base+.27)*bounce*1.36;
    color+=vec3f(.032,.066,.112)*smoothstep(31.,44.,p.z)*y;
    let windows=pool(p,vec3f(32,-10,15),10.)+pool(p,vec3f(25,-27,16),11.)+pool(p,vec3f(24,10,16),10.);
    color+=vec3f(1.,.45,.22)*windows*(base*.34+.09);
    if !outside {
      color=base*vec3f(1.66,1.13,.62)+y*vec3f(.19,.069,.018)+vec3f(.036,.019,.033);
    }
    if fabric {color=base*vec3f(.34,.48,.68)+vec3f(.017,.057,.115);}
    if awning && y>.73 && p.z<24.5 {color=vec3f(1.48,1.29,1.08);}
    if sign {color=select(vec3f(.46,.033,.025),vec3f(2.,.79,.27),base.r>base.g+.07);}
    if material==2u || material==4u {color=vec3f(3.,2.08,1.1);}
  }
  color+=grain*.06*y;
  return vec4f(color,1);
}

@fragment fn glass(in:Vertex) -> @location(0) vec4f {
  if frame.stage>1.5 && frame.stage<2.5 {return vec4f(.85,.88,.92,.08);}
  let q=design(in.clip.xy/frame.screen);
  var reflection=textureSampleLevel(foliage,linear,crownUV(vec2f(760.-q.x,965.-q.y)*1.7),0.).a;
  if frame.stage>2.5 && frame.stage<3.5 {reflection=0.;}
  let streak=smoothstep(.82,.87,fract((q.x+q.y*.39)*.009));
  if frame.night>0. {return vec4f(.19,.36,.71,.033+.017*streak);}
  let color=mix(vec3f(.26,.66,1.),vec3f(.046,.29,.35),reflection);
  return vec4f(color,.095+.046*streak);
}
`,W=`@group(0) @binding(2) var towers: texture_2d<f32>;
@group(0) @binding(3) var grove: texture_2d<f32>;

fn cumulus(p:vec2f) -> vec4f {
  // The relief atlas stores sunlight, sky visibility and coverage, not RGB.
  let a=textureSampleLevel(towers,linear,atlas(p),0.).rgb;
  let fringe=fbm(p*.046)-.5;
  let s=a.r*.58+(a.g-.5)*1.22+fringe*.107;
  let base=mix(vec3f(.28,.48,.81),vec3f(.53,.736,.976),smoothstep(-.28,.10,s));
  var color=mix(base,vec3f(.75,.881,1.),smoothstep(.10,.31,s));
  color=mix(color,vec3f(.89,.956,1.02),smoothstep(.36,.52,s));
  color+=vec3f(.18,.115,.05)*smoothstep(.56,.87,s);
  color=mix(color,vec3f(.63,.873,1),smoothstep(230.,920.,p.y)*.6);
  if frame.night>0. {
    color=mix(vec3f(.052,.091,.245),vec3f(.22,.39,.64),smoothstep(-.1,.84,s));
    color+=vec3f(.18,.24,.26)*smoothstep(.75,1.07,s);
  }
  let holes=smoothstep(.53,.82,fbm(p*.024))*smoothstep(.45,.96,a.r);
  return vec4f(color,sat(a.b*(1.-.27*holes))*smoothstep(0.,32.,p.y));
}

fn noon(p: vec2f) -> vec4f {
  let y=sat((p.y+40.)/920.);
  var c=mix(vec3f(.027,.157,.549),vec3f(.0,.585,.938),smoothstep(-.14,.54,y));
  c=mix(c,vec3f(.39,.861,1.),smoothstep(.32,.93,y));
  let sun=length((p-vec2f(-90,-75))*vec2f(.86,1));
  c+=vec3f(.39,.48,.47)*exp(-sun*.0027);
  // Long ice-crystal streamers, warped on two scales.
  let wind=vec2f(p.x, p.y+.27*p.x-.00014*sq(p.x-790.));
  let w=fbm(wind/vec2f(515,107));
  let ice=fbm(wind/vec2f(244,33)+vec2f(2,w*2.3));
  c=mix(c,vec3f(.82,.95,1.08),smoothstep(.535,.85,.52*w+.48*ice)*.57);
  let vapor=fbm(wind/vec2f(290,94)+vec2f(47.3,ice*.67));
  c=mix(c,vec3f(.9,.98,1.05),smoothstep(.638,.78,vapor)*.9*smoothstep(45.,430.,p.y));
  if frame.stage>2.5 && frame.stage<3.5 {return vec4f(c,0.);}
  let cloud=cumulus(p);
  return vec4f(mix(c,cloud.rgb,cloud.a),cloud.a);
}

fn stars(p:vec2f,scale:f32,brightness:f32) -> vec3f {
  let id=floor(p/scale);
  let k=hash(id+47.);
  let o=vec2f(hash(id+12.),hash(id-4.))*.76+.12;
  let v=(fract(p/scale)-o)*scale;
  let r=length(v);
  let mag=pow(k,5.);
  let m=brightness*(.06+.94*mag);
  let radius=max(480./frame.screen.y,.37+min(scale,120.)*.006*mag);
  let point=exp(-sq(r/radius))+.21*exp(-r*.49/radius);
  let tint=mix(vec3f(.55,.76,1.),vec3f(1.,.95,.84),hash(id+18.));
  let rays=exp(-abs(v.x*v.y)*.47-r*.145)*smoothstep(1.26,1.94,m);
  return tint*(point*m+.61*rays);
}

fn midnight(p: vec2f) -> vec4f {
  let h=sat((p.y+90.)/955.);
  var c=mix(vec3f(.009,.018,.098),vec3f(.044,.123,.325),smoothstep(0.,.66,h));
  c=mix(c,vec3f(.074,.412,.67),smoothstep(.49,.99,h));
  // Milky Way: several luminous arms separated by a winding dust lane.
  let g=vec2f(dot(p,vec2f(.8,-.6)), dot(p-vec2f(690,220),vec2f(.6,.8)));
  let f=fbm(g/213.);
  let cloud=fbm(g/87.+f*1.5);
  let filaments=fbm(g/31.+cloud*2.);
  let across=g.y+102.*(f-.5)+45.*sin(g.x*.006);
  let dust=smoothstep(.4,.71,cloud*.73+filaments*.27);
  let band=exp(-sq(across/177.));
  let spine=exp(-sq(across/66.))*(1.-.84*exp(-sq((across+51.*(cloud-.5))/17.)));
  let gas=(.53*band+.89*spine)*(.071+f*.25+dust*.7)*(.38+filaments);
  c+=mix(vec3f(.18,.53,.76),vec3f(.63,.37,.81),smoothstep(.33,.69,f)) * gas;
  c+=vec3f(.12,.043,.22)*smoothstep(.39,.75,f)*band;
  let star=stars(p,132.,2.85)+stars(p+8.,38.,1.4)+stars(p,18.,.87)+stars(p,8.,.46);
  c+=(star+stars(p,4.,.62)*gas*2.6)*(1.-h*h);
  let moon=p-vec2f(mix(410.,578.,smoothstep(970.,1850.,frame.extent.y)),159);
  let r=length(moon);
  let phase=smoothstep(33.,35.,length(moon-vec2f(13,-7)));
  let limb=1.-smoothstep(30.2,31.5,r);
  c=mix(c,vec3f(.061,.103,.246),.42*(1.-smoothstep(24.,39.,r)));
  c+=vec3f(1.42,1.62,1.67)*phase*limb;
  c+=vec3f(.26,.45,.82)*(.36*exp(-r/119.)+.34*exp(-abs(r-31.)/17.)*smoothstep(-.5,.79,dot(moon,vec2f(-.033,.02))));
  if frame.stage>2.5 && frame.stage<3.5 {return vec4f(c,0.);}
  let low=cumulus(vec2f(p.x,p.y*1.45-643.));
  return vec4f(mix(c,low.rgb,low.a*.88),low.a);
}

@fragment fn sky(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let uv=pixel.xy/frame.screen;
  if frame.stage>.5 && frame.stage<2.5 {
    return vec4f(mix(vec3f(.43,.46,.51),vec3f(.92,.92,.92),smoothstep(.05,.95,uv.y)),0.);
  }
  let p=design(uv);
  let q=heavens(uv);
  var col:vec4f;
  if frame.night>0. {col=midnight(q);} else {col=noon(q);}
  if frame.stage>2.5 && frame.stage<3.5 {return col;}
  let trees=textureSampleLevel(grove,linear,atlas(p),0.);
  var leaves=trees.rgb;
  if frame.night>0. {
    leaves=leaves*vec3f(.12,.27,.38)+vec3f(.003,.012,.058);
  }
  // Alpha doubles as the occlusion matte for animated elements of the sky.
  return mix(col,vec4f(leaves,1.),trees.a);
}
`,G=`@group(0) @binding(2) var image: texture_2d<f32>;
@group(0) @binding(3) var glow: texture_2d<f32>;
@group(0) @binding(4) var branch: texture_2d<f32>;
@group(0) @binding(5) var flowers: texture_2d<f32>;
@group(0) @binding(6) var starscape: texture_2d<f32>;
@group(0) @binding(7) var nightGlow: texture_2d<f32>;

override stepX: f32 = 1.;
override stepY: f32 = 0.;
@fragment fn diffuse(@builtin(position) pos:vec4f) -> @location(0) vec4f {
  let step=vec2f(stepX,stepY)/frame.screen*4.;
  let uv=pos.xy*4./frame.screen;
  var sum=vec3f(0);
  var weight=0.;
  for (var i=-16;i<=16;i++) {
    let t=f32(i);
    let k=exp(-sq(t*.142))+.92*exp(-sq(t*.51));
    var c=textureSampleLevel(image,linear,uv+t*step,0.).rgb;
    if stepX>0. {
      c*=smoothstep(.68,1.34,max(max(c.r,c.g),c.b));
    }
    sum+=c*k;
    weight+=k;
  }
  return vec4f(sum/weight,1.);
}

fn sparkle(d:vec2f) -> f32 {
  let v=mat2x2f(.97,.24,-.24,.97)*d;
  let r=length(v);
  return exp(-r*.065)*.53+.79*exp(-abs(v.x*v.y)*.06-r*.038);
}
fn pollen(p:vec2f) -> f32 {
  let t=frame.time;
  let cell=p/105.+vec2f(-.073,.026)*t;
  let id=floor(cell);
  let h=hash(id);
  let pos=(fract(cell)-.5)*105.-vec2f(cos(h*32.+t*.36),sin(h*92.+t*.64))*23.;
  let glow=sq(sat(sin(1.87*t+h*74.)))*smoothstep(.48,1.,h);
  let d=length(pos);
  return (exp(-sq(d/1.42))+.27*exp(-d*.185))*glow;
}
fn meteor(p:vec2f) -> vec3f {
  let t=fract(frame.time/13.)*13.;
  let delta=(p-vec2f(1120,54))-vec2f(-477.,224.)*t;
  let d=abs(dot(delta,vec2f(.425,.905)));
  let x=dot(delta,vec2f(.905,-.425));
  let streak=(exp(-sq(d/.89))+.21*exp(-d*.23))*sat(1.-x/357.)*smoothstep(-2.,0.,x);
  let core=exp(-length(delta)*.25);
  return vec3f(.51,.86,1.15)*(streak+core*1.65)*smoothstep(0.,.36,t)*(1.-smoothstep(.57,1.35,t));
}
// Let a jet drift across the blue gap, then slip behind the cumulus.
fn contrail(p:vec2f) -> vec3f {
  let travel=fract(frame.time/265.+.66)*1170.;
  let d=p-vec2f(740,317)+vec2f(.902,-.432)*(travel-772.2);
  let t=dot(d,vec2f(.902,-.432));
  let away=dot(d,vec2f(.432,.902));
  if abs(away)>74. || t< -10. {return vec3f(0);}
  let plume=fbm(p*.039+frame.time*.02);
  let r=abs(away+(plume-.5)*t*.034+.000029*t*t);
  let line=exp(-sq((r-.87)/(1.06+max(0.,t)*.009)));
  let trail=vec3f(.75,.61,.41)*line*smoothstep(0.,6.,t)*mix(1.,plume,smoothstep(15.,340.,t));
  return (trail+vec3f(1.6)*exp(-length(d)*.76))*(1.-smoothstep(1020.,1165.,travel));
}

@fragment fn finish(@builtin(position) pos:vec4f) -> @location(0) vec4f {
  let uv=pos.xy/frame.screen;
  let staged=frame.stage>.5;
  if staged && frame.stage<3.5 {
    let dayScene=textureSampleLevel(image,linear,uv,0.).rgb;
    let nightScene=textureSampleLevel(starscape,linear,uv,0.).rgb;
    return vec4f(mix(dayScene,nightScene,frame.night),1.);
  }
  let p=design(uv);
  var c=vec3f(0);
  let t=frame.time;
  let q=heavens(uv);
  let local=vec2f(sin(t*.91+q.y*.017),cos(t*.81+q.x*.014));
  let upper=vec2f(uv.x*frame.extent.x,uv.y*frame.extent.y)*(1600./clamp(frame.extent.x,1100.,2050.));
  let leaves=textureSampleLevel(branch,linear,crownUV(upper+local*1.7),0.);
  let bush=textureSampleLevel(flowers,linear,(p+vec2f(480,-768)+local*.74)/vec2f(2560,256),0.);
  if staged && frame.stage<4.5 {
    var dayEnv=textureSampleLevel(image,linear,uv,0.).rgb;
    dayEnv=mix(dayEnv,bush.rgb,bush.a);
    dayEnv=mix(dayEnv,leaves.rgb,leaves.a);
    var nightEnv=textureSampleLevel(starscape,linear,uv,0.).rgb;
    nightEnv=mix(nightEnv,bush.rgb*vec3f(.35,.33,.53)+vec3f(.015,.012,.047),bush.a);
    nightEnv=mix(nightEnv,leaves.rgb*vec3f(.07,.15,.33)+vec3f(.004,.007,.026),leaves.a);
    return vec4f(mix(dayEnv,nightEnv,frame.night),1.);
  }
  if frame.night>0. {
    let scene=textureSampleLevel(starscape,linear,uv,0.);
    let blur=textureSampleLevel(nightGlow,linear,uv,0.).rgb;
    let neighbor=textureSampleLevel(starscape,linear,uv+vec2f(2.,1.)/frame.screen,0.).b;
    let twinkle=sin(t*2.1+p.x*.026+p.y*.095)*sin(t*.8+p.y*.067);
    c=scene.rgb*(1.+smoothstep(.18,.65,scene.b-neighbor)*.52*twinkle*(1.-scene.a));
    c+=meteor(q)*(1.-scene.a);
    c+=blur*vec3f(.6,.49,.42);
    c+=vec3f(1.,.64,.32)*(.33*sparkle((p-vec2f(1378,213))*.7)+.28*sparkle(p-vec2f(802,748)));
    c=mix(c,bush.rgb*vec3f(.35,.33,.53)+vec3f(.015,.012,.047),bush.a);
    c=mix(c,leaves.rgb*vec3f(.07,.15,.33)+vec3f(.004,.007,.026),leaves.a);
    c+=vec3f(1.,.93,.35)*pollen(p)*smoothstep(580.,860.,p.y);
  }
  let night=c;
  if frame.night<1. {
    let scene=textureSampleLevel(image,linear,uv,0.);
    let blur=textureSampleLevel(glow,linear,uv,0.).rgb;
    c=scene.rgb+contrail(q)*(1.-scene.a)+blur*.074;
    c=mix(c,bush.rgb,bush.a);
    c=mix(c,leaves.rgb,leaves.a);
    let flare=distance(upper,vec2f(188,-57));
    c+=vec3f(1.,.91,.55)*(.83*exp(-flare*.006)+.116*exp(-flare*.0025));
    c+=vec3f(.61,.88,1.)*(.61*sparkle((p-vec2f(730,492))*.84)+.52*sparkle(p-vec2f(513,691))+.31*sparkle(p-vec2f(1220,126)));
    let ghost=vec2f(upper.x,upper.y*.95);
    c+=vec3f(.018,.073,.078)*(1.-smoothstep(37.,45.,distance(ghost,vec2f(1018,648))));
    c+=vec3f(.11,.052,.063)*(1.-smoothstep(12.,19.,distance(ghost,vec2f(1186,778))));
    c+=vec3f(1.,.97,.74)*pollen(p)*smoothstep(235.,720.,p.y)*.7;
  }
  c=mix(c,night,frame.night);
  // Highlight shoulder, lens falloff and fine film grain.
  let hi=max(c-.9,vec3f(0));
  c=min(c,vec3f(.9))+.1*(1.-exp(-hi*9.));
  c*=1.-.19*dot(uv-.5,uv-.5);
  c+=(hash(pos.xy)-.5)*.015;
  return vec4f(c,1);
}
`,K=new URL(`towers-euf8FzxW.webp`,import.meta.url).href,q=new URL(`grove-DukLd_91.webp`,import.meta.url).href,J=new URL(`bough-CXzV5M1y.webp`,import.meta.url).href,Y=new URL(`flowers-CBw1acnj.webp`,import.meta.url).href,X=document.querySelector(`canvas`),Z=document.querySelector(`#status`),Q=`rgba16float`,$=`depth24plus`,ee=4;async function te(){let e=await navigator.gpu?.requestAdapter(),t=X.getContext(`webgpu`);if(!e||!t)throw Error(`请使用支持 WebGPU 的浏览器。`);let n=await e.requestDevice(),r=navigator.gpu.getPreferredCanvasFormat(),i=n.queue,a=!1;function o(e){a=!0,console.error(e),Z.textContent=e,document.body.append(Z)}n.addEventListener(`uncapturederror`,e=>o(e.error.message)),n.lost.then(e=>{e.reason!==`destroyed`&&o(`WebGPU 设备已断开，请刷新重试。`)}),t.configure({device:n,format:r});async function s(e){let t=await createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`}),r=[t.width,t.height],a=n.createTexture({size:r,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});return i.copyExternalImageToTexture({source:t},{texture:a},r),t.close(),a.createView()}let[c,l,u,d,f]=await Promise.all([V(n),s(K),s(q),s(J),s(Y)]),p=new URLSearchParams(location.search),m=Number(p.get(`stage`)??0),h=p.has(`freeze`),g=n.createBuffer({size:176,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),_=n.createSampler({minFilter:`linear`,magFilter:`linear`}),v=n.createSampler({minFilter:`linear`,magFilter:`linear`,compare:`less-equal`}),y=n.createTexture({size:[2048,2048],format:$,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}).createView(),b=e=>n.createShaderModule({code:H+e}),x=b(U),S=b(W),w=b(G),T=[12,12,8].map((e,t)=>({arrayStride:e,attributes:[{shaderLocation:t,offset:0,format:e===12?`float32x3`:`float32x2`}]})),E={format:$,depthWriteEnabled:!0,depthCompare:`less`},D={...E,depthWriteEnabled:!1},O={count:ee},k=n.createRenderPipeline({layout:`auto`,vertex:{module:x,entryPoint:`shadow`,buffers:T},depthStencil:E}),A=e=>n.createRenderPipeline({layout:`auto`,vertex:{module:x,entryPoint:`vert`,buffers:T},fragment:{module:x,entryPoint:e?`glass`:`paint`,targets:[{format:Q,blend:e?{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}:void 0}]},depthStencil:e?D:E,multisample:O}),j=A(!1),M=A(!0),N=n.createRenderPipeline({layout:`auto`,vertex:{module:S,entryPoint:`fullscreen`},fragment:{module:S,entryPoint:`sky`,targets:[{format:Q}]},depthStencil:D,multisample:O});function P(e,t=0,i=0){return n.createRenderPipeline({layout:`auto`,vertex:{module:w,entryPoint:`fullscreen`},fragment:{module:w,entryPoint:e,constants:{stepX:t,stepY:i},targets:[{format:e===`finish`?r:Q}]}})}let F=P(`diffuse`,1,0),I=P(`diffuse`,0,1),L=P(`finish`);function R(e,...t){let r=[{binding:0,resource:{buffer:g}}];return t.forEach((e,t)=>{e&&r.push({binding:t+1,resource:e})}),n.createBindGroup({layout:e.getBindGroupLayout(0),entries:r})}let z=R(k),B=R(N,_,l,u),te=R(j,_,c.maps.createView(),y,v,d,u),ne=R(M,_,null,null,null,d);function re(e,t){let n=Math.max(920,Math.min(1e3,Math.sqrt(14e5*t/e))),r=Math.min(t/n,e/888),a=e/r,o=t/r,s=Math.min(800,363+a*.29),c=-11*Math.PI/180,l=27*Math.PI/180,u=[6+98*Math.cos(c),98*Math.sin(c),6],d=C.lookAt(u,[6,0,6+98*Math.tan(l)],[0,0,1]),f=C.perspective(2*Math.atan(o*.001*Math.tan(l)),e/t,1,700);f[8]=(s-672)*2/a,f[9]=1-1e3/o;let p=C.lookAt([48,-118,184],[10,0,20],[0,0,1]),h=new Float32Array(44);h.set(C.multiply(f,d)),h.set([e,t,a,o,s-a/2,1e3-o],16),h.set(C.multiply(C.ortho(-70,70,-70,70,1,400),p),24),h[40]=m,i.writeBuffer(g,0,h)}let ie=[],ae=[];function oe(e,t=1,r=1,i=!1){let a=[X.width/r,X.height/r],o=GPUTextureUsage.RENDER_ATTACHMENT|(t===1?GPUTextureUsage.TEXTURE_BINDING:0),s=n.createTexture({size:a,format:e,sampleCount:t,usage:o});return(i?ae:ie).push(s),s.createView()}function se(e,t,n,r){let i=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}]});i.setPipeline(n),i.setBindGroup(0,r),i.draw(3),i.end()}let ce;function le(){let e=Math.min(devicePixelRatio,Math.sqrt(41e5/(innerWidth*innerHeight)),n.limits.maxTextureDimension2D/Math.max(innerWidth,innerHeight));X.width=Math.max(4,Math.floor(innerWidth*e/4)*4),X.height=Math.max(4,Math.floor(innerHeight*e/4)*4),re(X.width,X.height),ie.splice(0).forEach(e=>e.destroy());let t=oe(Q,ee,1,!0),r=oe($,ee,1,!0),a=oe(Q,1,4,!0),o=n.createCommandEncoder(),s=o.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:y,depthLoadOp:`clear`,depthStoreOp:`store`,depthClearValue:1}});s.setPipeline(k),s.setBindGroup(0,z),c.draw(s,!1),s.end(),i.submit([o.finish()]);function l(e){let o=oe(Q),s=oe(Q,1,4);i.writeBuffer(g,88,new Float32Array([e]));let l=n.createCommandEncoder(),u=l.beginRenderPass({colorAttachments:[{view:t,resolveTarget:o,loadOp:`clear`,storeOp:`discard`}],depthStencilAttachment:{view:r,depthLoadOp:`clear`,depthStoreOp:`discard`,depthClearValue:1}});return u.setPipeline(N),u.setBindGroup(0,B),u.draw(3),u.setPipeline(j),u.setBindGroup(0,te),c.draw(u,!1,!0),m!==1&&(u.setPipeline(M),u.setBindGroup(0,ne),c.draw(u,!0)),u.end(),se(l,a,F,R(F,_,o)),se(l,s,I,R(I,_,a)),i.submit([l.finish()]),{scene:o,bloom:s}}let u=l(0),p=l(1);ce=R(L,_,u.scene,u.bloom,d,f,p.scene,p.bloom),ae.splice(0).forEach(e=>e.destroy())}let ue=new Float32Array(2),de=!0,fe=!1,pe=0,me=0;function he(e){if(a)return;de&&=(le(),!1),pe=Math.min(1,Math.max(0,pe+(fe?1:-1)*(e-me)/650)),me=e,ue[0]=pe*pe*(3-2*pe),ue[1]=h?0:e*.001,i.writeBuffer(g,88,ue);let r=n.createCommandEncoder();se(r,t.getCurrentTexture().createView(),L,ce),i.submit([r.finish()]),requestAnimationFrame(he)}addEventListener(`resize`,()=>{de=!0});let ge=()=>{fe=!fe};addEventListener(`keydown`,e=>{e.code!==`KeyT`||e.repeat||e.metaKey||e.ctrlKey||e.altKey||ge()}),X.addEventListener(`pointerup`,e=>{e.pointerType===`touch`&&e.isPrimary&&ge()}),a||(requestAnimationFrame(he),Z.remove())}te().catch(e=>{Z.textContent=String(e),console.error(e)});