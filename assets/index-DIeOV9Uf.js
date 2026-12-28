(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var hr=`attached`,rd=1e3,_d=1001,vm=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,ae=35840,M=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2200,ut=2201,dt=2202,N=2300,ft=2301,pt=2302,mt=2303,P=2400,ht=2401,gt=2402,_t=2500,vt=2501,yt=3200,bt=`srgb`,xt=`srgb-linear`,St=`linear`,Ct=`srgb`,wt=7680,Tt=35044,Et=35048,en=2e3;function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in nn||(nn[t]=!0,F(...e))}var sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ln=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+`-`+ln[t&255]+ln[t>>8&255]+`-`+ln[t>>16&15|64]+ln[t>>24&255]+`-`+ln[n&63|128]+ln[n>>8&255]+`-`+ln[n>>16&255]+ln[n>>24&255]+ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:L,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sn=new z,Cn=new xn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new B,Tn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?St:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=tn(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new z,ur=class e extends cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_d,i=_d,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=pn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rd:e.x-=Math.floor(e.x);break;case _d:e.x=e.x<0?0:1;break;case vm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rd:e.y-=Math.floor(e.y);break;case _d:e.y=e.y<0?0:1;break;case vm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=L(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=_d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=_d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new z,_r=new V,vr=new z(0,0,0),yr=new z(1,1,1),br=new z,xr=new z,Sr=new z,Cr=new V,wr=new xn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new z,ni=new xn,ri=new V,ii=new z,ai=new z,oi=new z,si=new xn,ci=new z(1,0,0),li=new z(0,1,0),ui=new z(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=!0,gi=!0,_i=class e extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Tr,r=new xn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=hi,this.matrixWorldAutoUpdate=gi,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?I(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi=e}};_i.DEFAULT_UP=new z(0,1,0);var vi=class extends _i{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=mn(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=xi[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return er.workingToColorSpace(Ti.copy(this),e),Math.round(L(Ti.r*255,0,255))*65536+Math.round(L(Ti.g*255,0,255))*256+Math.round(L(Ti.b*255,0,255))}getHexString(e=bt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=bt){er.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci),Si.s===0&&(Si.h=Ci.h),Ci.s===0&&(Ci.h=Si.h);let n=hn(Si.h,Ci.h,t),r=hn(Si.s,Ci.s,t),i=hn(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new H;H.NAMES=xi;var Ei=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends _i{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new dr,fa=new dr,pa=new dr,ma=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new z,new z,new z,new z,new z,new z,new z,new z],_a=new z,va=new ha,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new z,ao=new R,oo=0,so=class extends cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ha,fo=new z,po=new z,mo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new V,_o=new _i,vo=new z,yo=new ha,bo=new ha,xo=new z,So=new z,Co=new z,wo=class e extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,yo.min),Co.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(So.addVectors(yo.min,bo.min),Co.addVectors(yo.max,bo.max),yo.expandByPoint(So),yo.expandByPoint(Co)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tt,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var es=new z,ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_n(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix4(e),this.setXYZ(t,es.x,es.y,es.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyNormalMatrix(e),this.setXYZ(t,es.x,es.y,es.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.transformDirection(e),this.setXYZ(t,es.x,es.y,es.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.round(e*t)}},ns=new z,rs=new z,is=new B,as=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,us=new z,ds=new z,fs=new z,ps=new R,ms=new R,hs=new V,gs=new z,_s=new z,vs=new z,ys=new R,bs=new R,xs=new R,Ss=class extends _i{constructor(e=new cs){if(super(),this.isSprite=!0,this.type=`Sprite`,ls===void 0){ls=new wo;let e=new To(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute(`position`,new ts(e,3,0,!1)),ls.setAttribute(`uv`,new ts(e,2,3,!1))}this.geometry=ls,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ds.setFromMatrixScale(this.matrixWorld),hs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Cs(gs.set(-.5,-.5,0),fs,a,ds,r,i),Cs(_s.set(.5,-.5,0),fs,a,ds,r,i),Cs(vs.set(.5,.5,0),fs,a,ds,r,i),ys.set(0,0),bs.set(1,0),xs.set(1,1);let o=e.ray.intersectTriangle(gs,_s,vs,!1,us);if(o===null&&(Cs(_s.set(-.5,.5,0),fs,a,ds,r,i),bs.set(0,1),(o=e.ray.intersectTriangle(gs,vs,_s,!1,us))===null))return;let s=e.ray.origin.distanceTo(us);s<e.near||s>e.far||t.push({distance:s,point:us.clone(),uv:ma.getInterpolation(us,gs,_s,vs,ys,bs,xs,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cs(e,t,n,r,i,a){ps.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ms.copy(ps):(ms.x=a*ps.x-i*ps.y,ms.y=i*ps.x+a*ps.y),e.copy(t),e.x+=ms.x,e.y+=ms.y,e.applyMatrix4(hs)}var ws=new z,Ts=new z,Es=new z,ec=new z,tc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ts.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ec.dot(this.direction),s=-ec.dot(Es),c=ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ts).addScaledVector(Es,d),f}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),r=ws.dot(ws)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=ee-j*k,se=O-re*k,ce=A-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},W=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nc=new V,rc=new tc,ic=new mo,ac=new z,oc=new z,sc=new z,cc=new z,lc=new z,uc=new z,dc=new z,fc=new R,pc=new R,mc=new R,hc=new dr,gc=new dr,_c=new z,vc=new z,G=class extends _i{constructor(e=new wo,t=new W){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hc.fromBufferAttribute(a[e],t),o?gc.addScaledVector(hc,r):gc.addScaledVector(hc.sub(n),r))}n.add(gc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),rc.copy(e.ray).recast(e.near),ic.containsPoint(rc.origin)===!1&&(rc.intersectSphere(ic,ac)===null||rc.origin.distanceToSquared(ac)>(e.far-e.near)**2)||(nc.copy(i).invert(),rc.copy(e.ray).applyMatrix4(nc),(n.boundingBox===null||rc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=yc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=yc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=yc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=yc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,oc),e.getVertexAttribute(`position`,c,sc),e.getVertexAttribute(`position`,l,cc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vc.copy(s),vc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vc);return c<n.near||c>n.far?null:{distance:c,point:vc.clone(),object:e}}(e,t,n,r,oc,sc,cc,_c);if(u){let t=new z;ma.getBarycoord(_c,oc,sc,cc,t),i&&(e.getVertexAttribute(`uv`,s,fc),e.getVertexAttribute(`uv`,c,pc),e.getVertexAttribute(`uv`,l,mc),u.uv=new R().addScaledVector(fc,t.x).addScaledVector(pc,t.y).addScaledVector(mc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fc),e.getVertexAttribute(`uv1`,c,pc),e.getVertexAttribute(`uv1`,l,mc),u.uv1=new R().addScaledVector(fc,t.x).addScaledVector(pc,t.y).addScaledVector(mc,t.z)),o&&(e.getVertexAttribute(`normal`,s,lc),e.getVertexAttribute(`normal`,c,uc),e.getVertexAttribute(`normal`,l,dc),u.normal=new z().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ma.getNormal(oc,sc,cc,n.normal),u.face=n,u.barycoord=t}return u}var bc=new dr,xc=new dr,Sc=new dr,Cc=new dr,wc=new dr,Tc=new z,Ec=new mo,el=new V,tl=new tc,nl=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=hr,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(r),e.ray.intersectsSphere(Ec)!==!1&&(el.copy(r).invert(),tl.copy(e.ray).applyMatrix4(el),this.boundingBox===null||tl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,tl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(wc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wc),n.x=wc.x,n.y=wc.y,n.z=wc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xc.fromBufferAttribute(r.attributes.skinIndex,e),Sc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bc.copy(t),t.set(0,0,0,0)):(bc.set(t.x,t.y,t.z,1),t.set(0,0,0)),bc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Sc.getComponent(e);if(r!==0){let i=xc.getComponent(e);Cc.copy(bc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Cc,r)}}return t.isVector4&&(t.w=bc.w),t.applyMatrix4(this.bindMatrixInverse)}},rl=class extends _i{constructor(){super(),this.isBone=!0,this.type=`Bone`}},il=class extends ur{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},al=new V,ol=new V,sl=class e{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ol;al.multiplyMatrices(i,t[r]),al.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new il(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new rl),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cl=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ll=new V,ul=new V,dl=[],fl=new ha,pl=new V,ml=new G,hl=new mo,gl=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),fl.copy(e.boundingBox).applyMatrix4(ll),this.boundingBox.union(fl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),hl.copy(e.boundingSphere).applyMatrix4(ll),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(n),e.ray.intersectsSphere(hl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ll),ul.multiplyMatrices(n,ll),ml.matrixWorld=ul,ml.raycast(e,dl);for(let e=0,n=dl.length;e<n;e++){let n=dl[e];n.instanceId=i,n.object=this,t.push(n)}dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_l=new mo,vl=new R(.5,.5),yl=new z,bl=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=en,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){return _l.center.set(0,0,0),_l.radius=.7071067811865476+vl.distanceTo(e.center),_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new V,Sl=class e{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bl),n[e].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cl=class extends ss{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new z,Tl=new z,El=new V,eu=new tc,tu=new mo,nu=new z,ru=new z,iu=class extends _i{constructor(e=new wo,t=new Cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wl.fromBufferAttribute(t,e-1),Tl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new U(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=au(this,e,eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=au(this,e,eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=au(this,e,eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=au(this,e,eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function au(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wl.fromBufferAttribute(s,i),Tl.fromBufferAttribute(s,a),n.distanceSqToSegment(wl,Tl,nu,ru)>r)return;nu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ou=new z,su=new z,cu=class extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ou.fromBufferAttribute(t,e),su.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ou.distanceTo(su);e.setAttribute(`lineDistance`,new U(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},lu=class extends iu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},uu=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new V,fu=new tc,pu=new mo,mu=new z,hu=class extends _i{constructor(e=new wo,t=new uu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pu.copy(n.boundingSphere),pu.applyMatrix4(r),pu.radius+=i,e.ray.intersectsSphere(pu)===!1)return;du.copy(r).invert(),fu.copy(e.ray).applyMatrix4(du);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mu.fromBufferAttribute(l,n),gu(mu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mu.fromBufferAttribute(l,a),gu(mu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gu(e,t,n,r,i,a,o){let s=fu.distanceSqToPoint(e);if(s<n){let n=new z;fu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _u=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vu=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yu=class extends ur{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bu=class extends yu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xu=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Su=class e extends wo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cu=class e extends wo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wu=class e extends wo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tu=class e extends wo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eu=class e extends Tu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ed=class e extends wo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},td=class e extends ed{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(L(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(L(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function t(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var id=new z,ad=new z,od=new t,sd=new t,cd=new t,ld=class extends nd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ad.subVectors(n[0],n[1]).add(n[0]),s=ad);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(id.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=id),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),od.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),sd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),cd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(od.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),sd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),cd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(od.calc(o),sd.calc(o),cd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ud=class e extends ed{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dd=class e extends ed{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fd=class e extends wo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pd=class e extends wo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},K=class e extends wo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},md=class e extends ed{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hd=class e extends wo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vd(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=gd(e[n]);for(let e in r)t[e]=r[e]}return t}function vd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var bd={clone:gd,merge:n},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cd=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wd=class extends Cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Td=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends Td{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return L(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ef=class extends ss{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new H(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tf=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function of(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function sf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function cf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var lf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},uf=class extends lf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},df=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ff=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pf=class extends lf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=gf(n,t,g,y,r);i[p]=mf(x,o,_,b,m)}return i}};function mf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function hf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function gf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=mf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=hf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _f=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=af(t,this.TimeBufferType),this.values=af(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:af(e.times,Array),values:af(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Array),outTangents:af(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case N:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return N;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;of(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;of(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,of(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function vf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function yf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_f.prototype.ValueTypeName=``,_f.prototype.TimeBufferType=Float32Array,_f.prototype.ValueBufferType=Float32Array,_f.prototype.DefaultInterpolation=ft;var bf=class extends _f{constructor(e,t,n){super(e,t,n)}};bf.prototype.ValueTypeName=`bool`,bf.prototype.ValueBufferType=Array,bf.prototype.DefaultInterpolation=N,bf.prototype.InterpolantFactoryMethodLinear=void 0,bf.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}};xf.prototype.ValueTypeName=`color`;var Sf=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}};Sf.prototype.ValueTypeName=`number`;var Cf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},wf=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cf(this.times,this.values,this.getValueSize(),e)}};wf.prototype.ValueTypeName=`quaternion`,wf.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends _f{constructor(e,t,n){super(e,t,n)}};Tf.prototype.ValueTypeName=`string`,Tf.prototype.ValueBufferType=Array,Tf.prototype.DefaultInterpolation=N,Tf.prototype.InterpolantFactoryMethodLinear=void 0,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends _f{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`vector`;var ep=class{constructor(e=``,t=-1,n=[],r=_t){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(tp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(_f.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=sf(o);o=cf(o,1,c),s=cf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Sf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Sf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Ef;case`color`:return xf;case`quaternion`:return wf;case`bool`:case`boolean`:return bf;case`string`:return Tf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Float32Array),outTangents:af(e.settings.outTangents,Float32Array)}),n}var np={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ip=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ap=class{constructor(e){this.manager=e===void 0?ip:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ap.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var op={},sp=class extends Error{constructor(e,t){super(e),this.response=t}},cp=class extends ap{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=np.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(op[e]!==void 0){op[e].push({onLoad:t,onProgress:n,onError:r});return}op[e]=[],op[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=op[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new sp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{np.add(`file:${e}`,t);let n=op[e];delete op[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=op[e];if(n===void 0)throw this.manager.itemError(e),t;delete op[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},lp=new WeakMap,up=class extends ap{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=np.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lp.get(a);e===void 0&&(e=[],lp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=tn(`img`);function s(){l(),t&&t(this);let n=lp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),np.remove(`image:${e}`);let n=lp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),np.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dp=class extends ap{constructor(e){super(e)}load(e,t,n,r){let i=new ur,a=new up(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fp=class extends _i{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pp=class extends fp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mp=new V,hp=new z,gp=new z,_p=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vp=new z,yp=new xn,bp=new z,xp=class extends _i{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sp=new z,Cp=new R,wp=new R,Tp=class extends xp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z),Sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,wp),t.subVectors(wp,Cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ep=class extends _p{constructor(){super(new Tp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},em=class extends fp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Ep}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tm=class extends _p{constructor(){super(new Tp(90,1,.5,500)),this.isPointLightShadow=!0}},nm=class extends fp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rm=class extends xp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},im=class extends _p{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},am=class extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new im}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},om=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},sm=class extends wo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cm=new WeakMap,lm=class extends ap{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=np.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{cm.has(a)===!0?(r&&r(cm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return np.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),cm.set(s,t),np.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});np.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},um=-90,dm=1,fm=class extends _i{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tp(um,dm,e,t);r.layers=this.layers,this.add(r);let i=new Tp(um,dm,e,t);i.layers=this.layers,this.add(i);let a=new Tp(um,dm,e,t);a.layers=this.layers,this.add(a);let o=new Tp(um,dm,e,t);o.layers=this.layers,this.add(o);let s=new Tp(um,dm,e,t);s.layers=this.layers,this.add(s);let c=new Tp(um,dm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pm=class extends Tp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hm(){this._document.hidden===!1&&this.reset()}var gm=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){xn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;xn.multiplyQuaternionsFlat(e,a,e,t,e,n),xn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},_m=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,ym=`((?:WC+[\\/:])*)`.replace(`WC`,r),bm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),xm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),Sm=RegExp(`^`+ym+`([^\\[\\]:\\/]+)?`+bm+xm+`$`),Cm=[`material`,`materials`,`bones`,`map`],wm=[`__proto__`,`constructor`,`prototype`],Tm=class{constructor(e,t,n){let r=n||Em.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Em=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_m,``)}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wm.includes(r)||wm.includes(n.objectIndex)||wm.includes(i)||wm.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Em.Composite=Tm,Em.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Em.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Em.prototype.GetterByBindingType=[Em.prototype._getValue_direct,Em.prototype._getValue_array,Em.prototype._getValue_arrayElement,Em.prototype._getValue_toArray],Em.prototype.SetterByBindingTypeAndVersioning=[[Em.prototype._setValue_direct,Em.prototype._setValue_direct_setNeedsUpdate,Em.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_array,Em.prototype._setValue_array_setNeedsUpdate,Em.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_arrayElement,Em.prototype._setValue_arrayElement_setNeedsUpdate,Em.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Em.prototype._setValue_fromArray,Em.prototype._setValue_fromArray_setNeedsUpdate,Em.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eh=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:P,endingEnd:P};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ut,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case vt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case _t:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===dt;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=ht,r.endingEnd=ht):(r.endingStart=e?this.zeroSlopeAtStart?ht:P:gt,r.endingEnd=t?this.zeroSlopeAtEnd?ht:P:gt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},th=new Float32Array(1),nh=class extends cn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new gm(Em.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new df(new Float32Array(2),new Float32Array(2),1,th),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?ep.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?_t:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new eh(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?ep.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},rh=new V,ih=class{constructor(e,t,n=0,r=1/0){this.ray=new tc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):I(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(ah),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)oh(e[r],this,n,t);return n.sort(ah),n}};function ah(e,t){return e.distance-t.distance}function oh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)oh(r[e],t,n,!0)}}var sh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,F(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ch(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function uh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var dh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},fh=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _u(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Su(5,5,5),i=new Cd({name:`CubemapFromEquirect`,uniforms:gd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new fm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ph=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fm(1,10,null),this._boxMesh=new G(new Su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mh(e,t,n){return new fh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:xt,depthBuffer:n})}function hh(e,t,n){return new Cd({name:e,uniforms:t,vertexShader:dh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gh(e){return hh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _h(e){return hh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vh=256,yh=256,bh=512,xh=class{constructor(e){this._cubeMapGenerator=new ph(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),vh),o=Math.min(2*a,yh),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),yh),bh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},Sh={basic:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:dh.meshbasic_vert,fragmentShader:dh.meshbasic_frag},lambert:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:dh.meshlambert_vert,fragmentShader:dh.meshlambert_frag},phong:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dh.meshphong_vert,fragmentShader:dh.meshphong_frag},standard:{uniforms:n([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dh.meshphysical_vert,fragmentShader:dh.meshphysical_frag},toon:{uniforms:n([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new H(0)}}]),vertexShader:dh.meshtoon_vert,fragmentShader:dh.meshtoon_frag},matcap:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:dh.meshmatcap_vert,fragmentShader:dh.meshmatcap_frag},points:{uniforms:n([q.points,q.fog]),vertexShader:dh.points_vert,fragmentShader:dh.points_frag},dashed:{uniforms:n([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dh.linedashed_vert,fragmentShader:dh.linedashed_frag},depth:{uniforms:n([q.common,q.displacementmap]),vertexShader:dh.depth_vert,fragmentShader:dh.depth_frag},normal:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:dh.meshnormal_vert,fragmentShader:dh.meshnormal_frag},sprite:{uniforms:n([q.sprite,q.fog]),vertexShader:dh.sprite_vert,fragmentShader:dh.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dh.background_vert,fragmentShader:dh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:dh.backgroundCube_vert,fragmentShader:dh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dh.cube_vert,fragmentShader:dh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dh.equirect_vert,fragmentShader:dh.equirect_frag},distance:{uniforms:n([q.common,q.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dh.distance_vert,fragmentShader:dh.distance_frag},shadow:{uniforms:n([q.lights,q.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:dh.shadow_vert,fragmentShader:dh.shadow_frag}};Sh.physical={uniforms:n([Sh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:dh.meshphysical_vert,fragmentShader:dh.meshphysical_frag};var Ch={r:0,b:0,g:0},wh=new V,Th=new B;Th.set(-1,0,0,0,1,0,0,0,1);function Eh(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Ch,yd(e)),n.buffers.color.setClear(Ch.r,Ch.g,Ch.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Su(1,1,1),new Cd({name:`BackgroundCubeMaterial`,uniforms:gd(Sh.backgroundCube.uniforms),vertexShader:Sh.backgroundCube.vertexShader,fragmentShader:Sh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=er.getTransfer(i.colorSpace)!==Ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new fd(2,2),new Cd({name:`BackgroundMaterial`,uniforms:gd(Sh.background.uniforms),vertexShader:Sh.background.vertexShader,fragmentShader:Sh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==Ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function eg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ng(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ig=256,ag=3,og=20,sg=256,cg=16,lg=3,ug=new z,dg=new H,fg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ug}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dg));let h=new fm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mh(e,!1,!1),n=Math.log2(e)-ag;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=hh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function pg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _g(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function vg(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new mr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function yg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var bg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xg(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wo;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let d=new wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new rm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sg=new ur,Cg=new yu(1,1),wg=new bu(1),Tg=new mr,Eg=new e,e_=new _u,t_=[],n_=[],r_=new Float32Array(16),i_=new Float32Array(9),a_=new Float32Array(4);function o_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=t_[i];if(a===void 0&&(a=new Float32Array(i),t_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function s_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function c_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function l_(e,t){let n=n_[t];n===void 0&&(n=new Int32Array(t),n_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2fv(this.addr,t),c_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(s_(n,t))return;e.uniform3fv(this.addr,t),c_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4fv(this.addr,t),c_(n,t)}}function m_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;a_.set(r),e.uniformMatrix2fv(this.addr,!1,a_),c_(n,r)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;i_.set(r),e.uniformMatrix3fv(this.addr,!1,i_),c_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),c_(n,t)}else{if(s_(n,r))return;r_.set(r),e.uniformMatrix4fv(this.addr,!1,r_),c_(n,r)}}function __(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2iv(this.addr,t),c_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s_(n,t))return;e.uniform3iv(this.addr,t),c_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4iv(this.addr,t),c_(n,t)}}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s_(n,t))return;e.uniform2uiv(this.addr,t),c_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s_(n,t))return;e.uniform3uiv(this.addr,t),c_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s_(n,t))return;e.uniform4uiv(this.addr,t),c_(n,t)}}function T_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function E_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?T_(Cg):Sg,n.setTexture2D(t||a,i)}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eg,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?T_(wg):e_,n.setTextureCube(t||a,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tg,i)}function r1(e,t){e.uniform1fv(this.addr,t)}function i1(e,t){let n=o_(t,this.size,2);e.uniform2fv(this.addr,n)}function a1(e,t){let n=o_(t,this.size,3);e.uniform3fv(this.addr,n)}function o1(e,t){let n=o_(t,this.size,4);e.uniform4fv(this.addr,n)}function s1(e,t){let n=o_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c1(e,t){let n=o_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l1(e,t){let n=o_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u1(e,t){e.uniform1iv(this.addr,t)}function d1(e,t){e.uniform2iv(this.addr,t)}function f1(e,t){e.uniform3iv(this.addr,t)}function p1(e,t){e.uniform4iv(this.addr,t)}function m1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function g1(e,t){e.uniform3uiv(this.addr,t)}function _1(e,t){e.uniform4uiv(this.addr,t)}function v1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i),o;s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?T_(Cg):Sg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i);s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eg,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i),o;s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?T_(wg):e_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=l_(n,i);s_(r,a)||(e.uniform1iv(this.addr,a),c_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tg,a[e])}var S1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return h_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return b_;case 5125:return x_;case 36294:return S_;case 36295:return C_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}(t.type)}},C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return x1}}(t.type)}},w1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T1=/(\w+)(\])?(\[|\.)?/g;function E1(e,t){e.seq.push(t),e.map[t.id]=t}function e0(e,t,n){let r=e.name,i=r.length;for(T1.lastIndex=0;;){let a=T1.exec(r),o=T1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E1(n,l===void 0?new S1(s,e,t):new C1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w1(s),E1(n,e)),n=e}}}var t0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r0=37297,i0=0,a0=new B;function o0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c0=new z;function l0(e){return e!==``}function u0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function p0(e){return e.replace(f0,m0)}function m0(e,t){let n=dh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p0(n)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(e){return e.replace(h0,_0)}function _0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var y0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b0={302:`ENVMAP_MODE_REFRACTION`},x0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l0).join(`
`)).length>0&&(g+=`
`)):(h=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l0).join(`
`),g=[v0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s0[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dh.colorspace_pars_fragment,function(e,t){let n=function(e){er._getMatrix(a0,er.workingColorSpace,e);let t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case Ct:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(c0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c0.x.toFixed(4)}, ${c0.y.toFixed(4)}, ${c0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l0).join(`
`)),o=p0(o),o=u0(o,n),o=d0(o,n),s=p0(s),s=u0(s,n),s=d0(s,n),o=g0(o),s=g0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n0(i,i.VERTEX_SHADER,v),x=n0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o0(i,b,`vertex`),n=o0(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C0=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}},T0=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function E0(e,t,n,r,i,a){let o=new Er,s=new w0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sh[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sh[t];n=bd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tv),r.length>1&&r.sort(t||nv),i.length>1&&i.sort(t||nv)}}}function iv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new rv,e.set(t,[i])):n>=r.length?(i=new rv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var ov=0;function sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cv(e){let t=new av,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ov++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function lv(e){let t=new cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lv(e),t.set(n,[a])):r>=i.length?(a=new lv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],mv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],hv=new V,gv=new z,_v=new z;function vv(e,t,n){let r=new bl,a=new R,o=new R,c=new dr,l=new nf,u=new rf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new wo;y.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){F(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new yu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new fh(a.x),p.map.depthTexture=new bu(a.x,h)):(p.map=new pr(a.x,a.y),p.map.depthTexture=new yu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gv.setFromMatrixPosition(d.matrixWorld),e.position.copy(gv),_v.copy(e.position),_v.add(pv[t]),e.up.copy(mv[t]),e.lookAt(_v),e.updateMatrixWorld(),n.makeTranslation(-gv.x,-gv.y,-gv.z),hv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(hv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yv(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new dr().fromArray(re),M=new dr().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function bv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new R,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):tn(`canvas`)}function w(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?St:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=er.getPrimaries(er.workingColorSpace),r=i.colorSpace===``?null:er.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[rd]:e.REPEAT,[_d]:e.CLAMP_TO_EDGE,[vm]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,le[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=i.colorSpace===``?null:er.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Ce(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ch(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ch(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Se(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(u.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=oe;return e>=u.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}b.clear(),_.clear()}}function xv(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cd({vertexShader:Sv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new fd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tv=class extends cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new wv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new R,O=null,k=null,A=new Tp;A.viewport=new dr;let te=new Tp;te.viewport=new dr;let ne=[A,te],j=new pm,re=null,ie=null;function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new bi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new yu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new lh;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Tp,o.layers.enable(n),o.viewport=new dr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new xu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Ev=new V,ey=new B;ey.set(-1,0,0,0,1,0,0,0,1);function ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ey),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ny(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iy=null,ay=class{constructor(e={}){let{canvas:t=function(){let e=tn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=bt;let de=0,fe=0,pe=null,me=-1,he=null,ge=new dr,_e=new dr,ve=null,ye=new H(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new dr(0,0,xe,Se),et=new dr(0,0,xe,Se),tt=!1,nt=new bl,rt=new Sl,it=!1,at=!1,ot=new V,st=new z,ct=new dr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,ht,gt,_t,vt,yt,xt,St,Ct,wt,Tt,Et,nn,an,on,sn,cn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),I(`WebGLRenderer: `+e.message),e}function pn(){pt=new mg(N),pt.init(),un=new xv(N,pt),mt=new ng(N,pt,e,un),P=new yv(N,pt),mt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),ht=new _g(N),gt=new ev,_t=new bv(N,pt,P,gt,mt,un,ht),vt=new pg(M),yt=new uh(N),dn=new eg(N,yt),xt=new hg(N,yt,ht,dn),St=new yg(N,xt,yt,dn,ht),sn=new vg(N,mt,_t),nn=new rg(gt),Ct=new E0(M,vt,pt,mt,dn,nn),wt=new ty(M,gt),Tt=new iv,Et=new uv(pt),on=new Eh(M,vt,P,St,S,c),an=new vv(M,St,mt),fn=new ny(N,ht,mt,P),cn=new tg(N,pt,ht),ln=new gg(N,pt,ht),ht.programs=Ct.programs,M.capabilities=mt,M.extensions=pt,M.properties=gt,M.renderLists=Tt,M.shadowMap=an,M.state=P,M.info=ht}C!==1009&&(ae=new xg(C,t.width,t.height,o,r,i));let L=new Tv(M,N);function mn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),oe=!0}function hn(){rn(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;pn(),ht.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function gn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=gt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),gt.remove(e)}(t)}function vn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=L,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){L.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(on.getClearColor())},this.setClearColor=function(){on.setClearColor(...arguments)},this.getClearAlpha=function(){return on.getClearAlpha()},this.setClearAlpha=function(){on.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=on.getClearColor(),r=on.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),ae!==null&&ae.dispose(),on.dispose(),Tt.dispose(),Et.dispose(),_t.dispose(),gt.dispose(),vt.dispose(),St.dispose(),xt.dispose(),dn.dispose(),fn.dispose(),Ct.dispose(),L.dispose(),L.removeEventListener(`sessionstart`,bn),L.removeEventListener(`sessionend`,R),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:er.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(g=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=gt.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=gt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):tr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&sn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(iy===null&&(iy=new il(ry,16,16,k,_),iy.name=`DFG_LUT`,iy.minFilter=s,iy.magFilter=s,iy.wrapS=_d,iy.wrapT=_d,iy.generateMipmaps=!1,iy.needsUpdate=!0),iy)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}t0.upload(N,nr(b),A,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t0.upload(N,nr(b),A,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,w),fn.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;dn.setup(i,r,c,n,l);let g,v=cn;if(l!==null&&(g=yt.get(l),(v=ln).setIndex(g)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=gt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=Et.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&an.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=gt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){xn.stop()}function R(){xn.start()}let xn=new lh;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=St.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,ct.z,s,t)}}else a.visible&&ne.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function B(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&on.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),wn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=lt);let r=gt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Ct.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=gt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=gt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){yn=e,L.setAnimationLoop(e),e===null?xn.stop():xn.start()},L.addEventListener(`sessionstart`,bn),L.addEventListener(`sessionend`,R),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=L.enabled===!0&&L.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(t),t=L.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=Et.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,en,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),ne=Tt.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,L.enabled===!0&&L.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,M.sortObjects)}Sn(e,t,0,M.sortObjects),ne.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&ne.sort(we,Te),(ut=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1)&&on.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(an.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)B(n,r,e,i[t]);ut&&on.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(ne,e,n,n.viewport)}}else r.length>0&&B(n,r,e,t),ut&&on.render(e),Cn(ne,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),dn.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=gt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),gt.get(e.texture).__webglTexture=t,gt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=gt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=gt.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,gt.get(e.texture).__webglTexture,gt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&gt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=gt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?gt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=gt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=gt.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=gt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=gt.get(e),r=gt.get(t),h=gt.get(n.__renderTarget),g=gt.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||gt.has(e)){let n=gt.get(e),r=gt.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){gt.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},oy=[`hit`,`hit-crit`,`minion-death`,`gold`,`level-up`,`buy`,`kill`,`assist`,`death`,`respawn`,`recall`,`spawn-heal`,`turret-fire`,`turret-destroyed`,`boss-spawn`,`victory`,`defeat`,`skill-cast`,`ultimate`],sy={"lobby-loop":2352e3/44100,"match-loop":2419200/44100,"match-loop-2":51.2,"boss-loop":2016e3/44100},cy=new class{ctx=null;musicGain=null;sfxGain=null;buffers=new Map;loading=null;music=null;musicName=null;matchFlip=0;muted=!1;ensure(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.gain.value=this.muted?0:.22,this.sfxGain.gain.value=this.muted?0:.72,this.musicGain.connect(this.ctx.destination),this.sfxGain.connect(this.ctx.destination)}return this.ctx.state===`suspended`&&this.ctx.resume(),this.load(),this.ctx}unlock(){this.ensure()}toggle(){return this.muted=!this.muted,this.musicGain&&(this.musicGain.gain.value=this.muted?0:.22),this.sfxGain&&(this.sfxGain.gain.value=this.muted?0:.72),this.muted}load(){if(this.loading)return this.loading;let e=this.ctx;return e?(this.loading=(async()=>{let t=[...oy,...Object.keys(sy)];await Promise.all(t.map(async t=>{try{let n=await(await fetch(`./audio/${t}.mp3`)).arrayBuffer(),r=await e.decodeAudioData(n.slice(0));this.buffers.set(t,r)}catch(e){console.warn(`Audio ${t} failed`,e)}})),this.musicName&&this.playLoop(this.musicName)})(),this.loading):Promise.resolve()}play(e,t=1){if(this.muted)return;let n=this.ensure(),r=this.buffers.get(e);if(!n||!r||!this.sfxGain)return;let i=n.createBufferSource();i.buffer=r;let a=n.createGain();a.gain.value=t,i.connect(a),a.connect(this.sfxGain),i.start(0)}playLoop(e){let t=this.ensure(),n=this.buffers.get(e);if(!t||!n||!this.musicGain){this.musicName=e;return}if(this.musicName===e&&this.music)return;this.stopMusic();let r=t.createBufferSource();r.buffer=n,r.loop=!0;let i=sy[e];Math.abs(n.duration-i)<.005?(r.loopStart=0,r.loopEnd=n.duration):(r.loopStart=1105/44100,r.loopEnd=r.loopStart+i),r.connect(this.musicGain),r.start(0),this.music=r,this.musicName=e}stopMusic(){if(this.music){try{this.music.stop()}catch{}this.music.disconnect(),this.music=null}}lobby(){this.playLoop(`lobby-loop`)}match(){this.matchFlip+=1,this.playLoop(this.matchFlip%2==0?`match-loop-2`:`match-loop`)}boss(e){e?this.playLoop(`boss-loop`):this.musicName===`boss-loop`&&this.playLoop(this.matchFlip%2==0?`match-loop-2`:`match-loop`)}attack(){this.play(`hit`,.85)}skill(){this.play(`skill-cast`)}beam(){this.play(`ultimate`)}hit(){this.play(`hit`)}crit(){this.play(`hit-crit`)}boost(){this.play(`hit-crit`,.8)}lock(){this.play(`turret-fire`,.7)}dunk(){this.play(`kill`)}level(){this.play(`level-up`)}ascend(){this.play(`level-up`)}shatter(){this.play(`turret-destroyed`)}ui(){this.play(`buy`,.7)}buy(){this.play(`buy`)}gold(){this.play(`gold`,.8)}kill(){this.play(`kill`)}assist(){this.play(`assist`)}death(){this.play(`death`)}respawn(){this.play(`respawn`)}recall(){this.play(`recall`)}heal(){this.play(`spawn-heal`,.7)}turret(){this.play(`turret-fire`)}minionDeath(){this.play(`minion-death`,.75)}bossSpawn(){this.play(`boss-spawn`)}victory(){this.play(`victory`)}defeat(){this.play(`defeat`)}},ly=1.4,uy=4.98,dy=8.6,fy=6.2,py=8.7,my=5.8,hy=dy/5.16,gy=2.55*hy,_y=4.6,vy=12.216666666666665,yy=31.21666666666666,by={roku:1.95,gloom:1.98,titanus:2.02,aegis:1.9,malakor:1.88};function xy(e,t=1){let n=by[e]??1.8;return t===3?n*1.08:t===2?n*1.04:n}var Sy=[{id:`wayfarer-charm`,name:`Wayfarer Charm`,tab:`Utility`,tier:1,cost:350,total:350,line:`starter`,blurb:`+60 HP, +1.5 regen. Last hits +2 gold. Upgrades free at level 8.`},{id:`spark-knuckles`,name:`Spark Knuckles`,tab:`Attack`,tier:1,cost:300,total:300,line:`nova`,next:`flare-gauntlets`,blurb:`+8 Attack`},{id:`flare-gauntlets`,name:`Flare Gauntlets`,tab:`Attack`,tier:2,cost:400,total:700,line:`nova`,next:`nova-gauntlets`,blurb:`+16 Attack, +0.08 attack speed`},{id:`nova-gauntlets`,name:`Nova Gauntlets`,tab:`Attack`,tier:3,cost:550,total:1250,line:`nova`,blurb:`+26 Attack, +0.12 AS, +8% crit. Every 3rd hit bursts nearby.`},{id:`keen-shard`,name:`Keen Shard`,tab:`Attack`,tier:1,cost:350,total:350,line:`keen`,next:`keen-edge`,blurb:`+6% crit`},{id:`keen-edge`,name:`Keen Edge`,tab:`Attack`,tier:2,cost:350,total:700,line:`keen`,next:`keen-crescent`,blurb:`+14% crit, +8 Attack`},{id:`keen-crescent`,name:`Keen Crescent`,tab:`Attack`,tier:3,cost:550,total:1250,line:`keen`,blurb:`+22% crit, +14 Attack. Crits deal x1.9.`},{id:`ki-bead`,name:`Ki Bead`,tab:`Skills`,tier:1,cost:300,total:300,line:`ki`,next:`ki-lantern`,blurb:`+10 Ki Power`},{id:`ki-lantern`,name:`Ki Lantern`,tab:`Skills`,tier:2,cost:400,total:700,line:`ki`,next:`ki-beacon`,blurb:`+20 Ki Power, +5% CDR`},{id:`ki-beacon`,name:`Ki Beacon`,tab:`Skills`,tier:3,cost:600,total:1300,line:`ki`,blurb:`+32 Ki Power, +10% CDR. Next attack after a skill hits harder.`},{id:`tempo-ring`,name:`Tempo Ring`,tab:`Skills`,tier:1,cost:300,total:300,line:`tempo`,next:`tempo-loop`,blurb:`+5% CDR`},{id:`tempo-loop`,name:`Tempo Loop`,tab:`Skills`,tier:2,cost:350,total:650,line:`tempo`,next:`tempo-orrery`,blurb:`+10% CDR, +10 Ki Power`},{id:`tempo-orrery`,name:`Tempo Orrery`,tab:`Skills`,tier:3,cost:550,total:1200,line:`tempo`,blurb:`+18% CDR, +18 Ki Power. Takedowns cut cooldowns by 2s.`},{id:`guard-plate`,name:`Guard Plate`,tab:`Defense`,tier:1,cost:300,total:300,line:`guard`,next:`guard-mail`,blurb:`+7 Defense`},{id:`guard-mail`,name:`Guard Mail`,tab:`Defense`,tier:2,cost:400,total:700,line:`guard`,next:`guard-aegis`,blurb:`+14 Defense, +80 HP`},{id:`guard-aegis`,name:`Guard Aegis`,tab:`Defense`,tier:3,cost:550,total:1250,line:`guard`,blurb:`+22 Defense, +160 HP. Shield below 40% HP.`},{id:`vital-band`,name:`Vital Band`,tab:`Defense`,tier:1,cost:300,total:300,line:`vital`,next:`vital-wrap`,blurb:`+70 HP`},{id:`vital-wrap`,name:`Vital Wrap`,tab:`Defense`,tier:2,cost:400,total:700,line:`vital`,next:`vital-heart`,blurb:`+150 HP, +2 regen`},{id:`vital-heart`,name:`Vital Heart`,tab:`Defense`,tier:3,cost:500,total:1200,line:`vital`,blurb:`+260 HP, +4 regen. Out-of-combat regen.`},{id:`siphon-fang`,name:`Siphon Fang`,tab:`Utility`,tier:1,cost:350,total:350,line:`siphon`,next:`siphon-blade`,blurb:`+4% lifesteal, +6 Attack`},{id:`siphon-blade`,name:`Siphon Blade`,tab:`Utility`,tier:2,cost:350,total:700,line:`siphon`,next:`siphon-reaver`,blurb:`+8% lifesteal, +12 Attack`},{id:`siphon-reaver`,name:`Siphon Reaver`,tab:`Utility`,tier:3,cost:550,total:1250,line:`siphon`,blurb:`+12% lifesteal, +18 Attack. Doubled below 50% HP.`},{id:`breaker-spike`,name:`Breaker Spike`,tab:`Utility`,tier:1,cost:300,total:300,line:`breaker`,next:`breaker-pike`,blurb:`+6 Attack, attacks ignore 5% Defense`},{id:`breaker-pike`,name:`Breaker Pike`,tab:`Utility`,tier:2,cost:400,total:700,line:`breaker`,next:`breaker-lance`,blurb:`+12 Attack, ignore 10% Defense`},{id:`breaker-lance`,name:`Breaker Lance`,tab:`Utility`,tier:3,cost:550,total:1250,line:`breaker`,blurb:`+18 Attack, ignore 18% Defense. +25% damage to turrets and the core.`},{id:`wither-blade`,name:`Wither Blade`,tab:`Utility`,tier:2,cost:450,total:450,line:`wither`,next:`wither-edge`,blurb:`+8 Attack. Hits cut healing by 25%.`},{id:`wither-edge`,name:`Wither Edge`,tab:`Utility`,tier:3,cost:700,total:1150,line:`wither`,blurb:`+16 Attack. Hits cut healing by 40%.`},{id:`drift-soles`,name:`Drift Soles`,tab:`Utility`,tier:2,cost:650,total:650,line:`drift`,blurb:`+0.20 move speed, +60 HP`},{id:`glow-vial`,name:`Glow Vial`,tab:`Consumables`,tier:1,cost:50,total:50,line:`vial`,consumable:!0,blurb:`Restore 15% HP over 8s. Carry 2.`},{id:`focus-drop`,name:`Focus Drop`,tab:`Consumables`,tier:1,cost:50,total:50,line:`focus`,consumable:!0,blurb:`Restore 40% Ki over 6s. Carry 2.`}],Cy=Sy;function wy(e){return Sy.find(t=>t.id===e)}function Ty(e){return e===`Defender`||e===`Bruiser`?[`guard-plate`,`vital-band`,`breaker-spike`,`spark-knuckles`,`drift-soles`,`wayfarer-charm`]:e===`Support`?[`vital-band`,`tempo-ring`,`ki-bead`,`wither-blade`,`guard-plate`,`wayfarer-charm`]:e===`Speedster`?[`keen-shard`,`spark-knuckles`,`siphon-fang`,`drift-soles`,`tempo-ring`,`wayfarer-charm`]:e===`Attacker`?[`spark-knuckles`,`keen-shard`,`siphon-fang`,`breaker-spike`,`ki-bead`,`wayfarer-charm`]:[`spark-knuckles`,`ki-bead`,`vital-band`,`tempo-ring`,`keen-shard`,`wayfarer-charm`]}var Ey=[100,140,180,230,280,330,380,440,500];function e2(e){return Math.floor(Math.max(0,e)/90)}var t2=4.8,n2=9.6,r2=.58,i2=.28;function a2(e){return t2}function o2(e,t){let n=a2(e);return t.includes(`zephyr-boots`)&&(n+=r2),t.includes(`harmony-charm`)&&(n+=i2),n}var s2=1.24,J={x:-64,z:-64},c2={x:64,z:64};function l2(e,t){return e.map(e=>{let n=e*Math.PI/180;return{x:Math.cos(n)*t,z:Math.sin(n)*t}})}function u2(e){return e.map(e=>({x:e.x*2,z:e.z*2}))}function d2(e){let t=e.map(e=>({x:e.x,z:e.z})),n=yy+2.6,r=n+2.2,i=(e,t)=>{let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1;return{x:e.x+r/a*n,z:e.z+i/a*n}},a=(e,t)=>{let n=e.x-t.x,i=e.z-t.z,a=Math.hypot(n,i);return a<.01||a>=r?e:{x:t.x+n/a*r,z:t.z+i/a*r}};for(let e=1;e<t.length-1;e++)t[e]=a(a(t[e],J),c2);return t[0]=i(J,t[1]),t[t.length-1]=i(c2,t[t.length-2]),t}var f2={top:d2(u2([{x:-30,z:-30},...l2([214,200,186,172,158,144,130,116,102,88,74,60,48],41),{x:30,z:30}])),mid:d2(u2([{x:-30,z:-30},{x:-22,z:-24},{x:-16,z:-12},{x:-8,z:-6},{x:0,z:0},{x:8,z:6},{x:16,z:12},{x:22,z:24},{x:30,z:30}])),bot:d2(u2([{x:-30,z:-30},...l2([236,250,264,278,292,306,320,334,348,2,16,30,42],41),{x:30,z:30}]))},p2=u2([{x:-34,z:22},{x:-26,z:18},{x:-20,z:14},{x:-14,z:13},{x:-8,z:8},{x:-4,z:3},{x:0,z:0},{x:4,z:-3},{x:8,z:-8},{x:14,z:-13},{x:20,z:-14},{x:26,z:-18},{x:34,z:-22}]),m2={blue:{mid:[.39,.318],top:[.45,.214],bot:[.45,.198]},red:{mid:[.61,.682],top:[.55,.786],bot:[.6,.802]}},h2={camps:[{id:`nw-shards`,x:-40,z:12,kind:`shards`},{id:`sw-shards`,x:12,z:-40,kind:`shards`},{id:`ne-shards`,x:-12,z:40,kind:`shards`},{id:`se-shards`,x:40,z:-12,kind:`shards`},{id:`blue-crimson`,x:-32,z:-12,kind:`crimson`},{id:`blue-azure`,x:-12,z:-32,kind:`azure`},{id:`red-crimson`,x:32,z:12,kind:`crimson`},{id:`red-azure`,x:12,z:32,kind:`azure`}],titan:{x:-36,z:32},drake:{x:36,z:-32},apex:{x:0,z:0}};function Y(e,t,n,r,i){return{slot:e,name:t,blurb:n,cooldown:r,ki:i}}function g2(e){return{...e,skills:{Q:e.skills[0],W:e.skills[1],E:e.skills[2],R:e.skills[3]}}}var X={voltrix:g2({id:`voltrix`,name:`Voltrix`,title:`Stormcrest`,role:`Attacker`,element:`Volt`,color:3878264,accent:3993855,hp:640,attack:58,kiPower:50,attackSpeed:.88,moveSpeed:7.3,range:4.4,defense:22,ranged:!0,evil:!1,kit:`voltrix`,passive:`Every 3rd basic attack emits a sonic ring and surges attack speed.`,skills:[Y(`Q`,`Riff Shockwave`,`Piercing sonic arc that chains lightning.`,6,18),Y(`W`,`Amp Drop`,`Pulse pylon that damages foes and speeds you up.`,11,22),Y(`E`,`Stage Dive`,`Electric slide dash with a slowing static trail.`,9,16),Y(`R`,`Overdrive Encore`,`6s neon overdrive, wide lightning attacks, Q reset.`,42,40)]}),kaelo:g2({id:`kaelo`,name:`Kaelo`,title:`Solar Fist`,role:`All-Rounder`,element:`Solar Ki`,color:1920924,accent:0xffd36a,hp:640,attack:54,kiPower:62,attackSpeed:.82,moveSpeed:7.1,range:7.6,defense:22,ranged:!0,evil:!1,kit:`kaelo`,passive:`Skills fill the Ki Meter. At 100%, the next skill gains range and damage.`,skills:[Y(`Q`,`Burst Volley`,`Fires 4 homing solar ki bolts.`,7,20),Y(`W`,`Repulse Palm`,`Short-range knockback shockwave.`,10,18),Y(`E`,`Flash Step`,`Instant blink leaving a decoy afterimage.`,8,16),Y(`R`,`Helios Cannon`,`Charge a massive solar beam down the lane.`,46,42)]}),zeph:g2({id:`zeph`,name:`Zeph`,title:`Gale Assassin`,role:`Speedster`,element:`Wind`,color:1919568,accent:6160328,hp:545,attack:57,kiPower:46,attackSpeed:1.02,moveSpeed:8.15,range:2.7,defense:16,ranged:!1,evil:!1,kit:`zeph`,passive:`Dashes leave a wind afterimage that mimics Cross Cut.`,skills:[Y(`Q`,`Cross Cut`,`Fast X-slash. Bonus crit damage to low-HP targets.`,5,14),Y(`W`,`Instant Shift`,`Teleport behind the nearest enemy or to your afterimage.`,9,16),Y(`E`,`Cyclone Parry`,`Brief wind shield that blocks damage and grants speed.`,12,18),Y(`R`,`Thousand-Cut Rush`,`Multi-blink strike combo ending in an AoE slam.`,40,38)]}),roku:g2({id:`roku`,name:`Roku`,title:`Crystal Guardian`,role:`Defender`,element:`Rune Stone`,color:1709602,accent:0xffb03a,hp:860,attack:60,kiPower:42,attackSpeed:.7,moveSpeed:6.55,range:2.9,defense:34,ranged:!1,evil:!1,kit:`roku`,passive:`Limit Break: below 50% HP, gain bonus damage and damage reduction.`,skills:[Y(`Q`,`Meteor Haymaker`,`Heavy cone punch that knocks enemies back.`,7,16),Y(`W`,`10x Gravity Field`,`Slow and ground nearby enemies for 3 seconds.`,13,22),Y(`E`,`Shoulder Charge`,`Unstoppable rush that slams the first enemy hit.`,10,18),Y(`R`,`Planetary Slam`,`Leap and crash down in a huge gravity crater.`,44,40)]}),malakor:g2({id:`malakor`,name:`Malakor`,title:`Winged Demon`,role:`Attacker`,element:`Hellfire`,color:2755600,accent:0xff3b2e,hp:610,attack:66,kiPower:58,attackSpeed:.84,moveSpeed:7.2,range:3.4,defense:20,ranged:!1,evil:!0,kit:`hellfire`,passive:`Hellfire brands enemies. Branded foes take bonus burn damage.`,skills:[Y(`Q`,`Cinder Cleave`,`Flaming greatsword arc that brands enemies.`,6,16),Y(`W`,`Inferno Wake`,`Leave a burning trail that scorches the lane.`,11,20),Y(`E`,`Demon Dive`,`Winged dash that slams the first foe hit.`,9,16),Y(`R`,`Abyss Meteor`,`Call a hellfire meteor onto the aimed ground.`,44,40)]}),nyxara:g2({id:`nyxara`,name:`Nyxara`,title:`Shadow Wing`,role:`Speedster`,element:`Void`,color:1443871,accent:0xe14bff,hp:530,attack:60,kiPower:50,attackSpeed:1.08,moveSpeed:8.3,range:2.6,defense:15,ranged:!1,evil:!0,kit:`void`,passive:`Void cuts mark enemies. The next skill against a marked foe crits.`,skills:[Y(`Q`,`Twin Reap`,`Cross void-scythe slash with bonus damage to marked foes.`,5,14),Y(`W`,`Umbral Step`,`Blink through shadows behind the nearest enemy.`,8,16),Y(`E`,`Night Veil`,`Brief untargetable shimmer and a speed surge.`,12,18),Y(`R`,`Eclipse Guillotine`,`Chain blinks through nearby foes, then a void burst.`,40,38)]}),vesper:g2({id:`vesper`,name:`Vesper`,title:`Fallen Angel`,role:`All-Rounder`,element:`Eclipse`,color:2365486,accent:0xd7b0ff,hp:670,attack:56,kiPower:54,attackSpeed:.86,moveSpeed:7.15,range:5.2,defense:24,ranged:!0,evil:!0,kit:`eclipse`,passive:`Eclipse spear hits steal a sliver of the target Ki.`,skills:[Y(`Q`,`Dusk Lance`,`Piercing eclipse spear that slows the first foe hit.`,6,18),Y(`W`,`Broken Halo`,`Nova around Vesper that damages and reveals foes.`,11,20),Y(`E`,`Fallen Rush`,`Wing dash that leaves a dark afterimage.`,9,16),Y(`R`,`Last Light`,`Channel a cursed beam that executes low-HP enemies.`,45,42)]}),draven:g2({id:`draven`,name:`Draven`,title:`Blood Vampire`,role:`Attacker`,element:`Crimson`,color:2754576,accent:0xff2d55,hp:600,attack:64,kiPower:48,attackSpeed:.96,moveSpeed:7.45,range:2.8,defense:18,ranged:!1,evil:!0,kit:`blood`,passive:`Basic attacks restore a portion of damage dealt as HP.`,skills:[Y(`Q`,`Crimson Thrust`,`Rapier lunge that heals Draven on hit.`,5,14),Y(`W`,`Blood Orbit`,`Orbiting blood orbs damage nearby enemies.`,12,22),Y(`E`,`Bat Swarm`,`Dash that leaves a slowing crimson mist.`,9,16),Y(`R`,`Sanguine Feast`,`Drain nearby enemies and gain a blood shield.`,42,40)]}),mordred:g2({id:`mordred`,name:`Mordred`,title:`Winged Lich`,role:`Support`,element:`Necro`,color:1057318,accent:6160338,hp:580,attack:44,kiPower:66,attackSpeed:.78,moveSpeed:6.9,range:6.4,defense:20,ranged:!0,evil:!0,kit:`necro`,passive:`Ally takedowns near Mordred restore Ki to the team.`,skills:[Y(`Q`,`Grave Bolt`,`Spectral bolt that slows and marks a foe.`,6,16),Y(`W`,`Bone Ward`,`Shield the lowest-HP nearby ally.`,12,22),Y(`E`,`Soul Tether`,`Tether an ally, sharing a burst of healing.`,10,18),Y(`R`,`Requiem`,`Raise a necrotic field that damages foes and heals allies.`,46,42)]}),gloom:g2({id:`gloom`,name:`Gloom`,title:`Void Fiend`,role:`Defender`,element:`Nightmare`,color:461068,accent:7208778,hp:900,attack:58,kiPower:40,attackSpeed:.68,moveSpeed:6.4,range:2.8,defense:36,ranged:!1,evil:!0,kit:`nightmare`,passive:`Void cracks reduce damage taken while Gloom is above 40% HP.`,skills:[Y(`Q`,`Chain Lash`,`Cursed chain pull that drags a foe closer.`,7,16),Y(`W`,`Nightmare Wall`,`Root nearby enemies in a void snare.`,13,22),Y(`E`,`Fiend Charge`,`Unstoppable rush that knocks the first foe aside.`,10,18),Y(`R`,`Abyssal Collapse`,`Slam the ground, stunning foes in a dark crater.`,44,40)]}),seraphina:g2({id:`seraphina`,name:`Seraphina`,title:`Dawn Angel`,role:`Support`,element:`Dawn`,color:0xf4efe2,accent:0xffe08a,hp:600,attack:42,kiPower:64,attackSpeed:.8,moveSpeed:7,range:6.2,defense:22,ranged:!0,evil:!1,kit:`dawn`,passive:`Nearby allies regenerate HP while Seraphina is out of combat.`,skills:[Y(`Q`,`Dawn Ray`,`Healing light that also burns the first enemy it crosses.`,6,16),Y(`W`,`Aegis Hymn`,`Grant a holy shield to nearby allies.`,12,22),Y(`E`,`Wing Lift`,`Dash and leave a healing circle.`,10,18),Y(`R`,`Sanctuary`,`Create a dawn field that heals allies and blinds foes.`,46,42)]}),ignis:g2({id:`ignis`,name:`Ignis`,title:`Dragonkin`,role:`All-Rounder`,element:`Pyro`,color:4855820,accent:0xff7a2e,hp:700,attack:62,kiPower:52,attackSpeed:.84,moveSpeed:7.05,range:3.1,defense:26,ranged:!1,evil:!1,kit:`pyro`,passive:`Flame claws ignite. Ignited foes take damage over time.`,skills:[Y(`Q`,`Ember Rend`,`Claw combo that ignites enemies in front.`,6,16),Y(`W`,`Dragon Breath`,`Cone of fire that burns and slows.`,11,20),Y(`E`,`Wing Rush`,`Dash with ember wings, damaging foes passed through.`,9,16),Y(`R`,`Inferno Dive`,`Leap and crash in a dragonfire explosion.`,44,40)]}),valkyr:g2({id:`valkyr`,name:`Valkyr`,title:`Storm Lancer`,role:`Speedster`,element:`Tempest`,color:1454684,accent:8308991,hp:555,attack:59,kiPower:50,attackSpeed:1,moveSpeed:8.05,range:3.6,defense:17,ranged:!1,evil:!1,kit:`tempest`,passive:`Storm lance hits grant a short burst of move speed.`,skills:[Y(`Q`,`Thunder Thrust`,`Long lance stab that chains a spark to a second foe.`,5,14),Y(`W`,`Gale Vault`,`Leap to the aim point and strike on landing.`,9,16),Y(`E`,`Static Guard`,`Brief shield that shocks attackers.`,12,18),Y(`R`,`Tempest Dive`,`Winged dive that knocks up enemies in a line.`,40,38)]}),aegis:g2({id:`aegis`,name:`Aegis-09`,title:`Cyber Sentinel`,role:`Defender`,element:`Tech`,color:0xe8f4ff,accent:3993855,hp:840,attack:54,kiPower:48,attackSpeed:.74,moveSpeed:6.7,range:3.2,defense:34,ranged:!1,evil:!1,kit:`tech`,passive:`Energy shield regenerates while Aegis-09 is not taking damage.`,skills:[Y(`Q`,`Pulse Bash`,`Shield bash that knocks a foe back.`,6,16),Y(`W`,`Barrier Field`,`Deploy a tech zone that slows enemies.`,12,22),Y(`E`,`Thruster Ram`,`Jet dash that stuns the first enemy hit.`,10,18),Y(`R`,`Overclock Bulwark`,`Massive shield and a radial pulse blast.`,44,40)]}),kurokage:g2({id:`kurokage`,name:`Kurokage`,title:`Shadow Ninja`,role:`Speedster`,element:`Shadow`,color:1316380,accent:0xff4d5a,hp:540,attack:61,kiPower:44,attackSpeed:1.1,moveSpeed:8.25,range:2.6,defense:15,ranged:!1,evil:!1,kit:`shadow`,passive:`Leaving smoke grants a brief critical chance boost.`,skills:[Y(`Q`,`Kunai Fan`,`Throw a fan of kunai in a cone.`,5,14),Y(`W`,`Smoke Step`,`Blink to the aim point and drop a smoke cloud.`,8,16),Y(`E`,`Oni Guard`,`Parry the next hit and counter with a slash.`,12,18),Y(`R`,`Thousand Shadows`,`Dash through enemies with a katana flurry.`,40,38)]}),frostbite:g2({id:`frostbite`,name:`Frostbite`,title:`Cryo Mage`,role:`Attacker`,element:`Ice`,color:0xd8f4ff,accent:9099519,hp:575,attack:50,kiPower:68,attackSpeed:.8,moveSpeed:6.95,range:7.4,defense:18,ranged:!0,evil:!1,kit:`ice`,passive:`Ice hits chill. Chilled foes are slowed.`,skills:[Y(`Q`,`Frost Lance`,`Piercing ice shard that chills the first foe.`,6,18),Y(`W`,`Hail Ring`,`Orbiting ice shards damage nearby enemies.`,11,20),Y(`E`,`Glacial Step`,`Blink and leave a freezing patch.`,9,16),Y(`R`,`Absolute Zero`,`Freeze enemies in a wide icy nova.`,45,42)]}),sylva:g2({id:`sylva`,name:`Sylva`,title:`Nature Spirit`,role:`Support`,element:`Nature`,color:1919538,accent:8257434,hp:610,attack:43,kiPower:62,attackSpeed:.8,moveSpeed:7.05,range:6,defense:22,ranged:!0,evil:!1,kit:`nature`,passive:`Spirit wisps heal the lowest-HP nearby ally over time.`,skills:[Y(`Q`,`Thorn Bolt`,`Nature bolt that roots the first enemy hit.`,6,16),Y(`W`,`Bloom`,`Heal nearby allies and grant a small shield.`,12,22),Y(`E`,`Vine Step`,`Dash and leave a slowing vine patch.`,10,18),Y(`R`,`Grove Heart`,`Massive heal zone that also damages enemies.`,46,42)]}),titanus:g2({id:`titanus`,name:`Titanus`,title:`Heavy Colossus`,role:`Defender`,element:`Steel`,color:4870496,accent:0xffb03a,hp:940,attack:64,kiPower:38,attackSpeed:.64,moveSpeed:6.25,range:2.8,defense:38,ranged:!1,evil:!1,kit:`steel`,passive:`Spiked gauntlets reflect a portion of basic-attack damage.`,skills:[Y(`Q`,`Seismic Punch`,`Heavy punch that knocks enemies back.`,7,16),Y(`W`,`Quake Field`,`Slow and ground nearby enemies.`,13,22),Y(`E`,`Iron Rush`,`Unstoppable charge that slams the first foe.`,10,18),Y(`R`,`Colossus Drop`,`Leap and crater the ground in a huge slam.`,44,40)]}),solara:g2({id:`solara`,name:`Solara`,title:`Cosmic Mage`,role:`Attacker`,element:`Astral`,color:1710152,accent:0xffe08a,hp:560,attack:48,kiPower:70,attackSpeed:.82,moveSpeed:7,range:7.8,defense:17,ranged:!0,evil:!1,kit:`astral`,passive:`Star orb hits grant Solara a stacking Ki Power buff.`,skills:[Y(`Q`,`Star Bolt`,`Homing astral bolt with splash damage.`,6,18),Y(`W`,`Orbit Rings`,`Celestial rings damage enemies around Solara.`,11,20),Y(`E`,`Warp Step`,`Blink and leave a slowing starfield.`,9,16),Y(`R`,`Nova Crown`,`Call a cosmic nova that damages a wide area.`,45,42)]}),jax:g2({id:`jax`,name:`Jax`,title:`Thunder Monk`,role:`All-Rounder`,element:`Ki`,color:3810320,accent:0xff9a2e,hp:680,attack:63,kiPower:50,attackSpeed:.94,moveSpeed:7.25,range:2.7,defense:24,ranged:!1,evil:!1,kit:`monk`,passive:`Aura fists build combo. Every 3rd hit releases a thunder burst.`,skills:[Y(`Q`,`Thunder Palm`,`Aura punch that knocks a foe back.`,5,14),Y(`W`,`Focus Guard`,`Brief damage reduction and a Ki restore.`,11,18),Y(`E`,`Flash Kick`,`Dash kick that stuns the first enemy hit.`,9,16),Y(`R`,`Storm Kata`,`Flurry of aura strikes ending in a thunder slam.`,42,38)]})},_2=[{id:`kinetic-gauntlet`,name:`Kinetic Gauntlet`,stats:`+Attack  +Attack Speed`,blurb:`Basic attacks deal bonus damage equal to 2% of the target max HP.`},{id:`pulse-amplifier`,name:`Pulse Amplifier`,stats:`+Ki Power  +Cooldown Reduction`,blurb:`Skills deal 8% more damage.`},{id:`hyper-scarf`,name:`Hyper Scarf`,stats:`+Attack Speed  +Crit`,blurb:`Every 3rd basic attack surges attack speed.`},{id:`prism-lens`,name:`Prism Lens`,stats:`+Ki Power  +HP`,blurb:`Skills shred 20% of the target defense.`},{id:`apex-dumbbell`,name:`Apex Dumbbell`,stats:`+Attack`,blurb:`Each turret takedown stacks Attack, up to 6 times.`},{id:`aether-glasses`,name:`Aether Glasses`,stats:`+Ki Power`,blurb:`Each turret takedown stacks Ki Power, up to 6 times.`},{id:`titan-plating`,name:`Titan Plating`,stats:`+HP  +Defense`,blurb:`After 4s out of combat, gain a shield.`},{id:`vitality-seed`,name:`Vitality Seed`,stats:`+HP  +HP Regen`,blurb:`Burst heal when dropping below 25% HP.`},{id:`zephyr-boots`,name:`Zephyr Boots`,stats:`+0.58 Move Speed  +Attack`,blurb:`Move faster while roaming out of combat.`},{id:`harmony-charm`,name:`Harmony Charm`,stats:`+HP  +0.28 Move Speed`,blurb:`Gain bonus Gold and XP from last hits.`}],v2={blue:[`Lyra`,`Nox`,`Mira`,`Bram`],red:[`Vex`,`Orin`,`Sable`,`Kite`,`Dax`]},y2=[`voltrix`,`kaelo`,`zeph`,`roku`,`malakor`,`nyxara`,`vesper`,`draven`,`mordred`,`gloom`,`seraphina`,`ignis`,`valkyr`,`aegis`,`kurokage`,`frostbite`,`sylva`,`titanus`,`solara`,`jax`];function b2(e){let t=Math.max(0,y2.indexOf(e)),n=[...y2.slice(t+1),...y2.slice(0,t)];return{allies:[n[0],n[3],n[6],n[9]],enemies:[n[1],n[4],n[7],n[10],n[13]]}}var x2=new WeakMap;function S2(e){let t=x2.get(e);return t||(t=new ld(e.map(e=>new z(e.x,0,e.z)),!1,`catmullrom`,.35),x2.set(e,t)),t}function C2(e,t,n){return Math.max(t,Math.min(n,e))}function Z(e,t){let n=e.x-t.x,r=e.z-t.z;return Math.hypot(n,r)}function w2(e,t){let n=Math.hypot(e,t)||1;return{x:e/n,z:t/n}}function T2(e,t){return Math.atan2(t.x-e.x,t.z-e.z)}function E2(e,t){let n=S2(e).getPointAt(C2(t,0,1));return{x:n.x,z:n.z}}function e4(e,t=48){let n=[];for(let r=0;r<=t;r++)n.push(E2(e,r/t));return n}function Q(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function t4(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*C2(n,0,1)}function n4(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}function r4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=i4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=i4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function i4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new so(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function a4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function o4(e){let t=new Map,n=new Map,r=e.clone();return s4(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function s4(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)s4(e.children[r],t.children[r],n)}var c4=class extends ap{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new h4(e)}),this.register(function(e){return new g4(e)}),this.register(function(e){return new _4(e)}),this.register(function(e){return new E4(e)}),this.register(function(e){return new e3(e)}),this.register(function(e){return new t3(e)}),this.register(function(e){return new y4(e)}),this.register(function(e){return new b4(e)}),this.register(function(e){return new x4(e)}),this.register(function(e){return new S4(e)}),this.register(function(e){return new m4(e)}),this.register(function(e){return new C4(e)}),this.register(function(e){return new v4(e)}),this.register(function(e){return new T4(e)}),this.register(function(e){return new w4(e)}),this.register(function(e){return new f4(e)}),this.register(function(e){return new n3(e,d4.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new n3(e,d4.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new r3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=om.extractUrlBase(e);a=om.resolveURL(t,this.path)}else a=om.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new cp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===i3){try{a[d4.KHR_BINARY_GLTF]=new s3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[d4.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new i6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case d4.KHR_MATERIALS_UNLIT:a[t]=new p4;break;case d4.KHR_DRACO_MESH_COMPRESSION:a[t]=new c3(i,this.dracoLoader);break;case d4.KHR_TEXTURE_TRANSFORM:a[t]=new l3;break;case d4.KHR_MESH_QUANTIZATION:a[t]=new u3;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function l4(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function u4(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var d4={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},f4=class{constructor(e){this.parser=e,this.name=d4.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],xt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new am(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new nm(s),o.distance=c;break;case`spot`:o=new em(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),T3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},p4=class{constructor(){this.name=d4.KHR_MATERIALS_UNLIT}getMaterialType(){return W}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],xt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,bt))}return Promise.all(r)}},m4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},h4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},g4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},_4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_DISPERSION}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},v4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},y4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_SHEEN}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],xt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},b4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},x4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_VOLUME}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],xt),Promise.all(r)}},S4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_IOR}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},C4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_SPECULAR}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],xt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,bt)),Promise.all(r)}},w4=class{constructor(e){this.parser=e,this.name=d4.EXT_MATERIALS_BUMP}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},T4=class{constructor(e){this.parser=e,this.name=d4.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return u4(this.parser,e,this.name)===null?null:Ed}extendMaterialParams(e,t){let n=u4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},E4=class{constructor(e){this.parser=e,this.name=d4.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},e3=class{constructor(e){this.parser=e,this.name=d4.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},t3=class{constructor(e){this.parser=e,this.name=d4.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},n3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},r3=class{constructor(e){this.name=d4.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==m3.TRIANGLES&&e.mode!==m3.TRIANGLE_STRIP&&e.mode!==m3.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new V,n=new z,a=new xn,s=new z(1,1,1),c=new gl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new cl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new wo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new cl(t.array,t.itemSize,t.normalized))}_i.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},i3=`glTF`,a3=12,o3={JSON:0x4e4f534a,BIN:5130562},s3=class{constructor(e){this.name=d4.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,a3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==i3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-a3,i=new DataView(e,a3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===o3.JSON){let r=new Uint8Array(e,a3+a,t);this.content=n.decode(r)}else if(r===o3.BIN){let n=a3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},c3=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=d4.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=y3[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=y3[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=h3[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,xt,n)})})}},l3=class{constructor(){this.name=d4.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},u3=class{constructor(){this.name=d4.KHR_MESH_QUANTIZATION}},d3=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},f3=new xn,p3=class extends d3{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return f3.fromArray(i).normalize().toArray(i),i}},m3={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},h3={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},g3={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},_3={33071:_d,33648:vm,10497:rd},v3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},y3={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},b3={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},x3={CUBICSPLINE:void 0,LINEAR:ft,STEP:N},S3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function C3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Td({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function w3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function T3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function E3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function e6(e){let t,n=e.extensions&&e.extensions[d4.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+t6(n.attributes):e.indices+`:`+t6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+t6(e.targets[n]);return t}function t6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function n6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var r6=new V,i6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new dp(this.options.manager):new lm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return w3(i,a,r),T3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[d4.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(om.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=v3[r.type],t=h3[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new so(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=v3[r.type],o=h3[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new To(f,u/s),t.cache.add(n,c)),p=new ts(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new so(f,a,d);if(r.sparse!==void 0){let t=v3.SCALAR,n=h3[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new so(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=g3[n.magFilter]||1006,t.minFilter=g3[n.minFilter]||1008,t.wrapS=_3[n.wrapS]||1e3,t.wrapT=_3[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ur(e);t.needsUpdate=!0,n(t)}),t.load(om.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),T3(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[d4.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[d4.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[d4.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new uu,ss.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cl,ss.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Td}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[d4.KHR_MATERIALS_UNLIT]){let e=r[d4.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],xt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,bt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||S3.OPAQUE;if(l===S3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===S3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==W&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==W&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==W){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],xt)}return i.emissiveTexture!==void 0&&a!==W&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,bt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),T3(n,i),t.associations.set(n,{materials:e}),i.extensions&&w3(r,n,i),n})}createUniqueName(e){let t=Em.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[d4.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return a6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=e6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[d4.KHR_DRACO_MESH_COMPRESSION]?i(o):a6(new wo,o,t),o.mode===m3.TRIANGLE_STRIP?e=e.then(e=>a4(e,1)):o.mode===m3.TRIANGLE_FAN&&(e=e.then(e=>a4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?C3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===m3.TRIANGLES||u.mode===m3.TRIANGLE_STRIP||u.mode===m3.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new nl(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===m3.LINES)d=new cu(l,f);else if(u.mode===m3.LINE_STRIP)d=new iu(l,f);else if(u.mode===m3.LINE_LOOP)d=new lu(l,f);else if(u.mode===m3.POINTS)d=new hu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&E3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),T3(d,i),u.extensions&&w3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&w3(r,c[0],i),c[0];let l=new vi;i.extensions&&w3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Tp(bn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new rm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),T3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new V;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new sl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ep(i,void 0,l);return T3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,r6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new rl:t.length>1?new vi:t.length===1?t[0]:new _i)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),T3(o,i),i.extensions&&w3(n,o,i),i.matrix!==void 0){let e=new V;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new vi;n.name&&(i.name=r.createUniqueName(n.name)),T3(i,n),n.extensions&&w3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(o4(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ss||e instanceof ur)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(b3[i.path]===b3.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),b3[i.path]){case b3.weights:c=Sf;break;case b3.rotation:c=wf;break;case b3.translation:case b3.scale:c=Ef;break;default:c=n.itemSize===1?Sf:Ef}let u=r.interpolation===void 0?ft:x3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+b3[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=n6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof wf?p3:d3)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=y3[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return er.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${er.workingColorSpace}" not supported.`),T3(e,t),function(e,t,n){let r=t.attributes,i=new ha;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=n6(h3[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=n6(h3[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new mo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var o6=[`CommonTree_1`,`CommonTree_3`,`Pine_2`,`Rock_Medium_1`,`Rock_Medium_2`,`Rock_Medium_3`,`Bush_Common`,`Bush_Common_Flowers`,`Grass_Common_Tall`,`Fern_1`,`Flower_4_Group`,`Wall_UnevenBrick_Straight`,`Wall_UnevenBrick_Window_Wide_Round`,`Corner_Exterior_Brick`,`Roof_Tower_RoundTiles`,`Floor_UnevenBrick`,`Stairs_Exterior_Straight`,`Door_4_Round`,`Prop_Crate`,`Prop_Wagon`,`Prop_Chimney`,`Banner_1`,`Barrel`,`Chest_Wood`],s6=new Map,c6=null,l6=null,u6=null,d6=null,f6=null,p6=null,m6=null,h6=null;function g6(e){let t=e.map?.image;if(!e.map||!t)return;let n=t.width||256,r=t.height||256,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);if(!a)return;a.drawImage(t,0,0,n,r);let o=a.getImageData(0,0,n,r);for(let e=0;e<o.data.length;e+=4){let t=o.data[e],n=o.data[e+1],r=o.data[e+2];if(o.data[e+3]<8||t<=n+12)continue;let i=t*.45+n*.4+r*.15;o.data[e]=Math.round(i*.38),o.data[e+1]=Math.round(Math.min(255,i*.78+36)),o.data[e+2]=Math.round(i*.28)}a.putImageData(o,0,0);let s=new vu(i);s.colorSpace=bt,s.needsUpdate=!0,e.map=s,e.needsUpdate=!0}async function _6(e,t){let n=function(e){e.updateMatrixWorld(!0);let t=[];e.traverse(e=>{var n;if(!e.isMesh||!e.geometry)return;let r=e.geometry.clone();r.applyMatrix4(e.matrixWorld);let i=Array.isArray(e.material)?e.material[0]:e.material,a=((n=i.clone()).map&&(n.map.colorSpace=bt,n.map.anisotropy=4),n.metalness=0,n.roughness=.84,n.envMapIntensity=.2,n.vertexColors=i.vertexColors,n.color.offsetHSL(0,.04,.06),(n.transparent||n.alphaTest>0)&&(n.alphaTest=Math.max(n.alphaTest,.35),n.transparent=!1,n.side=2,n.depthWrite=!0),n.needsUpdate=!0,n);r.computeBoundingBox();let o=(r.boundingBox?.max.y??0)-(r.boundingBox?.min.y??0)>2.4||/leaf|leaves|grass|bush|flower|fern|plant/i.test(`${e.name} ${i.name}`);t.push({geometry:r,material:a,canopy:o})});let n=new ha().setFromObject(e),r=n.getSize(new z),i=-n.min.y;for(let e of t)e.geometry.translate(0,i,0);return{parts:t,height:r.y,size:r}}((await e.loadAsync(`./models/env/${t}.glb`)).scene);if(t===`Bush_Common`)for(let e of n.parts)g6(e.material);s6.set(t,n)}function v6(e,t){return new Promise((n,r)=>{new dp().load(e,e=>{e.colorSpace=bt,e.wrapS=rd,e.wrapT=rd,e.repeat.set(t,t),e.anisotropy=4,e.needsUpdate=!0,n(e)},void 0,r)})}function y6(){return s6.size===o6.length}function b6(e){return s6.get(e)??null}function x6(e){let t=s6.get(e);return t?Math.max(t.size.x,t.size.z)*.5:.55}function S6(){return{grass:l6,dirt:u6,stone:d6,water:f6,cliff:p6,baseFloor:m6,spawnRune:h6}}function C6(e){return c6||=(async()=>{let t=new c4,n=o6.length+7,r=0;e?.(0,n,`Loading arena art`);for(let i of o6){try{await _6(t,i)}catch(e){console.warn(`Env model ${i} failed`,e)}r+=1,e?.(r,n,i)}try{l6=await v6(`./textures/terrain/grass.jpg`,28),r+=1,e?.(r,n,`grass`),u6=await v6(`./textures/terrain/dirt.jpg`,18),r+=1,e?.(r,n,`dirt`),d6=await v6(`./textures/terrain/stone.jpg`,12),r+=1,e?.(r,n,`stone`),f6=await v6(`./textures/terrain/water.jpg`,8),r+=1,e?.(r,n,`water`),p6=await v6(`./textures/terrain/cliff.jpg`,2.4),r+=1,e?.(r,n,`cliff`),m6=await v6(`./textures/terrain/base-floor.jpg`,6),r+=1,e?.(r,n,`base-floor`),h6=await v6(`./textures/terrain/spawn-rune.png`,1),h6.wrapS=_d,h6.wrapT=_d,r+=1,e?.(r,n,`spawn-rune`)}catch(e){console.warn(`Terrain textures failed`,e)}})()}var w6=new _i;function T6(e,t,n,r){let i=s6.get(e);if(!i||!t.length)return null;let a=new vi;return a.name=r,i.parts.forEach((e,i)=>{let o=new gl(e.geometry,e.material,t.length);o.castShadow=n,o.receiveShadow=!0,o.frustumCulled=!1,o.name=e.canopy?`canopy-${r}-${i}`:`${r}-${i}`,t.forEach((e,t)=>{w6.position.set(e.x,e.y,e.z),w6.rotation.set(0,e.yaw,0),w6.scale.setScalar(e.scale),w6.updateMatrix(),o.setMatrixAt(t,w6.matrix)}),o.instanceMatrix.needsUpdate=!0,a.add(o)}),a}function E6(e){let t=s6.get(e);if(!t)return null;let n=new vi;for(let e of t.parts){let t=new G(e.geometry,e.material);t.castShadow=!0,t.receiveShadow=!0,n.add(t)}return n}var eb=2,tb=s2,nb={top:e4(f2.top,180),mid:e4(f2.mid,140),bot:e4(f2.bot,180)},rb=e4(p2,120),ib=[...h2.camps.map(e=>({x:e.x,z:e.z})),h2.titan,h2.drake,h2.apex];function ab(e){return Math.max(0,Math.min(1,e))}function ob(e,t,n){let r=ab((n-e)/(t-e));return r*r*(3-2*r)}function sb(e,t,n){return e+(t-e)*n}function cb(e){return e*e*(3-2*e)}function lb(e,t){let n=Math.floor(e),r=Math.floor(t),i=cb(e-n),a=cb(t-r),o=Q(n,r),s=Q(n+1,r),c=Q(n,r+1),l=Q(n+1,r+1);return sb(sb(o,s,i),sb(c,l,i),a)}function ub(e,t){return lb(e,t)*.57+lb(e*2.03+17,t*2.03-9)*.29+lb(e*4.1-4,t*4.1+6)*.14}function db(e,t,n){let r=1/0;for(let i of n){let n=Math.hypot(i.x-e,i.z-t);n<r&&(r=n)}return r}function fb(e,t){return Math.min(db(e,t,nb.top),db(e,t,nb.mid),db(e,t,nb.bot))}function pb(e,t){return db(e,t,rb)}function mb(e,t){let n=rb[0],r=1/0;for(let i of rb){let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}return n}function hb(e,t){let n=1/0,r=[...h2.camps.map(e=>({x:e.x,z:e.z})),h2.titan,h2.drake];for(let i of r){let r=nb.mid[0],a=1/0;for(let e of[`top`,`mid`,`bot`])for(let t of nb[e]){let e=Math.hypot(t.x-i.x,t.z-i.z);e<a&&(a=e,r=t)}let o=r.x-i.x,s=r.z-i.z,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-i.x)*o+(t-i.z)*s)/c)),u=Math.hypot(e-(i.x+o*l),t-(i.z+s*l));u<n&&(n=u)}return n}function gb(e,t){return db(e,t,ib)}function _b(e,t){let n={top:db(e,t,nb.top),mid:db(e,t,nb.mid),bot:db(e,t,nb.bot)};return n.top<=n.mid&&n.top<=n.bot?`top`:n.bot<=n.mid?`bot`:`mid`}function vb(e,t){let n=Math.hypot(e,t);if(n<=107.65)return .02;let r=ub(e*.045,t*.045),i=ob(107.65,109.8,n),a=sb(.02,2.35+r*.4,i);return n>110.8&&(a=sb(a,-.8,ob(110.8,113.5,n))),a}var yb=4.85,bb=.02;function xb(){return Math.max(7.6*s2,17.8)}function Sb(e){let t=ab(e/xb()+.5),n=.33+Math.sin(t*Math.PI)*.48;return Math.max(n,.56)}var Cb=null;function wb(){return Cb||=[`top`,`mid`,`bot`].map(e=>n8(e))}function Tb(e){let t=[{r:yy,top:.14},{r:yy*.78,top:.29},{r:yy*.58,top:.42}],n=0;for(let r of t){if(e>=r.r+.7)continue;let t=e<=r.r-.18?1:1-ob(r.r-.18,r.r+.7,e);n=Math.max(n,r.top*t)}return n}function Eb(e,t){let n=vb(e,t),r=xb()*.5;for(let i of wb()){let a=e-i.x,o=t-i.z,s=Math.cos(i.yaw),c=Math.sin(i.yaw),l=a*s-o*c,u=a*c+o*s;if(Math.abs(l)>5.725||Math.abs(u)>r+1.7)continue;let d=bb+Sb(Math.max(-r,Math.min(r,u))),f=(1-ob(r-.2,r+1.45,Math.abs(u)))*(1-ob(5.055,5.675,Math.abs(l)));f<=.001||(n=Math.max(n,sb(n,d,f)))}for(let r of[J,c2]){let i=Math.hypot(e-r.x,t-r.z);i<32.01666666666666&&(n=Math.max(n,Tb(i)));let a=r.x<0?1:-1,o=Math.SQRT1_2,s=r.x+a*vy*o,c=r.z+a*vy*o,l=Math.hypot(e-s,t-c);if(l>4.6+.35)continue;let u=l<=4.25?1:1-ob(_y-.35,_y+.35,l);n=Math.max(n,sb(n,.525,u))}return n}function e8(e,t,n=0){let r=xb()*.5+n,i=5.175+n;for(let n of wb()){let a=e-n.x,o=t-n.z,s=Math.cos(n.yaw),c=Math.sin(n.yaw),l=a*s-o*c,u=a*c+o*s;if(Math.abs(l)<=i&&Math.abs(u)<=r)return!0}return!1}function t8(e,t,n=3.4*s2){return!(Math.hypot(e,t)>105.6||Math.min(Math.hypot(e-J.x,t-J.z),Math.hypot(e-c2.x,t-c2.z))<34.416666666666664||fb(e,t)<n||pb(e,t)<7.2||gb(e,t)<8)}function n8(e){let t=nb[e],n=1/0,r=0;for(let e=0;e<t.length;e++){let i=pb(t[e].x,t[e].z);i<n&&(n=i,r=e)}let i=t[Math.max(0,r-1)],a=t[Math.min(t.length-1,r+1)];return{x:t[r].x,z:t[r].z,yaw:Math.atan2(a.x-i.x,a.z-i.z)}}function r8(e,t,n){let r=fb(e,t),i=pb(e,t),a=Math.hypot(e-J.x,t-J.z),o=Math.hypot(e-c2.x,t-c2.z),s=ub(e*.08,t*.08),c=new H;if(n<-.28)c.setRGB(.16+s*.04,.3+s*.05,.34+s*.04);else{let a=1-ob(1.05*tb,2.55*tb,r),o=1-ob(2.05*tb,6.4*tb,r),s=ub(e*.0075,t*.007),l=ub(e*.02+3,t*.018-2),u=ub(e*.03-6,t*.028+4),d=new H(.18+s*.04,.26+s*.05,.15+s*.03),f=new H(.62+s*.05,.38+s*.03,.16),p=new H(.7+s*.04,.6+s*.03,.42);c.copy(d),s<.46&&c.lerp(new H(.16,.24,.14),(.46-s)*.8),s>.52&&c.lerp(new H(.28,.36,.2),(s-.52)*.7),u>.48&&r>4.2*tb&&c.lerp(new H(.12,.3,.13),(u-.48)*.85),l>.46&&r>3.6*tb&&c.lerp(new H(.36,.3,.15),(l-.46)*.7),n>.45&&c.lerp(new H(.18,.36,.18),ob(.45,1.2,n)*.48),n>1.35&&c.lerp(new H(.42,.36,.26),ob(1.35,2.1,n)*.7),i<5.2*eb&&r>2.4*tb&&c.lerp(new H(.34,.32,.2),(1-ob(1.6*eb,5.2*eb,i))*.7),c.lerp(f,o*.92),c.lerp(p,a*.88)}a<8.2*eb&&c.lerp(new H(.28,.46,.72),(1-a/(8.2*eb))*.45),o<8.2*eb&&c.lerp(new H(.7,.3,.34),(1-o/(8.2*eb))*.45);let l=1-ob(2.2*eb,4.4*eb,Math.hypot(e,t));l>0&&c.lerp(new H(.42,.28,.62),l*.35);let u=ab((n+.4)/2.6);return c.offsetHSL(0,-.02*u,.03*u),c}function i8(e,t){let n=S2(p2),r=[],i=[],a=[];for(let o=0;o<=150;o++){let s=o/150,c=n.getPointAt(s),l=n.getTangentAt(s).normalize(),u=new z(-l.z,0,l.x).multiplyScalar(e);if(r.push(c.x+u.x,t,c.z+u.z,c.x-u.x,t,c.z-u.z),i.push(s*8,0,s*8,1),o<150){let e=o*2;a.push(e,e+1,e+2,e+1,e+3,e+2)}}let o=new wo;return o.setAttribute(`position`,new U(r,3)),o.setAttribute(`uv`,new U(i,2)),o.setIndex(a),o.computeVertexNormals(),o}function a8(e,t=1.15){let n=e4(f2[e],Math.max(24,Math.round(S2(f2[e]).getLength()/t))),r=[];for(let e=1;e<n.length-1;e++){let t=n[e-1],i=n[e+1],a=i.x-t.x,o=i.z-t.z,s=Math.hypot(a,o)||1;r.push({x:n[e].x,z:n[e].z,nx:-o/s,nz:a/s,yaw:Math.atan2(a,o)})}return r}function o8(e=1.35){let t=S2(p2),n=Math.max(20,Math.round(t.getLength()/e)),r=[];for(let e=1;e<n;e++){let i=e/n,a=t.getPointAt(i);if(fb(a.x,a.z)<2.6*tb)continue;let o=t.getTangentAt(i);r.push({x:a.x,z:a.z,nx:-o.z,nz:o.x})}return r}var s8=6.55,c8=4.35,l8=4.15,u8=8.2,d8=5.85,f8=104.8,p8=6.4,m8=null;function h8(e,t){return Math.atan2(e,t)}function g8(e,t,n){return Math.hypot(e-J.x,t-J.z)<n||Math.hypot(e-c2.x,t-c2.z)<n}function _8(e,t,n,r,i,a,o,s){i<1.4||e.push({x:t,z:n,yaw:r,length:i,thick:a,height:o,kind:s})}function v8(e,t){let n=E2(f2.mid,.5),r=1/0;for(let i of[`top`,`mid`,`bot`])for(let a=0;a<=16;a++){let o=E2(f2[i],a/16),s=Math.hypot(o.x-e,o.z-t);s<r&&(r=s,n=o)}return n}function y8(e,t){let n=[...h2.camps,h2.titan,h2.drake];for(let r of n){let n=v8(r.x,r.z),i=n.x-r.x,a=n.z-r.z,o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-r.x)*i+(t-r.z)*a)/o));if(Math.hypot(e-(r.x+i*s),t-(r.z+a*s))<5.6)return!0}return!1}function b8(e,t,n){return Math.hypot(e,t)>101||g8(e,t,15.5)||pb(e,t)<8.8||fb(e,t)<6.35||function(e,t,n,r){return n.some(n=>Math.hypot(n.x-e,n.z-t)<r)}(e,t,n,4.62)||y8(e,t)}function x8(e,t,n,r,i){if(t.length<2)return;let a=0,o=0;for(let s=1;s<t.length;s++){if((o+=Math.hypot(t[s].x-t[s-1].x,t[s].z-t[s-1].z))<p8&&s<t.length-1)continue;let c=t[a],l=t[s],u=Math.hypot(l.x-c.x,l.z-c.z);_8(e,(c.x+l.x)*.5,(c.z+l.z)*.5,h8(l.x-c.x,l.z-c.z),u+n*.42,n,r,i),a=s,o=0}}function S8(e,t,n,r,i,a,o,s,c=u8,l=3.35){let u=a-i,d=Math.max(2,Math.round(Math.abs(u)*r/l));for(let a=0;a<d;a++){let l=i+u*a/d,f=i+u*(a+1)/d,p=t+Math.cos(l)*r,m=n+Math.sin(l)*r,h=t+Math.cos(f)*r,g=n+Math.sin(f)*r,_=(p+h)*.5,v=(m+g)*.5;fb(_,v)<s8+c*.5+.7||pb(_,v)<7.7+c*.5+.8||g8(_,v,14)||y8(_,v)&&o!==`pit`||_8(e,_,v,h8(h-p,g-m),Math.hypot(h-p,g-m)+c*.28,c,s,o)}}function C8(e,t,n,r){let i=n*.5;return!(Math.hypot(e,t)>100||Math.hypot(e,t)<16||g8(e,t,37.21666666666666)||fb(e,t)<18.9+i||pb(e,t)<12.8+i||gb(e,t)<i+6.8||hb(e,t)<i+3.6||y8(e,t)||function(e,t,n,r){return n.some(n=>Math.hypot(n.x-e,n.z-t)<r)}(e,t,r,i+4.2)||Math.hypot(e-h2.titan.x,t-h2.titan.z)<i+8||Math.hypot(e-h2.drake.x,t-h2.drake.z)<i+8)}function w8(e,t,n,r,i=0){let a=n*.5;for(let n=0;n<r.length;n++){if(n>=i)continue;let o=r[n];if(o.kind!==`jungle`&&o.kind!==`pit`&&o.kind!==`lane`)continue;let s=Math.sin(o.yaw),c=Math.cos(o.yaw),l=Math.max(1,Math.ceil(o.length/6));for(let n=0;n<=l;n++){let r=n/l-.5,i=o.x+s*o.length*r,u=o.z+c*o.length*r,d=o.kind===`lane`?7.6:8;if(Math.hypot(i-e,u-t)<a+o.thick*.5+d)return!0}}return!1}function T8(e,t,n,r,i,a,o,s,c){let l=Math.hypot(r-t,i-n);if(l<8)return;let u=Math.max(2,Math.ceil(l/2.4));for(let o=0;o<=u;o++){let l=o/u,d=t+(r-t)*l,f=n+(i-n)*l;if(!C8(d,f,a,s)||w8(d,f,a,e,c))return}_8(e,(t+r)*.5,(n+i)*.5,h8(r-t,i-n),l+a*.12,a,o,`jungle`)}function E8(e,t,n,r,i){let a=e.length;for(let o=0;o<t.length-1;o++)T8(e,t[o][0],t[o][1],t[o+1][0],t[o+1][1],n,r,i,a)}function ex(e){return e.map(([e,t])=>[-e,-t])}function tx(e,t){let n=e===`blue`?J:c2,r=yy+1.4,i=E2(f2[t],e===`blue`?.03:.97),a=1/0;for(let o=0;o<=60;o++){let s=e===`blue`?o/300:1-o/300,c=E2(f2[t],s),l=Math.abs(Math.hypot(c.x-n.x,c.z-n.z)-r);l<a&&(a=l,i=c)}return Math.atan2(i.x-n.x,i.z-n.z)}function nx(e,t,n,r){return[`top`,`mid`,`bot`].some(i=>{let a=Math.atan2(t-e.x,n-e.z)-tx(r,i);for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return Math.abs(a)<.46})}function rx(){return m8||=function(){let e=[],t=[];(function(e,t){let n=function(){let e=[];for(let t of[`top`,`mid`,`bot`])for(let n of[`blue`,`red`])for(let r of m2[n][t])e.push(E2(f2[t],r));return e}();for(let r of[{lane:`top`,jungleSign:0,gapEvery:26,gapWidth:6.4,phase:7},{lane:`bot`,jungleSign:0,gapEvery:26,gapWidth:6.4,phase:15},{lane:`mid`,jungleSign:0,gapEvery:22,gapWidth:5.9,phase:5}]){let i=a8(r.lane,2.4),a=(r.lane,[1,-1]);for(let o of a){let a=i[Math.floor(i.length*.42)],s=a.x+a.nx*o*8,c=a.z+a.nz*o*8,l=Math.hypot(s,c)<Math.hypot(a.x,a.z),u=r.lane===`mid`||l,d=r.lane!==`mid`&&!l;if(!u&&!d)continue;let f=u?8.725:9.95,p=d?9999:r.gapEvery,m=d?0:r.gapWidth,h=[],g=0,_=i[0];for(let a of i){g+=Math.hypot(a.x-_.x,a.z-_.z),_=a;let i=a.nx*o,s=a.nz*o,c=a.x+i*f,l=a.z+s*f,v=m>0&&(g+r.phase)%p<m;v||b8(c,l,n)?(v&&u&&t.push({x:a.x+i*12.7,z:a.z+s*12.7,nx:i,nz:s}),x8(e,h,c8,d?3.95:l8,`lane`),h=[]):h.push({x:c,z:l,nx:i,nz:s})}x8(e,h,c8,d?3.95:l8,`lane`)}}})(e,t),function(e,t){for(let n of h2.camps){let r=v8(n.x,n.z),i=Math.atan2(r.z-n.z,r.x-n.x);S8(e,n.x,n.z,9.4,i+.78,i+Math.PI*2-.78,`jungle`,4.35,6.6,10.5),t.push({x:n.x+Math.cos(i)*14.4,z:n.z+Math.sin(i)*14.4,nx:Math.cos(i),nz:Math.sin(i)})}let n=2/4.02;for(let r of[{thick:14.2,pts:[[-38.8,132.7],[-17.2,137.3]]},{thick:14.2,pts:[[-84.3,106.8],[-61.7,123.2]]},{thick:14.2,pts:[[-29.6,111.5],[3.6,118.5]]},{thick:14.2,pts:[[-112.9,17.6],[-106.1,38.6]]},{thick:14.2,pts:[[-119,-30],[-97,-30]]},{thick:14.2,pts:[[-127,-55],[-99,-55]]},{thick:14.2,pts:[[-37.5,-94.5],[-48.5,-75.5]]},{thick:14.2,pts:[[-56.9,-125.9],[-59.1,-104.1]]},{thick:12.6,pts:[[-20.6,-133.2],[-35.4,-116.8]]},{thick:11.4,pts:[[-68,90.5],[-48,99.5]]},{thick:11.4,pts:[[-13.5,-99.5],[-2.5,-80.5]]},{thick:13.2,pts:[[-133.1,28.4],[-126.9,51.6]]},{thick:13.2,pts:[[-121.3,-5],[-138.7,5]]}]){let i=r.pts.map(([e,t])=>[e*n,t*n]);E8(e,i,r.thick,d8,t),E8(e,ex(i),r.thick,d8,t)}}(e,t),function(e){for(let t of[h2.titan,h2.drake]){let n=Math.atan2(t.z,t.x);S8(e,t.x,t.z,8.4,n+.95,n+Math.PI*2-.95,`pit`,4.25,5.4)}S8(e,0,0,8.1,.7,2.2,`pit`,4.05,5.1),S8(e,0,0,8.1,Math.PI+.7,Math.PI+2.2,`pit`,4.05,5.1)}(e),function(e){for(let t of[`blue`,`red`]){let n=t===`blue`?J:c2;for(let r=0;r<28;r++){let i=r/28*Math.PI*2,a=(r+1)/28*Math.PI*2,o=(i+a)*.5;if(nx(n,n.x+Math.cos(o)*31.41666666666666,n.z+Math.sin(o)*31.41666666666666,t))continue;let s=n.x+Math.cos(i)*(yy+.2),c=n.z+Math.sin(i)*(yy+.2),l=n.x+Math.cos(a)*(yy+.2),u=n.z+Math.sin(a)*(yy+.2);_8(e,(s+l)*.5,(c+u)*.5,h8(l-s,u-c),Math.hypot(l-s,u-c)+.45,2.35,3.45,`base`)}}}(e),function(e){for(let t=0;t<96;t++){let n=t/96*Math.PI*2,r=(t+1)/96*Math.PI*2,i=Math.cos(n)*f8,a=Math.sin(n)*f8,o=Math.cos(r)*f8,s=Math.sin(r)*f8;_8(e,(i+o)*.5,(a+s)*.5,h8(o-i,s-a),Math.hypot(o-i,s-a)+.7,3.4,3.85,`edge`)}}(e);let n=e.filter(e=>{if(e.kind===`edge`||e.kind===`base`)return!0;let t=Math.sin(e.yaw),n=Math.cos(e.yaw);for(let r=0;r<=4;r++){let i=r/4-.5;if(y8(e.x+t*e.length*i,e.z+n*e.length*i))return!1}return!0}),r=function(e){let t=[];for(let n of e){let e=Math.sin(n.yaw),r=Math.cos(n.yaw),i=n.thick*.5,a=Math.max(1,Math.ceil(n.length/(i*1.05)));for(let o=0;o<=a;o++){let s=o/a-.5,c=n.x+e*n.length*s,l=n.z+r*n.length*s;n.kind!==`edge`&&n.kind!==`base`&&y8(c,l)||n.kind===`base`&&fb(c,l)<4.8||t.push({x:c,z:l,r:i,kind:`wall`})}}return t}(n);for(let e of t)for(let t=0;t<8&&r.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r+.75);t++)e.x+=e.nx*.85,e.z+=e.nz*.85;return{pieces:n,colliders:r,openings:t}}()}function ix(){return rx().pieces}function ax(){return rx().colliders}function ox(){return rx().openings}function sx(e,t,n){return ax().some(r=>Math.hypot(r.x-e,r.z-t)<r.r+n)}var cx=null,lx=null;function ux(e,t=0,n=0,r=0,a=0){let o=new ef({color:e,gradientMap:function(){if(cx)return cx;let e=[42,108,188,255],t=new Uint8Array(e.length*4);return e.forEach((e,n)=>{t[n*4]=e,t[n*4+1]=e,t[n*4+2]=e,t[n*4+3]=255}),cx=new il(t,e.length,1,T),cx.minFilter=i,cx.magFilter=i,cx.generateMipmaps=!1,cx.needsUpdate=!0,cx}(),emissive:t,emissiveIntensity:n});return a>0&&function(e,t,n){e.userData.rim=!0,e.onBeforeCompile=e=>{e.uniforms.rimColor={value:new H(t)},e.uniforms.rimStrength={value:n},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 rimColor;
        uniform float rimStrength;`).replace(`#include <dithering_fragment>`,`float rimFresnel = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.35);
        gl_FragColor.rgb += rimColor * rimFresnel * rimStrength;
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>`aether-toon-rim`}(o,r,a),o}function dx(e,t=1.055){let n=new G(e.geometry,lx||=new W({color:461588,side:1}));n.scale.setScalar(t),n.raycast=()=>{},n.castShadow=!1,n.receiveShadow=!1,n.name=`ink-outline`,e.add(n)}function $(e,t,n,r,i,a,o=1,s=1,c=1,l=0,u=0,d=!0,f=0,p=0){let m=new G(t,ux(n,l,u,f,p));return m.position.set(r,i,a),m.scale.set(o,s,c),m.castShadow=!0,m.receiveShadow=!0,d&&dx(m),e.add(m),m}function fx(e,t=.85){return new W({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1})}var px=new _i;function mx(e){let t=S6().cliff??S6().stone,n=t?t.clone():null;return n&&(n.wrapS=rd,n.wrapT=rd,n.repeat.set(e===`lane`?7.5:e===`jungle`?3.6:4.2,e===`lane`?3.4:e===`jungle`?2.2:2.4),n.needsUpdate=!0),new Td({color:e===`base`?0xcbb89a:e===`pit`?0xb7a8c4:e===`edge`?0xb3a594:e===`jungle`?0xd7d2c6:0xffffff,map:n,vertexColors:!0,roughness:.92,metalness:.01,flatShading:!0,side:2})}function hx(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}var gx=[];new V,new z,new xn,new z;var _x=2,vx=s2;function yx(e,t){return hb(e,t)<3.15*vx}function bx(e,t=.82,n=.06){return new Td({color:e,roughness:t,metalness:n})}function xx(e){let t=S6()[e];if(!t)return null;let n=t.clone();return n.repeat.set(1,1),n.wrapS=rd,n.wrapT=rd,n.needsUpdate=!0,n}function Sx(e,t,n,r,i=.18){return e.every(e=>Math.hypot(e.x-t,e.z-n)>=e.r+r+i)}var Cx=new _i;function wx(e,t,n,r,i){let a=new gl(e,t,Math.max(1,n.length));return a.castShadow=r,a.receiveShadow=i,n.length===0?a.count=0:function(e,t){t.forEach((t,n)=>{Cx.position.set(t.x,t.y,t.z),Cx.rotation.set(t.rx,t.ry,t.rz),Cx.scale.set(t.sx,t.sy,t.sz),Cx.updateMatrix(),e.setMatrixAt(n,Cx.matrix),t.color&&e.setColorAt(n,t.color)}),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.frustumCulled=!1}(a,n),a}function Tx(e,t,n,r=1,i=1,a=1,o=0,s,c=0,l=0){return{x:e,y:t,z:n,sx:r,sy:i,sz:a,rx:c,ry:o,rz:l,color:s}}function Ex(e,t,n,r,i=0,a=0,o=0,s=1,c=1,l=1){let u=e.clone();return u.scale(s,c,l),u.rotateX(i),u.rotateY(a),u.rotateZ(o),u.translate(t,n,r),u}function e5(e,t,n){let r=r4(e,!1);if(e.forEach(e=>e.dispose()),!r)throw Error(`Failed to merge ${n}`);let i=new G(r,t);return i.castShadow=!0,i.receiveShadow=!0,i.name=n,i}function t5(e,t,n){let r=e===`cliff`?S6().cliff??S6().stone:S6().stone;if(!r)return null;let i=r.clone();return i.wrapS=rd,i.wrapT=rd,i.repeat.set(t,n),i.colorSpace=bt,i.needsUpdate=!0,i}function n5(e,t){let n=e.getAttribute(`uv`);if(!n)return e;for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)*t,n.getY(e)*t);return e}function r5(e){let t=new vi,n=new Td({color:0xd7c4a4,map:t5(`stone`,1,1),roughness:.78,metalness:.04}),r=new Td({color:9205088,map:t5(`cliff`,1,1),roughness:.86,metalness:.02}),i=[],a=[],o=xb(),s=yb,c=s*2+.35,l=Math.max(11,Math.round(o/.92));for(let e=0;e<l;e++){let t=e/(l-1),n=(t-.5)*o,r=Math.sin(t*Math.PI)*.48;i.push(n5(Ex(new Su(c,.22,.98),0,.22+r,n),2.4))}i.push(n5(Ex(new Su(c+.3,.16,o+.4),0,.48,0),3.2)),i.push(n5(Ex(new Su(1.8,.85,1.5),0,.1,o*.5),1.6)),i.push(n5(Ex(new Su(1.8,.85,1.5),0,.1,-o*.5),1.6));for(let e of[-s,s]){a.push(n5(Ex(new Su(.18,.22,o+.2),e,.78,0),2.2));let t=Math.max(5,Math.round(o/2.4));for(let n=0;n<t;n++){let r=-o*.46+n/(t-1)*o*.92;a.push(n5(Ex(new Su(.22,.95,.22),e,.62,r),1.4))}}t.add(e5(i,n,`bridge-deck`)),t.add(e5(a,r,`bridge-rail`));for(let n of[-o*.42,0,o*.42])for(let r of[-s,s]){let i=new G(new dd(.14),fx(e,.95));i.position.set(r,1.22,n),i.name=`bridge-lamp`,t.add(i)}let u=new G(new hd(.55,.045,6,18),fx(e,.8));return u.rotation.x=Math.PI/2,u.position.y=.58,u.name=`bridge-rune`,t.add(u),t}function i5(e){let t=new vi,n=e===`blue`?J:c2,r=e===`blue`?3842303:0xff4d5e;t.position.set(n.x,0,n.z),t.name=`${e}-terrace`;let i=[{r:yy,h:.16,y:.06,c:e===`blue`?5459526:5787718},{r:yy*.78,h:.18,y:.2,c:e===`blue`?5920076:6182218},{r:yy*.58,h:.16,y:.34,c:e===`blue`?6380370:6642512}];for(let n of i){let r=xx(`baseFloor`)??xx(`stone`);r&&r.repeat.set(Math.max(4,n.r/2.6),Math.max(4,n.r/2.6));let i=new G(new Tu(n.r,n.r+.18,n.h,36),new Td({color:n.c,map:r,roughness:.78,metalness:.02}));i.position.y=n.y,i.receiveShadow=!0,i.castShadow=!0,t.add(i);let a=new G(new hd(n.r-.04,.07,6,36),bx(e===`blue`?7311032:0xb87874,.72,.08));a.rotation.x=Math.PI/2,a.position.y=n.y+n.h*.42,t.add(a)}if(y6()){let n=E6(`Banner_1`),r=E6(`Prop_Crate`),i=E6(`Floor_UnevenBrick`),a=E6(`Wall_UnevenBrick_Straight`),o=E6(`Barrel`);if(i&&(i.position.y=.42,i.scale.set(2.15,1,2.15),t.add(i)),a)for(let e=0;e<4;e++){let n=e/4*Math.PI*2+Math.PI/4,r=a.clone(!0);r.position.set(Math.cos(n)*7.4,.28,Math.sin(n)*7.4),r.rotation.y=-n+Math.PI/2,r.scale.set(1.15,.72,1),t.add(r)}n&&(n.position.set(e===`blue`?-4.6:4.6,.42,e===`blue`?3.2:-3.2),t.add(n)),r&&(r.position.set(e===`blue`?-7.4:7.4,.42,e===`blue`?-6.2:6.2),r.scale.setScalar(.85),t.add(r)),o&&(o.position.set(e===`blue`?-5.6:5.6,.42,e===`blue`?-8.2:8.2),t.add(o))}[E2(f2.top,e===`blue`?.08:.92),E2(f2.mid,e===`blue`?.08:.92),E2(f2.bot,e===`blue`?.08:.92)].forEach(e=>{t.add(function(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r)||1,a=n/i,o=r/i,s=-o,c=[],l=[],u=[],d=[];for(let t=0;t<=16;t++){let n=t/16,r=6.4+n*Math.max(4.5,i-6.4),f=Math.sin(n*Math.PI)*.55+Math.sin(n*7.2)*.12,p=e.x+a*r+s*f,m=e.z+o*r+a*f,h=1.85+n*.7+Math.sin(n*9)*.12;for(let t of[-1,0,1]){let n=p+s*t*h,r=m+a*t*h,i=vb(n,r)+(t===0?.07:.04);c.push(n-e.x,i,r-e.z),u.push(n/8,r/8),t===0?l.push(.72,.6,.4):l.push(.42,.36,.26)}if(t<16){let e=t*3;d.push(e,e+3,e+1,e+1,e+3,e+4,e+1,e+4,e+2,e+2,e+4,e+5)}}let f=new wo;f.setAttribute(`position`,new U(c,3)),f.setAttribute(`color`,new U(l,3)),f.setAttribute(`uv`,new U(u,2)),f.setIndex(d),f.computeVertexNormals();let p=new Td({vertexColors:!0,color:0xc4ae86,roughness:.9,metalness:.03});p.polygonOffset=!0,p.polygonOffsetFactor=-2,p.polygonOffsetUnits=-2;let m=new G(f,p);return m.receiveShadow=!0,m.name=`base-path`,m}(n,e))});let a=new vi,o=e===`blue`?1:-1,s=Math.SQRT1_2,c=_y;a.position.set(o*vy*s,.5,o*vy*s),a.name=`${e}-fountain`;let l=S6().spawnRune,u=new G(new wu(c-.08,48),new W(l?{map:l,transparent:!0,opacity:.92,depthWrite:!1}:{color:r,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.025,a.add(u);let d=new G(new pd(c-.28,c,64),fx(r,.95));d.rotation.x=-Math.PI/2,d.position.y=.04,d.name=`spawn-rune`,a.add(d);let f=new G(new pd(1.55,1.78,40),fx(0xffe7b0,.72));f.rotation.x=-Math.PI/2,f.position.y=.045,f.name=`spawn-rune-inner`,a.add(f);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new G(new Su(.16,.03,.62),fx(e%2==0?r:0xffe7b0,.88));n.position.set(Math.cos(t)*(c-.85),.05,Math.sin(t)*(c-.85)),n.rotation.y=-t,a.add(n)}let p=new vi;p.position.set(o*s*(c+1.7),0,-o*s*(c+1.7));let m=new G(new Tu(.42,.52,.22,14),bx(9076076,.62,.16));m.position.y=.12,m.receiveShadow=!0,p.add(m);let h=new G(new Tu(.32,.32,.06,14),fx(r,.55));h.position.y=.24,p.add(h);let g=new G(new dd(.28),ux(r,r,.7,0xfff1b0,.45));g.position.y=.62,g.name=`fountain-crystal`,p.add(g),a.add(p),t.add(a);let _=new G(new wu(4.15,28),new Td({color:e===`blue`?3106992:0xb43e48,roughness:.7,metalness:.08}));return _.rotation.x=-Math.PI/2,_.position.y=.05,_.receiveShadow=!0,t.add(_),t}function a5(e,t,n){return fb(e,t)<6.6+n||hb(e,t)<3.5+n||y8(e,t)?!0:ox().some(r=>Math.hypot(r.x-e,r.z-t)<n+2.6)}function o5(e,t){let n=yy+2.2;return Math.hypot(e-J.x,t-J.z)<n||Math.hypot(e-c2.x,t-c2.z)<n}function s5(e,t,n,r,i,a){let o=a8(e,.42).filter(e=>!o5(e.x,e.z)&&pb(e.x,e.z)>2.8*_x),s=[],c=[],l=[],u=[];o.forEach((e,a)=>{let d=Math.sin(a*.17)*.22+Math.sin(a*.41)*.08,f=Q(e.x*.08,e.z*.07);for(let a of[-1,0,1]){let o=a*(t+(a===0?0:d)),u=e.x+e.nx*o,p=e.z+e.nz*o,m=vb(u,p)+n;s.push(u,m,p),l.push(u/3.2,p/3.2);let h=a===0?r:i,g=a===0?1:.72;c.push(h.r*(.94+f*.1)*g,h.g*(.94+f*.08)*g,h.b*(.92+f*.1)*g)}if(a<o.length-1){let t=o[a+1];if(Math.hypot(t.x-e.x,t.z-e.z)>2.4)return;let n=a*3;u.push(n,n+3,n+1,n+1,n+3,n+4,n+1,n+4,n+2,n+2,n+4,n+5)}});let d=new wo;d.setAttribute(`position`,new U(s,3)),d.setAttribute(`color`,new U(c,3)),d.setAttribute(`uv`,new U(l,2)),d.setIndex(u),d.computeVertexNormals();let f=xx(a),p=new Td({color:a===`dirt`?0xe2c89a:0xf0e2cc,map:f,vertexColors:!0,roughness:.9,metalness:.03});p.polygonOffset=!0,p.polygonOffsetFactor=-4,p.polygonOffsetUnits=-4;let m=new G(d,p);return m.receiveShadow=!1,m.frustumCulled=!1,m.renderOrder=2,m}function c5(e){let t=e===`blue`?J:c2,n=e===`blue`?1:-1,r=Math.SQRT1_2;return{x:t.x+n*vy*r,z:t.z+n*vy*r}}var l5=[];new _i;var u5=new V;new z,new z,new xn;function d5(e){l5.length=0,e.traverse(e=>{if(!e.isInstancedMesh||!e.name.startsWith(`canopy-`)&&!e.name.startsWith(`tree-`))return;let t=new Float32Array(e.count*16);for(let n=0;n<e.count;n++)e.getMatrixAt(n,u5),u5.toArray(t,n*16);e.geometry.computeBoundingBox();let n=e.geometry.boundingBox,r=n?Math.max(n.max.x-n.min.x,n.max.z-n.min.z)*.5:1.2;l5.push({mesh:e,base:t,radius:r})})}function f5(e,t,n,r){let i=t.length/8;for(let a=0;a<i;a++){let i=a*8;Cx.position.set(t[i],t[i+1],t[i+2]),Cx.rotation.set(Math.sin(n*1.6+a)*r,t[i+6],Math.cos(n*1.35+a*.7)*r),Cx.scale.set(t[i+3],t[i+4],t[i+5]),Cx.updateMatrix(),e.setMatrixAt(a,Cx.matrix)}e.instanceMatrix.needsUpdate=!0}var p5=new Map,m5=null,h5=typeof window<`u`&&window.innerWidth<800,g5=[`minion-melee`,`minion-melee-blue`,`minion-ranged`,`minion-ranged-blue`,`minion-brute`,`minion-brute-blue`,`turret-blue`,`turret-red`,`camp-1`,`camp-2`];function _5(e){return m5||=(async()=>{let t=new c4,n=0;e?.(0,g5.length,`Loading units`);for(let r of g5){let i=await t.loadAsync(`./units/${r}.glb`);i.scene.traverse(e=>{if(!e.isMesh)return;e.castShadow=!h5,e.receiveShadow=!0,e.frustumCulled=!1;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){let t=e;t?.isMeshStandardMaterial&&(t.map&&(t.map.colorSpace=bt,t.map.needsUpdate=!0),r.startsWith(`turret`)&&t.name===`stoneDark`&&t.color.multiplyScalar(1.55))}}),p5.set(r,{scene:i.scene,clips:i.animations}),n+=1,e?.(n,g5.length,r)}})()}function v5(e,t,n=!0){let r=e.userData.actions,i=r?.[t];if(!i||e.userData.clip===t&&i.isRunning())return;let a=e.userData.clip,o=a?r?.[a]:void 0;i.reset(),i.setLoop(n?ut:lt,n?1/0:1),i.clampWhenFinished=!n,i.fadeIn(.08),i.play(),o&&o!==i&&o.fadeOut(.08),e.userData.clip=t}function y5(e,t){e.userData.mixer?.update(t)}function b5(e){let t=new Map,n=e=>{let n=t.get(e);if(n)return n;let r=e.clone();return t.set(e,r),r};e.traverse(e=>{e.isMesh&&e.material&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material))})}function x5(e){let t=p5.get(e);if(!t)return null;let n=o4(t.scene);return b5(n),n.updateMatrixWorld(!0),n.traverse(e=>{!e.isMesh||(e.castShadow=!h5,e.receiveShadow=!0,e.frustumCulled=!1,!e.isSkinnedMesh||!e.skeleton)||(e.bind(e.skeleton,e.bindMatrix),e.skeleton.update())}),function(e,t){if(!t.length)return;let n=new nh(e),r={};for(let e of t){let t=n.clipAction(e);t.enabled=!0,r[e.name]=t}e.userData.mixer=n,e.userData.actions=r,e.userData.clip=``,v5(e,`idle`,!0),n.update(1/30)}(n,t.clips),n}var S5={voltrix:{file:`Darkness_Shibu.vrm`,scale:1,bulk:1,hair:6957311,cloth:2758760,pants:1708104,accentCloth:3993855,eyes:8058623,wingColor:3993855,wingAccent:0xffe14a,gear:[`crest`,`plasma`],aura:3993855},kaelo:{file:`Sakurada_Fumiriya.vrm`,scale:1,bulk:1.02,hair:0xffc43a,cloth:2055880,pants:1321032,accentCloth:0xffd36a,eyes:0xffe08a,wingColor:0xffbe2e,wingAccent:0xfff1b0,gear:[`gauntlets`,`flames`],aura:0xffbe2e},zeph:{file:`Vita.vrm`,scale:.98,bulk:.96,hair:0xf2f7fc,cloth:1345680,pants:936530,accentCloth:6160328,eyes:6160328,wingColor:6160328,wingAccent:0xd8fff4,gear:[`visor`,`daggers`,`wind`],aura:6160328},roku:{file:`Sakurada_Fumiriya.vrm`,scale:1.18,bulk:1.16,hair:1183770,cloth:2367026,pants:1314844,accentCloth:0xffb03a,eyes:0xffc45a,skin:0xc4a48a,wingColor:9137407,wingAccent:0xffb03a,gear:[`pauldrons`,`rune`,`shards`],aura:9137407},malakor:{file:`Sakurada_Fumiriya.vrm`,scale:1.12,bulk:1.1,hair:0xd02030,cloth:9049120,pants:1705996,accentCloth:0xff3b2e,eyes:0xff4a32,skin:0xd09080,wings:`bat`,wingColor:1705996,wingAccent:0xff3b2e,gear:[`horns`,`greatsword`],aura:0xff3b2e},nyxara:{file:`Darkness_Shibu.vrm`,scale:1,bulk:.96,hair:8005832,cloth:2756680,pants:1312800,accentCloth:0xe14bff,eyes:0xff4dff,skin:0xe8c8dc,wings:`feather`,wingColor:3807336,wingAccent:0xff4dff,gear:[`scythes`],aura:0xe14bff},vesper:{file:`Victoria_Rubin.vrm`,scale:1,bulk:1,hair:0xe4e0f0,cloth:2758728,pants:1577e3,accentCloth:0xd7b0ff,eyes:0xd7b0ff,wings:`fallen`,wingColor:4858504,wingAccent:0xffe08a,gear:[`halo`,`spear`],aura:0xd7b0ff},draven:{file:`Sakurada_Fumiriya.vrm`,scale:1.02,bulk:1,hair:0xe01840,cloth:9050160,pants:1705996,accentCloth:0xff2d55,eyes:0xff2d55,skin:0xf0d0cc,wings:`bat`,wingColor:2754576,wingAccent:0xff2d55,gear:[`rapier`,`orbs`],aura:0xff2d55},mordred:{file:`Darkness_Shibu.vrm`,scale:1,bulk:.98,hair:7269592,cloth:1325120,pants:795688,accentCloth:6160338,eyes:6160338,skin:0xc8e4de,wings:`spectral`,wingColor:8050892,wingAccent:0xd8fff6,gear:[`crown`,`scythe`],aura:6160338},gloom:{file:`Sakurada_Fumiriya.vrm`,scale:1.2,bulk:1.2,hair:1054740,cloth:1054740,pants:527370,accentCloth:7208778,eyes:7208778,skin:9087896,wings:`void`,wingColor:1454116,wingAccent:7208778,gear:[`horns`,`chains`,`cracks`],aura:7208778},seraphina:{file:`Victoria_Rubin.vrm`,scale:1,bulk:1,hair:0xf0d48a,cloth:0xf0d7b0,pants:0xd7b56a,accentCloth:0xffc43a,eyes:0xffd36a,wings:`feather`,wingColor:0xe4d0a4,wingAccent:0xe0a83a,gear:[`halo`,`staff`],aura:0xffe08a},ignis:{file:`Sakurada_Fumiriya.vrm`,scale:1.08,bulk:1.08,hair:0xff6a18,cloth:0x9a2810,pants:3805192,accentCloth:0xffb03a,eyes:0xffb03a,wings:`dragon`,wingColor:9054224,wingAccent:0xff7a2e,gear:[`horns`,`tail`,`claws`,`flames`],aura:0xff7a2e},valkyr:{file:`Vita.vrm`,scale:1,bulk:.98,hair:0xeef4ff,cloth:1723040,pants:1058904,accentCloth:8308991,eyes:8308991,wings:`energy`,wingColor:1339647,wingAccent:6091007,gear:[`lance`],aura:8308991},aegis:{file:`Vita.vrm`,scale:1.1,bulk:1.1,hair:0xf7fbff,cloth:0xe8f4ff,pants:0xc8dcec,accentCloth:3993855,eyes:3993855,wings:`cyber`,wingColor:0xd8e8f4,wingAccent:3993855,gear:[`jetpack`,`shield`],aura:3993855},kurokage:{file:`Sakurada_Fumiriya.vrm`,scale:1,bulk:.98,hair:1843248,cloth:2764864,pants:1316896,accentCloth:0xff4d5a,eyes:0xff4d5a,wingColor:1843248,wingAccent:0xff4d5a,gear:[`mask`,`katana`,`kunai`,`smoke`],aura:0xff4d5a},frostbite:{file:`Victoria_Rubin.vrm`,scale:1,bulk:1,hair:0xe8f8ff,cloth:7256292,pants:3831976,accentCloth:0xd8f4ff,eyes:9099519,wingColor:9099519,wingAccent:0xffffff,gear:[`iceCrown`,`scepter`,`shards`],aura:9099519},sylva:{file:`Victoria_Rubin.vrm`,scale:1,bulk:1,hair:3119688,cloth:1993276,pants:1198120,accentCloth:0xffe08a,eyes:8257434,wingColor:8257434,wingAccent:0xffe08a,gear:[`antlers`,`staff`,`wisps`],aura:8257434},titanus:{file:`Sakurada_Fumiriya.vrm`,scale:1.25,bulk:1.24,hair:6976388,cloth:5923956,pants:3818064,accentCloth:0xffb03a,eyes:0xffb03a,skin:0xc8b49a,wingColor:9081764,wingAccent:0xffb03a,gear:[`gauntlets`,`pauldrons`,`cracks`],aura:0xffb03a},solara:{file:`Darkness_Shibu.vrm`,scale:1,bulk:1,hair:2893944,cloth:2762872,pants:1578056,accentCloth:0xffe08a,eyes:0xffe08a,wingColor:0xffe08a,wingAccent:9090303,gear:[`rings`,`orbs`],aura:0xffe08a},jax:{file:`Sakurada_Fumiriya.vrm`,scale:1.04,bulk:1.08,hair:2365454,cloth:0xe07020,pants:1708556,accentCloth:0xff9a2e,eyes:0xff9a2e,wingColor:0xff9a2e,wingAccent:0xffe08a,gear:[`headband`,`fists`],aura:0xff9a2e}},C5={idle:`idle`,run:`run`,attack:`attack`,hit:`hit`,death:`death`};function w5(e){return e.trim().toLowerCase()}function T5(e,t){let n=w5(t);return e.find(e=>w5(e.name)===n)??null}function E5(e,t){return t?e.actions.get(w5(t.name))??e.mixer.clipAction(t):null}function e7(e){let t=e.userData.clipBank,n=e.userData.sourceClips??[];if(!t)return;t.mixer.stopAllAction(),t.current=null,t.token=null;let r=T5(n,C5.idle),i=E5(t,r);i&&r&&(i.reset(),i.enabled=!0,i.setLoop(ut,1/0),i.clampWhenFinished=!1,i.timeScale=1,i.play(),t.current=w5(r.name),t.token=`idle`,t.mixer.update(0),e.userData.activeClip=t.current)}var t7=new Set([`voltrix`,`kaelo`,`zeph`,`roku`,`malakor`,`nyxara`,`vesper`,`draven`,`mordred`,`gloom`,`seraphina`,`ignis`,`valkyr`,`aegis`,`kurokage`,`frostbite`,`sylva`,`titanus`,`solara`,`jax`]),n7={voltrix:0,kaelo:0,zeph:0,roku:0,malakor:0,nyxara:0,vesper:0,draven:0,mordred:0,gloom:0,seraphina:0,ignis:0,valkyr:0,aegis:0,kurokage:0,frostbite:0,sylva:0,titanus:0,solara:0,jax:0},r7=new Map,i7=new Set;function a7(e){return t7.has(e)}function o7(e,t){if(!e.isMeshStandardMaterial)return;e.metalnessMap=null,e.roughnessMap=null,e.metalness=0,e.roughness=.68,e.map&&(e.map.colorSpace=bt,e.map.needsUpdate=!0);let n=t===`zeph`,r=t===`roku`||t===`malakor`||t===`nyxara`,i=n?1.12:r?1.55:1.38;e.color.setRGB(i,n?1.06:r?1.46:1.32,n?1.08:r?1.48:1.3),e.map?(e.emissive.setHex(r?0xfff6ee:0xfff8f2),e.emissiveMap=e.map,e.emissiveIntensity=n?.28:r?.42:.36):(e.emissive.copy(e.color),e.emissiveIntensity=n?.16:r?.34:.3),e.roughness=r?.62:.7,e.envMapIntensity=.18;let a=n?.78:.94,o=n?1.18:r?1.7:1.55;e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        float fighterLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        diffuseColor.rgb *= mix(${o.toFixed(2)}, 1.0, smoothstep(0.03, 0.4, fighterLum));`).replace(`#include <opaque_fragment>`,`outgoingLight = max(outgoingLight, diffuseColor.rgb * ${a.toFixed(2)});
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`fighter-fill-${t}`,e.needsUpdate=!0}async function s7(e){let t=await new c4().loadAsync(function(e){return`./models/custom/${e}.glb`}(e)),n=t.animations??[];r7.set(e,{scene:function(e,t,n){e.updateMatrixWorld(!0);let r=new ha().setFromObject(e),i=r.getCenter(new z);return e.position.x-=i.x,e.position.z-=i.z,e.position.y-=r.min.y,e.traverse(e=>{if(e.frustumCulled=!1,!e.isMesh)return;e.castShadow=!0,e.receiveShadow=!1;let n=Array.isArray(e.material)?e.material:[e.material];for(let e of n)o7(e,t)}),e.rotation.y=n7[t],e.name=`${t}-glb`,e.userData.localForward=1,e.updateMatrixWorld(!0),e.userData.authoredRig=!0,e.userData.sourceClips=n,e}(t.scene,e,n),rotY:n7[e],clips:n})}var c7=new Map;async function l7(e,t){np.enabled=!0;let n=e.filter(a7),r=0;t?.(0,n.length,`fighters`);for(let e of n){if(!r7.has(e)){let t=c7.get(e);t||(t=s7(e).catch(t=>{throw i7.add(e),c7.delete(e),t}),c7.set(e,t)),await t}r+=1,t?.(r,n.length,e)}}async function u7(e,t){await l7(function(e,t){let n=b2(e),r=t===`practice`?[e,...n.allies]:[e,...n.allies,...n.enemies];return[...new Set(r)]}(e,t))}var d7={blue:3842303,red:0xff4d5a},f7=new Map;function p7(e,t=1){return m7(e,t)}function m7(e,t=1){let n=f7.get(e)??(a7(e)&&r7.has(e)?1:1.8);return xy(e,t)/n}function h7(e,t,n){let r=function(e){if(!a7(e))return null;let t=r7.get(e);if(!t)return null;let n=o4(t.scene);(function(e){let t=new Map,n=e=>{let n=t.get(e);if(n)return n;let r=e.clone();return r.userData.owned=!0,r.isMeshStandardMaterial&&(r.userData.baseOpacity=r.opacity,r.userData.baseTransparent=r.transparent,r.userData.baseDepthWrite=r.depthWrite,r.userData.baseEmit=r.emissiveIntensity,r.userData.baseEmitColor=r.emissive.getHex()),t.set(e,r),r};e.traverse(e=>{e.isMesh&&e.material&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material))})})(n),n.traverse(e=>{if(e.frustumCulled=!1,e.isSkinnedMesh)e.castShadow=!0,e.receiveShadow=!1,n.updateMatrixWorld(!0),e.bind(e.skeleton);else if(e.isMesh){let t=e;t.castShadow=!0,t.receiveShadow=!1}});let r=t.clips;n.userData.authoredRig&&r.length&&(n.userData.sourceClips=r,function(e,t){if(!t.length||!function(e){let t=!1;return e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.bones.length>0&&(t=!0)}),t}(e))return!1;let n=new nh(e),r=new Map;for(let e of t){let t=n.clipAction(e);r.set(w5(e.name),t)}let i={mixer:n,actions:r,current:null,token:null};return e.userData.clipBank=i,e.userData.sourceClips=t,e.userData.embeddedClips=t.map(e=>e.name),!0}(n,r));let i=new vi;return i.name=`glb-pivot`,i.add(n),i}(e);if(!r)throw Error(`Fighter model ${e} is not loaded`);let i=new vi;i.name=e,i.add(r),function(e,t,n,r){let i=X[t],a=S5[t];(function(e,t,n){let r=new G(new wu(.72,28),new W({color:329484,transparent:!0,opacity:.38,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.name=`blob-shadow`,r.userData.customPart=!0,r.material.userData.owned=!0,e.add(r);let i=fx(n,.92);i.userData.owned=!0;let a=new G(new hd(.78,.04,10,40),i);a.rotation.x=Math.PI/2,a.position.y=.05,a.name=`element-ring`,a.userData.customPart=!0,e.add(a);let o=fx(d7[t],.95);o.userData.owned=!0;let s=new G(new hd(.6,.03,8,32),o);s.rotation.x=Math.PI/2,s.position.y=.045,s.name=`team-ring`,s.userData.customPart=!0,e.add(s)})(e,n,i.accent),function(e,t,n){if(n<2)return;let r=new G(new hd(n===3?1.05:.86,.045,8,36),fx(t,n===3?.78:.55));if(r.rotation.x=Math.PI/2,r.position.y=.12,r.name=`aura`,e.add(r),n===3){let t=new G(new hd(.42,.03,8,28),fx(0xfff1b0,.95));t.position.y=2.05,t.rotation.x=Math.PI/2.15,t.name=`halo-ascend`,e.add(t)}}(e,i.accent,r);let o=fx(a.aura,.14);o.userData.owned=!0;let s=new G(new K(.5,12,10),o);s.name=`body-aura`,s.position.y=1.05,s.userData.customPart=!0,s.visible=!1,e.add(s),e.userData.stage=r,e.userData.fighterId=t,e.userData.lookScale=p7(t,r)}(i,e,t,n),i.userData.customGlb=!0,i.userData.nativeHeight=function(e){e.updateMatrixWorld(!0);let t=new ha;return e.traverse(e=>{e.name!==`blob-shadow`&&e.name!==`team-ring`&&e.name!==`element-ring`&&e.name!==`body-aura`&&e.name!==`aura`&&e.isMesh&&e.geometry&&t.expandByObject(e)}),!Number.isFinite(t.max.y)||!Number.isFinite(t.min.y)?1:Math.max(.4,t.max.y-Math.min(0,t.min.y))}(i),f7.set(e,i.userData.nativeHeight);let a=i.getObjectByName(`blob-shadow`);a&&(e===`malakor`||e===`nyxara`||e===`roku`)&&a.scale.setScalar(1.28);let o=i.getObjectByName(`body-aura`);return o&&(o.visible=!1),i}function g7(e,t){e.userData.koFade=t,e.traverse(e=>{if(!e.isMesh||!e.material)return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e of n){if(!e.userData.owned)continue;let n=e.userData.baseOpacity??1,r=!!e.userData.baseTransparent,i=e.userData.baseDepthWrite!==!1;t<=.001?(e.opacity=n,e.transparent=r,e.depthWrite=i):(e.transparent=!0,e.opacity=n*(1-t*.78),e.depthWrite=!1)}})}var _7=new z;function v7(e){e.userData.dead=!1,e.userData.victory=!1,e.userData.hit=!1,e.userData.clip=null,e.userData.clipPhase=0,e.userData.castSlot=null,e.userData.attackT=0,e.rotation.x=0,e.rotation.z=0;let t=e.getObjectByName(`glb-pivot`);if(t){t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.setScalar(1);let e=t.children[0];e&&e7(e)}(e.userData.koFade??0)>0&&g7(e,0);let n=e.getObjectByName(`body-aura`);n&&(n.visible=!1),e.visible=!0}function y7(e,t,n,r,i=1/60){(function(e,t,n,r){let i=e.getObjectByName(`glb-pivot`);if(!i)return;let a=!!e.userData.dead,o=i.children[0]??i,s=e.userData.moveSpeed??0,c=e.userData.castSlot??null,l=!!e.userData.hit,u=a?`death`:c?`skill:${c}:${e.userData.castSerial??0}`:n?`attack:${e.userData.attackSerial??0}`:l?`hit:${e.userData.hitSerial??0}`:t?`run`:`idle`;!a&&o.userData.activeClip===`death`&&e7(o),function(e,t,n){let r=e.userData.clipBank,i=e.userData.sourceClips??[];if(!r||!i.length)return!1;let a=function(e,t){if(t.dead)return{clip:T5(e,C5.death),loop:!1,locomotion:!1,fit:!1};if(t.castSlot){let n=T5(e,t.castSlot.toLowerCase());if(n)return{clip:n,loop:!1,locomotion:!1,fit:!0}}if(t.attacking){let t=T5(e,C5.attack);if(t)return{clip:t,loop:!1,locomotion:!1,fit:!0}}if(t.hit){let t=T5(e,C5.hit);if(t)return{clip:t,loop:!1,locomotion:!1,fit:!1}}return t.moving?{clip:T5(e,C5.run)??T5(e,C5.idle),loop:!0,locomotion:!0,fit:!1}:{clip:T5(e,C5.idle)??e.find(e=>w5(e.name)!==C5.death)??null,loop:!0,locomotion:!1,fit:!1}}(i,n),o=E5(r,a.clip);if(!o||!a.clip)return!1;let s=w5(a.clip.name);if(!n.dead&&s===C5.death)return!1;if(r.current!==s||r.token!==n.actionToken){let t=r.current?r.actions.get(r.current):null;if(o.reset(),o.enabled=!0,o.setLoop(a.loop?ut:lt,a.loop?1/0:1),o.clampWhenFinished=!a.loop,o.timeScale=a.fit&&n.actionWindow>.05?bn.clamp(a.clip.duration/n.actionWindow,.45,4):1,o.fadeIn(.12),o.play(),t&&t!==o&&t.fadeOut(.12),r.current=s,r.token=n.actionToken,e.userData.clipYaw=0,n.castSlot){r.mixer.update(0);let t=function(e){let t=null;return e.traverse(e=>{if(t)return;let n=e.name.toLowerCase();(n.endsWith(`hips`)||n===`hips`)&&(t=e)}),t?new Tr().setFromQuaternion(t.quaternion,`YXZ`).y:0}(e);Math.abs(t)>1.15&&(e.userData.clipYaw=-t)}}return a.locomotion&&(o.timeScale=Math.max(.28,Math.min(2.4,n.speed/n2))),r.mixer.update(t),e.userData.activeClip=s,!0}(o,r,{dead:a,moving:t&&s>.35,attacking:n,castSlot:c,hit:l,speed:s,actionWindow:e.userData.actionWindow??0,actionToken:u}),a?g7(e,Math.min(1,(e.userData.koFade??0)+r*.22)):(e.userData.koFade??0)>0&&g7(e,0),i.position.z=0,i.rotation.set(0,o.userData.clipYaw??0,0),i.scale.setScalar(1),function(e,t){t.position.y=0,e.updateMatrixWorld(!0);let n=1/0;e.traverse(t=>{if(!t.isSkinnedMesh||!t.geometry)return;let r=t.geometry.getAttribute(`position`);if(!r)return;let i=Math.max(1,Math.floor(r.count/1800));for(let a=0;a<r.count;a+=i)_7.fromBufferAttribute(r,a),t.applyBoneTransform(a,_7),t.localToWorld(_7),e.worldToLocal(_7),_7.y<n&&(n=_7.y)});let r=Number.isFinite(n)&&n<-.01?-n:0;t.position.y=r,e.userData.floorLift=r,e.userData.floorMin=Number.isFinite(n)?n:0}(e,i)})(e,n,r,i),function(e,t){for(let n of[`aura`,`halo`,`halo-ascend`,`team-ring`,`element-ring`,`rune-core`,`body-aura`]){let r=e.getObjectByName(n);r&&(r.rotation.z+=t?.05:.025)}}(e,n)}function b7(e,t=0xfff7f2){if(e.userData.flashUntil=performance.now()+75,e.userData.flashing)return;e.userData.flashing=!0;let n=[];e.traverse(e=>{let r=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let e of r){let r=e;r.emissive&&(n.push({mat:r,color:r.emissive.getHex(),intensity:r.emissiveIntensity}),r.emissive.setHex(t),r.emissiveIntensity=.72)}});let r=()=>{let t=e.userData.flashUntil??0;if(performance.now()<t)window.setTimeout(r,20);else{for(let e of n)e.mat.emissive.setHex(e.color),e.mat.emissiveIntensity=e.intensity;e.userData.flashing=!1}};window.setTimeout(r,75)}function x7(e){e.traverse(e=>function(e){e.userData.clipBank?.mixer.stopAllAction()}(e)),e.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.userData.owned&&e.dispose()}),e.traverse(e=>{e.isMesh&&e.userData.customPart&&e.geometry.dispose()})}var S7=0xf7fbff;function C7(e,t,n,r,i=1){let a=a=>{let o=new G(new K(.09*i,12,10),new W({color:S7}));o.position.set(a,t,n),o.scale.set(1.05,1.25,.55),e.add(o);let s=new G(new K(.05*i,10,8),new W({color:r}));s.position.set(a,t-.006,n+.035*i),e.add(s);let c=new G(new K(.02*i,8,6),new W({color:0xffffff}));c.position.set(a+.02*i,t+.022*i,n+.055*i),e.add(c)};a(-.12*i),a(.12*i),$(e,new Su(.09*i,.02*i,.02),0xc47a62,0,t-.14*i,n+.02,1,1,1,0,0,!1)}function w7(e,t,n=!1){let r=function(e,t,n){let r=n?`minion-brute`:t?`minion-ranged`:`minion-melee`,i=e===`blue`?`${r}-blue`:r,a=x5(i);return a?(a.name=i,function(e,t){let n=new H(t===`blue`?1928703:0xe01834),r=new H(t===`blue`?8301567:0xff8d98),i=new H(t===`blue`?4112639:0xff5a68);e.traverse(e=>{if(!e.isMesh)return;let t=e.name.toLowerCase(),a=Array.isArray(e.material)?e.material:[e.material];for(let e of a){let a=e;if(!a?.color)continue;if(t.includes(`eye`)){a.color.copy(i),a.emissive?.copy(i),a.emissiveIntensity=.85;continue}let o=t.includes(`helmet`)||t.includes(`hat`),s=o||t.includes(`body`)||t.includes(`cloak`)||t.includes(`arm`),c=t.includes(`head`)||t.includes(`jaw`)||t.includes(`skull`);s||c?(a.color.copy(c&&!o?r:n),a.emissive?.copy(i),a.emissiveIntensity=o?.42:c?.16:.2):(t.includes(`leg`)||t.includes(`blade`)||t.includes(`axe`)||t.includes(`shield`)||t.includes(`staff`))&&(a.color.lerp(n,.62),a.emissive?.copy(i),a.emissiveIntensity=.08)}});let a=new G(new hd(.2,.04,6,14),new Td({color:n,emissive:i,emissiveIntensity:.55,roughness:.35,metalness:.08}));a.name=`team-crest`,a.rotation.x=Math.PI/2,a.position.y=1.22,e.add(a)}(a,e),a):null}(e,t,n);if(r)return r;let i=new vi,a=e===`blue`?4892927:0xff5a66;$(i,new Tu(.22,.28,.18,8),2765124,0,.12,0,1,1,1,0,0,!0),$(i,new Su(.16,.28,.16),3818844,-.14,.28,.02,1,1,1,0,0,!0),$(i,new Su(.16,.28,.16),3818844,.14,.28,.02,1,1,1,0,0,!0),$(i,new K(t?.3:.36,12,10),a,0,.62,0,1,1.05,1,a,.32,!0,a,.28),$(i,new K(.2,12,10),0xf4f7ff,0,1.02,.02,1,1,1,0,0,!0),$(i,new Eu(.16,.34,6),a,0,1.28,0,1,1,1,a,.4),$(i,new K(.055,8,6),1712176,.08,1.04,.16,1,1,1,0,0,!1),$(i,new K(.055,8,6),1712176,-.08,1.04,.16,1,1,1,0,0,!1),$(i,new Su(.1,.28,.1),a,-.34,.62,.04,1,1,1,a,.25),$(i,new Su(.1,.28,.1),a,.34,.62,.04,1,1,1,a,.25),t?$(i,new dd(.16),0xffe08a,.4,.7,.16,1,1,1,0xffe08a,.75):$(i,new Su(.1,.42,.1),0xd8c48a,.4,.5,.12);let o=$(i,new Su(.06,.42,.28),a,-.28,.92,-.08,1,1,1,a,.4);o.rotation.y=.3;let s=new G(new hd(.42,.03,6,16),fx(a,.65));s.rotation.x=Math.PI/2,s.position.y=.04,i.add(s);let c=new G(new wu(.38,14),new W({color:329484,transparent:!0,opacity:.34,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.y=.02,i.add(c),i}function T7(e){let t=function(e){let t=p5.get(e===`blue`?`turret-blue`:`turret-red`);if(!t)return null;let n=t.scene.clone(!0);b5(n),n.name=e===`blue`?`turret-blue`:`turret-red`;let r=new vi;r.name=`crystal`,r.position.y=4.35,n.add(r);let i=e===`blue`?4892927:0xff5a6a,a=new G(new pd(10.95,11.22,48),new W({color:i,transparent:!0,opacity:.28,side:2,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.07,a.name=`range-ring`,n.add(a);let o=new G(new pd(1.15,1.42,28),new W({color:0xffe08a,transparent:!0,opacity:.42,side:2,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.08,o.name=`tower-shield`,o.visible=!1,n.add(o),n}(e);if(t)return t;let n=new vi,r=e===`blue`?3112447:0xff3d52,i=e===`blue`?0xd7e7ff:0xffe4e0,a=e===`blue`?9352959:0xff9aa6,o=e===`blue`?5074838:9061708;$(n,new Tu(2.45,2.95,.32,22),5919046,0,.12,0,1,1,1,0,0,!0,0xffe08a,.06),$(n,new Tu(2.15,2.7,.38,20),7300182,0,.32,0,1,1,1,0,0,!0,0xffe08a,.08),$(n,new Tu(1.85,2.2,.42,18),9074528,0,.62,0,1,1,1,0,0,!0,0xffe08a,.08),$(n,new Tu(1.38,1.72,.36,18),i,0,.86,0,1,1,1,0,0,!0,r,.16),$(n,new Tu(.72,1.05,2.55,18),i,0,2.22,0,1,1,1,0,0,!0,r,.18),$(n,new hd(1.55,.08,6,18),6970440,0,.78,0,1,1,1,0,0,!1).rotation.x=Math.PI/2,$(n,new Tu(.92,.92,.28,16),o,0,1.55,0,1,1,1,r,.12,!0,r,.2),$(n,new Tu(.86,.86,.24,16),o,0,2.72,0,1,1,1,r,.12,!0,r,.2),$(n,new Tu(.5,.74,.7,16),r,0,3.62,0,1,1,1,r,.32,!0,0xfff1b0,.28),$(n,new hd(1.28,.08,8,20),a,0,1.18,0,1,1,1,r,.18,!1).rotation.x=Math.PI/2,$(n,new hd(.98,.07,8,20),r,0,3.05,0,1,1,1,r,.22,!1).rotation.x=Math.PI/2;for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4;$(n,new Su(.28,2.05,.28),i,Math.cos(t)*1.28,1.72,Math.sin(t)*1.28,1,1,1,0,0,!0,r,.22),$(n,new Su(.42,.18,.42),o,Math.cos(t)*1.28,2.78,Math.sin(t)*1.28,1,1,1,r,.16,!1),$(n,new dd(.2,0),r,Math.cos(t)*1.28,3.05,Math.sin(t)*1.28,1,1,1,r,.35,!1),$(n,new Eu(.16,.42,5),a,Math.cos(t)*1.62,.78,Math.sin(t)*1.62,1,1,1,r,.2)}let s=new vi;s.name=`crystal`;let c=$(s,new dd(.72,0),r,0,0,0,1,1.65,1,r,.48,!0,0xfff1b0,.45);c.castShadow=!0,$(s,new dd(.3,0),0xfff4c2,0,0,0,1,1.35,1,0xffe08a,.4,!1),$(s,new md(.22,0),a,.55,.1,0,1,1.2,1,r,.3,!1),$(s,new md(.22,0),a,-.55,.1,0,1,1.2,1,r,.3,!1);let l=new G(new hd(1.05,.05,8,28),fx(r,.78));l.rotation.x=Math.PI/2.15,l.name=`crystal-halo`,s.add(l),s.position.y=4.85,n.add(s);let u=new G(new hd(1.28,.075,8,32),fx(r,.82));u.rotation.x=Math.PI/2,u.position.y=3.95,u.name=`rune-ring`,n.add(u);let d=new G(new hd(.92,.05,8,24),fx(0xffe08a,.74));d.rotation.x=Math.PI/2.3,d.position.y=4.42,d.name=`rune-ring-2`,n.add(d);let f=$(n,new Su(.08,1.15,.58),r,.86,3.15,0,1,1,1,r,.28);f.rotation.y=.2;let p=new G(new pd(10.95,11.22,64),new W({color:r,transparent:!0,opacity:.28,side:2,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.07,p.name=`range-ring`,n.add(p);let m=new G(new wu(2.35,18),new W({color:329484,transparent:!0,opacity:.3,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.03,m.name=`tower-shadow`,n.add(m);let h=new G(new pd(2.15,2.55,36),new W({color:0xffe08a,transparent:!0,opacity:.42,side:2,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.08,h.name=`tower-shield`,h.visible=!1,n.add(h),function(e,t){if(!y6())return;let n=E6(`Wall_UnevenBrick_Straight`),r=E6(`Wall_UnevenBrick_Window_Wide_Round`),i=E6(`Roof_Tower_RoundTiles`),a=E6(`Door_4_Round`);if(!n||!r||!i)return;let o=t===`blue`?0xd5e4f6:0xf0d2cc,s=e=>{e.traverse(e=>{if(!e.isMesh)return;let t=e.material.clone();t.color=t.color.clone().lerp(new H(o),.28),e.material=t})};for(let t=0;t<4;t++){let i=(t%2==0?n:r).clone(!0);s(i);let a=t/4*Math.PI*2;i.position.set(Math.cos(a)*1.82,.55,Math.sin(a)*1.82),i.rotation.y=-a+Math.PI/2,i.scale.set(1.18,1.05,1.35),e.add(i)}s(i),i.position.y=3.15,i.scale.setScalar(.62),e.add(i),a&&(s(a),a.position.set(0,.12,2.05),a.scale.setScalar(.92),e.add(a))}(n,e),E7(n),n}function E7(e){e.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(!t?.isMeshToonMaterial)return;let n=t.emissiveIntensity>.28;e.material=new Td({color:t.color.clone(),emissive:t.emissive.clone(),emissiveIntensity:Math.min(.38,t.emissiveIntensity),roughness:n?.32:.82,metalness:n?.12:.05}),e.castShadow=!0,e.receiveShadow=!0})}function e9(e){let t=new vi;t.name=`${e}-nexus`;let n=e===`blue`?3116543:0xff3d52,r=e===`blue`?9417952:0xe0a8a4;$(t,new Tu(3.55,4.15,.46,20),6641736,0,.2,0),$(t,new Tu(2.9,3.3,.36,18),8811612,0,.56,0),$(t,new Tu(2.15,2.55,.3,16),r,0,.86,0,1,1,1,0,0,!0,n,.12),$(t,new Tu(1.15,1.45,1.35,8),r,0,1.62,0,1,1,1,n,.12,!0,n,.22);for(let e=0;e<6;e++){let i=e/6*Math.PI*2;$(t,new Su(.38,2.45,.38),r,Math.cos(i)*2.2,1.9,Math.sin(i)*2.2,1,1,1,0,0,!0,n,.2),$(t,new Eu(.28,.55,5),n,Math.cos(i)*2.2,3.28,Math.sin(i)*2.2,1,1,1,n,.28);let a=$(t,new dd(.28,0),n,Math.cos(i)*2.55,3.55,Math.sin(i)*2.55,1,1.35,1,n,.55,!1);a.name=`nexus-shard`,a.userData.phase=i,a.userData.radius=2.55,a.userData.baseY=3.55}let i=$(t,new ud(1.48,0),n,0,3.35,0,1,1.22,1,n,.55,!0,0xfff1b0,.28);i.name=`core`,$(t,new dd(.68,0),0xfff4c2,0,3.35,0,1,1.28,1,0xffe08a,.36,!0,n,.3);let a=new G(new hd(2.65,.1,8,36),fx(0xffe08a,.82));a.rotation.x=Math.PI/2,a.position.y=3.35,a.name=`nexus-ring`,t.add(a);let o=new G(new hd(1.92,.06,8,30),fx(n,.78));o.rotation.x=Math.PI/2.45,o.position.y=3.35,o.name=`nexus-ring-2`,t.add(o);let s=new G(new pd(3.55,4.05,48),new W({color:0xffe08a,transparent:!0,opacity:.38,side:2,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.y=.08,s.name=`core-shield`,t.add(s),function(e,t){if(!y6())return;let n=E6(`Floor_UnevenBrick`),r=E6(`Wall_UnevenBrick_Straight`),i=E6(`Banner_1`),a=E6(`Prop_Crate`),o=E6(`Barrel`);if(n&&(n.scale.set(2.6,1,2.6),n.position.y=.02,e.add(n)),r)for(let t=0;t<4;t++){let n=t/4*Math.PI*2+Math.PI/4,i=r.clone(!0);i.position.set(Math.cos(n)*3.35,.08,Math.sin(n)*3.35),i.rotation.y=-n+Math.PI/2,i.scale.set(.95,.7,.9),e.add(i)}i&&(i.position.set(t===`blue`?-3.1:3.1,.1,t===`blue`?1.4:-1.4),e.add(i)),a&&(a.position.set(t===`blue`?2.8:-2.8,.02,t===`blue`?-2.4:2.4),e.add(a)),o&&(o.position.set(t===`blue`?-2.5:2.5,.02,t===`blue`?-2.6:2.6),e.add(o))}(t,e),E7(t),t}function t9(e){let t=function(e){let t=x5(e===`shards`?`camp-1`:`camp-2`);return t?(t.name=e===`shards`?`camp-1`:`camp-2`,t):null}(e);if(t)return t;let n=new vi;if(e===`shards`){$(n,new td(.62),7174344,0,1,0,1.1,.92,1.2,8228095,.42),$(n,new K(.34,12,10),9148128,0,1.55,.22),C7(n,1.58,.48,0xc9d4ff,.95),$(n,new Eu(.13,.52,5),0xc9d4ff,.22,1.95,.02,1,1,1,0xc9d4ff,.45),$(n,new Eu(.13,.52,5),0xc9d4ff,-.22,1.95,.02,1,1,1,0xc9d4ff,.45);let e=$(n,new Su(1.05,.08,.48),9148128,.72,1.12,-.05,1,1,1,8228095,.35),t=$(n,new Su(1.05,.08,.48),9148128,-.72,1.12,-.05,1,1,1,8228095,.35);e.rotation.z=.38,t.rotation.z=-.38,e.name=`wingL`,t.name=`wingR`,$(n,new dd(.24),0xe8eeff,0,1.2,.55,1,1,1,0xc9d4ff,.95),$(n,new Eu(.1,.45,5),7174344,0,.85,-.7)}else if(e===`crimson`)$(n,new K(.68,12,10),0xb42334,0,.82,0,1.25,.95,1.4,0xff4d5a,.4),$(n,new K(.44,12,10),0xd43848,0,1.18,.62),C7(n,1.22,.98,0xffe08a,1),$(n,new Eu(.18,.68,5),0xff8a4a,.32,1.68,.34,1,1,1,0xff8a4a,.55),$(n,new Eu(.18,.68,5),0xff8a4a,-.32,1.68,.34,1,1,1,0xff8a4a,.55),$(n,new Su(.2,.55,.2),8001572,.42,.3,.42),$(n,new Su(.2,.55,.2),8001572,-.42,.3,.42),$(n,new Su(.2,.55,.2),8001572,.34,.3,-.46),$(n,new Su(.2,.55,.2),8001572,-.34,.3,-.46),$(n,new Eu(.14,.85,5),8001572,0,.75,-.95),$(n,new K(.16,8,6),0xff8a4a,.55,.7,.2),$(n,new K(.16,8,6),0xff8a4a,-.55,.7,.2);else{$(n,new K(.62,12,10),2781152,0,1.12,0,1,1.25,1,6087167,.7),$(n,new K(.38,12,10),8050687,0,1.78,.1,1,1,1,0x9be7ff,.6),C7(n,1.8,.4,0xd8f6ff,.9);let e=new G(new hd(.98,.055,8,20),fx(0x9be7ff,.92));e.position.y=1.12,e.name=`buff-ring`,n.add(e);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;$(n,new Eu(.11,.62,6),0xd8f6ff,Math.cos(t)*.6,.72,Math.sin(t)*.6,1,1,1,0x9be7ff,.6)}}let r=new G(new wu(.78,16),new W({color:329484,transparent:!0,opacity:.32,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.02,n.add(r),n}var n9=2;function r9(e,t,n,r){let i=new vi,a=new W({color:0xfff8ee,transparent:!0,opacity:.9,fog:!1});for(let e=0;e<5;e++){let t=new G(new K(1.5+e%2*.45,8,6),a);t.position.set((e-2)*1.35,e%2*.35,e%3*.25),t.scale.set(1.45,.52,1.05),i.add(t)}return i.position.set(e,t,n),i.scale.setScalar(r),i.name=`cloud`,i}function i9(e,t){let n=e/t*Math.PI*2,r=112.1+e%2*.45,i=5.15+e%5*.42,a=new vi,o=e%2?7628890:6642254,s=Math.PI*2*r/t+1.8,c=(e,t,n,r,i,o,s,c,l=0,u=0)=>{let d=new G(e,ux(t));return d.position.set(n,r,i),d.scale.set(o,s,c),d.rotation.x=l,d.rotation.z=u,d.receiveShadow=!0,d.castShadow=!1,a.add(d),d};c(new td(1.85),o,-s*.18,1.7,-.35,s*.48,i*.34,1.7,.1,.14),c(new td(1.7),8221028,s*.22,1.9,-.55,s*.46,i*.36,1.6,-.08,-.12),c(new td(1.45),9075820,.05,i*.5,.15,s*.4,i*.28,1.35,.05,.1),c(new td(1.25),o,-s*.12,i*.74,-.25,s*.36,i*.24,1.2,-.06,.08),c(new td(1.05),9536114,s*.16,i*.9,.05,s*.28,.78,1.05);let l=new G(new K(1.4,10,8),ux(3833158));if(l.position.set(0,i*.98,.1),l.scale.set(s*.38,.42,1.2),l.receiveShadow=!0,a.add(l),e%3==0){let t=new G(new dd(.28),fx(e%2?8050687:0xff8ad4,.85));t.position.set(.2,i*.48,1.45),a.add(t)}return a.position.set(Math.cos(n)*r,0,Math.sin(n)*r),a.rotation.y=-n+Math.PI/2,a}function a9(e,t,n){let r=new vi,i=vb(e,t);r.position.set(e,i,t),$(r,new Tu(2.95,3.35,.34,18),5919046,0,.08,0,1,1,1,0,0,!1),$(r,new Tu(2.15,2.45,.16,18),2761756,0,.2,0,1,1,1,0,0,!1);let a=new G(new hd(2.55,.11,8,28),fx(n,.9));return a.rotation.x=Math.PI/2,a.position.y=.3,a.name=`pit-ring`,r.add(a),r}var o9={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},s9=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},c9=new rm(-1,1,1,-1,0,1),l9=new class extends wo{constructor(){super(),this.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new U([0,2,0,0,2,0],2))}},u9=class{constructor(e){this._mesh=new G(l9,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c9)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},d9=class extends s9{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bd.clone(e.uniforms),this.material=new Cd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new u9(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},f9=class extends s9{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},p9=class extends s9{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},m9=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new d9(o9),this.copyPass.material.blending=0,this.timer=new mm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}f9!==void 0&&(r instanceof f9?n=!0:r instanceof p9&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},h9={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},g9=class extends s9{constructor(){super(),this.isOutputPass=!0,this.uniforms=bd.clone(h9.uniforms),this.material=new wd({name:h9.name,uniforms:this.uniforms,vertexShader:h9.vertexShader,fragmentShader:h9.fragmentShader}),this._fsQuad=new u9(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},er.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_9=class extends s9{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new H}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},v9={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},y9=class e extends s9{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new H(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=v9;this.highPassUniforms=bd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bd.clone(o9.uniforms),this.blendMaterial=new Cd({uniforms:this.copyUniforms,vertexShader:o9.vertexShader,fragmentShader:o9.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new H,this._oldClearAlpha=1,this._basic=new W,this._fsQuad=new u9(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Cd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};y9.BlurDirectionX=new R(1,0),y9.BlurDirectionY=new R(0,1);var b9=[`cliff_rock_wall_straight`,`cliff_rock_wall_corner`,`rock_wall_tall`,`rock_wall_wide`,`rock_wall_cluster`,`bush_leafy_round`,`bush_leafy_hedge_wide`,`tree_common_round`,`tree_common_slim`,`tree_pine_tall`,`tree_pine_broad`,`crystal_blue`,`crystal_gold`,`crystal_cluster_blue`,`ruin_arch_round`,`ruin_wall_broken`,`ruin_wall_arch_overgrown`,`ruin_column_round`,`lantern_wall_hanging`,`torch_wall_mounted`,`bridge_stone_arched`,`bridge_stone_section`,`base_core_aether`],x9=new Map,S9=null;function C9(e){return S9||=(async()=>{let t=new c4,n=0;for(let r of b9){try{let e=await t.loadAsync(`./models/dress/${r}.glb`);x9.set(r,{scene:e.scene})}catch(e){console.warn(`Dress model ${r} failed`,e)}n+=1,e?.(n,b9.length,r)}})()}function w9(e,t,n,r,i,a){let o=x9.get(e);if(!o)return null;let s=o.scene.clone(!0);return s.position.set(t,Math.max(0,vb(t,n)),n),s.rotation.y=i,s.scale.setScalar(r),s.traverse(t=>{if(!t.isMesh)return;if(t.castShadow=!0,t.receiveShadow=!0,e===`bush_leafy_round`||e===`bush_leafy_hedge_wide`){let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e){let e=n.clone();e.color.setHex(7311192),t.material=e}}if(a==null)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n){let n=e,r=`${t.name} ${n.name??``}`.toLowerCase();if(!/gem|crystal|aether|glow/.test(r)&&!(n.emissive&&n.emissive.getHex()>2105376))continue;let i=n.clone();i.color.setHex(a),i.emissive&&i.emissive.setHex(a),t.material=i}}),s}function T9(e,t,n){return!(fb(e,t)<n||pb(e,t)<3.2||Math.hypot(e-J.x,t-J.z)<33.21666666666666||Math.hypot(e-c2.x,t-c2.z)<33.21666666666666)}var E9={aetherBlue:4892927,gold:0xffd36a,enemyRed:0xff5a6a,skyLight:0xbcd8ff,groundBounce:9411170,sunWarm:0xffe3bd,rimCool:0x9cc8ff},eS=()=>typeof window<`u`&&(window.innerWidth<800||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent||``));function tS(){return eS()?`low`:`high`}var nS={high:{pixelRatioCap:2,shadows:!0,shadowMapSize:2048,shadowRadius:3,bloom:!0},low:{pixelRatioCap:1.5,shadows:!0,shadowMapSize:1024,shadowRadius:1,bloom:!1},lowest:{pixelRatioCap:1.25,shadows:!1,shadowMapSize:512,shadowRadius:1,bloom:!1}};function rS(e,t={}){let n=t.quality||tS(),r=nS[n]||nS.high;e.outputColorSpace=bt;let i=t.toneMapping||`neutral`;e.toneMapping=i===`aces`?4:i===`agx`?6:i===`none`?0:7,e.toneMappingExposure=t.exposure??1.12,e.shadowMap.enabled=r.shadows,e.shadowMap.type=1;let a=typeof window<`u`&&window.devicePixelRatio||1;return e.setPixelRatio(Math.min(a,t.pixelRatioCap??r.pixelRatioCap)),{quality:n,...r}}function iS(e,t=tS(),n){let r=nS[t]||nS.high,i=typeof window<`u`&&window.devicePixelRatio||1;e.setPixelRatio(Math.min(i,n??r.pixelRatioCap))}function aS(e,t={}){let n=t.quality||tS(),r=nS[n]||nS.high,i=n!==`high`,a=new pp(E9.skyLight,E9.groundBounce,t.hemiIntensity??1.35);a.name=`rig-hemi`;let o=new am(E9.sunWarm,t.sunIntensity??3.3);o.name=`rig-sun`,o.castShadow=r.shadows;let s=t.shadowMapSize??r.shadowMapSize;o.shadow.mapSize.set(s,s);let c=t.shadowExtent??(i?16:22);o.shadow.camera.near=2,o.shadow.camera.far=110,o.shadow.camera.left=-c,o.shadow.camera.right=c,o.shadow.camera.top=c,o.shadow.camera.bottom=-c,o.shadow.bias=-25e-5,o.shadow.normalBias=.03,o.shadow.radius=r.shadowRadius;let l=new am(0xcfe2ff,t.counterIntensity??.5);l.name=`rig-counter`;let u=new am(0xfff4ea,t.fillIntensity??1.7);u.name=`rig-fill`;let d=new am(E9.rimCool,t.rimIntensity??1.8);return d.name=`rig-rim`,e.add(a,o,o.target,l,l.target,u,u.target,d,d.target),{hemi:a,sun:o,counter:l,fill:u,rim:d,quality:n,scene:e}}var oS=new z;function sS(e,t=[]){let n=[];e.traverse(e=>{(e.isHemisphereLight||e.isDirectionalLight||e.isAmbientLight)&&!t.includes(e)&&!String(e.name).startsWith(`rig-`)&&n.push(e)});for(let e of n)e.parent&&e.parent.remove(e),e.target&&e.target.parent&&e.target.parent.remove(e.target),e.shadow&&e.shadow.map&&e.shadow.map.dispose();return n.length}var cS={zeph:{tint:[1.08,1.04,1.05],darkBoost:1.12,floor:.62,emissive:.1},dark:{tint:[1.42,1.36,1.38],darkBoost:1.62,floor:.9,emissive:.24},rest:{tint:[1.42,1.36,1.36],darkBoost:1.6,floor:1.05,emissive:.3}};function lS(e,t=``,n={}){if(!e||!(e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)||e.userData.__acLit)return e;e.userData.__acLit=!0;let r={...cS[t===`zeph`?`zeph`:t===`roku`||t===`malakor`||t===`nyxara`?`dark`:`rest`],...n.tune||{}};e.metalnessMap=null,e.roughnessMap=null,e.metalness=0,e.roughness=.78,e.map&&(e.map.colorSpace=bt),e.color.setRGB(r.tint[0],r.tint[1],r.tint[2]),e.map&&(e.emissive.setHex(0xffffff),e.emissiveMap=e.map,e.emissiveIntensity=r.emissive),e.envMapIntensity=.2;let i=new H(n.rimColor??0xbfd9ff),a=n.rimStrength??.55,o=n.rimPower??2.6,s=new H(n.shadowLift??3820152),c=n.shadowLiftAmount??.1,l=e.onBeforeCompile,u=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=(t,u)=>{l&&l.call(e,t,u),t.uniforms.acRimColor={value:i},t.uniforms.acRimStrength={value:a},t.uniforms.acRimPower={value:o},t.uniforms.acShadowLift={value:s},t.uniforms.acShadowLiftAmt={value:c},t.uniforms.acFloor={value:r.floor},t.uniforms.acFaceLift={value:n.faceLift??.35},t.uniforms.acGain={value:n.gain??1.62};let d=t.fragmentShader;d.includes(`fighterLum`)||(d=d.replace(`#include <map_fragment>`,`#include <map_fragment>
        float fighterLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        diffuseColor.rgb *= mix(${r.darkBoost.toFixed(2)}, 1.0, smoothstep(0.03, 0.4, fighterLum));`)),d=d.replace(`#include <common>`,`#include <common>
      uniform vec3 acRimColor;
      uniform float acRimStrength;
      uniform float acRimPower;
      uniform vec3 acShadowLift;
      uniform float acShadowLiftAmt;
      uniform float acFloor;
      uniform float acFaceLift;
      uniform float acGain;`);let f=`
      {
        vec3 acN = normalize( normal );
        vec3 acV = normalize( vViewPosition );
        float acFres = pow(1.0 - clamp(dot(acN, acV), 0.0, 1.0), acRimPower);
        vec3 acAlb = sqrt(max(diffuseColor.rgb, vec3(0.0)));
        outgoingLight += acFres * acRimStrength * acRimColor * mix(vec3(1.0), acAlb, 0.6);
        float acLit = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
        float acDark = 1.0 - smoothstep(0.05, 0.45, acLit);
        outgoingLight += acShadowLift * acShadowLiftAmt * acDark * (0.35 + 0.65 * dot(acAlb, vec3(0.3333)));
        // Camera-facing lift: the MOBA camera sees fighters from behind, so lift surfaces that face the camera.
        float acFace = clamp(dot(acN, acV), 0.0, 1.0);
        outgoingLight += diffuseColor.rgb * acFaceLift * (0.35 + 0.65 * acFace);
        outgoingLight *= acGain;
        vec3 acMin = diffuseColor.rgb * acFloor;
        outgoingLight = max(outgoingLight, acMin);
      }
      #include <opaque_fragment>`,p=/outgoingLight = max\(outgoingLight, diffuseColor\.rgb \* [0-9.]+\);\s*#include <opaque_fragment>/;d=p.test(d)?d.replace(p,f):d.replace(`#include <opaque_fragment>`,f),t.fragmentShader=d},e.customProgramCacheKey=()=>(u?u():``)+`|ac-fighter-rim`,e.needsUpdate=!0,e}function uS(e,t=``,n={}){let r=new Set;return e.traverse(e=>{if(!e.isMesh)return;e.castShadow=n.castShadow??!0,e.receiveShadow=!1;let i=Array.isArray(e.material)?e.material:[e.material];for(let e of i)e&&!r.has(e)&&(r.add(e),lS(e,t,n))}),e}function dS(e,t={}){let n=t.saturation??.94,r=new Set;return e.traverse(e=>{if(!e.isMesh&&!e.isInstancedMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e||r.has(e)||e.userData.__acEnv||(r.add(e),!(e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)))continue;e.userData.__acEnv=!0,`metalness`in e&&(e.metalness=Math.min(e.metalness??0,.05)),`roughness`in e&&(e.roughness=Math.max(e.roughness??.8,.8));let t=e.onBeforeCompile,i=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;e.onBeforeCompile=(r,i)=>{t&&t.call(e,r,i),r.uniforms.acSat={value:n},r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float acSat;`).replace(`#include <opaque_fragment>`,`{
            float acL = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
            outgoingLight = mix(vec3(acL), outgoingLight, acSat);
          }
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>(i?i():``)+`|ac-env-sat`,e.needsUpdate=!0}}),e}var fS=`
uniform float acFade;
#ifdef AC_INSTANCE_FADE
attribute float acInstanceFade;
#endif
float acBayer2(vec2 a) { a = floor(a); return fract(a.x * 0.5 + a.y * a.y * 0.75); }
float acBayer4(vec2 a) { return acBayer2(0.5 * a) * 0.25 + acBayer2(a); }
`,pS=`
{
  #ifdef AC_INSTANCE_FADE
    float acF = acFade * vAcInstanceFade;
  #else
    float acF = acFade;
  #endif
  if (acF < 0.995 && acBayer4(gl_FragCoord.xy) > acF) discard;
}
`;function mS(e,t={}){if(!e||e.userData.acFadeUniform)return e;let n={value:1};e.userData.acFadeUniform=n;let r=e.onBeforeCompile,i=e.customProgramCacheKey?e.customProgramCacheKey.bind(e):null;return e.onBeforeCompile=(i,a)=>{r&&r.call(e,i,a),i.uniforms.acFade=n;let o=i.fragmentShader;o=o.replace(`#include <common>`,`#include <common>
`+fS),o=o.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
`+pS),i.fragmentShader=o,t.instanced&&(i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
#define AC_INSTANCE_FADE
attribute float acInstanceFade;
varying float vAcInstanceFade;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAcInstanceFade = acInstanceFade;`))},e.customProgramCacheKey=()=>(i?i():``)+(t.instanced?`|ac-dither-inst`:`|ac-dither`),e.transparent=!1,e.depthWrite=!0,e.needsUpdate=!0,e}var hS=new Set([`range-ring`,`tower-shield`,`minion-pip`]);function gS(e){let t=[];return e.traverse(e=>{if(!e.isMesh&&!e.isInstancedMesh||hS.has(e.name))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e of n)e&&t.push(e)}),t}function _S(e={}){let t=e.fadedVisibility??.12,n=e.speed??9,r=new WeakMap,i=new WeakSet;function a(e){if(!i.has(e)){i.add(e),e.traverse(e=>{e.isMesh&&!hS.has(e.name)&&(Array.isArray(e.material)?e.material=e.material.map(e=>e.clone()):e.material&&=e.material.clone())});for(let t of gS(e))t.userData.acFadeBase={transparent:t.transparent,opacity:t.opacity,depthWrite:t.depthWrite},t.transparent=!1,t.opacity=1,t.depthWrite=!0;r.set(e,1)}}function o(e,t,n,r){let i=t.x,a=t.y??1.15,o=t.z,s=i-e.x,c=a-e.y,l=o-e.z,u=s*s+l*l;if(u<1e-4)return!1;let d=e.x-n.x,f=e.z-n.z,p=-(d*s+f*l)/u;if(p<.08||p>.84)return!1;let m=e.x+s*p,h=e.z+l*p;if(Math.hypot(m-n.x,h-n.z)>Math.max(.85,Math.min(r||1.7,1.95)))return!1;let g=e.y+c*p;return g>-.15&&g<5.5}return{prepare:a,update(e,i,s,c){let l=1-Math.exp(-n*Math.min(s,.1));for(let n of c){let s=n.model;if(!s)continue;a(s);let c=o(e,i,n.pos,n.radius)?t:1,u=r.get(s)??1;u+=(c-u)*l,Math.abs(c-u)<.004&&(u=c),r.set(s,u);for(let e of gS(s)){let t=e.userData.acFadeBase,n=e.transparent;u>=.999?(e.opacity=t?t.opacity:1,e.transparent=t?t.transparent:!1,e.depthWrite=!t||t.depthWrite):(e.transparent=!0,e.opacity=u,e.depthWrite=!1),n!==e.transparent&&(e.needsUpdate=!0)}}}}}function vS(e={}){let t=e.fadedVisibility??.22,n=e.speed??10,r=[],i=new V,a=new z,o=new xn,s=new z;return{collect:function(e){return r.length=0,e.traverse(e=>{if(!e.isInstancedMesh)return;let t=e.name||``,n=t.startsWith(`canopy-`)||t.startsWith(`tree-`),i=t.startsWith(`wall-fade-`);if(!n&&!i)return;e.material=e.material.clone(),mS(e.material,{instanced:!0});let a=new cl(new Float32Array(e.count).fill(1),1);a.setUsage(Et),e.geometry=e.geometry.clone(),e.geometry.setAttribute(`acInstanceFade`,a),e.geometry.computeBoundingBox();let o=e.geometry.boundingBox,s=o?Math.max(o.max.x-o.min.x,o.max.z-o.min.z)*.5:1.2;r.push({mesh:e,attr:a,radius:s,isWall:i,base:e.userData.wallBase||null})}),r.length},update:function(e,c,l){let u=1-Math.exp(-n*Math.min(l,.1)),d=c.x-e.x,f=c.z-e.z,p=d*d+f*f||1;for(let n of r){let r=n.attr.array,c=!1;for(let l=0;l<n.mesh.count;l++){let m,h,g;if(n.isWall&&n.base){let e=n.base[l];m=e[0],h=e[2],g=Math.max(e[3],e[5])*.5+1.15}else n.mesh.getMatrixAt(l,i),i.decompose(a,o,s),m=a.x,h=a.z,g=Math.max(s.x,s.z)*Math.max(1.35,n.radius)+1.15;let _=((m-e.x)*d+(h-e.z)*f)/p,v=!1;_>.02&&_<.98?v=Math.hypot(m-(e.x+d*_),h-(e.z+f*_))<g:n.isWall&&(v=Math.hypot(m-e.x,h-e.z)<9.2);let y=v?t:1,b=r[l],x=b+(y-b)*u;Math.abs(x-b)>1e-4&&(r[l]=Math.abs(y-x)<.004?y:x,c=!0)}c&&(n.attr.needsUpdate=!0)}},entries:r}}var yS=[`slash`,`glow`,`spark`,`ring`,`smoke`,`beam`,`impact`,`heal`,`shield`,`lightning`],bS={};yS.forEach((e,t)=>{bS[e]=t});var xS={aetherBlue:4892927,gold:0xffd36a,enemyRed:0xff5a6a,heal:7208858,shield:9425151};function SS(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t}function CS(e,t,n){let r=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[e,t]of n)r.addColorStop(e,`rgba(255,255,255,${t})`);e.fillStyle=r,e.fillRect(0,0,t,t)}function wS(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function TS(e){return new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}async function ES(e={}){let t=e.cellSize||128,n=e.spriteBasePath??`./sprites/`,r=n.endsWith(`/`)?n:n+`/`,i=e.spriteExt||[`png`,`webp`],a=SS(4*t);a.height=3*t;let o=a.getContext(`2d`),c={},u=yS.map(async t=>{let n=null;if(e.useExternalSprites!==!1){let a=e.spriteFiles&&e.spriteFiles[t];if(a)n=await TS(r+a);else for(let e of i)if(n=await TS(r+t+`.`+e))break}return{name:t,img:n}});(await Promise.all(u)).forEach(({name:e,img:n})=>{let r=bS[e],i=r%4*t,a=Math.floor(r/4)*t;if(o.save(),o.translate(i,a),n)o.clearRect(0,0,t,t),o.drawImage(n,2,2,t-4,t-4),c[e]=`loaded`;else{let n=function(e,t){let n=SS(t);return function(e,t,n){let r=n/2;switch(e.save(),e.clearRect(0,0,n,n),t){case`glow`:CS(e,n,[[0,1],[.18,.85],[.45,.28],[.75,.05],[1,0]]);break;case`spark`:{CS(e,n,[[0,1],[.2,.5],[.5,.08],[1,0]]),e.fillStyle=`rgba(255,255,255,0.95)`,e.beginPath();let t=r*.95,i=r*.13;e.moveTo(r,r-t),e.quadraticCurveTo(r+i,r-i,r+t,r),e.quadraticCurveTo(r+i,r+i,r,r+t),e.quadraticCurveTo(r-i,r+i,r-t,r),e.quadraticCurveTo(r-i,r-i,r,r-t),e.fill();break}case`ring`:e.strokeStyle=`rgba(255,255,255,1)`,e.lineWidth=n*.07,e.shadowColor=`rgba(255,255,255,0.9)`,e.shadowBlur=n*.06,e.beginPath(),e.arc(r,r,r*.82,0,Math.PI*2),e.stroke(),e.shadowBlur=0,e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=n*.025,e.beginPath(),e.arc(r,r,r*.66,0,Math.PI*2),e.stroke();break;case`slash`:{e.translate(r,r);let t=r*.92,i=-Math.PI*.78,a=Math.PI*.78;for(let r=0;r<40;r++){let o=r/40,s=(r+1)/40,c=i+(a-i)*o,l=i+(a-i)*s+.01,u=Math.sin(Math.PI*(o+s)*.5),d=n*.17*u**.7;e.fillStyle=`rgba(255,255,255,${.35+.65*u})`,e.beginPath(),e.arc(0,0,t,c,l),e.arc(0,0,t-d,l,c,!0),e.closePath(),e.fill()}e.strokeStyle=`rgba(255,255,255,0.9)`,e.lineWidth=n*.018,e.beginPath(),e.arc(0,0,t-n*.01,i+.25,a-.25),e.stroke();break}case`smoke`:for(let t=0;t<7;t++){let i=t/7*Math.PI*2,a=t===0?0:r*.32,o=r+Math.cos(i)*a,s=r+Math.sin(i)*a,c=r*(t===0?.62:.42),l=e.createRadialGradient(o,s,0,o,s,c);l.addColorStop(0,`rgba(255,255,255,0.55)`),l.addColorStop(.6,`rgba(255,255,255,0.22)`),l.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=l,e.fillRect(0,0,n,n)}break;case`beam`:{let t=e.createImageData(n,n);for(let e=0;e<n;e++){let i=Math.abs(e-r)/r,a=Math.max(0,1-i)**2.2,o=Math.max(0,1-i*3.2)**2;for(let i=0;i<n;i++){let s=1-(Math.abs(i-r)/r)**6,c=Math.min(1,a*.75+o)*s,l=(e*n+i)*4;t.data[l]=t.data[l+1]=t.data[l+2]=255,t.data[l+3]=Math.round(c*255)}}e.putImageData(t,0,0);break}case`impact`:CS(e,n,[[0,1],[.15,.8],[.35,.2],[1,0]]),e.translate(r,r);for(let t=0;t<10;t++){let i=t/10*Math.PI*2+.2,a=r*(.55+.42*wS(t,3)),o=n*.035*(.6+wS(t,7));e.save(),e.rotate(i);let s=e.createLinearGradient(0,0,a,0);s.addColorStop(0,`rgba(255,255,255,0.95)`),s.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=s,e.beginPath(),e.moveTo(r*.12,-o),e.lineTo(a,0),e.lineTo(r*.12,o),e.closePath(),e.fill(),e.restore()}break;case`heal`:{CS(e,n,[[0,.45],[.5,.12],[1,0]]);let t=n*.15,i=n*.34,a=t*.35;e.fillStyle=`rgba(255,255,255,0.98)`,e.beginPath(),e.roundRect(r-t,r-i,t*2,i*2,a),e.fill(),e.beginPath(),e.roundRect(r-i,r-t,i*2,t*2,a),e.fill();break}case`shield`:{e.translate(r,r);let t=r*.9,i=t=>{e.beginPath();for(let n=0;n<6;n++){let r=n/6*Math.PI*2+Math.PI/6,i=Math.cos(r)*t,a=Math.sin(r)*t;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath()};i(t*.96),e.fillStyle=`rgba(255,255,255,0.16)`,e.fill(),e.lineWidth=n*.05,e.strokeStyle=`rgba(255,255,255,0.95)`,e.stroke(),i(t*.55),e.lineWidth=n*.02,e.strokeStyle=`rgba(255,255,255,0.45)`,e.stroke();break}case`lightning`:e.shadowColor=`rgba(255,255,255,1)`,e.shadowBlur=n*.08,e.strokeStyle=`rgba(255,255,255,1)`,e.lineWidth=n*.06,e.lineJoin=`round`,e.beginPath(),[[.55,.04],[.4,.3],[.56,.36],[.38,.62],[.52,.66],[.42,.96]].forEach(([t,r],i)=>i?e.lineTo(t*n,r*n):e.moveTo(t*n,r*n)),e.stroke(),e.lineWidth=n*.03,e.beginPath(),e.moveTo(.56*n,.36*n),e.lineTo(.74*n,.5*n),e.stroke(),e.lineWidth=n*.025,e.beginPath(),e.moveTo(.38*n,.62*n),e.lineTo(.24*n,.74*n),e.stroke();break;default:CS(e,n,[[0,1],[1,0]])}e.restore()}(n.getContext(`2d`),e,t),n}(e,t-4);o.drawImage(n,2,2),c[e]=`generated`}o.restore()});let d=new vu(a);return d.colorSpace=bt,d.generateMipmaps=!0,d.minFilter=l,d.magFilter=s,d.needsUpdate=!0,{texture:d,sources:c,cols:4,rows:3,atlasCanvas:a}}var eC=`
attribute vec3 iPos;
attribute vec4 iQuat;
attribute vec4 iSize;   // sx, sy, alpha, slot
attribute vec3 iColor;
attribute vec4 iMisc;   // roll, mode (0 billboard, 1 ground, 2 oriented, 3 beam-to-camera), param, unused
varying vec2 vUv;
varying vec4 vColor;
uniform vec2 uGrid;     // cols, rows
vec3 qrot(vec4 q, vec3 v) {
  return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}
void main() {
  float slot = iSize.w;
  float col = mod(slot, uGrid.x);
  float row = floor(slot / uGrid.x);
  float inset = 0.004;
  vec2 cell = vec2(1.0 / uGrid.x, 1.0 / uGrid.y);
  vec2 uv01 = mix(vec2(inset), vec2(1.0 - inset), uv);
  vUv = vec2((col + uv01.x) * cell.x, 1.0 - (row + 1.0 - uv01.y) * cell.y);
  vColor = vec4(iColor, iSize.z);
  vec3 p = position;
  float c = cos(iMisc.x), s = sin(iMisc.x);
  p.xy = mat2(c, s, -s, c) * p.xy;
  p.xy *= iSize.xy;
  int mode = int(iMisc.y + 0.5);
  vec4 mv;
  if (mode == 0) {
    mv = modelViewMatrix * vec4(iPos, 1.0);
    mv.xy += p.xy;
  } else if (mode == 3) {
    // beam: local +X runs along iQuat.xyz (world direction); quad faces the camera
    vec3 dir = normalize(iQuat.xyz);
    vec3 toCam = normalize(cameraPosition - iPos);
    vec3 side = cross(dir, toCam);
    float sl = length(side);
    side = sl > 1e-4 ? side / sl : vec3(0.0, 1.0, 0.0);
    vec3 wp = iPos + dir * p.x + side * p.y;
    mv = viewMatrix * vec4(wp, 1.0);
  } else {
    vec3 wp = iPos + qrot(iQuat, p);
    mv = modelViewMatrix * vec4(wp, 1.0);
  }
  gl_Position = projectionMatrix * mv;
}`,tC=`
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec4 vColor;
void main() {
  vec4 t = texture2D(uAtlas, vUv);
  float a = t.a * vColor.a;
  if (a < 0.004) discard;
  // white core: the brighter the texel, the more it goes toward white (anime glow look)
  float lum = dot(t.rgb, vec3(0.3333));
  vec3 col = mix(vColor.rgb, vec3(1.0), smoothstep(0.55, 1.0, lum) * 0.65);
  gl_FragColor = vec4(col * a, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,nC=`
attribute vec3 iPos;
attribute vec4 iShield;  // radius, alpha, unused, unused
attribute vec3 iColor;
varying vec3 vN;
varying vec3 vView;
varying vec3 vLocal;
varying vec4 vColor;
void main() {
  vec3 wp = iPos + position * iShield.x;
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  vN = normalize(mat3(viewMatrix) * normal);
  vView = normalize(-mv.xyz);
  vLocal = normalize(position);
  vColor = vec4(iColor, iShield.y);
  gl_Position = projectionMatrix * mv;
}`,rC=`
varying vec3 vN;
varying vec3 vView;
varying vec3 vLocal;
varying vec4 vColor;
uniform float uTime;
void main() {
  float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.2);
  // hex-ish lattice from three direction bands
  vec3 n = vLocal;
  float lat = 0.0;
  lat += smoothstep(0.94, 1.0, abs(sin(n.y * 18.0)));
  lat += smoothstep(0.94, 1.0, abs(sin((n.x * 0.866 + n.z * 0.5) * 18.0)));
  lat += smoothstep(0.94, 1.0, abs(sin((n.x * 0.866 - n.z * 0.5) * 18.0)));
  lat = min(lat, 1.0);
  float pulse = 0.85 + 0.15 * sin(uTime * 4.0);
  float a = (0.06 + fres * 0.75 + lat * 0.22) * vColor.a * pulse;
  vec3 col = mix(vColor.rgb, vec3(1.0), fres * 0.5);
  gl_FragColor = vec4(col * a, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,iC=0,aC=1;function oC(){return{alive:!1,kind:iC,slot:0,mode:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,gravity:0,drag:0,sx:1,sy:1,sx1:1,sy1:1,alpha:1,fadeIn:.08,fadeOut:.4,roll:0,rollSpeed:0,qx:0,qy:0,qz:0,qw:1,r:1,g:1,b:1,age:0,life:1,delay:0,follow:null,ox:0,oy:0,oz:0,dx:1,dy:0,dz:0,ease:0,flicker:0}}var sC=new H;function cC(e,t){sC.set(t),e.r=sC.r,e.g=sC.g,e.b=sC.b}var lC=class{constructor(e,t={}){this.scene=e;let n=typeof window<`u`&&(window.innerWidth<800||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent||``));this.quality=t.quality||(n?`low`:`high`),this.low=this.quality===`low`,this.maxParticles=t.maxParticles||(this.low?384:768),this.maxShields=t.maxShields||12,this.time=0,this.ready=!1,this.spriteSources={},this._opts=t,this.pool=Array(this.maxParticles);for(let e=0;e<this.maxParticles;e++)this.pool[e]=oC();this.activeCount=0,this._cursor=0,this.emitters=[],this.maxEmitters=t.maxEmitters||48;for(let e=0;e<this.maxEmitters;e++)this.emitters.push({alive:!1,type:``,x:0,y:0,z:0,px:0,py:0,pz:0,dx:0,dy:0,dz:1,r:1,g:1,b:1,size:1,age:0,life:0,acc:0,rate:0,slot:-1,ending:!1,endT:0,follow:null,seed:0});this._buildParticles(),this._buildShields()}async load(){let{texture:e,sources:t}=await ES(this._opts);return this.spriteSources=t,this.particleMat.uniforms.uAtlas.value=e,this.ready=!0,t}_buildParticles(){let e=new fd(1,1),t=new sm;t.index=e.index,t.setAttribute(`position`,e.getAttribute(`position`)),t.setAttribute(`uv`,e.getAttribute(`uv`));let n=this.maxParticles;this.aPos=new cl(new Float32Array(n*3),3).setUsage(Et),this.aQuat=new cl(new Float32Array(n*4),4).setUsage(Et),this.aSize=new cl(new Float32Array(n*4),4).setUsage(Et),this.aColor=new cl(new Float32Array(n*3),3).setUsage(Et),this.aMisc=new cl(new Float32Array(n*4),4).setUsage(Et),t.setAttribute(`iPos`,this.aPos),t.setAttribute(`iQuat`,this.aQuat),t.setAttribute(`iSize`,this.aSize),t.setAttribute(`iColor`,this.aColor),t.setAttribute(`iMisc`,this.aMisc),t.instanceCount=0,this.particleMat=new Cd({uniforms:{uAtlas:{value:null},uGrid:{value:new R(4,3)}},vertexShader:eC,fragmentShader:tC,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2}),this.particles=new G(t,this.particleMat),this.particles.frustumCulled=!1,this.particles.renderOrder=10,this.particles.name=`vfx-particles`,this.scene.add(this.particles),this.particleGeo=t}_buildShields(){let e=new K(1,this.low?16:24,this.low?12:16),t=new sm;t.index=e.index,t.setAttribute(`position`,e.getAttribute(`position`)),t.setAttribute(`normal`,e.getAttribute(`normal`));let n=this.maxShields;this.sPos=new cl(new Float32Array(n*3),3).setUsage(Et),this.sData=new cl(new Float32Array(n*4),4).setUsage(Et),this.sColor=new cl(new Float32Array(n*3),3).setUsage(Et),t.setAttribute(`iPos`,this.sPos),t.setAttribute(`iShield`,this.sData),t.setAttribute(`iColor`,this.sColor),t.instanceCount=0,this.shieldMat=new Cd({uniforms:{uTime:{value:0}},vertexShader:nC,fragmentShader:rC,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:0}),this.shields=new G(t,this.shieldMat),this.shields.frustumCulled=!1,this.shields.renderOrder=9,this.shields.name=`vfx-shields`,this.scene.add(this.shields),this.shieldGeo=t,this.shieldPool=[];for(let e=0;e<n;e++)this.shieldPool.push({alive:!1,x:0,y:0,z:0,radius:1.2,r:1,g:1,b:1,age:0,life:0,follow:null,oy:.95,fadeOut:.25,hit:0})}_alloc(){let e=this.pool,t=e.length;for(let n=0;n<t;n++){let r=(this._cursor+n)%t;if(!e[r].alive){this._cursor=(r+1)%t;let n=e[r];return n.alive=!0,n.kind=iC,n.mode=0,n.gravity=0,n.drag=0,n.roll=0,n.rollSpeed=0,n.vx=0,n.vy=0,n.vz=0,n.age=0,n.delay=0,n.follow=null,n.ox=0,n.oy=0,n.oz=0,n.fadeIn=.08,n.fadeOut=.45,n.alpha=1,n.ease=1,n.flicker=0,n.qx=0,n.qy=0,n.qz=0,n.qw=1,n}}return null}_allocEmitter(){for(let e=0;e<this.emitters.length;e++){let t=this.emitters[e];if(!t.alive)return t.alive=!0,t.age=0,t.acc=0,t.ending=!1,t.endT=0,t.follow=null,t.slot=-1,t.seed=Math.random()*10,t}return null}_count(e,t){return this.low?t:e}projectile(e,t,n=xS.aetherBlue,r={}){let i=this._allocEmitter();if(!i)return null;i.type=`projectile`,i.x=i.px=e.x,i.y=i.py=e.y??1,i.z=i.pz=e.z;let a=Math.hypot(t.x,t.z)||1;return i.dx=t.x/a,i.dz=t.z/a,i.dy=0,sC.set(n),i.r=sC.r,i.g=sC.g,i.b=sC.b,i.size=r.size??.55,i.speed=r.speed??14,i.life=r.life??1.2,i.rate=this._count(40,22),i}beam(e,t,n=xS.gold,r={}){let i=this._allocEmitter();if(!i)return null;i.type=`beam`,i.x=e.x,i.y=e.y??1.1,i.z=e.z;let a=Math.hypot(t.x,t.z)||1;return i.dx=t.x/a,i.dz=t.z/a,i.dy=0,sC.set(n),i.r=sC.r,i.g=sC.g,i.b=sC.b,i.size=r.width??.28,i.length=r.length??8,i.life=r.duration??.22,i.rate=this._count(30,16),this._flash(i.x,i.y,i.z,i.r,i.g,i.b,Math.min(.7,i.size*1.15),.18),i}slashArc(e,t,n=xS.aetherBlue,r={}){let i=Math.hypot(t.x,t.z)||1,a=t.x/i,o=t.z/i,s=Math.atan2(a,o),c=r.size??2.2,l=(e.y??0)+(r.height??1),u=e.x+a*(r.reach??.9),d=e.z+o*(r.reach??.9),f=this._count(2,1);for(let e=0;e<f;e++){let t=this._alloc();if(!t)return;t.slot=bS.slash,t.mode=2,t.x=u,t.y=l,t.z=d,mC.set(-Math.PI/2+1.15,s,0,`YXZ`),pC.setFromEuler(mC),t.qx=pC.x,t.qy=pC.y,t.qz=pC.z,t.qw=pC.w,t.roll=(r.flip?-1:1)*(.2+e*.1),t.rollSpeed=(r.flip?1:-1)*5.5,t.sx=t.sy=c*(e===0?1:.78),t.sx1=t.sy1=c*(e===0?1.25:1),cC(t,n),e>0&&(t.r=t.r*.45+.55,t.g=t.g*.45+.55,t.b=t.b*.45+.55),t.life=r.life??.22,t.fadeIn=.1,t.fadeOut=.55,t.alpha=e===0?.95:.7}let p=this._count(5,3);for(let e=0;e<p;e++){let t=this._alloc();if(!t)return;let r=(e/Math.max(1,p-1)-.5)*1.8,i=Math.cos(r),s=Math.sin(r),f=a*i-o*s,m=a*s+o*i;t.slot=bS.spark,t.kind=aC,t.x=u+f*c*.45,t.y=l+(Math.random()-.5)*.3,t.z=d+m*c*.45,t.vx=f*3,t.vz=m*3,t.drag=4,t.sx=t.sy=.35,t.sx1=t.sy1=.05,cC(t,n),t.life=.25,t.rollSpeed=6}}groundRing(e,t=xS.gold,n={}){let r=n.radius??2,i=n.grow??1.35,a=this._alloc();if(a&&(a.slot=bS.ring,a.mode=1,pC.setFromAxisAngle(hC,-Math.PI/2),a.qx=pC.x,a.qy=pC.y,a.qz=pC.z,a.qw=pC.w,a.x=e.x,a.y=(e.y??0)+.06,a.z=e.z,a.sx=a.sy=r*2*(n.startScale??.35),a.sx1=a.sy1=r*2*i,cC(a,t),a.life=n.life??.6,a.fadeIn=.05,a.fadeOut=.5,n.fill!==!1)){let e=this._alloc();if(!e)return;e.slot=bS.glow,e.mode=1,e.qx=a.qx,e.qy=a.qy,e.qz=a.qz,e.qw=a.qw,e.x=a.x,e.y=a.y-.01,e.z=a.z,e.sx=e.sy=r*1.2,e.sx1=e.sy1=r*2*i,cC(e,t),e.alpha=.35,e.life=a.life,e.fadeOut=.6}}impactBurst(e,t=xS.gold,n={}){let r=n.size??1.4,i=e.y??1,a=this._alloc();a&&(a.slot=bS.impact,a.x=e.x,a.y=i,a.z=e.z,a.sx=a.sy=r*.8,a.sx1=a.sy1=r*2.2,cC(a,t),a.life=.22,a.fadeIn=.02,a.fadeOut=.6,a.roll=Math.random()*Math.PI*2);let o=this._alloc();o&&(o.slot=bS.glow,o.x=e.x,o.y=i,o.z=e.z,o.sx=o.sy=r*.8,o.sx1=o.sy1=r*1.6,cC(o,t),o.alpha=.8,o.life=.18,o.fadeOut=.7);let s=this._count(12,6);for(let n=0;n<s;n++){let a=this._alloc();if(!a)break;let o=Math.random()*Math.PI*2,s=3+Math.random()*4;a.slot=n%3==0?bS.spark:bS.glow,a.kind=aC,a.x=e.x,a.y=i,a.z=e.z,a.vx=Math.cos(o)*s,a.vz=Math.sin(o)*s,a.vy=1.5+Math.random()*3,a.gravity=-9,a.drag=2.5;let c=(n%3==0?.7:.36)*r;a.sx=a.sy=c,a.sx1=a.sy1=c*.2,cC(a,t),a.life=.35+Math.random()*.2,a.rollSpeed=(Math.random()-.5)*10}if(!this.low)for(let n=0;n<2;n++){let n=this._alloc();if(!n)break;n.slot=bS.smoke,n.kind=aC,n.x=e.x+(Math.random()-.5)*.3,n.y=i,n.z=e.z+(Math.random()-.5)*.3,n.vy=.8,n.sx=n.sy=r*.6,n.sx1=n.sy1=r*1.3,cC(n,t),n.alpha=.25,n.life=.5,n.roll=Math.random()*6.28,n.rollSpeed=1}}dashTrail(e,t=xS.aetherBlue,n={}){let r=this._allocEmitter();if(!r)return null;r.type=`dash`,r.follow=e;let i=e.position||e;return r.x=r.px=i.x,r.y=r.py=i.y,r.z=r.pz=i.z,sC.set(t),r.r=sC.r,r.g=sC.g,r.b=sC.b,r.size=n.size??1,r.life=n.duration??.45,r.rate=this._count(45,24),r}heal(e,t=xS.heal,n={}){let r=e&&e.position?e.position:e,i=e&&e.position?e:null;this.groundRing(r,t,{radius:n.radius??1.1,life:.8,grow:1.1,startScale:.6});let a=this._count(10,6);for(let e=0;e<a;e++){let n=this._alloc();if(!n)break;let a=Math.random()*Math.PI*2,o=.35+Math.random()*.45;n.slot=e%3==0?bS.spark:bS.heal,n.kind=aC,n.follow=i,n.ox=Math.cos(a)*o,n.oz=Math.sin(a)*o,n.x=r.x+n.ox,n.y=(r.y??0)+.2+Math.random()*.6,n.z=r.z+n.oz,n.vy=1.2+Math.random()*.8;let s=n.slot===bS.heal?.38:.25;n.sx=n.sy=s,n.sx1=n.sy1=s*.7,cC(n,t),n.life=.9+Math.random()*.3,n.delay=Math.random()*.35,n.fadeIn=.15,n.fadeOut=.35}let o=this._alloc();o&&(o.slot=bS.glow,o.follow=i,o.x=r.x,o.y=(r.y??0)+1,o.z=r.z,o.sx=o.sy=2,o.sx1=o.sy1=2.4,cC(o,t),o.alpha=.35,o.life=.8,o.fadeOut=.6)}shieldBubble(e,t=xS.shield,n={}){let r=null;for(let e=0;e<this.shieldPool.length;e++)if(!this.shieldPool[e].alive){r=this.shieldPool[e];break}if(!r)return null;let i=e&&e.position?e.position:e;return r.alive=!0,r.follow=e&&e.position?e:null,r.x=i.x,r.y=i.y??0,r.z=i.z,r.oy=n.centerHeight??.95,r.radius=n.radius??1.25,sC.set(t),r.r=sC.r,r.g=sC.g,r.b=sC.b,r.age=0,r.life=n.duration??3,r.hit=0,r.stop=uC,r.flash=dC,this.groundRing(i,t,{radius:r.radius*.9,life:.45,grow:1.2,fill:!1}),r}levelUp(e,t=xS.gold,n={}){let r=e&&e.position?e.position:e,i=e&&e.position?e:null,a=r.y??0;this.groundRing(r,t,{radius:1.4,life:.9,grow:1.6});let o=this._alloc();o&&(o.slot=bS.ring,o.mode=1,pC.setFromAxisAngle(hC,-Math.PI/2),o.qx=pC.x,o.qy=pC.y,o.qz=pC.z,o.qw=pC.w,o.x=r.x,o.y=a+.07,o.z=r.z,o.sx=o.sy=.6,o.sx1=o.sy1=3.2,o.r=1,o.g=1,o.b=1,o.life=.7,o.delay=.12);let s=this._count(3,2);for(let e=0;e<s;e++){let n=this._alloc();if(!n)break;n.slot=bS.beam,n.follow=i,n.x=r.x,n.y=a+1.9,n.z=r.z,n.roll=Math.PI/2,n.sx=1.3-e*.35,n.sy=3.8,n.sx1=.9-e*.25,n.sy1=4.3999999999999995,e===s-1?(n.r=1,n.g=1,n.b=1):cC(n,t),n.alpha=e===0?.55:.7,n.life=1,n.fadeIn=.12,n.fadeOut=.5}let c=this._count(16,8);for(let e=0;e<c;e++){let n=this._alloc();if(!n)break;let o=e/c*Math.PI*2+Math.random()*.3,s=.6+Math.random()*.5;n.slot=e%2?bS.spark:bS.glow,n.kind=aC,n.follow=i,n.ox=Math.cos(o)*s,n.oz=Math.sin(o)*s,n.x=r.x+n.ox,n.y=a+.1,n.z=r.z+n.oz,n.vy=2.6+Math.random()*1.8,n.vx=Math.cos(o)*.3,n.vz=Math.sin(o)*.3;let l=e%2?.4:.25;n.sx=n.sy=l,n.sx1=n.sy1=l*.3,cC(n,t),n.life=.9+Math.random()*.3,n.delay=Math.random()*.25,n.rollSpeed=4}}lightningStrike(e,t=xS.aetherBlue,n={}){let r=this._alloc();r&&(r.slot=bS.lightning,r.x=e.x,r.y=(e.y??0)+2.6,r.z=e.z,r.sx=1.4,r.sy=5.2,r.sx1=1.4,r.sy1=5.2,cC(r,t),r.life=n.life??.28,r.fadeIn=.02,r.fadeOut=.5,r.flicker=1),this.impactBurst(e,t,{size:1.2})}_flash(e,t,n,r,i,a,o,s){let c=this._alloc();c&&(c.slot=bS.glow,c.x=e,c.y=t,c.z=n,c.sx=c.sy=o*.6,c.sx1=c.sy1=o,c.r=r,c.g=i,c.b=a,c.life=s,c.fadeOut=.7)}update(e){e>.1&&(e=.1),this.time+=e,this._updateEmitters(e);let t=this.pool,n=this.aPos.array,r=this.aQuat.array,i=this.aSize.array,a=this.aColor.array,o=this.aMisc.array,s=0;for(let c=0;c<t.length;c++){let l=t[c];if(!l.alive||l.delay>0&&(l.delay-=e,l.delay>0))continue;if(l.age+=e,l.age>=l.life){l.alive=!1;continue}if(l.kind===aC){if(l.vy+=l.gravity*e,l.drag){let t=Math.max(0,1-l.drag*e);l.vx*=t,l.vz*=t}l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e,l.y<.05&&l.gravity<0&&(l.y=.05,l.vy=0)}if(l.x,l.y,l.z,l.follow){let e=l.follow.position||l.follow;l.kind===aC&&e.x+l.ox+(l.x-l.ox-(l._fx??e.x)),e.x+(l.x-(l._bx??l.x))}l.roll+=l.rollSpeed*e;let u=l.age/l.life,d=l.ease?1-(1-u)*(1-u):u,f=l.alpha;u<l.fadeIn&&(f*=u/l.fadeIn),u>1-l.fadeOut&&(f*=(1-u)/l.fadeOut),l.flicker&&(f*=.65+.35*Math.sin(l.age*90));let p=s*3,m=s*4,h=l.x,g=l.z;if(l.follow){let e=l.follow.position||l.follow;h=e.x+l.ox,g=e.z+l.oz,l.kind}n[p]=h,n[p+1]=l.y,n[p+2]=g,l.mode===3?(r[m]=l.dx,r[m+1]=l.dy,r[m+2]=l.dz,r[m+3]=0):(r[m]=l.qx,r[m+1]=l.qy,r[m+2]=l.qz,r[m+3]=l.qw),i[m]=l.sx+(l.sx1-l.sx)*d,i[m+1]=l.sy+(l.sy1-l.sy)*d,i[m+2]=f,i[m+3]=l.slot,a[p]=l.r,a[p+1]=l.g,a[p+2]=l.b,o[m]=l.roll,o[m+1]=l.mode,o[m+2]=0,o[m+3]=0,s++}this.activeCount=s,this.particleGeo.instanceCount=s,this.aPos.needsUpdate=!0,this.aQuat.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aColor.needsUpdate=!0,this.aMisc.needsUpdate=!0;let c=0,l=this.sPos.array,u=this.sData.array,d=this.sColor.array;for(let t=0;t<this.shieldPool.length;t++){let n=this.shieldPool[t];if(!n.alive)continue;if(n.age+=e,n.age>=n.life){n.alive=!1;continue}let r=n.follow?n.follow.position||n.follow:n,i=n.age/n.life,a=1;n.age<.15&&(a=n.age/.15),i>.8&&(a*=(1-i)/.2),n.hit>0&&(n.hit-=e,a*=1.6);let o=n.age<.18?.7+.3*(n.age/.18):1;l[c*3]=r.x,l[c*3+1]=r.y+n.oy,l[c*3+2]=r.z,u[c*4]=n.radius*o,u[c*4+1]=Math.min(a,1.3),u[c*4+2]=0,u[c*4+3]=0,d[c*3]=n.r,d[c*3+1]=n.g,d[c*3+2]=n.b,c++}this.shieldGeo.instanceCount=c,this.sPos.needsUpdate=!0,this.sData.needsUpdate=!0,this.sColor.needsUpdate=!0,this.shieldMat.uniforms.uTime.value=this.time}_updateEmitters(e){for(let t=0;t<this.emitters.length;t++){let n=this.emitters[t];n.alive&&(n.age+=e,n.type===`projectile`?this._updateProjectile(n,e):n.type===`dash`?this._updateDash(n,e):n.type===`beam`&&this._updateBeam(n,e),n.age>=n.life&&!n.ending&&(n.ending=!0,n.endT=0),n.ending&&(n.endT+=e,n.endT>(n.type===`beam`?.08:.35)&&(n.alive=!1)))}}_updateProjectile(e,t){if(!e.ending){e.x+=e.dx*e.speed*t,e.z+=e.dz*e.speed*t;let n=this._alloc();n&&(n.slot=bS.glow,n.x=e.x,n.y=e.y,n.z=e.z,n.sx=n.sy=e.size*1.6,n.sx1=n.sy1=e.size*1.6,n.r=e.r,n.g=e.g,n.b=e.b,n.life=.05,n.fadeIn=0,n.fadeOut=0);let r=this._alloc();r&&(r.slot=bS.glow,r.x=e.x,r.y=e.y,r.z=e.z,r.sx=r.sy=e.size*.7,r.sx1=r.sy1=e.size*.7,r.r=1,r.g=1,r.b=1,r.life=.05,r.fadeIn=0,r.fadeOut=0);let i=this._alloc();i&&(i.slot=bS.beam,i.mode=3,i.dx=e.dx,i.dy=0,i.dz=e.dz,i.x=e.x-e.dx*e.size*1.3,i.y=e.y,i.z=e.z-e.dz*e.size*1.3,i.sx=e.size*2.8,i.sy=e.size*.9,i.sx1=e.size*2,i.sy1=e.size*.3,i.r=e.r,i.g=e.g,i.b=e.b,i.life=.16,i.fadeIn=0,i.fadeOut=.8)}for(e.acc+=t*e.rate;e.acc>=1&&(--e.acc,!e.ending);){let t=this._alloc();if(!t)break;t.slot=bS.spark,t.kind=aC,t.x=e.x-e.dx*.3+(Math.random()-.5)*.25,t.y=e.y+(Math.random()-.5)*.25,t.z=e.z-e.dz*.3+(Math.random()-.5)*.25,t.vx=+-e.dx,t.vz=+-e.dz,t.sx=t.sy=e.size*.45,t.sx1=t.sy1=.02,t.r=e.r,t.g=e.g,t.b=e.b,t.life=.3,t.rollSpeed=5}}_updateDash(e,t){let n=e.follow?e.follow.position||e.follow:e;e.px=e.x,e.pz=e.z,e.x=n.x,e.z=n.z,e.y=n.y??0;let r=e.x-e.px,i=e.z-e.pz,a=Math.hypot(r,i);if(a>1e-4&&(e.dx=r/a,e.dz=i/a),e.age>=e.life&&(e.ending=!0),e.ending)return;let o=this._alloc();o&&(o.slot=bS.glow,o.x=e.x-e.dx*.3,o.y=e.y+.95,o.z=e.z-e.dz*.3,o.sx=o.sy=e.size*1.5,o.sx1=o.sy1=e.size*.8,o.r=e.r,o.g=e.g,o.b=e.b,o.alpha=.45,o.life=.28,o.fadeIn=0,o.fadeOut=.8);let s=this._alloc();for(s&&(s.slot=bS.beam,s.mode=3,s.dx=e.dx,s.dy=0,s.dz=e.dz,s.x=e.x-e.dx*.9,s.y=e.y+.9,s.z=e.z-e.dz*.9,s.sx=e.size*2.2,s.sy=e.size*1.1,s.sx1=e.size*1.2,s.sy1=e.size*.3,s.r=e.r,s.g=e.g,s.b=e.b,s.alpha=.7,s.life=.25,s.fadeIn=0,s.fadeOut=.8),e.acc+=t*e.rate;e.acc>=1;){--e.acc;let t=this._alloc();if(!t)break;t.slot=Math.random()<.5?bS.spark:bS.glow,t.kind=aC,t.x=e.x-e.dx*.4+(Math.random()-.5)*.6,t.y=e.y+.2+Math.random()*1.3,t.z=e.z-e.dz*.4+(Math.random()-.5)*.6,t.vx=-e.dx*.8,t.vz=-e.dz*.8,t.vy=.4,t.sx=t.sy=e.size*.35,t.sx1=t.sy1=.02,t.r=e.r,t.g=e.g,t.b=e.b,t.life=.35,t.rollSpeed=4}}_updateBeam(e,t){e.age>=e.life&&(e.ending=!0);let n=e.ending?Math.max(0,1-e.endT/.06):Math.min(1,e.age/.04);if(n<=0){e.alive=!1;return}let r=e.length,i=this._count(3,2);for(let t=0;t<i;t++){let a=this._alloc();if(!a)break;a.slot=bS.beam,a.mode=3,a.dx=e.dx,a.dy=0,a.dz=e.dz,a.x=e.x+e.dx*r*.5,a.y=e.y,a.z=e.z+e.dz*r*.5;let o=e.size*(t===0?1.15:t===1?.7:.32);a.sx=r,a.sy=o,a.sx1=r,a.sy1=o,t===i-1?(a.r=1,a.g=1,a.b=1):(a.r=e.r,a.g=e.g,a.b=e.b),a.alpha=(t===0?.55:.9)*n,a.life=.04,a.fadeIn=0,a.fadeOut=0}for(e.acc+=t*e.rate;e.acc>=1;){--e.acc;let t=this._alloc();if(!t)break;let n=Math.random()*r;t.slot=bS.spark,t.kind=aC,t.x=e.x+e.dx*n,t.y=e.y+(Math.random()-.5)*e.size,t.z=e.z+e.dz*n,t.vx=-e.dz*(Math.random()-.5)*2,t.vz=e.dx*(Math.random()-.5)*2,t.vy=.8,t.sx=t.sy=.22,t.sx1=t.sy1=.04,t.r=e.r,t.g=e.g,t.b=e.b,t.life=.12}}clear(){for(let e=0;e<this.pool.length;e++)this.pool[e].alive=!1;for(let e=0;e<this.emitters.length;e++)this.emitters[e].alive=!1;for(let e=0;e<this.shieldPool.length;e++)this.shieldPool[e].alive=!1}dispose(){this.scene.remove(this.particles),this.scene.remove(this.shields),this.particleGeo.dispose(),this.shieldGeo.dispose();let e=this.particleMat.uniforms.uAtlas.value;e&&e.dispose(),this.particleMat.dispose(),this.shieldMat.dispose()}};function uC(e=.2){this.life=Math.min(this.life,this.age+e)}function dC(){this.hit=.12}var fC={stop(){this.ending=!0,this.endT=0}},pC=new xn,mC=new Tr,hC=new z(1,0,0);async function gC(e,t={}){let n=new lC(e,t);await n.load();for(let e of n.emitters)e.stop=fC.stop;return n}var _C={slash:{id:`slash`,duration:.4,release:.14},crossSlash:{id:`crossSlash`,duration:.42,release:.15},thrust:{id:`thrust`,duration:.38,release:.13},punch:{id:`punch`,duration:.4,release:.15},beamCast:{id:`beamCast`,duration:.46,release:.2},volley:{id:`volley`,duration:.42,release:.16},dashLunge:{id:`dashLunge`,duration:.36,release:.1},blink:{id:`blink`,duration:.32,release:.08},slam:{id:`slam`,duration:.62,release:.34},nova:{id:`nova`,duration:.5,release:.22},shield:{id:`shield`,duration:.4,release:.12},buffRaise:{id:`buffRaise`,duration:.48,release:.16},groundPulse:{id:`groundPulse`,duration:.5,release:.22},channel:{id:`channel`,duration:.72,release:.7},ultimateCast:{id:`ultimateCast`,duration:.7,release:.36},ultimateFlurry:{id:`ultimateFlurry`,duration:.66,release:.28},heal:{id:`heal`,duration:.48,release:.18},breath:{id:`breath`,duration:.5,release:.2},pull:{id:`pull`,duration:.46,release:.18},palmPush:{id:`palmPush`,duration:.4,release:.14},veil:{id:`veil`,duration:.4,release:.12}},vC={voltrix:{Q:`beamCast`,W:`groundPulse`,E:`dashLunge`,R:`buffRaise`},kaelo:{Q:`volley`,W:`palmPush`,E:`blink`,R:`channel`},zeph:{Q:`crossSlash`,W:`blink`,E:`shield`,R:`ultimateFlurry`},roku:{Q:`punch`,W:`groundPulse`,E:`dashLunge`,R:`slam`},malakor:{Q:`slash`,W:`breath`,E:`dashLunge`,R:`ultimateCast`},nyxara:{Q:`crossSlash`,W:`blink`,E:`veil`,R:`ultimateFlurry`},vesper:{Q:`thrust`,W:`nova`,E:`dashLunge`,R:`channel`},draven:{Q:`thrust`,W:`nova`,E:`dashLunge`,R:`pull`},mordred:{Q:`volley`,W:`shield`,E:`heal`,R:`nova`},gloom:{Q:`pull`,W:`groundPulse`,E:`dashLunge`,R:`slam`},seraphina:{Q:`beamCast`,W:`shield`,E:`dashLunge`,R:`heal`},ignis:{Q:`slash`,W:`breath`,E:`dashLunge`,R:`slam`},valkyr:{Q:`thrust`,W:`dashLunge`,E:`shield`,R:`ultimateCast`},aegis:{Q:`punch`,W:`groundPulse`,E:`dashLunge`,R:`buffRaise`},kurokage:{Q:`volley`,W:`blink`,E:`shield`,R:`ultimateFlurry`},frostbite:{Q:`thrust`,W:`nova`,E:`blink`,R:`ultimateCast`},sylva:{Q:`volley`,W:`heal`,E:`dashLunge`,R:`nova`},titanus:{Q:`punch`,W:`groundPulse`,E:`dashLunge`,R:`slam`},solara:{Q:`volley`,W:`nova`,E:`blink`,R:`ultimateCast`},jax:{Q:`punch`,W:`shield`,E:`dashLunge`,R:`ultimateFlurry`}};function yC(e,t){return t?_C.volley:e===`roku`||e===`titanus`||e===`gloom`||e===`aegis`||e===`jax`?_C.punch:e===`valkyr`||e===`draven`?_C.thrust:_C.slash}var bC=new Set([`voltrix`,`kaelo`,`zeph`,`roku`]),xC=new Set([`malakor`,`nyxara`,`vesper`,`draven`,`mordred`,`gloom`,`seraphina`,`ignis`,`valkyr`,`aegis`,`kurokage`,`frostbite`,`sylva`,`titanus`,`solara`,`jax`]),SC=new Map;function CC(e){return`#${e.toString(16).padStart(6,`0`)}`}function wC(e,t=48){let n=e>>16&255,r=e>>8&255,i=e&255,a=Math.max(n,r,i);if(a>=t)return e;let o=t/Math.max(1,a),s=Math.min(255,Math.round(n*o+18)),c=Math.min(255,Math.round(r*o+18)),l=Math.min(255,Math.round(i*o+18));return s<<16|c<<8|l}function TC(e){return bC.has(e)||xC.has(e)?`./portraits/${e}.jpg`:typeof document>`u`?`./portraits/voltrix.jpg`:function(e){let t=SC.get(e);if(t)return t;let n=X[e],r=S5[e],i=document.createElement(`canvas`);i.width=320,i.height=320;let a=i.getContext(`2d`);if(!a)return`./portraits/voltrix.jpg`;let o=a.createLinearGradient(0,0,320,320);o.addColorStop(0,CC(wC(n.color,64))),o.addColorStop(.5,`#182033`),o.addColorStop(1,`#0b1220`),a.fillStyle=o,a.fillRect(0,0,320,320);let s=a.createRadialGradient(160,150,16,160,168,156);s.addColorStop(0,CC(n.accent)),s.addColorStop(1,`rgba(0,0,0,0)`),a.globalAlpha=.5,a.fillStyle=s,a.fillRect(0,0,320,320),a.globalAlpha=1,function(e,t,n,r){if(!t)return;e.fillStyle=CC(wC(n,70)),e.strokeStyle=CC(r),e.lineWidth=5,e.lineJoin=`round`;let i=t===`bat`||t===`dragon`||t===`void`||t===`spectral`;for(let n of[-1,1])e.beginPath(),e.moveTo(160,176),i?(e.lineTo(160+n*118,78),e.lineTo(160+n*132,128),e.lineTo(160+n*108,168),e.lineTo(160+n*86,150),e.lineTo(160+n*64,188),e.lineTo(160+n*28,196)):t===`cyber`?(e.rect(160+(n<0?-128:48),118,80,36),e.moveTo(160+n*70,150),e.lineTo(160+n*118,96)):(e.moveTo(160+n*18,168),e.quadraticCurveTo(160+n*90,70,160+n*138,118),e.quadraticCurveTo(160+n*96,150,160+n*36,198)),e.closePath(),e.fill(),e.stroke()}(a,r.wings,r.wingColor,r.wingAccent),a.fillStyle=CC(wC(r.cloth,56)),a.beginPath(),a.ellipse(160,292,86,54,0,0,Math.PI*2),a.fill(),a.fillStyle=CC(r.accentCloth??n.accent),a.fillRect(112,238,96,18),a.fillStyle=CC(wC(r.skin??0xf0c8a8,120)),a.beginPath(),a.ellipse(160,162,58,68,0,0,Math.PI*2),a.fill(),a.fillStyle=CC(wC(r.hair,72)),a.beginPath(),a.ellipse(160,118,70,54,0,Math.PI,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(102,170,22,52,.25,0,Math.PI*2),a.ellipse(218,170,22,52,-.25,0,Math.PI*2),a.fill(),a.beginPath(),a.moveTo(104,130),a.quadraticCurveTo(160,72,216,130),a.quadraticCurveTo(160,104,104,130),a.fill(),a.fillStyle=`#1a1420`,a.beginPath(),a.ellipse(138,162,12,16,0,0,Math.PI*2),a.ellipse(182,162,12,16,0,0,Math.PI*2),a.fill(),a.fillStyle=CC(r.eyes??n.accent),a.beginPath(),a.arc(140,162,6,0,Math.PI*2),a.arc(184,162,6,0,Math.PI*2),a.fill(),a.fillStyle=`#ffffff`,a.beginPath(),a.arc(142,159,2.4,0,Math.PI*2),a.arc(186,159,2.4,0,Math.PI*2),a.fill(),a.strokeStyle=`#3a2430`,a.lineWidth=3,a.beginPath(),a.moveTo(148,196),a.quadraticCurveTo(160,204,172,196),a.stroke(),(r.gear.includes(`horns`)||r.gear.includes(`antlers`)||r.gear.includes(`crown`)||r.gear.includes(`crest`))&&(a.strokeStyle=CC(n.accent),a.fillStyle=CC(n.accent),a.lineWidth=9,a.lineCap=`round`,a.beginPath(),a.moveTo(118,98),a.quadraticCurveTo(88,52,78,22),a.moveTo(202,98),a.quadraticCurveTo(232,52,242,22),a.stroke()),(r.gear.includes(`halo`)||r.gear.includes(`rings`)||r.gear.includes(`iceCrown`)||r.gear.includes(`headband`))&&(a.strokeStyle=CC(n.accent),a.lineWidth=7,a.beginPath(),a.ellipse(160,58,46,13,0,0,Math.PI*2),a.stroke()),(r.gear.includes(`mask`)||r.gear.includes(`visor`))&&(a.fillStyle=r.gear.includes(`mask`)?`#2a1820`:CC(n.accent),a.globalAlpha=.92,a.fillRect(108,148,104,r.gear.includes(`mask`)?40:18),a.globalAlpha=1,r.gear.includes(`mask`)&&(a.fillStyle=CC(n.accent),a.beginPath(),a.arc(138,166,6,0,Math.PI*2),a.arc(182,166,6,0,Math.PI*2),a.fill())),a.strokeStyle=CC(n.accent),a.lineWidth=8,a.strokeRect(6,6,308,308),n.evil&&(a.fillStyle=`#ff4d6a`,a.fillRect(16,16,72,28),a.fillStyle=`#ffffff`,a.font=`bold 18px sans-serif`,a.fillText(`EVIL`,26,36));let c=i.toDataURL(`image/jpeg`,.9);return SC.set(e,c),c}(e)}var EC={Attacker:`#ff6a4a`,Bruiser:`#ffb03a`,Speedster:`#3ddec8`,Defender:`#6aa8ff`,Support:`#7dff9a`,"All-Rounder":`#c9a0ff`},ew=class{root;minimap;shopOpen=!1;onBuy=null;onSell=null;onUndo=null;onRecommend=null;onMute=null;shopTab=`Attack`;autoBuy=!1;input;constructor(e,t){this.input=t,this.root=document.createElement(`div`),this.root.className=`hud ${t.touchMode?`touch`:``}`,this.root.innerHTML=`
      <div class="topbar">
        <div class="score blue"><b id="score-blue">0</b><small>K</small><b id="towers-blue">0</b><small>T</small></div>
        <div class="timer" id="timer">7:00</div>
        <div class="score red"><b id="score-red">0</b><small>K</small><b id="towers-red">0</b><small>T</small></div>
      </div>
      <button class="shop-btn" id="shop-btn" aria-label="Shop"><img src="./icons/ui/shop.png" alt=""></button>
      <button class="mute" id="mute" aria-label="Mute"><img src="./icons/ui/mute.png" alt=""></button>
      <div class="goal" id="goal">Push a lane, break turrets, destroy the Aether Core</div>
      <div class="hint">WASD / arrows move · Right-click move · 1 2 3 4 or Q E R F skills · Space / click enemy to attack · B recall · P shop · Y lock cam · scroll zoom</div>
      <div class="feed" id="feed"></div>
      <canvas class="minimap" id="minimap" width="148" height="148"></canvas>
      <div class="cam-controls">
        <button class="cam-btn locked" id="cam-lock" type="button"><img src="./icons/ui/lock-cam.png" alt=""> Lock Cam</button>
      </div>
      <div class="vitals">
        <img class="hud-portrait" id="hud-portrait" alt="" src="./portraits/voltrix.jpg">
        <div class="meta-line"><span id="fname">Voltrix</span><span class="badge" id="stage">Tier 1</span></div>
        <div class="meta-line"><span id="lvl">Lv 1</span><span id="spd">SPD 4.8</span><span id="gold"><img class="gold-icon" src="./icons/ui/gold.png" alt="">500g</span><span id="cs">0 CS</span></div>
        <div class="held-row" id="held-row"></div>
        <div class="bar hp"><span id="hp"></span></div>
        <div class="atk-pips" id="atk-pips" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="bar ki"><span id="ki"></span></div>
      </div>
      <div class="skills">
        <button class="recall" id="recall"><img src="./icons/ui/recall.png" alt=""><span class="btn-key">${t.touchMode?``:`B`}</span><small>${t.touchMode?``:`Recall`}</small><div class="recall-fill" id="recall-fill"></div></button>
        <button class="atk" id="atk"><img src="./icons/ui/attack.png" alt=""><span class="btn-key">${t.touchMode?``:`Space`}</span><small>${t.touchMode?``:`Attack`}</small></button>
        <button class="skill" data-skill="Q"><img alt=""><small></small><div class="cd" hidden></div></button>
        <button class="skill" data-skill="W"><img alt=""><small></small><div class="cd" hidden></div></button>
        <button class="skill" data-skill="E"><img alt=""><small></small><div class="cd" hidden></div></button>
        <button class="skill" data-skill="R"><img alt=""><small></small><div class="cd" hidden></div></button>
      </div>
      <div class="shop" id="shop">
        <div class="shop-head">
          <h3>Shop · <span id="shop-gold">500g</span></h3>
          <button type="button" class="shop-close" id="shop-close" aria-label="Close shop">Close</button>
        </div>
        <div class="shop-lock" id="shop-lock" hidden>Return to spawn to buy</div>
        <div class="shop-progress" id="shop-progress"></div>
        <div class="shop-actions">
          <button type="button" id="shop-rec">Buy recommended</button>
          <button type="button" id="shop-undo">Undo</button>
          <button type="button" id="shop-auto">Auto-buy off</button>
        </div>
        <div class="shop-tabs" id="shop-tabs"></div>
        <div id="shop-owned"></div>
        <div id="shop-list"></div>
      </div>
      <div class="death-card" id="death-card" hidden></div>
      <div class="stick-zone" id="stick-zone">
        <div class="stick" id="stick"><div class="knob" id="knob"></div></div>
      </div>
      <div class="banner" id="banner"><div class="panel"><h2 id="banner-title"></h2><p id="banner-body"></p><button type="button" id="rematch">Rematch</button></div></div>
      <div class="spotlight" id="spotlight" hidden>
        <img id="spot-a" alt="">
        <div><strong id="spot-title"></strong><span id="spot-body"></span></div>
        <img id="spot-b" alt="">
      </div>
    `,e.appendChild(this.root),this.minimap=this.root.querySelector(`#minimap`),this.bind(),this.renderShop(500,[]),window.setTimeout(()=>this.root.querySelector(`.hint`)?.classList.add(`gone`),1e4)}bind(){this.root.querySelector(`#mute`)?.addEventListener(`click`,()=>this.onMute?.()),this.root.querySelector(`#rematch`)?.addEventListener(`click`,()=>window.location.reload()),this.root.querySelector(`#shop-btn`)?.addEventListener(`click`,()=>this.toggleShop()),this.root.querySelector(`#shop-close`)?.addEventListener(`click`,()=>this.setShopOpen(!1)),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&this.shopOpen&&(e.preventDefault(),this.setShopOpen(!1))}),this.root.querySelector(`#shop-rec`)?.addEventListener(`click`,()=>this.onRecommend?.()),this.root.querySelector(`#shop-undo`)?.addEventListener(`click`,()=>this.onUndo?.()),this.root.querySelector(`#shop-auto`)?.addEventListener(`click`,()=>{this.autoBuy=!this.autoBuy;let e=this.root.querySelector(`#shop-auto`);e&&(e.textContent=this.autoBuy?`Auto-buy on`:`Auto-buy off`)});let e=this.root.querySelector(`#atk`),t=t=>{t.preventDefault(),t.stopPropagation(),e?.classList.add(`held`),this.input.pressAttack()},n=t=>{t.preventDefault(),t.stopPropagation(),e?.classList.remove(`held`),this.input.holdAttack(!1)};e?.addEventListener(`pointerdown`,n=>{t(n);try{e.setPointerCapture(n.pointerId)}catch{}}),e?.addEventListener(`pointerup`,n),e?.addEventListener(`pointercancel`,n),e?.addEventListener(`lostpointercapture`,n),e?.addEventListener(`touchstart`,e=>{t(e)},{passive:!1}),e?.addEventListener(`touchend`,t=>{Array.from(t.touches).some(t=>t.target===e||e?.contains(t.target))||n(t)},{passive:!1}),e?.addEventListener(`touchcancel`,n,{passive:!1}),this.root.querySelector(`#recall`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.input.pressRecall()}),this.root.querySelectorAll(`[data-skill]`).forEach(e=>{let t=e.dataset.skill;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),n.stopPropagation();try{e.setPointerCapture(n.pointerId)}catch{}this.input.touchMode?this.input.beginAim(t,n.clientX,n.clientY):this.input.pressSkill(t)}),e.addEventListener(`pointermove`,e=>{this.input.touchMode&&this.input.moveAim(e.clientX,e.clientY)}),e.addEventListener(`pointerup`,e=>{this.input.touchMode&&(e.preventDefault(),this.input.endAim())}),e.addEventListener(`pointercancel`,()=>this.input.cancelAim())}),this.root.querySelector(`#cam-lock`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.input.requestRecenter()});let r=e=>{let t=this.minimap.getBoundingClientRect(),n=(e.clientX-t.left)/Math.max(1,t.width),r=(e.clientY-t.top)/Math.max(1,t.height);this.input.lookAt(n*108*2-108,r*108*2-108)},i=null;this.minimap.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),i=e.pointerId;try{this.minimap.setPointerCapture(e.pointerId)}catch{}r(e)}),this.minimap.addEventListener(`pointermove`,e=>{i===e.pointerId&&r(e)});let a=e=>{(i===null||e.pointerId===i)&&(i=null)};this.minimap.addEventListener(`pointerup`,a),this.minimap.addEventListener(`pointercancel`,a);let o=this.root.querySelector(`#stick-zone`),s=this.root.querySelector(`#knob`),c=this.root.querySelector(`#stick`),l=null,u=e=>{let t=c.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=e.clientX-n,a=e.clientY-r,o=Math.hypot(i,a);if(o>36&&(i=i/o*36,a=a/o*36),s.style.left=`${32+i}px`,s.style.top=`${32+a}px`,Math.min(1,Math.hypot(i,a)/36)<.16||o<1){this.input.setStick(0,0);return}let l=i/(Math.hypot(i,a)||1),u=a/(Math.hypot(i,a)||1);this.input.setStick(l,u)},d=e=>{l!==null&&e.pointerId===l&&(l=null,s.style.left=`32px`,s.style.top=`32px`,this.input.setStick(0,0))},f=e=>{e.cancelable&&e.preventDefault()};o.addEventListener(`touchstart`,f,{passive:!1}),o.addEventListener(`touchmove`,f,{passive:!1}),o.addEventListener(`pointerdown`,e=>{if(l!==null)return;e.preventDefault(),e.stopPropagation(),l=e.pointerId;try{o.setPointerCapture(e.pointerId)}catch{}let t=o.getBoundingClientRect();c.style.left=`${e.clientX-t.left-56}px`,c.style.top=`${e.clientY-t.top-56}px`,c.style.bottom=`auto`,u(e)}),o.addEventListener(`pointermove`,e=>{l===e.pointerId&&u(e)}),o.addEventListener(`pointerup`,d),o.addEventListener(`pointercancel`,d),o.addEventListener(`lostpointercapture`,d);let p=()=>{e?.classList.remove(`held`),this.input.holdAttack(!1),this.input.setStick(0,0),l=null,s.style.left=`32px`,s.style.top=`32px`};window.addEventListener(`blur`,p),document.addEventListener(`visibilitychange`,()=>{document.hidden&&p()})}setCameraLocked(e){let t=this.root.querySelector(`#cam-lock`);t&&(t.textContent=e?`Lock Cam`:`Recenter`,t.classList.toggle(`locked`,e))}toggleShop(){this.shopOpen=!this.shopOpen,this.root.querySelector(`#shop`)?.classList.toggle(`open`,this.shopOpen)}setShopOpen(e){this.shopOpen=e,this.root.querySelector(`#shop`)?.classList.toggle(`open`,e)}feed(e,t,n){let r=this.root.querySelector(`#feed`);if(!r)return;let i=document.createElement(`div`);i.className=`feed-row`,t&&(i.innerHTML+=`<img alt="" src="${TC(t)}">`);let a=document.createElement(`span`);for(a.textContent=e,i.appendChild(a),n&&(i.innerHTML+=`<img alt="" src="${TC(n)}">`),r.prepend(i);r.children.length>4;)r.lastElementChild?.remove();window.setTimeout(()=>i.remove(),3200)}spotlight(e,t,n,r){let i=this.root.querySelector(`#spotlight`),a=this.root.querySelector(`#spot-a`),o=this.root.querySelector(`#spot-b`),s=this.root.querySelector(`#spot-title`),c=this.root.querySelector(`#spot-body`);i&&a&&o&&s&&c&&(a.src=TC(n),o.src=TC(r??n),o.hidden=!r,s.textContent=e,c.textContent=t,i.hidden=!1,window.setTimeout(()=>{i.hidden=!0},2400))}banner(e,t){let n=this.root.querySelector(`#banner`),r=this.root.querySelector(`#banner-title`),i=this.root.querySelector(`#banner-body`);n&&r&&i&&(r.textContent=e,i.textContent=t,n.classList.add(`show`))}update(e,t,n,r,i,a=0,o=0,s=0,c=0,l=0){let u=(e,t)=>{let n=this.root.querySelector(`#${e}`);n&&(n.textContent=t)};u(`score-blue`,String(n)),u(`score-red`,String(r)),u(`towers-blue`,String(a)),u(`towers-red`,String(o));let d=Math.max(0,Math.floor(t/60)),f=Math.max(0,Math.floor(t%60));u(`timer`,t>9e3?`Practice`:`${d}:${f.toString().padStart(2,`0`)}`),u(`fname`,e.name);let p=this.root.querySelector(`#hud-portrait`);p&&p.dataset.fighter!==e.fighterId&&(p.src=TC(e.fighterId),p.dataset.fighter=e.fighterId,p.alt=e.name),u(`stage`,e.stage),u(`lvl`,`Lv ${e.level}`),u(`spd`,`SPD ${e.moveSpeed.toFixed(1)}`);let m=Math.floor(e.gold);u(`gold`,`${m}g`);let h=this.root.querySelector(`#gold`);h&&(h.innerHTML=`<img class="gold-icon" src="./icons/ui/gold.png" alt="">${m}g`);let g=this.root.querySelector(`#held-row`);g&&(g.innerHTML=[...e.items??[],...e.shopIds??[]].map(e=>`<img src="./icons/${[`kinetic-gauntlet`,`pulse-amplifier`,`hyper-scarf`,`prism-lens`,`apex-dumbbell`,`aether-glasses`,`titan-plating`,`vitality-seed`,`zephyr-boots`,`harmony-charm`].includes(e)?`held`:`items`}/${e}.png" alt="">`).join(``)),u(`cs`,`${s} CS`),u(`shop-gold`,`${m}g`);let _=this.root.querySelector(`#hp`),v=this.root.querySelector(`#ki`);_&&(_.style.width=`${e.hp/e.maxHp*100}%`),v&&(v.style.width=`${e.ki/e.maxKi*100}%`),this.root.querySelectorAll(`#atk-pips i`).forEach((e,t)=>e.classList.toggle(`on`,t<l));let y=X[e.fighterId];[`Q`,`W`,`E`,`R`].forEach(t=>{let n=this.root.querySelector(`[data-skill="${t}"]`),r=n?.querySelector(`small`),i=n?.querySelector(`img`),a=n?.querySelector(`.cd`);if(i&&i.dataset.fighter!==e.fighterId&&(i.src=`./icons/skills/${e.fighterId}-${t.toLowerCase()}.png`,i.dataset.fighter=e.fighterId,i.alt=y.skills[t].name),r&&(r.textContent=y.skills[t].name),a){let n=e.cds[t];a.hidden=n<=0,a.textContent=n>0?n.toFixed(1):``}});let b=this.root.querySelector(`#recall`),x=this.root.querySelector(`#recall-fill`);b&&b.classList.toggle(`channeling`,c>0),x&&(x.style.height=`${Math.max(0,Math.min(1,c))*100}%`),this.drawMinimap(i),this.autoBuy&&e.canBuy&&this.onRecommend?.()}showDeath(e,t){let n=this.root.querySelector(`#death-card`);n&&(n.hidden=!1,n.textContent=`Defeated by ${e}. Respawn in ${Math.max(0,t).toFixed(1)}s`)}hideDeath(){let e=this.root.querySelector(`#death-card`);e&&(e.hidden=!0)}hideGoal(){this.root.querySelector(`#goal`)?.classList.add(`gone`)}renderShop(e,t,n=!0,r){e=Math.floor(e);let i=this.root.querySelector(`#shop-list`),a=this.root.querySelector(`#shop-gold`),o=this.root.querySelector(`#shop-lock`),s=this.root.querySelector(`#shop-tabs`),c=this.root.querySelector(`#shop-owned`),l=this.root.querySelector(`#shop-progress`);if(a&&(a.textContent=`${e}g`),o&&(o.hidden=n),!i)return;let u=Ty(r?X[r.fighterId]?.role:`All-Rounder`),d=null;for(let e of u){let n=wy(e);if(!n)continue;let r=t.find(e=>wy(e.id)?.line===n.line);if(!r){d=e;break}let i=wy(r.id);if(i?.next){d=i.next;break}}let f=d?wy(d):null;if(l){let t=f?.cost??0,n=f?Math.max(0,Math.min(100,e/Math.max(1,t)*100)):100,r=f?Math.min(e,t):e;l.innerHTML=f?`Next: ${f.name} · ${r}/${t}g<div class="shop-bar"><i style="width:${n}%"></i></div>`:`Recommended build complete`}s&&(s.innerHTML=[`Attack`,`Skills`,`Defense`,`Utility`,`Consumables`].map(e=>`<button type="button" data-tab="${e}" class="${e===this.shopTab?`on`:``}">${e}</button>`).join(``),s.querySelectorAll(`[data-tab]`).forEach(i=>{i.onclick=()=>{this.shopTab=i.dataset.tab,this.renderShop(e,t,n,r)}})),c&&(c.innerHTML=t.map(e=>{let t=wy(e.id);return`<button type="button" data-sell="${e.id}" ${n?``:`disabled`}><img src="./icons/items/${e.id}.png" alt=""> Sell ${t?.name??e.id}</button>`}).join(``),c.querySelectorAll(`[data-sell]`).forEach(e=>{e.onclick=()=>this.onSell?.(e.dataset.sell)})),i.innerHTML=Sy.filter(e=>e.tab===this.shopTab&&(e.tier===1||e.consumable||t.some(t=>wy(t.id)?.next===e.id||t.id===e.id))).map(r=>{let i=t.find(e=>e.id===r.id),a=t.find(e=>wy(e.id)?.line===r.line),o=!!a&&wy(a.id)?.next===r.id,s=i?`Owned`:o?`Upgrade ${r.cost}g`:`Buy ${r.cost}g`,c=!n||!!i||e<r.cost||!!a&&!o&&!r.consumable;return`<div class="shop-item"><span class="shop-icon" data-icon="${r.id}" style="background-image:url('./icons/items/${r.id}.png')"></span><div class="shop-copy"><strong>${r.name}</strong><div class="meta">${r.blurb}</div></div>
        <button data-buy="${r.id}" ${c?`disabled`:``}>${s}</button></div>`}).join(``),i.querySelectorAll(`[data-buy]`).forEach(e=>{e.onclick=()=>this.onBuy?.(e.dataset.buy)})}drawMinimap(e){let t=this.minimap.getContext(`2d`);if(!t)return;let n=this.minimap.width,r=this.minimap.height;t.clearRect(0,0,n,r),t.fillStyle=`#0c1424`,t.fillRect(0,0,n,r);let i=(e,t)=>({x:(e+108)/216*n,y:(t+108)/216*r}),a=(e,n,r)=>{t.strokeStyle=n,t.lineWidth=r,t.lineCap=`round`,t.lineJoin=`round`,t.beginPath(),e4(e,40).forEach((e,n)=>{let r=i(e.x,e.z);n===0?t.moveTo(r.x,r.y):t.lineTo(r.x,r.y)}),t.stroke()};a(p2,`#2aa0d8`,4),a(f2.top,`#d8c48a`,3),a(f2.mid,`#ead7a4`,3),a(f2.bot,`#d8c48a`,3),t.strokeStyle=`#cbb89a`,t.lineCap=`round`;let o=n/216;for(let e of ix()){let n=Math.sin(e.yaw)*e.length*.5,r=Math.cos(e.yaw)*e.length*.5,a=i(e.x-n,e.z-r),s=i(e.x+n,e.z+r);t.lineWidth=Math.max(2.2,e.thick*o*.92),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(s.x,s.y),t.stroke()}for(let n of e){let e=i(n.x,n.z);t.fillStyle=n.color,t.beginPath(),t.arc(e.x,e.y,n.r,0,Math.PI*2),t.fill()}}},tw=.52,nw=.4,rw=new WeakMap,iw=2,aw=[`top`,`mid`,`bot`].map(e=>n8(e)),ow=[];for(let e of[`top`,`mid`,`bot`])for(let t of[`blue`,`red`])for(let n of m2[t][e]){let t=E2(f2[e],n);ow.push({x:t.x,z:t.z,r:1.02,kind:`tower`})}function sw(e){let t=e===`blue`?J:c2,n=[],r=yy;for(let i=0;i<36;i++){let a=i/36*Math.PI*2,o=t.x+Math.cos(a)*r,s=t.z+Math.sin(a)*r;[`top`,`mid`,`bot`].some(n=>{let r=Math.atan2(o-t.x,s-t.z)-tx(e,n);for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return Math.abs(r)<.46})||n.push({x:o,z:s,r:.7,kind:`wall`})}return n}var cw=[{x:J.x,z:J.z,r:gy,kind:`core`},{x:c2.x,z:c2.z,r:gy,kind:`core`},...ow,...sw(`blue`),...sw(`red`)],lw=[],uw=[],dw=[],fw=8,pw=new Map,mw=new Map;function hw(e,t){return`${e},${t}`}function gw(e){let t=new Map;for(let n of e){let e=n.r+1.2,r=Math.floor((n.x-e)/fw),i=Math.floor((n.x+e)/fw),a=Math.floor((n.z-e)/fw),o=Math.floor((n.z+e)/fw);for(let e=r;e<=i;e++)for(let r=a;r<=o;r++){let i=hw(e,r),a=t.get(i);a?a.push(n):t.set(i,[n])}}return t}function _w(){dw=[...lw],uw=[...dw,...cw],mw=gw(dw),pw=gw(uw)}function vw(e){let t=e===`blue`?J:c2,n=e===`blue`?1:-1,r=Math.SQRT1_2;return{x:t.x+n*vy*r,z:t.z+n*vy*r}}function yw(e,t){return Z(t,vw(e))<=_y}function bw(e,t){return Z(t,e===`blue`?J:c2)<=yy}function xw(e,t){let n=vw(e),r=e===`blue`?1:-1,i=(t-2)*.85,a={x:n.x+r*(.35+i*.12),z:n.z+r*(.35-i*.55)},o=e===`blue`?J:c2,s=Z(a,o),c=gy+tw+.35;if(s<c){let e=s||1;a.x=o.x+(a.x-o.x)/e*c,a.z=o.z+(a.z-o.z)/e*c}return a}function Sw(e,t){return!1}function Cw(e,t,n,r){return uw.length||_w(),function(e,t,n,r){let i=r+2.4,a=Math.floor((t-i)/fw),o=Math.floor((t+i)/fw),s=Math.floor((n-i)/fw),c=Math.floor((n+i)/fw),l=[],u=new Set;for(let t=a;t<=o;t++)for(let n=s;n<=c;n++){let r=e.get(hw(t,n));if(r)for(let e of r)u.has(e)||(u.add(e),l.push(e))}return l}(r?pw:mw,e,t,n)}function ww(e,t,n){let r=!1,i=Cw(e.x,e.z,t,n);for(let n of i){let i=e.x-n.x,a=e.z-n.z,o=Math.hypot(i,a),s=t+n.r;if(o>=s)continue;if(r=!0,o<1e-4){e.x+=s;continue}let c=(s-o)/o;e.x+=i*c,e.z+=a*c}return r}function Tw(e){if(!Sw(e.x,e.z))return!1;let t=mb(e.x,e.z),n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=2.38*iw;return i<1e-4?e.x+=a:(e.x=t.x+n/i*a,e.z=t.z+r/i*a),!0}function Ew(e){let t=Math.hypot(e.x,e.z);t>106.5&&(e.x*=106.5/t,e.z*=106.5/t)}function eT(e,t,n){for(let r=0;r<5;r++)ww(e,t,n),Tw(e),Ew(e)}function tT(e,t,n,r){for(let i of Cw(e,t,n,r))if(Math.hypot(e-i.x,t-i.z)<n+i.r-.02)return!0;return Sw(e,t)}function nT(e,t,n){let r=null,i=.22;for(let a of Cw(e.x,e.z,t+.4,n)){let n=Math.hypot(e.x-a.x,e.z-a.z)-(t+a.r);n<i&&(i=n,r=a)}if(r){let t=e.x-r.x,n=e.z-r.z,i=Math.hypot(t,n)||1;return{x:t/i,z:n/i}}if(Sw(e.x,e.z)){let t=mb(e.x,e.z),n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;return{x:n/i,z:r/i}}return null}function rT(e,t,n,r,i){let a=e.x,o=e.z;e.x+=t,e.z+=n,eT(e,r,i);let s=Math.hypot(e.x-a,e.z-o),c=Math.hypot(t,n);if(c<1e-5||s>c*.34)return;let l=nT({x:a+t,z:o+n},r,i)??nT({x:a,z:o},r,i),u=a,d=o,f=-1/0,p=(s,l)=>{e.x=a+s,e.z=o+l,eT(e,r,i);let p=e.x-a,m=e.z-o,h=Math.hypot(p,m);if(h<=c*.12)return;let g=c>1e-5?(p*t+m*n)/c:0,_=rw.get(e),v=_?p*_.x+m*_.z:0,y=0,b=e.x,x=e.z;for(let e=0;e<3;e++){let e={x:b+p/h*c,z:x+m/h*c};eT(e,r,i),y+=Math.hypot(e.x-b,e.z-x),b=e.x,x=e.z}let S=h+y*1.35+Math.max(0,g)*.45+Math.max(0,v)*.35;S>f&&(f=S,u=e.x,d=e.z)};if(l){let e=t*l.x+n*l.z,r=t-l.x*Math.min(0,e),i=n-l.z*Math.min(0,e),a=Math.hypot(r,i);a>1e-4&&p(c/a*r,c/a*i),p(-l.z*c,l.x*c),p(l.z*c,-l.x*c)}for(let e of[22,-22,44,-44,66,-66,90,-90,118,-118]){let r=e*Math.PI/180,i=Math.cos(r),a=Math.sin(r);p(t*i-n*a,t*a+n*i)}p(t,0),p(0,n),f>-1/0?(e.x=u,e.z=d,rw.set(e,{x:e.x-a,z:e.z-o})):(e.x=a,e.z=o,eT(e,r,i))}function iT(e,t,n,r,i){let a=Math.hypot(t,n);if(a>.32){let o=Math.ceil(a/.32),s=t/o,c=n/o;for(let t=0;t<o;t++)rT(e,s,c,r,i)}else rT(e,t,n,r,i)}function aT(e,t,n=tw){let r=Math.hypot(t.x-e.x,t.z-e.z);if(lT&&r>6){let i=Math.max(4,Math.ceil(r/1.6));for(let n=1;n<=i;n++){let r=n/i,a=pT(e.x+(t.x-e.x)*r,e.z+(t.z-e.z)*r);if(lT[fT(a.ix,a.iz)])return!0}return tT(t.x,t.z,n,!0)}let i=Math.max(6,Math.ceil(r/1.8));for(let r=1;r<=i;r++){let a=r/i;if(tT(e.x+(t.x-e.x)*a,e.z+(t.z-e.z)*a,n,!0))return!0}return!1}var oT=2.5,sT=112,cT=0,lT=null,uT=new Map,dT=new WeakMap;function fT(e,t){return t*cT+e}function pT(e,t){return{ix:Math.max(0,Math.min(cT-1,Math.floor((e+sT)/oT))),iz:Math.max(0,Math.min(cT-1,Math.floor((t+sT)/oT)))}}function mT(e,t){return{x:-sT+(e+.5)*oT,z:-sT+(t+.5)*oT}}function hT(){cT=Math.ceil(sT*2/oT),lT=new Uint8Array(cT*cT),uT.clear();for(let e=0;e<cT;e++)for(let t=0;t<cT;t++){let n=mT(t,e);(Math.hypot(n.x,n.z)>106.6||tT(n.x,n.z,.52,!0))&&(lT[fT(t,e)]=1)}}function gT(e,t){lT||hT();let n=pT(e,t);if(lT&&!lT[fT(n.ix,n.iz)])return n;for(let e=1;e<=6;e++)for(let t=-e;t<=e;t++)for(let r=-e;r<=e;r++){if(Math.max(Math.abs(r),Math.abs(t))!==e)continue;let i=n.ix+r,a=n.iz+t;if(!(i<0||a<0||i>=cT||a>=cT)&&lT&&!lT[fT(i,a)])return{ix:i,iz:a}}return null}function _T(e,t,n=tw){if(!aT(e,t,n))return dT.delete(e),t;let r=Date.now(),i=dT.get(e);if(i&&r<i.until&&Math.hypot(i.goalX-t.x,i.goalZ-t.z)<3.5&&Math.hypot(e.x-i.point.x,e.z-i.point.z)>1.15&&!tT(i.point.x,i.point.z,n,!0))return i.point;let a=function(e,t,n){let r=`${e.x.toFixed(0)},${e.z.toFixed(0)}>${t.x.toFixed(0)},${t.z.toFixed(0)}:${n.toFixed(2)}`,i=Date.now(),a=uT.get(r);if(a&&i-a.at<280&&!tT(a.point.x,a.point.z,n,!0))return a.point;let o=function(e,t){if(lT||hT(),!lT)return null;let n=gT(e.x,e.z),r=gT(t.x,t.z);if(!n||!r)return null;let i=fT(n.ix,n.iz),a=fT(r.ix,r.iz);if(i===a)return[t];let o=new Int32Array(cT*cT);o.fill(-1);let s=new Float32Array(cT*cT);s.fill(1/0);let c=[i],l=[0],u=new Uint8Array(cT*cT);s[i]=0,o[i]=i;let d=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]],f=(e,t)=>{c.push(e),l.push(t);let n=c.length-1;for(;n>0;){let e=n-1>>1;if(l[e]<=l[n])break;[l[e],l[n]]=[l[n],l[e]],[c[e],c[n]]=[c[n],c[e]],n=e}},p=()=>{let e=c[0],t=c.pop(),n=l.pop();if(c.length){c[0]=t,l[0]=n;let e=0;for(;;){let t=e*2+1,n=t+1,r=e;if(t<l.length&&l[t]<l[r]&&(r=t),n<l.length&&l[n]<l[r]&&(r=n),r===e)break;[l[r],l[e]]=[l[e],l[r]],[c[r],c[e]]=[c[e],c[r]],e=r}}return e},m=0;for(;c.length&&m++<9e3;){let e=p();if(u[e])continue;if(u[e]=1,e===a)break;let t=e%cT,n=e/cT|0;for(let[i,a,c]of d){let l=t+i,d=n+a;if(l<0||d<0||l>=cT||d>=cT)continue;let p=fT(l,d);if(lT[p]||u[p]||i!==0&&a!==0&&(lT[fT(t+i,n)]||lT[fT(t,n+a)]))continue;let m=s[e]+c;m>=s[p]||(s[p]=m,o[p]=e,f(p,m+Math.hypot(l-r.ix,d-r.iz)))}}if(o[a]<0)return null;let h=[],g=a,_=0;for(;g!==i&&_++<cT*cT;)if(h.push(mT(g%cT,g/cT|0)),(g=o[g])<0)return null;return g===i?(h.reverse(),h.push(t),h):null}(e,t);if(!o||!o.length)return null;let s=o[0];for(let t of o){if(aT(e,t,n))break;s=t}return Math.hypot(s.x-e.x,s.z-e.z)<.35&&o.length>1&&(s=o[1]),uT.set(r,{at:i,point:s}),uT.size>80&&uT.clear(),s}(e,t,n);if(a)return dT.set(e,{goalX:t.x,goalZ:t.z,point:a,until:r+420}),a;if(function(e,t){for(let n=1;n<10;n++){let r=n/10;if(Sw(e.x+(t.x-e.x)*r,e.z+(t.z-e.z)*r))return!0}return!1}(e,t))return function(e,t){let n=aw[0],r=1/0;for(let i of aw){let a=Math.hypot(i.x-e.x,i.z-e.z)+Math.hypot(i.x-t.x,i.z-t.z)*.35;a<r&&(r=a,n=i)}return{x:n.x,z:n.z}}(e,t);let o=t.x-e.x,s=t.z-e.z,c=Math.hypot(o,s)||1,l=-s/c,u=o/c,d=null,f=1/0,p=r=>{if(tT(r.x,r.z,n,!0)||aT(e,r,n))return;let i=Math.hypot(r.x-e.x,r.z-e.z)+Math.hypot(t.x-r.x,t.z-r.z)*.85;i<f&&(f=i,d=r)};for(let e of ox())p(e);for(let t of[5,8,12,16])p({x:e.x+l*t,z:e.z+u*t}),p({x:e.x-l*t,z:e.z-u*t}),p({x:e.x+o/c*t*.45+l*t,z:e.z+s/c*t*.45+u*t}),p({x:e.x+o/c*t*.45-l*t,z:e.z+s/c*t*.45-u*t});return d??t}function vT(){return lw.filter(e=>e.kind===`tree`)}function yT(){return[...lw,...cw]}function bT(e,t,n){let r=null,i=1/0;for(let a of[...lw,...cw]){if(n&&a.kind!==n)continue;let o=Math.hypot(a.x-e,a.z-t);o<i&&(i=o,r=a)}return r}function xT(e,t,n,r,i,a=tw){let o={x:e,z:t};eT(o,a,!0);let s=[{x:o.x,z:o.z}];for(let e=0;e<i;e++)iT(o,n,r,a,!0),s.push({x:o.x,z:o.z});return s}var ST=class{state={moveX:0,moveZ:0,attack:!1,attackHeld:!1,atkBuf:!1,shop:!1,recall:!1,skill:null,pointerX:0,pointerY:0,pointerDown:!1,primaryDown:!1,primaryPress:!1,rightClick:!1,aimWorld:!1,aiming:null,aimDX:0,aimDY:0,aimDragged:!1};keys=new Set;stick={x:0,z:0};spaceHeld=!1;buttonHeld=!1;mouseHeld=!1;aimSlot=null;aimStartX=0;aimStartY=0;releasedAim=null;touchMode=!1;canvas;panId=null;panStartX=0;panStartY=0;panLastX=0;panLastY=0;panMoved=!1;camPanX=0;camPanY=0;lookTarget=null;recenter=!1;zoomDelta=0;cameraDragging=!1;constructor(e){this.canvas=e,window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.clearHeld),document.addEventListener(`visibilitychange`,this.onVisibility),e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`pointercancel`,this.onPointerCancel),e.addEventListener(`lostpointercapture`,this.onLostCapture),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`touchstart`,this.blockTouch,{passive:!1}),e.addEventListener(`touchmove`,this.blockTouch,{passive:!1}),this.touchMode=window.matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0||window.innerWidth<900}dispose(){window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.clearHeld),document.removeEventListener(`visibilitychange`,this.onVisibility),this.canvas.removeEventListener(`pointerdown`,this.onPointerDown),this.canvas.removeEventListener(`pointermove`,this.onPointerMove),this.canvas.removeEventListener(`pointerup`,this.onPointerUp),this.canvas.removeEventListener(`pointercancel`,this.onPointerCancel),this.canvas.removeEventListener(`lostpointercapture`,this.onLostCapture),this.canvas.removeEventListener(`wheel`,this.onWheel),this.canvas.removeEventListener(`touchstart`,this.blockTouch),this.canvas.removeEventListener(`touchmove`,this.blockTouch)}setStick(e,t){this.stick.x=e,this.stick.z=t}pressSkill(e){this.beginAim(e,this.state.pointerX,this.state.pointerY),this.endAim()}pressAttack(){this.state.attack=!0,this.state.atkBuf=!0,this.buttonHeld=!0,this.syncAttackHeld()}holdAttack(e){this.buttonHeld=e,e&&(this.state.attack=!0,this.state.atkBuf=!0),this.syncAttackHeld()}setMouseAttack(e){this.mouseHeld=e,e&&(this.state.attack=!0,this.state.atkBuf=!0),this.syncAttackHeld()}consumePrimaryPress(){let e=this.state.primaryPress;return this.state.primaryPress=!1,e}cancelPan(){this.releasePan()}pressShop(){this.state.shop=!0}pressRecall(){this.state.recall=!0}beginAim(e,t,n){this.aimSlot=e,this.aimStartX=t,this.aimStartY=n,this.state.aiming=e,this.state.aimDX=0,this.state.aimDY=0,this.state.aimDragged=!1,this.state.pointerX=t,this.state.pointerY=n}moveAim(e,t){this.aimSlot&&(this.state.aimDX=e-this.aimStartX,this.state.aimDY=t-this.aimStartY,this.state.aimDragged=Math.hypot(this.state.aimDX,this.state.aimDY)>14,this.state.pointerX=e,this.state.pointerY=t)}endAim(){this.aimSlot&&(this.releasedAim=this.aimSlot,this.aimSlot=null,this.state.aiming=null)}cancelAim(){this.aimSlot=null,this.state.aiming=null,this.state.aimDragged=!1,this.releasedAim=null}lookAt(e,t){this.lookTarget={x:e,z:t}}requestRecenter(){this.recenter=!0}consumeSkill(){let e=this.state.skill;return this.state.skill=null,e}consumeAimRelease(){let e=this.releasedAim;return this.releasedAim=null,e}consumeAttack(){let e=this.state.attack;return this.state.attack=!1,e}consumeShop(){let e=this.state.shop;return this.state.shop=!1,e}consumeRecall(){let e=this.state.recall;return this.state.recall=!1,e}consumeRightClick(){let e=this.state.rightClick;return this.state.rightClick=!1,e}consumeCamPan(){let e={x:this.camPanX,y:this.camPanY};return this.camPanX=0,this.camPanY=0,e}consumeLook(){let e=this.lookTarget;return this.lookTarget=null,e}consumeRecenter(){let e=this.recenter;return this.recenter=!1,e}consumeZoom(){let e=this.zoomDelta;return this.zoomDelta=0,e}heldCodes(){return[...this.keys]}tick(){let e=0,t=0;(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e+=1),(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&--t,(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&(t+=1),e+=this.stick.x,t+=this.stick.z;let n=Math.hypot(e,t);n>.08?(this.state.moveX=e/n,this.state.moveZ=t/n):(this.state.moveX=0,this.state.moveZ=0),this.syncAttackHeld()}syncAttackHeld(){this.state.attackHeld=this.spaceHeld||this.buttonHeld||this.mouseHeld}clearHeld=()=>{this.keys.clear(),this.stick.x=0,this.stick.z=0,this.spaceHeld=!1,this.buttonHeld=!1,this.mouseHeld=!1,this.state.attack=!1,this.state.attackHeld=!1,this.state.atkBuf=!1,this.state.moveX=0,this.state.moveZ=0,this.state.primaryDown=!1,this.state.primaryPress=!1,this.state.pointerDown=!1,this.releasePan(),this.cancelAim()};onVisibility=()=>{document.hidden&&this.clearHeld()};blockTouch=e=>{e.cancelable&&e.preventDefault()};skillFor(e){return e===`Digit1`||e===`Numpad1`||e===`KeyQ`?`Q`:e===`Digit2`||e===`Numpad2`||e===`KeyE`?`W`:e===`Digit3`||e===`Numpad3`||e===`KeyR`?`E`:e===`Digit4`||e===`Numpad4`||e===`KeyF`?`R`:null}onKeyDown=e=>{if(e.repeat){this.keys.add(e.code);return}this.keys.add(e.code);let t=this.skillFor(e.code);t&&this.beginAim(t,this.state.pointerX,this.state.pointerY),e.code===`Space`&&(e.preventDefault(),this.spaceHeld=!0,this.state.attack=!0,this.state.atkBuf=!0,this.syncAttackHeld()),e.code===`KeyB`&&(this.state.recall=!0),e.code===`KeyP`&&(this.state.shop=!0),e.code===`KeyY`&&(e.preventDefault(),this.recenter=!0)};onKeyUp=e=>{this.keys.delete(e.code),e.code===`Space`&&(this.spaceHeld=!1,this.syncAttackHeld());let t=this.skillFor(e.code);t&&this.state.aiming===t&&this.endAim()};onWheel=e=>{e.preventDefault(),this.zoomDelta+=e.deltaY};onPointerDown=e=>{if(this.state.pointerX=e.clientX,this.state.pointerY=e.clientY,this.state.pointerDown=!0,this.state.aimWorld=!0,e.button===2)this.state.rightClick=!0;else if((e.button===0||e.button===1)&&(e.button===0&&(this.state.primaryDown=!0,this.state.primaryPress=!0),this.panId===null)){this.panId=e.pointerId,this.panStartX=e.clientX,this.panStartY=e.clientY,this.panLastX=e.clientX,this.panLastY=e.clientY,this.panMoved=!1,this.cameraDragging=!1;try{this.canvas.setPointerCapture(e.pointerId)}catch{}e.pointerType===`touch`&&e.cancelable&&e.preventDefault()}};onPointerMove=e=>{if(this.state.pointerX=e.clientX,this.state.pointerY=e.clientY,this.panId!==e.pointerId)return;let t=e.clientX-this.panLastX,n=e.clientY-this.panLastY;this.panLastX=e.clientX,this.panLastY=e.clientY;let r=Math.hypot(e.clientX-this.panStartX,e.clientY-this.panStartY);!this.panMoved&&r>8&&(this.panMoved=!0,this.cameraDragging=!0),this.panMoved&&(this.camPanX+=t,this.camPanY+=n)};onPointerUp=e=>{(e.button===0||e.pointerType===`touch`)&&(this.state.primaryDown=!1),(this.panId===null||e.pointerId===this.panId)&&(this.releasePan(),this.state.pointerDown=!1,this.mouseHeld=!1,this.syncAttackHeld())};onPointerCancel=e=>{this.state.primaryDown=!1,this.state.primaryPress=!1,this.mouseHeld=!1,this.buttonHeld=!1,this.syncAttackHeld(),this.onPointerUp(e)};onLostCapture=e=>{this.panId===e.pointerId&&(this.releasePan(),this.state.pointerDown=!1,this.state.primaryDown=!1,this.mouseHeld=!1,this.syncAttackHeld())};releasePan(){this.panId=null,this.panMoved=!1,this.cameraDragging=!1}};function CT(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a);if(o<1e-4)return;let s=Math.min(o,n*r);e.x+=i/o*s,e.z+=a/o*s}var wT=[`Q`,`W`,`E`,`R`];function TT(e){return Ey[Math.max(0,Math.min(Ey.length-1,e-1))]??500}function ET(e){return e>=7?3:e>=4?2:1}function eE(e){let t=ET(e);return t===3?`Overdrive`:t===2?`Surge`:`Tier 1`}var tE=class{renderer;scene=new ea;camera=new Tp(48,1,.1,980);input;hud;sfx=cy;quality=`high`;lightRig=null;occFader=null;instFader=null;vfx=null;turretDeaths=0;botTurretDeaths=0;titanDamaged=!1;healChime=0;timer=new mm;raycaster=new ih;ground=new as(new z(0,1,0),0);fighters=[];minions=[];structures=[];camps=[];bosses=[];projectiles=[];zones=[];fx=[];player;time=0;timeLeft;blueScore=0;redScore=0;blueTurrets=0;redTurrets=0;waveTimer=0;waveCount=0;firstBlood=!1;undoBuy=null;announced=new Set;hudDeathKiller=`Enemy`;botAnchor=new Map;ended=!1;uid=1;running=!1;manualClock=!1;botSim=!1;turretFalls=[];firstNexusHit=null;drakeStacks={blue:0,red:0};canvas;postfx=null;arenaAnimate=null;brushPoints=[];fps=60;fpsFrames=0;fpsStamp=0;root;loadout;camLocked=!0;camFocus={x:0,z:0};lookSmooth=new z;hpProbe=new z;camPrimed=!1;skillHitAoe=!1;lastDt=1/60;hitStop=0;camZoom=1;inspectCam=!1;overviewCam=!1;playFog=null;camTarget=new z;lookTarget=new z;laserUp=new z(0,1,0);laserDir=new z;ndc=new R;groundHit=new z;aimRight=new z;aimForward=new z;targetBuf=[];hostileBuf=[];hudDots=[];projPool=[];bitPool=[];textPool=[];ringPool=[];trailPool=[];slashPool=[];slashGeo=new hd(.72,.045,6,18,Math.PI*1.15);boltGeo=new K(.18,8,6);skillGeo=new K(.46,10,8);haloGeo=new K(.34,8,6);bitGeo=new K(.08,6,4);ringGeo=new pd(.72,1,24);trailGeo=new K(.16,6,4);aimLine=null;aimRing=null;aimCone=null;telegraphT=0;telegraphAim=null;telegraphSlot=null;constructor(e,t){this.root=e,this.loadout=t,this.timeLeft=t.duration,this.root.innerHTML=``,document.body.classList.add(`in-match`),this.canvas=document.createElement(`canvas`),this.canvas.id=`view`,this.root.appendChild(this.canvas),this.renderer=new ay({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`}),this.quality=tS(),rS(this.renderer,{quality:this.quality}),this.scene.background=new H(4888280),this.playFog=new Ei(0xc9dcea,120,210),this.scene.fog=this.playFog,this.timer.connect(document),this.input=new ST(this.canvas),this.hud=new ew(this.root,this.input),this.hud.onMute=()=>{let e=this.sfx.toggle(),t=this.hud.root.querySelector(`#mute`);t&&t.setAttribute(`aria-label`,e?`Unmute`:`Mute`)},this.hud.onBuy=e=>this.buy(e),this.hud.onSell=e=>this.sell(e),this.hud.onUndo=()=>this.undo(),this.hud.onRecommend=()=>{let e=this.nextRecommended(this.player);e&&this.buy(e)};let n=()=>this.sfx.unlock();window.addEventListener(`pointerdown`,n,{once:!0}),window.addEventListener(`touchstart`,n,{once:!0}),this.setupLights(),this.buildWorld();let r=this.quality===`high`;this.postfx=r?function(e,t,n,r){let i=new m9(e);i.addPass(new _9(t,n));let a=new y9(new R(window.innerWidth*.62,window.innerHeight*.62),.06,.12,.99);return i.addPass(a),i.addPass(new g9),{composer:i,bloom:a,setSize(e,t){i.setSize(e,t),a.setSize(e*.62,t*.62)},render(){i.render()}}}(this.renderer,this.scene,this.camera,!1):null,dS(this.scene),this.occFader=_S({fadedVisibility:.12}),this.instFader=vS({fadedVisibility:.22}),this.instFader.collect(this.scene),gC(this.scene,{quality:this.quality===`high`?`high`:`low`,spriteBasePath:`./vfx/`}).then(e=>{this.vfx=e}),this.sfx.match(),this.spawnFighters(),this.spawnCamps(),this.spawnBosses(),this.buildPools(),this.buildTelegraphs(),this.resize(),window.addEventListener(`resize`,this.resize),this.exposeDebug()}start(){this.running=!0,this.timer.reset(),this.hud.feed(this.loadout.mode===`practice`?`Practice Arena — last-hit minions, siege turrets, and try your build`:this.loadout.mode===`play-solo`?`Play Solo — push lanes, destroy turrets, and break the Aether Core`:`Rift Conquest — push lanes, destroy turrets, and break the Aether Core`),this.loop()}setupLights(){sS(this.scene),this.lightRig=aS(this.scene,{quality:this.quality})}buildWorld(){let e=function(){let e=new vi,t=window.innerWidth<800;e.add(function(){let e=new Cd({side:1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{},vertexShader:`
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vPos;
      void main() {
        vec3 n = normalize(vPos);
        float h = n.y;
        vec3 zenith = vec3(0.14, 0.4, 0.86);
        vec3 mid = vec3(0.38, 0.68, 0.96);
        vec3 horizon = vec3(0.86, 0.9, 0.98);
        vec3 glow = vec3(1.0, 0.78, 0.48);
        vec3 low = vec3(0.24, 0.42, 0.34);
        vec3 col;
        if (h > 0.0) {
          float t = smoothstep(0.0, 0.62, h);
          col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
          col = mix(col, zenith, t);
        } else {
          col = mix(horizon, low, pow(clamp(-h, 0.0, 1.0), 0.45));
        }
        float sun = pow(max(dot(n, normalize(vec3(0.42, 0.28, 0.22))), 0.0), 64.0);
        col += vec3(1.0, 0.9, 0.62) * sun * 1.45;
        float band = smoothstep(-0.02, 0.12, h) * (1.0 - smoothstep(0.16, 0.38, h));
        col = mix(col, glow, band * 0.26);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new G(new K(220,32,20),e);return t.name=`sky`,t.frustumCulled=!1,t.renderOrder=-10,t}()),e.add(function(e){let t=e?200:320,n=(108+6*eb)*2,r=new fd(n,n,t,t);r.rotateX(-Math.PI/2);let i=r.getAttribute(`position`),a=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=vb(t,n);i.setY(e,r);let o=r8(t,n,r);a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b}r.setAttribute(`color`,new so(a,3)),r.computeVertexNormals();let o=new G(r,new Td({map:S6().grass??function(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);if(!t)throw Error(`2D context unavailable`);let n=t.createImageData(512,512);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let r=ub(t*.01,e*.009),i=ub(t*.028+8,e*.026),a=lb(t*.06,e*.055),o=r*.55+i*.32+a*.13,s=(e*512+t)*4;n.data[s]=148+o*52,n.data[s+1]=168+o*48,n.data[s+2]=118+o*28,n.data[s+3]=255}t.putImageData(n,0,0);for(let e=0;e<46;e++){let n=Q(e,2)*512,r=Q(e,5)*512,i=t.createRadialGradient(n,r,12,n,r,54+Q(e,8)*80),a=Q(e,9)>.62;i.addColorStop(0,a?`rgba(${118+Q(e,3)*22}, ${96+Q(e,4)*16}, ${52+Q(e,6)*12}, 0.28)`:`rgba(${48+Q(e,3)*18}, ${96+Q(e,4)*28}, ${42+Q(e,6)*12}, 0.32)`),i.addColorStop(1,`rgba(150, 176, 112, 0)`),t.fillStyle=i,t.fillRect(0,0,512,512)}t.lineCap=`round`;for(let e=0;e<70;e++){let n=Q(e,11)*512,r=Q(e,13)*512,i=7+Q(e,17)*8,a=-1.15+Q(e,19)*.45;t.strokeStyle=`rgba(${62+Q(e,23)*18}, ${108+Q(e,29)*22}, ${48+Q(e,31)*12}, 0.07)`,t.lineWidth=1.4,t.beginPath(),t.moveTo(n,r),t.lineTo(n+Math.cos(a)*i,r+Math.sin(a)*i),t.stroke()}let r=new vu(e);r.wrapS=rd,r.wrapT=rd;let i=(108+6*eb)*2;return r.repeat.set(i/42,i/42),r.colorSpace=bt,r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=l,r}(),vertexColors:!0,color:9345664,roughness:.94,metalness:0}));return o.receiveShadow=!0,o.castShadow=!1,o.name=`terrain`,o}(t));let n=t?26:34;for(let t=0;t<n;t++)e.add(i9(t,n));for(let t=0;t<10;t++){let n=t/10*Math.PI*2+.2,r=new G(new Eu(10+t%3*2,16+t%4*2,6),ux(7177364));r.position.set(Math.cos(n)*92*n9,6.5,Math.sin(n)*92*n9),e.add(r);let i=new G(new Eu(3.2,4.2,6),ux(0xf4f8ff));i.position.set(Math.cos(n)*92*n9,15.2+t%4,Math.sin(n)*92*n9),e.add(i)}let r=new G(new hd(68*n9,1.15,8,48),ux(0xf4efe4,0xffe08a,.12,0xfff1b0,.25));r.rotation.x=Math.PI/2,r.position.y=7.2,e.add(r);for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=new G(new hd(4.2,.22,8,18,Math.PI),ux(0xfff8ee,0xffe08a,.1));r.position.set(Math.cos(n)*68*n9,7.4,Math.sin(n)*68*n9),r.rotation.y=-n+Math.PI/2,r.rotation.z=Math.PI,e.add(r)}let i=[r9(-48*n9,10.4,-8*n9,3.6),r9(46*n9,10.8,20*n9,4),r9(-12*n9,10.5,52*n9,3.4),r9(54*n9,10.1,-32*n9,3.2),r9(-54*n9,11,26*n9,3.7),r9(16*n9,10.6,-54*n9,3.5),r9(-26*n9,10.2,46*n9,3.1),r9(8*n9,10.1,44*n9,2.9)];i.forEach(t=>e.add(t));let a={top:S2(f2.top),mid:S2(f2.mid),bot:S2(f2.bot)},o=function(){let e=S6().water;return new Cd({transparent:!0,toneMapped:!1,uniforms:{uTime:{value:0},uMap:{value:e},uHasMap:{value:+!!e}},vertexShader:`
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.y += sin(uv.x * 14.0 + uTime * 2.2) * 0.08 + cos(uv.y * 11.0 - uTime * 1.8) * 0.05;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform sampler2D uMap;
      uniform float uHasMap;
      void main() {
        float flow = vUv.x * 6.5 - uTime * 0.55;
        float wave = sin(flow * 1.6 + vUv.y * 4.0) * 0.5 + sin(vUv.y * 9.0 - uTime * 0.7) * 0.5;
        vec3 deep = vec3(0.02, 0.16, 0.28);
        vec3 mid = vec3(0.05, 0.32, 0.42);
        vec3 col = mix(deep, mid, 0.35 + wave * 0.18);
        vec2 flowUv = vec2(vUv.x * 2.4 + uTime * 0.045, vUv.y * 1.6 - uTime * 0.02);
        vec2 crossUv = vec2(vUv.y * 1.8 - uTime * 0.03, vUv.x * 2.1 + uTime * 0.02);
        if (uHasMap > 0.5) {
          vec3 ripples = texture2D(uMap, flowUv).rgb;
          vec3 sheen = texture2D(uMap, crossUv).rgb;
          float shine = smoothstep(0.45, 0.92, ripples.r) * 0.22 + smoothstep(0.55, 0.95, sheen.g) * 0.12;
          col += vec3(0.35, 0.62, 0.58) * shine;
          col = mix(col, ripples * vec3(0.12, 0.28, 0.32), 0.18);
        }
        float edge = abs(vUv.y - 0.5) * 2.0;
        float foam = smoothstep(0.78, 0.98, edge) * (0.35 + 0.65 * sin(flow * 3.2));
        col = mix(col, vec3(0.72, 0.86, 0.82), foam * 0.45);
        float streak = smoothstep(0.82, 1.0, sin(flow * 2.2 + vUv.y * 14.0));
        col += vec3(0.55, 0.78, 0.72) * streak * 0.16;
        gl_FragColor = vec4(col, 0.94);
      }
    `})}(),s=new G(i8(4.55*n9,.02),new Td({color:0xcbb892,roughness:.88,metalness:.02}));s.receiveShadow=!0,e.add(s);let c=new G(i8(3.85*n9,.06),o);c.name=`water`,c.receiveShadow=!0,e.add(c),function(e){let t={top:6085887,mid:0xffd660,bot:0xff8494};for(let n of[`top`,`mid`,`bot`]){let r=n8(n),i=r5(t[n]);i.position.set(r.x,bb,r.z),i.rotation.y=r.yaw,i.name=`${n}-bridge`,e.add(i)}}(e),e.add(function(){let e=new vi;e.name=`aether-rift`;let t=new G(new Tu(3.5,2.4,.7,24,1,!0),ux(3813704));t.position.y=-.42,t.receiveShadow=!0,e.add(t);let n=new G(new wu(2.35,24),ux(2366515,6965418,.25));n.rotation.x=-Math.PI/2,n.position.y=-.74,e.add(n);let r=new G(new hd(3.35,.16,7,28),ux(9075560));r.rotation.x=Math.PI/2,r.position.y=.02,e.add(r);let i=new G(new hd(2.85,.12,7,28),fx(0xd7b0ff,.98));i.rotation.x=Math.PI/2,i.position.y=-.18,i.name=`pit-ring`,e.add(i);let a=new G(new Tu(1.35,1.55,.22,16),ux(7168596));return a.position.y=.02,a.receiveShadow=!0,e.add(a),e}()),e.add(i5(`blue`)),e.add(i5(`red`));let u=[];for(let t of[`top`,`mid`,`bot`])for(let n of[`blue`,`red`])m2[n][t].forEach((r,i)=>{let a=E2(f2[t],r),o=i===0?`outer`:`inner`,s=T7(n);s.scale.set(1,1,1),s.position.set(a.x,.04,a.z),s.userData.towerId=`${n}-${t}-${o}`,e.add(s),u.push({id:`${n}-${t}-${o}`,team:n,lane:t,tier:o,pos:a})});let d=e9(`blue`);d.scale.setScalar(hy),d.position.set(J.x,.06,J.z),e.add(d);let f=e9(`red`);f.scale.setScalar(hy),f.position.set(c2.x,.06,c2.z),e.add(f),e.add(a9(h2.titan.x,h2.titan.z,0xffb14a)),e.add(a9(h2.drake.x,h2.drake.z,5111728));let p=function(e,t){let n=!t,r=function(e){let t=[],n=[],r=[],i=[],a=[],o=e?240:400;for(let e=0;e<o*4&&t.length<o;e++){let o=Q(e,1)*Math.PI*2,s=9*_x+Q(e,3)*42*_x,c=Math.cos(o)*s,l=Math.sin(o)*s;if(!t8(c,l,3.8*vx)||fb(c,l)<5.6*vx||pb(c,l)<3.8*_x||e8(c,l,3.6)||yx(c,l)||hb(c,l)<4.6||y8(c,l)||sx(c,l,4.4)||Math.hypot(c-J.x,l-J.z)<11*_x||Math.hypot(c-c2.x,l-c2.z)<11*_x)continue;let u=(fy+Q(e,5)*(py-fy))/my,d=.78*Math.max(.95,u);if(t.some(e=>Math.hypot(e.x-c,e.z-l)<.72*Math.max(.95,e.sx)+d+.7))continue;let f=vb(c,l),p=Q(e,2)*Math.PI,m=Q(e,8)>.78,h=(Q(e,9)-.5)*.08;t.push(Tx(c,f+1.9*u,l,u*1.28,u*1.12,u*1.28,p,void 0,h*.3,h));let g=Math.cos(p)*.78*u,_=Math.sin(p)*.78*u;if(m)a.push(Tx(c,f+3.45*u,l,1.55*u,.92*u,1.48*u,p,new H(0xa84480))),a.push(Tx(c+g,f+4.05*u,l+_*.7,1.12*u,.82*u,1.05*u,p+.7,new H(0xc86a9c))),a.push(Tx(c-g*.85,f+4.48*u,l-_*.55,.92*u,.74*u,.88*u,p+1.2,new H(0xde8cb4))),a.push(Tx(c+g*.22,f+4.95*u,l+_*.12,.62*u,.58*u,.58*u,p+1.6,new H(0xf0b8d0)));else{let t=Q(e,4)>.5?1457956:1788970,a=Q(e,6)>.5?2782016:3244106,o=Q(e,7)>.45?4891486:4035666;n.push(Tx(c,f+3.28*u,l,1.78*u,.92*u,1.68*u,p,new H(t))),r.push(Tx(c+g,f+3.92*u,l+_*.72,1.28*u,.82*u,1.18*u,p+.55,new H(a))),r.push(Tx(c-g*.82,f+4.08*u,l-_*.64,1.18*u,.78*u,1.1*u,p+1.05,new H(a))),r.push(Tx(c+g*.15,f+4.42*u,l-_*.35,1.02*u,.7*u,.96*u,p+.8,new H(o))),i.push(Tx(c+g*.18,f+4.78*u,l-_*.2,.9*u,.7*u,.84*u,p+1.4,new H(o))),i.push(Tx(c-g*.28,f+5.18*u,l+_*.16,.64*u,.56*u,.6*u,p+1.9,new H(6469746)))}}return{trunks:t,canopyA:n,canopyB:r,canopyC:i,pink:a}}(t),i=r.trunks.map(e=>({x:e.x,z:e.z,r:.5*Math.max(.95,e.sx),kind:`tree`}));for(let e of ax())i.push(e);(function(e,t){let n=ix(),r=function(){let e=[[-.5,-.5],[-.48,-.18],[-.42,.02],[-.47,.2],[-.38,.36],[-.32,.5],[.32,.5],[.38,.36],[.47,.2],[.42,.02],[.48,-.18],[.5,-.5]],t=[],n=[],r=[],i=[],a=(t,n)=>{let r=-.5+t/11,[i,a]=e[n],o=(hx(t*17+n,2)-.28)*.18,s=hx(t*5+n,8)*.08,c=(hx(t*9+n,5)-.5)*.06;return[i-Math.sign(i||1)*(a<-.2?.01:Math.max(0,o)+s),a+(a>.32?c:c*.35),r]},o=e=>{let t=.86+hx(Math.round(e[2]*40),Math.round(e[1]*20))*.22;return e[1]>.4?[.34*t,.48*t,.24*t]:e[1]>.22?[.62*t,.56*t,.46*t]:e[1]>-.05?[.72*t,.66*t,.56*t]:[.48*t,.44*t,.4*t]},s=(e,a,s,c)=>{let l=a[0]-e[0],u=a[1]-e[1],d=a[2]-e[2],f=s[0]-e[0],p=s[1]-e[1],m=s[2]-e[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f;if(h*c[0]+g*c[1]+_*c[2]<0){let e=a;a=s,s=e,h=-h,g=-g,_=-_}let v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;for(let c of[e,a,s]){t.push(c[0],c[1],c[2]),n.push(h,g,_),r.push(c[2]*6.5+c[0]*2.2,c[1]*3.4+.5);let e=o(c);i.push(e[0],e[1],e[2])}};for(let t=0;t<11;t++)for(let n=0;n<e.length-1;n++){let e=a(t,n),r=a(t,n+1),i=a(t+1,n+1),o=a(t+1,n),c=(e[0]+r[0]+i[0]+o[0])*.25,l=(e[1]+r[1]+i[1]+o[1])*.25>.36?[0,1,0]:[Math.sign(c||1),.15,0];s(e,r,i,l),s(e,i,o,l)}let c=(t,n)=>{let r=[0,-.02,t===0?-.5:.5];for(let i=0;i<e.length-1;i++)s(r,a(t,i),a(t,i+1),[0,0,n])};c(0,-1),c(11,1);let l=new wo;return l.setAttribute(`position`,new U(t,3)),l.setAttribute(`normal`,new U(n,3)),l.setAttribute(`uv`,new U(r,2)),l.setAttribute(`color`,new U(i,3)),l}(),i=new Map;for(let e of n){let t=i.get(e.kind)??[];t.push(e),i.set(e.kind,t)}for(let[n,a]of i){let i=new gl(r,mx(n),a.length);if(i.castShadow=!t,i.receiveShadow=!0,i.frustumCulled=!1,i.name=`wall-fade-${n}`,a.forEach((e,t)=>{let n=Math.max(0,vb(e.x,e.z));px.position.set(e.x,n+e.height*.48,e.z),px.rotation.set(0,e.yaw,0),px.scale.set(e.thick,e.height,e.length),px.updateMatrix(),i.setMatrixAt(t,px.matrix)}),i.instanceMatrix.needsUpdate=!0,i.userData.wallBase=a.map(e=>{let t=Math.max(0,vb(e.x,e.z));return[e.x,t+e.height*.48,e.z,e.thick,e.height,e.length,e.yaw]}),e.add(i),n===`jungle`){let t=S6().grass,n=t?t.clone():null;n&&(n.wrapS=rd,n.wrapT=rd,n.repeat.set(2.2,2.2),n.needsUpdate=!0);let r=new gl(new Su(1,1,1),new tf({color:7319370,map:n}),a.length);r.name=`wall-fade-jungle-cap`,r.frustumCulled=!1,r.receiveShadow=!0,a.forEach((e,t)=>{let n=Math.max(0,vb(e.x,e.z));px.position.set(e.x,n+e.height*.92,e.z),px.rotation.set(0,e.yaw,0),px.scale.set(e.thick*.62,.28,e.length*.92),px.updateMatrix(),r.setMatrixAt(t,px.matrix)}),r.instanceMatrix.needsUpdate=!0,r.userData.wallBase=a.map(e=>{let t=Math.max(0,vb(e.x,e.z));return[e.x,t+e.height*.92,e.z,e.thick*.62,.28,e.length*.92,e.yaw]}),e.add(r)}}})(e,t),function(e){gx.length=0,e.traverse(e=>{e.isInstancedMesh&&e.name.startsWith(`wall-fade-`)&&gx.push({mesh:e,base:e.userData.wallBase})})}(e);let a=[`CommonTree_1`,`CommonTree_3`,`Pine_2`];if(y6()&&a.every(e=>b6(e))){let o={CommonTree_1:[],CommonTree_3:[],Pine_2:[]};r.trunks.forEach((e,t)=>{let n=a[t%a.length],r=Math.max(.5,b6(n)?.height??7),i=fy+Q(t,5)*(py-fy);o[n].push({x:e.x,y:vb(e.x,e.z),z:e.z,scale:Math.min(py,Math.max(fy,i))/r,yaw:e.ry})}),function(e,t,n,r){let i=ix().filter(e=>e.kind===`jungle`||e.kind===`lane`),a=0;for(let o of i){let i=Math.sin(o.yaw),s=Math.cos(o.yaw),c=-i,l=Math.max(1,Math.round(o.length/(n?9.5:7.2)));for(let u=0;u<=l;u++){if(a+=1,n&&a%2==0)continue;let d=u/l-.5,f=a%2==0?1:-1,p=o.x+i*o.length*d+s*f*(o.thick*.5+2.1),m=o.z+s*o.length*d+c*f*(o.thick*.5+2.1);if(fb(p,m)<5.2||pb(p,m)<3.4*_x||e8(p,m,3.4)||y8(p,m)||sx(p,m,1.15)||Math.hypot(p-J.x,m-J.z)<16||Math.hypot(p-c2.x,m-c2.z)<16)continue;let h=t[a%t.length],g=Math.max(.5,b6(h)?.height??7),_=fy+Q(a,5)*(py-fy);e[h].push({x:p,y:vb(p,m),z:m,scale:Math.min(py,Math.max(fy,_))/g,yaw:Q(a,2)*Math.PI*2});let v=.46*Math.max(.9,_/7);a5(p,m,v)||r.push({x:p,z:m,r:v,kind:`tree`})}if(o.kind!==`jungle`)continue;let u=Math.max(1,Math.round(o.length/(n?12:8.5)));for(let r=0;r<=u;r++){if(a+=1,n&&a%2==0)continue;let l=r/u-.5,d=(Q(a,7)-.5)*o.thick*.28,f=o.x+i*o.length*l+s*d,p=o.z+s*o.length*l+c*d;if(e8(f,p,2.8)||fb(f,p)<4.8)continue;let m=t[a%t.length],h=Math.max(.5,b6(m)?.height??7),g=fy+Q(a,5)*(py-fy);e[m].push({x:f,y:Math.max(0,vb(o.x,o.z))+o.height*.86,z:p,scale:Math.min(py,Math.max(fy,g))/h,yaw:Q(a,2)*Math.PI*2})}}}(o,a,t,i);for(let t of a){let r=T6(t,o[t],n,`tree-${t}`);r&&e.add(r)}d5(e),function(e,t){if(!y6())return;let n=[`Bush_Common`,`Bush_Common_Flowers`,`Fern_1`,`Grass_Common_Tall`],r={Bush_Common:[],Bush_Common_Flowers:[],Fern_1:[],Grass_Common_Tall:[]},i=0;for(let e of ix()){if(e.kind!==`jungle`&&e.kind!==`pit`)continue;let a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=Math.max(1,Math.round(e.length/(t?8:5.6)));for(let t=0;t<=s;t++){i+=1;let c=t/s-.5,l=(Q(i,3)-.5)*e.thick*.36,u=e.x+a*e.length*c+o*l,d=e.z+o*e.length*c-a*l;e8(u,d,2.2)||fb(u,d)<4.2||r[n[i%n.length]].push({x:u,y:Math.max(0,vb(e.x,e.z))+e.height*.92,z:d,scale:1.85+Q(i,6)*.55,yaw:Q(i,8)*Math.PI*2})}}for(let t of n){let n=T6(t,r[t],!1,`island-${t}`);n&&e.add(n)}}(e,t)}else{let t=wx(new Tu(.2,.48,3.8,10),bx(6044194,.92,.02),r.trunks,n,!0);t.name=`tree-trunks`,e.add(t);let i=function(){let e=[new K(.7,12,9).scale(1.28,.62,1.2),new K(.48,10,8).scale(1.12,.7,1.04).translate(.7,.08,.16),new K(.46,10,8).scale(1.08,.68,1.02).translate(-.66,.1,-.14),new K(.42,10,8).scale(1.04,.66,1).translate(.1,.12,-.62),new K(.4,10,8).scale(1.02,.68,.98).translate(-.08,.14,.6),new K(.36,10,7).scale(1.05,.72,1).translate(.38,.38,.2),new K(.34,10,7).scale(1.02,.7,.98).translate(-.34,.42,-.18),new K(.3,9,7).scale(1,.74,1).translate(.14,.62,-.1),new K(.26,9,7).translate(-.12,.68,.14),new K(.22,9,7).translate(.02,.88,.02),new K(.16,8,6).translate(.2,.8,.16),new K(.15,8,6).translate(-.18,.84,-.1)],t=r4(e,!1);return e.forEach(e=>e.dispose()),t?(t.computeVertexNormals(),t):new K(1,12,9)}(),a=new Td({color:0xffffff,roughness:.82,metalness:0}),o=(t,r)=>{if(!t.length)return;let o=wx(i,a.clone(),t,n,!0);o.name=r,e.add(o)};o(r.canopyA,`canopy-a`),o(r.canopyB,`canopy-b`),o(r.canopyC,`canopy-c`),o(r.pink,`canopy-pink`),d5(e)}let o=[],s=t?14:22;for(let e=0;e<s*10&&o.length<s;e++){let t=Q(e+20,1)*Math.PI*2,n=10*_x+Q(e+20,3)*38*_x,r=Math.cos(t)*n,a=Math.sin(t)*n;if(!t8(r,a,4.2*vx)||yx(r,a)||sx(r,a,1.1))continue;let s=.72+Q(e,5)*.38;if(!Sx(i,r,a,.42*s,1.15))continue;let c=vb(r,a);o.push(Tx(r,c+.95*s,a,.32*s,1.35*s,.32*s,Q(e,2)*2,new H(Q(e,6)>.5?8050687:0xff8ad4))),i.push({x:r,z:a,r:.42*s,kind:`crystal`})}if(o.length){let t=wx(new dd(1,0),new ef({color:0xffffff,emissive:8969727,emissiveIntensity:.55,gradientMap:ux(8050687).gradientMap}),o,!1,!1);t.name=`crystal-spires`,e.add(t)}let c=[],l=t?7:11;for(let e=0;e<l*10&&c.length<l;e++){let t=Q(e+60,2)*Math.PI*2,n=12*_x+Q(e+60,4)*34*_x,r=Math.cos(t)*n,a=Math.sin(t)*n;if(!t8(r,a,4.4*vx)||yx(r,a)||sx(r,a,1.2)||!Sx(i,r,a,.64,1.15))continue;let o=vb(r,a);c.push(Tx(r,o+1.15,a,1,1.1+Q(e,3)*.5,1,Q(e,7)*Math.PI)),i.push({x:r,z:a,r:.64,kind:`pillar`})}if(c.length){let t=wx(new Su(.48,2.3,.48),ux(9076076),c,n,!0);t.name=`ruin-pillars`,e.add(t)}(function(e){for(let t of[`top`,`mid`,`bot`]){let n=s5(t,6.199999999999999,.08,new H(.62,.5,.32),new H(.4,.38,.24),`dirt`);n.name=`${t}-lane-dirt`,n.renderOrder=2,e.add(n);let r=s5(t,4.35*.72,.12,new H(.74,.68,.54),new H(.56,.5,.38),`stone`);r.renderOrder=3,r.name=`${t}-lane-stone`,e.add(r);let i=a8(t,.34).filter(e=>!o5(e.x,e.z)&&pb(e.x,e.z)>2.8*_x),a=[],o=[],s=[],c=[],l=0;for(let e of[-1,1]){let t=l;i.forEach((t,n)=>{let r=5.8999999999999995+(Math.sin(n*.19+e)*.62+Math.sin(n*.07)*.28),i=t.x+t.nx*e*3.393,c=t.z+t.nz*e*3.393,u=t.x+t.nx*e*r,d=t.z+t.nz*e*r;a.push(i,vb(i,c)+.07,c,u,vb(u,d)+.15,d),s.push(i/8,c/8,u/8,d/8);let f=.04*Math.sin(n*.33);o.push(.72+f,.58+f,.36,.34+f,.42,.2),l+=2});for(let e=0;e<i.length-1;e++){let n=i[e+1];if(Math.hypot(n.x-i[e].x,n.z-i[e].z)>2.4)continue;let r=t+e*2;c.push(r,r+1,r+2,r+1,r+3,r+2)}}let u=new wo;u.setAttribute(`position`,new U(a,3)),u.setAttribute(`color`,new U(o,3)),u.setAttribute(`uv`,new U(s,2)),u.setIndex(c),u.computeVertexNormals();let d=new G(u,new Td({vertexColors:!0,map:xx(`grass`),roughness:.88,metalness:.04}));d.receiveShadow=!0,d.castShadow=!1,d.name=`${t}-lane-edge`,e.add(d)}})(e),function(e,t){let n=o8(.7);if(n.length<3)return;let r=[],i=[],a=[],o=[],s=0;for(let e of[-1,1]){let t=s;n.forEach((t,n)=>{let o=Math.sin(n*.27+e)*.28,c=2.55*_x,l=4.15*_x+o,u=t.x+t.nx*e*c,d=t.z+t.nz*e*c,f=t.x+t.nx*e*l,p=t.z+t.nz*e*l;r.push(u,vb(u,d)+.04,d,f,vb(f,p)+.16,p),a.push(u/7,d/7,f/7,p/7),i.push(.78,.66,.42,.42,.52,.28),s+=2});for(let e=0;e<n.length-1;e++){let n=t+e*2;o.push(n,n+1,n+2,n+1,n+3,n+2)}}let c=new wo;c.setAttribute(`position`,new U(r,3)),c.setAttribute(`color`,new U(i,3)),c.setAttribute(`uv`,new U(a,2)),c.setIndex(o),c.computeVertexNormals();let l=new G(c,new Td({vertexColors:!0,color:0xcbb892,roughness:.9,metalness:.03}));if(l.receiveShadow=!0,l.name=`river-banks`,e.add(l),y6()){let r=[`Rock_Medium_1`,`Rock_Medium_2`,`Rock_Medium_3`],i={Rock_Medium_1:[],Rock_Medium_2:[],Rock_Medium_3:[]};n.forEach((e,n)=>{if(n%3==0)for(let a of[-1,1]){let o=e.x+e.nx*a*(3.55*_x),s=e.z+e.nz*a*(3.55*_x);if(fb(o,s)<4.2)continue;let c=r[(n+ +(a>0))%r.length],l=.42+Q(n,a+3)*.18,u=Math.max(.55,x6(c)*l*.92);a5(o,s,u)||(i[c].push({x:o,y:vb(o,s),z:s,scale:l,yaw:Q(n,4)*Math.PI*2}),t.push({x:o,z:s,r:u,kind:`rock`}))}});for(let t of r){let n=T6(t,i[t],!1,`river-${t}`);n&&e.add(n)}}}(e,i),function(e){let t=(t,n,r,i)=>{(Math.hypot(t-J.x,n-J.z)<31.21666666666666||Math.hypot(t-c2.x,n-c2.z)<31.21666666666666||!a5(t,n,r))&&e.push({x:t,z:n,r,kind:i})};for(let e of[`blue`,`red`]){let n=e===`blue`?J:c2,r={x:e===`blue`?-7.4:7.4,z:e===`blue`?-6.2:6.2},i={x:e===`blue`?-5.6:5.6,z:e===`blue`?-8.2:8.2};t(n.x+r.x,n.z+r.z,Math.max(.48,x6(`Prop_Crate`)*.85),`prop`),t(n.x+i.x,n.z+i.z,Math.max(.36,x6(`Barrel`)),`prop`);for(let r=0;r<4;r++){let i=r/4*Math.PI*2+Math.PI/4,a=n.x+Math.cos(i)*7.4,o=n.z+Math.sin(i)*7.4,s=c5(e);if(Math.hypot(a-s.x,o-s.z)<5.8)continue;let c=Math.max(.8,x6(`Wall_UnevenBrick_Straight`)*1.15*.55),l=Math.cos(i+Math.PI/2),u=Math.sin(i+Math.PI/2);for(let e of[-c,0,c])t(a+l*e,o+u*e,.48,`wall`)}let a={x:e===`blue`?2.8:-2.8,z:e===`blue`?-2.4:2.4},o={x:e===`blue`?-2.5:2.5,z:e===`blue`?-2.6:2.6};t(n.x+a.x*hy,n.z+a.z*hy,Math.max(.45,x6(`Prop_Crate`)*hy),`prop`),t(n.x+o.x*hy,n.z+o.z*hy,Math.max(.34,x6(`Barrel`)*hy),`prop`);for(let e=0;e<4;e++){let r=e/4*Math.PI*2+Math.PI/4,i=3.35*hy,a=Math.max(.7,x6(`Wall_UnevenBrick_Straight`)*.95*hy*.55),o=Math.cos(r+Math.PI/2),s=Math.sin(r+Math.PI/2);for(let e of[-a,0,a])t(n.x+Math.cos(r)*i+o*e,n.z+Math.sin(r)*i+s*e,.42*hy,`wall`)}}for(let e of[`top`,`mid`,`bot`])for(let n of[`blue`,`red`])for(let r of m2[n][e]){let n=E2(f2[e],r);for(let e=0;e<4;e++){let r=e/4*Math.PI*2;t(n.x+Math.cos(r)*1.02,n.z+Math.sin(r)*1.02,.42,`wall`)}}}(i);let u=[],d=t?520:1200;for(let e=0;e<d*3&&u.length<d;e++){let t=Q(e+90,1)*Math.PI*2,n=8*_x+Q(e+90,3)*42*_x,r=Math.cos(t)*n,i=Math.sin(t)*n,a=fb(r,i),o=pb(r,i),s=a>4.4*vx&&a<6.2*vx,c=o>4.4*_x&&o<6.2*_x;if(!s&&!c&&!t8(r,i,3.2*vx)||e8(r,i,1.6)||a<3.6*vx||Math.hypot(r,i)>105.6||sx(r,i,.7)||Math.hypot(r-J.x,i-J.z)<34.21666666666666||Math.hypot(r-c2.x,i-c2.z)<34.21666666666666)continue;let l=Math.max(0,vb(r,i)),d=.72+Q(e,4)*.38;u.push(Tx(r,l+.02,i,d,d*(.85+Q(e,7)*.4),d,Q(e,2)*4,new H(e%3==0?6983512:e%2?5075784:4021820)))}let f=wx(function(){let e=[];for(let t=0;t<6;t++){let n=new Eu(.034,.72,3);n.translate(0,.36,0),n.rotateZ((t-2.5)*.16),n.rotateY(t*.95),n.translate(Math.cos(t*1.7)*.05,0,Math.sin(t*1.7)*.05),e.push(n)}let t=r4(e,!1);return e.forEach(e=>e.dispose()),t?(t.computeVertexNormals(),t):new Eu(.06,.5,4)}(),new Td({color:0xffffff,roughness:.9,metalness:0}),u,!1,!1);f.name=`tall-grass`,f.instanceMatrix.setUsage(Et),e.add(f);let p=[],m=t?34:52;for(let e=0;e<m*4&&p.length<m;e++){let t=_b(Q(e,1)*40-20,Q(e,3)*40-20),n=.12+Q(e+40,2)*.76,r=E2(f2[t],n),i=Q(e,5)>.5?1:-1,a=a8(t,2.2)[Math.floor(n*20)]??{nx:1,nz:0,x:r.x,z:r.z,yaw:0},o=r.x+a.nx*i*(5.6*vx+Q(e,6)*.7*vx),s=r.z+a.nz*i*(5.6*vx+Q(e,6)*.7*vx);if(pb(o,s)<3.4*_x||e8(o,s,2.6)||fb(o,s)<4.8*vx||sx(o,s,.9)||Math.hypot(o-J.x,s-J.z)<35.21666666666666||Math.hypot(o-c2.x,s-c2.z)<35.21666666666666)continue;let c=Math.max(0,vb(o,s)),l=.92+Q(e,8)*.22;p.push(Tx(o,c,s,l*1.7,l*1.7,l*1.7,Q(e,4)*3,new H(e%2?3115596:2386748)))}ox().forEach((e,t)=>{if(t%2==1)return;let n=e.x+e.nx*1.7,r=e.z+e.nz*1.7;if(sx(n,r,.85)||fb(n,r)<4.8||pb(n,r)<3.2*_x||e8(n,r,2.4))return;let i=Math.max(0,vb(n,r)),a=1.02+t%3*.06;p.push(Tx(n,i,r,a*1.7,a*1.7,a*1.7,t*.7,new H(t%2?3115596:2386748)))});let h=null;if(y6()){let t=p.map((e,t)=>({x:e.x,y:e.y,z:e.z,scale:e.sx,yaw:e.ry+t*.15})),n=p.filter((e,t)=>t%2==0).map(e=>({x:e.x+.35,y:e.y,z:e.z-.28,scale:e.sx*.82,yaw:e.ry+.8})),r=T6(`Bush_Common`,t,!1,`stealth-brush`),i=T6(`Bush_Common_Flowers`,t.filter((e,t)=>t%3==0),!1,`stealth-brush-flowers`),a=T6(`Fern_1`,n,!1,`stealth-fern`);r&&e.add(r),i&&e.add(i),a&&e.add(a)}y6()&&e.getObjectByName(`stealth-brush`)||(h=wx(function(){let e=[new K(.58,10,8).scale(1.15,.72,1.08),new K(.42,9,7).scale(1.05,.78,1).translate(.42,.06,.12),new K(.38,8,6).scale(1.02,.76,.98).translate(-.36,.1,-.14),new K(.3,8,6).translate(.06,.28,.04),new K(.22,7,6).translate(-.08,.4,.16)],t=r4(e,!1);return e.forEach(e=>e.dispose()),t?(t.computeVertexNormals(),t):new K(.7,8,6)}(),new Td({color:0xffffff,roughness:.84,metalness:.02}),p,!1,!0),h.name=`stealth-brush`,h.instanceMatrix.setUsage(Et),e.add(h));let g=e=>{let t=new Float32Array(e.length*8);return e.forEach((e,n)=>{t[n*8]=e.x,t[n*8+1]=e.y,t[n*8+2]=e.z,t[n*8+3]=e.sx,t[n*8+4]=e.sy,t[n*8+5]=e.sz,t[n*8+6]=e.ry,t[n*8+7]=n}),t};return{grass:u.length?f:null,brush:h&&p.length?h:null,grassBase:g(u),brushBase:g(p),colliders:i,brushPoints:p.map(e=>({x:e.x,z:e.z}))}}(e,t),m=t?56:100,h=new Float32Array(m*3);for(let e=0;e<m;e++){let t=(Q(e,1)-.5)*90*n9,n=(Q(e,3)-.5)*90*n9;h[e*3]=t,h[e*3+1]=Math.max(.6,vb(t,n)+.8)+Q(e,2)*3.6,h[e*3+2]=n}let g=new wo;g.setAttribute(`position`,new so(h,3));let _=new hu(g,new uu({color:0xc8f4ff,size:.18,transparent:!0,opacity:.7,depthWrite:!1}));return _.name=`motes`,e.add(_),{group:e,towers:u,lanes:a,colliders:p.colliders,brushPoints:p.brushPoints,animate:(t,n)=>{o.uniforms.uTime.value=t,i.forEach((e,t)=>{e.position.x+=n*(.45+t*.04),e.position.x>78*n9&&(e.position.x=-78*n9)}),p.grass&&f5(p.grass,p.grassBase,t,.12),p.brush&&f5(p.brush,p.brushBase,t*.9,.08);let r=_.geometry.getAttribute(`position`);for(let e=0;e<m;e++){let i=r.getY(e)+Math.sin(t*1.4+e)*n*.35;r.setY(e,i>6.4?.6:i)}r.needsUpdate=!0,e.traverse(e=>{if((e.name===`rune-ring`||e.name===`rune-ring-2`||e.name===`nexus-ring`||e.name===`nexus-ring-2`||e.name===`pit-ring`||e.name===`buff-ring`||e.name===`apex-ring`||e.name===`apex-ring-2`||e.name===`bridge-rune`)&&(e.rotation.z+=n*.85),(e.name===`crystal`||e.name===`core`||e.name===`crystal-halo`||e.name===`fountain-crystal`)&&(e.rotation.y+=n*.75),e.name===`nexus-shard`){let r=e.userData.phase+t*.7,i=e.userData.radius;e.position.x=Math.cos(r)*i,e.position.z=Math.sin(r)*i,e.position.y=e.userData.baseY+Math.sin(t*1.5+r)*.16,e.rotation.y+=n*1.1}e.name===`wingL`&&(e.rotation.z=.28+Math.sin(t*3.2)*.18),e.name===`wingR`&&(e.rotation.z=-.28-Math.sin(t*3.2)*.18)})}}}();this.scene.add(e.group),this.arenaAnimate=e.animate,this.brushPoints=e.brushPoints;let t=function(e,t){let n=[],r=new vi;r.name=`lane-cliffs`;for(let e of ix()){if(e.kind!==`lane`&&e.kind!==`jungle`)continue;let t=Math.sin(e.yaw),i=Math.cos(e.yaw),a=Math.max(1,Math.floor(e.length/6));for(let o=0;o<a;o++){let a=-e.length*.5+3+o*6;if(a>e.length*.5-1.2)continue;let s=e.x+t*a,c=e.z+i*a;if(fb(s,c)<6.4)continue;let l=w9(`cliff_rock_wall_straight`,s,c,1,e.yaw-Math.PI/2);l&&(r.add(l),n.push({x:s,z:c,r:2.15,kind:`wall`}))}}e.add(r);let i=new vi;i.name=`leafy-brush`,t.forEach((e,t)=>{let n=t%3==0?`bush_leafy_hedge_wide`:`bush_leafy_round`,r=n===`bush_leafy_hedge_wide`?1.2:1.5,a=w9(n,e.x,e.z,r,t*.7);a&&i.add(a)}),e.add(i);let a=new vi;a.name=`base-cores`;let o=w9(`base_core_aether`,J.x,J.z,1.3,Math.PI*.25,4892927),s=w9(`base_core_aether`,c2.x,c2.z,1.3,Math.PI*1.25,0xff5a6a);o&&a.add(o),s&&a.add(s),e.add(a);let c=new vi;c.name=`cliff-corners`;for(let e of ix()){if(e.kind!==`lane`&&e.kind!==`jungle`)continue;let t=Math.sin(e.yaw),n=Math.cos(e.yaw);for(let r of[-1,1]){let i=e.x+t*r*e.length*.5,a=e.z+n*r*e.length*.5;if(fb(i,a)<10.5)continue;let o=w9(`cliff_rock_wall_corner`,i,a,1,e.yaw+(r<0?Math.PI:0));o&&c.add(o)}}e.add(c);let l=new vi;l.name=`base-lights`;for(let e of[J,c2]){let t=[{id:`lantern_wall_hanging`,x:e.x+6.4,z:e.z+2.2,scale:1.5,yaw:.4},{id:`torch_wall_mounted`,x:e.x-5.8,z:e.z+3.4,scale:1.8,yaw:-.6},{id:`lantern_wall_hanging`,x:e.x-2.4,z:e.z-6.6,scale:1.5,yaw:1.8},{id:`torch_wall_mounted`,x:e.x+3.2,z:e.z-6.2,scale:1.8,yaw:2.4}];for(let e of t){if(fb(e.x,e.z)<5.4)continue;let t=w9(e.id,e.x,e.z,e.scale,e.yaw);t&&l.add(t)}}e.add(l);let u=[{id:`tree_common_round`,x:-28,z:8,scale:1,yaw:.4},{id:`tree_common_slim`,x:-8,z:30,scale:.85,yaw:1.1},{id:`tree_pine_tall`,x:26,z:-10,scale:1,yaw:2.2},{id:`tree_pine_broad`,x:10,z:-32,scale:.75,yaw:.2},{id:`tree_common_round`,x:30,z:18,scale:1,yaw:1.6},{id:`tree_pine_tall`,x:-32,z:-16,scale:1,yaw:.8},{id:`rock_wall_cluster`,x:-22,z:22,scale:3.5,yaw:.5},{id:`rock_wall_wide`,x:22,z:-24,scale:4,yaw:1.4},{id:`rock_wall_tall`,x:-14,z:-28,scale:3,yaw:2.1},{id:`crystal_cluster_blue`,x:-18,z:16,scale:1.2,yaw:.3},{id:`crystal_gold`,x:18,z:-16,scale:1,yaw:1.2},{id:`crystal_blue`,x:4,z:22,scale:1,yaw:.6},{id:`ruin_arch_round`,x:-36,z:4,scale:1.3,yaw:.9},{id:`ruin_column_round`,x:34,z:-6,scale:1.2,yaw:.2},{id:`ruin_wall_broken`,x:-6,z:36,scale:1.3,yaw:1.7},{id:`ruin_wall_arch_overgrown`,x:8,z:-38,scale:1.2,yaw:.4},{id:`bridge_stone_section`,x:-42,z:28,scale:2,yaw:.6},{id:`bridge_stone_arched`,x:42,z:-28,scale:2,yaw:-.4}],d=new vi;d.name=`map-dressing`;for(let e of u){if(!T9(e.x,e.z,7.2))continue;let t=w9(e.id,e.x,e.z,e.scale,e.yaw);t&&(d.add(t),e.id.startsWith(`rock`)||e.id.startsWith(`ruin`)||e.id.startsWith(`crystal`))&&n.push({x:e.x,z:e.z,r:e.id.startsWith(`rock`)?1.6:.7,kind:`prop`})}return e.add(d),n}(e.group,e.brushPoints);lw=[...e.colliders,...t].map(e=>({x:e.x,z:e.z,r:e.r,kind:e.kind})),_w(),hT();for(let t of e.towers){let n=t.tier===`outer`?2040:4e3,r=e.group.children.find(e=>e.userData.towerId===t.id)??null;if(r&&!r.getObjectByName(`minion-pip`)){let e=new G(new K(.22,8,8),new W({color:8257434}));e.name=`minion-pip`,e.position.set(0,5.4,0),e.visible=!1,r.add(e)}let i=this.makeHpSprite(2.15,.26);i.position.set(t.pos.x,uy+.7,t.pos.z),this.scene.add(i),this.structures.push({id:t.id,team:t.team,lane:t.lane,tier:t.tier,pos:{...t.pos},hp:n,maxHp:n,alive:!0,attackCd:.4,model:r,hpSprite:i,range:11.2,targetId:null,aggroId:null,aggroTimer:0,hitStreak:0,warnFlash:0,laserFlash:0,laser:this.makeLaser(t.team)})}let n=e.group.getObjectByName(`blue-nexus`)??e.group.children.find(e=>e.position.x===J.x&&e.position.z===J.z)??null,r=e.group.getObjectByName(`red-nexus`)??e.group.children.find(e=>e.position.x===c2.x&&e.position.z===c2.z)??null,i=this.makeHpSprite(2.4,.28),a=this.makeHpSprite(2.4,.28);i.position.set(J.x,dy+.6,J.z),a.position.set(c2.x,dy+.6,c2.z),this.scene.add(i,a),this.structures.push({id:`blue-nexus`,team:`blue`,lane:`nexus`,tier:`nexus`,pos:{...J},hp:4200,maxHp:4200,alive:!0,attackCd:0,model:n,hpSprite:i,range:0,targetId:null,aggroId:null,aggroTimer:0,hitStreak:0,warnFlash:0,laserFlash:0,laser:null},{id:`red-nexus`,team:`red`,lane:`nexus`,tier:`nexus`,pos:{...c2},hp:4200,maxHp:4200,alive:!0,attackCd:0,model:r,hpSprite:a,range:0,targetId:null,aggroId:null,aggroTimer:0,hitStreak:0,warnFlash:0,laserFlash:0,laser:null})}spawnFighters(){let e=b2(this.loadout.fighter),t=[this.loadout.fighter,...e.allies],n=e.enemies,r=[`mid`,`top`,`bot`,`jungle`,`mid`],i=[[...this.loadout.items],[`pulse-amplifier`,`prism-lens`,`zephyr-boots`],[`hyper-scarf`,`kinetic-gauntlet`,`zephyr-boots`],[`titan-plating`,`vitality-seed`,`harmony-charm`],[`apex-dumbbell`,`aether-glasses`,`harmony-charm`]];for(let e=0;e<5;e++)this.fighters.push(this.makeFighter({name:e===0?X[this.loadout.fighter].name:v2.blue[e-1],fighterId:e===0?this.loadout.fighter:t[e],team:`blue`,isPlayer:e===0,lane:e===0?this.loadout.lane:r[e],items:i[e],pos:xw(`blue`,e)}));if(this.loadout.mode!==`practice`)for(let e=0;e<5;e++)this.fighters.push(this.makeFighter({name:v2.red[e],fighterId:n[e],team:`red`,isPlayer:!1,lane:r[e],items:i[(e+1)%5],pos:xw(`red`,e)}));this.player=this.fighters[0];for(let e of this.fighters)eT(e.pos,tw,!0)}makeFighter(e){let t=h7(e.fighterId,e.team,1);t.position.set(e.pos.x,Eb(e.pos.x,e.pos.z),e.pos.z),t.scale.setScalar(m7(e.fighterId)),v7(t),uS(t,e.fighterId),this.scene.add(t);let n=new G(new K(1.18,20,14),new Cd({transparent:!0,depthWrite:!1,side:2,uniforms:{uColor:{value:new H(e.team===`blue`?0x9ad4ff:0xffc0c6)}},vertexShader:`varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uColor; varying vec3 vN; varying vec3 vV; void main(){ float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.8); gl_FragColor = vec4(uColor, 0.03 + rim * 0.28); }`}));n.name=`spawn-shield`,n.position.y=.95,n.renderOrder=2,n.visible=!1,t.add(n);let r=new G(new hd(.72,.035,6,20),new W({color:e.team===`blue`?0x9ad4ff:0xffb0b8,transparent:!0,opacity:.55,depthWrite:!1}));r.name=`base-ward`,r.rotation.x=Math.PI/2,r.position.y=.08,r.visible=!1,t.add(r);let i=new G(new pd(.62,.82,24),new W({color:e.isPlayer?0xffe08a:e.team===`blue`?7126271:0xff7b86,transparent:!0,opacity:e.isPlayer?.9:.35,depthWrite:!1,side:2}));i.name=`player-ring`,i.rotation.x=-Math.PI/2,i.position.y=.05,t.add(i);let a=this.makeHpSprite(1.45,.28,!0);this.scene.add(a);let o={id:`f${this.uid++}`,name:e.name,fighterId:e.fighterId,team:e.team,isPlayer:e.isPlayer,lane:e.lane,pos:{...e.pos},facing:e.team===`blue`?Math.PI/4:-Math.PI*.75,vx:0,vz:0,hp:1,ki:80,maxKi:100,level:1,xp:0,gold:500,goldEarned:500,killStreak:0,vials:0,drops:0,vialT:0,dropT:0,aegisCd:0,beaconReady:0,hurtLog:[],cs:0,alive:!0,respawn:0,cds:{Q:0,W:0,E:0,R:0},attackCd:0,attackCount:0,windup:0,windupId:null,atkBuf:!1,bufferSkill:null,bufferSkillT:0,recall:0,baseWard:0,lastTurretHit:-99,wasInSpawn:!0,fountainBurn:0,hitFlash:0,hitReact:0,hitSerial:0,castSerial:0,attackSerial:0,items:e.items,shop:[],model:t,hpSprite:a,stats:this.computeStats(e.fighterId,1,e.items,[],0),moveTarget:null,attackTarget:null,combatTimer:0,shield:0,overdrive:0,parry:0,speedBuff:0,slow:0,grounded:0,unstoppable:0,crimson:0,azure:0,siege:0,apex:0,kiMeter:0,empowered:!1,afterimage:null,afterTimer:0,stacks:0,seedCd:0,barrierCd:0,limitFlash:0,chargeBeam:0,beamDir:null,castClip:null,castSlot:null,castDur:0,castLeft:0,castRelease:0,pendingSlot:null,pendingAim:null,pendingPower:0,pendingEmp:!1};return o.hp=o.stats.maxHp,o}computeStats(e,t,n,r,i){let a=X[e],o={maxHp:a.hp+(t-1)*55,attack:a.attack+(t-1)*4.2,kiPower:a.kiPower+(t-1)*3.4,attackSpeed:a.attackSpeed+(t-1)*.015,moveSpeed:a2(e),defense:a.defense+(t-1)*1.6,cdr:0,crit:.05,hpRegen:2.2,skillAmp:1,lifesteal:0,pen:0,lastHitGold:0};for(let e of n)e===`kinetic-gauntlet`&&(o.attack+=16,o.attackSpeed+=.12),e===`pulse-amplifier`&&(o.kiPower+=20,o.cdr+=.1,o.skillAmp+=.08),e===`hyper-scarf`&&(o.attackSpeed+=.16,o.crit+=.12),e===`prism-lens`&&(o.kiPower+=16,o.maxHp+=80),e===`apex-dumbbell`&&(o.attack+=12+i*5),e===`aether-glasses`&&(o.kiPower+=12+i*5),e===`titan-plating`&&(o.maxHp+=150,o.defense+=16),e===`vitality-seed`&&(o.maxHp+=110,o.hpRegen+=3.5),e===`zephyr-boots`&&(o.moveSpeed+=r2,o.attack+=8),e===`harmony-charm`&&(o.maxHp+=90,o.moveSpeed+=i2);for(let e of r)this.applyShopStats(o,e.id,t);return o.moveSpeed=Math.min(o.moveSpeed,a2(e)+(n.includes(`zephyr-boots`)?r2:0)+(n.includes(`harmony-charm`)?i2:0)+.25),o}applyShopStats(e,t,n){t===`wayfarer-charm`&&(e.maxHp+=n>=8?100:60,e.hpRegen+=1.5,e.lastHitGold+=n>=8?4:2),t===`spark-knuckles`&&(e.attack+=8),t===`flare-gauntlets`&&(e.attack+=16,e.attackSpeed+=.08),t===`nova-gauntlets`&&(e.attack+=26,e.attackSpeed+=.12,e.crit+=.08),t===`keen-shard`&&(e.crit+=.06),t===`keen-edge`&&(e.crit+=.14,e.attack+=8),t===`keen-crescent`&&(e.crit+=.22,e.attack+=14),t===`ki-bead`&&(e.kiPower+=10),t===`ki-lantern`&&(e.kiPower+=20,e.cdr+=.05),t===`ki-beacon`&&(e.kiPower+=32,e.cdr+=.1),t===`tempo-ring`&&(e.cdr+=.05),t===`tempo-loop`&&(e.cdr+=.1,e.kiPower+=10),t===`tempo-orrery`&&(e.cdr+=.18,e.kiPower+=18),t===`guard-plate`&&(e.defense+=7),t===`guard-mail`&&(e.defense+=14,e.maxHp+=80),t===`guard-aegis`&&(e.defense+=22,e.maxHp+=160),t===`vital-band`&&(e.maxHp+=70),t===`vital-wrap`&&(e.maxHp+=150,e.hpRegen+=2),t===`vital-heart`&&(e.maxHp+=260,e.hpRegen+=4),t===`siphon-fang`&&(e.lifesteal+=.04,e.attack+=6),t===`siphon-blade`&&(e.lifesteal+=.08,e.attack+=12),t===`siphon-reaver`&&(e.lifesteal+=.12,e.attack+=18),t===`breaker-spike`&&(e.attack+=6,e.pen+=.05),t===`breaker-pike`&&(e.attack+=12,e.pen+=.1),t===`breaker-lance`&&(e.attack+=18,e.pen+=.18),t===`wither-blade`&&(e.attack+=8),t===`wither-edge`&&(e.attack+=16),t===`drift-soles`&&(e.moveSpeed+=.2,e.maxHp+=60)}refreshStats(e){let t=e.hp/e.stats.maxHp;e.stats=this.computeStats(e.fighterId,e.level,e.items,e.shop,e.stacks),e.hp=Math.min(e.stats.maxHp,Math.max(1,t*e.stats.maxHp))}spawnCamps(){for(let e of h2.camps){let t=t9(e.kind);t.position.set(e.x,Eb(e.x,e.z),e.z),t.scale.setScalar(1);let n=new G(new pd(1.15,1.38,20),new W({color:e.kind===`crimson`?0xff6a4a:e.kind===`azure`?7001343:0xffe08a,transparent:!0,opacity:.55,depthWrite:!1,side:2}));n.name=`camp-beacon`,n.rotation.x=-Math.PI/2,n.position.y=.05,t.add(n),this.scene.add(t);let r=e.kind===`shards`?220:280;this.camps.push({id:e.id,kind:e.kind,pos:{x:e.x,z:e.z},hp:r,maxHp:r,alive:!0,respawn:0,model:t,home:{x:e.x,z:e.z},engaged:!1,leash:0})}}spawnBosses(){this.bosses.push({id:`drake`,kind:`drake`,pos:{...h2.drake},hp:900,maxHp:900,alive:!1,spawnAt:120,respawn:0,attackCd:0,model:null,home:{...h2.drake},engaged:!1,leash:0},{id:`titan`,kind:`titan`,pos:{...h2.titan},hp:1100,maxHp:1100,alive:!1,spawnAt:70,respawn:0,attackCd:0,model:null,home:{...h2.titan},engaged:!1,leash:0},{id:`apex`,kind:`apex`,pos:{...h2.apex},hp:1400,maxHp:1400,alive:!1,spawnAt:240,respawn:0,attackCd:0,model:null,home:{...h2.apex},engaged:!1,leash:0})}barVisible(e,t){return Math.hypot(this.camera.position.x-e.position.x,this.camera.position.z-e.position.z)>t?!1:(this.hpProbe.copy(e.position).project(this.camera),this.hpProbe.z<1&&Math.abs(this.hpProbe.x)<.46&&this.hpProbe.y<.4&&this.hpProbe.y>-.55)}makeHpSprite(e=1.45,t=.16,n=!1){let r=document.createElement(`canvas`);r.width=128,r.height=n?28:16;let i=new Ss(new cs({map:new vu(r),depthTest:!1}));return i.scale.set(e,t,1),i.userData.canvas=r,i}makeLaser(e){let t=new G(new Tu(.022,.022,1,6),new W({color:e===`blue`?0xd7f6ff:0xffd0d6,transparent:!0,opacity:.22,depthWrite:!1})),n=new G(new Tu(.04,.04,1,6),new W({color:e===`blue`?8050687:0xff5d6c,transparent:!0,opacity:.04,blending:2,depthWrite:!1}));return n.name=`laser-glow`,t.add(n),t.visible=!1,t.name=`turret-laser`,this.scene.add(t),t}paintHp(e,t,n,r=-1){let i=e.userData.canvas,a=i.getContext(`2d`);if(!a)return;let o=i.width,s=i.height,c=r>=0?16:s;if(a.clearRect(0,0,o,s),a.fillStyle=`#10141c`,a.fillRect(0,0,o,c),a.fillStyle=n===`blue`?`#4dff9a`:`#ff6b78`,a.fillRect(2,2,Math.max(0,(o-4)*C2(t,0,1)),c-4),r>=0)for(let e=0;e<3;e++)a.beginPath(),a.fillStyle=e<r?`#ffe08a`:`rgba(255,255,255,0.22)`,a.arc(46+e*18,22,3.2,0,Math.PI*2),a.fill();let l=e.material.map;l&&(l.needsUpdate=!0)}loop=()=>{if(!this.running)return;if(this.manualClock){this.render(),requestAnimationFrame(this.loop);return}this.timer.update();let e=Math.min(.08,this.timer.getDelta());this.lastDt=e,this.fpsFrames+=1;let t=performance.now();this.fpsStamp||=t,t-this.fpsStamp>=500&&(this.fps=this.fpsFrames/((t-this.fpsStamp)/1e3),this.fpsFrames=0,this.fpsStamp=t,iS(this.renderer,this.quality)),this.hitStop>0?(this.hitStop=Math.max(0,this.hitStop-e),this.input.tick(),this.updateFx(e),this.arenaAnimate?.(this.time,e)):this.ended?this.poseFinale(e):this.update(e),this.render(),requestAnimationFrame(this.loop)};update(e){this.time+=e,this.loadout.mode!==`practice`&&(this.timeLeft-=e),this.input.tick(),this.input.consumeShop()&&this.hud.toggleShop(),this.input.consumeRecall()&&this.startRecall(this.player),this.botSim||this.handlePlayer(e),this.updateTelegraph(e),this.updateCameraIntent(),this.refreshTurretTargets();for(let t of this.fighters){if(!t.isPlayer||this.botSim){let n=t.pos.x,r=t.pos.z;this.updateAi(t,e),this.unstickBot(t,e),Math.hypot(t.pos.x-n,t.pos.z-r)<.001&&this.drive(t,0,0,e)}this.updateFighter(t,e)}this.updateMinions(e),this.updateStructures(e),this.updateCamps(e),this.updateBosses(e),this.updateProjectiles(e),this.updateZones(e),this.updateFx(e),this.vfx?.update(e),this.arenaAnimate?.(this.time,e),this.waveTimer-=e,this.waveTimer<=0&&(this.spawnWave(),this.waveTimer=20);let t=this.bosses.some(e=>e.alive&&e.engaged&&Z(e.pos,this.player.pos)<16);this.sfx.boss(t),this.announceObjectives(),this.player.level>=8&&this.player.shop.some(e=>e.id===`wayfarer-charm`)&&this.refreshStats(this.player),this.checkEnd(),this.syncHud(),this.time>=8&&this.hud.hideGoal()}handlePlayer(e){let t=this.player;if(!t.alive)return;let n=this.currentAim(),r=this.cameraMove(this.input.state.moveX,this.input.state.moveZ),i=r.x,a=r.z,o=Math.hypot(this.input.state.moveX,this.input.state.moveZ)>.08;if(o)t.moveTarget=null,this.cancelRecall(t),this.drive(t,i,a,e);else if(this.input.consumeRightClick()){let e=this.pointerWorld();e&&(t.moveTarget=e,this.cancelRecall(t))}if(t.moveTarget&&!o){if(Z(t.pos,t.moveTarget)<.28)t.moveTarget=null,this.drive(t,0,0,e);else{let n=_T(t.pos,t.moveTarget),r=w2(n.x-t.pos.x,n.z-t.pos.z);this.cancelRecall(t),this.drive(t,r.x,r.z,e)}}else o||this.drive(t,0,0,e);this.input.state.aiming&&(this.telegraphSlot=this.input.state.aiming,this.telegraphAim=n,this.telegraphT=.2);let s=X[t.fighterId].range+(t.overdrive>0?1.6:0),c=s+3.6,l=this.input.consumeAttack(),u=this.input.consumePrimaryPress();if(!this.input.touchMode&&u){let e=this.pickEnemyAtPointer();e&&(this.input.cancelPan(),this.input.setMouseAttack(!0),t.attackTarget=e.id,t.atkBuf=!0)}let d=this.input.state.attackHeld;(l||d)&&(t.attackCd>0||t.windup>0)&&(t.atkBuf=!0);let f=d||t.atkBuf;if(f||t.attackTarget){let n=t.attackTarget?this.findTarget(t.attackTarget):null,r=!!n?.alive&&Z(t.pos,n.pos)<=c;if(!r&&f?(n=(!this.input.touchMode&&(l||u)?this.pickEnemyAtPointer():null)??this.preferredCombatTarget(t,c)??this.nearestAttackTarget(t,c),t.attackTarget=n?.id??null):r||(n=null,t.attackTarget=null),n?.alive&&f){let r=Z(t.pos,n.pos);r<=s+.85?this.basicAttack(t,n)&&(t.atkBuf=!1):r<=c&&!o&&this.seek(t,n.pos,e)}else f&&(t.attackTarget=null,this.whiffAttack(t),t.attackCd>0&&(t.atkBuf=!1))}let p=this.input.consumeAimRelease()??this.input.consumeSkill();p&&(t.bufferSkill=p,t.bufferSkillT=.28,this.telegraphSlot=p,this.telegraphAim=n,this.telegraphT=.42),t.bufferSkillT=Math.max(0,t.bufferSkillT-e),t.bufferSkill&&t.bufferSkillT>0?this.cast(t,t.bufferSkill,this.currentAim())&&(t.bufferSkill=null,t.bufferSkillT=0):t.bufferSkillT<=0&&(t.bufferSkill=null)}currentAim(){let e=this.player;if(this.input.state.aiming&&this.input.state.aimDragged){this.camera.getWorldDirection(this.aimForward),this.aimRight.crossVectors(this.aimForward,this.camera.up).normalize(),this.aimForward.y=0,this.aimForward.normalize();let t=this.aimRight,n=this.aimForward,r=this.input.state.aimDX,i=this.input.state.aimDY,a=w2(t.x*r+n.x*-i,t.z*r+n.z*-i),o=X[e.fighterId].range+5.5;return{x:e.pos.x+a.x*o,z:e.pos.z+a.z*o}}let t=e.attackTarget?this.findTarget(e.attackTarget):null,n=X[e.fighterId].range+6;if(t?.alive&&Z(e.pos,t.pos)<=n)return{...t.pos};let r=this.nearestEnemy(e,n)??this.nearestAttackTarget(e,n);if(r)return{...r.pos};if(!this.input.touchMode&&!this.input.state.aiming){let e=this.pointerWorld();if(e)return e}return{x:e.pos.x+Math.sin(e.facing)*4,z:e.pos.z+Math.cos(e.facing)*4}}preferredCombatTarget(e,t){let n=this.fighters.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<=t);if(n.length){n.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let t=n[0];return{id:t.id,pos:t.pos,alive:!0,team:t.team,hp:t.hp,maxHp:t.stats.maxHp}}let r=this.minions.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<=t);if(r.length){r.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let t=r[0];return{id:t.id,pos:t.pos,alive:!0,team:t.team,hp:t.hp,maxHp:t.maxHp}}let i=this.structures.filter(n=>n.alive&&n.team!==e.team&&this.structureVulnerable(n)&&Z(n.pos,e.pos)<=t+1.2);if(!i.length)return null;i.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let a=i[0];return{id:a.id,pos:a.pos,alive:!0,team:a.team,hp:a.hp,maxHp:a.maxHp}}nearestAttackTarget(e,t){let n=null,r=t,i=(t,i,a,o,s,c=!1)=>{let l=Z(e.pos,i);l>r||(r=l,n={id:t,pos:i,alive:!0,team:a,hp:o,maxHp:s,neutral:c})};for(let t of this.fighters)t.alive&&t.team!==e.team&&i(t.id,t.pos,t.team,t.hp,t.stats.maxHp);for(let t of this.minions)t.alive&&t.team!==e.team&&i(t.id,t.pos,t.team,t.hp,t.maxHp);for(let t of this.structures)t.alive&&t.team!==e.team&&this.structureVulnerable(t)&&i(t.id,t.pos,t.team,t.hp,t.maxHp);return n}smartTarget(e,t){let n=this.fighters.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<=t);if(n.length){n.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let t=n[0];return{id:t.id,pos:t.pos,alive:!0,team:t.team,hp:t.hp,maxHp:t.stats.maxHp}}let r=this.structures.filter(n=>n.alive&&n.team!==e.team&&this.structureVulnerable(n)&&Z(n.pos,e.pos)<=t+1.2);if(r.length){r.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let t=r[0];return{id:t.id,pos:t.pos,alive:!0,team:t.team,hp:t.hp,maxHp:t.maxHp}}let i=this.minions.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<=t);if(i.length){i.sort((t,n)=>t.hp-n.hp||Z(t.pos,e.pos)-Z(n.pos,e.pos));let t=i[0];return{id:t.id,pos:t.pos,alive:!0,team:t.team,hp:t.hp,maxHp:t.maxHp}}let a=[...this.camps.filter(n=>n.alive&&Z(n.pos,e.pos)<=t),...this.bosses.filter(n=>n.alive&&Z(n.pos,e.pos)<=t)];if(!a.length)return null;a.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos));let o=a[0];return{id:o.id,pos:o.pos,alive:!0,team:`neutral`,hp:o.hp,maxHp:o.maxHp,neutral:!0}}startRecall(e){!e.alive||e.recall>0||yw(e.team,e.pos)||(e.recall=4,e.moveTarget=null,e.attackTarget=null,this.cancelWindup(e),e.isPlayer&&(this.sfx.recall(),this.hud.feed(`Recalling to the spawn circle`)))}cancelRecall(e){e.recall<=0||(e.recall=0,e.isPlayer&&this.hud.feed(`Recall interrupted`))}cancelWindup(e){e.windup<=0||(e.windup=0,e.windupId=null,e.attackCd=0)}laneExit(e){return E2(f2[e.lane===`jungle`?`mid`:e.lane],e.team===`blue`?.14:.86)}botBuy(e){if(!e.isPlayer&&yw(e.team,e.pos))for(let t=0;t<3;t++){let t=this.nextRecommended(e);if(!t||!this.purchase(e,t))return}}nextRecommended(e){let t=X[e.fighterId].role;for(let n of Ty(t)){let t=wy(n);if(!t)continue;let r=e.shop.find(e=>wy(e.id)?.line===t.line);if(!r)return n;let i=wy(r.id);if(i?.next)return i.next}return e.vials<1&&e.gold>=50?`glow-vial`:null}nearAssignedLane(e,t,n){if(e.lane===`jungle`)return!0;let r=1/0;for(let n of f2[e.lane])r=Math.min(r,Z(n,t));return r<=n}laneWave(e,t){let n=e.lane===`jungle`?`mid`:e.lane,r=this.minions.filter(r=>r.alive&&r.team!==e.team&&(e.lane===`jungle`||r.lane===n)&&Z(r.pos,e.pos)<=t);return r.length?(r.sort((t,n)=>t.hp-n.hp||Z(t.pos,e.pos)-Z(n.pos,e.pos)),r[0]):null}fightBot(e,t,n){this.faceToward(e,t.pos,n),Z(e.pos,t.pos)>this.targetReach(e,t,.35)?this.seek(e,t.pos,n):this.basicAttack(e,t)}updateAi(e,t){if(!e.alive)return;let n=vw(e.team),r=this.structures.find(t=>t.alive&&t.tier!==`nexus`&&t.team!==e.team&&(t.targetId===e.id||t.aggroId===e.id)&&Z(t.pos,e.pos)<t.range+1.8)??(this.time-e.lastTurretHit<.5?this.threateningTurret(e):null);if(r){let n=e.pos.x-r.pos.x,i=e.pos.z-r.pos.z,a=Math.hypot(n,i)||1;this.seek(e,{x:r.pos.x+n/a*(r.range+3.2),z:r.pos.z+i/a*(r.range+3.2)},t);return}let i=this.threateningTurret(e),a=i?this.alliedMinionNear(e.team,i.pos,i.range):!1;if(e.hp<e.stats.maxHp*.36||i&&!a){this.seek(e,n,t);return}let o=this.nextObjective(e);if(o&&o.tier!==`nexus`&&Z(e.pos,o.pos)<o.range+1.4&&!this.alliedMinionNear(e.team,o.pos,o.range)){let r=this.leadMinion(e.team,e.lane===`jungle`?`mid`:e.lane);this.seek(e,r?.pos??n,t);return}if(yw(e.team,e.pos)){if(this.botBuy(e),e.hp<e.stats.maxHp*.92)return;this.seek(e,this.laneExit(e),t);return}let s=this.nextRecommended(e),c=s?wy(s)?.cost??9999:9999;if(e.gold>=c&&e.hp>e.stats.maxHp*.62&&!this.nearestEnemy(e,10)){this.seek(e,n,t);return}let l=this.defendTarget(e);if(l&&this.nearAssignedLane(e,l.pos,16)){this.fightBot(e,l,t);return}let u=this.nearestEnemy(e,9.5),d=!!u&&this.structures.some(t=>t.alive&&t.tier!==`nexus`&&t.team!==e.team&&Z(t.pos,u.pos)<t.range);if(u&&!d&&this.nearAssignedLane(e,u.pos,14)&&e.hp>e.stats.maxHp*.42&&(!i||a)){this.fightBot(e,u,t),Math.random()<.03&&this.cast(e,`Q`,u.pos),e.hp<e.stats.maxHp*.55&&Math.random()<.02&&this.cast(e,`E`,u.pos),Math.random()<.016&&this.cast(e,`W`,u.pos),e.level>=5&&Math.random()<.012&&this.cast(e,`R`,u.pos);return}let f=this.nextObjective(e);if(f?.tier===`nexus`){let n=e.team===`blue`?`red`:`blue`,r=e.lane===`jungle`?`mid`:e.lane;if(this.laneCoreOpen(n,r)){let i=this.coreStand(n,r,1);Z(e.pos,f.pos)>this.targetReach(e,f,.55)?this.seek(e,i,t):(this.basicAttack(e,f),Math.random()<.1&&this.cast(e,`Q`,f.pos));return}}else if(f&&this.alliedMinionNear(e.team,f.pos,f.range)){Z(e.pos,f.pos)>this.targetReach(e,f,.6)?this.seek(e,f.pos,t):(this.basicAttack(e,f),Math.random()<.08&&this.cast(e,`Q`,f.pos));return}let p=this.laneWave(e,16);if(p){this.fightBot(e,p,t);return}let m=this.bosses.find(e=>e.alive&&e.kind===`titan`),h=!this.minions.some(t=>t.alive&&t.team!==e.team&&t.lane===(e.lane===`jungle`?`mid`:e.lane)&&Z(t.pos,e.pos)<18);if(m&&e.hp>e.stats.maxHp*.48&&(e.lane===`jungle`||e.lane===`mid`||h)){Z(e.pos,m.pos)>X[e.fighterId].range+.4?this.seek(e,m.pos,t):this.basicAttack(e,{id:m.id,pos:m.pos,alive:!0,team:`neutral`});return}let g=this.bosses.find(t=>t.alive&&(t.kind===`drake`||t.kind===`apex`)&&Z(t.pos,e.pos)<42&&e.hp>e.stats.maxHp*.5);if(g&&(e.lane===`jungle`||e.lane===`mid`||this.time>150)){Z(e.pos,g.pos)>X[e.fighterId].range+.4?this.seek(e,g.pos,t):this.basicAttack(e,{id:g.id,pos:g.pos,alive:!0,team:`neutral`});return}if(e.lane===`jungle`){let n=this.camps.find(t=>t.alive&&Z(t.pos,e.pos)<28);if(n){Z(e.pos,n.pos)>2.4?this.seek(e,n.pos,t):this.basicAttack(e,{id:n.id,pos:n.pos,alive:!0,team:e.team===`blue`?`red`:`blue`});return}}let _=e.lane===`jungle`?`mid`:e.lane,v=this.leadMinion(e.team,_);if(v){this.seek(e,v.pos,t);return}let y=e.team===`blue`?.36:.64;this.seek(e,E2(f2[_],y),t)}unstickBot(e,t){if(!e.alive||e.recall>0||e.windup>0||yw(e.team,e.pos))return;let n=this.botAnchor.get(e.id)??{x:e.pos.x,z:e.pos.z,still:0,flips:0};if(Math.hypot(e.pos.x-n.x,e.pos.z-n.z)>.55){n.x=e.pos.x,n.z=e.pos.z,n.still=0,this.botAnchor.set(e.id,n);return}if(n.still+=t,this.botAnchor.set(e.id,n),n.still<1.25)return;let r=X[e.fighterId].range+.45;if(this.fighters.some(t=>t.alive&&t.team!==e.team&&Z(t.pos,e.pos)<=r)||this.minions.some(t=>t.alive&&t.team!==e.team&&Z(t.pos,e.pos)<=r)){n.still=.35;return}n.flips+=1,n.still=.15;let i=e.lane===`jungle`?`mid`:e.lane,a=e.team===`blue`?Math.min(.7,.3+n.flips*.03):Math.max(.3,.7-n.flips*.03),o=E2(f2[i],a),s=w2(o.x-e.pos.x,o.z-e.pos.z),c=n.flips%2==0?1:-1;this.seek(e,{x:e.pos.x+s.x*3.4-s.z*c*2.6,z:e.pos.z+s.z*3.4+s.x*c*2.6},t)}threateningTurret(e){return this.structures.find(t=>t.alive&&t.tier!==`nexus`&&t.team!==e.team&&Z(t.pos,e.pos)<t.range+.4)??null}alliedMinionNear(e,t,n){return this.minions.some(r=>r.alive&&r.team===e&&Z(r.pos,t)<n)}leadMinion(e,t){let n=this.minions.filter(n=>n.alive&&n.team===e&&n.lane===t);return n.length?(n.sort((t,n)=>e===`blue`?n.t-t.t:t.t-n.t),n[0]):null}nextObjective(e){let t=e.team===`blue`?`red`:`blue`,n=e.lane===`jungle`?`mid`:e.lane,r=this.structures.filter(e=>e.alive&&e.team===t&&e.lane===n&&this.structureVulnerable(e)).sort((e,t)=>(e.tier===`outer`?0:1)-(t.tier===`outer`?0:1));return r[0]?r[0]:this.structures.find(e=>e.alive&&e.team===t&&e.tier===`nexus`&&this.structureVulnerable(e))??null}defendTarget(e){let t=this.structures.find(t=>t.team===e.team&&t.tier===`nexus`);if(!t)return null;let n=this.fighters.find(n=>n.alive&&n.team!==e.team&&Z(n.pos,t.pos)<14)??this.minions.find(n=>n.alive&&n.team!==e.team&&Z(n.pos,t.pos)<12);if(n)return n;let r=this.structures.find(t=>t.alive&&t.team===e.team&&t.tier!==`nexus`&&this.fighters.some(n=>n.alive&&n.team!==e.team&&Z(n.pos,t.pos)<8));if(r&&Z(e.pos,r.pos)<22){let t=this.fighters.find(t=>t.alive&&t.team!==e.team&&Z(t.pos,r.pos)<9);if(t)return t}return null}updateFighter(e,t){if(!e.alive){e.respawn-=t;let n=e.respawn>4+e.level-3.4;e.model.visible=n,e.model.userData.dead=!0,e.hpSprite.visible=!1,n&&y7(e.model,this.time,!1,!1,t),e.respawn<=0&&this.revive(e);return}e.model.visible=!0,e.model.userData.dead=!1;for(let n of wT)e.cds[n]=Math.max(0,e.cds[n]-t);e.attackCd=Math.max(0,e.attackCd-t),e.combatTimer=Math.max(0,e.combatTimer-t),e.overdrive=Math.max(0,e.overdrive-t),e.parry=Math.max(0,e.parry-t),e.speedBuff=Math.max(0,e.speedBuff-t),e.slow=Math.max(0,e.slow-t),e.grounded=Math.max(0,e.grounded-t),e.unstoppable=Math.max(0,e.unstoppable-t),e.crimson=Math.max(0,e.crimson-t),e.azure=Math.max(0,e.azure-t),e.siege=Math.max(0,e.siege-t),e.apex=Math.max(0,e.apex-t),e.afterTimer=Math.max(0,e.afterTimer-t),e.seedCd=Math.max(0,e.seedCd-t),e.barrierCd=Math.max(0,e.barrierCd-t),e.ki=Math.min(e.maxKi,e.ki+(8+(e.azure>0?8:0))*t);let n=e.stats.hpRegen,r=yw(e.team,e.pos);e.alive&&(e.gold+=2*t,e.goldEarned+=2*t),r?(n+=e.stats.maxHp*.25,e.ki=Math.min(e.maxKi,e.ki+42*t),e.shield=Math.max(e.shield,Math.min(240,e.stats.maxHp*.35)),e.wasInSpawn=!0,e.baseWard=0):e.wasInSpawn?(e.wasInSpawn=!1,e.baseWard=+!!bw(e.team,e.pos),e.isPlayer&&(this.undoBuy=null)):e.baseWard>0&&!bw(e.team,e.pos)&&(e.baseWard=0);let i=e.model.getObjectByName(`base-ward`);i&&(i.visible=e.baseWard>0);let a=e.model.getObjectByName(`spawn-shield`);a&&(a.visible=e.alive&&(r||e.baseWard>0)),e.isPlayer&&r&&e.hp<e.stats.maxHp-1&&(this.healChime-=t,this.healChime<=0&&(this.healChime=1.6,this.sfx.heal(),this.vfx?.heal(e.model)));let o=e.team===`blue`?`red`:`blue`;e.fountainBurn=Math.max(0,e.fountainBurn-t),yw(o,e.pos)&&e.fountainBurn<=0&&(e.fountainBurn=.38,this.hurt(e.id,72,null,!1,o)),e.hp=Math.min(e.stats.maxHp,e.hp+n*t),e.hitFlash=Math.max(0,e.hitFlash-t),e.hitReact=Math.max(0,e.hitReact-t),e.recall>0&&(e.recall-=t,e.vx=n4(e.vx,0,18,t),e.vz=n4(e.vz,0,18,t),e.recall<=0&&(this.placeInSpawn(e),this.burst(e.pos,8050687,2.4),e.isPlayer&&this.hud.feed(`Returned to the spawn circle`))),e.windup>0&&(e.windup-=t,e.windup<=0&&this.releaseAttack(e)),e.castLeft>0&&(e.castLeft=Math.max(0,e.castLeft-t),e.castRelease-=t,e.pendingSlot&&e.castRelease<=0&&this.releaseCast(e),e.castLeft<=0&&(e.castClip=null,e.castSlot=null)),e.alive||(e.pendingSlot=null,e.castClip=null,e.castSlot=null,e.castLeft=0),e.items.includes(`titan-plating`)&&e.combatTimer<=0&&e.shield<e.stats.maxHp*.12&&(e.shield=e.stats.maxHp*.12),e.items.includes(`vitality-seed`)&&e.hp<e.stats.maxHp*.25&&e.seedCd<=0&&(e.hp=Math.min(e.stats.maxHp,e.hp+e.stats.maxHp*.18),e.seedCd=28),e.shop.some(e=>e.id===`guard-aegis`)&&e.hp<e.stats.maxHp*.4&&e.aegisCd<=0&&(e.shield=Math.max(e.shield,e.stats.maxHp*.12),e.aegisCd=45),e.aegisCd=Math.max(0,e.aegisCd-t),e.beaconReady=Math.max(0,e.beaconReady-t),e.shop.some(e=>e.id===`vital-heart`)&&e.combatTimer<=0&&(e.hp=Math.min(e.stats.maxHp,e.hp+e.stats.maxHp*.005*t)),e.vialT>0&&(e.vialT-=t,e.hp=Math.min(e.stats.maxHp,e.hp+e.stats.maxHp*.15/8*t)),e.dropT>0&&(e.dropT-=t,e.ki=Math.min(e.maxKi,e.ki+e.maxKi*.4/6*t)),e.vials>0&&e.hp<e.stats.maxHp*.35&&e.vialT<=0&&(--e.vials,e.vialT=8),e.drops>0&&e.ki<e.maxKi*.25&&e.dropT<=0&&(--e.drops,e.dropT=6);let s=e.model.userData.px??e.pos.x,c=e.model.userData.pz??e.pos.z,l=Math.hypot(e.vx,e.vz)>.45||Math.hypot(e.pos.x-s,e.pos.z-c)>.012,u=e.model.userData.prevYaw??e.facing,d=e.facing-u;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;if(e.model.userData.prevYaw=e.facing,e.model.userData.px=e.pos.x,e.model.userData.pz=e.pos.z,e.model.userData.moveSpeed=Math.hypot(e.vx,e.vz),e.model.userData.turnRate=t>1e-4?d/t:0,typeof e.model.userData.holdAttack==`number`)e.model.userData.attackT=e.model.userData.holdAttack;else{let n=Math.max(0,(e.model.userData.attackT??0)-t),r=e.windup<=0&&n>0&&Math.hypot(e.vx,e.vz)>.55;e.model.userData.attackT=r?0:n}e.model.userData.burstT=Math.max(0,(e.model.userData.burstT??0)-t),e.model.userData.burst=(e.model.userData.burstT??0)>0,e.model.userData.hit=e.hitReact>0,e.model.userData.hitSerial=e.hitSerial,e.model.userData.castSerial=e.castSerial,e.model.userData.attackSerial=e.attackSerial,e.model.userData.castSlot=e.castClip&&e.castLeft>0?e.castSlot:null;let f=(e.model.userData.attackT??0)>0?yC(e.fighterId,X[e.fighterId].ranged).duration:0;if(e.model.userData.actionWindow=e.castClip&&e.castLeft>0?e.castDur:f,e.castClip&&e.castLeft>0)e.model.userData.clip=e.castClip,e.model.userData.clipPhase=1-e.castLeft/Math.max(.05,e.castDur);else if((e.model.userData.attackT??0)>0){let t=yC(e.fighterId,X[e.fighterId].ranged);e.model.userData.clip=t.id,e.model.userData.clipPhase=1-Math.min(1,(e.model.userData.attackT??0)/t.duration)}else e.model.userData.clip=null,e.model.userData.clipPhase=0;let p=Eb(e.pos.x,e.pos.z);e.model.position.set(e.pos.x,p,e.pos.z),e.model.rotation.y=t4(e.model.rotation.y,e.facing,1-Math.exp(-16*t)),y7(e.model,this.time,l,(e.model.userData.attackT??0)>0,t),e.hpSprite.position.set(e.pos.x,p+xy(e.fighterId,ET(e.level))+.14,e.pos.z),this.paintHp(e.hpSprite,e.hp/e.stats.maxHp,e.team,e.attackCount%3),e.hpSprite.visible=this.barVisible(e.hpSprite,e.isPlayer?80:36),e.chargeBeam>0&&(e.chargeBeam-=t,e.chargeBeam<=0&&this.fireHelios(e))}moveSpeedOf(e){let t=e.stats.moveSpeed;return(e.speedBuff>0||e.parry>0)&&(t*=1.25),e.slow>0&&(t*=.55),e.items.includes(`zephyr-boots`)&&e.combatTimer<=0&&(t*=1.12),e.overdrive>0&&(t*=1.15),t*=1+this.drakeStacks[e.team]*.04}cameraMove(e,t){let n=this.lookSmooth.x-this.camera.position.x,r=this.lookSmooth.z-this.camera.position.z,i=Math.hypot(n,r);if(i<1e-4)return{x:e,z:t};let a=n/i,o=r/i,s=-o*e+a*-t,c=a*e+o*-t,l=Math.hypot(s,c);return l>1?{x:s/l,z:c/l}:{x:s,z:c}}drive(e,t,n,r){if(e.recall>0){e.vx=n4(e.vx,0,16,r),e.vz=n4(e.vz,0,16,r);return}if(e.grounded>0&&e.unstoppable<=0){e.vx=n4(e.vx,0,20,r),e.vz=n4(e.vz,0,20,r);return}let i=Math.hypot(t,n),a=this.moveSpeedOf(e),o=i>.08,s=o?t/i*a:0,c=o?n/i*a:0,l=i>.08?36:22;if(e.vx=n4(e.vx,s,l,r),e.vz=n4(e.vz,c,l,r),Math.hypot(e.vx,e.vz)<.04&&i<=.08){e.vx=0,e.vz=0;return}let u=e.pos.x,d=e.pos.z;iT(e.pos,e.vx*r,e.vz*r,tw,!0);let f=e.pos.x-u,p=e.pos.z-d;r>1e-4&&(e.vx=f/r,e.vz=p/r),Math.hypot(e.vx,e.vz)>.35&&(e.facing=t4(e.facing,Math.atan2(e.vx,e.vz),1-Math.exp(-22*r)))}seek(e,t,n){let r=_T(e.pos,t),i=w2(r.x-e.pos.x,r.z-e.pos.z);this.faceToward(e,r,n),this.drive(e,i.x,i.z,n)}faceToward(e,t,n){e.facing=t4(e.facing,T2(e.pos,t),1-Math.exp(-12*n))}whiffAttack(e){if(!e.alive||e.recall>0||e.windup>0||e.attackCd>0)return;e.baseWard=0,e.attackCd=1/Math.max(.4,e.stats.attackSpeed*(e.overdrive>0?1.25:1)),e.combatTimer=2.2,e.model.userData.attackT=yC(e.fighterId,X[e.fighterId].ranged).duration,e.attackSerial+=1;let t={x:Math.sin(e.facing),z:Math.cos(e.facing)};iT(e.pos,t.x*.28,t.z*.28,tw,!0);let n={x:e.pos.x+t.x*1.35,z:e.pos.z+t.z*1.35};this.slashArc(e,!1),this.burst(n,X[e.fighterId].accent,1.15),X[e.fighterId].ranged&&this.spawnProjectile(e,n,0,X[e.fighterId].accent,!1,null,20),e.isPlayer&&this.sfx.attack()}basicAttack(e,t){if(!e.alive||!t.alive||e.recall>0||e.windup>0)return!1;if(e.attackCd>0)return e.isPlayer&&(e.atkBuf=!0),!1;e.baseWard=0;let n=this.targetReach(e,t,.35);if(Z(e.pos,t.pos)>n)return!1;e.attackCd=1/Math.max(.4,e.stats.attackSpeed*(e.overdrive>0?1.25:1));let r=yC(e.fighterId,X[e.fighterId].ranged);return e.windup=r.release,e.windupId=t.id,e.combatTimer=4,e.facing=T2(e.pos,t.pos),e.model.userData.attackT=r.duration,e.attackSerial+=1,e.model.userData.strikeSide=e.attackCount%2==0?1:-1,e.model.userData.boosted=(e.attackCount+1)%3==0,this.cancelRecall(e),!0}releaseAttack(e){let t=e.windupId?this.findTarget(e.windupId):null;if(e.windupId=null,!t?.alive||!e.alive)return;let n=this.targetReach(e,t,1.15);if(Z(e.pos,t.pos)>n)return;e.attackCount+=1;let r=e.attackCount%3==0,i=Math.random()<e.stats.crit;e.facing=T2(e.pos,t.pos);let a=e.stats.attack*(.92+Math.random()*.16);if(i&&(a*=e.shop.some(e=>e.id===`keen-crescent`)?1.9:1.7),r&&(a*=1.35),(e.fighterId===`roku`||e.fighterId===`titanus`||e.fighterId===`gloom`)&&e.hp<e.stats.maxHp*.5&&(a*=1.18),e.fighterId===`draven`&&(e.hp=Math.min(e.stats.maxHp,e.hp+a*.12)),e.fighterId===`jax`&&r&&this.aoe(e,e.pos,2.6,e.stats.attack*.4,!1),e.crimson>0&&(a*=1.16),e.beaconReady>0&&(a+=e.stats.kiPower*.4,e.beaconReady=0),e.shop.some(e=>e.id===`nova-gauntlets`)&&r&&this.aoe(e,t.pos,2.8,e.stats.attack*.3,!1),a*=1+this.drakeStacks[e.team]*.05,e.model.userData.boosted=r,e.model.userData.attackT=Math.max(.12,yC(e.fighterId,X[e.fighterId].ranged).duration-yC(e.fighterId,X[e.fighterId].ranged).release),this.slashArc(e,r),X[e.fighterId].ranged||e.overdrive>0?this.spawnProjectile(e,t.pos,a,r||i?0xffe7a8:X[e.fighterId].accent,!1,t.id,void 0,r||i):this.hurt(t.id,a,e,!1,void 0,r||i),r&&(this.applySlow(t.id,.55),this.impactBits(t.pos,0xffe7a8),this.burst(t.pos,X[e.fighterId].accent,1.35),e.isPlayer&&this.sfx.boost(),e.isPlayer||this.fighters.some(e=>e.id===t.id&&e.isPlayer))&&(this.hitStop=Math.max(this.hitStop,.04)),e.items.includes(`kinetic-gauntlet`)){let n=this.findTarget(t.id);n&&this.hurt(t.id,n.maxHp*.02,e,!1)}e.fighterId===`voltrix`&&e.attackCount%3==0&&(e.speedBuff=2,this.aoe(e,e.pos,3.2,e.stats.attack*.55,!1),this.burst(e.pos,0xffe14a,3.2),e.isPlayer&&this.sfx.skill()),e.items.includes(`hyper-scarf`)&&e.attackCount%3==0&&(e.speedBuff=Math.max(e.speedBuff,1.6)),e.crimson>0&&this.hurt(t.id,8,e,!1),e.isPlayer&&this.sfx.attack()}cast(e,t,n){if(!e.alive)return!1;if(e.recall>0&&this.cancelRecall(e),e.cds[t]>0)return e.isPlayer&&e.cds[t]<=.15&&(e.bufferSkill=t,e.bufferSkillT=.15),!1;let r=X[e.fighterId].skills[t];if(e.ki<r.ki)return!1;e.baseWard=0,e.ki-=r.ki;let i=e.stats.cdr+(e.azure>0?.18:0);e.cds[t]=r.cooldown*(1-C2(i,0,.4)),e.combatTimer=4;let a=e.isPlayer&&this.input.state.aimDragged?null:this.preferredCombatTarget(e,X[e.fighterId].range+4.5);a&&(n={...a.pos}),e.facing=T2(e.pos,n),e.isPlayer&&(this.telegraphSlot=t,this.telegraphAim={...n},this.telegraphT=.36);let o=function(e,t){return _C[vC[e][t]]}(e.fighterId,t);e.castClip=o.id,e.castSlot=t,e.castSerial+=1,e.castDur=o.duration,e.castLeft=o.duration,e.castRelease=o.release,e.model.userData.attackT=0;let s=e.empowered;e.fighterId===`kaelo`&&(e.kiMeter=Math.min(100,e.kiMeter+28),e.kiMeter>=100?(e.empowered=!0,e.kiMeter=0):s&&(e.empowered=!1));let c=function(e,t){return t===`R`?e>=5?Math.min(4,2+Math.floor((e-5)/2)):1:Math.min(5,1+Math.floor((e-1)/2))}(e.level,t),l=t===`R`&&e.level>=5?1.35:1,u=(e.stats.kiPower+e.stats.attack*.35)*e.stats.skillAmp*(s?1.28:1)*(1+(c-1)*.12)*l;return e.shop.some(e=>e.id===`ki-beacon`)&&(e.beaconReady=4),e.isPlayer&&this.sfx.skill(),e.pendingSlot=t,e.pendingAim={...n},e.pendingPower=u,e.pendingEmp=s,this.cancelRecall(e),!0}releaseCast(e){let t=e.pendingSlot,n=e.pendingAim,r=e.pendingPower,i=e.pendingEmp;if(e.pendingSlot=null,e.pendingAim=null,!t||!n||!e.alive)return;e.model.userData.burst=!0,e.model.userData.burstT=t===`R`?1.15:.72,this.burst(e.pos,X[e.fighterId].accent,1.15);let a=w2(n.x-e.pos.x,n.z-e.pos.z);t===`R`?this.vfx?.groundRing({x:n.x,y:Eb(n.x,n.z),z:n.z},0xffd36a,{radius:2.2,life:.28}):this.vfx?.slashArc({x:e.pos.x,y:Eb(e.pos.x,e.pos.z),z:e.pos.z},a,X[e.fighterId].accent,{size:1.5}),this.skillHitAoe=!1;let o=X[e.fighterId].kit;o===`voltrix`?this.castVoltrix(e,t,n,r):o===`kaelo`?this.castKaelo(e,t,n,r,i):o===`zeph`?this.castZeph(e,t,n,r):o===`roku`||o===`steel`||o===`nightmare`||o===`tech`?this.castRoku(e,t,n,r):this.castKit(e,t,n,r),this.skillHitAoe||this.splashMinionsAndStructures(e,n,t===`R`?7.5:t===`Q`?6.2:4.4,r*(t===`R`?.85:.55)),t===`R`&&(e.isPlayer||this.fighters.some(t=>t.isPlayer&&Z(t.pos,e.pos)<10))&&(this.hitStop=Math.max(this.hitStop,.04))}castVoltrix(e,t,n,r){if(t===`Q`){let t=w2(n.x-e.pos.x,n.z-e.pos.z);this.spawnProjectile(e,{x:e.pos.x+t.x*10,z:e.pos.z+t.z*10},r*1.15,0xffe14a,!0,null,16);let i=this.enemiesOf(e).filter(t=>Z(t.pos,e.pos)<8).slice(0,3);for(let t of i)this.hurt(t.id,r*.45,e,!0),this.arcFx(e.pos,t.pos,0xffe14a)}else t===`W`?(this.addZone(e,e.pos,3.4,4,`amp`,0xff4fd8),e.speedBuff=4):t===`E`?(this.dash(e,n,7.5),this.addZone(e,e.pos,2.2,2.4,`static`,8050687),this.leaveAfterimage(e)):(e.overdrive=6,e.cds.Q=0,this.burst(e.pos,0xffe14a,4))}castKaelo(e,t,n,r,i){if(t===`Q`){let t=this.hostiles(e.team).filter(t=>t.alive&&Z(t.pos,e.pos)<14).sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos)).slice(0,4);for(let i=0;i<4;i++){let a=t[i%Math.max(1,t.length)],o=a?a.pos:n;this.spawnProjectile(e,o,r*.55,0xffe08a,!0,a?.id??null,16);let s=w2(o.x-e.pos.x,o.z-e.pos.z);this.vfx?.projectile({x:e.pos.x,y:1.2,z:e.pos.z},s,0xffe08a,{speed:16,life:.7,size:1.15})}}else if(t===`W`){for(let t of this.hostiles(e.team)){if(!t.alive||Z(t.pos,e.pos)>=4.4)continue;this.hurt(t.id,r*.9,e,!0);let n=w2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),i=this.fighters.find(e=>e.id===t.id);i&&iT(i.pos,n.x*3.2,n.z*3.2,tw,!0)}this.skillHitAoe=!0,this.vfx?.groundRing({x:e.pos.x,y:Eb(e.pos.x,e.pos.z),z:e.pos.z},0xffd36a,{radius:3.6,life:.35}),this.burst(e.pos,0xffe08a,2.2)}else if(t===`E`)this.leaveAfterimage(e),this.dash(e,n,i?8.5:7);else{let t=w2(n.x-e.pos.x,n.z-e.pos.z);e.beamDir=Math.hypot(t.x,t.z)>.01?t:{x:Math.sin(e.facing),z:Math.cos(e.facing)},e.facing=Math.atan2(e.beamDir.x,e.beamDir.z),e.chargeBeam=.22,this.burst(e.pos,0xffe08a,2.2),e.isPlayer&&this.sfx.beam()}}fireHelios(e){let t=e.beamDir??{x:Math.sin(e.facing),z:Math.cos(e.facing)};e.beamDir=null;let n=e.empowered?22:18,r=(e.stats.kiPower+40)*e.stats.skillAmp;for(let i of this.hostiles(e.team)){if(!i.alive)continue;let a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,s=a*t.x+o*t.z;if(s<-.8||s>n)continue;let c=e.pos.x+t.x*Math.max(0,s),l=e.pos.z+t.z*Math.max(0,s),u=this.fighters.some(e=>e.id===i.id)?2.8:2.2;Math.hypot(i.pos.x-c,i.pos.z-l)<u&&this.hurt(i.id,r,e,!0)}this.vfx?this.vfx.beam({x:e.pos.x,y:1.15,z:e.pos.z},t,0xffd36a,{length:n,width:.18,duration:.16}):this.burst({x:e.pos.x+t.x*4,z:e.pos.z+t.z*4},0xffd36a,1.4)}castZeph(e,t,n,r){if(t===`Q`)this.aoe(e,{x:e.pos.x+Math.sin(e.facing)*1.6,z:e.pos.z+Math.cos(e.facing)*1.6},2.6,r*1.05,!0,!0),this.burst(e.pos,5103824,2.6);else if(t===`W`){if(e.afterimage&&e.afterTimer>0)e.pos={...e.afterimage},eT(e.pos,tw,!0);else{let t=this.nearestEnemy(e,10);if(t){let n=w2(t.pos.x-e.pos.x,t.pos.z-e.pos.z);e.pos={x:t.pos.x+n.x*1.4,z:t.pos.z+n.z*1.4},eT(e.pos,tw,!0)}else this.dash(e,n,6)}this.leaveAfterimage(e)}else if(t===`E`)e.parry=1.3,e.shield=Math.max(e.shield,70+e.level*8),this.vfx?.shieldBubble(e.model,8050687,{duration:1.3,radius:1.05,centerHeight:.95}),e.speedBuff=1.3;else{let t=this.enemiesOf(e).filter(t=>Z(t.pos,e.pos)<12);for(let n of t.slice(0,5))e.pos={x:n.pos.x+.8,z:n.pos.z+.4},eT(e.pos,tw,!0),this.hurt(n.id,r*.55,e,!0),this.burst(n.pos,0xe8fffb,1.4);this.aoe(e,e.pos,4.2,r*1.2,!0),this.leaveAfterimage(e)}}castRoku(e,t,n,r){if(t===`Q`){for(let t of this.enemiesOf(e)){let n=Math.abs(Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z)-e.facing);if(Z(t.pos,e.pos)<3.8&&n<.9){this.hurt(t.id,r*1.15,e,!0);let n=w2(t.pos.x-e.pos.x,t.pos.z-e.pos.z);iT(t.pos,n.x*2.8,n.z*2.8,tw,!0)}}this.burst(e.pos,0xd7c8ff,3.4)}else if(t===`W`){this.addZone(e,e.pos,4.4,3,`gravity`,9137407),this.burst(e.pos,0xb9a6ff,4.6);for(let t of this.enemiesOf(e))Z(t.pos,e.pos)<4.4&&(t.slow=3,t.grounded=3)}else if(t===`E`){e.unstoppable=.7,this.dash(e,n,7);let t=this.nearestEnemy(e,2.4);t&&(this.hurt(t.id,r*1.1,e,!0),t.slow=1.2)}else e.unstoppable=.8,this.dash(e,n,5),this.addZone(e,e.pos,5.2,1.2,`crater`,0xb9a6ff),this.aoe(e,e.pos,5.2,r*1.45,!0),this.burst(e.pos,9137407,5.2),this.shockwave(e.pos,0xd7c8ff)}alliesOf(e){return this.fighters.filter(t=>t.alive&&t.team===e.team)}healAllies(e,t,n){for(let r of this.alliesOf(e)){if(Z(r.pos,e.pos)>t)continue;let i=r.model.userData.witherUntil>this.time?r.model.userData.wither??0:0;r.hp=Math.min(r.stats.maxHp,r.hp+n*(1-i)),this.floatText(r.pos,`+${Math.round(n)}`,`#7dff9a`)}}castKit(e,t,n,r){let i=X[e.fighterId].kit,a=X[e.fighterId].accent,o=i===`dawn`||i===`nature`||i===`necro`;if(t===`Q`){if(o||i===`ice`||i===`astral`||i===`eclipse`||i===`shadow`){let t=this.nearestEnemy(e,X[e.fighterId].range+1.5);this.spawnProjectile(e,t?.pos??n,r*1.05,a,!0,t?.id??null,16),t&&(i===`ice`||i===`nature`||i===`eclipse`)&&(t.slow=1.6),o&&this.healAllies(e,5.5,28+e.level*4)}else i===`blood`||i===`tempest`||i===`hellfire`?(this.dash(e,n,i===`tempest`?5.5:4.2),this.aoe(e,e.pos,2.8,r*1.1,!0),i===`blood`&&(e.hp=Math.min(e.stats.maxHp,e.hp+r*.25))):this.aoe(e,{x:e.pos.x+Math.sin(e.facing)*1.5,z:e.pos.z+Math.cos(e.facing)*1.5},2.7,r*1.08,!0,!0);this.burst(e.pos,a,2.4)}else if(t===`W`){if(o){this.healAllies(e,6.5,46+e.level*6);for(let t of this.alliesOf(e))Z(t.pos,e.pos)>=6.5||(t.shield=Math.max(t.shield,36+e.level*4),this.vfx?.shieldBubble(t.model,0x9ad4ff,{duration:2.4,radius:1.02,centerHeight:.95}))}else i===`monk`?(e.shield=Math.max(e.shield,50+e.level*6),this.vfx?.shieldBubble(e.model,0xffe08a,{duration:2.2,radius:1.02,centerHeight:.95}),e.ki=Math.min(e.maxKi,e.ki+18)):(this.addZone(e,i===`hellfire`||i===`pyro`?e.pos:n,3.6,3.2,`amp`,a),this.aoe(e,e.pos,3.8,r*.7,!0));this.burst(e.pos,a,3)}else if(t===`E`){this.dash(e,n,i===`void`||i===`shadow`?7.2:6.2),this.leaveAfterimage(e),(i===`void`||i===`shadow`)&&(e.parry=.7,e.speedBuff=1.4);let t=this.nearestEnemy(e,2.6);t&&(this.hurt(t.id,r*.85,e,!0),i===`tempest`||i===`monk`||i===`pyro`)&&(t.slow=1.1),o&&this.healAllies(e,4.2,24+e.level*3)}else if(o)this.healAllies(e,8,90+e.level*8),this.aoe(e,e.pos,6.2,r*.9,!0),this.addZone(e,e.pos,5.4,3.5,`amp`,a),this.shockwave(e.pos,a);else if(i===`ice`||i===`astral`||i===`eclipse`){this.aoe(e,n,5.6,r*1.35,!0);for(let t of this.enemiesOf(e))Z(t.pos,n)<5.6&&(t.slow=2.2);this.burst(n,a,5),this.shockwave(n,a)}else e.unstoppable=.6,this.dash(e,n,5.5),this.aoe(e,e.pos,4.6,r*1.3,!0),this.burst(e.pos,a,4.4),this.shockwave(e.pos,a)}dash(e,t,n){if(e.grounded>0&&e.unstoppable<=0)return;let r=w2(t.x-e.pos.x,t.z-e.pos.z),i={...e.pos};iT(e.pos,r.x*n,r.z*n,tw,!0),e.vx=r.x*this.moveSpeedOf(e)*1.4,e.vz=r.z*this.moveSpeedOf(e)*1.4,this.dashTrail(i,e.pos,X[e.fighterId].accent),e.fighterId===`zeph`&&this.leaveAfterimage(e)}leaveAfterimage(e){e.afterimage={...e.pos},e.afterTimer=3.5,this.burst(e.pos,X[e.fighterId].accent,1.2),this.ghostFx(e),e.fighterId===`zeph`&&window.setTimeout(()=>{e.alive&&e.afterimage&&this.aoe(e,e.afterimage,2.2,e.stats.attack*.7,!0,!0)},180)}spawnProjectile(e,t,n,r,i,a,o=18,s=!1){let c=w2(t.x-e.pos.x,t.z-e.pos.z),l=this.takeProjectile(i,r);l.position.set(e.pos.x,1.2,e.pos.z),this.scene.add(l),this.projectiles.push({pos:{...e.pos},vel:{x:c.x*o,z:c.z*o},life:1.3,damage:n,team:e.team,radius:i?1.05:.85,homing:a,color:r,mesh:l,owner:e.id,skill:i,boosted:s})}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){let n=this.projectiles[t];if(n.life-=e,n.homing){let e=this.findTarget(n.homing);if(e?.alive){let t=w2(e.pos.x-n.pos.x,e.pos.z-n.pos.z),r=n.teamOnly?24:16;n.vel.x=t.x*r,n.vel.z=t.z*r}}n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,n.mesh.position.set(n.pos.x,n.teamOnly?4.15:1.2,n.pos.z);let r=!1;if(n.homing){let e=this.findTarget(n.homing);if(e?.alive&&e.team!==n.team&&Z(e.pos,n.pos)<n.radius+(this.structures.some(t=>t.id===e.id)?1.6:.6)){let t=this.fighters.find(e=>e.id===n.owner);if(n.damage>0){if(t)this.hurt(e.id,n.damage,t,n.skill,void 0,!!n.boosted);else if(n.teamOnly){let t=this.fighters.find(t=>t.id===e.id);t&&(t.lastTurretHit=this.time),this.hurt(e.id,n.damage,null,!1,n.team)}}this.burst(e.pos,n.color,n.teamOnly?1.35:.9),r=!0}}else{let e=this.fillTargets();for(let t of e)if(t.alive&&t.team!==n.team&&Z(t.pos,n.pos)<n.radius+(this.structures.some(e=>e.id===t.id)?1.6:.6)){let e=this.fighters.find(e=>e.id===n.owner);if(n.damage>0){if(e)this.hurt(t.id,n.damage,e,n.skill,void 0,!!n.boosted);else if(n.teamOnly){let e=this.fighters.find(e=>e.id===t.id);e&&(e.lastTurretHit=this.time),this.hurt(t.id,n.damage,null,!1,n.team)}}this.burst(t.pos,n.color,.9),r=!0;break}}(r||n.life<=0)&&(this.scene.remove(n.mesh),this.projPool.push(n.mesh),this.projectiles.splice(t,1))}}addZone(e,t,n,r,i,a){let o=new G(new pd(Math.max(.4,n*.78),n,28),new W({color:a,transparent:!0,opacity:.42,depthWrite:!1,side:2}));o.rotation.x=-Math.PI/2,o.position.set(t.x,Eb(t.x,t.z)+.08,t.z),this.scene.add(o),this.zones.push({pos:{...t},radius:n,life:r,team:e.team,kind:i,owner:e.id,mesh:o,tick:0})}updateZones(e){for(let t=this.zones.length-1;t>=0;t--){let n=this.zones[t];n.life-=e,n.tick-=e;let r=this.fighters.find(e=>e.id===n.owner);if(n.tick<=0&&r&&(n.tick=.45,(n.kind===`amp`||n.kind===`static`||n.kind===`gravity`||n.kind===`crater`)&&this.aoe(r,n.pos,n.radius,r.stats.kiPower*.28,!0),n.kind===`static`))for(let e of this.enemiesOf(r))Z(e.pos,n.pos)<n.radius&&(e.slow=Math.max(e.slow,.6));n.life<=0&&(this.scene.remove(n.mesh),this.zones.splice(t,1))}}aoe(e,t,n,r,i,a=!1){i&&(this.skillHitAoe=!0);for(let o of this.hostiles(e.team))if(Z(o.pos,t)<=n){let t=r;a&&o.hp<o.maxHp*.4&&(t*=1.55),this.hurt(o.id,t,e,i)}}splashMinionsAndStructures(e,t,n,r){for(let i of this.hostiles(e.team))this.fighters.some(e=>e.id===i.id)||Z(i.pos,t)<=n&&this.hurt(i.id,r,e,!0)}hurt(e,t,n,r,i,a=!1){let o=n?.team??i;if(!o)return;let s=this.fighters.find(t=>t.id===e);if(s){if(!s.alive||s.team===o||yw(s.team,s.pos)||s.baseWard>0&&bw(s.team,s.pos)||s.parry>0)return;let e=s.stats.defense;n&&r&&n.items.includes(`prism-lens`)&&(e*=.8),n&&(e*=1-n.stats.pen);let i=t*(100/(100+e));if(n&&(i*=1.18),n&&(s.hurtLog.push({id:n.id,t:this.time}),s.hurtLog=s.hurtLog.filter(e=>this.time-e.t<=10)),(s.fighterId===`roku`||s.fighterId===`titanus`||s.fighterId===`gloom`)&&s.hp<s.stats.maxHp*.5&&(i*=.85),s.fighterId===`titanus`&&n&&!r&&(n.hp-=i*.08),s.shield>0){let e=Math.min(s.shield,i);s.shield-=e,i-=e}if(s.hp-=i,s.combatTimer=4,s.hitFlash=.12,(r||i>=Math.max(16,s.stats.maxHp*.05))&&s.hitReact<=0&&(s.hitReact=.55,s.hitSerial+=1),r&&(n?.isPlayer||s.isPlayer)&&(this.hitStop=Math.max(this.hitStop,.04)),this.cancelRecall(s),n){n.combatTimer=4;let e=w2(s.pos.x-n.pos.x,s.pos.z-n.pos.z);iT(s.pos,e.x*(r?.42:.22),e.z*(r?.42:.22),tw,!0)}b7(s.model,s.team===`blue`?0xd7ecff:0xffe4e8),this.floatText(s.pos,`${Math.round(i)}`,a||r?`#ffe7b0`:`#ffffff`),n&&(n.isPlayer||s.isPlayer)&&this.sfx.hit(),this.hitSpark(s.pos,a?0xffd36a:0xfff6ea),n&&this.noteTurretAggro(n,s),n&&this.applyLifesteal(n,i,!1),n?.shop.some(e=>e.id===`wither-blade`||e.id===`wither-edge`)&&(s.combatTimer=Math.max(s.combatTimer,3),s.model.userData.wither=n.shop.some(e=>e.id===`wither-edge`)?.4:.25,s.model.userData.witherUntil=this.time+3),s.hp<=0&&this.killFighter(s,n,o);return}let c=this.minions.find(t=>t.id===e);if(c?.alive&&c.team!==o){c.hp-=t,n&&(c.tags=c.tags.filter(e=>e.id!==n.id),c.tags.push({id:n.id,until:this.time+8}),this.applyLifesteal(n,t,!0)),v5(c.model,c.hp>0?`hit`:`death`,c.hp>0),b7(c.model,c.team===`blue`?0xd7ecff:0xffe4e8),this.hitSpark(c.pos,a?0xffd36a:0xfff6ea),this.floatText(c.pos,`${Math.round(t)}`,a?`#ffe7b0`:`#ffffff`),c.hp<=0&&this.killMinion(c,n,o);return}let l=this.camps.find(t=>t.id===e);if(l?.alive&&n){l.hp-=t,l.engaged=!0,l.leash=1.6,v5(l.model,l.hp>0?`hit`:`death`,l.hp>0),this.floatText(l.pos,`${Math.round(t)}`,a?`#ffe7b0`:`#ffffff`),l.hp<=0&&this.killCamp(l,n);return}let u=this.bosses.find(t=>t.id===e);if(u?.alive&&n){u.hp=Math.max(0,u.hp-t),u.kind===`titan`&&(this.titanDamaged=!0),u.engaged=!0,u.leash=2.2,u.model&&b7(u.model),this.floatText(u.pos,`${Math.round(t)}`,`#ffe7b0`),u.hp<=0&&this.killBoss(u,n);return}let d=this.structures.find(t=>t.id===e);if(d?.alive&&d.team!==o){if(!this.structureVulnerable(d)){n?.isPlayer&&this.floatText(d.pos,`Shielded`,`#ffe08a`);return}let e=Math.max(8,t*(n?.84:1.15));n&&n.siege>0&&(e*=1.22),n?.shop.some(e=>e.id===`breaker-lance`)&&(e*=1.25);let r=d.tier===`nexus`?12:d.range+1;this.minions.some(e=>e.alive&&e.team!==d.team&&Z(e.pos,d.pos)<r)||(e*=.5),d.hp-=e,d.tier===`nexus`&&this.firstNexusHit==null&&(this.firstNexusHit=this.time),d.model&&b7(d.model,d.team===`blue`?0xd7ecff:0xffe4e8),this.hitSpark(d.pos,0xfff1c8),this.floatText(d.pos,`${Math.round(e)}`,a?`#ffe7b0`:`#ffffff`),d.hp<=0&&this.shatter(d,o,n)}}noteTurretAggro(e,t){for(let n of this.structures)n.alive&&n.tier!==`nexus`&&n.team===t.team&&Z(n.pos,t.pos)<=n.range&&Z(n.pos,e.pos)<=n.range+1.2&&(n.aggroId!==e.id&&(n.warnFlash=.55),n.aggroId=e.id,n.aggroTimer=3.2)}killFighter(e,t,n){if(e.alive=!1,e.hp=0,e.respawn=4+e.level,n===`blue`?this.blueScore+=1:this.redScore+=1,t&&t.team!==e.team){let n=150*(1+Math.max(-3,Math.min(3,e.level-t.level))*.1);if(this.firstBlood||(this.firstBlood=!0,n+=75),e.killStreak>=3&&(n+=50),this.reward(t,n,110),t.killStreak+=1,t.shop.some(e=>e.id===`tempo-orrery`))for(let e of wT)t.cds[e]=Math.max(0,t.cds[e]-2);for(let n of this.fighters)if(n!==t&&n.team===t.team&&n.alive&&e.hurtLog.some(e=>e.id===n.id&&this.time-e.t<=10)&&(this.reward(n,75,55),n.isPlayer&&this.sfx.assist(),n.shop.some(e=>e.id===`tempo-orrery`)))for(let e of wT)n.cds[e]=Math.max(0,n.cds[e]-2)}e.killStreak=0;let r=t?.name??(n===`blue`?`Blue`:`Red`);t?this.hud.feed(`${r} defeated ${e.name}`,t.fighterId,e.fighterId):this.time-e.lastTurretHit<.35?(this.turretDeaths+=1,e.isPlayer||(this.botTurretDeaths+=1),this.hud.feed(`${r} turret defeated ${e.name}`,void 0,e.fighterId)):this.hud.feed(`${r} defeated ${e.name}`,void 0,e.fighterId),e.isPlayer?(this.sfx.death(),this.hudDeathKiller=r,this.hud.showDeath(r,e.respawn)):t?.isPlayer&&this.sfx.kill(),(t?.isPlayer||e.isPlayer)&&t&&this.hud.spotlight(`Knockout`,`${t.name} defeated ${e.name}`,t.fighterId,e.fighterId),this.burst(e.pos,0xffffff,2),this.floatText(e.pos,`KO`,`#ff8a96`)}applySlow(e,t){let n=this.fighters.find(t=>t.id===e);if(n){n.slow=Math.max(n.slow,t);return}let r=this.minions.find(t=>t.id===e);r&&(r.slow=Math.max(r.slow,t))}slashArc(e,t){let n=this.slashPool.pop()??new G(this.slashGeo,new W({color:X[e.fighterId].accent,transparent:!0,opacity:.9,blending:2,depthWrite:!1,side:2})),r=n.material;r.color.setHex(t?0xffe7a8:X[e.fighterId].accent),r.opacity=t?.95:.78;let i=X[e.fighterId].ranged?.85:1.15;n.position.set(e.pos.x+Math.sin(e.facing)*i,1.05,e.pos.z+Math.cos(e.facing)*i),n.rotation.set(Math.PI/2.4,e.facing,e.model.userData.strikeSide===-1?.7:-.4),n.scale.setScalar(t?1.35:1),n.visible=!0,this.scene.add(n),this.fx.push({mesh:n,life:t?.22:.16,pooled:`slash`})}killMinion(e,t,n){e.alive=!1,v5(e.model,`death`,!1),e.model.userData.dieAt=this.time+.7,this.scene.remove(e.hpSprite),Z(e.pos,this.player.pos)<22&&this.sfx.minionDeath();let r=e2(this.time),i=(e.brute?30:e.ranged?16:22)+r,a=(e.brute?20:e.ranged?11:15)+r,o=(e.brute?44:e.ranged?24:34)+r*3,s=t&&t.team===n?t:this.fighters.find(t=>t.alive&&t.team===n&&Z(t.pos,e.pos)<12)??null,c=this.fighters.filter(t=>!t.alive||t.team!==n?!1:t===s||Z(t.pos,e.pos)<=12||e.tags.some(e=>e.id===t.id&&e.until>=this.time)),l=c.length>=2?o*1.2/c.length:o;if(s){s.cs+=1;let t=i+s.stats.lastHitGold;this.pay(s,t,0),this.burst(e.pos,0xffe08a,.7),this.hitSpark(e.pos,0xffe08a),s.isPlayer&&this.floatText(e.pos,`+${Math.round(t)}g`,`#ffe08a`,!0)}for(let e of c)e!==s&&this.pay(e,a,0),this.grantXp(e,l*this.xpCatchup(e)),e.isPlayer&&this.floatText({x:e.pos.x,z:e.pos.z+.35},`+${Math.round(l)}xp`,`#9ad4ff`)}killCamp(e,t){e.alive=!1,v5(e.model,`death`,!1),e.model.userData.dieAt=this.time+.85;let n=e2(this.time);e.respawn=e.kind===`shards`?30:60;let r=(e.kind===`shards`?55:70)+n*4,i=(e.kind===`shards`?70:95)+n*5;this.reward(t,r,i*this.xpCatchup(t)),e.kind===`crimson`&&(t.crimson=45),e.kind===`azure`&&(t.azure=45);let a=e.kind===`crimson`?`Crimson buff: +16% attack for 45s`:e.kind===`azure`?`Azure buff: +Ki regen and CDR for 45s`:`Gold camp: +${r}g`;this.hud.feed(`${t.name} cleared ${e.kind===`shards`?`a gold camp`:e.kind===`crimson`?`Crimson Aura`:`Azure Ki`}`),t.isPlayer&&this.hud.spotlight(e.kind===`shards`?`Camp Cleared`:`Buff Gained`,a,t.fighterId)}killBoss(e,t){e.alive=!1,e.model&&(e.model.visible=!1),e.hp=0,e.respawn=e.kind===`apex`?999:e.kind===`titan`?180:90;let n=e2(this.time),r=e.kind===`apex`?180:e.kind===`drake`?120:140,i=e.kind===`apex`?160:e.kind===`drake`?110:130,a=(r+n*8)*this.objectiveGold(t.team),o=i+n*6;for(let e of this.fighters)e.team===t.team&&this.pay(e,a,o);if(e.kind===`titan`){for(let e of this.fighters)e.team===t.team&&(e.siege=50);this.hud.feed(`${t.team===`blue`?`Blue`:`Red`} team claimed the Rift Titan`)}else if(e.kind===`drake`){this.drakeStacks[t.team]=Math.min(3,this.drakeStacks[t.team]+1);for(let e of this.fighters)e.team===t.team&&(e.crimson=Math.max(e.crimson,40));this.hud.feed(`${t.team===`blue`?`Blue`:`Red`} team claimed the Elemental Drake`)}else{for(let e of this.fighters)e.team===t.team&&(e.apex=55);this.hud.feed(`${t.team===`blue`?`Blue`:`Red`} team claimed the Center Apex`)}this.sfx.shatter()}grantXp(e,t){if(!(t<=0||e.level>=10))for(e.xp+=t;e.xp>=TT(e.level)&&e.level<10;){e.xp-=TT(e.level),e.level+=1,this.refreshStats(e),e.hp=e.stats.maxHp,this.burst(e.pos,0xffe08a,2.4),this.floatText(e.pos,`Lv ${e.level}`,`#ffe08a`),e.isPlayer&&this.sfx.level(),this.vfx?.levelUp(e.model);let t=ET(e.level);t!==ET(e.level-1)&&this.ascend(e,t)}}reward(e,t,n){let r=e.items.includes(`harmony-charm`)?1.15:1;this.pay(e,t*r,n*r)}pay(e,t,n){let r=Math.round(t);e.gold+=r,e.goldEarned+=r,e.isPlayer&&r>0&&this.sfx.gold(),n>0&&this.grantXp(e,n)}xpCatchup(e){let t=this.fighters.filter(t=>t.team!==e.team).map(e=>e.level).sort((e,t)=>e-t),n=t[Math.floor(t.length/2)]??e.level;return e.level+2<=n?1.15:1}teamGold(e){return this.fighters.filter(t=>t.team===e).reduce((e,t)=>e+t.goldEarned,0)}objectiveGold(e){let t=e===`blue`?`red`:`blue`;return this.teamGold(t)-this.teamGold(e)>=1500?1.25:1}applyLifesteal(e,t,n){if(e.stats.lifesteal<=0||t<=0)return;let r=e.stats.lifesteal;e.shop.some(e=>e.id===`siphon-reaver`)&&e.hp<e.stats.maxHp*.5&&(r*=2),n&&(r*=.33),e.hp=Math.min(e.stats.maxHp,e.hp+t*r)}placeInSpawn(e){e.pos={...vw(e.team)},eT(e.pos,tw,!0),yw(e.team,e.pos)||(e.pos={...vw(e.team)}),e.vx=0,e.vz=0,e.wasInSpawn=!0,e.baseWard=0,v7(e.model)}ascend(e,t){let n=h7(e.fighterId,e.team,t);n.position.copy(e.model.position),n.rotation.copy(e.model.rotation),n.scale.setScalar(m7(e.fighterId,t)),this.scene.remove(e.model),x7(e.model),this.scene.add(n),e.model=n,v7(n),this.attachRing(e),this.burst(e.pos,X[e.fighterId].accent,2.2),e.isPlayer&&(this.sfx.ascend(),this.hud.feed(`${e.name} ascended to ${eE(e.level)}`,e.fighterId),this.hud.spotlight(`Ascension`,`${e.name} reached ${eE(e.level)}`,e.fighterId))}revive(e){e.alive=!0,v7(e.model),e.isPlayer&&this.sfx.respawn(),this.refreshStats(e),e.hp=e.stats.maxHp,e.ki=e.maxKi,this.placeInSpawn(e),e.recall=0,e.windup=0,e.windupId=null,e.model.visible=!0}shatter(e,t,n){if(e.alive=!1,e.hp=0,e.targetId=null,e.model&&(e.model.visible=!1),e.hpSprite.visible=!1,e.laser&&(e.laser.visible=!1),this.sfx.shatter(),this.vfx?.impactBurst({x:e.pos.x,y:1.4,z:e.pos.z},0xffd36a,{size:1.6}),this.burst(e.pos,t===`blue`?7126271:0xff7b86,2.4),this.shockwave(e.pos,0xffe08a),this.impactBits(e.pos,t===`blue`?8050687:0xff8a96),this.crumble(e.pos,e.team===`blue`?8050687:0xff8a96),e.tier!==`nexus`){this.turretFalls.push({time:this.time,id:e.id,team:e.team,lane:e.lane,tier:e.tier}),t===`blue`?this.blueTurrets+=1:this.redTurrets+=1;for(let n of this.fighters){if(n.team!==t)continue;(n.items.includes(`apex-dumbbell`)||n.items.includes(`aether-glasses`))&&(n.stacks=Math.min(6,n.stacks+1),this.refreshStats(n));let r=(e.tier===`inner`?200:150)*this.objectiveGold(t),i=e.tier===`inner`?150:100;this.pay(n,r,i)}this.hud.feed(`${t===`blue`?`Blue`:`Red`} destroyed a ${e.tier} turret`),n?.isPlayer&&this.hud.spotlight(`Turret Down`,`${n.name} broke a ${e.tier} turret`,n.fighterId)}else this.hud.feed(`Aether Core shattered`),this.finish(t,`Aether Core shattered`)}structureVulnerable(e){return e.alive?e.tier===`outer`?!0:e.tier===`inner`?!this.structures.some(t=>t.team===e.team&&t.lane===e.lane&&t.tier===`outer`&&t.alive):this.nexusOpen(e.team):!1}nexusOpen(e){return[`top`,`mid`,`bot`].some(t=>this.laneCoreOpen(e,t))}laneCoreOpen(e,t){let n=this.structures.find(n=>n.team===e&&n.lane===t&&n.tier===`inner`);return!!n&&!n.alive}coreStand(e,t,n){let r=e===`blue`?J:c2,i=E2(f2[t],e===`blue`?.02:.98),a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||1,c=gy+nw+1.55,l=(n-2)*.72;return{x:r.x+a/s*c+-o/s*l,z:r.z+o/s*c+a/s*l}}targetReach(e,t,n){let r=X[e.fighterId].range+(e.overdrive>0?1.6:0)+n;return this.structures.find(e=>e.id===t.id)?.tier===`nexus`?r+gy+.45:r}spawnWave(){this.waveCount+=1;let e=this.time>=180&&this.waveCount%3==0;for(let t of[`top`,`mid`,`bot`])for(let n of[`blue`,`red`]){let r=this.structures.some(e=>e.team!==n&&e.lane===t&&e.tier===`inner`&&!e.alive);for(let i=0;i<5;i++){let a=i>=3,o=e&&i===2,s=w7(n,a,o),c=n===`blue`?.03+i*.01:.97-i*.01,l=E2(f2[t],c);s.position.set(l.x,Eb(l.x,l.z),l.z),s.scale.setScalar(r?1.12:1);let u=new G(new pd(.55,.78,16),new W({color:0xffe08a,transparent:!0,opacity:.95,depthWrite:!1,side:2}));u.name=`last-hit`,u.rotation.x=-Math.PI/2,u.position.y=.06,u.visible=!1,s.add(u),this.scene.add(s);let d=this.makeHpSprite(1.35,.16);this.scene.add(d);let f=o?240:a?110:160,p=r?Math.round(f*1.5):f;this.minions.push({id:`m${this.uid++}`,team:n,lane:t,pos:l,hp:p,maxHp:p,t:c,slot:i,ranged:a,brute:o,attackCd:.2+i*.05,slow:0,tags:[],model:s,hpSprite:d,alive:!0})}}}updateMinions(e){for(let t of this.minions){if(!t.alive){let n=t.model.userData.dieAt;n!=null&&(y5(t.model,e),this.time>=n&&(this.scene.remove(t.model),t.model.userData.dieAt=void 0));continue}t.attackCd=Math.max(0,t.attackCd-e),t.slow=Math.max(0,t.slow-e);let n=t.slow>0?.55:1,r=t.ranged?6.2:2.4,i=this.minionTarget(t,r),a=E2(f2[t.lane],t.t),o=E2(f2[t.lane],C2(t.t+(t.team===`blue`?.012:-.012),0,1)),s=o.x-a.x,c=o.z-a.z,l=Math.hypot(s,c)||1,u=(t.slot-1.5)*.55,d=a.x+-c/l*u,f=a.z+s/l*u,p=t.team===`blue`?`red`:`blue`,m=this.structures.find(e=>e.tier===`nexus`&&e.team===p),h=this.laneCoreOpen(p,t.lane),g=!!m&&h&&this.structureVulnerable(m),_=m2[p][t.lane][1],v=t.team===`blue`?t.t>=_-.04:t.t<=_+.04,y=t.team===`blue`?t.t>=.94:t.t<=.06,b=!!m&&Z(t.pos,m.pos)<30.016666666666662;if(m&&g&&(y||b)){let e=this.coreStand(p,t.lane,t.slot);d=e.x,f=e.z}let x=t.pos.x,S=t.pos.z,C=Math.max(1,S2(f2[t.lane]).getLength()),w=g&&(v||b);if(i){if(t.attackCd<=0){t.attackCd=t.ranged?1.15:.95;let e=t.brute?18:t.ranged?8:11,n=t.brute?24:t.ranged?14:18,r=t.maxHp>(t.brute?240:t.ranged?110:160)?1.5:1,a=this.fighters.some(e=>e.id===i.id);this.hurt(i.id,(a?e:n)*r,null,!1,t.team)}w||(t.pos.x=n4(t.pos.x,t.pos.x+(d-t.pos.x)*.15,8,e),t.pos.z=n4(t.pos.z,t.pos.z+(f-t.pos.z)*.15,8,e))}if(!i||w){let r=t.team===`blue`?1:-1;t.t=C2(t.t+r*(4*n*e/C),0,1),t.pos.x=n4(t.pos.x,d,10,e),t.pos.z=n4(t.pos.z,f,10,e)}for(let e of this.minions){if(!e.alive||e.id===t.id||e.team!==t.team)continue;let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,i=Math.hypot(n,r);if(i>.001&&i<.95){let e=(.95-i)*.5;t.pos.x+=n/i*e,t.pos.z+=r/i*e}}let T=t.pos.x-x,E=t.pos.z-S,D=Math.hypot(T,E),ee=4*n*e;D>ee&&D>1e-6&&(T*=ee/D,E*=ee/D),t.pos.x=x,t.pos.z=S,iT(t.pos,T,E,nw,!0);let O=t.model.position.x,k=t.model.position.z,A=Eb(t.pos.x,t.pos.z);t.model.position.set(t.pos.x,A,t.pos.z),Math.hypot(t.pos.x-O,t.pos.z-k)>.01?t.model.rotation.y=t4(t.model.rotation.y,Math.atan2(t.pos.x-O,t.pos.z-k),1-Math.exp(-12*e)):i&&(t.model.rotation.y=t4(t.model.rotation.y,T2(t.pos,i.pos),1-Math.exp(-12*e))),t.hpSprite.position.set(t.pos.x,A+ly+.28,t.pos.z),this.paintHp(t.hpSprite,t.hp/t.maxHp,t.team),t.hpSprite.visible=this.barVisible(t.hpSprite,34);let te=t.model.getObjectByName(`last-hit`);te&&(te.visible=t.team!==this.player.team&&t.hp>0&&t.hp<=this.player.stats.attack*1.15);let ne=!!i&&t.attackCd>.55;v5(t.model,ne?`attack`:D>.01?`walk`:`idle`,!ne),y5(t.model,e)}}minionTarget(e,t){let n=e.team===`blue`?`red`:`blue`;if(this.laneCoreOpen(n,e.lane)){let t=this.structures.find(e=>e.alive&&e.tier===`nexus`&&e.team===n);if(t&&this.structureVulnerable(t)&&Z(t.pos,e.pos)<7.85)return t}let r=this.minions.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<t);if(r.length)return r.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos)),r[0];let i=this.fighters.filter(n=>n.alive&&n.team!==e.team&&Z(n.pos,e.pos)<t);return i.length?(i.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos)),i[0]):this.structures.filter(n=>{if(!n.alive||n.team===e.team||!this.structureVulnerable(n))return!1;let r=n.tier===`nexus`?7.85:t+1.4;return Z(n.pos,e.pos)<r}).sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos))[0]??null}updateStructures(e){for(let t of this.structures){if(!t.alive)continue;t.attackCd=Math.max(0,t.attackCd-e),t.aggroTimer=Math.max(0,t.aggroTimer-e),t.warnFlash=Math.max(0,t.warnFlash-e),t.laserFlash=Math.max(0,t.laserFlash-e),t.aggroTimer<=0&&(t.aggroId=null),this.paintHp(t.hpSprite,t.hp/t.maxHp,t.team);let n=Math.hypot(this.camera.position.x-t.pos.x,this.camera.position.z-t.pos.z);this.hpProbe.copy(t.hpSprite.position).project(this.camera);let r=this.hpProbe.z<1&&Math.abs(this.hpProbe.x)<.42&&this.hpProbe.y<.36&&this.hpProbe.y>-.5;t.hpSprite.visible=n<34&&r;let i=t.model?.getObjectByName(`core-shield`);i&&(i.visible=t.tier===`nexus`&&!this.nexusOpen(t.team));let a=t.model?.getObjectByName(`tower-shield`);if(a&&(a.visible=t.tier===`inner`&&!this.structureVulnerable(t)),t.model){let n=t.model.getObjectByName(`crystal`)??t.model.getObjectByName(`core`);n&&(n.rotation.y+=e*.9);let r=t.model.getObjectByName(`crystal-halo`);r&&(r.rotation.z+=e*1.4);let i=t.model.getObjectByName(`rune-ring`);i&&(i.rotation.z+=e*.7);let a=t.model.getObjectByName(`rune-ring-2`);a&&(a.rotation.z-=e*.9);let o=t.model.getObjectByName(`nexus-ring`);o&&(o.rotation.z+=e*.55);let s=t.model.getObjectByName(`nexus-ring-2`);s&&(s.rotation.z-=e*.8)}if(t.tier===`nexus`){t.laser&&(t.laser.visible=!1);continue}let o=t.targetId,s=this.turretTarget(t);t.targetId=s?.id??null,s&&s.id!==o&&t.team!==this.player.team&&(t.warnFlash=Math.max(t.warnFlash,.32),s.id===this.player.id||this.minions.some(e=>e.id===s.id&&Z(e.pos,this.player.pos)<16))&&this.sfx.lock();let c=t.model?.getObjectByName(`range-ring`),l=!!s&&s.id===this.player.id,u=Z(this.player.pos,t.pos)<t.range+4.2;if(c){let e=c.material;c.visible=u||l||t.warnFlash>0;let n=t.warnFlash>0&&Math.sin(this.time*28)>0;e.color.setHex(l||n?0xff3b4a:t.team===`blue`?4034047:0xff4b5c),e.opacity=l?.92:n?.85:u?.42:.12}this.aimLaser(t,t.laserFlash>0?s:null);let d=t.model?.getObjectByName(`minion-pip`),f=this.minions.some(e=>e.alive&&e.team!==t.team&&Z(e.pos,t.pos)<t.range+1);d&&(d.visible=f),s&&t.attackCd<=0?(t.attackCd=1.05,t.targetId===s.id?t.hitStreak+=1:t.hitStreak=1,t.laserFlash=.08,this.fireTurretBolt(t,s)):s||(t.hitStreak=0)}}refreshTurretTargets(){for(let e of this.structures)e.alive&&e.tier!==`nexus`&&(e.targetId=this.turretTarget(e)?.id??null)}turretTarget(e){if(e.aggroId){let t=this.fighters.find(t=>t.id===e.aggroId&&t.alive&&Z(t.pos,e.pos)<=e.range+.6);if(t)return t}let t=this.minions.filter(t=>t.alive&&t.team!==e.team&&Z(t.pos,e.pos)<=e.range);if(t.length)return t.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos)),t[0];let n=this.fighters.filter(t=>t.alive&&t.team!==e.team&&Z(t.pos,e.pos)<=e.range);return n.length?(n.sort((t,n)=>Z(t.pos,e.pos)-Z(n.pos,e.pos)),n[0]):null}aimLaser(e,t){if(!e.laser)return;if(!t){e.laser.visible=!1;return}let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,i=Math.hypot(n,r)||.01;e.laser.visible=!0,e.laser.scale.set(1,i,1),e.laser.position.set((e.pos.x+t.pos.x)/2,4.35,(e.pos.z+t.pos.z)/2),this.laserDir.set(n,0,r).normalize(),e.laser.quaternion.setFromUnitVectors(this.laserUp,this.laserDir)}fireTurretBolt(e,t){let n=w2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),r=e.team===`blue`?8050687:0xff6b78,i=this.takeProjectile(!0,r);i.position.set(e.pos.x,4.35,e.pos.z),this.sfx.turret(),this.scene.add(i);let a=this.fighters.some(e=>e.id===t.id);this.projectiles.push({pos:{...e.pos},vel:{x:n.x*28,z:n.z*28},life:1.35,damage:(a?98:62)*(1+(a?.1:.16)*Math.max(0,e.hitStreak-1)),team:e.team,radius:.7,homing:t.id,color:r,mesh:i,owner:e.id,skill:!1,teamOnly:!0})}updateCamps(e){for(let t of this.camps){if(t.alive){let n=this.fighters.filter(e=>e.alive&&Z(e.pos,t.home)<8.4).sort((e,n)=>Z(e.pos,t.pos)-Z(n.pos,t.pos))[0];if(t.engaged&&n&&Z(t.pos,t.home)<6.2){t.leash=1.8;let r=Z(t.pos,n.pos);r>2.1&&CT(t.pos,n.pos,2.88,e),t.model.rotation.y=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z);let i=t.model.userData.attackCd??0;t.model.userData.attackCd=Math.max(0,i-e),r<2.4&&i<=0?(t.model.userData.attackCd=1.25,v5(t.model,`attack`,!1),this.hurt(n.id,t.kind===`shards`?12:16,null,!1,n.team===`blue`?`red`:`blue`)):r>2.1?v5(t.model,`walk`):v5(t.model,`idle`)}else t.engaged?this.fighters.some(e=>e.alive&&Z(e.pos,t.home)<9.2)?t.leash=1.6:(t.leash-=e,v5(t.model,`walk`),t.leash<=0?(t.hp=t.maxHp,t.engaged=!1,t.pos={...t.home},t.model.position.set(t.home.x,Eb(t.home.x,t.home.z),t.home.z),v5(t.model,`idle`)):(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.35*e),CT(t.pos,t.home,4,e),t.model.position.set(t.pos.x,Eb(t.pos.x,t.pos.z),t.pos.z))):v5(t.model,`idle`);t.model.position.set(t.pos.x,Eb(t.pos.x,t.pos.z),t.pos.z),y5(t.model,e);continue}t.respawn-=e;let n=t.model.userData.dieAt;n!=null&&(y5(t.model,e),this.time>=n&&(t.model.visible=!1,t.model.userData.dieAt=void 0)),t.respawn<=0&&(t.alive=!0,t.hp=t.maxHp,t.engaged=!1,t.pos={...t.home},t.model.position.set(t.home.x,Eb(t.home.x,t.home.z),t.home.z),t.model.visible=!0,v5(t.model,`idle`));let r=t.model.getObjectByName(`camp-beacon`);r&&(r.visible=t.alive)}}updateBosses(e){for(let t of this.bosses){if(!t.alive){t.model?(t.respawn-=e,t.respawn<=0&&t.kind!==`apex`&&this.activateBoss(t)):this.time>=t.spawnAt&&this.activateBoss(t);continue}if(t.attackCd=Math.max(0,t.attackCd-e),t.model){t.model.rotation.y+=e*.5;let n=t.model.getObjectByName(`apex-ring`);n&&(n.rotation.z+=e)}let n=this.fighters.find(e=>e.alive&&Z(e.pos,t.home)<8.5);if(n){if(t.engaged=!0,t.leash=2.2,t.attackCd<=0&&Z(n.pos,t.pos)<7){t.attackCd=1.4;let e=this.fighters.find(e=>e.team!==n.team)??this.player;this.hurt(n.id,32,e,!1)}}else t.engaged&&(t.leash-=e,t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.28*e),CT(t.pos,t.home,4,e),t.model&&t.model.position.set(t.pos.x,Eb(t.pos.x,t.pos.z),t.pos.z),t.leash<=0&&(t.hp=t.maxHp,t.engaged=!1,t.pos={...t.home},t.model&&t.model.position.set(t.home.x,Eb(t.home.x,t.home.z),t.home.z)))}}activateBoss(e){e.model||(e.model=function(e){let t=new vi;if(e===`titan`)$(t,new td(1.35),7035464,0,1.95,0,1.2,1.08,1.05),$(t,new Su(1.55,1.15,1.15),9073496,0,3.4,.12),$(t,new Su(.95,.7,.78),5917242,0,4.1,.2),C7(t,4.15,.58,0xffd36a,1.45),$(t,new Su(.55,2.2,.55),5917242,-1.85,1.95,.05),$(t,new Su(.55,2.2,.55),5917242,1.85,1.95,.05),$(t,new Su(.78,.42,.78),4865072,-1.85,.72,.12),$(t,new Su(.78,.42,.78),4865072,1.85,.72,.12),$(t,new Su(.68,1.55,.68),4865072,-.62,.78,.24),$(t,new Su(.68,1.55,.68),4865072,.62,.78,.24),$(t,new dd(.48),0xffd36a,0,3.3,.78,1,1,1,0xffd36a,1.2),$(t,new Eu(.24,.82,5),9073496,-.48,4.6,0),$(t,new Eu(.24,.82,5),9073496,.48,4.6,0),$(t,new Su(.9,.22,.7),4142120,0,2.55,.7);else if(e===`drake`){$(t,new Cu(.64,1.85,6,12),3120490,0,1.42,-.1,1.2,1,1.45),$(t,new K(.55,12,10),4116358,0,1.82,1.45),C7(t,1.9,1.92,0xffe08a,1.15),$(t,new Eu(.28,1.15,6),2394714,0,1.58,2.3),$(t,new Eu(.18,.88,5),2062930,.32,2.28,1.22),$(t,new Eu(.18,.88,5),2062930,-.32,2.28,1.22);let e=$(t,new Su(2.35,.1,1.2),2062930,1.6,1.95,-.15),n=$(t,new Su(2.35,.1,1.2),2062930,-1.6,1.95,-.15);e.rotation.z=.3,n.rotation.z=-.3,e.name=`wingL`,n.name=`wingR`,$(t,new Cu(.18,1.9,4,6),2394714,0,1.1,-1.85),$(t,new Eu(.24,.62,5),2062930,0,1.1,-2.85),$(t,new Su(.24,.6,.24),2062930,.44,.42,.44),$(t,new Su(.24,.6,.24),2062930,-.44,.42,.44),$(t,new dd(.26),8257476,0,1.65,.22,1,1,1,5111728,.95)}else{$(t,new ud(1.32,0),0xd8c4ff,0,2.7,0,1,1,1,0xb48cff,1.1),$(t,new dd(.68),0xfff4c2,0,2.7,0,1,1,1,0xffe08a,1.35);let e=new G(new hd(2.4,.09,8,36),fx(0xffe08a,.98));e.rotation.x=Math.PI/2.2,e.position.y=2.7,e.name=`apex-ring`,t.add(e);let n=new G(new hd(1.78,.055,8,30),fx(0xd7b0ff,.92));n.rotation.x=Math.PI/1.6,n.position.y=2.7,n.name=`apex-ring-2`,t.add(n),$(t,new dd(.42),0xfff4c2,0,4.5,0,1,1,1,0xffe08a,1.2);for(let e=0;e<6;e++){let n=e/6*Math.PI*2;$(t,new dd(.24),0xd7b0ff,Math.cos(n)*1.85,2.7,Math.sin(n)*1.85,1,1,1,0xb48cff,.85)}}let n=new G(new wu(e===`apex`?1.6:1.9,18),new W({color:329484,transparent:!0,opacity:.34,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.03,t.add(n),t}(e.kind),e.model.scale.setScalar(e.kind===`apex`?1.15:1.22),this.scene.add(e.model)),e.model.position.set(e.pos.x,Eb(e.pos.x,e.pos.z),e.pos.z),e.model.visible=!0,e.alive=!0,e.hp=e.maxHp,e.engaged=!1,e.leash=0,e.pos={...e.home};let t=e.kind===`titan`?`Rift Titan`:e.kind===`drake`?`Elemental Drake`:`Center Apex`;this.hud.feed(`${t} has appeared`),this.sfx.bossSpawn()}attachRing(e){if(e.model.getObjectByName(`player-ring`))return;let t=new G(new pd(.62,.82,24),new W({color:e.isPlayer?0xffe08a:e.team===`blue`?7126271:0xff7b86,transparent:!0,opacity:e.isPlayer?.9:.35,depthWrite:!1,side:2}));t.name=`player-ring`,t.rotation.x=-Math.PI/2,t.position.y=.05,e.model.add(t)}announceObjectives(){for(let e of this.bosses){if(e.alive||e.model)continue;let t=e.spawnAt-this.time,n=`${e.id}-${Math.round(e.spawnAt)}`;if(t<=15&&t>0&&!this.announced.has(n)){this.announced.add(n);let r=e.kind===`drake`?`Elemental Drake`:e.kind===`apex`?`Center Apex`:`Rift Titan`;this.hud.feed(`${r} appears in ${Math.ceil(t)}s`),this.hud.spotlight(`Objective`,`${r} in ${Math.ceil(t)}s`,this.player.fighterId)}}}buy(e){let t=this.player;yw(t.team,t.pos)?this.purchase(t,e)&&(this.sfx.buy(),this.hud.renderShop(t.gold,t.shop,!0,t)):this.hud.feed(`Return to spawn to buy`)}purchase(e,t){let n=wy(t);if(!n)return!1;if(n.consumable)return t===`glow-vial`&&e.vials>=2||t===`focus-drop`&&e.drops>=2||e.gold<n.cost?!1:(e.gold-=n.cost,t===`glow-vial`?e.vials+=1:e.drops+=1,e.isPlayer&&(this.undoBuy={id:t,spent:n.cost,gold:e.gold+n.cost}),!0);let r=e.shop.find(e=>wy(e.id)?.line===n.line);if(r){let i=wy(r.id);return!i||i.next!==t||e.gold<n.cost?!1:(e.gold-=n.cost,r.spent+=n.cost,r.id=t,this.refreshStats(e),e.isPlayer&&(this.undoBuy={id:t,spent:n.cost,gold:e.gold+n.cost}),!0)}return n.line===`starter`&&e.shop.some(e=>wy(e.id)?.line===`starter`)?!1:e.shop.length>=6?(e.isPlayer&&this.hud.feed(`Shop slots are full`),!1):e.gold<n.cost?!1:(e.gold-=n.cost,e.shop.push({id:t,spent:n.cost}),this.refreshStats(e),e.isPlayer&&(this.undoBuy={id:t,spent:n.cost,gold:e.gold+n.cost}),!0)}sell(e){let t=this.player;if(!yw(t.team,t.pos))return;let n=t.shop.find(t=>t.id===e);n&&(t.gold+=Math.round(n.spent*.66),t.shop=t.shop.filter(e=>e!==n),this.undoBuy=null,this.refreshStats(t),this.hud.renderShop(t.gold,t.shop,!0,t))}undo(){let e=this.player;if(!this.undoBuy||!yw(e.team,e.pos))return;let t=this.undoBuy;if(this.undoBuy=null,t.id===`glow-vial`)e.vials=Math.max(0,e.vials-1);else if(t.id===`focus-drop`)e.drops=Math.max(0,e.drops-1);else{let n=e.shop.find(e=>e.id===t.id);if(!n)return;let r=Cy.find(e=>e.next===t.id);r&&n.spent>t.spent?(n.id=r.id,n.spent-=t.spent):e.shop=e.shop.filter(e=>e!==n)}e.gold=t.gold,this.refreshStats(e),this.hud.renderShop(e.gold,e.shop,!0,e)}checkEnd(){if(!(this.ended||this.loadout.mode===`practice`)&&this.timeLeft<=0){if(this.blueTurrets!==this.redTurrets)this.finish(this.blueTurrets>this.redTurrets?`blue`:`red`,`Time expired`);else{let e=this.structures.filter(e=>e.alive&&e.team===`blue`&&e.tier!==`nexus`).reduce((e,t)=>e+t.hp,0),t=this.structures.filter(e=>e.alive&&e.team===`red`&&e.tier!==`nexus`).reduce((e,t)=>e+t.hp,0);if(Math.abs(e-t)>40){this.finish(e>t?`blue`:`red`,`Time expired`);return}}this.blueScore===this.redScore?this.finish(this.player.team,`Time — match tied, home surge awarded`):this.finish(this.blueScore>this.redScore?`blue`:`red`,`Time expired`)}}winner=null;poseFinale(e){this.time+=e;for(let t of this.fighters)t.alive&&(t.model.userData.victory=t.team===this.winner,y7(t.model,this.time,!1,!1,e))}finish(e,t){this.ended=!0,this.winner=e;let n=e===this.player.team;n?this.sfx.victory():this.sfx.defeat(),this.sfx.stopMusic(),this.hud.banner(n?`Victory`:`Defeat`,`${t}. Blue ${this.blueScore} kills / ${this.blueTurrets} turrets — Red ${this.redScore} kills / ${this.redTurrets} turrets. Lv ${this.player.level} · ${Math.floor(this.player.gold)}g`)}syncHud(){let e=this.player,t=[];for(let e of this.fighters)e.alive&&t.push({x:e.pos.x,z:e.pos.z,color:e.isPlayer?`#ffe08a`:e.team===`blue`?`#6cbcff`:`#ff7b86`,r:e.isPlayer?4:3});for(let e of this.structures)e.alive&&t.push({x:e.pos.x,z:e.pos.z,color:e.team===`blue`?`#3d8dff`:`#ff4b5c`,r:e.tier===`nexus`?4:2.5});for(let e of this.bosses)e.alive&&t.push({x:e.pos.x,z:e.pos.z,color:e.kind===`titan`?`#ffd36a`:`#d7b0ff`,r:e.kind===`titan`?5.5:3.5});this.hud.setCameraLocked(this.camLocked),this.hudDots.length=0,this.hudDots.push(...t),this.hud.update({name:e.name,fighterId:e.fighterId,hp:Math.max(0,e.hp),maxHp:e.stats.maxHp,ki:e.ki,maxKi:e.maxKi,level:e.level,gold:Math.floor(e.gold),stage:eE(e.level),moveSpeed:this.moveSpeedOf(e),cds:e.cds,canBuy:yw(e.team,e.pos),items:e.items,shopIds:e.shop.map(e=>e.id)},this.timeLeft,this.blueScore,this.redScore,this.hudDots,this.blueTurrets,this.redTurrets,e.cs,e.recall>0?1-e.recall/4:0,e.attackCount%3),this.hud.root.querySelector(`#shop`)?.classList.contains(`open`)&&this.hud.renderShop(Math.floor(e.gold),e.shop,yw(e.team,e.pos),e),e.alive?this.hud.hideDeath():this.hud.showDeath(this.hudDeathKiller,e.respawn)}updateCameraIntent(){let e=this.input.consumeZoom();e&&!this.input.touchMode&&(this.camZoom=C2(this.camZoom*(e>0?1.08:.92),.72,1.42));let t=this.input.consumeCamPan();if(t.x||t.y){this.camLocked=!1;let e=this.worldPerPixel();this.camFocus.x-=t.x*e,this.camFocus.z+=t.y*e,this.clampFocus()}let n=this.input.consumeLook();n&&(this.camLocked=!1,this.camFocus.x=n.x,this.camFocus.z=n.z,this.clampFocus()),this.input.consumeRecenter()&&(this.camLocked=!0);let r=Math.hypot(this.input.state.moveX,this.input.state.moveZ)>.12;if(!this.camLocked&&r&&!this.input.cameraDragging&&(this.camLocked=!0),this.camLocked){let e=this.player.vx*.14,t=this.player.vz*.14,n=Math.hypot(e,t),r=n>2.4?2.4/n:1;this.camFocus.x=this.player.pos.x+e*r,this.camFocus.z=this.player.pos.z+t*r}}worldPerPixel(){let e=Math.max(8,this.camera.position.distanceTo(this.lookSmooth)),t=bn.degToRad(this.camera.fov);return 2*e*Math.tan(t/2)/Math.max(1,window.innerHeight)}clampFocus(){let e=Math.hypot(this.camFocus.x,this.camFocus.z);e>106&&(this.camFocus.x*=106/e,this.camFocus.z*=106/e)}render(){let e=this.input.touchMode&&window.innerHeight>=window.innerWidth,t=this.overviewCam?{y:172,z:.2,x:0}:e?{y:9.102,z:5.8*1.23,x:-1.599}:this.input.touchMode?{y:8.118,z:6.396,x:-1.476}:this.inspectCam?{y:2.4,z:4.6,x:1.6}:{y:10.578,z:6.8*1.23,x:-1.968},n=this.overviewCam||this.input.touchMode?1:this.camZoom;this.camera.fov=this.overviewCam?92:e?48:this.input.touchMode?47:46,this.camera.updateProjectionMatrix();let r=this.overviewCam?0:this.camFocus.x,i=this.overviewCam?0:this.camFocus.z,a=this.overviewCam?0:Eb(r,i);if(this.camTarget.set(r+t.x*n,t.y*n+a,i+t.z*n),this.lookTarget.set(r,this.overviewCam?0:(this.inspectCam?1.05:1.02)+a,i),!this.camPrimed||this.camera.position.distanceTo(this.camTarget)>18)this.camera.position.copy(this.camTarget),this.lookSmooth.copy(this.lookTarget),this.camPrimed=!0;else{let e=1-Math.exp(-this.lastDt*9);this.camera.position.lerp(this.camTarget,e),this.lookSmooth.lerp(this.lookTarget,e)}this.camera.lookAt(this.lookSmooth),this.scene.fog=this.overviewCam?null:this.playFog,this.scene.traverse(e=>{e.name===`cloud`&&(e.visible=!this.overviewCam)}),this.overviewCam||(this.occFader?.update(this.camera.position,{x:this.player.pos.x,y:this.player.model.position.y+1.12,z:this.player.pos.z},this.lastDt,this.structures.filter(e=>e.model&&e.tier!==`nexus`).map(e=>({model:e.model,pos:e.pos,radius:1.75}))),this.instFader?.update(this.camera.position,this.player.pos,this.lastDt)),this.lightRig&&function(e,t,n){let r=n.x,i=n.z;e.sun.position.set(r+20,32,i-10),e.sun.target.position.set(r,0,i),e.sun.target.updateMatrixWorld(),e.counter.position.set(r-18,14,i+10),e.counter.target.position.set(r,1,i),e.counter.target.updateMatrixWorld(),e.fill.position.copy(t.position),e.fill.position.y+=2.4,e.fill.target.position.set(r,1.15,i),e.fill.target.updateMatrixWorld(),oS.copy(t.position).sub(e.fill.target.position),oS.y=0,oS.lengthSq()<1e-4&&oS.set(0,0,1),oS.normalize(),e.rim.position.set(r-oS.x*14+4,13,i-oS.z*14),e.rim.target.position.set(r,1.2,i),e.rim.target.updateMatrixWorld()}(this.lightRig,this.camera,{x:r,z:i}),this.postfx?this.postfx.render():this.renderer.render(this.scene,this.camera)}resize=()=>{let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),iS(this.renderer,this.quality),this.renderer.setSize(e,t,!1),this.postfx?.setSize(e,t)};pointerWorld(){let e=this.canvas.getBoundingClientRect(),t=(this.input.state.pointerX-e.left)/e.width*2-1,n=-((this.input.state.pointerY-e.top)/e.height)*2+1;return this.ndc.set(t,n),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.ground,this.groundHit)?{x:this.groundHit.x,z:this.groundHit.z}:null}pickEnemyAtPointer(){let e=this.pointerWorld();if(!e)return null;let t=null,n=2.2;for(let r of this.hostiles(this.player.team)){let i=Z(r.pos,e);i<n&&(n=i,t=r)}if(!t){let t=this.structures.find(t=>t.alive&&t.team!==this.player.team&&!this.structureVulnerable(t)&&Z(t.pos,e)<3.2);t&&this.floatText(t.pos,`Shielded`,`#ffe08a`)}return t}hostiles(e){this.hostileBuf.length=0;for(let t of this.fillTargets())t.alive&&t.team!==e&&this.hostileBuf.push(t);return this.hostileBuf}nearestEnemy(e,t){let n=null,r=t;for(let t of this.fighters){if(!t.alive||t.team===e.team)continue;let i=Z(t.pos,e.pos);i<r&&(r=i,n=t)}return n}enemiesOf(e){return this.fighters.filter(t=>t.alive&&t.team!==e.team)}fillTargets(){this.targetBuf.length=0;for(let e of this.fighters)this.targetBuf.push({id:e.id,pos:e.pos,alive:e.alive,team:e.team,hp:e.hp,maxHp:e.stats.maxHp});for(let e of this.minions)this.targetBuf.push({id:e.id,pos:e.pos,alive:e.alive,team:e.team,hp:e.hp,maxHp:e.maxHp});for(let e of this.camps)this.targetBuf.push({id:e.id,pos:e.pos,alive:e.alive,team:`neutral`,hp:e.hp,maxHp:e.maxHp,neutral:!0});for(let e of this.bosses)this.targetBuf.push({id:e.id,pos:e.pos,alive:e.alive,team:`neutral`,hp:e.hp,maxHp:e.maxHp,neutral:!0});for(let e of this.structures)this.structureVulnerable(e)&&this.targetBuf.push({id:e.id,pos:e.pos,alive:e.alive,team:e.team,hp:e.hp,maxHp:e.maxHp});return this.targetBuf}findTarget(e){let t=this.fighters.find(t=>t.id===e);if(t)return{id:t.id,pos:t.pos,alive:t.alive,team:t.team,hp:t.hp,maxHp:t.stats.maxHp};let n=this.minions.find(t=>t.id===e);if(n)return{id:n.id,pos:n.pos,alive:n.alive,team:n.team,hp:n.hp,maxHp:n.maxHp};let r=this.camps.find(t=>t.id===e);if(r)return{id:r.id,pos:r.pos,alive:r.alive,team:`neutral`,hp:r.hp,maxHp:r.maxHp,neutral:!0};let i=this.bosses.find(t=>t.id===e);if(i)return{id:i.id,pos:i.pos,alive:i.alive,team:`neutral`,hp:i.hp,maxHp:i.maxHp,neutral:!0};let a=this.structures.find(t=>t.id===e);return a?{id:a.id,pos:a.pos,alive:a.alive,team:a.team,hp:a.hp,maxHp:a.maxHp}:null}measureScale(){let e=new ha,t=t=>!t||(e.setFromObject(t),!Number.isFinite(e.max.y)||!Number.isFinite(e.min.y))?null:Math.round((e.max.y-Math.min(0,e.min.y))*100)/100,n;this.scene.traverse(e=>{!n&&typeof e.userData.towerId==`string`&&(n=e)});let r=this.scene.getObjectByName(`blue-nexus`),i=this.minions.find(e=>e.alive)?.model,a=1/0,o=0,s=new V,c=new z,l=[];this.scene.traverse(e=>{e.name.startsWith(`canopy-`)&&l.push(e.name)});for(let e of l.length?l:[`canopy-a`,`canopy-b`,`canopy-c`,`canopy-pink`]){let t=this.scene.getObjectByName(e);if(!t?.isInstancedMesh)continue;t.geometry.computeBoundingBox();let n=t.geometry.boundingBox?.max.y??1;for(let e=0;e<t.count;e++)t.getMatrixAt(e,s),c.set(0,n,0).applyMatrix4(s),a=Math.min(a,c.y),o=Math.max(o,c.y)}let u=n?new ha().setFromObject(n):null;return{hero:t(this.player.model),heroTarget:xy(this.player.fighterId),minion:t(i),turret:t(n),turretWidth:u?Math.round((u.max.x-u.min.x)*100)/100:null,turretDepth:u?Math.round((u.max.z-u.min.z)*100)/100:null,nexus:t(r),treeMin:Number.isFinite(a)?Math.round(a*100)/100:null,treeMax:o>0?Math.round(o*100)/100:null}}burst(e,t,n){let r=this.ringPool.pop()??new G(this.ringGeo,new W({color:t,transparent:!0,opacity:.42,side:2,blending:2,depthWrite:!1})),i=r.material;i.color.setHex(t),i.opacity=.28,r.rotation.x=-Math.PI/2,r.scale.setScalar(Math.min(n,1.45)),r.position.set(e.x,Eb(e.x,e.z)+.14,e.z),r.visible=!0,this.scene.add(r),this.fx.push({mesh:r,life:.32,grow:!0,pooled:`ring`}),this.impactBits(e,t)}arcFx(e,t,n){let r=new vi,i=[];for(let n=0;n<=7;n++){let r=n/7;i.push(new z(e.x+(t.x-e.x)*r+(Math.random()-.5)*.55,1.25+Math.sin(r*Math.PI)*.65,e.z+(t.z-e.z)*r+(Math.random()-.5)*.55))}for(let e=0;e<i.length-1;e++){let t=i[e],a=i[e+1],o=new z().subVectors(a,t),s=o.length(),c=new G(new Tu(.07,.1,s,6),new W({color:n,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));c.position.copy(t).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new z(0,1,0),o.normalize()),r.add(c);let l=new G(new Tu(.16,.22,s,6),new W({color:0xfff4c2,transparent:!0,opacity:.35,blending:2,depthWrite:!1}));l.position.copy(c.position),l.quaternion.copy(c.quaternion),r.add(l)}this.scene.add(r),this.fx.push({mesh:r,life:.32})}ghostFx(e){let t=h7(e.fighterId,e.team,ET(e.level));t.position.set(e.pos.x,Eb(e.pos.x,e.pos.z),e.pos.z),t.rotation.y=e.facing,t.scale.setScalar(m7(e.fighterId,ET(e.level))),t.traverse(e=>{let t=e.material;t&&(t.transparent=!0,t.opacity=.38,t.depthWrite=!1)}),this.scene.add(t),this.fx.push({mesh:t,life:.45})}shockwave(e,t){let n=new G(new hd(.7,.16,8,28),new W({color:t,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));n.rotation.x=Math.PI/2,n.position.set(e.x,Eb(e.x,e.z)+.22,e.z),this.scene.add(n),this.fx.push({mesh:n,life:.48,grow:!0});let r=new G(new hd(1.15,.08,8,28),new W({color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));r.rotation.x=Math.PI/2,r.position.set(e.x,Eb(e.x,e.z)+.28,e.z),this.scene.add(r),this.fx.push({mesh:r,life:.4,grow:!0})}crumble(e,t){for(let n=0;n<12;n++){let r=new G(new dd(.16+n%3*.08,0),new W({color:n%2?t:0xfff1b0,transparent:!0,opacity:.95})),i=n/12*Math.PI*2;r.position.set(e.x+Math.cos(i)*.5,1.4+n%4*.45,e.z+Math.sin(i)*.5),r.userData.vx=Math.cos(i)*(2.4+n%3),r.userData.vz=Math.sin(i)*(2.4+n%3),this.scene.add(r),this.fx.push({mesh:r,life:.7,rise:-1.8})}}impactBits(e,t){for(let n=0;n<6;n++){let r=this.bitPool.pop()??new G(this.bitGeo,new W({color:t,blending:2,depthWrite:!1,transparent:!0}));r.material.color.setHex(t);let i=n/6*Math.PI*2;r.position.set(e.x+Math.cos(i)*.4,Eb(e.x,e.z)+.8,e.z+Math.sin(i)*.4),r.userData.vx=Math.cos(i)*2.2,r.userData.vz=Math.sin(i)*2.2,r.visible=!0,this.scene.add(r),this.fx.push({mesh:r,life:.28,rise:1.4,pooled:`bit`})}}hitSpark(e,t){this.vfx?.impactBurst({x:e.x,y:Eb(e.x,e.z)+.85,z:e.z},t,{size:.42}),this.impactBits(e,t)}floatText(e,t,n,r=!1){let i=this.textPool.pop()??this.makeTextSprite(),a=i.userData.canvas,o=a.getContext(`2d`);if(!o)return;o.clearRect(0,0,a.width,a.height),o.font=r?`bold 26px Trebuchet MS, sans-serif`:`bold 22px Trebuchet MS, sans-serif`,o.textAlign=`center`,o.lineWidth=r?4:3,o.strokeStyle=`#10141c`,o.strokeText(t,128,78),o.fillStyle=n,o.fillText(t,128,78);let s=i.material.map;s&&(s.needsUpdate=!0);let c=i.material;c.opacity=r?.95:.78,i.scale.set(r?.52:.42,r?.26:.21,1),i.position.set(e.x,Eb(e.x,e.z)+(r?1.85:1.7),e.z),i.visible=!0,this.scene.add(i),this.fx.push({mesh:i,life:r?.55:.62,maxLife:r?.55:.62,rise:r?.85:.48,pooled:`text`})}updateFx(e){for(let t=this.fx.length-1;t>=0;t--){let n=this.fx[t];if(n.life-=e,n.rise&&(n.mesh.position.y+=n.rise*e),n.pooled===`text`){let e=n.mesh.material;e.opacity=Math.max(0,n.life/(n.maxLife??.8))}else if(n.pooled===`slash`){let t=n.mesh.material;t.opacity=Math.max(0,n.life/.18),n.mesh.rotation.z+=e*4.5}n.mesh.userData.vx?(n.mesh.position.x+=n.mesh.userData.vx*e,n.mesh.position.z+=n.mesh.userData.vz*e):n.grow&&n.mesh.scale.multiplyScalar(1+e*1.15),n.life<=0&&(this.scene.remove(n.mesh),n.pooled===`bit`?this.bitPool.push(n.mesh):n.pooled===`text`?this.textPool.push(n.mesh):n.pooled===`ring`?this.ringPool.push(n.mesh):n.pooled===`trail`?this.trailPool.push(n.mesh):n.pooled===`slash`?this.slashPool.push(n.mesh):(n.mesh.userData.vrm||n.mesh.userData.customGlb)&&x7(n.mesh),this.fx.splice(t,1))}}buildPools(){for(let e=0;e<36;e++)this.projPool.push(this.makeProjectileMesh());for(let e=0;e<48;e++)this.bitPool.push(new G(this.bitGeo,new W({color:0xffffff,blending:2,depthWrite:!1,transparent:!0})));for(let e=0;e<18;e++)this.textPool.push(this.makeTextSprite());for(let e=0;e<16;e++)this.ringPool.push(new G(this.ringGeo,new W({color:0xffffff,transparent:!0,opacity:.78,side:2,blending:2,depthWrite:!1})));for(let e=0;e<20;e++)this.trailPool.push(new G(this.trailGeo,new W({color:0xffffff,transparent:!0,opacity:.55,blending:2,depthWrite:!1})));for(let e=0;e<12;e++)this.slashPool.push(new G(this.slashGeo,new W({color:0xffffff,transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2})))}makeProjectileMesh(){let e=new G(this.boltGeo,new W({color:0xffffff,transparent:!0,opacity:.95})),t=new G(this.haloGeo,new W({color:0xffffff,transparent:!0,opacity:.35,blending:2,depthWrite:!1}));return t.name=`halo`,e.add(t),e}takeProjectile(e,t){let n=this.projPool.pop()??this.makeProjectileMesh();n.geometry=e?this.skillGeo:this.boltGeo,n.material.color.setHex(t);let r=n.getObjectByName(`halo`);if(r){let n=r.material;n.color.setHex(t),r.scale.setScalar(e?1.28:1),n.opacity=e?.55:.35}return n.visible=!0,n}makeTextSprite(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=new Ss(new cs({map:new vu(e),depthTest:!1,transparent:!0}));return t.userData.canvas=e,t.scale.set(.62,.31,1),t}buildTelegraphs(){this.aimLine=new G(new fd(.72,1),new W({color:0x9aecff,transparent:!0,opacity:.82,side:2,depthWrite:!1})),this.aimLine.rotation.x=-Math.PI/2,this.aimLine.visible=!1,this.aimLine.name=`skill-telegraph`,this.scene.add(this.aimLine),this.aimRing=new G(new pd(.86,1,32),new W({color:0xffe08a,transparent:!0,opacity:.9,side:2,depthWrite:!1})),this.aimRing.rotation.x=-Math.PI/2,this.aimRing.visible=!1,this.scene.add(this.aimRing),this.aimCone=new G(new wu(1,18,-Math.PI/5,Math.PI*.4),new W({color:0xffd27a,transparent:!0,opacity:.42,side:2,depthWrite:!1})),this.aimCone.rotation.x=-Math.PI/2,this.aimCone.visible=!1,this.aimCone.name=`skill-cone`,this.scene.add(this.aimCone)}updateTelegraph(e){this.telegraphT=Math.max(0,this.telegraphT-e);let t=!!this.input.state.aiming||this.telegraphT>0;if(!this.aimLine||!this.aimRing)return;if(!t||!this.player.alive){this.aimLine.visible=!1,this.aimRing.visible=!1,this.aimCone&&(this.aimCone.visible=!1);return}let n=this.input.state.aiming?this.currentAim():this.telegraphAim??this.currentAim(),r=n.x-this.player.pos.x,i=n.z-this.player.pos.z,a=Math.max(1.2,Math.hypot(r,i)),o=this.input.state.aiming??this.telegraphSlot,s=o===`Q`||o===`E`,c=o===`E`;this.aimLine.visible=s&&!c,this.aimLine.scale.set(1,a,1),this.aimLine.position.set(this.player.pos.x+r*.5,Eb(this.player.pos.x+r*.5,this.player.pos.z+i*.5)+.12,this.player.pos.z+i*.5),this.aimLine.rotation.set(-Math.PI/2,Math.atan2(r,i),0),this.aimCone&&(this.aimCone.visible=c,this.aimCone.position.set(this.player.pos.x,Eb(this.player.pos.x,this.player.pos.z)+.11,this.player.pos.z),this.aimCone.rotation.set(-Math.PI/2,0,-Math.atan2(r,i)),this.aimCone.scale.setScalar(Math.max(2.4,a)));let l=o===`R`?4.6:o===`W`?3.4:2.2;this.aimRing.visible=o===`W`||o===`R`||!o,this.aimRing.scale.setScalar(l);let u=o===`W`||o===`R`?this.player.pos:n;this.aimRing.position.set(u.x,Eb(u.x,u.z)+.1,u.z)}dashTrail(e,t,n){for(let r=1;r<=4;r++){let i=r/5,a=this.trailPool.pop()??new G(this.trailGeo,new W({color:n,transparent:!0,opacity:.55,blending:2,depthWrite:!1}));a.material.color.setHex(n);let o=e.x+(t.x-e.x)*i,s=e.z+(t.z-e.z)*i;a.position.set(o,Eb(o,s)+.7,s),a.visible=!0,this.scene.add(a),this.fx.push({mesh:a,life:.22,pooled:`trail`})}}debugUnits(){let e=e=>{if(!e)return null;let t=new ha().setFromObject(e),n=0,r=0,i=null;return e.traverse(e=>{if(!e.isMesh||(n+=1,e.isSkinnedMesh&&(r+=1),i))return;let t=Array.isArray(e.material)?e.material[0]:e.material;i={type:t?.type,color:t?.color?.getHex?.()??null,map:!!t?.map,fade:t?.userData?.acFadeUniform?.value??null,emissive:t?.emissiveIntensity??null}}),{name:e.name,visible:e.visible,meshes:n,skinned:r,pos:e.position.toArray(),box:{min:t.min.toArray(),max:t.max.toArray()},mat:i}},t=this.player.model.getObjectByName(`spawn-shield`),n=this.structures.find(e=>e.model&&e.tier!==`nexus`);return{camp:e(this.camps[0]?.model??null),minion:e(this.minions.find(e=>e.alive)?.model??null),turret:e(n?.model??null),shield:t?{visible:t.visible,scale:this.player.model.scale.x}:null}}exposeDebug(){window.__AETHER__={ready:!0,screen:`match`,snapshot:()=>({time:this.time,timeLeft:this.timeLeft,blueScore:this.blueScore,redScore:this.redScore,player:{name:this.player.name,fighter:this.player.fighterId,hp:this.player.hp,x:this.player.pos.x,y:this.player.model.position.y,z:this.player.pos.z,gold:Math.floor(this.player.gold),xp:this.player.xp,inSpawn:yw(this.player.team,this.player.pos),canBuy:yw(this.player.team,this.player.pos),baseWard:this.player.baseWard,inBase:bw(this.player.team,this.player.pos),spawn:{...vw(this.player.team),r:4.6},shop:this.player.shop.map(e=>({...e})),cs:this.player.cs,blueTurrets:this.blueTurrets,redTurrets:this.redTurrets,level:this.player.level,items:this.player.items,alive:this.player.alive,facing:this.player.facing,vx:this.player.vx,vz:this.player.vz,recall:this.player.recall,windup:this.player.windup,attackCd:this.player.attackCd,cds:{...this.player.cds},attackCount:this.player.attackCount,atkBuf:this.player.atkBuf,attackHeld:this.input.state.attackHeld,attackTarget:this.player.attackTarget,moveX:this.input.state.moveX,moveZ:this.input.state.moveZ,moveSpeed:this.moveSpeedOf(this.player),baseMoveSpeed:a2(this.player.fighterId),heldKeys:this.input.heldCodes(),clip:this.player.model.getObjectByName(`glb-pivot`)?.children[0]?.userData.activeClip??null,modelYaw:this.player.model.rotation.y,floorLift:this.player.model.userData.floorLift??0,floorMin:this.player.model.userData.floorMin??0},shake:0,hitStop:this.hitStop,zoom:this.camZoom,fighters:this.fighters.length,roster:this.fighters.map(e=>({id:e.id,team:e.team,lane:e.lane,x:e.pos.x,z:e.pos.z,hp:e.hp,gold:Math.floor(e.gold),level:e.level,shop:e.shop.map(e=>({...e})),items:e.shop.map(e=>e.id),inSpawn:yw(e.team,e.pos),baseWard:e.baseWard,alive:e.alive,player:e.isPlayer,fighter:e.fighterId,clip:e.model.getObjectByName(`glb-pivot`)?.children[0]?.userData.activeClip??null,yaw:e.model.rotation.y,facing:e.facing})),minions:this.minions.filter(e=>e.alive).length,minionHp:this.minions.filter(e=>e.alive).map(e=>({id:e.id,team:e.team,lane:e.lane,hp:e.hp,x:e.pos.x,z:e.pos.z,t:e.t})),attackT:this.player.model.userData.attackT??0,towers:this.structures.filter(e=>e.alive).length,turretDeaths:this.turretDeaths,botTurretDeaths:this.botTurretDeaths,titanDamaged:this.titanDamaged,titanHp:(()=>{let e=this.bosses.find(e=>e.kind===`titan`);return e?Math.max(0,e.hp):null})(),turretsDown:{top:this.structures.filter(e=>e.lane===`top`&&e.tier!==`nexus`&&!e.alive).length,mid:this.structures.filter(e=>e.lane===`mid`&&e.tier!==`nexus`&&!e.alive).length,bot:this.structures.filter(e=>e.lane===`bot`&&e.tier!==`nexus`&&!e.alive).length},structures:this.structures.map(e=>({id:e.id,hp:e.hp,maxHp:e.maxHp,alive:e.alive,targetId:e.targetId,aggroId:e.aggroId,x:e.pos.x,z:e.pos.z,tier:e.tier,lane:e.lane,team:e.team})),ended:this.ended,turretFalls:this.turretFalls.map(e=>({...e})),firstNexusHit:this.firstNexusHit,nexusHp:{blue:this.structures.find(e=>e.id===`blue-nexus`)?.hp??0,red:this.structures.find(e=>e.id===`red-nexus`)?.hp??0},fps:this.fps,cliffs:0,props:lw.length,trees:vT().length,mapScale:2,rigged:this.player.model.getObjectByName(`glb-pivot`)?.children[0]?.userData.rigged===!0,telegraph:!!this.aimLine?.visible,debugUnits:this.debugUnits(),recall:this.player.recall,camera:{locked:this.camLocked,focusX:this.camFocus.x,focusZ:this.camFocus.z,x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z,fov:this.camera.fov}}),cast:e=>this.cast(this.player,e,{x:this.player.pos.x+Math.sin(this.player.facing)*6,z:this.player.pos.z+Math.cos(this.player.facing)*6}),attack:()=>{let e=X[this.player.fighterId].range+.85,t=this.nearestAttackTarget(this.player,e)??this.smartTarget(this.player,12);t&&Z(this.player.pos,t.pos)<=e?(this.basicAttack(this.player,t),this.player.windup=0,this.releaseAttack(this.player)):this.whiffAttack(this.player)},teleportNearEnemyTower:()=>{let e=this.nextObjective(this.player);e&&(this.player.pos={x:e.pos.x-3,z:e.pos.z-3})},smashObjective:()=>{let e=this.nextObjective(this.player);e&&this.hurt(e.id,e.maxHp*2,this.player,!1)},killStructure:e=>{let t=this.structures.find(t=>t.id===e);t?.alive&&this.shatter(t,t.team===`blue`?`red`:`blue`,null)},attackObjective:()=>{let e=this.nextObjective(this.player);e&&(this.basicAttack(this.player,e),this.player.windup=0,this.releaseAttack(this.player))},lastHitNearestMinion:()=>{let e=this.minions.filter(e=>e.alive&&e.team!==this.player.team).sort((e,t)=>Z(e.pos,this.player.pos)-Z(t.pos,this.player.pos))[0];e&&(this.player.pos={x:e.pos.x-1.6,z:e.pos.z-1.6},this.hurt(e.id,e.hp+5,this.player,!1))},openCore:()=>{for(let e of this.structures)e.team===`red`&&e.tier!==`nexus`&&e.alive&&this.shatter(e,`blue`,this.player)},inspect:e=>{this.inspectCam=e,this.camPrimed=!1},overview:e=>{this.overviewCam=e,this.camPrimed=!1},ko:()=>{let e=this.player.team===`blue`?`red`:`blue`;this.hurt(this.player.id,this.player.stats.maxHp*4,null,!0,e)},holdBind:e=>{let t=this.player.model.getObjectByName(`glb-pivot`)?.children[0];t&&(t.userData.holdBind=e)},holdAttack:e=>{this.player.model.userData.holdAttack=e,typeof e==`number`&&(this.player.model.userData.attackT=e)},face:e=>{this.player.facing=e,this.player.model.rotation.y=e},teleport:(e,t)=>{this.player.pos={x:e,z:t},eT(this.player.pos,tw,!0),this.player.vx=0,this.player.vz=0,this.camPrimed=!1,this.camLocked=!0},recall:()=>this.startRecall(this.player),setHp:e=>{this.player.hp=e},setGold:(e,t)=>{let n=t?this.fighters.find(e=>e.id===t):this.player;n&&(n.gold=e)},buy:e=>this.buy(e),sell:e=>this.sell(e),undo:()=>this.undo(),buyRecommended:()=>{let e=this.nextRecommended(this.player);return e&&this.buy(e),e},hurtPlayer:e=>this.hurt(this.player.id,e,null,!1,this.player.team===`blue`?`red`:`blue`),finishRecall:()=>{this.player.recall>0&&(this.player.recall=.001)},teleportFighter:(e,t,n)=>{let r=this.fighters.find(t=>t.id===e);r&&(r.pos={x:t,z:n},eT(r.pos,tw,!0))},attackNow:()=>this.whiffAttack(this.player),blocked:(e,t)=>{let n={x:e,z:t};return eT(n,tw,!0),Math.hypot(n.x-e,n.z-t)>.05},nearestSolid:e=>bT(this.player.pos.x,this.player.pos.z,e),slideInto:(e,t=28)=>{let n=bT(this.player.pos.x,this.player.pos.z,e);if(!n)return null;let r={x:this.player.pos.x-n.x,z:this.player.pos.z-n.z},i=Math.hypot(r.x,r.z)||1,a={x:n.x+r.x/i*(n.r+tw+1.6),z:n.z+r.z/i*(n.r+tw+1.6)},o={x:n.x-a.x,z:n.z-a.z},s=Math.hypot(o.x,o.z)||1,c=xT(a.x,a.z,o.x/s*.22,o.z/s*.22,t),l=c[c.length-1];return{solid:n,start:a,end:l,crossed:c.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<n.r*.55),lateral:Math.abs((l.x-a.x)*(-o.z/s)+(l.z-a.z)*(o.x/s)),path:c}},minionBlocked:()=>{let e=vT()[0],t=this.minions.find(e=>e.alive);if(!e||!t)return null;t.pos={x:e.x+e.r+nw+.8,z:e.z};let n=xT(t.pos.x,t.pos.z,-.2,0,24,nw);return t.pos={...n[n.length-1]},{tree:e,end:t.pos,crossed:n.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<e.r*.5)}},brushes:()=>this.brushPoints,solidCounts:()=>{let e={};for(let t of yT())e[t.kind??`solid`]=(e[t.kind??`solid`]??0)+1;return e},propsOf:e=>function(e){return lw.filter(t=>t.kind===e)}(e),measureScale:()=>this.measureScale(),terrain:(e,t)=>vb(e,t),manualClock:e=>{this.manualClock=e,this.timer.update()},botSim:e=>{this.botSim=e},surface:(e,t)=>Eb(e,t),turretOpacity:e=>{let t=this.structures.find(t=>t.id===e);if(!t?.model)return null;let n=new Set([`range-ring`,`tower-shield`,`minion-pip`,`tower-shadow`]),r=1;return t.model.traverse(e=>{if(!e.isMesh||n.has(e.name))return;let t=Array.isArray(e.material)?e.material[0]:e.material;t&&`opacity`in t&&(r=Math.min(r,t.opacity))}),r},step:(e,t=1/30,n=!0)=>{let r=Math.max(1,Math.round(e/t));this.lastDt=t;for(let e=0;e<r;e++)this.ended?this.poseFinale(t):this.update(t);return n&&this.render(),this.time},dashThrough:e=>{let t=bT(this.player.pos.x,this.player.pos.z,e);if(!t)return null;let n={x:t.x-t.r-tw-1.4,z:t.z},r={...n},i=[{...r}],a=t.r*2+tw*2+3.2,o=Math.ceil(a/.28);for(let e=0;e<o;e++)iT(r,a/o,0,tw,!0),i.push({x:r.x,z:r.z});let s=i.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<t.r*.72);return{solid:t,start:n,end:r,crossed:s,inside:s,path:i}},clearance:()=>{let e=[];for(let t of[`top`,`mid`,`bot`])for(let n=1;n<24;n++){let r=E2(f2[t],n/24);if(this.structures.some(e=>Z(e.pos,r)<(e.tier===`nexus`?3.4:2.7)))continue;let i={x:r.x,z:r.z};eT(i,tw,!0),Math.hypot(i.x-r.x,i.z-r.z)>.08&&e.push({lane:t,x:r.x,z:r.z})}let t=[];for(let e of h2.camps){let n=E2(f2.mid,.5),r=1/0;for(let t of[`top`,`mid`,`bot`])for(let i=0;i<=16;i++){let a=E2(f2[t],i/16),o=Math.hypot(a.x-e.x,a.z-e.z);o<r&&(r=o,n=a)}for(let r=1;r<8;r++){let i=r/8,a=e.x+(n.x-e.x)*i,o=e.z+(n.z-e.z)*i,s={x:a,z:o};eT(s,tw,!0),Math.hypot(s.x-a,s.z-o)>.08&&t.push({x:a,z:o})}}return{laneHits:e,jungleHits:t}},setLevel:e=>{this.player.level=Math.max(1,Math.min(10,Math.round(e))),this.refreshStats(this.player),this.ascend(this.player,ET(this.player.level))},rigDebug:()=>{let e=this.player.model.getObjectByName(`glb-pivot`)?.children[0];if(!e)return null;let t=[`hips`,`upperArmL`,`lowerArmL`,`handL`,`upperArmR`,`lowerArmR`,`handR`,`upperLegL`,`lowerLegL`,`footL`,`upperLegR`,`lowerLegR`],n={};for(let r of t){let t=e.getObjectByName(r);if(!t)continue;let i=new z;t.getWorldPosition(i),n[r]={x:+i.x.toFixed(3),y:+i.y.toFixed(3),z:+i.z.toFixed(3),rx:+t.rotation.x.toFixed(3),ry:+t.rotation.y.toFixed(3),rz:+t.rotation.z.toFixed(3)}}let r=0,i=0,a={},o={};e.traverse(e=>{if(e.isSkinnedMesh){r+=1;let t=e.geometry.getAttribute(`skinIndex`),n=e.geometry.getAttribute(`skinWeight`),i=e.geometry.getAttribute(`position`),s=e.skeleton?.bones??[];if(t&&n&&i){e.skeleton?.update();let r={},c=new z;for(let o=0;o<t.count;o++){let l=0,u=-1;for(let e=0;e<4;e++){let r=n.getComponent(o,e);r>u&&(u=r,l=t.getComponent(o,e))}let d=s[l]?.name??String(l);if(a[d]=(a[d]??0)+1,d===`handL`||d===`handR`||d===`footL`||d===`footR`){c.fromBufferAttribute(i,o),e.applyBoneTransform(o,c),e.localToWorld(c);let t=r[d]??{x:0,y:0,z:0,n:0};t.x+=c.x,t.y+=c.y,t.z+=c.z,t.n+=1,r[d]=t}}for(let[e,t]of Object.entries(r))o[e]={x:+(t.x/t.n).toFixed(3),y:+(t.y/t.n).toFixed(3),z:+(t.z/t.n).toFixed(3),n:t.n}}}else e.isMesh&&(i+=1)});let s={};for(let n of t){let t=e.getObjectByName(n);t&&(s[n]={x:+t.position.x.toFixed(3),y:+t.position.y.toFixed(3),z:+t.position.z.toFixed(3)})}let c=new ha().setFromObject(this.player.model);return{bodyWidth:+(c.max.x-c.min.x).toFixed(3),bodyDepth:+(c.max.z-c.min.z).toFixed(3),bodyHeight:+(c.max.y-c.min.y).toFixed(3),rigged:e.userData.rigged===!0,armDrop:e.userData.armDrop??null,idleDrop:e.userData.idleDrop??null,armAPose:e.userData.armAPose??null,armVerts:e.userData.armVerts??null,outerBones:e.userData.outerBones??null,rigFailed:e.userData.rigFailed??null,localForward:e.userData.localForward??null,rigHeight:e.userData.rigHeight??null,joints:s,bones:e.userData.rigBones??null,skinned:r,plain:i,dominant:a,pose:n,meshHands:o,attackT:this.player.model.userData.attackT??0}}}}},nE=class{canvas;renderer;scene=new ea;camera=new Tp(36,1,.1,90);clock=new sh;fighter=null;fighterId=null;yaw=.18;pose=0;running=!1;dragging=!1;lastX=0;raf=0;rim=null;constructor(e){this.canvas=e,this.renderer=new ay({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=bt,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.scene.fog=new Ei(0xb9dcff,22,58),this.buildStage(),this.bind(),this.resize()}start(){this.running||(this.running=!0,this.clock.start(),this.loop())}setFighter(e,t=!1){if(this.fighter&&this.fighterId===e&&!t)return;this.fighter&&(this.scene.remove(this.fighter),x7(this.fighter));let n=h7(e,`blue`,1);n.scale.setScalar(p7(e)),n.position.y=.34,n.rotation.y=this.yaw,n.userData.burst=t,this.scene.add(n),this.fighter=n,this.fighterId=e,t&&(this.pose=.7);let r=X[e].accent;this.rim&&this.rim.color.setHex(r),this.pulse(r),this.resize()}resize(){let e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1);let n=t>e,r=t<460;if(this.fighter&&this.fighterId){let e=n?.92:r?.98:1.05;this.fighter.scale.setScalar(p7(this.fighterId)*e)}let i=this.fighterId?S5[this.fighterId]:null,a=!!this.fighter?.userData.customGlb,o=i?i.wings?i.scale>=1.12?1.92:1.74:i.scale>=1.16?1.62:i.scale>1.04?1.22:1.08:1;a&&(o=i?.wings||this.fighterId===`roku`?Math.max(o,1.78):Math.max(o,1.16)),(r||t<280)&&(o=i?.wings?Math.max(o,2.02):Math.min(o,1.18)),n?(this.camera.position.set(0,1.85,5.6*o),this.camera.lookAt(0,1.05,0)):r?(this.camera.position.set(0,1.7,5.2*o),this.camera.lookAt(0,1.02,0)):(this.camera.position.set(0,1.9,5.8*o),this.camera.lookAt(0,1.1,0))}dispose(){this.running=!1,cancelAnimationFrame(this.raf),this.canvas.removeEventListener(`pointerdown`,this.onDown),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),window.removeEventListener(`pointercancel`,this.onUp),this.fighter&&x7(this.fighter),this.renderer.dispose()}buildStage(){this.scene.add(this.skyDome()),this.scene.add(new pp(0xe7f6ff,7311192,1.18));let e=new am(0xfff1cc,2.45);e.position.set(5,10,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);let t=new am(0xfff4e4,.78);t.position.set(-4,5,7),this.scene.add(t),this.rim=new nm(8257535,1.4,12),this.rim.position.set(-2.2,2.6,-2.4),this.scene.add(this.rim);let n=new G(new wu(18,64),ux(4168274));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,n.position.y=-.02,this.scene.add(n);let r=new G(new Tu(1.7,1.95,.32,48),ux(0xf4efe2,0xffe08a,.12,0xfff1b0,.35));r.position.y=.14,r.receiveShadow=!0,r.castShadow=!0,this.scene.add(r);let i=new G(new Tu(1.42,1.42,.06,48),new Ed({color:0xd8f6ff,transparent:!0,opacity:.45,roughness:.08,metalness:.1}));i.position.y=.32,this.scene.add(i);let a=new G(new hd(1.82,.055,12,64),fx(8057087,.95));a.rotation.x=Math.PI/2,a.position.y=.34,a.name=`stage-ring`,this.scene.add(a);let o=new G(new hd(1.48,.03,10,48),fx(0xffe08a,.8));o.rotation.x=Math.PI/2,o.position.y=.36,o.name=`stage-ring-2`,this.scene.add(o);for(let e=0;e<7;e++){let t=Math.PI*.18+e/6*Math.PI*1.64,n=new G(new hd(2.6,.14,8,24,Math.PI),ux(0xf7f4ea,0xffe08a,.1,0xfff1b0,.25));n.position.set(Math.cos(t)*13.5,.15,-Math.abs(Math.sin(t))*13.5-2.2),n.rotation.y=-t+Math.PI/2,n.rotation.z=Math.PI,this.scene.add(n);let r=new G(new Tu(.16,.22,3.4,12),ux(0xfff8ee,0xffe08a,.06));r.position.set(Math.cos(t)*13.5,1.7,-Math.abs(Math.sin(t))*13.5-2.2),this.scene.add(r);let i=new G(new K(.22,10,8),ux(0xffe08a,0xffe08a,.35));i.position.set(r.position.x,3.5,r.position.z),this.scene.add(i)}let s=new G(new hd(18.5,.7,8,48),ux(0xe8eef6,0xffe08a,.05));s.rotation.x=Math.PI/2,s.position.y=1.8,this.scene.add(s);let c=new G(new hd(20.4,.42,8,48),ux(0xf7f1e4));c.rotation.x=Math.PI/2,c.position.y=3.1,this.scene.add(c);for(let e=0;e<6;e++){let t=new vi,n=new W({color:0xfffaf2,transparent:!0,opacity:.88});for(let e=0;e<4;e++){let r=new G(new K(1.1+e%2*.3,10,8),n);r.position.set((e-1.5)*1.1,e%2*.25,0),r.scale.set(1.4,.55,1),t.add(r)}let r=e/6*Math.PI*2;t.position.set(Math.cos(r)*16,6.5+e%2,Math.sin(r)*16-4),t.name=`cloud`,this.scene.add(t)}}skyDome(){let e=new Cd({side:1,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vPos;
        void main() {
          vec3 n = normalize(vPos);
          float h = n.y;
          vec3 zenith = vec3(0.18, 0.46, 0.92);
          vec3 mid = vec3(0.42, 0.72, 0.98);
          vec3 horizon = vec3(1.0, 0.86, 0.62);
          vec3 col = mix(horizon, mid, smoothstep(-0.02, 0.28, h));
          col = mix(col, zenith, smoothstep(0.22, 0.85, h));
          float sun = pow(max(dot(n, normalize(vec3(0.35, 0.42, 0.28))), 0.0), 48.0);
          col += vec3(1.0, 0.92, 0.7) * sun;
          gl_FragColor = vec4(col, 1.0);
        }
      `}),t=new G(new K(48,32,20),e);return t.frustumCulled=!1,t}pulse(e){let t=new G(new pd(.4,.72,32),new W({color:e,transparent:!0,opacity:.85,side:2}));t.rotation.x=-Math.PI/2,t.position.y=.38,t.name=`select-burst`,this.scene.add(t)}bind(){this.canvas.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointermove`,this.onMove),window.addEventListener(`pointerup`,this.onUp),window.addEventListener(`pointercancel`,this.onUp)}onDown=e=>{this.dragging=!0,this.lastX=e.clientX;try{this.canvas.setPointerCapture(e.pointerId)}catch{}};onMove=e=>{if(!this.dragging)return;let t=e.clientX-this.lastX;this.lastX=e.clientX,this.yaw+=t*.01};onUp=()=>{this.dragging=!1};loop=()=>{if(!this.running)return;let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.fighter&&(this.fighter.rotation.y=this.yaw,this.pose=Math.max(0,this.pose-e),this.fighter.userData.burst=this.pose>0,y7(this.fighter,t,!1,this.pose>0,e));let n=this.scene.getObjectByName(`stage-ring`);n&&(n.rotation.z+=e*.7);let r=this.scene.getObjectByName(`stage-ring-2`);r&&(r.rotation.z-=e*.45),this.scene.traverse(t=>{t.name===`cloud`&&(t.position.x+=e*.25)});let i=this.scene.getObjectByName(`select-burst`);if(i){i.scale.multiplyScalar(1+e*2.4);let t=i.material;t.opacity-=e*1.6,t.opacity<=0&&this.scene.remove(i)}this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(this.loop)}},rE=[{id:`rift-conquest`,name:`Rift Conquest`,blurb:`5v5 · 3-Lane Flagship`,playable:!0,tone:`#7a5cff`},{id:`play-solo`,name:`Play Solo`,blurb:`5v5 Bot Match · 7 min · vs AI`,playable:!0,tone:`#3aa0ff`},{id:`practice`,name:`Practice Arena`,blurb:`Free-roam · Skill and Build Testing`,playable:!0,tone:`#2ecf9a`},{id:`colosseum`,name:`Colosseum Brawl`,blurb:`5v5 Circular Arena`,playable:!1,tone:`#ff8a3c`},{id:`rift-rush`,name:`Random Rift Rush`,blurb:`5v5 · 1-Lane`,playable:!1,tone:`#ff5d8f`},{id:`joust`,name:`Duelist Joust`,blurb:`3v3 · 1-Lane + Jungle`,playable:!1,tone:`#5ce1ff`}],iE=[{id:`welcome`,title:`Welcome to the Aether Circuit`,body:`Skribz, the stadium is open. Pick a fighter, lock three relics, push with your lane minions, and break the enemy Aether Core.`},{id:`rift`,title:`Rift Conquest is live`,body:`The flagship 3-lane battle is ready. Call Top, Mid, Bot, or Jungle before you confirm.`},{id:`practice`,title:`Practice Arena unlocked`,body:`Free-roam the stadium, test skills, and try relic builds with no match timer.`}],aE=[{name:`Lyra`,status:`Online`,note:`Ready for Rift Conquest`},{name:`Nox`,status:`In a match`,note:`Jungling as Zeph`},{name:`Mira`,status:`Online`,note:`Tuning a Kaelo build`},{name:`Bram`,status:`Offline`,note:`Last seen in Practice Arena`}],oE=[`All`,`Attacker`,`Speedster`,`All-Rounder`,`Defender`,`Support`,`Evil`],sE=[{id:`top`,label:`Top`},{id:`mid`,label:`Mid`},{id:`bot`,label:`Bot`},{id:`jungle`,label:`Jungle`}],cE=`aether-clash-lobby`;function lE(e){return b2(e).allies}var uE=document.querySelector(`#app`);if(!uE)throw Error(`Missing #app`);var dE=uE,fE={ready:!1,screen:`loading`};function pE(e,t,n){let r=document.querySelector(`#boot-status`),i=document.querySelector(`#boot-fill`);r&&(r.textContent=`${n} · ${e}/${t}`),i&&(i.style.width=`${Math.round(e/Math.max(1,t)*100)}%`)}window.__AETHER__=fE,async function(){try{await C6(pE),await _5(pE),await C9(pE)}catch(e){let t=document.querySelector(`#boot-status`);throw t&&(t.textContent=`Could not load fighter models. Refresh to retry.`),e}document.querySelector(`#boot-load`)?.remove(),fE.ready=!0,fE.screen=`home`;let e=()=>{cy.unlock(),cy.lobby()};window.addEventListener(`pointerdown`,e,{once:!0}),window.addEventListener(`touchstart`,e,{once:!0}),function(e,t){var n;let r=function(){try{let e=localStorage.getItem(cE);if(e)return JSON.parse(e)}catch{}return{featured:`voltrix`,items:[`kinetic-gauntlet`,`zephyr-boots`,`harmony-charm`],claimed:[]}}(),i=`home`,a=null,o=(n=r.featured,y2.includes(n)?n:`voltrix`),s=o,c=r.items.filter(e=>_2.some(t=>t.id===e)).slice(0,3);for(;c.length<3;)c.push(_2[c.length].id);let l=new Set(r.claimed),u=`rift-conquest`,d=`mid`,f=`All`,p=!1,m=null,h=null,g=()=>function(e){localStorage.setItem(cE,JSON.stringify(e))}({featured:o,items:c,claimed:[...l]}),_=e=>{i=e,a=null,p=!1,window.__AETHER__={ready:!0,screen:e},E()},v=0,y=(e,t)=>{m?.dispose();let n=document.createElement(`canvas`);n.className=`lobby-canvas`,n.id=`lobby-view`,e.prepend(n),m=new nE(n),m.start(),m.resize();let r=++v;l7([t]).then(()=>{r===v&&m&&(m.setFighter(t),m.resize())}).catch(e=>{console.warn(`Could not load fighter ${t}`,e)})},b=e=>`<img class="portrait" alt="${X[e].name}" src="${TC(e)}">`,x=()=>{if(a===`mail`)return`<div class="modal" id="modal"><div class="modal-card">
        <header><h2>Mail</h2><button class="icon-close" data-close type="button">Close</button></header>
        <div class="modal-scroll">${iE.map(e=>`
          <article class="mail-row">
            <h3>${e.title}</h3>
            <p>${e.body}</p>
            <button type="button" data-claim="${e.id}" ${l.has(e.id)?`disabled`:``}>${l.has(e.id)?`Claimed`:`Claim`}</button>
          </article>`).join(``)}</div>
      </div></div>`;if(a===`fighters`){let e=y2.filter(e=>f===`All`||(f===`Evil`?X[e].evil:X[e].role===f)),t=X[o];return`<div class="modal" id="modal"><div class="modal-card wide fighters-modal">
        <header><h2>Fighters</h2><button class="icon-close" data-close type="button">Close</button></header>
        <div class="inspect-pane">
          <div class="inspect-stage" id="inspect-host"></div>
          <div class="inspect-copy">
            <div class="role-badge">${t.role}${t.evil?` · EVIL`:``}</div>
            <h3>${t.name}</h3>
            <p>${t.title} · ${t.element}</p>
            <p>${t.passive}</p>
          </div>
        </div>
        <div class="role-tabs" id="role-filter">
          ${oE.map(e=>`<button type="button" data-role="${e}" class="${f===e?`selected`:``}">${e}</button>`).join(``)}
        </div>
        <div class="modal-scroll">
          <div class="portrait-grid fighters-grid">${e.map(e=>`
            <button class="portrait-tile ${o===e?`selected`:``}" data-inspect="${e}" type="button" style="--role:${EC[X[e].role]??`#5ce1ff`}">
              ${X[e].evil?`<i class="evil-tag">EVIL</i>`:``}
              ${b(e)}
              <span>${X[e].name}</span>
            </button>`).join(``)}</div>
        </div>
      </div></div>`}return a===`relics`?`<div class="modal" id="modal"><div class="modal-card wide">
        <header><h2>Relics / Shop · ${c.length}/3</h2><button class="icon-close" data-close type="button">Close</button></header>
        <div class="modal-scroll relic-grid">${_2.map(e=>`
          <button class="relic-card ${c.includes(e.id)?`selected`:``}" data-item="${e.id}" type="button">
            <strong>${e.name}</strong>
            <span>${e.stats}</span>
            <p>${e.blurb}</p>
          </button>`).join(``)}</div>
      </div></div>`:`<div class="modal" id="modal"><div class="modal-card">
      <header><h2>Friends</h2><button class="icon-close" data-close type="button">Close</button></header>
      <div class="modal-scroll">${aE.map(e=>`
        <article class="friend-row">
          <div class="profile-mark">${e.name[0]}</div>
          <div><strong>${e.name}</strong><span>${e.status} · ${e.note}</span></div>
        </article>`).join(``)}
        <button class="ghost-wide" id="invite-friend" type="button">Invite a friend</button>
        <p class="muted" id="invite-note">Invites are a placeholder for now. Share the stadium link with your squad.</p>
      </div>
    </div></div>`},S=()=>{let e=X[s],t=y2.filter(e=>f===`All`||(f===`Evil`?X[e].evil:X[e].role===f)),n=lE(s),r=[`top`,`bot`,`jungle`,`mid`];return`
      <section class="lobby select" data-screen="select">
        <header class="mode-head select-head">
          <button class="back-btn" id="back-modes" type="button" aria-label="Back">←</button>
          <h1>Character Select</h1>
        </header>
        <div class="select-stage" id="stage-host"></div>
        <div class="select-scroll">
        <aside class="select-left">
          <div class="role-tabs" id="role-filter">
            ${oE.map(e=>`<button type="button" data-role="${e}" class="${f===e?`selected`:``}">${e}</button>`).join(``)}
          </div>
          <div class="portrait-grid">
            ${t.length?t.map(e=>`
              <button class="portrait-tile ${s===e?`selected`:``}" data-fighter="${e}" type="button" style="--role:${EC[X[e].role]??`#5ce1ff`}">
                ${X[e].evil?`<i class="evil-tag">EVIL</i>`:``}
                ${b(e)}
                <span>${X[e].name}</span>
              </button>`).join(``):`<p class="muted">No fighters in this role yet.</p>`}
          </div>
        </aside>
        <aside class="select-right">
          <div class="role-badge">${e.role}${e.evil?` · EVIL`:``}</div>
          <h2>${e.name}</h2>
          <p class="title-line">${e.title} · ${e.element}</p>
          <p class="stat-line">HP ${e.hp} · ATK ${e.attack} · SPD ${o2(e.id,c).toFixed(1)}</p>
          <div class="ability-list">
            ${[`Q`,`W`,`E`,`R`].map(t=>`<div><b>${t}</b> ${e.skills[t].name}<span>${e.skills[t].blurb}</span></div>`).join(``)}
          </div>
          <button class="relic-toggle" id="relic-toggle" type="button">Held Items · ${c.length}/3</button>
          ${p?`<div class="relic-drawer">${_2.map(e=>`
            <button class="relic-mini ${c.includes(e.id)?`selected`:``}" data-item="${e.id}" type="button">${e.name}</button>
          `).join(``)}</div>`:``}
          <div class="lane-map" id="lane-map" aria-label="Lane callout">
            <canvas id="lane-canvas" width="180" height="120"></canvas>
            <div class="lane-calls">
              ${sE.map(e=>`<button type="button" data-lane="${e.id}" class="${d===e.id?`selected`:``}">${e.label}</button>`).join(``)}
            </div>
          </div>
        </aside>
        </div>
        <footer class="team-strip">
          <div class="team-slot you">${b(s)}<b>You</b><em>${d}</em></div>
          ${n.map((e,t)=>`<div class="team-slot">${b(e)}<b>${[`Lyra`,`Nox`,`Mira`,`Bram`][t]}</b><em>${r[t]}</em></div>`).join(``)}
          <button class="confirm-btn" id="confirm-match" type="button" ${c.length===3?``:`disabled`}>Confirm</button>
        </footer>
      </section>
    `},C=()=>{let t=X[s];e.querySelectorAll(`[data-fighter]`).forEach(e=>{e.classList.toggle(`selected`,e.dataset.fighter===s)});let n=e.querySelector(`.select-right`);if(n){let e=n.querySelector(`.role-badge`),r=n.querySelector(`h2`),i=n.querySelector(`.title-line`),a=n.querySelector(`.stat-line`),o=n.querySelector(`.ability-list`);e&&(e.textContent=`${t.role}${t.evil?` · EVIL`:``}`),r&&(r.textContent=t.name),i&&(i.textContent=`${t.title} · ${t.element}`),a&&(a.textContent=`HP ${t.hp} · ATK ${t.attack} · SPD ${o2(t.id,c).toFixed(1)}`),o&&(o.innerHTML=[`Q`,`W`,`E`,`R`].map(e=>`<div><b>${e}</b> ${t.skills[e].name}<span>${t.skills[e].blurb}</span></div>`).join(``))}let r=e.querySelector(`.team-slot.you`);if(r){let e=r.querySelector(`img`);e&&(e.src=TC(s),e.alt=t.name)}let i=lE(s);e.querySelectorAll(`.team-slot:not(.you)`).forEach((e,t)=>{let n=i[t];if(!n)return;let r=e.querySelector(`img`);r&&(r.src=TC(n),r.alt=X[n].name)})},w=()=>{let t=e.querySelector(`#lane-canvas`),n=t?.getContext(`2d`);t&&n&&(n.clearRect(0,0,t.width,t.height),n.fillStyle=`#102033`,n.fillRect(0,0,t.width,t.height),n.strokeStyle=`#d8c48a`,n.lineWidth=4,n.beginPath(),n.moveTo(18,100),n.quadraticCurveTo(40,24,162,18),n.moveTo(18,100),n.quadraticCurveTo(90,70,162,18),n.moveTo(18,100),n.quadraticCurveTo(150,108,162,18),n.stroke(),n.strokeStyle=`#3cb4e0`,n.beginPath(),n.moveTo(20,28),n.quadraticCurveTo(90,64,160,96),n.stroke())},T=()=>{e.querySelector(`#aether-battle`)?.addEventListener(`click`,()=>_(`modes`)),e.querySelector(`#back-home`)?.addEventListener(`click`,()=>_(`home`)),e.querySelector(`#back-modes`)?.addEventListener(`click`,()=>_(`modes`)),e.querySelectorAll(`[data-modal]`).forEach(e=>{e.onclick=()=>{(a=e.dataset.modal)===`fighters`&&(f=`All`),E()}}),e.querySelector(`[data-close]`)?.addEventListener(`click`,()=>{a=null,E()}),e.querySelector(`#modal`)?.addEventListener(`click`,t=>{t.target===e.querySelector(`#modal`)&&(a=null,E())}),e.querySelectorAll(`[data-claim]`).forEach(e=>{e.onclick=()=>{l.add(e.dataset.claim),g(),E()}}),e.querySelectorAll(`[data-inspect]`).forEach(t=>{t.onclick=()=>{o=t.dataset.inspect,s=o,g(),l7([o]).then(()=>{h?.setFighter(o,!0),m?.setFighter(o,!0)}),e.querySelectorAll(`[data-inspect]`).forEach(e=>{e.classList.toggle(`selected`,e.dataset.inspect===o)});let n=e.querySelector(`.inspect-copy`),r=X[o];n&&(n.innerHTML=`<div class="role-badge">${r.role}${r.evil?` · EVIL`:``}</div><h3>${r.name}</h3><p>${r.title} · ${r.element}</p><p>${r.passive}</p>`)}}),e.querySelectorAll(`[data-item]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.item,n=c.indexOf(t);n>=0?c.splice(n,1):(c.length<3||c.shift(),c.push(t)),g(),E()}}),e.querySelector(`#invite-friend`)?.addEventListener(`click`,()=>{let t=e.querySelector(`#invite-note`);t&&(t.textContent=`Invite link copied for your squad. Online invites arrive in a later update.`)}),e.querySelectorAll(`[data-mode]`).forEach(e=>{e.onclick=()=>{let t=rE.find(t=>t.id===e.dataset.mode);t?.playable&&(u=t.id,_(`select`))}}),e.querySelectorAll(`[data-role]`).forEach(e=>{e.onclick=()=>{f=e.dataset.role,E()}}),e.querySelectorAll(`[data-fighter]`).forEach(t=>{t.onclick=()=>{s=t.dataset.fighter,o=s,g(),C(),l7([s]).then(()=>m?.setFighter(s,!0)),window.matchMedia(`(max-width: 820px) and (orientation: portrait)`).matches&&e.querySelector(`.select-scroll`)?.scrollTo({top:0,behavior:`smooth`})}}),e.querySelector(`#relic-toggle`)?.addEventListener(`click`,()=>{p=!p,E()}),e.querySelectorAll(`[data-lane]`).forEach(e=>{e.onclick=()=>{d=e.dataset.lane,E()}}),e.querySelector(`#confirm-match`)?.addEventListener(`click`,()=>{if(c.length!==3)return;let n=e.querySelector(`#confirm-match`);n&&(n.disabled=!0);let r={fighter:s,items:[c[0],c[1],c[2]],duration:u===`practice`?9999:420,mode:u,lane:d};m?.dispose(),m=null,Promise.resolve(t(r)).catch(e=>{console.warn(`Could not start the match`,e),n&&(n.disabled=!1)})}),w()},E=()=>{m?.dispose(),m=null,h?.dispose(),h=null,e.innerHTML=i===`home`?`
    <section class="lobby home" data-screen="home">
      <div class="lobby-stage" id="stage-host"></div>
      <div class="home-top">
        <div class="profile-pill">
          <div class="profile-mark">S</div>
          <div>
            <strong>Skribz</strong>
            <span>Lv 12 · Circuit Gold</span>
          </div>
        </div>
        <nav class="home-nav" aria-label="Home menu">
          <button class="nav-btn" data-modal="mail" type="button"><span>✉</span>Mail${l.size<iE.length?`<i></i>`:``}</button>
          <button class="nav-btn" data-modal="fighters" type="button"><span>⚔</span>Fighters</button>
          <button class="nav-btn" data-modal="relics" type="button" aria-label="Relics / Shop"><span>◆</span>Relics</button>
          <button class="nav-btn" data-modal="friends" type="button"><span>☺</span>Friends</button>
        </nav>
      </div>
      <div class="home-feature">
        <img class="home-hero" alt="${X[o].name}" src="${TC(o)}">
        <div>
          <div class="feature-name">${X[o].name}</div>
          <div class="feature-role">${X[o].role} · ${X[o].title}</div>
        </div>
      </div>
      <button class="battle-cta" id="aether-battle" type="button">Aether Battle</button>
      ${a?x():``}
    </section>
  `:i===`modes`?`
    <section class="lobby modes" data-screen="modes">
      <div class="mode-sky"></div>
      <header class="mode-head">
        <button class="back-btn" id="back-home" type="button" aria-label="Back">←</button>
        <h1>Select Battle Mode</h1>
      </header>
      <div class="mode-grid">
        ${rE.map(e=>`
          <button class="mode-card ${e.playable?``:`soon`}" data-mode="${e.id}" type="button" style="--tone:${e.tone}">
            <span class="mode-kicker">${e.playable?`Playable now`:`Coming Soon`}</span>
            <strong>${e.name}</strong>
            <span>${e.blurb}</span>
          </button>`).join(``)}
      </div>
    </section>
  `:S();let t=e.querySelector(`#stage-host`);t&&y(t,i===`home`?o:s);let n=e.querySelector(`#inspect-host`);if(n){let e=document.createElement(`canvas`);e.className=`inspect-canvas`,n.append(e),h=new nE(e),h.start(),h.resize(),l7([o]).then(()=>{h?.setFighter(o,!0),h?.resize()})}T()};window.addEventListener(`resize`,()=>{m?.resize(),h?.resize()}),window.__AETHER__={ready:!0,screen:`home`},E()}(dE,async e=>{await u7(e.fighter,e.mode),new tE(dE,e).start()})}();